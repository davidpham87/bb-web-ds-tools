(ns bb-web-ds-tools.domain.formats-test
  (:require [clojure.test :refer [deftest is testing]]
            [bb-web-ds-tools.domain.formats :as formats]))

(deftest format-inference-test
  (testing "Extension extraction"
    (is (= "csv" (formats/file-extension "/data/sales.csv")))
    (is (= "json" (formats/file-extension "charts/bar.vl.JSON")))
    (is (nil? (formats/file-extension "/README")))
    (is (nil? (formats/file-extension ".hidden"))))

  (testing "Format, MIME, and Monaco language lookup from filenames"
    (is (= :csv (formats/format-from-filename "/data/sales.csv")))
    (is (= :yaml (formats/format-from-filename "config.yml")))
    (is (= :clojure (formats/format-from-filename "/scripts/explore.clj")))
    (is (= :clojure (formats/format-from-filename "/scripts/app.cljs")))
    (is (= :clojure (formats/format-from-filename "/scripts/shared.cljc")))
    (is (= :clojure (formats/format-from-filename "/scripts/task.bb")))
    (is (= :edn (formats/format-from-filename "/config/deps.edn")))
    (is (= :python (formats/format-from-filename "/ml/train.py")))
    (is (= :r (formats/format-from-filename "/stats/model.R")))
    (is (= :sql (formats/format-from-filename "/queries/top_users.sql")))
    (is (= :sql (get formats/extension->format "sql")))
    (is (= :markdown (formats/format-from-filename "/README.md")))
    (is (= :text (formats/format-from-filename "/notes.unknown")))

    (is (= "text/csv" (formats/mime-from-filename "a.csv")))
    (is (= "application/edn" (formats/mime-from-filename "schema.edn")))
    (is (= "application/sql" (formats/mime-from-filename "query.sql")))
    (is (= "clojure" (formats/monaco-language-from-filename "schema.edn")))
    (is (= "python" (formats/monaco-language-from-filename "run.py")))
    (is (= "r" (formats/monaco-language-from-filename "plot.R")))
    (is (= "sql" (formats/monaco-language-from-filename "query.sql")))
    (is (= "json" (formats/monaco-language-from-filename "spec.json")))))

