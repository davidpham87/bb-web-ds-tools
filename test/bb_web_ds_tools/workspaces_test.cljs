(ns bb-web-ds-tools.workspaces-test
  (:require [cljs.test :refer [deftest is testing use-fixtures]]
            [re-frame.core :as rf]
            [reagent.core :as r]
            [reagent.dom :as rdom]
            [datascript.core :as d]
            [clojure.string :as str]
            [bb-web-ds-tools.workspaces.core :as ws]
            [bb-web-ds-tools.vfs.state :as vfs-state]
            [bb-web-ds-tools.views.workspaces :as workspaces]
            [day8.re-frame.test :as rf-test]
            [bb-web-ds-tools.test-setup :as setup]))

(use-fixtures :each
  setup/suppress-re-frame-warnings
  {:after (fn [] (d/unlisten! ws/conn :listener))})

(defn- stub-vfs-fx! []
  (rf/reg-fx :vfs/save (fn [_] nil))
  (rf/reg-fx :vfs/load (fn [_] nil))
  (rf/reg-fx :vfs/download-snapshot (fn [_] nil)))

(defn- mount-panel! [comp]
  (let [div (.createElement js/document "div")]
    (.appendChild js/document.body div)
    (rdom/render comp div)
    (r/flush)
    div))

(defn- unmount-panel! [div]
  (when div
    (rdom/unmount-component-at-node div)
    (when (.-parentNode div)
      (.removeChild (.-parentNode div) div))))

