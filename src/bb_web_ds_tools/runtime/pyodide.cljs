(ns bb-web-ds-tools.runtime.pyodide
  (:require [bb-web-ds-tools.utils.worker :as worker]
            [portal.web :as p]
            [re-frame.core :as rf]
            [goog.object :as gobj]))

(defonce pyodide-worker (atom nil))
(defonce main-pyodide (atom nil))
(defonce main-loading (atom false))

(def pyodide-cdn-base
  "CDN base URL for Pyodide ES module runtime."
  "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/")

(def ^:private pyodide-esm-worker-source
  "ES Module Web Worker source for Pyodide v314.0.8 (classic workers are rejected by Pyodide 314+)."
  (str
   "const PYODIDE_BASE = " (js/JSON.stringify pyodide-cdn-base) ";\n"
   "let pyodideInstance = null;\n"
   "let loadPromise = null;\n"
   "const datasetsTarget = Object.create(null);\n"
   "\n"
   "function toPlainJs(val) {\n"
   "  if (val && typeof val.toJs === 'function') {\n"
   "    try {\n"
   "      return val.toJs({ create_pyproxies: false, dict_converter: Object.fromEntries });\n"
   "    } finally {\n"
   "      if (typeof val.destroy === 'function') val.destroy();\n"
   "    }\n"
   "  }\n"
   "  return (val === null || val === undefined) ? 'None' : val;\n"
   "}\n"
   "\n"
   "function createDatasetsProxy() {\n"
   "  return new Proxy(datasetsTarget, {\n"
   "    set(obj, prop, value, receiver) {\n"
   "      const jsVal = (value && typeof value.toJs === 'function') ? toPlainJs(value) : value;\n"
   "      Reflect.set(obj, prop, jsVal, receiver);\n"
   "      self.postMessage({ type: 'dataset-update', key: prop, value: jsVal });\n"
   "      return true;\n"
   "    },\n"
   "    deleteProperty(obj, prop) {\n"
   "      Reflect.deleteProperty(obj, prop);\n"
   "      self.postMessage({ type: 'dataset-delete', key: prop });\n"
   "      return true;\n"
   "    }\n"
   "  });\n"
   "}\n"
   "\n"
   "function updateDatasets(newDatasets) {\n"
   "  for (const k of Object.keys(datasetsTarget)) {\n"
   "    Reflect.deleteProperty(datasetsTarget, k);\n"
   "  }\n"
   "  if (newDatasets && typeof newDatasets === 'object') {\n"
   "    for (const [k, v] of Object.entries(newDatasets)) {\n"
   "      Reflect.set(datasetsTarget, k, v);\n"
   "    }\n"
   "  }\n"
   "}\n"
   "\n"
   "async function loadRuntime() {\n"
   "  if (pyodideInstance) {\n"
   "    self.postMessage({ type: 'ready' });\n"
   "    return;\n"
   "  }\n"
   "  if (loadPromise) return loadPromise;\n"
   "  loadPromise = (async () => {\n"
   "    try {\n"
   "      const { loadPyodide } = await import(PYODIDE_BASE + 'pyodide.mjs');\n"
   "      const py = await loadPyodide({\n"
   "        indexURL: PYODIDE_BASE,\n"
   "        stdout: (text) => self.postMessage({ type: 'stdout', text: String(text) }),\n"
   "        stderr: (text) => self.postMessage({ type: 'error', text: String(text) })\n"
   "      });\n"
   "      pyodideInstance = py;\n"
   "      py.registerJsModule('datasets', { datasets: createDatasetsProxy() });\n"
   "      await py.loadPackage('micropip');\n"
   "      self.postMessage({ type: 'ready' });\n"
   "    } catch (e) {\n"
   "      loadPromise = null;\n"
   "      self.postMessage({ type: 'error', text: 'Load Error: ' + String(e) });\n"
   "    }\n"
   "  })();\n"
   "  return loadPromise;\n"
   "}\n"
   "\n"
   "async function runCode(code) {\n"
   "  if (!pyodideInstance && loadPromise) await loadPromise;\n"
   "  if (!pyodideInstance) {\n"
   "    self.postMessage({ type: 'error', text: 'Pyodide not loaded' });\n"
   "    return;\n"
   "  }\n"
   "  try {\n"
   "    const res = await pyodideInstance.runPythonAsync(code);\n"
   "    self.postMessage({ type: 'result', value: toPlainJs(res) });\n"
   "  } catch (err) {\n"
   "    console.error(err);\n"
   "    self.postMessage({ type: 'error', text: String(err) });\n"
   "  }\n"
   "}\n"
   "\n"
   "self.addEventListener('message', (e) => {\n"
   "  const data = e.data || {};\n"
   "  switch (data.type) {\n"
   "    case 'load': loadRuntime(); break;\n"
   "    case 'run': runCode(data.code); break;\n"
   "    case 'update-datasets': updateDatasets(data.datasets); break;\n"
   "    default: console.warn('Unknown message type:', data.type);\n"
   "  }\n"
   "});\n"))