(deftest dataset-capabilities-test
  (testing "Supported and default structures"
    (is (= #{:columnar} (formats/supported-structures :csv)))
    (is (= :columnar (formats/default-structure :csv)))
    (is (= #{:columnar :row-maps :row-arrays :tree} (formats/supported-structures :json)))
    (is (= :row-maps (formats/default-structure :json)))
    (is (= #{:lines :raw} (formats/supported-structures :text)))
    (is (= :lines (formats/default-structure :text)))))

(deftest runtime-registry-and-spec-test
  (testing "Ordered runtimes registry and runtime-spec lookup"
    (is (= [:clojure-repl :pyodide :r-repl :duckdb :editor]
           (mapv :runtime/id formats/runtimes)))
    (is (= {:runtime/id          :clojure-repl
            :runtime/label       "Clojure (SCI)"
            :runtime/short-label "Clojure"
            :runtime/icon        "λ"
            :runtime/monaco-lang "clojure"
            :runtime/default-ext "clj"
            :runtime/default-dir "/scripts"}
           (formats/runtime-spec :clojure-repl)))
    (is (= "SQL (DuckDB)" (:runtime/label (formats/runtime-spec :duckdb))))
    (is (= "/notes" (:runtime/default-dir (formats/runtime-spec :editor))))
    (is (nil? (formats/runtime-spec :unknown)))
    (is (nil? (formats/runtime-spec nil))))

  (testing "Format specs carry :format/runtime only for runnable/runtime formats"
    (is (= :clojure-repl (formats/runtime-from-format :clojure)))
    (is (= :clojure-repl (formats/runtime-from-format :edn)))
    (is (= :pyodide (formats/runtime-from-format :python)))
    (is (= :r-repl (formats/runtime-from-format :r)))
    (is (= :duckdb (formats/runtime-from-format :sql)))
    (is (nil? (formats/runtime-from-format :csv)))
    (is (nil? (formats/runtime-from-format :tsv)))
    (is (nil? (formats/runtime-from-format :json)))
    (is (nil? (formats/runtime-from-format :yaml)))
    (is (nil? (formats/runtime-from-format :markdown)))
    (is (nil? (formats/runtime-from-format :text)))
    (is (nil? (formats/runtime-from-format :unknown)))
    (is (nil? (formats/runtime-from-format nil)))))

(deftest runtime-inference-test
  (testing "runtime-from-filename handles nil/blank and infers runtimes from extensions"
    (is (nil? (formats/runtime-from-filename nil)))
    (is (nil? (formats/runtime-from-filename "")))
    (is (nil? (formats/runtime-from-filename "   ")))

    (is (= :clojure-repl (formats/runtime-from-filename "/scripts/core.clj")))
    (is (= :clojure-repl (formats/runtime-from-filename "ui.cljs")))
    (is (= :clojure-repl (formats/runtime-from-filename "domain.cljc")))
    (is (= :clojure-repl (formats/runtime-from-filename "tasks.bb")))
    (is (= :clojure-repl (formats/runtime-from-filename "/config/schema.edn")))
    (is (= :clojure-repl (formats/runtime-from-filename "/scripts/UPPER.CLJ")))

    (is (= :pyodide (formats/runtime-from-filename "/ml/train.py")))
    (is (= :r-repl (formats/runtime-from-filename "/stats/model.R")))
    (is (= :r-repl (formats/runtime-from-filename "plot.r")))
    (is (= :duckdb (formats/runtime-from-filename "/queries/orders.sql")))
    (is (= :duckdb (formats/runtime-from-filename "METRICS.SQL")))

    (is (= :editor (formats/runtime-from-filename "/data/sales.csv")))
    (is (= :editor (formats/runtime-from-filename "/README.md")))
    (is (= :editor (formats/runtime-from-filename "/specs/chart.json")))
    (is (= :editor (formats/runtime-from-filename "/notes.txt")))
    (is (= :editor (formats/runtime-from-filename "/README")))
    (is (= :editor (formats/runtime-from-filename ".hidden")))
    (is (= :editor (formats/runtime-from-filename "archive.xyz"))))

  (testing "runtime-from-monaco-lang normalizes case/whitespace and returns nil for unmapped"
    (is (= :clojure-repl (formats/runtime-from-monaco-lang "clojure")))
    (is (= :clojure-repl (formats/runtime-from-monaco-lang " Clojure ")))
    (is (= :pyodide (formats/runtime-from-monaco-lang "PYTHON")))
    (is (= :r-repl (formats/runtime-from-monaco-lang "r")))
    (is (= :r-repl (formats/runtime-from-monaco-lang " R ")))
    (is (= :duckdb (formats/runtime-from-monaco-lang "sql")))
    (is (= :duckdb (formats/runtime-from-monaco-lang "SQL")))
    (is (= :editor (formats/runtime-from-monaco-lang "markdown")))
    (is (= :editor (formats/runtime-from-monaco-lang "Markdown")))

    (is (nil? (formats/runtime-from-monaco-lang nil)))
    (is (nil? (formats/runtime-from-monaco-lang "")))
    (is (nil? (formats/runtime-from-monaco-lang "   ")))
    (is (nil? (formats/runtime-from-monaco-lang "plaintext")))
    (is (nil? (formats/runtime-from-monaco-lang "json")))
    (is (nil? (formats/runtime-from-monaco-lang "javascript")))))

(deftest resolve-buffer-runtime-test
  (testing "Override takes highest precedence while preserving :auto-runtime"
    (is (= {:runtime      :pyodide
            :source       :override
            :auto-runtime :clojure-repl}
           (formats/resolve-buffer-runtime
            {:path        "/scripts/explore.clj"
             :monaco-lang "sql"
             :override    :pyodide
             :fallback    :r-repl})))
    (is (= {:runtime      :duckdb
            :source       :override
            :auto-runtime :r-repl}
           (formats/resolve-buffer-runtime
            {:path        nil
             :monaco-lang "r"
             :override    :duckdb
             :fallback    :clojure-repl}))))

  (testing "Extension takes precedence over Monaco language and fallback"
    (is (= {:runtime      :duckdb
            :source       :extension
            :auto-runtime :duckdb}
           (formats/resolve-buffer-runtime
            {:path        "/queries/sales.sql"
             :monaco-lang "python"
             :fallback    :clojure-repl})))
    (is (= {:runtime      :editor
            :source       :extension
            :auto-runtime :editor}
           (formats/resolve-buffer-runtime
            {:path        "/data/sales.csv"
             :monaco-lang "python"
             :fallback    :pyodide}))))

  (testing "Monaco language applies when path is nil or blank"
    (is (= {:runtime      :pyodide
            :source       :language
            :auto-runtime :pyodide}
           (formats/resolve-buffer-runtime
            {:path        nil
             :monaco-lang "python"
             :fallback    :clojure-repl})))
    (is (= {:runtime      :r-repl
            :source       :language
            :auto-runtime :r-repl}
           (formats/resolve-buffer-runtime
            {:path        "   "
             :monaco-lang " R "
             :fallback    :clojure-repl}))))

  (testing "Fallback applies when path is blank/nil and language is nil/unmapped"
    (is (= {:runtime      :duckdb
            :source       :fallback
            :auto-runtime :duckdb}
           (formats/resolve-buffer-runtime
            {:path        nil
             :monaco-lang "plaintext"
             :fallback    :duckdb})))
    (is (= {:runtime      :clojure-repl
            :source       :fallback
            :auto-runtime :clojure-repl}
           (formats/resolve-buffer-runtime {})))
    (is (= {:runtime      :clojure-repl
            :source       :fallback
            :auto-runtime :clojure-repl}
           (formats/resolve-buffer-runtime nil)))
    (is (= {:runtime      :clojure-repl
            :source       :fallback
            :auto-runtime :clojure-repl}
           (formats/resolve-buffer-runtime)))))

(deftest default-file-path-test
  (testing "Uses runtime default-dir/default-ext and defaults blank/nil stems to untitled"
    (is (= "/scripts/untitled.clj" (formats/default-file-path :clojure-repl nil)))
    (is (= "/scripts/untitled.clj" (formats/default-file-path :clojure-repl "")))
    (is (= "/scripts/untitled.clj" (formats/default-file-path :clojure-repl "   ")))
    (is (= "/scripts/untitled.clj" (formats/default-file-path :clojure-repl "/")))
    (is (= "/scripts/untitled.clj" (formats/default-file-path :clojure-repl)))
    (is (= "/scripts/untitled.py" (formats/default-file-path :pyodide nil)))
    (is (= "/scripts/untitled.R" (formats/default-file-path :r-repl nil)))
    (is (= "/queries/untitled.sql" (formats/default-file-path :duckdb nil)))
    (is (= "/notes/untitled.txt" (formats/default-file-path :editor nil))))

  (testing "Falls back to :editor for unknown or nil runtimes"
    (is (= "/notes/untitled.txt" (formats/default-file-path :unknown nil)))
    (is (= "/notes/scratch.txt" (formats/default-file-path nil "scratch"))))

  (testing "Strips leading slashes and appends extension only when absent"
    (is (= "/queries/my_query.sql" (formats/default-file-path :duckdb "my_query")))
    (is (= "/queries/my_query.sql" (formats/default-file-path :duckdb "/my_query")))
    (is (= "/queries/my_query.sql" (formats/default-file-path :duckdb "///my_query")))
    (is (= "/queries/my_query.sql" (formats/default-file-path :duckdb "my_query.sql")))
    (is (= "/queries/my_query.sql" (formats/default-file-path :duckdb "/my_query.sql")))
    (is (= "/scripts/helper.cljs" (formats/default-file-path :clojure-repl "helper.cljs")))
    (is (= "/notes/readme.md" (formats/default-file-path :editor "/readme.md")))
    (is (= "/scripts/v1.0/analysis.py" (formats/default-file-path :pyodide "/v1.0/analysis")))))
