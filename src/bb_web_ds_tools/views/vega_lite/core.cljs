(ns bb-web-ds-tools.views.vega-lite.core
  (:require
   [bb-web-ds-tools.components.common :as c]
   [bb-web-ds-tools.components.editor :as editor]
   [bb-web-ds-tools.components.layout :as l]
   [bb-web-ds-tools.components.navigation :as nav]
   [bb-web-ds-tools.components.tabs :as tabs]
   [bb-web-ds-tools.portal :as portal :refer [portal-panel]]
   [bb-web-ds-tools.theme :as t]
   [bb-web-ds-tools.views.datasets :as datasets]
   [bb-web-ds-tools.views.vega-lite.common :as common]
   [bb-web-ds-tools.views.vega-lite.events :as events]
   [bb-web-ds-tools.views.vega-lite.subs :as subs]
   [cljs.pprint :refer [pprint]]
   [re-frame.core :as rf]
   [reagent.core :as r]))

(defn load-example
  "Atomically loads a Vega-Lite example into the state."
  [fmt structure]
  (rf/dispatch [::events/load-example fmt structure]))

(defn- finalize-vega! [embed-handle-atom]
  (when-let [^js res @embed-handle-atom]
    (reset! embed-handle-atom nil)
    (when (.-finalize res)
      (try (.finalize res) (catch :default _ nil)))))

(defn render-vega
  "Renders the pure EDN Vega-Lite spec + data into `el`, converting to JS once at the boundary."
  [el spec-edn data embed-handle-atom]
  (when (and el spec-edn data (exists? js/vegaEmbed))
    (let [spec-js (clj->js (assoc spec-edn :data {:values data}))]
      (-> (js/Promise.resolve (js/vegaEmbed el spec-js))
          (.then (fn [res]
                   (finalize-vega! embed-handle-atom)
                   (reset! embed-handle-atom res)))
          (.catch (fn [e]
                    (js/console.warn "Vega render error" e)))))))

(defn vega-viz
  "Wrapper component for Vega-Lite visualization with clean ref & unmount finalization."
  [_]
  (let [el-ref       (atom nil)
        embed-handle (atom nil)]
    (r/create-class
     {:display-name "vega-viz"
      :component-did-mount
      (fn [this]
        (let [{:keys [spec-edn data]} (r/props this)]
          (render-vega @el-ref spec-edn data embed-handle)))
      :component-did-update
      (fn [this [_ old-props]]
        (let [{:keys [spec-edn data] :as new-props} (r/props this)]
          (when (or (not= (:spec-edn old-props) spec-edn)
                    (not= (:data old-props) data))
            (render-vega @el-ref spec-edn data embed-handle))))
      :component-will-unmount
      (fn [_]
        (finalize-vega! embed-handle)
        (reset! el-ref nil))
      :reagent-render
      (fn [_]
        [:div {:ref #(reset! el-ref %)
               :style {:width "100%" :height "100%"}}])})))

