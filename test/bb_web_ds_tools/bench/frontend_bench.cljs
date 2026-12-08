(ns bb-web-ds-tools.bench.frontend-bench
  "Node.js release-mode benchmark harness quantifying front-end ClojureScript / JS
   and Tier-1 WASM (Zstd-WASM, DuckDB-WASM) execution paths in bb-web-ds-tools."
  (:require ["os" :as os]
            ["path" :as path]
            ["worker_threads" :as wt]
            ["papaparse" :as Papa]
            ["lz-string" :as lz]
            ["@duckdb/duckdb-wasm" :as duckdb]
            [clojure.string :as str]
            [cognitect.transit :as t]
            [goog.object :as gobj]
            [malli.provider :as mp]
            [bb-web-ds-tools.utils.dataset-processing :as dp]
            [bb-web-ds-tools.utils.compression :as compression]
            [bb-web-ds-tools.impl.datasets :as ds]
            [bb-web-ds-tools.components.malli :as malli-comp]
            [bb-web-ds-tools.utils.share :as share]
            [bb-web-ds-tools.runtime.duckdb :as duckdb-rt]
            [bb-web-ds-tools.vfs.core :as vfs]))

;; ---------------------------------------------------------------------------
;; Timing, Statistics & Memory Helpers
;; ---------------------------------------------------------------------------

(defonce ^:private sink (volatile! 0))

(defn- now-ms []
  (.now js/performance))

(defn- heap-used-bytes []
  (.-heapUsed (.memoryUsage js/process)))

(defn- maybe-gc! []
  (when-let [gc (.-gc js/global)]
    (when (fn? gc)
      (gc))))

(defn- percentile
  "Linear-interpolated percentile p in [0, 1] over sorted non-empty numeric vector."
  [sorted-xs p]
  (let [n (count sorted-xs)]
    (cond
      (zero? n) 0.0
      (= n 1)   (double (nth sorted-xs 0))
      :else
      (let [idx  (* p (dec n))
            lo   (int (js/Math.floor idx))
            hi   (int (js/Math.ceil idx))
            frac (- idx lo)]
        (if (= lo hi)
          (double (nth sorted-xs lo))
          (+ (* (double (nth sorted-xs lo)) (- 1.0 frac))
             (* (double (nth sorted-xs hi)) frac)))))))

(defn- summarize-samples [samples]
  (let [sorted (vec (sort samples))
        n      (count sorted)
        total  (reduce + 0.0 sorted)
        mean   (/ total n)]
    {:n      n
     :min    (double (first sorted))
     :median (percentile sorted 0.5)
     :mean   mean
     :p95    (percentile sorted 0.95)
     :max    (double (peek sorted))}))

(defn- default-sink-val [r]
  (cond
    (nil? r) 0
    (string? r) (.-length r)
    (array? r) (.-length r)
    (or (vector? r) (map? r) (set? r)) (count r)
    (number? r) (int r)
    :else 1))

(defn- measure-heap-delta-kb
  "Measures retained heap delta (in KB) by holding one fresh result across
   process.memoryUsage().heapUsed reads so V8 does not immediately sweep it."
  [run-fn input sink-fn]
  (maybe-gc!)
  (let [h0  (heap-used-bytes)
        res (run-fn input)
        sv  (sink-fn res)
        h1  (heap-used-bytes)]
    (vswap! sink + sv)
    ;; Keep `res` live until after `h1` is sampled.
    (when (nil? res) (vswap! sink + 0))
    (/ (- h1 h0) 1024.0)))

(defn- log-stderr! [s]
  (.write js/process.stderr (str s "\n")))

(defn- run-bench
  [{:keys [suite name scale warmups iters items-count bytes-count
           setup-fn run-fn verify-fn sink-fn note]
    :or   {warmups 3
           iters   15
           sink-fn default-sink-val}}]
  (log-stderr! (str "[bench] " suite " | " name " | " scale " ..."))
  (let [input   (if setup-fn (setup-fn) nil)
        t0-dry  (now-ms)
        sample0 (run-fn input)
        dt-dry  (- (now-ms) t0-dry)]
    (when verify-fn
      (verify-fn sample0 input))
    (vswap! sink + (sink-fn sample0))
    (let [extra-warmups (cond
                          (> dt-dry 4000.0) 0
                          (> dt-dry 1000.0) (min warmups 1)
                          :else             warmups)
          reported-warmups (if (> dt-dry 4000.0) 1 extra-warmups)
          eff-iters     (cond
                          (> dt-dry 15000.0) 2
                          (> dt-dry 4000.0)  3
                          (> dt-dry 1500.0)  (min iters 4)
                          (> dt-dry 500.0)   (min iters 5)
                          :else              iters)]
      (dotimes [_ extra-warmups]
        (let [r (run-fn input)]
          (vswap! sink + (sink-fn r))))
      (let [samples   (transient [])
            last-heap (volatile! 0.0)]
        (dotimes [idx eff-iters]
          (when (= idx (dec eff-iters))
            (maybe-gc!))
          (let [h0 (heap-used-bytes)
                t0 (now-ms)
                r  (run-fn input)
                dt (- (now-ms) t0)
                sv (sink-fn r)]
            (vswap! sink + sv)
            (when (= idx (dec eff-iters))
              (vreset! last-heap (/ (- (heap-used-bytes) h0) 1024.0)))
            ;; Keep `r` live until after `heap-used-bytes` read
            (when (nil? r) (vswap! sink + 0))
            (conj! samples dt)))
        (let [stats   (summarize-samples (persistent! samples))
              heap-kb (if (> dt-dry 1500.0)
                        @last-heap
                        (measure-heap-delta-kb run-fn input sink-fn))
              med-s   (/ (max (:median stats) 1e-6) 1000.0)
              ops-s   (/ 1.0 med-s)
              items-s (when items-count (/ items-count med-s))
              mb-s    (when bytes-count (/ (/ bytes-count (* 1024.0 1024.0)) med-s))]
          (log-stderr! (str "        -> median=" (.toFixed (:median stats) 3)
                            "ms (min=" (.toFixed (:min stats) 3)
                            ", p95=" (.toFixed (:p95 stats) 3)
                            ", dry=" (.toFixed dt-dry 1)
                            "ms, w/i=" reported-warmups "/" eff-iters ")"))
          {:suite       suite
           :name        name
           :scale       scale
           :warmups     reported-warmups
           :iters       eff-iters
           :items-count items-count
           :bytes-count bytes-count
           :min-ms      (:min stats)
           :median-ms   (:median stats)
           :mean-ms     (:mean stats)
           :p95-ms      (:p95 stats)
           :max-ms      (:max stats)
           :ops-per-s   ops-s
           :items-per-s items-s
           :mb-per-s    mb-s
           :heap-kb     heap-kb
           :note        note})))))

