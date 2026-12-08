(ns bb-web-ds-tools.views.malli-feature-test
  (:require [cljs.test :refer-macros [deftest is testing use-fixtures]]
            [cljs.reader :as reader]
            [clojure.string :as str]
            [clojure.walk :as walk]
            [re-frame.core :as rf]
            [reagent.core :as r]
            [reagent.dom :as rdom]
            [day8.re-frame.test :as rf-test]
            [portal.web :as p]
            [bb-web-ds-tools.components.editor :as editor]
            [bb-web-ds-tools.components.navigation :as nav]
            [bb-web-ds-tools.components.workspace-shell :as ws-shell]
            [bb-web-ds-tools.test-setup :as setup]
            [bb-web-ds-tools.vfs.state :as vfs-state]
            [bb-web-ds-tools.views.malli :as malli]))

(use-fixtures :each setup/suppress-re-frame-warnings)

(defn- stub-vfs-fx! []
  (rf/reg-fx :vfs/save (fn [_] nil))
  (rf/reg-fx :vfs/load (fn [_] nil)))

(defn- noop-fn
  ([] nil)
  ([_] nil)
  ([_ _] nil)
  ([_ _ & _] nil))

(defn- find-button-by-text [root txt]
  (->> (array-seq (.querySelectorAll root "button"))
       (filter #(= txt (str/trim (or (.-textContent %) ""))))
       first))

(defn- find-hiccup-node [hiccup pred]
  (let [found (atom nil)]
    (walk/postwalk
     (fn [node]
       (when (and (nil? @found) (pred node))
         (reset! found node))
       node)
     hiccup)
    @found))

(defn- find-all-hiccup-nodes [hiccup pred]
  (let [found (atom [])]
    (walk/postwalk
     (fn [node]
       (when (pred node)
         (swap! found conj node))
       node)
     hiccup)
    @found))

(defn- mount-malli-panel! [render-vec]
  (let [root    (.createElement js/document "div")
        top-bar (.createElement js/document "div")]
    (.appendChild js/document.body root)
    (.appendChild root top-bar)
    (nav/set-top-bar-ref! top-bar)
    (rdom/render render-vec root)
    (r/flush)
    {:root root :top-bar top-bar}))

(defn- unmount-malli-panel! [{:keys [root]}]
  (rdom/unmount-component-at-node root)
  (nav/set-top-bar-ref! nil)
  (.remove root))

(deftest malli-generation-features-test
  (rf-test/run-test-sync
   (rf/dispatch [:malli/initialize])

   (testing "Generate data with default settings (1 sample, EDN)"
     (rf/dispatch [:malli/update-schema-text "[:map [:a int?]]"])
     ;; Simulate UI click: no arguments passed.
     (rf/dispatch [:malli/parse-schema-and-generate])
     (let [res @(rf/subscribe [:malli/generated-data])]
       (is (string? res))
       (is (not= "Invalid schema." res))
       (let [data (reader/read-string res)]
         (is (map? data))
         (is (contains? data :a)))))

   (testing "Generate multiple samples"
     (rf/dispatch [:malli/set-generation-samples 2])
     (rf/dispatch [:malli/parse-schema-and-generate])
     (let [res @(rf/subscribe [:malli/generated-data])
           data (reader/read-string res)]
       (is (sequential? data) "Should be a sequence/vector of samples")
       (is (= 2 (count data)))))

   (testing "Generate JSON output"
     (rf/dispatch [:malli/set-generation-samples 1])
     (rf/dispatch [:malli/set-generation-format :json])
     (rf/dispatch [:malli/parse-schema-and-generate])
     (let [res @(rf/subscribe [:malli/generated-data])
           data (js->clj (js/JSON.parse res) :keywordize-keys true)]
       (is (map? data))
       (is (contains? data :a))))))

(deftest malli-vfs-nil-safety-and-scratch-test
  (testing "Malli panel and Scratch buffers operate safely without VFS initialization"
    (rf-test/run-test-sync
     (rf/dispatch [:malli/initialize])

     (is (= :schema @(rf/subscribe [::malli/vfs-bind-target])))
     (is (= "/data/sample.edn"
            (malli/default-save-path-for-view :inference nil :edn :schema)))
     (is (= "/data/sample.json"
            (malli/default-save-path-for-view :inference nil :json :data)))
     (is (= "/schemas/schema.edn"
            (malli/default-save-path-for-view :generation nil :edn :schema)))
     (is (= "/schemas/schema.edn"
            (malli/default-save-path-for-view :validation nil :edn :schema)))
     (is (= "/schemas/schema.edn"
            (malli/default-save-path-for-view :json-schema nil :edn :schema)))

     ;; Scratch hiccup wraps workspace-shell cleanly
     (let [hiccup (malli/panel-render)
           shell  (find-hiccup-node hiccup #(and (vector? %)
                                                 (= ws-shell/workspace-shell (first %))))]
       (is (some? shell) "panel-render should wrap body in workspace-shell")
       (is (= :malli (get-in shell [1 :view-key])))
       (is (= "Scratch" (get-in shell [1 :scratch-label]))))

     ;; Mount full panel-render in DOM without VFS initialized
     (with-redefs [p/open   noop-fn
                   p/submit noop-fn]
       (let [mounted (mount-malli-panel! [malli/panel-render])]
         (try
           (let [{:keys [root top-bar]} mounted
                 scratch-tab (.querySelector root "[role='tab'][aria-selected='true']")]
             (is (some? scratch-tab))
             (is (= "Scratch" (str/trim (.-textContent scratch-tab))))
             (is (str/includes? (.-innerText top-bar) "Inference"))
             (is (str/includes? (.-innerText top-bar) "JSON Schema"))

             ;; Scratch inference, validation, and json-schema operate normally
             (rf/dispatch [:malli/update-inference-input "[{:id 1 :name \"Alice\"} {:id 2 :name \"Bob\"}]"])
             (rf/dispatch [:malli/infer-schema])
             (is (str/includes? @(rf/subscribe [:malli/inferred-schema]) ":map"))

             (rf/dispatch [:malli/set-active-tab :validation])
             (rf/dispatch [:malli/update-schema-text "[:map [:id int?] [:name string?]]"])
             (rf/dispatch [:malli/update-inference-input "{:id 1 :name \"Alice\"}"])
             (rf/dispatch [:malli/validate])
             (is (= "✅ Data is valid." @(rf/subscribe [:malli/validation-result])))

             (rf/dispatch [:malli/set-active-tab :json-schema])
             (rf/dispatch [:malli/transform-json])
             (is (str/includes? @(rf/subscribe [:malli/json-schema-result]) "\"properties\"")))
           (finally
             (unmount-malli-panel! mounted))))))))

