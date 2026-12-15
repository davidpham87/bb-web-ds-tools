(ns bb-web-ds-tools.llm.core
  "Pure, cross-platform Gemma 4 presets, prompt builder, fenced tool-call
   parser, tool-result formatter, and delegating offline/CI simulator."
  (:require [bb-web-ds-tools.llm.simulator :as simulator]
            [bb-web-ds-tools.llm.tools :as tools]
            [clojure.string :as str]
            #?(:clj [cheshire.core :as json])))

;; ---------------------------------------------------------------------------
;; Cross-Platform JSON Helpers
;; ---------------------------------------------------------------------------

(defn parse-json-safe
  "Safely parses JSON string `s` into keywordized Clojure data.
   Returns `{:ok data}` or `{:error message}`."
  [s]
  (if (or (not (string? s)) (str/blank? s))
    {:error "Empty JSON input."}
    (try
      (let [parsed #?(:cljs (js->clj (js/JSON.parse s) :keywordize-keys true)
                      :clj  (json/parse-string s true))]
        {:ok parsed})
      (catch #?(:cljs :default :clj Exception) e
        {:error (or (ex-message e) (str e))}))))

(defn generate-json
  "Serializes Clojure data to pretty-printed JSON."
  [data]
  #?(:cljs (js/JSON.stringify (clj->js data) nil 2)
     :clj  (json/generate-string data {:pretty true})))

(defn generate-json-compact
  "Serializes Clojure data to compact single-line JSON."
  [data]
  #?(:cljs (js/JSON.stringify (clj->js data))
     :clj  (json/generate-string data)))

;; ---------------------------------------------------------------------------
;; Gemma 4 & Compatible Model Presets
;; ---------------------------------------------------------------------------

