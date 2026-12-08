(ns bb-web-ds-tools.views.datasets
  (:require [reagent.core :as r]
            [re-frame.core :as rf]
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
            [bb-web-ds-tools.workspaces.persistence :as wp]
            [bb-web-ds-tools.utils.io :as io]
            [bb-web-ds-tools.runtime.duckdb :as duckdb]
            [goog.object :as gobj]
            ["monaco-editor/esm/vs/basic-languages/sql/sql.contribution.js"]))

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
  "Finds an existing `[id item]` pair in `items` matching `norm-path` by `:vfs-path`,
   or falling back to an unlinked item with matching `:name`."
  [items norm-path file-name]
  (or (some (fn [[id item]]
              (when (= (:vfs-path item) norm-path)
                [id item]))
            items)
      (some (fn [[id item]]
              (when (and (nil? (:vfs-path item))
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
               (not (contains? (set formats/dataset-import-formats) fmt)))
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
    (if (contains? (set formats/dataset-export-formats) fmt)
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
       (let [{:file/keys [name content format] norm-path :file/path} (:ok res)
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
                 existing (find-dataset-for-vfs-path items norm-path file-name)]
             (if existing
               (let [[ds-id ds-item] existing
                     updated-item    (cond-> ds-item
                                       (nil? (:vfs-path ds-item))
                                       (assoc :vfs-path norm-path))]
                 {:db (-> db
                          (assoc-in [:user-input :datasets :items ds-id] updated-item)
                          (assoc-in [::datasets :active-dataset-id] ds-id)
                          (assoc-in [::datasets :active-sub-tab] nil)
                          (assoc-in [::datasets :duckdb :sql-vfs-path] nil))
                  :fx open-tab-fx})
               (let [parsed (parse-vfs-dataset-content fmt (or content ""))
                     {:keys [rows columns]} (prepare-dataset-rows parsed nil)
                     ds-id  (str (random-uuid))
                     new-ds {:id         ds-id
                             :name       file-name
                             :vfs-path   norm-path
                             :data       rows
                             :columns    columns
                             :view-state (default-view-state)}]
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
                                raw-rows    (cond
                                              (map? data) (dp/normalize-columnar data)
                                              (sequential? data) (vec data)
                                              :else [])
                                {:keys [rows columns]} (prepare-dataset-rows raw-rows nil)]
                            (assoc acc id {:id id
                                           :name ds-name-str
                                           :data rows
                                           :columns columns
                                           :view-state (get-in current-items [id :view-state]
                                                               (default-view-state))})))
                        {}
                        r-datasets)]
     (update-in db [:user-input :datasets :items] merge updates))))

(rf/reg-event-db
 ::update-cell
 (fn [db [_ dataset-id row-uuid col-key value]]
   (update-in db [:user-input :datasets :items dataset-id :data]
              (fn [data]
                (mapv (fn [row]
                        (if (= (:_uuid row) row-uuid)
                          (assoc row col-key value)
                          row))
                      data)))))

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

