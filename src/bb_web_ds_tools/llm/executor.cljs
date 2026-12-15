(ns bb-web-ds-tools.llm.executor
  "Front-end LLM tool executor and Re-frame Gemma Workbench state controller.

   Executes validated tool calls (`vfs_list`, `vfs_read`, `vfs_write_data`,
   `code_write`, `plot_vega_lite`, `malli_infer`, `honeysql_compile`) as pure
   `{:db new-db :fx [...] :results [...]}` transitions against the Workspace VFS
   and emits Re-frame events to Datasets, Code REPLs (Clojure/Python/R),
   Vega-Lite, Portal, Malli, and HoneySQL without circular `views/*` imports."
  (:require [bb-web-ds-tools.components.honeysql :as c-honeysql]
            [bb-web-ds-tools.components.malli :as c-malli]
            [bb-web-ds-tools.domain.formats :as formats]
            [bb-web-ds-tools.llm.core :as llm-core]
            [bb-web-ds-tools.llm.model-storage :as model-storage]
            [bb-web-ds-tools.llm.tools :as tools]
            [bb-web-ds-tools.utils.dataset-processing :as dp]
            [bb-web-ds-tools.vfs.core :as vfs]
            [bb-web-ds-tools.vfs.state :as vfs-state]
            [clojure.edn :as edn]
            [clojure.string :as str]
            [re-frame.core :as rf]))

;; Canonical DB & Event Roots (shared with bb-web-ds-tools.views.gemma)
(def gemma-db-key :bb-web-ds-tools.views.gemma/gemma)
(def default-preset-id :gemma-4-e2b-web)

(rf/reg-cofx
 :time/now
 (fn [cofx _]
   (assoc cofx :time/now (.now js/Date))))

(rf/reg-cofx
 :id/uuid
 (fn [cofx _]
   (assoc cofx :id/uuid (str (random-uuid)))))

(rf/reg-cofx
 :env/opfs-supported?
 (fn [cofx _]
   (assoc cofx :env/opfs-supported? (model-storage/opfs-supported?))))

(defn- now-ms [opts]
  (or (:now opts) 0))

(defn- make-id [opts prefix]
  (if-let [id-fn (:id-fn opts)]
    (id-fn)
    (str prefix "-" (or (:uuid opts) "0"))))

