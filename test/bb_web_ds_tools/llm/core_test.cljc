(ns bb-web-ds-tools.llm.core-test
  (:require [clojure.test :refer [deftest is testing]]
            [clojure.string :as str]
            [bb-web-ds-tools.llm.core :as core]
            [bb-web-ds-tools.llm.tools :as tools]
            [bb-web-ds-tools.vfs.core :as vfs]))

(deftest presets-and-format-inference-test
  (testing "Gemma 4 & compatible model presets are complete and indexed"
    (is (= 4 (count core/model-presets)))
    (is (= [:gemma-4-e2b-web :gemma-4-e4b-web :gemma-4-e2b-litertlm :gemma3-1b-web]
           (mapv :id core/model-presets)))
    (let [rec (core/preset-by-id :gemma-4-e2b-web)]
      (is (true? (:recommended? rec)))
      (is (= :task (:format rec)))
      (is (= 1900 (:size-mb rec)))
      (is (str/includes? (:url rec) "gemma-4-E2B-it-web.task")))
    (is (= :litertlm (:format (get core/preset-by-id :gemma-4-e2b-litertlm))))
    (is (= 2800 (:size-mb (get core/preset-by-id :gemma-4-e4b-web))))
    (is (= 550 (:size-mb (get core/preset-by-id :gemma3-1b-web)))))

  (testing "infer-model-format detects .task, .litertlm, .bin, .tflite, and unknown"
    (is (= :task (core/infer-model-format "https://huggingface.co/repo/model-web.task?download=true")))
    (is (= :litertlm (core/infer-model-format "https://example.org/Gemma-4.LITERTLM")))
    (is (= :bin (core/infer-model-format "/models/gemma-2b-it-gpu-int4.bin")))
    (is (= :tflite (core/infer-model-format "model.tflite")))
    (is (= :unknown (core/infer-model-format "https://example.org/readme.md")))
    (is (= :unknown (core/infer-model-format nil)))
    (is (= :unknown (core/infer-model-format "")))))

(deftest tool-registry-and-validation-test
  (testing "Ordered tool-list and tool-registry cover all 7 front-end tools"
    (is (= ["vfs_list"
            "vfs_read"
            "vfs_write_data"
            "code_write"
            "plot_vega_lite"
            "malli_infer"
            "honeysql_compile"]
           (mapv :name tools/tool-list)))
    (is (= (set (map :name tools/tool-list))
           (set (keys tools/tool-registry))))
    (is (= "vfs_read" (:name (tools/get-tool "vfs_read"))))
    (is (= "vfs_read" (:name (tools/get-tool :vfs_read))))
    (is (= "vfs_read" (:name (tools/get-tool :vfs/read))))
    (is (nil? (tools/get-tool "does_not_exist")))
    (is (every? map? (map tools/tool->json-schema tools/tool-list))))

  (testing "validate-tool-call accepts keyword and string keys cleanly"
    (let [r1 (tools/validate-tool-call "vfs_list" {})
          r2 (tools/validate-tool-call "vfs_read" {"path" "/data/sales.csv" "max-chars" 500})
          r3 (tools/validate-tool-call "vfs_write_data"
                                       {"path" "/data/clean.csv"
                                        "format" "csv"
                                        "content" "a,b\n1,2"
                                        "dataset-name" "Clean"
                                        "load-dataset?" true})
          r4 (tools/validate-tool-call "code_write"
                                       {:lang "clojure"
                                        :path "/analysis/explore.clj"
                                        :code "(+ 1 2)"
                                        :open-tab? true})
          r5 (tools/validate-tool-call "plot_vega_lite"
                                       {"title" "Sales"
                                        "spec" {"mark" "bar" "encoding" {"x" {"field" "r"}}}
                                        "path" "/charts/sales.json"
                                        "send-to-portal?" true})
          r6 (tools/validate-tool-call "plot_vega_lite"
                                       {:title "Inline JSON Spec"
                                        :spec "{\"mark\": \"line\"}"})
          r7 (tools/validate-tool-call "malli_infer" {:path "/data/sales.csv" :save-to "/schemas/s.edn" :max-enum 15})
          r8 (tools/validate-tool-call "honeysql_compile" {:query-edn "{:select [:*] :from [:sales]}"})]
      (is (every? :valid? [r1 r2 r3 r4 r5 r6 r7 r8]))
      (is (= {:path "/data/sales.csv" :max-chars 500} (:args r2)))
      (is (true? (get-in r3 [:args :load-dataset?])))
      (is (= "bar" (get-in r5 [:args :spec :mark])))))

  (testing "validate-tool-call rejects invalid inputs with humanized Malli errors"
    (let [missing-path (tools/validate-tool-call "vfs_read" {})
          bad-int      (tools/validate-tool-call "vfs_read" {:path "/a.csv" :max-chars "500"})
          bad-lang     (tools/validate-tool-call "code_write" {:lang "javascript" :path "/a.js" :code "1"})
          bad-format   (tools/validate-tool-call "vfs_write_data" {:path "/a.xml" :format "xml" :content "<x/>"})
          bad-spec     (tools/validate-tool-call "plot_vega_lite" {:title "Bad" :spec 42})
          nil-args     (tools/validate-tool-call "honeysql_compile" nil)
          unknown      (tools/validate-tool-call "mystery_tool" {:x 1})]
      (is (every? (comp false? :valid?) [missing-path bad-int bad-lang bad-format bad-spec nil-args unknown]))
      (is (contains? (:error missing-path) :path))
      (is (contains? (:error bad-int) :max-chars))
      (is (contains? (:error bad-lang) :lang))
      (is (contains? (:error bad-format) :format))
      (is (contains? (:error bad-spec) :spec))
      (is (some? (:error nil-args)))
      (is (str/includes? (:error unknown) "Unknown tool")))))

