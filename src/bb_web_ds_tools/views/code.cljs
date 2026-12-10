(ns bb-web-ds-tools.views.code
  "Unified Code/REPL workspace view supporting Clojure (SCI), Python (Pyodide),
   R (WebR), SQL (DuckDB-WASM), and plain file editing inside `workspace-shell`."
  (:require [reagent.core :as r]
            [re-frame.core :as rf]
            [clojure.edn :as edn]
            [clojure.string :as str]
            [goog.object :as gobj]
            ["monaco-editor/esm/vs/basic-languages/sql/sql.contribution.js"]
            [bb-web-ds-tools.components.common :as c]
            [bb-web-ds-tools.components.editor :as editor]
            [bb-web-ds-tools.components.layout :as l]
            [bb-web-ds-tools.components.navigation :as nav]
            [bb-web-ds-tools.components.workspace-shell :as ws-shell]
            [bb-web-ds-tools.domain.formats :as formats]
            [bb-web-ds-tools.portal :as portal]
            [bb-web-ds-tools.runtime.duckdb :as duckdb]
            [bb-web-ds-tools.runtime.sci :as sci-runtime]
            [bb-web-ds-tools.theme :as t]
            [bb-web-ds-tools.vfs.core :as vfs]
            [bb-web-ds-tools.vfs.state :as vfs-state]
            [bb-web-ds-tools.views.pyodide :as pyodide]
            [bb-web-ds-tools.views.repl :as repl]
            [bb-web-ds-tools.views.editor :as editor-view]
            [bb-web-ds-tools.views.r-repl :as r-repl]
            [bb-web-ds-tools.events.settings :as settings-events]))

;; ---------------------------------------------------------------------------
;; Defaults & Pure Helpers
;; ---------------------------------------------------------------------------

(def default-sql-code
  "Default SQL query loaded into the DuckDB SQL scratchpad."
  "SELECT 1 AS ok, version() AS duckdb_version;")

(def default-sql-status
  "Default execution status map for the DuckDB SQL runner."
  {:loading?   false
   :row-count  nil
   :elapsed-ms nil
   :error      nil})

(defn- error-message
  "Extracts a human-readable string from an error object or string."
  [err]
  (cond
    (nil? err) "Unknown DuckDB error"
    (string? err) err
    (and (object? err) (gobj/get err "message")) (gobj/get err "message")
    :else (str err)))

(defn parse-inspect-value
  "Parses `text` using extension hints (`.json`, `.edn`) or JSON/EDN detection
   when inspecting plain editor buffers in Portal, falling back to the raw string."
  [path text]
  (let [fmt (when path (formats/format-from-filename path :text))
        s   (or text "")]
    (cond
      (str/blank? s)
      s

      (= fmt :json)
      (try
        (js->clj (js/JSON.parse s) :keywordize-keys true)
        (catch :default _ s))

      (= fmt :edn)
      (try
        (edn/read-string s)
        (catch :default _ s))

      :else
      (let [trimmed (str/triml s)]
        (if (or (str/starts-with? trimmed "{")
                (str/starts-with? trimmed "[")
                (str/starts-with? trimmed "(")
                (str/starts-with? trimmed "#{"))
          (try
            (js->clj (js/JSON.parse s) :keywordize-keys true)
            (catch :default _
              (try
                (edn/read-string s)
                (catch :default _ s))))
          s)))))

;; ---------------------------------------------------------------------------
;; Re-frame Events & Subscriptions
;; ---------------------------------------------------------------------------

(rf/reg-event-db
 ::initialize
 (fn [db _]
   (cond-> db
     (nil? (::active-tab db))
     (assoc ::active-tab :clojure-repl)

     (nil? (get-in db [:user-input :duckdb :default :code]))
     (assoc-in [:user-input :duckdb :default :code] default-sql-code)

     (nil? (::sql-status db))
     (assoc ::sql-status default-sql-status)

     (nil? (::duckdb-runtime db))
     (assoc ::duckdb-runtime {:status (if (duckdb/ready?) :ready :idle)
                              :error nil}))))

