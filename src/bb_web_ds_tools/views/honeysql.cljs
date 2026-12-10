(ns bb-web-ds-tools.views.honeysql
  (:require [re-frame.core :as rf]
            [reagent.core :as r]
            [clojure.string :as str]
            [goog.object :as gobj]
            [bb-web-ds-tools.components.common :as c]
            [bb-web-ds-tools.components.editor :as editor]
            [bb-web-ds-tools.components.honeysql :as c-honeysql]
            [bb-web-ds-tools.components.layout :as l]
            [bb-web-ds-tools.components.layout.tool-view :refer [tool-view]]
            [bb-web-ds-tools.components.navigation :as nav]
            [bb-web-ds-tools.portal :as portal :refer [portal-frame portal-panel]]
            [bb-web-ds-tools.runtime.duckdb :as duckdb]
            [bb-web-ds-tools.theme :as t]))

(def ^:private default-duckdb-state
  {:loading? false
   :result nil
   :error nil})

;; Helper
(defn get-honeysql-state
  "Retrieves the HoneySQL state from the database.

  Args:
    db (map): The application database.

  Returns:
    map: A map containing :input and :output."
  [db]
  (let [user-input (get-in db [:user-input :honeysql :default])
        component-state (::honeysql db)]
    {:input (:input user-input)
     :output (:output component-state)}))

;; Effects
(rf/reg-fx
 ::run-duckdb-fx
 (fn [{:keys [sql datasets on-success on-failure]}]
   (-> (duckdb/init!)
       (.then (fn [_]
                (duckdb/sync-datasets! datasets)))
       (.then (fn [_]
                (duckdb/query! sql)))
       (.then (fn [result]
                (rf/dispatch (conj on-success result))))
       (.catch (fn [err]
                 (let [msg (cond
                             (string? err) err
                             (and (object? err) (gobj/get err "message")) (gobj/get err "message")
                             :else (str err))]
                   (rf/dispatch (conj on-failure msg))))))))

;; Event handlers
(rf/reg-event-db
 :honeysql/initialize
 (fn [db _]
   (let [existing-input (get-in db [:user-input :honeysql :default :input])]
     (-> db
         (cond-> (str/blank? existing-input)
           (assoc-in [:user-input :honeysql :default]
                     {:input "{:select [:id :username :email]\n :from [:users]\n :where [:and\n         [:= :active true]\n         [:> :created_at \"2023-01-01\"]]}"}))
         (update ::honeysql #(merge {:output ""
                                     :duckdb default-duckdb-state}
                                    %))))))

(rf/reg-event-db
 :honeysql/update-input
 (fn [db [_ text]]
   (assoc-in db [:user-input :honeysql :default :input] text)))

(rf/reg-event-fx
 :honeysql/convert-to-sql
 (fn [{:keys [db]} _]
   (let [{:keys [input]} (get-honeysql-state db)]
     (if (empty? input)
       {}
       (let [result (c-honeysql/convert-to-sql input)
             output (if (:success result) (:output result) (:error result))]
         {:db (assoc-in db [::honeysql :output] output)})))))

(rf/reg-event-fx
 :honeysql/run-duckdb
 (fn [{:keys [db]} _]
   (let [{:keys [input]} (get-honeysql-state db)]
     (if (str/blank? input)
       {:db (assoc-in db [::honeysql :duckdb]
                      {:loading? false
                       :result nil
                       :error "Enter a HoneySQL map to execute."})}
       (let [compiled (c-honeysql/convert-to-sql input)]
         (if (:success compiled)
           (let [sql      (:output compiled)
                 datasets (get-in db [:user-input :datasets :items] {})]
             {:db (-> db
                      (assoc-in [::honeysql :output] sql)
                      (assoc-in [::honeysql :duckdb]
                                {:loading? true
                                 :result nil
                                 :error nil}))
              :fx [[::run-duckdb-fx {:sql sql
                                     :datasets datasets
                                     :on-success [:honeysql/duckdb-result]
                                     :on-failure [:honeysql/duckdb-error]}]]})
           (let [err-msg (:error compiled)]
             {:db (-> db
                      (assoc-in [::honeysql :output] err-msg)
                      (assoc-in [::honeysql :duckdb]
                                {:loading? false
                                 :result nil
                                 :error err-msg}))})))))))

(rf/reg-event-db
 :honeysql/duckdb-result
 (fn [db [_ result]]
   (assoc-in db [::honeysql :duckdb]
             {:loading? false
              :result result
              :error nil})))

(rf/reg-event-db
 :honeysql/duckdb-error
 (fn [db [_ err]]
   (let [msg (cond
               (string? err) err
               (and (object? err) (gobj/get err "message")) (gobj/get err "message")
               :else (str err))]
     (assoc-in db [::honeysql :duckdb]
               {:loading? false
                :result nil
                :error msg}))))

(rf/reg-event-fx
 :honeysql/duckdb-send-to-portal
 (fn [{:keys [db]} _]
   (if-let [rows (get-in db [::honeysql :duckdb :result :rows])]
     {:fx [[:dispatch [::portal/submit rows :portal.viewer/table]]]}
     {})))

;; Subscriptions
(rf/reg-sub
 :honeysql/user-input-root
 :<- [:bb-web-ds-tools.core/user-input]
 (fn [user-input _]
   (get-in user-input [:honeysql :default])))

(rf/reg-sub
 :honeysql/component-root
 (fn [db _]
   (::honeysql db)))

(rf/reg-sub
 :honeysql/input
 :<- [:honeysql/user-input-root]
 (fn [root _]
   (:input root)))

