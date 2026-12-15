(ns bb-web-ds-tools.views.gemma
  (:require ["@mediapipe/tasks-genai" :as genai]
            [bb-web-ds-tools.components.common :as c]
            [bb-web-ds-tools.components.editor :as editor]
            [bb-web-ds-tools.components.navigation :as nav]
            [bb-web-ds-tools.components.tabs :as tabs]
            [bb-web-ds-tools.llm.core :as llm-core]
            [bb-web-ds-tools.llm.executor]
            [bb-web-ds-tools.llm.model-storage :as model-storage]
            [bb-web-ds-tools.portal :as portal]
            [bb-web-ds-tools.theme :as t]
            [bb-web-ds-tools.vfs.core :as vfs]
            [bb-web-ds-tools.vfs.state :as vfs-state]
            [bb-web-ds-tools.views.vega-lite.core :as vega-lite]
            [clojure.string :as str]
            [re-frame.core :as rf]
            [reagent.core :as r]))

;; Host handles kept strictly in the fx layer
(defonce llm-instance (atom nil))
(defonce ^:private download-controller (atom nil))

(def ^:private genai-wasm-base
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-genai@0.10.30/wasm")

(def ^:private sample-prompts
  [{:label "Analyze data in Clojure & plot dashboard"
    :lang  "clojure"
    :text  "Analyze the active workspace dataset in Clojure, save a summary CSV, and build a Dashboard Plot."}
   {:label "Convert CSV to EDN/JSON & infer Malli schema"
    :lang  "clojure"
    :text  "Inspect the workspace CSV, convert the summary to structured data, and infer a Malli schema."}
   {:label "Write Python analysis & Vega-Lite chart"
    :lang  "python"
    :text  "Write a Python pandas analysis script for the workspace dataset and create a Vega-Lite dashboard chart."}])

(defn- close-previous-llm! []
  (when-let [^js prev @llm-instance]
    (reset! llm-instance nil)
    (when (.-close prev)
      (try (.close prev) (catch :default _ nil)))))

(defn- create-llm-from-base-options! [base-opts label epoch]
  (-> (genai/FilesetResolver.forGenAiTasks genai-wasm-base)
      (.then (fn [genai-fileset]
               (genai/LlmInference.createFromOptions
                genai-fileset
                #js {:baseOptions base-opts})))
      (.then (fn [^js llm]
               (close-previous-llm!)
               (reset! llm-instance llm)
               (rf/dispatch [::model-loaded label epoch])))
      (.catch (fn [err]
                (rf/dispatch [::set-error (str "Failed to load model: " err)
                              {:kind :load :epoch epoch}])))))

;; Re-frame Effects

(rf/reg-fx
 ::load-model-fx
 (fn [model-source]
   (let [epoch (when (map? model-source) (:epoch model-source))]
     (cond
       (map? model-source)
       (case (:source model-source)
         :opfs
         (let [fname (:filename model-source)]
           (-> (model-storage/open-model-reader fname)
               (.then (fn [reader]
                        (create-llm-from-base-options! #js {:modelAssetBuffer reader} fname epoch)))
               (.catch (fn [err]
                         (rf/dispatch [::set-error (str "Failed to open cached OPFS model: " err)
                                       {:kind :load :epoch epoch}])))))

         :local-file
         (let [^js f (:file model-source)
               fname (or (:name model-source) (when f (.-name f)) "local-model")]
           (if-let [reader (model-storage/open-local-file-reader f)]
             (create-llm-from-base-options! #js {:modelAssetBuffer reader} fname epoch)
             (rf/dispatch [::set-error "Selected file does not support ReadableStream streaming."
                           {:kind :load :epoch epoch}])))

         (let [url (or (:url model-source) "")]
           (if (str/blank? url)
             (rf/dispatch [::set-error "Please provide a model URL, OPFS cached model, or local file."
                           {:kind :load :epoch epoch}])
             (create-llm-from-base-options! #js {:modelAssetPath url} url epoch))))

       (and (string? model-source) (not (str/blank? model-source)))
       (create-llm-from-base-options! #js {:modelAssetPath model-source} model-source epoch)

       :else
       (rf/dispatch [::set-error "Please provide a model URL, OPFS cached model, or local file."
                     {:kind :load :epoch epoch}])))))

(rf/reg-fx
 ::generate-response-fx
 (fn [arg]
   (let [{:keys [prompt epoch]} (if (map? arg) arg {:prompt arg})]
     (if-let [^js llm @llm-instance]
       (try
         (-> (js/Promise.resolve (.generateResponse llm prompt))
             (.then (fn [response]
                      (rf/dispatch [::handle-llm-response (str response) epoch])))
             (.catch (fn [err]
                       (rf/dispatch [::set-error (str "Generation failed: " err)
                                     {:kind :request :epoch epoch}]))))
         (catch js/Error e
           (rf/dispatch [::set-error (str "Generation failed: " e)
                         {:kind :request :epoch epoch}])))
       (rf/dispatch [::set-error "Model instance is not loaded."
                     {:kind :request :epoch epoch}])))))

(rf/reg-fx
 ::refresh-cached-models-fx
 (fn [_]
   (try
     (-> (model-storage/list-cached-models)
         (.then (fn [models]
                  (rf/dispatch [::set-cached-models models])))
         (.catch (fn [_]
                   (rf/dispatch [::set-cached-models []]))))
     (catch :default _
       (rf/dispatch [::set-cached-models []])))))

(rf/reg-fx
 ::download-model-fx
 (fn [{:keys [url filename epoch]}]
   (when-let [^js prev @download-controller]
     (try (.abort prev) (catch :default _ nil)))
   (let [ctrl (model-storage/create-abort-controller)]
     (reset! download-controller ctrl)
     (model-storage/download-model!
      {:url              url
       :filename         filename
       :abort-controller ctrl
       :on-progress      (fn [prog]
                           (rf/dispatch [::update-download (assoc prog :status :downloading) epoch]))
       :on-complete      (fn [info]
                           (when (= @download-controller ctrl)
                             (reset! download-controller nil))
                           (rf/dispatch [::update-download {:status       :completed
                                                            :filename     (:filename info)
                                                            :loaded-bytes (:size-bytes info)
                                                            :percent      100
                                                            :error        nil}
                                         epoch])
                           (rf/dispatch [::refresh-cached-models]))
       :on-error         (fn [msg]
                           (when (= @download-controller ctrl)
                             (reset! download-controller nil))
                           (rf/dispatch [::update-download {:status (if (= msg "Download cancelled.")
                                                                      :cancelled
                                                                      :error)
                                                            :error  msg}
                                         epoch]))}))))

(rf/reg-fx
 ::cancel-download-fx
 (fn [_]
   (when-let [^js ctrl @download-controller]
     (reset! download-controller nil)
     (try (.abort ctrl) (catch :default _ nil)))))

(rf/reg-fx
 ::delete-cached-model-fx
 (fn [filename]
   (-> (model-storage/delete-cached-model filename)
       (.then (fn [_]
                (rf/dispatch [::refresh-cached-models])))
       (.catch (fn [err]
                 (rf/dispatch [::set-error (str "Failed to delete cached model: " err)]))))))

(rf/reg-fx
 ::read-upload-files-fx
 (fn [files]
   (doseq [^js f files]
     (let [fname (.-name f)]
       (-> (.text f)
           (.then (fn [txt]
                    (rf/dispatch [::upload-vfs-file {:name fname :content txt}])))
           (.catch (fn [err]
                     (rf/dispatch [::set-error (str "Failed to read file " fname ": " err)]))))))))

(rf/reg-event-fx
 ::read-upload-files
 (fn [_ [_ files]]
   {:fx [[::read-upload-files-fx files]]}))

;; UI Helpers

(def ^:private format-icons
  {:csv      "📊"
   :tsv      "📊"
   :json     "📋"
   :edn      "🌿"
   :yaml     "📄"
   :markdown "📝"
   :clojure  "λ"
   :python   "🐍"
   :r        "📈"
   :sql      "🍯"
   :text     "📄"})

(defn- file-icon [fmt]
  (get format-icons fmt "📄"))

(defn- format-speed [bps]
  (if (and bps (pos? bps))
    (str (model-storage/format-bytes bps) "/s")
    "—"))

(defn- tool-result-badge [ok?]
  [:span {:class (str "px-1.5 py-0.5 rounded text-[10px] font-bold uppercase "
                      (if ok?
                        "bg-emerald-900/60 text-emerald-300 border border-emerald-700/60"
                        "bg-red-900/60 text-red-300 border border-red-700/60"))}
   (if ok? "OK" "ERROR")])

(defn- workspace-files-sorted [vfs-val]
  (when vfs-val
    (->> (vfs/workspace-files vfs-val)
         vals
         (filter #(= :file (:file/kind %)))
         (sort-by :file/path)
         vec)))

;; ---------------------------------------------------------------------------
;; Model Loader & Weight Downloader Component
;; ---------------------------------------------------------------------------

(defn model-loader
  "Renders the Gemma 4 / LiteRT model loader, OPFS downloader, local weight
   uploader, and Simulated Demo Mode toggle.

  Returns:
    vector: A hiccup vector."
  []
  (let [loading?-sub       (rf/subscribe [::loading?])
        error-sub          (rf/subscribe [::error])
        model-loaded?-sub  (rf/subscribe [::model-loaded?])
        demo-mode?-sub     (rf/subscribe [::demo-mode?])
        selected-preset-sub (rf/subscribe [::selected-preset])
        model-url-sub      (rf/subscribe [::model-url])
        opfs-sub           (rf/subscribe [::opfs-supported?])
        cached-models-sub  (rf/subscribe [::cached-models])
        download-sub       (rf/subscribe [::download])]
    (fn []
      (let [loading?        @loading?-sub
            error           @error-sub
            loaded?         @model-loaded?-sub
            demo?           @demo-mode?-sub
            selected-preset @selected-preset-sub
            model-url       (or @model-url-sub "")
            opfs?           @opfs-sub
            cached-models   @cached-models-sub
            download        (or @download-sub {})
            downloading?    (= :downloading (:status download))
            active-preset   (get llm-core/preset-by-id selected-preset)]
        [:div {:class "max-w-4xl mx-auto space-y-4"}
         ;; Demo Mode Banner
         [c/card {:class (str "p-4 border " t/border-accent)}
          [:div {:class "flex flex-col sm:flex-row sm:items-center justify-between gap-3"}
           [:div {:class "space-y-1"}
            [:div {:class "flex items-center gap-2"}
             [:span {:class "text-base"} "⚡"]
             [:h4 {:class (str "font-bold text-sm " t/text-accent)}
              "Zero-Download Gemma 4 Tool Workbench Simulator"]]
            [:p {:class (str "text-xs " t/text-secondary)}
             "Test Workspace VFS uploads, Clojure/Python/R code generation, Malli/HoneySQL tools, Dashboard Plots, and Portal immediately without downloading multi-GB weights."]]
           [:div {:class "flex items-center gap-2 shrink-0"}
            (when (or loaded? demo?)
              [c/button {:type "button"
                         :size :sm
                         :on-click #(rf/dispatch [::set-show-model-panel false])}
               "← Back to Workbench"])
            [c/button {:type "button"
                       :variant :primary
                       :size :sm
                       :on-click #(rf/dispatch [::set-demo-mode true])}
             "Enable Demo Mode (No Download)"]]]]

         ;; Main Model Loader & OPFS Downloader Card
         [c/card {:class "p-5 space-y-5"}
          [c/section-header "Load Gemma Model"
           [c/help-button
            {:href (nav/get-wiki-url :gemma)
             :title "Help: Gemma"
             :class "!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100"}]]

          ;; Preset Selection
          [:div {:class "space-y-2"}
           [:div {:class "flex items-center justify-between"}
            [:span {:class (str "text-xs font-semibold uppercase tracking-wider " t/text-secondary)}
             "Model Preset (Gemma 4 / LiteRT Web)"]
            (when active-preset
              [:span {:class (str "text-xs font-mono " t/text-muted)}
               (str "~" (:size-mb active-preset) " MB · ." (name (:format active-preset))
                    (when (:supports-webgpu? active-preset) " · WebGPU"))])]
           [:div {:class "grid grid-cols-1 sm:grid-cols-2 gap-2"}
            (for [{:keys [id label size-mb format recommended? supports-webgpu?]} llm-core/model-presets]
              (let [active? (= id selected-preset)]
                ^{:key id}
                [:button
                 {:type "button"
                  :aria-pressed active?
                  :class (str "text-left p-2.5 rounded border transition-colors text-xs "
                              (if active?
                                (str t/bg-input " " t/border-accent " " t/text-accent)
                                (str t/bg-input " " t/border-default " " t/text-primary " " t/bg-item-hover)))
                  :on-click #(rf/dispatch [::select-preset id])}
                 [:div {:class "flex items-center justify-between gap-2 font-semibold"}
                  [:span {:class "truncate"} label]
                  (when recommended?
                    [:span {:class "px-1.5 py-0.5 rounded text-[10px] bg-emerald-900/60 text-emerald-300 border border-emerald-700/60"}
                     "Recommended"])]
                 [:div {:class (str "mt-1 text-[11px] font-mono " t/text-muted)}
                  (str "~" size-mb " MB · ." (name format)
                       (if supports-webgpu? " · WebGPU" " · Archive"))]]))
            [:button
             {:type "button"
              :aria-pressed (= :custom selected-preset)
              :class (str "text-left p-2.5 rounded border transition-colors text-xs "
                          (if (= :custom selected-preset)
                            (str t/bg-input " " t/border-accent " " t/text-accent)
                            (str t/bg-input " " t/border-default " " t/text-primary " " t/bg-item-hover)))
              :on-click #(rf/dispatch [::select-preset :custom])}
             [:div {:class "font-semibold"} "Custom Model URL"]
             [:div {:class (str "mt-1 text-[11px] " t/text-muted)}
              "Enter any Hugging Face, local HTTP, or relative .task / .bin URL"]]]
           (when active-preset
             [:p {:class (str "text-xs " t/text-muted)}
              (:description active-preset)])]

          ;; URL Form + Load Gemma Model + Download to OPFS
          [:form {:on-submit (fn [e]
                               (.preventDefault e)
                               (rf/dispatch [::load-model model-url]))
                  :class "space-y-3"}
           [:div
            [:label {:for "gemma-model-url"
                     :class (str "block text-xs font-semibold mb-1 " t/text-secondary)}
             "Model Asset URL (.task / .litertlm / .bin)"]
            [:input {:id "gemma-model-url"
                     :type "url"
                     :name "url"
                     :auto-correct "off"
                     :auto-capitalize "none"
                     :spell-check false
                     :placeholder "Model URL (e.g. https://huggingface.co/.../gemma-4-E2B-it-web.task)"
                     :value model-url
                     :on-change #(rf/dispatch [::set-model-url (.. % -target -value)])
                     :class (str "w-full font-mono text-xs " t/bg-input " " t/text-primary " border " t/border-default
                                 " rounded p-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")}]]

           [:div {:class "flex flex-wrap items-center gap-2"}
            [c/button {:type "submit"
                       :variant :primary
                       :disabled (or loading? (str/blank? model-url))}
             (if loading? "Loading Model..." "Load Gemma Model")]

            (if downloading?
              [c/button {:type "button"
                         :variant :danger
                         :on-click #(rf/dispatch [::cancel-download])}
               "Cancel Download"]
              [c/button {:type "button"
                         :disabled (or (not opfs?) (str/blank? model-url))
                         :title (if opfs?
                                  "Stream weights chunk-by-chunk into browser OPFS cache"
                                  "OPFS is unavailable in this browser")
                         :on-click #(rf/dispatch [::start-download {:url model-url}])}
               "Download to OPFS"])

            ;; Local Weight File Picker (.task / .litertlm / .bin)
            [:label {:class (str "inline-flex items-center gap-1.5 cursor-pointer py-2 px-4 text-sm font-bold rounded shadow-sm transition-all duration-200 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 "
                                 t/bg-button " " t/bg-button-hover " " t/text-button)}
             [:span "Upload Local Weights (.task / .litertlm / .bin)"]
             [:input {:type "file"
                      :accept ".task,.litertlm,.bin,.tflite"
                      :class "sr-only"
                      :on-change (fn [e]
                                   (when-let [f (.item (.. e -target -files) 0)]
                                     (rf/dispatch [::load-local-file f]))
                                   (set! (.. e -target -value) ""))}]]]

           ;; Download Progress Bar
           (when (#{:downloading :completed :error :cancelled} (:status download))
             [:div {:class (str "p-3 rounded border " t/border-default " " t/bg-input " space-y-2 text-xs")}
              [:div {:class "flex items-center justify-between gap-2"}
               [:span {:class "font-mono truncate"}
                (str (case (:status download)
                       :downloading "Downloading to OPFS: "
                       :completed "Cached in OPFS: "
                       :cancelled "Cancelled: "
                       :error "Download error: "
                       "")
                     (:filename download))]
               [:span {:class "font-mono shrink-0"}
                (if (= :downloading (:status download))
                  (str (model-storage/format-bytes (:loaded-bytes download))
                       (when (:total-bytes download)
                         (str " / " (model-storage/format-bytes (:total-bytes download))))
                       " · " (format-speed (:speed-bps download)))
                  (when (:loaded-bytes download)
                    (model-storage/format-bytes (:loaded-bytes download))))]]
              (when (= :downloading (:status download))
                [:progress (cond-> {:aria-label (str "Downloading " (or (:filename download) "model") " to OPFS")
                                    :class "w-full h-2"}
                             (:total-bytes download)
                             (assoc :max 100 :value (or (:percent download) 0)))])
              (when-let [dl-err (:error download)]
                [:div {:role "alert" :class t/text-danger} dl-err])])]

          ;; Cached OPFS Models List
          [:div {:class (str "pt-3 border-t " t/border-subtle " space-y-2")}
           [:div {:class "flex items-center justify-between"}
            [:div {:class "flex items-center gap-2"}
             [:span {:class (str "text-xs font-semibold uppercase tracking-wider " t/text-secondary)}
              "Cached OPFS Models"]
             [:span {:class (str "text-[11px] font-mono px-1.5 py-0.5 rounded " t/bg-input " " t/text-muted)}
              (if opfs? "OPFS Ready" "OPFS Unavailable")]]
            (when opfs?
              [c/button {:size :xs
                         :type "button"
                         :on-click #(rf/dispatch [::refresh-cached-models])}
               "Refresh"])]
           (if (seq cached-models)
             [:div {:class "space-y-1.5"}
              (for [{:keys [name size-bytes]} cached-models]
                ^{:key name}
                [:div {:class (str "flex items-center justify-between gap-2 p-2 rounded border "
                                   t/border-default " " t/bg-input " text-xs")}
                 [:div {:class "min-w-0 flex items-center gap-2"}
                  [:span "💾"]
                  [:span {:class "font-mono truncate"} name]
                  [:span {:class (str "font-mono text-[11px] " t/text-muted)}
                   (model-storage/format-bytes size-bytes)]]
                 [:div {:class "flex items-center gap-1.5 shrink-0"}
                  [c/button {:size :xs
                             :variant :primary
                             :type "button"
                             :aria-label (str "Load " name)
                             :disabled loading?
                             :on-click #(rf/dispatch [::load-opfs-model name])}
                   "Load"]
                  [c/button {:size :xs
                             :variant :danger
                             :type "button"
                             :aria-label (str "Delete " name)
                             :on-click #(rf/dispatch [::delete-cached-model name])}
                   "Delete"]]])]
             [:p {:class (str "text-xs italic " t/text-muted)}
              (if opfs?
                "No cached models in OPFS yet. Click \"Download to OPFS\" or upload local weights above."
                "Origin Private File System is unavailable in this environment. You can still load a local file directly or enable Demo Mode.")])]

          (when error
            [:div {:role "alert"
                   :class (str t/text-danger " p-3 " t/bg-input " border " t/border-default " rounded text-xs")}
             error])]]))))

;; ---------------------------------------------------------------------------
;; Workbench Left Pane: Workspace VFS Uploader, Controls & Chat/Tool Activity
;; ---------------------------------------------------------------------------

(defn- workspace-uploader-card [vfs-val draft-prompt]
  (let [workspaces @(rf/subscribe [::vfs-state/workspaces])
        active-ws  @(rf/subscribe [::vfs-state/active-workspace])
        files      (workspace-files-sorted vfs-val)]
    [c/card {:class "p-3 space-y-2.5 border border-white/10"}
     [:div {:class "flex flex-wrap items-center justify-between gap-2"}
      [:div {:class "flex items-center gap-2"}
       [:span {:class (str "text-xs font-bold uppercase tracking-wider " t/text-accent)}
        "Workspace VFS"]
       (when active-ws
         [:span {:class (str "text-xs font-mono px-2 py-0.5 rounded " t/bg-input " " t/text-secondary)}
          (str "📂 " (:workspace/name active-ws) " · " (count files) " files")])]

      [:div {:class "flex items-center gap-2"}
       (when (seq workspaces)
         [:select {:aria-label "Active Workspace VFS"
                   :class (str "text-xs py-1 px-2 rounded border " t/bg-input " " t/text-primary " " t/border-default)
                   :value (or (:workspace/id active-ws) "")
                   :title "Switch active Workspace VFS"
                   :on-change #(rf/dispatch [::vfs-state/switch-workspace (.. % -target -value)])}
          (for [ws workspaces]
            ^{:key (:workspace/id ws)}
            [:option {:value (:workspace/id ws)} (:workspace/name ws)])])
       [:label {:class (str "cursor-pointer text-xs px-2.5 py-1 rounded font-semibold transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 "
                            t/bg-button-primary " " t/bg-button-primary-hover " " t/text-button-primary)}
        [:span "+ Upload Files"]
        [:input {:type "file"
                 :multiple true
                 :accept ".csv,.tsv,.json,.edn,.yaml,.yml,.md,.txt,.clj,.py,.r,.R,.sql"
                 :class "sr-only"
                 :on-change (fn [e]
                              (let [file-list (.. e -target -files)
                                    files     (vec (for [i (range (.-length file-list))
                                                         :let [f (.item file-list i)]
                                                         :when f]
                                                     f))]
                                (when (seq files)
                                  (rf/dispatch [::read-upload-files files]))
                                (set! (.. e -target -value) "")))}]]]]

     ;; Workspace File Chips
     (if (seq files)
       [:div {:class "flex flex-wrap gap-1.5 max-h-24 overflow-y-auto"}
        (for [{:file/keys [path format content]} files]
          ^{:key path}
          [:button
           {:type "button"
            :title (str "Click to reference " path " in prompt (" (count (or content "")) " chars)")
            :class (str "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono border transition-colors "
                        t/bg-input " " t/border-default " " t/text-primary " " t/bg-item-hover)
            :on-click #(rf/dispatch [::set-draft-prompt
                                     (if (str/blank? draft-prompt)
                                       (str "Analyze " path " ")
                                       (str draft-prompt " " path))])}
           [:span (file-icon format)]
           [:span path]])]
       [:div {:class (str "text-xs italic " t/text-muted)}
        "No files in active workspace yet. Upload CSV, JSON, EDN, or code files above."])]))

(def ^:private tool-result-actions
  {"plot_vega_lite"
   (fn [_]
     [{:label "Plot" :dispatch [::set-active-output-tab :plots]}
      {:label "Portal" :dispatch [::set-active-output-tab :portal]}])
   "code_write"
   (fn [res]
     [{:label "Editor"
       :on-click #(do (rf/dispatch [::select-code-path (:path res)])
                      (rf/dispatch [::set-active-output-tab :code]))}
      {:label "Open REPL"
       :variant :primary
       :dispatch [::open-code-in-tab (:path res)]}])
   "vfs_write_data"
   (fn [_]
     [{:label "Datasets" :dispatch [:bb-web-ds-tools.core/navigate :datasets]}])
   "malli_infer"
   (fn [_]
     [{:label "Malli" :dispatch [:bb-web-ds-tools.core/navigate :malli]}])
   "honeysql_compile"
   (fn [_]
     [{:label "HoneySQL" :dispatch [:bb-web-ds-tools.core/navigate :honeysql]}])})

(def ^:private default-tool-actions
  (fn [_]
    [{:label "Workspaces" :dispatch [:bb-web-ds-tools.core/navigate :workspaces]}]))

(defn- tool-activity-cards [activity]
  (let [{:keys [id tool-calls parse-errors results executed?]} activity]
    [:div {:class "mt-2 space-y-1.5 text-left"}
     (when (seq parse-errors)
       [:div {:class "p-2 rounded bg-amber-950/50 border border-amber-700/50 text-[11px] text-amber-200 space-y-0.5"}
        (for [[i err] (map-indexed vector parse-errors)]
          ^{:key i}
          [:div (str "⚠ " err)])])

     (if executed?
       (for [[i res] (map-indexed vector results)]
         ^{:key (or (:call/id res) i)}
         [:div {:class (str "p-2.5 rounded border text-xs space-y-1.5 "
                            t/bg-input " " t/border-default)}
          [:div {:class "flex flex-wrap items-center justify-between gap-1.5"}
           [:div {:class "flex flex-wrap items-center gap-1.5"}
            [tool-result-badge (:ok? res)]
            [:span {:class (str "font-mono font-bold " t/text-accent)} (:tool res)]
            (when-let [lang (:lang res)]
              [:span {:class "px-1.5 py-0.5 rounded text-[10px] font-mono bg-blue-950/60 text-blue-300 border border-blue-700/50"}
               lang])
            (when-let [p (:path res)]
              [:span {:class (str "px-1.5 py-0.5 rounded text-[10px] font-mono " t/bg-card " " t/text-secondary)}
               p])]
           (when (:ok? res)
             (let [actions-fn (get tool-result-actions (:tool res) default-tool-actions)]
               [:div {:class "flex items-center gap-1"}
                (for [{:keys [label variant dispatch on-click]} (actions-fn res)]
                  ^{:key label}
                  [c/button (cond-> {:size :xs
                                     :type "button"
                                     :on-click (or on-click #(rf/dispatch dispatch))}
                              variant (assoc :variant variant))
                   label])]))]
          [:div {:class (str "text-[11px] " (if (:ok? res) t/text-secondary t/text-danger))}
           (or (:summary res) (:error res))]])

       ;; Pending unexecuted tool calls (when auto-execute? is false)
       (when (seq tool-calls)
         [:div {:class (str "p-2.5 rounded border space-y-2 " t/bg-input " " t/border-accent)}
          [:div {:class "flex items-center justify-between gap-2"}
           [:span {:class (str "text-xs font-semibold " t/text-accent)}
            (str (count tool-calls) " pending tool call(s)")]
           [c/button {:size :xs
                      :variant :primary
                      :type "button"
                      :on-click #(rf/dispatch [::apply-tool-activity id])}
            "Apply Tools"]]
          (for [call tool-calls]
            ^{:key (:id call)}
            [:div {:class "flex items-center gap-2 text-[11px] font-mono"}
             [:span {:class (if (:valid? call) "text-amber-300" "text-red-400")}
              (if (:valid? call) "⏳" "✗")]
             [:span {:class "font-bold"} (:tool call)]
             (when-let [p (get-in call [:args :path])]
               [:span {:class t/text-muted} p])])]))]))

;; ---------------------------------------------------------------------------
;; Workbench Right Pane: Plots / Portal / Generated Code
;; ---------------------------------------------------------------------------

(defn- dashboard-plots-tab [plots]
  [:div {:class "h-full flex flex-col gap-3 overflow-y-auto p-3"}
   [:div {:class "flex items-center justify-between"}
    [:span {:class (str "text-xs font-semibold " t/text-secondary)}
     (if (seq plots)
       (str (count plots) " Dashboard Plot(s)")
       "No Dashboard Plots yet")]
    (when (seq plots)
      [c/button {:size :xs
                 :type "button"
                 :on-click #(rf/dispatch [::clear-plots])}
       "Clear Plots"])]

   (if (seq plots)
     (for [plot (reverse plots)]
       ^{:key (:id plot)}
       [c/card {:class (str "p-3 space-y-2.5 border " t/border-default)}
        [:div {:class "flex flex-wrap items-center justify-between gap-2"}
         [:div {:class "min-w-0 flex items-center gap-2"}
          [:span {:class "text-sm"} "📈"]
          [:h4 {:class (str "font-bold text-sm truncate " t/text-accent)}
           (or (:title plot) "Dashboard Plot")]
          (when-let [p (:path plot)]
            [:span {:class (str "text-[11px] font-mono px-2 py-0.5 rounded " t/bg-input " " t/text-secondary)}
             p])
          [:span {:class (str "text-[11px] font-mono " t/text-muted)}
           (str (count (:data plot)) " rows")]]
         [:div {:class "flex items-center gap-1.5"}
          [c/button {:size :xs
                     :type "button"
                     :on-click #(rf/dispatch [::send-plot-to-portal plot])}
           "Send to Portal"]
          [c/button {:size :xs
                     :variant :primary
                     :type "button"
                     :on-click #(rf/dispatch [::open-plot-in-vega-lite plot])}
           "Open in Vega-Lite"]]]
        [:div {:class "bg-white rounded p-2 h-[320px] w-full overflow-hidden border border-black/10"}
         [vega-lite/vega-viz {:spec-edn (:spec-edn plot)
                              :data     (vec (or (:data plot) []))}]]])
     [:div {:class (str "flex-1 flex flex-col items-center justify-center text-center p-8 border border-dashed rounded "
                        t/border-default " " t/text-muted)}
      [:div {:class "text-3xl mb-2"} "📊"]
      [:p {:class "text-sm font-medium mb-1"} "No Dashboard Plots generated yet"]
      [:p {:class "text-xs max-w-md"}
       "Ask Gemma to analyze a workspace dataset or click one of the quick sample prompts on the left. Generated Vega-Lite v5 charts render live here and are submitted to Portal."]])])

(defn- portal-tab [plots]
  [:div {:class "h-full flex flex-col"}
   [:div {:class (str "flex items-center justify-between px-3 py-2 border-b " t/border-subtle " " t/bg-toolbar)}
    [:span {:class (str "text-xs font-medium " t/text-secondary)}
     "Live Portal Inspector (Vega-Lite Plots & Structured Tool Outputs)"]
    (when-let [latest (peek plots)]
      [c/button {:size :xs
                 :variant :primary
                 :type "button"
                 :on-click #(rf/dispatch [::send-plot-to-portal latest])}
       "Submit Latest Plot"])]
   [:div {:class "flex-1 min-h-[460px] overflow-auto"}
    [portal/portal-frame]]])

(defn- generated-code-tab [generated-code selected-code-path]
  (let [active-code (or (some #(when (= (:path %) selected-code-path) %) generated-code)
                        (peek generated-code))]
    [:div {:class "h-full flex flex-col gap-2 p-3"}
     (if (seq generated-code)
       [:<>
        ;; Generated files selector
        [:div {:class "flex flex-wrap items-center gap-1.5"}
         (for [{:keys [path lang]} generated-code]
           (let [active? (= path (:path active-code))]
             ^{:key path}
             [:button
              {:type "button"
               :aria-pressed active?
               :class (str "px-2.5 py-1 rounded text-xs font-mono border transition-colors "
                           (if active?
                             (str t/bg-button-primary " " t/text-button-primary " " t/border-accent)
                             (str t/bg-input " " t/text-primary " " t/border-default " " t/bg-item-hover)))
               :on-click #(rf/dispatch [::select-code-path path])}
              (str (case lang "clojure" "λ " "python" "🐍 " "r" "📈 " "📄 ") path)]))]

        ;; Toolbar for active generated file
        (when active-code
          [:div {:class (str "flex flex-wrap items-center justify-between gap-2 p-2 rounded border "
                             t/border-default " " t/bg-toolbar)}
           [:div {:class "flex items-center gap-2 min-w-0"}
            [:span {:class (str "font-mono text-xs font-bold truncate " t/text-accent)}
             (:path active-code)]
            [:span {:class "px-1.5 py-0.5 rounded text-[10px] font-mono uppercase bg-blue-950/60 text-blue-300 border border-blue-700/50"}
             (:lang active-code)]]
           [:div {:class "flex items-center gap-1.5"}
            [c/button {:size :xs
                       :type "button"
                       :on-click #(rf/dispatch [::save-generated-code-to-vfs (:path active-code)])}
             "Save to Workspace"]
            [c/button {:size :xs
                       :variant :primary
                       :type "button"
                       :on-click #(rf/dispatch [::open-code-in-tab (:path active-code)])}
             "Load & Open in Code Tab"]]])

        ;; Live Editable Monaco Editor
        (when active-code
          [:div {:class (str "flex-1 min-h-[420px] relative rounded overflow-hidden border " t/border-default)}
           ^{:key (:path active-code)}
           [editor/monaco-editor
            {:value      (or (:code active-code) "")
             :language   (or (:lang active-code) "clojure")
             :aria-label (str (or (:path active-code) "Generated code")
                              " (" (or (:lang active-code) "clojure") " editor)")
             :options    {:minimap {:enabled false} :rulers [80] :lineNumbers "on"}
             :on-change  [::update-generated-code (:path active-code)]}]])]
       [:div {:class (str "flex-1 flex flex-col items-center justify-center text-center p-8 border border-dashed rounded "
                          t/border-default " " t/text-muted)}
        [:div {:class "text-3xl mb-2"} "λ"]
        [:p {:class "text-sm font-medium mb-1"} "No Generated Code yet"]
        [:p {:class "text-xs max-w-md"}
         "Gemma prefers writing idiomatic Clojure (or Python / R when selected), saving scripts to Workspace VFS, and loading them directly into the Code REPL."]])]))

;; ---------------------------------------------------------------------------
;; Main Chat & Split Tool Workbench Component
;; ---------------------------------------------------------------------------

(defn chat-interface
  "Renders the split Gemma 4 Tool Workbench: Workspace VFS uploader, prompt
   controls, chat & tool cards on the left; Dashboard Plots, Portal, and
   Generated Code Monaco editor on the right.

  Returns:
    vector: A hiccup vector."
  []
  (let [messages-sub           (rf/subscribe [::messages])
        loading?-sub           (rf/subscribe [::loading?])
        error-sub              (rf/subscribe [::error])
        demo-mode?-sub         (rf/subscribe [::demo-mode?])
        loaded-name-sub        (rf/subscribe [::loaded-model-name])
        preferred-lang-sub     (rf/subscribe [::preferred-lang])
        auto-execute?-sub      (rf/subscribe [::auto-execute?])
        draft-prompt-sub       (rf/subscribe [::draft-prompt])
        active-output-tab-sub  (rf/subscribe [::active-output-tab])
        plots-sub              (rf/subscribe [::plots])
        generated-code-sub     (rf/subscribe [::generated-code])
        selected-code-path-sub (rf/subscribe [::selected-code-path])
        tool-activity-sub      (rf/subscribe [::tool-activity])
        vfs-sub                (rf/subscribe [::vfs-state/vfs])
        messages-ref           (atom nil)
        last-msg-count         (atom 0)
        scroll-if-new!         (fn []
                                 (let [cnt (count (or @messages-sub []))]
                                   (when (and @messages-ref (> cnt @last-msg-count))
                                     (set! (.-scrollTop ^js @messages-ref)
                                           (.-scrollHeight ^js @messages-ref)))
                                   (reset! last-msg-count cnt)))]
    (r/create-class
     {:display-name "gemma-chat-interface"
      :component-did-mount (fn [_] (scroll-if-new!))
      :component-did-update (fn [_ _] (scroll-if-new!))
      :reagent-render
      (fn []
        (let [messages           (or @messages-sub [])
              loading?           @loading?-sub
              error              @error-sub
              demo-mode?         @demo-mode?-sub
              loaded-name        @loaded-name-sub
              preferred-lang     (or @preferred-lang-sub "clojure")
              auto-execute?      @auto-execute?-sub
              draft-prompt       (or @draft-prompt-sub "")
              active-output-tab  (or @active-output-tab-sub :plots)
              plots              (or @plots-sub [])
              generated-code     (or @generated-code-sub [])
              selected-code-path @selected-code-path-sub
              tool-activity      (or @tool-activity-sub [])
              activity-by-msg    (group-by :msg-idx tool-activity)
              vfs-val            @vfs-sub]
          [:div {:class "flex flex-col h-full gap-3"}
           ;; Workbench Header Bar
           [c/card {:class (str "px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border " t/border-default)}
            [:div {:class "flex items-center gap-2.5 min-w-0"}
             [:span {:class "text-lg"} "🤖"]
             [:h3 {:class (str "font-bold text-base truncate " t/text-accent)}
              "Gemma 4 Tool Workbench"]
             [c/help-button
              {:href (nav/get-wiki-url :gemma)
               :title "Help: Gemma"
               :class "!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100"}]
             [:span {:class (str "px-2 py-0.5 rounded text-[11px] font-semibold "
                                 (if demo-mode?
                                   "bg-emerald-900/60 text-emerald-300 border border-emerald-700/60"
                                   "bg-blue-900/60 text-blue-300 border border-blue-700/60"))}
              (if demo-mode?
                "Demo Mode (Offline Simulator)"
                (str "Model: " (or loaded-name "Loaded")))]]

            [:div {:class "flex flex-wrap items-center gap-2"}
             (if demo-mode?
               [c/button {:size :xs
                          :type "button"
                          :on-click #(rf/dispatch [::set-demo-mode false])}
                "Exit Demo Mode"]
               [c/button {:size :xs
                          :type "button"
                          :on-click #(rf/dispatch [::set-demo-mode true])}
                "Enable Demo Mode"])
             [c/button {:size :xs
                        :type "button"
                        :on-click #(rf/dispatch [::set-show-model-panel true])}
              "Model & Weights"]]]

           ;; Split Workbench Body
           [:div {:class "flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 min-h-[580px]"}
            ;; Left Pane (5 cols): VFS Uploader, Prompt Controls, Chat & Tool Cards
            [:div {:class "lg:col-span-5 flex flex-col gap-3 min-h-[540px]"}
             [workspace-uploader-card vfs-val draft-prompt]

             [c/card {:class (str "flex-1 flex flex-col p-3 gap-2.5 border " t/border-default " min-h-[380px]")}
              ;; Prompt Options Bar
              [:div {:class "flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10"}
               [:div {:class "flex items-center gap-2"}
                [:label {:for "gemma-code-lang"
                         :class (str "text-xs font-semibold " t/text-secondary)}
                 "Code Lang:"]
                [c/select {:id "gemma-code-lang"
                           :class "py-1 px-2 text-xs"
                           :value preferred-lang
                           :on-change #(rf/dispatch [::set-preferred-lang (.. % -target -value)])}
                 [:option {:value "clojure"} "Clojure (Preferred)"]
                 [:option {:value "python"} "Python (Pyodide)"]
                 [:option {:value "r"} "R (WebR)"]]]
               [:label {:class "flex items-center gap-1.5 text-xs cursor-pointer select-none"}
                [:input {:type "checkbox"
                         :checked auto-execute?
                         :on-change #(rf/dispatch [::set-auto-execute (.. % -target -checked)])}]
                [:span {:class t/text-secondary} "Auto-execute tools"]]]

              ;; Quick Sample Prompt Pills
              [:div {:class "flex flex-wrap gap-1.5"}
               (for [{:keys [label lang text]} sample-prompts]
                 ^{:key label}
                 [:button
                  {:type "button"
                   :class (str "text-[11px] px-2 py-1 rounded border transition-colors text-left "
                               t/bg-input " " t/border-default " " t/text-secondary " " t/bg-item-hover)
                   :on-click (fn []
                               (rf/dispatch [::set-preferred-lang lang])
                               (rf/dispatch [::set-draft-prompt text]))}
                  label])]

              ;; Chat & Tool Activity Timeline
              [:div.messages
               {:ref #(reset! messages-ref %)
                :role "log"
                :aria-live "polite"
                :aria-relevant "additions"
                :class (str "flex-1 " t/bg-input " border " t/border-default
                            " rounded-lg p-3 overflow-y-auto custom-scrollbar min-h-[220px] max-h-[420px] space-y-3")}
               (if (empty? messages)
                 [:div {:class (str "h-full flex flex-col items-center justify-center text-center p-4 " t/text-muted)}
                  [:div {:class "text-2xl mb-1"} "💬"]
                  [:p {:class "text-xs max-w-sm"}
                   "Upload a CSV/JSON/EDN file above or pick a sample prompt pill, then send a message to generate code, datasets, schemas, and Dashboard Plots."]]
                 (for [[idx msg] (map-indexed vector messages)]
                   (let [user?      (= :user (:role msg))
                         activities (get activity-by-msg idx)]
                     ^{:key idx}
                     [:div {:class (str "space-y-1 " (if user? "text-right" "text-left"))}
                      [:div {:class (str "inline-block px-3 py-2 rounded-lg max-w-[92%] text-xs whitespace-pre-wrap "
                                         (if user?
                                           (str t/bg-button-primary " " t/text-button-primary)
                                           (str t/bg-card " " t/text-primary " border " t/border-default)))}
                       [:div {:class "text-[10px] opacity-75 mb-0.5 font-bold"}
                        (if user? "You" "Gemma")]
                       [:span (:content msg)]]
                      (when (seq activities)
                        (for [act activities]
                          ^{:key (:id act)}
                          [tool-activity-cards act]))])))]

              (when error
                [:div {:role "alert"
                       :class (str t/text-danger " px-3 py-2 text-xs " t/bg-input " border " t/border-default " rounded")}
                 error])

              ;; Prompt Input Area
              [:form {:on-submit (fn [e]
                                   (.preventDefault e)
                                   (when-not (or loading? (str/blank? draft-prompt))
                                     (rf/dispatch [::send-message draft-prompt])))
                      :class "space-y-1"}
               [:label {:for "gemma-chat-input" :class "sr-only"} "Prompt for Gemma"]
               [:div {:class "flex gap-2 items-end"}
                [:textarea {:id "gemma-chat-input"
                            :name "text"
                            :enter-key-hint "send"
                            :value draft-prompt
                            :on-change #(rf/dispatch [::set-draft-prompt (.. % -target -value)])
                            :on-key-down (fn [e]
                                           (when (and (= "Enter" (.-key e))
                                                      (or (.-ctrlKey e) (.-metaKey e)))
                                             (.preventDefault e)
                                             (when-not (or loading? (str/blank? draft-prompt))
                                               (rf/dispatch [::send-message draft-prompt]))))
                            :class (str "flex-1 " t/bg-input " " t/text-primary " border " t/border-default
                                        " rounded p-2.5 min-h-[5rem] h-20 text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 resize-y")
                            :placeholder "Ask Gemma to analyze workspace files, write Clojure/Python/R, or plot Vega-Lite charts..."
                            :disabled loading?}]
                [c/button {:type "submit"
                           :variant :primary
                           :disabled (or loading? (str/blank? draft-prompt))
                           :class "h-20 px-6"}
                 (if loading? "Running..." "Send")]]
               [:p {:class (str "text-[11px] " t/text-muted)}
                "Ctrl/Cmd+Enter to send"]]]]

            ;; Right Pane (7 cols): 3-Tab Split Workbench Output
            [:div {:class "lg:col-span-7 flex flex-col min-h-[540px]"}
             [c/card {:class (str "flex-1 flex flex-col overflow-hidden border " t/border-default)}
              [tabs/tabs {:tabs          [{:id :plots :label (str "Dashboard Plots"
                                                                  (when (seq plots) (str " (" (count plots) ")")))}
                                          {:id :portal :label "Portal"}
                                          {:id :code :label (str "Generated Code"
                                                                 (when (seq generated-code) (str " (" (count generated-code) ")")))}]
                          :active-tab-id active-output-tab
                          :on-change     #(rf/dispatch [::set-active-output-tab %])}]
              [:div {:class "flex-1 overflow-hidden"}
               (case active-output-tab
                 :plots  [dashboard-plots-tab plots]
                 :portal [portal-tab plots]
                 :code   [generated-code-tab generated-code selected-code-path]
                 [dashboard-plots-tab plots])]]]]]))})))

;; ---------------------------------------------------------------------------
;; Main View Panel
;; ---------------------------------------------------------------------------

(defn panel
  "Renders the main Gemma view panel.

  Returns:
    vector: A hiccup vector."
  []
  (let [loaded?-sub    (rf/subscribe [::model-loaded?])
        demo?-sub      (rf/subscribe [::demo-mode?])
        show-panel-sub (rf/subscribe [::show-model-panel?])]
    (r/create-class
     {:display-name "gemma-panel"
      :component-did-mount #(rf/dispatch [::initialize])
      :reagent-render
      (fn []
        (let [loaded?     @loaded?-sub
              demo?       @demo?-sub
              show-panel? @show-panel-sub]
          [:div.gemma-page {:class "h-full w-full overflow-y-auto"}
           [:div {:class "container mx-auto px-4 py-4 h-full"}
            (if (and (or loaded? demo?) (not show-panel?))
              [chat-interface]
              [model-loader])]]))})))
