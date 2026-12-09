(ns bb-web-ds-tools.runtime.duckdb-test
  (:require [cljs.test :refer-macros [deftest is testing async use-fixtures]]
            [clojure.string :as str]
            [day8.re-frame.test :as rf-test]
            [re-frame.core :as rf]
            [re-frame.db :as rf-db]
            [re-frame.registrar :as registrar]
            [bb-web-ds-tools.runtime.duckdb :as duckdb]
            [bb-web-ds-tools.test-setup :as setup]))

(use-fixtures :each setup/suppress-re-frame-warnings)

;; --- Pure Helper Unit Tests ---

(deftest sanitize-table-name-test
  (testing "normalizes valid and messy table names"
    (is (= "sales" (duckdb/sanitize-table-name "sales")))
    (is (= "sales_data_2024_csv" (duckdb/sanitize-table-name "Sales Data (2024).csv")))
    (is (= "my_table" (duckdb/sanitize-table-name :my-table)))
    (is (= "ns_users" (duckdb/sanitize-table-name :ns/users))))

  (testing "prefixes digit-starting names with t_"
    (is (= "t_2024_sales" (duckdb/sanitize-table-name "2024_sales")))
    (is (= "t_007" (duckdb/sanitize-table-name "007"))))

  (testing "falls back to \"dataset\" when empty or non-alphanumeric"
    (is (= "dataset" (duckdb/sanitize-table-name nil)))
    (is (= "dataset" (duckdb/sanitize-table-name "")))
    (is (= "dataset" (duckdb/sanitize-table-name "   ")))
    (is (= "dataset" (duckdb/sanitize-table-name "---")))
    (is (= "dataset" (duckdb/sanitize-table-name "!@#$")))))

(deftest quote-ident-and-literal-test
  (testing "quote-ident wraps in double quotes and escapes embedded quotes"
    (is (= "\"users\"" (duckdb/quote-ident "users")))
    (is (= "\"user_id\"" (duckdb/quote-ident :user_id)))
    (is (= "\"price/unit\"" (duckdb/quote-ident :price/unit)))
    (is (= "\"a\"\"b\"" (duckdb/quote-ident "a\"b"))))

  (testing "escape-sql-literal wraps in single quotes and escapes single quotes"
    (is (= "'hello'" (duckdb/escape-sql-literal "hello")))
    (is (= "'O''Reilly'" (duckdb/escape-sql-literal "O'Reilly")))
    (is (= "''" (duckdb/escape-sql-literal nil)))))

(deftest build-page-query-test
  (testing "builds basic paginated query without filters or sort"
    (let [{:keys [data-sql count-sql]}
          (duckdb/build-page-query {:table "orders" :page 0 :rows-per-page 10})]
      (is (= "SELECT * FROM \"orders\" LIMIT 10 OFFSET 0" data-sql))
      (is (= "SELECT COUNT(*) AS total FROM \"orders\"" count-sql))))

  (testing "builds query with selected columns, filters, sorting, and offset"
    (let [{:keys [data-sql count-sql]}
          (duckdb/build-page-query {:table "2024 Orders"
                                    :columns [:id :customer]
                                    :filters {:customer "O'Brien" :empty "   " :nil-val nil}
                                    :sort-col :id
                                    :sort-dir :desc
                                    :page 2
                                    :rows-per-page 15})]
      (is (= "SELECT \"id\", \"customer\" FROM \"t_2024_orders\" WHERE CAST(\"customer\" AS VARCHAR) ILIKE '%O''Brien%' ORDER BY \"id\" DESC LIMIT 15 OFFSET 30"
             data-sql))
      (is (= "SELECT COUNT(*) AS total FROM \"t_2024_orders\" WHERE CAST(\"customer\" AS VARCHAR) ILIKE '%O''Brien%'"
             count-sql))))

  (testing "supports ascending sort direction"
    (let [{:keys [data-sql]}
          (duckdb/build-page-query {:table "items"
                                    :sort-col :price
                                    :sort-dir :asc
                                    :page 1
                                    :rows-per-page 25})]
      (is (= "SELECT * FROM \"items\" ORDER BY \"price\" ASC LIMIT 25 OFFSET 25"
             data-sql)))))

