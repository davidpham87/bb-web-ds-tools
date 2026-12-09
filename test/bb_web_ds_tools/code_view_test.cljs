(ns bb-web-ds-tools.code-view-test
  (:require [cljs.test :refer-macros [deftest is testing async use-fixtures]]
            [clojure.string :as str]
            [re-frame.core :as rf]
            [re-frame.registrar :as registrar]
            [reagent.core :as r]
            [reagent.dom :as rdom]
            [day8.re-frame.test :as rf-test]
            [portal.web :as p]
            [bb-web-ds-tools.core :as core]
            [bb-web-ds-tools.views.code :as code]
            [bb-web-ds-tools.views.pyodide :as pyodide]
            [bb-web-ds-tools.views.r-repl :as r-repl]
            [bb-web-ds-tools.views.repl :as repl]
            [bb-web-ds-tools.vfs.state :as vfs-state]
            [bb-web-ds-tools.runtime.duckdb :as duckdb]
            [bb-web-ds-tools.runtime.pyodide :as pyodide-runtime]
            [bb-web-ds-tools.runtime.sci :as sci-runtime]
            [bb-web-ds-tools.components.navigation :as nav]
            [bb-web-ds-tools.test-setup :as setup]))

(use-fixtures :each setup/suppress-re-frame-warnings)

(defn mount-component
  "Renders Reagent `comp` into DOM `container`."
  [comp container]
  (rdom/render comp container))

(defn- with-mounted-code-panel
  "Mounts `[code/panel]` with a portal top-bar container and invokes `(f root top-bar)`."
  [f]
  (let [root    (.createElement js/document "div")
        top-bar (.createElement js/document "div")]
    (.appendChild js/document.body root)
    (.appendChild root top-bar)
    (nav/set-top-bar-ref! top-bar)
    (try
      (mount-component [code/panel] root)
      (r/flush)
      (f root top-bar)
      (finally
        (rdom/unmount-component-at-node root)
        (r/flush)
        (nav/set-top-bar-ref! nil)
        (.remove root)))))

