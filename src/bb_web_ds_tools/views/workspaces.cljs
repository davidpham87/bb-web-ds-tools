(ns bb-web-ds-tools.views.workspaces
  "Workspaces & Virtual File System (VFS) UI.
   Strictly separated from VFS business logic (`bb-web-ds-tools.vfs.core`):
   reads derived subscriptions and dispatches semantic events to `vfs.state`."
  (:require [bb-web-ds-tools.components.common :as c]
            [bb-web-ds-tools.components.editor :as editor]
            [bb-web-ds-tools.components.layout :as l]
            [bb-web-ds-tools.components.workspace-shell :as ws-shell]
            [bb-web-ds-tools.domain.formats :as formats]
            [bb-web-ds-tools.theme :as t]
            [bb-web-ds-tools.vfs.core :as vfs]
            [bb-web-ds-tools.vfs.state :as vfs-state]
            [clojure.string :as str]
            [re-frame.core :as rf]
            [reagent.core :as r]))

;; ---------------------------------------------------------------------------
;; Pure View Helpers (Data -> Presentation)
;; ---------------------------------------------------------------------------

(defn- recommended-tools
  "Returns ordered `[tool-kw label]` pairs relevant for a file's format."
  [fmt]
  (case fmt
    (:csv :tsv :yaml :markdown) [[:datasets "Datasets"]]
    :json                       [[:vega-lite "Vega-Lite"] [:datasets "Datasets"] [:malli "Malli"]]
    :edn                        [[:malli "Malli"] [:honeysql "HoneySQL"] [:datasets "Datasets"] [:vega-lite "Vega-Lite"]]
    (:clojure :python :r)       [[:code "Code REPL"]]
    :sql                        [[:honeysql "HoneySQL"]]
    [[:datasets "Datasets"] [:code "Code REPL"]]))

(defn- text-stats
  "Computes character, UTF-8 byte, and line counts for `content`."
  [content]
  (let [s     (or content "")
        bytes (if (exists? js/TextEncoder)
                (.-length (.encode (js/TextEncoder.) s))
                (count s))
        lines (if (empty? s)
                0
                (count (str/split-lines s)))]
    {:bytes bytes
     :lines lines
     :chars (count s)}))

(defn- default-save-path
  "Computes the default path prefilled in the tab bar '+ Save File' input."
  [entry]
  (cond
    (nil? entry)
    "/scripts/untitled.clj"

    (= :dir (:file/kind entry))
    (let [p (:file/path entry)]
      (str (when (not= "/" p) p) "/untitled.clj"))

    :else
    (let [p      (or (:file/path entry) (:path entry))
          parent (vfs/parent-path p)
          fname  (or (:file/name entry) (vfs/file-name p) "untitled")
          ext    (formats/file-extension fname)
          prefix (if (or (nil? parent) (= "/" parent)) "/" (str parent "/"))]
      (if ext
        (let [stem (subs fname 0 (- (count fname) (inc (count ext))))]
          (str prefix stem "-copy." ext))
        (str prefix fname "-copy")))))

(defn- resolve-active-entry
  "Returns the active VFS entry for `:workspaces`.
   Prefers `::vfs-state/active-tab-file :workspaces`, falling back to
   `::vfs-state/selected-file` unless `:workspaces` tab state was explicitly
   closed or cleared in the active workspace."
  []
  (let [active-tab-file @(rf/subscribe [::vfs-state/active-tab-file :workspaces])
        selected-file   @(rf/subscribe [::vfs-state/selected-file])
        ui              @(rf/subscribe [::vfs-state/ui])
        active-ws-id    @(rf/subscribe [::vfs-state/active-workspace-id])
        view-active-map (get-in ui [:tabs-by-workspace active-ws-id :view-active])
        tab-closed?     (and (contains? view-active-map :workspaces)
                             (nil? (get view-active-map :workspaces)))]
    (or active-tab-file
        (when-not tab-closed?
          selected-file))))

