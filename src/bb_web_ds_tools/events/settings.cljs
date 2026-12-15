(ns bb-web-ds-tools.events.settings
  (:require [re-frame.core :as rf]))

;; --- Events ---

(rf/reg-event-db
 ::initialize
 (fn [db _]
   (cond-> db
     (not (get-in db [:settings :column-normalizer]))
     (assoc-in [:settings :column-normalizer]
               {:case :snake_case
                :output :string})

     (not (get-in db [:settings :active-view]))
     (assoc-in [:settings :active-view] :general)

     (not (get-in db [:settings :expanded-views]))
     (assoc-in [:settings :expanded-views] #{:code :datasets}) ;; Default expanded

     (not (get-in db [:settings :webr]))
     (assoc-in [:settings :webr]
               {:container-width 720
                :container-height 800
                :canvas-scale 0.72})

     (not (get-in db [:settings :editor]))
     (assoc-in [:settings :editor]
               {:font-size 14
                :width "50%"
                :word-wrap "on"})

     (not (get-in db [:settings :vega-lite-debounce-ms]))
     (assoc-in [:settings :vega-lite-debounce-ms] 200))))

(rf/reg-event-db
 ::set-column-normalizer-case
 (fn [db [_ case-val]]
   (assoc-in db [:settings :column-normalizer :case] case-val)))

(rf/reg-event-db
 ::set-column-normalizer-output
 (fn [db [_ output-val]]
   (assoc-in db [:settings :column-normalizer :output] output-val)))

(rf/reg-event-db
 ::set-active-view
 (fn [db [_ view-id]]
   (assoc-in db [:settings :active-view] view-id)))

(rf/reg-event-db
 ::toggle-expanded-view
 (fn [db [_ view-id]]
   (update-in db [:settings :expanded-views]
              (fn [views]
                (let [s (or views #{})]
                  (if (contains? s view-id)
                    (disj s view-id)
                    (conj s view-id)))))))

(rf/reg-event-db
 ::set-webr-setting
 (fn [db [_ key val]]
   (assoc-in db [:settings :webr key] val)))

(rf/reg-event-db
 ::set-editor-setting
 (fn [db [_ key val]]
   (assoc-in db [:settings :editor key] val)))

(rf/reg-event-db
 ::set-vega-lite-debounce-ms
 (fn [db [_ val]]
   (let [parsed (cond
                  (int? val) val
                  (string? val) (js/parseInt val 10)
                  :else js/NaN)]
     (if (and (not (js/isNaN parsed)) (>= parsed 0))
       (assoc-in db [:settings :vega-lite-debounce-ms] parsed)
       db))))

;; --- Subscriptions ---

(rf/reg-sub
 ::column-normalizer
 (fn [db]
   (get-in db [:settings :column-normalizer] {:case :snake_case :output :string})))

(rf/reg-sub
 ::active-view
 (fn [db]
   (get-in db [:settings :active-view] :general)))

(rf/reg-sub
 ::expanded-views
 (fn [db]
   (get-in db [:settings :expanded-views] #{})))

(rf/reg-sub
 ::webr-settings
 (fn [db]
   (get-in db [:settings :webr] {:container-width 720
                                 :container-height 800
                                 :canvas-scale 0.72})))

(rf/reg-sub
 ::editor-settings
 (fn [db]
   (get-in db [:settings :editor] {:font-size 14
                                   :width "50%"
                                   :word-wrap "on"})))

(rf/reg-sub
 ::vega-lite-debounce-ms
 (fn [db]
   (get-in db [:settings :vega-lite-debounce-ms] 200)))
