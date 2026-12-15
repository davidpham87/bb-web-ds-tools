(ns bb-web-ds-tools.views.app-db
  (:require [reagent.core :as r]
            [re-frame.core :as rf]
            [clojure.edn :as edn]
            [bb-web-ds-tools.components.common :as c]
            [bb-web-ds-tools.components.layout :as l]
            [bb-web-ds-tools.components.navigation :as nav]
            [bb-web-ds-tools.portal :as portal :refer [portal-frame portal-panel]]
            [bb-web-ds-tools.theme :as t]))

;; Subscriptions

(rf/reg-sub
 ::user-input-root
 :<- [:bb-web-ds-tools.core/user-input]
 (fn [user-input _]
   (get user-input :app-db)))

(rf/reg-sub
 ::watched-paths
 :<- [::user-input-root]
 (fn [root _]
   (get root :watched-paths [])))

(rf/reg-sub
 ::active-path
 (fn [db _]
   (get-in db [:user-input :app-db :active-path])))

(defn- parse-watch-path [path-str]
  (try
    (let [v (edn/read-string path-str)]
      (when (vector? v) v))
    (catch :default _ nil)))

(rf/reg-sub
 ::path-value
 (fn [db [_ path-str]]
   (let [parsed-paths (get-in db [:user-input :app-db :parsed-paths])]
     (if-let [path (get parsed-paths path-str)]
       (get-in db path ::not-found)
       (if (contains? parsed-paths path-str)
         ::error
         (if-let [path (parse-watch-path path-str)]
           (get-in db path ::not-found)
           ::error))))))

;; Events

