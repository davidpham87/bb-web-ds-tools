(ns bb-web-ds-tools.runtime.duckdb
  "DuckDB-WASM worker lifecycle, pure SQL/Arrow conversion helpers, and dataset
   registration/query API."
  (:require ["@duckdb/duckdb-wasm" :as duckdb]
            [clojure.string :as str]
            [goog.object :as gobj]))

;; --- State ---

(defonce state
  (atom {:status :idle
         :db nil
         :conn nil
         :worker nil
         :tables {}
         :error nil}))

(defonce ^:private pending-init (atom nil))
(defonce ^:private worker-object-url (atom nil))

(defn status
  "Returns the current DuckDB-WASM lifecycle status keyword."
  []
  (:status @state))

(defn ready?
  "Returns true when DuckDB-WASM is initialized with an active connection."
  []
  (and (= :ready (:status @state))
       (some? (:conn @state))))

(defn registered-tables
  "Returns the map of registered DuckDB tables keyed by sanitized table name."
  []
  (:tables @state))

;; --- Pure SQL & Arrow Helpers ---

(defn sanitize-table-name
  "Normalizes an arbitrary string or ident into a lowercase DuckDB table name.
   Non-alphanumeric/underscore runs become `_`, leading/trailing `_` are trimmed,
   digit-prefixed names get `t_`, and blank/empty names fall back to \"dataset\"."
  [s]
  (let [raw (cond
              (nil? s) ""
              (ident? s) (if-let [ns-part (namespace s)]
                           (str ns-part "_" (name s))
                           (name s))
              :else (str s))
        cleaned (-> raw
                    str/lower-case
                    (str/replace #"[^a-z0-9_]+" "_")
                    (str/replace #"^_+|_+$" ""))]
    (cond
      (str/blank? cleaned) "dataset"
      (re-find #"^[0-9]" cleaned) (str "t_" cleaned)
      :else cleaned)))

(defn quote-ident
  "Quotes a SQL identifier with double quotes, escaping internal `\"` as `\"\"`."
  [s]
  (let [raw (cond
              (nil? s) ""
              (ident? s) (if-let [ns-part (namespace s)]
                           (str ns-part "/" (name s))
                           (name s))
              :else (str s))]
    (str "\"" (str/replace raw "\"" "\"\"") "\"")))

(defn escape-sql-literal
  "Wraps a value in single quotes as a SQL string literal, escaping `'` as `''`."
  [s]
  (str "'" (str/replace (str (if (nil? s) "" s)) "'" "''") "'"))

(defn build-page-query
  "Builds `{:data-sql ... :count-sql ...}` for server/WASM-side filtering,
   sorting, and pagination."
  [{:keys [table columns filters sort-col sort-dir page rows-per-page]}]
  (let [quoted-table (quote-ident (sanitize-table-name table))
        select-cols  (if (seq columns)
                       (str/join ", " (map quote-ident columns))
                       "*")
        where-parts  (keep (fn [[col val]]
                             (let [v (when (some? val) (str val))]
                               (when (and v (not (str/blank? v)))
                                 (str "CAST(" (quote-ident col) " AS VARCHAR) ILIKE "
                                      (escape-sql-literal (str "%" v "%"))))))
                           filters)
        where-sql    (if (seq where-parts)
                       (str " WHERE " (str/join " AND " where-parts))
                       "")
        order-sql    (when (and (some? sort-col)
                                (not (and (string? sort-col) (str/blank? sort-col))))
                       (let [dir-kw (cond
                                      (keyword? sort-dir) sort-dir
                                      (string? sort-dir) (keyword (str/lower-case sort-dir))
                                      :else :asc)
                             dir    (if (= dir-kw :desc) "DESC" "ASC")]
                         (str " ORDER BY " (quote-ident sort-col) " " dir)))
        limit-n      (max 1 (int (or rows-per-page 25)))
        page-n       (max 0 (int (or page 0)))
        offset-n     (* page-n limit-n)]
    {:data-sql  (str "SELECT " select-cols " FROM " quoted-table where-sql order-sql
                     " LIMIT " limit-n " OFFSET " offset-n)
     :count-sql (str "SELECT COUNT(*) AS total FROM " quoted-table where-sql)}))

(def ^:private max-arrow-depth 16)

(declare arrow-value->clj)

(defn- arrow-coll->clj
  [v depth]
  (let [next-depth (inc depth)]
    (cond
      (map? v)
      (reduce-kv (fn [acc k val]
                   (assoc acc (if (string? k) (keyword k) k)
                          (arrow-value->clj val next-depth)))
                 {}
                 v)

      (vector? v)
      (mapv #(arrow-value->clj % next-depth) v)

      (coll? v)
      (into [] (map #(arrow-value->clj % next-depth)) v)

      (js/Array.isArray v)
      (mapv #(arrow-value->clj % next-depth) (array-seq v))

      :else
      (mapv #(arrow-value->clj % next-depth) (array-seq (js/Array.from v))))))

(defn- arrow-obj->clj
  [v depth]
  (let [next-depth (inc depth)]
    (cond
      (fn? (unchecked-get v "toJSON"))
      (arrow-value->clj (js-invoke v "toJSON") next-depth)

      (object? v)
      (reduce (fn [acc k]
                (assoc acc (keyword k)
                       (arrow-value->clj (unchecked-get v k) next-depth)))
              {}
              (js/Object.keys v))

      :else v)))

(defn arrow-value->clj
  "Recursively converts Arrow/DuckDB JS values into immutable CLJS values,
   guarded against cyclic `toJSON` objects beyond depth 16."
  ([v] (arrow-value->clj v 0))
  ([v depth]
   (cond
     (nil? v) nil
     (= (goog/typeOf v) "bigint")
     (let [n (js/Number v)]
       (if (<= (js/Math.abs n) js/Number.MAX_SAFE_INTEGER) n (str v)))
     (or (string? v) (number? v) (boolean? v) (keyword? v) (symbol? v)) v
     (>= depth max-arrow-depth) (str v)
     (instance? js/Date v) (.toISOString ^js v)
     (unchecked-get v (js/Symbol.for "isArrowBigNum")) (str v)
     (or (map? v) (coll? v) (js/Array.isArray v) (js/ArrayBuffer.isView v))
     (arrow-coll->clj v depth)
     :else (arrow-obj->clj v depth))))

(defn arrow-table->result
  "Extracts column keywords, column names, and converted CLJS row maps from an
   Apache Arrow Table into `{:columns :column-names :rows :row-count :elapsed-ms}`."
  [^js table elapsed-ms]
  (if-not table
    {:columns []
     :column-names []
     :rows []
     :row-count 0
     :elapsed-ms elapsed-ms}
    (let [^js schema (unchecked-get table "schema")
          fields-arr (when schema (unchecked-get schema "fields"))
          col-names  (if fields-arr
                       (mapv (fn [^js f] (str (unchecked-get f "name")))
                             (array-seq fields-arr))
                       [])
          cols       (mapv keyword col-names)
          raw-rows   (if (fn? (unchecked-get table "toArray"))
                       (array-seq (js-invoke table "toArray"))
                       [])
          rows       (mapv (fn [^js row]
                             (let [json-obj (if (and row (fn? (unchecked-get row "toJSON")))
                                              (js-invoke row "toJSON")
                                              row)]
                               (arrow-value->clj json-obj)))
                           raw-rows)]
      {:columns cols
       :column-names col-names
       :rows rows
       :row-count (count rows)
       :elapsed-ms elapsed-ms})))

;; --- Worker Lifecycle & Query API ---

(defn- now-ms []
  (if (and (exists? js/performance) (fn? (gobj/get js/performance "now")))
    (.now js/performance)
    (.now js/Date)))

(defn- error-message [err]
  (cond
    (nil? err) "Unknown DuckDB error"
    (string? err) err
    :else (or (gobj/get err "message") (str err))))

(defn- revoke-worker-url! []
  (when-let [url @worker-object-url]
    (reset! worker-object-url nil)
    (when (and (exists? js/URL) (fn? (gobj/get js/URL "revokeObjectURL")))
      (try
        (.revokeObjectURL js/URL url)
        (catch :default _ nil)))))

(defn- create-browser-worker [^js bundle]
  (let [main-worker (gobj/get bundle "mainWorker")]
    (when (str/blank? (str (or main-worker "")))
      (throw (js/Error. "DuckDB bundle does not define mainWorker")))
    (let [script     (str "importScripts(" (js/JSON.stringify main-worker) ");")
          blob       (js/Blob. #js [script] #js {:type "application/javascript"})
          worker-url (.createObjectURL js/URL blob)
          worker     (js/Worker. worker-url)]
      (reset! worker-object-url worker-url)
      worker)))

(defn- default-logger []
  (let [ConsoleLogger (gobj/get duckdb "ConsoleLogger")
        LogLevel      (gobj/get duckdb "LogLevel")
        warn-level    (if LogLevel (gobj/get LogLevel "WARNING") 3)]
    (new ConsoleLogger warn-level)))

(defn init!
  "Idempotently initializes the DuckDB-WASM worker and database connection.
   Optional `opts` map supports custom `:bundle`, `:worker`, `:db`, `:logger`,
   and `:skip-instantiate?` for testing or custom hosting."
  ([] (init! nil))
  ([opts]
   (cond
     (ready?)
     (js/Promise.resolve {:db (:db @state) :conn (:conn @state)})

     @pending-init
     @pending-init

     :else
     (do
       (swap! state assoc :status :initializing :error nil)
       (let [p (-> (cond
                     (:bundle opts) (js/Promise.resolve (:bundle opts))
                     (:db opts)     (js/Promise.resolve #js {})
                     :else          (let [bundles (js-invoke duckdb "getJsDelivrBundles")]
                                      (js-invoke duckdb "selectBundle" bundles)))
                   (.then (fn [^js bundle]
                            (let [worker      (cond
                                                (contains? opts :worker) (:worker opts)
                                                (:db opts)               nil
                                                :else                    (create-browser-worker bundle))
                                  logger      (or (:logger opts) (default-logger))
                                  AsyncDuckDB (gobj/get duckdb "AsyncDuckDB")
                                  ^js db      (or (:db opts) (new AsyncDuckDB logger worker))
                                  main-mod    (when bundle (gobj/get bundle "mainModule"))
                                  pthread-w   (when bundle (gobj/get bundle "pthreadWorker"))]
                              (-> (if (and (fn? (gobj/get db "instantiate"))
                                           (not (:skip-instantiate? opts)))
                                    (js-invoke db "instantiate" main-mod pthread-w)
                                    (js/Promise.resolve nil))
                                  (.then (fn [_]
                                           (revoke-worker-url!)
                                           (js-invoke db "connect")))
                                  (.then (fn [^js conn]
                                           (reset! pending-init nil)
                                           (swap! state assoc
                                                  :status :ready
                                                  :db db
                                                  :conn conn
                                                  :worker worker
                                                  :error nil)
                                           {:db db :conn conn}))
                                  (.catch (fn [err]
                                            (when (and worker (fn? (gobj/get worker "terminate")))
                                              (try (js-invoke worker "terminate")
                                                   (catch :default _ nil)))
                                            (js/Promise.reject err)))))))
                   (.catch (fn [err]
                             (reset! pending-init nil)
                             (revoke-worker-url!)
                             (swap! state assoc
                                    :status :error
                                    :db nil
                                    :conn nil
                                    :worker nil
                                    :error (error-message err))
                             (js/Promise.reject err))))]
         (reset! pending-init p)
         p)))))

(defn query!
  "Executes a SQL query on DuckDB-WASM and resolves to an `arrow-table->result` map."
  [sql]
  (-> (init!)
      (.then (fn [{:keys [^js conn]}]
               (let [t0 (now-ms)]
                 (-> (js-invoke conn "query" sql)
                     (.then (fn [^js table]
                              (arrow-table->result table (- (now-ms) t0))))))))))

(defn- register-file-and-create-table!
  [table-name ext text read-fn-sql]
  (let [safe-name (sanitize-table-name table-name)
        fname     (str safe-name "." ext)
        quoted-t  (quote-ident safe-name)
        t0        (now-ms)]
    (-> (init!)
        (.then (fn [{:keys [^js db ^js conn]}]
                 (-> (js-invoke db "registerFileText" fname (or text ""))
                     (.then (fn [_]
                              (js-invoke conn "query"
                                         (str "CREATE OR REPLACE TABLE " quoted-t
                                              " AS SELECT * FROM " read-fn-sql "("
                                              (escape-sql-literal fname)
                                              (when (= ext "csv") ", header=true")
                                              ")"))))
                     (.then (fn [_]
                              (js-invoke conn "query"
                                         (str "SELECT COUNT(*) AS cnt FROM " quoted-t))))
                     (.then (fn [^js count-table]
                              (let [cnt-res   (arrow-table->result count-table 0)
                                    first-row (first (:rows cnt-res))
                                    row-count (long (or (:cnt first-row)
                                                        (first (vals first-row))
                                                        0))]
                                (-> (js-invoke conn "query"
                                               (str "SELECT * FROM " quoted-t " LIMIT 0"))
                                    (.then (fn [^js schema-table]
                                             (let [schema-res (arrow-table->result schema-table 0)
                                                   elapsed    (- (now-ms) t0)
                                                   info       {:table safe-name
                                                               :row-count row-count
                                                               :columns (:columns schema-res)
                                                               :column-names (:column-names schema-res)
                                                               :elapsed-ms elapsed}]
                                               (swap! state assoc-in [:tables safe-name] info)
                                               info)))))))))))))

(defn register-csv!
  "Registers CSV text as a DuckDB virtual file and materializes it into a table."
  [table-name csv-text]
  (register-file-and-create-table! table-name "csv" (or csv-text "") "read_csv_auto"))

(defn register-json!
  "Registers JSON text as a DuckDB virtual file and materializes it into a table."
  [table-name json-text]
  (register-file-and-create-table! table-name "json" (or json-text "[]") "read_json_auto"))

(defn register-rows!
  "Strips `:_uuid`, serializes CLJS row maps to JSON, and registers them in DuckDB."
  [table-name rows]
  (let [clean-rows (mapv #(dissoc % :_uuid) (or rows []))]
    (if (empty? clean-rows)
      (let [safe-name (sanitize-table-name table-name)
            info      {:table safe-name
                       :row-count 0
                       :columns []
                       :column-names []
                       :elapsed-ms 0}]
        (-> (init!)
            (.then (fn [_]
                     (swap! state assoc-in [:tables safe-name] info)
                     info))))
      (register-json! table-name (js/JSON.stringify (clj->js clean-rows))))))

(defn query-page!
  "Executes `:count-sql` and `:data-sql` from `build-page-query` and returns
   `{:page-data :total-rows :columns :elapsed-ms}`."
  [opts]
  (let [{:keys [data-sql count-sql]} (build-page-query opts)
        t0 (now-ms)]
    (-> (query! count-sql)
        (.then (fn [count-res]
                 (let [first-row  (first (:rows count-res))
                       total-rows (long (or (:total first-row)
                                            (first (vals first-row))
                                            0))]
                   (-> (query! data-sql)
                       (.then (fn [data-res]
                                {:page-data  (:rows data-res)
                                 :total-rows total-rows
                                 :columns    (:columns data-res)
                                 :elapsed-ms (- (now-ms) t0)})))))))))

(defn summarize-table!
  "Executes DuckDB `SUMMARIZE` on the sanitized table name."
  [table-name]
  (query! (str "SUMMARIZE " (quote-ident (sanitize-table-name table-name)))))

(defn sync-datasets!
  "Sequentially registers every non-empty dataset from `[:user-input :datasets :items]`
   into DuckDB-WASM."
  [datasets-map]
  (let [entries (into []
                      (keep (fn [[id ds]]
                              (when (and (map? ds)
                                         (sequential? (:data ds))
                                         (seq (:data ds)))
                                (let [tname (if-not (str/blank? (str (or (:name ds) "")))
                                              (:name ds)
                                              (str id))]
                                  [tname (:data ds)]))))
                      (or datasets-map {}))]
    (-> (init!)
        (.then (fn [_]
                 (reduce (fn [p [tname rows]]
                           (.then p (fn [acc]
                                      (.then (register-rows! tname rows)
                                             (fn [info] (conj acc info))))))
                         (js/Promise.resolve [])
                         entries))))))

(defn terminate!
  "Closes the active connection, terminates the DuckDB instance and worker,
   revokes any lingering Blob URL, and resets state to `:idle`."
  []
  (let [{:keys [^js conn ^js db ^js worker]} @state]
    (reset! pending-init nil)
    (revoke-worker-url!)
    (-> (if (and conn (fn? (gobj/get conn "close")))
          (-> (js-invoke conn "close") (.catch (fn [_] nil)))
          (js/Promise.resolve nil))
        (.then (fn [_]
                 (if (and db (fn? (gobj/get db "terminate")))
                   (-> (js-invoke db "terminate") (.catch (fn [_] nil)))
                   (js/Promise.resolve nil))))
        (.then (fn [_]
                 (when (and worker (fn? (gobj/get worker "terminate")))
                   (try (js-invoke worker "terminate")
                        (catch :default _ nil)))
                 (reset! state {:status :idle
                                :db nil
                                :conn nil
                                :worker nil
                                :tables {}
                                :error nil})
                 :idle)))))