(rf/reg-event-db
 ::set-active-tab
 (fn [db [_ tab]]
   (assoc db ::active-tab tab)))

(rf/reg-sub
 ::active-tab
 (fn [db _]
   (get db ::active-tab :clojure-repl)))

(rf/reg-event-db
 ::set-mobile-view-mode
 (fn [db [_ mode]]
   (assoc db ::mobile-view-mode mode)))

(rf/reg-sub
 ::mobile-view-mode
 (fn [db _]
   (get db ::mobile-view-mode :editor)))

(rf/reg-sub
 ::mac-os?
 (fn [db _]
   (boolean (get-in db [:platform :mac-os?]))))

(rf/reg-sub
 ::sql-code
 (fn [db _]
   (get-in db [:user-input :duckdb :default :code] default-sql-code)))

(rf/reg-event-db
 ::set-sql-code
 (fn [db [_ sql]]
   (assoc-in db [:user-input :duckdb :default :code] sql)))

(rf/reg-sub
 ::sql-status
 (fn [db _]
   (merge default-sql-status (::sql-status db))))

(rf/reg-sub
 ::duckdb-runtime
 (fn [db _]
   (or (::duckdb-runtime db)
       {:status (if (duckdb/ready?) :ready (duckdb/status))
        :error nil})))

(rf/reg-fx
 ::init-duckdb-fx
 (fn [_]
   (-> (duckdb/init!)
       (.then (fn [_]
                (rf/dispatch [::duckdb-init-success])))
       (.catch (fn [err]
                 (rf/dispatch [::duckdb-init-error (error-message err)]))))))

(rf/reg-event-fx
 ::init-duckdb
 (fn [{:keys [db]} _]
   (let [status (get-in db [::duckdb-runtime :status])]
     (cond
       (duckdb/ready?)
       {:db (assoc db ::duckdb-runtime {:status :ready :error nil})}

       (= status :initializing)
       {}

       :else
       {:db (assoc db ::duckdb-runtime {:status :initializing :error nil})
        :fx [[::init-duckdb-fx]]}))))

(rf/reg-event-db
 ::duckdb-init-success
 (fn [db _]
   (assoc db ::duckdb-runtime {:status :ready :error nil})))

(rf/reg-event-db
 ::duckdb-init-error
 (fn [db [_ msg]]
   (assoc db ::duckdb-runtime {:status :error :error msg})))

(rf/reg-fx
 ::run-sql-fx
 (fn [{:keys [sql datasets]}]
   (-> (duckdb/init!)
       (.then (fn [_]
                (when (seq datasets)
                  (let [registered (duckdb/registered-tables)
                        unsynced   (into {}
                                         (keep (fn [[id ds]]
                                                 (when (and (map? ds)
                                                            (sequential? (:data ds))
                                                            (seq (:data ds)))
                                                   (let [tname (if-not (str/blank? (str (or (:name ds) "")))
                                                                 (:name ds)
                                                                 (str id))
                                                         safe  (duckdb/sanitize-table-name tname)]
                                                     (when-not (contains? registered safe)
                                                       [id ds])))))
                                         datasets)]
                    (when (seq unsynced)
                      (duckdb/sync-datasets! unsynced))))))
       (.then (fn [_]
                (duckdb/query! sql)))
       (.then (fn [res]
                (rf/dispatch [::sql-success sql res])))
       (.catch (fn [err]
                 (rf/dispatch [::sql-error (error-message err)]))))))

(rf/reg-event-fx
 ::run-sql
 (fn [{:keys [db]} [_ sql]]
   (let [query-sql (or sql (get-in db [:user-input :duckdb :default :code] default-sql-code))]
     (if (str/blank? query-sql)
       {:db (assoc db ::sql-status {:loading?   false
                                    :row-count  nil
                                    :elapsed-ms nil
                                    :error      "Enter a SQL query to execute."})}
       {:db (-> db
                (assoc ::sql-status {:loading?   true
                                     :row-count  nil
                                     :elapsed-ms nil
                                     :error      nil})
                (cond-> (not (duckdb/ready?))
                  (assoc ::duckdb-runtime {:status :initializing :error nil})))
        :fx [[::run-sql-fx {:sql      query-sql
                            :datasets (get-in db [:user-input :datasets :items])}]]}))))