(defn column-toggle-dropdown
  "Renders a dropdown menu to toggle column visibility.

  Args:
    id (string): The dataset ID.
    columns (seq): List of all columns.
    hidden-columns (set): Set of hidden columns.

  Returns:
    vector: A hiccup vector."
  [id columns hidden-columns]
  (let [hidden-set (if (set? hidden-columns) hidden-columns (set (keys hidden-columns)))]
    [:div {:class "relative group"}
     [:button {:class (str t/bg-input " " t/text-primary " px-4 py-2 rounded border " t/border-default)} "Select Columns"]
     (into [:div {:class (str "absolute hidden group-hover:block " t/bg-input " border " t/border-default " p-2 rounded shadow-lg z-10 w-48 max-h-60 overflow-y-auto")}]
           (map (fn [col]
                  ^{:key col}
                  [:div {:class (str "flex items-center space-x-2 p-1 " t/bg-item-hover)}
                   [c/input {:type "checkbox"
                             :class "w-auto"
                             :checked (not (contains? hidden-set col))
                             :on-change #(if (contains? hidden-set col)
                                           (rf/dispatch [::update-view-state id :hidden-columns (disj hidden-set col)])
                                           (rf/dispatch [::update-view-state id :hidden-columns (conj hidden-set col)]))}]
                   [:span {:class t/text-primary} (name col)]]))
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
        loading-dataset? (rf/subscribe [::loading-vega-dataset?])]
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
                    ;; Vega Dataset Selector
                    [l/flex-row {:class "items-center space-x-2"}
                     (if @loading-list?
                       [:span {:class "text-sm text-gray-500"} "Loading datasets..."]
                       [:select {:class (str "text-sm border rounded p-1 max-w-[150px] " t/bg-input " " t/text-primary " " t/border-default)
                                 :value ""
                                 :on-change #(when (not-empty (.. % -target -value))
                                               (rf/dispatch [::fetch-vega-dataset (.. % -target -value)]))}
                        [:option {:value ""} "Select Example Data..."]
                        (for [ds @vega-list]
                          ^{:key ds}
                          [:option {:value ds} ds])])]

                    [l/flex-row {:class "space-x-2"}
                     (for [f formats/dataset-import-formats]
                       ^{:key f}
                       [c/button {:size :xs
                                  :class (if (= fmt f) (str t/bg-button-primary " text-white") "")
                                  :on-click #(rf/dispatch [::select-import-format f])}
                        (formats/label f)])]]
          :editor [:div {:class "flex flex-col space-y-4 h-full"}
                   [c/input {:value dataset-name
                             :placeholder "Dataset Name"
                             :on-change #(set-state :name (.. % -target -value))}]

                   [l/flex-row {:class "items-center space-x-4 flex-wrap gap-y-2"}
                    [l/flex-row {:class "items-baseline space-x-2"}
                     [:span {:class (str "text-sm " t/text-primary)} "Structure:"]
                     (for [s [:columnar :row-maps :row-arrays :tree :lines :raw]]
                       ^{:key s}
                       [c/button {:size :xs
                                  :disabled (not (contains? supported-structures s))
                                  :class (if (= structure s)
                                           (str t/bg-button-primary " text-white")
                                           (if (not (contains? supported-structures s)) "hidden" ""))
                                  :on-click #(set-state :structure s)}
                        (get struct-labels s)])]

                    (when (= fmt :text)
                      [:div {:class "text-xs text-gray-400 p-2 bg-black/10 rounded space-y-1"}
                       [:p "Work directly on text files. Load as 'Lines' (split by newline) or 'Raw' (single text block)."]
                       [:p {:class "font-mono"} ";; Example: Slurp (simulated via raw text)"]
                       [:p {:class "font-mono"} "(def content (-> @user/datasets :ds-id :data first :text))"]
                       [:p {:class "font-mono"} ";; Example: Regex Match"]
                       [:p {:class "font-mono"} "(re-seq #\"[0-9]+\" content)"]])

                    [l/flex-row {:class (str "space-x-2 text-sm " t/text-primary " items-center")}
                     [c/button-info {:on-click #(set-state :text (dp/example-data fmt structure))}
                      "Load Local Example"]
                     (when @loading-dataset?
                       [:span {:class "text-xs animate-pulse text-yellow-500"} "Fetching..."])]

                    [:div {:class "flex-grow"}]

                    [l/flex-row {:class "items-center gap-2"}
                     [:div {:class (str "text-xs " t/text-secondary)}
                      "CLI: " [:code {:class "bg-black/20 p-1 rounded"} "bb -m dstools datasets convert"]]
                     [c/button {:size :xs
                                :class (str t/bg-button-primary " " t/bg-button-primary-hover " text-white px-4")
                                :on-click #(let [parsed (dp/parse-dataset fmt structure text)]
                                             (rf/dispatch [::add-dataset {:name dataset-name :data parsed :norm-config norm-config}]))}
                      "Create"]]]

                   ;; Normalization Settings
                   [c/card {:class "p-2 space-y-2"}
                    [l/flex-row {:class "items-center space-x-2 mb-2"}
                     [c/input {:type "checkbox"
                               :class "w-auto"
                               :checked override-norm?
                               :on-change #(set-state :override-norm? (not override-norm?))}]
                     [:span {:class "text-sm font-bold"} "Override Column Normalization"]]

                    (when override-norm?
                      [l/flex-row {:class "items-center space-x-4"}
                       [:div
                        [:span {:class "text-xs block mb-1 text-gray-400"} "Case"]
                        [:select {:class (str "text-sm border rounded p-1 " t/bg-input " " t/text-primary " " t/border-default)
                                  :value (name (:case norm-config))
                                  :on-change #(set-state :norm-case (keyword (.. % -target -value)))}
                         (for [c [:snake_case :CamelCase :kebab-case]]
                           ^{:key c}
                           [:option {:value (name c)} (name c)])]]
                       [:div
                        [:span {:class "text-xs block mb-1 text-gray-400"} "Output"]
                        [:select {:class (str "text-sm border rounded p-1 " t/bg-input " " t/text-primary " " t/border-default)
                                  :value (name (:output norm-config))
                                  :on-change #(set-state :norm-output (keyword (.. % -target -value)))}
                         (for [o [:string :keyword :symbol]]
                           ^{:key o}
                           [:option {:value (name o)} (name o)])]]])]

                   [:div {:class (str "flex-grow " t/bg-input " rounded overflow-hidden shadow-inner border " t/border-default)}
                    [editor/monaco-editor
                     {:value text
                      :language (formats/monaco-language fmt)
                      :on-change [::update-new-dataset-state :text]}]]]}]))))

(defn data-row
  "Renders a single data row."
  [id row visible-columns]
  (let [row-uuid (:_uuid row)]
    (into [c/tr {:key row-uuid}]
          (map (fn [col]
                 [c/td {:key col}
                  [c/input {:class (str "bg-transparent focus:" t/bg-input " focus:ring-1 " t/ring-focus
                                        " rounded px-1 outline-none border-0")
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
            (dp/process-table-data data (assoc view-state :columns columns))]

        [l/flex-col {:class "space-y-4 p-4"}
         ;; Save Filtered Modal
         (when @save-modal-open?
           [:div {:class "fixed inset-0 z-50 flex items-center justify-center bg-black/50"}
            [c/card {:class "p-6 space-y-4 w-96 shadow-xl border border-gray-600"}
             [:h3 {:class "text-lg font-bold"} "Save Filtered Data"]
             [:div
              [:label {:class "block text-sm font-medium mb-1"} "New Dataset Name"]
              [c/input {:value @new-dataset-name
                        :auto-focus true
                        :on-change #(reset! new-dataset-name (.. % -target -value))
                        :on-key-down #(when (= "Enter" (.-key %))
                                        (rf/dispatch [::add-dataset {:name @new-dataset-name :data filtered-data}])
                                        (reset! save-modal-open? false))}]]
             [l/flex-row {:class "justify-end space-x-2"}
              [c/button {:class "bg-gray-600 hover:bg-gray-500 text-white"
                         :on-click #(reset! save-modal-open? false)}
               "Cancel"]
              [c/button {:class (str t/bg-button-primary " " t/bg-button-primary-hover " text-white")
                         :on-click #(do (rf/dispatch [::add-dataset {:name @new-dataset-name :data filtered-data}])
                                        (reset! save-modal-open? false))}
               "Save"]]]])

         ;; Toolbar
         [l/flex-row {:class (str "flex-wrap gap-4 items-end " t/bg-toolbar " p-2 rounded shadow-sm")}
          [:div
           [c/label "Rows"]
           [c/select {:class "py-1"
                      :value rows-per-page
                      :on-change #(when-let [n (parse-long (.. % -target -value))]
                                    (rf/dispatch [::update-view-state id :rows-per-page n]))}
            [:option {:value 5} "5"]
            [:option {:value 10} "10"]
            [:option {:value 25} "25"]
            [:option {:value 50} "50"]]]
          [:div
           [c/label "Columns"]
           [column-toggle-dropdown id columns hidden-columns]]
          [:div {:class "flex-grow"}]
          [c/button {:size :xs
                     :class (if (seq filters) (str t/bg-button-primary " text-white") "opacity-50 cursor-not-allowed")
                     :disabled (empty? filters)
                     :title "Save current filtered results as a new dataset"
                     :on-click #(do (reset! new-dataset-name (str (:name dataset) " (filtered)"))
                                    (reset! save-modal-open? true))}
           "Save Filtered"]
          [:div {:class (str "text-sm " t/text-secondary)}
           (str (if (pos? total-rows) (inc start-idx) 0) "-" end-idx " of " total-rows)]
          [l/flex-row {:class "space-x-2"}
           [c/button {:size :xs
                      :on-click #(rf/dispatch [::update-view-state id :page (dec page)])
                      :disabled (zero? page)} "Prev"]
           [c/button {:size :xs
                      :on-click #(rf/dispatch [::update-view-state id :page (inc page)])
                      :disabled (>= end-idx total-rows)} "Next"]]]

         ;; Table
         [c/table-container {}
          [c/table {}
           [c/thead {}
            (into [c/tr {}]
                  (map (fn [col]
                         [c/th {:key col
                                :class (str "cursor-pointer " t/bg-item-hover)
                                :on-click #(rf/dispatch [::toggle-sort id col])}
                          [:div {:class "flex items-center space-x-1"}
                           [:span (name col)]
                           (when (= sort-col col)
                             [:span {:class "text-[10px] transform translate-y-px"} (if (= sort-dir :asc) "▲" "▼")])]]))
                  visible-columns)]
           (into [c/tbody {}
                  ;; Filter Row
                  (into [c/tr {}]
                        (map (fn [col]
                               [c/td {:key (str "filter-" col) :class "px-3 py-1.5"}
                                [c/input {:class "text-sm"
                                          :placeholder (str "Filter " (name col) " (expr)")
                                          :title "Enter a value or a Clojure expression (e.g. #(> % 10))"
                                          :value (get filters col "")
                                          :on-change #(rf/dispatch [::set-filter id col (.. % -target -value)])}]]))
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
            preview (try (dp/convert-data (:data dataset) fmt struct) (catch :default e (str "Error: " e)))
            filename (str (:name dataset) "." (get-in formats/formats [fmt :format/default-ext] (name fmt)))]
        [tool-view
         {:title "Export / Download"
          :wiki-key :datasets
          :editor [:div {:class "flex flex-col space-y-4 h-full"}
                   ;; Format selection
                   (into [:div {:class "flex flex-row space-x-2"}]
                         (map (fn [f]
                                ^{:key f}
                                [c/button {:size :xs
                                           :class (if (= fmt f) (str t/bg-button-primary " text-white") "")
                                           :on-click #(reset! export-state {:fmt f :struct (formats/default-structure f)})}
                                 (formats/label f)]))
                         formats/dataset-export-formats)

                   ;; Structure selection
                   (into [:div {:class "flex flex-row items-baseline space-x-2"}
                          [:span {:class (str "text-sm " t/text-primary)} "Structure:"]]
                         (map (fn [s]
                                ^{:key s}
                                [c/button {:size :xs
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
                       [c/button {:size :xs
                                  :title (str "Save export to VFS: " vfs-out-path)
                                  :on-click #(rf/dispatch [::save-dataset-to-vfs (:id dataset) vfs-out-path preview])}
                        "Save to VFS"]
                       [c/button {:class (str t/bg-button-primary " text-white")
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
                                :initializing "bg-yellow-900/50 text-yellow-300 border-yellow-700/60 animate-pulse"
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
              shown-rows      (take max-preview rows)]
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
             (when loading?
               [:span {:class "text-xs text-yellow-400 animate-pulse"} "Running..."])]
            [l/flex-row {:class "flex-wrap items-center gap-2"}
             [c/button {:size :xs
                        :disabled loading?
                        :on-click #(rf/dispatch [::duckdb-sync-active])}
              "Sync Table"]
             [:label {:class (str "text-xs px-2 py-1 rounded cursor-pointer transition-colors "
                                  t/bg-button-xs " " t/bg-button-xs-hover " " t/text-button)}
              "Load CSV to DuckDB"
              [:input {:type "file"
                       :accept ".csv,.tsv,text/csv"
                       :class "hidden"
                       :on-change (fn [e]
                                    (let [target (.-target e)
                                          files  (.-files target)
                                          file   (when (and files (pos? (.-length files)))
                                                   (aget files 0))]
                                      (when file
                                        (rf/dispatch [::duckdb-import-csv-file file]))
                                      (set! (.-value target) "")))}]]
             [c/button {:size :xs
                        :disabled loading?
                        :on-click #(rf/dispatch [::duckdb-summarize])}
              "SUMMARIZE (WASM)"]
             [c/button {:size :xs
                        :title (str "Save SQL to VFS: " target-sql-path)
                        :on-click #(rf/dispatch [::save-sql-to-vfs target-sql-path])}
              "Save SQL → VFS"]
             [c/button {:size :xs
                        :variant :primary
                        :disabled loading?
                        :on-click #(rf/dispatch [::duckdb-run-query])}
              "Run SQL"]]]

           ;; Registered tables bar
           (when (seq tables)
             [l/flex-row {:class "flex-wrap items-center gap-1.5 text-xs"}
              [:span {:class t/text-muted} "Registered:"]
              (for [[tname info] tables]
                ^{:key tname}
                [:button {:class (str "px-2 py-0.5 rounded font-mono border " t/border-subtle " "
                                      t/bg-card " hover:opacity-90")
                          :title "Load SELECT preview for this table"
                          :on-click #(rf/dispatch [::duckdb-set-sql
                                                   (str "SELECT * FROM " (duckdb/quote-ident tname) " LIMIT 25")])}
                 (str tname " (" (:row-count info 0) ")")])])

           ;; SQL Editor
           [:div {:class (str "h-44 shrink-0 " t/bg-input " rounded overflow-hidden border " t/border-default)}
            ^{:key (or sql-vfs-path "sql")}
            [editor/monaco-editor
             {:value (or sql "")
              :language "sql"
              :on-change [::duckdb-set-sql]}]]

           ;; Error Display
           (when error
             [:div {:class "p-2.5 rounded border border-red-500/60 bg-red-950/40 text-red-200 text-xs font-mono whitespace-pre-wrap"}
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
                [c/button {:size :xs
                           :on-click #(rf/dispatch [::duckdb-save-result-as-dataset])}
                 "Save Result as Dataset"]
                [c/button {:size :xs
                           :on-click #(rf/dispatch [::duckdb-send-to-portal])}
                 "Send to Portal"]]]

              [c/table-container {:class "flex-grow overflow-auto"}
               [c/table {}
                [c/thead {}
                 (into [c/tr {}]
                       (map-indexed (fn [idx cname]
                                      ^{:key idx}
                                      [c/th {} cname])
                                    col-names))]
                (into [c/tbody {}]
                      (map-indexed
                       (fn [ridx row]
                         ^{:key ridx}
                         (into [c/tr {}]
                               (map-indexed (fn [cidx col]
                                              ^{:key cidx}
                                              [c/td {:class "font-mono text-xs"}
                                               (format-sql-cell (get row col))])
                                            cols)))
                       shown-rows))]]])]))})))

(defn dataset-view
  "Renders the main view for a single dataset (table or portal).

  Args:
    dataset (map): The dataset map.

  Returns:
    vector: A hiccup vector."
  [dataset]
  (let [view-tab-sub (rf/subscribe [::view-tab])]
    (fn [dataset]
      (let [active-sub-tab @view-tab-sub
            view-mode      (or active-sub-tab (get-in dataset [:view-state :mode] :table))
            switch-mode!   (fn [mode]
                             (rf/dispatch [::set-view-tab nil])
                             (rf/dispatch [::update-view-state (:id dataset) :mode mode]))]
        [l/flex-col {:class "h-full min-h-0 overflow-hidden"}
         [l/flex-row {:class (str "justify-between " t/bg-toolbar " p-2 rounded shadow-sm m-4 mt-3 mb-0 shrink-0")}
          [l/flex-row {:class "items-baseline space-x-4"}
           [:input {:class (str "text-2xl font-bold bg-transparent " t/text-accent " border-b border-transparent "
                                t/border-focus-accent " " t/outline-none)
                    :value (:name dataset)
                    :on-change #(rf/dispatch [::update-dataset-name (:id dataset) (.. % -target -value)])}]
           [:span {:class (str t/text-secondary " text-sm")} (str (count (:data dataset)) " rows")]]

          [l/flex-row {:class "space-x-2 items-center"}
           ;; View Toggles
           [:div {:class "flex rounded bg-black/20 p-1 space-x-1"}
            [c/button {:size :xs
                       :class (if (= view-mode :table) (str t/bg-button-primary " text-white") "opacity-50 hover:opacity-100")
                       :on-click #(switch-mode! :table)}
             "Table"]
            [c/button {:size :xs
                       :class (if (= view-mode :portal) (str t/bg-button-primary " text-white") "opacity-50 hover:opacity-100")
                       :on-click #(switch-mode! :portal)}
             "Portal"]
            [c/button {:size :xs
                       :class (if (= view-mode :export) (str t/bg-button-primary " text-white") "opacity-50 hover:opacity-100")
                       :on-click #(switch-mode! :export)}
             "Export"]
            [c/button {:size :xs
                       :class (if (= view-mode :sql) (str t/bg-button-primary " text-white") "opacity-50 hover:opacity-100")
                       :on-click #(switch-mode! :sql)}
             "SQL (WASM)"]]

           [c/button {:class (str t/bg-button-danger " " t/bg-button-danger-hover " " t/text-button-primary)
                      :on-click #(rf/dispatch [::remove-dataset-item (:id dataset)])}
            [c/dustbin-icon {:class "w-5 h-5"}]]]]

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

  Returns:
    vector: A hiccup vector."
  [id ds active-id]
  (let [editing? (r/atom false)
        temp-name (r/atom (:name ds))]
    (fn [id ds active-id]
      (let [active? (= id active-id)]
        (if @editing?
          [:div {:class (str "p-2 rounded " t/bg-input " border " t/border-focus " flex items-center space-x-2")}
           [c/input {:class "flex-grow h-6 text-sm py-0"
                     :value @temp-name
                     :auto-focus true
                     :on-change #(reset! temp-name (.. % -target -value))
                     :on-key-down #(case (.-key %)
                                     "Enter" (do (rf/dispatch [::update-dataset-name id @temp-name])
                                                 (reset! editing? false))
                                     "Escape" (do (reset! temp-name (:name ds))
                                                  (reset! editing? false))
                                     nil)}]
           [c/button {:size :xs
                      :on-click #(do (rf/dispatch [::update-dataset-name id @temp-name])
                                     (reset! editing? false))} "Save"]]
          [:div {:class (str "group flex items-center justify-between py-2 px-2.5 rounded cursor-pointer transition-colors text-xs font-medium "
                             (if active?
                               (str t/bg-card " " t/text-accent " shadow-sm")
                               (str t/text-primary " " t/bg-item-hover)))
                 :title (or (:vfs-path ds) (:name ds))
                 :on-click #(rf/dispatch [::select-dataset-item id])}
           [:div {:class "flex items-center gap-1.5 min-w-0 flex-grow"}
            (when (:vfs-path ds)
              [:span {:class (str "text-[10px] shrink-0 opacity-75 " t/text-secondary)
                      :aria-hidden "true"}
               "📄"])
            [:span {:class "truncate"} (:name ds)]]
           [:div {:class (str "flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 "
                              (when active? "opacity-100"))}
            ;; Rename button
            [:button {:type "button"
                      :class (str "p-1 rounded hover:" t/bg-button-hover " text-xs")
                      :title "Rename"
                      :on-click (fn [e]
                                  (.stopPropagation e)
                                  (reset! temp-name (:name ds))
                                  (reset! editing? true))}
             "✎"]
            ;; Delete button
            [:button {:type "button"
                      :class (str "p-1 rounded hover:" t/bg-button-danger-hover " hover:text-white text-xs")
                      :title "Delete"
                      :on-click (fn [e]
                                  (.stopPropagation e)
                                  (when (js/confirm (str "Delete dataset '" (:name ds) "'?"))
                                    (rf/dispatch [::remove-dataset-item id])))}
             [c/dustbin-icon]]]])))))

(defn dataset-list-section
  "Renders the loaded datasets section embedded inside `workspace-explorer`."
  []
  (let [state-sub (rf/subscribe [::dataset-list-state])]
    (fn []
      (let [{:keys [items active-id]} @state-sub]
        [:div {:class (str "w-full border-t " t/border-subtle " " t/bg-sidebar " flex flex-col p-2.5 gap-2")}
         [:div {:class "flex items-center justify-between"}
          [:span {:class (str "text-[11px] font-bold uppercase tracking-wider " t/text-accent)}
           "Datasets"]
          [c/help-button
           {:href (nav/get-wiki-url :datasets)
            :title "Help: Datasets"
            :class "!p-1 !w-5 !h-5 opacity-50 hover:opacity-100"}]]

         ;; Persistence Controls
         [l/flex-row {:class "gap-1.5"}
          [c/button {:size :xs
                     :class (str "flex-1 " t/bg-button " " t/bg-button-hover)
                     :title "Save all datasets to browser storage"
                     :on-click #(rf/dispatch [::wp/save-datasets])}
           "Save All"]
          [c/button {:size :xs
                     :class (str "flex-1 " t/bg-button " " t/bg-button-hover)
                     :title "Load datasets from browser storage"
                     :on-click #(rf/dispatch [::wp/load-datasets])}
           "Load All"]]

         [c/button {:size :xs
                    :class (str "w-full " t/bg-button " " t/bg-button-hover " justify-center")
                    :on-click #(rf/dispatch [::activate-new-dataset])}
          "+ New Dataset"]

         [:div {:class "space-y-1"}
          (if (seq items)
            (for [[id ds] items]
              ^{:key id} [dataset-list-item id ds active-id])
            [:div {:class (str "text-xs " t/text-muted " italic px-1 py-1")} "No datasets"])]]))))

(defn dataset-list
  "Renders the sidebar list of datasets.

  Returns:
    vector: A hiccup vector."
  []
  (let [state-sub (rf/subscribe [::dataset-list-state])]
    (fn []
      (let [{:keys [items active-id]} @state-sub]
        [:div {:class (str "h-full w-full " t/bg-sidebar " flex flex-col p-4 border-r border-[#3f3f3f]")}
         [:div {:class (str "pb-4 border-b " t/border-main " flex flex-col gap-2")}
          [c/section-header "Datasets"
           [c/help-button
            {:href (nav/get-wiki-url :datasets)
             :title "Help: Datasets"
             :class "!p-1 !w-5 !h-5 opacity-50 hover:opacity-100"}]]

          ;; Persistence Controls
          [l/flex-row {:class "gap-2"}
           [c/button {:size :xs
                      :class (str "flex-1 " t/bg-button " " t/bg-button-hover)
                      :title "Save all datasets to browser storage"
                      :on-click #(rf/dispatch [::wp/save-datasets])}
            "Save All"]
           [c/button {:size :xs
                      :class (str "flex-1 " t/bg-button " " t/bg-button-hover)
                      :title "Load datasets from browser storage"
                      :on-click #(rf/dispatch [::wp/load-datasets])}
            "Load All"]]

          [c/button {:size :xs
                     :class (str "w-full " t/bg-button " " t/bg-button-hover " justify-center")
                     :on-click #(rf/dispatch [::activate-new-dataset])}
           "+ New Dataset"]]
         [:div {:class "flex-grow overflow-y-auto pt-4 space-y-1"}
          (if (seq items)
            (for [[id ds] items]
              ^{:key id} [dataset-list-item id ds active-id])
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
        latest-state   (atom nil)
        sync-vfs-tab!  (fn []
                         (let [{:keys [curr-path active-id active-dataset active-sub-tab]} @latest-state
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
              curr-vfs-path  @active-vfs-sub
              sql-mode?      (or (= active-sub-tab :sql)
                                 (and active-dataset
                                      (not= active-id :new)
                                      (= :sql (get-in active-dataset [:view-state :mode]))))
              save-ctx       (compute-save-context {:active-id      active-id
                                                    :active-dataset active-dataset
                                                    :sql-mode?      sql-mode?
                                                    :duck-state     duck-state
                                                    :new-ds-state   new-ds-state})]
          (reset! latest-state {:curr-path      curr-vfs-path
                                :active-id      active-id
                                :active-dataset active-dataset
                                :active-sub-tab active-sub-tab})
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
