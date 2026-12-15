(ns bb-web-ds-tools.views.vega-lite.events
  (:require
   [bb-web-ds-tools.utils.dataset-processing :as dp]
   [bb-web-ds-tools.views.vega-lite.common :as common]
   [cljs.pprint :refer [pprint]]
   [clojure.edn :as edn]
   [clojure.string :as str]
   [malli.provider :as mp]
   [re-frame.core :as rf]))

;; --- Debounce Effect (Isolated Timer Registry; no leaked go-loop or rf/subscribe) ---

(defonce ^:private debounce-timers (atom {}))

(rf/reg-fx
 ::dispatch-debounce
 (fn [{:keys [id ms dispatch]}]
   (when-let [prev (get @debounce-timers id)]
     (js/clearTimeout prev))
   (let [timer (js/setTimeout
                (fn []
                  (swap! debounce-timers dissoc id)
                  (rf/dispatch dispatch))
                (or ms 200))]
     (swap! debounce-timers assoc id timer))))

(rf/reg-fx
 ::cancel-debounce
 (fn [id]
   (when-let [prev (get @debounce-timers id)]
     (js/clearTimeout prev)
     (swap! debounce-timers dissoc id))))

(rf/reg-cofx
 ::now
 (fn [cofx _]
   (assoc cofx ::now (js/Date.))))

;; --- Events ---

(rf/reg-event-fx
 ::initialize
 (fn [{:keys [db]} _]
   (let [user-input-exists? (get-in db [:user-input :vega-lite])
         component-state-exists? (common/state-key db)
         new-db (cond-> db
                  (not user-input-exists?)
                  (assoc-in [:user-input :vega-lite]
                            {:saved-configs {}
                             :default {:data-input ""
                                       :config-input common/default-config-json
                                       :config-mode :json}})

                  (not component-state-exists?)
                  (assoc common/state-key
                         {:format :csv
                          :structure :columnar
                          :parsed-data nil
                          :inferred-schema nil
                          :active-left-tab :data
                          :active-right-tab :plot})

                  (not (get-in db [:runtime :vega-lite :logs]))
                  (assoc-in [:runtime :vega-lite :logs] []))]
     {:db new-db})))

(rf/reg-event-db
 ::set-data-input
 (fn [db [_ val]]
   (assoc-in db [:user-input :vega-lite :default :data-input] val)))

(rf/reg-event-fx
 ::update-data-input
 (fn [{:keys [db]} [_ val]]
   {:db (assoc-in db [:user-input :vega-lite :default :data-input] val)
    :dispatch [::parse-data]}))

(rf/reg-event-fx
 ::load-example
 (fn [{:keys [db]} [_ fmt structure]]
   {:db (-> db
            (assoc-in [common/state-key :format] fmt)
            (assoc-in [common/state-key :structure] structure)
            (assoc-in [:user-input :vega-lite :default :data-input] (dp/example-data fmt structure)))
    :dispatch [::parse-data]}))

(rf/reg-event-fx
 ::set-config-input
 (fn [{:keys [db]} [_ val]]
   (let [debounce-ms (get-in db [:settings :vega-lite-debounce-ms] 200)]
     {:db (assoc-in db [:user-input :vega-lite :default :config-input] val)
      :fx [[::dispatch-debounce {:id ::commit-config
                                 :ms debounce-ms
                                 :dispatch [::commit-config]}]]})))

(rf/reg-event-fx
 ::set-config-mode
 (fn [{:keys [db]} [_ new-mode]]
   (let [user-input (get-in db [:user-input :vega-lite :default])
         current-mode (:config-mode user-input)
         current-input (:config-input user-input)
         new-input (cond
                     (and (= current-mode :json) (= new-mode :edn))
                     (try
                       (let [obj (js/JSON.parse current-input)
                             edn-data (js->clj obj :keywordize-keys true)]
                         (with-out-str (pprint edn-data)))
                       (catch js/Error _ current-input))

                     (and (= current-mode :edn) (= new-mode :json))
                     (try
                       (let [edn-data (edn/read-string current-input)
                             obj (clj->js edn-data)]
                         (js/JSON.stringify obj nil 2))
                       (catch js/Error _ current-input))

                     :else current-input)]
     {:db (-> db
              (assoc-in [:user-input :vega-lite :default :config-mode] new-mode)
              (assoc-in [:user-input :vega-lite :default :config-input] new-input))
      :fx [[::cancel-debounce ::commit-config]]})))

(rf/reg-event-db
 ::set-active-config-name
 (fn [db [_ name]]
   (if (str/blank? name)
     (update-in db [:user-input :vega-lite :default] dissoc :active-config-name)
     (assoc-in db [:user-input :vega-lite :default :active-config-name] name))))

(rf/reg-event-db
 ::set-format
 (fn [db [_ fmt]]
   (assoc-in db [common/state-key :format] fmt)))

(rf/reg-event-db
 ::set-structure
 (fn [db [_ s]]
   (assoc-in db [common/state-key :structure] s)))

