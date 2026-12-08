(ns bb-web-ds-tools.llm.executor-test
  (:require [bb-web-ds-tools.llm.core :as llm-core]
            [bb-web-ds-tools.llm.executor :as executor]
            [bb-web-ds-tools.test-setup :as setup]
            [bb-web-ds-tools.vfs.core :as vfs]
            [bb-web-ds-tools.vfs.state :as vfs-state]
            [cljs.test :refer [deftest is testing use-fixtures]]
            [clojure.edn :as edn]
            [clojure.string :as str]
            [day8.re-frame.test :as rf-test]
            [re-frame.core :as rf]
            [re-frame.db :as rf-db]
            [re-frame.registrar :as registrar]))

(use-fixtures :each setup/suppress-re-frame-warnings)

(defn- starter-db []
  (let [v (vfs/create-starter-vfs {:now 1700000000000})]
    {vfs-state/vfs-db-key v
     vfs-state/ui-db-key  {:selected-path "/data/sales.csv"
                           :expanded-dirs #{"/" "/data"}
                           :search-query ""
                           :search-content? false}
     :user-input          {:repl   {"repl-1" {:id "repl-1" :code "" :output []}}
                           :gemma  {:default {:messages []}}}}))

(defn- find-fx [fx-vec event-kw]
  (some (fn [[fx-type payload]]
          (when (and (= :dispatch fx-type)
                     (= event-kw (first payload)))
            payload))
        fx-vec))

(defn- find-all-fx [fx-vec event-kw]
  (into []
        (keep (fn [[fx-type payload]]
                (when (and (= :dispatch fx-type)
                           (= event-kw (first payload)))
                  payload)))
        fx-vec))

