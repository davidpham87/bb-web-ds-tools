(ns bb-web-ds-tools.impl.io
  (:require [clojure.string :as str]
            [clojure.edn :as edn]
            [clojure.pprint :as pprint]
            [clojure.data.csv :as csv]
            [clojure.data.json :as json]
            [clj-yaml.core :as yaml]
            [bb-web-ds-tools.impl.datasets :as datasets]))

(defmulti parse-string (fn [format _] (keyword format)))

(defmethod parse-string :csv
  [_ text]
  (let [data (csv/read-csv text)
        header (first data)
        rows (rest data)]
    (mapv #(zipmap header %) rows)))

(defmethod parse-string :json [_ text] (json/read-str text :key-fn keyword))

(defmethod parse-string :edn [_ text] (edn/read-string text))

(defmethod parse-string :yaml [_ text] (yaml/parse-string text))

(defmulti write-string (fn [format _] (keyword format)))

(defn- row-maps-header
  "Computes the ordered union of keys across all map rows."
  [row-maps]
  (into [] (comp (filter map?) (mapcat keys) (distinct)) row-maps))

(defmethod write-string :csv
  [_ data]
  (let [sw (java.io.StringWriter.)]
    (cond
      ;; If map (columnar), convert to row-maps first
      (map? data) (let [row-maps (datasets/transform data :columnar :row-maps)]
                    (when (seq row-maps)
                      (let [header (row-maps-header row-maps)
                            rows (map (fn [row] (map #(get row %) header))
                                      row-maps)]
                        (csv/write-csv sw (cons header rows)))))
      ;; If vector of vectors (rows), use directly
      (and (sequential? data) (sequential? (first data))) (csv/write-csv sw
                                                                         data)
      ;; Default: Assume row-maps
      :else (if (empty? data)
              ""
              (let [header (row-maps-header data)
                    rows (map (fn [row] (map #(get row %) header)) data)]
                (csv/write-csv sw (cons header rows)))))
    (.toString sw)))

(defmethod write-string :json [_ data] (json/write-str data {:indent true}))

(defmethod write-string :edn [_ data] (with-out-str (pprint/pprint data)))

(defmethod write-string :yaml [_ data] (yaml/generate-string data))
