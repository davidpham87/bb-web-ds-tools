(ns bb-web-ds-tools.core
  (:require
   [bb-web-ds-tools.components.common :refer [nav-items]]
   [bb-web-ds-tools.components.layout :as layout]
   [bb-web-ds-tools.components.navigation :as nav]
   [bb-web-ds-tools.events.settings :as settings-events]
   [bb-web-ds-tools.events.theme :as theme-events]
   [bb-web-ds-tools.portal :as portal]
   [bb-web-ds-tools.theme :as t]
   [bb-web-ds-tools.utils.compression :as compression]
   [bb-web-ds-tools.utils.share :as share]
   [bb-web-ds-tools.vfs.state :as vfs-state]
   [bb-web-ds-tools.views.app-db :as app-db]
   [bb-web-ds-tools.views.changelog :as changelog]
   [bb-web-ds-tools.views.code :as code]
   [bb-web-ds-tools.views.datasets :as datasets]
   [bb-web-ds-tools.views.gemma :as gemma]
   [bb-web-ds-tools.views.honeysql :as honeysql]
   [bb-web-ds-tools.views.landing :as landing]
   [bb-web-ds-tools.views.malli :as malli]
   [bb-web-ds-tools.views.settings :as settings]
   [bb-web-ds-tools.views.vega-lite.core :as vega-lite]
   [bb-web-ds-tools.views.workspaces :as workspaces]
   [clojure.string :as str]
   [malli.core :as m]
   [malli.experimental.time :as met]
   [malli.registry :as mr]
   [re-frame.core :as rf]
   [reagent.dom.client :as rdomc]
   [reitit.coercion.spec :as rss]
   [reitit.frontend :as rf-router]
   [reitit.frontend.easy :as rfe]))

;; --- Declarative Route Registry (Single Source of Truth) ---

(def ^:private tab-routes
  "Declarative tab dispatch metadata keyed by route name."
  {:malli     {:event :malli/set-active-tab :default :inference}
   :malli-tab {:event :malli/set-active-tab :default :inference}
   :code      {:event :bb-web-ds-tools.views.code/set-active-tab :default :clojure-repl}
   :code-tab  {:event :bb-web-ds-tools.views.code/set-active-tab :default :clojure-repl}})

(def routes
  ["/"
   ["" {:name :landing-page :label "Home" :view landing/landing-page}]
   ["workspaces" {:name :workspaces :label "Workspaces" :view workspaces/main-panel}]
   ["malli" {:label "Malli" :view malli/panel}
    ["" {:name :malli}]
    ["/:tab" {:name :malli-tab
              :label "Malli"
              :parameters {:path {:tab string?}}}]]
   ["honeysql" {:name :honeysql :label "HoneySQL" :view honeysql/panel}]
   ["vega-lite" {:name :vega-lite :label "Vega-Lite" :view vega-lite/panel}]
   ["gemma" {:name :gemma :label "Gemma" :view gemma/panel}]
   ["code" {:label "Code" :view code/panel}
    ["" {:name :code}]
    ["/:tab" {:name :code-tab
              :label "Code"
              :parameters {:path {:tab string?}}}]]
   ["datasets" {:name :datasets :label "Datasets" :view datasets/panel}]
   ["changelog" {:name :changelog :label "Changelog" :view changelog/panel}]
   ["settings" {:name :settings :label "Settings" :view settings/panel}]
   ["app-db" {:name :app-db :label "App DB" :view app-db/panel}]])

(def router
  (rf-router/router
   routes
   {:data {:coercion rss/coercion}}))

;; --- Routing & Navigation ---

(rf/reg-sub
 ::current-route
 (fn [db]
   (:current-route db)))

(rf/reg-event-fx
 ::navigate
 (fn [_ [_ route-name params query]]
   {:navigate [route-name params query]}))

(rf/reg-fx
 :navigate
 (fn [[route-name params query]]
   (rfe/push-state route-name params query)))