(deftest vfs-list-and-read-tools-test
  (testing "vfs_list and vfs_read inspect active workspace VFS and handle errors"
    (let [db  (starter-db)
          res (executor/execute-tool-calls
               db
               [{:id "c1" :tool "vfs_list" :args {:path "/data"} :valid? true}
                {:id "c2" :tool "vfs_read" :args {:path "/data/sales.csv" :max-chars 25} :valid? true}
                {:id "c3" :tool "vfs_read" :args {:path "/missing.csv"} :valid? true}]
               {:now 1700000001000})]
      (is (= 3 (count (:results res))))
      (let [[r1 r2 r3] (:results res)]
        (is (true? (:ok? r1)))
        (is (some #(= "/data/sales.csv" (:path %)) (get-in r1 [:result :entries])))
        (is (true? (:ok? r2)))
        (is (true? (get-in r2 [:result :truncated?])))
        (is (= 25 (count (get-in r2 [:result :content]))))
        (is (false? (:ok? r3)))
        (is (string? (:error r3))))
      (is (false? (:vfs-changed? res))))))

(deftest vfs-write-data-tool-test
  (testing "vfs_write_data writes CSV/JSON/EDN to active VFS and emits Datasets fx when requested"
    (let [db  (starter-db)
          res (executor/execute-tool-calls
               db
               [{:id     "w1"
                 :tool   "vfs_write_data"
                 :valid? true
                 :args   {:path          "/data/regions.csv"
                          :format        "csv"
                          :content       "region,revenue\nNorth,27500\nSouth,21000\n"
                          :dataset-name  "Regions"
                          :load-dataset? true}}
                {:id     "w2"
                 :tool   "vfs_write_data"
                 :valid? true
                 :args   {:path          "/data/metrics.json"
                          :format        "json"
                          :content       "[{\"k\":\"a\",\"v\":1},{\"k\":\"b\",\"v\":2}]"
                          :load-dataset? false}}
                {:id     "w3"
                 :tool   "vfs_write_data"
                 :valid? true
                 :args   {:path          "/data/summary.edn"
                          :format        "edn"
                          :content       "[{:team :core :score 99}]"
                          :dataset-name  "Summary EDN"
                          :load-dataset? true}}]
               {:now 1700000002000})
          vfs' (get-in res [:db vfs-state/vfs-db-key])]
      (is (true? (:vfs-changed? res)))
      (is (every? :ok? (:results res)))
      (is (= :csv (:file/format (:ok (vfs/read-file vfs' "/data/regions.csv")))))
      (is (= :json (:file/format (:ok (vfs/read-file vfs' "/data/metrics.json")))))
      (is (= :edn (:file/format (:ok (vfs/read-file vfs' "/data/summary.edn")))))
      ;; Only w1 and w3 had :load-dataset? true
      (let [ds-dispatches (find-all-fx (:fx res) :bb-web-ds-tools.views.datasets/add-dataset)]
        (is (= 2 (count ds-dispatches)))
        (let [[_ ds1] (first ds-dispatches)
              [_ ds2] (second ds-dispatches)]
          (is (= "Regions" (:name ds1)))
          (is (= [{:region "North" :revenue 27500}
                  {:region "South" :revenue 21000}]
                 (:data ds1)))
          (is (= "Summary EDN" (:name ds2)))
          (is (= [{:team :core :score 99}] (:data ds2)))))
      (is (some #(= :vfs/save (first %)) (:fx res))))))

(deftest code-write-tool-test
  (testing "code_write writes Clojure/Python/R scripts to VFS, records artifacts, and emits REPL update fx"
    (let [db  (starter-db)
          res (executor/execute-tool-calls
               db
               [{:id     "c-clj"
                 :tool   "code_write"
                 :valid? true
                 :args   {:lang      "clojure"
                          :path      "/analysis/sales.clj"
                          :code      "(+ 12400 9800)"
                          :open-tab? true}}
                {:id     "c-py"
                 :tool   "code_write"
                 :valid? true
                 :args   {:lang      "python"
                          :path      "/experiments/sales.py"
                          :code      "print(12400 + 9800)"
                          :open-tab? true}}
                {:id     "c-r"
                 :tool   "code_write"
                 :valid? true
                 :args   {:lang      "r"
                          :path      "/scripts/sales.R"
                          :code      "print(12400 + 9800)"
                          :open-tab? false}}]
               {:now 1700000003000 :navigate? true})
          db'  (:db res)
          vfs' (get db' vfs-state/vfs-db-key)
          code-items (get-in db' [executor/gemma-db-key :generated-code])]
      (is (every? :ok? (:results res)))
      (is (= 3 (count code-items)))
      (is (= ["clojure" "python" "r"] (mapv :lang code-items)))
      (is (= "(+ 12400 9800)" (:file/content (:ok (vfs/read-file vfs' "/analysis/sales.clj")))))
      (is (= "print(12400 + 9800)" (:file/content (:ok (vfs/read-file vfs' "/experiments/sales.py")))))
      (is (= "print(12400 + 9800)" (:file/content (:ok (vfs/read-file vfs' "/scripts/sales.R")))))
      (is (= [:bb-web-ds-tools.views.repl/update-code "repl-1" "(+ 12400 9800)"]
             (find-fx (:fx res) :bb-web-ds-tools.views.repl/update-code)))
      (is (= [:bb-web-ds-tools.views.pyodide/set-code "print(12400 + 9800)"]
             (find-fx (:fx res) :bb-web-ds-tools.views.pyodide/set-code)))
      (is (= [:bb-web-ds-tools.views.r-repl/set-code "print(12400 + 9800)"]
             (find-fx (:fx res) :bb-web-ds-tools.views.r-repl/set-code)))
      (let [nav-dispatches (find-all-fx (:fx res) :bb-web-ds-tools.core/navigate)]
        (is (= 2 (count nav-dispatches)))
        (is (= [:bb-web-ds-tools.core/navigate :code-tab {:tab "clojure-repl"}]
               (first nav-dispatches))))))

  (testing "code_write creates \"default\" repl id when :user-input :repl is empty"
    (let [res (executor/execute-tool-calls
               {}
               [{:tool "code_write" :args {:lang "clojure" :path "/analysis/init.clj" :code "(inc 1)"}}]
               {:now 1700000003500})]
      (is (= [:bb-web-ds-tools.views.repl/update-code "default" "(inc 1)"]
             (find-fx (:fx res) :bb-web-ds-tools.views.repl/update-code)))
      (is (= "default" (get-in res [:db :user-input :repl "default" :id]))))))

(deftest plot-vega-lite-tool-test
  (testing "plot_vega_lite resolves :data-path from VFS, saves /charts/*.vl.json, populates :plots, and submits to Portal"
    (let [db       (starter-db)
          spec-str (llm-core/generate-json
                    {:mark     "bar"
                     :encoding {:x {:field "region" :type "nominal"}
                                :y {:field "revenue" :type "quantitative" :aggregate "sum"}}})
          res      (executor/execute-tool-calls
                    db
                    [{:id     "p1"
                      :tool   "plot_vega_lite"
                      :valid? true
                      :args   {:title           "Sales by Region"
                               :spec            spec-str
                               :data-path       "/data/sales.csv"
                               :send-to-portal? true}}]
                    {:now 1700000004000 :id-fn (constantly "plot-test-1")})
          db'      (:db res)
          vfs'     (get db' vfs-state/vfs-db-key)
          plots    (get-in db' [executor/gemma-db-key :plots])]
      (is (= 1 (count (:results res))))
      (is (true? (get-in res [:results 0 :ok?])))
      (is (= 1 (count plots)))
      (let [plot (first plots)]
        (is (= "plot-test-1" (:id plot)))
        (is (= "Sales by Region" (:title plot)))
        (is (= "/charts/sales_by_region.vl.json" (:path plot)))
        (is (= 5 (count (:data plot))))
        (is (= "North" (:region (first (:data plot)))))
        (is (= 12400 (:revenue (first (:data plot)))))
        (is (= "https://vega.github.io/schema/vega-lite/v5.json"
               (get-in plot [:spec-edn :$schema])))
        (is (= (:data plot) (get-in plot [:spec-edn :data :values])))
        ;; Saved JSON file in VFS
        (let [saved (vfs/read-file vfs' "/charts/sales_by_region.vl.json")]
          (is (vfs/ok? saved))
          (is (= :json (get-in saved [:ok :file/format]))))
        ;; Portal submission fx with :portal.viewer/vega-lite
        (let [portal-fx (find-fx (:fx res) :bb-web-ds-tools.portal/submit)]
          (is (some? portal-fx))
          (is (= :portal.viewer/vega-lite (nth portal-fx 2)))
          (is (= (:spec-edn plot) (nth portal-fx 1))))
        ;; Vega-Lite state sync fx
        (is (some? (find-fx (:fx res) :bb-web-ds-tools.views.vega-lite.events/initialize)))
        (is (some? (find-fx (:fx res) :bb-web-ds-tools.views.vega-lite.events/update-data-input)))
        (is (some? (find-fx (:fx res) :bb-web-ds-tools.views.vega-lite.events/set-config-input)))))))

(deftest malli-and-honeysql-tools-test
  (testing "malli_infer and honeysql_compile store outputs in VFS and emit tool sync fx"
    (let [db  (starter-db)
          res (executor/execute-tool-calls
               db
               [{:id     "m1"
                 :tool   "malli_infer"
                 :valid? true
                 :args   {:path "/data/sales.csv" :save-to "/schemas/inferred_sales.edn" :max-enum 10}}
                {:id     "h1"
                 :tool   "honeysql_compile"
                 :valid? true
                 :args   {:query-edn "{:select [:region :revenue] :from [:sales] :where [:> :revenue 10000]}"
                          :save-to   "/queries/high_revenue.sql"}}]
               {:now 1700000005000})
          vfs' (get-in res [:db vfs-state/vfs-db-key])]
      (is (every? :ok? (:results res)))
      (let [schema-file (vfs/read-file vfs' "/schemas/inferred_sales.edn")
            sql-file    (vfs/read-file vfs' "/queries/high_revenue.sql")]
        (is (vfs/ok? schema-file))
        (is (vector? (edn/read-string (get-in schema-file [:ok :file/content]))))
        (is (vfs/ok? sql-file))
        (is (str/includes? (str/upper-case (get-in sql-file [:ok :file/content])) "SELECT"))
        (is (str/includes? (get-in sql-file [:ok :file/content]) "10000")))
      (is (some? (find-fx (:fx res) :malli/initialize)))
      (is (some? (find-fx (:fx res) :malli/update-schema-text)))
      (is (some? (find-fx (:fx res) :honeysql/update-input)))
      (is (some? (find-fx (:fx res) :honeysql/convert-to-sql))))))

(defn- ensure-stub-event! [event-kw handler]
  (when-not (registrar/get-handler :event event-kw)
    (rf/reg-event-db event-kw handler)))

(deftest end-to-end-workbench-reframe-flow-test
  (testing "Upload VFS file -> Demo Mode prompt -> Simulate & Execute -> VFS, Plots, Portal, and Code REPLs"
    (let [portal-submissions (atom [])
          navigations        (atom [])]
      (rf-test/run-test-sync
       (reset! rf-db/app-db {})
       ;; Isolate side-effect fx while preserving real Re-frame handlers if loaded (Karma)
       (rf/reg-fx :vfs/save (fn [_] nil))
       (rf/reg-fx :vfs/load (fn [_] nil))
       (rf/reg-fx :navigate (fn [args] (swap! navigations conj args)))
       (rf/reg-fx :portal/submit (fn [val] (swap! portal-submissions conj val)))
       (rf/reg-fx :bb-web-ds-tools.views.vega-lite.events/dispatch-debounce (fn [_] nil))

       ;; Register minimal event mirrors only when running standalone in Node REPL
       (ensure-stub-event! :bb-web-ds-tools.portal/submit
                           (fn [db [_ val viewer]]
                             (swap! portal-submissions conj (if viewer
                                                              (with-meta val {:portal.viewer/default viewer})
                                                              val))
                             db))
       (ensure-stub-event! :bb-web-ds-tools.views.datasets/add-dataset
                           (fn [db [_ {:keys [id name data]}]]
                             (assoc-in db [:user-input :datasets :items (or id name)]
                                       {:id (or id name) :name name :data data})))
       (ensure-stub-event! :bb-web-ds-tools.views.repl/update-code
                           (fn [db [_ repl-id code]]
                             (assoc-in db [:user-input :repl repl-id :code] code)))
       (ensure-stub-event! :bb-web-ds-tools.views.pyodide/set-code
                           (fn [db [_ code]]
                             (assoc-in db [:user-input :pyodide :default :bb-web-ds-tools.views.pyodide/code] code)))
       (ensure-stub-event! :bb-web-ds-tools.views.r-repl/set-code
                           (fn [db [_ code]]
                             (assoc-in db [:user-input :r-repl :default :bb-web-ds-tools.views.r-repl/code] code)))
       (ensure-stub-event! :bb-web-ds-tools.core/navigate
                           (fn [db [_ route params]]
                             (swap! navigations conj [route params])
                             db))
       (doseq [ev [:bb-web-ds-tools.views.vega-lite.events/initialize
                   :bb-web-ds-tools.views.vega-lite.events/set-format
                   :bb-web-ds-tools.views.vega-lite.events/set-structure
                   :bb-web-ds-tools.views.vega-lite.events/update-data-input
                   :bb-web-ds-tools.views.vega-lite.events/set-config-mode
                   :bb-web-ds-tools.views.vega-lite.events/set-config-input
                   :bb-web-ds-tools.views.vega-lite.events/set-active-right-tab
                   :malli/initialize
                   :malli/update-schema-text
                   :malli/update-inference-input
                   :malli/set-input-format
                   :honeysql/update-input
                   :honeysql/convert-to-sql]]
         (ensure-stub-event! ev (fn [db _] db)))

       ;; 1. Initialize & upload CSV to Workspace VFS
       (rf/dispatch [:bb-web-ds-tools.views.gemma/initialize])
       (rf/dispatch [:bb-web-ds-tools.views.gemma/upload-vfs-file
                     {:name    "marketing.csv"
                      :content "channel,spend,conversions\nSearch,4200,115\nSocial,2900,82\nEmail,1850,94\n"}])

       (let [vfs-now @(rf/subscribe [::vfs-state/vfs])
             uploaded (vfs/read-file vfs-now "/uploads/marketing.csv")]
         (is (vfs/ok? uploaded))
         (is (str/includes? (get-in uploaded [:ok :file/content]) "Search,4200")))

       ;; 2. Enable Demo Mode & send prompt (Clojure preferred by default)
       (rf/dispatch [:bb-web-ds-tools.views.gemma/set-demo-mode true])
       (is (true? @(rf/subscribe [:bb-web-ds-tools.views.gemma/demo-mode?])))
       (is (= "clojure" @(rf/subscribe [:bb-web-ds-tools.views.gemma/preferred-lang])))

       (rf/dispatch [:bb-web-ds-tools.views.gemma/send-message
                     "Analyze /uploads/marketing.csv in Clojure and plot spend"])

       (let [msgs       @(rf/subscribe [:bb-web-ds-tools.views.gemma/messages])
             loading?   @(rf/subscribe [:bb-web-ds-tools.views.gemma/loading?])
             plots      @(rf/subscribe [:bb-web-ds-tools.views.gemma/plots])
             code-files @(rf/subscribe [:bb-web-ds-tools.views.gemma/generated-code])
             activity   @(rf/subscribe [:bb-web-ds-tools.views.gemma/tool-activity])
             active-tab @(rf/subscribe [:bb-web-ds-tools.views.gemma/active-output-tab])
             vfs-after  @(rf/subscribe [::vfs-state/vfs])
             db-now     @rf-db/app-db]
         (is (= 2 (count msgs)))
         (is (= [:user :model] (mapv :role msgs)))
         (is (false? loading?))
         (is (= :plots active-tab))
         (is (= 1 (count plots)))
         (is (= 1 (count code-files)))
         (is (= "clojure" (:lang (first code-files))))
         (is (str/starts-with? (:path (first code-files)) "/analysis/"))
         (is (str/ends-with? (:path (first code-files)) ".clj"))
         (is (vfs/ok? (vfs/read-file vfs-after (:path (first code-files)))))
         (is (vfs/ok? (vfs/read-file vfs-after (:path (first plots)))))
         ;; Clojure REPL and Datasets updated in app-db
         (is (some #(= (:code (first code-files)) (:code %))
                   (vals (get-in db-now [:user-input :repl]))))
         (is (seq (get-in db-now [:user-input :datasets :items])))
         (is (= 1 (count activity)))
         (is (true? (:executed? (first activity))))
         (is (every? :ok? (:results (first activity))))
         ;; Portal received the Vega-Lite plot with viewer metadata
         (is (= 1 (count @portal-submissions)))
         (is (= :portal.viewer/vega-lite
                (:portal.viewer/default (meta (first @portal-submissions)))))
         ;; Plot contains marketing rows
         (is (some #(= "Search" (:channel %)) (:data (first plots))))

         ;; 3. Edit generated code & save/open in Code tab
         (let [clj-path (:path (first code-files))]
           (rf/dispatch [:bb-web-ds-tools.views.gemma/update-generated-code clj-path "(+ 10 20)"])
           (rf/dispatch [:bb-web-ds-tools.views.gemma/save-generated-code-to-vfs clj-path])
           (is (= "(+ 10 20)"
                  (get-in (vfs/read-file @(rf/subscribe [::vfs-state/vfs]) clj-path)
                          [:ok :file/content])))
           (rf/dispatch [:bb-web-ds-tools.views.gemma/open-code-in-tab clj-path])
           (is (some (fn [[r p]] (and (= :code-tab r) (= "clojure-repl" (:tab p))))
                     @navigations)))

         ;; 4. Manual execution toggle (`auto-execute? false`) + Python preferred language
         (rf/dispatch [:bb-web-ds-tools.views.gemma/set-auto-execute false])
         (rf/dispatch [:bb-web-ds-tools.views.gemma/set-preferred-lang "python"])
         (rf/dispatch [:bb-web-ds-tools.views.gemma/send-message "Plot marketing trend in Python"])

         (let [acts    @(rf/subscribe [:bb-web-ds-tools.views.gemma/tool-activity])
               pending (peek acts)]
           (is (= 2 (count acts)))
           (is (false? (:executed? pending)))
           (is (= 3 (count (:tool-calls pending))))
           (rf/dispatch [:bb-web-ds-tools.views.gemma/apply-tool-activity (:id pending)])
           (let [acts2     @(rf/subscribe [:bb-web-ds-tools.views.gemma/tool-activity])
                 applied   (peek acts2)
                 all-code  @(rf/subscribe [:bb-web-ds-tools.views.gemma/generated-code])
                 all-plots @(rf/subscribe [:bb-web-ds-tools.views.gemma/plots])
                 py-code   (get-in @rf-db/app-db
                                   [:user-input :pyodide :default :bb-web-ds-tools.views.pyodide/code])]
             (is (true? (:executed? applied)))
             (is (= 2 (count all-code)))
             (is (= "python" (:lang (peek all-code))))
             (is (= (:code (peek all-code)) py-code))
             (is (= 2 (count all-plots)))
             (is (= 2 (count @portal-submissions))))))))))
