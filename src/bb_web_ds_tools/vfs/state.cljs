(ns bb-web-ds-tools.vfs.state
  "Thin Re-frame state & effects bridge around the pure `bb-web-ds-tools.vfs.core`
   Virtual File System.

   All domain logic stays pure in `vfs.core`; this namespace holds:
   - Coeffects (`:vfs/now`, `:vfs/uuid`)
   - Pure event transitions storing the immutable VFS value directly in `app-db`
   - Isolated persistence effects (`:vfs/save`, `:vfs/load`, `:vfs/download-snapshot`)
   - Derived Layer-3 subscriptions (tree, active file, search, stats)"
  (:require [bb-web-ds-tools.domain.formats :as formats]
            [bb-web-ds-tools.utils.dataset-processing :as dp]
            [bb-web-ds-tools.utils.io :as io]
            [bb-web-ds-tools.vfs.core :as vfs]
            [bb-web-ds-tools.vfs.persistence :as persist]
            [cljs.pprint :as pprint]
            [clojure.edn :as edn]
            [clojure.string :as str]
            [re-frame.core :as rf]))

(def vfs-db-key ::vfs)
(def ui-db-key ::ui)

;; ---------------------------------------------------------------------------
;; Coeffects & Effects
;; ---------------------------------------------------------------------------

(rf/reg-cofx
 :vfs/now
 (fn [cofx _]
   (assoc cofx :vfs/now (.now js/Date))))

(rf/reg-fx
 :vfs/save
 (fn [vfs-val]
   (when vfs-val
     (persist/save-vfs! vfs-val))))

(rf/reg-fx
 :vfs/load
 (fn [on-loaded-event]
   (let [res (persist/load-vfs!)]
     (rf/dispatch [on-loaded-event res]))))

(rf/reg-fx
 :vfs/download-snapshot
 (fn [{:keys [filename content]}]
   (io/download-file content filename "application/edn")))

;; ---------------------------------------------------------------------------
;; Helpers
;; ---------------------------------------------------------------------------

(defn- current-vfs [db]
  (get db vfs-db-key))