(rf/reg-event-db
 ::initialize
 (fn [db _]
   (update-in db [:user-input :app-db] #(merge {:watched-paths [] :parsed-paths {} :active-path nil} %))))

(rf/reg-event-db
 ::set-active-path
 (fn [db [_ path]]
   (assoc-in db [:user-input :app-db :active-path] path)))

(rf/reg-event-db
 ::add-watch-path
 (fn [db [_ path-str]]
   (let [parsed (parse-watch-path path-str)]
     (if (some #{path-str} (get-in db [:user-input :app-db :watched-paths] []))
       (-> db
           (assoc-in [:user-input :app-db :parsed-paths path-str] parsed)
           (assoc-in [:user-input :app-db :active-path] path-str))
       (-> db
           (update-in [:user-input :app-db :watched-paths] (fnil conj []) path-str)
           (assoc-in [:user-input :app-db :parsed-paths path-str] parsed)
           (assoc-in [:user-input :app-db :active-path] path-str))))))

(rf/reg-event-db
 ::remove-watch-path
 (fn [db [_ path-str]]
   (let [watched-paths (get-in db [:user-input :app-db :watched-paths] [])
         new-paths (filterv #(not= % path-str) watched-paths)
         active-path (get-in db [:user-input :app-db :active-path])]
     (-> db
         (assoc-in [:user-input :app-db :watched-paths] new-paths)
         (update-in [:user-input :app-db :parsed-paths] dissoc path-str)
         (cond-> (= active-path path-str)
           (assoc-in [:user-input :app-db :active-path] (or (first new-paths) :new)))))))

(rf/reg-event-db
 ::update-watch-path
 (fn [db [_ old-path new-path]]
   (let [paths (get-in db [:user-input :app-db :watched-paths] [])
         active-path (get-in db [:user-input :app-db :active-path])
         parsed (parse-watch-path new-path)]
     (if-not (some #{old-path} paths)
       db
       (-> db
           (assoc-in [:user-input :app-db :watched-paths]
                     (mapv #(if (= % old-path) new-path %) paths))
           (update-in [:user-input :app-db :parsed-paths]
                      #(-> (or % {}) (dissoc old-path) (assoc new-path parsed)))
           (cond-> (= active-path old-path)
             (assoc-in [:user-input :app-db :active-path] new-path)))))))

(rf/reg-event-fx
 ::open-in-portal
 (fn [{:keys [db]} _]
   {:dispatch [::portal/submit db]}))

;; Components

(defn- confirm-delete-dialog
  "Native modal <dialog> for confirming watch path removal."
  [{:keys [open? path on-confirm on-cancel]}]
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
     {:display-name "app-db-confirm-delete-dialog"
      :component-did-mount
      (fn [this]
        (sync-open! (:open? (r/props this))))
      :component-did-update
      (fn [this _]
        (sync-open! (:open? (r/props this))))
      :reagent-render
      (fn [{:keys [open? path on-confirm on-cancel]}]
        (let [title-id "app-db-delete-dialog-title"]
          [:dialog {:ref #(reset! dialog-ref %)
                    :aria-labelledby title-id
                    :on-close #(when open? (on-cancel))
                    :on-cancel (fn [e]
                                 (.preventDefault e)
                                 (on-cancel))
                    :class (str "m-auto p-6 rounded shadow-xl border w-full max-w-md backdrop:bg-black/60 "
                                t/bg-card " " t/text-primary " " t/border-default)}
           [:h1 {:id title-id :class (str "text-lg font-bold mb-2 " t/text-accent)}
            "Remove Watched Path"]
           [:p {:class (str "text-sm mb-4 " t/text-secondary)}
            (str "Remove watch '" path "'?")]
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
             "Remove"]]]))})))

(defn path-list-item
  "Renders a single item in the watched paths list.

  Args:
    path (any): The path vector or string.
    active? (boolean): Whether this path is currently active.
    on-request-delete (fn, optional): Callback to request deletion confirmation.

  Returns:
    vector: A hiccup vector."
  [path active? & [on-request-delete]]
  (let [editing? (r/atom false)
        temp-path (r/atom path)]
    (fn [path active? & [on-request-delete]]
      (if @editing?
        [:li {:class (str "p-2 rounded " t/bg-input " border " t/border-focus)}
         [:form {:class "flex items-center space-x-2"
                 :on-submit (fn [e]
                              (.preventDefault e)
                              (rf/dispatch [::update-watch-path path @temp-path])
                              (reset! editing? false))}
          [c/input {:class "flex-grow h-6 text-sm py-0 font-mono"
                    :aria-label (str "Edit watch path " path)
                    :value @temp-path
                    :auto-focus true
                    :on-change #(reset! temp-path (.. % -target -value))
                    :on-key-down (fn [e]
                                   (when-not (.-isComposing e)
                                     (case (.-key e)
                                       "Escape" (do (reset! temp-path path)
                                                    (reset! editing? false))
                                       nil)))}]
          [c/button {:type "submit"
                     :size :sm}
           "Save"]]]
        [:li {:class (str "group flex items-center justify-between rounded transition-colors text-sm font-medium "
                          (if active?
                            (str t/bg-card " " t/text-accent " shadow-sm")
                            (str t/text-primary " " t/bg-item-hover)))}
         [:button {:type "button"
                   :aria-current (when active? "true")
                   :class "flex-grow min-w-0 text-left p-3 truncate font-mono rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                   :on-click #(rf/dispatch [::set-active-path path])}
          path]
         [:div {:class (str "flex items-center space-x-1 pr-2 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 touch-visible transition-opacity shrink-0 "
                            (when active? "opacity-100"))}
          ;; Rename button
          [:button {:type "button"
                    :class (str "p-1 min-w-6 min-h-6 flex items-center justify-center rounded hover:" t/bg-button-hover " text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")
                    :title (str "Edit watch " path)
                    :aria-label (str "Edit watch " path)
                    :on-click (fn [_]
                                (reset! temp-path path)
                                (reset! editing? true))}
           [:span {:aria-hidden "true"} "✎"]]
          ;; Delete button
          [:button {:type "button"
                    :class (str "p-1 min-w-6 min-h-6 flex items-center justify-center rounded hover:" t/bg-button-danger-hover " hover:text-white text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")
                    :title (str "Delete watch " path)
                    :aria-label (str "Delete watch " path)
                    :on-click (fn [_]
                                (if on-request-delete
                                  (on-request-delete path)
                                  (rf/dispatch [::remove-watch-path path])))}
           [c/dustbin-icon {:aria-hidden "true"}]]]]))))

(defn path-list
  "Renders the sidebar list of watched paths.

  Returns:
    vector: A hiccup vector."
  []
  (r/with-let [delete-target (r/atom nil)]
    (let [watched-paths @(rf/subscribe [::watched-paths])
          active-path @(rf/subscribe [::active-path])]
      [:div {:class (str "h-full " t/bg-sidebar " flex flex-col")}
       [confirm-delete-dialog
        {:open? (some? @delete-target)
         :path @delete-target
         :on-cancel #(reset! delete-target nil)
         :on-confirm (fn []
                       (when-let [p @delete-target]
                         (rf/dispatch [::remove-watch-path p]))
                       (reset! delete-target nil))}]
       [:div {:class (str "p-4 border-b " t/border-main)}
        [:div {:class "flex items-center justify-between mb-4"}
         [:h1 {:class (str "text-xl font-semibold " t/text-accent)} "App DB"]
         [c/help-button
          {:href (nav/get-wiki-url :app-db)
           :title "Help: App DB"
           :class "!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100"}]]
        [c/button {:type "button"
                   :size :sm
                   :class (str "w-full " t/bg-button " " t/bg-button-hover " justify-center")
                   :on-click #(rf/dispatch [::set-active-path :new])}
         "+ New Watch"]]
       [:div {:class "flex-grow overflow-y-auto p-2"}
        (if (seq watched-paths)
          (into [:ul {:class "space-y-1"}]
                (map (fn [path]
                       ^{:key path} [path-list-item path (= path active-path) #(reset! delete-target %)]))
                watched-paths)
          [:div {:class (str "text-sm " t/text-muted " italic p-2")} "No watched paths"])]])))

(defn add-path-view
  "Renders the form to add a new path to watch.

  Returns:
    vector: A hiccup vector."
  []
  (r/with-let [new-path (r/atom "")]
    [c/card {:class "p-8 flex flex-col items-center justify-center space-y-4 bg-transparent shadow-none h-full"}
     [:h2 {:class "text-xl font-bold"} "Watch New Path"]
     [:form {:class "w-full max-w-lg"
             :on-submit (fn [e]
                          (.preventDefault e)
                          (rf/dispatch [::add-watch-path @new-path])
                          (reset! new-path ""))}
      [:label {:for "app-db-new-watch-path"
               :class (str "block text-sm font-medium " t/text-secondary " mb-1")}
       "App DB Path"]
      [c/input {:id "app-db-new-watch-path"
                :value @new-path
                :on-change #(reset! new-path (.. % -target -value))
                :placeholder "Enter path e.g. [:user-input :datasets]"
                :class "font-mono mb-4"}]
      [c/button {:type "submit"
                 :class "w-full"}
       "Add Watch"]]]))

(defn panel
  "Renders the App DB inspector panel.

  Returns:
    vector: A hiccup vector."
  []
  (let [active-path @(rf/subscribe [::active-path])
        ;; Subscribe to value if active path is valid and not :new
        active-value (when (and active-path (not= active-path :new))
                       @(rf/subscribe [::path-value active-path]))]
    [l/split-view {:ratio :1-3}
     [path-list]
     (if (or (nil? active-path) (= active-path :new))
       [add-path-view]
       ^{:key active-path}
       [portal-panel active-value])]))
