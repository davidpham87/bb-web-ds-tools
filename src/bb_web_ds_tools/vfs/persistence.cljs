(ns bb-web-ds-tools.vfs.persistence
  "Thin browser storage edge for persisting the immutable VFS value.
   Uses Transit JSON over localStorage (works reliably across all origins
   without COOP/COEP silent failures) and isolates all host I/O to this boundary."
  (:require [bb-web-ds-tools.vfs.schema :as schema]
            [cognitect.transit :as t]))

(def ^:private storage-key "bb-web-ds-tools/vfs-v1")

(def ^:private transit-writer (t/writer :json))
(def ^:private transit-reader (t/reader :json))

(defn encode-vfs
  "Serializes a VFS value to a Transit JSON string."
  [vfs]
  (t/write transit-writer vfs))

(defn decode-vfs
  "Deserializes a Transit JSON string back into a VFS value, validating against
   the open VFS schema. Returns `{:ok vfs}` or `{:error ...}`."
  [s]
  (if-not (and (string? s) (seq s))
    {:error {:error/type :vfs/empty-storage :error/message "No persisted VFS found."}}
    (try
      (let [data (t/read transit-reader s)]
        (if (schema/valid-vfs? data)
          {:ok data}
          {:error {:error/type :vfs/invalid-persisted-data
                   :error/message "Persisted VFS failed schema validation."}}))
      (catch :default e
        {:error {:error/type :vfs/decode-error
                 :error/message (str "Failed to decode persisted VFS: " e)}}))))

(defn save-vfs!
  "Saves the immutable VFS value to browser localStorage.
   Returns `{:ok true}` or `{:error ...}`."
  [vfs]
  (try
    (when (exists? js/localStorage)
      (.setItem js/localStorage storage-key (encode-vfs vfs)))
    {:ok true}
    (catch :default e
      {:error {:error/type :vfs/storage-write-error
               :error/message (str "Failed to persist VFS: " e)}})))

(defn load-vfs!
  "Loads and validates the persisted VFS value from browser localStorage.
   Returns `{:ok vfs}` or `{:error ...}`."
  []
  (try
    (if (exists? js/localStorage)
      (decode-vfs (.getItem js/localStorage storage-key))
      {:error {:error/type :vfs/no-storage :error/message "localStorage unavailable."}})
    (catch :default e
      {:error {:error/type :vfs/storage-read-error
               :error/message (str "Failed to read persisted VFS: " e)}})))

(defn clear-vfs!
  "Removes the persisted VFS entry from browser localStorage."
  []
  (try
    (when (exists? js/localStorage)
      (.removeItem js/localStorage storage-key))
    {:ok true}
    (catch :default _ {:ok false})))