(deftest malli-vfs-file-binding-and-format-inference-test
  (testing "Opening .json/.edn/.yaml VFS files infers format, syncs content, and writes edits back"
    (rf-test/run-test-sync
     (stub-vfs-fx!)
     (rf/dispatch [::vfs-state/initialize])
     (rf/dispatch [:malli/initialize])

     (rf/dispatch [::vfs-state/write-file "/data/users.json"
                   "[{\"id\": 1, \"role\": \"admin\"}, {\"id\": 2, \"role\": \"user\"}]"])
     (rf/dispatch [::vfs-state/write-file "/data/records.edn"
                   "[{:id 10 :active true} {:id 11 :active false}]"])
     (rf/dispatch [::vfs-state/write-file "/data/config.yaml"
                   "- host: localhost\n  port: 8080\n- host: prod\n  port: 443\n"])
     (rf/dispatch [::vfs-state/write-file "/schemas/user.edn"
                   "[:map [:id int?] [:role string?]]"])

     ;; Open JSON file -> auto-infers :json and syncs inference-input
     (rf/dispatch [::malli/open-vfs-file "/data/users.json"])
     (is (= "/data/users.json" @(rf/subscribe [::vfs-state/active-tab-path :malli])))
     (is (= :json @(rf/subscribe [:malli/input-format])))
     (is (str/includes? @(rf/subscribe [:malli/inference-input]) "\"role\""))

     (rf/dispatch [:malli/infer-schema])
     (is (str/includes? @(rf/subscribe [:malli/inferred-schema]) ":role"))

     ;; Inference editor props key by active-path + fmt and write back to BOTH VFS & Malli
     (let [active-file @(rf/subscribe [::vfs-state/active-tab-file :malli])
           inf-props   (malli/get-inference-props {:inference-input @(rf/subscribe [:malli/inference-input])
                                                   :inferred-schema @(rf/subscribe [:malli/inferred-schema])
                                                   :input-format    @(rf/subscribe [:malli/input-format])
                                                   :vfs-file        active-file})
           editor-vec  (:editor inf-props)
           on-change   (get-in editor-vec [1 :on-change])
           updated-str "[{\"id\": 99, \"role\": \"owner\"}]"]
       (is (= "/data/users.json:json" (:key (meta editor-vec))))
       (on-change updated-str)
       (is (= updated-str (:file/content @(rf/subscribe [::vfs-state/active-tab-file :malli]))))
       (is (= updated-str @(rf/subscribe [:malli/inference-input]))))

     ;; Open YAML file -> auto-infers :yaml and infers schema cleanly
     (rf/dispatch [::malli/open-vfs-file "/data/config.yaml"])
     (is (= :yaml @(rf/subscribe [:malli/input-format])))
     (rf/dispatch [:malli/infer-schema])
     (is (str/includes? @(rf/subscribe [:malli/inferred-schema]) ":host"))

     ;; Open EDN file -> auto-infers :edn
     (rf/dispatch [::malli/open-vfs-file "/data/records.edn"])
     (is (= :edn @(rf/subscribe [:malli/input-format])))
     (rf/dispatch [:malli/infer-schema])
     (is (str/includes? @(rf/subscribe [:malli/inferred-schema]) ":active"))

     ;; Generation & JSON Schema bind active VFS file to schema-text
     (rf/dispatch [:malli/set-active-tab :generation])
     (rf/dispatch [::malli/open-vfs-file "/schemas/user.edn"])
     (is (= "[:map [:id int?] [:role string?]]" @(rf/subscribe [:malli/schema-text])))
     (let [active-file @(rf/subscribe [::vfs-state/active-tab-file :malli])
           gen-props   (malli/get-generation-props {:schema-text    @(rf/subscribe [:malli/schema-text])
                                                    :generated-data @(rf/subscribe [:malli/generated-data])
                                                    :samples        1
                                                    :gen-fmt        :edn
                                                    :vfs-file       active-file})
           editor-vec  (:editor gen-props)
           on-change   (get-in editor-vec [1 :on-change])]
       (is (= "/schemas/user.edn:gen" (:key (meta editor-vec))))
       (on-change "[:map [:id int?] [:score int?]]")
       (is (= "[:map [:id int?] [:score int?]]"
              (:file/content @(rf/subscribe [::vfs-state/active-tab-file :malli]))))
       (is (= "[:map [:id int?] [:score int?]]"
              @(rf/subscribe [:malli/schema-text]))))

     ;; Lifecycle sync in mounted component when tab changes via ::vfs-state/open-tab
     (with-redefs [p/open   noop-fn
                   p/submit noop-fn]
       (let [mounted (mount-malli-panel! [malli/panel-render])]
         (try
           (rf/dispatch [:malli/set-active-tab :inference])
           (rf/dispatch [::vfs-state/open-tab :malli "/data/config.yaml"])
           (r/flush)
           (r/flush)
           (is (= :yaml @(rf/subscribe [:malli/input-format])))
           (is (str/includes? @(rf/subscribe [:malli/inference-input]) "localhost"))
           (is (str/includes? (.-innerText (:root mounted)) "config.yaml"))
           (finally
             (unmount-malli-panel! mounted))))))))

