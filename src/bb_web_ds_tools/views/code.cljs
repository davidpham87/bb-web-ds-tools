(ns bb-web-ds-tools.views.code
  "Unified Code/REPL workspace view supporting Clojure (SCI), Python (Pyodide),
   R (WebR), SQL (DuckDB-WASM), and plain file editing inside `workspace-shell`."
  (:require [reagent.core :as r]
            [re-frame.core :as rf]
            [clojure.edn :as edn]
            [clojure.string :as str]
            ["monaco-editor/esm/vs/basic-languages/sql/sql.contribution.js"]
            [bb-web-ds-tools.components.common :as c]
            [bb-web-ds-tools.components.editor :as editor]
            [bb-web-ds-tools.components.layout :as l]
            [bb-web-ds-tools.components.navigation :as nav]
            [bb-web-ds-tools.components.workspace-shell :as ws-shell]
            [bb-web-ds-tools.domain.formats :as formats]
            [bb-web-ds-tools.events.duckdb :as duckdb-events]
            [bb-web-ds-tools.events.settings :as settings-events]
            [bb-web-ds-tools.portal :as portal]
            [bb-web-ds-tools.runtime.duckdb :as duckdb]
            [bb-web-ds-tools.runtime.sci :as sci-runtime]
            [bb-web-ds-tools.theme :as t]
            [bb-web-ds-tools.vfs.core :as vfs]
            [bb-web-ds-tools.vfs.state :as vfs-state]
            [bb-web-ds-tools.views.editor :as editor-view]
            [bb-web-ds-tools.views.pyodide :as pyodide]
            [bb-web-ds-tools.views.r-repl :as r-repl]
            [bb-web-ds-tools.views.repl :as repl]))

(def default-sql-code duckdb-events/default-sql-code)
(def default-sql-status duckdb-events/default-sql-status)

(defn- try-parse-json [s]
  (try (js->clj (js/JSON.parse s) :keywordize-keys true) (catch :default _ ::err)))

(defn- try-parse-edn [s]
  (try (edn/read-string s) (catch :default _ ::err)))