;; ---------------------------------------------------------------------------
;; Workspace Bar (Create / Switch / Rename / Delete / Export / Import / Reset)
;; ---------------------------------------------------------------------------

(defn- confirm-dialog
  "Native modal <dialog> for confirming destructive workspace actions."
  [{:keys [open? title message confirm-label on-confirm on-cancel]}]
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
     {:display-name "workspace-confirm-dialog"
      :component-did-mount
      (fn [this]
        (sync-open! (:open? (r/props this))))
      :component-did-update
      (fn [this _]
        (sync-open! (:open? (r/props this))))
      :reagent-render
      (fn [{:keys [open? title message confirm-label on-confirm on-cancel]}]
        (let [title-id "workspace-confirm-dialog-title"]
          [:dialog {:ref #(reset! dialog-ref %)
                    :aria-labelledby title-id
                    :on-close #(when open? (on-cancel))
                    :on-cancel (fn [e]
                                 (.preventDefault e)
                                 (on-cancel))
                    :class (str "m-auto p-6 rounded shadow-xl border w-full max-w-md backdrop:bg-black/60 "
                                t/bg-card " " t/text-primary " " t/border-default)}
           [:h1 {:id title-id :class (str "text-lg font-bold mb-2 " t/text-accent)}
            (or title "Confirm Action")]
           [:p {:class (str "text-sm mb-4 " t/text-secondary)} message]
           [:form {:method "dialog"
                   :class "flex justify-end gap-2"}
            [c/button {:type "button"
                       :size :sm
                       :auto-focus true
                       :on-click on-cancel}
             "Cancel"]
            [c/button {:type "button"
                       :size :sm
                       :variant :danger
                       :on-click on-confirm}
             (or confirm-label "Confirm")]]]))})))