(defn- find-button-exact [root label]
  (when root
    (->> (array-seq (.querySelectorAll root "button"))
         (filter #(= (str/trim (or (.-textContent %) "")) label))
         first)))

(defn- tab-labels [root]
  (->> (array-seq (.querySelectorAll root "[role=\"tablist\"] [role=\"tab\"]"))
       (map #(str/trim (or (.-textContent %) "")))
       vec))

(deftest workspace-logic-test
  (rf-test/run-test-sync
   (rf/dispatch [::ws/init])

   (testing "Create Workspace"
     (rf/dispatch [::ws/create-workspace "Test Workspace"])
     (let [active-id @(rf/subscribe [::ws/active-workspace-id])
           workspace @(rf/subscribe [::ws/active-workspace])]
       (is (some? active-id) "Active workspace ID should be set")
       (is (= {:workspace/name "Test Workspace"}
              (dissoc workspace :db/id :workspace/id :workspace/created-at :workspace/updated-at)))))

   (testing "Save Input"
     (rf/dispatch [::ws/save-input {:type :dataset
                                    :name "test.csv"
                                    :content "a,b\n1,2"
                                    :metadata {:format :csv}}])
     ;; We need to wait for subscription or ensure db updated.
     ;; DataScript listener updates atom, which triggers re-frame.
     ;; run-test-sync might not catch the DataScript listener side-effect immediately if it's async?
     ;; But DataScript listeners are sync.
     ;; Reagent atom update might need a flush?
     ;; Let's rely on the fact that `ws/current-inputs` derefs `ds-version`.

     (let [inputs @(rf/subscribe [::ws/current-inputs])]
       (is (= [{:input/content "a,b\n1,2"
                :input/metadata {:format :csv}
                :input/name "test.csv"
                :input/type :dataset}]
              (map #(dissoc % :db/id :input/id :input/updated-at :input/workspace) inputs)))))))

(deftest workspaces-nil-safety-and-bar-test
  (testing "Workspaces view renders safely before init, falls back to selected-file, and preserves workspace-bar"
    (rf-test/run-test-sync
     (stub-vfs-fx!)
     (let [root (mount-panel! [workspaces/panel-render])]
       (try
         (let [txt (.-textContent root)]
           (is (str/includes? txt "Workspace:"))
           (is (str/includes? txt "No file tab open"))
           (is (some? (find-button-exact root "+ New File")))
           ;; No scratch tab in Workspaces view
           (is (empty? (tab-labels root))))

         ;; Initialize VFS and flush
         (rf/dispatch [::vfs-state/initialize])
         (r/flush)

         (let [txt (.-textContent root)]
           (is (str/includes? txt "Analysis"))
           (is (str/includes? txt "Scratchpad"))
           (is (str/includes? txt "Export EDN"))
           (is (str/includes? txt "Import EDN"))
           (is (some? (find-button-exact root "↺ Reset")))
           ;; Fallback to ::vfs-state/selected-file (/README.md) when no tab active yet
           (is (str/includes? txt "/README.md"))
           (is (str/includes? txt "MD"))
           (is (str/includes? txt "lines"))
           ;; Workspace switcher inside explorer is hidden since workspace-bar is above
           (is (nil? (.querySelector root "aside select"))))

         (finally
           (unmount-panel! root)))))))

(deftest workspaces-open-file-tabs-and-runtime-test
  (testing "Opening, switching, closing VFS file tabs, tool bridges, and runtime badge"
    (rf-test/run-test-sync
     (let [dispatched (atom [])]
       (stub-vfs-fx!)
       (rf/reg-event-db :bb-web-ds-tools.core/navigate (fn [db ev] (swap! dispatched conj ev) db))
       (rf/reg-event-db :bb-web-ds-tools.views.datasets/add-dataset (fn [db ev] (swap! dispatched conj ev) db))
       (rf/reg-event-db :malli/initialize (fn [db ev] (swap! dispatched conj ev) db))
       (rf/reg-event-db :malli/update-schema-text (fn [db ev] (swap! dispatched conj ev) db))
       (rf/reg-event-db :honeysql/update-input (fn [db ev] (swap! dispatched conj ev) db))
       (rf/reg-event-db :bb-web-ds-tools.views.vega-lite.events/initialize (fn [db ev] (swap! dispatched conj ev) db))
       (rf/reg-event-db :bb-web-ds-tools.views.vega-lite.events/set-config-mode (fn [db ev] (swap! dispatched conj ev) db))
       (rf/reg-event-db :bb-web-ds-tools.views.vega-lite.events/set-config-input (fn [db ev] (swap! dispatched conj ev) db))
       (rf/reg-event-db :bb-web-ds-tools.views.vega-lite.events/set-active-left-tab (fn [db ev] (swap! dispatched conj ev) db))
       (rf/reg-event-db :bb-web-ds-tools.views.repl/update-code (fn [db ev] (swap! dispatched conj ev) db))

       (rf/dispatch [::vfs-state/initialize])
       (let [root (mount-panel! [workspaces/panel-render])]
         (try
           ;; Open CSV and Clojure tabs in :workspaces
           (rf/dispatch [::vfs-state/open-tab :workspaces "/data/sales.csv"])
           (rf/dispatch [::vfs-state/open-tab :workspaces "/scripts/explore.clj"])
           (r/flush)

           (let [tabs (array-seq (.querySelectorAll root "[role=\"tablist\"] [role=\"tab\"]"))]
             (is (= 2 (count tabs)))
             (is (str/includes? (.-textContent (first tabs)) "sales.csv"))
             (is (str/includes? (.-textContent (second tabs)) "explore.clj"))
             (is (= "false" (.getAttribute (first tabs) "aria-selected")))
             (is (= "true" (.getAttribute (second tabs) "aria-selected"))))

           (is (= "/scripts/explore.clj" @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))
           (is (str/includes? (.-textContent root) "/scripts/explore.clj"))
           (is (some? (find-button-exact root "→ Code REPL")))
           (is (some? (find-button-exact root "Open in Code")))

           (let [rt-select (.querySelector root "select[aria-label=\"Buffer runtime\"]")]
             (is (some? rt-select))
             (is (= "clojure-repl" (.-value rt-select)))
             (is (str/includes? (.-textContent root) "auto")))

           ;; Switch to sales.csv tab by clicking its [role="tab"] button
           (.click (first (array-seq (.querySelectorAll root "[role=\"tablist\"] [role=\"tab\"]"))))
           (r/flush)

           (is (= "/data/sales.csv" @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))
           (is (some? (find-button-exact root "→ Datasets")))
           (is (= "editor" (.-value (.querySelector root "select[aria-label=\"Buffer runtime\"]"))))

           ;; Test tool bridge dispatch on click
           (.click (find-button-exact root "→ Datasets"))
           (r/flush)
           (is (some #(= [:bb-web-ds-tools.core/navigate :datasets] %) @dispatched))

           ;; Open an EDN file and verify Malli / HoneySQL / Vega-Lite bridges appear
           (rf/dispatch [::vfs-state/open-tab :workspaces "/schemas/sales.edn"])
           (r/flush)
           (is (some? (find-button-exact root "→ Malli")))
           (is (some? (find-button-exact root "→ HoneySQL")))
           (is (some? (find-button-exact root "→ Vega-Lite")))

           ;; Test SQL file runtime & override + reset, plus live write-file stats update
           (rf/dispatch [::vfs-state/create-file-from-buffer
                         {:path "/queries/report.sql"
                          :content "SELECT 1;"
                          :view-key :workspaces}])
           (r/flush)
           (is (= "duckdb" (.-value (.querySelector root "select[aria-label=\"Buffer runtime\"]"))))
           (is (str/includes? (.-textContent root) "rev 1 · 1 lines · 9 B"))

           (rf/dispatch [::vfs-state/write-file "/queries/report.sql" "SELECT 1;\nSELECT 2;"])
           (r/flush)
           (is (str/includes? (.-textContent root) "rev 2 · 2 lines · 19 B"))

           (rf/dispatch [::vfs-state/set-tab-runtime "/queries/report.sql" :pyodide])
           (r/flush)
           (is (= "pyodide" (.-value (.querySelector root "select[aria-label=\"Buffer runtime\"]"))))
           (let [reset-btn (.querySelector root "button[aria-label=\"Reset runtime to auto\"]")]
             (is (some? reset-btn))
             (.click reset-btn)
             (r/flush)
             (is (= "duckdb" (.-value (.querySelector root "select[aria-label=\"Buffer runtime\"]")))))

           ;; Closing all tabs shows clean empty state with + New File
           (doseq [p ["/data/sales.csv" "/scripts/explore.clj" "/schemas/sales.edn" "/queries/report.sql"]]
             (rf/dispatch [::vfs-state/close-tab :workspaces p]))
           (r/flush)
           (is (= [] @(rf/subscribe [::vfs-state/open-tabs])))
           (is (nil? @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))
           (is (str/includes? (.-textContent root) "No file tab open"))
           (is (some? (find-button-exact root "+ New File")))

           ;; Clicking Reset in workspace-bar opens confirmation dialog, then restores starter workspace & fallback file
           (.click (find-button-exact root "↺ Reset"))
           (r/flush)
           (let [confirm-btn (find-button-exact root "Reset")]
             (is (some? confirm-btn))
             (.click confirm-btn)
             (r/flush))
           (is (str/includes? (.-textContent root) "/README.md"))

           (finally
             (unmount-panel! root))))))))

(deftest workspaces-sidebar-toggle-test
  (testing "Sidebar toggles via ::vfs-state/toggle-sidebar, toggle button, and Ctrl+B / Cmd+B"
    (rf-test/run-test-sync
     (stub-vfs-fx!)
     (let [root (mount-panel! [workspaces/main-panel])]
       (try
         (r/flush)
         (is (true? @(rf/subscribe [::vfs-state/sidebar-open?])))
         (is (some? (.querySelector root "aside[aria-label=\"Workspace File Explorer\"]")))
         (is (some? (.querySelector root "button[aria-label=\"Hide File Explorer\"]")))

         ;; Ctrl+B hides explorer sidebar
         (.dispatchEvent js/window
                         (js/KeyboardEvent. "keydown" #js {:key "b" :ctrlKey true :bubbles true :cancelable true}))
         (r/flush)
         (is (false? @(rf/subscribe [::vfs-state/sidebar-open?])))
         (is (nil? (.querySelector root "aside[aria-label=\"Workspace File Explorer\"]")))
         (is (some? (.querySelector root "button[aria-label=\"Show File Explorer\"]")))

         ;; ::vfs-state/toggle-sidebar opens explorer sidebar
         (rf/dispatch [::vfs-state/toggle-sidebar])
         (r/flush)
         (is (true? @(rf/subscribe [::vfs-state/sidebar-open?])))
         (is (some? (.querySelector root "aside[aria-label=\"Workspace File Explorer\"]")))

         ;; Cmd+B hides explorer sidebar
         (.dispatchEvent js/window
                         (js/KeyboardEvent. "keydown" #js {:key "b" :metaKey true :bubbles true :cancelable true}))
         (r/flush)
         (is (false? @(rf/subscribe [::vfs-state/sidebar-open?])))
         (is (nil? (.querySelector root "aside[aria-label=\"Workspace File Explorer\"]")))

         ;; Clicking sidebar toggle button restores explorer sidebar
         (.click (.querySelector root "button[aria-label=\"Show File Explorer\"]"))
         (r/flush)
         (is (true? @(rf/subscribe [::vfs-state/sidebar-open?])))
         (is (some? (.querySelector root "aside[aria-label=\"Workspace File Explorer\"]")))

         (finally
           (unmount-panel! root)))))))

(deftest workspaces-create-file-from-buffer-test
  (testing "Creating and duplicating VFS files from buffer via + Save File, event, and + New File"
    (rf-test/run-test-sync
     (stub-vfs-fx!)
     (rf/dispatch [::vfs-state/initialize])
     (rf/dispatch [::vfs-state/open-tab :workspaces "/data/sales.csv"])
     (let [root (mount-panel! [workspaces/panel-render])]
       (try
         ;; + Save File duplicates current buffer into default-save-path (/data/sales-copy.csv)
         (let [save-as-btn (find-button-exact root "+ Save File")]
           (is (some? save-as-btn))
           (.click save-as-btn)
           (r/flush))

         (let [path-input (.querySelector root "input[aria-label=\"New VFS file path\"]")
               save-btn   (find-button-exact root "Save")]
           (is (some? path-input))
           (is (= "/data/sales-copy.csv" (.-value path-input)))
           (is (some? save-btn))
           (.click save-btn)
           (r/flush))

         (is (= "/data/sales-copy.csv" @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))
         (let [copied @(rf/subscribe [::vfs-state/active-tab-file :workspaces])]
           (is (= "/data/sales-copy.csv" (:file/path copied)))
           (is (str/includes? (:file/content copied) "region,quarter,revenue,units")))

         ;; Direct ::vfs-state/create-file-from-buffer in :workspaces view
         (rf/dispatch [::vfs-state/create-file-from-buffer
                       {:path "/scripts/custom_analysis.py"
                        :content "print('hello workspace')"
                        :view-key :workspaces}])
         (r/flush)
         (is (= "/scripts/custom_analysis.py" @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))
         (is (= "pyodide" (.-value (.querySelector root "select[aria-label=\"Buffer runtime\"]"))))
         (is (str/includes? (.-textContent root) "/scripts/custom_analysis.py"))

         ;; Close all tabs, then use empty state + New File form
         (doseq [p ["/data/sales.csv" "/data/sales-copy.csv" "/scripts/custom_analysis.py"]]
           (rf/dispatch [::vfs-state/close-tab :workspaces p]))
         (r/flush)
         (.click (find-button-exact root "+ New File"))
         (r/flush)
         (let [new-input  (.querySelector root "input[aria-label=\"New workspace file path\"]")
               create-btn (find-button-exact root "Create")]
           (is (some? new-input))
           (is (= "/scripts/untitled.clj" (.-value new-input)))
           (.click create-btn)
           (r/flush))
         (is (= "/scripts/untitled.clj" @(rf/subscribe [::vfs-state/active-tab-path :workspaces])))
         (is (= "clojure-repl" (.-value (.querySelector root "select[aria-label=\"Buffer runtime\"]"))))

         (finally
           (unmount-panel! root)))))))