(deftest recommended-paths-and-tools-prompt-test
  (testing "recommended-path-for-lang handles Clojure, Python, R, and slug cleanup"
    (is (= "/analysis/sales_summary.clj" (tools/recommended-path-for-lang "clojure" "sales_summary")))
    (is (= "/experiments/top_regions.py" (tools/recommended-path-for-lang "python" "top_regions")))
    (is (= "/scripts/quarterly_stats.R" (tools/recommended-path-for-lang "r" "quarterly_stats")))
    (is (= "/analysis/my_report.clj" (tools/recommended-path-for-lang :clojure "My Report.clj")))
    (is (= "/scripts/summary.R" (tools/recommended-path-for-lang :r "summary.R")))
    (is (= "/analysis/analysis.clj" (tools/recommended-path-for-lang "clojure" "   "))))

  (testing "render-tools-prompt describes all 7 tools concisely"
    (let [prompt (tools/render-tools-prompt)]
      (doseq [t tools/tool-list]
        (is (str/includes? prompt (:name t))))
      (is (str/includes? prompt "```tool_call"))
      (is (str/includes? prompt "clojure")))))

(deftest build-prompt-test
  (testing "build-prompt includes Clojure default preference, workspace files, truncation, history, and tool-results"
    (let [v0     (vfs/create-starter-vfs {:now 1700000000000})
          long-csv (apply str "id,val\n" (repeat 200 "row_marker,1234567890\n"))
          v1     (:ok (vfs/write-file v0 "/data/big.csv" long-csv {:now 1700000001000}))
          prompt (core/build-prompt
                  {:user-query      "Summarize /data/sales.csv and plot revenue."
                   :workspace-id    "ws-analysis"
                   :workspace-name  "Analysis"
                   :workspace-files (vfs/workspace-files v1)
                   :history         [{:role :user :content "Hi"}
                                     {:role :model :content "Hello!"}]
                   :tool-results    [{:id "call-1" :tool "vfs_list" :ok? true :result {:entries ["/data/sales.csv"]}}]
                   :max-file-chars  60})]
      (is (str/includes? prompt "Prefer \"clojure\""))
      (is (str/includes? prompt "vfs_write_data"))
      (is (str/includes? prompt "plot_vega_lite"))
      (is (str/includes? prompt "```tool_call"))
      (is (str/includes? prompt "Analysis (id: ws-analysis)"))
      (is (str/includes? prompt "/data/sales.csv"))
      (is (str/includes? prompt "/data/big.csv"))
      (is (str/includes? prompt "... [truncated, showing 60 of"))
      (is (str/includes? prompt "User: Hi"))
      (is (str/includes? prompt "Assistant: Hello!"))
      (is (str/includes? prompt "[Tool Result call-1 | vfs_list | OK]"))
      (is (str/includes? prompt "User: Summarize /data/sales.csv and plot revenue."))))

  (testing "build-prompt honors explicit preferred-lang python or r"
    (let [py-prompt (core/build-prompt {:user-query "Analyze" :preferred-lang "python"})
          r-prompt  (core/build-prompt {:user-query "Analyze" :preferred-lang "r"})]
      (is (str/includes? py-prompt "Prefer \"python\""))
      (is (str/includes? r-prompt "Prefer \"r\"")))))

