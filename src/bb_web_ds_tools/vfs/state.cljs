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

(def ^:private save-timer (atom nil))
(def ^:private save-debounce-ms 300)

(defn- perform-save! [vfs-val]
  (let [res (persist/save-vfs! vfs-val)]
    (when-let [err (:error res)]
      (rf/dispatch [::save-failed err]))))

(rf/reg-fx
 :vfs/save
 (fn [vfs-val]
   (when vfs-val
     (when-let [t @save-timer]
       (when (exists? js/clearTimeout)
         (js/clearTimeout t)))
     (if (exists? js/setTimeout)
       (reset! save-timer
               (js/setTimeout
                (fn []
                  (reset! save-timer nil)
                  (perform-save! vfs-val))
                save-debounce-ms))
       (perform-save! vfs-val)))))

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

(def ^:private default-expanded-dirs
  #{"/" "/data" "/schemas" "/queries" "/charts" "/scripts" "/experiments"})

(defn- default-ui
  ([] (default-ui nil))
  ([selected-path]
   {:selected-path     selected-path
    :expanded-dirs     default-expanded-dirs
    :search-query      ""
    :search-content?   false
    :sidebar-open?     true
    :tabs-by-workspace {}
    :runtime-overrides {}}))

(defn- ui-sidebar-open? [ui]
  (if (contains? (or ui {}) :sidebar-open?)
    (boolean (:sidebar-open? ui))
    true))

(defn- norm-path-or-nil [raw-path]
  (let [res (vfs/normalize-path raw-path)]
    (when (vfs/ok? res)
      (:ok res))))

(defn- file-entry-in-ws [vfs-val ws-id path]
  (when (and vfs-val ws-id path)
    (let [entry (get (vfs/workspace-files vfs-val ws-id) path)]
      (when (= :file (:file/kind entry))
        entry))))

(defn- append-tab-unique [tabs path]
  (let [tabs (vec (or tabs []))]
    (if (some #{path} tabs)
      tabs
      (conj tabs path))))

(defn- index-of [coll target]
  (first (keep-indexed (fn [idx x] (when (= x target) idx)) coll)))

(defn- next-active-after-removal
  [old-tabs remaining-tabs removed-set cur-active]
  (if (and cur-active (contains? removed-set cur-active))
    (when (seq remaining-tabs)
      (let [old-idx (or (index-of old-tabs cur-active) 0)
            idx     (min old-idx (dec (count remaining-tabs)))]
        (nth remaining-tabs idx nil)))
    cur-active))

(defn- open-tab-in-db
  [db view-key raw-path]
  (let [vfs-val   (current-vfs db)
        ws-id     (when vfs-val (vfs/active-workspace-id vfs-val))
        norm-path (norm-path-or-nil raw-path)
        entry     (file-entry-in-ws vfs-val ws-id norm-path)]
    (if entry
      (let [ancs (vfs/ancestor-paths norm-path)
            vk   (or view-key :workspaces)]
        (-> db
            (update-in [ui-db-key :tabs-by-workspace ws-id :open-tabs] append-tab-unique norm-path)
            (assoc-in [ui-db-key :tabs-by-workspace ws-id :view-active vk] norm-path)
            (update-in [ui-db-key :tabs-by-workspace ws-id :view-active-seq vk] (fnil inc 0))
            (assoc-in [ui-db-key :selected-path] norm-path)
            (update-in [ui-db-key :expanded-dirs] (fnil into #{"/"}) ancs)))
      db)))

(defn- remove-paths-from-tabs-and-overrides
  [db ws-id removed-pred known-removed]
  (let [ws-tabs      (get-in db [ui-db-key :tabs-by-workspace ws-id])
        old-tabs     (vec (get ws-tabs :open-tabs []))
        new-tabs     (into [] (remove removed-pred) old-tabs)
        view-active  (get ws-tabs :view-active {})
        removed-set  (into (set (or known-removed #{}))
                           (filter removed-pred)
                           (concat old-tabs (vals view-active)))
        view-active' (reduce-kv
                      (fn [acc vk active-p]
                        (assoc acc vk (next-active-after-removal old-tabs new-tabs removed-set active-p)))
                      {}
                      view-active)]
    (-> db
        (cond-> ws-tabs
          (-> (assoc-in [ui-db-key :tabs-by-workspace ws-id :open-tabs] new-tabs)
              (assoc-in [ui-db-key :tabs-by-workspace ws-id :view-active] view-active')))
        (cond-> (seq (get-in db [ui-db-key :runtime-overrides]))
          (update-in [ui-db-key :runtime-overrides]
                     (fn [overrides]
                       (reduce-kv
                        (fn [acc k v]
                          (if (and (vector? k)
                                   (= ws-id (first k))
                                   (removed-pred (second k)))
                            acc
                            (assoc acc k v)))
                        {}
                        overrides)))))))

(defn- remap-moved-path [norm-from norm-to p]
  (cond
    (not (string? p)) p
    (= p norm-from) norm-to
    (str/starts-with? p (str norm-from "/"))
    (let [suffix (subs p (count norm-from))]
      (if (= "/" norm-to)
        suffix
        (str norm-to suffix)))
    :else p))

(defn- remap-tabs-and-overrides
  [db ws-id norm-from norm-to]
  (let [ws-tabs (get-in db [ui-db-key :tabs-by-workspace ws-id])]
    (-> db
        (cond-> ws-tabs
          (-> (update-in [ui-db-key :tabs-by-workspace ws-id :open-tabs]
                         (fn [tabs]
                           (->> (or tabs [])
                                (map #(remap-moved-path norm-from norm-to %))
                                distinct
                                vec)))
              (update-in [ui-db-key :tabs-by-workspace ws-id :view-active]
                         (fn [va]
                           (reduce-kv
                            (fn [acc vk active-p]
                              (assoc acc vk (when active-p
                                              (remap-moved-path norm-from norm-to active-p))))
                            {}
                            (or va {}))))))
        (cond-> (seq (get-in db [ui-db-key :runtime-overrides]))
          (update-in [ui-db-key :runtime-overrides]
                     (fn [overrides]
                       (reduce-kv
                        (fn [acc k v]
                          (if (and (vector? k) (= ws-id (first k)))
                            (assoc acc [ws-id (remap-moved-path norm-from norm-to (second k))] v)
                            (assoc acc k v)))
                        {}
                        overrides)))))))

;; ---------------------------------------------------------------------------
;; Initialization & Hydration
;; ---------------------------------------------------------------------------

(rf/reg-event-db
 ::save-failed
 (fn [db [_ err]]
   (assoc-in db [ui-db-key :error]
             (or (:error/message err) "Failed to persist VFS."))))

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
                (assoc ui-db-key (default-ui sel))
                (assoc :vfs/hydration-status :hydrating))
        :fx [[:vfs/load ::hydrated]]}))))

(rf/reg-event-db
 ::hydrated
 (fn [db [_ res]]
   (if (vfs/ok? res)
     (let [loaded (:ok res)
           sel    (first-file-path loaded)]
       (-> db
           (assoc vfs-db-key loaded)
           (assoc-in [ui-db-key :selected-path] sel)
           (assoc :vfs/hydration-status :ready)))
     (assoc db :vfs/hydration-status :ready))))

(rf/reg-event-fx
 ::reset-starter
 [(rf/inject-cofx :vfs/now)]
 (fn [{:keys [db] :vfs/keys [now]} _]
   (let [starter (vfs/create-starter-vfs {:now now})
         sel     (first-file-path starter)]
     {:db (-> db
              (assoc vfs-db-key starter)
              (assoc :vfs/hydration-status :ready)
              (update ui-db-key #(-> (merge (default-ui sel) %)
                                     (assoc :selected-path sel
                                            :tabs-by-workspace {}
                                            :runtime-overrides {})
                                     (dissoc :error))))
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
                         (-> db'
                             (assoc-in [ui-db-key :selected-path] (first-file-path (:ok res)))
                             (update-in [ui-db-key :tabs-by-workspace] dissoc ws-id)
                             (cond-> (seq (get-in db' [ui-db-key :runtime-overrides]))
                               (update-in [ui-db-key :runtime-overrides]
                                          (fn [overrides]
                                            (reduce-kv
                                             (fn [acc k v]
                                               (if (and (vector? k) (= ws-id (first k)))
                                                 acc
                                                 (assoc acc k v)))
                                             {}
                                             overrides))))))))))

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
                         (let [ws-id       (vfs/active-workspace-id (:ok res))
                               norm-path   (norm-path-or-nil path)
                               deleted-set (set deleted-paths)
                               removed?    (fn [p]
                                             (or (contains? deleted-set p)
                                                 (and norm-path
                                                      (or (= p norm-path)
                                                          (str/starts-with? p (str norm-path "/"))))))
                               cur-sel     (get-in db' [ui-db-key :selected-path])
                               db''        (remove-paths-from-tabs-and-overrides db' ws-id removed? deleted-paths)]
                           (if (removed? cur-sel)
                             (assoc-in db'' [ui-db-key :selected-path] (first-file-path (:ok res)))
                             db'')))))))

(rf/reg-event-fx
 ::move-entry
 [(rf/inject-cofx :vfs/now)]
 (fn [{:keys [db] :vfs/keys [now]} [_ from-path to-path]]
   (let [res (vfs/move-entry (current-vfs db) from-path to-path {:now now})]
     (apply-vfs-result db res
                       (fn [db' entry]
                         (let [ws-id     (vfs/active-workspace-id (:ok res))
                               norm-from (norm-path-or-nil from-path)
                               new-p     (:file/path entry)
                               cur-sel   (get-in db' [ui-db-key :selected-path])
                               cur-sel'  (if norm-from
                                           (remap-moved-path norm-from new-p cur-sel)
                                           cur-sel)]
                           (cond-> db'
                             (not= cur-sel' cur-sel)
                             (assoc-in [ui-db-key :selected-path] cur-sel')

                             norm-from
                             (remap-tabs-and-overrides ws-id norm-from new-p))))))))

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
;; UI Selection, Tree Expansion, Tabs, Sidebar, Runtime Overrides & Search
;; ---------------------------------------------------------------------------

(rf/reg-event-db
 ::select-path
 (fn [db [_ path]]
   (let [vfs-val   (current-vfs db)
         ws-id     (when vfs-val (vfs/active-workspace-id vfs-val))
         norm-path (norm-path-or-nil path)]
     (if (file-entry-in-ws vfs-val ws-id norm-path)
       (-> db
           (assoc-in [ui-db-key :selected-path] norm-path)
           (update-in [ui-db-key :tabs-by-workspace ws-id :open-tabs] append-tab-unique norm-path)
           (assoc-in [ui-db-key :tabs-by-workspace ws-id :view-active :workspaces] norm-path))
       (assoc-in db [ui-db-key :selected-path] path)))))

(rf/reg-event-db
 ::toggle-sidebar
 (fn [db _]
   (assoc-in db [ui-db-key :sidebar-open?]
             (not (ui-sidebar-open? (get db ui-db-key))))))

(rf/reg-event-db
 ::set-sidebar-open
 (fn [db [_ open?]]
   (assoc-in db [ui-db-key :sidebar-open?] (boolean open?))))

(rf/reg-event-db
 ::open-tab
 (fn [db [_ & args]]
   (let [[view-key raw-path] (if (= 1 (count args))
                               [:workspaces (first args)]
                               [(or (first args) :workspaces) (second args)])]
     (open-tab-in-db db view-key raw-path))))

(rf/reg-event-db
 ::close-tab
 (fn [db [_ & args]]
   (let [[_ raw-path] (if (= 1 (count args))
                        [:workspaces (first args)]
                        [(or (first args) :workspaces) (second args)])
         ws-id        (some-> (current-vfs db) vfs/active-workspace-id)
         norm-path    (norm-path-or-nil raw-path)]
     (if (and ws-id norm-path)
       (remove-paths-from-tabs-and-overrides db ws-id #{norm-path} #{norm-path})
       db))))

(rf/reg-event-db
 ::activate-scratch
 (fn [db [_ view-key]]
   (if-let [ws-id (some-> (current-vfs db) vfs/active-workspace-id)]
     (assoc-in db [ui-db-key :tabs-by-workspace ws-id :view-active (or view-key :workspaces)] nil)
     db)))

(rf/reg-event-fx
 ::create-file-from-buffer
 [(rf/inject-cofx :vfs/now)]
 (fn [{:keys [db] :vfs/keys [now]} [_ {:keys [path content view-key runtime on-created-dispatch]}]]
   (let [norm-res (vfs/normalize-path path)]
     (if (vfs/error? norm-res)
       {:db (assoc-in db [ui-db-key :error] (get-in norm-res [:error :error/message]))}
       (let [norm-path (:ok norm-res)
             res       (vfs/write-file (current-vfs db) norm-path (or content "") {:now now})]
         (if (vfs/error? res)
           {:db (assoc-in db [ui-db-key :error] (get-in res [:error :error/message]))}
           (let [vfs'    (:ok res)
                 ws-id   (vfs/active-workspace-id vfs')
                 auto-rt (:auto-runtime (formats/resolve-buffer-runtime {:path norm-path}))
                 db'     (-> db
                             (assoc vfs-db-key vfs')
                             (update ui-db-key dissoc :error)
                             (open-tab-in-db (or view-key :workspaces) norm-path)
                             (cond->
                              (and (some? runtime) (not= runtime auto-rt))
                               (assoc-in [ui-db-key :runtime-overrides [ws-id norm-path]] runtime)

                               (= runtime auto-rt)
                               (update-in [ui-db-key :runtime-overrides] dissoc [ws-id norm-path])))]
             {:db db'
              :fx (cond-> [[:vfs/save vfs']]
                    on-created-dispatch
                    (conj [:dispatch on-created-dispatch]))})))))))

(rf/reg-event-db
 ::set-tab-runtime
 (fn [db [_ path runtime-kw]]
   (let [ws-id     (some-> (current-vfs db) vfs/active-workspace-id)
         norm-path (norm-path-or-nil path)]
     (if (and ws-id norm-path)
       (if (some? runtime-kw)
         (assoc-in db [ui-db-key :runtime-overrides [ws-id norm-path]] runtime-kw)
         (update-in db [ui-db-key :runtime-overrides] dissoc [ws-id norm-path]))
       db))))

(rf/reg-event-db
 ::clear-tab-runtime
 (fn [db [_ path]]
   (let [ws-id     (some-> (current-vfs db) vfs/active-workspace-id)
         norm-path (norm-path-or-nil path)]
     (if (and ws-id norm-path)
       (update-in db [ui-db-key :runtime-overrides] dissoc [ws-id norm-path])
       db))))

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
       (let [{:file/keys [name content format] file-path :file/path} (:ok res)
             fmt      (or format (formats/format-from-filename name :text))
             view-key (case target-tool
                        (:code :repl) :code
                        :malli        :malli
                        :datasets     :datasets
                        nil)
             db'      (if view-key
                        (open-tab-in-db db view-key file-path)
                        db)]
         (case target-tool
           :datasets
           (let [struct (formats/default-structure fmt)
                 parsed (dp/parse-dataset fmt struct content)]
             {:db db'
              :fx [[:dispatch [:bb-web-ds-tools.views.datasets/add-dataset {:name name :data parsed}]]
                   [:dispatch [:bb-web-ds-tools.core/navigate :datasets]]]})

           :malli
           {:db db'
            :fx [[:dispatch [:malli/initialize]]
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

           (:code :repl)
           (case fmt
             :python
             {:db db'
              :fx [[:dispatch [:bb-web-ds-tools.views.pyodide/set-code content]]
                   [:dispatch [:bb-web-ds-tools.core/navigate :code-tab {:tab "pyodide"}]]]}
             :r
             {:db db'
              :fx [[:dispatch [:bb-web-ds-tools.views.r-repl/set-code content]]
                   [:dispatch [:bb-web-ds-tools.core/navigate :code-tab {:tab "r-repl"}]]]}
             ;; Default: Clojure SCI REPL
             (let [first-repl-id (first (keys (get-in db [:user-input :repl])))]
               {:db db'
                :fx (cond-> [[:dispatch [:bb-web-ds-tools.core/navigate :code-tab {:tab "clojure-repl"}]]]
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

(rf/reg-sub
 ::sidebar-open?
 :<- [::ui]
 (fn [ui _]
   (ui-sidebar-open? ui)))

(rf/reg-sub
 ::open-tabs
 :<- [::ui]
 :<- [::active-workspace]
 (fn [[ui active-ws] _]
   (if-let [ws-id (:workspace/id active-ws)]
     (let [files     (:workspace/files active-ws)
           tab-paths (get-in ui [:tabs-by-workspace ws-id :open-tabs])]
       (into []
             (keep (fn [p]
                     (when-let [entry (get files p)]
                       (when (= :file (:file/kind entry))
                         {:path   p
                          :name   (:file/name entry)
                          :format (:file/format entry)
                          :entry  entry}))))
             tab-paths))
     [])))

(rf/reg-sub
 ::active-tab-seq
 :<- [::ui]
 :<- [::active-workspace]
 (fn [[ui active-ws] [_ view-key]]
   (when-let [ws-id (:workspace/id active-ws)]
     (get-in ui [:tabs-by-workspace ws-id :view-active-seq (or view-key :workspaces)] 0))))

(rf/reg-sub
 ::active-tab-path
 :<- [::ui]
 :<- [::active-workspace]
 (fn [[ui active-ws] [_ view-key]]
   (when-let [ws-id (:workspace/id active-ws)]
     (let [vk    (or view-key :workspaces)
           path  (get-in ui [:tabs-by-workspace ws-id :view-active vk])
           entry (when path (get-in active-ws [:workspace/files path]))]
       (when (= :file (:file/kind entry))
         path)))))

(rf/reg-sub
 ::hydration-status
 (fn [db _]
   (get db :vfs/hydration-status :uninitialized)))

(rf/reg-sub
 ::active-entry
 :<- [::ui]
 :<- [::active-workspace]
 (fn [[ui active-ws] [_ view-key]]
   (when-let [ws-id (:workspace/id active-ws)]
     (let [vk    (or view-key :workspaces)
           path  (get-in ui [:tabs-by-workspace ws-id :view-active vk])
           entry (when path (get-in active-ws [:workspace/files path]))]
       (when (= :file (:file/kind entry))
         entry)))))

(rf/reg-sub
 ::active-tab-file
 :<- [::ui]
 :<- [::active-workspace]
 (fn [[ui active-ws] [_ view-key]]
   (when-let [ws-id (:workspace/id active-ws)]
     (let [vk    (or view-key :workspaces)
           path  (get-in ui [:tabs-by-workspace ws-id :view-active vk])
           entry (when path (get-in active-ws [:workspace/files path]))]
       (when (= :file (:file/kind entry))
         (assoc entry :path path))))))

(rf/reg-sub
 ::tab-runtime-override
 :<- [::ui]
 :<- [::active-workspace-id]
 (fn [[ui ws-id] [_ path]]
   (when (and ui ws-id path)
     (when-let [norm-path (norm-path-or-nil path)]
       (get-in ui [:runtime-overrides [ws-id norm-path]])))))

(rf/reg-sub
 ::resolved-runtime
 :<- [::ui]
 :<- [::active-workspace-id]
 (fn [[ui ws-id] [_ path fallback-runtime monaco-lang]]
   (let [norm-path (when path (norm-path-or-nil path))
         override  (when (and ui ws-id norm-path)
                     (get-in ui [:runtime-overrides [ws-id norm-path]]))]
     (formats/resolve-buffer-runtime {:path        (or norm-path path)
                                      :monaco-lang monaco-lang
                                      :override    override
                                      :fallback    fallback-runtime}))))