(rf/reg-event-fx
 ::sql-success
 (fn [{:keys [db]} [_ sql res]]
   (let [rows      (vec (or (:rows res) []))
         row-count (:row-count res (count rows))
         elapsed   (:elapsed-ms res)]
     {:db (-> db
              (assoc ::duckdb-runtime {:status :ready :error nil})
              (assoc ::sql-status {:loading?   false
                                   :row-count  row-count
                                   :elapsed-ms elapsed
                                   :error      nil}))
      :fx [[:dispatch [::portal/submit sql :portal.viewer/code]]
           [:dispatch [::portal/submit rows :portal.viewer/table]]]})))

(rf/reg-event-fx
 ::sql-error
 (fn [{:keys [db]} [_ msg]]
   {:db (assoc db ::sql-status {:loading?   false
                                :row-count  nil
                                :elapsed-ms nil
                                :error      msg})
    :fx [[:dispatch [::portal/submit {:type :error :text msg}]]]}))

;; ---------------------------------------------------------------------------
;; UI Sub-Components
;; ---------------------------------------------------------------------------

(defn mobile-view-toggle
  "Renders the mobile Editor/Portal toggle strip."
  [mode set-mode-fn]
  [:fieldset {:class (str "flex flex-row space-x-4 p-2 md:hidden justify-center border-b "
                          t/bg-toolbar " " t/border-main)}
   [:legend {:class "sr-only"} "View mode"]
   [:label {:for "mobile-view-mode-editor"
            :class "flex items-center space-x-2 cursor-pointer"}
    [:input {:id "mobile-view-mode-editor"
             :type "radio"
             :name "mobile-view-mode"
             :checked (= mode :editor)
             :on-change #(set-mode-fn :editor)
             :class "form-radio text-blue-600"}]
    [:span "Editor"]]
   [:label {:for "mobile-view-mode-portal"
            :class "flex items-center space-x-2 cursor-pointer"}
    [:input {:id "mobile-view-mode-portal"
             :type "radio"
             :name "mobile-view-mode"
             :checked (= mode :portal)
             :on-change #(set-mode-fn :portal)
             :class "form-radio text-blue-600"}]
    [:span "Portal"]]])

(defn- sql-status-strip
  "Renders the compact DuckDB execution status/error strip."
  [{:keys [loading? row-count elapsed-ms error]} duck-err]
  (let [err-msg (or error duck-err)]
    (when (or err-msg loading? (some? row-count))
      [:div (merge
             {:class (str "px-3 py-1.5 text-xs font-mono border-t shrink-0 "
                          t/border-main " " t/bg-toolbar " "
                          (if err-msg t/text-danger t/text-secondary))}
             (if err-msg
               {:role "alert"}
               {:role "status" :aria-live "polite"}))
       (cond
         err-msg  err-msg
         loading? "Executing SQL on DuckDB-WASM..."
         :else    (str row-count " rows"
                       (when (number? elapsed-ms)
                         (str " · " (.toFixed (double elapsed-ms) 2) " ms"))))])))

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
        (when (and (not (duckdb/ready?))
                   (not= :initializing (:status @duck-rt-sub)))
          (rf/dispatch [::init-duckdb])))
      :reagent-render
      (fn []
        (let [sql        @sql-sub
              sql-status @status-sub
              duck-rt    @duck-rt-sub
              mac-os?    @mac-os-sub
              loading?   (boolean (:loading? sql-status))
              rt-status  (:status duck-rt)
              badge-text (cond
                           loading?                    "Running..."
                           (= :initializing rt-status) "Loading DuckDB..."
                           (or (duckdb/ready?)
                               (= :ready rt-status))   "DuckDB Ready"
                           (= :error rt-status)        "DuckDB Error"
                           :else                       "DuckDB Idle")]
          [:div {:class (str "flex flex-col h-full w-full overflow-hidden " t/bg-page)}
           [:div {:class (str "flex items-center justify-between gap-2 px-3 py-2 border-b shrink-0 "
                              t/border-main " " t/bg-toolbar)}
            [:div {:class "flex items-center gap-2 min-w-0"}
             [:span {:class (str "text-xs font-bold " t/text-accent)} "SQL (DuckDB)"]
             [:span {:class (str "text-[11px] font-mono px-2 py-0.5 rounded "
                                 t/bg-card " "
                                 (cond
                                   (= :error rt-status) t/text-danger
                                   (or loading? (= :initializing rt-status)) t/text-accent
                                   :else t/text-secondary))}
              badge-text]]
            [:div {:class "flex items-center gap-1.5 shrink-0"}
             [c/button
              {:type "button"
               :size :xs
               :variant :primary
               :disabled loading?
               :on-click #(rf/dispatch [::run-sql sql])}
              (if loading? "Running..." "Run SQL")]
             [c/help-button
              {:href (nav/get-wiki-url :code)
               :title "Help: SQL (DuckDB)"
               :class "!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100 !mb-0"}]]]
           [:div {:class "flex-1 min-h-0 relative overflow-hidden"}
            [editor/monaco-editor
             {:value (or sql "")
              :language "sql"
              :aria-label "SQL (DuckDB) scratchpad editor"
              :options {:rulers [80] :lineNumbers "off"}
              :on-change #(rf/dispatch [::set-sql-code %])
              :on-mount #(editor/setup-editor-actions
                          % mac-os?
                          (fn [code-to-run]
                            (rf/dispatch [::run-sql code-to-run])))}]]
           [sql-status-strip sql-status (:error duck-rt)]]))})))

