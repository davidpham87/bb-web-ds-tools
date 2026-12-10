(ns bb-web-ds-tools.views.settings
  (:require [re-frame.core :as rf]
            [bb-web-ds-tools.components.common :as c]
            [bb-web-ds-tools.components.layout :as l]
            [bb-web-ds-tools.components.navigation :as nav]
            [bb-web-ds-tools.portal :as portal]
            [bb-web-ds-tools.theme :as t]
            [bb-web-ds-tools.events.settings :as settings-events]
            [bb-web-ds-tools.events.theme :as theme-events]
            [bb-web-ds-tools.utils.themes :as themes]))

(def settings-nav
  [{:id :general
    :label "General"
    :icon "⚙️"
    :children [{:id :appearance :label "Appearance"}
               {:id :development :label "Development"}]}
   {:id :datasets
    :label "Datasets"
    :icon "📊"
    :children [{:id :dataset-import :label "Import Defaults"}]}
   {:id :code
    :label "Code"
    :icon "💻"
    :children [{:id :webr-settings :label "WebR"}]}])

(def ^:private select-class
  (str t/bg-input " " t/text-primary " rounded px-3 py-2 w-full max-w-xs border "
       t/border-main " " t/border-focus " " t/ring-focus " transition-colors"))

(defn sidebar-item
  "Renders a sidebar item.

  Args:
    props (map): Contains :item, :active-id, :expanded-ids, :on-select, :on-toggle.

  Returns:
    vector: A hiccup vector."
  [{:keys [item active-id expanded-ids on-select on-toggle]}]
  (let [has-children? (seq (:children item))
        expanded? (contains? expanded-ids (:id item))
        active? (= active-id (:id item))]
    [:li
     [:button {:type "button"
               :aria-expanded (when has-children? expanded?)
               :aria-current (when active? "page")
               :class (str "w-full text-start flex items-center justify-between px-4 py-2 cursor-pointer transition-colors "
                           t/bg-item-hover " " t/text-primary " " t/ring-focus " "
                           (when active? (str t/bg-button " " t/text-accent)))
               :on-click #(if has-children?
                            (on-toggle (:id item))
                            (on-select (:id item)))}
      [:span {:class "flex items-center gap-2"}
       [:span {:aria-hidden "true"} (:icon item)]
       [:span {:class "font-medium"} (:label item)]]
      (when has-children?
        [:span {:class (str "text-xs " t/text-muted)
                :aria-hidden "true"}
         (if expanded? "▼" "▶")])]
     (when (and has-children? expanded?)
       [:ul {:class (str "py-1 " t/bg-page)}
        (for [child (:children item)]
          ^{:key (:id child)}
          [:li
           [:button {:type "button"
                     :aria-current (when (= active-id (:id child)) "page")
                     :class (str "w-full text-start ps-10 pe-4 py-2 text-sm cursor-pointer transition-colors "
                                 t/bg-item-hover " " t/text-primary " " t/ring-focus " "
                                 (when (= active-id (:id child)) (str t/bg-button " " t/text-accent)))
                     :on-click #(on-select (:id child))}
            (:label child)]])])]))

