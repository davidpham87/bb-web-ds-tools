(ns bb-web-ds-tools.llm.tools
  "Pure, cross-platform declarative tool registry, Malli validation, JSON Schema
   conversion, and concise Gemma 4 tool-prompt rendering for front-end tools."
  (:require [bb-web-ds-tools.domain.formats :as formats]
            [clojure.string :as str]
            [malli.core :as m]
            [malli.error :as me]
            [malli.json-schema :as json-schema]
            [malli.transform :as mt]))

(def ^:private code-runtimes #{:clojure-repl :pyodide :r-repl})

(def lang->code-tab
  "Mapping from `code_write` language string to Code view tab keyword."
  (into {}
        (keep (fn [[fmt spec]]
                (when-let [rt (:format/runtime spec)]
                  (when (and (not= fmt :edn)
                             (contains? code-runtimes rt))
                    [(name fmt) rt]))))
        formats/formats))

(def ^:private write-data-format-enum
  (into [:enum]
        (distinct
         (mapcat (fn [fmt]
                   (let [spec (formats/format-spec fmt)]
                     (cond-> [(name fmt)]
                       (:format/default-ext spec) (conj (:format/default-ext spec)))))
                 formats/dataset-import-formats))))

(def ^:private code-lang-enum
  (into [:enum] (sort (keys lang->code-tab))))

(def tool-list
  "Ordered declarative specification of the 7 front-end tools exposed to LLMs."
  [{:id          :vfs_list
    :tool/id     :vfs/list
    :name        "vfs_list"
    :label       "List Workspace Files"
    :category    :vfs
    :approval    :auto
    :target-view :workspaces
    :description "List files and directories at a path (default \"/\") in the active Workspace VFS."
    :schema      [:map
                  [:path {:optional true} :string]]
    :example     {:path "/"}}

   {:id          :vfs_read
    :tool/id     :vfs/read
    :name        "vfs_read"
    :label       "Read Workspace File"
    :category    :vfs
    :approval    :auto
    :target-view :workspaces
    :description "Read a file from the active Workspace VFS, optionally truncated to max-chars."
    :schema      [:map
                  [:path :string]
                  [:max-chars {:optional true} :int]]
    :example     {:path "/data/sales.csv" :max-chars 2000}}

   {:id          :vfs_write_data
    :tool/id     :vfs/write-data
    :name        "vfs_write_data"
    :label       "Write Structured Data"
    :category    :data
    :approval    :confirm
    :target-view :datasets
    :description "Store structured data in the active Workspace VFS and optionally register it in Datasets."
    :schema      [:map
                  [:path :string]
                  [:format write-data-format-enum]
                  [:content :string]
                  [:dataset-name {:optional true} :string]
                  [:load-dataset? {:optional true} :boolean]]
    :example     {:path "/data/sales_summary.csv"
                  :format "csv"
                  :content "region,total_revenue\nNorth,27500\n"
                  :dataset-name "Sales Summary"
                  :load-dataset? true}}

   {:id          :code_write
    :tool/id     :code/write
    :name        "code_write"
    :label       "Write Code & Open REPL"
    :category    :code
    :approval    :confirm
    :target-view :code-tab
    :description "Generate code (prefer \"clojure\", or \"python\" / \"r\"), save to Workspace VFS, and load into the Code editor/REPL (:clojure-repl, :pyodide, :r-repl)."
    :schema      [:map
                  [:lang code-lang-enum]
                  [:path :string]
                  [:code :string]
                  [:open-tab? {:optional true} :boolean]]
    :example     {:lang "clojure"
                  :path "/analysis/sales_summary.clj"
                  :code "(reduce + [12400 9800 15100])"
                  :open-tab? true}}

   {:id          :plot_vega_lite
    :tool/id     :viz/plot-vega-lite
    :name        "plot_vega_lite"
    :label       "Build Vega-Lite Plot"
    :category    :viz
    :approval    :auto
    :target-view :vega-lite
    :description "Build a Vega-Lite v5 dashboard spec, save in VFS /charts/..., submit to Portal, and show in Dashboard Plots UI."
    :schema      [:map
                  [:title :string]
                  [:spec [:or :string :map]]
                  [:path {:optional true} :string]
                  [:data-path {:optional true} :string]
                  [:send-to-portal? {:optional true} :boolean]]
    :example     {:title "Revenue by Region"
                  :path "/charts/revenue_by_region.json"
                  :data-path "/data/sales.csv"
                  :send-to-portal? true
                  :spec {:$schema "https://vega.github.io/schema/vega-lite/v5.json"
                         :mark "bar"
                         :data {:values [{:region "North" :revenue 27500}]}
                         :encoding {:x {:field "region" :type "nominal"}
                                    :y {:field "revenue" :type "quantitative"}}}}}

   {:id          :malli_infer
    :tool/id     :malli/infer
    :name        "malli_infer"
    :label       "Infer Malli Schema"
    :category    :schema
    :approval    :auto
    :target-view :malli
    :description "Infer a Malli schema from a dataset file in Workspace VFS and optionally save to an EDN file."
    :schema      [:map
                  [:path :string]
                  [:save-to {:optional true} :string]
                  [:max-enum {:optional true} :int]]
    :example     {:path "/data/sales.csv"
                  :save-to "/schemas/sales.edn"
                  :max-enum 20}}

   {:id          :honeysql_compile
    :tool/id     :honeysql/compile
    :name        "honeysql_compile"
    :label       "Compile HoneySQL Query"
    :category    :sql
    :approval    :auto
    :target-view :honeysql
    :description "Compile a HoneySQL EDN query map string into formatted SQL and optionally save to VFS."
    :schema      [:map
                  [:query-edn :string]
                  [:save-to {:optional true} :string]]
    :example     {:query-edn "{:select [:region [[:sum :revenue] :total_revenue]] :from [:sales] :group-by [:region]}"
                  :save-to "/queries/top_regions.edn"}}])

(def tool-registry
  "Map from canonical string tool name to its declarative tool map."
  (into {} (map (juxt :name identity)) tool-list))

(def ^:private tool-aliases
  "Secondary index resolving `:id`, `:tool/id`, and namespaced string aliases."
  (reduce (fn [acc t]
            (-> acc
                (assoc (:id t) t)
                (assoc (:tool/id t) t)
                (assoc (str (namespace (:tool/id t)) "/" (name (:tool/id t))) t)))
          {}
          tool-list))

(defn get-tool
  "Looks up a tool definition by canonical string name (e.g. \"vfs_read\"),
   keyword (:vfs_read or :vfs/read), or namespaced string alias."
  [tool-id-or-name]
  (cond
    (string? tool-id-or-name)
    (or (get tool-registry tool-id-or-name)
        (get tool-aliases tool-id-or-name))

    (keyword? tool-id-or-name)
    (or (get tool-registry (name tool-id-or-name))
        (get tool-aliases tool-id-or-name))

    :else nil))

(def ^:private top-level-key-schema
  [:map-of :keyword :any])

(def ^:private keyword-key-transformer
  (mt/key-transformer
   {:decode (fn [k]
              (if (and (string? k) (not (str/blank? k)))
                (keyword k)
                k))}))

(defn normalize-args
  "Normalizes map keys to keywords via `malli.transform/decode` (`mt/string-transformer`
   for top-level keys, or `keyword-key-transformer` against `schema`) so nested
   user data (such as Vega-Lite column names) is never corrupted."
  ([args]
   (if (map? args)
     (m/decode top-level-key-schema args mt/string-transformer)
     args))
  ([schema args]
   (if (and schema (map? args))
     (m/decode schema args keyword-key-transformer)
     (normalize-args args))))

