(ns bb-web-ds-tools.cli.honeysql
  (:require [bb-web-ds-tools.components.honeysql :as h]
            [babashka.cli :as cli]
            [babashka.fs :as fs]))

(def cli-specs
  {:convert
   {:file {:desc "Input file (stdin if omitted)", :ref "<file>", :alias :i},
    :out {:desc "Output file (inferred if input file given, else stdout)",
          :ref "<file>",
          :alias :o}}})

(defn- infer-output
  [opts]
  (or (:out opts) (when (:file opts) (str (fs/strip-ext (:file opts)) ".sql"))))

(defn convert
  [{:keys [opts]}]
  (try
    (let [input-str (if-let [f (:file opts)]
                      (slurp f)
                      (slurp *in*))
          res (h/convert-to-sql input-str)]
      (if (:success res)
        (do
          (if-let [f (infer-output opts)]
            (spit f (:output res))
            (println (:output res)))
          {:ok? true})
        (do
          (binding [*out* *err*] (println "Error:" (:error res)))
          {:ok? false :error (:error res)})))
    (catch Exception e
      (let [msg (.getMessage e)]
        (binding [*out* *err*] (println "Error:" msg))
        {:ok? false :error msg}))))

(defn show-help
  [_]
  (println "Usage: bb -m bb-web-ds-tools.cli.honeysql <command> [opts]")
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