(defn infer-model-format
  "Infers the MediaPipe / LiteRT model artifact format keyword from a URL or path."
  [url-or-path]
  (if (or (not (string? url-or-path)) (str/blank? url-or-path))
    :unknown
    (let [clean (-> url-or-path
                    str/trim
                    (str/split #"[?#]")
                    first
                    str/lower-case)]
      (cond
        (str/ends-with? clean ".task")     :task
        (str/ends-with? clean ".litertlm") :litertlm
        (str/ends-with? clean ".bin")      :bin
        (str/ends-with? clean ".tflite")   :tflite
        :else :unknown))))

(def model-presets
  "Curated Gemma 4 and Gemma 3 MediaPipe `.task` / `.litertlm` presets."
  [{:id              :gemma-4-e2b-web
    :label           "Gemma 4 E2B IT (Web .task)"
    :url             "https://huggingface.co/litert-community/gemma-4-E2B-it-litert-lm/resolve/main/gemma-4-E2B-it-web.task"
    :size-mb         1900
    :format          :task
    :family          :gemma-4
    :recommended?    true
    :supports-webgpu? true
    :description     "Recommended default for browser MediaPipe GenAI WebGPU (~1.9 GB)."}

   {:id              :gemma-4-e4b-web
    :label           "Gemma 4 E4B IT (Web .task)"
    :url             "https://huggingface.co/litert-community/gemma-4-E4B-it-litert-lm/resolve/main/gemma-4-E4B-it-web.task"
    :size-mb         2800
    :format          :task
    :family          :gemma-4
    :recommended?    false
    :supports-webgpu? true
    :description     "Higher-capacity Gemma 4 E4B Web .task bundle (~2.8 GB) for larger GPU budgets."}

   {:id              :gemma-4-e2b-litertlm
    :label           "Gemma 4 E2B IT (.litertlm)"
    :url             "https://huggingface.co/litert-community/gemma-4-E2B-it-litert-lm/resolve/main/gemma-4-E2B-it.litertlm"
    :size-mb         2500
    :format          :litertlm
    :family          :gemma-4
    :recommended?    false
    :supports-webgpu? false
    :description     "LiteRT-LM archive (~2.5 GB); browser MediaPipe GenAI primarily targets .task web bundles."}

   {:id              :gemma3-1b-web
    :label           "Gemma 3 1B IT (Web int4 .task)"
    :url             "https://huggingface.co/litert-community/Gemma3-1B-IT/resolve/main/gemma3-1b-it-int4-web.task"
    :size-mb         550
    :format          :task
    :family          :gemma-3
    :recommended?    false
    :supports-webgpu? true
    :description     "Lightweight int4 Gemma 3 1B Web .task bundle (~550 MB) for constrained devices."}])

(def preset-by-id
  "Lookup map from preset `:id` keyword to preset definition map."
  (into {} (map (juxt :id identity)) model-presets))

;; ---------------------------------------------------------------------------
;; Workspace File Normalization & Context Formatting
;; ---------------------------------------------------------------------------

(defn- normalize-lang [lang]
  (let [s (some-> (cond
                    (keyword? lang) (name lang)
                    (string? lang) lang
                    :else nil)
                  str/trim
                  str/lower-case)]
    (if (#{"clojure" "python" "r"} s)
      s
      "clojure")))

(defn- normalize-file-entry [entry]
  (when (and (map? entry) (not= :dir (:file/kind entry)))
    (let [path    (or (:file/path entry) (:path entry) (get entry "path") (:name entry))
          content (or (:file/content entry) (:content entry) (get entry "content") "")
          fmt     (some-> (or (:file/format entry) (:format entry) (get entry "format"))
                          name
                          str/lower-case)
          updated (or (:file/updated-at entry) (:updated-at entry))
          rev     (or (:file/rev entry) (:rev entry))]
      (when (and (string? path) (not (str/blank? path)))
        (cond-> {:file/path    path
                 :file/content (if (string? content) content (pr-str content))}
          fmt             (assoc :file/format fmt)
          (some? updated) (assoc :file/updated-at updated)
          (some? rev)     (assoc :file/rev rev))))))

(defn- normalize-workspace-files [workspace-files]
  (let [entries (cond
                  (nil? workspace-files) []
                  (map? workspace-files)
                  (keep (fn [[k v]]
                          (cond
                            (map? v) (normalize-file-entry
                                      (if (or (:file/path v) (:path v))
                                        v
                                        (assoc v :file/path (str k))))
                            (string? v) {:file/path (str k) :file/content v}
                            :else nil))
                        workspace-files)
                  (sequential? workspace-files)
                  (keep normalize-file-entry workspace-files)
                  :else [])]
    (vec (sort-by :file/path entries))))

(defn- truncate-content [content max-chars]
  (let [limit (if (and (integer? max-chars) (pos? max-chars)) max-chars 1200)
        total (count (or content ""))]
    (if (> total limit)
      (str (subs content 0 limit) "\n... [truncated, showing " limit " of " total " chars]")
      (or content ""))))

;; ---------------------------------------------------------------------------
;; Tool Results Formatting & Prompt Builder
;; ---------------------------------------------------------------------------

(defn format-tool-results-message
  "Formats executed tool results into a clean summary string for follow-up generation."
  [results]
  (if (empty? results)
    ""
    (->> results
         (map-indexed
          (fn [idx res]
            (let [call-id (or (:id res) (:call-id res) (str "call-" (inc idx)))
                  tool    (or (:tool res) (:tool-name res) "unknown")
                  err     (:error res)
                  ok?     (if (contains? res :ok?)
                            (boolean (:ok? res))
                            (and (not= false (:valid? res))
                                 (not= false (:success res))
                                 (nil? err)))
                  status  (if ok? "OK" "ERROR")
                  payload (if ok?
                            (or (:result res) (:output res) (:data res) "Completed.")
                            (or err "Execution failed."))
                  body    (cond
                            (string? payload) payload
                            (map? payload) (generate-json payload)
                            (coll? payload) (pr-str payload)
                            :else (str payload))
                  clipped (truncate-content body 2000)]
              (str "[Tool Result " call-id " | " tool " | " status "]\n" clipped))))
         (str/join "\n\n"))))

(defn- format-history-turn [turn]
  (let [role    (or (:role turn) (get turn "role") :user)
        role-kw (if (keyword? role) role (keyword (str/lower-case (str role))))
        label   (case role-kw
                  (:model :assistant) "Assistant"
                  :system "System"
                  :tool "Tool"
                  "User")
        content (or (:content turn) (:text turn) (get turn "content") (get turn "text") "")]
    (when-not (str/blank? content)
      (str label ": " content))))

(defn build-prompt
  "Builds a concise, Gemma 4-friendly prompt incorporating tool schemas,
   preferred language guidance, active Workspace VFS context & truncated file
   snippets, prior turns, and optional executed tool results."
  [{:keys [user-query preferred-lang workspace-id workspace-name workspace-files
           history tool-results max-file-chars]
    :or   {max-file-chars 1200}}]
  (let [lang       (normalize-lang preferred-lang)
        files      (normalize-workspace-files workspace-files)
        ws-header  (cond
                     (and workspace-name workspace-id)
                     (str "Active Workspace: " workspace-name " (id: " workspace-id ")")
                     workspace-name
                     (str "Active Workspace: " workspace-name)
                     workspace-id
                     (str "Active Workspace ID: " workspace-id)
                     :else
                     "Active Workspace: Default")
        lang-rule  (if (= "clojure" lang)
                     "Prefer \"clojure\" (`lang`: \"clojure\") for `code_write` unless the user specifically asks for Python or R."
                     (str "Prefer \"" lang "\" (`lang`: \"" lang "\") for `code_write` as requested (Clojure is otherwise the default)."))
        sys-block  (str/join
                    "\n"
                    ["You are the bb-web-ds-tools data-science workbench assistant."
                     "Follow these workbench rules:"
                     (str "1. " lang-rule)
                     "2. Store cleaned or derived tabular datasets via `vfs_write_data` (setting `load-dataset?`: true when appropriate)."
                     "3. Build dashboard charts via `plot_vega_lite` with a valid Vega-Lite v5 spec (`$schema`, `mark`, `encoding`, `data.values` or `data-path`) so plots render in Dashboard Plots and Portal."
                     "4. Emit every tool invocation inside fenced ```tool_call\\n{\"tool\": \"...\", \"args\": {...}}\\n``` blocks."
                     ""
                     (tools/render-tools-prompt {:preferred-lang lang})])
        files-text (if (seq files)
                     (->> files
                          (map (fn [{:file/keys [path content format]}]
                                 (str "File: " path
                                      (when format (str " (" format ")"))
                                      "\n```\n"
                                      (truncate-content content max-file-chars)
                                      "\n```")))
                          (str/join "\n\n"))
                     "(no files attached in workspace)")
        hist-text  (when (seq history)
                     (->> history
                          (keep format-history-turn)
                          (str/join "\n\n")))
        res-text   (when (seq tool-results)
                     (format-tool-results-message tool-results))]
    (str/join
     "\n\n"
     (cond-> [sys-block
              (str ws-header "\n\nWorkspace Files:\n" files-text)]
       (not (str/blank? hist-text))
       (conj (str "Conversation History:\n" hist-text))

       (not (str/blank? res-text))
       (conj (str "Tool Execution Results:\n" res-text))

       (not (str/blank? user-query))
       (conj (str "User: " user-query))

       true
       (conj "Assistant:")))))

;; ---------------------------------------------------------------------------
;; Fenced Tool-Call Parser
;; ---------------------------------------------------------------------------

(defn- line-start? [s idx]
  (or (zero? idx)
      (= \newline (nth s (dec idx)))
      (= \return (nth s (dec idx)))))

(defn- find-closing-fence
  "Finds the closing ``` fence for a code block starting at `content-start`."
  [s content-start inline-rest]
  (if-let [same-line-close (when (not (str/blank? inline-rest))
                             (str/index-of s "```" content-start))]
    ;; Only treat same-line closing fence if it appears before the next newline
    (let [next-nl (or (str/index-of s "\n" content-start) (count s))]
      (if (< same-line-close next-nl)
        {:body-end  same-line-close
         :block-end (+ same-line-close 3)}
        (recur s next-nl nil)))
    ;; Multi-line block: prefer a closing ``` at line start, falling back to next ```
    (let [n (count s)]
      (loop [pos content-start]
        (if-let [idx (str/index-of s "```" pos)]
          (let [line-begin (loop [i idx]
                             (if (or (zero? i)
                                     (= \newline (nth s (dec i)))
                                     (= \return (nth s (dec i))))
                               i
                               (if (#{\space \tab} (nth s (dec i)))
                                 (recur (dec i))
                                 -1)))]
            (if (>= line-begin 0)
              (let [after (+ idx 3)
                    eol   (or (str/index-of s "\n" after) n)
                    tail  (subs s after eol)]
                (if (str/blank? tail)
                  {:body-end  line-begin
                   :block-end (min n (if (< eol n) (inc eol) eol))}
                  (recur (+ idx 3))))
              (recur (+ idx 3))))
          ;; Fallback: if someone ended JSON with ``` without a preceding newline
          (when-let [fallback (str/index-of s "```" content-start)]
            {:body-end  fallback
             :block-end (+ fallback 3)}))))))

(defn- evaluate-tool-payload [parsed call-idx]
  (let [tool-name (:tool parsed)]
    (if-not (string? tool-name)
      {:error "Tool call JSON object must include a string \"tool\" field."}
      (let [raw-args   (if (contains? parsed :args) (:args parsed) {})
            validation (tools/validate-tool-call tool-name raw-args)
            call-id    (str "call-" call-idx)]
        (if (:valid? validation)
          {:call {:id     call-id
                  :tool   (:name (:tool validation))
                  :args   (:args validation)
                  :valid? true}}
          {:call {:id     call-id
                  :tool   (:tool-name validation)
                  :args   (if (map? raw-args)
                            (tools/normalize-args (:schema (tools/get-tool tool-name)) raw-args)
                            raw-args)
                  :valid? false
                  :error  (:error validation)}})))))

(defn- clean-assistant-text [chunks]
  (-> (apply str chunks)
      (str/replace #"\r\n" "\n")
      (str/replace #"\n{3,}" "\n\n")
      str/trim))

(defn parse-response
  "Parses fenced ```tool_call``` blocks (with clean fallback to ```json``` blocks
   containing both \"tool\" and \"args\") from `raw-text`.
   Returns `{:assistant-text ... :tool-calls [...] :parse-errors [...]}`."
  [raw-text]
  (if (or (not (string? raw-text)) (str/blank? raw-text))
    {:assistant-text ""
     :tool-calls     []
     :parse-errors   []}
    (let [n (count raw-text)]
      (loop [cursor       (long 0)
             prose-chunks []
             tool-calls   []
             parse-errors []]
        (if (>= cursor n)
          {:assistant-text (clean-assistant-text prose-chunks)
           :tool-calls     tool-calls
           :parse-errors   parse-errors}
          (if-let [fence-start (str/index-of raw-text "```" cursor)]
            (let [fence-idx    (long fence-start)
                  next-nl      (long (or (str/index-of raw-text "\n" fence-idx) n))
                  header-raw   (subs raw-text (+ fence-idx 3) next-nl)
                  header       (str/trim (str/replace header-raw #"\r$" ""))
                  parts        (when-not (str/blank? header)
                                 (str/split header #"\s+" 2))
                  tag          (some-> (first parts) str/lower-case)
                  inline-rest  (second parts)
                  content-from (if (not (str/blank? inline-rest))
                                 (+ fence-idx 3 (long (or (str/index-of header-raw inline-rest) 0)))
                                 (min n (inc next-nl)))
                  tool-fence?  (contains? #{"tool_call" "tool-call"} tag)
                  json-fence?  (= "json" tag)
                  at-boundary? (or (line-start? raw-text fence-idx) tool-fence?)]
              (if-not at-boundary?
                (recur (+ fence-idx 3)
                       (conj prose-chunks (subs raw-text cursor (+ fence-idx 3)))
                       tool-calls
                       parse-errors)
                (if-let [{:keys [body-end block-end]} (find-closing-fence raw-text content-from inline-rest)]
                  (let [body        (str/trim (subs raw-text content-from body-end))
                        next-cursor (long block-end)]
                    (cond
                      tool-fence?
                      (let [parsed-res (parse-json-safe body)]
                        (if-let [err (:error parsed-res)]
                          (recur next-cursor
                                 (conj prose-chunks (subs raw-text cursor fence-idx))
                                 tool-calls
                                 (conj parse-errors (str "Invalid JSON in tool_call block: " err)))
                          (let [{:keys [call error]} (evaluate-tool-payload (:ok parsed-res) (inc (count tool-calls)))]
                            (if error
                              (recur next-cursor
                                     (conj prose-chunks (subs raw-text cursor fence-idx))
                                     tool-calls
                                     (conj parse-errors error))
                              (recur next-cursor
                                     (conj prose-chunks (subs raw-text cursor fence-idx))
                                     (conj tool-calls call)
                                     parse-errors)))))

                      json-fence?
                      (let [parsed-res (parse-json-safe body)]
                        (if-let [parsed (:ok parsed-res)]
                          (if (and (map? parsed)
                                   (string? (:tool parsed))
                                   (contains? parsed :args))
                            (let [{:keys [call]} (evaluate-tool-payload parsed (inc (count tool-calls)))]
                              (recur next-cursor
                                     (conj prose-chunks (subs raw-text cursor fence-idx))
                                     (conj tool-calls call)
                                     parse-errors))
                            ;; Regular JSON snippet in prose; keep untouched
                            (recur next-cursor
                                   (conj prose-chunks (subs raw-text cursor next-cursor))
                                   tool-calls
                                   parse-errors))
                          ;; Broken JSON only treated as tool parse error if it looks like a tool call
                          (if (re-find #"\"tool\"\s*:" body)
                            (recur next-cursor
                                   (conj prose-chunks (subs raw-text cursor fence-idx))
                                   tool-calls
                                   (conj parse-errors (str "Invalid JSON in json tool_call block: " (:error parsed-res))))
                            (recur next-cursor
                                   (conj prose-chunks (subs raw-text cursor next-cursor))
                                   tool-calls
                                   parse-errors))))

                      :else
                      (recur next-cursor
                             (conj prose-chunks (subs raw-text cursor next-cursor))
                             tool-calls
                             parse-errors)))
                  ;; Unclosed fence
                  (if tool-fence?
                    {:assistant-text (clean-assistant-text (conj prose-chunks (subs raw-text cursor fence-idx)))
                     :tool-calls     tool-calls
                     :parse-errors   (conj parse-errors "Unclosed tool_call block.")}
                    {:assistant-text (clean-assistant-text (conj prose-chunks (subs raw-text cursor)))
                     :tool-calls     tool-calls
                     :parse-errors   parse-errors}))))
            {:assistant-text (clean-assistant-text (conj prose-chunks (subs raw-text cursor)))
             :tool-calls     tool-calls
             :parse-errors   parse-errors}))))))

;; ---------------------------------------------------------------------------
;; Offline Simulator (delegated to bb-web-ds-tools.llm.simulator)
;; ---------------------------------------------------------------------------

(defn simulate-response
  "Deterministic offline/CI simulator; delegates to `bb-web-ds-tools.llm.simulator/simulate-response`."
  [opts]
  (simulator/simulate-response opts))
