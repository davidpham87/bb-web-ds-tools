(ns bb-web-ds-tools.components.tabs
  "Pure controlled horizontal scrollable tab bar component."
  (:require [bb-web-ds-tools.theme :as t]))

(defn tabs
  "Renders a pure controlled horizontal scrollable tab bar.

  Args:
    props (map): Props. Keys:
      - :tabs (seq): List of maps with :id, :label, optional :on-close.
      - :active-tab-id (any): ID of active tab.
      - :default-tab-id (any, optional): Fallback active tab ID.
      - :on-change (fn): Callback(id) on tab switch.
      - :on-add (fn, optional): Callback() on add button click.
      - :class (string, optional): Extra CSS classes.

  Returns:
    vector: A hiccup vector."
  [{:keys [tabs active-tab-id default-tab-id on-change on-add class]}]
  (let [current-tab (or active-tab-id default-tab-id (:id (first tabs)))]
    [:div {:class (str "flex items-center space-x-2 border-b " t/border-default " " class)}
     (into [:div {:class "flex-grow flex items-center space-x-1 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent px-1"}]
           (map (fn [{:keys [id label on-close]}]
                  ^{:key (str id)}
                  [:div {:class (str "flex items-center px-4 py-2 cursor-pointer border-t border-l border-r rounded-t-md min-w-fit "
                                     (if (= id current-tab)
                                       (str t/bg-card " " t/border-default " " t/text-accent " -mb-px pb-2.5 z-10")
                                       (str t/bg-input " border-transparent " t/text-secondary " hover:bg-opacity-80 pb-2 mb-0 opacity-70 hover:opacity-100")))
                         :on-click #(when on-change (on-change id))}
                   [:span {:class "whitespace-nowrap font-medium text-sm"} label]
                   (when on-close
                     [:button {:class (str "ml-2 p-0.5 rounded hover:bg-white/10 " t/text-muted " hover:text-red-400 transition-colors")
                               :on-click (fn [e]
                                           (.stopPropagation e)
                                           (on-close id))}
                      [:span {:class "text-xs font-bold leading-none"} "✕"]])]))
           tabs)
     (when on-add
       [:button {:class (str "px-3 py-2 rounded-t-md " t/bg-button-xs " " t/bg-button-xs-hover " " t/text-button " font-bold text-lg leading-none mb-0.5")
                 :on-click on-add
                 :title "Add New"}
        "+"])]))