(deftest arrow-value-and-table-test
  (testing "arrow-value->clj converts BigInt, Date, Arrays, objects, and toJSON values"
    (is (nil? (duckdb/arrow-value->clj nil)))
    (is (= "ok" (duckdb/arrow-value->clj "ok")))
    (is (= 42 (duckdb/arrow-value->clj (js/BigInt 42))))
    (is (= 9007199254740991 (duckdb/arrow-value->clj (js/BigInt "9007199254740991"))))
    (is (= "9007199254740992" (duckdb/arrow-value->clj (js/BigInt "9007199254740992"))))
    (is (= "-9007199254740993" (duckdb/arrow-value->clj (js/BigInt "-9007199254740993"))))

    (let [d (js/Date. "2024-06-15T12:30:00.000Z")]
      (is (= "2024-06-15T12:30:00.000Z" (duckdb/arrow-value->clj d))))

    (let [nested #js [(js/BigInt 7)
                      (js/Date. "2024-01-01T00:00:00.000Z")
                      #js {:x 1 :huge (js/BigInt "9007199254740999")}]]
      (is (= [7 "2024-01-01T00:00:00.000Z" {:x 1 :huge "9007199254740999"}]
             (duckdb/arrow-value->clj nested))))

    (let [with-to-json #js {:toJSON (fn [] #js {:nested (js/BigInt 99)})}]
      (is (= {:nested 99} (duckdb/arrow-value->clj with-to-json))))

    ;; Apache Arrow v17 StructRow/MapRow Proxy regression (`has` trap returns false for "toJSON")
    (let [proxy-row (js/Proxy.
                     #js {:toJSON (fn [] #js {:cnt (js/BigInt 50000)})}
                     #js {:has (fn [_ k] (not= k "toJSON"))})]
      (is (= {:cnt 50000} (duckdb/arrow-value->clj proxy-row)))))

  (testing "arrow-table->result extracts columns, column-names, rows, row-count, and elapsed-ms"
    (let [proxy-row-1 (js/Proxy.
                       #js {:toJSON (fn [] #js {:id 1 :score 9.5 :big_id (js/BigInt "9007199254740995")})}
                       #js {:has (fn [_ _] false)})
          mock-table  #js {:schema #js {:fields #js [#js {:name "id"}
                                                     #js {:name "score"}
                                                     #js {:name "big_id"}]}
                           :toArray (fn []
                                      #js [proxy-row-1
                                           #js {:toJSON (fn []
                                                          #js {:id 2
                                                               :score 8.0
                                                               :big_id (js/BigInt 2)})}])}
          res (duckdb/arrow-table->result mock-table 12.34)]
      (is (= [:id :score :big_id] (:columns res)))
      (is (= ["id" "score" "big_id"] (:column-names res)))
      (is (= [{:id 1 :score 9.5 :big_id "9007199254740995"}
              {:id 2 :score 8.0 :big_id 2}]
             (:rows res)))
      (is (= 2 (:row-count res)))
      (is (= 12.34 (:elapsed-ms res))))

    (is (= {:columns [] :column-names [] :rows [] :row-count 0 :elapsed-ms 0}
           (duckdb/arrow-table->result nil 0)))))

;; --- Worker Lifecycle & Query API Mock Tests ---