(defn parse-inspect-value
  "Parses `text` using extension hints (`.json`, `.edn`) or JSON/EDN detection."
  [path text]
  (let [fmt (when path (formats/format-from-filename path :text))
        s   (or text "")]
    (cond
      (str/blank? s) s
      (= fmt :json)  (let [r (try-parse-json s)] (if (= r ::err) s r))
      (= fmt :edn)   (let [r (try-parse-edn s)] (if (= r ::err) s r))
      :else
      (let [trimmed (str/triml s)]
        (if (some #(str/starts-with? trimmed %) ["{" "[" "(" "#{"])
          (let [j (try-parse-json s)]
            (if (not= j ::err) j (let [e (try-parse-edn s)] (if (= e ::err) s e))))
          s)))))

;; ---------------------------------------------------------------------------
;; Re-frame Events & Subscriptions (DuckDB delegated to events.duckdb)
;; ---------------------------------------------------------------------------

(rf/reg-event-db ::initialize
                 (fn [db _]
                   (cond-> db
                     (nil? (::active-tab db)) (assoc ::active-tab :clojure-repl)
                     (nil? (get-in db [:user-input :duckdb :default :code]))
                     (assoc-in [:user-input :duckdb :default :code] default-sql-code)
                     (nil? (::sql-status db)) (assoc ::sql-status default-sql-status)
                     (nil? (::duckdb-runtime db))
                     (assoc ::duckdb-runtime (duckdb-events/initial-runtime-state)))))

(rf/reg-event-db ::set-active-tab (fn [db [_ tab]] (assoc db ::active-tab tab)))
(rf/reg-sub ::active-tab (fn [db _] (get db ::active-tab :clojure-repl)))
(rf/reg-event-db ::set-mobile-view-mode (fn [db [_ mode]] (assoc db ::mobile-view-mode mode)))
(rf/reg-sub ::mobile-view-mode (fn [db _] (get db ::mobile-view-mode :editor)))
(rf/reg-sub ::mac-os? (fn [db _] (boolean (or (:platform/mac-os? db) (get-in db [:platform :mac-os?])))))
(rf/reg-sub ::sql-code (fn [db _] (get-in db [:user-input :duckdb :default :code] default-sql-code)))
(rf/reg-event-db ::set-sql-code (fn [db [_ sql]] (assoc-in db [:user-input :duckdb :default :code] sql)))
(rf/reg-sub ::sql-status (fn [db _] (merge default-sql-status (::sql-status db))))
(rf/reg-sub ::duckdb-runtime
            (fn [db _] (or (::duckdb-runtime db) {:status (if (duckdb/ready?) :ready (duckdb/status)) :error nil})))
(rf/reg-fx ::init-duckdb-fx
           (fn [_] (duckdb-events/run-init-duckdb-fx!
                    {:on-success #(rf/dispatch [::duckdb-init-success])
                     :on-error   #(rf/dispatch [::duckdb-init-error %])})))
(rf/reg-event-fx ::init-duckdb
                 (fn [{:keys [db]} _]
                   (let [{:keys [runtime fx]} (duckdb-events/init-duckdb-fx-plan
                                               (::duckdb-runtime db) ::init-duckdb-fx)]
                     (cond-> {} runtime (assoc :db (assoc db ::duckdb-runtime runtime)) fx (assoc :fx fx)))))
(rf/reg-event-db ::duckdb-init-success (fn [db _] (assoc db ::duckdb-runtime {:status :ready :error nil})))
(rf/reg-event-db ::duckdb-init-error (fn [db [_ msg]] (assoc db ::duckdb-runtime {:status :error :error msg})))
(rf/reg-fx ::run-sql-fx
           (fn [opts] (duckdb-events/run-sql-fx!
                       (assoc opts :on-success #(rf/dispatch [::sql-success %1 %2])
                              :on-error #(rf/dispatch [::sql-error %])))))
(rf/reg-event-fx ::run-sql
                 (fn [{:keys [db]} [_ sql]]
                   (let [q (or sql (get-in db [:user-input :duckdb :default :code] default-sql-code))]
                     (if (str/blank? q)
                       {:db (assoc db ::sql-status (duckdb-events/sql-error-state "Enter a SQL query to execute."))}
                       {:db (cond-> (assoc db ::sql-status {:loading? true :row-count nil :elapsed-ms nil :error nil})
                              (not (duckdb/ready?)) (assoc ::duckdb-runtime {:status :initializing :error nil}))
                        :fx [[::run-sql-fx {:sql q :datasets (get-in db [:user-input :datasets :items])}]]}))))
(rf/reg-event-fx ::sql-success
                 (fn [{:keys [db]} [_ sql res]]
                   (let [{:keys [runtime status rows]} (duckdb-events/sql-success-state res)]
                     {:db (-> db (assoc ::duckdb-runtime runtime) (assoc ::sql-status status))
                      :fx [[:dispatch [::portal/submit sql :portal.viewer/code]]
                           [:dispatch [::portal/submit rows :portal.viewer/table]]]})))
(rf/reg-event-fx ::sql-error
                 (fn [{:keys [db]} [_ msg]]
                   {:db (assoc db ::sql-status (duckdb-events/sql-error-state msg))
                    :fx [[:dispatch [::portal/submit {:type :error :text msg}]]]}))

;; ---------------------------------------------------------------------------
;; Data-Driven Runtime Dispatch (defmulti + descriptor map)
;; ---------------------------------------------------------------------------

(def ^:private runtime-ui-specs
  {:clojure-repl {:btn-label "Eval" :async-loading? false}
   :r-repl       {:btn-label "Eval" :async-loading? true}
   :pyodide      {:btn-label "Run"  :async-loading? true}
   :duckdb       {:btn-label "Run"  :async-loading? true}
   :editor       {:btn-label "Inspect in Portal" :async-loading? false}})

(defn runtime-btn-label [runtime-id]
  (get-in runtime-ui-specs [runtime-id :btn-label] "Run"))

(defmulti ensure-runtime-initialized!
  "Lazily initializes `runtime-id` without leaving the VFS buffer."
  (fn [runtime-id _ctx] runtime-id))

(defmethod ensure-runtime-initialized! :clojure-repl [_ _]
  (sci-runtime/init! repl/on-worker-message))
(defmethod ensure-runtime-initialized! :pyodide [_ {:keys [py-ready? py-loading?]}]
  (when (and (not py-ready?) (not py-loading?)) (rf/dispatch [::pyodide/initialize])))
(defmethod ensure-runtime-initialized! :r-repl [_ {:keys [r-ready? r-loading?]}]
  (when (and (not r-ready?) (not r-loading?)) (rf/dispatch [::r-repl/initialize])))
(defmethod ensure-runtime-initialized! :duckdb [_ {:keys [duck-status]}]
  (when (and (not (duckdb/ready?)) (not= :initializing duck-status))
    (rf/dispatch [::init-duckdb])))
(defmethod ensure-runtime-initialized! :default [_ _] nil)

(defmulti runtime-status-info
  "Returns `{:label string :loading? boolean :error string/nil}` for `runtime-id`."
  (fn [runtime-id _ctx] runtime-id))

(defmethod runtime-status-info :clojure-repl [_ {:keys [sci-ready?]}]
  (if (or sci-ready? @sci-runtime/sci-worker)
    {:label "Ready" :loading? false}
    {:label "Loading..." :loading? true}))

(defmethod runtime-status-info :pyodide [_ {:keys [py-ready? py-loading?]}]
  (cond py-ready? {:label "Ready" :loading? false}
        py-loading? {:label "Loading..." :loading? true}
        :else {:label "Idle" :loading? false}))

(defmethod runtime-status-info :r-repl [_ {:keys [r-ready? r-loading? r-error]}]
  (cond r-error {:label "Error" :loading? false :error r-error}
        r-ready? {:label "Ready" :loading? false}
        r-loading? {:label "Loading..." :loading? true}
        :else {:label "Idle" :loading? false}))

(defmethod runtime-status-info :duckdb [_ {:keys [duck-rt sql-status]}]
  (let [rt-status (:status duck-rt)
        err       (or (:error sql-status) (:error duck-rt))]
    (cond
      (or (:loading? sql-status) (= :initializing rt-status)) {:label "Loading..." :loading? true}
      err {:label (if (or (duckdb/ready?) (= :ready rt-status)) "Ready" "Error") :loading? false :error err}
      (or (duckdb/ready?) (= :ready rt-status)) {:label "Ready" :loading? false}
      :else {:label "Idle" :loading? false})))

(defmethod runtime-status-info :default [_ _] {:label "Ready" :loading? false})

(defmulti run-vfs-buffer!
  "Executes `content` using `runtime-id` for VFS file `active-path`."
  (fn [runtime-id _active-path _content] runtime-id))

(defmethod run-vfs-buffer! :clojure-repl [_ active-path content]
  (sci-runtime/init! repl/on-worker-message)
  (rf/dispatch [::repl/eval-code (or active-path :vfs) content]))
(defmethod run-vfs-buffer! :pyodide [_ _ content] (rf/dispatch [::pyodide/run-code content]))
(defmethod run-vfs-buffer! :r-repl [_ _ content] (rf/dispatch [::r-repl/run-code content]))
(defmethod run-vfs-buffer! :duckdb [_ _ content] (rf/dispatch [::run-sql content]))
(defmethod run-vfs-buffer! :editor [_ active-path content]
  (rf/dispatch [::portal/submit (parse-inspect-value active-path content)]))
(defmethod run-vfs-buffer! :default [_ _ _] nil)

(defmulti current-buffer-content
  "Extracts the current scratch buffer string for `runtime-id`."
  (fn [runtime-id _ctx] runtime-id))

(defmethod current-buffer-content :clojure-repl [_ {:keys [repl-instances]}]
  (or (some-> repl-instances vals first :code) ""))
(defmethod current-buffer-content :pyodide [_ {:keys [py-code]}] (or py-code ""))
(defmethod current-buffer-content :r-repl [_ {:keys [r-code]}] (or r-code ""))
(defmethod current-buffer-content :duckdb [_ {:keys [sql-code]}] (or sql-code ""))
(defmethod current-buffer-content :editor [_ {:keys [editor-code]}] (or editor-code ""))
(defmethod current-buffer-content :default [_ _] "")

(declare sql-scratch-panel)

(defmulti scratch-panel
  "Renders the scratch panel component for `runtime-id`."
  (fn [runtime-id _props] runtime-id))

(defmethod scratch-panel :clojure-repl [_ props] [repl/panel props])
(defmethod scratch-panel :pyodide [_ props] [pyodide/panel props])
(defmethod scratch-panel :r-repl [_ props] [r-repl/panel props])
(defmethod scratch-panel :duckdb [_ _] [sql-scratch-panel])
(defmethod scratch-panel :editor [_ _] [editor-view/panel])
(defmethod scratch-panel :default [_ props] [repl/panel props])

;; ---------------------------------------------------------------------------
;; UI Sub-Components
;; ---------------------------------------------------------------------------

(defn mobile-view-toggle
  "Renders the mobile Editor/Portal toggle strip."
  [mode set-mode-fn]
  [:fieldset {:class (str "flex flex-row space-x-4 p-2 md:hidden justify-center border-b "
                          t/bg-toolbar " " t/border-main)}
   [:legend {:class "sr-only"} "View mode"]
   (for [[id label] [[:editor "Editor"] [:portal "Portal"]]]
     ^{:key (name id)}
     [:label {:for (str "mobile-view-mode-" (name id))
              :class "flex items-center space-x-2 cursor-pointer"}
      [:input {:id (str "mobile-view-mode-" (name id))
               :type "radio"
               :name "mobile-view-mode"
               :checked (= mode id)
               :on-change #(set-mode-fn id)
               :class "form-radio text-blue-600"}]
      [:span label]])])

(defn- sql-status-strip
  [{:keys [loading? row-count elapsed-ms error]} duck-err]
  (let [err-msg (or error duck-err)]
    (when (or err-msg loading? (some? row-count))
      [:div (merge
             {:class (str "px-3 py-1.5 text-xs font-mono border-t shrink-0 "
                          t/border-main " " t/bg-toolbar " "
                          (if err-msg t/text-danger t/text-secondary))}
             (if err-msg {:role "alert"} {:role "status" :aria-live "polite"}))
       (cond
         err-msg  err-msg
         loading? "Executing SQL on DuckDB-WASM..."
         :else    (str row-count " rows"
                       (when (number? elapsed-ms)
                         (str " · " (.toFixed (double elapsed-ms) 2) " ms"))))])))

(defn- sql-badge-text [loading? rt-status]
  (cond
    loading?                    "Running..."
    (= :initializing rt-status) "Loading DuckDB..."
    (or (duckdb/ready?) (= :ready rt-status)) "DuckDB Ready"
    (= :error rt-status)        "DuckDB Error"
    :else                       "DuckDB Idle"))

(defn- sql-scratch-toolbar [sql loading? rt-status]
  [:div {:class (str "flex items-center justify-between gap-2 px-3 py-2 border-b shrink-0 "
                     t/border-main " " t/bg-toolbar)}
   [:div {:class "flex items-center gap-2 min-w-0"}
    [:span {:class (str "text-xs font-bold " t/text-accent)} "SQL (DuckDB)"]
    [:span {:class (str "text-[11px] font-mono px-2 py-0.5 rounded " t/bg-card " "
                        (cond (= :error rt-status) t/text-danger
                              (or loading? (= :initializing rt-status)) t/text-accent
                              :else t/text-secondary))}
     (sql-badge-text loading? rt-status)]]
   [:div {:class "flex items-center gap-1.5 shrink-0"}
    [c/button {:type "button" :size :xs :variant :primary :disabled loading?
               :on-click #(rf/dispatch [::run-sql sql])}
     (if loading? "Running..." "Run SQL")]
    [c/help-button {:href (nav/get-wiki-url :code) :title "Help: SQL (DuckDB)"
                    :class "!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100 !mb-0"}]]])

(defn sql-scratch-panel
  "Renders the DuckDB-WASM SQL scratchpad editor, toolbar, and status strip."
  []
  (let [sql-sub     (rf/subscribe [::sql-code])
        status-sub  (rf/subscribe [::sql-status])
        duck-rt-sub (rf/subscribe [::duckdb-runtime])
        mac-os-sub  (rf/subscribe [::mac-os?])]
    (r/create-class
     {:display-name "sql-scratch-panel"
      :component-did-mount
      (fn [_]
        (when (and (not (duckdb/ready?)) (not= :initializing (:status @duck-rt-sub)))
          (rf/dispatch [::init-duckdb])))
      :reagent-render
      (fn []
        (let [sql        @sql-sub
              sql-status @status-sub
              duck-rt    @duck-rt-sub
              mac-os?    @mac-os-sub]
          [:div {:class (str "flex flex-col h-full w-full overflow-hidden " t/bg-page)}
           [sql-scratch-toolbar sql (boolean (:loading? sql-status)) (:status duck-rt)]
           [:div {:class "flex-1 min-h-0 relative overflow-hidden"}
            [editor/monaco-editor
             {:value (or sql "")
              :language "sql"
              :aria-label "SQL (DuckDB) scratchpad editor"
              :options {:rulers [80] :lineNumbers "off"}
              :on-change #(rf/dispatch [::set-sql-code %])
              :on-mount #(editor/setup-editor-actions
                          % mac-os? (fn [code-to-run] (rf/dispatch [::run-sql code-to-run])))}]]
           [sql-status-strip sql-status (:error duck-rt)]]))})))

(defn- runtime-badge
  [{:keys [active-path effective-runtime source]}]
  (let [current-spec (formats/runtime-spec effective-runtime)]
    [:div {:class "flex items-center gap-1 shrink-0"}
     [:select
      {:aria-label "Buffer runtime"
       :title (or (:runtime/label current-spec) "Active buffer runtime")
       :class (str "text-xs py-0.5 px-1.5 min-h-[24px] rounded border "
                   t/bg-input " " t/text-primary " " t/border-default " "
                   t/border-focus " focus-visible:outline focus-visible:outline-2")
       :value (name effective-runtime)
       :on-change (fn [e]
                    (let [rt-kw (keyword (.. e -target -value))]
                      (rf/dispatch (if active-path
                                     [::vfs-state/set-tab-runtime active-path rt-kw]
                                     [::set-active-tab rt-kw]))))}
      (for [{:runtime/keys [id label short-label]} formats/runtimes]
        ^{:key (name id)}
        [:option {:value (name id)} (or short-label label)])]
     (if (and active-path (= :override source))
       [:button {:type "button" :aria-label "Reset runtime to auto"
                 :title "Reset runtime to auto-detected extension"
                 :class (str "text-[11px] px-1.5 py-0.5 min-h-[24px] rounded border "
                             t/border-accent " " t/bg-card " " t/text-accent
                             " hover:opacity-90 whitespace-nowrap focus-visible:outline focus-visible:outline-2")
                 :on-click #(rf/dispatch [::vfs-state/clear-tab-runtime active-path])}
        "override ↺"]
       [:span {:class (str "text-[11px] px-1.5 py-0.5 rounded " t/text-muted " whitespace-nowrap")
               :title "Runtime inferred automatically"} "auto"])]))

(defn- vfs-toolbar
  [{:keys [active-path rt-label source effective-runtime status-info content]}]
  (let [async-rt? (get-in runtime-ui-specs [effective-runtime :async-loading?] false)]
    [:div {:class (str "flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 border-b shrink-0 "
                       t/border-main " " t/bg-toolbar)}
     [:div {:class "flex items-center gap-2 min-w-0"}
      [:span {:class (str "font-mono text-xs font-bold truncate " t/text-accent) :title active-path}
       active-path]
      [:span {:class (str "text-[11px] px-1.5 py-0.5 rounded " t/bg-card " " t/text-secondary " whitespace-nowrap")}
       (str rt-label (when (= :override source) " · override"))]
      [:span {:class (str "text-[11px] font-mono px-1.5 py-0.5 rounded whitespace-nowrap inline-flex items-center gap-1.5 "
                          (cond (:error status-info) t/text-danger
                                (:loading? status-info) t/text-accent
                                :else t/text-muted))}
       (when (and (:loading? status-info) async-rt?)
         [:progress {:aria-label "Loading runtime" :class "w-12 h-1.5"}])
       (:label status-info)]]
     [:div {:class "flex items-center gap-1.5 shrink-0"}
      [c/button {:type "button" :size :xs :variant :primary
                 :disabled (boolean (and async-rt? (:loading? status-info)))
                 :on-click #(run-vfs-buffer! effective-runtime active-path content)}
       (runtime-btn-label effective-runtime)]
      [c/help-button {:href (nav/get-wiki-url :code) :title "Help: Code File Runner"
                      :class "!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100 !mb-0"}]]]))

(defn- sync-vfs-runtime! [effective-runtime subs sci-ready?]
  (ensure-runtime-initialized!
   effective-runtime
   {:py-ready?   @(:py-ready subs)
    :py-loading? @(:py-loading subs)
    :r-ready?    @(:r-ready subs)
    :r-loading?  @(:r-loading subs)
    :duck-status (:status @(:duck-rt subs))})
  (when (= effective-runtime :clojure-repl)
    (let [ready (boolean @sci-runtime/sci-worker)]
      (when (not= @sci-ready? ready)
        (reset! sci-ready? ready)))))

(defn- vfs-status-footer [effective-runtime sql-status duck-rt r-error]
  (cond
    (= effective-runtime :duckdb) [sql-status-strip sql-status (:error duck-rt)]
    (and (= effective-runtime :r-repl) r-error)
    [:div {:role "alert"
           :class (str "px-3 py-1.5 text-xs font-mono border-t shrink-0 "
                       t/border-main " " t/bg-toolbar " " t/text-danger)}
     (str r-error)]))

(defn- vfs-file-editor
  [_props]
  (let [subs       {:py-ready   (rf/subscribe [::pyodide/ready?])
                    :py-loading (rf/subscribe [::pyodide/loading?])
                    :r-ready    (rf/subscribe [::r-repl/ready?])
                    :r-loading  (rf/subscribe [::r-repl/loading?])
                    :r-error    (rf/subscribe [::r-repl/error])
                    :duck-rt    (rf/subscribe [::duckdb-runtime])
                    :sql-status (rf/subscribe [::sql-status])}
        sci-ready? (r/atom (boolean @sci-runtime/sci-worker))]
    (r/create-class
     {:display-name "vfs-file-editor"
      :component-did-mount
      (fn [this]
        (sync-vfs-runtime! (:effective-runtime (second (r/argv this))) subs sci-ready?))
      :component-did-update
      (fn [this [_ prev-props]]
        (let [rt (:effective-runtime (second (r/argv this)))]
          (when (not= (:effective-runtime prev-props) rt)
            (sync-vfs-runtime! rt subs sci-ready?))))
      :reagent-render
      (fn [{:keys [active-path active-file effective-runtime source mac-os?]}]
        (let [content     (or (:file/content active-file) (:content active-file) "")
              rt-spec     (formats/runtime-spec effective-runtime)
              rt-label    (or (:runtime/label rt-spec) (name effective-runtime))
              monaco-lang (if (= effective-runtime :editor)
                            (formats/monaco-language-from-filename active-path)
                            (or (:runtime/monaco-lang rt-spec)
                                (formats/monaco-language-from-filename active-path)))
              status-info (runtime-status-info
                           effective-runtime
                           {:sci-ready?  @sci-ready?
                            :py-ready?   @(:py-ready subs)
                            :py-loading? @(:py-loading subs)
                            :r-ready?    @(:r-ready subs)
                            :r-loading?  @(:r-loading subs)
                            :r-error     @(:r-error subs)
                            :duck-rt     @(:duck-rt subs)
                            :sql-status  @(:sql-status subs)})]
          [:div {:class (str "flex flex-col h-full w-full overflow-hidden " t/bg-page)}
           [vfs-toolbar {:active-path active-path :rt-label rt-label :source source
                         :effective-runtime effective-runtime :status-info status-info
                         :content content}]
           [:div {:class "flex-1 min-h-0 relative overflow-hidden"}
            ^{:key (str active-path ":" (name effective-runtime))}
            [editor/monaco-editor
             {:value content :language monaco-lang
              :aria-label (str (or active-path "Workspace file") " (" rt-label " editor)")
              :options {:rulers [80] :lineNumbers "off"}
              :on-change #(rf/dispatch [::vfs-state/write-file active-path %])
              :on-mount #(editor/setup-editor-actions
                          % mac-os? (fn [c] (run-vfs-buffer! effective-runtime active-path c)))}]]
           [vfs-status-footer effective-runtime @(:sql-status subs)
            @(:duck-rt subs) @(:r-error subs)]]))})))

;; ---------------------------------------------------------------------------
;; Main Code Panel
;; ---------------------------------------------------------------------------

(defn- track-md-breakpoint []
  (r/with-let [mql     (js/window.matchMedia "(min-width: 768px)")
               match   (r/atom (.-matches mql))
               handler (fn [e] (reset! match (.-matches e)))
               _       (.addEventListener mql "change" handler)]
    @match
    (finally (.removeEventListener mql "change" handler))))

(defn panel-render
  "Renders the Code view with `workspace-shell` and Portal inspector."
  []
  (let [active-tab        @(rf/subscribe [::active-tab])
        editor-settings   @(rf/subscribe [::settings-events/editor-settings])
        mobile-view-mode  @(rf/subscribe [::mobile-view-mode])
        mac-os?           @(rf/subscribe [::mac-os?])
        active-path       @(rf/subscribe [::vfs-state/active-tab-path :code])
        active-file       @(rf/subscribe [::vfs-state/active-tab-file :code])
        vfs-mode?         (and (some? active-path) (some? active-file))
        fallback-rt       (or active-tab :clojure-repl)
        {:keys [runtime source]}
        @(rf/subscribe [::vfs-state/resolved-runtime (when vfs-mode? active-path) fallback-rt])
        effective-runtime (or runtime fallback-rt :clojure-repl)
        buf-content       (if vfs-mode?
                            (or (:file/content active-file) (:content active-file) "")
                            (current-buffer-content
                             fallback-rt
                             {:repl-instances @(rf/subscribe [::repl/instances])
                              :py-code        @(rf/subscribe [::pyodide/code])
                              :r-code         @(rf/subscribe [::r-repl/code])
                              :sql-code       @(rf/subscribe [::sql-code])
                              :editor-code    @(rf/subscribe [:bb-web-ds-tools.core/code])}))
        default-save-path (formats/default-file-path
                           effective-runtime
                           (if vfs-mode? (vfs/file-name active-path) "scratch"))
        is-md?            (track-md-breakpoint)
        tabs              (mapv (fn [{:runtime/keys [id short-label]}] {:id id :label short-label})
                                formats/runtimes)
        tabs-component    [c/nav-tabs
                           {:tabs tabs :active-tab-id effective-runtime
                            :class "border-b-0 bg-transparent px-0 text-xs"
                            :on-change (fn [rt-id]
                                         (rf/dispatch (if vfs-mode?
                                                        [::vfs-state/set-tab-runtime active-path rt-id]
                                                        [::set-active-tab rt-id])))}]]
    [l/flex-col {:class "h-full w-full overflow-hidden"}
     [nav/portal-to-top-bar tabs-component]
     (when-not is-md?
       [mobile-view-toggle mobile-view-mode #(rf/dispatch [::set-mobile-view-mode %])])
     [:div {:class "flex flex-col md:flex-row flex-1 min-h-0 h-full w-full overflow-hidden"}
      (when (or is-md? (= mobile-view-mode :editor))
        [:div {:class (str "h-full md:h-full flex flex-col overflow-hidden border-r flex-shrink-0 " t/border-main)
               :style (when is-md? {:width (:width editor-settings)})}
         [ws-shell/workspace-shell
          {:view-key :code :scratch-label "Scratch"
           :runtime-badge [runtime-badge {:active-path (when vfs-mode? active-path)
                                          :effective-runtime effective-runtime
                                          :source source}]
           :default-save-path default-save-path
           :on-save-as-file #(rf/dispatch [::vfs-state/create-file-from-buffer
                                           {:path % :content buf-content
                                            :view-key :code :runtime effective-runtime}])}
          (if vfs-mode?
            [vfs-file-editor {:active-path active-path :active-file active-file
                              :effective-runtime effective-runtime :source source :mac-os? mac-os?}]
            ^{:key fallback-rt}
            [scratch-panel fallback-rt {:header-content tabs-component}])]])
      (when (or is-md? (= mobile-view-mode :portal))
        [:div {:class "h-full md:h-full flex-grow min-w-0 overflow-auto"}
         [portal/portal-frame]])]]))

(defn panel
  "Main component for the Code view. Initializes state on mount."
  []
  [l/create-panel {:display-name "code-panel"
                   :init-event [::initialize]
                   :render-fn panel-render}])
