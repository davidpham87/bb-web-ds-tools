(ns bb-web-ds-tools.llm.model-storage
  "Origin Private File System (OPFS) cache & chunked streaming weight downloader
   plus File/ReadableStreamDefaultReader adapters for MediaPipe GenAI."
  (:require [clojure.string :as str]))

(def opfs-dir-name
  "OPFS subdirectory storing cached LLM weight bundles."
  "bb-gemma-models")

(defn opfs-supported?
  "Returns true when Origin Private File System (`navigator.storage.getDirectory`)
   is available in the current runtime."
  []
  (boolean
   (and (exists? js/navigator)
        (some? (.-storage js/navigator))
        (fn? (.. js/navigator -storage -getDirectory)))))

(defn sanitize-filename
  "Normalizes a model filename to a safe single-segment filename."
  [filename]
  (let [cleaned (-> (or filename "")
                    str
                    str/trim
                    (str/split #"[/\\]")
                    last
                    (str/replace #"[^a-zA-Z0-9._-]+" "_"))]
    (if (or (str/blank? cleaned) (= "." cleaned) (= ".." cleaned))
      "model.task"
      cleaned)))

(defn filename-from-url
  "Extracts a clean model filename from a download URL."
  [url]
  (if (or (not (string? url)) (str/blank? url))
    "model.task"
    (let [without-query (-> url str/trim (str/split #"[?#]") first)
          base          (last (str/split without-query #"/"))]
      (sanitize-filename base))))

(defn format-bytes
  "Formats byte counts into a human-readable string."
  [bytes]
  (let [b (double (or bytes 0))]
    (cond
      (>= b (* 1024 1024 1024)) (str (.toFixed (/ b (* 1024 1024 1024)) 2) " GB")
      (>= b (* 1024 1024))      (str (.toFixed (/ b (* 1024 1024)) 1) " MB")
      (>= b 1024)               (str (.toFixed (/ b 1024) 1) " KB")
      :else                     (str (js/Math.round b) " B"))))

(defn create-abort-controller
  "Creates a new `AbortController` if supported by the JS runtime."
  []
  (when (exists? js/AbortController)
    (js/AbortController.)))

(defn- get-models-dir
  "Returns a Promise resolving to the OPFS `bb-gemma-models` directory handle."
  ([] (get-models-dir true))
  ([create?]
   (if-not (opfs-supported?)
     (js/Promise.reject
      (js/Error. "Origin Private File System (OPFS) is not supported in this browser."))
     (-> (.. js/navigator -storage (getDirectory))
         (.then (fn [^js root]
                  (.getDirectoryHandle root opfs-dir-name #js {:create (boolean create?)})))))))

(defn- classify-error
  "Produces a clear, user-friendly error message from OPFS or fetch failures."
  [err]
  (let [err-name (when (object? err) (.-name err))
        err-msg  (if (object? err) (or (.-message err) (str err)) (str err))]
    (cond
      (= "AbortError" err-name)
      "Download cancelled."

      (or (= "QuotaExceededError" err-name)
          (re-find #"(?i)quota" (str err-msg)))
      "OPFS storage quota exceeded. Delete cached models or free disk space and try again."

      (= "NotAllowedError" err-name)
      "Storage permission denied for OPFS."

      (= "NotFoundError" err-name)
      "Cached model file not found in OPFS."

      :else
      (str err-msg))))

(def ^:private part-suffix ".part")
(def ^:private manifest-suffix ".manifest.json")

(defn- internal-artifact?
  "Returns true for staging `.part` or `.manifest.json` files."
  [filename]
  (or (str/ends-with? (str filename) part-suffix)
      (str/ends-with? (str filename) manifest-suffix)))

(defn list-cached-models
  "Lists completed cached model files in OPFS `bb-gemma-models`, ignoring `.part`
   and `.manifest.json` staging/metadata files.
   Returns a Promise resolving to a sorted vector of
   `{:name string :size-bytes number :last-modified number}`."
  []
  (if-not (opfs-supported?)
    (js/Promise.resolve [])
    (-> (get-models-dir true)
        (.then (fn [^js dir]
                 (let [iter (.values dir)
                       pending (atom [])]
                   (letfn [(collect []
                             (-> (.next iter)
                                 (.then (fn [^js step]
                                          (if (.-done step)
                                            (js/Promise.all (clj->js @pending))
                                            (let [^js handle (.-value step)
                                                  fname (when handle (.-name handle))]
                                              (when (and handle
                                                         (= "file" (.-kind handle))
                                                         (not (internal-artifact? fname)))
                                                (swap! pending conj
                                                       (-> (.getFile handle)
                                                           (.then (fn [^js f]
                                                                    {:name          fname
                                                                     :size-bytes    (.-size f)
                                                                     :last-modified (.-lastModified f)}))
                                                           (.catch (fn [_]
                                                                     {:name          fname
                                                                      :size-bytes    0
                                                                      :last-modified 0})))))
                                              (collect)))))))]
                     (collect)))))
        (.then (fn [items]
                 (->> (array-seq items)
                      (sort-by :name)
                      vec))))))

(defn delete-cached-model
  "Deletes a cached model file (and any `.part`/`.manifest.json` artifacts)
   from OPFS `bb-gemma-models`. Returns a Promise resolving to `{:ok? true :filename ...}`."
  [filename]
  (let [clean (sanitize-filename filename)]
    (-> (get-models-dir true)
        (.then (fn [^js dir]
                 (-> (.removeEntry dir clean)
                     (.then (fn [_]
                              (js/Promise.all
                               #js [(-> (.removeEntry dir (str clean part-suffix)) (.catch (fn [_] nil)))
                                    (-> (.removeEntry dir (str clean manifest-suffix)) (.catch (fn [_] nil)))]))))))
        (.then (fn [_]
                 {:ok? true :filename clean})))))

(defn open-model-reader
  "Opens an OPFS cached model file as a `ReadableStreamDefaultReader`
   compatible directly with MediaPipe `baseOptions.modelAssetBuffer`."
  [filename]
  (let [clean (sanitize-filename filename)]
    (-> (get-models-dir false)
        (.then (fn [^js dir]
                 (.getFileHandle dir clean)))
        (.then (fn [^js handle]
                 (.getFile handle)))
        (.then (fn [^js file]
                 (.getReader (.stream file)))))))

(defn open-local-file-reader
  "Returns a `ReadableStreamDefaultReader` for a browser `File` or `Blob`
   (e.g. from `<input type=\"file\">`), compatible with MediaPipe
   `baseOptions.modelAssetBuffer`."
  [^js js-file]
  (when (and js-file (fn? (.-stream js-file)))
    (.getReader (.stream js-file))))

(defn- compute-progress [loaded-bytes total-bytes start-ms]
  (let [elapsed-s (max 0.001 (/ (- (.now js/Date) start-ms) 1000.0))
        speed-bps (js/Math.round (/ loaded-bytes elapsed-s))
        percent   (when (and total-bytes (pos? total-bytes))
                    (min 100 (js/Math.round (* 100.0 (/ loaded-bytes total-bytes)))))]
    {:loaded-bytes loaded-bytes
     :total-bytes  total-bytes
     :percent      (or percent 0)
     :speed-bps    speed-bps}))

(defn- promote-part-file!
  "Atomically moves `part-handle` to `clean-name`, falling back to streaming
   copy + `.part` removal when `FileSystemFileHandle.move()` is unavailable."
  [^js dir ^js part-handle part-name clean-name]
  (if (fn? (.-move part-handle))
    (.move part-handle clean-name)
    (-> (.getFile part-handle)
        (.then (fn [^js file]
                 (-> (.getFileHandle dir clean-name #js {:create true})
                     (.then (fn [^js final-handle]
                              (-> (.createWritable final-handle)
                                  (.then (fn [^js final-writable]
                                           (.pipeTo (.stream file) final-writable)))))))))
        (.then (fn [_]
                 (.removeEntry dir part-name))))))

(defn- write-completion-manifest!
  "Records an immutable completion manifest for `clean-name` in OPFS."
  [^js dir clean-name clean-url size-bytes]
  (let [manifest-name (str clean-name manifest-suffix)
        payload (js/JSON.stringify
                 #js {:filename clean-name
                      :url clean-url
                      :size_bytes size-bytes
                      :completed_at (.toISOString (js/Date.))})]
    (-> (.getFileHandle dir manifest-name #js {:create true})
        (.then (fn [^js handle] (.createWritable handle)))
        (.then (fn [^js w]
                 (-> (.write w payload)
                     (.then (fn [_] (.close w))))))
        (.catch (fn [_] nil)))))

(defn download-model!
  "Streams a model file from `url` into OPFS `bb-gemma-models/<filename>.part`,
   verifies byte count, closes, atomically promotes to `<filename>`, and writes
   a completion manifest, reporting `:loaded-bytes`, `:total-bytes`, `:percent`,
   and `:speed-bps`.

   Returns a Promise resolving to `{:ok? true :filename ... :size-bytes ...}`
   or `{:ok? false :error ...}` (after invoking `:on-complete` / `:on-error`)."
  [{:keys [url filename abort-controller on-progress on-complete on-error]}]
  (let [clean-url  (when (string? url) (str/trim url))
        clean-name (if (not (str/blank? filename))
                     (sanitize-filename filename)
                     (filename-from-url clean-url))
        part-name  (str clean-name part-suffix)]
    (cond
      (not (opfs-supported?))
      (let [msg "Origin Private File System (OPFS) is not supported in this browser. Load a local file or direct URL instead."]
        (when on-error (on-error msg))
        (js/Promise.resolve {:ok? false :error msg}))

      (str/blank? clean-url)
      (let [msg "Please provide a valid model URL to download."]
        (when on-error (on-error msg))
        (js/Promise.resolve {:ok? false :error msg}))

      :else
      (let [dir-ref         (atom nil)
            part-handle-ref (atom nil)
            writable-ref    (atom nil)
            reader-ref      (atom nil)
            completed?      (atom false)
            signal          (when abort-controller (.-signal ^js abort-controller))
            start-ms        (.now js/Date)]
        (-> (get-models-dir true)
            (.then (fn [^js dir]
                     (reset! dir-ref dir)
                     (.getFileHandle dir part-name #js {:create true})))
            (.then (fn [^js file-handle]
                     (when-not (fn? (.-createWritable file-handle))
                       (throw (js/Error. "This browser does not support OPFS createWritable(). Use a Chromium-based browser or select a local model file directly.")))
                     (reset! part-handle-ref file-handle)
                     (-> (.createWritable file-handle)
                         (.then (fn [^js writable]
                                  (reset! writable-ref writable)
                                  (let [fetch-opts (if signal #js {:signal signal} #js {})]
                                    (js/fetch clean-url fetch-opts)))))))
            (.then (fn [^js resp]
                     (when-not (.-ok resp)
                       (throw (js/Error. (str "Download failed: HTTP " (.-status resp)
                                              (when-not (str/blank? (.-statusText resp))
                                                (str " " (.-statusText resp)))))))
                     (let [^js body (.-body resp)
                           cl-raw   (.get (.-headers resp) "content-length")
                           cl-num   (when cl-raw (js/parseInt cl-raw 10))
                           total-bytes (when (and cl-num (not (js/isNaN cl-num)) (pos? cl-num))
                                         cl-num)]
                       (when-not body
                         (throw (js/Error. "Streaming response body is unavailable.")))
                       (let [^js reader (.getReader body)
                             ^js writable @writable-ref
                             loaded-bytes (atom 0)
                             last-report-ms (atom 0)]
                         (reset! reader-ref reader)
                         (letfn [(pump []
                                   (-> (.read reader)
                                       (.then (fn [^js chunk-res]
                                                (if (.-done chunk-res)
                                                  (-> (.close writable)
                                                      (.then (fn [_]
                                                               (when (and total-bytes (not= @loaded-bytes total-bytes))
                                                                 (throw (js/Error. (str "Incomplete download: expected "
                                                                                        total-bytes " bytes, got "
                                                                                        @loaded-bytes))))
                                                               (promote-part-file! @dir-ref @part-handle-ref part-name clean-name)))
                                                      (.then (fn [_]
                                                               (write-completion-manifest! @dir-ref clean-name clean-url @loaded-bytes)))
                                                      (.then (fn [_]
                                                               (reset! completed? true)
                                                               (when on-progress
                                                                 (on-progress (assoc (compute-progress @loaded-bytes total-bytes start-ms)
                                                                                     :percent 100)))
                                                               (let [info {:ok? true
                                                                           :filename clean-name
                                                                           :size-bytes @loaded-bytes}]
                                                                 (when on-complete (on-complete info))
                                                                 info))))
                                                  (let [^js chunk (.-value chunk-res)
                                                        chunk-len (if chunk (.-byteLength chunk) 0)]
                                                    (-> (.write writable chunk)
                                                        (.then (fn [_]
                                                                 (let [new-loaded (swap! loaded-bytes + chunk-len)
                                                                       now (.now js/Date)]
                                                                   (when (and on-progress
                                                                              (>= (- now @last-report-ms) 100))
                                                                     (reset! last-report-ms now)
                                                                     (on-progress (compute-progress new-loaded total-bytes start-ms)))
                                                                   (pump)))))))))))]
                           (pump))))))
            (.catch (fn [err]
                      (let [msg (classify-error err)
                            cleanup-p
                            (js/Promise.all
                             #js [(if-let [^js r @reader-ref]
                                    (-> (.cancel r) (.catch (fn [_] nil)))
                                    (js/Promise.resolve nil))
                                  (if (and (not @completed?) @writable-ref)
                                    (let [^js w @writable-ref]
                                      (if (fn? (.-abort w))
                                        (-> (.abort w) (.catch (fn [_] nil)))
                                        (-> (.close w) (.catch (fn [_] nil)))))
                                    (js/Promise.resolve nil))])]
                        (-> cleanup-p
                            (.then (fn [_]
                                     (when (and (not @completed?) @dir-ref)
                                       (-> (.removeEntry ^js @dir-ref part-name)
                                           (.catch (fn [_] nil))))))
                            (.then (fn [_]
                                     (when on-error (on-error msg))
                                     {:ok? false :error msg})))))))))))