(rf/reg-event-db
 ::set-active-left-tab
 (fn [db [_ tab]]
   (assoc-in db [common/state-key :active-left-tab] tab)))

(rf/reg-event-db
 ::set-active-right-tab
 (fn [db [_ tab]]
   (assoc-in db [common/state-key :active-right-tab] tab)))

(rf/reg-event-db
 ::save-config
 (fn [db [_ name]]
   (if (str/blank? name)
     db
     (let [root (get-in db [:user-input :vega-lite :default])
           config (select-keys root [:config-input :config-mode])]
       (-> db
           (assoc-in [:user-input :vega-lite :saved-configs name] config)
           (assoc-in [:user-input :vega-lite :default :active-config-name] name))))))

(rf/reg-event-fx
 ::load-config
 (fn [{:keys [db]} [_ name]]
   {:db (if (str/blank? name)
          (update-in db [:user-input :vega-lite :default] dissoc :active-config-name)
          (let [config (get-in db [:user-input :vega-lite :saved-configs name])]
            (-> db
                (update-in [:user-input :vega-lite :default] merge config)
                (assoc-in [:user-input :vega-lite :default :active-config-name] name))))
    :fx [[::cancel-debounce ::commit-config]]}))

(rf/reg-event-db
 ::delete-config
 (fn [db [_ name]]
   (let [active-name (get-in db [:user-input :vega-lite :default :active-config-name])]
     (cond-> db
       true (update-in [:user-input :vega-lite :saved-configs] dissoc name)
       (= active-name name) (update-in [:user-input :vega-lite :default] dissoc :active-config-name)))))

(rf/reg-event-fx
 ::import-dataset
 (fn [{:keys [db]} [_ dataset-id]]
   (let [datasets (get-in db [:user-input :datasets :items])
         dataset (get datasets dataset-id)
         data (:data dataset)
         clean-data (mapv #(dissoc % :_uuid) data)
         data-str (with-out-str (pprint clean-data))]
     {:db (-> db
              (assoc-in [:user-input :vega-lite :default :data-input] data-str)
              (assoc-in [common/state-key :format] :edn)
              (assoc-in [common/state-key :structure] :row-maps)
              (assoc-in [common/state-key :active-left-tab] :config)
              (assoc-in [common/state-key :active-right-tab] :plot))
      :dispatch [::parse-data]})))

(rf/reg-event-db
 ::parse-data
 (fn [db _]
   (let [user-input (get-in db [:user-input :vega-lite :default])
         component-state (common/state-key db)
         text (:data-input user-input)
         fmt (:format component-state)
         structure (:structure component-state)
         parsed (dp/parse-dataset fmt structure text)
         schema (try (mp/provide parsed) (catch js/Error e (str "Error inferring schema: " (.-message e))))]
     (update db common/state-key assoc :parsed-data parsed :inferred-schema schema))))

(rf/reg-event-fx
 ::commit-config
 (fn [{:keys [db]} _]
   (let [user-input (get-in db [:user-input :vega-lite :default])
         input (:config-input user-input)
         mode (:config-mode user-input)]
     (try
       (let [parsed (case mode
                      :json (js->clj (js/JSON.parse input) :keywordize-keys true)
                      :edn (edn/read-string input))]
         (cond
           (not (map? parsed))
           {:dispatch [::log-error "Config must be a map/object."]}

           (not (some #(contains? parsed %) [:mark :layer :concat :hconcat :vconcat :repeat :facet :spec :$schema]))
           {:dispatch [::log-error "Config missing required fields (mark, layer, etc)."]}

           :else
           {:dispatch [::validation-success]}))
       (catch js/Error e
         {:dispatch [::log-error (str "Invalid Config: " (.-message e))]})))))

(rf/reg-event-fx
 ::log-error
 [(rf/inject-cofx ::now)]
 (fn [{:keys [db] ::keys [now]} [_ msg]]
   (let [logs     (get-in db [:runtime :vega-lite :logs] [])
         new-logs (vec (take 10 (cons {:type :error :text msg :timestamp now} logs)))]
     {:db (-> db
              (assoc-in [:runtime :vega-lite :error] msg)
              (assoc-in [:runtime :vega-lite :logs] new-logs))})))

(rf/reg-event-db
 ::validation-success
 (fn [db _]
   (update-in db [:runtime :vega-lite] dissoc :error)))

(rf/reg-event-fx
 ::format-config
 (fn [{:keys [db]} _]
   (let [user-input (get-in db [:user-input :vega-lite :default])
         input (:config-input user-input)
         mode (:config-mode user-input)
         formatted (try
                     (case mode
                       :json (js/JSON.stringify (js/JSON.parse input) nil 2)
                       :edn (with-out-str (pprint (edn/read-string input))))
                     (catch js/Error _ input))]
     {:db (assoc-in db [:user-input :vega-lite :default :config-input] formatted)
      :fx [[::cancel-debounce ::commit-config]]})))
