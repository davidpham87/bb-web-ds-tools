(ns bb-web-ds-tools.components.navigation
  (:require [bb-web-ds-tools.components.common :as common]
            [bb-web-ds-tools.theme :as t]
            [reagent.core :as r]
            [reitit.frontend.easy :as rfe]
            ["react-dom" :as ReactDOM]))

(def wiki-base-url "https://davidpham87.github.io//bb-web-ds-tools/wiki/")

(def wiki-mapping
  {:landing-page "index.md"
   :workspaces   "index.md"
   :app-db       "app_db.md"
   :changelog    "changelog.md"
   :code         "code_environments.md"
   :datasets     "datasets.md"
   :gemma        "gemma.md"
   :honeysql     "honeysql.md"
   :malli        "malli.md"
   :vega-lite    "vega_lite.md"
   :settings     "index.md"})

(defn get-wiki-url
  "Returns the wiki URL for a given route name."
  [route-name]
  (let [page (get wiki-mapping route-name "index.md")]
    (str wiki-base-url page)))

(defn- normalize-route
  "Normalizes nested tab routes to their parent nav route for aria-current matching."
  [route-name]
  (case route-name
    :code-tab  :code
    :malli-tab :malli
    route-name))

(defn- hide-site-menu!
  "Closes the site navigation popover if supported by the browser."
  []
  (when (exists? js/document)
    (when-let [el (.getElementById js/document "site-menu")]
      (when (.-hidePopover el)
        (.hidePopover el)))))

(defn menu-button
  "Renders a menu button that toggles a native Popover navigation menu.

  Args:
    props (map, optional): Props. Keys:
      - :active-route (keyword): The current route name for aria-current.

  Returns:
    vector: A hiccup vector."
  ([]
   (menu-button {}))
  ([{:keys [active-route]}]
   (let [current-route (normalize-route active-route)
         home-active?  (= current-route :landing-page)
         close-popover (fn [_] (hide-site-menu!))]
     [:div {:class "relative"}
      [:button
       {:type "button"
        :popovertarget "site-menu"
        :popovertargetaction "toggle"
        :aria-controls "site-menu"
        :aria-label "Menu"
        :class (str "p-2 min-w-6 min-h-6 rounded hover:bg-white/10 transition-colors " t/text-primary
                    " focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")
        :title "Menu"}
       [:svg {:xmlns "http://www.w3.org/2000/svg"
              :fill "none"
              :viewBox "0 0 24 24"
              :stroke-width "1.5"
              :stroke "currentColor"
              :aria-hidden "true"
              :class "w-6 h-6"}
        [:path {:stroke-linecap "round" :stroke-linejoin "round" :d "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"}]]]

      [:ul
       {:id "site-menu"
        :popover "auto"
        :class (str "m-0 top-[3.25rem] left-4 inset-auto w-56 rounded-md shadow-lg "
                    t/bg-card " border " t/border-subtle " py-1 list-none")}
       ;; Home Link
       [:li
        [:a {:href (rfe/href :landing-page)
             :aria-current (when home-active? "page")
             :class (str "block px-4 py-2 text-sm " t/text-primary " hover:bg-white/5 "
                         "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] "
                         (when home-active? (str "font-semibold " t/text-accent)))
             :on-click close-popover}
         "Home"]]

       [:li {:role "separator"
             :class (str "border-t " t/border-subtle " my-1")}]

       ;; Nav Items
       (for [item common/nav-items]
         (let [item-active? (= current-route (:route item))]
           ^{:key (:route item)}
           [:li
            [:a {:href (rfe/href (:route item))
                 :aria-current (when item-active? "page")
                 :class (str "px-4 py-2 text-sm " t/text-primary " hover:bg-white/5 flex items-center gap-2 "
                             "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] "
                             (when item-active? (str "font-semibold " t/text-accent)))
                 :on-click close-popover}
             [:span {:aria-hidden "true"} (:icon item)]
             [:span (:label item)]]]))]])))

;; Localized DOM ref (kept strictly OUT of Re-frame app-db so app-db remains pure immutable EDN)
(defonce ^:private top-bar-el (r/atom nil))

(defn set-top-bar-ref!
  "Sets the localized top-bar DOM portal container ref (kept outside app-db)."
  [el]
  (when (not= @top-bar-el el)
    (reset! top-bar-el el)))

(defn portal-to-top-bar
  "Renders children into the top bar via a React portal.

  Args:
    children (rest): Child elements to render.

  Returns:
    ReactPortal: The portal element."
  [& children]
  (when-let [el @top-bar-el]
    (ReactDOM/createPortal (r/as-element (into [:div {:class "h-full flex items-center"}] children)) el)))

(defn top-bar
  "Renders the top navigation bar.

  Args:
    props (map): Props. Keys:
      - :active-label (string): The label of the current section.
      - :active-route (keyword): The current route name.

  Returns:
    vector: A hiccup vector."
  [{:keys [active-label active-route]}]
  [:header {:class (str "flex items-center w-full min-h-12 px-4 border-b " t/border-main " " t/bg-toolbar)}
   ;; Skip Link
   [:a {:href "#main-content"
        :class (str "sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 "
                    "focus:px-3 focus:py-2 focus:rounded focus:outline focus:outline-2 "
                    t/bg-card " " t/text-primary " border " t/border-accent)}
    "Skip to main content"]

   ;; Primary Navigation
   [:nav {:aria-label "Primary"}
    [menu-button {:active-route active-route}]]

   ;; Current Section Title
   [:h1 {:class (str "ml-4 font-bold text-lg truncate " t/text-accent)}
    active-label]

   ;; Portal Target (for secondary nav)
   [:div {:class "flex-grow h-full flex items-center justify-end"
          :ref set-top-bar-ref!}
    ;; Global Help Button at the far right
    [common/help-button
     {:href (get-wiki-url active-route)
      :title "Global Help (Wiki)"
      :class "ml-2 px-2 py-1 min-w-6 min-h-6 opacity-70 hover:opacity-100"}]]])
