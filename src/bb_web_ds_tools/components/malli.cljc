(ns bb-web-ds-tools.components.malli
  (:require [malli.provider :as mp]
            [malli.generator :as mg]
            [malli.core :as m]
            [malli.json-schema :as json-schema]
            [clojure.string :as str]
            #?(:cljs [cljs.pprint :as pprint]
               :clj [clojure.pprint :as pprint])
            [clojure.edn :as reader]
            #?(:clj [cheshire.core :as json])
            #?(:cljs [bb-web-ds-tools.components.common :as c])))

;; Utils

(defn compare-time
  "Comparator for time objects (Java time or JS Joda).

  Args:
    a (any): First time object.
    b (any): Second time object.

  Returns:
    int: Negative if a < b, positive if a > b, 0 if equal."
  [a b]
  #?(:cljs (if (and a (.-compareTo ^js a))
             (.compareTo ^js a b)
             (compare a b))
     :clj (compare a b)))

(defn parse-int
  "Parses a string or number to an integer. Cross-platform.

  Args:
    s (string|int): The value to parse.

  Returns:
    integer: The parsed integer."
  [s]
  (if (int? s)
    s
    (parse-long (str/trim (str s)))))

(defn read-edn
  "Reads EDN from a string. Cross-platform.

  Args:
    s (string): The EDN string.

  Returns:
    any: The parsed data."
  [s]
  (reader/read-string s))

(defn parse-json
  "Parses a JSON string. Cross-platform.

  Args:
    s (string): The JSON string.

  Returns:
    any: The parsed data (keywordized keys in Clojure)."
  [s]
  #?(:cljs (js->clj (js/JSON.parse s) :keywordize-keys true)
     :clj (json/parse-string s true)))

(defn generate-json
  "Generates a JSON string from data. Cross-platform.

  Args:
    data (any): The data to serialize.

  Returns:
    string: The JSON string."
  [data]
  #?(:cljs (js/JSON.stringify (clj->js data) nil 2)
     :clj (json/generate-string data {:pretty true})))

(defn pretty-print-str
  "Pretty prints data to a string. Cross-platform.

  Args:
    data (any): The data to print.

  Returns:
    string: The formatted string."
  [data]
  (with-out-str (pprint/pprint data)))

;; Component Logic

