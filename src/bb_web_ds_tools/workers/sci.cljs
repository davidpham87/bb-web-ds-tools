(ns bb-web-ds-tools.workers.sci
  (:require
   [clojure.edn :as edn]
   [clojure.set :as set]
   [clojure.string :as str]
   [clojure.tools.reader :as tr]
   [clojure.tools.reader.reader-types :as rt]
   [cognitect.transit :as t]
   [sci.core :as sci]))

(def datasets-atom (atom {}))
(def datasets-sci-var (sci/new-var 'datasets datasets-atom))
(def ^:dynamic *suppress-sync* false)

(def ^:private transit-writer (t/writer :json {:transform t/write-meta}))
(def ^:private transit-reader (t/reader :json))

(defn post-msg
  "Posts a message back to the main thread.

  Args:
    msg (map): The message to send.

  Returns:
    nil."
  [msg]
  (js/postMessage (t/write transit-writer (if (seq msg) msg "nil"))))

(add-watch datasets-atom :sync-main
           (fn [_ _ old-state new-state]
             (when-not *suppress-sync*
               (let [patch   (reduce-kv (fn [acc k v]
                                          (if (not= (get old-state k ::missing) v)
                                            (assoc acc k v)
                                            acc))
                                        {}
                                        new-state)
                     removed (into [] (remove #(contains? new-state %)) (keys old-state))]
                 (when (or (seq patch) (seq removed))
                   (post-msg (cond-> {:type :patch-datasets :patch patch}
                               (seq removed) (assoc :removed removed))))))))

(def sci-ctx
  (sci/init {:namespaces
             {'clojure.core {'println (fn [& args]
                                        (post-msg {:type :stdout
                                                   :text (apply str (interpose " " args))}))}
              're-frame.core {'dispatch (fn [event]
                                          (post-msg {:type :dispatch
                                                     :event event}))
                              'subscribe (fn [_]
                                           (post-msg {:type :stderr
                                                      :text "rf/subscribe is not supported in the worker."}))}
              'user {'datasets datasets-sci-var}}}))

;; Initialize aliases
(sci/eval-string* sci-ctx "(require '[clojure.string :as str] '[clojure.set :as set] '[clojure.edn :as edn])")

(defn prepare-for-transport
  "Prepares a value for transport via Transit/postMessage by converting non-serializable types to strings.

  Args:
    val (any): The value to prepare.

  Returns:
    any: The safe value."
  [val]
  (cond
    (nil? val) val
    (number? val) val
    (string? val) val
    (boolean? val) val
    (keyword? val) val
    (symbol? val) val
    (uuid? val) val
    (inst? val) val
    (coll? val) val
    :else (str val)))

(defn eval-code
  "Evaluates Clojure code using SCI.

  Args:
    code (string): The code to evaluate.

  Returns:
    nil: Posts messages with results or errors."
  [code]
  (if (seq code)
    (let [rdr (rt/string-push-back-reader code)]
      (try
        (loop [acc []]
          (let [form (try (tr/read rdr false :eof)
                          (catch :default e {:error (str "Read Error: " e)}))]
            (if (= form :eof)
              acc
              (if (and (map? form) (:error form))
                (do
                  (post-msg {:type :error :text (:error form)})
                  (recur (conj acc form)))
                (let [res (try (sci/eval-form sci-ctx form)
                               (catch :default e {:error (str "Eval Error: " e)}))
                      safe-res (if (:error res) res (prepare-for-transport res))]
                  (post-msg {:type :result :value safe-res})
                  (recur (conj acc safe-res)))))))
        (catch :default e
          (post-msg {:type :error :text (str e)}))))
    (post-msg {:type :warning :text "Code is empty"})))

(defn init
  "Initializes the worker listener.

  Returns:
    nil."
  []
  (js/self.addEventListener
   "message"
   (fn [e]
     (let [data (t/read transit-reader (.-data e))
           {:keys [type code datasets]} data]
       (case type
         "eval" (eval-code code)
         "update-datasets" (binding [*suppress-sync* true]
                             (reset! datasets-atom (or datasets {})))
         (js/console.warn "Unknown message type:" type))))))
