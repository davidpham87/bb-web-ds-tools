(ns bb-web-ds-tools.vfs.state-test
  (:require [cljs.test :refer [deftest is testing use-fixtures]]
            [re-frame.core :as rf]
            [day8.re-frame.test :as rf-test]
            [bb-web-ds-tools.vfs.state :as vfs-state]
            [bb-web-ds-tools.test-setup :as setup]))

(use-fixtures :each setup/suppress-re-frame-warnings)

(deftest vfs-reframe-workspace-isolation-test
  (rf-test/run-test-sync
   ;; Stub side effects so tests stay completely pure & isolated from localStorage
   (rf/reg-fx :vfs/save (fn [_] nil))
   (rf/reg-fx :vfs/load (fn [_] nil))

   (rf/dispatch [::vfs-state/initialize])

   (testing "Starter VFS boots with two distinct workspaces"
     (let [workspaces @(rf/subscribe [::vfs-state/workspaces])
           active-id  @(rf/subscribe [::vfs-state/active-workspace-id])]
       (is (= 2 (count workspaces)))
       (is (= "ws-analysis" active-id))))

   (testing "Writing a file in one workspace does not appear in another"
     (rf/dispatch [::vfs-state/write-file "/custom/hello.txt" "hello from analysis"])
     (is (= "hello from analysis"
            (:file/content @(rf/subscribe [::vfs-state/selected-file]))))

     (rf/dispatch [::vfs-state/switch-workspace "ws-scratchpad"])
     (is (= "ws-scratchpad" @(rf/subscribe [::vfs-state/active-workspace-id])))
     (rf/dispatch [::vfs-state/select-path "/custom/hello.txt"])
     (is (nil? @(rf/subscribe [::vfs-state/selected-file])) "File from ws-analysis must not exist in ws-scratchpad"))

   (testing "Creating, renaming, copying across workspaces, and deleting entries"
     (rf/dispatch [::vfs-state/create-workspace "Project X" "Isolated project"])
     (let [px-id @(rf/subscribe [::vfs-state/active-workspace-id])]
       (rf/dispatch [::vfs-state/write-file "/notes/plan.md" "# Plan"])
       (is (= "/notes/plan.md" (:file/path @(rf/subscribe [::vfs-state/selected-file]))))

       ;; Copy to Scratchpad
       (rf/dispatch [::vfs-state/copy-to-workspace "/notes/plan.md" "ws-scratchpad"])
       (rf/dispatch [::vfs-state/switch-workspace "ws-scratchpad"])
       (rf/dispatch [::vfs-state/select-path "/notes/plan.md"])
       (is (= "# Plan" (:file/content @(rf/subscribe [::vfs-state/selected-file]))))

       ;; Delete Project X
       (rf/dispatch [::vfs-state/delete-workspace px-id])
       (is (= 2 (count @(rf/subscribe [::vfs-state/workspaces]))))))))

(deftest nil-safety-subscriptions-test
  (testing "All VFS & UI subscriptions are nil-safe before initialization"
    (rf-test/run-test-sync
     (is (true? @(rf/subscribe [::vfs-state/sidebar-open?])))
     (is (= [] @(rf/subscribe [::vfs-state/open-tabs])))
     (is (nil? @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))
     (is (nil? @(rf/subscribe [::vfs-state/active-tab-path :code])))
     (is (nil? @(rf/subscribe [::vfs-state/active-tab-file :code])))
     (is (nil? @(rf/subscribe [::vfs-state/tab-runtime-override "/scripts/explore.clj"])))
     (is (nil? @(rf/subscribe [::vfs-state/tab-runtime-override nil])))
     (is (= {:runtime :pyodide :source :fallback :auto-runtime :pyodide}
            @(rf/subscribe [::vfs-state/resolved-runtime nil :pyodide])))
     (is (= {:runtime :clojure-repl :source :extension :auto-runtime :clojure-repl}
            @(rf/subscribe [::vfs-state/resolved-runtime "/scripts/explore.clj" :pyodide])))
     (is (= {:runtime :pyodide :source :language :auto-runtime :pyodide}
            @(rf/subscribe [::vfs-state/resolved-runtime nil :clojure-repl "python"])))

     ;; Events remain safe when uninitialized
     (rf/dispatch [::vfs-state/toggle-sidebar])
     (is (false? @(rf/subscribe [::vfs-state/sidebar-open?])))
     (rf/dispatch [::vfs-state/open-tab :code "/scripts/explore.clj"])
     (rf/dispatch [::vfs-state/close-tab :code "/scripts/explore.clj"])
     (rf/dispatch [::vfs-state/activate-scratch :code])
     (rf/dispatch [::vfs-state/set-tab-runtime "/scripts/explore.clj" :pyodide])
     (rf/dispatch [::vfs-state/clear-tab-runtime "/scripts/explore.clj"])
     (is (= [] @(rf/subscribe [::vfs-state/open-tabs])))
     (is (nil? @(rf/subscribe [::vfs-state/active-tab-path :code]))))))

