(ns bb-web-ds-tools.events.theme
  (:require [re-frame.core :as rf]
            [bb-web-ds-tools.utils.themes :as themes]
            [bb-web-ds-tools.theme :as t]
            ["monaco-editor/esm/vs/editor/editor.api.js" :as monaco]))

(def storage-key "bb-web-ds-tools-theme")

(defn- prefers-dark?
  []
  (try
    (and (exists? js/window)
         (.-matchMedia js/window)
         (.-matches (.matchMedia js/window "(prefers-color-scheme: dark)")))
    (catch :default _
      true)))

(defn resolve-theme-name
  "Resolves :system to :zenburn or :nord-light based on OS color scheme preference."
  ([theme-name]
   (resolve-theme-name theme-name (prefers-dark?)))
  ([theme-name dark?]
   (cond
     (= theme-name :system) (if dark? :zenburn :nord-light)
     (contains? themes/themes theme-name) theme-name
     :else :zenburn)))

(defn get-persisted-theme
  "Reads the persisted theme keyword from localStorage, returning nil if unavailable or invalid."
  []
  (try
    (when (and (exists? js/window) (.-localStorage js/window))
      (when-let [stored (.getItem (.-localStorage js/window) storage-key)]
        (let [k (keyword stored)]
          (when (or (= k :system) (contains? themes/themes k))
            k))))
    (catch :default _
      nil)))

(defn- persist-theme!
  [theme-name]
  (try
    (when (and (exists? js/window) (.-localStorage js/window))
      (.setItem (.-localStorage js/window) storage-key (name theme-name)))
    (catch :default _
      nil)))

(rf/reg-cofx
 :theme/prefers-dark?
 (fn [cofx _]
   (assoc cofx :theme/prefers-dark? (prefers-dark?))))

(rf/reg-cofx
 :theme/persisted
 (fn [cofx _]
   (assoc cofx :theme/persisted (get-persisted-theme))))

(rf/reg-event-fx
 ::set-theme
 [(rf/inject-cofx :theme/prefers-dark?)]
 (fn [{:keys [db] :theme/keys [prefers-dark?]} [_ theme-name opts]]
   (let [selected      (if (or (= theme-name :system) (contains? themes/themes theme-name))
                         theme-name
                         :zenburn)
         resolved-name (resolve-theme-name selected prefers-dark?)
         theme         (themes/get-theme resolved-name)
         persist?      (if (contains? opts :persist?) (:persist? opts) true)]
     {:db (assoc db ::current-theme selected)
      :theme/apply {:selected selected
                    :name (name resolved-name)
                    :data theme
                    :css-vars (t/resolve-theme-colors theme)
                    :persist? persist?}})))

(rf/reg-event-fx
 ::init-theme
 [(rf/inject-cofx :theme/persisted)]
 (fn [{:theme/keys [persisted]} _]
   (let [initial (or persisted :system)]
     {:dispatch [::set-theme initial {:persist? false}]
      :theme/install-listeners true})))

(rf/reg-event-fx
 ::sync-system-theme
 [(rf/inject-cofx :theme/prefers-dark?)]
 (fn [{:keys [db] :theme/keys [prefers-dark?]} _]
   (if (= (get db ::current-theme) :system)
     (let [resolved-name (resolve-theme-name :system prefers-dark?)
           theme         (themes/get-theme resolved-name)]
       {:theme/apply {:selected :system
                      :name (name resolved-name)
                      :data theme
                      :css-vars (t/resolve-theme-colors theme)
                      :persist? false}})
     {})))

(rf/reg-sub
 ::current-theme
 (fn [db]
   (get db ::current-theme :zenburn)))

(defn- get-base-theme [bg-color]
  (let [r (js/parseInt (subs bg-color 1 3) 16)
        g (js/parseInt (subs bg-color 3 5) 16)
        b (js/parseInt (subs bg-color 5 7) 16)
        brightness (/ (+ (* r 299) (* g 587) (* b 114)) 1000)]
    (if (> brightness 128) "vs" "vs-dark")))

(rf/reg-fx
 :theme/apply
 (fn [{:keys [selected name data css-vars persist?]}]
   (when (and selected (not (false? persist?)))
     (persist-theme! selected))

   ;; 1. Apply CSS variables and color-scheme to root (body inherits via style.css)
   (when (exists? js/document)
     (let [root       (.-documentElement js/document)
           base-theme (when-let [bg (:portal.colors/background data)]
                        (get-base-theme bg))
           scheme     (if (= base-theme "vs") "light" "dark")]
       (doseq [[k v] css-vars]
         (.setProperty (.-style root) k v))
       (set! (.. root -style -colorScheme) scheme)
       (when-let [meta-el (.querySelector js/document "meta[name=\"color-scheme\"]")]
         (set! (.-content meta-el)
               (if (= selected :system) "light dark" scheme)))))

   ;; 2. Update Monaco Theme
   (try
     (when data
       (monaco/editor.defineTheme
        name
        (clj->js {:base (get-base-theme (:portal.colors/background data))
                  :inherit true
                  :rules [{:background (:portal.colors/background data)
                           :foreground (:portal.colors/text data)}]
                  :colors {:editor.background (:portal.colors/background data)
                           :editor.foreground (:portal.colors/text data)
                           :editorCursor.foreground (:portal.colors/namespace data) ;; approximation
                           :editor.lineHighlightBackground (:portal.colors/background2 data)
                           :editor.selectionBackground (:app.colors/surface data) ;; approximation
                           :editor.inactiveSelectionBackground (:portal.colors/background2 data)}}))
       (monaco/editor.setTheme name))
     (catch js/Error e
       (js/console.error "Failed to apply Monaco theme" e)))))

(defonce ^:private listeners-installed? (atom false))

(rf/reg-fx
 :theme/install-listeners
 (fn [_]
   (when (compare-and-set! listeners-installed? false true)
     (try
       (when (exists? js/window)
         (when (.-matchMedia js/window)
           (let [mql (.matchMedia js/window "(prefers-color-scheme: dark)")]
             (when (.-addEventListener mql)
               (.addEventListener mql "change"
                                  (fn [_]
                                    (rf/dispatch [::sync-system-theme]))))))
         (.addEventListener js/window "storage"
                            (fn [e]
                              (when (= (.-key e) storage-key)
                                (when-let [new-val (.-newValue e)]
                                  (rf/dispatch [::set-theme (keyword new-val) {:persist? false}]))))))
       (catch :default _
         (reset! listeners-installed? false))))))
