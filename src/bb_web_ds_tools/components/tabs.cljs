(ns bb-web-ds-tools.components.tabs
  "Pure controlled horizontal scrollable tab bar component."
  (:require [bb-web-ds-tools.theme :as t]))

(defn- handle-tab-keydown
  "Handles ArrowLeft, ArrowRight, Home, and End keyboard navigation across tabs."
  [^js e tabs idx on-change]
  (let [k (.-key e)
        n (count tabs)]
    (when (and (pos? n) (#{"ArrowLeft" "ArrowRight" "Home" "End"} k))
      (.preventDefault e)
      (let [next-idx (case k
                       "ArrowRight" (mod (inc idx) n)
                       "ArrowLeft"  (mod (dec idx) n)
                       "Home"       0
                       "End"        (dec n))
            next-tab (nth tabs next-idx nil)
            tablist  (some-> (.-currentTarget e) (.closest "[role=\"tablist\"]"))]
        (when tablist
          (let [buttons (vec (array-seq (.querySelectorAll tablist "[role=\"tab\"]")))]
            (when-let [btn (nth buttons next-idx nil)]
              (when (.-focus btn)
                (.focus btn)))))
        (when (and on-change next-tab)
          (on-change (:id next-tab)))))))

(defn tabs
  "Renders a pure controlled horizontal scrollable tab bar.

  Args:
    props (map): Props. Keys:
      - :tabs (seq): List of maps with :id, :label, optional :on-close.
      - :active-tab-id (any): ID of active tab.
      - :default-tab-id (any, optional): Fallback active tab ID.
      - :on-change (fn): Callback(id) on tab switch.
      - :on-add (fn, optional): Callback() on add button click.
      - :aria-label (string, optional): Accessible label for the tablist.
      - :class (string, optional): Extra CSS classes.

  Returns:
    vector: A hiccup vector."
  [{:keys [tabs active-tab-id default-tab-id on-change on-add aria-label class]}]
  (let [tab-vec     (vec tabs)
        current-tab (or active-tab-id default-tab-id (:id (first tab-vec)))]
    [:div {:class (str "flex items-center space-x-2 border-b " t/border-default " " class)}
     (into [:div {:role "tablist"
                  :aria-label (or aria-label "Tabs")
                  :class "flex-grow flex items-center space-x-1 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent px-1"}]
           (map-indexed
            (fn [idx {:keys [id label on-close]}]
              (let [active? (= id current-tab)]
                ^{:key (str id)}
                [:div {:class (str "flex items-center border-t border-l border-r border-b-2 rounded-t-md min-w-fit transition-colors "
                                   (if active?
                                     (str t/bg-card " " t/border-default " " t/border-accent " " t/text-accent)
                                     (str t/bg-input " border-transparent " t/text-secondary " hover:bg-opacity-80 opacity-80 hover:opacity-100")))}
                 [:button {:type "button"
                           :role "tab"
                           :aria-selected (boolean active?)
                           :tab-index (if active? 0 -1)
                           :class (str "px-3 py-2 whitespace-nowrap font-medium text-sm rounded-t-md "
                                       "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px]")
                           :on-click #(when on-change (on-change id))
                           :on-key-down #(handle-tab-keydown % tab-vec idx on-change)}
                  label]
                 (when on-close
                   [:button {:type "button"
                             :aria-label (str "Close " label)
                             :title (str "Close " label)
                             :class (str "mr-1 inline-flex items-center justify-center min-w-6 min-h-6 w-6 h-6 rounded "
                                         "hover:bg-white/10 " t/text-muted " hover:text-red-400 transition-colors "
                                         "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-1px]")
                             :on-click (fn [e]
                                         (.stopPropagation e)
                                         (on-close id))}
                    [:span {:aria-hidden "true" :class "text-xs font-bold leading-none"} "✕"]])]))
            tab-vec))
     (when on-add
       [:button {:type "button"
                 :aria-label "Add new tab"
                 :class (str "px-3 py-1.5 min-w-6 min-h-6 rounded-t-md " t/bg-button-xs " " t/bg-button-xs-hover " " t/text-button
                             " font-bold text-lg leading-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")
                 :on-click on-add
                 :title "Add New"}
        "+"])]))
