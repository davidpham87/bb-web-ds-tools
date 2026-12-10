(ns bb-web-ds-tools.components.landing
  (:require [reagent.core :as r]
            [bb-web-ds-tools.theme :as t]
            [bb-web-ds-tools.components.landing.animations.common :as anim-common]
            [re-frame.core :as rf]))

(defn- setup-canvas [canvas width height]
  (let [ctx (.getContext canvas "2d")
        dpr (min (or js/window.devicePixelRatio 1) 2)]
    (set! (.-width canvas) (* width dpr))
    (set! (.-height canvas) (* height dpr))
    (.setTransform ctx dpr 0 0 dpr 0 0)
    ctx))

(defn canvas-card
  "A card with a canvas animation header.

  Args:
    props (map):
      - :label (string): Title.
      - :description (string): Description text.
      - :route (keyword): Navigation route.
      - :draw-fn (fn [ctx width height timestamp]): Animation function.
      - :id (string): Unique identifier for the card.
  "
  [{:keys [label description route draw-fn id]}]
  (let [canvas-ref (r/atom nil)
        loop-ctrl (r/atom nil)
        resize-observer (r/atom nil)
        dimensions (r/atom {:width 0 :height 0})]
    (r/create-class
     {:display-name (str "canvas-card-" label)

      :component-did-mount
      (fn [_this]
        (when-let [canvas @canvas-ref]
          (let [ctx (.getContext canvas "2d")
                update-size (fn []
                              (let [w (.-offsetWidth canvas)
                                    h (.-offsetHeight canvas)]
                                (reset! dimensions {:width w :height h})
                                (setup-canvas canvas w h)
                                (when-let [{:keys [redraw!]} @loop-ctrl]
                                  (redraw!))))
                observer (js/ResizeObserver. (fn [_] (update-size)))]

            (.observe observer canvas)
            (reset! resize-observer observer)
            (update-size)

            (reset! loop-ctrl
                    (anim-common/start-managed-loop!
                     {:canvas canvas
                      :on-frame (fn [elapsed]
                                  (let [{:keys [width height]} @dimensions]
                                    (when (and (> width 0) (> height 0))
                                      (draw-fn ctx width height elapsed))))})))))

      :component-will-unmount
      (fn []
        (when-let [{:keys [stop!]} @loop-ctrl]
          (stop!))
        (when-let [obs @resize-observer]
          (.disconnect obs)))

      :reagent-render
      (fn []
        [:button {:type "button"
                  :id id
                  :class (str "flex flex-col h-auto w-full text-left overflow-hidden rounded-xl shadow-lg motion-safe:transition-all duration-300 motion-safe:transform motion-safe:hover:scale-[1.01] cursor-pointer border "
                              t/border-subtle " " t/border-hover " " t/bg-card
                              " focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]")
                  :on-click #(rf/dispatch [:bb-web-ds-tools.core/navigate route nil nil])}
         [:div {:class (str "relative w-full h-64 " t/bg-sidebar " border-b " t/border-main)}
          [:canvas {:ref #(reset! canvas-ref %)
                    :aria-hidden "true"
                    :class "w-full h-full block"}]]
         [:div {:class "p-6 flex flex-col justify-center w-full"}
          [:h3 {:class (str "text-2xl font-bold mb-4 " t/text-accent)} label]
          [:p {:class (str "text-base leading-relaxed " t/text-primary " opacity-90")} description]]])})))

(defn animated-icon
  [{:keys [draw-fn class]}]
  (let [canvas-ref (r/atom nil)
        loop-ctrl (r/atom nil)
        resize-observer (r/atom nil)
        dimensions (r/atom {:width 0 :height 0})]
    (r/create-class
     {:display-name "animated-icon"

      :component-did-mount
      (fn [_this]
        (when-let [canvas @canvas-ref]
          (let [ctx (.getContext canvas "2d")
                update-size (fn []
                              (let [w (.-offsetWidth canvas)
                                    h (.-offsetHeight canvas)]
                                (reset! dimensions {:width w :height h})
                                (setup-canvas canvas w h)
                                (when-let [{:keys [redraw!]} @loop-ctrl]
                                  (redraw!))))
                observer (js/ResizeObserver. (fn [_] (update-size)))]

            (.observe observer canvas)
            (reset! resize-observer observer)
            (update-size)

            (reset! loop-ctrl
                    (anim-common/start-managed-loop!
                     {:canvas canvas
                      :on-frame (fn [elapsed]
                                  (let [{:keys [width height]} @dimensions]
                                    (when (and (> width 0) (> height 0))
                                      (draw-fn ctx width height elapsed))))})))))

      :component-will-unmount
      (fn []
        (when-let [{:keys [stop!]} @loop-ctrl]
          (stop!))
        (when-let [obs @resize-observer]
          (.disconnect obs)))

      :reagent-render
      (fn []
        [:canvas {:ref #(reset! canvas-ref %)
                  :aria-hidden "true"
                  :class (or class "w-16 h-16 mb-4")}])})))
