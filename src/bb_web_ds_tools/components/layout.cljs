(ns bb-web-ds-tools.components.layout
  (:require [bb-web-ds-tools.theme :as t]
            [reagent.core :as r]
            [re-frame.core :as rf]))

(defn page-container
  "Renders the top-level page container.

  Args:
    props (map): HTML attributes.
    children (rest): Child elements.

  Returns:
    vector: A hiccup vector."
  [props & children]
  (into [:div (merge {:class (str "h-dvh w-full flex overflow-hidden " t/bg-page " " t/text-primary " " (:class props))}
                     (dissoc props :class))]
        children))

(defn container
  "Renders a centered container.

  Args:
    props (map): HTML attributes.
    children (rest): Child elements.

  Returns:
    vector: A hiccup vector."
  [props & children]
  (into [:div (merge {:class (str "container mx-auto px-4 " (:class props))}
                     (dissoc props :class))]
        children))

(defn section
  "Renders a section element.

  Args:
    props (map): HTML attributes.
    children (rest): Child elements.

  Returns:
    vector: A hiccup vector."
  [props & children]
  (into [:section (merge {:class (str "py-16 " (:class props))}
                         (dissoc props :class))]
        children))

(defn grid
  "Renders a grid container.

  Args:
    props (map): HTML attributes.
    children (rest): Child elements.

  Returns:
    vector: A hiccup vector."
  [props & children]
  (into [:div (merge {:class (str "grid gap-8 " (:class props))}
                     (dissoc props :class))]
        children))

(defn flex-row
  "Renders a flex row container.

  Args:
    props (map): HTML attributes.
    children (rest): Child elements.

  Returns:
    vector: A hiccup vector."
  [props & children]
  (into [:div (merge {:class (str "flex items-center " (:class props))}
                     (dissoc props :class))]
        children))

(defn flex-col
  "Renders a flex column container.

  Args:
    props (map): HTML attributes.
    children (rest): Child elements.

  Returns:
    vector: A hiccup vector."
  [props & children]
  (into [:div (merge {:class (str "flex flex-col " (:class props))}
                     (dissoc props :class))]
        children))

(defn header
  "Renders a header element.

  Args:
    props (map): HTML attributes.
    children (rest): Child elements.

  Returns:
    vector: A hiccup vector."
  [props & children]
  (into [:header (merge {:class (str "mb-6 " (:class props))}
                        (dissoc props :class))]
        children))

(defn main
  "Renders a main element.

  Args:
    props (map): HTML attributes.
    children (rest): Child elements.

  Returns:
    vector: A hiccup vector."
  [props & children]
  (into [:main (merge {:class (str "flex-grow flex flex-col overflow-hidden relative " (:class props))}
                      (dissoc props :class))]
        children))

(defn row
  "Renders a bootstrap-like row.

  Args:
    props (map): HTML attributes.
    children (rest): Child elements.

  Returns:
    vector: A hiccup vector."
  [props & children]
  (into [:div (merge {:class (str "flex flex-wrap -mx-4 " (:class props))}
                     (dissoc props :class))]
        children))

(defn col
  "Renders a bootstrap-like column.

  Args:
    props (map): HTML attributes.
    children (rest): Child elements.

  Returns:
    vector: A hiccup vector."
  [props & children]
  (into [:div (merge {:class (str "px-4 " (:class props))}
                     (dissoc props :class))]
        children))

(def ^:private split-ratios
  {:1-1 ["w-full md:w-1/2" "w-full md:w-1/2"]
   :2-1 ["w-full md:w-2/3" "w-full md:w-1/3"]
   :1-2 ["w-full md:w-1/3" "w-full md:w-2/3"]
   :1-3 ["w-full md:w-1/4" "w-full md:w-3/4"]})

(defn split-view
  "Renders a split view layout (left/right).

  Args:
    props (map): Props. Keys:
      - :ratio (keyword): Split ratio (:1-1, :2-1, :1-2, :1-3).
    left (element): Left content.
    right (element): Right content.

  Returns:
    vector: A hiccup vector."
  [{:keys [ratio] :or {ratio :2-1} :as props} left right]
  (let [[left-width right-width] (get split-ratios ratio ["w-full md:w-1/3" "w-full md:w-2/3"])]
    [:div {:class (str "[container-type:inline-size] flex flex-col md:flex-row h-full w-full overflow-hidden " (:class props))}
     [:div {:class (str "h-1/2 md:h-full overflow-auto border-b md:border-b-0 md:border-r " t/border-main " " left-width)}
      left]
     [:div {:class (str "h-1/2 md:h-full overflow-auto " right-width)}
      right]]))

(def ^:private panel-wrapper
  (r/create-class
   {:display-name "panel-wrapper"
    :component-did-mount
    (fn [this]
      (when-let [init-event (:init-event (r/props this))]
        (rf/dispatch init-event)))
    :reagent-render
    (fn [{:keys [render-fn]}]
      (when render-fn
        [render-fn]))}))

(defn create-panel
  "Renders a panel using a static Form-3 wrapper that dispatches :init-event on mount.

  Args:
    props (map): Properties. Keys:
      - :display-name (string): Component name for debugging.
      - :init-event (vector): Re-frame event vector to dispatch on mount.
      - :render-fn (fn): Render function returning hiccup.

  Returns:
    vector: Hiccup vector for the static panel-wrapper component."
  [props]
  [panel-wrapper props])