(defn- native-dialog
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
     {:display-name "vega-native-dialog"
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

(defn save-config-modal []
  (let [open? (r/atom false)
        name-input (r/atom "")]
    (fn []
      (let [title-id "vega-save-config-title"]
        [:div {:class "relative inline-block"}
         [c/button {:type "button"
                    :size :sm
                    :on-click #(reset! open? true)} "Save"]
         [native-dialog {:open? @open?
                         :title-id title-id
                         :on-close #(reset! open? false)}
          [:h1 {:id title-id :class (str "text-lg font-bold mb-3 " t/text-accent)}
           "Save Vega-Lite Config"]
          [:form {:class "space-y-4"
                  :on-submit (fn [e]
                               (.preventDefault e)
                               (rf/dispatch [::events/save-config @name-input])
                               (reset! open? false))}
           [:div
            [:label {:for "vega-save-config-name"
                     :class (str "block text-sm font-medium mb-1 " t/text-secondary)}
             "Config Name"]
            [c/input {:id "vega-save-config-name"
                      :class "w-full text-sm"
                      :placeholder "Enter config name"
                      :auto-focus true
                      :value @name-input
                      :on-change #(reset! name-input (.. % -target -value))}]]
           [:div {:class "flex justify-end gap-2"}
            [c/button {:type "button"
                       :size :sm
                       :on-click #(reset! open? false)}
             "Cancel"]
            [c/button {:type "submit"
                       :size :sm
                       :variant :primary}
             "Save"]]]]]))))

(defn data-tab-content []
  (let [data-input @(rf/subscribe [::subs/data-input])
        format @(rf/subscribe [::subs/format])
        datasets @(rf/subscribe [::datasets/items])
        popover-id "vega-import-dataset-popover"]
    [l/flex-col {:class "h-full"}
     [l/flex-row {:class (str "p-2 gap-2 flex-wrap border-b " t/border-main " " t/bg-toolbar " items-center")}
      [c/button {:type "button" :size :sm :on-click #(load-example :csv :columnar)} "CSV"]
      [c/button {:type "button" :size :sm :on-click #(load-example :tsv :columnar)} "TSV"]
      [c/button {:type "button" :size :sm :on-click #(load-example :markdown :columnar)} "MD"]
      [c/button {:type "button" :size :sm :on-click #(load-example :json :row-maps)} "JSON Maps"]
      [c/button {:type "button" :size :sm :on-click #(load-example :json :row-arrays)} "JSON Arrays"]
      [c/button {:type "button" :size :sm :on-click #(load-example :edn :row-maps)} "EDN Maps"]
      [c/button {:type "button" :size :sm :on-click #(load-example :edn :columnar)} "EDN Col"]
      [:div {:class "relative ml-auto"}
       [c/button {:type "button"
                  :size :sm
                  :popovertarget popover-id
                  :aria-controls popover-id
                  :class "border-dashed border-white/50"}
        "Import Dataset " [:span {:aria-hidden "true"} "▼"]]
       [:div {:id popover-id
              :popover "auto"
              :class (str "m-auto " t/bg-input " border " t/border-default " p-1 rounded shadow-lg z-50 w-56 max-h-60 overflow-y-auto")}
        (if (seq datasets)
          [:div {:class "flex flex-col gap-0.5"}
           (for [[id ds] datasets]
             ^{:key id}
             [:button {:type "button"
                       :class (str "w-full text-left px-2 py-1.5 min-h-6 text-xs rounded " t/text-primary " " t/bg-item-hover " truncate focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")
                       :on-click (fn []
                                   (rf/dispatch [::events/import-dataset id])
                                   (when-let [^js el (js/document.getElementById popover-id)]
                                     (when (.-hidePopover el)
                                       (.hidePopover el))))}
              (:name ds)])]
          [:div {:class (str "text-xs " t/text-muted " p-2")} "No datasets created."])]]]
     [:div {:class "flex-grow relative"}
      [editor/monaco-editor
       {:value data-input
        :language (if (= format :json) "json" "clojure")
        :options {:rulers [80] :minimap {:enabled false}}
        :on-change #(rf/dispatch [::events/update-data-input %])}]]]))

(defn config-tab-content []
  (r/with-let [confirm-delete? (r/atom false)]
    (let [config-input @(rf/subscribe [::subs/config-input])
          config-mode @(rf/subscribe [::subs/config-mode])
          saved-configs @(rf/subscribe [::subs/saved-configs])
          active-config-name @(rf/subscribe [::subs/active-config-name])]
      [l/flex-col {:class "h-full"}
       [native-dialog {:open? @confirm-delete?
                       :title-id "vega-delete-config-title"
                       :on-close #(reset! confirm-delete? false)}
        [:h1 {:id "vega-delete-config-title" :class (str "text-lg font-bold mb-2 " t/text-accent)}
         "Delete Saved Config"]
        [:p {:class (str "text-sm mb-4 " t/text-secondary)}
         (str "Delete saved configuration '" active-config-name "'?")]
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
                                (when (seq active-config-name)
                                  (rf/dispatch [::events/delete-config active-config-name]))
                                (reset! confirm-delete? false))}
          "Delete"]]]
       [l/flex-row {:class (str "p-2 gap-2 border-b " t/border-main " " t/bg-toolbar " items-center justify-between flex-wrap")}
        [:fieldset {:class (str "flex items-center space-x-2 text-xs border-0 p-0 m-0 " t/text-secondary)}
         [:legend {:class "sr-only"} "Config Mode"]
         [:span {:aria-hidden "true"} "Mode:"]
         [:label {:for "vega-config-mode-json" :class "flex items-center space-x-1 cursor-pointer"}
          [:input {:id "vega-config-mode-json"
                   :type "radio"
                   :name "config-mode"
                   :checked (= config-mode :json)
                   :on-change #(rf/dispatch [::events/set-config-mode :json])}]
          [:span "JSON"]]
         [:label {:for "vega-config-mode-edn" :class "flex items-center space-x-1 cursor-pointer"}
          [:input {:id "vega-config-mode-edn"
                   :type "radio"
                   :name "config-mode"
                   :checked (= config-mode :edn)
                   :on-change #(rf/dispatch [::events/set-config-mode :edn])}]
          [:span "EDN"]]]

        [l/flex-row {:class "space-x-2 items-center"}
         [c/button {:type "button"
                    :size :sm
                    :class "text-blue-400 !px-2"
                    :on-click #(rf/dispatch [::events/format-config])}
          "Format"]
         (when (seq saved-configs)
           [:div {:class "flex items-center"}
            [:label {:for "vega-saved-config-select" :class "sr-only"} "Saved configuration"]
            (into [:select {:id "vega-saved-config-select"
                            :aria-label "Saved configuration"
                            :class (str "text-xs py-1 px-2 rounded border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 " t/bg-input " " t/text-primary " " t/border-default)
                            :value (or active-config-name "")
                            :on-change #(rf/dispatch [::events/load-config (.. % -target -value)])}
                   [:option {:value ""} "Select Config..."]]
                  (map (fn [name] [:option {:key name :value name} name]))
                  (keys saved-configs))])
         [save-config-modal]
         (when (seq active-config-name)
           [c/button {:type "button"
                      :size :sm
                      :aria-label (str "Delete config " active-config-name)
                      :title (str "Delete config " active-config-name)
                      :class "text-red-400 !px-2 min-w-6 min-h-6"
                      :on-click #(reset! confirm-delete? true)}
            [c/dustbin-icon {:aria-hidden "true"}]])]]

       [:div {:class "flex-grow relative"}
        [editor/monaco-editor
         {:value config-input
          :language (if (= config-mode :json) "json" "clojure")
          :options {:rulers [80] :minimap {:enabled false}}
          :on-change #(rf/dispatch [::events/set-config-input %])}]]])))

(defn left-panel []
  (let [active-left-tab (or @(rf/subscribe [::subs/active-left-tab]) :data)]
    [:div {:class (str "h-1/2 md:h-full overflow-auto border-b md:border-b-0 md:border-r " t/border-main " w-full md:max-w-3xl flex-shrink-0")}
     [l/flex-col {:class "h-full"}
      [:div {:class "flex-grow overflow-hidden relative"}
       [l/flex-row {:class "items-center gap-1"}
        [tabs/tabs {:tabs [{:id :data :label "Data"}
                           {:id :config :label "Config"}]
                    :active-tab-id active-left-tab
                    :class "border-b-0 bg-transparent px-0"
                    :on-change #(rf/dispatch [::events/set-active-left-tab %])}]
        [c/help-button
         {:href (nav/get-wiki-url :vega-lite)
          :title "Help: Vega-Lite"
          :class "!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100"}]]
       (case active-left-tab
         :data [data-tab-content]
         :config [config-tab-content]
         nil)]]]))

(defn log-tab-content []
  (let [logs @(rf/subscribe [::subs/logs])]
    [:div {:class (str "h-full w-full p-2 overflow-auto " t/bg-page)}
     (if (seq logs)
       (into [:div {:class "space-y-1"}]
             (map-indexed
              (fn [idx {:keys [type text timestamp]}]
                ^{:key idx}
                [:div {:class (str "text-xs font-mono border-b " t/border-subtle " pb-1 [content-visibility:auto] [contain-intrinsic-size:auto_none_auto_32px]")}
                 [:span {:class "text-gray-500 mr-2"}
                  (.toLocaleTimeString timestamp)]
                 [:span {:class (if (= type :error) "text-red-400" "text-green-400")}
                  text]]))
             logs)
       [:div {:class "text-xs text-gray-500"} "No logs available."])]))

(defn- format-table-cell [v]
  (cond
    (nil? v) ""
    (or (map? v) (vector? v)) (pr-str v)
    :else (str v)))

(defn- vega-data-table
  "Semantic HTML table alternative for the plotted Vega-Lite data."
  [parsed-data]
  (let [rows       (when (sequential? parsed-data) (take 200 parsed-data))
        first-row  (first rows)
        cols       (cond
                     (map? first-row) (vec (keys first-row))
                     (sequential? first-row) (vec (range (count first-row)))
                     :else [])
        caption-id "vega-plot-data-table-caption"]
    (if (and (seq rows) (seq cols))
      [:div {:tab-index 0
             :role "region"
             :aria-labelledby caption-id
             :class (str "mt-3 max-h-64 overflow-auto rounded border " t/border-subtle " " t/bg-table-body " focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")}
       [c/table {}
        [:caption {:id caption-id :class "sr-only"}
         (str "Plotted dataset values (" (count parsed-data) " rows)")]
        [c/thead {:class (str "sticky top-0 z-10 " t/bg-table-head)}
         (into [c/tr {}]
               (map-indexed (fn [idx col]
                              ^{:key idx}
                              [c/th {:scope "col"} (if (keyword? col) (name col) (str col))])
                            cols))]
        (into [c/tbody {}]
              (map-indexed
               (fn [ridx row]
                 ^{:key ridx}
                 (into [c/tr {:class "[content-visibility:auto] [contain-intrinsic-size:auto_none_auto_32px]"}]
                       (map-indexed (fn [cidx col]
                                      ^{:key cidx}
                                      [c/td {:class "font-mono text-xs"}
                                       (format-table-cell (if (map? row) (get row col) (nth row col nil)))])
                                    cols)))
               rows))]]
      [:p {:class "mt-2 text-xs text-gray-600"} "No tabular data available."])))

(defn right-panel []
  (r/with-let [show-data-table? (r/atom false)]
    (let [active-right-tab (or @(rf/subscribe [::subs/active-right-tab]) :plot)
          parsed-data @(rf/subscribe [::subs/parsed-data])
          inferred-schema @(rf/subscribe [::subs/inferred-schema])
          parsed-config @(rf/subscribe [::subs/parsed-config])
          error-msg @(rf/subscribe [::subs/error])
          chart-title (let [raw-title (or (:description parsed-config) (:title parsed-config))]
                        (cond
                          (string? raw-title) raw-title
                          (map? raw-title) (:text raw-title)
                          :else nil))
          row-count (when (sequential? parsed-data) (count parsed-data))]
      [:div {:class "h-1/2 md:h-full overflow-auto flex-grow"}
       [l/flex-col {:class "h-full"}
        [tabs/tabs {:tabs [{:id :plot :label "Plot"}
                           {:id :parsed :label "Parsed Data"}
                           {:id :schema :label "Schema"}
                           {:id :portal :label "Portal"}
                           {:id :log :label "Log"}]
                    :active-tab-id active-right-tab
                    :class "border-b-0 bg-transparent px-0"
                    :on-change #(rf/dispatch [::events/set-active-right-tab %])}]

        [:div {:class "flex-grow overflow-hidden relative bg-white"}
         (case active-right-tab
           :plot
           [:div {:class "h-full w-full overflow-auto p-2"}
            [:div {:class "mb-2 flex flex-wrap items-center gap-2"}
             [c/button {:type "button"
                        :size :sm
                        :on-click #(when parsed-config
                                     (rf/dispatch [::portal/submit (assoc parsed-config :data {:values parsed-data})]))}
              "Send to Portal"]
             [c/button {:type "button"
                        :size :sm
                        :aria-pressed @show-data-table?
                        :on-click #(swap! show-data-table? not)}
              (if @show-data-table? "Hide Data Table" "View Data Table")]
             (when error-msg
               [:div {:role "alert"
                      :class "text-xs text-red-700 bg-red-100 border border-red-300 px-2 py-1 rounded"}
                error-msg])]
            [:figure {:class "w-full"}
             [vega-viz {:spec-edn parsed-config :data parsed-data}]
             [:figcaption {:class "text-xs text-gray-600 mt-1"}
              (str (or chart-title "Vega-Lite visualization")
                   (when row-count (str " (" row-count " rows)")))]]
            (when @show-data-table?
              [vega-data-table parsed-data])]

           :parsed
           [:div {:class (str "h-full w-full " t/bg-page)}
            ^{:key active-right-tab}
            [editor/monaco-editor
             {:value (with-out-str (pprint (common/limit-preview parsed-data)))
              :language "clojure"
              :options {:readOnly true :minimap {:enabled false}}}]]

           :schema
           (if (seq parsed-data)
             [:div {:class (str "h-full w-full " t/bg-page)}
              ^{:key active-right-tab}
              [editor/monaco-editor
               {:value (with-out-str (pprint inferred-schema))
                :language "clojure"
                :options {:readOnly true :minimap {:enabled false}}}]]
             [:div {:class (str "h-full w-full flex items-center justify-center " t/bg-page " " t/text-secondary)}
              "No data available to infer schema."])

           :portal
           [:div {:class "w-full h-full flex-grow overflow-hidden"}
            ^{:key active-right-tab}
            (let [final-edn (when parsed-config (assoc parsed-config :data {:values parsed-data}))]
              [portal-panel final-edn :portal.viewer/vega-lite])]

           :log [log-tab-content]
           nil)]]])))

(defn panel-render []
  [l/flex-col {:class "h-full w-full"}
   [:div {:class "flex flex-col md:flex-row h-full w-full overflow-hidden"}
    [left-panel]
    [right-panel]]])

(defn panel []
  [l/create-panel {:display-name "vega-lite-panel"
                   :init-event [::events/initialize]
                   :render-fn panel-render}])
