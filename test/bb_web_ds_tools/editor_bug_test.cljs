(ns bb-web-ds-tools.editor-bug-test
  (:require [cljs.test :refer [deftest is async use-fixtures]]
            [reagent.core :as r]
            [reagent.dom :as rdom]
            [bb-web-ds-tools.components.editor :as editor]
            [bb-web-ds-tools.test-setup :as setup]))

(use-fixtures :each setup/suppress-re-frame-warnings)

(deftest language-update-test
  (async done
         (let [div (.createElement js/document "div")
               _ (.appendChild js/document.body div)
               language (r/atom "clojure")
               editor-ref (atom nil)
               comp (fn []
                      [editor/monaco-editor
                       {:value "(+ 1 1)"
                        :language @language
                        :on-mount (fn [ed] (reset! editor-ref ed))}])]
           (rdom/render [comp] div)

      ;; Wait for mount
           (js/setTimeout
            (fn []
              (if (nil? @editor-ref)
                (do
                  (is false "Editor was not mounted (editor-ref is nil)")
                  (rdom/unmount-component-at-node div)
                  (.removeChild js/document.body div)
                  (done))
                (let [^js model (.getModel ^js @editor-ref)]
                  (if (nil? model)
                    (do
                      (is false "Editor model is nil")
                      (rdom/unmount-component-at-node div)
                      (.removeChild js/document.body div)
                      (done))
                    (do
                      (is (= "clojure" (.getLanguageId model)) "Initial language should be clojure")

                 ;; Change language
                      (reset! language "r")
                      (r/flush)

                 ;; Wait for update
                      (js/setTimeout
                       (fn []
                     ;; Verification
                         (let [^js model (.getModel ^js @editor-ref)]
                           (if model
                             (let [new-lang (.getLanguageId model)]
                               (is (= "r" new-lang) (str "Language should update to r, but got " new-lang)))
                             (is false "Model disappeared?")))

                     ;; Cleanup
                         (rdom/unmount-component-at-node div)
                         (.removeChild js/document.body div)
                         (done))
                       500))))))
            500))))

(deftest reconcile-prop-update-test
  (let [s0 {:last-prop "(+ 1 1)" :pending ["" "new"]}
        s1 (editor/reconcile-prop-update s0 "" "new")
        s2 (editor/reconcile-prop-update (dissoc s1 :apply?) "new" "new")
        s3 (editor/reconcile-prop-update {:last-prop "init" :pending ["a" "b"]} "b" "b")
        s4 (editor/reconcile-prop-update {:last-prop "a" :pending ["b"]} "a" "b")
        s5 (editor/reconcile-prop-update {:last-prop "a" :pending ["b"]} "external" "b")]
    (is (false? (:apply? s1)))
    (is (= ["new"] (:pending s1)))
    (is (false? (:apply? s2)))
    (is (= [] (:pending s2)))
    (is (false? (:apply? s3)))
    (is (= [] (:pending s3)))
    (is (false? (:apply? s4)))
    (is (= ["b"] (:pending s4)))
    (is (true? (:apply? s5)))
    (is (= "external" (:last-prop s5)))
    (is (= [] (:pending s5)))))