(defn- default-on-message
  "Default handler for messages from the Pyodide worker.

  Args:
    msg (map): The message map.

  Returns:
    nil: Side-effects (logging)."
  [msg]
  (let [{:keys [type text]} msg]
    (case (keyword type)
      :ready (js/console.log "Pyodide worker ready")
      :error (js/console.error "Pyodide worker error" text)
      (js/console.warn "Unknown worker msg:" msg))))

(defn- revoke-worker-blob!
  "Revokes and clears the Blob URL stored on `pyodide-worker`."
  []
  (when-let [url (:blob-url @pyodide-worker)]
    (swap! pyodide-worker dissoc :blob-url)
    (try (js/URL.revokeObjectURL url) (catch :default _ nil))))

(defn- wire-esm-handlers!
  "Binds message and error handlers onto an ES Module worker wrapper."
  [^js worker on-message]
  (let [cb (or on-message default-on-message)]
    (set! (.-onmessage worker)
          (fn [^js e]
            (let [msg (-> (js->clj (.-data e) :keywordize-keys true)
                          (update :type keyword))]
              (when (#{:ready :error} (:type msg))
                (revoke-worker-blob!))
              (cb msg))))
    (set! (.-onerror worker)
          (fn [^js e]
            (revoke-worker-blob!)
            (cb {:type :error
                 :text (str "Worker Error: " (or (.-message e) (str e)))})))))

(defn create-esm-worker
  "Creates an ES Module Web Worker from `pyodide-esm-worker-source`."
  [on-message]
  (let [blob     (js/Blob. #js [pyodide-esm-worker-source] #js {:type "application/javascript"})
        blob-url (js/URL.createObjectURL blob)
        worker   (js/Worker. blob-url #js {:type "module"})]
    (wire-esm-handlers! worker on-message)
    {:worker worker :blob-url blob-url :esm? true}))

(defn set-esm-handler!
  "Updates the message handler for an ES Module or standard worker."
  [w on-message]
  (if (:esm? w)
    (wire-esm-handlers! (:worker w) on-message)
    (worker/set-handler w on-message)))

(defn post-worker-msg!
  "Posts a message map to either an ES Module worker (structured clone) or classic worker (Transit)."
  [w msg]
  (if (:esm? w)
    (.postMessage ^js (:worker w) (clj->js msg))
    (worker/post-message w msg)))

(defn init-worker!
  "Initializes the Pyodide worker as an ES Module Web Worker."
  [& [on-message]]
  (if-not @pyodide-worker
    (reset! pyodide-worker (create-esm-worker (or on-message default-on-message)))
    (when on-message
      (set-esm-handler! @pyodide-worker on-message))))

(defn terminate-worker!
  "Terminates the active Pyodide worker and revokes its Blob URL."
  []
  (when-let [w @pyodide-worker]
    (revoke-worker-blob!)
    (if (:esm? w)
      (when-let [^js worker (:worker w)]
        (.terminate worker))
      (worker/terminate w))
    (reset! pyodide-worker nil)))

(defn load-runtime-worker
  "Loads the Pyodide runtime inside the worker.

  Returns:
    nil: Posts a load message to the worker."
  [& [on-message]]
  (init-worker! on-message)
  (post-worker-msg! @pyodide-worker {:type "load"}))

(defn eval-in-worker
  "Evaluates Python code in the Pyodide worker.

  Args:
    code (string): The Python code to evaluate.

  Returns:
    nil: Posts a run message to the worker."
  [code]
  (init-worker!)
  (post-worker-msg! @pyodide-worker {:type "run" :code code}))

(defn sync-datasets
  "Syncs datasets to the Pyodide worker.

  Args:
    datasets (map): The datasets map.

  Returns:
    nil: Posts a message."
  [datasets]
  (init-worker!)
  (post-worker-msg! @pyodide-worker {:type "update-datasets" :datasets datasets}))

(defn- load-script
  "Dynamically loads a script tag into the document, deduplicating existing tags."
  [src onload onerror]
  (if-let [^js existing (js/document.querySelector
                         (str "script[src=" (js/JSON.stringify src) "]"))]
    (if (gobj/get existing "data-loaded")
      (onload)
      (do
        (.addEventListener existing "load" onload #js {:once true})
        (.addEventListener existing "error" onerror #js {:once true})))
    (let [script (js/document.createElement "script")]
      (set! (.-src script) src)
      (set! (.-onload script) (fn [_]
                                (gobj/set script "data-loaded" true)
                                (onload)))
      (set! (.-onerror script) onerror)
      (js/document.body.appendChild script))))

(defn- boot-main-pyodide!
  "Instantiates main-thread Pyodide after the script tag has loaded."
  [index-url on-ready on-error]
  (-> (js/loadPyodide
       (clj->js {:indexURL index-url
                 :stdout (fn [text] (p/submit {:type :stdout :text text}))
                 :stderr (fn [text] (p/submit {:type :stderr :text text}))}))
      (.then (fn [py]
               (reset! main-pyodide py)
               (reset! main-loading false)
               (on-ready)))
      (.catch (fn [e]
                (reset! main-loading false)
                (on-error (str "Load Error: " e))))))

(defn load-runtime-main
  "Loads the Pyodide runtime in the main thread."
  [on-ready on-error]
  (cond
    @main-pyodide (on-ready)
    @main-loading (js/console.warn "Pyodide is already loading...")
    :else
    (do
      (reset! main-loading true)
      (let [url "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.js"
            index-url "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/"]
        (load-script url
                     #(boot-main-pyodide! index-url on-ready on-error)
                     (fn [e]
                       (reset! main-loading false)
                       (on-error (str "Script Load Error: " e))))))))

(defn- pyproxy->clj
  "Converts a Pyodide PyProxy to plain CLJS data and destroys it in finally."
  [res]
  (if (and res (fn? (gobj/get res "toJs")))
    (try
      (js->clj (js-invoke res "toJs"
                          #js {:create_pyproxies false
                               :dict_converter js/Object.fromEntries})
               :keywordize-keys true)
      (finally
        (when (fn? (gobj/get res "destroy"))
          (js-invoke res "destroy"))))
    res))

(defn eval-in-main
  "Evaluates Python code in the main thread using Pyodide."
  [code]
  (if-let [py @main-pyodide]
    (-> (js-invoke py "runPythonAsync" code)
        (.then (fn [res] (p/submit {:type :result :value (pyproxy->clj res)})))
        (.catch (fn [err] (p/submit {:type :error :text (str err)}))))
    (p/submit {:type :error :text "Pyodide not loaded"})))
