(ns bb-web-ds-tools.llm.core
  "Pure, cross-platform Gemma 4 presets, prompt builder, fenced tool-call
   parser, tool-result formatter, and deterministic offline/CI simulator."
  (:require [bb-web-ds-tools.llm.tools :as tools]
            [clojure.edn :as edn]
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
          fmt     (or (:file/format entry) (:format entry) (get entry "format"))]
      (when (and (string? path) (not (str/blank? path)))
        {:path       path
         :content    (if (string? content) content (pr-str content))
         :format     (some-> fmt name str/lower-case)
         :updated-at (or (:file/updated-at entry) (:updated-at entry) 0)
         :rev        (or (:file/rev entry) (:rev entry) 1)}))))

(defn- normalize-workspace-files [workspace-files]
  (let [entries (cond
                  (nil? workspace-files) []
                  (map? workspace-files)
                  (keep (fn [[k v]]
                          (cond
                            (map? v) (normalize-file-entry (if (or (:file/path v) (:path v))
                                                             v
                                                             (assoc v :path (str k))))
                            (string? v) {:path (str k) :content v :format nil :updated-at 0 :rev 1}
                            :else nil))
                        workspace-files)
                  (sequential? workspace-files)
                  (keep normalize-file-entry workspace-files)
                  :else [])]
    (vec (sort-by :path entries))))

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
                          (map (fn [{:keys [path content format]}]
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
                  :valid? true
                  :error  nil}}
          {:call {:id     call-id
                  :tool   (:tool-name validation)
                  :args   (if (map? raw-args) (tools/normalize-args raw-args) raw-args)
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
;; Pure CSV / JSON / EDN Inspection & Deterministic Simulator
;; ---------------------------------------------------------------------------

(def ^:private sample-sales-rows
  [{"region" "North" "quarter" "Q1" "revenue" 12400 "units" 42}
   {"region" "South" "quarter" "Q1" "revenue" 9800  "units" 31}
   {"region" "West"  "quarter" "Q1" "revenue" 11600 "units" 39}
   {"region" "North" "quarter" "Q2" "revenue" 15100 "units" 53}
   {"region" "South" "quarter" "Q2" "revenue" 11200 "units" 38}
   {"region" "West"  "quarter" "Q2" "revenue" 13900 "units" 47}])

(defn- coerce-scalar [s]
  (if-not (string? s)
    s
    (let [trimmed (str/trim s)]
      (cond
        (re-matches #"^-?\d+$" trimmed)
        #?(:clj (Long/parseLong trimmed) :cljs (js/parseInt trimmed 10))

        (re-matches #"^-?\d+\.\d+$" trimmed)
        #?(:clj (Double/parseDouble trimmed) :cljs (js/parseFloat trimmed))

        :else trimmed))))

(defn- split-delimited-line [line delim]
  (let [n (count line)]
    (loop [i     0
           in-q? false
           cur   []
           acc   []]
      (if (>= i n)
        (conj acc (apply str cur))
        (let [ch (nth line i)]
          (cond
            (and in-q? (= ch \"))
            (if (and (< (inc i) n) (= (nth line (inc i)) \"))
              (recur (+ i 2) true (conj cur \") acc)
              (recur (inc i) false cur acc))

            (= ch \")
            (recur (inc i) true cur acc)

            (and (not in-q?) (= ch delim))
            (recur (inc i) false [] (conj acc (apply str cur)))

            :else
            (recur (inc i) in-q? (conj cur ch) acc)))))))

(defn- parse-delimited-rows [text delim]
  (let [lines (->> (str/split (or text "") #"\r?\n")
                   (remove str/blank?)
                   vec)]
    (when (>= (count lines) 2)
      (let [headers (mapv (comp str/trim str) (split-delimited-line (first lines) delim))
            rows    (->> (rest lines)
                         (take 50)
                         (mapv (fn [ln]
                                 (let [cells (split-delimited-line ln delim)]
                                   (into {}
                                         (map-indexed (fn [idx h]
                                                        [h (coerce-scalar (nth cells idx ""))]))
                                         headers)))))]
        (when (and (seq headers) (seq rows))
          {:columns headers :rows rows})))))

(defn- columnar->rows [col-map]
  (let [cols (mapv name (keys col-map))
        vecs (mapv vec (vals col-map))
        cnt  (reduce max 0 (map count vecs))]
    (when (and (seq cols) (pos? cnt))
      {:columns cols
       :rows    (mapv (fn [i]
                        (into {}
                              (map-indexed (fn [ci c]
                                             [c (coerce-scalar (nth (nth vecs ci) i nil))]))
                              cols))
                      (range (min cnt 50)))})))

(defn- stringify-row-keys [row]
  (into {} (map (fn [[k v]] [(if (keyword? k) (name k) (str k)) v])) row))

(defn- parse-tabular-file [{:keys [path content format]}]
  (let [lower-path (str/lower-case path)
        fmt        (or format
                       (cond
                         (str/ends-with? lower-path ".csv") "csv"
                         (str/ends-with? lower-path ".tsv") "tsv"
                         (str/ends-with? lower-path ".json") "json"
                         (str/ends-with? lower-path ".edn") "edn"
                         :else nil))]
    (case fmt
      "csv" (parse-delimited-rows content \,)
      "tsv" (parse-delimited-rows content \tab)
      "json"
      (let [{:keys [ok]} (parse-json-safe content)]
        (cond
          (and (sequential? ok) (map? (first ok)))
          (let [rows (mapv stringify-row-keys (take 50 ok))]
            {:columns (vec (keys (first rows))) :rows rows})
          (and (map? ok) (every? sequential? (vals ok)))
          (columnar->rows ok)
          :else nil))
      "edn"
      (try
        (let [data (edn/read-string content)]
          (cond
            (and (sequential? data) (map? (first data)))
            (let [rows (mapv stringify-row-keys (take 50 data))]
              {:columns (vec (keys (first rows))) :rows rows})
            (and (map? data) (every? sequential? (vals data)))
            (columnar->rows data)
            :else nil))
        (catch #?(:cljs :default :clj Exception) _ nil))
      nil)))

(defn- data-file-candidate? [{:keys [path]}]
  (let [lp (str/lower-case path)]
    (and (or (str/ends-with? lp ".csv")
             (str/ends-with? lp ".tsv")
             (str/ends-with? lp ".json")
             (str/ends-with? lp ".edn"))
         (not (str/starts-with? lp "/schemas/"))
         (not (str/starts-with? lp "/queries/"))
         (not (str/starts-with? lp "/charts/")))))

(defn- pick-workspace-dataset [query workspace-files]
  (let [files      (normalize-workspace-files workspace-files)
        q-lower    (str/lower-case (or query ""))
        candidates (filter data-file-candidate? files)
        ;; Prefer file explicitly referenced in query, else non-default uploaded file, else /data/sales.csv
        ordered    (sort-by (fn [{:keys [path]}]
                              [(if (and (not (str/blank? q-lower))
                                        (or (str/includes? q-lower (str/lower-case path))
                                            (str/includes? q-lower (str/lower-case (last (str/split path #"/"))))))
                                 0 1)
                               (if (not= path "/data/sales.csv") 0 1)
                               path])
                            candidates)]
    (or (some (fn [f]
                (when-let [parsed (parse-tabular-file f)]
                  (assoc parsed :source-path (:path f))))
              ordered)
        {:source-path nil
         :columns     ["region" "quarter" "revenue" "units"]
         :rows        sample-sales-rows})))

(defn- numeric-column? [rows col]
  (let [vals (->> rows (map #(get % col)) (remove #(or (nil? %) (= "" %))))]
    (and (seq vals) (every? number? vals))))

(defn- pick-chart-fields [columns rows]
  (let [num-cols   (filterv #(numeric-column? rows %) columns)
        cat-cols   (filterv #(not (numeric-column? rows %)) columns)
        preferred-y (some #(when (some #{(str/lower-case %)}
                                       ["revenue" "sales" "amount" "total" "value" "count" "units" "score" "price"])
                             %)
                          num-cols)
        y-field    (or preferred-y (first num-cols))
        x-field    (or (first cat-cols) (first columns))
        color-col  (second cat-cols)]
    {:x-field     x-field
     :y-field     y-field
     :color-field color-col
     :rows        (if y-field
                    rows
                    (mapv #(assoc % "count" 1) rows))
     :y-label     (or y-field "count")}))

(defn- aggregate-summary [rows x-field y-field]
  (let [ordered-keys (reduce (fn [acc r]
                               (let [k (str (get r x-field "All"))]
                                 (if (some #{k} acc) acc (conj acc k))))
                             []
                             rows)
        grouped      (group-by #(str (get % x-field "All")) rows)]
    (mapv (fn [k]
            (let [grp   (get grouped k)
                  total (reduce + 0 (map #(let [v (get % y-field 0)]
                                            (if (number? v) v 0))
                                         grp))]
              {:group k
               :total total
               :count (count grp)}))
          ordered-keys)))

(defn- csv-cell [v]
  (let [s (str v)]
    (if (or (str/includes? s ",") (str/includes? s "\"") (str/includes? s "\n"))
      (str "\"" (str/replace s "\"" "\"\"") "\"")
      s)))

(defn- summary->csv [x-field y-field summary]
  (let [y-col  (str "total_" (str/replace (str/lower-case y-field) #"[^a-z0-9]+" "_"))
        header (str (csv-cell x-field) "," y-col ",rows")
        lines  (map (fn [{:keys [group total count]}]
                      (str (csv-cell group) "," total "," count))
                    summary)]
    (str/join "\n" (cons header lines))))

(defn- derive-slug [source-path x-field y-field]
  (let [base (if source-path
               (-> source-path
                   (str/split #"/")
                   last
                   (str/replace #"\.[^.]+$" ""))
               (str y-field "_by_" x-field))
        cleaned (-> base
                    str/lower-case
                    (str/replace #"[^a-z0-9_-]+" "_")
                    (str/replace #"^_+|_+$" ""))]
    (if (str/blank? cleaned) "metrics_analysis" cleaned)))

(defn- format-clojure-code [source-path x-field y-field chart-rows]
  (let [sample (vec (take 12 chart-rows))]
    (str ";; Demo analysis script" (when source-path (str " for " source-path)) "\n"
         "(let [rows " (pr-str sample) "\n"
         "      grouped (reduce (fn [acc row]\n"
         "                        (update acc (get row " (pr-str x-field) ") (fnil + 0) (get row " (pr-str y-field) " 0)))\n"
         "                      {}\n"
         "                      rows)\n"
         "      grand-total (reduce + 0 (vals grouped))]\n"
         "  {:group-by " (pr-str x-field) "\n"
         "   :metric " (pr-str y-field) "\n"
         "   :totals grouped\n"
         "   :grand-total grand-total\n"
         "   :row-count (count rows)})\n")))

(defn- format-python-code [source-path x-field y-field chart-rows]
  (let [json-rows (generate-json-compact (vec (take 12 chart-rows)))]
    (str "# Demo Python analysis" (when source-path (str " for " source-path)) "\n"
         "import json\n"
         "import pandas as pd\n\n"
         "rows = json.loads(" (pr-str json-rows) ")\n"
         "df = pd.DataFrame(rows)\n"
         "summary = df.groupby(" (pr-str x-field) ", as_index=False)[" (pr-str y-field) "].sum()\n"
         "print(summary.to_string(index=False))\n"
         "summary\n")))

(defn- format-r-code [source-path x-field y-field summary]
  (let [groups (str/join ", " (map #(pr-str (:group %)) summary))
        totals (str/join ", " (map :total summary))]
    (str "# Demo R analysis" (when source-path (str " for " source-path)) "\n"
         "df <- data.frame(\n"
         "  " (str/replace x-field #"[^a-zA-Z0-9_.]" "_") " = c(" groups "),\n"
         "  " (str/replace y-field #"[^a-zA-Z0-9_.]" "_") " = c(" totals ")\n"
         ")\n"
         "print(df)\n"
         "cat(\"Grand total:\", sum(df[[2]]), \"\\n\")\n")))

(defn- format-tool-call-block [tool-name args]
  (str "```tool_call\n"
       (generate-json {:tool tool-name :args args})
       "\n```"))

(defn simulate-response
  "Deterministic offline/CI simulator that inspects uploaded CSV/JSON/EDN
   workspace files (or falls back to sample sales metrics) and emits realistic
   prose plus valid ```tool_call``` blocks for:
   1) `vfs_write_data` (summary CSV + Dataset registration)
   2) `code_write` in the requested `preferred-lang` (default \"clojure\")
   3) `plot_vega_lite` with a complete Vega-Lite v5 spec & inline values."
  [{:keys [query preferred-lang workspace-files]}]
  (let [lang       (normalize-lang preferred-lang)
        {:keys [source-path columns rows]} (pick-workspace-dataset query workspace-files)
        {:keys [x-field y-label color-field rows]} (pick-chart-fields columns rows)
        summary    (aggregate-summary rows x-field y-label)
        slug       (derive-slug source-path x-field y-label)
        data-path  (str "/data/" slug "_summary.csv")
        code-path  (tools/recommended-path-for-lang lang slug)
        chart-path (str "/charts/" slug "_chart.json")
        csv-out    (summary->csv x-field y-label summary)
        ds-name    (str (str/capitalize (str/replace slug #"[_-]+" " ")) " Summary")
        chart-title (str (str/capitalize y-label) " by " (str/capitalize x-field))
        q-lower    (str/lower-case (or query ""))
        line?      (boolean (or (re-find #"\b(line|trend|over time|timeseries|timeline)\b" q-lower)
                                (re-find #"(date|month|quarter|year|week|day)" (str/lower-case x-field))))
        vega-spec  {:$schema  "https://vega.github.io/schema/vega-lite/v5.json"
                    :title    chart-title
                    :width    "container"
                    :height   300
                    :data     {:values (vec (take 50 rows))}
                    :mark     (if line?
                                {:type "line" :point true :tooltip true}
                                {:type "bar" :tooltip true :cornerRadiusTopLeft 4 :cornerRadiusTopRight 4})
                    :encoding (cond-> {:x {:field x-field
                                           :type  "nominal"
                                           :axis  {:labelAngle 0}
                                           :title (str/capitalize x-field)}
                                       :y {:field     y-label
                                           :type      "quantitative"
                                           :aggregate "sum"
                                           :title     (str/capitalize y-label)}}
                                color-field
                                (assoc :color {:field color-field
                                               :type  "nominal"}))}
        code-body  (case lang
                     "python" (format-python-code source-path x-field y-label rows)
                     "r"      (format-r-code source-path x-field y-label summary)
                     (format-clojure-code source-path x-field y-label rows))
        prose-intro (if source-path
                      (str "Inspected `" source-path "` (" (count rows) " rows, columns: "
                           (str/join ", " columns) "). ")
                      (str "No tabular workspace file was found, so I used the built-in sample sales dataset ("
                           (count rows) " rows). "))
        prose      (str prose-intro
                        "I saved the aggregated summary to `" data-path "`, wrote a `" lang
                        "` analysis script at `" code-path "`, and built a Vega-Lite v5 `"
                        (if line? "line" "bar") "` chart (`" chart-title "`) for Dashboard Plots & Portal.")]
    (str/join
     "\n\n"
     [prose
      (format-tool-call-block
       "vfs_write_data"
       {:path          data-path
        :format        "csv"
        :content       csv-out
        :dataset-name  ds-name
        :load-dataset? true})
      (format-tool-call-block
       "code_write"
       {:lang      lang
        :path      code-path
        :code      code-body
        :open-tab? true})
      (format-tool-call-block
       "plot_vega_lite"
       {:title           chart-title
        :path            chart-path
        :data-path       data-path
        :send-to-portal? true
        :spec            vega-spec})])))
