(ns bb-web-ds-tools.views.datasets
  (:require [reagent.core :as r]
            [re-frame.core :as rf]
            [cljs.reader :as reader]
            [clojure.string :as str]
            [bb-web-ds-tools.components.common :as c]
            [bb-web-ds-tools.components.editor :as editor]
            [bb-web-ds-tools.components.layout :as l]
            [bb-web-ds-tools.components.layout.tool-view :refer [tool-view]]
            [bb-web-ds-tools.components.navigation :as nav]
            [bb-web-ds-tools.components.workspace-shell :as ws-shell]
            [bb-web-ds-tools.domain.formats :as formats]
            [bb-web-ds-tools.portal :as portal :refer [portal-frame portal-panel]]
            [bb-web-ds-tools.events.settings :as settings-events]
            [bb-web-ds-tools.theme :as t]
            [bb-web-ds-tools.utils.dataset-processing :as dp]
            [bb-web-ds-tools.vfs.core :as vfs]
            [bb-web-ds-tools.vfs.state :as vfs-state]
            [bb-web-ds-tools.utils.io :as io]
            [bb-web-ds-tools.runtime.duckdb :as duckdb]
            [goog.object :as gobj]
            ["monaco-editor/esm/vs/basic-languages/sql/sql.contribution.js"]))

;; --- LocalStorage Persistence Adapter ---

(def ^:private datasets-storage-key "bb-web-ds-tools/datasets-v1")

(rf/reg-fx
 ::save-datasets-fx
 (fn [items]
   (when (exists? js/localStorage)
     (try
       (.setItem js/localStorage datasets-storage-key (pr-str (or items {})))
       (catch :default _ nil)))))

(rf/reg-fx
 ::load-datasets-fx
 (fn [on-loaded-event]
   (let [items (when (exists? js/localStorage)
                 (try
                   (when-let [raw (.getItem js/localStorage datasets-storage-key)]
                     (let [parsed (reader/read-string raw)]
                       (when (map? parsed) parsed)))
                   (catch :default _ nil)))]
     (rf/dispatch [on-loaded-event items]))))

(rf/reg-event-fx
 ::save-datasets
 (fn [{:keys [db]} _]
   {:fx [[::save-datasets-fx (get-in db [:user-input :datasets :items] {})]]}))

(rf/reg-event-fx
 ::load-datasets
 (fn [_ _]
   {:fx [[::load-datasets-fx ::datasets-loaded]]}))

(rf/reg-event-db
 ::datasets-loaded
 (fn [db [_ items]]
   (if (map? items)
     (update-in db [:user-input :datasets :items] merge items)
     db)))

;; --- Utilities ---

(defn deep-merge
  "Recursively merges maps.

  Args:
    maps (rest): Maps to merge.

  Returns:
    map: The merged map."
  [& maps]
  (if (every? map? maps)
    (apply merge-with deep-merge maps)
    (last maps)))

