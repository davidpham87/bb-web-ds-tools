(ns bb-web-ds-tools.components.layout.tool-view
  (:require [bb-web-ds-tools.components.common :as c]
            [bb-web-ds-tools.components.layout :as l]
            [bb-web-ds-tools.components.navigation :as nav]
            [bb-web-ds-tools.theme :as t]))

(defn tool-view
  "Renders a standardized tool view with a header, editor/main area, and actions.

  Args:
    props (map): Configuration props. Keys:
      - :title (string): The title of the tool.
      - :wiki-key (keyword): The key for the wiki help link (e.g., :honeysql).
      - :actions (vector): Optional hiccup vector of action buttons.
      - :editor (hiccup): The editor component.
      - :output (hiccup, optional): The output/portal component. If present, renders a split view (flex-row).
      - :class (string): Optional CSS classes for the container.

  Returns:
    vector: A hiccup vector."
  [{:keys [title wiki-key actions editor output class]}]
  (if output
    ;; Split View (Editor + Output)
    [l/flex-row {:class (str "[container-type:inline-size] flex-col lg:flex-row h-full items-stretch lg:items-start gap-0 " class)}
     ;; LEFT: Editor & Controls
     [l/flex-col {:class (str "gap-4 w-full lg:max-w-3xl h-1/2 lg:h-full p-4 border-b lg:border-b-0 lg:border-r " t/border-main)}
      [c/section-header title
       (when wiki-key
         [c/help-button
          {:href (nav/get-wiki-url wiki-key)
           :title (str "Help: " title)
           :class "p-1 min-w-6 min-h-6 opacity-70 hover:opacity-100"}])]

      [:div {:class (str "flex-grow rounded overflow-hidden border " t/border-default)
             :style {:height "100%"}} ;; Ensure editor takes available space
       editor]

      (when actions
        [l/flex-row {:class "items-center gap-4 mt-2"}
         actions])]

     ;; RIGHT: Output
     output]

    ;; Single View (Just Editor/Main)
    [l/flex-col {:class (str "h-full p-4 gap-4 " class)}
     [l/flex-row {:class "justify-between flex-wrap gap-2"}
      [l/flex-row {:class "items-center gap-2"}
       [c/section-header title]
       (when wiki-key
         [c/help-button
          {:href (nav/get-wiki-url wiki-key)
           :title (str "Help: " title)
           :class "p-1 min-w-6 min-h-6 opacity-70 hover:opacity-100 mb-4"}])]
      (when actions
        [l/flex-row {:class "space-x-4"}
         actions])]

     [:div {:class (str "flex-grow rounded overflow-hidden border " t/border-default)}
      editor]]))
