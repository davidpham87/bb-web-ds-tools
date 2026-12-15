(ns bb-web-ds-tools.workers.pyodide
  (:require
   [cognitect.transit :as t]))

(defonce pyodide-instance (atom nil))
(defonce ^:private load-promise (atom nil))

(def ^:private transit-writer (t/writer :json))
(def ^:private transit-reader (t/reader :json))

(defn post-msg
  "Posts a message back to the main thread.

  Args:
    msg (map): The message to send.

  Returns:
    nil."
  [msg]
  (try
    (js/postMessage (t/write transit-writer msg))
    (catch :default e
      (js/console.error "Worker postMessage failed:" e)
      (try
        (js/postMessage (t/write transit-writer {:type :error :text (str "Worker Communication Error: " (.-message e))}))
        (catch :default _
          (js/console.error "Fatal: Could not send error message."))))))

(defn- pyproxy->clj
  "Converts a Pyodide PyProxy to Clojure data and frees its WASM heap reference."
  [^js res]
  (cond
    (and res (.-toJs res))
    (try
      (js->clj (.toJs res #js {"create_pyproxies" false}))
      (finally
        (when (.-destroy res)
          (.destroy res))))

    (nil? res) "None"
    :else res))

(defn run-code
  "Runs Python code using Pyodide, preserving method receiver and destroying PyProxy results."
  [code]
  (if-let [^js py @pyodide-instance]
    (-> (.runPythonAsync py code)
        (.then
         (fn [res]
           (post-msg {:type :result :value (pyproxy->clj res)})))
        (.catch
         (fn [err]
           (.log js/console err)
           (post-msg {:type :error :text (str err)}))))
    (post-msg {:type :error :text "Pyodide not loaded"})))

(def datasets-target (js-obj))

(defn update-datasets
  "Updates the shared datasets object.

  Args:
    new-datasets (map): The new datasets map."
  [new-datasets]
  (doseq [k (js/Object.keys datasets-target)]
    (js/Reflect.deleteProperty datasets-target k))
  (doseq [[k v] new-datasets]
    (js/Reflect.set datasets-target k (clj->js v))))

(defn create-datasets-proxy
  "Creates a JavaScript Proxy object to intercept dataset modifications in Python.

  Returns:
    js/Proxy: A proxy that syncs changes back to the main thread."
  []
  (js/Proxy. datasets-target
             (clj->js {:set (fn [obj prop ^js value receiver]
                              (let [js-val (if (and value (.-toJs value))
                                             (try
                                               (.toJs value #js {"create_pyproxies" false})
                                               (finally
                                                 (when (.-destroy value)
                                                   (.destroy value))))
                                             value)]
                                (js/Reflect.set obj prop js-val receiver)
                                (post-msg {:type :dataset-update :key prop :value (js->clj js-val :keywordize-keys true)})
                                true))
                       :deleteProperty (fn [obj prop]
                                         (js/Reflect.deleteProperty obj prop)
                                         (post-msg {:type :dataset-delete :key prop})
                                         true)})))

(defn load-runtime
  "Loads the Pyodide runtime and awaits micropip before signaling :ready,
   deduplicating concurrent :load requests."
  []
  (cond
    @pyodide-instance (do (post-msg {:type :ready}) nil)
    @load-promise     @load-promise
    :else
    (try
      (js/importScripts "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.js")
      (let [p (-> (js/loadPyodide
                   (clj->js {:indexURL "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/"
                             :stdout (fn [text] (post-msg {:type :stdout :text (str text)}))
                             :stderr (fn [text] (post-msg {:type :error :text (str text)}))}))
                  (.then (fn [^js p]
                           (reset! pyodide-instance p)
                           (.registerJsModule p "datasets" (clj->js {:datasets (create-datasets-proxy)}))
                           (.loadPackage p "micropip")))
                  (.then (fn [_] (post-msg {:type :ready})))
                  (.catch (fn [e]
                            (reset! load-promise nil)
                            (post-msg {:type :error :text (str "Load Error: " e)}))))]
        (reset! load-promise p)
        p)
      (catch :default e
        (reset! load-promise nil)
        (post-msg {:type :error :text (str "Import Error: " e)})))))

(defn init
  "Initializes the worker listener."
  []
  (js/self.addEventListener
   "message"
   (fn [e]
     (let [data (t/read transit-reader (.-data e))
           {:keys [type code datasets]} data]
       (case (keyword type)
         :load (load-runtime)
         :run (run-code code)
         :update-datasets (update-datasets datasets)
         (js/console.warn "Unknown message type:" type))))))