(defn- default-view-state []
  {:page 0 :rows-per-page 10 :filters {} :hidden-columns #{} :mode :table})

(defn- prepare-dataset-rows
  "Coerces, normalizes columns, and stamps :_uuid in a single transducer pass."
  [data norm-config]
  (let [raw-rows   (cond
                     (map? data) [data]
                     (and (coll? data) (seq data)) data
                     :else [])
        coerce-row (fn [row] (if (map? row) row {:value row}))
        norm-row   (if norm-config
                     (fn [row]
                       (reduce-kv (fn [m k v]
                                    (assoc m (dp/normalize-column-name k norm-config) v))
                                  {}
                                  row))
                     identity)
        row-xf     (comp (map coerce-row)
                         (map norm-row)
                         (map #(if (:_uuid %) % (assoc % :_uuid (str (random-uuid))))))
        rows       (into [] row-xf raw-rows)
        cols       (into [] (remove #{:_uuid}) (dp/all-columns rows))]
    {:rows rows :columns cols}))

(defn- parse-vega-links [html-content]
  (if (sequential? html-content)
    (vec html-content)
    (let [matches (if (exists? js/DOMParser)
                    (let [doc (.parseFromString (new js/DOMParser) (or html-content "") "text/html")]
                      (map #(.-innerText %) (array-seq (.querySelectorAll doc "a"))))
                    (map second (re-seq #">([^<]+)</a>" (or html-content ""))))]
      (vec (into (sorted-set)
                 (filter #(re-find #"\.(json|csv|tsv|md)$" %))
                 matches)))))

(defn- find-dataset-for-vfs-path
  "Finds an existing `[id item]` pair in `items` scoped to `ws-id` and `norm-path`,
   or falling back to an unlinked item with matching `:name`."
  [items ws-id norm-path file-name]
  (or (some (fn [[id item]]
              (when (and (= (:vfs-workspace-id item) ws-id)
                         (= (:vfs-path item) norm-path))
                [id item]))
            items)
      (some (fn [[id item]]
              (when (and (nil? (:vfs-path item))
                         (nil? (:vfs-workspace-id item))
                         (= (:name item) file-name))
                [id item]))
            items)))

(defn- parse-vfs-dataset-content
  "Parses raw VFS file `content` for `fmt`, falling back to `[{:raw content}]`
   when parsing fails or returns empty for non-tabular text."
  [fmt content]
  (let [text (or content "")]
    (try
      (let [parsed (dp/parse-dataset fmt (formats/default-structure fmt) text)]
        (cond
          (nil? parsed)
          (if (str/blank? text) [] [{:raw text}])

          (and (coll? parsed)
               (empty? parsed)
               (not (str/blank? text))
               (not (contains? formats/dataset-import-format-set fmt)))
          [{:raw text}]

          :else parsed))
      (catch :default _
        [{:raw text}]))))

(defn serialize-dataset-for-path
  "Serializes `dataset` into text matching the target VFS `path` extension.
   Defaults to CSV (`:columnar`) when the extension is unknown."
  [dataset path]
  (let [rows (or (:data dataset) [])
        fmt  (formats/format-from-filename path :csv)]
    (if (contains? formats/dataset-export-format-set fmt)
      (dp/convert-data rows fmt (formats/default-structure fmt))
      (dp/convert-data rows :csv :columnar))))

(defn- default-new-dataset-save-path
  "Computes the default VFS save path for the `:new` importer buffer."
  [new-ds-state]
  (let [fmt  (or (:format new-ds-state) :csv)
        ext  (get-in formats/formats [fmt :format/default-ext] "csv")
        stem (duckdb/sanitize-table-name (or (:name new-ds-state) "dataset"))]
    (str "/data/" stem "." ext)))

(defn compute-save-context
  "Computes `{:mode ... :default-path ...}` for `workspace-shell`'s `+ Save File` bar."
  [{:keys [active-id active-dataset sql-mode? duck-state new-ds-state]}]
  (cond
    sql-mode?
    {:mode :sql
     :default-path (or (:sql-vfs-path duck-state) "/queries/query.sql")}

    (and active-dataset (not= active-id :new))
    {:mode :dataset
     :default-path (or (:vfs-path active-dataset)
                       (str "/data/" (duckdb/sanitize-table-name (:name active-dataset)) ".csv"))}

    :else
    {:mode :new
     :default-path (default-new-dataset-save-path new-ds-state)}))

;; --- HTTP Effect Boundary ---

(rf/reg-fx
 ::http-fetch-text
 (fn [{:keys [url on-success on-failure]}]
   (-> (js/fetch url)
       (.then (fn [^js resp]
                (if (.-ok resp)
                  (.text resp)
                  (js/Promise.reject (js/Error. (str "HTTP " (.-status resp)))))))
       (.then (fn [text]
                (rf/dispatch (conj on-success text))))
       (.catch (fn [err]
                 (js/console.error "HTTP fetch failed:" url err)
                 (when on-failure
                   (rf/dispatch (conj on-failure (str err)))))))))

;; --- State Management ---

(def ^:private default-duckdb-state
  {:status :idle
   :table-name nil
   :sql ""
   :sql-vfs-path nil
   :result nil
   :error nil
   :loading? false
   :tables {}})

(rf/reg-event-fx
 ::initialize
 (fn [{:keys [db]} _]
   (let [default-new-ds {:name "New Dataset" :text "" :format :csv :structure :columnar :override-norm? false}
         existing-ds    (get-in db [:user-input :datasets])
         existing-comp  (::datasets db)
         vega-list      (:vega-datasets-list existing-comp)
         loading-list?  (:loading-vega-list? existing-comp)
         new-db         (-> db
                            (assoc-in [:user-input :datasets]
                                      (deep-merge {:items {} :new-dataset-state default-new-ds}
                                                  (or existing-ds {})))
                            (assoc ::datasets (-> (merge {:active-dataset-id :new} (or existing-comp {}))
                                                  (update :duckdb #(merge default-duckdb-state %)))))]
     (cond-> {:db new-db}
       (and (nil? vega-list) (not loading-list?) (exists? js/fetch))
       (assoc :dispatch [::fetch-vega-datasets])))))

(rf/reg-sub
 ::user-input-root
 :<- [:bb-web-ds-tools.core/user-input]
 (fn [user-input]
   (get user-input :datasets)))

(rf/reg-sub
 ::component-root
 (fn [db]
   (::datasets db)))

(rf/reg-sub
 ::items
 :<- [::user-input-root]
 (fn [root]
   (:items root)))

(rf/reg-sub
 ::active-dataset-id
 :<- [::component-root]
 (fn [root]
   (:active-dataset-id root)))

(rf/reg-sub
 ::view-tab
 :<- [::component-root]
 (fn [root]
   (:active-sub-tab root)))

(rf/reg-sub
 ::new-dataset-state
 :<- [::user-input-root]
 (fn [root]
   (:new-dataset-state root)))

(rf/reg-sub
 ::active-dataset
 :<- [::items]
 :<- [::active-dataset-id]
 (fn [[items id]]
   (get items id)))

(rf/reg-sub
 ::dataset-list-state
 :<- [::items]
 :<- [::active-dataset-id]
 (fn [[items active-id] _]
   {:items items
    :active-id active-id}))

(rf/reg-sub
 ::panel-state
 :<- [::active-dataset-id]
 :<- [::active-dataset]
 (fn [[active-id active-dataset] _]
   {:active-id active-id
    :active-dataset active-dataset}))

(rf/reg-sub
 ::vega-datasets-list
 :<- [::component-root]
 (fn [root]
   (:vega-datasets-list root)))

(rf/reg-sub
 ::loading-vega-list?
 :<- [::component-root]
 (fn [root]
   (:loading-vega-list? root)))

(rf/reg-sub
 ::loading-vega-dataset?
 :<- [::component-root]
 (fn [root]
   (:loading-vega-dataset? root)))

(rf/reg-event-db
 ::set-active-dataset-id
 (fn [db [_ id]]
   (assoc-in db [::datasets :active-dataset-id] id)))

(rf/reg-event-db
 ::set-view-tab
 (fn [db [_ tab]]
   (assoc-in db [::datasets :active-sub-tab] tab)))

(rf/reg-event-fx
 ::select-dataset-item
 (fn [{:keys [db]} [_ id]]
   (let [ds      (get-in db [:user-input :datasets :items id])
         vfs-val (get db vfs-state/vfs-db-key)
         vfs-p   (:vfs-path ds)
         in-vfs? (and vfs-val vfs-p (vfs/ok? (vfs/read-file vfs-val vfs-p)))]
     {:db (-> db
              (assoc-in [::datasets :active-dataset-id] id)
              (assoc-in [::datasets :active-sub-tab] nil)
              (assoc-in [::datasets :duckdb :sql-vfs-path] nil))
      :fx (if vfs-val
            (if in-vfs?
              [[:dispatch [::vfs-state/open-tab :datasets vfs-p]]]
              [[:dispatch [::vfs-state/activate-scratch :datasets]]])
            [])})))

(rf/reg-event-fx
 ::activate-new-dataset
 (fn [{:keys [db]} _]
   (let [vfs-val (get db vfs-state/vfs-db-key)]
     {:db (-> db
              (assoc-in [::datasets :active-dataset-id] :new)
              (assoc-in [::datasets :active-sub-tab] nil)
              (assoc-in [::datasets :duckdb :sql-vfs-path] nil))
      :fx (if vfs-val
            [[:dispatch [::vfs-state/activate-scratch :datasets]]]
            [])})))

(rf/reg-event-db
 ::update-new-dataset-state
 (fn [db [_ k v]]
   (assoc-in db [:user-input :datasets :new-dataset-state k] v)))

(rf/reg-event-db
 ::select-import-format
 (fn [db [_ fmt]]
   (update-in db [:user-input :datasets :new-dataset-state]
              assoc :format fmt :structure (formats/default-structure fmt))))

(rf/reg-event-db
 ::add-dataset
 (fn [db [_ {:keys [id name data norm-config vfs-path]}]]
   (let [existing-id  (when (and id (get-in db [:user-input :datasets :items id])) id)
         ds-id        (or existing-id id (str (random-uuid)))
         {:keys [rows columns]} (prepare-dataset-rows data norm-config)
         existing-ds  (get-in db [:user-input :datasets :items ds-id])
         view-state   (get existing-ds :view-state (default-view-state))
         resolved-vfs (or vfs-path (:vfs-path existing-ds))]
     (-> db
         (assoc-in [:user-input :datasets :items ds-id]
                   (cond-> {:id ds-id
                            :name (or name (:name existing-ds) "Untitled Dataset")
                            :data rows
                            :columns columns
                            :view-state view-state}
                     resolved-vfs (assoc :vfs-path resolved-vfs)))
         (assoc-in [::datasets :active-dataset-id] ds-id)
         (assoc-in [::datasets :active-sub-tab] nil)))))

(rf/reg-event-db
 ::delete-dataset
 (fn [db [_ id]]
   (-> db
       (update-in [:user-input :datasets :items] dissoc id)
       (assoc-in [::datasets :active-dataset-id] :new)
       (assoc-in [::datasets :active-sub-tab] nil))))

(rf/reg-event-fx
 ::remove-dataset-item
 (fn [{:keys [db]} [_ id]]
   (let [ds             (get-in db [:user-input :datasets :items id])
         vfs-val        (get db vfs-state/vfs-db-key)
         ws-id          (when vfs-val (vfs/active-workspace-id vfs-val))
         cur-active-tab (when ws-id
                          (get-in db [vfs-state/ui-db-key :tabs-by-workspace ws-id :view-active :datasets]))
         clear-tab?     (and ws-id (:vfs-path ds) (= cur-active-tab (:vfs-path ds)))]
     {:fx (cond-> [[:dispatch [::delete-dataset id]]]
            clear-tab?
            (conj [:dispatch [::vfs-state/activate-scratch :datasets]]))})))

(rf/reg-event-fx
 ::open-vfs-file
 (fn [{:keys [db]} [_ path]]
   (let [vfs-val (get db vfs-state/vfs-db-key)
         res     (when vfs-val (vfs/read-file vfs-val path))]
     (if-not (and res (vfs/ok? res))
       {}
       (let [{:file/keys [name content format rev] norm-path :file/path} (:ok res)
             file-name      (or name (vfs/file-name norm-path))
             fmt            (or format (formats/format-from-filename norm-path :text))
             ws-id          (vfs/active-workspace-id vfs-val)
             cur-active-tab (get-in db [vfs-state/ui-db-key :tabs-by-workspace ws-id :view-active :datasets])
             open-tab-fx    (if (not= cur-active-tab norm-path)
                              [[:dispatch [::vfs-state/open-tab :datasets norm-path]]]
                              [])]
         (if (= :sql (formats/format-from-filename norm-path fmt))
           {:db (-> db
                    (update-in [::datasets :duckdb]
                               #(assoc (merge default-duckdb-state %)
                                       :sql (or content "")
                                       :sql-vfs-path norm-path))
                    (assoc-in [::datasets :active-sub-tab] :sql))
            :fx open-tab-fx}
           (let [items    (get-in db [:user-input :datasets :items] {})
                 existing (find-dataset-for-vfs-path items ws-id norm-path file-name)]
             (if existing
               (let [[ds-id ds-item] existing
                     stale?          (or (not= (:vfs-workspace-id ds-item) ws-id)
                                         (not= (:vfs-path ds-item) norm-path)
                                         (not= (:vfs-rev ds-item) rev))
                     updated-item    (if stale?
                                       (let [parsed (parse-vfs-dataset-content fmt (or content ""))
                                             {:keys [rows columns]} (prepare-dataset-rows parsed nil)]
                                         (assoc ds-item
                                                :vfs-workspace-id ws-id
                                                :vfs-path norm-path
                                                :vfs-rev rev
                                                :data rows
                                                :columns columns))
                                       ds-item)]
                 {:db (-> db
                          (assoc-in [:user-input :datasets :items ds-id] updated-item)
                          (assoc-in [::datasets :active-dataset-id] ds-id)
                          (assoc-in [::datasets :active-sub-tab] nil)
                          (assoc-in [::datasets :duckdb :sql-vfs-path] nil))
                  :fx open-tab-fx})
               (let [parsed (parse-vfs-dataset-content fmt (or content ""))
                     {:keys [rows columns]} (prepare-dataset-rows parsed nil)
                     ds-id  (str (random-uuid))
                     new-ds {:id               ds-id
                             :name             file-name
                             :vfs-workspace-id ws-id
                             :vfs-path         norm-path
                             :vfs-rev          rev
                             :data             rows
                             :columns          columns
                             :view-state       (default-view-state)}]
                 {:db (-> db
                          (assoc-in [:user-input :datasets :items ds-id] new-ds)
                          (assoc-in [::datasets :active-dataset-id] ds-id)
                          (assoc-in [::datasets :active-sub-tab] nil)
                          (assoc-in [::datasets :duckdb :sql-vfs-path] nil))
                  :fx open-tab-fx})))))))))

(rf/reg-event-db
 ::set-sql-vfs-path
 (fn [db [_ path]]
   (-> db
       (assoc-in [::datasets :duckdb :sql-vfs-path] path)
       (assoc-in [::datasets :active-sub-tab] :sql))))

(rf/reg-event-db
 ::set-dataset-vfs-path
 (fn [db [_ ds-id path]]
   (if (get-in db [:user-input :datasets :items ds-id])
     (assoc-in db [:user-input :datasets :items ds-id :vfs-path] path)
     db)))

(rf/reg-event-fx
 ::save-sql-to-vfs
 (fn [{:keys [db]} [_ save-path]]
   (let [duck-state (merge default-duckdb-state (get-in db [::datasets :duckdb]))
         raw-path   (or (when-not (str/blank? (str (or save-path ""))) save-path)
                        (:sql-vfs-path duck-state)
                        "/queries/query.sql")
         norm-res   (vfs/normalize-path raw-path)
         norm-path  (if (vfs/ok? norm-res) (:ok norm-res) raw-path)
         sql        (or (:sql duck-state) "")]
     {:fx [[:dispatch [::vfs-state/create-file-from-buffer
                       {:path                norm-path
                        :content             sql
                        :view-key            :datasets
                        :on-created-dispatch [::set-sql-vfs-path norm-path]}]]]})))

(rf/reg-event-fx
 ::save-dataset-to-vfs
 (fn [{:keys [db]} [_ ds-id save-path override-content]]
   (if-let [ds (get-in db [:user-input :datasets :items ds-id])]
     (let [raw-path  (or (when-not (str/blank? (str (or save-path ""))) save-path)
                         (:vfs-path ds)
                         (str "/data/" (duckdb/sanitize-table-name (:name ds)) ".csv"))
           norm-res  (vfs/normalize-path raw-path)
           norm-path (if (vfs/ok? norm-res) (:ok norm-res) raw-path)
           content   (if (some? override-content)
                       override-content
                       (serialize-dataset-for-path ds norm-path))]
       {:fx [[:dispatch [::vfs-state/create-file-from-buffer
                         {:path                norm-path
                          :content             content
                          :view-key            :datasets
                          :on-created-dispatch [::set-dataset-vfs-path ds-id norm-path]}]]]})
     {})))

(rf/reg-event-fx
 ::save-new-buffer-to-vfs
 (fn [{:keys [db]} [_ save-path]]
   (let [new-ds    (get-in db [:user-input :datasets :new-dataset-state])
         raw-path  (or (when-not (str/blank? (str (or save-path ""))) save-path)
                       (default-new-dataset-save-path new-ds))
         norm-res  (vfs/normalize-path raw-path)
         norm-path (if (vfs/ok? norm-res) (:ok norm-res) raw-path)
         content   (or (:text new-ds) "")]
     {:fx [[:dispatch [::vfs-state/create-file-from-buffer
                       {:path                norm-path
                        :content             content
                        :view-key            :datasets
                        :on-created-dispatch [::open-vfs-file norm-path]}]]]})))

(rf/reg-event-fx
 ::save-active-buffer-to-vfs
 (fn [{:keys [db]} [_ save-path]]
   (let [active-id      (get-in db [::datasets :active-dataset-id])
         active-dataset (get-in db [:user-input :datasets :items active-id])
         active-sub-tab (get-in db [::datasets :active-sub-tab])
         sql-mode?      (or (= active-sub-tab :sql)
                            (and active-dataset
                                 (not= active-id :new)
                                 (= :sql (get-in active-dataset [:view-state :mode]))))]
     (cond
       sql-mode?
       {:fx [[:dispatch [::save-sql-to-vfs save-path]]]}

       (and active-dataset (not= active-id :new))
       {:fx [[:dispatch [::save-dataset-to-vfs active-id save-path]]]}

       :else
       {:fx [[:dispatch [::save-new-buffer-to-vfs save-path]]]}))))

(rf/reg-event-db
 ::update-dataset-name
 (fn [db [_ id name]]
   (assoc-in db [:user-input :datasets :items id :name] name)))

(rf/reg-event-db
 ::patch-datasets
 (fn [db [_ patch removed-keys]]
   (-> db
       (update-in [:user-input :datasets :items] merge patch)
       (cond-> (seq removed-keys)
         (update-in [:user-input :datasets :items] #(apply dissoc % removed-keys))))))

(rf/reg-event-db
 ::patch-datasets-from-r
 (fn [db [_ r-datasets]]
   (let [current-items (get-in db [:user-input :datasets :items])
         name-to-id    (reduce-kv (fn [acc id item] (assoc acc (:name item) id)) {} current-items)
         updates       (reduce-kv
                        (fn [acc ds-name data]
                          (let [ds-name-str (if (keyword? ds-name) (name ds-name) (str ds-name))
                                existing-id (get name-to-id ds-name-str)
                                id          (or existing-id (str (random-uuid)))
                                prev        (get current-items id)
                                raw-rows    (cond
                                              (map? data) (dp/normalize-columnar data)
                                              (sequential? data) (vec data)
                                              :else [])
                                {:keys [rows columns]} (prepare-dataset-rows raw-rows nil)
                                entry       (cond-> {:id id
                                                     :name ds-name-str
                                                     :data rows
                                                     :columns columns
                                                     :view-state (get prev :view-state (default-view-state))}
                                              (:vfs-path prev)
                                              (assoc :vfs-path (:vfs-path prev))
                                              (:vfs-workspace-id prev)
                                              (assoc :vfs-workspace-id (:vfs-workspace-id prev))
                                              (:vfs-rev prev)
                                              (assoc :vfs-rev (:vfs-rev prev)))]
                            (assoc acc id entry)))
                        {}
                        r-datasets)]
     (update-in db [:user-input :datasets :items] merge updates))))

(rf/reg-event-fx
 ::update-cell
 (fn [{:keys [db]} [_ dataset-id row-uuid col-key value]]
   (let [db'        (update-in db [:user-input :datasets :items dataset-id :data]
                               (fn [data]
                                 (mapv (fn [row]
                                         (if (= (:_uuid row) row-uuid)
                                           (assoc row col-key value)
                                           row))
                                       data)))
         updated-ds (get-in db' [:user-input :datasets :items dataset-id])
         vfs-path   (:vfs-path updated-ds)
         ws-id      (:vfs-workspace-id updated-ds)]
     (cond-> {:db db'}
       vfs-path
       (assoc :fx [[:dispatch [::vfs-state/write-file
                               vfs-path
                               (serialize-dataset-for-path updated-ds vfs-path)
                               (when ws-id {:workspace-id ws-id})]]])))))

(rf/reg-event-db
 ::update-view-state
 (fn [db [_ id key value]]
   (assoc-in db [:user-input :datasets :items id :view-state key] value)))

(rf/reg-event-db
 ::toggle-sort
 (fn [db [_ id col]]
   (update-in db [:user-input :datasets :items id :view-state]
              (fn [{:keys [sort-col sort-dir] :as vs}]
                (assoc vs
                       :sort-col col
                       :sort-dir (if (and (= sort-col col) (= sort-dir :asc)) :desc :asc))))))

(rf/reg-event-db
 ::set-filter
 (fn [db [_ id col val]]
   (update-in db [:user-input :datasets :items id :view-state :filters]
              (fn [filters]
                (if (str/blank? val)
                  (dissoc (or filters {}) col)
                  (assoc (or filters {}) col val))))))

(rf/reg-event-fx
 ::fetch-vega-datasets
 (fn [{:keys [db]} _]
   {:db (assoc-in db [::datasets :loading-vega-list?] true)
    :fx [[::http-fetch-text {:url "https://cdn.jsdelivr.net/npm/vega-datasets/data/"
                             :on-success [::receive-vega-datasets]
                             :on-failure [::fetch-vega-datasets-failed]}]]}))

(rf/reg-event-db
 ::fetch-vega-datasets-failed
 (fn [db _]
   (assoc-in db [::datasets :loading-vega-list?] false)))

(rf/reg-event-db
 ::receive-vega-datasets
 (fn [db [_ html-content]]
   (let [filenames (parse-vega-links html-content)]
     (-> db
         (assoc-in [::datasets :vega-datasets-list] filenames)
         (assoc-in [::datasets :loading-vega-list?] false)))))

(rf/reg-event-fx
 ::fetch-vega-dataset
 (fn [{:keys [db]} [_ filename]]
   (let [req-id (inc (get-in db [::datasets :vega-fetch-req-id] 0))
         url    (str "https://cdn.jsdelivr.net/npm/vega-datasets@3/data/" filename)]
     {:db (-> db
              (assoc-in [::datasets :loading-vega-dataset?] true)
              (assoc-in [::datasets :vega-fetch-req-id] req-id))
      :fx [[::http-fetch-text {:url url
                               :on-success [::receive-vega-dataset-content filename req-id]
                               :on-failure [::fetch-vega-dataset-failed req-id]}]]})))

(rf/reg-event-db
 ::fetch-vega-dataset-failed
 (fn [db [_ req-id _err]]
   (if (= req-id (get-in db [::datasets :vega-fetch-req-id]))
     (assoc-in db [::datasets :loading-vega-dataset?] false)
     db)))

(rf/reg-event-db
 ::receive-vega-dataset-content
 (fn [db [_ filename a b]]
   ;; Supports both 2-arg `[filename content]` (tests) and 3-arg `[filename req-id content]`
   (let [has-req-id? (some? b)
         req-id      (when has-req-id? a)
         content     (if has-req-id? b a)
         latest-id   (get-in db [::datasets :vega-fetch-req-id])]
     (if (and has-req-id? latest-id (not= req-id latest-id))
       db
       (let [fmt (formats/format-from-filename filename :csv)]
         (-> db
             (assoc-in [:user-input :datasets :new-dataset-state :text] content)
             (assoc-in [:user-input :datasets :new-dataset-state :name] filename)
             (assoc-in [:user-input :datasets :new-dataset-state :format] fmt)
             (assoc-in [:user-input :datasets :new-dataset-state :structure] (formats/default-structure fmt))
             (assoc-in [::datasets :loading-vega-dataset?] false)))))))

;; --- DuckDB-WASM Integration ---

(defn- js-error-message [err]
  (cond
    (string? err) err
    (and (object? err) (gobj/get err "message")) (gobj/get err "message")
    :else (str err)))

(rf/reg-fx
 ::duckdb-init-fx
 (fn [{:keys [on-success on-failure]}]
   (-> (duckdb/init!)
       (.then (fn [_]
                (rf/dispatch (conj on-success {:status :ready
                                               :tables (duckdb/registered-tables)}))))
       (.catch (fn [err]
                 (rf/dispatch (conj on-failure (js-error-message err))))))))

(rf/reg-fx
 ::duckdb-sync-fx
 (fn [{:keys [table-name rows sql preview-sql on-success on-failure]}]
   (-> (duckdb/register-rows! table-name rows)
       (.then (fn [_]
                (if preview-sql
                  (-> (duckdb/query! preview-sql)
                      (.then (fn [res]
                               {:status :ready
                                :table-name table-name
                                :tables (duckdb/registered-tables)
                                :sql sql
                                :result res})))
                  {:status :ready
                   :table-name table-name
                   :tables (duckdb/registered-tables)
                   :sql sql})))
       (.then (fn [payload]
                (rf/dispatch (conj on-success payload))))
       (.catch (fn [err]
                 (rf/dispatch (conj on-failure (js-error-message err))))))))

(rf/reg-fx
 ::duckdb-query-fx
 (fn [{:keys [sql auto-sync table-name summarize-table on-success on-failure]}]
   (-> (if auto-sync
         (duckdb/register-rows! (:table-name auto-sync) (:rows auto-sync))
         (duckdb/init!))
       (.then (fn [_]
                (if summarize-table
                  (duckdb/summarize-table! summarize-table)
                  (duckdb/query! sql))))
       (.then (fn [res]
                (rf/dispatch (conj on-success
                                   (cond-> {:status :ready
                                            :result res
                                            :tables (duckdb/registered-tables)}
                                     table-name (assoc :table-name table-name))))))
       (.catch (fn [err]
                 (rf/dispatch (conj on-failure (js-error-message err))))))))

(rf/reg-fx
 ::duckdb-import-csv-fx
 (fn [{:keys [file-or-text table-name preview-sql on-success on-failure]}]
   (-> (if (map? file-or-text)
         (js/Promise.resolve (or (:csv-text file-or-text) ""))
         (js-invoke file-or-text "text"))
       (.then (fn [csv-text]
                (duckdb/register-csv! table-name csv-text)))
       (.then (fn [_]
                (duckdb/query! preview-sql)))
       (.then (fn [res]
                (rf/dispatch (conj on-success {:status :ready
                                               :table-name table-name
                                               :tables (duckdb/registered-tables)
                                               :sql preview-sql
                                               :result res}))))
       (.catch (fn [err]
                 (rf/dispatch (conj on-failure (js-error-message err))))))))

(rf/reg-sub
 ::duckdb-state
 :<- [::component-root]
 (fn [root]
   (merge default-duckdb-state (:duckdb root))))

(rf/reg-sub
 ::dataset-by-id
 :<- [::items]
 (fn [items [_ id]]
   (get items id)))

(rf/reg-sub
 ::processed-active-table
 (fn [[_ id] _]
   (if id
     (rf/subscribe [::dataset-by-id id])
     (rf/subscribe [::active-dataset])))
 (fn [dataset _]
   (when dataset
     (dp/process-table-data (:data dataset)
                            (assoc (:view-state dataset) :columns (:columns dataset))))))

(rf/reg-sub
 ::active-export-text
 (fn [[_ id _fmt _struct] _]
   (if id
     (rf/subscribe [::dataset-by-id id])
     (rf/subscribe [::active-dataset])))
 (fn [dataset [_ _id fmt struct]]
   (when dataset
     (try
       (dp/convert-data (:data dataset) fmt struct)
       (catch :default e (str "Error: " e))))))

(rf/reg-event-fx
 ::duckdb-set-sql
 (fn [{:keys [db]} [_ sql]]
   (let [active-sub-tab (get-in db [::datasets :active-sub-tab])
         sql-vfs-path   (get-in db [::datasets :duckdb :sql-vfs-path])
         new-sql        (or sql "")
         db'            (assoc-in db [::datasets :duckdb :sql] new-sql)]
     (if (and (= active-sub-tab :sql) (some? sql-vfs-path))
       {:db db'
        :fx [[:dispatch [::vfs-state/write-file sql-vfs-path new-sql]]]}
       {:db db'}))))

(rf/reg-event-db
 ::duckdb-result
 (fn [db [_ payload]]
   (let [has-result-key? (and (map? payload) (contains? payload :result))
         res             (if has-result-key? (:result payload) payload)
         table-name      (when (map? payload) (:table-name payload))
         tables          (when (map? payload) (:tables payload))
         sql             (when (map? payload) (:sql payload))
         status          (or (when (map? payload) (:status payload)) :ready)]
     (update-in db [::datasets :duckdb]
                (fn [st]
                  (cond-> (assoc (merge default-duckdb-state st)
                                 :status status
                                 :loading? false
                                 :error nil)
                    (some? res)        (assoc :result res)
                    (some? table-name) (assoc :table-name table-name)
                    (some? tables)     (assoc :tables tables)
                    (some? sql)        (assoc :sql sql)))))))

(rf/reg-event-db
 ::duckdb-error
 (fn [db [_ err]]
   (let [msg (if (map? err)
               (or (:error err) (str err))
               (js-error-message err))]
     (update-in db [::datasets :duckdb]
                (fn [st]
                  (let [st' (merge default-duckdb-state st)]
                    (assoc st'
                           :status (if (= (:status st') :ready) :ready :error)
                           :loading? false
                           :error msg)))))))

(rf/reg-event-fx
 ::duckdb-init
 (fn [{:keys [db]} _]
   {:db (update-in db [::datasets :duckdb]
                   #(assoc (merge default-duckdb-state %)
                           :status :initializing
                           :loading? true
                           :error nil))
    :fx [[::duckdb-init-fx {:on-success [::duckdb-result]
                            :on-failure [::duckdb-error]}]]}))

(rf/reg-event-fx
 ::duckdb-sync-active
 (fn [{:keys [db]} _]
   (let [active-id   (get-in db [::datasets :active-dataset-id])
         active-ds   (get-in db [:user-input :datasets :items active-id])
         rows        (:data active-ds)]
     (if (or (nil? active-ds) (empty? rows))
       {:db (update-in db [::datasets :duckdb]
                       #(assoc (merge default-duckdb-state %)
                               :loading? false
                               :error "No active dataset rows to sync to DuckDB."))}
       (let [safe-name   (duckdb/sanitize-table-name (:name active-ds))
             current-sql (get-in db [::datasets :duckdb :sql])
             blank-sql?  (str/blank? current-sql)
             preview-sql (str "SELECT * FROM " (duckdb/quote-ident safe-name) " LIMIT 25")
             next-sql    (if blank-sql? preview-sql current-sql)]
         {:db (update-in db [::datasets :duckdb]
                         #(assoc (merge default-duckdb-state %)
                                 :loading? true
                                 :error nil
                                 :table-name safe-name
                                 :sql next-sql))
          :fx [[::duckdb-sync-fx {:table-name safe-name
                                  :rows rows
                                  :sql next-sql
                                  :preview-sql (when blank-sql? preview-sql)
                                  :on-success [::duckdb-result]
                                  :on-failure [::duckdb-error]}]]})))))

(rf/reg-event-fx
 ::duckdb-run-query
 (fn [{:keys [db]} [_ sql-override]]
   (let [duck-state  (merge default-duckdb-state (get-in db [::datasets :duckdb]))
         sql         (or sql-override (:sql duck-state))
         active-id   (get-in db [::datasets :active-dataset-id])
         active-ds   (get-in db [:user-input :datasets :items active-id])
         active-name (when (and active-ds (seq (:data active-ds)))
                       (duckdb/sanitize-table-name (:name active-ds)))
         auto-sync   (when (and active-name
                                (not (contains? (:tables duck-state) active-name)))
                       {:table-name active-name :rows (:data active-ds)})
         table-name  (or (:table-name duck-state) active-name)]
     (if (str/blank? sql)
       {:db (update-in db [::datasets :duckdb]
                       #(assoc (merge default-duckdb-state %)
                               :loading? false
                               :error "Enter a SQL query to execute."))}
       {:db (update-in db [::datasets :duckdb]
                       #(cond-> (assoc (merge default-duckdb-state %)
                                       :loading? true
                                       :error nil
                                       :sql sql)
                          table-name (assoc :table-name table-name)))
        :fx [[::duckdb-query-fx {:sql sql
                                 :auto-sync auto-sync
                                 :table-name table-name
                                 :on-success [::duckdb-result]
                                 :on-failure [::duckdb-error]}]]}))))

(rf/reg-event-fx
 ::duckdb-summarize
 (fn [{:keys [db]} [_ table-override]]
   (let [duck-state  (merge default-duckdb-state (get-in db [::datasets :duckdb]))
         active-id   (get-in db [::datasets :active-dataset-id])
         active-ds   (get-in db [:user-input :datasets :items active-id])
         active-name (when (and active-ds (seq (:data active-ds)))
                       (duckdb/sanitize-table-name (:name active-ds)))
         raw-tname   (or table-override (:table-name duck-state) active-name)]
     (if (str/blank? (str (or raw-tname "")))
       {:db (update-in db [::datasets :duckdb]
                       #(assoc (merge default-duckdb-state %)
                               :loading? false
                               :error "No table available to summarize."))}
       (let [safe-name (duckdb/sanitize-table-name raw-tname)
             sql       (str "SUMMARIZE " (duckdb/quote-ident safe-name))
             auto-sync (when (and active-name
                                  (= safe-name active-name)
                                  (not (contains? (:tables duck-state) safe-name)))
                         {:table-name active-name :rows (:data active-ds)})]
         {:db (update-in db [::datasets :duckdb]
                         #(assoc (merge default-duckdb-state %)
                                 :loading? true
                                 :error nil
                                 :table-name safe-name
                                 :sql sql))
          :fx [[::duckdb-query-fx {:sql sql
                                   :auto-sync auto-sync
                                   :table-name safe-name
                                   :summarize-table safe-name
                                   :on-success [::duckdb-result]
                                   :on-failure [::duckdb-error]}]]})))))

(rf/reg-event-fx
 ::duckdb-import-csv-file
 (fn [{:keys [db]} [_ file-or-opts]]
   (if-not file-or-opts
     {}
     (let [raw-name    (cond
                         (map? file-or-opts) (or (:table-name file-or-opts)
                                                 (:file-name file-or-opts)
                                                 "csv_import")
                         (object? file-or-opts) (or (gobj/get file-or-opts "name") "csv_import")
                         :else "csv_import")
           base-name   (str/replace (str raw-name) #"\.(csv|CSV|tsv|TSV)$" "")
           safe-name   (duckdb/sanitize-table-name base-name)
           preview-sql (str "SELECT * FROM " (duckdb/quote-ident safe-name) " LIMIT 25")]
       {:db (update-in db [::datasets :duckdb]
                       #(assoc (merge default-duckdb-state %)
                               :loading? true
                               :error nil
                               :table-name safe-name
                               :sql preview-sql))
        :fx [[::duckdb-import-csv-fx {:file-or-text file-or-opts
                                      :table-name safe-name
                                      :preview-sql preview-sql
                                      :on-success [::duckdb-result]
                                      :on-failure [::duckdb-error]}]]}))))

(rf/reg-event-fx
 ::duckdb-save-result-as-dataset
 (fn [{:keys [db]} [_ custom-name]]
   (let [duck-state (get-in db [::datasets :duckdb])
         res        (:result duck-state)
         table-name (:table-name duck-state)]
     (if (some? res)
       (let [ds-name (or (when-not (str/blank? (str (or custom-name ""))) custom-name)
                         (str (or table-name "duckdb") " (SQL)"))]
         {:fx [[:dispatch [::add-dataset {:name ds-name :data (vec (:rows res))}]]]})
       {}))))

(rf/reg-event-fx
 ::duckdb-send-to-portal
 (fn [{:keys [db]} _]
   (if-let [rows (get-in db [::datasets :duckdb :result :rows])]
     {:fx [[:dispatch [::portal/submit rows :portal.viewer/table]]]}
     {})))

;; --- Helper Components ---

(defn- datasets-native-dialog
  "Native modal <dialog> helper synced with `open?`."
  [{:keys [open? title-id on-close class]} & _children]
  (let [dialog-ref (atom nil)
        sync-open! (fn [is-open?]
                     (when-let [^js el @dialog-ref]
                       (if is-open?
                         (when-not (.-open el)
                           (if (.-showModal el)
                             (.showModal el)
                             (.setAttribute el "open" "")))
                         (when (.-open el)
                           (if (.-close el)
                             (.close el)
                             (.removeAttribute el "open"))))))]
    (r/create-class
     {:display-name "datasets-native-dialog"
      :component-did-mount
      (fn [this]
        (sync-open! (:open? (r/props this))))
      :component-did-update
      (fn [this _]
        (sync-open! (:open? (r/props this))))
      :reagent-render
      (fn [{:keys [open? title-id on-close class]} & children]
        (into [:dialog {:ref #(reset! dialog-ref %)
                        :aria-labelledby title-id
                        :on-close #(when open? (on-close))
                        :on-cancel (fn [e]
                                     (.preventDefault e)
                                     (on-close))
                        :class (str "m-auto p-6 rounded shadow-xl border w-full max-w-md backdrop:bg-black/60 "
                                    t/bg-card " " t/text-primary " " t/border-default " " class)}]
              children))})))

(defn column-toggle-dropdown
  "Renders a dropdown menu to toggle column visibility.

  Args:
    id (string): The dataset ID.
    columns (seq): List of all columns.
    hidden-columns (set): Set of hidden columns.

  Returns:
    vector: A hiccup vector."
  [id columns hidden-columns]
  (let [hidden-set (if (set? hidden-columns) hidden-columns (set (keys hidden-columns)))
        popover-id (str "datasets-col-toggle-" (str/replace (str id) #"[^a-zA-Z0-9_-]+" "-"))]
    [:div {:class "relative"}
     [:button {:type "button"
               :popovertarget popover-id
               :aria-controls popover-id
               :class (str t/bg-input " " t/text-primary " px-4 py-2 rounded border " t/border-default
                           " focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")}
      "Select Columns"]
     (into [:div {:id popover-id
                  :popover "auto"
                  :class (str "m-auto " t/bg-input " border " t/border-default " p-2 rounded shadow-lg z-50 w-56 max-h-60 overflow-y-auto")}]
           (map (fn [col]
                  (let [cb-id (str popover-id "-col-" (str/replace (name col) #"[^a-zA-Z0-9_-]+" "-"))]
                    ^{:key col}
                    [:label {:for cb-id
                             :class (str "flex items-center space-x-2 p-1.5 rounded cursor-pointer " t/bg-item-hover)}
                     [c/input {:id cb-id
                               :type "checkbox"
                               :class "w-auto"
                               :checked (not (contains? hidden-set col))
                               :on-change #(if (contains? hidden-set col)
                                             (rf/dispatch [::update-view-state id :hidden-columns (disj hidden-set col)])
                                             (rf/dispatch [::update-view-state id :hidden-columns (conj hidden-set col)]))}]
                     [:span {:class t/text-primary} (name col)]])))
           columns)]))

;; --- UI Components ---

(defn importer-view
  "Renders the dataset importer view.

  Returns:
    vector: A hiccup vector."
  []
  (let [state (rf/subscribe [::new-dataset-state])
        default-norm-config (rf/subscribe [::settings-events/column-normalizer])
        vega-list (rf/subscribe [::vega-datasets-list])
        loading-list? (rf/subscribe [::loading-vega-list?])
        loading-dataset? (rf/subscribe [::loading-vega-dataset?])
        selected-vega (r/atom "")]
    (fn []
      (let [{:keys [text structure override-norm? norm-case norm-output] fmt :format name-val :name} @state
            structure (or structure :columnar)
            dataset-name (or name-val "New Dataset")

            norm-config (if override-norm?
                          {:case (or norm-case (:case @default-norm-config))
                           :output (or norm-output (:output @default-norm-config))}
                          @default-norm-config)

            set-state (fn [k v] (rf/dispatch [::update-new-dataset-state k v]))

            supported-structures (formats/supported-structures fmt)
            struct-labels        formats/structure-labels]

        [tool-view
         {:title "Create New Dataset"
          :wiki-key :datasets
          :actions [:<>
                    ;; Vega Dataset Selector (select + explicit Load button)
                    [l/flex-row {:class "items-center space-x-2"}
                     (if @loading-list?
                       [:span {:role "status" :class "inline-flex items-center gap-2 text-sm text-gray-400"}
                        [:progress {:aria-label "Loading example datasets" :class "w-16 h-2"}]
                        [:span "Loading datasets..."]]
                       [:div {:class "flex items-center space-x-1.5"}
                        [:label {:for "datasets-vega-example-select" :class "sr-only"} "Example Dataset"]
                        (into [:select {:id "datasets-vega-example-select"
                                        :aria-label "Example Dataset"
                                        :class (str "text-sm border rounded p-1 max-w-[160px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "
                                                    t/bg-input " " t/text-primary " " t/border-default)
                                        :value @selected-vega
                                        :on-change #(reset! selected-vega (.. % -target -value))}
                               [:option {:value ""} "Select Example Data..."]]
                              (map (fn [ds]
                                     ^{:key ds}
                                     [:option {:value ds} ds]))
                              @vega-list)
                        [c/button {:type "button"
                                   :size :xs
                                   :disabled (str/blank? @selected-vega)
                                   :on-click (fn []
                                               (when-not (str/blank? @selected-vega)
                                                 (rf/dispatch [::fetch-vega-dataset @selected-vega])))}
                         "Load"]])]

                    (into [:div {:role "group" :aria-label "Import format" :class "flex flex-row space-x-2"}]
                          (map (fn [f]
                                 ^{:key f}
                                 [c/button {:type "button"
                                            :size :xs
                                            :aria-pressed (= fmt f)
                                            :class (if (= fmt f) (str t/bg-button-primary " text-white") "")
                                            :on-click #(rf/dispatch [::select-import-format f])}
                                  (formats/label f)]))
                          formats/dataset-import-formats)]
          :editor [:div {:class "flex flex-col space-y-4 h-full"}
                   [:div
                    [:label {:for "datasets-new-name" :class "sr-only"} "Dataset Name"]
                    [c/input {:id "datasets-new-name"
                              :value dataset-name
                              :placeholder "Dataset Name"
                              :on-change #(set-state :name (.. % -target -value))}]]

                   [l/flex-row {:class "items-center space-x-4 flex-wrap gap-y-2"}
                    (into [:div {:role "group" :aria-label "Data structure" :class "flex flex-row items-baseline space-x-2"}
                           [:span {:class (str "text-sm " t/text-primary)} "Structure:"]]
                          (map (fn [s]
                                 ^{:key s}
                                 [c/button {:type "button"
                                            :size :xs
                                            :aria-pressed (= structure s)
                                            :disabled (not (contains? supported-structures s))
                                            :class (if (= structure s)
                                                     (str t/bg-button-primary " text-white")
                                                     (if (not (contains? supported-structures s)) "hidden" ""))
                                            :on-click #(set-state :structure s)}
                                  (get struct-labels s)]))
                          [:columnar :row-maps :row-arrays :tree :lines :raw])

                    (when (= fmt :text)
                      [:div {:class "text-xs text-gray-400 p-2 bg-black/10 rounded space-y-1"}
                       [:p "Work directly on text files. Load as 'Lines' (split by newline) or 'Raw' (single text block)."]
                       [:p {:class "font-mono"} ";; Example: Slurp (simulated via raw text)"]
                       [:p {:class "font-mono"} "(def content (-> @user/datasets :ds-id :data first :text))"]
                       [:p {:class "font-mono"} ";; Example: Regex Match"]
                       [:p {:class "font-mono"} "(re-seq #\"[0-9]+\" content)"]])

                    [l/flex-row {:class (str "space-x-2 text-sm " t/text-primary " items-center")}
                     [c/button-info {:type "button"
                                     :on-click #(set-state :text (dp/example-data fmt structure))}
                      "Load Local Example"]
                     (when @loading-dataset?
                       [:span {:role "status" :class "inline-flex items-center gap-2 text-xs text-yellow-500"}
                        [:progress {:aria-label "Fetching example dataset" :class "w-16 h-2"}]
                        [:span "Fetching..."]])]

                    [:div {:class "flex-grow"}]

                    [l/flex-row {:class "items-center gap-2"}
                     [:div {:class (str "text-xs " t/text-secondary)}
                      "CLI: " [:code {:class "bg-black/20 p-1 rounded"} "bb -m dstools datasets convert"]]
                     [c/button {:type "button"
                                :size :xs
                                :class (str t/bg-button-primary " " t/bg-button-primary-hover " text-white px-4")
                                :on-click #(let [parsed (dp/parse-dataset fmt structure text)]
                                             (rf/dispatch [::add-dataset {:name dataset-name :data parsed :norm-config norm-config}]))}
                      "Create"]]]

                   ;; Normalization Settings
                   [c/card {:class "p-2 space-y-2"}
                    [:label {:for "datasets-override-norm"
                             :class "flex items-center space-x-2 mb-2 cursor-pointer"}
                     [c/input {:id "datasets-override-norm"
                               :type "checkbox"
                               :class "w-auto"
                               :checked override-norm?
                               :on-change #(set-state :override-norm? (not override-norm?))}]
                     [:span {:class "text-sm font-bold"} "Override Column Normalization"]]

                    (when override-norm?
                      [l/flex-row {:class "items-center space-x-4"}
                       [:div
                        [:label {:for "datasets-norm-case" :class "text-xs block mb-1 text-gray-400"} "Case"]
                        (into [:select {:id "datasets-norm-case"
                                        :class (str "text-sm border rounded p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 " t/bg-input " " t/text-primary " " t/border-default)
                                        :value (name (:case norm-config))
                                        :on-change #(set-state :norm-case (keyword (.. % -target -value)))}]
                              (map (fn [c]
                                     ^{:key c}
                                     [:option {:value (name c)} (name c)]))
                              [:snake_case :CamelCase :kebab-case])]
                       [:div
                        [:label {:for "datasets-norm-output" :class "text-xs block mb-1 text-gray-400"} "Output"]
                        (into [:select {:id "datasets-norm-output"
                                        :class (str "text-sm border rounded p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 " t/bg-input " " t/text-primary " " t/border-default)
                                        :value (name (:output norm-config))
                                        :on-change #(set-state :norm-output (keyword (.. % -target -value)))}]
                              (map (fn [o]
                                     ^{:key o}
                                     [:option {:value (name o)} (name o)]))
                              [:string :keyword :symbol])]])]

                   [:div {:class (str "flex-grow " t/bg-input " rounded overflow-hidden shadow-inner border " t/border-default)}
                    [editor/monaco-editor
                     {:value text
                      :language (formats/monaco-language fmt)
                      :on-change [::update-new-dataset-state :text]}]]]}]))))

(defn data-row
  "Renders a single data row."
  [id row visible-columns]
  (let [row-uuid (:_uuid row)]
    (into [c/tr {:key row-uuid
                 :class "[content-visibility:auto] [contain-intrinsic-size:auto_none_auto_32px]"}]
          (map (fn [col]
                 [c/td {:key col}
                  [c/input {:aria-label (str (name col) " cell")
                            :class (str "bg-transparent focus:" t/bg-input
                                        " rounded px-1 border-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1")
                            :value (get row col "")
                            :on-change #(rf/dispatch [::update-cell id row-uuid col (.. % -target -value)])}]]))
          visible-columns)))

(defn data-table
  "Renders the interactive data table for a dataset.

  Args:
    dataset (map): The dataset map containing :data, :columns, etc.

  Returns:
    vector: A hiccup vector."
  [dataset]
  (let [save-modal-open? (r/atom false)
        new-dataset-name (r/atom (str (:name dataset) " (filtered)"))]
    (fn [dataset]
      (let [{:keys [id data columns view-state]} dataset
            {:keys [page rows-per-page filters hidden-columns sort-col sort-dir]} view-state
            {:keys [page-data total-rows start-idx end-idx visible-columns filtered-data]}
            (or @(rf/subscribe [::processed-active-table id])
                (dp/process-table-data data (assoc view-state :columns columns)))
            caption-id (str "datasets-table-caption-" (str/replace (str id) #"[^a-zA-Z0-9_-]+" "-"))
            rows-select-id (str "datasets-rows-per-page-" (str/replace (str id) #"[^a-zA-Z0-9_-]+" "-"))
            save-title-id "datasets-save-filtered-title"
            sort-announcement (if sort-col
                                (str "Sorted by " (name sort-col) " " (if (= sort-dir :asc) "ascending" "descending"))
                                "")]

        [l/flex-col {:class "space-y-4 p-4"}
         ;; Save Filtered Native Dialog
         [datasets-native-dialog {:open? @save-modal-open?
                                  :title-id save-title-id
                                  :on-close #(reset! save-modal-open? false)}
          [:h1 {:id save-title-id :class (str "text-lg font-bold mb-3 " t/text-accent)}
           "Save Filtered Data"]
          [:form {:class "space-y-4"
                  :on-submit (fn [e]
                               (.preventDefault e)
                               (rf/dispatch [::add-dataset {:name @new-dataset-name :data filtered-data}])
                               (reset! save-modal-open? false))}
           [:div
            [:label {:for "datasets-save-filtered-name"
                     :class (str "block text-sm font-medium mb-1 " t/text-secondary)}
             "New Dataset Name"]
            [c/input {:id "datasets-save-filtered-name"
                      :value @new-dataset-name
                      :auto-focus true
                      :on-change #(reset! new-dataset-name (.. % -target -value))
                      :on-key-down #(when (and (not (.-isComposing %)) (= "Escape" (.-key %)))
                                      (reset! save-modal-open? false))}]]
           [l/flex-row {:class "justify-end space-x-2"}
            [c/button {:type "button"
                       :size :sm
                       :on-click #(reset! save-modal-open? false)}
             "Cancel"]
            [c/button {:type "submit"
                       :size :sm
                       :variant :primary}
             "Save"]]]]

         ;; Sort status live region
         [:div {:role "status" :class "sr-only"} sort-announcement]

         ;; Toolbar
         [l/flex-row {:class (str "flex-wrap gap-4 items-end " t/bg-toolbar " p-2 rounded shadow-sm")}
          [:div
           [:label {:for rows-select-id
                    :class (str "block text-sm font-medium " t/text-secondary " mb-2")}
            "Rows"]
           [c/select {:id rows-select-id
                      :class "py-1"
                      :value rows-per-page
                      :on-change #(when-let [n (parse-long (.. % -target -value))]
                                    (rf/dispatch [::update-view-state id :rows-per-page n]))}
            [:option {:value 5} "5"]
            [:option {:value 10} "10"]
            [:option {:value 25} "25"]
            [:option {:value 50} "50"]]]
          [:div
           [:span {:class (str "block text-sm font-medium " t/text-secondary " mb-2")} "Columns"]
           [column-toggle-dropdown id columns hidden-columns]]
          [:div {:class "flex-grow"}]
          [c/button {:type "button"
                     :size :xs
                     :class (if (seq filters) (str t/bg-button-primary " text-white") "opacity-50 cursor-not-allowed")
                     :disabled (empty? filters)
                     :title "Save current filtered results as a new dataset"
                     :on-click #(do (reset! new-dataset-name (str (:name dataset) " (filtered)"))
                                    (reset! save-modal-open? true))}
           "Save Filtered"]
          [:div {:class (str "text-sm " t/text-secondary)}
           (str (if (pos? total-rows) (inc start-idx) 0) "-" end-idx " of " total-rows)]
          [l/flex-row {:class "space-x-2"}
           [c/button {:type "button"
                      :size :xs
                      :on-click #(rf/dispatch [::update-view-state id :page (dec page)])
                      :disabled (zero? page)} "Prev"]
           [c/button {:type "button"
                      :size :xs
                      :on-click #(rf/dispatch [::update-view-state id :page (inc page)])
                      :disabled (>= end-idx total-rows)} "Next"]]]

         ;; Table
         [:div {:tab-index 0
                :role "region"
                :aria-labelledby caption-id
                :class (str "overflow-auto " t/bg-table-body " rounded shadow-md border " t/border-subtle " focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")}
          [c/table {}
           [:caption {:id caption-id :class "sr-only"}
            (str (:name dataset) " (" total-rows " rows)")]
           [c/thead {:class (str "sticky top-0 z-10 " t/bg-table-head)}
            (into [c/tr {}]
                  (map (fn [col]
                         (let [sorted? (= sort-col col)]
                           [c/th {:key col
                                  :scope "col"
                                  :aria-sort (when sorted?
                                               (if (= sort-dir :asc) "ascending" "descending"))
                                  :class t/bg-item-hover}
                            [:button {:type "button"
                                      :aria-description "Sortable"
                                      :class "flex items-center space-x-1 w-full text-left min-h-6 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                                      :on-click #(rf/dispatch [::toggle-sort id col])}
                             [:span (name col)]
                             (when sorted?
                               [:span {:aria-hidden "true"
                                       :class "text-[10px] transform translate-y-px"}
                                (if (= sort-dir :asc) "▲" "▼")])]])))
                  visible-columns)]
           (into [c/tbody {}
                  ;; Filter Row
                  (into [c/tr {}]
                        (map (fn [col]
                               [c/td {:key (str "filter-" col) :class "px-3 py-1.5"}
                                [:search {:aria-label (str "Filter " (name col))}
                                 [c/input {:class "text-sm"
                                           :type "search"
                                           :aria-label (str "Filter " (name col))
                                           :placeholder (str "Filter " (name col) " (expr)")
                                           :title "Enter a value or a Clojure expression (e.g. #(> % 10))"
                                           :value (get filters col "")
                                           :on-change #(rf/dispatch [::set-filter id col (.. % -target -value)])}]]]))
                        visible-columns)]
                 ;; Data Rows
                 (map (fn [row]
                        ^{:key (:_uuid row)} [data-row id row visible-columns]))
                 page-data)]]]))))

(defn dataset-export-view
  "Renders the export/download view for a dataset."
  [dataset]
  (let [export-state (r/atom {:fmt :csv :struct :columnar})]
    (fn [dataset]
      (let [{:keys [fmt struct]} @export-state
            supported-structures (formats/supported-structures fmt)
            preview (or @(rf/subscribe [::active-export-text (:id dataset) fmt struct])
                        (try (dp/convert-data (:data dataset) fmt struct) (catch :default e (str "Error: " e))))
            filename (str (:name dataset) "." (get-in formats/formats [fmt :format/default-ext] (name fmt)))]
        [tool-view
         {:title "Export / Download"
          :wiki-key :datasets
          :editor [:div {:class "flex flex-col space-y-4 h-full"}
                   ;; Format selection
                   (into [:div {:role "group" :aria-label "Export format" :class "flex flex-row space-x-2"}]
                         (map (fn [f]
                                ^{:key f}
                                [c/button {:type "button"
                                           :size :xs
                                           :aria-pressed (= fmt f)
                                           :class (if (= fmt f) (str t/bg-button-primary " text-white") "")
                                           :on-click #(reset! export-state {:fmt f :struct (formats/default-structure f)})}
                                 (formats/label f)]))
                         formats/dataset-export-formats)

                   ;; Structure selection
                   (into [:div {:role "group" :aria-label "Export structure" :class "flex flex-row items-baseline space-x-2"}
                          [:span {:class (str "text-sm " t/text-primary)} "Structure:"]]
                         (map (fn [s]
                                ^{:key s}
                                [c/button {:type "button"
                                           :size :xs
                                           :aria-pressed (= struct s)
                                           :disabled (not (contains? supported-structures s))
                                           :class (if (= struct s)
                                                    (str t/bg-button-primary " text-white")
                                                    (if (not (contains? supported-structures s)) "hidden" ""))
                                           :on-click #(swap! export-state assoc :struct s)}
                                 (get formats/structure-labels s (name s))]))
                         [:columnar :row-maps :row-arrays :tree])

                   ;; Preview and Download
                   [l/flex-row {:class "justify-between items-center"}
                    [:span {:class "text-sm text-gray-500"} (str "Preview (" filename ")")]
                    (let [export-ext   (get-in formats/formats [fmt :format/default-ext] (name fmt))
                          clean-stem   (str/replace (or (:name dataset) "dataset") #"\.[^./]+$" "")
                          vfs-out-path (if (and (:vfs-path dataset)
                                                (= fmt (formats/format-from-filename (:vfs-path dataset))))
                                         (:vfs-path dataset)
                                         (str "/data/" (duckdb/sanitize-table-name clean-stem) "." export-ext))]
                      [l/flex-row {:class "items-center gap-2"}
                       [c/button {:type "button"
                                  :size :xs
                                  :title (str "Save export to VFS: " vfs-out-path)
                                  :on-click #(rf/dispatch [::save-dataset-to-vfs (:id dataset) vfs-out-path preview])}
                        "Save to VFS"]
                       [c/button {:type "button"
                                  :class (str t/bg-button-primary " text-white")
                                  :on-click #(io/download-file preview filename (formats/mime-type fmt))}
                        "Download"]])]

                   [:div {:class (str "flex-grow " t/bg-input " rounded overflow-hidden shadow-inner border " t/border-default)}
                    [editor/monaco-editor
                     {:value preview
                      :language (formats/monaco-language fmt)
                      :options {:readOnly true}}]]]}]))))

(defn- format-sql-cell [v]
  (cond
    (nil? v) "null"
    (or (map? v) (vector? v)) (pr-str v)
    :else (str v)))

(defn duckdb-sql-view
  "Renders the DuckDB-WASM SQL query, CSV streaming import, and SUMMARIZE panel."
  [dataset]
  (let [duck-sub (rf/subscribe [::duckdb-state])]
    (r/create-class
     {:display-name "duckdb-sql-view"
      :component-did-mount
      (fn [this]
        (let [[_ ds] (r/argv this)
              {:keys [sql sql-vfs-path]} @duck-sub]
          (when (and (str/blank? sql) (nil? sql-vfs-path) (:name ds))
            (let [tname (duckdb/sanitize-table-name (:name ds))]
              (rf/dispatch [::duckdb-set-sql
                            (str "SELECT * FROM " (duckdb/quote-ident tname) " LIMIT 25")])))))
      :reagent-render
      (fn [dataset]
        (let [{:keys [status table-name sql sql-vfs-path result error loading? tables]} @duck-sub
              ds-table        (duckdb/sanitize-table-name (or (:name dataset) "dataset"))
              active-tbl      (or table-name ds-table)
              target-sql-path (or sql-vfs-path
                                  (str "/queries/"
                                       (if (and active-tbl (not= active-tbl "dataset"))
                                         active-tbl
                                         "query")
                                       ".sql"))
              status-cls      (case status
                                :ready        "bg-green-900/50 text-green-300 border-green-700/60"
                                :initializing "bg-yellow-900/50 text-yellow-300 border-yellow-700/60"
                                :error        "bg-red-900/50 text-red-300 border-red-700/60"
                                "bg-black/30 text-gray-300 border-gray-700")
              status-lbl      (case status
                                :ready        "DuckDB Ready"
                                :initializing "Loading WASM..."
                                :error        "DuckDB Error"
                                "DuckDB Idle")
              cols            (:columns result)
              col-names       (or (seq (:column-names result)) (mapv name cols))
              rows            (:rows result)
              max-preview     200
              caption-id      "datasets-duckdb-result-caption"]
          [l/flex-col {:class "space-y-3 p-4 flex-grow overflow-hidden"}
           ;; Toolbar
           [l/flex-row {:class (str "flex-wrap gap-2 items-center justify-between " t/bg-toolbar " p-2 rounded shadow-sm")}
            [l/flex-row {:class "flex-wrap items-center gap-2"}
             [:span {:class (str "text-xs px-2 py-0.5 rounded border font-medium " status-cls)}
              status-lbl]
             [:span {:class (str "text-xs font-mono px-2 py-0.5 rounded bg-black/20 " t/text-secondary)}
              (str "table: " active-tbl)]
             (when sql-vfs-path
               [:span {:class (str "text-xs font-mono px-2 py-0.5 rounded bg-black/20 " t/text-accent)
                       :title "Synced VFS SQL file"}
                sql-vfs-path])
             (when (or loading? (= status :initializing))
               [:span {:role "status" :class "inline-flex items-center gap-2 text-xs text-yellow-400"}
                [:progress {:aria-label (if (= status :initializing) "Loading DuckDB-WASM" "Running DuckDB SQL query")
                            :class "w-16 h-2"}]
                [:span (if (= status :initializing) "Loading WASM..." "Running...")]])]
            [l/flex-row {:class "flex-wrap items-center gap-2"}
             [c/button {:type "button"
                        :size :xs
                        :disabled loading?
                        :on-click #(rf/dispatch [::duckdb-sync-active])}
              "Sync Table"]
             [:label {:class (str "text-xs px-2 py-1 rounded cursor-pointer transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 "
                                  t/bg-button-xs " " t/bg-button-xs-hover " " t/text-button)}
              "Load CSV to DuckDB"
              [:input {:type "file"
                       :accept ".csv,.tsv,text/csv"
                       :class "sr-only"
                       :on-change (fn [e]
                                    (let [target (.-target e)
                                          files  (.-files target)
                                          file   (when (and files (pos? (.-length files)))
                                                   (aget files 0))]
                                      (when file
                                        (rf/dispatch [::duckdb-import-csv-file file]))
                                      (set! (.-value target) "")))}]]
             [c/button {:type "button"
                        :size :xs
                        :disabled loading?
                        :on-click #(rf/dispatch [::duckdb-summarize])}
              "SUMMARIZE (WASM)"]
             [c/button {:type "button"
                        :size :xs
                        :title (str "Save SQL to VFS: " target-sql-path)
                        :on-click #(rf/dispatch [::save-sql-to-vfs target-sql-path])}
              "Save SQL → VFS"]
             [c/button {:type "button"
                        :size :xs
                        :variant :primary
                        :disabled loading?
                        :on-click #(rf/dispatch [::duckdb-run-query])}
              "Run SQL"]]]

           ;; Registered tables bar
           (when (seq tables)
             (into [l/flex-row {:class "flex-wrap items-center gap-1.5 text-xs"}
                    [:span {:class t/text-muted} "Registered:"]]
                   (map (fn [[tname info]]
                          ^{:key tname}
                          [:button {:type "button"
                                    :class (str "px-2 py-0.5 rounded font-mono border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 " t/border-subtle " "
                                                t/bg-card " hover:opacity-90")
                                    :title "Load SELECT preview for this table"
                                    :on-click #(rf/dispatch [::duckdb-set-sql
                                                             (str "SELECT * FROM " (duckdb/quote-ident tname) " LIMIT 25")])}
                           (str tname " (" (:row-count info 0) ")")]))
                   tables))

           ;; SQL Editor
           [:div {:class (str "h-44 shrink-0 " t/bg-input " rounded overflow-hidden border " t/border-default)}
            ^{:key (or sql-vfs-path "sql")}
            [editor/monaco-editor
             {:value (or sql "")
              :language "sql"
              :on-change [::duckdb-set-sql]}]]

           ;; Error Display
           (when error
             [:div {:role "alert"
                    :class "p-2.5 rounded border border-red-500/60 bg-red-950/40 text-red-200 text-xs font-mono whitespace-pre-wrap"}
              error])

           ;; Results Area
           (when result
             [l/flex-col {:class "space-y-2 flex-grow overflow-hidden"}
              [l/flex-row {:class "items-center justify-between flex-wrap gap-2"}
               [l/flex-row {:class "items-center gap-3 text-xs"}
                [:span {:class (str "font-medium " t/text-accent)}
                 (str (:row-count result (count rows)) " rows")]
                (when (number? (:elapsed-ms result))
                  [:span {:class (str "px-2 py-0.5 rounded bg-black/20 font-mono " t/text-secondary)}
                   (str (.toFixed (double (:elapsed-ms result)) 2) " ms")])
                (when (> (count rows) max-preview)
                  [:span {:class t/text-muted}
                   (str "(showing first " max-preview " rows)")])]
               [l/flex-row {:class "items-center gap-2"}
                [c/button {:type "button"
                           :size :xs
                           :on-click #(rf/dispatch [::duckdb-save-result-as-dataset])}
                 "Save Result as Dataset"]
                [c/button {:type "button"
                           :size :xs
                           :on-click #(rf/dispatch [::duckdb-send-to-portal])}
                 "Send to Portal"]]]

              [:div {:tab-index 0
                     :role "region"
                     :aria-labelledby caption-id
                     :class (str "flex-grow overflow-auto " t/bg-table-body " rounded shadow-md border " t/border-subtle " focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")}
               [c/table {}
                [:caption {:id caption-id :class "sr-only"}
                 (str "DuckDB SQL results for " active-tbl " (" (:row-count result (count rows)) " rows)")]
                [c/thead {:class (str "sticky top-0 z-10 " t/bg-table-head)}
                 (into [c/tr {}]
                       (map-indexed (fn [idx cname]
                                      ^{:key idx}
                                      [c/th {:scope "col"} cname]))
                       col-names)]
                (into [c/tbody {}]
                      (comp (take max-preview)
                            (map-indexed
                             (fn [ridx row]
                               ^{:key ridx}
                               (into [c/tr {:class "[content-visibility:auto] [contain-intrinsic-size:auto_none_auto_32px]"}]
                                     (map-indexed (fn [cidx col]
                                                    ^{:key cidx}
                                                    [c/td {:class "font-mono text-xs"}
                                                     (format-sql-cell (get row col))]))
                                     cols))))
                      rows)]]])]))})))

(defn dataset-view
  "Renders the main view for a single dataset (table or portal).

  Args:
    dataset (map): The dataset map.

  Returns:
    vector: A hiccup vector."
  [dataset]
  (let [view-tab-sub    (rf/subscribe [::view-tab])
        confirm-delete? (r/atom false)]
    (fn [dataset]
      (let [active-sub-tab @view-tab-sub
            view-mode      (or active-sub-tab (get-in dataset [:view-state :mode] :table))
            switch-mode!   (fn [mode]
                             (rf/dispatch [::set-view-tab nil])
                             (rf/dispatch [::update-view-state (:id dataset) :mode mode]))
            del-title-id   "datasets-view-delete-title"]
        [l/flex-col {:class "h-full min-h-0 overflow-hidden"}
         [datasets-native-dialog {:open? @confirm-delete?
                                  :title-id del-title-id
                                  :on-close #(reset! confirm-delete? false)}
          [:h1 {:id del-title-id :class (str "text-lg font-bold mb-2 " t/text-accent)}
           "Delete Dataset"]
          [:p {:class (str "text-sm mb-4 " t/text-secondary)}
           (str "Delete dataset '" (:name dataset) "'? This cannot be undone.")]
          [:form {:method "dialog" :class "flex justify-end gap-2"}
           [c/button {:type "button"
                      :size :sm
                      :auto-focus true
                      :on-click #(reset! confirm-delete? false)}
            "Cancel"]
           [c/button {:type "button"
                      :size :sm
                      :variant :danger
                      :on-click (fn []
                                  (rf/dispatch [::remove-dataset-item (:id dataset)])
                                  (reset! confirm-delete? false))}
            "Delete"]]]

         [l/flex-row {:class (str "justify-between " t/bg-toolbar " p-2 rounded shadow-sm m-4 mt-3 mb-0 shrink-0")}
          [l/flex-row {:class "items-baseline space-x-4"}
           [:input {:aria-label "Dataset name"
                    :class (str "text-2xl font-bold bg-transparent " t/text-accent " border-b border-transparent "
                                t/border-focus-accent " focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded")
                    :value (:name dataset)
                    :on-change #(rf/dispatch [::update-dataset-name (:id dataset) (.. % -target -value)])}]
           [:span {:class (str t/text-secondary " text-sm")} (str (count (:data dataset)) " rows")]]

          [l/flex-row {:class "space-x-2 items-center"}
           ;; View Toggles
           [:div {:role "group"
                  :aria-label "Dataset view mode"
                  :class "flex rounded bg-black/20 p-1 space-x-1"}
            [c/button {:type "button"
                       :size :xs
                       :aria-pressed (= view-mode :table)
                       :class (if (= view-mode :table) (str t/bg-button-primary " text-white") "opacity-50 hover:opacity-100")
                       :on-click #(switch-mode! :table)}
             "Table"]
            [c/button {:type "button"
                       :size :xs
                       :aria-pressed (= view-mode :portal)
                       :class (if (= view-mode :portal) (str t/bg-button-primary " text-white") "opacity-50 hover:opacity-100")
                       :on-click #(switch-mode! :portal)}
             "Portal"]
            [c/button {:type "button"
                       :size :xs
                       :aria-pressed (= view-mode :export)
                       :class (if (= view-mode :export) (str t/bg-button-primary " text-white") "opacity-50 hover:opacity-100")
                       :on-click #(switch-mode! :export)}
             "Export"]
            [c/button {:type "button"
                       :size :xs
                       :aria-pressed (= view-mode :sql)
                       :class (if (= view-mode :sql) (str t/bg-button-primary " text-white") "opacity-50 hover:opacity-100")
                       :on-click #(switch-mode! :sql)}
             "SQL (WASM)"]]

           [c/button {:type "button"
                      :aria-label (str "Delete dataset " (:name dataset))
                      :title (str "Delete dataset " (:name dataset))
                      :class (str "min-w-6 min-h-6 " t/bg-button-danger " " t/bg-button-danger-hover " " t/text-button-primary)
                      :on-click #(reset! confirm-delete? true)}
            [c/dustbin-icon {:class "w-5 h-5" :aria-hidden "true"}]]]]

         (case view-mode
           :portal [:div {:class "flex-1 min-h-0 overflow-hidden"} [portal-panel dataset]]
           :export [:div {:class "flex-1 min-h-0 overflow-auto"} [dataset-export-view dataset]]
           :sql    [:div {:class "flex-1 min-h-0 flex flex-col overflow-hidden"} [duckdb-sql-view dataset]]
           [:div {:class "flex-1 min-h-0 overflow-auto"} [data-table dataset]])]))))

(defn dataset-list-item
  "Renders a single dataset item in the sidebar list.

  Args:
    id (string): The dataset ID.
    ds (map): The dataset map.
    active-id (string): The currently active dataset ID.
    on-request-delete (fn, optional): Callback invoked with [id ds] to confirm delete.

  Returns:
    vector: A hiccup vector."
  [id ds active-id & [on-request-delete]]
  (let [editing? (r/atom false)
        temp-name (r/atom (:name ds))]
    (fn [id ds active-id & [on-request-delete]]
      (let [active? (= id active-id)]
        (if @editing?
          [:li {:class (str "p-2 rounded " t/bg-input " border " t/border-focus)}
           [:form {:class "flex items-center space-x-2"
                   :on-submit (fn [e]
                                (.preventDefault e)
                                (rf/dispatch [::update-dataset-name id @temp-name])
                                (reset! editing? false))}
            [c/input {:class "flex-grow h-6 text-sm py-0"
                      :aria-label (str "Rename dataset " (:name ds))
                      :value @temp-name
                      :auto-focus true
                      :on-change #(reset! temp-name (.. % -target -value))
                      :on-key-down (fn [e]
                                     (when-not (.-isComposing e)
                                       (case (.-key e)
                                         "Escape" (do (reset! temp-name (:name ds))
                                                      (reset! editing? false))
                                         nil)))}]
            [c/button {:type "submit"
                       :size :xs} "Save"]]]
          [:li {:class (str "group flex items-center justify-between rounded transition-colors text-xs font-medium "
                            (if active?
                              (str t/bg-card " " t/text-accent " shadow-sm")
                              (str t/text-primary " " t/bg-item-hover)))}
           [:button {:type "button"
                     :aria-current (when active? "true")
                     :title (or (:vfs-path ds) (:name ds))
                     :class "flex items-center gap-1.5 min-w-0 flex-grow text-left py-2 px-2.5 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                     :on-click #(rf/dispatch [::select-dataset-item id])}
            (when (:vfs-path ds)
              [:span {:class (str "text-[10px] shrink-0 opacity-75 " t/text-secondary)
                      :aria-hidden "true"}
               "📄"])
            [:span {:class "truncate"} (:name ds)]]
           [:div {:class (str "flex items-center space-x-1 pr-1.5 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 touch-visible transition-opacity shrink-0 "
                              (when active? "opacity-100"))}
            ;; Rename button
            [:button {:type "button"
                      :class (str "p-1 min-w-6 min-h-6 flex items-center justify-center rounded hover:" t/bg-button-hover " text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")
                      :title (str "Rename dataset " (:name ds))
                      :aria-label (str "Rename dataset " (:name ds))
                      :on-click (fn [_]
                                  (reset! temp-name (:name ds))
                                  (reset! editing? true))}
             [:span {:aria-hidden "true"} "✎"]]
            ;; Delete button
            [:button {:type "button"
                      :class (str "p-1 min-w-6 min-h-6 flex items-center justify-center rounded hover:" t/bg-button-danger-hover " hover:text-white text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")
                      :title (str "Delete dataset " (:name ds))
                      :aria-label (str "Delete dataset " (:name ds))
                      :on-click (fn [_]
                                  (if on-request-delete
                                    (on-request-delete id ds)
                                    (rf/dispatch [::remove-dataset-item id])))}
             [c/dustbin-icon {:aria-hidden "true"}]]]])))))

(defn dataset-list-section
  "Renders the loaded datasets section embedded inside `workspace-explorer`."
  []
  (let [state-sub     (rf/subscribe [::dataset-list-state])
        delete-target (r/atom nil)]
    (fn []
      (let [{:keys [items active-id]} @state-sub
            [del-id del-ds] @delete-target
            del-title-id "datasets-section-delete-title"]
        [:div {:class (str "w-full border-t " t/border-subtle " " t/bg-sidebar " flex flex-col p-2.5 gap-2")}
         [datasets-native-dialog {:open? (some? @delete-target)
                                  :title-id del-title-id
                                  :on-close #(reset! delete-target nil)}
          [:h1 {:id del-title-id :class (str "text-lg font-bold mb-2 " t/text-accent)}
           "Delete Dataset"]
          [:p {:class (str "text-sm mb-4 " t/text-secondary)}
           (str "Delete dataset '" (:name del-ds) "'?")]
          [:form {:method "dialog" :class "flex justify-end gap-2"}
           [c/button {:type "button"
                      :size :sm
                      :auto-focus true
                      :on-click #(reset! delete-target nil)}
            "Cancel"]
           [c/button {:type "button"
                      :size :sm
                      :variant :danger
                      :on-click (fn []
                                  (when del-id
                                    (rf/dispatch [::remove-dataset-item del-id]))
                                  (reset! delete-target nil))}
            "Delete"]]]

         [:div {:class "flex items-center justify-between"}
          [:span {:class (str "text-[11px] font-bold uppercase tracking-wider " t/text-accent)}
           "Datasets"]
          [c/help-button
           {:href (nav/get-wiki-url :datasets)
            :title "Help: Datasets"
            :class "!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100"}]]

         ;; Persistence Controls
         [l/flex-row {:class "gap-1.5"}
          [c/button {:type "button"
                     :size :xs
                     :class (str "flex-1 " t/bg-button " " t/bg-button-hover)
                     :title "Save all datasets to browser storage"
                     :on-click #(rf/dispatch [::save-datasets])}
           "Save All"]
          [c/button {:type "button"
                     :size :xs
                     :class (str "flex-1 " t/bg-button " " t/bg-button-hover)
                     :title "Load datasets from browser storage"
                     :on-click #(rf/dispatch [::load-datasets])}
           "Load All"]]

         [c/button {:type "button"
                    :size :xs
                    :class (str "w-full " t/bg-button " " t/bg-button-hover " justify-center")
                    :on-click #(rf/dispatch [::activate-new-dataset])}
          "+ New Dataset"]

         (if (seq items)
           (into [:ul {:class "space-y-1"}]
                 (map (fn [[id ds]]
                        ^{:key id} [dataset-list-item id ds active-id #(reset! delete-target [%1 %2])]))
                 items)
           [:div {:class (str "text-xs " t/text-muted " italic px-1 py-1")} "No datasets"])]))))

(defn dataset-list
  "Renders the sidebar list of datasets.

  Returns:
    vector: A hiccup vector."
  []
  (let [state-sub     (rf/subscribe [::dataset-list-state])
        delete-target (r/atom nil)]
    (fn []
      (let [{:keys [items active-id]} @state-sub
            [del-id del-ds] @delete-target
            del-title-id "datasets-list-delete-title"]
        [:div {:class (str "h-full w-full " t/bg-sidebar " flex flex-col p-4 border-r " t/border-main)}
         [datasets-native-dialog {:open? (some? @delete-target)
                                  :title-id del-title-id
                                  :on-close #(reset! delete-target nil)}
          [:h1 {:id del-title-id :class (str "text-lg font-bold mb-2 " t/text-accent)}
           "Delete Dataset"]
          [:p {:class (str "text-sm mb-4 " t/text-secondary)}
           (str "Delete dataset '" (:name del-ds) "'?")]
          [:form {:method "dialog" :class "flex justify-end gap-2"}
           [c/button {:type "button"
                      :size :sm
                      :auto-focus true
                      :on-click #(reset! delete-target nil)}
            "Cancel"]
           [c/button {:type "button"
                      :size :sm
                      :variant :danger
                      :on-click (fn []
                                  (when del-id
                                    (rf/dispatch [::remove-dataset-item del-id]))
                                  (reset! delete-target nil))}
            "Delete"]]]

         [:div {:class (str "pb-4 border-b " t/border-main " flex flex-col gap-2")}
          [c/section-header "Datasets"
           [c/help-button
            {:href (nav/get-wiki-url :datasets)
             :title "Help: Datasets"
             :class "!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100"}]]

          ;; Persistence Controls
          [l/flex-row {:class "gap-2"}
           [c/button {:type "button"
                      :size :xs
                      :class (str "flex-1 " t/bg-button " " t/bg-button-hover)
                      :title "Save all datasets to browser storage"
                      :on-click #(rf/dispatch [::save-datasets])}
            "Save All"]
           [c/button {:type "button"
                      :size :xs
                      :class (str "flex-1 " t/bg-button " " t/bg-button-hover)
                      :title "Load datasets from browser storage"
                      :on-click #(rf/dispatch [::load-datasets])}
            "Load All"]]

          [c/button {:type "button"
                     :size :xs
                     :class (str "w-full " t/bg-button " " t/bg-button-hover " justify-center")
                     :on-click #(rf/dispatch [::activate-new-dataset])}
           "+ New Dataset"]]
         [:div {:class "flex-grow overflow-y-auto pt-4"}
          (if (seq items)
            (into [:ul {:class "space-y-1"}]
                  (map (fn [[id ds]]
                         ^{:key id} [dataset-list-item id ds active-id #(reset! delete-target [%1 %2])]))
                  items)
            [:div {:class (str "text-sm " t/text-muted " italic p-2")} "No datasets"])]]))))

(defn- sql-standalone-view
  "Renders DuckDB SQL workbench cleanly when viewing a `.sql` VFS file with no active dataset."
  [duck-state items]
  [:div {:class "flex flex-col flex-1 min-h-0 overflow-hidden"}
   [:div {:class (str "flex items-center justify-between px-4 py-2 border-b " t/border-main " " t/bg-toolbar " shrink-0")}
    [:div {:class "flex items-center gap-2 min-w-0"}
     [:span {:class (str "text-base font-bold font-mono truncate " t/text-accent)}
      (or (:sql-vfs-path duck-state) "DuckDB SQL")]
     [:span {:class (str "text-xs " t/text-secondary)} "DuckDB-WASM SQL"]]
    (when (seq items)
      [:span {:class (str "text-xs " t/text-muted)}
       (str (count items) " dataset(s) loaded")])]
   [:div {:class "flex-1 min-h-0 flex flex-col overflow-hidden"}
    [duckdb-sql-view nil]]])

(defn panel-render
  "Renders the datasets panel content inside the unified workspace shell.

  Returns:
    vector: A hiccup vector."
  []
  (let [state-sub      (rf/subscribe [::panel-state])
        active-vfs-sub (rf/subscribe [::vfs-state/active-tab-path :datasets])
        view-tab-sub   (rf/subscribe [::view-tab])
        duck-sub       (rf/subscribe [::duckdb-state])
        new-ds-sub     (rf/subscribe [::new-dataset-state])
        items-sub      (rf/subscribe [::items])
        last-vfs-path  (r/atom nil)
        sync-vfs-tab!  (fn []
                         (let [curr-path @active-vfs-sub
                               {:keys [active-id active-dataset]} @state-sub
                               active-sub-tab @view-tab-sub
                               prev-path @last-vfs-path]
                           (cond
                             (and (some? curr-path) (not= curr-path prev-path))
                             (do
                               (reset! last-vfs-path curr-path)
                               (rf/dispatch [::open-vfs-file curr-path]))

                             (and (some? prev-path) (nil? curr-path))
                             (do
                               (reset! last-vfs-path nil)
                               (when (or (= active-sub-tab :sql)
                                         (some? (:vfs-path active-dataset))
                                         (= active-id :new))
                                 (rf/dispatch [::activate-new-dataset]))))))]
    (r/create-class
     {:display-name "datasets-panel-render"
      :component-did-mount
      (fn [_]
        (sync-vfs-tab!))
      :component-did-update
      (fn [_ _]
        (sync-vfs-tab!))
      :reagent-render
      (fn []
        (let [{:keys [active-id active-dataset]} @state-sub
              active-sub-tab @view-tab-sub
              duck-state     @duck-sub
              new-ds-state   @new-ds-sub
              items          @items-sub
              _              @active-vfs-sub
              sql-mode?      (or (= active-sub-tab :sql)
                                 (and active-dataset
                                      (not= active-id :new)
                                      (= :sql (get-in active-dataset [:view-state :mode]))))
              save-ctx       (compute-save-context {:active-id      active-id
                                                    :active-dataset active-dataset
                                                    :sql-mode?      sql-mode?
                                                    :duck-state     duck-state
                                                    :new-ds-state   new-ds-state})]
          [ws-shell/workspace-shell
           {:view-key                :datasets
            :scratch-label           "+ New Dataset"
            :explorer-extra-sections [dataset-list-section]
            :on-select-file          (fn [entry]
                                       (when-let [p (:file/path entry)]
                                         (reset! last-vfs-path p)
                                         (rf/dispatch [::open-vfs-file p])))
            :on-new-file             (fn [p]
                                       (when p
                                         (reset! last-vfs-path p)
                                         (rf/dispatch [::open-vfs-file p])))
            :default-save-path       (:default-path save-ctx)
            :on-save-as-file         #(rf/dispatch [::save-active-buffer-to-vfs %])}
           (cond
             sql-mode?
             (if (and active-dataset (not= active-id :new))
               [dataset-view active-dataset]
               [sql-standalone-view duck-state items])

             (= active-id :new)
             [:div {:class "flex-1 min-h-0 overflow-auto"}
              [importer-view]]

             active-dataset
             [dataset-view active-dataset]

             :else
             [:div {:class (str "text-center " t/text-muted " mt-20")} "Select a dataset."])]))})))

(defn panel
  "Main component for the Datasets view. Initializes state on mount.

  Returns:
    vector: A hiccup vector."
  []
  [l/create-panel {:display-name "datasets-panel"
                   :init-event [::initialize]
                   :render-fn panel-render}])
