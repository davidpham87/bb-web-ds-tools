(ns bb-web-ds-tools.components.landing.animations.common
  (:require [reagent.core :as r]
            [bb-web-ds-tools.utils.themes :as themes]))

(def zenburn (themes/get-theme :zenburn))

(defonce animations-paused? (r/atom false))

(defn toggle-animations-paused!
  "Toggles the global paused state for landing page canvas animations."
  []
  (swap! animations-paused? not))

(defn prefers-reduced-motion?
  "Returns true when the user prefers reduced motion."
  []
  (boolean
   (and (exists? js/window)
        (.-matchMedia js/window)
        (.-matches (.matchMedia js/window "(prefers-reduced-motion: reduce)")))))

(defn clear [ctx w h]
  (.clearRect ctx 0 0 w h))

(def clear-rect clear)

(defn start-managed-loop!
  "Starts a lifecycle-managed requestAnimationFrame loop for a canvas.

  Automatically:
  - Draws a single static representative frame when prefers-reduced-motion: reduce is active.
  - Pauses/resumes when `animations-paused?` changes.
  - Pauses when `document.hidden` is true (visibilitychange).
  - Pauses when off-screen via `contentvisibilityautostatechange` when supported,
    falling back to `IntersectionObserver` (rootMargin: \"200px\").
  - Optionally throttles frame rate via `:target-fps`.

  Args:
    opts (map):
      - :canvas (HTMLElement): The canvas DOM node.
      - :on-frame (fn [elapsed-ms]): Frame draw callback.
      - :target-fps (number, optional): Maximum frames per second.
      - :static-time (number, optional): Representative timestamp (ms) for static frames (default 1500).

  Returns:
    map: {:stop! (fn []) :redraw! (fn [])}"
  [{:keys [canvas on-frame target-fps static-time]
    :or {static-time 1500}}]
  (let [raf-id (atom nil)
        disposed? (atom false)
        in-view? (atom true)
        tab-visible? (atom (not (and (exists? js/document) (.-hidden js/document))))
        reduced-motion? (atom (prefers-reduced-motion?))
        start-time (atom (js/Date.now))
        paused-elapsed (atom 0)
        last-draw (atom 0)
        min-interval (when target-fps (/ 1000.0 target-fps))
        watch-key (keyword (str "managed-loop-" (random-uuid)))

        cancel-raf! (fn []
                      (when-let [id @raf-id]
                        (js/cancelAnimationFrame id)
                        (reset! raf-id nil)))

        should-run? (fn []
                      (and (not @disposed?)
                           (not @reduced-motion?)
                           (not @animations-paused?)
                           @tab-visible?
                           @in-view?))

        redraw-current! (fn []
                          (when (not @disposed?)
                            (let [t (if @reduced-motion?
                                      static-time
                                      @paused-elapsed)]
                              (on-frame t))))

        tick (fn tick []
               (when (should-run?)
                 (let [now (js/Date.now)
                       elapsed (- now @start-time)]
                   (reset! paused-elapsed elapsed)
                   (when (or (nil? min-interval)
                             (zero? @last-draw)
                             (>= (- now @last-draw) min-interval))
                     (reset! last-draw now)
                     (on-frame elapsed))
                   (reset! raf-id (js/requestAnimationFrame tick)))))

        sync-loop! (fn []
                     (if (should-run?)
                       (when (nil? @raf-id)
                         (reset! start-time (- (js/Date.now) @paused-elapsed))
                         (reset! last-draw 0)
                         (reset! raf-id (js/requestAnimationFrame tick)))
                       (do
                         (cancel-raf!)
                         (when @reduced-motion?
                           (on-frame static-time)))))

        on-visibility (fn []
                        (reset! tab-visible? (not (.-hidden js/document)))
                        (sync-loop!))

        mql (when (and (exists? js/window) (.-matchMedia js/window))
              (.matchMedia js/window "(prefers-reduced-motion: reduce)"))
        on-mql-change (fn [e]
                        (reset! reduced-motion? (boolean (.-matches e)))
                        (sync-loop!))

        cv-supported? (and (exists? js/document)
                           (.-documentElement js/document)
                           (js-in "contentVisibility" (.-style (.-documentElement js/document))))
        cv-target (when (and cv-supported? canvas)
                    (or (.closest canvas "[data-cv-auto]")
                        (.closest canvas "section")))
        on-cv-change (fn [e]
                       (reset! in-view? (not (boolean (.-skipped e))))
                       (sync-loop!))

        io-observer (when (and canvas (not cv-target) (exists? js/IntersectionObserver))
                      (let [obs (js/IntersectionObserver.
                                 (fn [entries]
                                   (when-let [entry (aget entries 0)]
                                     (reset! in-view? (boolean (.-isIntersecting entry)))
                                     (sync-loop!)))
                                 #js {:rootMargin "200px"})]
                        (.observe obs canvas)
                        obs))]

    ;; Watch global pause state
    (add-watch animations-paused? watch-key (fn [_ _ _ _] (sync-loop!)))

    ;; Listen for tab visibility changes
    (when (exists? js/document)
      (.addEventListener js/document "visibilitychange" on-visibility))

    ;; Listen for prefers-reduced-motion changes
    (when (and mql (.-addEventListener mql))
      (.addEventListener mql "change" on-mql-change))

    ;; Listen for content-visibility auto state changes when available
    (when cv-target
      (.addEventListener cv-target "contentvisibilityautostatechange" on-cv-change))

    ;; Initial draw / loop start
    (if @reduced-motion?
      (on-frame static-time)
      (if (should-run?)
        (sync-loop!)
        (on-frame static-time)))

    {:stop! (fn []
              (reset! disposed? true)
              (cancel-raf!)
              (remove-watch animations-paused? watch-key)
              (when (exists? js/document)
                (.removeEventListener js/document "visibilitychange" on-visibility))
              (when (and mql (.-removeEventListener mql))
                (.removeEventListener mql "change" on-mql-change))
              (when cv-target
                (.removeEventListener cv-target "contentvisibilityautostatechange" on-cv-change))
              (when io-observer
                (.disconnect io-observer)))
     :redraw! redraw-current!}))
