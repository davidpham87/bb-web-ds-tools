(ns bb-web-ds-tools.components.workspace-shell
  "Shared workspace shell UI providing a collapsible VFS file explorer sidebar,
   keyboard-accessible multi-tab file strip, and global Ctrl/Cmd+B toggle."
  (:require [bb-web-ds-tools.components.common :as c]
            [bb-web-ds-tools.domain.formats :as formats]
            [bb-web-ds-tools.theme :as t]
            [bb-web-ds-tools.vfs.core :as vfs]
            [bb-web-ds-tools.vfs.state :as vfs-state]
            [clojure.string :as str]
            [re-frame.core :as rf]
            [re-frame.db :as rf-db]
            [reagent.core :as r]))

;; ---------------------------------------------------------------------------
;; Format Icons & Entry Presentation Helpers
;; ---------------------------------------------------------------------------

(def format-icons
  "Map of VFS format keywords to short icon strings."
  {:clojure  "λ"
   :edn      "🌿"
   :python   "🐍"
   :r        "📈"
   :sql      "🍯"
   :csv      "📊"
   :tsv      "📊"
   :json     "📋"
   :yaml     "📄"
   :markdown "📝"
   :text     "📄"})

(defn- entry-path
  "Returns the canonical path of a VFS entry or tab map."
  [entry]
  (or (:file/path entry) (:path entry)))

(defn- entry-name
  "Returns the display name of a VFS entry or tab map."
  [entry]
  (or (:file/name entry)
      (:name entry)
      (when-let [p (entry-path entry)]
        (let [fname (vfs/file-name p)]
          (if (str/blank? fname) p fname)))))

(defn- entry-kind
  "Returns `:dir` or `:file` for a VFS entry map."
  [entry]
  (or (:file/kind entry) (:kind entry)))

(defn- entry-children
  "Returns child nodes for a VFS tree directory node."
  [entry]
  (or (:node/children entry) (:children entry)))

(defn entry-icon
  "Returns a folder indicator for `:dir` entries or a format icon for `:file` entries.

  Args:
    entry (map): VFS entry map containing `:file/kind`/`:kind` and `:file/format`/`:format`.

  Returns:
    string: Icon string for the entry."
  [entry]
  (if (= :dir (entry-kind entry))
    "📁"
    (let [fmt (or (:file/format entry)
                  (:format entry)
                  (when-let [n (or (:file/name entry)
                                   (:name entry)
                                   (entry-path entry))]
                    (formats/format-from-filename n :text)))]
      (get format-icons fmt "📄"))))

;; ---------------------------------------------------------------------------
;; Workspace Explorer Sidebar
;; ---------------------------------------------------------------------------

