(ns bb-web-ds-tools.runtime.sci
  (:require [bb-web-ds-tools.utils.worker :as worker]
            [bb-web-ds-tools.views.datasets :as datasets]
            [portal.web :as p]
            [sci.core :as sci]
            [clojure.tools.reader :as tr]
            [clojure.tools.reader.reader-types :as rt]
            [re-frame.core :as rf]))

(defonce sci-worker (atom nil))
(defonce ^:private datasets-watch-ref (atom nil))

(defn- handle-system-message
  "Handles system-level SCI worker messages (:dispatch, :patch-datasets).
   Returns true if handled."
  [{:keys [type event patch removed]}]
  (case (keyword type)
    :dispatch       (do (rf/dispatch event) true)
    :patch-datasets (do (rf/dispatch [::datasets/patch-datasets patch removed]) true)
    false))

(defn- compose-handler [on-message]
  (fn [msg]
    (when-not (handle-system-message msg)
      (if on-message
        (on-message msg)
        (js/console.warn "Unknown worker msg:" msg)))))

(defn sync-datasets!
  "Subscribes to datasets changes and sends them to the worker."
  []
  (let [datasets-sub (rf/subscribe [::datasets/items])]
    (reset! datasets-watch-ref datasets-sub)
    (add-watch datasets-sub :sci-worker-sync
               (fn [_ _ _ new-val]
                 (when @sci-worker
                   (worker/post-message @sci-worker {:type "update-datasets" :datasets new-val}))))
    (when @sci-worker
      (worker/post-message @sci-worker {:type "update-datasets" :datasets @datasets-sub}))))

(defn init!
  "Initializes the SCI worker if it hasn't been initialized yet, or updates its
   composed message handler without dropping system messages."
  [& [on-message]]
  (let [handler (compose-handler on-message)]
    (if-not @sci-worker
      (do
        (reset! sci-worker (worker/create-worker "js/compiled/sci-worker.js" handler))
        (sync-datasets!))
      (when on-message
        (worker/set-handler @sci-worker handler)))))

(defn terminate!
  "Removes the datasets watch and terminates the active SCI worker."
  []
  (when-let [sub @datasets-watch-ref]
    (remove-watch sub :sci-worker-sync)
    (reset! datasets-watch-ref nil))
  (when-let [w @sci-worker]
    (worker/terminate w)
    (reset! sci-worker nil)))

(defn eval-in-worker
  "Evaluates Clojure code in the SCI worker.

  Args:
    code (string): The Clojure source code to evaluate.

  Returns:
    nil: Posts a message to the worker."
  [code]
  (init!)
  (worker/post-message @sci-worker {:type "eval" :code code}))

;; Main thread SCI context
(def sci-ctx
  (sci/init {:namespaces
             {'clojure.core {'println (fn [& args]
                                        (p/submit {:type :stdout
                                                   :text (apply str (interpose " " args))}))}
              're-frame.core {'dispatch rf/dispatch
                              'subscribe (fn [_]
                                           (p/submit {:type :stderr
                                                      :text "rf/subscribe is not supported in SCI main thread yet."})
                                           (atom nil))}}}))

(defn eval-in-main
  "Evaluates Clojure code in the main thread using SCI.

  Args:
    code (string): The Clojure source code to evaluate.

  Returns:
    vector: A vector of results or error maps from evaluating the forms."
  [code]
  (let [rdr (rt/string-push-back-reader code)]
    (try
      (loop [acc []]
        (let [form (try (tr/read rdr false :eof)
                        (catch :default e {:error (str "Read Error: " e)}))]
          (if (= form :eof)
            acc
            (if (and (map? form) (:error form))
              (do
                (p/submit {:type :error :text (:error form)})
                (recur (conj acc form)))
              (let [res (try (sci/eval-form sci-ctx form)
                             (catch :default e {:error (str "Eval Error: " e)}))]
                (p/submit {:type :result :value (str res)})
                (recur (conj acc res)))))))
      (catch :default e
        (p/submit {:type :error :text (str e)})))))