(defn- sanitize-slug [s]
  (let [cleaned (-> (or s "")
                    str
                    str/trim
                    str/lower-case
                    (str/replace #"[^a-z0-9_-]+" "_")
                    (str/replace #"^[_-]+|[_-]+$" ""))]
    (if (str/blank? cleaned) "item" cleaned)))

(defn- sanitize-upload-name [filename]
  (let [cleaned (-> (or filename "")
                    str
                    str/trim
                    (str/split #"[/\\]")
                    last
                    (str/replace #"[^a-zA-Z0-9._-]+" "_"))]
    (if (or (str/blank? cleaned) (= "." cleaned) (= ".." cleaned))
      "uploaded.txt"
      cleaned)))

(defn- ensure-vfs
  "Returns `[db-with-vfs vfs-val]`, lazily seeding the starter VFS if missing."
  [db opts]
  (if-let [v (get db vfs-state/vfs-db-key)]
    [db v]
    (let [starter (vfs/create-starter-vfs {:now (now-ms opts)})
          db'     (-> db
                      (assoc vfs-state/vfs-db-key starter)
                      (cond-> (not (get db vfs-state/ui-db-key))
                        (assoc vfs-state/ui-db-key
                               {:selected-path "/data/sales.csv"
                                :expanded-dirs #{"/" "/data" "/schemas" "/queries" "/charts" "/scripts" "/experiments"}
                                :search-query ""
                                :search-content? false})))]
      [db' starter])))

(defn- write-vfs-into-db
  [db path content write-opts opts]
  (let [[db0 vfs0] (ensure-vfs db opts)
        res        (vfs/write-file vfs0 path content (assoc write-opts :now (now-ms opts)))]
    (if (vfs/ok? res)
      (let [vfs'  (:ok res)
            entry (:result res)
            ancs  (vfs/ancestor-paths (:file/path entry))
            db'   (-> db0
                      (assoc vfs-state/vfs-db-key vfs')
                      (assoc-in [vfs-state/ui-db-key :selected-path] (:file/path entry))
                      (update-in [vfs-state/ui-db-key :expanded-dirs] (fnil into #{"/"}) ancs))]
        {:ok?   true
         :db    db'
         :vfs   vfs'
         :entry entry})
      {:ok?   false
       :error (get-in res [:error :error/message] "Failed to write file to VFS.")})))

(defn- resolve-data-format
  [fmt-arg path]
  (let [raw (when fmt-arg
              (-> (if (keyword? fmt-arg) (name fmt-arg) (str fmt-arg))
                  str/trim
                  str/lower-case))]
    (case raw
      "csv"      :csv
      "tsv"      :tsv
      "json"     :json
      "edn"      :edn
      "yaml"     :yaml
      "yml"      :yaml
      "markdown" :markdown
      "md"       :markdown
      "txt"      :text
      "text"     :text
      (formats/format-from-filename path :text))))

(defn- normalize-parsed-collection
  "Normalizes arbitrary parsed JSON/EDN/YAML data into a sequence of row maps."
  [data]
  (cond
    (nil? data) []
    (and (map? data) (seq data) (every? sequential? (vals data)))
    (dp/normalize-columnar data)

    (map? data) [data]

    (and (sequential? data) (seq data))
    (let [head (first data)]
      (cond
        (map? head) (vec data)
        (sequential? head) (dp/normalize-row-arrays (vec data))
        :else (mapv (fn [v] {:value v}) data)))

    (sequential? data) []
    :else [{:value data}]))

(defn- parse-content-as-rows
  "Parses text in `fmt` into a vector of row maps suitable for Datasets,
   Vega-Lite, and Malli schema inference."
  [fmt content]
  (try
    (case fmt
      (:csv :tsv :markdown)
      (vec (or (dp/parse-dataset fmt :columnar content) []))

      :text
      (vec (or (dp/parse-dataset :text :lines content) []))

      :json
      (let [{:keys [ok]} (llm-core/parse-json-safe content)]
        (if ok
          (normalize-parsed-collection ok)
          []))

      :edn
      (let [parsed (edn/read-string content)]
        (normalize-parsed-collection parsed))

      :yaml
      (let [parsed (dp/parse-dataset :yaml :row-maps content)]
        (normalize-parsed-collection parsed))

      [])
    (catch :default _
      [])))

(defn- parse-malli-input-data
  [fmt content]
  (let [rows (parse-content-as-rows fmt content)]
    (if (seq rows)
      rows
      (c-malli/detect-and-parse content))))

(defn- parse-spec-value
  [spec-arg]
  (cond
    (map? spec-arg)
    {:ok (tools/normalize-args spec-arg)}

    (string? spec-arg)
    (let [json-res (llm-core/parse-json-safe spec-arg)]
      (if-let [m (:ok json-res)]
        (if (map? m)
          {:ok (tools/normalize-args m)}
          {:error "Vega-Lite spec JSON must decode to a map/object."})
        (try
          (let [edn-val (edn/read-string spec-arg)]
            (if (map? edn-val)
              {:ok (tools/normalize-args edn-val)}
              {:error "Vega-Lite spec string must be a JSON object or EDN map."}))
          (catch :default _
            {:error (str "Invalid Vega-Lite spec JSON: " (:error json-res))}))))

    :else
    {:error "Vega-Lite spec must be a map or JSON string."}))

;; ---------------------------------------------------------------------------
;; Individual Tool Executors
;; ---------------------------------------------------------------------------

(defn- exec-vfs-list [db call-id {:keys [path]} opts]
  (let [[db0 vfs0] (ensure-vfs db opts)
        target     (if (str/blank? path) "/" path)
        res        (vfs/list-dir vfs0 target)]
    (if (vfs/ok? res)
      (let [entries (mapv (fn [e]
                            {:path   (:file/path e)
                             :name   (:file/name e)
                             :kind   (:file/kind e)
                             :format (:file/format e)
                             :chars  (when (= :file (:file/kind e))
                                       (count (or (:file/content e) "")))})
                          (:ok res))
            norm    (:ok (vfs/normalize-path target))]
        {:db     db0
         :fx     []
         :result {:call/id call-id
                  :tool    "vfs_list"
                  :ok?     true
                  :path    norm
                  :result  {:path norm :entries entries}
                  :summary (str "Listed " (count entries) " entries in " norm)}})
      {:db     db0
       :fx     []
       :result {:call/id call-id
                :tool    "vfs_list"
                :ok?     false
                :path    target
                :error   (get-in res [:error :error/message] "Failed to list directory.")
                :summary (str "Failed to list " target)}})))

(defn- exec-vfs-read [db call-id {:keys [path max-chars]} opts]
  (let [[db0 vfs0] (ensure-vfs db opts)
        res        (vfs/read-file vfs0 path)]
    (if (vfs/ok? res)
      (let [entry      (:ok res)
            full       (or (:file/content entry) "")
            limit      (if (and (integer? max-chars) (pos? max-chars)) max-chars 8000)
            truncated? (> (count full) limit)
            snippet    (if truncated? (subs full 0 limit) full)]
        {:db     db0
         :fx     []
         :result {:call/id call-id
                  :tool    "vfs_read"
                  :ok?     true
                  :path    (:file/path entry)
                  :result  {:path       (:file/path entry)
                            :format     (some-> (:file/format entry) name)
                            :chars      (count full)
                            :truncated? truncated?
                            :content    snippet}
                  :summary (str "Read " (:file/path entry) " (" (count full) " chars)")}})
      {:db     db0
       :fx     []
       :result {:call/id call-id
                :tool    "vfs_read"
                :ok?     false
                :path    path
                :error   (get-in res [:error :error/message] "File not found.")
                :summary (str "Failed to read " path)}})))

(defn- exec-vfs-write-data [db call-id {:keys [path format content dataset-name load-dataset?]} opts]
  (let [fmt       (resolve-data-format format path)
        write-res (write-vfs-into-db db path (or content "") {:format fmt} opts)]
    (if (:ok? write-res)
      (let [entry        (:entry write-res)
            load?        (if (some? load-dataset?)
                           (boolean load-dataset?)
                           (not (str/blank? dataset-name)))
            parsed-rows  (when load?
                           (parse-content-as-rows fmt (or content "")))
            ds-name      (if-not (str/blank? dataset-name)
                           dataset-name
                           (:file/name entry))
            fx           (cond-> []
                           load?
                           (conj [:dispatch [:bb-web-ds-tools.views.datasets/add-dataset
                                             {:id   (str "vfs:" (:file/path entry))
                                              :name ds-name
                                              :data parsed-rows}]]))]
        {:db           (:db write-res)
         :fx           fx
         :vfs-changed? true
         :result       {:call/id     call-id
                        :tool        "vfs_write_data"
                        :ok?         true
                        :path        (:file/path entry)
                        :format      (name fmt)
                        :target-view :datasets
                        :result      {:path          (:file/path entry)
                                      :format        (name fmt)
                                      :dataset-name  (when load? ds-name)
                                      :rows          (when load? (count parsed-rows))
                                      :loaded?       load?}
                        :summary     (str "Saved " (:file/path entry)
                                          " (" (formats/label fmt) ")"
                                          (when load?
                                            (str " & loaded dataset \"" ds-name "\" (" (count parsed-rows) " rows)")))}})
      {:db     db
       :fx     []
       :result {:call/id call-id
                :tool    "vfs_write_data"
                :ok?     false
                :path    path
                :error   (:error write-res)
                :summary (str "Failed to write " path)}})))

(defn- upsert-generated-code [items artifact]
  (let [target-path (:path artifact)
        filtered    (into [] (remove #(= (:path %) target-path)) (or items []))]
    (conj filtered artifact)))

(defn- exec-code-write [db call-id {:keys [lang path code open-tab?]} opts]
  (let [norm-lang   (let [s (some-> (if (keyword? lang) (name lang) (str lang))
                                    str/trim
                                    str/lower-case)]
                      (if (#{"clojure" "python" "r"} s) s "clojure"))
        target-path (if (str/blank? path)
                      (tools/recommended-path-for-lang norm-lang (str "analysis_" call-id))
                      path)
        code-str    (or code "")
        fmt         (keyword norm-lang)
        write-res   (write-vfs-into-db db target-path code-str {:format fmt} opts)]
    (if (:ok? write-res)
      (let [entry     (:entry write-res)
            v-path    (:file/path entry)
            code-tab  (get tools/lang->code-tab norm-lang :clojure-repl)
            now       (now-ms opts)
            artifact  {:id         (:file/id entry)
                       :path       v-path
                       :name       (:file/name entry)
                       :lang       norm-lang
                       :code-tab   code-tab
                       :code       code-str
                       :created-at now
                       :updated-at now}
            db1       (:db write-res)
            repl-id   (when (= norm-lang "clojure")
                        (or (:default-repl-id opts)
                            (first (keys (get-in db1 [:user-input :repl])))
                            "default"))
            db2       (cond-> (-> db1
                                  (update-in [gemma-db-key :generated-code] upsert-generated-code artifact)
                                  (assoc-in [gemma-db-key :selected-code-path] v-path))
                        (and (= norm-lang "clojure")
                             (not (get-in db1 [:user-input :repl repl-id :id])))
                        (update-in [:user-input :repl repl-id]
                                   (fn [existing]
                                     (merge {:id repl-id :code "" :output []} existing))))
            repl-fx   (case norm-lang
                        "clojure" [:dispatch [:bb-web-ds-tools.views.repl/update-code repl-id code-str]]
                        "python"  [:dispatch [:bb-web-ds-tools.views.pyodide/set-code code-str]]
                        "r"       [:dispatch [:bb-web-ds-tools.views.r-repl/set-code code-str]])
            fx        (cond-> [repl-fx]
                        (and open-tab? (:navigate? opts))
                        (conj [:dispatch [:bb-web-ds-tools.core/navigate :code-tab {:tab (name code-tab)}]]))]
        {:db             db2
         :fx             fx
         :vfs-changed?   true
         :new-code-count 1
         :result         {:call/id     call-id
                          :tool        "code_write"
                          :ok?         true
                          :path        v-path
                          :lang        norm-lang
                          :code-tab    code-tab
                          :target-view :code-tab
                          :result      {:path v-path :lang norm-lang :code-tab (name code-tab)}
                          :summary     (str "Wrote " norm-lang " script to " v-path " & loaded " (name code-tab))}})
      {:db     db
       :fx     []
       :result {:call/id call-id
                :tool    "code_write"
                :ok?     false
                :path    target-path
                :lang    norm-lang
                :error   (:error write-res)
                :summary (str "Failed to write code to " target-path)}})))

(defn- exec-plot-vega-lite [db call-id {:keys [title spec path data-path send-to-portal?]} opts]
  (let [spec-res (parse-spec-value spec)]
    (if-let [err (:error spec-res)]
      {:db     db
       :fx     []
       :result {:call/id call-id
                :tool    "plot_vega_lite"
                :ok?     false
                :error   err
                :summary (str "Invalid Vega-Lite spec: " err)}}
      (let [spec-map    (:ok spec-res)
            [db0 vfs0]  (ensure-vfs db opts)
            inline-vals (get-in spec-map [:data :values])
            data-res    (cond
                          (and (sequential? inline-vals) (seq inline-vals))
                          {:ok? true :rows (vec inline-vals)}

                          (not (str/blank? data-path))
                          (let [read-res (vfs/read-file vfs0 data-path)]
                            (if (vfs/ok? read-res)
                              (let [entry (:ok read-res)
                                    fmt   (or (:file/format entry)
                                              (formats/format-from-filename (:file/name entry) :csv))
                                    rows  (parse-content-as-rows fmt (or (:file/content entry) ""))]
                                {:ok? true :rows rows})
                              {:ok? false :error (get-in read-res [:error :error/message] (str "Data file not found: " data-path))}))

                          :else
                          {:ok? true :rows (vec (or inline-vals []))})]
        (if-not (:ok? data-res)
          {:db     db0
           :fx     []
           :result {:call/id call-id
                    :tool    "plot_vega_lite"
                    :ok?     false
                    :error   (:error data-res)
                    :summary (str "Plot failed: " (:error data-res))}}
          (let [rows        (vec (:rows data-res))
                chart-title (or (when-not (str/blank? (:title spec-map)) (:title spec-map))
                                (when-not (str/blank? title) title)
                                "Dashboard Plot")
                final-spec  (cond-> (assoc spec-map
                                           :$schema (or (:$schema spec-map)
                                                        "https://vega.github.io/schema/vega-lite/v5.json")
                                           :title chart-title)
                              (or (seq rows) (nil? (:data spec-map)))
                              (assoc :data {:values rows}))
                chart-path  (if-not (str/blank? path)
                              path
                              (str "/charts/" (sanitize-slug chart-title) ".vl.json"))
                spec-json   (llm-core/generate-json final-spec)
                write-res   (write-vfs-into-db db0 chart-path spec-json {:format :json} opts)]
            (if (:ok? write-res)
              (let [entry       (:entry write-res)
                    now         (now-ms opts)
                    plot-entry  {:id         (make-id opts "plot")
                                 :title      chart-title
                                 :path       (:file/path entry)
                                 :data-path  data-path
                                 :spec-edn   final-spec
                                 :data       rows
                                 :created-at now}
                    portal?     (not= false send-to-portal?)
                    db1         (-> (:db write-res)
                                    (update-in [gemma-db-key :plots] (fnil conj []) plot-entry))
                    data-json   (llm-core/generate-json rows)
                    config-json (llm-core/generate-json (dissoc final-spec :data))
                    fx          (cond-> []
                                  portal?
                                  (conj [:dispatch [:bb-web-ds-tools.portal/submit
                                                    final-spec
                                                    :portal.viewer/vega-lite]])
                                  true
                                  (into [[:dispatch [:bb-web-ds-tools.views.vega-lite.events/initialize]]
                                         [:dispatch [:bb-web-ds-tools.views.vega-lite.events/set-format :json]]
                                         [:dispatch [:bb-web-ds-tools.views.vega-lite.events/set-structure :row-maps]]
                                         [:dispatch [:bb-web-ds-tools.views.vega-lite.events/update-data-input data-json]]
                                         [:dispatch [:bb-web-ds-tools.views.vega-lite.events/set-config-mode :json]]
                                         [:dispatch [:bb-web-ds-tools.views.vega-lite.events/set-config-input config-json]]
                                         [:dispatch [:bb-web-ds-tools.views.vega-lite.events/set-active-right-tab :plot]]]))]
                {:db              db1
                 :fx              fx
                 :vfs-changed?    true
                 :new-plots-count 1
                 :result          {:call/id     call-id
                                   :tool        "plot_vega_lite"
                                   :ok?         true
                                   :path        (:file/path entry)
                                   :target-view :vega-lite
                                   :result      {:title           chart-title
                                                 :path            (:file/path entry)
                                                 :rows            (count rows)
                                                 :sent-to-portal? portal?}
                                   :summary     (str "Created Vega-Lite plot \"" chart-title "\" (" (count rows) " rows) at "
                                                     (:file/path entry)
                                                     (when portal? " & sent to Portal"))}})
              {:db     db0
               :fx     []
               :result {:call/id call-id
                        :tool    "plot_vega_lite"
                        :ok?     false
                        :path    chart-path
                        :error   (:error write-res)
                        :summary (str "Failed to save chart to " chart-path)}})))))))

(defn- exec-malli-infer [db call-id {:keys [path save-to max-enum]} opts]
  (let [[db0 vfs0] (ensure-vfs db opts)
        read-res   (vfs/read-file vfs0 path)]
    (if (vfs/error? read-res)
      {:db     db0
       :fx     []
       :result {:call/id call-id
                :tool    "malli_infer"
                :ok?     false
                :path    path
                :error   (get-in read-res [:error :error/message] "Dataset file not found.")
                :summary (str "Failed to read " path)}}
      (let [entry       (:ok read-res)
            fmt         (or (:file/format entry)
                            (formats/format-from-filename (:file/name entry) :edn))
            raw-content (or (:file/content entry) "")
            parsed      (parse-malli-input-data fmt raw-content)
            infer-res   (c-malli/infer-schema parsed (or max-enum 20))]
        (if-not (:success infer-res)
          {:db     db0
           :fx     []
           :result {:call/id call-id
                    :tool    "malli_infer"
                    :ok?     false
                    :path    path
                    :error   (:error infer-res)
                    :summary (str "Malli inference failed for " path)}}
          (let [schema-str (c-malli/pretty-print-str (:schema infer-res))
                save-res   (when-not (str/blank? save-to)
                             (write-vfs-into-db db0 save-to schema-str {:format :edn} opts))]
            (if (and save-res (not (:ok? save-res)))
              {:db     db0
               :fx     []
               :result {:call/id call-id
                        :tool    "malli_infer"
                        :ok?     false
                        :path    save-to
                        :error   (:error save-res)
                        :summary (str "Failed to save Malli schema to " save-to)}}
              (let [db1        (if save-res (:db save-res) db0)
                    saved-path (when save-res (get-in save-res [:entry :file/path]))
                    malli-fmt  (when (#{:edn :csv :tsv :json} fmt) fmt)
                    fx         (cond-> [[:dispatch [:malli/initialize]]
                                        [:dispatch [:malli/update-schema-text schema-str]]
                                        [:dispatch [:malli/update-inference-input raw-content]]]
                                 malli-fmt
                                 (conj [:dispatch [:malli/set-input-format malli-fmt]]))]
                {:db           db1
                 :fx           fx
                 :vfs-changed? (boolean save-res)
                 :result       {:call/id     call-id
                                :tool        "malli_infer"
                                :ok?         true
                                :path        (or saved-path path)
                                :target-view :malli
                                :result      {:source-path path
                                              :save-to     saved-path
                                              :schema-text schema-str}
                                :summary     (str "Inferred Malli schema from " path
                                                  (when saved-path (str " & saved to " saved-path)))}}))))))))

(defn- exec-honeysql-compile [db call-id {:keys [query-edn save-to]} opts]
  (let [res (c-honeysql/convert-to-sql (or query-edn ""))]
    (if-not (:success res)
      {:db     db
       :fx     []
       :result {:call/id call-id
                :tool    "honeysql_compile"
                :ok?     false
                :error   (:error res)
                :summary (str "HoneySQL compile failed: " (:error res))}}
      (let [sql-str  (:output res)
            sql-ext? (and (string? save-to)
                          (str/ends-with? (str/lower-case (str/trim save-to)) ".sql"))
            save-res (when-not (str/blank? save-to)
                       (write-vfs-into-db db
                                          save-to
                                          (if sql-ext? sql-str query-edn)
                                          {:format (if sql-ext? :sql :edn)}
                                          opts))]
        (if (and save-res (not (:ok? save-res)))
          {:db     db
           :fx     []
           :result {:call/id call-id
                    :tool    "honeysql_compile"
                    :ok?     false
                    :path    save-to
                    :error   (:error save-res)
                    :summary (str "Failed to save query to " save-to)}}
          (let [db1        (if save-res (:db save-res) db)
                saved-path (when save-res (get-in save-res [:entry :file/path]))
                fx         [[:dispatch [:honeysql/update-input query-edn]]
                            [:dispatch [:honeysql/convert-to-sql]]]]
            {:db           db1
             :fx           fx
             :vfs-changed? (boolean save-res)
             :result       {:call/id     call-id
                            :tool        "honeysql_compile"
                            :ok?         true
                            :path        saved-path
                            :target-view :honeysql
                            :result      {:sql     sql-str
                                          :save-to saved-path}
                            :summary     (str "Compiled HoneySQL to SQL"
                                              (when saved-path (str " & saved to " saved-path)))}}))))))

;; ---------------------------------------------------------------------------
;; Public Pure Tool Execution API
;; ---------------------------------------------------------------------------

(defn execute-tool-call
  "Executes a single tool call map against `db`, returning
   `{:db new-db :fx [...] :result {...} :vfs-changed? bool ...}`."
  ([db tool-call] (execute-tool-call db tool-call {}))
  ([db tool-call opts]
   (let [call-id (or (:id tool-call) (:call/id tool-call) (make-id opts "call"))
         raw-tool (:tool tool-call)
         raw-args (:args tool-call)]
     (if (false? (:valid? tool-call))
       {:db     db
        :fx     []
        :result {:call/id call-id
                 :tool    (str (or raw-tool "unknown"))
                 :ok?     false
                 :error   (if (string? (:error tool-call))
                            (:error tool-call)
                            (pr-str (:error tool-call)))
                 :summary (str "Invalid tool call arguments for " raw-tool)}}
       (let [validation (tools/validate-tool-call raw-tool (or raw-args {}))]
         (if-not (:valid? validation)
           {:db     db
            :fx     []
            :result {:call/id call-id
                     :tool    (:tool-name validation)
                     :ok?     false
                     :error   (if (string? (:error validation))
                                (:error validation)
                                (pr-str (:error validation)))
                     :summary (str "Validation failed for " (:tool-name validation))}}
           (let [tool-name (:name (:tool validation))
                 args      (:args validation)]
             (case tool-name
               "vfs_list"         (exec-vfs-list db call-id args opts)
               "vfs_read"         (exec-vfs-read db call-id args opts)
               "vfs_write_data"   (exec-vfs-write-data db call-id args opts)
               "code_write"       (exec-code-write db call-id args opts)
               "plot_vega_lite"   (exec-plot-vega-lite db call-id args opts)
               "malli_infer"      (exec-malli-infer db call-id args opts)
               "honeysql_compile" (exec-honeysql-compile db call-id args opts)
               {:db     db
                :fx     []
                :result {:call/id call-id
                         :tool    tool-name
                         :ok?     false
                         :error   (str "Unsupported tool: " tool-name)
                         :summary (str "Unsupported tool: " tool-name)}}))))))))

(defn execute-tool-calls
  "Purely executes a sequence of validated (or raw) tool calls against `db`.
   Returns:
   `{:db new-db
     :fx [...]
     :results [{:call/id :tool :ok? :summary :error ...}]
     :vfs-changed? bool
     :new-plots-count int
     :new-code-count int}`."
  ([db tool-calls] (execute-tool-calls db tool-calls {}))
  ([db tool-calls opts]
   (let [init-state {:db              db
                     :fx              []
                     :results         []
                     :vfs-changed?    false
                     :new-plots-count 0
                     :new-code-count  0}
         final      (reduce (fn [acc call]
                              (let [step (execute-tool-call (:db acc) call opts)]
                                {:db              (:db step)
                                 :fx              (into (:fx acc) (:fx step))
                                 :results         (conj (:results acc) (:result step))
                                 :vfs-changed?    (or (:vfs-changed? acc) (boolean (:vfs-changed? step)))
                                 :new-plots-count (+ (:new-plots-count acc) (or (:new-plots-count step) 0))
                                 :new-code-count  (+ (:new-code-count acc) (or (:new-code-count step) 0))}))
                            init-state
                            (or tool-calls []))]
     (cond-> final
       (:vfs-changed? final)
       (update :fx conj [:vfs/save (get-in final [:db vfs-state/vfs-db-key])])))))

;; ---------------------------------------------------------------------------
;; Re-frame Prompt Context & Workbench State Integration
;; ---------------------------------------------------------------------------

(defn build-prompt-context
  "Extracts prompt-building context (`llm.core/build-prompt` / `simulate-response`)
   from current Re-frame `db` and `query`."
  [db query]
  (let [vfs-val   (get db vfs-state/vfs-db-key)
        ws        (when vfs-val (vfs/get-workspace vfs-val))
        ws-files  (when vfs-val (vfs/workspace-files vfs-val))
        history   (get-in db [:user-input :gemma :default :messages] [])
        lang      (get-in db [gemma-db-key :preferred-lang] "clojure")]
    {:query           query
     :user-query      query
     :preferred-lang  lang
     :workspace-id    (:workspace/id ws)
     :workspace-name  (:workspace/name ws)
     :workspace-files ws-files
     :history         history}))

(rf/reg-fx
 :bb-web-ds-tools.views.gemma/generate-demo-fx
 (fn [arg]
   (let [{:keys [prompt-ctx epoch]} (if (contains? arg :prompt-ctx)
                                      arg
                                      {:prompt-ctx arg})
         raw (llm-core/simulate-response prompt-ctx)]
     (rf/dispatch [:bb-web-ds-tools.views.gemma/handle-llm-response raw epoch]))))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/initialize
 [(rf/inject-cofx :env/opfs-supported?)]
 (fn [{:keys [db] opfs? :env/opfs-supported?} _]
   (let [has-user-input? (get-in db [:user-input :gemma :default])
         has-comp-state? (get db gemma-db-key)
         has-vfs?        (get db vfs-state/vfs-db-key)
         default-url     (:url (llm-core/preset-by-id default-preset-id))
         new-db          (-> db
                             (cond-> (not has-user-input?)
                               (assoc-in [:user-input :gemma :default] {:messages []}))
                             (cond-> (not has-comp-state?)
                               (assoc gemma-db-key
                                      {:loading?           false
                                       :error              nil
                                       :model-loaded?      false
                                       :loaded-model-name  nil
                                       :demo-mode?         false
                                       :auto-execute?      true
                                       :preferred-lang     "clojure"
                                       :selected-preset    default-preset-id
                                       :model-url          default-url
                                       :draft-prompt       ""
                                       :active-output-tab  :plots
                                       :plots              []
                                       :generated-code     []
                                       :selected-code-path nil
                                       :tool-activity      []
                                       :follow-up-depth    0
                                       :request-epoch      0
                                       :load-epoch         0
                                       :download-epoch     0
                                       :show-model-panel?  false
                                       :opfs-supported?    (boolean opfs?)
                                       :cached-models      []
                                       :download           {:status       :idle
                                                            :filename     nil
                                                            :loaded-bytes 0
                                                            :total-bytes  nil
                                                            :percent      0
                                                            :speed-bps    0
                                                            :error        nil}})))
         fx              (cond-> []
                           (not has-vfs?)
                           (conj [:dispatch [::vfs-state/initialize]])
                           (and (not has-comp-state?) opfs?)
                           (conj [:bb-web-ds-tools.views.gemma/refresh-cached-models-fx]))]
     (cond-> {:db new-db}
       (seq fx) (assoc :fx fx)))))

(rf/reg-event-db
 :bb-web-ds-tools.views.gemma/set-loading
 (fn [db [_ loading?]]
   (assoc-in db [gemma-db-key :loading?] loading?)))

(defn- stale-epoch? [db epoch kind]
  (when (some? epoch)
    (let [epoch-key (case kind
                      :load :load-epoch
                      :download :download-epoch
                      :request-epoch)]
      (not= epoch (get-in db [gemma-db-key epoch-key])))))

(rf/reg-event-db
 :bb-web-ds-tools.views.gemma/set-error
 (fn [db [_ error {:keys [epoch kind]}]]
   (if (stale-epoch? db epoch kind)
     db
     (update db gemma-db-key
             assoc :error error :loading? false))))

(rf/reg-event-db
 :bb-web-ds-tools.views.gemma/model-loaded
 (fn [db [_ label epoch]]
   (if (stale-epoch? db epoch :load)
     db
     (cond-> (update db gemma-db-key
                     assoc
                     :model-loaded? true
                     :loading? false
                     :error nil
                     :show-model-panel? false)
       (not (str/blank? label))
       (assoc-in [gemma-db-key :loaded-model-name] label)))))

(rf/reg-event-db
 :bb-web-ds-tools.views.gemma/add-message
 (fn [db [_ role text]]
   (update-in db [:user-input :gemma :default :messages]
              (fnil conj [])
              {:role role :content text})))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/load-model
 (fn [{:keys [db]} [_ model-source]]
   (let [next-epoch (inc (get-in db [gemma-db-key :load-epoch] 0))
         label      (cond
                      (string? model-source) model-source
                      (map? model-source)    (or (:filename model-source)
                                                 (:name model-source)
                                                 (:url model-source))
                      :else nil)
         fx-arg     (if (map? model-source)
                      (assoc model-source :epoch next-epoch)
                      {:source :url :url model-source :epoch next-epoch})]
     {:db (cond-> (update db gemma-db-key
                          assoc
                          :loading? true
                          :error nil
                          :load-epoch next-epoch)
            (not (str/blank? label))
            (assoc-in [gemma-db-key :loaded-model-name] label))
      :fx [[:bb-web-ds-tools.views.gemma/load-model-fx fx-arg]]})))

(rf/reg-event-db
 :bb-web-ds-tools.views.gemma/select-preset
 (fn [db [_ preset-id]]
   (let [preset (get llm-core/preset-by-id preset-id)]
     (cond-> (assoc-in db [gemma-db-key :selected-preset] preset-id)
       preset
       (assoc-in [gemma-db-key :model-url] (:url preset))))))

(rf/reg-event-db
 :bb-web-ds-tools.views.gemma/set-model-url
 (fn [db [_ url]]
   (assoc-in db [gemma-db-key :model-url] url)))

(rf/reg-event-db
 :bb-web-ds-tools.views.gemma/set-demo-mode
 (fn [db [_ enabled?]]
   (update db gemma-db-key
           assoc
           :demo-mode? (boolean enabled?)
           :error nil
           :show-model-panel? false)))

(rf/reg-event-db
 :bb-web-ds-tools.views.gemma/set-preferred-lang
 (fn [db [_ lang]]
   (let [norm (let [s (some-> (if (keyword? lang) (name lang) (str lang))
                              str/trim
                              str/lower-case)]
                (if (#{"clojure" "python" "r"} s) s "clojure"))]
     (assoc-in db [gemma-db-key :preferred-lang] norm))))

(rf/reg-event-db
 :bb-web-ds-tools.views.gemma/set-auto-execute
 (fn [db [_ enabled?]]
   (assoc-in db [gemma-db-key :auto-execute?] (boolean enabled?))))

(rf/reg-event-db
 :bb-web-ds-tools.views.gemma/set-draft-prompt
 (fn [db [_ text]]
   (assoc-in db [gemma-db-key :draft-prompt] (or text ""))))

(rf/reg-event-db
 :bb-web-ds-tools.views.gemma/set-active-output-tab
 (fn [db [_ tab]]
   (assoc-in db [gemma-db-key :active-output-tab] tab)))

(rf/reg-event-db
 :bb-web-ds-tools.views.gemma/select-code-path
 (fn [db [_ path]]
   (assoc-in db [gemma-db-key :selected-code-path] path)))

(rf/reg-event-db
 :bb-web-ds-tools.views.gemma/set-show-model-panel
 (fn [db [_ show?]]
   (assoc-in db [gemma-db-key :show-model-panel?] (boolean show?))))

(rf/reg-event-db
 :bb-web-ds-tools.views.gemma/clear-plots
 (fn [db _]
   (assoc-in db [gemma-db-key :plots] [])))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/upload-vfs-file
 [(rf/inject-cofx :time/now) (rf/inject-cofx :id/uuid)]
 (fn [{:keys [db] time-now :time/now id-uuid :id/uuid} [_ {:keys [name path content format]}]]
   (let [clean-name  (sanitize-upload-name name)
         target-path (if-not (str/blank? path)
                       path
                       (str "/uploads/" clean-name))
         write-opts  (cond-> {}
                       format (assoc :format format))
         write-res   (write-vfs-into-db db target-path (or content "") write-opts {:now time-now :uuid id-uuid})]
     (if (:ok? write-res)
       {:db (-> (:db write-res)
                (assoc-in [gemma-db-key :error] nil))
        :fx [[:vfs/save (:vfs write-res)]]}
       {:db (assoc-in db [gemma-db-key :error] (:error write-res))}))))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/send-message
 (fn [{:keys [db]} [_ text]]
   (let [clean-text (if (string? text) text (str (or text "")))
         demo-mode? (boolean (get-in db [gemma-db-key :demo-mode?]))
         loaded?    (boolean (get-in db [gemma-db-key :model-loaded?]))]
     (cond
       (str/blank? clean-text)
       {}

       demo-mode?
       (let [next-epoch (inc (get-in db [gemma-db-key :request-epoch] 0))
             prompt-ctx (build-prompt-context db clean-text)]
         {:db (-> db
                  (update-in [:user-input :gemma :default :messages] (fnil conj []) {:role :user :content clean-text})
                  (assoc-in [gemma-db-key :draft-prompt] "")
                  (assoc-in [gemma-db-key :follow-up-depth] 0)
                  (assoc-in [gemma-db-key :request-epoch] next-epoch)
                  (assoc-in [gemma-db-key :loading?] true)
                  (assoc-in [gemma-db-key :error] nil))
          :fx [[:bb-web-ds-tools.views.gemma/generate-demo-fx
                {:prompt-ctx prompt-ctx :epoch next-epoch}]]})

       loaded?
       (let [next-epoch  (inc (get-in db [gemma-db-key :request-epoch] 0))
             full-prompt (llm-core/build-prompt (build-prompt-context db clean-text))]
         {:db (-> db
                  (update-in [:user-input :gemma :default :messages] (fnil conj []) {:role :user :content clean-text})
                  (assoc-in [gemma-db-key :draft-prompt] "")
                  (assoc-in [gemma-db-key :follow-up-depth] 0)
                  (assoc-in [gemma-db-key :request-epoch] next-epoch)
                  (assoc-in [gemma-db-key :loading?] true)
                  (assoc-in [gemma-db-key :error] nil))
          :fx [[:bb-web-ds-tools.views.gemma/generate-response-fx
                {:prompt full-prompt :epoch next-epoch}]]})

       :else
       {}))))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/handle-llm-response
 [(rf/inject-cofx :time/now) (rf/inject-cofx :id/uuid)]
 (fn [{:keys [db] time-now :time/now id-uuid :id/uuid} [_ raw-response epoch]]
   (if (stale-epoch? db epoch :request)
     {}
     (let [parsed         (llm-core/parse-response raw-response)
           assistant-text (:assistant-text parsed)
           tool-calls     (:tool-calls parsed)
           parse-errors   (:parse-errors parsed)
           display-text   (cond
                            (not (str/blank? assistant-text)) assistant-text
                            (seq tool-calls) "Prepared workbench tool calls."
                            :else (str raw-response))
           prev-msgs      (get-in db [:user-input :gemma :default :messages] [])
           msg-idx        (count prev-msgs)
           db1            (assoc-in db [:user-input :gemma :default :messages]
                                    (conj prev-msgs {:role :model :content display-text}))
           auto-exec?     (get-in db1 [gemma-db-key :auto-execute?] true)
           demo-mode?     (boolean (get-in db1 [gemma-db-key :demo-mode?]))
           loaded?        (boolean (get-in db1 [gemma-db-key :model-loaded?]))
           depth          (get-in db1 [gemma-db-key :follow-up-depth] 0)
           now            time-now]
       (if (and auto-exec? (seq tool-calls))
         (let [exec-res      (execute-tool-calls db1 tool-calls {:navigate? false :now now :uuid id-uuid})
               activity      {:id           (str "turn-" msg-idx "-" now)
                              :msg-idx      msg-idx
                              :tool-calls   tool-calls
                              :parse-errors parse-errors
                              :results      (:results exec-res)
                              :executed?    true
                              :created-at   now}
               read-only?    (and (not demo-mode?)
                                  loaded?
                                  (empty? parse-errors)
                                  (every? #(#{"vfs_list" "vfs_read"} (:tool %)) tool-calls)
                                  (every? :ok? (:results exec-res))
                                  (< depth 2))
               next-epoch    (when read-only?
                               (inc (get-in (:db exec-res) [gemma-db-key :request-epoch] 0)))
               db2           (-> (:db exec-res)
                                 (update-in [gemma-db-key :tool-activity] (fnil conj []) activity)
                                 (cond-> (pos? (:new-plots-count exec-res))
                                   (assoc-in [gemma-db-key :active-output-tab] :plots))
                                 (cond-> (and (zero? (:new-plots-count exec-res))
                                              (pos? (:new-code-count exec-res))
                                              (empty? (get-in (:db exec-res) [gemma-db-key :plots])))
                                   (assoc-in [gemma-db-key :active-output-tab] :code)))
               follow-prompt (when read-only?
                               (llm-core/build-prompt
                                (assoc (build-prompt-context db2 nil)
                                       :tool-results (:results exec-res))))
               db3           (if read-only?
                               (-> db2
                                   (assoc-in [gemma-db-key :follow-up-depth] (inc depth))
                                   (assoc-in [gemma-db-key :request-epoch] next-epoch)
                                   (assoc-in [gemma-db-key :loading?] true))
                               (assoc-in db2 [gemma-db-key :loading?] false))
               fx            (cond-> (:fx exec-res)
                               read-only?
                               (conj [:bb-web-ds-tools.views.gemma/generate-response-fx
                                      {:prompt follow-prompt :epoch next-epoch}]))]
           {:db db3
            :fx fx})
         (let [db2 (cond-> (assoc-in db1 [gemma-db-key :loading?] false)
                     (or (seq tool-calls) (seq parse-errors))
                     (update-in [gemma-db-key :tool-activity]
                                (fnil conj [])
                                {:id           (str "turn-" msg-idx "-" now)
                                 :msg-idx      msg-idx
                                 :tool-calls   tool-calls
                                 :parse-errors parse-errors
                                 :results      []
                                 :executed?    false
                                 :created-at   now}))]
           {:db db2}))))))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/apply-tool-activity
 [(rf/inject-cofx :time/now) (rf/inject-cofx :id/uuid)]
 (fn [{:keys [db] time-now :time/now id-uuid :id/uuid} [_ activity-id]]
   (let [activities (get-in db [gemma-db-key :tool-activity] [])
         idx        (first (keep-indexed (fn [i a] (when (= (:id a) activity-id) i)) activities))
         activity   (when idx (nth activities idx))]
     (if (and activity (not (:executed? activity)) (seq (:tool-calls activity)))
       (let [exec-res (execute-tool-calls db (:tool-calls activity) {:navigate? false :now time-now :uuid id-uuid})
             db'      (-> (:db exec-res)
                          (assoc-in [gemma-db-key :tool-activity idx :results] (:results exec-res))
                          (assoc-in [gemma-db-key :tool-activity idx :executed?] true)
                          (cond-> (pos? (:new-plots-count exec-res))
                            (assoc-in [gemma-db-key :active-output-tab] :plots))
                          (cond-> (and (zero? (:new-plots-count exec-res))
                                       (pos? (:new-code-count exec-res))
                                       (empty? (get-in (:db exec-res) [gemma-db-key :plots])))
                            (assoc-in [gemma-db-key :active-output-tab] :code)))]
         {:db db'
          :fx (:fx exec-res)})
       {}))))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/update-generated-code
 [(rf/inject-cofx :time/now)]
 (fn [{:keys [db] time-now :time/now} [_ path new-code]]
   {:db (update-in db [gemma-db-key :generated-code]
                   (fn [items]
                     (mapv (fn [item]
                             (if (= (:path item) path)
                               (assoc item :code new-code :updated-at time-now)
                               item))
                           items)))}))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/save-generated-code-to-vfs
 [(rf/inject-cofx :time/now) (rf/inject-cofx :id/uuid)]
 (fn [{:keys [db] time-now :time/now id-uuid :id/uuid} [_ path]]
   (let [artifact (some #(when (= (:path %) path) %)
                        (get-in db [gemma-db-key :generated-code]))]
     (if artifact
       (let [exec-res (execute-tool-call db
                                         {:tool "code_write"
                                          :args {:lang      (:lang artifact)
                                                 :path      (:path artifact)
                                                 :code      (:code artifact)
                                                 :open-tab? false}}
                                         {:navigate? false :now time-now :uuid id-uuid})]
         {:db (:db exec-res)
          :fx (cond-> (:fx exec-res)
                (:vfs-changed? exec-res)
                (conj [:vfs/save (get-in exec-res [:db vfs-state/vfs-db-key])]))})
       {}))))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/open-code-in-tab
 [(rf/inject-cofx :time/now) (rf/inject-cofx :id/uuid)]
 (fn [{:keys [db] time-now :time/now id-uuid :id/uuid} [_ path]]
   (let [artifact (some #(when (= (:path %) path) %)
                        (get-in db [gemma-db-key :generated-code]))]
     (if artifact
       (let [exec-res (execute-tool-call db
                                         {:tool "code_write"
                                          :args {:lang      (:lang artifact)
                                                 :path      (:path artifact)
                                                 :code      (:code artifact)
                                                 :open-tab? true}}
                                         {:navigate? true :now time-now :uuid id-uuid})]
         {:db (:db exec-res)
          :fx (cond-> (:fx exec-res)
                (:vfs-changed? exec-res)
                (conj [:vfs/save (get-in exec-res [:db vfs-state/vfs-db-key])]))})
       {}))))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/send-plot-to-portal
 (fn [_ [_ plot]]
   (if-let [spec (:spec-edn plot)]
     {:fx [[:dispatch [:bb-web-ds-tools.portal/submit spec :portal.viewer/vega-lite]]]}
     {})))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/open-plot-in-vega-lite
 (fn [_ [_ plot]]
   (if-let [spec (:spec-edn plot)]
     (let [rows        (vec (or (:data plot) (get-in spec [:data :values]) []))
           data-json   (llm-core/generate-json rows)
           config-json (llm-core/generate-json (dissoc spec :data))]
       {:fx [[:dispatch [:bb-web-ds-tools.views.vega-lite.events/initialize]]
             [:dispatch [:bb-web-ds-tools.views.vega-lite.events/set-format :json]]
             [:dispatch [:bb-web-ds-tools.views.vega-lite.events/set-structure :row-maps]]
             [:dispatch [:bb-web-ds-tools.views.vega-lite.events/update-data-input data-json]]
             [:dispatch [:bb-web-ds-tools.views.vega-lite.events/set-config-mode :json]]
             [:dispatch [:bb-web-ds-tools.views.vega-lite.events/set-config-input config-json]]
             [:dispatch [:bb-web-ds-tools.views.vega-lite.events/set-active-right-tab :plot]]
             [:dispatch [:bb-web-ds-tools.core/navigate :vega-lite]]]})
     {})))

(rf/reg-event-db
 :bb-web-ds-tools.views.gemma/set-cached-models
 (fn [db [_ models]]
   (assoc-in db [gemma-db-key :cached-models] (vec (or models [])))))

(rf/reg-event-db
 :bb-web-ds-tools.views.gemma/update-download
 (fn [db [_ patch epoch]]
   (if (stale-epoch? db epoch :download)
     db
     (update-in db [gemma-db-key :download] merge patch))))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/start-download
 (fn [{:keys [db]} [_ {:keys [url filename]}]]
   (let [next-epoch  (inc (get-in db [gemma-db-key :download-epoch] 0))
         target-url  (or url (get-in db [gemma-db-key :model-url]))
         target-name (or filename (model-storage/filename-from-url target-url))]
     {:db (-> db
              (assoc-in [gemma-db-key :download-epoch] next-epoch)
              (assoc-in [gemma-db-key :download]
                        {:status       :downloading
                         :filename     target-name
                         :loaded-bytes 0
                         :total-bytes  nil
                         :percent      0
                         :speed-bps    0
                         :error        nil}))
      :fx [[:bb-web-ds-tools.views.gemma/download-model-fx
            {:url target-url :filename target-name :epoch next-epoch}]]})))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/cancel-download
 (fn [{:keys [db]} _]
   (let [next-epoch (inc (get-in db [gemma-db-key :download-epoch] 0))]
     {:db (-> db
              (assoc-in [gemma-db-key :download-epoch] next-epoch)
              (update-in [gemma-db-key :download] assoc :status :cancelled :error "Download cancelled."))
      :fx [[:bb-web-ds-tools.views.gemma/cancel-download-fx]]})))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/delete-cached-model
 (fn [_ [_ filename]]
   {:fx [[:bb-web-ds-tools.views.gemma/delete-cached-model-fx filename]]}))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/refresh-cached-models
 (fn [_ _]
   {:fx [[:bb-web-ds-tools.views.gemma/refresh-cached-models-fx]]}))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/load-opfs-model
 (fn [{:keys [db]} [_ filename]]
   (let [next-epoch (inc (get-in db [gemma-db-key :load-epoch] 0))]
     {:db (update db gemma-db-key
                  assoc
                  :loading? true
                  :error nil
                  :load-epoch next-epoch
                  :loaded-model-name filename)
      :fx [[:bb-web-ds-tools.views.gemma/load-model-fx
            {:source :opfs :filename filename :epoch next-epoch}]]})))

(rf/reg-event-fx
 :bb-web-ds-tools.views.gemma/load-local-file
 (fn [{:keys [db]} [_ ^js js-file]]
   (let [next-epoch (inc (get-in db [gemma-db-key :load-epoch] 0))
         fname      (when js-file (.-name js-file))]
     {:db (cond-> (update db gemma-db-key
                          assoc
                          :loading? true
                          :error nil
                          :load-epoch next-epoch)
            fname (assoc-in [gemma-db-key :loaded-model-name] fname))
      :fx [[:bb-web-ds-tools.views.gemma/load-model-fx
            {:source :local-file :file js-file :name fname :epoch next-epoch}]]})))

;; ---------------------------------------------------------------------------
;; Subscriptions (under :bb-web-ds-tools.views.gemma/*)
;; ---------------------------------------------------------------------------

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/user-input-root
 (fn [db _]
   (get-in db [:user-input :gemma :default])))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/component-root
 (fn [db _]
   (get db gemma-db-key)))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/messages
 :<- [:bb-web-ds-tools.views.gemma/user-input-root]
 (fn [root _]
   (:messages root)))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/loading?
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (:loading? root)))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/error
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (:error root)))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/model-loaded?
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (:model-loaded? root)))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/loaded-model-name
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (:loaded-model-name root)))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/demo-mode?
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (boolean (:demo-mode? root))))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/auto-execute?
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (get root :auto-execute? true)))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/preferred-lang
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (get root :preferred-lang "clojure")))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/selected-preset
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (get root :selected-preset default-preset-id)))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/model-url
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (:model-url root)))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/draft-prompt
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (get root :draft-prompt "")))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/active-output-tab
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (get root :active-output-tab :plots)))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/plots
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (get root :plots [])))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/generated-code
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (get root :generated-code [])))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/selected-code-path
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (:selected-code-path root)))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/tool-activity
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (get root :tool-activity [])))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/show-model-panel?
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (boolean (:show-model-panel? root))))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/opfs-supported?
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (boolean (:opfs-supported? root))))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/cached-models
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (get root :cached-models [])))

(rf/reg-sub
 :bb-web-ds-tools.views.gemma/download
 :<- [:bb-web-ds-tools.views.gemma/component-root]
 (fn [root _]
   (:download root)))
