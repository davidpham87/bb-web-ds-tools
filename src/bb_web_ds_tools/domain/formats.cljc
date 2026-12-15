(ns bb-web-ds-tools.domain.formats
  "Declarative data registry of supported data/code formats, extensions, MIME
   types, Monaco languages, and tabular structures. Single source of truth shared
   across Babashka CLI, Web views, and the Virtual File System."
  (:require [clojure.string :as str]))

(def structure-labels
  "Human-readable labels for dataset structures."
  {:columnar   "Columnar"
   :row-maps   "Row (Maps)"
   :row-arrays "Array (Arrays)"
   :tree       "Tree (Raw)"
   :lines      "Lines"
   :raw        "Raw Text"})

(def formats
  "Open registry mapping format keywords to their declarative capabilities."
  {:csv      {:format/id                :csv
              :format/label             "CSV"
              :format/extensions        #{"csv"}
              :format/default-ext       "csv"
              :format/mime              "text/csv"
              :format/monaco-lang       "plaintext"
              :format/structures        #{:columnar}
              :format/default-structure :columnar
              :format/dataset?          true
              :format/export?           true
              :format/dataset-order     1}
   :tsv      {:format/id                :tsv
              :format/label             "TSV"
              :format/extensions        #{"tsv"}
              :format/default-ext       "tsv"
              :format/mime              "text/tab-separated-values"
              :format/monaco-lang       "plaintext"
              :format/structures        #{:columnar}
              :format/default-structure :columnar
              :format/dataset?          true
              :format/export?           true
              :format/dataset-order     2}
   :json     {:format/id                :json
              :format/label             "JSON"
              :format/extensions        #{"json"}
              :format/default-ext       "json"
              :format/mime              "application/json"
              :format/monaco-lang       "json"
              :format/structures        #{:columnar :row-maps :row-arrays :tree}
              :format/default-structure :row-maps
              :format/dataset?          true
              :format/export?           true
              :format/dataset-order     3}
   :edn      {:format/id                :edn
              :format/label             "EDN"
              :format/extensions        #{"edn"}
              :format/default-ext       "edn"
              :format/mime              "application/edn"
              :format/monaco-lang       "clojure"
              :format/structures        #{:columnar :row-maps :row-arrays :tree}
              :format/default-structure :row-maps
              :format/dataset?          true
              :format/export?           true
              :format/dataset-order     4
              :format/runtime           :clojure-repl}
   :yaml     {:format/id                :yaml
              :format/label             "YAML"
              :format/extensions        #{"yaml" "yml"}
              :format/default-ext       "yaml"
              :format/mime              "text/yaml"
              :format/monaco-lang       "yaml"
              :format/structures        #{:columnar :row-maps :row-arrays :tree}
              :format/default-structure :row-maps
              :format/dataset?          true
              :format/export?           true
              :format/dataset-order     5}
   :markdown {:format/id                :markdown
              :format/label             "MD"
              :format/extensions        #{"md" "markdown"}
              :format/default-ext       "md"
              :format/mime              "text/markdown"
              :format/monaco-lang       "markdown"
              :format/structures        #{:columnar}
              :format/default-structure :columnar
              :format/dataset?          true
              :format/export?           true
              :format/dataset-order     6}
   :text     {:format/id                :text
              :format/label             "TEXT"
              :format/extensions        #{"txt"}
              :format/default-ext       "txt"
              :format/mime              "text/plain"
              :format/monaco-lang       "plaintext"
              :format/structures        #{:lines :raw}
              :format/default-structure :lines
              :format/dataset?          true
              :format/dataset-order     7}
   :clojure  {:format/id                :clojure
              :format/label             "Clojure"
              :format/extensions        #{"clj" "cljs" "cljc" "bb"}
              :format/default-ext       "clj"
              :format/mime              "text/x-clojure"
              :format/monaco-lang       "clojure"
              :format/runtime           :clojure-repl}
   :python   {:format/id                :python
              :format/label             "Python"
              :format/extensions        #{"py"}
              :format/default-ext       "py"
              :format/mime              "text/x-python"
              :format/monaco-lang       "python"
              :format/runtime           :pyodide}
   :r        {:format/id                :r
              :format/label             "R"
              :format/extensions        #{"r"}
              :format/default-ext       "R"
              :format/mime              "text/x-r"
              :format/monaco-lang       "r"
              :format/runtime           :r-repl}
   :sql      {:format/id                :sql
              :format/label             "SQL"
              :format/extensions        #{"sql"}
              :format/default-ext       "sql"
              :format/mime              "application/sql"
              :format/monaco-lang       "sql"
              :format/runtime           :duckdb}})