(deftest sidebar-state-test
  (testing "Sidebar defaults open and supports toggle and explicit set"
    (rf-test/run-test-sync
     (rf/reg-fx :vfs/save (fn [_] nil))
     (rf/reg-fx :vfs/load (fn [_] nil))
     (rf/dispatch [::vfs-state/initialize])

     (is (true? @(rf/subscribe [::vfs-state/sidebar-open?])))
     (rf/dispatch [::vfs-state/toggle-sidebar])
     (is (false? @(rf/subscribe [::vfs-state/sidebar-open?])))
     (rf/dispatch [::vfs-state/toggle-sidebar])
     (is (true? @(rf/subscribe [::vfs-state/sidebar-open?])))
     (rf/dispatch [::vfs-state/set-sidebar-open false])
     (is (false? @(rf/subscribe [::vfs-state/sidebar-open?])))
     (rf/dispatch [::vfs-state/set-sidebar-open false])
     (is (false? @(rf/subscribe [::vfs-state/sidebar-open?])))
     (rf/dispatch [::vfs-state/set-sidebar-open true])
     (is (true? @(rf/subscribe [::vfs-state/sidebar-open?]))))))

(deftest tabs-per-view-and-scratch-test
  (testing "Opening, switching, closing tabs, scratch activation, and workspace isolation"
    (rf-test/run-test-sync
     (rf/reg-fx :vfs/save (fn [_] nil))
     (rf/reg-fx :vfs/load (fn [_] nil))
     (rf/dispatch [::vfs-state/initialize])

     (is (= [] @(rf/subscribe [::vfs-state/open-tabs])))
     (is (nil? @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))
     (is (nil? @(rf/subscribe [::vfs-state/active-tab-path :code])))

     ;; 1-arg ::open-tab defaults to :workspaces
     (rf/dispatch [::vfs-state/open-tab "/data/sales.csv"])
     (is (= ["/data/sales.csv"] (mapv :path @(rf/subscribe [::vfs-state/open-tabs]))))
     (is (= "/data/sales.csv" @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))
     (is (= "/data/sales.csv" @(rf/subscribe [::vfs-state/selected-path])))
     (is (= "/data/sales.csv" (:path @(rf/subscribe [::vfs-state/active-tab-file :workspaces]))))
     (is (= "sales.csv" (:file/name @(rf/subscribe [::vfs-state/active-tab-file :workspaces]))))

     ;; 2-arg ::open-tab normalizes relative path, opens in :code, preserves :workspaces active tab
     (rf/dispatch [::vfs-state/open-tab :code "scripts/explore.clj"])
     (is (= ["/data/sales.csv" "/scripts/explore.clj"]
            (mapv :path @(rf/subscribe [::vfs-state/open-tabs]))))
     (is (= "/scripts/explore.clj" @(rf/subscribe [::vfs-state/active-tab-path :code])))
     (is (= "/data/sales.csv" @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))

     ;; Re-opening an existing tab deduplicates while preserving tab order
     (rf/dispatch [::vfs-state/open-tab :code "/data/sales.csv"])
     (is (= ["/data/sales.csv" "/scripts/explore.clj"]
            (mapv :path @(rf/subscribe [::vfs-state/open-tabs]))))
     (is (= "/data/sales.csv" @(rf/subscribe [::vfs-state/active-tab-path :code])))

     ;; Opening a directory or missing file does not create a tab
     (rf/dispatch [::vfs-state/open-tab :code "/data"])
     (rf/dispatch [::vfs-state/open-tab :code "/missing.clj"])
     (is (= ["/data/sales.csv" "/scripts/explore.clj"]
            (mapv :path @(rf/subscribe [::vfs-state/open-tabs]))))

     ;; ::select-path on a file adds tab & activates :workspaces; on a dir it does not
     (rf/dispatch [::vfs-state/select-path "/README.md"])
     (is (= ["/data/sales.csv" "/scripts/explore.clj" "/README.md"]
            (mapv :path @(rf/subscribe [::vfs-state/open-tabs]))))
     (is (= "/README.md" @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))
     (rf/dispatch [::vfs-state/select-path "/data"])
     (is (= 3 (count @(rf/subscribe [::vfs-state/open-tabs]))))

     ;; ::activate-scratch clears view-active for that view while keeping tabs & other views intact
     (rf/dispatch [::vfs-state/activate-scratch :code])
     (is (nil? @(rf/subscribe [::vfs-state/active-tab-path :code])))
     (is (nil? @(rf/subscribe [::vfs-state/active-tab-file :code])))
     (is (= "/README.md" @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))
     (is (= 3 (count @(rf/subscribe [::vfs-state/open-tabs]))))

     ;; Closing middle tab activates next adjacent tab; closing last tab activates previous
     (rf/dispatch [::vfs-state/open-tab :code "/scripts/explore.clj"])
     (rf/dispatch [::vfs-state/set-tab-runtime "/scripts/explore.clj" :pyodide])
     (is (= :pyodide @(rf/subscribe [::vfs-state/tab-runtime-override "/scripts/explore.clj"])))
     (rf/dispatch [::vfs-state/close-tab :code "/scripts/explore.clj"])
     (is (nil? @(rf/subscribe [::vfs-state/tab-runtime-override "/scripts/explore.clj"])))
     (is (= ["/data/sales.csv" "/README.md"]
            (mapv :path @(rf/subscribe [::vfs-state/open-tabs]))))
     (is (= "/README.md" @(rf/subscribe [::vfs-state/active-tab-path :code])))

     ;; 1-arg ::close-tab closes for :workspaces and selects previous when last tab closed
     (rf/dispatch [::vfs-state/close-tab "/README.md"])
     (is (= ["/data/sales.csv"] (mapv :path @(rf/subscribe [::vfs-state/open-tabs]))))
     (is (= "/data/sales.csv" @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))

     ;; Closing final tab yields nil active tab
     (rf/dispatch [::vfs-state/close-tab :workspaces "/data/sales.csv"])
     (is (= [] @(rf/subscribe [::vfs-state/open-tabs])))
     (is (nil? @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))

     ;; Workspace switching isolates open tabs and preserves each workspace's tabs
     (rf/dispatch [::vfs-state/open-tab :workspaces "/README.md"])
     (rf/dispatch [::vfs-state/switch-workspace "ws-scratchpad"])
     (is (= [] @(rf/subscribe [::vfs-state/open-tabs])))
     (is (nil? @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))
     (rf/dispatch [::vfs-state/switch-workspace "ws-analysis"])
     (is (= ["/README.md"] (mapv :path @(rf/subscribe [::vfs-state/open-tabs]))))
     (is (= "/README.md" @(rf/subscribe [::vfs-state/active-tab-path :workspaces]))))))

