(ns bb-web-ds-tools.workspaces.persistence-fx
  (:require
   [bb-web-ds-tools.workspaces.core :as ws]
   [cljs.core.async :refer [go]]
   [cljs.core.async.interop :refer-macros [<p!]]
   [clojure.string :as str]
   [cognitect.transit :as t]
   [datascript.core :as d]
   [re-frame.core :as rf]))

(defonce sqlite-lib (atom nil))
(defonce sql-db (atom nil))
(defonce worker (atom nil))

;; --- Transit Helpers ---

(def ^:private shared-writer (t/writer :json))
(def ^:private shared-reader (t/reader :json))

(defn transit-encode
  "Encodes a Clojure data structure to a Transit JSON string."
  [x]
  (t/write shared-writer x))

(defn transit-decode
  "Decodes a Transit JSON string to a Clojure data structure."
  [x]
  (t/read shared-reader x))

;; --- Persistence Logic --

(defn create-tables!
  "Creates the necessary tables in the SQLite database."
  [db]
  (let [sql (str/join "\n"
                      ["CREATE TABLE IF NOT EXISTS workspaces (id TEXT PRIMARY KEY, name TEXT, created_at INTEGER, updated_at INTEGER);"
                       "CREATE TABLE IF NOT EXISTS inputs (id TEXT PRIMARY KEY, workspace_id TEXT, type TEXT, name TEXT, content TEXT, metadata TEXT, updated_at INTEGER);"
                       "CREATE TABLE IF NOT EXISTS datasets (id TEXT PRIMARY KEY, name TEXT, content TEXT, created_at INTEGER);"])]
    (.exec db sql)))

(defn persist-all!
  "Dumps the current DataScript state to the SQLite database using pull queries
   (partiality-safe) and parameterized SQL statements."
  [db]
  (create-tables! db)
  (let [snapshot   @ws/conn
        workspaces (d/q '[:find [(pull ?e [:workspace/id :workspace/name
                                           :workspace/created-at :workspace/updated-at]) ...]
                          :where [?e :workspace/id]]
                        snapshot)
        inputs     (d/q '[:find [(pull ?e [:input/id :input/type :input/name
                                           :input/content :input/metadata :input/updated-at
                                           {:input/workspace [:workspace/id]}]) ...]
                          :where [?e :input/id]]
                        snapshot)]
    (.exec db "BEGIN TRANSACTION;")
    (try
      (.exec db "DELETE FROM workspaces; DELETE FROM inputs;")
      (doseq [{:workspace/keys [id name created-at updated-at]} workspaces]
        (.exec db #js {:sql "INSERT INTO workspaces (id, name, created_at, updated_at) VALUES (?, ?, ?, ?)"
                       :bind #js [(str id)
                                  (or name "")
                                  (if created-at (.getTime ^js created-at) 0)
                                  (if updated-at (.getTime ^js updated-at) 0)]}))
      (doseq [{:input/keys [id workspace type name content metadata updated-at]} inputs]
        (.exec db #js {:sql "INSERT INTO inputs (id, workspace_id, type, name, content, metadata, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
                       :bind #js [(str id)
                                  (str (:workspace/id workspace))
                                  (if (keyword? type) (subs (str type) 1) (str type))
                                  (or name "")
                                  (or content "")
                                  (pr-str (or metadata {}))
                                  (if updated-at (.getTime ^js updated-at) 0)]}))
      (.exec db "COMMIT;")
      (catch :default e
        (.exec db "ROLLBACK;")
        (throw e)))))

(defn persist-datasets!
  "Persists user datasets to the SQLite DB using parameterized bindings and Transit encoding."
  [db datasets-map]
  (create-tables! db)
  (.exec db "BEGIN TRANSACTION;")
  (try
    (.exec db "DELETE FROM datasets;")
    (doseq [[id dataset] datasets-map]
      (.exec db #js {:sql "INSERT INTO datasets (id, name, content, created_at) VALUES (?, ?, ?, ?)"
                     :bind #js [(str id)
                                (or (:name dataset) "")
                                (transit-encode dataset)
                                (or (:created-at dataset) (js/Date.now))]}))
    (.exec db "COMMIT;")
    (catch :default e
      (.exec db "ROLLBACK;")
      (throw e))))

(defn load-datasets-from-db
  "Loads datasets from the SQLite DB as a pure map."
  [db]
  (let [rows (.exec db #js {:sql "SELECT id, content FROM datasets"
                            :rowMode "array"
                            :returnValue "resultRows"})]
    (into {} (map (fn [[id content]] [id (transit-decode content)])) rows)))

(defn export-db
  "Exports the SQLite database as a binary blob.

  Args:
    db (object): The SQLite database instance.

  Returns:
    Blob: The database blob."
  [db]
  (persist-all! db) ;; Persist workspaces implicitly
  (let [capi (.. ^js @sqlite-lib -capi)
        p-db (.-pointer ^js db)
        bytes (.sqlite3_js_db_export ^js capi p-db)
        blob (new js/Blob (clj->js [bytes]) (clj->js {:type "application/x-sqlite3"}))]
    blob))

;; --- Init ---

(defn init-db!
  "Initializes the SQLite database via Web Worker.

  Returns:
    nil: Starts the worker."
  []
  (let [w (new js/Worker "js/compiled/persistence-worker.js" (clj->js {:type "module"}))]
    (reset! worker w)
    (set! (.-onmessage w) (fn [e] (js/console.log "Msg from worker:" (.-data e))))
    (js/console.log "Worker started.")))

;; --- Effects Registration ---

(rf/reg-fx
 :persistence/init
 (fn [_]
   (init-db!)))

(def ^:private datasets-storage-key "bb-web-ds-tools/datasets-v1")

(rf/reg-fx
 :persistence/save-datasets
 (fn [datasets]
   (if-let [^js db @sql-db]
     (persist-datasets! db datasets)
     (when (exists? js/localStorage)
       (try
         (.setItem js/localStorage datasets-storage-key (transit-encode (or datasets {})))
         (catch :default e
           (js/console.error "Failed to save datasets to localStorage:" e)))))))

(rf/reg-fx
 :persistence/load-datasets
 (fn [_]
   (if-let [^js db @sql-db]
     (let [datasets (load-datasets-from-db db)]
       (rf/dispatch [:bb-web-ds-tools.workspaces.persistence/datasets-loaded datasets]))
     (when (exists? js/localStorage)
       (try
         (when-let [raw (.getItem js/localStorage datasets-storage-key)]
           (let [datasets (transit-decode raw)]
             (rf/dispatch [:bb-web-ds-tools.workspaces.persistence/datasets-loaded datasets])))
         (catch :default e
           (js/console.error "Failed to load datasets from localStorage:" e)))))))

(rf/reg-fx
 :persistence/export
 (fn [datasets]
   (when-let [^js db @sql-db]
     (persist-datasets! db datasets)
     (when-let [blob (export-db db)]
       (let [url (js/URL.createObjectURL blob)
             a (.createElement js/document "a")]
         (set! (.-href a) url)
         (set! (.-download a) "bb-web-ds-tools.sqlite")
         (.appendChild js/document.body a)
         (.click a)
         (.removeChild js/document.body a)
         (js/URL.revokeObjectURL url))))))