(defn- format-tool-name [tool-name]
  (cond
    (string? tool-name) tool-name
    (keyword? tool-name) (if (namespace tool-name)
                           (str (namespace tool-name) "/" (name tool-name))
                           (name tool-name))
    :else (str tool-name)))

(defn validate-tool-call
  "Validates `args` against the Malli schema for `tool-name`, handling both
   string and keyword keys gracefully.
   Returns `{:valid? true :tool tool-def :args normalized-args}` or
   `{:valid? false :error humanized-error :tool-name tool-name}`."
  [tool-name args]
  (if-let [tool-def (get-tool tool-name)]
    (let [schema     (:schema tool-def)
          normalized (normalize-args schema args)]
      (if (m/validate schema normalized)
        {:valid? true
         :tool   tool-def
         :args   normalized}
        {:valid?    false
         :error     (me/humanize (m/explain schema normalized))
         :tool-name (:name tool-def)}))
    {:valid?    false
     :error     (str "Unknown tool: " (format-tool-name tool-name))
     :tool-name (format-tool-name tool-name)}))

(defn tool->json-schema
  "Compiles a tool's Malli `:schema` into a JSON Schema map via `malli.json-schema`."
  [tool-id-or-def]
  (when-let [tool-def (if (map? tool-id-or-def)
                        tool-id-or-def
                        (get-tool tool-id-or-def))]
    (json-schema/transform (:schema tool-def))))