(defn- runtime-badge
  "Renders the inline `<select aria-label=\"Buffer runtime\">` and auto/override reset control."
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
                      (if active-path
                        (rf/dispatch [::vfs-state/set-tab-runtime active-path rt-kw])
                        (rf/dispatch [::set-active-tab rt-kw]))))}
      (for [{:runtime/keys [id label short-label]} formats/runtimes]
        ^{:key (name id)}
        [:option {:value (name id)} (or short-label label)])]
     (if (and active-path (= :override source))
       [:button
        {:type "button"
         :aria-label "Reset runtime to auto"
         :title "Reset runtime to auto-detected extension"
         :class (str "text-[11px] px-1.5 py-0.5 min-h-[24px] rounded border "
                     t/border-accent " " t/bg-card " " t/text-accent
                     " hover:opacity-90 whitespace-nowrap focus-visible:outline focus-visible:outline-2")
         :on-click #(rf/dispatch [::vfs-state/clear-tab-runtime active-path])}
        "override ↺"]
       [:span
        {:class (str "text-[11px] px-1.5 py-0.5 rounded " t/text-muted " whitespace-nowrap")
         :title "Runtime inferred automatically"}
        "auto"])]))

(defn- ensure-runtime-initialized!
  "Lazily initializes `runtime-id` in the background without leaving the VFS buffer."
  [runtime-id {:keys [py-ready? py-loading? r-ready? r-loading? duck-status]}]
  (case runtime-id
    :clojure-repl
    (sci-runtime/init! repl/on-worker-message)

    :pyodide
    (when (and (not py-ready?) (not py-loading?))
      (rf/dispatch [::pyodide/initialize]))

    :r-repl
    (when (and (not r-ready?) (not r-loading?))
      (rf/dispatch [::r-repl/initialize]))

    :duckdb
    (when (and (not (duckdb/ready?))
               (not= :initializing duck-status))
      (rf/dispatch [::init-duckdb]))

    nil))