(defn- make-mock-table [field-names row-objs]
  #js {:schema #js {:fields (into-array (map #(clj->js {:name %}) field-names))}
       :toArray (fn []
                  (into-array (map (fn [obj] #js {:toJSON (fn [] obj)}) row-objs)))})

(deftest worker-lifecycle-and-operations-test
  (async done
         (let [executed-sqls   (atom [])
               registered-text (atom {})
               closed?         (atom false)
               db-terminated?  (atom false)
               wrk-terminated? (atom false)
               mock-conn       #js {:query (fn [sql]
                                             (swap! executed-sqls conj sql)
                                             (cond
                                               (str/includes? sql "COUNT(*) AS cnt")
                                               (js/Promise.resolve
                                                (make-mock-table ["cnt"] [#js {:cnt (js/BigInt 2)}]))

                                               (str/includes? sql "COUNT(*) AS total")
                                               (js/Promise.resolve
                                                (make-mock-table ["total"] [#js {:total (js/BigInt 2)}]))

                                               (str/includes? sql "LIMIT 0")
                                               (js/Promise.resolve
                                                (make-mock-table ["id" "name"] []))

                                               (str/starts-with? sql "SUMMARIZE ")
                                               (js/Promise.resolve
                                                (make-mock-table ["column_name" "count"]
                                                                 [#js {:column_name "id" :count (js/BigInt 2)}]))

                                               :else
                                               (js/Promise.resolve
                                                (make-mock-table ["id" "name"]
                                                                 [#js {:id 1 :name "Alice"}
                                                                  #js {:id 2 :name "Bob"}]))))
                                    :close (fn []
                                             (reset! closed? true)
                                             (js/Promise.resolve nil))}
               mock-db         #js {:instantiate (fn [_ _] (js/Promise.resolve nil))
                                    :connect (fn [] (js/Promise.resolve mock-conn))
                                    :registerFileText (fn [fname txt]
                                                        (swap! registered-text assoc fname txt)
                                                        (js/Promise.resolve nil))
                                    :terminate (fn []
                                                 (reset! db-terminated? true)
                                                 (js/Promise.resolve nil))}
               mock-worker     #js {:terminate (fn [] (reset! wrk-terminated? true))}
               mock-bundle     #js {:mainModule "mock.wasm" :mainWorker "mock.worker.js" :pthreadWorker nil}]
           (reset! duckdb/state {:status :idle :db nil :conn nil :worker nil :tables {} :error nil})
           (-> (duckdb/init! {:db mock-db :worker mock-worker :bundle mock-bundle})
               (.then (fn [_]
                        (is (= :ready (duckdb/status)))
                        (is (true? (duckdb/ready?)))
                        ;; Idempotent second init!
                        (duckdb/init!)))
               (.then (fn [_]
                        (duckdb/register-csv! "Users 2024" "id,name\n1,Alice\n2,Bob\n")))
               (.then (fn [csv-info]
                        (is (= "users_2024" (:table csv-info)))
                        (is (= 2 (:row-count csv-info)))
                        (is (= [:id :name] (:columns csv-info)))
                        (is (= "id,name\n1,Alice\n2,Bob\n" (get @registered-text "users_2024.csv")))
                        (is (contains? (duckdb/registered-tables) "users_2024"))
                        (duckdb/register-rows! "Clean Rows" [{:_uuid "u1" :id 10 :name "Zoe"}])))
               (.then (fn [rows-info]
                        (is (= "clean_rows" (:table rows-info)))
                        (is (not (str/includes? (get @registered-text "clean_rows.json") "_uuid")))
                        (duckdb/query-page! {:table "users_2024"
                                             :filters {:name "ali"}
                                             :sort-col :id
                                             :sort-dir :asc
                                             :page 0
                                             :rows-per-page 10})))
               (.then (fn [page-res]
                        (is (= 2 (:total-rows page-res)))
                        (is (= 2 (count (:page-data page-res))))
                        (is (= [:id :name] (:columns page-res)))
                        (duckdb/summarize-table! "Users 2024")))
               (.then (fn [sum-res]
                        (is (= ["column_name" "count"] (:column-names sum-res)))
                        (is (some #(= "SUMMARIZE \"users_2024\"" %) @executed-sqls))
                        (duckdb/sync-datasets!
                         {"d1" {:id "d1" :name "Synced DS" :data [{:_uuid "x" :a 1}]}
                          "d2" {:id "d2" :name "Empty DS" :data []}})))
               (.then (fn [sync-res]
                        (is (= 1 (count sync-res)))
                        (is (= "synced_ds" (:table (first sync-res))))
                        (duckdb/terminate!)))
               (.then (fn [_]
                        (is @closed?)
                        (is @db-terminated?)
                        (is @wrk-terminated?)
                        (is (= :idle (duckdb/status)))
                        (is (false? (duckdb/ready?)))
                        (is (empty? (duckdb/registered-tables)))))
               (.catch (fn [err]
                         (is false (str "Unexpected async test failure: " err))))
               (.finally (fn []
                           (reset! duckdb/state {:status :idle :db nil :conn nil :worker nil :tables {} :error nil})
                           (done)))))))

;; --- Re-frame Integration Tests (Browser / Karma where view namespaces are loaded) ---

(deftest datasets-duckdb-reframe-integration-test
  (when (registrar/get-handler :event :bb-web-ds-tools.views.datasets/duckdb-set-sql)
    (let [captured-fx  (atom [])
          portal-calls (atom [])]
      (rf-test/run-test-sync
       (reset! rf-db/app-db {})
       (rf/reg-fx :bb-web-ds-tools.views.datasets/http-fetch-text (fn [_] nil))
       (rf/reg-fx :portal/submit (fn [v] (swap! portal-calls conj v)))
       (rf/reg-fx :bb-web-ds-tools.views.datasets/duckdb-init-fx
                  (fn [opts] (swap! captured-fx conj [:init opts])))
       (rf/reg-fx :bb-web-ds-tools.views.datasets/duckdb-sync-fx
                  (fn [opts] (swap! captured-fx conj [:sync opts])))
       (rf/reg-fx :bb-web-ds-tools.views.datasets/duckdb-query-fx
                  (fn [opts] (swap! captured-fx conj [:query opts])))
       (rf/reg-fx :bb-web-ds-tools.views.datasets/duckdb-import-csv-fx
                  (fn [opts] (swap! captured-fx conj [:import opts])))

       (rf/dispatch [:bb-web-ds-tools.views.datasets/initialize])

       (testing "duckdb-init transitions to :initializing and emits init fx"
         (rf/dispatch [:bb-web-ds-tools.views.datasets/duckdb-init])
         (let [st @(rf/subscribe [:bb-web-ds-tools.views.datasets/duckdb-state])
               [fx-kind _] (peek @captured-fx)]
           (is (= :initializing (:status st)))
           (is (true? (:loading? st)))
           (is (= :init fx-kind))))

       (testing "duckdb-set-sql updates SQL text in app-db"
         (rf/dispatch [:bb-web-ds-tools.views.datasets/duckdb-set-sql "SELECT 42 AS answer"])
         (is (= "SELECT 42 AS answer"
                (:sql @(rf/subscribe [:bb-web-ds-tools.views.datasets/duckdb-state])))))

       (testing "duckdb-result updates query result and clears error/loading"
         (rf/dispatch [:bb-web-ds-tools.views.datasets/duckdb-error "boom"])
         (is (= "boom" (:error @(rf/subscribe [:bb-web-ds-tools.views.datasets/duckdb-state]))))

         (rf/dispatch [:bb-web-ds-tools.views.datasets/duckdb-result
                       {:columns [:answer]
                        :column-names ["answer"]
                        :rows [{:answer 42}]
                        :row-count 1
                        :elapsed-ms 3.25}])
         (let [st @(rf/subscribe [:bb-web-ds-tools.views.datasets/duckdb-state])]
           (is (= :ready (:status st)))
           (is (false? (:loading? st)))
           (is (nil? (:error st)))
           (is (= [{:answer 42}] (get-in st [:result :rows])))))

       (testing "duckdb-send-to-portal submits query result rows with table viewer"
         (rf/dispatch [:bb-web-ds-tools.views.datasets/duckdb-send-to-portal])
         (is (= 1 (count @portal-calls)))
         (is (= [{:answer 42}] (first @portal-calls)))
         (is (= :portal.viewer/table (:portal.viewer/default (meta (first @portal-calls))))))

       (testing "duckdb-save-result-as-dataset creates a new dataset in :items"
         (let [before-count (count @(rf/subscribe [:bb-web-ds-tools.views.datasets/items]))]
           (rf/dispatch [:bb-web-ds-tools.views.datasets/duckdb-save-result-as-dataset "SQL Output"])
           (let [items @(rf/subscribe [:bb-web-ds-tools.views.datasets/items])
                 active-id @(rf/subscribe [:bb-web-ds-tools.views.datasets/active-dataset-id])
                 saved (get items active-id)]
             (is (= (inc before-count) (count items)))
             (is (= "SQL Output" (:name saved)))
             (is (= [42] (mapv :answer (:data saved)))))))

       (testing "duckdb-sync-active, duckdb-run-query, and duckdb-summarize emit fx cleanly"
         (rf/dispatch [:bb-web-ds-tools.views.datasets/duckdb-sync-active])
         (let [[fx-kind fx-opts] (peek @captured-fx)
               st @(rf/subscribe [:bb-web-ds-tools.views.datasets/duckdb-state])]
           (is (= :sync fx-kind))
           (is (= "sql_output" (:table-name fx-opts)))
           (is (= "sql_output" (:table-name st))))

         (rf/dispatch [:bb-web-ds-tools.views.datasets/duckdb-run-query "SELECT * FROM \"sql_output\""])
         (let [[fx-kind fx-opts] (peek @captured-fx)]
           (is (= :query fx-kind))
           (is (= "SELECT * FROM \"sql_output\"" (:sql fx-opts))))

         (rf/dispatch [:bb-web-ds-tools.views.datasets/duckdb-summarize])
         (let [[fx-kind fx-opts] (peek @captured-fx)
               st @(rf/subscribe [:bb-web-ds-tools.views.datasets/duckdb-state])]
           (is (= :query fx-kind))
           (is (= "sql_output" (:summarize-table fx-opts)))
           (is (= "SUMMARIZE \"sql_output\"" (:sql st)))))

       (testing "duckdb-import-csv-file triggers fx without stuffing CSV rows into :items"
         (let [items-before @(rf/subscribe [:bb-web-ds-tools.views.datasets/items])]
           (rf/dispatch [:bb-web-ds-tools.views.datasets/duckdb-import-csv-file
                         {:file-name "huge_metrics.csv" :csv-text "a,b\n1,2\n"}])
           (let [st @(rf/subscribe [:bb-web-ds-tools.views.datasets/duckdb-state])
                 [fx-kind fx-opts] (peek @captured-fx)]
             (is (= :import fx-kind))
             (is (= "huge_metrics" (:table-name fx-opts)))
             (is (= "SELECT * FROM \"huge_metrics\" LIMIT 25" (:sql st)))
             (is (true? (:loading? st)))
             (is (= items-before @(rf/subscribe [:bb-web-ds-tools.views.datasets/items]))))))))))

(deftest honeysql-duckdb-reframe-integration-test
  (when (registrar/get-handler :event :honeysql/run-duckdb)
    (let [captured-fx  (atom [])
          portal-calls (atom [])]
      (rf-test/run-test-sync
       (reset! rf-db/app-db {})
       (rf/reg-fx :bb-web-ds-tools.views.datasets/http-fetch-text (fn [_] nil))
       (rf/reg-fx :honeysql/run-duckdb-fx
                  (fn [opts] (swap! captured-fx conj opts)))
       (rf/reg-fx :bb-web-ds-tools.views.honeysql/run-duckdb-fx
                  (fn [opts] (swap! captured-fx conj opts)))
       (rf/reg-fx :portal/submit
                  (fn [v] (swap! portal-calls conj v)))

       (rf/dispatch [:honeysql/initialize])
       (rf/dispatch [:bb-web-ds-tools.views.datasets/initialize])
       (rf/dispatch [:bb-web-ds-tools.views.datasets/add-dataset
                     {:id "ds-1" :name "users" :data [{:id 1 :username "alice" :active true}]}])

       (testing "run-duckdb compiles valid HoneySQL and emits fx with datasets"
         (rf/dispatch [:honeysql/update-input "{:select [:id :username] :from [:users]}"])
         (rf/dispatch [:honeysql/run-duckdb])
         (let [sql      @(rf/subscribe [:honeysql/output])
               duck-st  @(rf/subscribe [:honeysql/duckdb-state])
               fx-opts  (peek @captured-fx)]
           (is (= "SELECT id, username FROM users" sql))
           (is (true? (:loading? duck-st)))
           (is (nil? (:error duck-st)))
           (is (= sql (:sql fx-opts)))
           (is (contains? (:datasets fx-opts) "ds-1"))))

       (testing "honeysql/duckdb-result and send-to-portal update state and emit portal fx"
         (rf/dispatch [:honeysql/duckdb-result
                       {:columns [:id :username]
                        :column-names ["id" "username"]
                        :rows [{:id 1 :username "alice"}]
                        :row-count 1
                        :elapsed-ms 2.1}])
         (let [duck-st @(rf/subscribe [:honeysql/duckdb-state])]
           (is (false? (:loading? duck-st)))
           (is (= [{:id 1 :username "alice"}] (get-in duck-st [:result :rows])))
           (rf/dispatch [:honeysql/duckdb-send-to-portal])
           (is (= 1 (count @portal-calls)))))

       (testing "run-duckdb handles invalid HoneySQL syntax without invoking DuckDB fx"
         (let [fx-count-before (count @captured-fx)]
           (rf/dispatch [:honeysql/update-input "{:invalid"])
           (rf/dispatch [:honeysql/run-duckdb])
           (let [output  @(rf/subscribe [:honeysql/output])
                 duck-st @(rf/subscribe [:honeysql/duckdb-state])]
             (is (str/includes? output "Error"))
             (is (false? (:loading? duck-st)))
             (is (string? (:error duck-st)))
             (is (= fx-count-before (count @captured-fx))))))))))
