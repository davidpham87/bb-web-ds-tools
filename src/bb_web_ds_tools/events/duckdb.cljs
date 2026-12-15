(ns bb-web-ds-tools.events.duckdb
  "Shared DuckDB-WASM Re-frame state transitions, effects, and subscriptions."
  (:require [bb-web-ds-tools.portal :as portal]
            [bb-web-ds-tools.runtime.duckdb :as duckdb]
            [clojure.string :as str]
            [goog.object :as gobj]
            [re-frame.core :as rf]))

(def default-sql-code
  "SELECT 1 AS ok, version() AS duckdb_version;")

(def default-sql-status
  {:loading?   false
   :row-count  nil
   :elapsed-ms nil
   :error      nil})

(defn error-message
  "Extracts a human-readable string from an error object or string."
  [err]
  (cond
    (nil? err) "Unknown DuckDB error"
    (string? err) err
    (and (object? err) (gobj/get err "message")) (gobj/get err "message")
    :else (str err)))

(defn unsynced-datasets
  "Returns the subset of `datasets` not yet registered in DuckDB."
  [datasets]
  (let [registered (duckdb/registered-tables)]
    (into {}
          (keep (fn [[id ds]]
                  (when (and (map? ds) (sequential? (:data ds)) (seq (:data ds)))
                    (let [tname (if-not (str/blank? (str (or (:name ds) "")))
                                  (:name ds)
                                  (str id))
                          safe  (duckdb/sanitize-table-name tname)]
                      (when-not (contains? registered safe)
                        [id ds])))))
          datasets)))

(defn run-init-duckdb-fx!
  "Initializes DuckDB-WASM and invokes `on-success` or `on-error`."
  [{:keys [on-success on-error]}]
  (-> (duckdb/init!)
      (.then (fn [_] (when on-success (on-success))))
      (.catch (fn [err] (when on-error (on-error (error-message err)))))))

(defn run-sql-fx!
  "Ensures DuckDB is initialized, syncs unsynced datasets, and runs `sql`."
  [{:keys [sql datasets on-success on-error]}]
  (-> (duckdb/init!)
      (.then (fn [_]
               (when (seq datasets)
                 (let [unsynced (unsynced-datasets datasets)]
                   (when (seq unsynced)
                     (duckdb/sync-datasets! unsynced))))))
      (.then (fn [_] (duckdb/query! sql)))
      (.then (fn [res] (when on-success (on-success sql res))))
      (.catch (fn [err] (when on-error (on-error (error-message err)))))))

;; ---------------------------------------------------------------------------
;; Pure State Transitions
;; ---------------------------------------------------------------------------

(defn initial-runtime-state []
  {:status (if (duckdb/ready?) :ready :idle)
   :error nil})

(defn init-duckdb-fx-plan
  [rt-state fx-key]
  (cond
    (duckdb/ready?) {:runtime {:status :ready :error nil}}
    (= (:status rt-state) :initializing) {}
    :else {:runtime {:status :initializing :error nil}
           :fx [[fx-key]]}))

(defn sql-success-state
  [res]
  (let [rows (vec (or (:rows res) []))]
    {:runtime {:status :ready :error nil}
     :status  {:loading?   false
               :row-count  (:row-count res (count rows))
               :elapsed-ms (:elapsed-ms res)
               :error      nil}
     :rows    rows}))

(defn sql-error-state
  [msg]
  {:loading?   false
   :row-count  nil
   :elapsed-ms nil
   :error      msg})

;; ---------------------------------------------------------------------------
;; Shared Re-frame Events, FX & Subscriptions
;; ---------------------------------------------------------------------------

(rf/reg-fx
 ::init-duckdb-fx
 (fn [_]
   (run-init-duckdb-fx!
    {:on-success #(rf/dispatch [::init-success])
     :on-error   #(rf/dispatch [::init-error %])})))

(rf/reg-fx
 ::run-sql-fx
 (fn [opts]
   (run-sql-fx!
    (assoc opts
           :on-success #(rf/dispatch [::sql-success %1 %2])
           :on-error   #(rf/dispatch [::sql-error %])))))

(rf/reg-event-db
 ::initialize
 (fn [db _]
   (cond-> db
     (nil? (get-in db [:user-input :duckdb :default :code]))
     (assoc-in [:user-input :duckdb :default :code] default-sql-code)
     (nil? (::sql-status db))
     (assoc ::sql-status default-sql-status)
     (nil? (::runtime db))
     (assoc ::runtime (initial-runtime-state)))))

(rf/reg-sub ::sql-code
            (fn [db _] (get-in db [:user-input :duckdb :default :code] default-sql-code)))

(rf/reg-event-db ::set-sql-code
                 (fn [db [_ sql]] (assoc-in db [:user-input :duckdb :default :code] sql)))

(rf/reg-sub ::sql-status
            (fn [db _] (merge default-sql-status (::sql-status db))))

(rf/reg-sub ::runtime
            (fn [db _] (or (::runtime db) {:status (if (duckdb/ready?) :ready (duckdb/status)) :error nil})))

(rf/reg-event-fx
 ::init-duckdb
 (fn [{:keys [db]} _]
   (let [{:keys [runtime fx]} (init-duckdb-fx-plan (::runtime db) ::init-duckdb-fx)]
     (cond-> {}
       runtime (assoc :db (assoc db ::runtime runtime))
       fx      (assoc :fx fx)))))

(rf/reg-event-db ::init-success
                 (fn [db _] (assoc db ::runtime {:status :ready :error nil})))

(rf/reg-event-db ::init-error
                 (fn [db [_ msg]] (assoc db ::runtime {:status :error :error msg})))

(rf/reg-event-fx
 ::run-sql
 (fn [{:keys [db]} [_ sql]]
   (let [query-sql (or sql (get-in db [:user-input :duckdb :default :code] default-sql-code))]
     (if (str/blank? query-sql)
       {:db (assoc db ::sql-status (sql-error-state "Enter a SQL query to execute."))}
       {:db (cond-> (assoc db ::sql-status {:loading? true :row-count nil :elapsed-ms nil :error nil})
              (not (duckdb/ready?)) (assoc ::runtime {:status :initializing :error nil}))
        :fx [[::run-sql-fx {:sql query-sql :datasets (get-in db [:user-input :datasets :items])}]]}))))

(rf/reg-event-fx
 ::sql-success
 (fn [{:keys [db]} [_ sql res]]
   (let [{:keys [runtime status rows]} (sql-success-state res)]
     {:db (-> db (assoc ::runtime runtime) (assoc ::sql-status status))
      :fx [[:dispatch [::portal/submit sql :portal.viewer/code]]
           [:dispatch [::portal/submit rows :portal.viewer/table]]]})))

(rf/reg-event-fx
 ::sql-error
 (fn [{:keys [db]} [_ msg]]
   {:db (assoc db ::sql-status (sql-error-state msg))
    :fx [[:dispatch [::portal/submit {:type :error :text msg}]]]}))
