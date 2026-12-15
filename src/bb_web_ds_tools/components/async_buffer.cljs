(ns bb-web-ds-tools.components.async-buffer
  (:require [cljs.core.async :as a]))

(defn- safe-flush!
  [on-flush on-error buffer]
  (when (seq buffer)
    (try
      (on-flush buffer)
      (catch :default e
        (if on-error
          (on-error e)
          (js/console.error "async-buffer flush error:" e))))))

(defn- handle-input
  [v buffer timer-ch flush-ch flush-interval-ms max-buffer-size on-flush on-error]
  (if (nil? v)
    (do
      (safe-flush! on-flush on-error buffer)
      (a/close! flush-ch)
      ::stop)
    (let [new-buffer (conj buffer v)]
      (if (and max-buffer-size (>= (count new-buffer) max-buffer-size))
        (do
          (safe-flush! on-flush on-error new-buffer)
          [[] nil])
        [new-buffer (if (and flush-interval-ms (nil? timer-ch))
                      (a/timeout flush-interval-ms)
                      timer-ch)]))))

(defn create
  "Creates a buffered message processor.
   Arguments:
   - `input-chan`: Channel to read messages from.
   - `flush-interval-ms`: (Optional) Interval in ms to auto-flush after first message.
   - `max-buffer-size`: (Optional) Max items before forcing an immediate flush.
   - `on-flush`: Function called with a vector of buffered messages.
   - `on-error`: (Optional) Error handler called if `on-flush` throws."
  [{:keys [input-chan flush-interval-ms max-buffer-size on-flush on-error]}]
  (let [flush-ch (a/chan (a/sliding-buffer 1))]
    (a/go-loop [buffer []
                timer-ch nil]
      (let [ports    (cond-> [input-chan flush-ch] timer-ch (conj timer-ch))
            [v port] (a/alts! ports)]
        (if (= port input-chan)
          (let [res (handle-input v buffer timer-ch flush-ch flush-interval-ms
                                  max-buffer-size on-flush on-error)]
            (when-not (= res ::stop)
              (recur (first res) (second res))))
          (do
            (safe-flush! on-flush on-error buffer)
            (recur [] nil)))))
    (fn [] (a/put! flush-ch :flush))))
