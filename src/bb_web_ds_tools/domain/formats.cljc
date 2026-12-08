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
              :format/dataset?          true}
   :tsv      {:format/id                :tsv
              :format/label             "TSV"
              :format/extensions        #{"tsv"}
              :format/default-ext       "tsv"
              :format/mime              "text/tab-separated-values"
              :format/monaco-lang       "plaintext"
              :format/structures        #{:columnar}
              :format/default-structure :columnar
              :format/dataset?          true}
   :json     {:format/id                :json
              :format/label             "JSON"
              :format/extensions        #{"json"}
              :format/default-ext       "json"
              :format/mime              "application/json"
              :format/monaco-lang       "json"
              :format/structures        #{:columnar :row-maps :row-arrays :tree}
              :format/default-structure :row-maps
              :format/dataset?          true}
   :edn      {:format/id                :edn
              :format/label             "EDN"
              :format/extensions        #{"edn"}
              :format/default-ext       "edn"
              :format/mime              "application/edn"
              :format/monaco-lang       "clojure"
              :format/structures        #{:columnar :row-maps :row-arrays :tree}
              :format/default-structure :row-maps
              :format/dataset?          true}
   :yaml     {:format/id                :yaml
              :format/label             "YAML"
              :format/extensions        #{"yaml" "yml"}
              :format/default-ext       "yaml"
              :format/mime              "text/yaml"
              :format/monaco-lang       "yaml"
              :format/structures        #{:columnar :row-maps :row-arrays :tree}
              :format/default-structure :row-maps
              :format/dataset?          true}
   :markdown {:format/id                :markdown
              :format/label             "MD"
              :format/extensions        #{"md" "markdown"}
              :format/default-ext       "md"
              :format/mime              "text/markdown"
              :format/monaco-lang       "markdown"
              :format/structures        #{:columnar}
              :format/default-structure :columnar
              :format/dataset?          true}
   :text     {:format/id                :text
              :format/label             "TEXT"
              :format/extensions        #{"txt"}
              :format/default-ext       "txt"
              :format/mime              "text/plain"
              :format/monaco-lang       "plaintext"
              :format/structures        #{:lines :raw}
              :format/default-structure :lines
              :format/dataset?          true}
   :clojure  {:format/id                :clojure
              :format/label             "Clojure"
              :format/extensions        #{"clj" "cljs" "cljc" "bb"}
              :format/default-ext       "clj"
              :format/mime              "text/x-clojure"
              :format/monaco-lang       "clojure"}
   :python   {:format/id                :python
              :format/label             "Python"
              :format/extensions        #{"py"}
              :format/default-ext       "py"
              :format/mime              "text/x-python"
              :format/monaco-lang       "python"}
   :r        {:format/id                :r
              :format/label             "R"
              :format/extensions        #{"r"}
              :format/default-ext       "R"
              :format/mime              "text/x-r"
              :format/monaco-lang       "r"}
   :sql      {:format/id                :sql
              :format/label             "SQL"
              :format/extensions        #{"sql"}
              :format/default-ext       "sql"
              :format/mime              "application/sql"
              :format/monaco-lang       "sql"}})

(def extension->format
  "Derived lookup map from lowercase file extension string to format keyword."
  (reduce-kv
   (fn [acc fmt-k {:format/keys [extensions]}]
     (reduce (fn [m ext] (assoc m ext fmt-k)) acc extensions))
   {}
   formats))

(def dataset-import-formats
  "Ordered list of formats supported by the dataset importer."
  [:csv :tsv :json :edn :yaml :markdown :text])

(def dataset-export-formats
  "Ordered list of formats supported by the dataset exporter."
  [:csv :tsv :json :edn :yaml :markdown])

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
  (when (and (string? filename) (str/includes? filename "."))
    (let [base (last (str/split filename #"/"))
          idx  (str/last-index-of base ".")]
      (when (and idx (pos? idx) (< (inc idx) (count base)))
        (str/lower-case (subs base (inc idx)))))))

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