(defn general-settings
  "Renders the general settings view.

  Returns:
    vector: A hiccup vector."
  []
  (let [current-theme @(rf/subscribe [::theme-events/current-theme])
        editor-settings @(rf/subscribe [::settings-events/editor-settings])]
    [c/card {:class "p-6 space-y-6"}
     [:h3 {:class (str "text-xl font-bold " t/text-primary)} "General Settings"]

     ;; Theme
     [:fieldset {:class "space-y-3"}
      [:legend {:class (str "text-lg font-bold " t/text-primary)} "Appearance"]
      [:div
       [:label {:for "settings-theme"
                :class (str "block text-sm font-medium mb-2 " t/text-primary)}
        "Theme"]
       [:select
        {:id "settings-theme"
         :class select-class
         :value (name current-theme)
         :on-change #(rf/dispatch [::theme-events/set-theme (keyword (.. % -target -value))])}
        (for [theme-name (sort (keys themes/themes))]
          ^{:key theme-name}
          [:option {:value (name theme-name)} (name theme-name)])
        ^{:key :system}
        [:option {:value "system"} "System"]]]]

     ;; Editor Settings (Moved from Code section)
     [:fieldset {:class (str "pt-4 border-t " t/border-main " space-y-4")}
      [:legend {:class (str "text-lg font-bold " t/text-primary)} "Editor Settings"]
      [:div {:class "space-y-4"}
       [:div
        [:label {:for "settings-editor-font-size"
                 :class (str "block text-sm font-medium mb-2 " t/text-primary)}
         "Font Size (px)"]
        [c/input {:id "settings-editor-font-size"
                  :type "number"
                  :value (:font-size editor-settings)
                  :on-change-event [::settings-events/set-editor-setting :font-size]
                  :class "w-full max-w-xs"}]]
       [:div
        [:label {:for "settings-editor-width"
                 :class (str "block text-sm font-medium mb-2 " t/text-primary)}
         "Editor Width"]
        [c/input {:id "settings-editor-width"
                  :type "text"
                  :aria-describedby "settings-editor-width-hint"
                  :value (:width editor-settings)
                  :on-change-event [::settings-events/set-editor-setting :width]
                  :class "w-full max-w-xs"}]
        [:p {:id "settings-editor-width-hint"
             :class (str "text-xs mt-1 " t/text-muted)}
         "CSS value, e.g. 50%, 800px"]]
       [:div
        [:label {:for "settings-editor-word-wrap"
                 :class (str "block text-sm font-medium mb-2 " t/text-primary)}
         "Word Wrap"]
        [:select
         {:id "settings-editor-word-wrap"
          :class select-class
          :value (:word-wrap editor-settings)
          :on-change #(rf/dispatch [::settings-events/set-editor-setting :word-wrap (.. % -target -value)])}
         [:option {:value "off"} "Off"]
         [:option {:value "on"} "On"]
         [:option {:value "wordWrapColumn"} "Word Wrap Column"]
         [:option {:value "bounded"} "Bounded"]]]]]]))

(defn appearance-settings
  "Renders the appearance settings view.

  Returns:
    vector: A hiccup vector."
  []
  [general-settings])

(defn development-settings
  "Renders the development settings view.

  Returns:
    vector: A hiccup vector."
  []
  (let [debounce-ms @(rf/subscribe [::settings-events/vega-lite-debounce-ms])]
    [c/card {:class "p-6 space-y-6"}
     [:h3 {:class (str "text-xl font-bold " t/text-primary)} "Development Tools"]
     [:fieldset {:class "space-y-3"}
      [:legend {:class (str "text-lg font-bold " t/text-primary)} "Data Inspector"]
      [:p {:class (str "text-sm " t/text-muted)} "Tools to assist with debugging and development."]
      [:div
       [:button
        {:type "button"
         :class (str "px-4 py-2 rounded border transition-colors "
                     t/bg-button " " t/bg-button-hover " " t/text-button " "
                     t/border-main " " t/ring-focus)
         :on-click #(rf/dispatch [::portal/open])}
        "Open Portal"]]]
     [:fieldset {:class (str "pt-4 border-t " t/border-main " space-y-3")}
      [:legend {:class (str "text-lg font-bold " t/text-primary)} "Vega-Lite"]
      [:div
       [:label {:for "settings-vega-lite-debounce"
                :class (str "block text-sm font-medium mb-2 " t/text-primary)}
        "Vega-Lite Config Debounce (ms)"]
       [c/input {:id "settings-vega-lite-debounce"
                 :type "number"
                 :aria-describedby "settings-vega-lite-debounce-hint"
                 :value debounce-ms
                 :on-change-event [::settings-events/set-vega-lite-debounce-ms]
                 :class "w-full max-w-xs"}]
       [:p {:id "settings-vega-lite-debounce-hint"
            :class (str "text-xs mt-1 " t/text-muted)}
        "Delay in milliseconds before re-rendering Vega-Lite charts after edits."]]]]))

(defn dataset-import-settings
  "Renders the dataset import settings view.

  Returns:
    vector: A hiccup vector."
  []
  (let [col-norm @(rf/subscribe [::settings-events/column-normalizer])]
    [c/card {:class "p-6 space-y-4"}
     [:h3 {:class (str "text-xl font-bold " t/text-primary)} "Dataset Import Defaults"]
     [:fieldset {:class "space-y-4"}
      [:legend {:class (str "text-lg font-bold " t/text-primary)} "Column Normalization"]
      [:div
       [:label {:for "settings-col-norm-case"
                :class (str "block text-sm font-medium mb-2 " t/text-primary)}
        "Default Column Name Case"]
       [:select
        {:id "settings-col-norm-case"
         :class select-class
         :value (name (:case col-norm))
         :on-change #(rf/dispatch [::settings-events/set-column-normalizer-case (keyword (.. % -target -value))])}
        (for [c [:snake_case :CamelCase :kebab-case]]
          ^{:key c}
          [:option {:value (name c)} (name c)])]]
      [:div
       [:label {:for "settings-col-norm-output"
                :class (str "block text-sm font-medium mb-2 " t/text-primary)}
        "Default Column Name Type"]
       [:select
        {:id "settings-col-norm-output"
         :class select-class
         :value (name (:output col-norm))
         :on-change #(rf/dispatch [::settings-events/set-column-normalizer-output (keyword (.. % -target -value))])}
        (for [o [:string :keyword :symbol]]
          ^{:key o}
          [:option {:value (name o)} (name o)])]]]]))

(defn webr-settings
  "Renders the WebR settings view.

  Returns:
    vector: A hiccup vector."
  []
  (let [settings @(rf/subscribe [::settings-events/webr-settings])]
    [c/card {:class "p-6 space-y-6"}
     [:h3 {:class (str "text-xl font-bold " t/text-primary)} "WebR Settings"]
     [:fieldset {:class "space-y-4"}
      [:legend {:class (str "text-lg font-bold " t/text-primary)} "Graphics Output"]
      [:div
       [:label {:for "settings-webr-width"
                :class (str "block text-sm font-medium mb-2 " t/text-primary)}
        "Graphic Container Width (px)"]
       [c/input {:id "settings-webr-width"
                 :type "number"
                 :value (:container-width settings)
                 :on-change-event [::settings-events/set-webr-setting :container-width]
                 :class "w-full max-w-xs"}]]
      [:div
       [:label {:for "settings-webr-height"
                :class (str "block text-sm font-medium mb-2 " t/text-primary)}
        "Graphic Container Height (px)"]
       [c/input {:id "settings-webr-height"
                 :type "number"
                 :value (:container-height settings)
                 :on-change-event [::settings-events/set-webr-setting :container-height]
                 :class "w-full max-w-xs"}]]
      [:div
       [:label {:for "settings-webr-scale"
                :class (str "block text-sm font-medium mb-2 " t/text-primary)}
        "Canvas Scale Factor"]
       [c/input {:id "settings-webr-scale"
                 :type "number"
                 :step "0.01"
                 :aria-describedby "settings-webr-scale-hint"
                 :value (:canvas-scale settings)
                 :on-change-event [::settings-events/set-webr-setting :canvas-scale]
                 :class "w-full max-w-xs"}]
       [:p {:id "settings-webr-scale-hint"
            :class (str "text-xs mt-1 " t/text-muted)}
        "Multiplier for high-DPI canvas rendering, e.g. 1.0 or 2.0."]]]]))

(defn content-panel
  "Renders the content panel based on the active view.

  Args:
    active-view (keyword): The active settings view ID.

  Returns:
    vector: A hiccup vector."
  [active-view]
  [:div {:class "p-6 h-full overflow-y-auto"}
   (case active-view
     :general [general-settings]
     :appearance [appearance-settings]
     :development [development-settings]
     :datasets [dataset-import-settings] ;; Fallback if parent clicked
     :dataset-import [dataset-import-settings]
     :code [webr-settings] ;; Fallback
     :webr-settings [webr-settings]
     [:div {:class t/text-muted} "Select a setting"])])

(defn panel
  "Renders the settings panel with a sidebar layout.

  Returns:
    vector: A hiccup vector."
  []
  (let [active-view @(rf/subscribe [::settings-events/active-view])
        expanded-views @(rf/subscribe [::settings-events/expanded-views])]
    [l/split-view {:ratio :1-3}
     ;; Sidebar
     [:div {:class (str "h-full border-e overflow-y-auto py-4 " t/bg-sidebar " " t/border-main)}
      [:div {:class "flex items-center justify-between px-4 mb-4"}
       [:h2 {:class (str "text-xl font-bold " t/text-primary)} "Settings"]
       [c/help-button
        {:href (nav/get-wiki-url :settings)
         :title "Help: Settings"
         :class "p-1 min-w-6 min-h-6 opacity-70 hover:opacity-100"}]]
      [:nav {:aria-label "Settings"}
       [:ul {:class "space-y-1"}
        (for [item settings-nav]
          ^{:key (:id item)}
          [sidebar-item {:item item
                         :active-id active-view
                         :expanded-ids expanded-views
                         :on-select #(rf/dispatch [::settings-events/set-active-view %])
                         :on-toggle #(rf/dispatch [::settings-events/toggle-expanded-view %])}])]]]
     ;; Content
     [content-panel active-view]]))