(defn- runtime-status-info
  "Returns `{:label string :loading? boolean :error string/nil}` for `effective-runtime`."
  [effective-runtime {:keys [sci-ready? py-ready? py-loading? r-ready? r-loading? r-error duck-rt sql-status]}]
  (case effective-runtime
    :clojure-repl
    (if (or sci-ready? @sci-runtime/sci-worker)
      {:label "Ready" :loading? false}
      {:label "Loading..." :loading? true})

    :pyodide
    (cond
      py-ready?   {:label "Ready" :loading? false}
      py-loading? {:label "Loading..." :loading? true}
      :else       {:label "Idle" :loading? false})

    :r-repl
    (cond
      r-error    {:label "Error" :loading? false :error r-error}
      r-ready?   {:label "Ready" :loading? false}
      r-loading? {:label "Loading..." :loading? true}
      :else      {:label "Idle" :loading? false})

    :duckdb
    (let [rt-status (:status duck-rt)
          rt-err    (:error duck-rt)
          sql-err   (:error sql-status)]
      (cond
        (:loading? sql-status)      {:label "Loading..." :loading? true}
        (= :initializing rt-status) {:label "Loading..." :loading? true}
        (or sql-err rt-err)         {:label (if (or (duckdb/ready?) (= :ready rt-status))
                                              "Ready"
                                              "Error")
                                     :loading? false
                                     :error (or sql-err rt-err)}
        (or (duckdb/ready?)
            (= :ready rt-status))   {:label "Ready" :loading? false}
        :else                       {:label "Idle" :loading? false}))

    :editor
    {:label "Ready" :loading? false}

    {:label "Ready" :loading? false}))

(defn- run-vfs-buffer!
  "Executes `content` using `effective-runtime` for the open VFS file `active-path`."
  [effective-runtime active-path content]
  (case effective-runtime
    :clojure-repl
    (do
      (sci-runtime/init! repl/on-worker-message)
      (rf/dispatch [::repl/eval-code (or active-path :vfs) content]))

    :pyodide
    (rf/dispatch [::pyodide/run-code content])

    :r-repl
    (rf/dispatch [::r-repl/run-code content])

    :duckdb
    (rf/dispatch [::run-sql content])

    :editor
    (rf/dispatch [::portal/submit (parse-inspect-value active-path content)])

    nil))

