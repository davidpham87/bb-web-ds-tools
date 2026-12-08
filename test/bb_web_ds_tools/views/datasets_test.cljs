(ns bb-web-ds-tools.views.datasets-test
  (:require [cljs.test :refer-macros [deftest is testing use-fixtures]]
            [clojure.set :as set]
            [clojure.string :as str]
            [day8.re-frame.test :as rf-test]
            [malli.generator :as mg]
            [re-frame.core :as rf]
            [re-frame.db :as rf-db]
            [reagent.core :as r]
            [reagent.dom :as rdom]
            [bb-web-ds-tools.components.editor :as editor]
            [bb-web-ds-tools.test-setup :as setup]
            [bb-web-ds-tools.vfs.core :as vfs]
            [bb-web-ds-tools.vfs.state :as vfs-state]
            [bb-web-ds-tools.views.datasets :as sut]))

(use-fixtures :each setup/suppress-re-frame-warnings)

(deftest datasets-property-test
  (rf-test/run-test-sync
   ;; Initialize
   (rf/dispatch [::sut/initialize])

   ;; Generate a sequence of abstract commands
   (let [commands (mg/generate [:vector {:min 10 :max 50}
                                [:enum :create :delete :update :switch]])]

     (doseq [cmd commands]
       (let [items @(rf/subscribe [::sut/items])
             ids (vec (keys items))]

         (case cmd
           :create
           (let [data [{:col1 1 :col2 2} {:col1 3 :col2 4}]
                 name "Test DS"]
             (rf/dispatch [::sut/add-dataset {:name name :data data}])
             (let [new-items @(rf/subscribe [::sut/items])]
               (is (= (inc (count items)) (count new-items)) "Should add a dataset")
               ;; verify active dataset switched to new one
               (let [active-id @(rf/subscribe [::sut/active-dataset-id])
                     new-id (first (set/difference (set (keys new-items)) (set ids)))]
                 (is (= active-id new-id)))))

           :delete
           (when (seq ids)
             (let [id (rand-nth ids)]
               (rf/dispatch [::sut/delete-dataset id])
               (let [new-items @(rf/subscribe [::sut/items])]
                 (is (nil? (get new-items id)) "Should remove the dataset")
                 (is (= (dec (count items)) (count new-items))))))

           :switch
           (when (seq ids)
             (let [id (rand-nth ids)]
               (rf/dispatch [::sut/set-active-dataset-id id])
               (is (= id @(rf/subscribe [::sut/active-dataset-id])))))

           :update
           (when (seq ids)
             (let [ds-id (rand-nth ids)
                   ds (get items ds-id)
                   rows (:data ds)
                   cols (:columns ds)]
               (when (and (seq rows) (seq cols))
                 (let [row (rand-nth rows)
                       col (rand-nth cols)
                       new-val (str (rand-int 1000))]
                   (rf/dispatch [::sut/update-cell ds-id (:_uuid row) col new-val])
                   (let [updated-ds (get @(rf/subscribe [::sut/items]) ds-id)
                         updated-row (first (filter #(= (:_uuid %) (:_uuid row)) (:data updated-ds)))]
                     (is (= new-val (get updated-row col)) "Should update cell value"))))))))))))

(deftest vega-datasets-parsing-test
  (rf-test/run-test-sync
   (let [html-content "<html><body>
                         <a href=\"/npm/vega-datasets@3.2.1/data/cars.json\">cars.json</a>
                         <a href=\"/npm/vega-datasets@3.2.1/data/airports.csv\">airports.csv</a>
                         <a href=\"other.txt\">other.txt</a>
                         </body></html>"]
      ;; Dispatch receiving event
     (rf/dispatch [::sut/receive-vega-datasets html-content])

     (let [list @(rf/subscribe [::sut/vega-datasets-list])]
       (is (= ["airports.csv" "cars.json"] list) "Should parse and filter filenames")))))

(deftest receive-vega-content-test
  (rf-test/run-test-sync
   (rf/dispatch [::sut/initialize])
   (rf/dispatch [::sut/receive-vega-dataset-content "test.json" "{\"a\": 1}"])
   (let [state @(rf/subscribe [::sut/new-dataset-state])]
     (is (= {:name "test.json"
             :text "{\"a\": 1}"
             :format :json
             :structure :row-maps
             :override-norm? false}
            state)))

   (rf/dispatch [::sut/receive-vega-dataset-content "data.csv" "a,b\n1,2"])
   (let [state @(rf/subscribe [::sut/new-dataset-state])]
     (is (= {:name "data.csv"
             :text "a,b\n1,2"
             :format :csv
             :structure :columnar
             :override-norm? false}
            state)))))

(defn- init-clean-vfs-and-datasets! []
  (reset! rf-db/app-db {})
  (rf/reg-fx :vfs/save (fn [_] nil))
  (rf/reg-fx :vfs/load (fn [_] nil))
  (rf/reg-fx ::sut/http-fetch-text (fn [_] nil))
  (rf/dispatch [::vfs-state/initialize])
  (rf/dispatch [::sut/initialize]))

(deftest open-vfs-file-data-formats-and-dedup-test
  (rf-test/run-test-sync
   (init-clean-vfs-and-datasets!)

   (testing "Opening starter CSV parses rows, links :vfs-path, and activates :datasets tab"
     (rf/dispatch [::sut/open-vfs-file "/data/sales.csv"])
     (let [active-id @(rf/subscribe [::sut/active-dataset-id])
           active-ds @(rf/subscribe [::sut/active-dataset])
           items     @(rf/subscribe [::sut/items])]
       (is (= 1 (count items)))
       (is (= "sales.csv" (:name active-ds)))
       (is (= "/data/sales.csv" (:vfs-path active-ds)))
       (is (= 5 (count (:data active-ds))))
       (is (= [:region :quarter :revenue :units] (:columns active-ds)))
       (is (nil? @(rf/subscribe [::sut/view-tab])))
       (is (= "/data/sales.csv" @(rf/subscribe [::vfs-state/active-tab-path :datasets])))

       (testing "Re-opening same VFS file deduplicates without creating a second dataset"
         (rf/dispatch [::sut/open-vfs-file "/data/sales.csv"])
         (is (= 1 (count @(rf/subscribe [::sut/items]))))
         (is (= active-id @(rf/subscribe [::sut/active-dataset-id]))))))

   (testing "Deduplicates dataset bridged from Workspaces without :vfs-path"
     (rf/dispatch [::vfs-state/write-file "/data/metrics.json" "[{\"host\":\"web-1\",\"cpu\":42}]"])
     (rf/dispatch [::sut/add-dataset {:name "metrics.json" :data [{:host "web-1" :cpu 42}]}])
     (let [bridged-id @(rf/subscribe [::sut/active-dataset-id])
           count-before (count @(rf/subscribe [::sut/items]))]
       (is (nil? (:vfs-path @(rf/subscribe [::sut/active-dataset]))))
       (rf/dispatch [::sut/open-vfs-file "/data/metrics.json"])
       (let [ds @(rf/subscribe [::sut/active-dataset])]
         (is (= count-before (count @(rf/subscribe [::sut/items]))))
         (is (= bridged-id @(rf/subscribe [::sut/active-dataset-id])))
         (is (= "/data/metrics.json" (:vfs-path ds))))))

   (testing "Parses .txt files and falls back to [{:raw content}] on invalid JSON"
     (rf/dispatch [::vfs-state/write-file "/data/notes.txt" "alpha\nbeta"])
     (rf/dispatch [::sut/open-vfs-file "/data/notes.txt"])
     (is (= ["alpha" "beta"] (mapv :line (:data @(rf/subscribe [::sut/active-dataset])))))

     (rf/dispatch [::vfs-state/write-file "/data/broken.json" "{not valid json"])
     (rf/dispatch [::sut/open-vfs-file "/data/broken.json"])
     (is (= ["{not valid json"] (mapv :raw (:data @(rf/subscribe [::sut/active-dataset]))))))

   (testing "Opening missing path is a safe no-op"
     (let [prev-id @(rf/subscribe [::sut/active-dataset-id])
           prev-n  (count @(rf/subscribe [::sut/items]))]
       (rf/dispatch [::sut/open-vfs-file "/data/missing.csv"])
       (is (= prev-id @(rf/subscribe [::sut/active-dataset-id])))
       (is (= prev-n (count @(rf/subscribe [::sut/items]))))))))

(deftest open-vfs-file-sql-and-writeback-test
  (rf-test/run-test-sync
   (init-clean-vfs-and-datasets!)
   (rf/dispatch [::vfs-state/write-file
                 "/queries/revenue.sql"
                 "SELECT region, SUM(revenue) AS rev FROM sales GROUP BY 1"])

   (testing "Opening .sql VFS file binds DuckDB SQL and activates :sql sub-tab even on :new"
     (is (= :new @(rf/subscribe [::sut/active-dataset-id])))
     (rf/dispatch [::sut/open-vfs-file "/queries/revenue.sql"])
     (let [duck-st @(rf/subscribe [::sut/duckdb-state])]
       (is (= :sql @(rf/subscribe [::sut/view-tab])))
       (is (= "SELECT region, SUM(revenue) AS rev FROM sales GROUP BY 1" (:sql duck-st)))
       (is (= "/queries/revenue.sql" (:sql-vfs-path duck-st)))
       (is (= "/queries/revenue.sql" @(rf/subscribe [::vfs-state/active-tab-path :datasets])))))

   (testing "duckdb-set-sql writes SQL edits back to the bound VFS .sql file"
     (rf/dispatch [::sut/duckdb-set-sql "SELECT COUNT(*) AS n FROM sales"])
     (is (= "SELECT COUNT(*) AS n FROM sales"
            (:sql @(rf/subscribe [::sut/duckdb-state]))))
     (let [vfs-res (vfs/read-file @(rf/subscribe [::vfs-state/vfs]) "/queries/revenue.sql")]
       (is (vfs/ok? vfs-res))
       (is (= "SELECT COUNT(*) AS n FROM sales" (get-in vfs-res [:ok :file/content])))))

   (testing "Opening a data VFS file clears :sql sub-tab and stops .sql write-back"
     (rf/dispatch [::sut/open-vfs-file "/data/sales.csv"])
     (is (nil? @(rf/subscribe [::sut/view-tab])))
     (is (nil? (:sql-vfs-path @(rf/subscribe [::sut/duckdb-state]))))
     (rf/dispatch [::sut/duckdb-set-sql "SELECT 1"])
     (let [vfs-res (vfs/read-file @(rf/subscribe [::vfs-state/vfs]) "/queries/revenue.sql")]
       (is (= "SELECT COUNT(*) AS n FROM sales" (get-in vfs-res [:ok :file/content])))))))

(deftest save-buffers-to-vfs-test
  (rf-test/run-test-sync
   (init-clean-vfs-and-datasets!)

   (testing "Pure serialization and save-context helpers"
     (let [ds {:id "d1" :name "Users Data" :data [{:id 1 :name "Alice"}]}]
       (is (str/includes? (sut/serialize-dataset-for-path ds "/data/users.csv") "Alice"))
       (let [json-out (sut/serialize-dataset-for-path ds "/data/users.json")
             parsed   (js->clj (js/JSON.parse json-out) :keywordize-keys true)]
         (is (= [{:id 1 :name "Alice"}] parsed)))
       (is (= {:mode :sql :default-path "/queries/query.sql"}
              (sut/compute-save-context {:active-id :new :sql-mode? true :duck-state {}})))
       (is (= {:mode :sql :default-path "/queries/top.sql"}
              (sut/compute-save-context {:active-id "d1"
                                         :active-dataset ds
                                         :sql-mode? true
                                         :duck-state {:sql-vfs-path "/queries/top.sql"}})))
       (is (= {:mode :dataset :default-path "/data/users_data.csv"}
              (sut/compute-save-context {:active-id "d1" :active-dataset ds :sql-mode? false})))
       (is (= {:mode :new :default-path "/data/new_set.json"}
              (sut/compute-save-context {:active-id :new
                                         :sql-mode? false
                                         :new-ds-state {:name "New Set" :format :json}})))))

   (testing "Saving :new importer buffer creates VFS file, tab, and loads dataset"
     (rf/dispatch [::sut/update-new-dataset-state :name "Q3 Leads"])
     (rf/dispatch [::sut/update-new-dataset-state :text "lead,score\nAda,99\nGrace,95"])
     (rf/dispatch [::sut/save-active-buffer-to-vfs "/data/q3_leads.csv"])
     (let [vfs-res (vfs/read-file @(rf/subscribe [::vfs-state/vfs]) "/data/q3_leads.csv")
           ds      @(rf/subscribe [::sut/active-dataset])]
       (is (vfs/ok? vfs-res))
       (is (= "lead,score\nAda,99\nGrace,95" (get-in vfs-res [:ok :file/content])))
       (is (= "/data/q3_leads.csv" @(rf/subscribe [::vfs-state/active-tab-path :datasets])))
       (is (= "/data/q3_leads.csv" (:vfs-path ds)))
       (is (= 2 (count (:data ds))))))

   (testing "Saving active dataset to .json serializes as JSON and links :vfs-path"
     (rf/dispatch [::sut/add-dataset {:id "users-ds" :name "Users" :data [{:id 1 :name "Alice"}]}])
     (rf/dispatch [::sut/save-active-buffer-to-vfs "/data/users.json"])
     (let [vfs-res (vfs/read-file @(rf/subscribe [::vfs-state/vfs]) "/data/users.json")
           parsed  (js->clj (js/JSON.parse (get-in vfs-res [:ok :file/content])) :keywordize-keys true)
           ds      @(rf/subscribe [::sut/active-dataset])]
       (is (vfs/ok? vfs-res))
       (is (= [{:id 1 :name "Alice"}] parsed))
       (is (= "/data/users.json" (:vfs-path ds)))
       (is (= "/data/users.json" @(rf/subscribe [::vfs-state/active-tab-path :datasets])))))

   (testing "Saving SQL buffer writes .sql file to VFS and binds :sql-vfs-path"
     (rf/dispatch [::sut/update-view-state "users-ds" :mode :sql])
     (rf/dispatch [::sut/duckdb-set-sql "SELECT * FROM users LIMIT 5"])
     (rf/dispatch [::sut/save-active-buffer-to-vfs "/queries/users_preview.sql"])
     (let [vfs-res (vfs/read-file @(rf/subscribe [::vfs-state/vfs]) "/queries/users_preview.sql")
           duck-st @(rf/subscribe [::sut/duckdb-state])]
       (is (vfs/ok? vfs-res))
       (is (= "SELECT * FROM users LIMIT 5" (get-in vfs-res [:ok :file/content])))
       (is (= "/queries/users_preview.sql" (:sql-vfs-path duck-st)))
       (is (= :sql @(rf/subscribe [::sut/view-tab])))
       (is (= "/queries/users_preview.sql" @(rf/subscribe [::vfs-state/active-tab-path :datasets])))))))

(deftest datasets-unified-shell-ui-test
  (rf-test/run-test-sync
   (init-clean-vfs-and-datasets!)
   (with-redefs [editor/monaco-editor (fn [{:keys [value]}]
                                        [:div {:class "mock-monaco"} (str value)])]
     (let [container (.createElement js/document "div")]
       (.appendChild js/document.body container)
       (try
         (rdom/render [sut/panel-render] container)
         (r/flush)

         (testing "Unified sidebar shows workspace explorer + Datasets section and collapses cleanly"
           (let [explorer (.querySelector container "[aria-label='Workspace File Explorer']")
                 txt      (.-innerText container)]
             (is (some? explorer) "Workspace File Explorer should render")
             (is (str/includes? (.-innerText explorer) "sales.csv"))
             (is (str/includes? (.-innerText explorer) "Datasets"))
             (is (str/includes? txt "+ New Dataset"))
             (is (str/includes? txt "+ Save File"))

             (rf/dispatch [::vfs-state/toggle-sidebar])
             (r/flush)
             (is (nil? (.querySelector container "[aria-label='Workspace File Explorer']")))

             (rf/dispatch [::vfs-state/toggle-sidebar])
             (r/flush)
             (is (some? (.querySelector container "[aria-label='Workspace File Explorer']")))))

         (testing "Opening a .sql VFS file with nil active dataset renders DuckDB SQL view gracefully"
           (rf/dispatch [::vfs-state/write-file "/queries/standalone.sql" "SELECT 99 AS x"])
           (rf/dispatch [::sut/open-vfs-file "/queries/standalone.sql"])
           (r/flush)
           (let [txt (.-innerText container)]
             (is (str/includes? txt "Save SQL → VFS"))
             (is (str/includes? txt "/queries/standalone.sql"))
             (is (str/includes? txt "SELECT 99 AS x")))

           (rf/dispatch [::sut/activate-new-dataset])
           (r/flush)
           (is (str/includes? (.-innerText container) "Create New Dataset")))

         (testing "dataset-export-view renders Save to VFS button"
           (rdom/render [sut/dataset-export-view {:id "d1" :name "ds" :data [{:a 1}]}] container)
           (r/flush)
           (is (str/includes? (.-innerText container) "Save to VFS")))

         (finally
           (rdom/unmount-component-at-node container)
           (.remove container)))))))
