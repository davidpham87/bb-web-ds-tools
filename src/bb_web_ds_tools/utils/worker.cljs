(ns bb-web-ds-tools.utils.worker
  (:require [clojure.core.async :as a]
            [cognitect.transit :as t]))

(def ^:private shared-reader (t/reader :json))
(def ^:private shared-writer (t/writer :json))

(defn- dispatch-msg
  [on-message out-chan data]
  (cond
    on-message (on-message data)
    out-chan   (a/put! out-chan data)))

(defn- handle-message [reader on-message out-chan e]
  (try
    (let [data (t/read reader (.-data e))]
      (dispatch-msg on-message out-chan data))
    (catch :default err
      (dispatch-msg on-message out-chan
                    {:type :error :text (str "Worker decode error: " err)}))))

(defn- handle-error [on-message out-chan e]
  (let [err {:type :error :text (str "Worker Error: " (.-message e))}]
    (js/console.error "Worker Error" e)
    (dispatch-msg on-message out-chan err)))

(defn create-worker
  "Creates a web worker from the given URL.
   If on-message is provided, it is called with each message.
   Returns a map with the worker instance and optionally a bounded channel if no callback provided."
  ([url]
   (create-worker url nil))
  ([url on-message]
   (let [worker   (js/Worker. url)
         out-chan (when-not on-message (a/chan (a/sliding-buffer 256)))]
     (set! (.-onmessage worker) #(handle-message shared-reader on-message out-chan %))
     (set! (.-onerror worker) #(handle-error on-message out-chan %))
     (cond-> {:worker worker}
       out-chan (assoc :out-chan out-chan)))))

(defn set-handler
  "Updates the message handler for an existing worker."
  [{:keys [worker out-chan]} on-message]
  (when out-chan
    (a/close! out-chan))
  (set! (.-onmessage worker) #(handle-message shared-reader on-message nil %))
  (set! (.-onerror worker) #(handle-error on-message nil %)))

(defn post-message
  "Sends a message to the worker."
  [{:keys [worker]} message]
  (.postMessage worker (t/write shared-writer message)))

(defn terminate
  "Terminates the worker."
  [{:keys [worker out-chan]}]
  (.terminate worker)
  (when out-chan (a/close! out-chan)))
