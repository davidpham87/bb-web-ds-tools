(ns bb-web-ds-tools.views.editor
  (:require [reagent.core :as r]
            [re-frame.core :as rf]
            [bb-web-ds-tools.components.common :as c]
            [bb-web-ds-tools.components.editor :as editor]
            [bb-web-ds-tools.components.navigation :as nav]
            [bb-web-ds-tools.theme :as t]))

(defonce ^:private save-notice-timer (atom nil))

(rf/reg-fx
 ::schedule-clear-save-notice
 (fn [ms]
   (when-let [timer @save-notice-timer]
     (js/clearTimeout timer))
   (reset! save-notice-timer
           (js/setTimeout #(rf/dispatch [::clear-save-notice]) ms))))

(rf/reg-event-db
 ::clear-save-notice
 (fn [db _]
   (assoc db ::save-notice nil)))

(rf/reg-sub
 ::save-notice
 (fn [db _]
   (::save-notice db)))

(rf/reg-event-fx
 ::save-code
 (fn [{:keys [db]} _]
   {:db (assoc db ::save-notice "Saved code successfully!")
    :fx [[::schedule-clear-save-notice 3500]]}))

(defn- save-notice-banner
  [save-notice]
  (when save-notice
    [:div {:role "status"
           :aria-live "polite"
           :class (str "inline-flex items-center gap-2 px-3 py-1.5 rounded text-xs border "
                       t/bg-input " " t/border-accent " " t/text-accent)}
     [:span save-notice]
     [:button {:type "button"
               :aria-label "Dismiss save notification"
               :class "hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded px-1"
               :on-click #(rf/dispatch [::clear-save-notice])}
      "×"]]))

(defn editor-form
  "Renders the editor form using local Reagent state."
  [{:keys [initial-code]}]
  (let [resolved-code (or initial-code @(rf/subscribe [:bb-web-ds-tools.core/code]) "")]
    (r/with-let [code-val (r/atom resolved-code)]
      (let [save-notice @(rf/subscribe [::save-notice])]
        [:form {:on-submit (fn [e]
                             (.preventDefault e)
                             (rf/dispatch [:bb-web-ds-tools.core/code-changed @code-val])
                             (rf/dispatch [::save-code]))
                :class "space-y-4"}
         [:div {:class (str "rounded shadow-sm overflow-hidden border " t/bg-card " " t/border-default)}
          [editor/monaco-editor {:value @code-val
                                 :aria-label "Code editor"
                                 :style {:height "600px"}
                                 :on-change #(reset! code-val %)}]]
         [:div {:class "flex items-center justify-end gap-3"}
          [save-notice-banner save-notice]
          [c/button {:type "submit"} "Save Code"]]]))))

(defn panel
  "Renders the editor view panel.

  Returns:
    vector: A hiccup vector."
  []
  [:div {:class "container mx-auto max-w-6xl p-6"}
   [c/section-header "Editor"
    [c/help-button
     {:href (nav/get-wiki-url :code)
      :title "Help: Editor"
      :class "!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100"}]]
   [c/card {}
    [editor-form {}]]])