(defn get-route-label
  "Retrieves the display label for a given route name from route metadata or nav-items.

  Args:
    route-name (keyword): The route name.

  Returns:
    string: The label."
  [route-name]
  (or (some-> (rf-router/match-by-name router route-name) :data :label)
      (some #(when (= (:route %) route-name) (:label %)) nav-items)
      (when route-name
        (if (= route-name :landing-page)
          "Home"
          (name route-name)))
      ""))

(def ^:private shared-state-keys
  "Allowlisted root app-db keys that may be restored from a shared URL state."
  #{:user-input :repl :malli :honeysql :vega-lite :datasets :code :settings :theme :custom-key})

(rf/reg-event-db
 ::load-shared-state
 (fn [db [_ encoded-state]]
   (if-let [decoded (share/decode-state encoded-state)]
     (let [payload (if (and (map? decoded) (:envelope/version decoded) (map? (:share/data decoded)))
                     (:share/data decoded)
                     decoded)]
       (if (map? payload)
         (merge db (select-keys payload shared-state-keys))
         db))
     db)))

(rf/reg-fx
 :set-document-title
 (fn [title]
   (when (exists? js/document)
     (set! (.-title js/document) title))))

(rf/reg-event-fx
 ::navigated
 (fn [{:keys [db]} [_ match]]
   (let [route-name   (get-in match [:data :name])
         tab          (get-in match [:parameters :path :tab])
         state-str    (get-in match [:query-params :state])
         tab-spec     (get tab-routes route-name)
         label        (or (get-in match [:data :label])
                          (get-route-label route-name))
         doc-title    (if (or (nil? route-name)
                              (= route-name :landing-page)
                              (str/blank? label))
                        "BB Web DS Tools"
                        (str label " | BB Web DS Tools"))
         dispatches   (cond-> []
                        state-str
                        (conj [::load-shared-state state-str])

                        tab-spec
                        (conj [(:event tab-spec)
                               (if tab (keyword tab) (:default tab-spec))]))]
     {:db (assoc db :current-route match)
      :set-document-title doc-title
      :dispatch-n dispatches})))

(defn on-navigate
  "Callback function triggered when the router navigates to a new match.

  Args:
    match (map): The Reitit match object containing route data.
    _ (any): Unused history object.

  Returns:
    nil: Dispatches a re-frame event."
  [match _]
  (rf/dispatch [::navigated match]))

(defn init-routes!
  "Initializes the Reitit router and starts the HTML5 history listener.

  Returns:
    nil: Starts the router side-effect."
  []
  (rfe/start!
   router
   on-navigate
   {:use-fragment true}))

;; --- DB & Logic ---

(rf/reg-cofx
 ::platform
 (fn [cofx _]
   (let [plat (when (exists? js/navigator) (.-platform js/navigator))]
     (assoc cofx ::platform {:mac-os? (boolean (and plat (re-find #"(Mac|iPhone|iPod|iPad)" plat)))}))))

(rf/reg-event-fx
 ::initialize-db
 [(rf/inject-cofx ::platform)]
 (fn [{::keys [platform]} _]
   (let [repl-id (str (random-uuid))]
     {:db {:platform   platform
           :repl       {}
           :portal     {}
           :user-input {:editor {:default {:code "initial code"}}
                        :repl   {repl-id {:id repl-id
                                          :code ""
                                          :output []}}}}})))

(rf/reg-sub
 :platform/mac-os?
 (fn [db _]
   (boolean (get-in db [:platform :mac-os?]))))

(rf/reg-sub
 ::user-input
 (fn [db]
   (:user-input db)))

(rf/reg-sub
 ::editor
 :<- [::user-input]
 (fn [user-input]
   (get-in user-input [:editor :default])))

(rf/reg-sub
 ::code
 :<- [::editor]
 (fn [editor]
   (:code editor)))

(rf/reg-event-db
 ::code-changed
 (fn [db [_ new-code]]
   (assoc-in db [:user-input :editor :default :code] new-code)))

;; --- Views ---

(defn view
  "Renders the view component attached to the current Reitit match's `:data :view`."
  [match]
  (if-let [view-fn (get-in match [:data :view])]
    [view-fn]
    [:div "404! Sorry"]))

(defn main-panel
  "Renders the main application panel containing the tab bar and the current view.

  Returns:
    vector: A hiccup vector representing the main panel."
  []
  (let [current-route @(rf/subscribe [::current-route])
        active-tab-id (get-in current-route [:data :name])
        label         (or (get-in current-route [:data :label])
                          (get-route-label active-tab-id))
        landing-page? (= active-tab-id :landing-page)]
    [:div {:class (str "flex flex-col h-dvh w-full overflow-hidden " t/bg-page " " t/text-primary)}
     [nav/top-bar {:active-label label
                   :active-route active-tab-id}]
     [layout/main {:id "main-content" :tab-index -1}
      [:div {:class (str "flex-grow relative h-full "
                         (if landing-page? "overflow-y-auto" "overflow-hidden"))}
       (when current-route
         [view current-route])]]]))

(defn app
  "The root component of the application.

  Returns:
    vector: A hiccup vector representing the root application component."
  []
  [layout/page-container {}
   [main-panel]])

(defonce ^:private root-atom (atom nil))

(defn- ensure-root! []
  (or @root-atom
      (when-let [el (and (exists? js/document) (.getElementById js/document "app"))]
        (let [r (rdomc/create-root el)]
          (reset! root-atom r)
          r))))

(defn ^:export init
  "The entry point of the application. Initializes the database, router, and mounts the React root.

  Returns:
    nil: Performs side-effects to start the app."
  []
  ;; Initialize Malli registry with time schemas
  (mr/set-default-registry!
   (mr/composite-registry
    (m/default-schemas)
    (met/schemas)))

  (rf/dispatch-sync [::initialize-db])
  (rf/dispatch [::vfs-state/initialize])
  (rf/dispatch [::theme-events/init-theme])
  (rf/dispatch [::settings-events/initialize])
  (-> (compression/init!)
      (.catch (fn [e] (js/console.warn "Zstd-WASM init failed, using lz-string fallback:" e))))
  (init-routes!)
  (when-let [root (ensure-root!)]
    (rdomc/render root [app])))

(defn ^:dev/after-load reload!
  "Reload hook for shadow-cljs. Re-mounts the application after code changes.

  Returns:
    nil: Re-renders the app."
  []
  (js/console.log "reload")
  (when-let [root (ensure-root!)]
    (rdomc/render root [app])))

(comment
  (reload!))