(deftest open-file-in-tool-tabs-test
  (testing "::open-file-in-tool opens tabs for :datasets, :malli, :code, and :repl while dispatching effects"
    (rf-test/run-test-sync
     (let [dispatched (atom [])]
       (rf/reg-fx :vfs/save (fn [_] nil))
       (rf/reg-fx :vfs/load (fn [_] nil))
       (rf/reg-event-db :bb-web-ds-tools.core/navigate (fn [db ev] (swap! dispatched conj ev) db))
       (rf/reg-event-db :bb-web-ds-tools.views.datasets/add-dataset (fn [db ev] (swap! dispatched conj ev) db))
       (rf/reg-event-db :malli/initialize (fn [db ev] (swap! dispatched conj ev) db))
       (rf/reg-event-db :malli/update-schema-text (fn [db ev] (swap! dispatched conj ev) db))
       (rf/reg-event-db :bb-web-ds-tools.views.pyodide/set-code (fn [db ev] (swap! dispatched conj ev) db))
       (rf/reg-event-db :bb-web-ds-tools.views.repl/update-code (fn [db ev] (swap! dispatched conj ev) db))

       (rf/dispatch [::vfs-state/initialize])

       ;; :datasets
       (rf/dispatch [::vfs-state/open-file-in-tool "/data/sales.csv" :datasets])
       (is (= "/data/sales.csv" @(rf/subscribe [::vfs-state/active-tab-path :datasets])))
       (is (some #(= [:bb-web-ds-tools.core/navigate :datasets] %) @dispatched))

       ;; :malli
       (rf/dispatch [::vfs-state/open-file-in-tool "/schemas/sales.edn" :malli])
       (is (= "/schemas/sales.edn" @(rf/subscribe [::vfs-state/active-tab-path :malli])))
       (is (some #(= [:bb-web-ds-tools.core/navigate :malli] %) @dispatched))

       ;; :code and :repl alias both map to :code view tab
       (rf/dispatch [::vfs-state/open-file-in-tool "/scripts/explore.clj" :repl])
       (is (= "/scripts/explore.clj" @(rf/subscribe [::vfs-state/active-tab-path :code])))
       (is (some #(= [:bb-web-ds-tools.core/navigate :code-tab {:tab "clojure-repl"}] %) @dispatched))

       (rf/dispatch [::vfs-state/switch-workspace "ws-scratchpad"])
       (rf/dispatch [::vfs-state/open-file-in-tool "/experiments/model.py" :code])
       (is (= "/experiments/model.py" @(rf/subscribe [::vfs-state/active-tab-path :code])))
       (is (some #(= [:bb-web-ds-tools.core/navigate :code-tab {:tab "pyodide"}] %) @dispatched))))))

(deftest delete-and-move-consistency-test
  (testing "::delete-entry cleans tabs, view-active across views, and runtime overrides for file & dir"
    (rf-test/run-test-sync
     (rf/reg-fx :vfs/save (fn [_] nil))
     (rf/reg-fx :vfs/load (fn [_] nil))
     (rf/dispatch [::vfs-state/initialize])

     (rf/dispatch [::vfs-state/write-file "/pkg/a.clj" "(+ 1 1)"])
     (rf/dispatch [::vfs-state/write-file "/pkg/sub/b.py" "print(1)"])
     (rf/dispatch [::vfs-state/write-file "/pkg-other/keep.clj" "(+ 2 2)"])

     (rf/dispatch [::vfs-state/open-tab :workspaces "/README.md"])
     (rf/dispatch [::vfs-state/open-tab :workspaces "/pkg/a.clj"])
     (rf/dispatch [::vfs-state/open-tab :code "/pkg/sub/b.py"])
     (rf/dispatch [::vfs-state/open-tab :malli "/pkg-other/keep.clj"])

     (rf/dispatch [::vfs-state/set-tab-runtime "/pkg/a.clj" :pyodide])
     (rf/dispatch [::vfs-state/set-tab-runtime "/pkg/sub/b.py" :clojure-repl])
     (rf/dispatch [::vfs-state/set-tab-runtime "/pkg-other/keep.clj" :duckdb])

     ;; Deleting directory /pkg removes /pkg/a.clj and /pkg/sub/b.py, NOT /pkg-other/keep.clj
     (rf/dispatch [::vfs-state/delete-entry "/pkg"])
     (is (= ["/README.md" "/pkg-other/keep.clj"]
            (mapv :path @(rf/subscribe [::vfs-state/open-tabs]))))
     (is (= "/pkg-other/keep.clj" @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))
     (is (= "/pkg-other/keep.clj" @(rf/subscribe [::vfs-state/active-tab-path :code])))
     (is (= "/pkg-other/keep.clj" @(rf/subscribe [::vfs-state/active-tab-path :malli])))
     (is (nil? @(rf/subscribe [::vfs-state/tab-runtime-override "/pkg/a.clj"])))
     (is (nil? @(rf/subscribe [::vfs-state/tab-runtime-override "/pkg/sub/b.py"])))
     (is (= :duckdb @(rf/subscribe [::vfs-state/tab-runtime-override "/pkg-other/keep.clj"])))))

  (testing "::move-entry remaps file & directory subtree paths in open-tabs, view-active, and overrides"
    (rf-test/run-test-sync
     (rf/reg-fx :vfs/save (fn [_] nil))
     (rf/reg-fx :vfs/load (fn [_] nil))
     (rf/dispatch [::vfs-state/initialize])

     (rf/dispatch [::vfs-state/write-file "/src/one.clj" "(+ 1 1)"])
     (rf/dispatch [::vfs-state/write-file "/src/nested/two.py" "print(2)"])
     (rf/dispatch [::vfs-state/write-file "/src-extra/three.clj" "(+ 3 3)"])

     (rf/dispatch [::vfs-state/open-tab :workspaces "/src/one.clj"])
     (rf/dispatch [::vfs-state/open-tab :code "/src/nested/two.py"])
     (rf/dispatch [::vfs-state/open-tab :malli "/src-extra/three.clj"])
     (rf/dispatch [::vfs-state/set-tab-runtime "/src/nested/two.py" :clojure-repl])
     (rf/dispatch [::vfs-state/set-tab-runtime "/src-extra/three.clj" :pyodide])

     ;; Move directory /src -> /lib
     (rf/dispatch [::vfs-state/move-entry "/src" "/lib"])
     (is (= ["/lib/one.clj" "/lib/nested/two.py" "/src-extra/three.clj"]
            (mapv :path @(rf/subscribe [::vfs-state/open-tabs]))))
     (is (= "/lib/one.clj" @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))
     (is (= "/lib/nested/two.py" @(rf/subscribe [::vfs-state/active-tab-path :code])))
     (is (= "/src-extra/three.clj" @(rf/subscribe [::vfs-state/active-tab-path :malli])))
     (is (= :clojure-repl @(rf/subscribe [::vfs-state/tab-runtime-override "/lib/nested/two.py"])))
     (is (nil? @(rf/subscribe [::vfs-state/tab-runtime-override "/src/nested/two.py"])))
     (is (= :pyodide @(rf/subscribe [::vfs-state/tab-runtime-override "/src-extra/three.clj"])))

     ;; Rename single file /lib/one.clj -> /lib/main.clj
     (rf/dispatch [::vfs-state/move-entry "/lib/one.clj" "/lib/main.clj"])
     (is (= ["/lib/main.clj" "/lib/nested/two.py" "/src-extra/three.clj"]
            (mapv :path @(rf/subscribe [::vfs-state/open-tabs]))))
     (is (= "/lib/main.clj" @(rf/subscribe [::vfs-state/active-tab-path :workspaces]))))))

(deftest create-file-from-buffer-and-runtime-test
  (testing "::create-file-from-buffer writes file, opens tab, handles overrides, and fires dispatch"
    (rf-test/run-test-sync
     (let [saved      (atom nil)
           dispatched (atom [])]
       (rf/reg-fx :vfs/save (fn [v] (reset! saved v)))
       (rf/reg-fx :vfs/load (fn [_] nil))
       (rf/reg-event-db ::on-created (fn [db ev] (swap! dispatched conj ev) db))

       (rf/dispatch [::vfs-state/initialize])

       ;; Matching runtime (.py + :pyodide) stores NO override
       (rf/dispatch [::vfs-state/create-file-from-buffer
                     {:path                "custom/nested/calc.py"
                      :content             "print(42)"
                      :view-key            :code
                      :runtime             :pyodide
                      :on-created-dispatch [::on-created :ok]}])

       (is (some? @saved))
       (is (= [[::on-created :ok]] @dispatched))
       (is (= "/custom/nested/calc.py" @(rf/subscribe [::vfs-state/active-tab-path :code])))
       (is (= "print(42)" (:file/content @(rf/subscribe [::vfs-state/active-tab-file :code]))))
       (is (contains? @(rf/subscribe [::vfs-state/expanded-dirs]) "/custom/nested"))
       (is (nil? @(rf/subscribe [::vfs-state/tab-runtime-override "/custom/nested/calc.py"])))
       (is (= {:runtime :pyodide :source :extension :auto-runtime :pyodide}
              @(rf/subscribe [::vfs-state/resolved-runtime "/custom/nested/calc.py" :clojure-repl])))

       ;; Mismatched runtime (.txt + :pyodide) stores override
       (rf/dispatch [::vfs-state/create-file-from-buffer
                     {:path     "/notes/runner.txt"
                      :content  "print('override')"
                      :view-key :code
                      :runtime  :pyodide}])
       (is (= :pyodide @(rf/subscribe [::vfs-state/tab-runtime-override "/notes/runner.txt"])))
       (is (= {:runtime :pyodide :source :override :auto-runtime :editor}
              @(rf/subscribe [::vfs-state/resolved-runtime "/notes/runner.txt" :clojure-repl])))

       ;; Re-saving with matching auto-runtime (:editor for .txt) dissocs override
       (rf/dispatch [::vfs-state/create-file-from-buffer
                     {:path     "/notes/runner.txt"
                      :content  "plain text"
                      :view-key :code
                      :runtime  :editor}])
       (is (nil? @(rf/subscribe [::vfs-state/tab-runtime-override "/notes/runner.txt"])))
       (is (= {:runtime :editor :source :extension :auto-runtime :editor}
              @(rf/subscribe [::vfs-state/resolved-runtime "/notes/runner.txt" :clojure-repl])))

       ;; Invalid path records error cleanly
       (rf/dispatch [::vfs-state/create-file-from-buffer {:path "   " :content "x"}])
       (is (string? @(rf/subscribe [::vfs-state/error]))))))

  (testing "::set-tab-runtime, ::clear-tab-runtime, and ::resolved-runtime precedence"
    (rf-test/run-test-sync
     (rf/reg-fx :vfs/save (fn [_] nil))
     (rf/reg-fx :vfs/load (fn [_] nil))
     (rf/dispatch [::vfs-state/initialize])

     (is (= {:runtime :clojure-repl :source :extension :auto-runtime :clojure-repl}
            @(rf/subscribe [::vfs-state/resolved-runtime "/scripts/explore.clj" :pyodide])))
     (is (= {:runtime :duckdb :source :extension :auto-runtime :duckdb}
            @(rf/subscribe [::vfs-state/resolved-runtime "/queries/report.sql" :clojure-repl])))

     (rf/dispatch [::vfs-state/set-tab-runtime "scripts/explore.clj" :r-repl])
     (is (= :r-repl @(rf/subscribe [::vfs-state/tab-runtime-override "/scripts/explore.clj"])))
     (is (= {:runtime :r-repl :source :override :auto-runtime :clojure-repl}
            @(rf/subscribe [::vfs-state/resolved-runtime "/scripts/explore.clj" :clojure-repl])))

     (rf/dispatch [::vfs-state/clear-tab-runtime "/scripts/explore.clj"])
     (is (nil? @(rf/subscribe [::vfs-state/tab-runtime-override "/scripts/explore.clj"])))
     (is (= {:runtime :clojure-repl :source :extension :auto-runtime :clojure-repl}
            @(rf/subscribe [::vfs-state/resolved-runtime "/scripts/explore.clj" :pyodide])))

     ;; Scratch buffer uses monaco-lang before fallback
     (is (= {:runtime :r-repl :source :language :auto-runtime :r-repl}
            @(rf/subscribe [::vfs-state/resolved-runtime nil :clojure-repl "r"])))
     (is (= {:runtime :pyodide :source :fallback :auto-runtime :pyodide}
            @(rf/subscribe [::vfs-state/resolved-runtime nil :pyodide]))))))