(defn- workspace-bar []
  (r/with-let [creating? (r/atom false)
               renaming? (r/atom false)
               importing? (r/atom false)
               new-ws-name (r/atom "")
               new-ws-desc (r/atom "")
               rename-val (r/atom "")
               import-text (r/atom "")
               confirm-action (r/atom nil)]
    (let [workspaces @(rf/subscribe [::vfs-state/workspaces])
          active-ws  @(rf/subscribe [::vfs-state/active-workspace])
          active-id  (:workspace/id active-ws)
          stats      @(rf/subscribe [::vfs-state/workspace-stats])
          error-msg  @(rf/subscribe [::vfs-state/error])
          pending    @confirm-action]
      [:div {:class (str "border-b " t/border-main " " t/bg-toolbar " px-4 py-2 space-y-2 shrink-0")}
       [confirm-dialog
        {:open? (some? pending)
         :title (:title pending)
         :message (:message pending)
         :confirm-label (:confirm-label pending)
         :on-cancel #(reset! confirm-action nil)
         :on-confirm (fn []
                       (when-let [f (:on-confirm pending)]
                         (f))
                       (reset! confirm-action nil))}]
       [:div {:class "flex flex-wrap items-center gap-2"}
        [:span {:class (str "text-xs uppercase tracking-wider font-semibold " t/text-muted)}
         "Workspace:"]

        ;; Workspace pills (clear visual indicator that switching changes visible files)
        [:div {:role "group"
               :aria-label "Workspaces"
               :class "flex flex-wrap items-center gap-1.5"}
         (for [ws workspaces]
           (let [ws-id   (:workspace/id ws)
                 active? (= ws-id active-id)]
             ^{:key ws-id}
             [:button
              {:type "button"
               :aria-pressed active?
               :class (str "px-3 py-1 rounded text-xs font-medium transition-colors border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "
                           (if active?
                             (str t/bg-button-primary " " t/text-button-primary " " t/border-accent)
                             (str t/bg-input " " t/text-primary " " t/border-default " " t/bg-item-hover)))
               :on-click #(rf/dispatch [::vfs-state/switch-workspace ws-id])
               :title (or (:workspace/description ws) (:workspace/name ws))}
              [:span {:aria-hidden "true"} "📂 "]
              (:workspace/name ws)]))]

        [:div {:class "flex-grow"}]

        ;; Workspace stats badge
        (when stats
          [:span {:class (str "text-xs font-mono " t/text-muted)}
           (str (:file-count stats) " files · " (:dir-count stats) " dirs")])

        ;; Workspace management buttons
        [c/button {:type "button"
                   :size :xs
                   :on-click #(do (reset! new-ws-name "")
                                  (reset! new-ws-desc "")
                                  (reset! renaming? false)
                                  (reset! importing? false)
                                  (swap! creating? not))}
         "+ Workspace"]
        (when active-ws
          [c/button {:type "button"
                     :size :xs
                     :on-click #(do (reset! rename-val (:workspace/name active-ws))
                                    (reset! creating? false)
                                    (reset! importing? false)
                                    (swap! renaming? not))}
           "Rename"])
        (when (> (count workspaces) 1)
          [c/button {:type "button"
                     :size :xs
                     :class (str t/bg-button-danger " " t/bg-button-danger-hover " " t/text-button-primary)
                     :on-click #(reset! confirm-action
                                        {:title "Delete Workspace"
                                         :message (str "Delete workspace '" (:workspace/name active-ws) "' and all its files?")
                                         :confirm-label "Delete"
                                         :on-confirm (fn [] (rf/dispatch [::vfs-state/delete-workspace active-id]))})}
           "Delete"])
        [c/button {:type "button"
                   :size :xs
                   :on-click #(rf/dispatch [::vfs-state/export-active-workspace])}
         "Export EDN"]
        [c/button {:type "button"
                   :size :xs
                   :on-click #(do (reset! import-text "")
                                  (reset! creating? false)
                                  (reset! renaming? false)
                                  (swap! importing? not))}
         "Import EDN"]
        [c/button {:type "button"
                   :size :xs
                   :title "Reset demo workspaces"
                   :aria-label "Reset demo workspaces"
                   :on-click #(reset! confirm-action
                                      {:title "Reset Demo Workspaces"
                                       :message "Reset all workspaces back to the starter demo files? Unsaved changes will be lost."
                                       :confirm-label "Reset"
                                       :on-confirm (fn [] (rf/dispatch [::vfs-state/reset-starter]))})}
         [:span {:aria-hidden "true"} "↺ "] "Reset"]]

       ;; Inline Create Workspace Form
       (when @creating?
         [:form {:class (str "flex flex-wrap items-center gap-2 p-2 rounded border " t/border-default " " t/bg-card)
                 :on-submit (fn [e]
                              (.preventDefault e)
                              (rf/dispatch [::vfs-state/create-workspace @new-ws-name @new-ws-desc])
                              (reset! creating? false))}
          [:label {:for "ws-create-name" :class "sr-only"} "Workspace name"]
          [c/input {:id "ws-create-name"
                    :class "w-48 text-xs py-1"
                    :placeholder "Workspace name..."
                    :value @new-ws-name
                    :auto-focus true
                    :on-change #(reset! new-ws-name (.. % -target -value))
                    :on-key-down #(when (and (not (.-isComposing %)) (= "Escape" (.-key %)))
                                    (reset! creating? false))}]
          [:label {:for "ws-create-desc" :class "sr-only"} "Workspace description (optional)"]
          [c/input {:id "ws-create-desc"
                    :class "w-64 text-xs py-1"
                    :placeholder "Description (optional)"
                    :value @new-ws-desc
                    :on-change #(reset! new-ws-desc (.. % -target -value))}]
          [c/button {:type "submit"
                     :size :xs
                     :class (str t/bg-button-primary " " t/text-button-primary)}
           "Create"]
          [c/button {:type "button" :size :xs :on-click #(reset! creating? false)} "Cancel"]])

       ;; Inline Rename Workspace Form
       (when (and @renaming? active-ws)
         [:form {:class (str "flex items-center gap-2 p-2 rounded border " t/border-default " " t/bg-card)
                 :on-submit (fn [e]
                              (.preventDefault e)
                              (rf/dispatch [::vfs-state/rename-workspace active-id @rename-val])
                              (reset! renaming? false))}
          [:label {:for "ws-rename-name" :class "sr-only"} "New workspace name"]
          [c/input {:id "ws-rename-name"
                    :class "w-56 text-xs py-1"
                    :value @rename-val
                    :auto-focus true
                    :on-change #(reset! rename-val (.. % -target -value))
                    :on-key-down #(when (and (not (.-isComposing %)) (= "Escape" (.-key %)))
                                    (reset! renaming? false))}]
          [c/button {:type "submit"
                     :size :xs
                     :class (str t/bg-button-primary " " t/text-button-primary)}
           "Save"]
          [c/button {:type "button" :size :xs :on-click #(reset! renaming? false)} "Cancel"]])

       ;; Inline Import EDN Snapshot Form
       (when @importing?
         [:form {:class (str "flex flex-col gap-2 p-2 rounded border " t/border-default " " t/bg-card)
                 :on-submit (fn [e]
                              (.preventDefault e)
                              (rf/dispatch [::vfs-state/import-workspace-edn @import-text])
                              (reset! importing? false))}
          [:label {:for "ws-import-edn" :class (str "text-xs font-medium " t/text-secondary)}
           "Workspace EDN Snapshot"]
          [:textarea {:id "ws-import-edn"
                      :class (str "w-full h-24 text-xs font-mono p-2 rounded border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 " t/bg-input " " t/text-primary " " t/border-default)
                      :placeholder "Paste exported .workspace.edn snapshot here..."
                      :value @import-text
                      :on-change #(reset! import-text (.. % -target -value))}]
          [:div {:class "flex items-center gap-2"}
           [c/button {:type "submit"
                      :size :xs
                      :class (str t/bg-button-primary " " t/text-button-primary)}
            "Import as New Workspace"]
           [c/button {:type "button" :size :xs :on-click #(reset! importing? false)} "Cancel"]]])

       ;; Error banner
       (when error-msg
         [:div {:role "alert"
                :class (str "flex items-center justify-between px-3 py-1.5 rounded text-xs border "
                            t/border-accent " " t/bg-card " " t/text-danger)}
          [:span error-msg]
          [:button {:type "button"
                    :aria-label "Dismiss error"
                    :class "ml-2 font-bold min-w-6 min-h-6 flex items-center justify-center rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    :on-click #(rf/dispatch [::vfs-state/clear-error])}
           [:span {:aria-hidden "true"} "✕"]]])])))

;; ---------------------------------------------------------------------------
;; Runtime Badge (Tab Bar Slot)
;; ---------------------------------------------------------------------------

(defn- runtime-badge-view
  "Renders the buffer runtime selector, auto/override badge, and quick Open in Code pill."
  [active-path resolved-rt]
  (when active-path
    (let [effective-rt (or (:runtime resolved-rt) :editor)
          rt-source    (:source resolved-rt)
          rt-spec      (formats/runtime-spec effective-rt)]
      [:div {:class "flex items-center gap-1.5 shrink-0"}
       [:span {:class (str "hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-mono "
                           t/bg-card " " t/text-accent)
               :title (str "Resolved runtime: " (:runtime/label rt-spec))}
        (:runtime/icon rt-spec)]
       [:select {:aria-label "Buffer runtime"
                 :title "Buffer runtime"
                 :class (str "text-xs py-0.5 px-1.5 min-h-[24px] rounded border "
                             t/bg-input " " t/text-primary " " t/border-default " "
                             t/border-focus " focus-visible:outline focus-visible:outline-2")
                 :value (name effective-rt)
                 :on-change (fn [e]
                              (let [v (.. e -target -value)]
                                (when-not (str/blank? v)
                                  (rf/dispatch [::vfs-state/set-tab-runtime active-path (keyword v)]))))}
        (for [{:runtime/keys [id label]} formats/runtimes]
          ^{:key id}
          [:option {:value (name id)} label])]
       (if (= :override rt-source)
         [:button {:type "button"
                   :aria-label "Reset runtime to auto"
                   :title "Reset buffer runtime to auto-detected default"
                   :class (str "px-1.5 py-0.5 min-h-[24px] text-[11px] font-mono rounded border "
                               t/border-accent " " t/bg-card " " t/text-accent " hover:opacity-80")
                   :on-click #(rf/dispatch [::vfs-state/clear-tab-runtime active-path])}
          "override ↺"]
         [:span {:class (str "text-[11px] font-mono px-1 " t/text-muted)}
          "auto"])
       [c/button {:type "button"
                  :size :xs
                  :class "min-h-[24px] whitespace-nowrap"
                  :title "Open active file in Code REPL"
                  :on-click #(rf/dispatch [::vfs-state/open-file-in-tool active-path :code])}
        "Open in Code"]])))

;; ---------------------------------------------------------------------------
;; Empty State & File Editor Pane
;; ---------------------------------------------------------------------------

(defn- empty-editor-state
  "Clean empty state displayed when no file tab is active."
  [default-path]
  (r/with-let [creating? (r/atom false)
               new-path  (r/atom (or default-path "/scripts/untitled.clj"))]
    (let [submit! (fn []
                    (let [p (str/trim (or @new-path ""))]
                      (when-not (str/blank? p)
                        (rf/dispatch [::vfs-state/create-file-from-buffer
                                      {:path p
                                       :content ""
                                       :view-key :workspaces}])
                        (reset! creating? false))))]
      [:div {:class (str "h-full w-full flex flex-col items-center justify-center p-6 text-center "
                         t/bg-page " " t/text-muted " space-y-4")}
       [:div {:class "text-3xl" :aria-hidden "true"} "📂"]
       [:div {:class "space-y-1 max-w-md"}
        [:h2 {:class (str "text-base font-semibold " t/text-primary)}
         "No file tab open"]
        [:p {:class "text-xs"}
         "Select a file from the Explorer sidebar (Ctrl+B to toggle) or create a new file to start editing."]]

       (if @creating?
         [:form {:class (str "flex flex-wrap items-center justify-center gap-2 p-3 rounded border "
                             t/border-default " " t/bg-card)
                 :on-submit (fn [e]
                              (.preventDefault e)
                              (submit!))}
          [:label {:for "ws-empty-new-file" :class "sr-only"} "New workspace file path"]
          [c/input {:id "ws-empty-new-file"
                    :class "w-60 text-xs py-1 font-mono"
                    :aria-label "New workspace file path"
                    :placeholder "/scripts/untitled.clj"
                    :auto-focus true
                    :value @new-path
                    :on-change #(reset! new-path (.. % -target -value))
                    :on-key-down #(when (and (not (.-isComposing %)) (= "Escape" (.-key %)))
                                    (.preventDefault %)
                                    (reset! creating? false))}]
          [c/button {:type "submit"
                     :size :xs
                     :variant :primary}
           "Create"]
          [c/button {:type "button"
                     :size :xs
                     :on-click #(reset! creating? false)}
           "Cancel"]]
         [c/button {:type "button"
                    :size :sm
                    :variant :primary
                    :on-click (fn [_]
                                (reset! new-path (or default-path "/scripts/untitled.clj"))
                                (reset! creating? true))}
          "+ New File"])

       [:div {:class (str "flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono " t/text-muted)}
        [:span {:class (str "px-2 py-0.5 rounded border " t/border-subtle " " t/bg-card)} "Ctrl/Cmd+B Explorer"]
        [:span {:class (str "px-2 py-0.5 rounded border " t/border-subtle " " t/bg-card)} "+ Save File Tab Bar"]
        [:span {:class (str "px-2 py-0.5 rounded border " t/border-subtle " " t/bg-card)} "Bridge → REPL / Datasets / Malli"]]])))

(defn- file-editor-pane
  "Renders the active workspace file editor, directory view, or empty state."
  []
  (r/with-let [renaming?     (r/atom false)
               rename-target (r/atom "")
               copy-target   (r/atom "")
               last-path     (atom nil)]
    (let [entry      (resolve-active-entry)
          workspaces @(rf/subscribe [::vfs-state/workspaces])
          active-id  @(rf/subscribe [::vfs-state/active-workspace-id])
          other-wss  (filterv #(not= (:workspace/id %) active-id) workspaces)]
      (cond
        (nil? entry)
        [empty-editor-state "/scripts/untitled.clj"]

        (= :dir (:file/kind entry))
        (let [path (:file/path entry)]
          [:div {:class (str "h-full w-full p-6 " t/bg-page " " t/text-primary " space-y-4")}
           [:div {:class "flex items-center gap-2"}
            [:span {:class "text-xl" :aria-hidden "true"} "📁"]
            [:h2 {:class (str "text-lg font-mono font-bold " t/text-accent)} path]]
           [:p {:class (str "text-xs " t/text-muted)}
            "Directory in the active workspace. Use '+ File' or '+ Dir' in the Explorer sidebar to add entries inside this folder."]])

        :else
        (let [path    (or (:file/path entry) (:path entry))
              fname   (or (:file/name entry) (vfs/file-name path))
              content (or (:file/content entry) "")
              fmt     (or (:file/format entry) (formats/format-from-filename fname :text))
              mime    (or (:file/mime entry) (formats/mime-type fmt))
              rev     (or (:file/rev entry) 1)
              lang    (formats/monaco-language-from-filename (or path fname))
              tools   (recommended-tools fmt)
              {:keys [bytes lines]} (text-stats content)]
          (when (not= @last-path path)
            (reset! last-path path)
            (reset! renaming? false)
            (reset! rename-target path)
            (reset! copy-target ""))
          [:div {:class (str "flex-1 min-h-0 h-full w-full flex flex-col " t/bg-page)}
           ;; File Header & Tool Bridges
           [:div {:class (str "flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b shrink-0 "
                              t/border-main " " t/bg-toolbar)}
            [:div {:class "flex flex-wrap items-center gap-2 min-w-0"}
             [:span {:aria-hidden "true"} (ws-shell/entry-icon entry)]
             [:span {:class (str "font-mono text-sm font-bold truncate " t/text-accent)} path]
             [:span {:class (str "text-xs font-mono font-semibold px-2 py-0.5 rounded border "
                                 t/border-default " " t/bg-card " " t/text-accent)}
              (formats/label fmt)]
             [:span {:class (str "text-xs font-mono px-2 py-0.5 rounded " t/bg-card " " t/text-secondary)}
              (str "rev " rev " · " lines " lines · " bytes " B")]
             [:span {:class (str "hidden lg:inline text-[11px] font-mono " t/text-muted)} mime]]

            [:div {:class "flex flex-wrap items-center gap-1.5"}
             ;; Open in front-end tools
             (for [[tool-kw tool-label] tools]
               ^{:key tool-kw}
               [c/button {:type "button"
                          :size :xs
                          :class (str t/bg-button-primary " " t/text-button-primary)
                          :on-click #(rf/dispatch [::vfs-state/open-file-in-tool path tool-kw])}
                (str "→ " tool-label)])

             ;; Rename / Move inline control
             (if @renaming?
               [:form {:class "flex items-center gap-1"
                       :on-submit (fn [e]
                                    (.preventDefault e)
                                    (rf/dispatch [::vfs-state/move-entry path @rename-target])
                                    (reset! renaming? false))}
                [:label {:for "ws-file-rename-path" :class "sr-only"} "Rename file path"]
                [c/input {:id "ws-file-rename-path"
                          :class "w-44 text-xs py-0.5 px-2 font-mono"
                          :aria-label "Rename file path"
                          :value @rename-target
                          :auto-focus true
                          :on-change #(reset! rename-target (.. % -target -value))
                          :on-key-down #(when (and (not (.-isComposing %)) (= "Escape" (.-key %)))
                                          (.preventDefault %)
                                          (reset! renaming? false))}]
                [c/button {:type "submit"
                           :size :xs
                           :variant :primary}
                 "Move"]
                [c/button {:type "button" :size :xs :on-click #(reset! renaming? false)} "Cancel"]]
               [c/button {:type "button"
                          :size :xs
                          :title "Rename or move file"
                          :on-click #(do (reset! rename-target path)
                                         (reset! renaming? true))}
                "Rename"])

             ;; Copy to another workspace (select + explicit Copy button)
             (when (seq other-wss)
               [:div {:class "flex items-center gap-1"}
                [:label {:for "ws-copy-target" :class "sr-only"} "Copy to workspace"]
                [:select {:id "ws-copy-target"
                          :aria-label "Copy to workspace"
                          :class (str "text-xs py-1 px-2 rounded border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "
                                      t/bg-input " " t/text-primary " " t/border-default)
                          :value @copy-target
                          :on-change #(reset! copy-target (.. % -target -value))}
                 [:option {:value ""} "Copy to workspace..."]
                 (for [ws other-wss]
                   ^{:key (:workspace/id ws)}
                   [:option {:value (:workspace/id ws)} (:workspace/name ws)])]
                [c/button {:type "button"
                           :size :xs
                           :disabled (str/blank? @copy-target)
                           :on-click (fn []
                                       (when-not (str/blank? @copy-target)
                                         (rf/dispatch [::vfs-state/copy-to-workspace path @copy-target])
                                         (reset! copy-target "")))}
                 "Copy"]])]]

           ;; Live Monaco Editor keyed by file path for isolated undo history & syntax
           [:div {:class "flex-1 min-h-0 relative overflow-hidden"}
            ^{:key path}
            [editor/monaco-editor
             {:value content
              :language lang
              :options {:minimap {:enabled false} :rulers [80]}
              :on-change #(rf/dispatch [::vfs-state/write-file path %])}]]])))))

;; ---------------------------------------------------------------------------
;; Main Workspaces Panel
;; ---------------------------------------------------------------------------

(defn panel-render
  "Renders the Virtual File System & Workspaces view."
  []
  (let [active-entry (resolve-active-entry)
        active-file  (when (= :file (:file/kind active-entry)) active-entry)
        active-path  (when active-file (or (:file/path active-file) (:path active-file)))
        resolved-rt  @(rf/subscribe [::vfs-state/resolved-runtime active-path nil])]
    [:div {:class "flex flex-col h-full w-full overflow-hidden"}
     [workspace-bar]
     [:div {:class "flex-1 min-h-0 flex flex-col overflow-hidden"}
      [ws-shell/workspace-shell
       {:view-key :workspaces
        :show-workspace-switcher? false
        :scratch-label nil
        :runtime-badge (runtime-badge-view active-path resolved-rt)
        :default-save-path (default-save-path active-entry)
        :on-save-as-file (fn [new-path]
                           (rf/dispatch [::vfs-state/create-file-from-buffer
                                         {:path new-path
                                          :content (or (:file/content active-file) "")
                                          :view-key :workspaces}]))}
       [file-editor-pane]]]]))

(defn main-panel
  "Entry point component for the Workspaces VFS view."
  []
  [l/create-panel {:display-name "workspaces-vfs-panel"
                   :init-event [::vfs-state/initialize]
                   :render-fn panel-render}])