(deftest parse-response-and-results-test
  (testing "Parses single and multiple tool_call blocks and strips fences from assistant-text"
    (let [raw    (str "First I will list files and read sales data.\n\n"
                      "```tool_call\n"
                      "{\"tool\": \"vfs_list\", \"args\": {\"path\": \"/data\"}}\n"
                      "```\n\n"
                      "Next I will read the CSV.\n\n"
                      "```tool_call\n"
                      "{\"tool\": \"vfs_read\", \"args\": {\"path\": \"/data/sales.csv\", \"max-chars\": 1000}}\n"
                      "```\n\n"
                      "All done.")
          parsed (core/parse-response raw)]
      (is (= [] (:parse-errors parsed)))
      (is (= 2 (count (:tool-calls parsed))))
      (is (= ["call-1" "call-2"] (mapv :id (:tool-calls parsed))))
      (is (= ["vfs_list" "vfs_read"] (mapv :tool (:tool-calls parsed))))
      (is (every? :valid? (:tool-calls parsed)))
      (is (= {:path "/data/sales.csv" :max-chars 1000}
             (get-in parsed [:tool-calls 1 :args])))
      (is (not (str/includes? (:assistant-text parsed) "```tool_call")))
      (is (str/includes? (:assistant-text parsed) "First I will list files"))
      (is (str/includes? (:assistant-text parsed) "All done."))))

  (testing "Falls back cleanly to ```json``` blocks containing tool+args, preserving regular code blocks"
    (let [raw    (str "Example data:\n"
                      "```json\n"
                      "{\"region\": \"North\", \"revenue\": 12400}\n"
                      "```\n\n"
                      "Running tool:\n"
                      "```json\n"
                      "{\"tool\": \"honeysql_compile\", \"args\": {\"query-edn\": \"{:select [:*] :from [:sales]}\"}}\n"
                      "```")
          parsed (core/parse-response raw)]
      (is (= [] (:parse-errors parsed)))
      (is (= 1 (count (:tool-calls parsed))))
      (is (= "honeysql_compile" (get-in parsed [:tool-calls 0 :tool])))
      (is (true? (get-in parsed [:tool-calls 0 :valid?])))
      ;; Regular json snippet remains in assistant-text while tool call json fence is stripped
      (is (str/includes? (:assistant-text parsed) "\"region\": \"North\""))
      (is (not (str/includes? (:assistant-text parsed) "honeysql_compile")))))

  (testing "Captures malformed JSON, unclosed blocks, and Malli validation errors safely"
    (let [raw    (str "Trying bad JSON:\n"
                      "```tool_call\n"
                      "{\"tool\": \"vfs_read\", \"args\": {broken\n"
                      "```\n\n"
                      "And invalid schema args:\n"
                      "```tool_call\n"
                      "{\"tool\": \"code_write\", \"args\": {\"lang\": \"perl\", \"path\": \"/a.pl\", \"code\": \"1\"}}\n"
                      "```\n\n"
                      "And unclosed:\n"
                      "```tool_call\n"
                      "{\"tool\": \"vfs_list\"}")
          parsed (core/parse-response raw)]
      (is (= 2 (count (:parse-errors parsed))))
      (is (= 1 (count (:tool-calls parsed))))
      (let [call (first (:tool-calls parsed))]
        (is (= "code_write" (:tool call)))
        (is (false? (:valid? call)))
        (is (contains? (:error call) :lang)))))

  (testing "format-tool-results-message formats OK and ERROR entries cleanly"
    (is (= "" (core/format-tool-results-message [])))
    (let [msg (core/format-tool-results-message
               [{:id "call-1" :tool "vfs_read" :ok? true :result "region,revenue\nNorth,12400"}
                {:id "call-2" :tool "code_write" :ok? false :error "Permission denied"}])]
      (is (str/includes? msg "[Tool Result call-1 | vfs_read | OK]"))
      (is (str/includes? msg "North,12400"))
      (is (str/includes? msg "[Tool Result call-2 | code_write | ERROR]"))
      (is (str/includes? msg "Permission denied")))))

