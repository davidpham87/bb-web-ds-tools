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
    (is (= :python (formats/format-from-filename "/ml/train.py")))
    (is (= :r (formats/format-from-filename "/stats/model.R")))
    (is (= :markdown (formats/format-from-filename "/README.md")))
    (is (= :text (formats/format-from-filename "/notes.unknown")))

    (is (= "text/csv" (formats/mime-from-filename "a.csv")))
    (is (= "application/edn" (formats/mime-from-filename "schema.edn")))
    (is (= "clojure" (formats/monaco-language-from-filename "schema.edn")))
    (is (= "python" (formats/monaco-language-from-filename "run.py")))
    (is (= "r" (formats/monaco-language-from-filename "plot.R")))
    (is (= "json" (formats/monaco-language-from-filename "spec.json")))))

(deftest dataset-capabilities-test
  (testing "Supported and default structures"
    (is (= #{:columnar} (formats/supported-structures :csv)))
    (is (= :columnar (formats/default-structure :csv)))
    (is (= #{:columnar :row-maps :row-arrays :tree} (formats/supported-structures :json)))
    (is (= :row-maps (formats/default-structure :json)))
    (is (= #{:lines :raw} (formats/supported-structures :text)))
    (is (= :lines (formats/default-structure :text)))))