(defn- measure-heap-delta-kb-async
  [run-fn input sink-fn]
  (maybe-gc!)
  (let [h0 (heap-used-bytes)]
    (-> (run-fn input)
        (.then (fn [res]
                 (let [sv (sink-fn res)
                       h1 (heap-used-bytes)]
                   (vswap! sink + sv)
                   (when (nil? res) (vswap! sink + 0))
                   (/ (- h1 h0) 1024.0)))))))

(defn- run-seq-n-async [n step-fn]
  (letfn [(loop-step [i]
            (if (< i n)
              (.then (step-fn i) (fn [_] (loop-step (inc i))))
              (js/Promise.resolve nil)))]
    (loop-step 0)))

(defn- run-bench-async
  [{:keys [suite name scale warmups iters items-count bytes-count
           setup-fn run-fn verify-fn sink-fn note]
    :or   {warmups 3
           iters   15
           sink-fn default-sink-val}}]
  (log-stderr! (str "[bench] " suite " | " name " | " scale " ..."))
  (let [input  (if setup-fn (setup-fn) nil)
        t0-dry (now-ms)]
    (-> (run-fn input)
        (.then
         (fn [sample0]
           (let [dt-dry (- (now-ms) t0-dry)]
             (when verify-fn
               (verify-fn sample0 input))
             (vswap! sink + (sink-fn sample0))
             (let [extra-warmups    (cond
                                      (> dt-dry 4000.0) 0
                                      (> dt-dry 1000.0) (min warmups 1)
                                      :else             warmups)
                   reported-warmups (if (> dt-dry 4000.0) 1 extra-warmups)
                   eff-iters        (cond
                                      (> dt-dry 15000.0) 2
                                      (> dt-dry 4000.0)  3
                                      (> dt-dry 1500.0)  (min iters 4)
                                      (> dt-dry 500.0)   (min iters 5)
                                      :else              iters)
                   samples          (transient [])
                   last-heap        (volatile! 0.0)]
               (-> (run-seq-n-async extra-warmups
                                    (fn [_]
                                      (.then (run-fn input)
                                             (fn [r] (vswap! sink + (sink-fn r))))))
                   (.then (fn [_]
                            (run-seq-n-async
                             eff-iters
                             (fn [idx]
                               (when (= idx (dec eff-iters))
                                 (maybe-gc!))
                               (let [h0 (heap-used-bytes)
                                     t0 (now-ms)]
                                 (.then (run-fn input)
                                        (fn [r]
                                          (let [dt (- (now-ms) t0)
                                                sv (sink-fn r)]
                                            (vswap! sink + sv)
                                            (when (= idx (dec eff-iters))
                                              (vreset! last-heap (/ (- (heap-used-bytes) h0) 1024.0)))
                                            (when (nil? r) (vswap! sink + 0))
                                            (conj! samples dt)))))))))
                   (.then (fn [_]
                            (if (> dt-dry 1500.0)
                              @last-heap
                              (measure-heap-delta-kb-async run-fn input sink-fn))))
                   (.then (fn [heap-kb]
                            (let [stats   (summarize-samples (persistent! samples))
                                  med-s   (/ (max (:median stats) 1e-6) 1000.0)
                                  ops-s   (/ 1.0 med-s)
                                  items-s (when items-count (/ items-count med-s))
                                  mb-s    (when bytes-count (/ (/ bytes-count (* 1024.0 1024.0)) med-s))]
                              (log-stderr! (str "        -> median=" (.toFixed (:median stats) 3)
                                                "ms (min=" (.toFixed (:min stats) 3)
                                                ", p95=" (.toFixed (:p95 stats) 3)
                                                ", dry=" (.toFixed dt-dry 1)
                                                "ms, w/i=" reported-warmups "/" eff-iters ")"))
                              {:suite       suite
                               :name        name
                               :scale       scale
                               :warmups     reported-warmups
                               :iters       eff-iters
                               :items-count items-count
                               :bytes-count bytes-count
                               :min-ms      (:min stats)
                               :median-ms   (:median stats)
                               :mean-ms     (:mean stats)
                               :p95-ms      (:p95 stats)
                               :max-ms      (:max stats)
                               :ops-per-s   ops-s
                               :items-per-s items-s
                               :mb-per-s    mb-s
                               :heap-kb     heap-kb
                               :note        note})))))))))))

;; ---------------------------------------------------------------------------
;; Synthetic Realistic Dataset & Payload Generators
;; ---------------------------------------------------------------------------

