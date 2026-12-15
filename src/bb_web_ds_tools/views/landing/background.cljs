(ns bb-web-ds-tools.views.landing.background
  (:require [clojure.string :as str]
            [reagent.core :as r]
            [bb-web-ds-tools.components.landing.animations.common :as anim-common]))

(defn- update-background-colors
  "Updates the color state based on CSS variables."
  [colors]
  (when (and (exists? js/document)
             (exists? js/getComputedStyle)
             (.-body js/document))
    (let [style (js/getComputedStyle js/document.body)
          get-color (fn [k fallback-key]
                      (let [v (.getPropertyValue style k)]
                        (if (empty? v) (get @colors fallback-key) (str/trim v))))]
      (reset! colors {:c1 (get-color "--text-accent" :c1)
                      :c2 (get-color "--text-secondary" :c2)
                      :c3 (get-color "--bg-button-primary" :c3)
                      :c4 (get-color "--text-danger" :c4)}))))

(defn- draw-background-pattern
  "Draws the animated background pattern on the canvas."
  [ctx width height t cols]
  (.clearRect ctx 0 0 width height)

  (set! (.-lineWidth ctx) 2)
  (set! (.-globalAlpha ctx) 0.15)

  (dotimes [i 20]
    (let [seed (+ t (* i 0.1))
          scale (+ 100 (* 50 (Math/sin seed)))]
      (.beginPath ctx)
      (set! (.-strokeStyle ctx)
            (case (mod i 4)
              0 (:c1 cols)
              1 (:c2 cols)
              2 (:c3 cols)
              3 (:c4 cols)))

      (dotimes [j 100]
        (let [angle (+ (* j 0.1) seed)
              r (+ scale (* scale 0.5 (Math/cos (* angle 3))))
              x (+ (/ width 2) (* r (Math/cos angle)))
              y (+ (/ height 2) (* r (Math/sin angle)))]
          (if (zero? j)
            (.moveTo ctx x y)
            (.lineTo ctx x y))))
      (.closePath ctx)
      (.stroke ctx)))

  (set! (.-globalAlpha ctx) 0.05)
  (dotimes [i 5]
    (let [wave-t (+ t (* i 1.5))
          y-offset (+ (/ height 2) (* 200 (Math/sin wave-t)))]
      (set! (.-fillStyle ctx) (case (mod i 3) 0 (:c1 cols) 1 (:c2 cols) 2 (:c3 cols)))
      (.beginPath ctx)
      (.moveTo ctx 0 height)
      (doseq [x (range 0 width 20)]
        (let [y (+ y-offset (* 100 (Math/sin (+ wave-t (* x 0.005)))))]
          (.lineTo ctx x y)))
      (.lineTo ctx width height)
      (.fill ctx))))

(defn background-canvas
  "Renders an animated background canvas."
  []
  (let [canvas-ref (atom nil)
        loop-ctrl (atom nil)
        resize-observer (atom nil)
        mutation-observer (atom nil)
        dimensions (atom {:width 0 :height 0})
        colors (atom {:c1 "#8cd0d3" :c2 "#dfaf8f" :c3 "#9fc59f" :c4 "#cc9393"})]

    (r/create-class
     {:display-name "background-canvas"

      :component-did-mount
      (fn [_this]
        (when-let [canvas @canvas-ref]
          (when (and (exists? js/window) (exists? js/document))
            (let [ctx (.getContext canvas "2d")
                  update-size (fn []
                                (let [w (.-innerWidth js/window)
                                      h (.-innerHeight js/window)
                                      dpr (min (or (.-devicePixelRatio js/window) 1) 2)]
                                  (reset! dimensions {:width w :height h})
                                  (set! (.-width canvas) (* w dpr))
                                  (set! (.-height canvas) (* h dpr))
                                  (.setTransform ctx dpr 0 0 dpr 0 0)
                                  (when-let [{:keys [redraw!]} @loop-ctrl]
                                    (redraw!))))]
              (when (and (exists? js/ResizeObserver) (.-body js/document))
                (let [observer (js/ResizeObserver. (fn [_] (update-size)))]
                  (.observe observer (.-body js/document))
                  (reset! resize-observer observer)))
              (when (and (exists? js/MutationObserver) (.-documentElement js/document))
                (let [theme-obs (js/MutationObserver.
                                 (fn [_]
                                   (update-background-colors colors)
                                   (when-let [{:keys [redraw!]} @loop-ctrl]
                                     (redraw!))))]
                  (.observe theme-obs
                            (.-documentElement js/document)
                            #js {:attributes true
                                 :attributeFilter #js ["style"]})
                  (reset! mutation-observer theme-obs)))
              (update-size)
              (update-background-colors colors)

              (reset! loop-ctrl
                      (anim-common/start-managed-loop!
                       {:canvas canvas
                        :target-fps 30
                        :static-time 5000
                        :on-frame (fn [elapsed]
                                    (let [{:keys [width height]} @dimensions
                                          t (* elapsed 0.0002)
                                          cols @colors]
                                      (when (and (> width 0) (> height 0))
                                        (draw-background-pattern ctx width height t cols))))}))))))

      :component-will-unmount
      (fn []
        (when-let [{:keys [stop!]} @loop-ctrl]
          (stop!))
        (when-let [obs @resize-observer]
          (.disconnect obs))
        (when-let [m-obs @mutation-observer]
          (.disconnect m-obs)))

      :reagent-render
      (fn []
        [:canvas {:ref #(reset! canvas-ref %)
                  :aria-hidden "true"
                  :class "fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-40"}])})))