(deftest malli-vfs-bind-target-default-and-toggle-test
  (testing "Bind target defaults by extension, toggles in Validation, and resets on active-tab-path change"
    (rf-test/run-test-sync
     (stub-vfs-fx!)
     (rf/dispatch [::vfs-state/initialize])
     (rf/dispatch [:malli/initialize])

     ;; Extension defaulting unit checks
     (is (= :schema (malli/default-bind-target "/schemas/a.edn")))
     (is (= :schema (malli/default-bind-target "/schemas/b.clj")))
     (is (= :schema (malli/default-bind-target "/schemas/c.cljs")))
     (is (= :schema (malli/default-bind-target "/schemas/d.cljc")))
     (is (= :data (malli/default-bind-target "/data/a.json")))
     (is (= :data (malli/default-bind-target "/data/b.yaml")))
     (is (= :data (malli/default-bind-target "/data/c.yml")))
     (is (= :data (malli/default-bind-target "/data/d.csv")))

     (rf/dispatch [::vfs-state/write-file "/schemas/person.edn" "[:map [:name string?] [:age int?]]"])
     (rf/dispatch [::vfs-state/write-file "/data/person.json" "{\"name\": \"Ada\", \"age\": 36}"])
     (rf/dispatch [::vfs-state/write-file "/schemas/alt.cljc" "[:map [:x int?]]"])

     (rf/dispatch [:malli/set-active-tab :validation])
     (rf/dispatch [::malli/open-vfs-file "/schemas/person.edn"])
     (is (= :schema @(rf/subscribe [::malli/vfs-bind-target])))

     ;; Switching to .json resets default bind target to :data and validates JSON data against schema
     (rf/dispatch [::malli/open-vfs-file "/data/person.json"])
     (is (= :data @(rf/subscribe [::malli/vfs-bind-target])))
     (is (= :json @(rf/subscribe [:malli/input-format])))
     (rf/dispatch [:malli/validate])
     (is (= "✅ Data is valid." @(rf/subscribe [:malli/validation-result])))

     ;; When bound to :data, Data editor writes to VFS + inference-input
     (let [val-props (malli/get-validation-props
                      {:schema-text     @(rf/subscribe [:malli/schema-text])
                       :inference-input @(rf/subscribe [:malli/inference-input])
                       :input-format    @(rf/subscribe [:malli/input-format])
                       :vfs-file        @(rf/subscribe [::vfs-state/active-tab-file :malli])
                       :bind-target     @(rf/subscribe [::malli/vfs-bind-target])})
           editors   (find-all-hiccup-nodes (:editor val-props)
                                            #(and (vector? %) (= editor/monaco-editor (first %))))
           data-on-change (get-in (second editors) [1 :on-change])]
       (is (= 2 (count editors)))
       (data-on-change "{\"name\": \"Grace\", \"age\": 40}")
       (is (= "{\"name\": \"Grace\", \"age\": 40}"
              (:file/content @(rf/subscribe [::vfs-state/active-tab-file :malli]))))
       (is (= "{\"name\": \"Grace\", \"age\": 40}"
              @(rf/subscribe [:malli/inference-input]))))

     ;; Mount DOM to test [Bind: Schema | Data] toggle buttons and dual-editor binding
     (with-redefs [p/open   noop-fn
                   p/submit noop-fn]
       (let [mounted (mount-malli-panel! [malli/panel-render])]
         (try
           (let [root       (:root mounted)
                 bind-group (.querySelector root "[aria-label='VFS bind target']")
                 schema-btn (find-button-by-text bind-group "Schema")
                 data-btn   (find-button-by-text bind-group "Data")]
             (is (some? bind-group))
             (is (= "false" (.getAttribute schema-btn "aria-pressed")))
             (is (= "true" (.getAttribute data-btn "aria-pressed")))

             ;; Toggle to :schema via UI button click
             (.click schema-btn)
             (r/flush)
             (is (= :schema @(rf/subscribe [::malli/vfs-bind-target])))
             (is (= "true" (.getAttribute schema-btn "aria-pressed")))
             (is (= "false" (.getAttribute data-btn "aria-pressed")))

             ;; When bound to :schema, Schema editor writes to VFS + schema-text
             (let [val-props (malli/get-validation-props
                              {:schema-text     @(rf/subscribe [:malli/schema-text])
                               :inference-input @(rf/subscribe [:malli/inference-input])
                               :input-format    @(rf/subscribe [:malli/input-format])
                               :vfs-file        @(rf/subscribe [::vfs-state/active-tab-file :malli])
                               :bind-target     @(rf/subscribe [::malli/vfs-bind-target])})
                   editors   (find-all-hiccup-nodes (:editor val-props)
                                                    #(and (vector? %) (= editor/monaco-editor (first %))))
                   schema-on-change (get-in (first editors) [1 :on-change])]
               (schema-on-change "[:map [:ok boolean?]]")
               (is (= "[:map [:ok boolean?]]"
                      (:file/content @(rf/subscribe [::vfs-state/active-tab-file :malli]))))
               (is (= "[:map [:ok boolean?]]"
                      @(rf/subscribe [:malli/schema-text]))))

             ;; Switching to another file resets bind target back to extension default
             (rf/dispatch [::vfs-state/open-tab :malli "/schemas/alt.cljc"])
             (r/flush)
             (is (= :schema @(rf/subscribe [::malli/vfs-bind-target])))
             (rf/dispatch [::vfs-state/open-tab :malli "/data/person.json"])
             (r/flush)
             (is (= :data @(rf/subscribe [::malli/vfs-bind-target]))))
           (finally
             (unmount-malli-panel! mounted))))))))

(deftest malli-save-buffer-and-output-to-vfs-test
  (testing "Saving active buffer via + Save File and saving Malli outputs via Save Output -> VFS"
    (rf-test/run-test-sync
     (stub-vfs-fx!)
     (rf/dispatch [::vfs-state/initialize])
     (rf/dispatch [:malli/initialize])

     (with-redefs [p/open   noop-fn
                   p/submit noop-fn]
       (let [mounted (mount-malli-panel! [malli/panel-render])]
         (try
           (let [root (:root mounted)]
             ;; 1. Inference: infer schema and click "Save Output -> VFS" -> /schemas/inferred.edn
             (rf/dispatch [:malli/update-inference-input "[{:city \"NYC\" :pop 8}]"])
             (rf/dispatch [:malli/infer-schema])
             (r/flush)
             (let [save-out-btn (find-button-by-text root "Save Output → VFS")]
               (is (some? save-out-btn))
               (is (false? (.-disabled save-out-btn)))
               (.click save-out-btn)
               (r/flush))
             (let [ws       @(rf/subscribe [::vfs-state/active-workspace])
                   inferred (get-in ws [:workspace/files "/schemas/inferred.edn"])]
               (is (some? inferred))
               (is (= @(rf/subscribe [:malli/inferred-schema]) (:file/content inferred))))

             ;; 2. Generation (JSON): generate and save output -> /data/generated.json
             (rf/dispatch [:malli/set-active-tab :generation])
             (rf/dispatch [:malli/update-schema-text "[:map [:k keyword?]]"])
             (rf/dispatch [:malli/set-generation-format :json])
             (rf/dispatch [:malli/parse-schema-and-generate])
             (r/flush)
             (let [save-out-btn (find-button-by-text root "Save Output → VFS")]
               (is (some? save-out-btn))
               (.click save-out-btn)
               (r/flush))
             (let [ws  @(rf/subscribe [::vfs-state/active-workspace])
                   gen (get-in ws [:workspace/files "/data/generated.json"])]
               (is (some? gen))
               (is (= @(rf/subscribe [:malli/generated-data]) (:file/content gen))))

             ;; 3. JSON Schema: transform and save output -> /data/transformed.json
             (rf/dispatch [:malli/set-active-tab :json-schema])
             (rf/dispatch [:malli/transform-json])
             (r/flush)
             (let [save-out-btn (find-button-by-text root "Save Output → VFS")]
               (is (some? save-out-btn))
               (.click save-out-btn)
               (r/flush))
             (let [ws  @(rf/subscribe [::vfs-state/active-workspace])
                   trn (get-in ws [:workspace/files "/data/transformed.json"])]
               (is (some? trn))
               (is (= @(rf/subscribe [:malli/json-schema-result]) (:file/content trn))))

             ;; 4. + Save File on Scratch buffer uses tab-adaptive default path (/schemas/schema.edn)
             (rf/dispatch [::vfs-state/activate-scratch :malli])
             (rf/dispatch [:malli/update-schema-text "[:map [:saved-from-scratch int?]]"])
             (r/flush)
             (.click (find-button-by-text root "+ Save File"))
             (r/flush)
             (let [path-input (.querySelector root "input[aria-label='New VFS file path']")
                   save-btn   (find-button-by-text root "Save")]
               (is (some? path-input))
               (is (= "/schemas/schema.edn" (.-value path-input)))
               (.click save-btn)
               (r/flush))
             (is (= "/schemas/schema.edn" @(rf/subscribe [::vfs-state/active-tab-path :malli])))
             (is (= "[:map [:saved-from-scratch int?]]"
                    (:file/content @(rf/subscribe [::vfs-state/active-tab-file :malli])))))
           (finally
             (unmount-malli-panel! mounted))))))))