(defn- find-button
  "Finds the first `<button>` inside `container` whose text matches `label`."
  [container label]
  (->> (array-seq (.querySelectorAll container "button"))
       (filter #(= label (str/trim (.-textContent %))))
       first))

(defn- find-by-aria
  "Finds the first element inside `container` matching `tag[aria-label=...]`."
  [container tag aria-label]
  (.querySelector container (str tag "[aria-label=\"" aria-label "\"]")))

(defn- set-select-value!
  "Updates a controlled React `<select>` value and dispatches a bubbling `change` event."
  [^js select-el val-str]
  (let [desc   (js/Object.getOwnPropertyDescriptor js/HTMLSelectElement.prototype "value")
        setter (.-set desc)]
    (.call setter select-el val-str)
    (.dispatchEvent select-el (js/Event. "change" #js {:bubbles true}))
    (r/flush)))

(defn- set-input-value!
  "Updates a controlled React `<input>` value and dispatches a bubbling `input` event."
  [^js input-el val-str]
  (let [desc   (js/Object.getOwnPropertyDescriptor js/HTMLInputElement.prototype "value")
        setter (.-set desc)]
    (.call setter input-el val-str)
    (.dispatchEvent input-el (js/Event. "input" #js {:bubbles true}))
    (r/flush)))

(defn- stub-runtime-fx!
  "Registers deterministic test stubs for VFS, Portal, and runtime side-effect handlers."
  [captured-atom]
  (rf/reg-fx :vfs/save (fn [v] (swap! captured-atom conj [:vfs/save v])))
  (rf/reg-fx :vfs/load (fn [_] nil))
  (rf/reg-fx :portal/submit (fn [v] (swap! captured-atom conj [:portal/submit v])))
  (rf/reg-fx ::pyodide/load-runtime (fn [_] (swap! captured-atom conj [:pyodide/load-runtime])))
  (rf/reg-fx ::pyodide/execute-python (fn [c] (swap! captured-atom conj [:pyodide/execute-python c])))
  (rf/reg-fx ::pyodide/sync-datasets (fn [_] nil))
  (rf/reg-fx ::r-repl/load-runtime (fn [_] (swap! captured-atom conj [:r-repl/load-runtime])))
  (rf/reg-fx ::r-repl/execute-r (fn [args] (swap! captured-atom conj [:r-repl/execute-r args])))
  (rf/reg-fx ::r-repl/bind-datasets (fn [_] nil))
  (rf/reg-fx ::r-repl/sync-datasets (fn [_] nil))
  (rf/reg-fx ::repl/eval-code (fn [c] (swap! captured-atom conj [:repl/eval-code c])))
  (rf/reg-fx ::code/init-duckdb-fx (fn [_] (swap! captured-atom conj [:code/init-duckdb])))
  (rf/reg-fx ::code/run-sql-fx (fn [opts] (swap! captured-atom conj [:code/run-sql (:sql opts)]))))

(deftest test-code-view-tab-appearance
  (rf-test/run-test-sync
   (rf/dispatch [:bb-web-ds-tools.core/initialize-db])
   (rf/dispatch [::code/initialize])

   (let [root    (.createElement js/document "div")
         top-bar (.createElement js/document "div")
         _       (.appendChild js/document.body root)
         _       (.appendChild root top-bar)]
     (try
       ;; Simulate Top Bar mounting and setting localized portal ref
       (nav/set-top-bar-ref! top-bar)

       (mount-component [code/panel] root)
       (r/flush)

       ;; Check if tabs are present in the top-bar and shell controls in root
       (let [top-bar-text (.-innerText top-bar)
             root-text    (.-innerText root)]
         (println "Top Bar Text:" top-bar-text)
         (is (re-find #"Clojure" top-bar-text) "Tab 'Clojure' should be in top bar")
         (is (re-find #"Python" top-bar-text) "Tab 'Python' should be in top bar")
         (is (re-find #"R" top-bar-text) "Tab 'R' should be in top bar")
         (is (re-find #"SQL" top-bar-text) "Tab 'SQL' should be in top bar")
         (is (re-find #"Editor" top-bar-text) "Tab 'Editor' should be in top bar")
         (is (re-find #"Scratch" root-text) "Scratch tab should render in workspace shell")
         (is (some? (find-by-aria root "select" "Buffer runtime"))
             "Buffer runtime selector should be rendered in tab bar"))
       (finally
         (rdom/unmount-component-at-node root)
         (nav/set-top-bar-ref! nil)
         (.remove root))))))

(deftest sql-scratch-events-and-portal-test
  (testing "Default SQL state, ::set-sql-code, ::run-sql, ::sql-success, and ::sql-error"
    (rf-test/run-test-sync
     (let [captured (atom [])]
       (stub-runtime-fx! captured)
       (rf/dispatch [::core/initialize-db])
       (rf/dispatch [::code/initialize])

       (is (= "SELECT 1 AS ok, version() AS duckdb_version;"
              @(rf/subscribe [::code/sql-code])))
       (is (= {:loading? false :row-count nil :elapsed-ms nil :error nil}
              @(rf/subscribe [::code/sql-status])))

       (rf/dispatch [::code/set-sql-code "SELECT 42 AS answer;"])
       (is (= "SELECT 42 AS answer;" @(rf/subscribe [::code/sql-code])))

       ;; Blank SQL records an error without invoking DuckDB effect
       (rf/dispatch [::code/run-sql "   "])
       (let [st @(rf/subscribe [::code/sql-status])]
         (is (false? (:loading? st)))
         (is (string? (:error st)))
         (is (not-any? #(= :code/run-sql (first %)) @captured)))

       ;; Valid SQL enters loading state and emits ::run-sql-fx
       (rf/dispatch [::code/run-sql "SELECT 42 AS answer;"])
       (is (true? (:loading? @(rf/subscribe [::code/sql-status]))))
       (is (some #(= [:code/run-sql "SELECT 42 AS answer;"] %) @captured))

       ;; ::sql-success updates status and submits code + table rows to Portal
       (rf/dispatch [::code/sql-success "SELECT 42 AS answer;"
                     {:columns [:answer]
                      :column-names ["answer"]
                      :rows [{:answer 42}]
                      :row-count 1
                      :elapsed-ms 4.25}])
       (is (= {:loading? false :row-count 1 :elapsed-ms 4.25 :error nil}
              @(rf/subscribe [::code/sql-status])))
       (let [portal-subs (mapv second (filter #(= :portal/submit (first %)) @captured))]
         (is (= 2 (count portal-subs)))
         (is (= [:portal.viewer/code "SELECT 42 AS answer;"] (first portal-subs)))
         (is (= [{:answer 42}] (second portal-subs)))
         (is (= :portal.viewer/table (:portal.viewer/default (meta (second portal-subs))))))

       ;; ::sql-error updates status with error message and clears loading
       (rf/dispatch [::code/sql-error "Parser Error: syntax error"])
       (is (= {:loading? false
               :row-count nil
               :elapsed-ms nil
               :error "Parser Error: syntax error"}
              @(rf/subscribe [::code/sql-status])))))))

(deftest run-sql-async-pipeline-test
  (testing "::run-sql-fx runs duckdb/init! then duckdb/query! and dispatches ::sql-success"
    (let [orig-init     duckdb/init!
          orig-query    duckdb/query!
          orig-ready    duckdb/ready?
          orig-tables   duckdb/registered-tables
          orig-dispatch rf/dispatch
          calls         (atom [])
          dispatched    (atom [])
          fx-handler    (registrar/get-handler :fx ::code/run-sql-fx)
          init-mock     (fn []
                          (swap! calls conj :init)
                          (js/Promise.resolve {:db :mock :conn :mock}))
          restore!      (fn []
                          (set! duckdb/init! orig-init)
                          (set! duckdb/query! orig-query)
                          (set! duckdb/ready? orig-ready)
                          (set! duckdb/registered-tables orig-tables)
                          (set! rf/dispatch orig-dispatch))]
      (set! duckdb/ready? (fn [] false))
      (set! duckdb/registered-tables (fn [] {}))
      (set! duckdb/init! (fn
                           ([] (init-mock))
                           ([_] (init-mock))))
      (set! duckdb/query! (fn [sql]
                            (swap! calls conj [:query sql])
                            (js/Promise.resolve {:columns [:ok]
                                                 :column-names ["ok"]
                                                 :rows [{:ok 1}]
                                                 :row-count 1
                                                 :elapsed-ms 2.5})))
      (set! rf/dispatch (fn [ev] (swap! dispatched conj ev)))
      (async done
             (-> (js/Promise.resolve)
                 (.then (fn [_]
                          (fx-handler {:sql "SELECT 1 AS ok;" :datasets nil})))
                 (.then (fn [_]
                          (is (= [:init [:query "SELECT 1 AS ok;"]] @calls))
                          (is (= [[::code/sql-success
                                   "SELECT 1 AS ok;"
                                   {:columns [:ok]
                                    :column-names ["ok"]
                                    :rows [{:ok 1}]
                                    :row-count 1
                                    :elapsed-ms 2.5}]]
                                 @dispatched))))
                 (.catch (fn [err]
                           (is false (str "Unexpected error: " err))))
                 (.finally (fn []
                             (restore!)
                             (done))))))))

(deftest scratch-vs-vfs-tabs-and-auto-runtime-test
  (testing "Scratch vs VFS file tabs infer runtimes for .clj, .py, .R, .sql, and plain files"
    (rf-test/run-test-sync
     (let [captured (atom [])]
       (stub-runtime-fx! captured)
       (with-redefs [p/open                        (fn [_] nil)
                     sci-runtime/init!             (fn [& _] (swap! captured conj [:sci/init]))
                     pyodide-runtime/sync-datasets (fn [_] nil)
                     duckdb/ready?                 (fn [] false)
                     duckdb/status                 (fn [] :idle)]
         (rf/dispatch [::core/initialize-db])
         (rf/dispatch [::code/initialize])
         (rf/dispatch [::vfs-state/initialize])

         (with-mounted-code-panel
           (fn [root _top-bar]
             ;; Initially on Scratch with :clojure-repl
             (let [rt-select (find-by-aria root "select" "Buffer runtime")]
               (is (nil? @(rf/subscribe [::vfs-state/active-tab-path :code])))
               (is (= "clojure-repl" (.-value rt-select)))
               (is (re-find #"auto" (.-innerText root))))

             ;; 1. .clj VFS file -> :clojure-repl + Eval
             (rf/dispatch [::vfs-state/open-tab :code "/scripts/explore.clj"])
             (r/flush)
             (let [rt-select (find-by-aria root "select" "Buffer runtime")
                   eval-btn  (find-button root "Eval")]
               (is (= "/scripts/explore.clj" @(rf/subscribe [::vfs-state/active-tab-path :code])))
               (is (= "clojure-repl" (.-value rt-select)))
               (is (re-find #"/scripts/explore\.clj" (.-innerText root)))
               (is (some? eval-btn))
               (.click eval-btn)
               (r/flush)
               (is (some #(and (= :repl/eval-code (first %))
                               (str/includes? (second %) "revs"))
                         @captured)))

             ;; 2. Switch to Scratchpad workspace -> .py file infers :pyodide & lazy-inits without leaving VFS editor
             (rf/dispatch [::vfs-state/switch-workspace "ws-scratchpad"])
             (rf/dispatch [::vfs-state/open-tab :code "/experiments/model.py"])
             (r/flush)
             (let [rt-select (find-by-aria root "select" "Buffer runtime")
                   run-btn   (find-button root "Run")]
               (is (= "pyodide" (.-value rt-select)))
               (is (re-find #"/experiments/model\.py" (.-innerText root)))
               (is (some #(= [:pyodide/load-runtime] %) @captured)
                   "Opening a .py file should lazily initialize Pyodide")
               (is (some? run-btn))
               (.click run-btn)
               (r/flush)
               (is (some #(and (= :pyodide/execute-python (first %))
                               (str/includes? (second %) "import numpy"))
                         @captured)))

             ;; 3. .R file -> :r-repl + lazy init + Eval
             (rf/dispatch [::vfs-state/open-tab :code "/experiments/summary.R"])
             (r/flush)
             (let [rt-select (find-by-aria root "select" "Buffer runtime")
                   eval-btn  (find-button root "Eval")]
               (is (= "r-repl" (.-value rt-select)))
               (is (some #(= [:r-repl/load-runtime] %) @captured)
                   "Opening an .R file should lazily initialize WebR")
               (is (some? eval-btn))
               (.click eval-btn)
               (r/flush)
               (is (some #(and (= :r-repl/execute-r (first %))
                               (str/includes? (first (second %)) "mean(x)"))
                         @captured)))

             ;; 4. .sql file -> :duckdb + lazy init + Run
             (rf/dispatch [::vfs-state/write-file "/queries/metrics.sql" "SELECT 7 AS seven;"])
             (rf/dispatch [::vfs-state/open-tab :code "/queries/metrics.sql"])
             (r/flush)
             (let [rt-select (find-by-aria root "select" "Buffer runtime")
                   run-btn   (find-button root "Run")]
               (is (= "duckdb" (.-value rt-select)))
               (is (some #(= [:code/init-duckdb] %) @captured)
                   "Opening a .sql file should lazily initialize DuckDB")
               (is (some? run-btn))
               (.click run-btn)
               (r/flush)
               (is (some #(= [:code/run-sql "SELECT 7 AS seven;"] %) @captured)))

             ;; 5. Plain .md / .json -> :editor + Inspect in Portal
             (rf/dispatch [::vfs-state/write-file "/data/sample.json" "{\"ok\": true}"])
             (rf/dispatch [::vfs-state/open-tab :code "/data/sample.json"])
             (r/flush)
             (let [rt-select   (find-by-aria root "select" "Buffer runtime")
                   inspect-btn (find-button root "Inspect in Portal")]
               (is (= "editor" (.-value rt-select)))
               (is (some? inspect-btn))
               (.click inspect-btn)
               (r/flush)
               (is (some #(= [:portal/submit {:ok true}] %) @captured)))

             ;; 6. Clicking Scratch tab returns active-tab-path to nil
             (let [scratch-btn (find-button root "Scratch")]
               (is (some? scratch-btn))
               (.click scratch-btn)
               (r/flush)
               (is (nil? @(rf/subscribe [::vfs-state/active-tab-path :code])))))))))))

(deftest parse-inspect-value-test
  (testing "parse-inspect-value handles JSON, EDN, and plain text cleanly"
    (is (= {:a 1} (code/parse-inspect-value "/x.json" "{\"a\": 1}")))
    (is (= [:map [:a :int]] (code/parse-inspect-value "/s.edn" "[:map [:a :int]]")))
    (is (= "hello world" (code/parse-inspect-value "/notes.md" "hello world")))
    (is (= "{invalid json" (code/parse-inspect-value "/bad.json" "{invalid json")))))

(deftest manual-runtime-override-and-reset-test
  (testing "Manual <select>, top-bar tabs, override reset, and sidebar toggle work on VFS and Scratch"
    (rf-test/run-test-sync
     (let [captured (atom [])]
       (stub-runtime-fx! captured)
       (with-redefs [p/open                        (fn [_] nil)
                     sci-runtime/init!             (fn [& _] nil)
                     pyodide-runtime/sync-datasets (fn [_] nil)
                     duckdb/ready?                 (fn [] false)
                     duckdb/status                 (fn [] :idle)]
         (rf/dispatch [::core/initialize-db])
         (rf/dispatch [::code/initialize])
         (rf/dispatch [::vfs-state/initialize])
         (rf/dispatch [::vfs-state/switch-workspace "ws-scratchpad"])
         (rf/dispatch [::vfs-state/open-tab :code "/experiments/model.py"])

         (with-mounted-code-panel
           (fn [root top-bar]
             (let [rt-select (find-by-aria root "select" "Buffer runtime")]
               (is (= "pyodide" (.-value rt-select)))
               (is (nil? (find-by-aria root "button" "Reset runtime to auto")))

               ;; Override via <select aria-label="Buffer runtime">
               (set-select-value! rt-select "duckdb")
               (is (= :duckdb @(rf/subscribe [::vfs-state/tab-runtime-override "/experiments/model.py"])))
               (is (= "duckdb" (.-value (find-by-aria root "select" "Buffer runtime"))))
               (is (some? (find-by-aria root "button" "Reset runtime to auto")))

               ;; Override via top-bar runtime button while VFS file is active
               (let [r-btn (find-button top-bar "R")]
                 (is (some? r-btn))
                 (.click r-btn)
                 (r/flush)
                 (is (= :r-repl @(rf/subscribe [::vfs-state/tab-runtime-override "/experiments/model.py"])))
                 (is (= "r-repl" (.-value (find-by-aria root "select" "Buffer runtime")))))

               ;; Reset runtime via "override ↺" button
               (let [reset-btn (find-by-aria root "button" "Reset runtime to auto")]
                 (.click reset-btn)
                 (r/flush)
                 (is (nil? @(rf/subscribe [::vfs-state/tab-runtime-override "/experiments/model.py"])))
                 (is (= "pyodide" (.-value (find-by-aria root "select" "Buffer runtime"))))
                 (is (nil? (find-by-aria root "button" "Reset runtime to auto"))))

               ;; Switch to Scratch and change runtime via <select> to :duckdb -> renders SQL scratchpad
               (.click (find-button root "Scratch"))
               (r/flush)
               (set-select-value! (find-by-aria root "select" "Buffer runtime") "duckdb")
               (is (= :duckdb @(rf/subscribe [::code/active-tab])))
               (is (some? (find-button root "Run SQL")))
               (is (re-find #"SQL \(DuckDB\)" (.-innerText root)))

               ;; Clicking top-bar Python button on Scratch switches ::active-tab
               (.click (find-button top-bar "Python"))
               (r/flush)
               (is (= :pyodide @(rf/subscribe [::code/active-tab])))

               ;; Sidebar toggle button and Ctrl+B hide and restore Workspace File Explorer
               (is (some? (find-by-aria root "aside" "Workspace File Explorer")))
               (.click (find-by-aria root "button" "Hide File Explorer"))
               (r/flush)
               (is (nil? (find-by-aria root "aside" "Workspace File Explorer")))
               (.click (find-by-aria root "button" "Show File Explorer"))
               (r/flush)
               (is (some? (find-by-aria root "aside" "Workspace File Explorer")))
               (.dispatchEvent js/window (js/KeyboardEvent. "keydown" #js {:key "b" :ctrlKey true :bubbles true}))
               (r/flush)
               (is (nil? (find-by-aria root "aside" "Workspace File Explorer")))
               (.dispatchEvent js/window (js/KeyboardEvent. "keydown" #js {:key "b" :ctrlKey true :bubbles true}))
               (r/flush)
               (is (some? (find-by-aria root "aside" "Workspace File Explorer")))))))))))

(deftest save-file-from-scratch-buffer-test
  (testing "+ Save File creates a VFS file from the active Scratch buffer without double extensions"
    (rf-test/run-test-sync
     (let [captured (atom [])]
       (stub-runtime-fx! captured)
       (with-redefs [p/open            (fn [_] nil)
                     sci-runtime/init! (fn [& _] nil)
                     duckdb/ready?     (fn [] false)
                     duckdb/status     (fn [] :idle)]
         (rf/dispatch [::core/initialize-db])
         (rf/dispatch [::code/initialize])
         (rf/dispatch [::vfs-state/initialize])
         (rf/dispatch [::code/set-active-tab :duckdb])
         (rf/dispatch [::code/set-sql-code "SELECT 99 AS magic;"])

         (with-mounted-code-panel
           (fn [root _top-bar]
             (let [save-toggle (find-button root "+ Save File")]
               (is (some? save-toggle))
               (.click save-toggle)
               (r/flush)

               (let [path-input (find-by-aria root "input" "New VFS file path")
                     save-btn   (find-button root "Save")]
                 (is (some? path-input))
                 (is (= "/queries/scratch.sql" (.-value path-input)))
                 (set-input-value! path-input "/queries/magic_query.sql")
                 (.click save-btn)
                 (r/flush)

                 (is (= "/queries/magic_query.sql"
                        @(rf/subscribe [::vfs-state/active-tab-path :code])))
                 (let [created @(rf/subscribe [::vfs-state/active-tab-file :code])]
                   (is (= "SELECT 99 AS magic;" (:file/content created)))
                   (is (= {:runtime :duckdb :source :extension :auto-runtime :duckdb}
                          @(rf/subscribe [::vfs-state/resolved-runtime "/queries/magic_query.sql" :clojure-repl])))))))))))))