(defn- sanitize-slug [slug]
  (let [cleaned (-> (or slug "")
                    str
                    str/trim
                    (str/replace #"\.(?:clj|cljs|cljc|bb|py|r|R)$" "")
                    str/lower-case
                    (str/replace #"[^a-z0-9_-]+" "_")
                    (str/replace #"^[_-]+|[_-]+$" ""))]
    (if (str/blank? cleaned) "analysis" cleaned)))

(defn recommended-path-for-lang
  "Returns the recommended Workspace VFS path for `lang` and `slug`:
   - \"clojure\" -> \"/analysis/<slug>.clj\"
   - \"python\"  -> \"/experiments/<slug>.py\"
   - \"r\"       -> \"/scripts/<slug>.R\""
  [lang slug]
  (let [norm-lang  (some-> (cond
                             (keyword? lang) (name lang)
                             (string? lang) lang
                             :else nil)
                           str/trim
                           str/lower-case)
        clean-slug (sanitize-slug slug)]
    (case norm-lang
      "clojure" (str "/analysis/" clean-slug ".clj")
      "python"  (str "/experiments/" clean-slug ".py")
      "r"       (str "/scripts/" clean-slug ".R")
      (str "/scripts/" clean-slug ".txt"))))

(defn- describe-type [s]
  (let [schema   (m/schema s)
        t        (m/type schema)
        children (m/children schema)]
    (case t
      :enum       (str "enum(" (str/join "|" (map #(if (string? %) % (name %)) children)) ")")
      :or         (str/join "|" (map describe-type children))
      :and        (str/join "&" (map describe-type children))
      :maybe      (str (describe-type (first children)) "?")
      :vector     (str "[" (describe-type (first children)) "]")
      :sequential (str "[" (describe-type (first children)) "]")
      :set        (str "#{" (describe-type (first children)) "}")
      :map-of     (str "map<" (describe-type (first children)) "," (describe-type (second children)) ">")
      :map        (str "{"
                       (str/join ", "
                                 (map (fn [[k props child]]
                                        (str (name k)
                                             (when (:optional props) "?")
                                             ": "
                                             (describe-type child)))
                                      children))
                       "}")
      (name t))))

(defn- describe-schema-args [schema]
  (->> (m/children (m/schema schema))
       (map (fn [[k props child]]
              (let [opt? (:optional props)]
                (str (name k)
                     (when opt? "?")
                     ": "
                     (describe-type child)))))
       (str/join ", ")))

(defn render-tools-prompt
  "Renders concise tool documentation & Malli argument signatures for Gemma 4."
  ([] (render-tools-prompt {}))
  ([{:keys [preferred-lang tools]
     :or   {preferred-lang "clojure"
            tools          tool-list}}]
   (let [lang-str (if (keyword? preferred-lang) (name preferred-lang) (or preferred-lang "clojure"))
         tool-lines
         (map (fn [{:keys [name description schema]}]
                (str "- `" name "` (" (describe-schema-args schema) "): " description))
              tools)]
     (str/join
      "\n"
      (concat
       ["Available Front-End Tools:"
        "Invoke tools ONLY inside fenced blocks using exact JSON:"
        "```tool_call"
        "{\"tool\": \"<tool_name>\", \"args\": {<arguments>}}"
        "```"
        ""]
       tool-lines
       [""
        (str "Tool Conventions: Prefer `" lang-str "` for `code_write` unless asked otherwise; "
             "use paths `/analysis/<slug>.clj`, `/experiments/<slug>.py`, `/scripts/<slug>.R`; "
             "save cleaned tables with `vfs_write_data`; emit Vega-Lite v5 specs with `plot_vega_lite` (`path` under `/charts/...`, `send-to-portal?`: true).")])))))
