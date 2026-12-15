(ns bb-web-ds-tools.components.editor
  (:require [reagent.core :as r]
            [re-frame.core :as rf]
            ["monaco-editor/esm/vs/editor/editor.api.js" :as monaco :refer [KeyMod KeyCode]]
            ["monaco-editor/esm/vs/basic-languages/clojure/clojure.contribution.js"]
            ["monaco-editor/esm/vs/basic-languages/python/python.contribution.js"]
            ["monaco-editor/esm/vs/basic-languages/r/r.contribution.js"]
            ["monaco-editor/esm/vs/language/json/monaco.contribution.js"]
            [bb-web-ds-tools.theme :as t]
            [bb-web-ds-tools.events.theme :as theme-events]
            [bb-web-ds-tools.events.settings :as settings-events]
            [clojure.string :as str]))

(defn normalize-value
  "Normalizes line endings to LF."
  [s]
  (str/replace (or s "") #"\r\n" "\n"))

(defn resolve-language
  "Pure helper resolving Monaco language ID from explicit `:language` or legacy `:mode`."
  [language mode]
  (or language
      (case mode
        "application/json" "json"
        "markdown" "markdown"
        "clojure")))

(defn reconcile-prop-update
  "Pure state transition deciding whether an incoming React `:value` prop
   represents a genuine external update or a stale echo of in-flight editor edits."
  [{:keys [last-prop pending]} norm-prop norm-curr]
  (let [pending   (or pending [])
        match-idx (first (keep-indexed (fn [idx v] (when (= v norm-prop) idx)) pending))]
    (cond
      (some? match-idx)
      {:apply?    false
       :last-prop norm-prop
       :pending   (subvec pending (inc match-idx))}

      (= norm-prop last-prop)
      {:apply?    false
       :last-prop norm-prop
       :pending   pending}

      (= norm-prop norm-curr)
      {:apply?    false
       :last-prop norm-prop
       :pending   []}

      :else
      {:apply?    true
       :last-prop norm-prop
       :pending   []})))

(defn- build-editor-options [value lang theme settings options aria-label]
  (merge
   {:value (or value "")
    :language lang
    :lineNumbers "off"
    :theme (or (:theme options) (when theme (name theme)) "zenburn")
    :automaticLayout true
    :minimap {:enabled false}
    :scrollBeyondLastLine false
    :fontFamily "'Source Code Pro', monospace"
    :fontSize (:font-size settings 14)
    :wordWrap (:word-wrap settings "off")
    :ariaLabel (or aria-label "Code editor")
    :accessibilitySupport "auto"}
   options))

(defn monaco-editor
  "Renders a Monaco Editor component with proper ref, options diffing, and
   complete disposable cleanup on unmount.

  Args:
    props (map): Props for the editor. Keys:
      - :value (string): Code content.
      - :language (string): Language mode.
      - :aria-label (string): Accessible label for the editor.
      - :options (map): Monaco editor options.
      - :on-change (fn/vec): Callback or event vector.
      - :on-mount (fn): Callback(editor-instance).

  Returns:
    vector: A hiccup vector."
  [_]
  (let [container-ref      (atom nil)
        editor-instance    (atom nil)
        disposables        (atom [])
        on-change-ref      (atom nil)
        on-focus-ref       (atom nil)
        on-blur-ref        (atom nil)
        sync-state         (atom {:last-prop nil :pending []})
        applying-external? (atom false)
        last-options       (atom nil)
        current-theme      (rf/subscribe [::theme-events/current-theme])
        global-settings    (rf/subscribe [::settings-events/editor-settings])]
    (r/create-class
     {:displayName "monaco-editor"
      :component-did-mount
      (fn [this]
        (try
          (let [{:keys [value mode language options on-focus
                        on-blur on-mount on-change aria-label]} (r/props this)
                node @container-ref
                lang (resolve-language language mode)
                settings @global-settings
                init-opts (build-editor-options value lang @current-theme settings options aria-label)
                editor (when node (monaco/editor.create node (clj->js init-opts)))]
            (when editor
              (reset! editor-instance editor)
              (reset! on-change-ref on-change)
              (reset! on-focus-ref on-focus)
              (reset! on-blur-ref on-blur)
              (reset! sync-state {:last-prop (normalize-value value) :pending []})
              (reset! last-options (merge options
                                          {:fontSize (:font-size settings)
                                           :wordWrap (:word-wrap settings)
                                           :ariaLabel (or aria-label (:ariaLabel options) "Code editor")}))

              (let [mount-res (when on-mount (on-mount editor))
                    mount-disposables (cond
                                        (nil? mount-res) []
                                        (sequential? mount-res) mount-res
                                        (.-dispose mount-res) [mount-res]
                                        :else [])
                    content-sub (.onDidChangeModelContent
                                 editor
                                 (fn []
                                   (when-not @applying-external?
                                     (let [new-val  (.getValue editor)
                                           norm-val (normalize-value new-val)]
                                       (swap! sync-state
                                              (fn [st]
                                                (let [next-p (conj (or (:pending st) []) norm-val)
                                                      capped (if (> (count next-p) 32)
                                                               (subvec next-p (- (count next-p) 32))
                                                               next-p)]
                                                  (assoc st :pending capped))))
                                       (when-let [handler @on-change-ref]
                                         (if (vector? handler)
                                           (rf/dispatch (conj handler new-val))
                                           (handler new-val)))))))
                    focus-sub   (.onDidFocusEditorText editor #(when-let [f @on-focus-ref] (f)))
                    blur-sub    (.onDidBlurEditorText editor #(when-let [f @on-blur-ref] (f)))]
                (reset! disposables
                        (into [] (keep identity)
                              (concat [content-sub focus-sub blur-sub] mount-disposables))))))
          (catch js/Error e
            (js/console.error "Monaco initialization failed:" e))))

      :component-did-update
      (fn [this _]
        (let [{:keys [value language mode options on-change on-focus on-blur aria-label]} (r/props this)
              editor ^js @editor-instance
              settings @global-settings]
          (reset! on-change-ref on-change)
          (reset! on-focus-ref on-focus)
          (reset! on-blur-ref on-blur)
          (when editor
            ;; Only push external value edits when prop genuinely differs from in-flight edits
            (let [norm-prop (normalize-value value)
                  norm-curr (normalize-value (.getValue editor))
                  {:keys [apply? last-prop pending]}
                  (reconcile-prop-update @sync-state norm-prop norm-curr)]
              (reset! sync-state {:last-prop last-prop :pending pending})
              (when apply?
                (let [model (.getModel editor)]
                  (reset! applying-external? true)
                  (try
                    (if (:readOnly options)
                      (.setValue model (or value ""))
                      (let [full-range (.getFullModelRange model)]
                        (.executeEdits editor "update-value"
                                       (clj->js [{:range full-range
                                                  :text (or value "")
                                                  :forceMoveMarkers true}]))
                        (.pushUndoStop editor)))
                    (finally
                      (reset! applying-external? false))))))

            (let [lang (resolve-language language mode)
                  model (.getModel editor)
                  current-lang (when model (.getLanguageId model))]
              (when (and model lang (not= current-lang lang))
                (monaco/editor.setModelLanguage model lang)))

            ;; Only update Monaco options when they actually changed
            (let [new-options (merge options
                                     {:fontSize (:font-size settings)
                                      :wordWrap (:word-wrap settings)
                                      :ariaLabel (or aria-label (:ariaLabel options) "Code editor")})]
              (when (not= new-options @last-options)
                (reset! last-options new-options)
                (.updateOptions editor (clj->js new-options)))))))

      :component-will-unmount
      (fn [_]
        (doseq [^js d @disposables]
          (when (and d (.-dispose d))
            (.dispose d)))
        (reset! disposables [])
        (when-let [^js editor @editor-instance]
          (.dispose editor))
        (reset! editor-instance nil)
        (reset! container-ref nil))

      :reagent-render
      (fn [props]
        (let [{:keys [style class]} props]
          ;; Subscribe derefs inside render ensure theme/settings updates trigger component-did-update
          @current-theme
          @global-settings
          [:div.editor-wrapper
           {:class (str "relative " class)
            :style (merge {:width "100%" :height "100%"} style)}
           [:div {:ref #(reset! container-ref %)
                  :style {:width "100%" :height "100%"}}]
           [:p {:class "sr-only"}
            "Press Ctrl+M to toggle Tab key moving focus out of the editor."]]))})))

;; Shared Editor Utilities

(defn get-code-to-eval
  "Gets the code to evaluate from the editor (selected text or full content).

  Args:
    editor (object): The Monaco editor instance.

  Returns:
    string: The code string."
  [^js editor]
  (let [selection (.getSelection editor)
        model (.getModel editor)]
    (if (and selection (not (.isEmpty selection)))
      (.getValueInRange model selection)
      (.getValue editor))))

(defn get-ctrl-key
  "Gets the Control key constant for the current platform.

  Args:
    mac-os? (boolean): Whether running on macOS.

  Returns:
    number: The KeyMod constant."
  [mac-os?]
  (if mac-os?
    (.-WinCtrl KeyMod)
    (.-CtrlCmd KeyMod)))

(defn setup-editor-actions
  "Sets up standard actions (like Evaluate Buffer) for the editor.

  Args:
    editor (object): The editor instance.
    mac-os? (boolean): Platform flag.
    eval-action (fn): Callback(code) to execute.

  Returns:
    IDisposable: The Monaco disposable handle."
  [^js editor mac-os? eval-action]
  (let [ctrl-key (get-ctrl-key mac-os?)]
    (.addAction editor (clj->js {:id "eval-buffer"
                                 :label "Evaluate Buffer"
                                 :keybindings [(bit-or ctrl-key (.-Enter KeyCode))]
                                 :run (fn [^js ed] (eval-action (get-code-to-eval ed)))}))))

(defn render-output
  "Renders a list of output messages with stable keys.

  Args:
    output (seq): List of message maps {:type :text}.

  Returns:
    vector: A hiccup vector."
  [output]
  (into [:div]
        (map-indexed
         (fn [idx {:keys [type text]}]
           ^{:key idx}
           [:pre {:class (case type
                           :result t/text-primary
                           :stdout t/text-primary
                           :stderr t/text-danger
                           :error t/text-danger
                           t/text-primary)}
            text]))
        output))
