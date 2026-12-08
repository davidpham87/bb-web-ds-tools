(ns bb-web-ds-tools.views.workspaces
  "Workspaces & Virtual File System (VFS) UI.
   Strictly separated from VFS business logic (`bb-web-ds-tools.vfs.core`):
   reads derived subscriptions and dispatches semantic events to `vfs.state`."
  (:require [bb-web-ds-tools.components.common :as c]
            [bb-web-ds-tools.components.editor :as editor]
            [bb-web-ds-tools.components.layout :as l]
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

(def ^:private format-icons
  {:csv      "📊"
   :tsv      "📊"
   :json     "📋"
   :edn      "🌿"
   :yaml     "📄"
   :markdown "📝"
   :clojure  "λ"
   :python   "🐍"
   :r        "📈"
   :sql      "🍯"
   :text     "📄"})

(defn- entry-icon [{:file/keys [kind format]}]
  (if (= kind :dir)
    "📁"
    (get format-icons format "📄")))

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

;; ---------------------------------------------------------------------------
;; Workspace Bar (Create / Switch / Rename / Delete / Export / Import)
;; ---------------------------------------------------------------------------

(defn- workspace-bar []
  (r/with-let [creating? (r/atom false)
               renaming? (r/atom false)
               importing? (r/atom false)
               new-ws-name (r/atom "")
               new-ws-desc (r/atom "")
               rename-val (r/atom "")
               import-text (r/atom "")]
    (let [workspaces @(rf/subscribe [::vfs-state/workspaces])
          active-ws  @(rf/subscribe [::vfs-state/active-workspace])
          active-id  (:workspace/id active-ws)
          stats      @(rf/subscribe [::vfs-state/workspace-stats])
          error-msg  @(rf/subscribe [::vfs-state/error])]
      [:div {:class (str "border-b " t/border-main " " t/bg-toolbar " px-4 py-2 space-y-2")}
       [:div {:class "flex flex-wrap items-center gap-2"}
        [:span {:class (str "text-xs uppercase tracking-wider font-semibold " t/text-muted)}
         "Workspace:"]

        ;; Workspace pills (clear visual indicator that switching changes visible files)
        [:div {:class "flex flex-wrap items-center gap-1.5"}
         (mapv (fn [ws]
                 (let [ws-id   (:workspace/id ws)
                       active? (= ws-id active-id)]
                   ^{:key ws-id}
                   [:button
                    {:class (str "px-3 py-1 rounded text-xs font-medium transition-colors border "
                                 (if active?
                                   (str t/bg-button-primary " " t/text-button-primary " " t/border-accent)
                                   (str t/bg-input " " t/text-primary " " t/border-default " " t/bg-item-hover)))
                     :on-click #(rf/dispatch [::vfs-state/switch-workspace ws-id])
                     :title (or (:workspace/description ws) (:workspace/name ws))}
                    (str "📂 " (:workspace/name ws))]))
               workspaces)]

        [:div {:class "flex-grow"}]

        ;; Workspace stats badge
        (when stats
          [:span {:class (str "text-xs font-mono " t/text-muted)}
           (str (:file-count stats) " files · " (:dir-count stats) " dirs")])

        ;; Workspace management buttons
        [c/button {:size :xs
                   :on-click #(do (reset! new-ws-name "")
                                  (reset! new-ws-desc "")
                                  (reset! renaming? false)
                                  (reset! importing? false)
                                  (swap! creating? not))}
         "+ Workspace"]
        (when active-ws
          [c/button {:size :xs
                     :on-click #(do (reset! rename-val (:workspace/name active-ws))
                                    (reset! creating? false)
                                    (reset! importing? false)
                                    (swap! renaming? not))}
           "Rename"])
        (when (> (count workspaces) 1)
          [c/button {:size :xs
                     :class (str t/bg-button-danger " " t/bg-button-danger-hover " " t/text-button-primary)
                     :on-click #(rf/dispatch [::vfs-state/delete-workspace active-id])}
           "Delete"])
        [c/button {:size :xs
                   :on-click #(rf/dispatch [::vfs-state/export-active-workspace])}
         "Export EDN"]
        [c/button {:size :xs
                   :on-click #(do (reset! import-text "")
                                  (reset! creating? false)
                                  (reset! renaming? false)
                                  (swap! importing? not))}
         "Import EDN"]]

       ;; Inline Create Workspace Form
       (when @creating?
         [:div {:class (str "flex flex-wrap items-center gap-2 p-2 rounded border " t/border-default " " t/bg-card)}
          [c/input {:class "w-48 text-xs py-1"
                    :placeholder "Workspace name..."
                    :value @new-ws-name
                    :auto-focus true
                    :on-change #(reset! new-ws-name (.. % -target -value))
                    :on-key-down #(when (= "Enter" (.-key %))
                                    (rf/dispatch [::vfs-state/create-workspace @new-ws-name @new-ws-desc])
                                    (reset! creating? false))}]
          [c/input {:class "w-64 text-xs py-1"
                    :placeholder "Description (optional)"
                    :value @new-ws-desc
                    :on-change #(reset! new-ws-desc (.. % -target -value))}]
          [c/button {:size :xs
                     :class (str t/bg-button-primary " " t/text-button-primary)
                     :on-click #(do (rf/dispatch [::vfs-state/create-workspace @new-ws-name @new-ws-desc])
                                    (reset! creating? false))}
           "Create"]
          [c/button {:size :xs :on-click #(reset! creating? false)} "Cancel"]])

       ;; Inline Rename Workspace Form
       (when (and @renaming? active-ws)
         [:div {:class (str "flex items-center gap-2 p-2 rounded border " t/border-default " " t/bg-card)}
          [c/input {:class "w-56 text-xs py-1"
                    :value @rename-val
                    :auto-focus true
                    :on-change #(reset! rename-val (.. % -target -value))
                    :on-key-down #(when (= "Enter" (.-key %))
                                    (rf/dispatch [::vfs-state/rename-workspace active-id @rename-val])
                                    (reset! renaming? false))}]
          [c/button {:size :xs
                     :class (str t/bg-button-primary " " t/text-button-primary)
                     :on-click #(do (rf/dispatch [::vfs-state/rename-workspace active-id @rename-val])
                                    (reset! renaming? false))}
           "Save"]
          [c/button {:size :xs :on-click #(reset! renaming? false)} "Cancel"]])

       ;; Inline Import EDN Snapshot Form
       (when @importing?
         [:div {:class (str "flex flex-col gap-2 p-2 rounded border " t/border-default " " t/bg-card)}
          [:textarea {:class (str "w-full h-24 text-xs font-mono p-2 rounded border " t/bg-input " " t/text-primary " " t/border-default)
                      :placeholder "Paste exported .workspace.edn snapshot here..."
                      :value @import-text
                      :on-change #(reset! import-text (.. % -target -value))}]
          [:div {:class "flex items-center gap-2"}
           [c/button {:size :xs
                      :class (str t/bg-button-primary " " t/text-button-primary)
                      :on-click #(do (rf/dispatch [::vfs-state/import-workspace-edn @import-text])
                                     (reset! importing? false))}
            "Import as New Workspace"]
           [c/button {:size :xs :on-click #(reset! importing? false)} "Cancel"]]])

       ;; Error banner
       (when error-msg
         [:div {:class (str "flex items-center justify-between px-3 py-1.5 rounded text-xs border "
                            t/border-accent " " t/bg-card " " t/text-danger)}
          [:span error-msg]
          [:button {:class "ml-2 font-bold"
                    :on-click #(rf/dispatch [::vfs-state/clear-error])}
           "✕"]])])))

;; ---------------------------------------------------------------------------
;; File Explorer Sidebar (Tree + Search + Create/Rename/Delete)
;; ---------------------------------------------------------------------------

(defn- tree-node-view
  [{:file/keys [path name kind] :node/keys [children] :as node}
   {:keys [depth selected-path expanded-dirs on-start-rename]}]
  (let [dir?      (= kind :dir)
        expanded? (contains? expanded-dirs path)
        selected? (= path selected-path)]
    [:div
     [:div {:class (str "group flex items-center gap-1.5 py-1 pr-2 rounded cursor-pointer text-xs select-none "
                        (if selected?
                          (str t/bg-card " " t/text-accent " font-semibold")
                          (str t/text-primary " " t/bg-item-hover)))
            :style {:padding-left (str (+ 8 (* depth 14)) "px")}
            :on-click (fn []
                        (if dir?
                          (do (rf/dispatch [::vfs-state/toggle-dir path])
                              (rf/dispatch [::vfs-state/select-path path]))
                          (rf/dispatch [::vfs-state/select-path path])))}
      [:span {:class "w-3 text-center opacity-70"}
       (if dir? (if expanded? "▾" "▸") "")]
      [:span (entry-icon node)]
      [:span {:class "truncate flex-grow font-mono"} (if (= "/" path) "/" name)]
      (when (not= "/" path)
        [:div {:class "flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"}
         [:button {:class "px-1 hover:opacity-100 opacity-75"
                   :title "Rename / Move"
                   :on-click (fn [e]
                               (.stopPropagation e)
                               (on-start-rename path))}
          "✎"]
         [:button {:class (str "px-1 " t/text-danger)
                   :title "Delete"
                   :on-click (fn [e]
                               (.stopPropagation e)
                               (rf/dispatch [::vfs-state/delete-entry path]))}
          "✕"]])]
     (when (and dir? expanded? (seq children))
       (into [:div]
             (mapv (fn [child]
                     ^{:key (:file/path child)}
                     [tree-node-view child {:depth (inc depth)
                                            :selected-path selected-path
                                            :expanded-dirs expanded-dirs
                                            :on-start-rename on-start-rename}])
                   children)))]))

(defn- file-explorer-sidebar []
  (r/with-let [creating-kind (r/atom nil) ;; :file or :dir
               new-path (r/atom "")
               renaming-path (r/atom nil)
               rename-target (r/atom "")]
    (let [tree           @(rf/subscribe [::vfs-state/file-tree])
          selected-path  @(rf/subscribe [::vfs-state/selected-path])
          expanded-dirs  @(rf/subscribe [::vfs-state/expanded-dirs])
          search-query   @(rf/subscribe [::vfs-state/search-query])
          search-content @(rf/subscribe [::vfs-state/search-content?])
          search-results @(rf/subscribe [::vfs-state/search-results])
          default-prefix (let [sel-parent (when selected-path
                                            (let [node @(rf/subscribe [::vfs-state/selected-file])]
                                              (if (= :dir (:file/kind node))
                                                selected-path
                                                (vfs/parent-path selected-path))))]
                           (if (or (nil? sel-parent) (= "/" sel-parent))
                             "/"
                             (str sel-parent "/")))]
      [:div {:class (str "h-full w-full " t/bg-sidebar " flex flex-col border-r " t/border-main)}
       ;; Explorer Header & Actions
       [:div {:class (str "p-3 border-b " t/border-subtle " space-y-2")}
        [:div {:class "flex items-center justify-between gap-1"}
         [:span {:class (str "text-xs font-bold uppercase tracking-wider " t/text-accent)}
          "Files"]
         [:div {:class "flex items-center gap-1"}
          [c/button {:size :xs
                     :title "New File"
                     :on-click #(do (reset! new-path (str default-prefix "untitled.edn"))
                                    (reset! creating-kind :file)
                                    (reset! renaming-path nil))}
           "+ File"]
          [c/button {:size :xs
                     :title "New Folder"
                     :on-click #(do (reset! new-path (str default-prefix "folder"))
                                    (reset! creating-kind :dir)
                                    (reset! renaming-path nil))}
           "+ Dir"]
          [c/button {:size :xs
                     :title "Reset demo workspaces"
                     :on-click #(rf/dispatch [::vfs-state/reset-starter])}
           "↺"]]]

        ;; Search Box
        [:div {:class "flex items-center gap-1"}
         [c/input {:class "flex-grow text-xs py-1 font-mono"
                   :placeholder "Filter files..."
                   :value search-query
                   :on-change #(rf/dispatch [::vfs-state/set-search-query (.. % -target -value)])}]
         [:button {:class (str "px-2 py-1 text-xs rounded border "
                               (if search-content
                                 (str t/bg-button-primary " " t/text-button-primary " " t/border-accent)
                                 (str t/bg-input " " t/text-muted " " t/border-default)))
                   :title "Also search inside file contents"
                   :on-click #(rf/dispatch [::vfs-state/toggle-search-content])}
          "Aa"]]

        ;; Inline Create File/Dir Form
        (when @creating-kind
          [:div {:class (str "p-2 rounded border " t/border-default " " t/bg-card " space-y-1.5")}
           [:div {:class (str "text-[11px] font-semibold " t/text-secondary)}
            (if (= :file @creating-kind) "New File Path" "New Folder Path")]
           [c/input {:class "w-full text-xs py-1 font-mono"
                     :value @new-path
                     :auto-focus true
                     :on-change #(reset! new-path (.. % -target -value))
                     :on-key-down #(case (.-key %)
                                     "Enter" (do (if (= :file @creating-kind)
                                                   (rf/dispatch [::vfs-state/write-file @new-path ""])
                                                   (rf/dispatch [::vfs-state/mkdir @new-path]))
                                                 (reset! creating-kind nil))
                                     "Escape" (reset! creating-kind nil)
                                     nil)}]
           [:div {:class "flex gap-1"}
            [c/button {:size :xs
                       :class (str t/bg-button-primary " " t/text-button-primary)
                       :on-click #(do (if (= :file @creating-kind)
                                        (rf/dispatch [::vfs-state/write-file @new-path ""])
                                        (rf/dispatch [::vfs-state/mkdir @new-path]))
                                      (reset! creating-kind nil))}
             "Create"]
            [c/button {:size :xs :on-click #(reset! creating-kind nil)} "Cancel"]]])

        ;; Inline Rename / Move Form
        (when @renaming-path
          [:div {:class (str "p-2 rounded border " t/border-default " " t/bg-card " space-y-1.5")}
           [:div {:class (str "text-[11px] font-semibold " t/text-secondary)}
            (str "Move / Rename " @renaming-path)]
           [c/input {:class "w-full text-xs py-1 font-mono"
                     :value @rename-target
                     :auto-focus true
                     :on-change #(reset! rename-target (.. % -target -value))
                     :on-key-down #(case (.-key %)
                                     "Enter" (do (rf/dispatch [::vfs-state/move-entry @renaming-path @rename-target])
                                                 (reset! renaming-path nil))
                                     "Escape" (reset! renaming-path nil)
                                     nil)}]
           [:div {:class "flex gap-1"}
            [c/button {:size :xs
                       :class (str t/bg-button-primary " " t/text-button-primary)
                       :on-click #(do (rf/dispatch [::vfs-state/move-entry @renaming-path @rename-target])
                                      (reset! renaming-path nil))}
             "Move"]
            [c/button {:size :xs :on-click #(reset! renaming-path nil)} "Cancel"]]])]

       ;; Tree or Search Results
       [:div {:class "flex-grow overflow-y-auto p-2"}
        (if (not (str/blank? search-query))
          (if (seq search-results)
            (into [:div {:class "space-y-1"}]
                  (mapv (fn [f]
                          ^{:key (:file/path f)}
                          [:div {:class (str "flex items-center gap-1.5 px-2 py-1 rounded cursor-pointer text-xs font-mono "
                                             (if (= (:file/path f) selected-path)
                                               (str t/bg-card " " t/text-accent)
                                               (str t/text-primary " " t/bg-item-hover)))
                                 :on-click #(rf/dispatch [::vfs-state/select-path (:file/path f)])}
                           [:span (entry-icon f)]
                           [:span {:class "truncate"} (:file/path f)]])
                        search-results))
            [:div {:class (str "text-xs italic p-2 " t/text-muted)} "No matching files in this workspace."])
          (if (and tree (seq (:node/children tree)))
            (into [:div {:class "space-y-0.5"}]
                  (mapv (fn [child]
                          ^{:key (:file/path child)}
                          [tree-node-view child {:depth 0
                                                 :selected-path selected-path
                                                 :expanded-dirs expanded-dirs
                                                 :on-start-rename (fn [p]
                                                                    (reset! renaming-path p)
                                                                    (reset! rename-target p)
                                                                    (reset! creating-kind nil))}])
                        (:node/children tree)))
            [:div {:class (str "text-xs italic p-3 " t/text-muted)}
             "This workspace has no files yet. Click '+ File' to add one."]))]])))

;; ---------------------------------------------------------------------------
;; Right File Editor / Directory Inspector Pane
;; ---------------------------------------------------------------------------

(defn- file-editor-pane []
  (let [entry      @(rf/subscribe [::vfs-state/selected-file])
        workspaces @(rf/subscribe [::vfs-state/workspaces])
        active-id  @(rf/subscribe [::vfs-state/active-workspace-id])
        other-wss  (filterv #(not= (:workspace/id %) active-id) workspaces)]
    (cond
      (nil? entry)
      [:div {:class (str "h-full w-full flex flex-col items-center justify-center p-6 text-center " t/bg-page " " t/text-muted)}
       [:div {:class "text-3xl mb-2"} "📂"]
       [:p {:class "text-sm"} "Select a file from the active workspace or create a new one."]]

      (= :dir (:file/kind entry))
      (let [path (:file/path entry)]
        [:div {:class (str "h-full w-full p-6 " t/bg-page " " t/text-primary " space-y-4")}
         [:div {:class "flex items-center gap-2"}
          [:span {:class "text-xl"} "📁"]
          [:h2 {:class (str "text-lg font-mono font-bold " t/text-accent)} path]]
         [:p {:class (str "text-xs " t/text-muted)}
          "Directory in the active workspace. Use '+ File' or '+ Dir' in the sidebar to add entries inside this folder."]])

      :else
      (let [{:file/keys [path name content format mime rev]} entry
            lang  (formats/monaco-language-from-filename name)
            tools (recommended-tools format)]
        [:div {:class (str "h-full w-full flex flex-col " t/bg-page)}
         ;; File Header & Tool Bridges
         [:div {:class (str "flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b " t/border-main " " t/bg-toolbar)}
          [:div {:class "flex items-center gap-2 min-w-0"}
           [:span (entry-icon entry)]
           [:span {:class (str "font-mono text-sm font-bold truncate " t/text-accent)} path]
           [:span {:class (str "text-xs font-mono px-2 py-0.5 rounded " t/bg-card " " t/text-secondary)}
            (str (formats/label format) " · rev " (or rev 1) " · " (count (or content "")) " chars")]
           [:span {:class (str "hidden lg:inline text-[11px] font-mono " t/text-muted)} mime]]

          [:div {:class "flex flex-wrap items-center gap-1.5"}
           ;; Open in front-end tools
           (mapv (fn [[tool-kw tool-label]]
                   ^{:key tool-kw}
                   [c/button {:size :xs
                              :class (str t/bg-button-primary " " t/text-button-primary)
                              :on-click #(rf/dispatch [::vfs-state/open-file-in-tool path tool-kw])}
                    (str "→ " tool-label)])
                 tools)

           ;; Copy to another workspace
           (when (seq other-wss)
             [:select {:class (str "text-xs py-1 px-2 rounded border " t/bg-input " " t/text-primary " " t/border-default)
                       :value ""
                       :on-change (fn [e]
                                    (let [target (.. e -target -value)]
                                      (when (seq target)
                                        (rf/dispatch [::vfs-state/copy-to-workspace path target]))))}
              [:option {:value ""} "Copy to workspace..."]
              (mapv (fn [ws]
                      ^{:key (:workspace/id ws)}
                      [:option {:value (:workspace/id ws)} (:workspace/name ws)])
                    other-wss)])]]

         ;; Live Monaco Editor
         [:div {:class "flex-grow relative overflow-hidden"}
          [editor/monaco-editor
           {:value (or content "")
            :language lang
            :options {:minimap {:enabled false} :rulers [80]}
            :on-change #(rf/dispatch [::vfs-state/write-file path %])}]]]))))

;; ---------------------------------------------------------------------------
;; Main Workspaces Panel
;; ---------------------------------------------------------------------------

(defn panel-render
  "Renders the Virtual File System & Workspaces view."
  []
  [:div {:class "flex flex-col h-full w-full overflow-hidden"}
   [workspace-bar]
   [:div {:class "flex-grow overflow-hidden"}
    [l/split-view {:ratio :1-3}
     [file-explorer-sidebar]
     [file-editor-pane]]]])

(defn main-panel
  "Entry point component for the Workspaces VFS view."
  []
  [l/create-panel {:display-name "workspaces-vfs-panel"
                   :init-event [::vfs-state/initialize]
                   :render-fn panel-render}])
