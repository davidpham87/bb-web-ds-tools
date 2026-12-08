(ns bb-web-ds-tools.utils.compression
  "Tier 1 Zstd-WASM compression and URI-safe Base64URL encoding utilities with
   seamless synchronous fallback to `lz-string` before WASM initialization or
   for legacy LZ-encoded payloads."
  (:require ["@bokuweb/zstd-wasm" :as zstd]
            ["lz-string" :as lz]
            [clojure.string :as str]))

(def zstd-prefix "z1:")
(def default-level 3)
(def ^:private base64-chunk-size 32768)

(defonce ^:private state
  (atom {:ready?  false
         :promise nil
         :error   nil}))

(defonce ^:private text-encoder
  (delay (js/TextEncoder.)))

(defonce ^:private text-decoder
  (delay (js/TextDecoder. "utf-8" #js {:fatal true})))

(defn- node-env? []
  (and (exists? js/process)
       (let [^js p js/process]
         (and (some? (.-versions p))
              (some? (.-node ^js (.-versions p)))))))

(defn- karma-env? []
  (and (exists? js/window)
       (some? (.-__karma__ ^js js/window))))

(defn- default-wasm-url []
  (if (karma-env?)
    "/base/target/test/zstd.wasm"
    "js/libs/zstd.wasm"))

(defn ready?
  "Returns true if the Zstd-WASM runtime has finished initializing."
  []
  (boolean (:ready? @state)))

(defn zstd-encoded?
  "Returns true if `s` is a string carrying the `z1:` Zstd-WASM prefix."
  [s]
  (and (string? s)
       (str/starts-with? s zstd-prefix)))

(defn init!
  "Idempotently initializes `@bokuweb/zstd-wasm`.
   In Node.js, calls `(zstd/init)` with 0 arguments unless `wasm-url` is
   explicitly provided. In the browser, fetches `wasm-url` or defaults to
   `/base/target/test/zstd.wasm` (Karma) or `js/libs/zstd.wasm` (app).
   Returns a Promise resolving to `true` on success or `false` on failure
   without producing an unhandled rejection."
  ([] (init! nil))
  ([wasm-url]
   (let [{:keys [ready? promise]} @state]
     (cond
       ready?  (or promise (js/Promise.resolve true))
       promise promise
       :else
       (let [p (-> (js/Promise.resolve)
                   (.then (fn [_]
                            (if (and (node-env?) (nil? wasm-url))
                              (zstd/init)
                              (zstd/init (or wasm-url (default-wasm-url))))))
                   (.then (fn [_]
                            (swap! state assoc :ready? true :error nil)
                            true))
                   (.catch (fn [e]
                             (swap! state assoc :ready? false :error e :promise nil)
                             false)))]
         (swap! state assoc :promise p :error nil)
         p)))))

(defn str->utf8
  "Encodes a JS string into a UTF-8 `Uint8Array`."
  [s]
  (.encode ^js @text-encoder s))

(defn utf8->str
  "Decodes a UTF-8 `Uint8Array` back into a JS string."
  [u8]
  (.decode ^js @text-decoder u8))

(defn u8->base64url
  "Encodes a `Uint8Array` into an unpadded Base64URL string.
   Uses `js/Buffer` in Node.js and chunked `String.fromCharCode` (`32768` bytes)
   + `js/btoa` in browsers to avoid call-stack overflow on large payloads."
  [^js u8]
  (if (and (node-env?) (exists? js/Buffer))
    (let [^js buf (.from js/Buffer (.-buffer u8) (.-byteOffset u8) (.-byteLength u8))]
      (.toString buf "base64url"))
    (let [len       (.-length u8)
          chunks    (js/Array.)
          from-char (.-fromCharCode js/String)]
      (loop [i 0]
        (when (< i len)
          (let [end   (min len (+ i base64-chunk-size))
                slice (.subarray u8 i end)]
            (.push chunks (.apply from-char nil slice))
            (recur end))))
      (-> (js/btoa (.join chunks ""))
          (str/replace "+" "-")
          (str/replace "/" "_")
          (str/replace #"=+$" "")))))

(defn base64url->u8
  "Decodes a Base64URL string back into a `Uint8Array`.
   Uses `js/Buffer` in Node.js and `js/atob` in browsers. Throws on invalid input."
  [s]
  (when-not (string? s)
    (throw (js/Error. "Base64URL input must be a string")))
  (when-not (re-matches #"^[A-Za-z0-9_-]*={0,2}$" s)
    (throw (js/Error. "Invalid Base64URL characters")))
  (let [stripped (str/replace s #"=+$" "")
        rem-len  (mod (.-length stripped) 4)]
    (when (= 1 rem-len)
      (throw (js/Error. "Invalid Base64URL length")))
    (when (not= (.-length s) (.-length stripped))
      (let [expected-pad (case rem-len 0 0 2 2 3 1)]
        (when (not= (- (.-length s) (.-length stripped)) expected-pad)
          (throw (js/Error. "Invalid Base64URL padding")))))
    (if (and (node-env?) (exists? js/Buffer))
      (let [^js buf (.from js/Buffer stripped "base64url")]
        (js/Uint8Array. (.-buffer buf) (.-byteOffset buf) (.-byteLength buf)))
      (let [b64-base (-> stripped
                         (str/replace "-" "+")
                         (str/replace "_" "/"))
            padded   (case rem-len
                       0 b64-base
                       2 (str b64-base "==")
                       3 (str b64-base "="))
            bin      (js/atob padded)
            len      (.-length bin)
            ^js out  (js/Uint8Array. len)]
        (dotimes [i len]
          (aset out i (.charCodeAt bin i)))
        out))))

(defn compress-bytes
  "Compresses a `Uint8Array` using Zstd-WASM at `level` (default `3`).
   Throws if Zstd-WASM is not initialized."
  ([u8] (compress-bytes u8 default-level))
  ([u8 level]
   (when-not (ready?)
     (throw (js/Error. "Zstd-WASM is not initialized")))
   (zstd/compress u8 (or level default-level))))

(defn decompress-bytes
  "Decompresses a Zstd-compressed `Uint8Array` using Zstd-WASM.
   Throws if Zstd-WASM is not initialized or input is empty/corrupt."
  [^js u8]
  (when-not (ready?)
    (throw (js/Error. "Zstd-WASM is not initialized")))
  (when-not (and (some? u8) (pos? (.-length u8)))
    (throw (js/Error. "Empty Zstd payload")))
  (zstd/decompress u8))

(defn compress-uri
  "Compresses string `s` into a URI-safe string.
   Uses Zstd-WASM with the `z1:` prefix when `(ready?)` is true, falling back
   seamlessly to `lz/compressToEncodedURIComponent` when uninitialized or on error."
  ([s] (compress-uri s default-level))
  ([s level]
   (when (string? s)
     (if (ready?)
       (try
         (let [compressed (-> s str->utf8 (compress-bytes level))]
           (str zstd-prefix (u8->base64url compressed)))
         (catch :default _
           (lz/compressToEncodedURIComponent s)))
       (lz/compressToEncodedURIComponent s)))))

(defn decompress-uri
  "Decompresses a string produced by `compress-uri`.
   Handles `z1:` Zstd-WASM payloads (returning `nil` safely on corrupt input or
   uninitialized state without throwing) and legacy `lz-string` payloads."
  [s]
  (when (and (string? s) (pos? (count s)))
    (if (zstd-encoded? s)
      (when (ready?)
        (try
          (let [payload (subs s (count zstd-prefix))]
            (when (pos? (count payload))
              (-> payload base64url->u8 decompress-bytes utf8->str)))
          (catch :default _
            nil)))
      (try
        (lz/decompressFromEncodedURIComponent s)
        (catch :default _
          nil)))))
