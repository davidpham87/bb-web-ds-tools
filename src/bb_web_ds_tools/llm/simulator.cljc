(ns bb-web-ds-tools.llm.simulator
  "Pure, cross-platform deterministic offline/CI simulator for the Gemma 4
   workbench. Extracted from `bb-web-ds-tools.llm.core`."
  (:require [bb-web-ds-tools.llm.tools :as tools]
            [clojure.edn :as edn]
            [clojure.string :as str]
            #?(:clj [cheshire.core :as json])))

(def ^:private sample-sales-rows
  [{"region" "North" "quarter" "Q1" "revenue" 12400 "units" 42}
   {"region" "South" "quarter" "Q1" "revenue" 9800  "units" 31}
   {"region" "West"  "quarter" "Q1" "revenue" 11600 "units" 39}
   {"region" "North" "quarter" "Q2" "revenue" 15100 "units" 53}
   {"region" "South" "quarter" "Q2" "revenue" 11200 "units" 38}
   {"region" "West"  "quarter" "Q2" "revenue" 13900 "units" 47}])

(defn- parse-json-safe [s]
  (when (and (string? s) (not (str/blank? s)))
    (try
      {:ok #?(:cljs (js->clj (js/JSON.parse s) :keywordize-keys true)
              :clj  (json/parse-string s true))}
      (catch #?(:cljs :default :clj Exception) _ nil))))

(defn- generate-json [data]
  #?(:cljs (js/JSON.stringify (clj->js data) nil 2)
     :clj  (json/generate-string data {:pretty true})))

(defn- generate-json-compact [data]
  #?(:cljs (js/JSON.stringify (clj->js data))
     :clj  (json/generate-string data)))

(defn- normalize-lang [lang]
  (let [s (some-> (cond
                    (keyword? lang) (name lang)
                    (string? lang) lang
                    :else nil)
                  str/trim
                  str/lower-case)]
    (if (#{"clojure" "python" "r"} s)
      s
      "clojure")))

(defn- normalize-file-entry [entry]
  (when (and (map? entry) (not= :dir (:file/kind entry)))
    (let [path    (or (:file/path entry) (:path entry) (get entry "path") (:name entry))
          content (or (:file/content entry) (:content entry) (get entry "content") "")
          fmt     (some-> (or (:file/format entry) (:format entry) (get entry "format"))
                          name
                          str/lower-case)]
      (when (and (string? path) (not (str/blank? path)))
        (cond-> {:file/path    path
                 :file/content (if (string? content) content (pr-str content))}
          fmt (assoc :file/format fmt))))))

(defn- normalize-workspace-files [workspace-files]
  (let [entries (cond
                  (nil? workspace-files) []
                  (map? workspace-files)
                  (keep (fn [[k v]]
                          (cond
                            (map? v) (normalize-file-entry
                                      (if (or (:file/path v) (:path v))
                                        v
                                        (assoc v :file/path (str k))))
                            (string? v) {:file/path (str k) :file/content v}
                            :else nil))
                        workspace-files)
                  (sequential? workspace-files)
                  (keep normalize-file-entry workspace-files)
                  :else [])]
    (vec (sort-by :file/path entries))))

(defn- coerce-scalar [s]
  (if-not (string? s)
    s
    (let [trimmed (str/trim s)]
      (cond
        (re-matches #"^-?\d+$" trimmed)
        #?(:clj (Long/parseLong trimmed) :cljs (js/parseInt trimmed 10))

        (re-matches #"^-?\d+\.\d+$" trimmed)
        #?(:clj (Double/parseDouble trimmed) :cljs (js/parseFloat trimmed))

        :else trimmed))))

(defn- split-delimited-line [line delim]
  (let [n (count line)]
    (loop [i     0
           in-q? false
           cur   []
           acc   []]
      (if (>= i n)
        (conj acc (apply str cur))
        (let [ch (nth line i)]
          (cond
            (and in-q? (= ch \"))
            (if (and (< (inc i) n) (= (nth line (inc i)) \"))
              (recur (+ i 2) true (conj cur \") acc)
              (recur (inc i) false cur acc))

            (= ch \")
            (recur (inc i) true cur acc)

            (and (not in-q?) (= ch delim))
            (recur (inc i) false [] (conj acc (apply str cur)))

            :else
            (recur (inc i) in-q? (conj cur ch) acc)))))))

(defn- parse-delimited-rows [text delim]
  (let [lines (->> (str/split (or text "") #"\r?\n")
                   (remove str/blank?)
                   vec)]
    (when (>= (count lines) 2)
      (let [headers (mapv (comp str/trim str) (split-delimited-line (first lines) delim))
            rows    (->> (rest lines)
                         (take 50)
                         (mapv (fn [ln]
                                 (let [cells (split-delimited-line ln delim)]
                                   (into {}
                                         (map-indexed (fn [idx h]
                                                        [h (coerce-scalar (nth cells idx ""))]))
                                         headers)))))]
        (when (and (seq headers) (seq rows))
          {:columns headers :rows rows})))))

(defn- columnar->rows [col-map]
  (let [cols (mapv name (keys col-map))
        vecs (mapv vec (vals col-map))
        cnt  (reduce max 0 (map count vecs))]
    (when (and (seq cols) (pos? cnt))
      {:columns cols
       :rows    (mapv (fn [i]
                        (into {}
                              (map-indexed (fn [ci c]
                                             [c (coerce-scalar (nth (nth vecs ci) i nil))]))
                              cols))
                      (range (min cnt 50)))})))

(defn- stringify-row-keys [row]
  (into {} (map (fn [[k v]] [(if (keyword? k) (name k) (str k)) v])) row))

(defn- parse-tabular-file [{:file/keys [path content format]}]
  (let [lower-path (str/lower-case path)
        fmt        (or format
                       (cond
                         (str/ends-with? lower-path ".csv") "csv"
                         (str/ends-with? lower-path ".tsv") "tsv"
                         (str/ends-with? lower-path ".json") "json"
                         (str/ends-with? lower-path ".edn") "edn"
                         :else nil))]
    (case fmt
      "csv" (parse-delimited-rows content \,)
      "tsv" (parse-delimited-rows content \tab)
      "json"
      (let [{:keys [ok]} (parse-json-safe content)]
        (cond
          (and (sequential? ok) (map? (first ok)))
          (let [rows (mapv stringify-row-keys (take 50 ok))]
            {:columns (vec (keys (first rows))) :rows rows})
          (and (map? ok) (every? sequential? (vals ok)))
          (columnar->rows ok)
          :else nil))
      "edn"
      (try
        (let [data (edn/read-string content)]
          (cond
            (and (sequential? data) (map? (first data)))
            (let [rows (mapv stringify-row-keys (take 50 data))]
              {:columns (vec (keys (first rows))) :rows rows})
            (and (map? data) (every? sequential? (vals data)))
            (columnar->rows data)
            :else nil))
        (catch #?(:cljs :default :clj Exception) _ nil))
      nil)))

(defn- data-file-candidate? [{:file/keys [path]}]
  (let [lp (str/lower-case path)]
    (and (or (str/ends-with? lp ".csv")
             (str/ends-with? lp ".tsv")
             (str/ends-with? lp ".json")
             (str/ends-with? lp ".edn"))
         (not (str/starts-with? lp "/schemas/"))
         (not (str/starts-with? lp "/queries/"))
         (not (str/starts-with? lp "/charts/")))))

(defn- pick-workspace-dataset [query workspace-files]
  (let [files      (normalize-workspace-files workspace-files)
        q-lower    (str/lower-case (or query ""))
        candidates (filter data-file-candidate? files)
        ordered    (sort-by (fn [{:file/keys [path]}]
                              [(if (and (not (str/blank? q-lower))
                                        (or (str/includes? q-lower (str/lower-case path))
                                            (str/includes? q-lower (str/lower-case (last (str/split path #"/"))))))
                                 0 1)
                               (if (not= path "/data/sales.csv") 0 1)
                               path])
                            candidates)]
    (or (some (fn [f]
                (when-let [parsed (parse-tabular-file f)]
                  (assoc parsed :source-path (:file/path f))))
              ordered)
        {:source-path nil
         :columns     ["region" "quarter" "revenue" "units"]
         :rows        sample-sales-rows})))

(defn- numeric-column? [rows col]
  (let [vals (->> rows (map #(get % col)) (remove #(or (nil? %) (= "" %))))]
    (and (seq vals) (every? number? vals))))

(defn- pick-chart-fields [columns rows]
  (let [num-cols    (filterv #(numeric-column? rows %) columns)
        cat-cols    (filterv #(not (numeric-column? rows %)) columns)
        preferred-y (some #(when (some #{(str/lower-case %)}
                                       ["revenue" "sales" "amount" "total" "value" "count" "units" "score" "price"])
                             %)
                          num-cols)
        y-field     (or preferred-y (first num-cols))
        x-field     (or (first cat-cols) (first columns))
        color-col   (second cat-cols)]
    {:x-field     x-field
     :y-field     y-field
     :color-field color-col
     :rows        (if y-field
                    rows
                    (mapv #(assoc % "count" 1) rows))
     :y-label     (or y-field "count")}))

(defn- aggregate-summary [rows x-field y-field]
  (let [ordered-keys (reduce (fn [acc r]
                               (let [k (str (get r x-field "All"))]
                                 (if (some #{k} acc) acc (conj acc k))))
                             []
                             rows)
        grouped      (group-by #(str (get % x-field "All")) rows)]
    (mapv (fn [k]
            (let [grp   (get grouped k)
                  total (reduce + 0 (map #(let [v (get % y-field 0)]
                                            (if (number? v) v 0))
                                         grp))]
              {:group k
               :total total
               :count (count grp)}))
          ordered-keys)))

(defn- csv-cell [v]
  (let [s (str v)]
    (if (or (str/includes? s ",") (str/includes? s "\"") (str/includes? s "\n"))
      (str "\"" (str/replace s "\"" "\"\"") "\"")
      s)))

(defn- summary->csv [x-field y-field summary]
  (let [y-col  (str "total_" (str/replace (str/lower-case y-field) #"[^a-z0-9]+" "_"))
        header (str (csv-cell x-field) "," y-col ",rows")
        lines  (map (fn [{:keys [group total count]}]
                      (str (csv-cell group) "," total "," count))
                    summary)]
    (str/join "\n" (cons header lines))))

(defn- derive-slug [source-path x-field y-field]
  (let [base (if source-path
               (-> source-path
                   (str/split #"/")
                   last
                   (str/replace #"\.[^.]+$" ""))
               (str y-field "_by_" x-field))
        cleaned (-> base
                    str/lower-case
                    (str/replace #"[^a-z0-9_-]+" "_")
                    (str/replace #"^_+|_+$" ""))]
    (if (str/blank? cleaned) "metrics_analysis" cleaned)))

(defn- format-clojure-code [source-path x-field y-field chart-rows]
  (let [sample (vec (take 12 chart-rows))]
    (str ";; Demo analysis script" (when source-path (str " for " source-path)) "\n"
         "(let [rows " (pr-str sample) "\n"
         "      grouped (reduce (fn [acc row]\n"
         "                        (update acc (get row " (pr-str x-field) ") (fnil + 0) (get row " (pr-str y-field) " 0)))\n"
         "                      {}\n"
         "                      rows)\n"
         "      grand-total (reduce + 0 (vals grouped))]\n"
         "  {:group-by " (pr-str x-field) "\n"
         "   :metric " (pr-str y-field) "\n"
         "   :totals grouped\n"
         "   :grand-total grand-total\n"
         "   :row-count (count rows)})\n")))

(defn- format-python-code [source-path x-field y-field chart-rows]
  (let [json-rows (generate-json-compact (vec (take 12 chart-rows)))]
    (str "# Demo Python analysis" (when source-path (str " for " source-path)) "\n"
         "import json\n"
         "import pandas as pd\n\n"
         "rows = json.loads(" (pr-str json-rows) ")\n"
         "df = pd.DataFrame(rows)\n"
         "summary = df.groupby(" (pr-str x-field) ", as_index=False)[" (pr-str y-field) "].sum()\n"
         "print(summary.to_string(index=False))\n"
         "summary\n")))

(defn- format-r-code [source-path x-field y-field summary]
  (let [groups (str/join ", " (map #(pr-str (:group %)) summary))
        totals (str/join ", " (map :total summary))]
    (str "# Demo R analysis" (when source-path (str " for " source-path)) "\n"
         "df <- data.frame(\n"
         "  " (str/replace x-field #"[^a-zA-Z0-9_.]" "_") " = c(" groups "),\n"
         "  " (str/replace y-field #"[^a-zA-Z0-9_.]" "_") " = c(" totals ")\n"
         ")\n"
         "print(df)\n"
         "cat(\"Grand total:\", sum(df[[2]]), \"\\n\")\n")))

(defn- format-tool-call-block [tool-name args]
  (str "```tool_call\n"
       (generate-json {:tool tool-name :args args})
       "\n```"))

(defn simulate-response
  "Deterministic offline/CI simulator that inspects uploaded CSV/JSON/EDN
   workspace files (or falls back to sample sales metrics) and emits realistic
   prose plus valid ```tool_call``` blocks for:
   1) `vfs_write_data` (summary CSV + Dataset registration)
   2) `code_write` in the requested `preferred-lang` (default \"clojure\")
   3) `plot_vega_lite` with a complete Vega-Lite v5 spec & inline values."
  [{:keys [query preferred-lang workspace-files]}]
  (let [lang       (normalize-lang preferred-lang)
        {:keys [source-path columns rows]} (pick-workspace-dataset query workspace-files)
        {:keys [x-field y-label color-field rows]} (pick-chart-fields columns rows)
        summary    (aggregate-summary rows x-field y-label)
        slug       (derive-slug source-path x-field y-label)
        data-path  (str "/data/" slug "_summary.csv")
        code-path  (tools/recommended-path-for-lang lang slug)
        chart-path (str "/charts/" slug "_chart.json")
        csv-out    (summary->csv x-field y-label summary)
        ds-name    (str (str/capitalize (str/replace slug #"[_-]+" " ")) " Summary")
        chart-title (str (str/capitalize y-label) " by " (str/capitalize x-field))
        q-lower    (str/lower-case (or query ""))
        line?      (boolean (or (re-find #"\b(line|trend|over time|timeseries|timeline)\b" q-lower)
                                (re-find #"(date|month|quarter|year|week|day)" (str/lower-case x-field))))
        vega-spec  {:$schema  "https://vega.github.io/schema/vega-lite/v5.json"
                    :title    chart-title
                    :width    "container"
                    :height   300
                    :data     {:values (vec (take 50 rows))}
                    :mark     (if line?
                                {:type "line" :point true :tooltip true}
                                {:type "bar" :tooltip true :cornerRadiusTopLeft 4 :cornerRadiusTopRight 4})
                    :encoding (cond-> {:x {:field x-field
                                           :type  "nominal"
                                           :axis  {:labelAngle 0}
                                           :title (str/capitalize x-field)}
                                       :y {:field     y-label
                                           :type      "quantitative"
                                           :aggregate "sum"
                                           :title     (str/capitalize y-label)}}
                                color-field
                                (assoc :color {:field color-field
                                               :type  "nominal"}))}
        code-body  (case lang
                     "python" (format-python-code source-path x-field y-label rows)
                     "r"      (format-r-code source-path x-field y-label summary)
                     (format-clojure-code source-path x-field y-label rows))
        prose-intro (if source-path
                      (str "Inspected `" source-path "` (" (count rows) " rows, columns: "
                           (str/join ", " columns) "). ")
                      (str "No tabular workspace file was found, so I used the built-in sample sales dataset ("
                           (count rows) " rows). "))
        prose      (str prose-intro
                        "I saved the aggregated summary to `" data-path "`, wrote a `" lang
                        "` analysis script at `" code-path "`, and built a Vega-Lite v5 `"
                        (if line? "line" "bar") "` chart (`" chart-title "`) for Dashboard Plots & Portal.")]
    (str/join
     "\n\n"
     [prose
      (format-tool-call-block
       "vfs_write_data"
       {:path          data-path
        :format        "csv"
        :content       csv-out
        :dataset-name  ds-name
        :load-dataset? true})
      (format-tool-call-block
       "code_write"
       {:lang      lang
        :path      code-path
        :code      code-body
        :open-tab? true})
      (format-tool-call-block
       "plot_vega_lite"
       {:title           chart-title
        :path            chart-path
        :data-path       data-path
        :send-to-portal? true
        :spec            vega-spec})])))