(def extension->format
  "Derived lookup map from lowercase file extension string to format keyword."
  (reduce-kv
   (fn [acc fmt-k {:format/keys [extensions]}]
     (reduce (fn [m ext] (assoc m ext fmt-k)) acc extensions))
   {}
   formats))

(def dataset-import-formats
  "Ordered list of formats supported by the dataset importer."
  (->> (vals formats)
       (filter :format/dataset?)
       (sort-by :format/dataset-order)
       (mapv :format/id)))

(def dataset-export-formats
  "Ordered list of formats supported by the dataset exporter."
  (->> (vals formats)
       (filter #(and (:format/dataset? %) (:format/export? %)))
       (sort-by :format/dataset-order)
       (mapv :format/id)))

(def dataset-import-format-set
  "Set of format keywords supported by the dataset importer."
  (set dataset-import-formats))

(def dataset-export-format-set
  "Set of format keywords supported by the dataset exporter."
  (set dataset-export-formats))

(defn format-spec
  "Returns the capability map for format keyword `fmt`, or nil."
  [fmt]
  (get formats fmt))

(defn label
  "Returns the display label for format keyword `fmt`."
  [fmt]
  (or (:format/label (get formats fmt))
      (when fmt (str/upper-case (name fmt)))
      "TEXT"))

(defn mime-type
  "Returns the MIME type string for format keyword `fmt`."
  [fmt]
  (get-in formats [fmt :format/mime] "text/plain"))

(defn monaco-language
  "Returns the Monaco editor language ID for format keyword `fmt`."
  [fmt]
  (get-in formats [fmt :format/monaco-lang] "plaintext"))

(defn supported-structures
  "Returns the set of supported structures for dataset format `fmt`."
  [fmt]
  (get-in formats [fmt :format/structures] #{:columnar :row-maps :row-arrays}))

(defn default-structure
  "Returns the default structure for dataset format `fmt`."
  [fmt]
  (get-in formats [fmt :format/default-structure] :row-maps))

(defn file-extension
  "Extracts the lowercase extension (without leading dot) from `filename`, or nil."
  [filename]
  (when (string? filename)
    (let [slash (str/last-index-of filename "/")
          start (if slash (inc slash) 0)
          dot   (str/last-index-of filename ".")]
      (when (and dot (> dot start) (< (inc dot) (count filename)))
        (str/lower-case (subs filename (inc dot)))))))

(defn format-from-filename
  "Infers the format keyword from a filename or path, defaulting to `default-fmt`."
  ([filename] (format-from-filename filename :text))
  ([filename default-fmt]
   (if-let [ext (file-extension filename)]
     (get extension->format ext default-fmt)
     default-fmt)))

(defn mime-from-filename
  "Infers the MIME type string from a filename or path."
  [filename]
  (mime-type (format-from-filename filename :text)))

(defn monaco-language-from-filename
  "Infers the Monaco editor language ID from a filename or path."
  [filename]
  (monaco-language (format-from-filename filename :text)))

(def runtimes
  "Ordered vector of declarative runtime specification maps."
  [{:runtime/id          :clojure-repl
    :runtime/label       "Clojure (SCI)"
    :runtime/short-label "Clojure"
    :runtime/icon        "λ"
    :runtime/monaco-lang "clojure"
    :runtime/default-ext "clj"
    :runtime/default-dir "/scripts"}
   {:runtime/id          :pyodide
    :runtime/label       "Python (Pyodide)"
    :runtime/short-label "Python"
    :runtime/icon        "py"
    :runtime/monaco-lang "python"
    :runtime/default-ext "py"
    :runtime/default-dir "/scripts"}
   {:runtime/id          :r-repl
    :runtime/label       "R (WebR)"
    :runtime/short-label "R"
    :runtime/icon        "R"
    :runtime/monaco-lang "r"
    :runtime/default-ext "R"
    :runtime/default-dir "/scripts"}
   {:runtime/id          :duckdb
    :runtime/label       "SQL (DuckDB)"
    :runtime/short-label "SQL"
    :runtime/icon        "sql"
    :runtime/monaco-lang "sql"
    :runtime/default-ext "sql"
    :runtime/default-dir "/queries"}
   {:runtime/id          :editor
    :runtime/label       "Plain Editor"
    :runtime/short-label "Editor"
    :runtime/icon        "txt"
    :runtime/monaco-lang "markdown"
    :runtime/default-ext "txt"
    :runtime/default-dir "/notes"}])

(defn runtime-spec
  "Returns the specification map from `runtimes` for `runtime-id`, or nil."
  [runtime-id]
  (some #(when (= (:runtime/id %) runtime-id) %) runtimes))

(defn runtime-from-format
  "Returns `:format/runtime` from `(format-spec fmt)`, or nil."
  [fmt]
  (:format/runtime (format-spec fmt)))

(defn runtime-from-filename
  "Infers the runtime keyword from `filename` via `format-from-filename`.
   Returns nil when `filename` is nil or blank; defaults non-runtime
   formats to `:editor`."
  [filename]
  (when (and (string? filename) (not (str/blank? filename)))
    (or (runtime-from-format (format-from-filename filename))
        :editor)))

(defn runtime-from-monaco-lang
  "Returns the runtime keyword matching `:runtime/monaco-lang` for `lang`
   (case-insensitive, trimmed), or nil when nil, blank, or unmapped."
  [lang]
  (when (and (string? lang) (not (str/blank? lang)))
    (let [norm (str/lower-case (str/trim lang))]
      (some (fn [{:runtime/keys [id monaco-lang]}]
              (when (= (str/lower-case monaco-lang) norm)
                id))
            runtimes))))

(defn resolve-buffer-runtime
  "Resolves the effective buffer runtime from `{:keys [path monaco-lang override fallback]}`.
   Returns `{:runtime kw :source <:override|:extension|:language|:fallback> :auto-runtime kw}`."
  ([] (resolve-buffer-runtime {}))
  ([{:keys [path monaco-lang override fallback]}]
   (let [ext-rt  (runtime-from-filename path)
         lang-rt (runtime-from-monaco-lang monaco-lang)
         auto-rt (or ext-rt lang-rt fallback :clojure-repl)
         source  (cond
                   override :override
                   ext-rt   :extension
                   lang-rt  :language
                   :else    :fallback)
         runtime (or override auto-rt)]
     {:runtime      runtime
      :source       source
      :auto-runtime auto-rt})))

(defn default-file-path
  "Returns a normalized VFS path such as `\"/scripts/untitled.clj\"` or
   `\"/queries/my_query.sql\"` using `:runtime/default-dir` and `:runtime/default-ext`
   from `(or (runtime-spec runtime-id) (runtime-spec :editor))`. Uses `\"untitled\"`
   when `stem` is nil or blank, strips leading `/`, and appends `.ext` only when
   `stem` does not already have an extension."
  ([runtime-id] (default-file-path runtime-id nil))
  ([runtime-id stem]
   (let [{:runtime/keys [default-dir default-ext]}
         (or (runtime-spec runtime-id)
             (runtime-spec :editor))
         cleaned (when (string? stem)
                   (-> stem
                       str/trim
                       (str/replace #"^/+" "")
                       str/trim))
         base    (if (str/blank? cleaned) "untitled" cleaned)
         fname   (if (file-extension base)
                   base
                   (str base "." default-ext))]
     (str default-dir "/" fname))))
