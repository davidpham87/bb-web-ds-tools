(ns bb-web-ds-tools.utils.worker
  "Transit JSON codec + compatibility facade over cljs-worker."
  (:require [cljs-worker.browser :as wb]
            [clojure.core.async :as a]
            [cognitect.transit :as t]))

(def ^:private shared-reader (t/reader :json))
(def ^:private shared-writer (t/writer :json))

(def transit-codec
  "Shared Transit JSON codec reusing single reader/writer instances."
  {:encode #(t/write shared-writer %)
   :decode #(t/read shared-reader %)})

(defn- make-event-router
  [handler-atom out-chan-atom]
  (fn [msg]
    (let [norm (if (= :worker/decode-error (:msg/op msg))
                 {:type :error
                  :text (str "Worker decode error: "
                             (get-in msg [:msg/error :error/message]))}
                 msg)]
      (if-let [cb @handler-atom]
        (cb norm)
        (when-let [ch @out-chan-atom]
          (a/put! ch norm))))))

(defn create-worker
  "Creates a Web Worker via cljs-worker with Transit JSON codec.

   If on-message is provided, it receives each decoded message. Otherwise
   returns :out-chan backed by a sliding-buffer of 256 messages."
  ([url]
   (create-worker url nil))
  ([url on-message]
   (let [handler-atom  (atom on-message)
         out-chan      (when-not on-message (a/chan (a/sliding-buffer 256)))
         out-chan-atom (atom out-chan)
         on-ev         (make-event-router handler-atom out-chan-atom)
         handle        (wb/spawn-worker!
                        {:worker/source   {:source/type :url :source/url url}
                         :worker/codec    transit-codec
                         :worker/on-event on-ev
                         :worker/on-status
                         (fn [st err]
                           (when (= st :error)
                             (on-ev {:type :error
                                     :text (str "Worker Error: "
                                                (:error/message err))})))})]
     (cond-> {:worker        (:worker/instance handle)
              :handle        handle
              :handler-atom  handler-atom
              :out-chan-atom out-chan-atom}
       out-chan (assoc :out-chan out-chan)))))

(defn set-handler
  "Updates the message handler for an existing worker without mutating DOM."
  [{:keys [handler-atom out-chan-atom]} on-message]
  (when-let [ch @out-chan-atom]
    (reset! out-chan-atom nil)
    (a/close! ch))
  (reset! handler-atom on-message))

(defn post-message
  "Sends a Transit-encoded message (supporting Transferables) to the worker."
  [{:keys [worker handle]} message]
  (let [target (or worker (:worker/instance handle))]
    (wb/post-frame! target transit-codec message)))

(defn terminate
  "Terminates the worker and closes its event channel if open."
  [{:keys [handle out-chan-atom]}]
  (when-let [ch @out-chan-atom]
    (reset! out-chan-atom nil)
    (a/close! ch))
  (when handle
    (wb/terminate! handle)))