(deftest simulate-response-test
  (testing "Default Clojure simulator emits 3 valid tool calls (vfs_write_data, code_write, plot_vega_lite)"
    (let [resp1  (core/simulate-response {:query "Analyze sales and build a dashboard chart"})
          resp2  (core/simulate-response {:query "Analyze sales and build a dashboard chart"})
          parsed (core/parse-response resp1)]
      ;; Deterministic
      (is (= resp1 resp2))
      (is (= [] (:parse-errors parsed)))
      (is (not (str/blank? (:assistant-text parsed))))
      (is (= 3 (count (:tool-calls parsed))))
      (is (every? :valid? (:tool-calls parsed)))
      (is (= ["vfs_write_data" "code_write" "plot_vega_lite"]
             (mapv :tool (:tool-calls parsed))))
      (let [[write-call code-call plot-call] (:tool-calls parsed)]
        (is (= "csv" (get-in write-call [:args :format])))
        (is (true? (get-in write-call [:args :load-dataset?])))
        (is (= "clojure" (get-in code-call [:args :lang])))
        (is (str/starts-with? (get-in code-call [:args :path]) "/analysis/"))
        (is (str/ends-with? (get-in code-call [:args :path]) ".clj"))
        (is (true? (get-in code-call [:args :open-tab?])))
        (is (str/starts-with? (get-in plot-call [:args :path]) "/charts/"))
        (is (true? (get-in plot-call [:args :send-to-portal?])))
        (is (= "bar" (get-in plot-call [:args :spec :mark :type])))
        (is (seq (get-in plot-call [:args :spec :data :values]))))))

  (testing "Simulator honors Python and R preferred-lang and inspects uploaded CSV in workspace"
    (let [v0       (vfs/create-starter-vfs {:now 1700000000000})
          csv-body "channel,spend,conversions\nSearch,4200,115\nSocial,2900,82\nEmail,1850,94\n"
          v1       (:ok (vfs/write-file v0 "/uploads/marketing.csv" csv-body {:now 1700000002000}))
          py-raw   (core/simulate-response {:query           "Show marketing spend trend over channels"
                                            :preferred-lang  "python"
                                            :workspace-files (vfs/workspace-files v1)})
          r-raw    (core/simulate-response {:query           "Summarize marketing.csv"
                                            :preferred-lang  "r"
                                            :workspace-files (vfs/workspace-files v1)})
          py-parsed (core/parse-response py-raw)
          r-parsed  (core/parse-response r-raw)]
      (is (= [] (:parse-errors py-parsed)))
      (is (= [] (:parse-errors r-parsed)))
      (is (every? :valid? (:tool-calls py-parsed)))
      (is (every? :valid? (:tool-calls r-parsed)))
      (let [[w-call c-call p-call] (:tool-calls py-parsed)]
        (is (str/includes? (get-in w-call [:args :content]) "Search"))
        (is (str/includes? (get-in w-call [:args :content]) "4200"))
        (is (= "python" (get-in c-call [:args :lang])))
        (is (str/starts-with? (get-in c-call [:args :path]) "/experiments/"))
        (is (str/ends-with? (get-in c-call [:args :path]) ".py"))
        (is (str/includes? (get-in c-call [:args :code]) "pandas"))
        (is (= "line" (get-in p-call [:args :spec :mark :type])))
        (is (= "channel" (get-in p-call [:args :spec :encoding :x :field])))
        (is (= "spend" (get-in p-call [:args :spec :encoding :y :field]))))
      (let [r-code-call (second (:tool-calls r-parsed))]
        (is (= "r" (get-in r-code-call [:args :lang])))
        (is (str/starts-with? (get-in r-code-call [:args :path]) "/scripts/"))
        (is (str/ends-with? (get-in r-code-call [:args :path]) ".R"))
        (is (str/includes? (get-in r-code-call [:args :code]) "data.frame")))))

  (testing "Simulator also inspects JSON and EDN workspace files cleanly"
    (let [json-files [{:path "/data/team_scores.json"
                       :content "[{\"team\":\"Core\",\"score\":88},{\"team\":\"Data\",\"score\":95}]"}]
          edn-files  [{:path "/data/sprint.edn"
                       :content "[{:squad \"Alpha\" :points 34} {:squad \"Beta\" :points 41}]"}]
          j-parsed   (core/parse-response (core/simulate-response {:workspace-files json-files}))
          e-parsed   (core/parse-response (core/simulate-response {:workspace-files edn-files}))]
      (is (every? :valid? (:tool-calls j-parsed)))
      (is (every? :valid? (:tool-calls e-parsed)))
      (is (= "team" (get-in j-parsed [:tool-calls 2 :args :spec :encoding :x :field])))
      (is (= "score" (get-in j-parsed [:tool-calls 2 :args :spec :encoding :y :field])))
      (is (= "squad" (get-in e-parsed [:tool-calls 2 :args :spec :encoding :x :field])))
      (is (= "points" (get-in e-parsed [:tool-calls 2 :args :spec :encoding :y :field]))))))