(defn- explorer-row
  "Renders a single file or directory row with sibling select and delete buttons."
  [{:keys [entry depth dir? expanded? active? view-key on-select-file show-path?]}]
  (let [path     (entry-path entry)
        name-str (entry-name entry)
        label    (if show-path? path name-str)
        target-v (or view-key :workspaces)]
    [:div {:class (str "group flex items-center gap-0.5 pr-1 rounded text-xs "
                       (if active?
                         (str t/bg-card " " t/text-accent)
                         (str t/text-primary " " t/bg-item-hover)))}
     [:button
      {:type "button"
       :aria-expanded (when dir? (boolean expanded?))
       :title path
       :style (when (pos? depth)
                {:padding-left (str (+ 8 (* depth 12)) "px")})
       :class (str "flex flex-1 min-w-0 items-center gap-1.5 py-1 pr-1 min-h-[26px] text-left rounded "
                   (when (zero? depth) "pl-2 ")
                   "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-1px]")
       :on-click (fn [_]
                   (if dir?
                     (rf/dispatch [::vfs-state/toggle-dir path])
                     (do
                       (rf/dispatch [::vfs-state/open-tab target-v path])
                       (when on-select-file
                         (on-select-file entry)))))}
      (when dir?
        [:span {:aria-hidden "true"
                :class "w-3 text-center opacity-70 shrink-0"}
         (if expanded? "▾" "▸")])
      [:span {:aria-hidden "true"
              :class "shrink-0"}
       (entry-icon entry)]
      [:span {:class "truncate font-mono"} label]]
     (when (not= "/" path)
       [:button
        {:type "button"
         :aria-label (str "Delete " name-str)
         :title (str "Delete " name-str)
         :class (str "touch-visible inline-flex items-center justify-center min-w-6 min-h-6 w-6 h-6 shrink-0 rounded "
                     "opacity-0 max-lg:opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 focus:opacity-100 "
                     t/text-danger " hover:bg-white/10 transition-opacity "
                     "focus-visible:outline focus-visible:outline-2")
         :on-click #(rf/dispatch [::vfs-state/delete-entry path])}
        "×"])]))

(defn- explorer-tree-node
  "Recursively renders a directory or file node in the workspace explorer tree."
  [{:keys [entry depth expanded-dirs active-path selected-path view-key on-select-file]}]
  (let [path      (entry-path entry)
        dir?      (= :dir (entry-kind entry))
        expanded? (contains? expanded-dirs path)
        active?   (if (some? active-path)
                    (= path active-path)
                    (= path selected-path))
        children  (entry-children entry)]
    [:div
     [explorer-row {:entry entry
                    :depth depth
                    :dir? dir?
                    :expanded? expanded?
                    :active? active?
                    :view-key view-key
                    :on-select-file on-select-file
                    :show-path? false}]
     (when (and dir? expanded? (seq children))
       (into [:div]
             (map (fn [child]
                    ^{:key (entry-path child)}
                    [explorer-tree-node
                     {:entry child
                      :depth (inc depth)
                      :expanded-dirs expanded-dirs
                      :active-path active-path
                      :selected-path selected-path
                      :view-key view-key
                      :on-select-file on-select-file}]))
             children))]))

(defn workspace-explorer
  "Renders the collapsible workspace file explorer sidebar with optional
   workspace switcher, quick file/folder creation, search filter, tree/search
   listing, and optional extra sections (e.g. Datasets list).

  Args:
    opts (map): Configuration options:
      - :view-key (keyword): Target view key for tab activation (default :workspaces).
      - :on-select-file (fn, optional): Callback invoked with file entry on click.
      - :on-new-file (fn, optional): Callback invoked with new path on creation.
      - :explorer-extra-sections (hiccup/seq, optional): Extra sections rendered below tree.
      - :show-workspace-switcher? (boolean, default true): Show workspace selector.
      - :explorer-id (string, optional): DOM id for aria-controls association.
      - :on-close-drawer (fn, optional): Callback to close mobile overlay drawer.

  Returns:
    vector: A hiccup vector."
  [opts]
  (r/with-let [creating-kind    (r/atom nil)
               new-path         (r/atom "")
               select-id        (str "workspace-switcher-" (random-uuid))
               new-file-btn-ref (atom nil)
               new-dir-btn-ref  (atom nil)]
    (let [{:keys [view-key on-select-file on-new-file explorer-extra-sections
                  show-workspace-switcher? explorer-id on-close-drawer]
           :or {show-workspace-switcher? true}} (or opts {})
          target-view    (or view-key :workspaces)
          workspaces     (or @(rf/subscribe [::vfs-state/workspaces]) [])
          active-ws-id   @(rf/subscribe [::vfs-state/active-workspace-id])
          file-tree      @(rf/subscribe [::vfs-state/file-tree])
          expanded-dirs  (or @(rf/subscribe [::vfs-state/expanded-dirs]) #{"/"})
          search-query   (or @(rf/subscribe [::vfs-state/search-query]) "")
          search-res     (or @(rf/subscribe [::vfs-state/search-results]) [])
          active-path    @(rf/subscribe [::vfs-state/active-tab-path target-view])
          selected-path  @(rf/subscribe [::vfs-state/selected-path])
          error-msg      @(rf/subscribe [::vfs-state/error])
          root-children  (entry-children file-tree)
          close-drawer!  (fn []
                           (if on-close-drawer
                             (on-close-drawer)
                             (rf/dispatch [::vfs-state/toggle-sidebar])))
          cancel-create! (fn []
                           (let [kind @creating-kind]
                             (reset! creating-kind nil)
                             (when-let [btn (case kind
                                              :file @new-file-btn-ref
                                              :dir  @new-dir-btn-ref
                                              nil)]
                               (when (.-focus btn)
                                 (.focus btn)))))
          submit-create! (fn []
                           (let [raw (str/trim (or @new-path ""))]
                             (when-not (str/blank? raw)
                               (let [norm (vfs/normalize-path raw)
                                     path (if (vfs/ok? norm) (:ok norm) raw)]
                                 (when (not= "/" path)
                                   (if (= :dir @creating-kind)
                                     (rf/dispatch [::vfs-state/mkdir path])
                                     (do
                                       (rf/dispatch [::vfs-state/write-file path ""])
                                       (rf/dispatch [::vfs-state/open-tab target-view path])
                                       (when on-new-file
                                         (on-new-file path))))
                                   (reset! creating-kind nil)
                                   (reset! new-path ""))))))]
      [:<>
       ;; Mobile Overlay Backdrop (< lg)
       [:div {:class "fixed inset-0 z-40 bg-black/50 lg:hidden"
              :aria-hidden "true"
              :on-click close-drawer!}]

       [:aside {:id explorer-id
                :aria-label "Workspace File Explorer"
                :class (str "fixed inset-y-0 left-0 z-50 w-64 max-w-[85vw] shadow-xl "
                            "lg:static lg:inset-auto lg:z-auto lg:shadow-none lg:w-64 "
                            "shrink-0 border-r " t/border-main " " t/bg-sidebar " flex flex-col overflow-hidden")}
        ;; Optional Workspace Switcher
        (when show-workspace-switcher?
          [:div {:class (str "px-2.5 py-2 border-b " t/border-subtle)}
           [:div {:class "flex items-center justify-between gap-1 mb-1"}
            [:label {:for select-id
                     :class (str "block text-[10px] font-semibold uppercase tracking-wider " t/text-muted)}
             "Workspace"]
            [:button {:type "button"
                      :aria-label "Close File Explorer"
                      :title "Close File Explorer"
                      :class (str "lg:hidden inline-flex items-center justify-center min-w-6 min-h-6 w-6 h-6 rounded "
                                  "text-xs " t/text-secondary " hover:bg-white/10 "
                                  "focus-visible:outline focus-visible:outline-2")
                      :on-click close-drawer!}
             [:span {:aria-hidden "true"} "×"]]]
           [:select {:id select-id
                     :class (str "w-full text-xs py-1 px-2 rounded border "
                                 t/bg-input " " t/text-primary " " t/border-default " "
                                 t/border-focus " focus-visible:outline focus-visible:outline-2")
                     :value (or active-ws-id "")
                     :on-change (fn [e]
                                  (let [ws-id (.. e -target -value)]
                                    (when-not (str/blank? ws-id)
                                      (rf/dispatch [::vfs-state/switch-workspace ws-id]))))}
            (if (seq workspaces)
              (for [ws workspaces]
                (let [ws-id   (or (:workspace/id ws) (:id ws))
                      ws-name (or (:workspace/name ws) (:name ws))]
                  ^{:key ws-id}
                  [:option {:value ws-id} ws-name]))
              [:option {:value ""} "No workspaces"])]])

        ;; Explorer Header, Quick Creation & Search Filter
        [:div {:class (str "p-2 border-b " t/border-subtle " space-y-2")}
         [:div {:class "flex items-center justify-between gap-1"}
          [:h2 {:class (str "text-[11px] font-bold uppercase tracking-wider m-0 " t/text-accent)}
           "Files"]
          [:div {:class "flex items-center gap-1"}
           [c/button {:type "button"
                      :size :xs
                      :class "min-h-6"
                      :title "New File"
                      :ref #(reset! new-file-btn-ref %)
                      :on-click (fn [_]
                                  (if (= :file @creating-kind)
                                    (cancel-create!)
                                    (do
                                      (reset! new-path "")
                                      (reset! creating-kind :file))))}
            "+ File"]
           [c/button {:type "button"
                      :size :xs
                      :class "min-h-6"
                      :title "New Folder"
                      :ref #(reset! new-dir-btn-ref %)
                      :on-click (fn [_]
                                  (if (= :dir @creating-kind)
                                    (cancel-create!)
                                    (do
                                      (reset! new-path "")
                                      (reset! creating-kind :dir))))}
            "+ Dir"]
           (when-not show-workspace-switcher?
             [:button {:type "button"
                       :aria-label "Close File Explorer"
                       :title "Close File Explorer"
                       :class (str "lg:hidden inline-flex items-center justify-center min-w-6 min-h-6 w-6 h-6 rounded "
                                   "text-xs " t/text-secondary " hover:bg-white/10 "
                                   "focus-visible:outline focus-visible:outline-2")
                       :on-click close-drawer!}
              [:span {:aria-hidden "true"} "×"]])]]

         ;; Inline Create File/Dir Input
         (when @creating-kind
           [:div {:class (str "p-1.5 rounded border " t/border-default " " t/bg-card " space-y-1.5")}
            [c/input {:class "text-xs py-1 px-2 min-h-6 font-mono"
                      :aria-label (if (= :dir @creating-kind) "New folder path" "New file path")
                      :placeholder (if (= :dir @creating-kind) "/folder" "/scripts/file.clj")
                      :auto-focus true
                      :value @new-path
                      :on-change #(reset! new-path (.. % -target -value))
                      :on-key-down #(case (.-key %)
                                      "Enter" (do (.preventDefault %) (submit-create!))
                                      "Escape" (do (.preventDefault %)
                                                   (.stopPropagation %)
                                                   (cancel-create!))
                                      nil)}]
            [:div {:class "flex items-center gap-1"}
             [c/button {:type "button"
                        :size :xs
                        :variant :primary
                        :class "min-h-6"
                        :on-click submit-create!}
              "Create"]
             [c/button {:type "button"
                        :size :xs
                        :class "min-h-6"
                        :on-click cancel-create!}
              "Cancel"]]])

         ;; Search Input
         [:search {:class "relative block"}
          [c/input {:type "search"
                    :class "text-xs py-1 pl-2 pr-7 min-h-[26px] font-mono"
                    :aria-label "Filter workspace files"
                    :placeholder "Filter files..."
                    :value search-query
                    :on-change #(rf/dispatch [::vfs-state/set-search-query (.. % -target -value)])}]
          (when-not (str/blank? search-query)
            [:button {:type "button"
                      :aria-label "Clear file filter"
                      :title "Clear filter"
                      :class (str "absolute right-0.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center "
                                  "min-w-6 min-h-6 w-6 h-6 text-xs rounded opacity-75 hover:opacity-100 "
                                  t/text-muted " focus-visible:outline focus-visible:outline-2")
                      :on-click #(rf/dispatch [::vfs-state/set-search-query ""])}
             "×"])]]

        ;; Error Banner
        (when error-msg
          [:div {:role "alert"
                 :class (str "mx-2 mt-2 px-2 py-1 rounded text-xs border flex items-center justify-between gap-1 "
                             t/border-accent " " t/bg-card " " t/text-danger)}
           [:span {:class "truncate" :title error-msg} error-msg]
           [:button {:type "button"
                     :aria-label "Dismiss error"
                     :class (str "inline-flex items-center justify-center min-w-6 min-h-6 w-6 h-6 shrink-0 "
                                 "text-xs font-bold rounded opacity-80 hover:opacity-100 "
                                 "focus-visible:outline focus-visible:outline-2")
                     :on-click #(rf/dispatch [::vfs-state/clear-error])}
            "×"]])

        ;; Scrollable Tree or Search Results
        [:div {:class "flex-1 min-h-0 overflow-y-auto p-1.5"}
         (if-not (str/blank? search-query)
           (if (seq search-res)
             (into [:div {:class "space-y-0.5"}]
                   (map (fn [entry]
                          (let [path    (entry-path entry)
                                active? (if (some? active-path)
                                          (= path active-path)
                                          (= path selected-path))]
                            ^{:key path}
                            [explorer-row {:entry entry
                                           :depth 0
                                           :dir? (= :dir (entry-kind entry))
                                           :expanded? false
                                           :active? active?
                                           :view-key target-view
                                           :on-select-file on-select-file
                                           :show-path? true}]))
                        search-res))
             [:div {:class (str "text-xs italic p-2 " t/text-muted)}
              "No matching files."])
           (if (seq root-children)
             (into [:div {:class "space-y-0.5"}]
                   (map (fn [child]
                          ^{:key (entry-path child)}
                          [explorer-tree-node
                           {:entry child
                            :depth 0
                            :expanded-dirs expanded-dirs
                            :active-path active-path
                            :selected-path selected-path
                            :view-key target-view
                            :on-select-file on-select-file}])
                        root-children))
             [:div {:class (str "text-xs italic p-2 " t/text-muted)}
              "No files yet. Click + File to add one."]))]

        ;; Optional Extra Sections (e.g. Datasets list)
        (when (some? explorer-extra-sections)
          [:div {:class (str "border-t " t/border-main " shrink-0 max-h-[50%] overflow-y-auto")}
           (if (and (sequential? explorer-extra-sections)
                    (not (vector? explorer-extra-sections)))
             (into [:<>] explorer-extra-sections)
             explorer-extra-sections)])]])))

;; ---------------------------------------------------------------------------
;; File Tab Bar
;; ---------------------------------------------------------------------------

(defn- handle-tablist-keydown
  "Handles ArrowLeft, ArrowRight, Home, and End keyboard navigation across
   child `[role=\"tab\"]` buttons inside the tablist."
  [^js e]
  (let [k (.-key e)]
    (when (#{"ArrowLeft" "ArrowRight" "Home" "End"} k)
      (let [tablist (.-currentTarget e)
            tabs    (when (and tablist (.-querySelectorAll tablist))
                      (vec (array-seq (.querySelectorAll tablist "[role=\"tab\"]"))))
            n       (count tabs)]
        (when (pos? n)
          (let [target  (.-target e)
                active  (when (exists? js/document) (.-activeElement js/document))
                current (or (when (and target (.-closest target))
                              (.closest target "[role=\"tab\"]"))
                            (when (and active (.-closest active))
                              (.closest active "[role=\"tab\"]")))
                idx     (or (when current
                              (first (keep-indexed (fn [i el] (when (= el current) i)) tabs)))
                            (first (keep-indexed (fn [i el]
                                                   (when (= "true" (.getAttribute el "aria-selected")) i))
                                                 tabs))
                            0)
                next-i  (case k
                          "ArrowRight" (mod (inc idx) n)
                          "ArrowLeft"  (mod (dec idx) n)
                          "Home"       0
                          "End"        (dec n))]
            (.preventDefault e)
            (when-let [el (nth tabs next-i nil)]
              (when (.-focus el)
                (.focus el)))))))))

(defn- tab-dom-id
  "Returns a stable DOM id for a workspace tab button."
  [view-key path]
  (str "ws-tab-" (name (or view-key :workspaces)) "-"
       (if (some? path)
         (str/replace path #"[^a-zA-Z0-9_-]" "_")
         "scratch")))

(defn- scroll-tab-into-view!
  "Scrolls the active tab button into view inside the horizontal tablist."
  [el active?]
  (when (and el active?)
    (try
      (when (.-scrollIntoView el)
        (.scrollIntoView el #js {:block "nearest" :inline "nearest" :container "nearest"}))
      (catch :default _ nil))))

(defn file-tab-bar
  "Renders the top file tab bar with sidebar toggle, scrollable ARIA tablist,
   optional leading scratch tab, open VFS file tabs, runtime badge, inline
   '+ Save File' creation form, and extra action slots.

  Args:
    opts (map): Configuration options:
      - :view-key (keyword): Target view key for tab events (default :workspaces).
      - :scratch-label (string, optional): Leading scratch buffer tab label.
      - :active-path (string/nil, optional): Active VFS path (nil selects scratch).
      - :runtime-badge (hiccup, optional): Right-side badge element.
      - :tab-bar-extra-actions (hiccup, optional): Extra right-side action elements.
      - :on-save-as-file (fn, optional): Callback invoked with path when saving buffer.
      - :default-save-path (string, optional): Prefill path for '+ Save File' input.
      - :explorer-id (string, optional): DOM id of the sidebar for aria-controls.
      - :toggle-btn-ref (fn, optional): Ref callback for the sidebar toggle button.

  Returns:
    vector: A hiccup vector."
  [opts]
  (r/with-let [saving?             (r/atom false)
               path-input          (r/atom (or (:default-save-path opts) "/scripts/untitled.txt"))
               last-default        (atom (:default-save-path opts))
               save-btn-ref        (atom nil)
               restore-save-focus? (atom false)]
    (let [{:keys [view-key scratch-label runtime-badge tab-bar-extra-actions
                  on-save-as-file default-save-path explorer-id toggle-btn-ref]
           :as   clean-opts} (or opts {})
          target-view     (or view-key :workspaces)
          sidebar-open?   @(rf/subscribe [::vfs-state/sidebar-open?])
          open-tabs       (or @(rf/subscribe [::vfs-state/open-tabs]) [])
          sub-active-path @(rf/subscribe [::vfs-state/active-tab-path target-view])
          active-path     (if (contains? clean-opts :active-path)
                            (:active-path clean-opts)
                            sub-active-path)
          scratch-active? (and (some? scratch-label) (nil? active-path))
          any-file-active? (boolean (some #(= (:path %) active-path) open-tabs))
          fallback-first? (and (not scratch-active?) (not any-file-active?))
          fallback-path   (or default-save-path "/scripts/untitled.txt")
          cancel-save!    (fn []
                            (reset! restore-save-focus? true)
                            (reset! saving? false))
          submit-save!    (fn []
                            (let [p (str/trim (or @path-input ""))]
                              (when-not (str/blank? p)
                                (on-save-as-file p)
                                (reset! saving? false))))]
      (when (and (not @saving?)
                 (not= @last-default default-save-path))
        (reset! last-default default-save-path)
        (reset! path-input fallback-path))

      [:div {:class (str "flex items-center gap-1.5 px-2 min-h-[34px] border-b shrink-0 "
                         t/border-main " " t/bg-toolbar)}
       ;; Sidebar / Mobile Drawer Toggle Button
       [:button
        (cond-> {:type "button"
                 :aria-expanded (boolean sidebar-open?)
                 :aria-label (if sidebar-open? "Hide File Explorer" "Show File Explorer")
                 :title "Toggle File Explorer (Ctrl+B)"
                 :class (str "inline-flex items-center justify-center min-w-6 min-h-6 w-6 h-6 shrink-0 rounded "
                             "text-xs transition-colors " t/text-secondary " hover:bg-white/10 "
                             "focus-visible:outline focus-visible:outline-2")
                 :on-click #(rf/dispatch [::vfs-state/toggle-sidebar])}
          explorer-id    (assoc :aria-controls explorer-id)
          toggle-btn-ref (assoc :ref toggle-btn-ref))
        [:span {:aria-hidden "true"} (if sidebar-open? "◧" "☰")]]

       ;; Single-row Scrollable Tablist
       [:div {:role "tablist"
              :aria-label "Open files"
              :class "flex flex-1 min-w-0 items-center overflow-x-auto flex-nowrap gap-0.5 scrollbar-thin"
              :on-key-down handle-tablist-keydown}
        ;; Optional Leading Scratch Tab
        (when (some? scratch-label)
          [:button
           {:id (tab-dom-id target-view nil)
            :type "button"
            :role "tab"
            :aria-selected (boolean scratch-active?)
            :tab-index (if (or scratch-active? fallback-first?) 0 -1)
            :title scratch-label
            :class (str "flex items-center gap-1.5 px-2.5 min-h-[28px] text-xs whitespace-nowrap shrink-0 "
                        "border-b-2 transition-colors "
                        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-1px] "
                        (if scratch-active?
                          (str t/border-accent " " t/bg-card " " t/text-accent)
                          (str "border-transparent " t/text-secondary " hover:bg-white/5")))
            :ref #(scroll-tab-into-view! % scratch-active?)
            :on-click #(rf/dispatch [::vfs-state/activate-scratch target-view])}
           scratch-label])

        ;; Open VFS File Tabs
        (map-indexed
         (fn [idx {:keys [path name format entry]}]
           (let [tab-name (or name (entry-name entry) (vfs/file-name path))
                 tab-icon (entry-icon (or entry {:file/kind :file :file/format format :file/path path}))
                 active?  (= path active-path)
                 tab-idx  (if (or active? (and fallback-first? (nil? scratch-label) (zero? idx))) 0 -1)]
             [:div {:key path
                    :class (str "flex items-center shrink-0 border-b-2 transition-colors "
                                (if active?
                                  (str t/border-accent " " t/bg-card " " t/text-accent)
                                  (str "border-transparent " t/text-secondary " hover:bg-white/5")))}
              [:button
               {:id (tab-dom-id target-view path)
                :type "button"
                :role "tab"
                :aria-selected (boolean active?)
                :tab-index tab-idx
                :title path
                :class (str "flex items-center gap-1.5 px-2.5 min-h-[28px] text-xs whitespace-nowrap "
                            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-1px]")
                :ref #(scroll-tab-into-view! % active?)
                :on-click #(rf/dispatch [::vfs-state/open-tab target-view path])}
               [:span {:aria-hidden "true"} tab-icon]
               [:span tab-name]]
              [:button
               {:type "button"
                :aria-label (str "Close " tab-name)
                :title (str "Close " tab-name)
                :class (str "inline-flex items-center justify-center min-w-6 min-h-6 w-6 h-6 "
                            "text-xs opacity-60 hover:opacity-100 rounded "
                            "focus-visible:outline focus-visible:outline-2")
                :on-click #(rf/dispatch [::vfs-state/close-tab target-view path])}
               "×"]]))
         open-tabs)]

       ;; Right-side Controls (OUTSIDE role="tablist")
       (when (or (some? runtime-badge) on-save-as-file (some? tab-bar-extra-actions))
         [:div {:class "flex items-center gap-1.5 shrink-0"}
          (when (some? runtime-badge)
            runtime-badge)
          (when on-save-as-file
            (if @saving?
              [:div {:class "flex items-center gap-1 shrink-0"}
               [:input {:type "text"
                        :aria-label "New VFS file path"
                        :placeholder "/scripts/untitled.txt"
                        :auto-focus true
                        :class (str "w-44 sm:w-52 text-xs py-0.5 px-2 min-h-6 font-mono rounded border "
                                    t/bg-input " " t/text-primary " " t/border-default " "
                                    t/border-focus " focus-visible:outline focus-visible:outline-2")
                        :value @path-input
                        :on-change #(reset! path-input (.. % -target -value))
                        :on-key-down #(case (.-key %)
                                        "Enter" (do (.preventDefault %) (submit-save!))
                                        "Escape" (do (.preventDefault %)
                                                     (.stopPropagation %)
                                                     (cancel-save!))
                                        nil)}]
               [c/button {:type "button"
                          :size :xs
                          :variant :primary
                          :class "min-h-6"
                          :on-click submit-save!}
                "Save"]
               [c/button {:type "button"
                          :size :xs
                          :class "min-h-6"
                          :on-click cancel-save!}
                "Cancel"]]
              [c/button {:type "button"
                         :size :xs
                         :class "min-h-6 whitespace-nowrap"
                         :title "Save current buffer to a VFS file"
                         :ref (fn [el]
                                (reset! save-btn-ref el)
                                (when (and el @restore-save-focus?)
                                  (reset! restore-save-focus? false)
                                  (when (.-focus el)
                                    (.focus el))))
                         :on-click (fn [_]
                                     (reset! path-input fallback-path)
                                     (reset! last-default default-save-path)
                                     (reset! saving? true))}
               "+ Save File"]))
          (when (some? tab-bar-extra-actions)
            tab-bar-extra-actions)])])))

;; ---------------------------------------------------------------------------
;; Workspace Shell Wrapper (Explorer + Tab Bar + Keyboard Shortcut)
;; ---------------------------------------------------------------------------

(defn workspace-shell
  "Wraps a tool workspace in a collapsible file explorer sidebar, single-row
   open-files tab bar, and global Ctrl/Cmd+B sidebar toggle shortcut.

  Args:
    opts (map): Configuration options:
      - :view-key (keyword): View identifier for per-view active tab tracking.
      - :scratch-label (string, optional): Label for leading scratch tab.
      - :active-path-override (string/nil, optional): Explicit active path override.
      - :runtime-badge (hiccup, optional): Right-side badge slot in the tab bar.
      - :tab-bar-extra-actions (hiccup, optional): Extra actions slot in the tab bar.
      - :on-select-file (fn, optional): Callback invoked on file selection in explorer.
      - :on-new-file (fn, optional): Callback invoked when creating a new file in explorer.
      - :on-save-as-file (fn, optional): Enables '+ Save File' inline bar in tab bar.
      - :default-save-path (string, optional): Default path for '+ Save File' bar.
      - :explorer-extra-sections (hiccup/seq, optional): Extra sections in sidebar.
      - :show-workspace-switcher? (boolean, default true): Show workspace switcher.
    children (rest): Main body content rendered beneath the tab bar.

  Returns:
    React component."
  [_opts & _children]
  (let [explorer-id      (str "ws-explorer-" (random-uuid))
        toggle-btn-ref   (atom nil)
        close-drawer!    (fn []
                           (rf/dispatch [::vfs-state/toggle-sidebar])
                           (when-let [btn @toggle-btn-ref]
                             (when (.-focus btn)
                               (.focus btn))))
        keydown-handler  (fn [^js e]
                           (let [ui            (get @rf-db/app-db vfs-state/ui-db-key)
                                 sidebar-open? (if (contains? (or ui {}) :sidebar-open?)
                                                 (boolean (:sidebar-open? ui))
                                                 true)]
                             (cond
                               (and (or (.-ctrlKey e) (.-metaKey e))
                                    (not (.-altKey e))
                                    (not (.-shiftKey e))
                                    (= "b" (some-> (.-key e) str/lower-case)))
                               (do
                                 (.preventDefault e)
                                 (rf/dispatch [::vfs-state/toggle-sidebar]))

                               (and (= "Escape" (.-key e))
                                    sidebar-open?
                                    (exists? js/window)
                                    (< (.-innerWidth js/window) 1024))
                               (do
                                 (.preventDefault e)
                                 (close-drawer!)))))]
    (r/create-class
     {:display-name "workspace-shell"
      :component-did-mount
      (fn [_]
        (when (exists? js/window)
          (.addEventListener js/window "keydown" keydown-handler)))
      :component-will-unmount
      (fn [_]
        (when (exists? js/window)
          (.removeEventListener js/window "keydown" keydown-handler)))
      :reagent-render
      (fn [opts & children]
        (let [{:keys [view-key scratch-label active-path-override runtime-badge
                      tab-bar-extra-actions on-select-file on-new-file
                      on-save-as-file default-save-path explorer-extra-sections
                      show-workspace-switcher?]
               :or {show-workspace-switcher? true}
               :as clean-opts} (or opts {})
              target-view   (or view-key :workspaces)
              sidebar-open? @(rf/subscribe [::vfs-state/sidebar-open?])
              open-tabs     (or @(rf/subscribe [::vfs-state/open-tabs]) [])
              sub-tab-path  @(rf/subscribe [::vfs-state/active-tab-path target-view])
              active-path   (if (contains? clean-opts :active-path-override)
                              (when (not= active-path-override ::none)
                                active-path-override)
                              sub-tab-path)
              active-tab-id (cond
                              (and (some? active-path)
                                   (some #(= (:path %) active-path) open-tabs))
                              (tab-dom-id target-view active-path)

                              (some? scratch-label)
                              (tab-dom-id target-view nil)

                              :else nil)]
          [:div {:class "flex flex-1 min-h-0 h-full w-full overflow-hidden relative"}
           (when sidebar-open?
             [workspace-explorer
              {:view-key target-view
               :on-select-file on-select-file
               :on-new-file on-new-file
               :explorer-extra-sections explorer-extra-sections
               :show-workspace-switcher? show-workspace-switcher?
               :explorer-id explorer-id
               :on-close-drawer close-drawer!}])
           [:div {:class "flex-1 min-w-0 flex flex-col overflow-hidden"}
            [file-tab-bar
             {:view-key target-view
              :scratch-label scratch-label
              :active-path active-path
              :runtime-badge runtime-badge
              :tab-bar-extra-actions tab-bar-extra-actions
              :on-save-as-file on-save-as-file
              :default-save-path default-save-path
              :explorer-id explorer-id
              :toggle-btn-ref #(reset! toggle-btn-ref %)}]
            (into [:div (cond-> {:class "flex-1 min-h-0 flex flex-col overflow-hidden"
                                 :role "tabpanel"}
                          active-tab-id (assoc :aria-labelledby active-tab-id))]
                  children)]]))})))