(defn- vfs-file-editor
  "Renders the live VFS file editor, execution toolbar, and lazy runtime init."
  [_props]
  (let [py-ready-sub   (rf/subscribe [::pyodide/ready?])
        py-loading-sub (rf/subscribe [::pyodide/loading?])
        r-ready-sub    (rf/subscribe [::r-repl/ready?])
        r-loading-sub  (rf/subscribe [::r-repl/loading?])
        r-error-sub    (rf/subscribe [::r-repl/error])
        duck-rt-sub    (rf/subscribe [::duckdb-runtime])
        sql-status-sub (rf/subscribe [::sql-status])
        sci-ready?     (r/atom (boolean @sci-runtime/sci-worker))]
    (r/create-class
     {:display-name "vfs-file-editor"
      :component-did-mount
      (fn [this]
        (let [{:keys [effective-runtime]} (second (r/argv this))]
          (ensure-runtime-initialized!
           effective-runtime
           {:py-ready?   @py-ready-sub
            :py-loading? @py-loading-sub
            :r-ready?    @r-ready-sub
            :r-loading?  @r-loading-sub
            :duck-status (:status @duck-rt-sub)})
          (when (= effective-runtime :clojure-repl)
            (let [ready (boolean @sci-runtime/sci-worker)]
              (when (not= @sci-ready? ready)
                (reset! sci-ready? ready))))))
      :component-did-update
      (fn [this [_ prev-props]]
        (let [{:keys [effective-runtime]} (second (r/argv this))]
          (when (not= (:effective-runtime prev-props) effective-runtime)
            (ensure-runtime-initialized!
             effective-runtime
             {:py-ready?   @py-ready-sub
              :py-loading? @py-loading-sub
              :r-ready?    @r-ready-sub
              :r-loading?  @r-loading-sub
              :duck-status (:status @duck-rt-sub)})
            (when (= effective-runtime :clojure-repl)
              (let [ready (boolean @sci-runtime/sci-worker)]
                (when (not= @sci-ready? ready)
                  (reset! sci-ready? ready)))))))
      :reagent-render
      (fn [{:keys [active-path active-file effective-runtime source mac-os?]}]
        (let [content     (or (:file/content active-file) (:content active-file) "")
              rt-spec     (formats/runtime-spec effective-runtime)
              rt-label    (or (:runtime/label rt-spec) (name effective-runtime))
              monaco-lang (if (= effective-runtime :editor)
                            (formats/monaco-language-from-filename active-path)
                            (or (:runtime/monaco-lang rt-spec)
                                (formats/monaco-language-from-filename active-path)))
              sql-status  @sql-status-sub
              duck-rt     @duck-rt-sub
              r-error     @r-error-sub
              status-info (runtime-status-info
                           effective-runtime
                           {:sci-ready?  @sci-ready?
                            :py-ready?   @py-ready-sub
                            :py-loading? @py-loading-sub
                            :r-ready?    @r-ready-sub
                            :r-loading?  @r-loading-sub
                            :r-error     r-error
                            :duck-rt     duck-rt
                            :sql-status  sql-status})
              btn-label   (case effective-runtime
                            :clojure-repl "Eval"
                            :r-repl       "Eval"
                            :pyodide      "Run"
                            :duckdb       "Run"
                            :editor       "Inspect in Portal"
                            "Run")]
          [:div {:class (str "flex flex-col h-full w-full overflow-hidden " t/bg-page)}
           ;; Execution Toolbar
           [:div {:class (str "flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 border-b shrink-0 "
                              t/border-main " " t/bg-toolbar)}
            [:div {:class "flex items-center gap-2 min-w-0"}
             [:span {:class (str "font-mono text-xs font-bold truncate " t/text-accent)
                     :title active-path}
              active-path]
             [:span {:class (str "text-[11px] px-1.5 py-0.5 rounded "
                                 t/bg-card " " t/text-secondary " whitespace-nowrap")}
              (str rt-label (when (= :override source) " · override"))]
             [:span {:class (str "text-[11px] font-mono px-1.5 py-0.5 rounded whitespace-nowrap inline-flex items-center gap-1.5 "
                                 (cond
                                   (:error status-info) t/text-danger
                                   (:loading? status-info) t/text-accent
                                   :else t/text-muted))}
              (when (and (:loading? status-info)
                         (contains? #{:pyodide :r-repl :duckdb} effective-runtime))
                [:progress {:aria-label "Loading runtime"
                            :class "w-12 h-1.5"}])
              (:label status-info)]]
            [:div {:class "flex items-center gap-1.5 shrink-0"}
             [c/button
              {:type "button"
               :size :xs
               :variant :primary
               :disabled (boolean (and (contains? #{:duckdb :pyodide :r-repl} effective-runtime)
                                       (:loading? status-info)))
               :on-click #(run-vfs-buffer! effective-runtime active-path content)}
              btn-label]
             [c/help-button
              {:href (nav/get-wiki-url :code)
               :title "Help: Code File Runner"
               :class "!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100 !mb-0"}]]]

           ;; Live VFS Monaco Editor (keyed by path + effective runtime)
           [:div {:class "flex-1 min-h-0 relative overflow-hidden"}
            ^{:key (str active-path ":" (name effective-runtime))}
            [editor/monaco-editor
             {:value content
              :language monaco-lang
              :aria-label (str (or active-path "Workspace file") " (" rt-label " editor)")
              :options {:rulers [80] :lineNumbers "off"}
              :on-change #(rf/dispatch [::vfs-state/write-file active-path %])
              :on-mount (fn [ed]
                          (editor/setup-editor-actions
                           ed mac-os?
                           (fn [code-to-run]
                             (run-vfs-buffer! effective-runtime active-path code-to-run))))}]]

           ;; Compact runtime error / SQL status strip when relevant
           (cond
             (= effective-runtime :duckdb)
             [sql-status-strip sql-status (:error duck-rt)]

             (and (= effective-runtime :r-repl) r-error)
             [:div {:role "alert"
                    :class (str "px-3 py-1.5 text-xs font-mono border-t shrink-0 "
                                t/border-main " " t/bg-toolbar " " t/text-danger)}
              (str r-error)])]))})))

;; ---------------------------------------------------------------------------
;; Main Code Panel
;; ---------------------------------------------------------------------------

(defn panel-render
  "Renders the content of the Code view, wrapping the left Code/REPL pane inside
   `workspace-shell` while keeping the Portal inspector on the right split pane.

  Returns:
    vector: A hiccup vector."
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
        repl-instances    @(rf/subscribe [::repl/instances])
        py-code           @(rf/subscribe [::pyodide/code])
        r-code            @(rf/subscribe [::r-repl/code])
        sql-code          @(rf/subscribe [::sql-code])
        editor-code       @(rf/subscribe [:bb-web-ds-tools.core/code])
        current-buffer-content
        (if vfs-mode?
          (or (:file/content active-file) (:content active-file) "")
          (case fallback-rt
            :clojure-repl (or (some-> repl-instances vals first :code) "")
            :pyodide      (or py-code "")
            :r-repl       (or r-code "")
            :duckdb       (or sql-code "")
            :editor       (or editor-code "")
            ""))
        default-save-path (formats/default-file-path
                           effective-runtime
                           (if vfs-mode?
                             (vfs/file-name active-path)
                             "scratch"))
        ;; Track if screen is at least medium (md breakpoint is 768px in Tailwind)
        is-md?            (r/with-let [mql     (js/window.matchMedia "(min-width: 768px)")
                                       match   (r/atom (.-matches mql))
                                       handler (fn [e] (reset! match (.-matches e)))
                                       _       (.addEventListener mql "change" handler)]
                            @match
                            (finally (.removeEventListener mql "change" handler)))
        tabs              (mapv (fn [{:runtime/keys [id short-label]}]
                                  {:id id :label short-label})
                                formats/runtimes)
        tabs-component    [c/nav-tabs
                           {:tabs tabs
                            :active-tab-id effective-runtime
                            :class "border-b-0 bg-transparent px-0 text-xs"
                            :on-change (fn [rt-id]
                                         (if vfs-mode?
                                           (rf/dispatch [::vfs-state/set-tab-runtime active-path rt-id])
                                           (rf/dispatch [::set-active-tab rt-id])))}]]
    [l/flex-col {:class "h-full w-full overflow-hidden"}
     ;; Tabs Navigation (Portaled to Top Bar)
     [nav/portal-to-top-bar tabs-component]

     (when-not is-md?
       [mobile-view-toggle mobile-view-mode #(rf/dispatch [::set-mobile-view-mode %])])

     [:div {:class "flex flex-col md:flex-row flex-1 min-h-0 h-full w-full overflow-hidden"}
      (when (or is-md? (= mobile-view-mode :editor))
        [:div {:class "h-full md:h-full flex flex-col overflow-hidden border-r border-[#3f3f3f] flex-shrink-0"
               :style (when is-md?
                        {:width (:width editor-settings)})}
         [ws-shell/workspace-shell
          {:view-key :code
           :scratch-label "Scratch"
           :runtime-badge [runtime-badge
                           {:active-path (when vfs-mode? active-path)
                            :effective-runtime effective-runtime
                            :source source}]
           :default-save-path default-save-path
           :on-save-as-file #(rf/dispatch
                              [::vfs-state/create-file-from-buffer
                               {:path %
                                :content current-buffer-content
                                :view-key :code
                                :runtime effective-runtime}])}
          (if vfs-mode?
            [vfs-file-editor
             {:active-path active-path
              :active-file active-file
              :effective-runtime effective-runtime
              :source source
              :mac-os? mac-os?}]
            (let [props {:header-content tabs-component}]
              ^{:key fallback-rt}
              (case fallback-rt
                :clojure-repl [repl/panel props]
                :pyodide      [pyodide/panel props]
                :r-repl       [r-repl/panel props]
                :duckdb       [sql-scratch-panel]
                :editor       [editor-view/panel]
                [repl/panel props])))]])
      (when (or is-md? (= mobile-view-mode :portal))
        [:div {:class "h-full md:h-full flex-grow min-w-0 overflow-auto"}
         [portal/portal-frame]])]]))

(defn panel
  "Main component for the Code view. Initializes state on mount.

  Returns:
    vector: A hiccup vector."
  []
  [l/create-panel {:display-name "code-panel"
                   :init-event [::initialize]
                   :render-fn panel-render}])
