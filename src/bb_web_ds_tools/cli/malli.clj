(ns bb-web-ds-tools.cli.malli
  (:require [bb-web-ds-tools.components.malli :as m]
            [clojure.pprint :as pprint]
            [babashka.cli :as cli]
            [clojure.edn :as edn]
            [clojure.string :as str]))

;; Need to ensure dependencies for malli are available in bb.edn if running via
;; bb
;; or just assume the user runs this with correct classpath.

(def cli-specs
  {:infer {:max-enum {:desc "Max distinct values for enum inference",
                      :ref "<int>",
                      :alias :e,
                      :coerce :int,
                      :default 10,
                      :default-desc "10"},
           :file
           {:desc "Input file (stdin if omitted)", :ref "<file>", :alias :i}},
   :generate {:samples {:desc "Number of samples to generate",
                        :ref "<int>",
                        :alias :s,
                        :coerce :int,
                        :default 1,
                        :default-desc "1"},
              :format {:desc "Output format (edn, json)",
                       :ref "<fmt>",
                       :alias :f,
                       :default "edn",
                       :default-desc "edn"},
              :file {:desc "Schema input file (stdin if omitted)",
                     :ref "<file>",
                     :alias :i}},
   :validate
   {:schema {:desc "Schema file", :ref "<file>", :alias :s, :require true},
    :file {:desc "Data file (stdin if omitted)", :ref "<file>", :alias :i}}})

(defn- read-input
  [opts]
  (if-let [f (:file opts)]
    (slurp f)
    (slurp *in*)))

(defn infer
  [{:keys [opts]}]
  (try
    (let [input-str (read-input opts)
          data (m/detect-and-parse input-str)]
      (if (some? data)
        (let [res (m/infer-schema data (or (:max-enum opts) 10))]
          (if (:success res)
            (do
              (println (m/pretty-print-str (:schema res)))
              {:ok? true})
            (do
              (binding [*out* *err*]
                (println "Error inferring schema:" (:error res)))
              {:ok? false :error (:error res)})))
        (let [msg "Could not parse input as EDN or JSON."]
          (binding [*out* *err*]
            (println (str "Error: " msg)))
          {:ok? false :error msg})))
    (catch Exception e
      (let [msg (.getMessage e)]
        (binding [*out* *err*]
          (println "Error:" msg))
        {:ok? false :error msg}))))

(defn generate
  [{:keys [opts]}]
  (try
    (let [schema-str (read-input opts)
          samples (or (:samples opts) 1)
          fmt (keyword (or (:format opts) "edn"))
          parse-res (m/parse-schema-and-generate schema-str)]
      (if (:success parse-res)
        (let [gen-res (m/generate-data (:schema parse-res) samples fmt)]
          (if (:success gen-res)
            (do
              (println (:output gen-res))
              {:ok? true})
            (do
              (binding [*out* *err*]
                (println "Error generating data:" (:error gen-res)))
              {:ok? false :error (:error gen-res)})))
        (do
          (binding [*out* *err*]
            (println "Error parsing schema:" (:error parse-res)))
          {:ok? false :error (:error parse-res)})))
    (catch Exception e
      (let [msg (.getMessage e)]
        (binding [*out* *err*]
          (println "Error:" msg))
        {:ok? false :error msg}))))

(defn validate
  [{:keys [opts]}]
  (try
    (let [schema-file (:schema opts)
          data-file (:file opts)
          schema-str (if schema-file
                       (slurp schema-file)
                       (throw (ex-info "Missing --schema" {})))
          data-str (if data-file (slurp data-file) (slurp *in*))
          schema (edn/read-string schema-str)
          data (m/detect-and-parse data-str)
          res (m/validate-data schema data)]
      (if (:success res)
        (do
          (println (:result res))
          {:ok? true})
        (let [err (or (:result res) (:error res))]
          (binding [*out* *err*]
            (println "Validation Failed:\n" err))
          {:ok? false :error err})))
    (catch Exception e
      (let [msg (.getMessage e)]
        (binding [*out* *err*]
          (println "Error:" msg))
        {:ok? false :error msg}))))

(defn show-help
  [_]
  (println "Usage: bb -m bb-web-ds-tools.cli.malli <command> [opts]")
  (println "\nCommands:\n")
  (doseq [[cmd spec] cli-specs]
    (println "  " (name cmd))
    (println (cli/format-opts {:spec spec, :indent 4})))
  {:ok? true})

(def table
  [{:cmds ["infer"], :fn infer, :spec (:infer cli-specs)}
   {:cmds ["generate"], :fn generate, :spec (:generate cli-specs)}
   {:cmds ["validate"], :fn validate, :spec (:validate cli-specs)}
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