(rf/reg-sub
 :honeysql/output
 :<- [:honeysql/component-root]
 (fn [root _]
   (:output root)))

(rf/reg-sub
 :honeysql/duckdb-state
 :<- [:honeysql/component-root]
 (fn [root _]
   (merge default-duckdb-state (:duckdb root))))

(rf/reg-sub
 :honeysql/panel-state
 :<- [:honeysql/input]
 :<- [:honeysql/output]
 (fn [[input output] _]
   {:input input
    :output output}))

;; UI components

(defn- format-cell [v]
  (cond
    (nil? v) "null"
    (or (map? v) (vector? v)) (pr-str v)
    :else (str v)))

(defn- duckdb-result-panel
  [{:keys [loading? result error]}]
  (let [cols       (:columns result)
        col-names  (or (seq (:column-names result)) (mapv name cols))
        rows       (:rows result)
        max-rows   200
        shown-rows (take max-rows rows)
        caption-id "honeysql-duckdb-result-caption"]
    [l/flex-col {:class (str "gap-2 rounded border " t/border-default " " t/bg-card " p-3 max-h-[55%] overflow-hidden")}
     [l/flex-row {:class "items-center justify-between flex-wrap gap-2"}
      [l/flex-row {:class "items-center gap-2"}
       [:h2 {:class (str "text-xs font-bold " t/text-accent)} "DuckDB-WASM Result"]
       (when result
         [:span {:class (str "text-xs px-2 py-0.5 rounded bg-black/20 " t/text-secondary)}
          (str (:row-count result (count rows)) " rows")])
       (when (number? (:elapsed-ms result))
         [:span {:class (str "text-xs px-2 py-0.5 rounded bg-black/20 font-mono text-green-300")}
          (str (.toFixed (double (:elapsed-ms result)) 2) " ms")])
       (when loading?
         [:span {:role "status" :class "inline-flex items-center gap-2 text-xs text-yellow-400"}
          [:progress {:aria-label "Executing query on DuckDB-WASM"
                      :class "w-16 h-2"}]
          [:span "Executing on DuckDB-WASM..."]])]
      (when result
        [c/button {:type "button"
                   :size :xs
                   :on-click #(rf/dispatch [:honeysql/duckdb-send-to-portal])}
         "Send to Portal"])]

     (when error
       [:div {:role "alert"
              :class "p-2 rounded border border-red-500/60 bg-red-950/40 text-red-200 text-xs font-mono whitespace-pre-wrap"}
        error])

     (when result
       [:div {:tab-index 0
              :role "region"
              :aria-labelledby caption-id
              :class (str "overflow-auto flex-grow " t/bg-table-body " rounded shadow-md border " t/border-subtle " focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")}
        [c/table {}
         [:caption {:id caption-id :class "sr-only"}
          (str "DuckDB-WASM query results (" (:row-count result (count rows)) " rows)")]
         [c/thead {:class (str "sticky top-0 z-10 " t/bg-table-head)}
          (into [c/tr {}]
                (map-indexed (fn [idx cname]
                               ^{:key idx}
                               [c/th {:scope "col"} cname])
                             col-names))]
         (into [c/tbody {}]
               (map-indexed
                (fn [ridx row]
                  ^{:key ridx}
                  (into [c/tr {:class "[content-visibility:auto] [contain-intrinsic-size:auto_none_auto_32px]"}]
                        (map-indexed (fn [cidx col]
                                       ^{:key cidx}
                                       [c/td {:class "font-mono text-xs"}
                                        (format-cell (get row col))])
                                     cols)))
                shown-rows))]])]))

(defn panel
  "Renders the HoneySQL view panel and initializes state on mount.

  Returns:
    vector: A hiccup vector."
  []
  (let [state-sub (rf/subscribe [:honeysql/panel-state])
        duck-sub  (rf/subscribe [:honeysql/duckdb-state])]
    (rf/dispatch [:honeysql/initialize])
    (fn []
      (let [{:keys [input output]} @state-sub
            {:keys [loading? result error] :as duck-state} @duck-sub
            show-duckdb? (or loading? (some? result) (some? error))]
        [tool-view
         {:title "Convert to SQL"
          :wiki-key :honeysql
          :editor [editor/monaco-editor {:value input
                                         :language "clojure"
                                         :options {:rulers [80]}
                                         :on-change #(rf/dispatch [:honeysql/update-input %])}]
          :actions [:<>
                    [c/button {:type "button"
                               :on-click #(rf/dispatch [:honeysql/convert-to-sql])} "Convert"]
                    [c/button {:type "button"
                               :variant :primary
                               :disabled loading?
                               :on-click #(rf/dispatch [:honeysql/run-duckdb])}
                     (if loading? "Running..." "Run on DuckDB-WASM")]
                    [:div {:class (str "text-xs " t/text-secondary)}
                     "CLI: " [:code {:class "bg-black/20 p-1 rounded"} "bb -x bb-web-ds-tools.cli.honeysql/convert"]]]
          :output (if show-duckdb?
                    [:div {:class "flex flex-col w-full h-full overflow-hidden p-4 gap-3"}
                     (when-not (str/blank? output)
                       [:div {:class "shrink-0 space-y-1"}
                        [:h2 {:class (str "text-xs font-semibold " t/text-secondary)} "Compiled SQL"]
                        [c/pre-block {:content output :class "max-h-24 text-xs !p-2"}]])
                     [duckdb-result-panel duck-state]
                     [:div {:class (str "flex-grow min-h-[180px] rounded overflow-hidden border " t/border-default)}
                      [portal-panel output]]]
                    [portal-panel output])}]))))
