(ns bb-web-ds-tools.utils.share
  (:require [bb-web-ds-tools.utils.compression :as compression]
            [cognitect.transit :as t]))

(def ^:private transit-writer (t/writer :json))
(def ^:private transit-reader (t/reader :json))

(defn encode-state
  "Encodes a state map using transit and lz-string compression.

   Args:
     state (map): The state to encode.

   Returns:
     string: Compressed encoded string."
  [state]
  (try
    (let [json-str (t/write transit-writer state)]
      (compression/compress-uri json-str))
    (catch :default e
      (js/console.error "Error encoding state:" e)
      nil)))

(defn decode-state
  "Decodes a compressed string back into a state map.

   Args:
     s (string): The compressed encoded string.

   Returns:
     map: The decoded state, or nil if invalid."
  [s]
  (try
    (when-let [json-str (compression/decompress-uri s)]
      (when (pos? (count json-str))
        (t/read transit-reader json-str)))
    (catch :default e
      (js/console.error "Error decoding state:" e)
      nil)))
