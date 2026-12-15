(ns bb-web-ds-tools.views.malli
  (:require
   [reagent.core :as r]
   [re-frame.core :as rf]
   [clojure.string :as str]
   [bb-web-ds-tools.components.common :as c]
   [bb-web-ds-tools.components.editor :as editor]
   [bb-web-ds-tools.components.layout :as l]
   [bb-web-ds-tools.components.layout.tool-view :refer [tool-view]]
   [bb-web-ds-tools.components.malli :as c-malli]
   [bb-web-ds-tools.components.navigation :as nav]
   [bb-web-ds-tools.components.workspace-shell :as ws-shell]
   [bb-web-ds-tools.domain.formats :as formats]
   [bb-web-ds-tools.portal :as portal :refer [portal-panel]]
   [bb-web-ds-tools.theme :as t]
   [bb-web-ds-tools.vfs.core :as vfs]
   [bb-web-ds-tools.vfs.state :as vfs-state]
   [bb-web-ds-tools.views.datasets :as datasets]
   [bb-web-ds-tools.utils.dataset-processing :as dp]))

;; VFS Binding & Format Helpers

(def ^:private malli-supported-input-formats
  "Input formats supported directly by Malli Inference and Validation."
  #{:edn :json :yaml :csv :tsv})

(defn default-bind-target
  "Determines the default VFS bind target (`:schema` or `:data`) from `path`.
   `.edn`, `.clj`, `.cljs`, `.cljc`, and `.bb` default to `:schema`; data files
   (`.json`, `.yaml`, `.yml`, `.csv`, `.tsv`, etc.) default to `:data`."
  [path]
  (let [fmt (when (and (string? path) (not (str/blank? path)))
              (formats/format-from-filename path :text))]
    (if (or (nil? fmt) (#{:edn :clojure} fmt))
      :schema
      :data)))

(defn- inferred-input-format
  "Returns the Malli input format keyword inferred from `path`/`fmt`, or nil."
  [path fmt]
  (let [resolved (or fmt (when path (formats/format-from-filename path :text)))]
    (when (contains? malli-supported-input-formats resolved)
      resolved)))

(defn- vfs-file-entry
  "Returns the VFS `:file` entry for `path` in the active workspace, or nil."
  [db path]
  (when (and db path)
    (when-let [v (get db vfs-state/vfs-db-key)]
      (when-let [ws-id (vfs/active-workspace-id v)]
        (let [entry (get (vfs/workspace-files v ws-id) path)]
          (when (= :file (:file/kind entry))
            entry))))))

(defn- current-malli-tab-path
  "Returns the active VFS tab path for `:malli` if it exists as a file, else nil."
  [db]
  (when-let [v (get db vfs-state/vfs-db-key)]
    (when-let [ws-id (vfs/active-workspace-id v)]
      (let [p (get-in db [vfs-state/ui-db-key :tabs-by-workspace ws-id :view-active :malli])]
        (when (= :file (get-in (vfs/workspace-files v ws-id) [p :file/kind]))
          p)))))

(defn- current-malli-tab-seq
  "Returns the monotonic tab-activation sequence number for `:malli`."
  [db]
  (when-let [v (get db vfs-state/vfs-db-key)]
    (when-let [ws-id (vfs/active-workspace-id v)]
      (get-in db [vfs-state/ui-db-key :tabs-by-workspace ws-id :view-active-seq :malli] 0))))

(defn- effective-bind-target-in-db
  "Resolves the effective VFS bind target (`:schema` or `:data`) for `active-path`."
  [db active-path]
  (let [root            (::malli db)
        override-path   (:vfs-bind-path root)
        override-target (:vfs-bind-target root)
        override-seq    (:vfs-bind-seq root)
        active-seq      (current-malli-tab-seq db)]
    (if (and override-target
             (= override-path active-path)
             (or (nil? override-seq) (= override-seq active-seq)))
      override-target
      (default-bind-target active-path))))

(defn- sync-entry-into-db
  "Syncs a VFS file `entry` into the corresponding `:malli/*` app-db state for
   `tab` and `bind-target`."
  [db entry tab bind-target]
  (let [path    (or (:path entry) (:file/path entry))
        content (or (:file/content entry) "")
        in-fmt  (inferred-input-format path (:file/format entry))]
    (case (or tab :inference)
      :inference
      (cond-> (assoc-in db [:user-input :malli :default :inference-input] content)
        in-fmt (assoc-in [::malli :input-format] in-fmt))

      (:generation :json-schema)
      (assoc-in db [:user-input :malli :default :schema-text] content)

      :validation
      (if (= :data bind-target)
        (cond-> (assoc-in db [:user-input :malli :default :inference-input] content)
          in-fmt (assoc-in [::malli :input-format] in-fmt))
        (assoc-in db [:user-input :malli :default :schema-text] content))

      db)))

(defn default-save-path-for-view
  "Computes the default `+ Save File` path for Malli from the active tab,
   active VFS path, input format, and bind target."
  [active-tab active-path input-format bind-target]
  (if active-path
    active-path
    (let [fmt-ext (name (or input-format :edn))]
      (case active-tab
        :inference   (str "/data/sample." fmt-ext)
        :generation  "/schemas/schema.edn"
        :json-schema "/schemas/schema.edn"
        :validation  (if (= bind-target :data)
                       (str "/data/sample." fmt-ext)
                       "/schemas/schema.edn")
        "/schemas/schema.edn"))))

(defn- vfs-schema-bound?
  [active-tab bind-target]
  (or (#{:generation :json-schema} active-tab)
      (and (= active-tab :validation) (not= bind-target :data))))

(defn- vfs-data-bound?
  [active-tab bind-target]
  (or (= (or active-tab :inference) :inference)
      (and (= active-tab :validation) (= bind-target :data))))

;; Helper for state extraction
(defn get-malli-state
  "Extracts the malli view state from the application database.

  Args:
    db (map): The application state map.

  Returns:
    map: The extracted state containing schemas, inputs, and results."
  [db]
  (let [user-input      (get-in db [:user-input :malli :default])
        component-state (::malli db)
        active-tab      (:active-tab component-state)
        active-path     (current-malli-tab-path db)
        active-file     (vfs-file-entry db active-path)
        bind-target     (effective-bind-target-in-db db active-path)
        vfs-content     (when active-file (or (:file/content active-file) ""))
        schema-text     (if (and active-file (vfs-schema-bound? active-tab bind-target))
                          vfs-content
                          (:schema-text user-input))
        inference-input (if (and active-file (vfs-data-bound? active-tab bind-target))
                          vfs-content
                          (:inference-input user-input))
        input-fmt       (if (and active-file (vfs-data-bound? active-tab bind-target))
                          (or (inferred-input-format (:file/path active-file) (:file/format active-file))
                              (get component-state :input-format :edn))
                          (get component-state :input-format :edn))]
    {:schema-text        schema-text
     :inference-input    inference-input
     :max-enum-values    (get user-input :max-enum-values 10)
     :generated-data     (:generated-data component-state)
     :inferred-schema    (:inferred-schema component-state)
     :input-fmt          input-fmt
     :samples            (get component-state :generation-samples 1)
     :generation-fmt     (get component-state :generation-format :edn)
     :active-tab         active-tab
     :validation-result  (:validation-result component-state)
     :json-schema-result (:json-schema-result component-state)
     :vfs-bind-target    bind-target}))

;; Event handlers
(rf/reg-event-db
 :malli/initialize
 (fn [db _]
   (let [user-input-exists? (get-in db [:user-input :malli :default])
         defaults {:generated-data ""
                   :input-format :edn
                   :inferred-schema ""
                   :active-tab :inference
                   :generation-samples 1
                   :generation-format :edn}]
     (-> db
         (cond-> (not user-input-exists?)
           (assoc-in [:user-input :malli :default]
                     {:schema-text "[:map\n [:name string?]\n [:age int?]\n [:tags [:set keyword?]]]"
                      :inference-input "{:user/id 1\n :user/name \"Alice\"\n :user/email \"alice@example.com\"\n :user/active? true\n :user/roles #{:admin :editor}}"
                      :max-enum-values 10}))
         (update ::malli #(merge defaults %))))))

(rf/reg-event-db
 :malli/update-schema-text
 (fn [db [_ text]]
   (assoc-in db [:user-input :malli :default :schema-text] text)))

(rf/reg-event-db
 :malli/update-inference-input
 (fn [db [_ text]]
   (assoc-in db [:user-input :malli :default :inference-input] text)))

(rf/reg-event-db
 :malli/set-max-enum-values
 (fn [db [_ n]]
   (assoc-in db [:user-input :malli :default :max-enum-values] (c-malli/parse-int n))))

(rf/reg-event-db
 :malli/set-active-tab
 (fn [db [_ tab]]
   (let [db' (assoc-in db [::malli :active-tab] tab)]
     (if-let [active-path (current-malli-tab-path db')]
       (if-let [entry (vfs-file-entry db' active-path)]
         (sync-entry-into-db db' entry tab (effective-bind-target-in-db db' active-path))
         db')
       db'))))

(rf/reg-event-db
 :malli/set-input-format
 (fn [db [_ fmt]]
   (assoc-in db [::malli :input-format] fmt)))

(rf/reg-event-db
 :malli/set-generation-samples
 (fn [db [_ n]]
   (assoc-in db [::malli :generation-samples] (c-malli/parse-int n))))

(rf/reg-event-db
 :malli/set-generation-format
 (fn [db [_ fmt]]
   (assoc-in db [::malli :generation-format] fmt)))

(rf/reg-event-db
 ::set-vfs-bind-target
 (fn [db [_ target path]]
   (let [active-path (or path (current-malli-tab-path db))
         active-seq  (current-malli-tab-seq db)
         target-kw   (if (#{:schema :data} target) target :schema)
         db'         (-> db
                         (assoc-in [::malli :vfs-bind-target] target-kw)
                         (assoc-in [::malli :vfs-bind-path] active-path)
                         (assoc-in [::malli :vfs-bind-seq] active-seq))]
     (if-let [entry (vfs-file-entry db' active-path)]
       (sync-entry-into-db db' entry (or (get-in db' [::malli :active-tab]) :inference) target-kw)
       db'))))

(rf/reg-event-db
 ::clear-vfs-bind
 (fn [db _]
   (update db ::malli dissoc :vfs-bind-target :vfs-bind-path :vfs-bind-seq)))

(rf/reg-event-db
 ::sync-vfs-file
 (fn [db [_ {:keys [path content format tab reset-bind?]}]]
   (if path
     (let [cur-bind-path (get-in db [::malli :vfs-bind-path])
           same-path?    (= cur-bind-path path)
           bind-target   (if (and reset-bind? (not same-path?))
                           (default-bind-target path)
                           (or (when same-path? (get-in db [::malli :vfs-bind-target]))
                               (default-bind-target path)))
           entry         {:file/path    path
                          :file/content content
                          :file/format  format}
           active-tab    (or tab (get-in db [::malli :active-tab]) :inference)]
       (-> db
           (assoc-in [::malli :vfs-bind-path] path)
           (assoc-in [::malli :vfs-bind-target] bind-target)
           (sync-entry-into-db entry active-tab bind-target)))
     db)))

(rf/reg-event-fx
 ::open-vfs-file
 (fn [{:keys [db]} [_ path]]
   (let [norm-res  (vfs/normalize-path path)
         norm-path (when (vfs/ok? norm-res) (:ok norm-res))]
     (if-let [entry (vfs-file-entry db norm-path)]
       (let [entry-path    (or (:file/path entry) norm-path)
             tab           (or (get-in db [::malli :active-tab]) :inference)
             cur-bind-path (get-in db [::malli :vfs-bind-path])
             same-path?    (= cur-bind-path entry-path)
             bind-target   (if same-path?
                             (effective-bind-target-in-db db entry-path)
                             (default-bind-target entry-path))
             db'           (-> db
                               (assoc-in [::malli :vfs-bind-path] entry-path)
                               (assoc-in [::malli :vfs-bind-target] bind-target)
                               (sync-entry-into-db entry tab bind-target))]
         {:db db'
          :fx [[:dispatch [::vfs-state/open-tab :malli entry-path]]]})
       {}))))

(rf/reg-event-fx
 :malli/parse-schema-and-generate
 (fn [{:keys [db]} _]
   (let [{:keys [schema-text]} (get-malli-state db)
         result (c-malli/parse-schema-and-generate schema-text)]
     (if (:success result)
       {:dispatch [:malli/generate-data (:schema result)]}
       {:db (assoc-in db [::malli :generated-data] (:error result))}))))

(rf/reg-event-fx
 :malli/generate-data
 (fn [{:keys [db]} [_ schema]]
   (let [{:keys [samples generation-fmt]} (get-malli-state db)
         result (c-malli/generate-data schema samples generation-fmt)
         output (if (:success result) (:output result) (:error result))]
     {:db (assoc-in db [::malli :generated-data] output)})))

(defn- parse-malli-input [input-fmt text]
  (if (= input-fmt :edn)
    (c-malli/detect-and-parse text)
    (dp/parse-dataset input-fmt (formats/default-structure input-fmt) text)))

(rf/reg-event-fx
 :malli/infer-schema
 (fn [{:keys [db]} _]
   (let [{:keys [inference-input input-fmt max-enum-values]} (get-malli-state db)
         input-data (parse-malli-input input-fmt inference-input)
         result (c-malli/infer-schema input-data max-enum-values)
         output (if (:success result) (c-malli/pretty-print-str (:schema result)) (str "Invalid input data for format " (name input-fmt) "."))]
     {:db (assoc-in db [::malli :inferred-schema] output)})))

(rf/reg-event-fx
 :malli/save-dataset
 (fn [{:keys [db]} _]
   (let [{:keys [generated-data generation-fmt]} (get-malli-state db)
         parsed-data (c-malli/save-dataset-data generated-data generation-fmt)]
     (if parsed-data
       {:dispatch [::datasets/add-dataset {:name (str "Malli Generated " (rand-int 1000))
                                           :data parsed-data}]}
       {}))))

(rf/reg-event-db
 :malli/load-dataset
 (fn [db [_ dataset-id]]
   (let [dataset (get-in db [:user-input :datasets :items dataset-id])
         data (:data dataset)]
     (if data
       (let [clean-data (if (and (sequential? data) (map? (first data)))
                          (mapv #(dissoc % :_uuid) data)
                          data)]
         (-> db
             (assoc-in [:user-input :malli :default :inference-input] (c-malli/pretty-print-str clean-data))
             (assoc-in [::malli :input-format] :edn)))
       db))))

(rf/reg-event-fx
 :malli/validate
 (fn [{:keys [db]} _]
   (let [{:keys [schema-text inference-input input-fmt]} (get-malli-state db)
         schema-result (c-malli/parse-schema-and-generate schema-text)
         input-data (parse-malli-input input-fmt inference-input)]
     (if (:success schema-result)
       (let [result (c-malli/validate-data (:schema schema-result) input-data)]
         {:db (assoc-in db [::malli :validation-result] (or (:result result) (:error result)))})
       {:db (assoc-in db [::malli :validation-result] (:error schema-result))}))))

(rf/reg-event-fx
 :malli/transform-json
 (fn [{:keys [db]} _]
   (let [{:keys [schema-text]} (get-malli-state db)
         schema-result (c-malli/parse-schema-and-generate schema-text)]
     (if (:success schema-result)
       (let [result (c-malli/transform-to-json-schema (:schema schema-result))
             output (if (:success result) (:json-schema result) (:error result))]
         {:db (assoc-in db [::malli :json-schema-result] output)})
       {:db (assoc-in db [::malli :json-schema-result] (:error schema-result))}))))

;; Subscriptions
(rf/reg-sub
 :malli/user-input-root
 :<- [:bb-web-ds-tools.core/user-input]
 (fn [user-input _]
   (get-in user-input [:malli :default])))

(rf/reg-sub
 :malli/component-root
 (fn [db _]
   (::malli db)))

(rf/reg-sub
 :malli/schema-text
 :<- [:malli/user-input-root]
 :<- [::vfs-state/active-tab-file :malli]
 :<- [:malli/active-tab]
 :<- [::vfs-bind-target]
 (fn [[root active-file active-tab bind-target] _]
   (if (and active-file
            (or (#{:generation :json-schema} active-tab)
                (and (= active-tab :validation) (not= bind-target :data))))
     (or (:file/content active-file) "")
     (:schema-text root))))

(rf/reg-sub
 :malli/generated-data
 :<- [:malli/component-root]
 (fn [root _]
   (:generated-data root)))

(rf/reg-sub
 :malli/inference-input
 :<- [:malli/user-input-root]
 :<- [::vfs-state/active-tab-file :malli]
 :<- [:malli/active-tab]
 :<- [::vfs-bind-target]
 (fn [[root active-file active-tab bind-target] _]
   (if (and active-file
            (or (= (or active-tab :inference) :inference)
                (and (= active-tab :validation) (= bind-target :data))))
     (or (:file/content active-file) "")
     (:inference-input root))))

(rf/reg-sub
 :malli/max-enum-values
 :<- [:malli/user-input-root]
 (fn [root _]
   (get root :max-enum-values 10)))

(rf/reg-sub
 :malli/inferred-schema
 :<- [:malli/component-root]
 (fn [root _]
   (:inferred-schema root)))

(rf/reg-sub
 :malli/active-tab
 :<- [:malli/component-root]
 (fn [root _]
   (:active-tab root)))

(rf/reg-sub
 :malli/input-format
 :<- [:malli/component-root]
 :<- [::vfs-state/active-tab-file :malli]
 :<- [:malli/active-tab]
 :<- [::vfs-bind-target]
 (fn [[root active-file active-tab bind-target] _]
   (if (and active-file
            (or (= (or active-tab :inference) :inference)
                (and (= active-tab :validation) (= bind-target :data))))
     (or (inferred-input-format (:file/path active-file) (:file/format active-file))
         (get root :input-format :edn))
     (get root :input-format :edn))))

(rf/reg-sub
 :malli/generation-samples
 :<- [:malli/component-root]
 (fn [root _]
   (get root :generation-samples 1)))

(rf/reg-sub
 :malli/generation-format
 :<- [:malli/component-root]
 (fn [root _]
   (get root :generation-format :edn)))

(rf/reg-sub
 :malli/validation-result
 :<- [:malli/component-root]
 (fn [root _]
   (:validation-result root)))

(rf/reg-sub
 :malli/json-schema-result
 :<- [:malli/component-root]
 (fn [root _]
   (:json-schema-result root)))

(rf/reg-sub
 ::vfs-bind-target
 :<- [:malli/component-root]
 :<- [::vfs-state/active-tab-path :malli]
 :<- [::vfs-state/active-tab-seq :malli]
 (fn [[root active-path active-seq] _]
   (let [override-path   (:vfs-bind-path root)
         override-target (:vfs-bind-target root)
         override-seq    (:vfs-bind-seq root)]
     (if (and override-target
              (= override-path active-path)
              (or (nil? override-seq) (= override-seq active-seq)))
       override-target
       (default-bind-target active-path)))))

;; Mobile view state
(rf/reg-event-db
 :malli/set-mobile-view-mode
 (fn [db [_ mode]]
   (assoc db ::mobile-view-mode mode)))

(rf/reg-sub
 ::mobile-view-mode
 (fn [db _]
   (get db ::mobile-view-mode :editor)))

(defn mobile-view-toggle [mode set-mode-fn]
  [:fieldset {:class (str "flex flex-row space-x-4 p-2 md:hidden justify-center border-0 border-b m-0 " t/bg-toolbar " " t/border-main)}
   [:legend {:class "sr-only"} "Mobile view mode"]
   [:label {:for "malli-mobile-view-editor" :class "flex items-center space-x-2 cursor-pointer"}
    [:input {:id "malli-mobile-view-editor"
             :type "radio"
             :name "malli-mobile-view-mode"
             :checked (= mode :editor)
             :on-change #(set-mode-fn :editor)
             :class "form-radio text-blue-600"}]
    [:span "Editor"]]
   [:label {:for "malli-mobile-view-portal" :class "flex items-center space-x-2 cursor-pointer"}
    [:input {:id "malli-mobile-view-portal"
             :type "radio"
             :name "malli-mobile-view-mode"
             :checked (= mode :portal)
             :on-change #(set-mode-fn :portal)
             :class "form-radio text-blue-600"}]
    [:span "Portal"]]])

;; Combined Subscriptions

(rf/reg-sub
 :malli/inference-view-state
 :<- [:malli/inference-input]
 :<- [:malli/inferred-schema]
 :<- [::datasets/items]
 :<- [:malli/input-format]
 :<- [:malli/max-enum-values]
 (fn [[inference-input inferred-schema datasets input-format max-enum-values] _]
   {:inference-input inference-input
    :inferred-schema inferred-schema
    :datasets datasets
    :input-format input-format
    :max-enum-values max-enum-values}))

(rf/reg-sub
 :malli/generation-view-state
 :<- [:malli/schema-text]
 :<- [:malli/generated-data]
 :<- [:malli/generation-samples]
 :<- [:malli/generation-format]
 (fn [[schema-text generated-data samples fmt] _]
   {:schema-text schema-text
    :generated-data generated-data
    :samples samples
    :gen-fmt fmt}))

(rf/reg-sub
 :malli/validation-view-state
 :<- [:malli/schema-text]
 :<- [:malli/inference-input]
 :<- [:malli/input-format]
 :<- [:malli/validation-result]
 (fn [[schema-text inference-input input-format validation-result] _]
   {:schema-text schema-text
    :inference-input inference-input
    :input-format input-format
    :validation-result validation-result}))

(rf/reg-sub
 :malli/json-schema-view-state
 :<- [:malli/schema-text]
 :<- [:malli/json-schema-result]
 (fn [[schema-text json-schema-result] _]
   {:schema-text schema-text
    :json-schema-result json-schema-result}))

;; UI components

(defn malli-output-panel
  "Renders a Malli output Portal panel with an inline VFS path input and
   'Save Output -> VFS' button.

  Args:
    opts (map):
      - :title (string): Output section label.
      - :output (any): Value submitted to Portal.
      - :default-path (string): Default VFS path for saving output.

  Returns:
    vector: A hiccup vector."
  [_]
  (r/with-let [path-state (r/atom {:for-default nil :value nil})]
    (fn [{:keys [title output default-path]}]
      (let [{:keys [for-default value]} @path-state
            cur-input (if (= for-default default-path)
                        (or value default-path "")
                        (or default-path ""))
            save-path (str/trim cur-input)
            out-str   (cond
                        (nil? output) ""
                        (string? output) output
                        :else (c-malli/pretty-print-str output))
            disabled? (or (str/blank? out-str) (str/blank? save-path))
            input-id  (str "malli-output-vfs-path-" (str/replace (str/lower-case (or title "output")) #"[^a-z0-9]+" "-"))]
        [:div {:class "flex-1 min-w-0 w-full h-full flex flex-col overflow-hidden"}
         [:div {:class (str "flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 border-b shrink-0 "
                            t/border-main " " t/bg-toolbar)}
          [:h2 {:class (str "text-xs font-semibold " t/text-accent)}
           (or title "Output")]
          [:form {:class "flex items-center gap-1.5"
                  :on-submit (fn [e]
                               (.preventDefault e)
                               (when-not disabled?
                                 (rf/dispatch [::vfs-state/create-file-from-buffer
                                               {:path save-path
                                                :content out-str}])))}
           [:label {:for input-id :class "sr-only"}
            (str (or title "Output") " VFS path")]
           [:input {:id input-id
                    :type "text"
                    :aria-label (str (or title "Output") " VFS path")
                    :class (str "w-44 text-xs py-0.5 px-2 min-h-[24px] font-mono rounded border "
                                t/bg-input " " t/text-primary " " t/border-default " "
                                t/border-focus " focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")
                    :value cur-input
                    :on-change #(reset! path-state {:for-default default-path
                                                    :value (.. % -target -value)})}]
           [c/button {:type "submit"
                      :size :xs
                      :disabled disabled?
                      :title (str "Save " (or title "output") " to Workspace VFS")}
            "Save Output → VFS"]]]
         [:div {:class "flex-1 min-h-0 relative w-full overflow-hidden"}
          [:div {:class "absolute inset-0"}
           [portal-panel output]]]]))))

(defn- dataset-loader-picker
  "Select a dataset into local state and load it on explicit button click."
  [datasets]
  (r/with-let [selected-id (r/atom "")]
    [:div {:class "flex items-center space-x-2"}
     [:label {:for "malli-load-dataset-select"
              :class (str "text-xs " t/text-secondary)}
      "Load:"]
     [c/select {:id "malli-load-dataset-select"
                :class "py-1 px-2 text-sm"
                :value @selected-id
                :on-change #(reset! selected-id (.. % -target -value))}
      [:option {:value ""} "Select Dataset..."]
      (for [[id ds] datasets]
        ^{:key id}
        [:option {:value id} (:name ds)])]
     [c/button {:type "button"
                :size :sm
                :disabled (str/blank? @selected-id)
                :on-click (fn []
                            (when-not (str/blank? @selected-id)
                              (rf/dispatch [:malli/load-dataset @selected-id])
                              (reset! selected-id "")))}
      "Load"]]))

(defn get-inference-props
  "Generates props for the unified view in Inference mode."
  [{:keys [inference-input inferred-schema datasets input-format max-enum-values vfs-file]}]
  (let [active-path (or (:path vfs-file) (:file/path vfs-file))
        vfs-fmt     (when active-path
                      (or (:file/format vfs-file)
                          (formats/format-from-filename active-path :text)))
        editor-val  (if active-path
                      (or (:file/content vfs-file) "")
                      (or inference-input ""))
        editor-key  (if active-path
                      (str active-path ":" (name (or vfs-fmt :text)))
                      "scratch:inference")
        fmt         (or input-format :edn)]
    {:actions [:<>
               [l/flex-row {:class "space-x-2 items-center flex-wrap gap-y-2"}
                [:div {:role "group" :aria-label "Input format" :class "flex items-center space-x-2"}
                 [c/button {:type "button"
                            :size :sm
                            :aria-pressed (= fmt :edn)
                            :variant (if (= fmt :edn) :primary nil)
                            :on-click #(rf/dispatch [:malli/set-input-format :edn])} "EDN"]
                 [c/button {:type "button"
                            :size :sm
                            :aria-pressed (= fmt :csv)
                            :variant (if (= fmt :csv) :primary nil)
                            :on-click #(rf/dispatch [:malli/set-input-format :csv])} "CSV"]
                 [c/button {:type "button"
                            :size :sm
                            :aria-pressed (= fmt :tsv)
                            :variant (if (= fmt :tsv) :primary nil)
                            :on-click #(rf/dispatch [:malli/set-input-format :tsv])} "TSV"]
                 [c/button {:type "button"
                            :size :sm
                            :aria-pressed (= fmt :json)
                            :variant (if (= fmt :json) :primary nil)
                            :on-click #(rf/dispatch [:malli/set-input-format :json])} "JSON"]
                 [c/button {:type "button"
                            :size :sm
                            :aria-pressed (= fmt :yaml)
                            :variant (if (= fmt :yaml) :primary nil)
                            :on-click #(rf/dispatch [:malli/set-input-format :yaml])} "YAML"]]
                (when (seq datasets)
                  [dataset-loader-picker datasets])

                [:div {:class "flex items-center gap-1 ml-2"}
                 [:label {:for "malli-max-enum-input" :class "text-xs"} "Max Enum:"]
                 [c/input {:id "malli-max-enum-input"
                           :type "number"
                           :class "w-16 py-1 px-2 text-sm"
                           :min "1"
                           :max "100"
                           :value (or max-enum-values 10)
                           :on-change #(rf/dispatch [:malli/set-max-enum-values (.. % -target -value)])}]]

                [c/button {:type "button"
                           :size :sm
                           :variant :primary
                           :on-click #(rf/dispatch [:malli/infer-schema])} "Infer Schema"]

                [:div {:class (str "ml-4 text-xs " t/text-secondary " hidden md:block")}
                 "CLI: " [:code {:class "bg-black/20 p-1 rounded"} "bb -x bb-web-ds-tools.cli.malli/infer"]]]]
     :title "Input Data"
     :wiki-key :malli
     :editor ^{:key editor-key}
     [editor/monaco-editor
      {:value editor-val
       :language (formats/monaco-language fmt)
       :options {:rulers [80] :lineNumbers "off"}
       :on-change (fn [val]
                    (when active-path
                      (rf/dispatch [::vfs-state/write-file active-path val]))
                    (rf/dispatch [:malli/update-inference-input val]))}]
     :output [malli-output-panel
              {:title "Inferred Schema"
               :output inferred-schema
               :default-path "/schemas/inferred.edn"}]}))

(defn get-generation-props
  "Generates props for the unified view in Generation mode."
  [{:keys [schema-text generated-data samples gen-fmt vfs-file]}]
  (let [active-path (or (:path vfs-file) (:file/path vfs-file))
        editor-val  (if active-path
                      (or (:file/content vfs-file) "")
                      (or schema-text ""))
        editor-key  (if active-path
                      (str active-path ":gen")
                      "scratch:gen")
        fmt         (or gen-fmt :edn)]
    {:actions [:<>
               [l/flex-row {:class "items-center gap-2 flex-wrap"}
                ;; Samples count
                [:div {:class "flex items-center gap-1"}
                 [:label {:for "malli-gen-samples-input" :class "text-xs"} "Samples:"]
                 [c/input {:id "malli-gen-samples-input"
                           :type "number"
                           :class "w-16 py-1 px-2 text-sm"
                           :min "1"
                           :max "100"
                           :value (or samples 1)
                           :on-change #(rf/dispatch [:malli/set-generation-samples (.. % -target -value)])}]]
                ;; Format selection
                [:div {:class "flex items-center gap-1"}
                 [:label {:for "malli-gen-format-select" :class "text-xs"} "Format:"]
                 [c/select {:id "malli-gen-format-select"
                            :class "py-1 px-2 text-sm"
                            :value fmt
                            :on-change #(rf/dispatch [:malli/set-generation-format (keyword (.. % -target -value))])}
                  [:option {:value "edn"} "EDN"]
                  [:option {:value "json"} "JSON"]]]
                ;; Generate Button
                [c/button {:type "button"
                           :size :sm
                           :variant :primary
                           :on-click #(rf/dispatch [:malli/parse-schema-and-generate])} "Generate"]
                [c/button {:type "button"
                           :size :sm
                           :on-click #(rf/dispatch [:malli/save-dataset])} "Save to Datasets"]

                [:div {:class (str "ml-4 text-xs " t/text-secondary " hidden md:block")}
                 "CLI: " [:code {:class "bg-black/20 p-1 rounded"} "bb -x bb-web-ds-tools.cli.malli/generate"]]]]
     :title "Schema (EDN)"
     :wiki-key :malli
     :editor ^{:key editor-key}
     [editor/monaco-editor
      {:value editor-val
       :language "clojure"
       :options {:rulers [80]}
       :on-change (fn [val]
                    (when active-path
                      (rf/dispatch [::vfs-state/write-file active-path val]))
                    (rf/dispatch [:malli/update-schema-text val]))}]
     :output [malli-output-panel
              {:title "Generated Data"
               :output generated-data
               :default-path (if (= fmt :edn) "/data/generated.edn" "/data/generated.json")}]}))

(defn get-validation-props
  "Generates props for the unified view in Validation mode."
  [{:keys [schema-text inference-input input-format validation-result vfs-file bind-target]}]
  (let [active-path (or (:path vfs-file) (:file/path vfs-file))
        bind        (or bind-target (default-bind-target active-path))
        schema-vfs? (boolean (and active-path (= bind :schema)))
        data-vfs?   (boolean (and active-path (= bind :data)))
        vfs-fmt     (when active-path
                      (or (:file/format vfs-file)
                          (formats/format-from-filename active-path :text)))
        fmt         (or input-format :edn)
        schema-val  (if schema-vfs?
                      (or (:file/content vfs-file) "")
                      (or schema-text ""))
        data-val    (if data-vfs?
                      (or (:file/content vfs-file) "")
                      (or inference-input ""))
        schema-key  (if schema-vfs?
                      (str active-path ":val-schema")
                      "scratch:val-schema")
        data-key    (if data-vfs?
                      (str active-path ":val-data:" (name (or vfs-fmt :text)))
                      "scratch:val-data")]
    {:actions [:<>
               [l/flex-row {:class "items-center gap-2 flex-wrap"}
                [c/button {:type "button"
                           :size :sm
                           :variant :primary
                           :on-click #(rf/dispatch [:malli/validate])} "Validate"]
                [:div {:class "flex items-center gap-1"}
                 [:label {:for "malli-val-data-format-select" :class "text-xs"} "Data Format:"]
                 [c/select {:id "malli-val-data-format-select"
                            :class "py-1 px-2 text-sm"
                            :aria-label "Validation data format"
                            :value (name fmt)
                            :on-change #(rf/dispatch [:malli/set-input-format (keyword (.. % -target -value))])}
                  [:option {:value "edn"} "EDN"]
                  [:option {:value "json"} "JSON"]
                  [:option {:value "yaml"} "YAML"]
                  [:option {:value "csv"} "CSV"]
                  [:option {:value "tsv"} "TSV"]]]
                [:div {:class (str "ml-4 text-xs " t/text-secondary " hidden md:block")}
                 "CLI: " [:code {:class "bg-black/20 p-1 rounded"} "bb -x bb-web-ds-tools.cli.malli/validate"]]]]
     :title (if schema-vfs? "Schema (EDN · VFS)" "Schema (EDN)")
     :wiki-key :malli
     :editor [:div {:class "flex flex-col h-full"}
              [:div {:class (str "flex-grow flex flex-col h-1/2 border-b " t/border-main)}
               ^{:key schema-key}
               [editor/monaco-editor
                {:value schema-val
                 :language "clojure"
                 :options {:rulers [80]}
                 :on-change (fn [val]
                              (when schema-vfs?
                                (rf/dispatch [::vfs-state/write-file active-path val]))
                              (rf/dispatch [:malli/update-schema-text val]))}]]
              [:div {:class "flex-grow flex flex-col h-1/2"}
               [:h2 {:class (str "block text-sm font-medium " t/text-secondary " mb-2")}
                (str "Data to Validate (" (formats/label fmt) ")"
                     (when data-vfs? " · VFS"))]
               [:div {:class "flex-grow rounded overflow-hidden"}
                ^{:key data-key}
                [editor/monaco-editor
                 {:value data-val
                  :language (formats/monaco-language fmt)
                  :options {:rulers [80]}
                  :on-change (fn [val]
                               (when data-vfs?
                                 (rf/dispatch [::vfs-state/write-file active-path val]))
                               (rf/dispatch [:malli/update-inference-input val]))}]]]]
     :output [portal-panel validation-result]}))

(defn get-json-schema-props
  "Generates props for the unified view in JSON Schema mode."
  [{:keys [schema-text json-schema-result vfs-file]}]
  (let [active-path (or (:path vfs-file) (:file/path vfs-file))
        editor-val  (if active-path
                      (or (:file/content vfs-file) "")
                      (or schema-text ""))
        editor-key  (if active-path
                      (str active-path ":json-schema")
                      "scratch:json-schema")]
    {:actions [:<>
               [c/button {:type "button"
                          :size :sm
                          :variant :primary
                          :on-click #(rf/dispatch [:malli/transform-json])} "Transform to JSON Schema"]]
     :title "Schema (EDN)"
     :wiki-key :malli
     :editor ^{:key editor-key}
     [editor/monaco-editor
      {:value editor-val
       :language "clojure"
       :options {:rulers [80]}
       :on-change (fn [val]
                    (when active-path
                      (rf/dispatch [::vfs-state/write-file active-path val]))
                    (rf/dispatch [:malli/update-schema-text val]))}]
     :output [malli-output-panel
              {:title "JSON Schema"
               :output json-schema-result
               :default-path "/data/transformed.json"}]}))

(defn- runtime-badge-view
  "Renders the compact VFS filename, format, and Validation Bind toggle badge."
  [{:keys [active-path active-file active-tab input-format bind-target]}]
  (if active-file
    (let [fname     (or (:file/name active-file) (vfs/file-name active-path))
          fmt       (or (:file/format active-file)
                        (formats/format-from-filename active-path :text))
          fmt-label (formats/label fmt)]
      [:div {:class "flex items-center gap-1.5 shrink-0"}
       [:span {:class (str "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono border "
                           t/bg-input " " t/border-default " " t/text-secondary)
               :title active-path}
        [:span {:class t/text-accent} fname]
        [:span "·"]
        [:span fmt-label]]
       (when (= active-tab :validation)
         [:div {:role "group"
                :aria-label "VFS bind target"
                :class (str "inline-flex items-center rounded border overflow-hidden " t/border-default)}
          [:span {:class (str "px-1.5 py-0.5 text-[11px] " t/bg-toolbar " " t/text-muted)}
           "Bind:"]
          [:button {:type "button"
                    :aria-pressed (= bind-target :schema)
                    :class (str "px-2 py-0.5 text-[11px] font-medium transition-colors "
                                (if (= bind-target :schema)
                                  (str t/bg-button-primary " " t/text-button-primary)
                                  (str t/bg-input " " t/text-secondary " hover:bg-white/5")))
                    :on-click #(rf/dispatch [::set-vfs-bind-target :schema])}
           "Schema"]
          [:button {:type "button"
                    :aria-pressed (= bind-target :data)
                    :class (str "px-2 py-0.5 text-[11px] font-medium border-l transition-colors "
                                t/border-default " "
                                (if (= bind-target :data)
                                  (str t/bg-button-primary " " t/text-button-primary)
                                  (str t/bg-input " " t/text-secondary " hover:bg-white/5")))
                    :on-click #(rf/dispatch [::set-vfs-bind-target :data])}
           "Data"]])])
    [:span {:class (str "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono border "
                        t/bg-input " " t/border-default " " t/text-secondary)}
     (str "Scratch · "
          (case active-tab
            :inference   (formats/label input-format)
            :generation  "EDN"
            :validation  (str "EDN + " (formats/label input-format))
            :json-schema "EDN"
            "EDN"))]))

(defn panel-render
  "Renders the main malli panel content including tabs and workspace shell.

  Returns:
    vector: A hiccup vector."
  []
  (let [active-tab   (or @(rf/subscribe [:malli/active-tab]) :inference)
        active-path  @(rf/subscribe [::vfs-state/active-tab-path :malli])
        active-file  @(rf/subscribe [::vfs-state/active-tab-file :malli])
        bind-target  @(rf/subscribe [::vfs-bind-target])
        tabs         [{:id :inference :label "Inference"}
                      {:id :generation :label "Generation"}
                      {:id :validation :label "Validation"}
                      {:id :json-schema :label "JSON Schema"}]
        view-state   (case active-tab
                       :inference   @(rf/subscribe [:malli/inference-view-state])
                       :generation  @(rf/subscribe [:malli/generation-view-state])
                       :validation  @(rf/subscribe [:malli/validation-view-state])
                       :json-schema @(rf/subscribe [:malli/json-schema-view-state])
                       @(rf/subscribe [:malli/inference-view-state]))
        input-format (or (:input-format view-state) :edn)
        schema-text  (:schema-text view-state)
        inf-input    (:inference-input view-state)
        active-buf   (if active-file
                       (or (:file/content active-file) "")
                       (case active-tab
                         :inference   (or inf-input "")
                         :generation  (or schema-text "")
                         :json-schema (or schema-text "")
                         :validation  (if (= bind-target :data)
                                        (or inf-input "")
                                        (or schema-text ""))
                         ""))
        save-path    (default-save-path-for-view active-tab active-path input-format bind-target)
        view-props   (case active-tab
                       :inference   (get-inference-props (assoc view-state :vfs-file active-file))
                       :generation  (get-generation-props (assoc view-state :vfs-file active-file))
                       :validation  (get-validation-props (assoc view-state :vfs-file active-file :bind-target bind-target))
                       :json-schema (get-json-schema-props (assoc view-state :vfs-file active-file))
                       (get-inference-props (assoc view-state :vfs-file active-file)))]
    [l/flex-col {:class "h-full w-full overflow-hidden"}
     ;; Tabs Navigation (Portaled to Top Bar)
     [nav/portal-to-top-bar
      [c/nav-tabs {:tabs tabs
                   :active-tab-id active-tab
                   :class "border-b-0 bg-transparent px-0 text-xs"
                   :on-change #(rf/dispatch [:bb-web-ds-tools.core/navigate :malli-tab {:tab (name %)} nil])}]]

     [ws-shell/workspace-shell
      {:view-key          :malli
       :scratch-label     "Scratch"
       :runtime-badge     [runtime-badge-view {:active-path  active-path
                                               :active-file  active-file
                                               :active-tab   active-tab
                                               :input-format input-format
                                               :bind-target  bind-target}]
       :on-select-file    (fn [entry]
                            (when-let [p (or (:file/path entry) (:path entry))]
                              (rf/dispatch [::open-vfs-file p])))
       :default-save-path save-path
       :on-save-as-file   (fn [path]
                            (rf/dispatch [::vfs-state/create-file-from-buffer
                                          {:path     path
                                           :content  active-buf
                                           :view-key :malli}]))}
      [:div {:class "flex-1 min-h-0 overflow-hidden"}
       [tool-view view-props]]]]))

(defn panel
  "Main component for the Malli Tools view. Initializes state on mount.

  Returns:
    vector: A hiccup vector."
  []
  [l/create-panel {:display-name "malli-panel"
                   :init-event [:malli/initialize]
                   :render-fn panel-render}])
