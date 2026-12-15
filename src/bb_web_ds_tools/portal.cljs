(ns bb-web-ds-tools.portal
  (:require
   [portal.web :as p]
   [re-frame.core :as rf]
   [reagent.core :as r]
   [bb-web-ds-tools.events.theme :as theme-events]))

(rf/reg-fx
 :portal/open
 (fn [{:keys [iframe-parent-id theme]}]
   (let [options (cond-> {:theme (or (keyword "portal.colors" (name theme)) :portal.colors/zenburn)}
                   iframe-parent-id
                   (assoc :launcher :iframe
                          :iframe-parent (.getElementById js/document iframe-parent-id)))]
     (p/open options))))

(rf/reg-event-fx
 ::open
 (fn [{:keys [db]} [_ {:keys [node-id] :as opts}]]
   (let [theme (get db ::theme-events/current-theme :zenburn)]
     {:portal/open {:iframe-parent-id node-id
                    :theme theme}})))

(rf/reg-fx
 :portal/submit
 (fn [value]
   (p/submit value)))

(rf/reg-event-fx
 ::submit
 (fn [_ [_ value viewer]]
   {:portal/submit
    (if viewer
      (if (satisfies? IWithMeta value)
        (with-meta value {:portal.viewer/default viewer})
        [viewer value])
      value)}))

(defn- set-portal-iframe-title!
  [^js container]
  (when container
    (when-let [^js iframe (.querySelector container "iframe")]
      (set! (.-title iframe) "Portal Data Inspector"))))

(defn- cancel-pending-raf!
  [raf-id]
  (when-let [id @raf-id]
    (reset! raf-id nil)
    (when (exists? js/cancelAnimationFrame)
      (js/cancelAnimationFrame id))))

(defn- open-portal-in-container!
  [container theme raf-id]
  (when container
    (cancel-pending-raf! raf-id)
    (p/open {:launcher :iframe
             :iframe-parent container
             :theme (keyword "portal.colors" (name (or theme :zenburn)))})
    (set-portal-iframe-title! container)
    (when (exists? js/requestAnimationFrame)
      (reset! raf-id
              (js/requestAnimationFrame
               (fn []
                 (reset! raf-id nil)
                 (set-portal-iframe-title! container)))))))

(defn portal-frame
  "Renders a div that acts as the container for the Portal iframe."
  []
  (let [container-ref (atom nil)
        last-theme    (atom nil)
        raf-id        (atom nil)
        theme-sub     (rf/subscribe [::theme-events/current-theme])]
    (r/create-class
     {:display-name "portal-frame"
      :component-did-mount
      (fn [_]
        (let [theme @theme-sub]
          (reset! last-theme theme)
          (open-portal-in-container! @container-ref theme raf-id)))
      :component-did-update
      (fn [_ _]
        (let [theme @theme-sub]
          (when (not= theme @last-theme)
            (reset! last-theme theme)
            (open-portal-in-container! @container-ref theme raf-id))))
      :component-will-unmount
      (fn [_]
        (cancel-pending-raf! raf-id)
        (reset! container-ref nil)
        (reset! last-theme nil)
        (p/close))
      :reagent-render
      (fn []
        @theme-sub
        [:div {:class "w-full"
               :style {:height "100%" :margin 0 :padding 0}
               :ref #(reset! container-ref %)}])})))

(defn portal-panel
  "A Reagent component that renders a Portal inspector and automatically submits data to it.

  Args:
    value (any): The data to inspect.
    viewer (keyword, optional): The default viewer to use (e.g., :portal.viewer/table).

  Returns:
    vector: A hiccup vector representing the component."
  [value & [viewer]]
  (r/create-class
   {:component-did-mount
    (fn [this]
      (let [[_ value viewer] (r/argv this)]
        (when value
          (rf/dispatch [::submit value viewer]))))
    :component-did-update
    (fn [this [_ old-value old-viewer]]
      (let [[_ value viewer] (r/argv this)]
        (when (and value
                   (or (not= value old-value)
                       (not= viewer old-viewer)))
          (rf/dispatch [::submit value viewer]))))
    :reagent-render
    (fn [value viewer]
      [portal-frame])}))

(comment
  (p/submit 1232)
  (p/clear)
  (p/close))
