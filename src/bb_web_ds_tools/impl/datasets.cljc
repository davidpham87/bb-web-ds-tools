(ns bb-web-ds-tools.impl.datasets
  "Pure cross-platform tabular dataset structure detection and transformation.")

(defn all-columns
  "Returns an ordered vector of all distinct column keys across all row maps,
   preserving first-seen order without dropping sparse/accreted keys."
  [rows]
  (into [] (comp (mapcat keys) (distinct)) rows))

(defn detect-structure
  "Detects the structure of the input data.

  Args:
    data: The data to inspect.

  Returns:
    keyword: :row-maps, :columnar, :rows, or :unknown."
  [data]
  (cond
    (and (sequential? data) (map? (first data))) :row-maps
    (map? data) :columnar
    (and (sequential? data) (sequential? (first data))) :rows
    :else :unknown))

(defmulti transform
  "Transforms data between different structures (:row-maps, :columnar, :rows).

  Args:
    data: The input data.
    input-struct: The structure of the input data (keyword).
    output-struct: The desired output structure (keyword).

  Returns:
    The transformed data."
  (fn [data input-struct output-struct]
    [(or (keyword input-struct) (detect-structure data))
     (keyword output-struct)]))

;; Handles identity transforms ([:x :x]) and unknown structures cleanly
(defmethod transform :default
  [data _ _]
  data)

;; Row Maps -> Columnar (single pass over data using transient column builders)
(defmethod transform [:row-maps :columnar]
  [data _ _]
  (if (empty? data)
    {}
    (let [cols   (all-columns data)
          init   (reduce (fn [m col] (assoc! m col (transient []))) (transient {}) cols)
          filled (reduce (fn [acc row]
                           (reduce (fn [a col]
                                     (assoc! a col (conj! (get a col) (get row col))))
                                   acc
                                   cols))
                         init
                         data)]
      (persistent!
       (reduce-kv (fn [m k v] (assoc! m k (persistent! v)))
                  (transient {})
                  (persistent! filled))))))

;; Row Maps -> Rows (header + value rows)
(defmethod transform [:row-maps :rows]
  [data _ _]
  (if (empty? data)
    []
    (let [header (all-columns data)]
      (into [header]
            (map (fn [row] (mapv #(get row %) header)))
            data))))

;; Columnar -> Row Maps (coerces columns to vectors once + transduce max)
(defmethod transform [:columnar :row-maps]
  [data _ _]
  (let [cols     (vec (keys data))
        col-vecs (mapv #(if (vector? %) % (vec %)) (vals data))
        cnt      (transduce (map count) max 0 col-vecs)]
    (mapv (fn [i]
            (reduce-kv (fn [m idx col]
                         (assoc m col (nth (nth col-vecs idx) i nil)))
                       {}
                       cols))
          (range cnt))))

;; Columnar -> Rows (coerces columns to vectors once + transduce max)
(defmethod transform [:columnar :rows]
  [data _ _]
  (if (empty? data)
    []
    (let [header   (vec (keys data))
          col-vecs (mapv #(if (vector? %) % (vec %)) (vals data))
          cnt      (transduce (map count) max 0 col-vecs)]
      (into [header]
            (map (fn [i] (mapv #(nth % i nil) col-vecs)))
            (range cnt)))))

;; Rows -> Row Maps
(defmethod transform [:rows :row-maps]
  [data _ _]
  (let [header (vec (first data))
        rows   (rest data)]
    (mapv #(zipmap header %) rows)))

;; Rows -> Columnar (coerces each row to vector once to avoid O(R * C^2) nth on seqs)
(defmethod transform [:rows :columnar]
  [data _ _]
  (let [header   (vec (first data))
        row-vecs (mapv vec (rest data))]
    (if (empty? row-vecs)
      (zipmap header (repeat []))
      (reduce-kv (fn [acc i col-name]
                   (assoc acc col-name (mapv #(nth % i nil) row-vecs)))
                 {}
                 header))))
