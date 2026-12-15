(ns bb-web-ds-tools.components.malli-inference-test
  (:require [cljs.test :refer-macros [deftest is testing]]
            [bb-web-ds-tools.components.malli :as sut]))

(defn get-field-schema [schema field]
  (let [schema-def (if (vector? schema) schema schema)
        entries (if (= :map (first schema-def))
                  (rest schema-def)
                  [])
        entry (first (filter #(= field (first %)) entries))]
    (if entry
      (second entry)
      nil)))

(deftest test-refine-schema-with-data
  (testing "Open-by-default Logic: Enum if Unique <= 200 AND Unique < 10% AND MaxLen < 60"

    (testing "Scenario 1: Large Dataset, Low Cardinality, Short Strings (Standard Enum)"
      (let [unique-vals (map #(str "Val" %) (range 50))
            data (vec (mapcat (fn [v] (repeat 20 {:a v})) unique-vals))
            res (sut/infer-schema data)
            schema (:schema res)]
        (is (= :enum (first (get-field-schema schema :a))))))

    (testing "Scenario 2: Small Dataset (10 rows), 3 unique values (30% cardinality -> stays :string)"
      ;; Unique=3 (30% >= 10%). Does not over-close small sample into :enum.
      (let [data (vec (repeat 10 {:a "Cat"}))
            data (assoc-in data [1 :a] "Dog")
            data (assoc-in data [2 :a] "Fish")
            res (sut/infer-schema data)
            schema (:schema res)]
        (is (= :string (get-field-schema schema :a)))))

    (testing "Scenario 3: Large Dataset, ID Column (High Cardinality)"
      ;; Unique=1000. Fails 200 limit. -> String.
      (let [data (mapv (fn [i] {:a (str "ID" i)}) (range 1000))
            res (sut/infer-schema data)
            schema (:schema res)]
        (is (= :string (get-field-schema schema :a)))))

    (testing "Scenario 4: Medium Dataset, Unique < 200, but > 10%, Short Strings"
      ;; Unique=50, Total=100 (50% >= 10%). Fails low-cardinality AND check -> String.
      (let [unique-vals (map #(str "V" %) (range 50))
            data (vec (mapcat (fn [v] (repeat 2 {:a v})) unique-vals))
            res (sut/infer-schema data)
            schema (:schema res)]
        (is (= :string (get-field-schema schema :a)))))

    (testing "Scenario 5: Long Strings (Description)"
      ;; MaxLen=70 >= 60. Fails bounded-length AND check -> String.
      (let [long-str (apply str (repeat 70 "X"))
            data (vec (repeat 100 {:a long-str}))
            res (sut/infer-schema data)
            schema (:schema res)]
        (is (= :string (get-field-schema schema :a)))))

    (testing "Scenario 6: Long Strings, High Percentage"
      ;; MaxLen=70, Unique=10, Total=20 (50%). Fails AND condition -> String.
      (let [unique-vals (map #(str (apply str (repeat 70 "X")) %) (range 10))
            data (vec (mapcat (fn [v] (repeat 2 {:a v})) unique-vals))
            res (sut/infer-schema data)
            schema (:schema res)]
        (is (= :string (get-field-schema schema :a)))))))