(defn- apply-vfs-result
  "Applies a `vfs.core` `{:ok ...}` / `{:error ...}` result to `db` and queues persistence."
  ([db res] (apply-vfs-result db res nil))
  ([db res on-ok-db-fn]
   (if (vfs/ok? res)
     (let [vfs' (:ok res)
           db'  (-> db
                    (assoc vfs-db-key vfs')
                    (update ui-db-key dissoc :error))]
       {:db (if on-ok-db-fn (on-ok-db-fn db' (:result res)) db')
        :fx [[:vfs/save vfs']]})
     {:db (assoc-in db [ui-db-key :error] (get-in res [:error :error/message]))})))

(defn- first-file-path [vfs-val]
  (->> (vfs/workspace-files vfs-val)
       vals
       (filter #(= :file (:file/kind %)))
       (sort-by :file/path)
       first
       :file/path))

;; ---------------------------------------------------------------------------
;; Initialization & Hydration
;; ---------------------------------------------------------------------------

(rf/reg-event-fx
 ::initialize
 [(rf/inject-cofx :vfs/now)]
 (fn [{:keys [db] :vfs/keys [now]} _]
   (if (current-vfs db)
     {}
     (let [starter (vfs/create-starter-vfs {:now now})
           sel     (first-file-path starter)]
       {:db (-> db
                (assoc vfs-db-key starter)
                (assoc ui-db-key {:selected-path sel
                                  :expanded-dirs #{"/" "/data" "/schemas" "/queries" "/charts" "/scripts" "/experiments"}
                                  :search-query ""
                                  :search-content? false}))
        :fx [[:vfs/load ::hydrated]]}))))

(rf/reg-event-db
 ::hydrated
 (fn [db [_ res]]
   (if (vfs/ok? res)
     (let [loaded (:ok res)
           sel    (first-file-path loaded)]
       (-> db
           (assoc vfs-db-key loaded)
           (assoc-in [ui-db-key :selected-path] sel)))
     db)))

(rf/reg-event-fx
 ::reset-starter
 [(rf/inject-cofx :vfs/now)]
 (fn [{:keys [db] :vfs/keys [now]} _]
   (let [starter (vfs/create-starter-vfs {:now now})
         sel     (first-file-path starter)]
     {:db (-> db
              (assoc vfs-db-key starter)
              (assoc-in [ui-db-key :selected-path] sel)
              (update ui-db-key dissoc :error))
      :fx [[:vfs/save starter]]})))

;; ---------------------------------------------------------------------------
;; Workspace Events
;; ---------------------------------------------------------------------------

(rf/reg-event-fx
 ::create-workspace
 [(rf/inject-cofx :vfs/now)]
 (fn [{:keys [db] :vfs/keys [now]} [_ ws-name description]]
   (let [res (vfs/create-workspace (current-vfs db) ws-name {:description description :now now})]
     (apply-vfs-result db res
                       (fn [db' _]
                         (assoc-in db' [ui-db-key :selected-path] nil))))))

(rf/reg-event-fx
 ::switch-workspace
 (fn [{:keys [db]} [_ ws-id]]
   (let [res (vfs/switch-workspace (current-vfs db) ws-id)]
     (apply-vfs-result db res
                       (fn [db' _]
                         (let [sel (first-file-path (:ok res))]
                           (-> db'
                               (assoc-in [ui-db-key :selected-path] sel)
                               (assoc-in [ui-db-key :search-query] ""))))))))

(rf/reg-event-fx
 ::rename-workspace
 [(rf/inject-cofx :vfs/now)]
 (fn [{:keys [db] :vfs/keys [now]} [_ ws-id new-name]]
   (apply-vfs-result db (vfs/rename-workspace (current-vfs db) ws-id new-name {:now now}))))

(rf/reg-event-fx
 ::delete-workspace
 (fn [{:keys [db]} [_ ws-id]]
   (let [res (vfs/delete-workspace (current-vfs db) ws-id)]
     (apply-vfs-result db res
                       (fn [db' _]
                         (assoc-in db' [ui-db-key :selected-path] (first-file-path (:ok res))))))))

;; ---------------------------------------------------------------------------
;; File & Directory Events
;; ---------------------------------------------------------------------------

(rf/reg-event-fx
 ::write-file
 [(rf/inject-cofx :vfs/now)]
 (fn [{:keys [db] :vfs/keys [now]} [_ path content opts]]
   (let [res (vfs/write-file (current-vfs db) path (or content "") (assoc opts :now now))]
     (apply-vfs-result db res
                       (fn [db' entry]
                         (let [ancs (vfs/ancestor-paths (:file/path entry))]
                           (-> db'
                               (assoc-in [ui-db-key :selected-path] (:file/path entry))
                               (update-in [ui-db-key :expanded-dirs] (fnil into #{}) ancs))))))))

(rf/reg-event-fx
 ::mkdir
 [(rf/inject-cofx :vfs/now)]
 (fn [{:keys [db] :vfs/keys [now]} [_ path]]
   (let [res (vfs/mkdir (current-vfs db) path {:now now})]
     (apply-vfs-result db res
                       (fn [db' entry]
                         (let [ancs (conj (vfs/ancestor-paths (:file/path entry)) (:file/path entry))]
                           (update-in db' [ui-db-key :expanded-dirs] (fnil into #{}) ancs)))))))

(rf/reg-event-fx
 ::delete-entry
 [(rf/inject-cofx :vfs/now)]
 (fn [{:keys [db] :vfs/keys [now]} [_ path]]
   (let [res (vfs/delete-entry (current-vfs db) path {:recursive? true :now now})]
     (apply-vfs-result db res
                       (fn [db' {:keys [deleted-paths]}]
                         (let [deleted-set (set deleted-paths)
                               cur-sel     (get-in db' [ui-db-key :selected-path])]
                           (if (contains? deleted-set cur-sel)
                             (assoc-in db' [ui-db-key :selected-path] (first-file-path (:ok res)))
                             db')))))))

(rf/reg-event-fx
 ::move-entry
 [(rf/inject-cofx :vfs/now)]
 (fn [{:keys [db] :vfs/keys [now]} [_ from-path to-path]]
   (let [res (vfs/move-entry (current-vfs db) from-path to-path {:now now})]
     (apply-vfs-result db res
                       (fn [db' entry]
                         (let [cur-sel (get-in db' [ui-db-key :selected-path])
                               new-p   (:file/path entry)]
                           (cond-> db'
                             (= cur-sel from-path) (assoc-in [ui-db-key :selected-path] new-p))))))))

(rf/reg-event-fx
 ::copy-to-workspace
 [(rf/inject-cofx :vfs/now)]
 (fn [{:keys [db] :vfs/keys [now]} [_ path target-ws-id]]
   (let [res (vfs/copy-entry (current-vfs db) path path
                             {:to-workspace-id target-ws-id
                              :overwrite? true
                              :now now})]
     (apply-vfs-result db res))))

;; ---------------------------------------------------------------------------
;; UI Selection, Tree Expansion, Search & Snapshot Export/Import
;; ---------------------------------------------------------------------------

(rf/reg-event-db
 ::select-path
 (fn [db [_ path]]
   (assoc-in db [ui-db-key :selected-path] path)))

(rf/reg-event-db
 ::toggle-dir
 (fn [db [_ dir-path]]
   (update-in db [ui-db-key :expanded-dirs]
              (fn [s]
                (let [s (or s #{"/"})]
                  (if (contains? s dir-path)
                    (disj s dir-path)
                    (conj s dir-path)))))))

(rf/reg-event-db
 ::set-search-query
 (fn [db [_ q]]
   (assoc-in db [ui-db-key :search-query] q)))

(rf/reg-event-db
 ::toggle-search-content
 (fn [db _]
   (update-in db [ui-db-key :search-content?] not)))

(rf/reg-event-db
 ::clear-error
 (fn [db _]
   (update db ui-db-key dissoc :error)))

(rf/reg-event-fx
 ::export-active-workspace
 (fn [{:keys [db]} _]
   (let [res (vfs/export-workspace (current-vfs db))]
     (if (vfs/ok? res)
       (let [ws-name (get-in res [:ok :snapshot/workspace :workspace/name] "workspace")
             safe    (str/replace (str/lower-case ws-name) #"[^a-z0-9_-]+" "-")]
         {:fx [[:vfs/download-snapshot {:filename (str safe ".workspace.edn")
                                        :content  (with-out-str (pprint/pprint (:ok res)))}]]})
       {:db (assoc-in db [ui-db-key :error] (get-in res [:error :error/message]))}))))

(rf/reg-event-fx
 ::import-workspace-edn
 [(rf/inject-cofx :vfs/now)]
 (fn [{:keys [db] :vfs/keys [now]} [_ edn-str]]
   (try
     (let [snap (edn/read-string edn-str)
           res  (vfs/import-workspace (current-vfs db) snap {:now now})]
       (apply-vfs-result db res
                         (fn [db' _]
                           (assoc-in db' [ui-db-key :selected-path] (first-file-path (:ok res))))))
     (catch :default e
       {:db (assoc-in db [ui-db-key :error] (str "Invalid EDN snapshot: " e))}))))

;; ---------------------------------------------------------------------------
;; Bridge to Other App Tools (Datasets, Malli, HoneySQL, Vega-Lite, Code REPL)
;; ---------------------------------------------------------------------------

(rf/reg-event-fx
 ::open-file-in-tool
 (fn [{:keys [db]} [_ path target-tool]]
   (let [res (vfs/read-file (current-vfs db) path)]
     (if (vfs/error? res)
       {:db (assoc-in db [ui-db-key :error] (get-in res [:error :error/message]))}
       (let [{:file/keys [name content format]} (:ok res)
             fmt (or format (formats/format-from-filename name :text))]
         (case target-tool
           :datasets
           (let [struct (formats/default-structure fmt)
                 parsed (dp/parse-dataset fmt struct content)]
             {:fx [[:dispatch [:bb-web-ds-tools.views.datasets/add-dataset {:name name :data parsed}]]
                   [:dispatch [:bb-web-ds-tools.core/navigate :datasets]]]})

           :malli
           {:fx [[:dispatch [:malli/initialize]]
                 [:dispatch [:malli/update-schema-text content]]
                 [:dispatch [:bb-web-ds-tools.core/navigate :malli]]]}

           :honeysql
           {:fx [[:dispatch [:honeysql/update-input content]]
                 [:dispatch [:bb-web-ds-tools.core/navigate :honeysql]]]}

           :vega-lite
           {:fx [[:dispatch [:bb-web-ds-tools.views.vega-lite.events/initialize]]
                 [:dispatch [:bb-web-ds-tools.views.vega-lite.events/set-config-mode (if (= fmt :edn) :edn :json)]]
                 [:dispatch [:bb-web-ds-tools.views.vega-lite.events/set-config-input content]]
                 [:dispatch [:bb-web-ds-tools.views.vega-lite.events/set-active-left-tab :config]]
                 [:dispatch [:bb-web-ds-tools.core/navigate :vega-lite]]]}

           :code
           (case fmt
             :python
             {:fx [[:dispatch [:bb-web-ds-tools.views.pyodide/set-code content]]
                   [:dispatch [:bb-web-ds-tools.core/navigate :code-tab {:tab "pyodide"}]]]}
             :r
             {:fx [[:dispatch [:bb-web-ds-tools.views.r-repl/set-code content]]
                   [:dispatch [:bb-web-ds-tools.core/navigate :code-tab {:tab "r-repl"}]]]}
             ;; Default: Clojure SCI REPL
             (let [first-repl-id (first (keys (get-in db [:user-input :repl])))]
               {:fx (cond-> [[:dispatch [:bb-web-ds-tools.core/navigate :code-tab {:tab "clojure-repl"}]]]
                      first-repl-id
                      (conj [:dispatch [:bb-web-ds-tools.views.repl/update-code first-repl-id content]]))}))
           {}))))))

;; ---------------------------------------------------------------------------
;; Derived Subscriptions (Zero Cached Derived State)
;; ---------------------------------------------------------------------------

(rf/reg-sub
 ::vfs
 (fn [db _]
   (get db vfs-db-key)))

(rf/reg-sub
 ::ui
 (fn [db _]
   (get db ui-db-key)))

(rf/reg-sub
 ::workspaces
 :<- [::vfs]
 (fn [v _]
   (when v (vfs/list-workspaces v))))

(rf/reg-sub
 ::active-workspace-id
 :<- [::vfs]
 (fn [v _]
   (when v (vfs/active-workspace-id v))))

(rf/reg-sub
 ::active-workspace
 :<- [::vfs]
 (fn [v _]
   (when v (vfs/get-workspace v))))

(rf/reg-sub
 ::file-tree
 :<- [::vfs]
 (fn [v _]
   (when v (vfs/tree v))))

(rf/reg-sub
 ::workspace-stats
 :<- [::vfs]
 (fn [v _]
   (when v (vfs/workspace-stats v))))

(rf/reg-sub
 ::selected-path
 :<- [::ui]
 (fn [ui _]
   (:selected-path ui)))

(rf/reg-sub
 ::selected-file
 :<- [::vfs]
 :<- [::selected-path]
 (fn [[v path] _]
   (when (and v path)
     (let [res (vfs/stat v path)]
       (when (vfs/ok? res) (:ok res))))))

(rf/reg-sub
 ::expanded-dirs
 :<- [::ui]
 (fn [ui _]
   (get ui :expanded-dirs #{"/"})))

(rf/reg-sub
 ::search-query
 :<- [::ui]
 (fn [ui _]
   (get ui :search-query "")))

(rf/reg-sub
 ::search-content?
 :<- [::ui]
 (fn [ui _]
   (boolean (:search-content? ui))))

(rf/reg-sub
 ::search-results
 :<- [::vfs]
 :<- [::search-query]
 :<- [::search-content?]
 (fn [[v q content?] _]
   (when (and v (not (str/blank? q)))
     (vfs/search-files v q {:content? content?}))))

(rf/reg-sub
 ::error
 :<- [::ui]
 (fn [ui _]
   (:error ui)))
