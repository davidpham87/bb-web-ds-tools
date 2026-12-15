(ns bb-web-ds-tools.cli.datasets
  (:require [clojure.string :as str]
            [babashka.fs :as fs]
            [babashka.cli :as cli]
            [bb-web-ds-tools.domain.formats :as formats]
            [bb-web-ds-tools.impl.datasets :as impl]
            [bb-web-ds-tools.impl.io :as io]))

(def cli-specs
  {:convert
   {:format
    {:desc "Input format (csv, json, edn, yaml)", :ref "<fmt>", :alias :f},
    :to {:desc "Output format (csv, json, edn, yaml)",
         :ref "<fmt>",
         :alias :t,
         :default "json",
         :default-desc "json"},
    :input-struct {:desc "Input data structure (row-maps, columnar, rows)",
                   :ref "<struct>",
                   :alias :S},
    :output-struct {:desc "Output data structure (row-maps, columnar, rows)",
                    :ref "<struct>",
                    :alias :s},
    :file {:desc "Input file (stdin if omitted)", :ref "<file>", :alias :i},
    :out {:desc "Output file (inferred if input file given, else stdout)",
          :ref "<file>",
          :alias :o},
    :debug {:desc "Enable debug output", :alias :d, :coerce :boolean}}})

(def ^:private supported-cli-formats #{:csv :json :edn :yaml})

(defn- read-input
  [opts]
  (if-let [f (:file opts)]
    (slurp f)
    (slurp *in*)))

(defn- infer-output
  [opts default-ext]
  (or (:out opts)
      (when (:file opts) (str (fs/strip-ext (:file opts)) "." default-ext))))

(defn- write-output
  [opts content default-ext]
  (if-let [f (infer-output opts default-ext)]
    (spit f content)
    (println content)))

(defn- infer-format
  [filename]
  (when-let [fmt (formats/format-from-filename filename nil)]
    (when (contains? supported-cli-formats fmt)
      (name fmt))))

(defn- normalize-cli-format
  [fmt]
  (when fmt
    (keyword (str/lower-case (name fmt)))))

(defn convert
  [{:keys [opts]}]
  (let [in-format (or (:format opts) (infer-format (:file opts)))
        out-format (:to opts "json")
        in-fmt (normalize-cli-format in-format)
        out-fmt (normalize-cli-format out-format)]
    (try
      (when-not in-format
        (throw (ex-info "Could not infer input format from filename. Please use --format."
                        {})))
      (when-not (contains? supported-cli-formats in-fmt)
        (throw (ex-info (str "Unknown input format: " in-format) {})))
      (when-not (contains? supported-cli-formats out-fmt)
        (throw (ex-info (str "Unknown output format: " out-format) {})))
      (let [text (read-input opts)
            raw-data (io/parse-string in-fmt text)
            input-struct (or (keyword (:input-struct opts))
                             (impl/detect-structure raw-data))
            output-struct (or (keyword (:output-struct opts)) input-struct)
            processed-data (impl/transform raw-data input-struct output-struct)
            output (io/write-string out-fmt processed-data)]
        (write-output opts output (name out-fmt))
        {:ok? true})
      (catch Exception e
        (let [msg (.getMessage e)]
          (binding [*out* *err*]
            (println "Error:" msg)
            (when (:debug opts)
              (.printStackTrace e)))
          {:ok? false :error msg})))))

(defn show-help
  [_]
  (println "Usage: bb -m bb-web-ds-tools.cli.datasets <command> [opts]")
  (println "\nCommands:\n")
  (doseq [[cmd spec] cli-specs]
    (println "  " (name cmd))
    (println (cli/format-opts {:spec spec, :indent 4})))
  {:ok? true})

(def table
  [{:cmds ["convert"], :fn convert, :spec (:convert cli-specs)}
   {:cmds [], :fn show-help}])

(defn -main
  [& args]
  (try
    (let [res (cli/dispatch table args)]
      (when (false? (:ok? res))
        (System/exit 1)))
    (catch Exception e
      (binding [*out* *err*]
        (println "Error:" (.getMessage e)))
      (System/exit 1))))
