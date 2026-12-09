(ns bb-web-ds-tools.perf-fixes-test
  (:require [clojure.test :refer [deftest is testing]]
            [clojure.string :as str]
            [malli.core :as m]
            [bb-web-ds-tools.vfs.core :as vfs]
            [bb-web-ds-tools.components.malli :as malli]
            #?(:cljs [cljs.reader :as reader])
            #?(:cljs [bb-web-ds-tools.utils.dataset-processing :as dp])))

;; ---------------------------------------------------------------------------
;; VFS parent-path and O(F) tree tests
;; ---------------------------------------------------------------------------

(deftest vfs-parent-path-edge-cases-test
  (testing "Root, empty, and nil paths"
    (is (nil? (vfs/parent-path nil)))
    (is (nil? (vfs/parent-path "/")))
    (is (nil? (vfs/parent-path "")))
    (is (nil? (vfs/parent-path "///"))))

  (testing "Canonical non-root paths (O(1) fast path)"
    (is (= "/" (vfs/parent-path "/a.csv")))
    (is (= "/" (vfs/parent-path "/alpha")))
    (is (= "/data" (vfs/parent-path "/data/a.csv")))
    (is (= "/a/b/c" (vfs/parent-path "/a/b/c/d.edn"))))

  (testing "Non-canonical fallback paths preserve split-path behavior"
    (is (= "/" (vfs/parent-path "/a/")))
    (is (= "/data" (vfs/parent-path "/data/a/")))
    (is (= "/a" (vfs/parent-path "a/b.csv")))
    (is (= "/" (vfs/parent-path "file.txt")))))

(defn- check-tree-invariants
  "Recursively verifies ordering (dirs before files, case-insensitive name),
   parent-path linkage, file/dir counts, and max depth."
  [node depth]
  (let [children (:node/children node)
        sort-keys (map (fn [c]
                         [(if (= :dir (:file/kind c)) 0 1)
                          (str/lower-case (:file/name c))])
                       children)
        dirs (filter #(= :dir (:file/kind %)) children)
        files (filter #(= :file (:file/kind %)) children)]
    (is (= (sort sort-keys) sort-keys)
        (str "Children out of order in " (:file/path node)))
    (is (= (concat dirs files) children)
        (str "Directories must precede files in " (:file/path node)))
    (doseq [c children]
      (is (= (:file/path node) (vfs/parent-path (:file/path c)))
          (str "Parent mismatch for " (:file/path c))))
    (reduce (fn [{:keys [file-count dir-count max-depth]} child]
              (if (= :dir (:file/kind child))
                (let [sub (check-tree-invariants child (inc depth))]
                  {:file-count (+ file-count (:file-count sub))
                   :dir-count  (+ dir-count 1 (:dir-count sub))
                   :max-depth  (max max-depth (:max-depth sub))})
                {:file-count (inc file-count)
                 :dir-count  dir-count
                 :max-depth  (max max-depth (inc depth))}))
            {:file-count 0 :dir-count 0 :max-depth depth}
            children)))

(deftest vfs-tree-500-files-test
  (testing "vfs/tree preserves exact structure, dir-first alphabetical ordering, and depth on 500 files"
    (let [counter (atom 0)
          opts    {:workspace-id "ws-perf"
                   :now          1700000000000
                   :id-fn        #(str "id-" (swap! counter inc))}
          v0      (vfs/create-vfs (assoc opts
                                         :default-workspace-id "ws-perf"
                                         :default-workspace-name "Perf"))
          dirs    ["/Alpha/sub-A/deep-1"
                   "/beta/Sub-B/nested/leaf"
                   "/gamma/sub-c"
                   "/Delta/sub-D/tier-2/tier-3"
                   "/epsilon"]
          v-pop   (reduce (fn [acc i]
                            (let [prefix (if (zero? (mod i 50))
                                           (if (even? (quot i 50)) "/Zeta-" "/alpha-")
                                           (str (nth dirs (mod i (count dirs))) "/"))
                                  fname  (str (if (even? i) "Item-" "item-") i ".csv")
                                  path   (str prefix fname)]
                              (:ok (vfs/write-file acc path (str "row," i) opts))))
                          v0
                          (range 500))
          t       (vfs/tree v-pop "ws-perf")
          stats   (vfs/workspace-stats v-pop "ws-perf")
          summary (check-tree-invariants t 0)]
      (is (= "/" (:file/path t)))
      (is (= 500 (:file-count stats)))
      (is (= 500 (:file-count summary)))
      (is (= (:dir-count stats) (:dir-count summary)))
      (is (>= (:max-depth summary) 5)))))

;; ---------------------------------------------------------------------------
;; Malli infer-schema sampling & refinement tests
;; ---------------------------------------------------------------------------

(defn- entry-schema [schema k]
  (when (and (vector? schema) (= :map (first schema)))
    (let [entries (if (map? (second schema)) (nnext schema) (next schema))
          entry   (first (filter #(= k (first %)) entries))]
      (when entry
        (if (map? (second entry)) (nth entry 2) (second entry))))))

(deftest malli-infer-schema-2000-rows-test
  (testing "Single nil outside 500-row sample wraps refined leaf schemas in [:maybe ...] and validates 100%"
    (let [data (mapv (fn [i]
                       (if (= i 1337)
                         {:id i :score nil :tag nil :label nil :active nil}
                         {:id     i
                          :score  (+ 0.5 i)
                          :tag    (nth ["A" "B" "C"] (mod i 3))
                          :label  (str "Row-" i)
                          :active (even? i)}))
                     (range 2000))
          res  (malli/infer-schema data)
          s    (:schema res)]
      (is (:success res))
      (is (= [:int {:min 0 :max 1999}] (entry-schema s :id)))
      (is (= [:maybe [:double {:min 0.5 :max 1999.5}]] (entry-schema s :score)))
      (is (= [:maybe [:enum "A" "B" "C"]] (entry-schema s :tag)))
      (is (= [:maybe :string] (entry-schema s :label)))
      (is (= [:maybe :boolean] (entry-schema s :active)))
      (is (every? #(m/validate s %) data))))

  (testing "2,000 unique IDs short-circuits cleanly to :string"
    (let [data (mapv (fn [i] {:uid (str "ID-" i) :n i}) (range 2000))
          res  (malli/infer-schema data)
          s    (:schema res)]
      (is (:success res))
      (is (= :string (entry-schema s :uid)))
      (is (= [:int {:min 0 :max 1999}] (entry-schema s :n)))
      (is (every? #(m/validate s %) data))))

  (testing "Categorical column + exact global :min/:max across all 2,000 rows including outliers outside sample"
    (let [data (mapv (fn [i]
                       {:metric   (cond
                                    (= i 1337) -999
                                    (= i 1339) 99999
                                    :else (mod i 100))
                        :category (if (= i 1339)
                                    "rare"
                                    (nth ["alpha" "beta" "gamma"] (mod i 3)))})
                     (range 2000))
          res  (malli/infer-schema data)
          s    (:schema res)]
      (is (:success res))
      (is (= [:int {:min -999 :max 99999}] (entry-schema s :metric)))
      (is (= [:enum "alpha" "beta" "gamma" "rare"] (entry-schema s :category)))
      (is (every? #(m/validate s %) data))))

  (testing "Custom :sample-size option (including small sample-size and nil to disable)"
    (let [data (mapv (fn [i]
                       {:id    i
                        :notes (if (= i 137) nil (str "N-" i))})
                     (range 2000))
          r50  (malli/infer-schema data 200 {:sample-size 50})
          r1   (malli/infer-schema data 200 {:sample-size 1})
          rnil (malli/infer-schema data 200 {:sample-size nil})]
      (is (:success r50))
      (is (= [:maybe :string] (entry-schema (:schema r50) :notes)))
      (is (every? #(m/validate (:schema r50) %) data))

      (is (:success r1))
      (is (= [:maybe :string] (entry-schema (:schema r1) :notes)))
      (is (every? #(m/validate (:schema r1) %) data))

      (is (:success rnil))
      (is (= [:maybe :string] (entry-schema (:schema rnil) :notes)))
      (is (every? #(m/validate (:schema rnil) %) data)))))

;; ---------------------------------------------------------------------------
;; CLJS dataset-processing EDN threshold tests
;; ---------------------------------------------------------------------------

#?(:cljs
   (deftest convert-data-edn-threshold-test
     (testing "Small datasets (<= 200 rows) pretty-print EDN with newlines"
       (let [rows         (mapv (fn [i] {:id i :label (str "row-" i)}) (range 200))
             out-row-maps (dp/convert-data rows :edn :row-maps)
             out-columnar (dp/convert-data rows :edn :columnar)]
         (is (str/includes? out-row-maps "\n"))
         (is (= rows (reader/read-string out-row-maps)))
         (is (str/includes? out-columnar "\n"))
         (is (= rows (dp/parse-dataset :edn :columnar out-columnar)))))

     (testing "Large datasets (250 rows) emit compact single-line EDN that round-trips"
       (let [rows          (mapv (fn [i] {:id i :label (str "row-" i) :_uuid (str "u-" i)})
                                 (range 250))
             expected      (mapv #(dissoc % :_uuid) rows)
             out-row-maps  (dp/convert-data rows :edn :row-maps)
             out-columnar  (dp/convert-data rows :edn :columnar)]
         (is (not (str/includes? out-row-maps "\n")))
         (is (not (str/includes? out-row-maps ":_uuid")))
         (is (= expected (reader/read-string out-row-maps)))

         (is (not (str/includes? out-columnar "\n")))
         (is (not (str/includes? out-columnar ":_uuid")))
         (is (= {:id    (vec (range 250))
                 :label (mapv #(str "row-" %) (range 250))}
                (reader/read-string out-columnar)))
         (is (= expected (dp/parse-dataset :edn :columnar out-columnar)))))))