(defn detect-and-parse
  "Detects input format (EDN or JSON) and parses it.

  Args:
    text (string): The input text.

  Returns:
    any: The parsed data or nil."
  [text]
  (if (str/blank? text)
    nil
    (try
      (read-edn text)
      (catch #?(:cljs :default :clj Exception) _
        (try
          (parse-json text)
          (catch #?(:cljs :default :clj Exception) _ nil))))))

(defn parse-schema-and-generate
  "Parses a Malli schema from EDN string.

  Args:
    schema-text (string): The schema EDN string.

  Returns:
    map: {:success true :schema ...} or {:success false :error ...}."
  [schema-text]
  (try
    (let [schema (read-edn schema-text)]
      {:success true :schema schema})
    (catch #?(:cljs :default :clj Exception) e
      {:success false :error (str "Invalid schema EDN: " (ex-message e))})))

(defn generate-data
  "Generates random data from a Malli schema.

  Args:
    schema (any): The Malli schema.
    samples (int): Number of samples.
    format (keyword): Output format (:edn or :json).

  Returns:
    map: {:success true :output string :data any}."
  [schema samples format]
  (if (and schema (pos? samples))
    (try
      (let [data (if (> samples 1)
                   (vec (repeatedly samples #(mg/generate schema)))
                   (mg/generate schema))
            output (case format
                     :edn (pretty-print-str data)
                     :json (generate-json data)
                     (pr-str data))]
        {:success true :output output :data data})
      (catch #?(:cljs :default :clj Exception) e
        {:success false :error (str "Generation failed: " (ex-message e))}))
    {:success false :error "Invalid schema or samples."}))

(def ^:private default-provider-sample-size 500)

(defn- sample-for-provider
  "Deterministically samples up to `max-n` evenly-spaced items (including index 0
   and `(dec n)`) when `data` is a sequential collection exceeding `max-n`."
  [data max-n]
  (if (and (sequential? data) (number? max-n) (pos? max-n))
    (let [v     (if (vector? data) data (vec data))
          n     (count v)
          limit (int max-n)]
      (if (and (pos? limit) (> n limit))
        (if (= 1 limit)
          [(nth v 0)]
          (mapv #(nth v (quot (* % (dec n)) (dec limit))) (range limit)))
        data))
    data))

(declare annotate-schema)

(defn- annotate-map-entry [[k entry-props child-s] maps]
  (let [col-vals (into []
                       (comp (filter #(contains? % k))
                             (map #(get % k)))
                       maps)]
    {:type  :entry
     :key   k
     :props entry-props
     :child (annotate-schema child-s col-vals)}))

(defn- annotate-schema
  "Recursively builds a tree of {:type ... :data ...} using Malli AST to align data with schema."
  [schema data]
  (let [parsed   (try (m/schema schema) (catch #?(:clj Exception :cljs :default) _ nil))
        s-type   (when parsed (m/type parsed))
        props    (when parsed (m/properties parsed))
        children (when parsed (m/children parsed))]
    (cond
      (= :map s-type)
      (let [maps (cond
                   (map? data) [data]
                   (and (vector? data) (every? map? data)) data
                   :else (into [] (filter map?) data))]
        {:type        :map
         :schema-type :map
         :props       props
         :children    (mapv #(annotate-map-entry % maps) children)})

      (#{:vector :sequential :set} s-type)
      (let [child-schema (first children)
            child-data   (if (every? coll? data) (into [] cat data) data)]
        {:type            :collection
         :collection-type s-type
         :props           props
         :child           (annotate-schema child-schema child-data)})

      (= :maybe s-type)
      (let [child-schema (first children)
            child-data   (into [] (remove nil?) data)]
        {:type         :wrapper
         :wrapper-type :maybe
         :props        props
         :child        (annotate-schema child-schema child-data)})

      :else
      {:type   :leaf
       :schema (if parsed (m/form parsed) schema)
       :data   data})))

(defn- min-max-by
  "Single-pass O(N) [min max] using comparator `cmp` over values matching `pred`."
  [pred cmp xs]
  (transduce
   (filter pred)
   (completing
    (fn [acc x]
      (if (nil? acc)
        [x x]
        (let [[lo hi] acc]
          [(if (neg? (cmp x lo)) x lo)
           (if (pos? (cmp x hi)) x hi)]))))
   nil
   xs))

(defn- refine-enum [node max-values]
  (let [d (:data node)
        res (reduce (fn [[seen max-len :as acc] x]
                      (if (and (string? x) (not (contains? seen x)))
                        (let [seen' (conj seen x)]
                          (if (> (count seen') max-values)
                            (reduced :exceeded)
                            [seen' (max max-len (count x))]))
                        acc))
                    [#{} 0]
                    d)]
    (if (= :exceeded res)
      node
      (let [[seen max-len] res
            unique-count (count seen)
            total (count d)]
        (if (and (pos? unique-count)
                 (<= unique-count max-values)
                 (and (<= unique-count (* 0.15 total))
                      (< max-len 60)))
          (assoc node :schema (into [:enum] (sort seen)))
          node)))))

(defn- add-min-max [node min-val max-val]
  (let [s (:schema node)
        existing-props (if (and (vector? s) (map? (second s))) (second s) nil)
        new-props (merge existing-props {:min min-val :max max-val})
        new-schema (if (vector? s)
                     (if (map? (second s))
                       (assoc s 1 new-props)
                       (into [(first s) new-props] (rest s)))
                     [s new-props])]
    (assoc node :schema new-schema)))

(defn- refine-leaf
  ([node max-values] (refine-leaf node max-values false))
  ([node max-values sampled?]
   (let [s (:schema node)
         d (:data node)
         s-type (if (vector? s) (first s) s)
         refined-node
         (cond
           ;; Enum Inference
           (or (= s-type 'string?) (= s-type :string))
           (refine-enum node max-values)

           ;; Min/Max Inference (Numbers) - single pass O(N)
           (#{:int :double :number 'int? 'double? 'number?} s-type)
           (if-let [[lo hi] (min-max-by number? compare d)]
             (add-min-max node lo hi)
             node)

           ;; Min/Max Inference (Dates) - single pass O(N)
           (or (= s-type 'inst?) (= s-type :inst))
           (if-let [[lo hi] (min-max-by inst? compare d)]
             (add-min-max node lo hi)
             node)

           ;; Min/Max Inference (Time Types) - single pass O(N)
           (#{:time/instant :time/local-date :time/local-date-time} s-type)
           (if-let [[lo hi] (min-max-by some? compare-time d)]
             (add-min-max node lo hi)
             node)

           :else node)
         refined-s (:schema refined-node)
         refined-s-type (if (vector? refined-s) (first refined-s) refined-s)]
     (if (and sampled?
              (not (#{:maybe :nil :any 'nil? 'any?} refined-s-type))
              (some nil? d))
       (assoc refined-node :schema [:maybe refined-s])
       refined-node))))

(defn- refine-annotated-tree [node max-values sampled?]
  (if (map? node)
    (case (:type node)
      :map
      (into (if (:props node)
              [(:schema-type node) (:props node)]
              [(:schema-type node)])
            (map #(refine-annotated-tree % max-values sampled?))
            (:children node))

      :entry
      (let [child-schema (refine-annotated-tree (:child node) max-values sampled?)]
        (if (:props node)
          [(:key node) (:props node) child-schema]
          [(:key node) child-schema]))

      :entry-raw
      (:original node)

      :collection
      (let [child-s (refine-annotated-tree (:child node) max-values sampled?)]
        (if (seq (:props node))
          [(:collection-type node) (:props node) child-s]
          [(:collection-type node) child-s]))

      :wrapper
      (let [child-s (refine-annotated-tree (:child node) max-values sampled?)]
        (if (seq (:props node))
          [(:wrapper-type node) (:props node) child-s]
          [(:wrapper-type node) child-s]))

      :leaf
      (:schema (refine-leaf node max-values sampled?))

      node)
    node))

(defn- refine-schema-with-data
  "Refines schema by replacing string types with enums and adding min/max to numbers and dates."
  ([schema data max-values] (refine-schema-with-data schema data max-values false))
  ([schema data max-values sampled?]
   (-> (annotate-schema schema data)
       (refine-annotated-tree max-values sampled?))))

(defn infer-schema
  "Infers a Malli schema from data.

  Args:
    input-data (coll): The input data sample.
    max-enum-values (int, optional): Max values to infer enum. Default 200.
    opts (map, optional): Options map supporting `:sample-size` (default 500).

  Returns:
    map: {:success true :schema any} or error."
  ([input-data] (infer-schema input-data 200 {}))
  ([input-data max-enum-values] (infer-schema input-data max-enum-values {}))
  ([input-data max-enum-values {:keys [sample-size]
                                :or   {sample-size default-provider-sample-size}}]
   (if (and (coll? input-data) (seq input-data))
     (let [max-enum       (or max-enum-values 200)
           provider-data  (sample-for-provider input-data sample-size)
           sampled?       (not (identical? provider-data input-data))
           schema         (mp/provide provider-data)
           refined-schema (refine-schema-with-data schema input-data max-enum sampled?)]
       {:success true
        :schema  refined-schema})
     {:success false
      :error "Invalid input data or empty sequence."})))

(defn save-dataset-data
  "Parses generated data string back to data for saving.

  Args:
    generated-data (string): The data string.
    format (keyword): The format.

  Returns:
    any: The parsed data or nil."
  [generated-data format]
  (let [data (case format
               :edn (try (read-edn generated-data) (catch #?(:cljs :default :clj Exception) _ nil))
               :json (try (parse-json generated-data) (catch #?(:cljs :default :clj Exception) _ nil))
               nil)]
    (if (coll? data)
      data
      nil)))

(defn validate-data
  "Validates data against a schema.

  Args:
    schema (any): The Malli schema.
    data (any): The data to validate.

  Returns:
    map: {:success true :result string} or error."
  [schema data]
  (if (some? schema)
    (try
      (if (m/validate schema data)
        {:success true :result "✅ Data is valid."}
        {:success false :result (m/explain schema data)})
      (catch #?(:cljs :default :clj Exception) e
        {:success false :error (str "Validation failed: " (ex-message e))}))
    {:success false :error "Invalid schema or data."}))

(defn transform-to-json-schema
  "Transforms a Malli schema to JSON Schema.

  Args:
    schema (any): The Malli schema.

  Returns:
    map: {:success true :json-schema string} or error."
  [schema]
  (if schema
    (try
      {:success true :json-schema (generate-json (json-schema/transform schema))}
      (catch #?(:cljs :default :clj Exception) e
        {:success false :error (str "Transformation failed: " (ex-message e))}))
    {:success false :error "Invalid schema."}))

;; Legacy UI Components (kept for stories compatibility)
#?(:cljs
   (do
     (defn inference-panel
       "Renders the legacy inference panel.

       Args:
         props (map): {:values, :handle-change, :on-infer, :inferred-schema}.

       Returns:
         vector: A hiccup vector."
       [{:keys [values handle-change on-infer inferred-schema]}]
       [c/card {}
        [:div
         [:h3 {:class "text-xl font-semibold text-white mb-4 flex items-center gap-2"}
          [:span {:aria-hidden "true"} "🧩"] "Schema Inference"]
         [:div {:class "grid grid-cols-1 lg:grid-cols-2 gap-6"}
          [:div
           [:label {:for "malli-legacy-inference-input"
                    :class "block text-sm font-medium mb-2"}
            "Input Data (EDN)"]
           [c/textarea {:id "malli-legacy-inference-input"
                        :value (get values "inference-input")
                        :name "inference-input"
                        :placeholder "{:user/name \"Alice\" :user/age 30}"
                        :on-change handle-change
                        :class "h-64"}]
           [:div {:class "mt-4"}
            [c/button {:type "button" :on-click on-infer} "Infer Schema"]]]
          [:div
           [:h4 {:class "block text-sm font-medium mb-2"} "Inferred Schema"]
           [c/pre-block {:content inferred-schema :class "h-64"}]]]]])

     (defn generation-panel
       "Renders the legacy generation panel.

       Args:
         props (map): {:values, :handle-change, :on-generate, :generated-data}.

       Returns:
         vector: A hiccup vector."
       [{:keys [values handle-change on-generate generated-data]}]
       [c/card {}
        [:div
         [:h3 {:class "text-xl font-semibold text-white mb-4 flex items-center gap-2"}
          [:span {:aria-hidden "true"} "🎲"] "Data Generation"]
         [:div {:class "grid grid-cols-1 lg:grid-cols-2 gap-6"}
          [:div
           [:label {:for "malli-legacy-schema-text"
                    :class "block text-sm font-medium mb-2"}
            "Schema (EDN)"]
           [c/textarea {:id "malli-legacy-schema-text"
                        :value (get values "schema-text")
                        :name "schema-text"
                        :placeholder "[:map [:x int?] [:y int?]]"
                        :on-change handle-change
                        :class "h-64"}]
           [:div {:class "mt-4"}
            [c/button {:type "button" :on-click on-generate} "Generate Data"]]]
          [:div
           [:h4 {:class "block text-sm font-medium mb-2"} "Generated Data"]
           [c/pre-block {:content generated-data :class "h-64"}]]]]])))