(def ^:private regions ["North" "South" "East" "West"])
(def ^:private categories (mapv #(str "cat-" %) (range 12)))
(def ^:private segments (mapv #(str "seg-" %) (range 25)))
(def ^:private nullable-tags ["alpha" "beta" "gamma"])

(defn- make-row-map [i]
  {:id       (inc i)
   :score    (/ (+ 100 (mod (* i 37) 900)) 10.0)
   :revenue  (/ (+ 401 (mod (* i 97) 10000)) 4.0)
   :units    (inc (mod i 250))
   :region   (nth regions (mod i 4))
   :category (nth categories (mod i 12))
   :date     (str "2024-"
                  (let [m (inc (mod (quot i 28) 12))]
                    (if (< m 10) (str "0" m) (str m)))
                  "-"
                  (let [d (inc (mod i 28))]
                    (if (< d 10) (str "0" d) (str d))))
   :notes    (str "item-" i "-payload")})

(defn- make-row-maps [n]
  (mapv make-row-map (range n)))

(defn- make-csv-text [n]
  (let [sb (js/Array (+ n 1))]
    (aset sb 0 "id,score,revenue,units,region,category,date,notes")
    (dotimes [i n]
      (let [id       (inc i)
            score    (/ (+ 100 (mod (* i 37) 900)) 10.0)
            revenue  (/ (+ 401 (mod (* i 97) 10000)) 4.0)
            units    (inc (mod i 250))
            region   (nth regions (mod i 4))
            category (nth categories (mod i 12))
            m        (inc (mod (quot i 28) 12))
            d        (inc (mod i 28))
            date-s   (str "2024-" (if (< m 10) (str "0" m) m) "-" (if (< d 10) (str "0" d) d))
            notes    (str "item-" i "-payload")]
        (aset sb (inc i) (str id "," score "," revenue "," units "," region "," category "," date-s "," notes))))
    (.join sb "\n")))

(defn- make-malli-rows [n]
  (mapv (fn [i]
          {:id           (inc i)
           :score        (/ (+ 100 (mod (* i 37) 900)) 10.0)
           :optional_val (when (not= 0 (mod i 5))
                           (/ (+ 200 (mod (* i 53) 1200)) 8.0))
           :region       (nth regions (mod i 4))
           :segment      (nth segments (mod i 25))
           :note         (str "record-" i "-description-payload")
           :active       (zero? (mod i 2))
           :nullable_tag (when (not= 0 (mod i 4))
                           (nth nullable-tags (mod i 3)))})
        (range n)))

(defn- byte-len [s]
  (.byteLength js/Buffer s "utf8"))

(defn- make-target-payload
  "Generates a realistic JSON or EDN dataset/workspace string near `target-bytes`."
  [fmt target-bytes]
  (let [make-chunk (fn [rows]
                     (case fmt
                       :json (js/JSON.stringify
                              (clj->js {:version 1
                                        :workspace "ws-analysis"
                                        :rows rows}))
                       :edn  (pr-str {:version 1
                                      :workspace "ws-analysis"
                                      :rows rows})))]
    (loop [k 10]
      (let [s (make-chunk (make-row-maps k))
            b (byte-len s)]
        (if (>= b target-bytes)
          s
          (let [est (max (+ k 5)
                         (int (js/Math.ceil (* k (/ target-bytes (max b 1))))))]
            (recur (if (= est k) (+ k 5) est))))))))

(defn- make-vfs-specs
  "Builds `n-files` deterministic VFS file entries across realistic subdirectories."
  [n-files]
  (let [n-dirs (cond
                 (<= n-files 50)  5
                 (<= n-files 500) 25
                 :else            80)
        exts   ["csv" "clj" "md" "edn" "sql"]
        pad    (apply str (repeat 14 "metric_obs,2024-05-01,42.5,North,steady_state_signal\n"))]
    (mapv (fn [i]
            (let [d-idx  (mod i n-dirs)
                  ext    (nth exts (mod i (count exts)))
                  dir    (case (mod d-idx 5)
                           0 (str "/data/batch-" d-idx)
                           1 (str "/scripts/mod-" d-idx)
                           2 (str "/docs/sec-" d-idx)
                           3 (str "/schemas/grp-" d-idx)
                           (str "/queries/q-" d-idx))
                  path   (str dir "/file-" i "." ext)
                  needle (if (zero? (mod i 50))
                           "\n;; ANOMALY_THRESHOLD_SIGMA = 3.25\n"
                           "\n;; nominal_baseline = 1.00\n")
                  body   (str "# Entry " i " (" ext ")\n" needle pad)]
              [path body]))
          (range n-files))))

(defn- populate-vfs [specs]
  (let [v0 (vfs/create-vfs {:default-workspace-id "ws-bench"
                             :default-workspace-name "BenchWorkspace"
                             :now 1700000000000})]
    (reduce (fn [acc [path body]]
              (:ok (vfs/write-file acc path body {:workspace-id "ws-bench"
                                                  :now 1700000000000})))
            v0
            specs)))

;; ---------------------------------------------------------------------------
;; Benchmark Suites
;; ---------------------------------------------------------------------------

(defn- bench-suite-1-csv-and-tabular []
  (let [configs [[1000  5 30]
                 [10000 3 15]
                 [50000 2 7]]]
    (vec
     (mapcat
      (fn [[n-rows warmups iters]]
        (let [csv-text (make-csv-text n-rows)
              csv-bytes (byte-len csv-text)
              row-maps (dp/parse-dataset :csv :columnar csv-text)
              col-data (ds/transform row-maps :row-maps :columnar)
              scale-lbl (str (quot n-rows 1000) "k rows (" (int (/ csv-bytes 1024)) " KB)")]
          [(run-bench
            {:suite "1. CSV & Tabular"
             :name "Papa.parse (JS)"
             :scale scale-lbl
             :warmups warmups
             :iters iters
             :items-count n-rows
             :bytes-count csv-bytes
             :setup-fn (constantly csv-text)
             :run-fn (fn [txt]
                       (.parse Papa txt #js {:header true :dynamicTyping true :skipEmptyLines true}))
             :verify-fn (fn [^js r _]
                          (assert (= n-rows (.-length (.-data r)))
                                  (str "Papa.parse expected " n-rows " got " (.-length (.-data r)))))
             :sink-fn (fn [^js r] (.-length (.-data r)))})

           (run-bench
            {:suite "1. CSV & Tabular"
             :name "dp/parse-dataset (:csv :columnar)"
             :scale scale-lbl
             :warmups warmups
             :iters iters
             :items-count n-rows
             :bytes-count csv-bytes
             :setup-fn (constantly csv-text)
             :run-fn (fn [txt] (dp/parse-dataset :csv :columnar txt))
             :verify-fn (fn [r _]
                          (assert (= n-rows (count r)))
                          (assert (number? (:score (first r)))))})

           (run-bench
            {:suite "1. CSV & Tabular"
             :name "ds/transform (:row-maps -> :columnar)"
             :scale scale-lbl
             :warmups warmups
             :iters iters
             :items-count n-rows
             :setup-fn (constantly row-maps)
             :run-fn (fn [rows] (ds/transform rows :row-maps :columnar))
             :verify-fn (fn [r _]
                          (assert (= 8 (count r)))
                          (assert (= n-rows (count (:score r)))))})

           (run-bench
            {:suite "1. CSV & Tabular"
             :name "ds/transform (:columnar -> :row-maps)"
             :scale scale-lbl
             :warmups warmups
             :iters iters
             :items-count n-rows
             :setup-fn (constantly col-data)
             :run-fn (fn [cols] (ds/transform cols :columnar :row-maps))
             :verify-fn (fn [r _]
                          (assert (= n-rows (count r))))})

           (run-bench
            {:suite "1. CSV & Tabular"
             :name "ds/transform (:row-maps -> :rows)"
             :scale scale-lbl
             :warmups warmups
             :iters iters
             :items-count n-rows
             :setup-fn (constantly row-maps)
             :run-fn (fn [rows] (ds/transform rows :row-maps :rows))
             :verify-fn (fn [r _]
                          (assert (= (inc n-rows) (count r))))})]))
      configs))))

(defn- bench-suite-2-format-conversions []
  (let [configs [[1000  3 15]
                 [10000 2 5]]
        formats [[:json :row-maps]
                 [:csv  :columnar]
                 [:yaml :row-maps]
                 [:edn  :row-maps]]]
    (vec
     (mapcat
      (fn [[n-rows warmups iters]]
        (let [rows      (make-row-maps n-rows)
              scale-lbl (str (quot n-rows 1000) "k rows")]
          (mapcat
           (fn [[fmt struct]]
             (let [ser-box    (volatile! nil)
                   fmt-lbl    (str/upper-case (name fmt))
                   eff-warmups (if (and (= n-rows 10000) (#{:edn :yaml} fmt)) 1 warmups)
                   eff-iters   (if (and (= n-rows 10000) (#{:edn :yaml} fmt)) 3 iters)
                   conv-res   (run-bench
                               {:suite "2. Format Conversion"
                                :name (str "convert-data -> " fmt-lbl)
                                :scale scale-lbl
                                :warmups eff-warmups
                                :iters eff-iters
                                :items-count n-rows
                                :setup-fn (constantly rows)
                                :run-fn (fn [d] (dp/convert-data d fmt struct))
                                :verify-fn (fn [s _]
                                             (assert (and (string? s) (pos? (count s))))
                                             (vreset! ser-box s))})
                   serialized @ser-box
                   ser-bytes  (byte-len serialized)
                   conv-res   (assoc conv-res
                                     :scale (str scale-lbl " (" (int (/ ser-bytes 1024)) " KB out)")
                                     :bytes-count ser-bytes
                                     :mb-per-s (/ (/ ser-bytes (* 1024.0 1024.0))
                                                  (/ (max (:median-ms conv-res) 1e-6) 1000.0)))
                   parse-res  (run-bench
                               {:suite "2. Format Conversion"
                                :name (str "parse-dataset <- " fmt-lbl)
                                :scale (str scale-lbl " (" (int (/ ser-bytes 1024)) " KB in)")
                                :warmups eff-warmups
                                :iters eff-iters
                                :items-count n-rows
                                :bytes-count ser-bytes
                                :setup-fn (constantly serialized)
                                :run-fn (fn [s] (dp/parse-dataset fmt struct s))
                                :verify-fn (fn [parsed _]
                                             (assert (= n-rows (count parsed))
                                                     (str "Parse " fmt " expected " n-rows " got " (count parsed))))})
                   rt-res     (run-bench
                               {:suite "2. Format Conversion"
                                :name (str "round-trip " fmt-lbl " (ser+parse)")
                                :scale (str scale-lbl " (" (int (/ ser-bytes 1024)) " KB)")
                                :warmups eff-warmups
                                :iters eff-iters
                                :items-count n-rows
                                :bytes-count ser-bytes
                                :setup-fn (constantly rows)
                                :run-fn (fn [d]
                                          (dp/parse-dataset fmt struct (dp/convert-data d fmt struct)))
                                :verify-fn (fn [parsed _]
                                             (assert (= n-rows (count parsed))))})]
               [conv-res parse-res rt-res]))
           formats)))
      configs))))

(defn- bench-suite-3-compression []
  (assert (compression/ready?) "Zstd-WASM must be initialized before running Suite 3")
  (let [targets        [[10240  "~10 KB"  5 25]
                        [51200  "~50 KB"  3 15]
                        [256000 "~250 KB" 2 7]]
        transit-writer (t/writer :json)
        transit-reader (t/reader :json)
        suite-name     "3. Compression (lz-string vs Zstd-WASM)"]
    (vec
     (concat
      (mapcat
       (fn [[target-b label warmups iters]]
         (mapcat
          (fn [fmt]
            (let [payload      (make-target-payload fmt target-b)
                  in-bytes     (byte-len payload)
                  lz-comp      (lz/compressToEncodedURIComponent payload)
                  lz-bytes     (byte-len lz-comp)
                  lz-ratio     (.toFixed (* 100.0 (/ lz-bytes in-bytes)) 1)
                  zstd-comp    (compression/compress-uri payload)
                  zstd-bytes   (byte-len zstd-comp)
                  zstd-ratio   (.toFixed (* 100.0 (/ zstd-bytes in-bytes)) 1)
                  fmt-lbl      (str/upper-case (name fmt))
                  lz-scale     (str label " " fmt-lbl " (" (.toFixed (/ in-bytes 1024.0) 1) " KB -> "
                                    (.toFixed (/ lz-bytes 1024.0) 1) " KB, " lz-ratio "%)")
                  zstd-scale   (str label " " fmt-lbl " (" (.toFixed (/ in-bytes 1024.0) 1) " KB -> "
                                    (.toFixed (/ zstd-bytes 1024.0) 1) " KB, " zstd-ratio "%)")]
              (assert (compression/zstd-encoded? zstd-comp) "Expected z1: Zstd-WASM prefix")
              [(run-bench
                {:suite suite-name
                 :name "lz/compressToEncodedURIComponent"
                 :scale lz-scale
                 :warmups warmups
                 :iters iters
                 :bytes-count in-bytes
                 :setup-fn (constantly payload)
                 :run-fn (fn [s] (lz/compressToEncodedURIComponent s))
                 :verify-fn (fn [c _] (assert (and (string? c) (pos? (.-length c)))))
                 :note {:in-bytes in-bytes :compressed-bytes lz-bytes :ratio-pct lz-ratio}})

               (run-bench
                {:suite suite-name
                 :name "compression/compress-uri (Zstd-WASM)"
                 :scale zstd-scale
                 :warmups warmups
                 :iters iters
                 :bytes-count in-bytes
                 :setup-fn (constantly payload)
                 :run-fn compression/compress-uri
                 :verify-fn (fn [c _]
                              (assert (compression/zstd-encoded? c))
                              (assert (pos? (count c))))
                 :note {:in-bytes in-bytes :compressed-bytes zstd-bytes :ratio-pct zstd-ratio}})

               (run-bench
                {:suite suite-name
                 :name "lz/decompressFromEncodedURIComponent"
                 :scale lz-scale
                 :warmups warmups
                 :iters iters
                 :bytes-count in-bytes
                 :setup-fn (constantly lz-comp)
                 :run-fn (fn [c] (lz/decompressFromEncodedURIComponent c))
                 :verify-fn (fn [d _] (assert (= d payload)))
                 :note {:in-bytes in-bytes :compressed-bytes lz-bytes :ratio-pct lz-ratio}})

               (run-bench
                {:suite suite-name
                 :name "compression/decompress-uri (Zstd-WASM)"
                 :scale zstd-scale
                 :warmups warmups
                 :iters iters
                 :bytes-count in-bytes
                 :setup-fn (constantly zstd-comp)
                 :run-fn compression/decompress-uri
                 :verify-fn (fn [d _] (assert (= d payload)))
                 :note {:in-bytes in-bytes :compressed-bytes zstd-bytes :ratio-pct zstd-ratio}})]))
          [:json :edn]))
       targets)
      ;; End-to-end Transit + lz-string vs Transit + Zstd-WASM (utils/share.cljs)
      (let [state-10k      {:workspace "ws-analysis" :rows (make-row-maps 65)}
            raw-bytes      (byte-len (pr-str state-10k))
            legacy-encoded (lz/compressToEncodedURIComponent (t/write transit-writer state-10k))
            legacy-bytes   (byte-len legacy-encoded)
            legacy-lbl     (str "Transit+lz ~10 KB (" (.toFixed (/ legacy-bytes 1024.0) 1) " KB URI)")
            zstd-encoded   (share/encode-state state-10k)
            zstd-bytes     (byte-len zstd-encoded)
            zstd-lbl       (str "Transit+Zstd ~10 KB (" (.toFixed (/ zstd-bytes 1024.0) 1) " KB URI)")]
        (assert (compression/zstd-encoded? zstd-encoded) "Expected share/encode-state to produce z1: Zstd URI")
        [(run-bench
          {:suite suite-name
           :name "Transit + lz-string encode (legacy)"
           :scale legacy-lbl
           :warmups 3
           :iters 15
           :bytes-count raw-bytes
           :setup-fn (constantly state-10k)
           :run-fn (fn [m] (lz/compressToEncodedURIComponent (t/write transit-writer m)))
           :verify-fn (fn [s _] (assert (string? s)))
           :note {:raw-bytes raw-bytes :compressed-bytes legacy-bytes}})
         (run-bench
          {:suite suite-name
           :name "share/encode-state (Transit+Zstd)"
           :scale zstd-lbl
           :warmups 3
           :iters 15
           :bytes-count raw-bytes
           :setup-fn (constantly state-10k)
           :run-fn share/encode-state
           :verify-fn (fn [s _] (assert (compression/zstd-encoded? s)))
           :note {:raw-bytes raw-bytes :compressed-bytes zstd-bytes}})
         (run-bench
          {:suite suite-name
           :name "lz-string + Transit decode (legacy)"
           :scale legacy-lbl
           :warmups 3
           :iters 15
           :bytes-count raw-bytes
           :setup-fn (constantly legacy-encoded)
           :run-fn (fn [s] (t/read transit-reader (lz/decompressFromEncodedURIComponent s)))
           :verify-fn (fn [m _] (assert (= 65 (count (:rows m)))))
           :note {:raw-bytes raw-bytes :compressed-bytes legacy-bytes}})
         (run-bench
          {:suite suite-name
           :name "share/decode-state (Zstd+Transit)"
           :scale zstd-lbl
           :warmups 3
           :iters 15
           :bytes-count raw-bytes
           :setup-fn (constantly zstd-encoded)
           :run-fn share/decode-state
           :verify-fn (fn [m _] (assert (= 65 (count (:rows m)))))
           :note {:raw-bytes raw-bytes :compressed-bytes zstd-bytes}})])))))


(defn- bench-suite-4-malli []
  (let [configs [[1000  3 15]
                 [5000  2 10]
                 [20000 1 5]]]
    (vec
     (mapcat
      (fn [[n-rows warmups iters]]
        (let [rows      (make-malli-rows n-rows)
              scale-lbl (str (quot n-rows 1000) "k rows (8 cols)")]
          [(run-bench
            {:suite "4. Malli Schema Inference"
             :name "mp/provide (base)"
             :scale scale-lbl
             :warmups warmups
             :iters iters
             :items-count n-rows
             :setup-fn (constantly rows)
             :run-fn mp/provide
             :verify-fn (fn [s _]
                          (assert (= :vector (first s))))
             :sink-fn (fn [s] (count (second s)))})

           (run-bench
            {:suite "4. Malli Schema Inference"
             :name "malli/infer-schema (provide+refine)"
             :scale scale-lbl
             :warmups warmups
             :iters iters
             :items-count n-rows
             :setup-fn (constantly rows)
             :run-fn malli-comp/infer-schema
             :verify-fn (fn [res _]
                          (assert (:success res))
                          (assert (= :vector (first (:schema res)))))
             :sink-fn (fn [res] (count (second (:schema res))))})]))
      configs))))

(defn- bench-suite-5-vfs []
  (let [configs [[50   3 20]
                 [500  2 10]
                 [2000 1 5]]]
    (vec
     (mapcat
      (fn [[n-files warmups iters]]
        (let [specs      (make-vfs-specs n-files)
              total-bytes (reduce + 0 (map (fn [[_ b]] (byte-len b)) specs))
              populated  (populate-vfs specs)
              scale-lbl  (str n-files " files (" (int (/ total-bytes 1024)) " KB)")]
          [(run-bench
            {:suite "5. Workspace VFS (vfs/core)"
             :name "bulk vfs/write-file"
             :scale scale-lbl
             :warmups warmups
             :iters iters
             :items-count n-files
             :bytes-count total-bytes
             :setup-fn (constantly specs)
             :run-fn populate-vfs
             :verify-fn (fn [v _]
                          (assert (= n-files (:file-count (vfs/workspace-stats v "ws-bench")))))
             :sink-fn (fn [v] (count (vfs/workspace-files v "ws-bench")))})

           (run-bench
            {:suite "5. Workspace VFS (vfs/core)"
             :name "vfs/tree"
             :scale scale-lbl
             :warmups warmups
             :iters (if (= n-files 2000) 5 iters)
             :items-count n-files
             :setup-fn (constantly populated)
             :run-fn (fn [v] (vfs/tree v "ws-bench"))
             :verify-fn (fn [t _]
                          (assert (pos? (count (:node/children t)))))
             :sink-fn (fn [t] (count (:node/children t)))})

           (run-bench
            {:suite "5. Workspace VFS (vfs/core)"
             :name "vfs/search-files (:content? true)"
             :scale scale-lbl
             :warmups warmups
             :iters iters
             :items-count n-files
             :bytes-count total-bytes
             :setup-fn (constantly populated)
             :run-fn (fn [v] (vfs/search-files v "ANOMALY_THRESHOLD_SIGMA" {:workspace-id "ws-bench"
                                                                             :content? true}))
             :verify-fn (fn [hits _]
                          (assert (= (quot (+ n-files 49) 50) (count hits))))})

           (run-bench
            {:suite "5. Workspace VFS (vfs/core)"
             :name "vfs/search-files (path only)"
             :scale scale-lbl
             :warmups warmups
             :iters iters
             :items-count n-files
             :setup-fn (constantly populated)
             :run-fn (fn [v] (vfs/search-files v "file-4" {:workspace-id "ws-bench"
                                                           :content? false}))
             :verify-fn (fn [hits _]
                          (assert (pos? (count hits))))})]))
      configs))))

;; ---------------------------------------------------------------------------
;; Suite 6: Columnar Numerical Aggregation Baseline
;; ---------------------------------------------------------------------------

(defn- agg-cljs-vec-reduce-map [^objects xs]
  (let [res (reduce (fn [{:keys [sum mn mx]} x]
                      {:sum (+ sum x)
                       :mn  (if (< x mn) x mn)
                       :mx  (if (> x mx) x mx)})
                    {:sum 0.0 :mn js/Number.POSITIVE_INFINITY :mx js/Number.NEGATIVE_INFINITY}
                    xs)
        n   (count xs)]
    {:sum (:sum res) :mean (/ (:sum res) n) :min (:mn res) :max (:mx res) :n n}))

(defn- agg-cljs-vec-4pass-reduce [xs]
  (let [n  (count xs)
        s  (reduce + 0.0 xs)
        mn (reduce min xs)
        mx (reduce max xs)]
    {:sum s :mean (/ s n) :min mn :max mx :n n}))

(defn- agg-cljs-seq-reduce [xs]
  (let [s-seq (seq xs)]
    (loop [sq  s-seq
           sum 0.0
           mn  js/Number.POSITIVE_INFINITY
           mx  js/Number.NEGATIVE_INFINITY
           n   0]
      (if sq
        (let [x (first sq)]
          (recur (next sq) (+ sum x) (if (< x mn) x mn) (if (> x mx) x mx) (inc n)))
        {:sum sum :mean (/ sum n) :min mn :max mx :n n}))))

(defn- agg-float64-array [^js/Float64Array arr]
  (let [n (.-length arr)]
    (loop [i   0
           sum 0.0
           mn  js/Number.POSITIVE_INFINITY
           mx  js/Number.NEGATIVE_INFINITY]
      (if (< i n)
        (let [x (aget arr i)]
          (recur (inc i)
                 (+ sum x)
                 (if (< x mn) x mn)
                 (if (> x mx) x mx)))
        {:sum sum :mean (/ sum n) :min mn :max mx :n n}))))

(defn- bench-suite-6-numerical []
  (let [configs [[50000  5 25]
                 [250000 3 12]]]
    (vec
     (mapcat
      (fn [[n warmups iters]]
        (let [f64   (js/Float64Array. n)
              _     (dotimes [i n]
                      (aset f64 i (+ 10.0 (* 0.137 (mod (* i 7919) 10000)))))
              cvec  (vec (array-seq f64))
              bytes (* n 8)
              scale-lbl (str (quot n 1000) "k floats (" (int (/ bytes 1024)) " KB f64)")
              ref-res (agg-float64-array f64)
              verify-agg (fn [res _]
                           (assert (= n (:n res)))
                           (assert (< (js/Math.abs (- (:sum res) (:sum ref-res))) 1e-3))
                           (assert (< (js/Math.abs (- (:min res) (:min ref-res))) 1e-9))
                           (assert (< (js/Math.abs (- (:max res) (:max ref-res))) 1e-9)))]
          [(run-bench
            {:suite "6. Numerical Aggregation"
             :name "cljs-vec reduce (persistent map acc)"
             :scale scale-lbl
             :warmups warmups
             :iters iters
             :items-count n
             :bytes-count bytes
             :setup-fn (constantly cvec)
             :run-fn agg-cljs-vec-reduce-map
             :verify-fn verify-agg
             :sink-fn (fn [r] (int (:sum r)))})

           (run-bench
            {:suite "6. Numerical Aggregation"
             :name "cljs-vec 4-pass (reduce +/min/max)"
             :scale scale-lbl
             :warmups warmups
             :iters iters
             :items-count n
             :bytes-count bytes
             :setup-fn (constantly cvec)
             :run-fn agg-cljs-vec-4pass-reduce
             :verify-fn verify-agg
             :sink-fn (fn [r] (int (:sum r)))})

           (run-bench
            {:suite "6. Numerical Aggregation"
             :name "cljs-seq loop (first/next)"
             :scale scale-lbl
             :warmups warmups
             :iters iters
             :items-count n
             :bytes-count bytes
             :setup-fn (constantly cvec)
             :run-fn agg-cljs-seq-reduce
             :verify-fn verify-agg
             :sink-fn (fn [r] (int (:sum r)))})

           (run-bench
            {:suite "6. Numerical Aggregation"
             :name "js/Float64Array tight loop"
             :scale scale-lbl
             :warmups warmups
             :iters (* iters 2)
             :items-count n
             :bytes-count bytes
             :setup-fn (constantly f64)
             :run-fn agg-float64-array
             :verify-fn verify-agg
             :sink-fn (fn [r] (int (:sum r)))})]))
      configs))))

;; ---------------------------------------------------------------------------
;; Suite 7: DuckDB-WASM (Worker)
;; ---------------------------------------------------------------------------

(defn- make-floats-csv-and-ref [n]
  (let [f64 (js/Float64Array. n)
        sb  (js/Array (inc n))]
    (aset sb 0 "v")
    (dotimes [i n]
      (let [x (+ 10.0 (* 0.137 (mod (* i 7919) 10000)))]
        (aset f64 i x)
        (aset sb (inc i) (str x))))
    {:csv     (.join sb "\n")
     :ref-res (agg-float64-array f64)
     :bytes   (* n 8)}))

(defn- create-node-duckdb-worker
  "Wraps a Node.js `worker_threads.Worker` running DuckDB's worker script into the
   WebWorker interface (`addEventListener`/`removeEventListener`/`postMessage`/`terminate`)
   expected by `@duckdb/duckdb-wasm`'s `AsyncDuckDB`."
  [worker-path]
  (let [WorkerCtor (gobj/get wt "Worker")
        shim       (str "const { parentPort, workerData } = require('worker_threads');\n"
                        "globalThis.self = globalThis;\n"
                        "globalThis.postMessage = (msg, transfer) => parentPort.postMessage(msg, transfer);\n"
                        "require(workerData.workerPath);\n"
                        "parentPort.on('message', (data) => {\n"
                        "  if (globalThis.onmessage) globalThis.onmessage({ data });\n"
                        "});\n")
        ^js w      (new WorkerCtor shim (js-obj "eval" true
                                              "workerData" (js-obj "workerPath" worker-path)))
        ^js listeners (js/Map.)]
    (.on w "message"
         (fn [data]
           (when-let [^js fns (.get listeners "message")]
             (.forEach fns (fn [f] (f (js-obj "data" data)))))))
    (.on w "error"
         (fn [^js err]
           (when-let [^js fns (.get listeners "error")]
             (.forEach fns (fn [f] (f err))))))
    (.on w "exit"
         (fn [_]
           (when-let [^js fns (.get listeners "close")]
             (.forEach fns (fn [f] (f (js-obj)))))))
    (js-obj
     "addEventListener" (fn [t f]
                          (let [^js s (or (.get listeners t)
                                          (let [ns (js/Set.)]
                                            (.set listeners t ns)
                                            ns))]
                            (.add s f)))
     "removeEventListener" (fn [t f]
                             (when-let [^js s (.get listeners t)]
                               (.delete s f)))
     "postMessage" (fn [msg transfer]
                     (.postMessage w msg transfer))
     "terminate" (fn []
                   (.terminate w)))))

(defn- init-duckdb-node! []
  (let [eh-wasm    (.resolve path "node_modules/@duckdb/duckdb-wasm/dist/duckdb-eh.wasm")
        eh-worker  (.resolve path "node_modules/@duckdb/duckdb-wasm/dist/duckdb-node-eh.worker.cjs")
        mvp-wasm   (.resolve path "node_modules/@duckdb/duckdb-wasm/dist/duckdb-mvp.wasm")
        mvp-worker (.resolve path "node_modules/@duckdb/duckdb-wasm/dist/duckdb-node-mvp.worker.cjs")
        bundles    (js-obj "mvp" (js-obj "mainModule" mvp-wasm "mainWorker" mvp-worker)
                           "eh"  (js-obj "mainModule" eh-wasm  "mainWorker" eh-worker))
        VoidLogger (gobj/get duckdb "VoidLogger")
        logger     (new VoidLogger)
        t0         (now-ms)]
    (-> (js-invoke duckdb "selectBundle" bundles)
        (.then (fn [^js bundle]
                 (let [main-mod    (gobj/get bundle "mainModule")
                       main-worker (gobj/get bundle "mainWorker")
                       worker      (create-node-duckdb-worker main-worker)]
                   (duckdb-rt/init! {:bundle (js-obj "mainModule" main-mod "pthreadWorker" nil)
                                     :worker worker
                                     :logger logger}))))
        (.then (fn [_]
                 (- (now-ms) t0))))))

(defn- bench-suite-7-duckdb []
  (let [suite-name  "7. DuckDB-WASM (Worker)"
        csv-50k     (make-csv-text 50000)
        csv-bytes   (byte-len csv-50k)
        csv-scale   (str "50k rows (" (int (/ csv-bytes 1024)) " KB)")
        floats-info (make-floats-csv-and-ref 250000)
        ref-res     (:ref-res floats-info)
        acc         (volatile! [])
        init-ms-box (volatile! nil)]
    (-> (init-duckdb-node!)
        (.then (fn [init-ms]
                 (vreset! init-ms-box init-ms)
                 (log-stderr! (str "[bench] DuckDB-WASM worker initialized in " (.toFixed init-ms 1) "ms"))
                 (run-bench-async
                  {:suite suite-name
                   :name "duckdb/register-csv! (50k CSV -> table)"
                   :scale csv-scale
                   :warmups 2
                   :iters 5
                   :items-count 50000
                   :bytes-count csv-bytes
                   :setup-fn (constantly csv-50k)
                   :run-fn (fn [txt] (duckdb-rt/register-csv! "bench_50k" txt))
                   :verify-fn (fn [info _]
                                (assert (= "bench_50k" (:table info)))
                                (assert (= 50000 (:row-count info)))
                                (assert (= 8 (count (:columns info)))))
                   :sink-fn :row-count
                   :note {:duckdb-init-ms init-ms}})))
        (.then (fn [r1]
                 (vswap! acc conj r1)
                 (run-bench-async
                  {:suite suite-name
                   :name "duckdb/query! (WHERE + ORDER BY LIMIT 25)"
                   :scale "50k rows -> 25 rows"
                   :warmups 3
                   :iters 15
                   :items-count nil
                   :setup-fn (constantly "SELECT * FROM \"bench_50k\" WHERE \"score\" > 50.0 ORDER BY \"revenue\" DESC LIMIT 25")
                   :run-fn (fn [sql] (duckdb-rt/query! sql))
                   :verify-fn (fn [res _]
                                (assert (= 25 (:row-count res)))
                                (let [rows (:rows res)
                                      revs (mapv :revenue rows)]
                                  (assert (every? #(> (:score %) 50.0) rows))
                                  (assert (= revs (vec (sort > revs))))))
                   :sink-fn (fn [r] (+ (:row-count r) (count (:columns r))))})))
        (.then (fn [r2]
                 (vswap! acc conj r2)
                 (run-bench-async
                  {:suite suite-name
                   :name "duckdb/query-page! (COUNT + LIMIT 25)"
                   :scale "50k rows -> 25 rows"
                   :warmups 3
                   :iters 10
                   :items-count nil
                   :setup-fn (constantly {:table "bench_50k"
                                          :filters {:region "North"}
                                          :sort-col :revenue
                                          :sort-dir :desc
                                          :page 0
                                          :rows-per-page 25})
                   :run-fn (fn [opts] (duckdb-rt/query-page! opts))
                   :verify-fn (fn [res _]
                                (assert (= 12500 (:total-rows res)))
                                (assert (= 25 (count (:page-data res))))
                                (assert (every? #(= "North" (:region %)) (:page-data res))))
                   :sink-fn (fn [r] (+ (:total-rows r) (count (:page-data r))))})))
        (.then (fn [r2b]
                 (vswap! acc conj r2b)
                 (run-bench-async
                  {:suite suite-name
                   :name "duckdb/summarize-table! (SUMMARIZE)"
                   :scale "50k rows (8 cols)"
                   :warmups 2
                   :iters 10
                   :items-count 50000
                   :bytes-count csv-bytes
                   :setup-fn (constantly "bench_50k")
                   :run-fn (fn [t] (duckdb-rt/summarize-table! t))
                   :verify-fn (fn [res _]
                                (assert (= 8 (:row-count res)))
                                (assert (= "id" (:column_name (first (:rows res))))))
                   :sink-fn (fn [r] (+ (:row-count r) (count (:columns r))))})))
        (.then (fn [r3]
                 (vswap! acc conj r3)
                 (log-stderr! "[bench] Loading floats_250k into DuckDB-WASM...")
                 (duckdb-rt/register-csv! "floats_250k" (:csv floats-info))))
        (.then (fn [finfo]
                 (assert (= 250000 (:row-count finfo))
                         (str "Expected 250000 float rows, got " (:row-count finfo)))
                 (run-bench-async
                  {:suite suite-name
                   :name "duckdb/query! (SUM/AVG/MIN/MAX)"
                   :scale "250k floats (1953 KB f64)"
                   :warmups 3
                   :iters 15
                   :items-count 250000
                   :bytes-count (:bytes floats-info)
                   :setup-fn (constantly "SELECT SUM(\"v\") AS s, AVG(\"v\") AS m, MIN(\"v\") AS mn, MAX(\"v\") AS mx FROM \"floats_250k\"")
                   :run-fn (fn [sql] (duckdb-rt/query! sql))
                   :verify-fn (fn [res _]
                                (assert (= 1 (:row-count res)))
                                (let [row (first (:rows res))]
                                  (assert (< (js/Math.abs (- (:s row) (:sum ref-res))) 1e-3))
                                  (assert (< (js/Math.abs (- (:m row) (:mean ref-res))) 1e-6))
                                  (assert (< (js/Math.abs (- (:mn row) (:min ref-res))) 1e-9))
                                  (assert (< (js/Math.abs (- (:mx row) (:max ref-res))) 1e-9))))
                   :sink-fn (fn [r] (int (or (:s (first (:rows r))) 0)))})))
        (.then (fn [r4]
                 (vswap! acc conj r4)
                 {:results @acc
                  :duckdb-init-ms @init-ms-box}))
        (.finally (fn []
                    (duckdb-rt/terminate!))))))

;; ---------------------------------------------------------------------------
;; Reporting (Markdown Tables + JSON Summary)
;; ---------------------------------------------------------------------------

(defn- fmt-num [v decimals]
  (if (nil? v)
    "-"
    (.toFixed (double v) decimals)))

(defn- fmt-rate [r]
  (cond
    (nil? r) "-"
    (>= r 1000000.0) (str (.toFixed (/ r 1000000.0) 2) "M/s")
    (>= r 1000.0)    (str (.toFixed (/ r 1000.0) 1) "k/s")
    :else            (str (.toFixed r 1) "/s")))

(defn- print-markdown-report [env results]
  (println "\n# bb-web-ds-tools Frontend Benchmark Results\n")
  (println "## Environment")
  (println (str "- Node: `" (:node-version env) "` | V8: `" (:v8-version env) "`"))
  (println (str "- Platform: `" (:platform env) "` (`" (:arch env) "`) | CPUs: "
                (:cpu-count env) "x `" (:cpu-model env) "`"))
  (println (str "- Total RAM: `" (.toFixed (/ (:total-mem-bytes env) (* 1024.0 1024.0 1024.0)) 2) " GB`"
                " | Expose GC: `" (:expose-gc env) "`"))
  (when (or (:zstd-init-ms env) (:duckdb-init-ms env))
    (println (str "- WASM Init:"
                  (when (:zstd-init-ms env)
                    (str " Zstd-WASM `" (.toFixed (:zstd-init-ms env) 2) " ms`"))
                  (when (and (:zstd-init-ms env) (:duckdb-init-ms env)) " |")
                  (when (:duckdb-init-ms env)
                    (str " DuckDB-WASM Worker `" (.toFixed (:duckdb-init-ms env) 2) " ms`")))))
  (println)
  (doseq [rows (partition-by :suite results)]
    (let [s-name (:suite (first rows))]
      (println (str "### " s-name "\n"))
      (println "| Operation | Scale | Warmup/Iter | Min (ms) | Median (ms) | Mean (ms) | P95 (ms) | Throughput | MB/s | Heap Delta (KB) |")
      (println "|---|---|---:|---:|---:|---:|---:|---:|---:|---:|")
      (doseq [r rows]
        (println (str "| " (:name r)
                      " | " (:scale r)
                      " | " (:warmups r) "/" (:iters r)
                      " | " (fmt-num (:min-ms r) 3)
                      " | " (fmt-num (:median-ms r) 3)
                      " | " (fmt-num (:mean-ms r) 3)
                      " | " (fmt-num (:p95-ms r) 3)
                      " | " (if (:items-per-s r)
                              (fmt-rate (:items-per-s r))
                              (str (fmt-num (:ops-per-s r) 1) " ops/s"))
                      " | " (fmt-num (:mb-per-s r) 2)
                      " | " (fmt-num (:heap-kb r) 1)
                      " |")))
      (println))))

(defn- collect-env []
  (let [cpus (.cpus os)]
    {:node-version    (.-version js/process)
     :v8-version      (.-v8 (.-versions js/process))
     :platform        (.-platform js/process)
     :arch            (.-arch js/process)
     :cpu-count       (.-length cpus)
     :cpu-model       (if (pos? (.-length cpus)) (.-model (aget cpus 0)) "unknown")
     :total-mem-bytes (.totalmem os)
     :expose-gc       (fn? (.-gc js/global))
     :timestamp       (.toISOString (js/Date.))}))

(defn- parse-suites-arg [args]
  (if-let [arg (some #(when (str/starts-with? % "--suites=") %) args)]
    (into #{}
          (map #(js/parseInt % 10))
          (str/split (subs arg (count "--suites=")) #","))
    #{1 2 3 4 5 6 7}))

(defn main [& args]
  (let [suites    (parse-suites-arg args)
        base-env  (collect-env)
        t-start   (now-ms)
        t-zstd0   (now-ms)]
    (println "Running bb-web-ds-tools frontend benchmarks (release build)...")
    (-> (compression/init!)
        (.then (fn [zstd-ok?]
                 (assert (true? zstd-ok?) "compression/init! must resolve to true")
                 (let [zstd-init-ms (- (now-ms) t-zstd0)
                       _  (log-stderr! (str "[bench] Zstd-WASM initialized in " (.toFixed zstd-init-ms 2) "ms"))
                       s1 (if (suites 1) (bench-suite-1-csv-and-tabular) [])
                       s2 (if (suites 2) (bench-suite-2-format-conversions) [])
                       s3 (if (suites 3) (bench-suite-3-compression) [])
                       s4 (if (suites 4) (bench-suite-4-malli) [])
                       s5 (if (suites 5) (bench-suite-5-vfs) [])
                       s6 (if (suites 6) (bench-suite-6-numerical) [])
                       sync-res (vec (concat s1 s2 s3 s4 s5 s6))]
                   (if (suites 7)
                     (-> (bench-suite-7-duckdb)
                         (.then (fn [{:keys [results duckdb-init-ms]}]
                                  {:env     (assoc base-env
                                                   :zstd-init-ms zstd-init-ms
                                                   :duckdb-init-ms duckdb-init-ms)
                                   :results (vec (concat sync-res results))})))
                     (js/Promise.resolve
                      {:env     (assoc base-env :zstd-init-ms zstd-init-ms)
                       :results sync-res})))))
        (.then (fn [{:keys [env results]}]
                 (let [total-s (/ (- (now-ms) t-start) 1000.0)]
                   (print-markdown-report env results)
                   (println (str "Total benchmark wall time: " (.toFixed total-s 2) " s (sink checksum: " @sink ")"))
                   (println "\n## JSON Summary\n")
                   (println (js/JSON.stringify
                             (clj->js {:environment env
                                       :total-wall-seconds total-s
                                       :sink @sink
                                       :results results})
                             nil 2))
                   (.exit js/process 0))))
        (.catch (fn [err]
                  (js/console.error "Benchmark failed:" err)
                  (-> (duckdb-rt/terminate!)
                      (.catch (fn [_] nil))
                      (.finally (fn [] (.exit js/process 1)))))))))

