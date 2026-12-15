var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./reagent.core.js");
require("./re_frame.core.js");
require("./shadow.js.shim.module$monaco_editor$esm$vs$editor$editor_api.js");
require("./shadow.js.shim.module$monaco_editor$esm$vs$basic_languages$clojure$clojure_contribution.js");
require("./shadow.js.shim.module$monaco_editor$esm$vs$basic_languages$python$python_contribution.js");
require("./shadow.js.shim.module$monaco_editor$esm$vs$basic_languages$r$r_contribution.js");
require("./shadow.js.shim.module$monaco_editor$esm$vs$language$json$monaco_contribution.js");
require("./bb_web_ds_tools.theme.js");
require("./bb_web_ds_tools.events.theme.js");
require("./bb_web_ds_tools.events.settings.js");
require("./clojure.string.js");
var cognitect=$CLJS.cognitect || ($CLJS.cognitect = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$language$json$monaco_contribution=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$language$json$monaco_contribution || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$language$json$monaco_contribution = {});
var borkdude=$CLJS.borkdude || ($CLJS.borkdude = {});
var re_frame=$CLJS.re_frame || ($CLJS.re_frame = {});
var module$shadow_js_shim_module$react=$CLJS.module$shadow_js_shim_module$react || ($CLJS.module$shadow_js_shim_module$react = {});
var reitit=$CLJS.reitit || ($CLJS.reitit = {});
var clojure=$CLJS.clojure || ($CLJS.clojure = {});
var bb_web_ds_tools=$CLJS.bb_web_ds_tools || ($CLJS.bb_web_ds_tools = {});
var sci=$CLJS.sci || ($CLJS.sci = {});
var cljs=$CLJS.cljs || ($CLJS.cljs = {});
var module$shadow_js_shim_module$papaparse=$CLJS.module$shadow_js_shim_module$papaparse || ($CLJS.module$shadow_js_shim_module$papaparse = {});
var shadow=$CLJS.shadow || ($CLJS.shadow = {});
var module$shadow_js_shim_module$react_dom=$CLJS.module$shadow_js_shim_module$react_dom || ($CLJS.module$shadow_js_shim_module$react_dom = {});
var meta_merge=$CLJS.meta_merge || ($CLJS.meta_merge = {});
var goog=$CLJS.goog || ($CLJS.goog = {});
var reagent=$CLJS.reagent || ($CLJS.reagent = {});
var camel_snake_kebab=$CLJS.camel_snake_kebab || ($CLJS.camel_snake_kebab = {});
var module$shadow_js_shim_module$js_yaml=$CLJS.module$shadow_js_shim_module$js_yaml || ($CLJS.module$shadow_js_shim_module$js_yaml = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$sql$sql_contribution=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$sql$sql_contribution || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$sql$sql_contribution = {});
var module$shadow_js_shim_module$lz_string=$CLJS.module$shadow_js_shim_module$lz_string || ($CLJS.module$shadow_js_shim_module$lz_string = {});
var portal=$CLJS.portal || ($CLJS.portal = {});
var edamame=$CLJS.edamame || ($CLJS.edamame = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$python$python_contribution=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$python$python_contribution || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$python$python_contribution = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$r$r_contribution=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$r$r_contribution || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$r$r_contribution = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$clojure$clojure_contribution=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$clojure$clojure_contribution || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$clojure$clojure_contribution = {});
var module$shadow_js_shim_module$$bokuweb$zstd_wasm=$CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm || ($CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm = {});
var malli=$CLJS.malli || ($CLJS.malli = {});
var module$shadow_js_shim_module$$duckdb$duckdb_wasm=$CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm || ($CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api = {});
var com=$CLJS.com || ($CLJS.com = {});

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.components.editor.js");

goog.provide('bb_web_ds_tools.components.editor');
/**
 * Normalizes line endings to LF.
 */
bb_web_ds_tools.components.editor.normalize_value = (function bb_web_ds_tools$components$editor$normalize_value(s){
return clojure.string.replace((function (){var or__5162__auto__ = s;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),/\r\n/,"\n");
});
/**
 * Pure helper resolving Monaco language ID from explicit `:language` or legacy `:mode`.
 */
bb_web_ds_tools.components.editor.resolve_language = (function bb_web_ds_tools$components$editor$resolve_language(language,mode){
var or__5162__auto__ = language;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var G__21007 = mode;
switch (G__21007) {
case "application/json":
return "json";

break;
case "markdown":
return "markdown";

break;
default:
return "clojure";

}
}
});
/**
 * Pure state transition deciding whether an incoming React `:value` prop
 * represents a genuine external update or a stale echo of in-flight editor edits.
 */
bb_web_ds_tools.components.editor.reconcile_prop_update = (function bb_web_ds_tools$components$editor$reconcile_prop_update(p__21008,norm_prop,norm_curr){
var map__21009 = p__21008;
var map__21009__$1 = cljs.core.__destructure_map(map__21009);
var last_prop = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21009__$1,new cljs.core.Keyword(null,"last-prop","last-prop",-648942989));
var pending = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21009__$1,new cljs.core.Keyword(null,"pending","pending",-220036727));
var pending__$1 = (function (){var or__5162__auto__ = pending;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})();
var match_idx = cljs.core.first(cljs.core.keep_indexed.cljs$core$IFn$_invoke$arity$2((function (idx,v){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(v,norm_prop)){
return idx;
} else {
return null;
}
}),pending__$1));
if((!((match_idx == null)))){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"apply?","apply?",-887799265),false,new cljs.core.Keyword(null,"last-prop","last-prop",-648942989),norm_prop,new cljs.core.Keyword(null,"pending","pending",-220036727),cljs.core.subvec.cljs$core$IFn$_invoke$arity$2(pending__$1,(match_idx + (1)))], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(norm_prop,last_prop)){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"apply?","apply?",-887799265),false,new cljs.core.Keyword(null,"last-prop","last-prop",-648942989),norm_prop,new cljs.core.Keyword(null,"pending","pending",-220036727),pending__$1], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(norm_prop,norm_curr)){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"apply?","apply?",-887799265),false,new cljs.core.Keyword(null,"last-prop","last-prop",-648942989),norm_prop,new cljs.core.Keyword(null,"pending","pending",-220036727),cljs.core.PersistentVector.EMPTY], null);
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"apply?","apply?",-887799265),true,new cljs.core.Keyword(null,"last-prop","last-prop",-648942989),norm_prop,new cljs.core.Keyword(null,"pending","pending",-220036727),cljs.core.PersistentVector.EMPTY], null);

}
}
}
});
bb_web_ds_tools.components.editor.build_editor_options = (function bb_web_ds_tools$components$editor$build_editor_options(value,lang,theme,settings,options,aria_label){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"minimap","minimap",-1428643929),new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"scrollBeyondLastLine","scrollBeyondLastLine",1848448074),new cljs.core.Keyword(null,"automaticLayout","automaticLayout",464261837),new cljs.core.Keyword(null,"wordWrap","wordWrap",-1526424241),new cljs.core.Keyword(null,"theme","theme",-1247880880),new cljs.core.Keyword(null,"fontFamily","fontFamily",1493518353),new cljs.core.Keyword(null,"language","language",-1591107564),new cljs.core.Keyword(null,"ariaLabel","ariaLabel",-1840366247),new cljs.core.Keyword(null,"fontSize","fontSize",919623033),new cljs.core.Keyword(null,"accessibilitySupport","accessibilitySupport",-871428198),new cljs.core.Keyword(null,"lineNumbers","lineNumbers",1374890941)],[new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"enabled","enabled",1195909756),false], null),(function (){var or__5162__auto__ = value;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),false,true,new cljs.core.Keyword(null,"word-wrap","word-wrap",-1700975926).cljs$core$IFn$_invoke$arity$2(settings,"off"),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"theme","theme",-1247880880).cljs$core$IFn$_invoke$arity$1(options);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = (cljs.core.truth_(theme)?cljs.core.name(theme):null);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "zenburn";
}
}
})(),"'Source Code Pro', monospace",lang,(function (){var or__5162__auto__ = aria_label;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "Code editor";
}
})(),new cljs.core.Keyword(null,"font-size","font-size",-1847940346).cljs$core$IFn$_invoke$arity$2(settings,(14)),"auto","off"]),options], 0));
});
/**
 * Renders a Monaco Editor component with proper ref, options diffing, and
 * complete disposable cleanup on unmount.
 * 
 *   Args:
 *  props (map): Props for the editor. Keys:
 *    - :value (string): Code content.
 *    - :language (string): Language mode.
 *    - :aria-label (string): Accessible label for the editor.
 *    - :options (map): Monaco editor options.
 *    - :on-change (fn/vec): Callback or event vector.
 *    - :on-mount (fn): Callback(editor-instance).
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.editor.monaco_editor = (function bb_web_ds_tools$components$editor$monaco_editor(_){
var container_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var editor_instance = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var disposables = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY);
var on_change_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var on_focus_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var on_blur_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var sync_state = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"last-prop","last-prop",-648942989),null,new cljs.core.Keyword(null,"pending","pending",-220036727),cljs.core.PersistentVector.EMPTY], null));
var applying_external_QMARK_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
var last_options = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var current_theme = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.events.theme","current-theme","bb-web-ds-tools.events.theme/current-theme",-1882747906)], null));
var global_settings = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.events.settings","editor-settings","bb-web-ds-tools.events.settings/editor-settings",74758155)], null));
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"displayName","displayName",-809144601),"monaco-editor",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (this$){
try{var map__21027 = reagent.core.props(this$);
var map__21027__$1 = cljs.core.__destructure_map(map__21027);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21027__$1,new cljs.core.Keyword(null,"options","options",99638489));
var aria_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21027__$1,new cljs.core.Keyword(null,"aria-label","aria-label",455891514));
var on_change = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21027__$1,new cljs.core.Keyword(null,"on-change","on-change",-732046149));
var on_mount = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21027__$1,new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840));
var on_focus = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21027__$1,new cljs.core.Keyword(null,"on-focus","on-focus",-13737624));
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21027__$1,new cljs.core.Keyword(null,"value","value",305978217));
var on_blur = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21027__$1,new cljs.core.Keyword(null,"on-blur","on-blur",814300747));
var mode = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21027__$1,new cljs.core.Keyword(null,"mode","mode",654403691));
var language = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21027__$1,new cljs.core.Keyword(null,"language","language",-1591107564));
var node = cljs.core.deref(container_ref);
var lang = bb_web_ds_tools.components.editor.resolve_language(language,mode);
var settings = cljs.core.deref(global_settings);
var init_opts = bb_web_ds_tools.components.editor.build_editor_options(value,lang,cljs.core.deref(current_theme),settings,options,aria_label);
var editor = (cljs.core.truth_(node)?shadow.js.shim.module$monaco_editor$esm$vs$editor$editor_api.editor.create(node,cljs.core.clj__GT_js(init_opts)):null);
if(cljs.core.truth_(editor)){
cljs.core.reset_BANG_(editor_instance,editor);

cljs.core.reset_BANG_(on_change_ref,on_change);

cljs.core.reset_BANG_(on_focus_ref,on_focus);

cljs.core.reset_BANG_(on_blur_ref,on_blur);

cljs.core.reset_BANG_(sync_state,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"last-prop","last-prop",-648942989),bb_web_ds_tools.components.editor.normalize_value(value),new cljs.core.Keyword(null,"pending","pending",-220036727),cljs.core.PersistentVector.EMPTY], null));

cljs.core.reset_BANG_(last_options,cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([options,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"fontSize","fontSize",919623033),new cljs.core.Keyword(null,"font-size","font-size",-1847940346).cljs$core$IFn$_invoke$arity$1(settings),new cljs.core.Keyword(null,"wordWrap","wordWrap",-1526424241),new cljs.core.Keyword(null,"word-wrap","word-wrap",-1700975926).cljs$core$IFn$_invoke$arity$1(settings),new cljs.core.Keyword(null,"ariaLabel","ariaLabel",-1840366247),(function (){var or__5162__auto__ = aria_label;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"ariaLabel","ariaLabel",-1840366247).cljs$core$IFn$_invoke$arity$1(options);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "Code editor";
}
}
})()], null)], 0)));

var mount_res = (cljs.core.truth_(on_mount)?(on_mount.cljs$core$IFn$_invoke$arity$1 ? on_mount.cljs$core$IFn$_invoke$arity$1(editor) : on_mount.call(null,editor)):null);
var mount_disposables = (((mount_res == null))?cljs.core.PersistentVector.EMPTY:((cljs.core.sequential_QMARK_(mount_res))?mount_res:(cljs.core.truth_(mount_res.dispose)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [mount_res], null):cljs.core.PersistentVector.EMPTY
)));
var content_sub = editor.onDidChangeModelContent((function (){
if(cljs.core.truth_(cljs.core.deref(applying_external_QMARK_))){
return null;
} else {
var new_val = editor.getValue();
var norm_val = bb_web_ds_tools.components.editor.normalize_value(new_val);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(sync_state,(function (st){
var next_p = cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"pending","pending",-220036727).cljs$core$IFn$_invoke$arity$1(st);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),norm_val);
var capped = (((cljs.core.count(next_p) > (32)))?cljs.core.subvec.cljs$core$IFn$_invoke$arity$2(next_p,(cljs.core.count(next_p) - (32))):next_p);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(st,new cljs.core.Keyword(null,"pending","pending",-220036727),capped);
}));

var temp__5825__auto__ = cljs.core.deref(on_change_ref);
if(cljs.core.truth_(temp__5825__auto__)){
var handler = temp__5825__auto__;
if(cljs.core.vector_QMARK_(handler)){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(handler,new_val));
} else {
return (handler.cljs$core$IFn$_invoke$arity$1 ? handler.cljs$core$IFn$_invoke$arity$1(new_val) : handler.call(null,new_val));
}
} else {
return null;
}
}
}));
var focus_sub = editor.onDidFocusEditorText((function (){
var temp__5825__auto__ = cljs.core.deref(on_focus_ref);
if(cljs.core.truth_(temp__5825__auto__)){
var f = temp__5825__auto__;
return (f.cljs$core$IFn$_invoke$arity$0 ? f.cljs$core$IFn$_invoke$arity$0() : f.call(null));
} else {
return null;
}
}));
var blur_sub = editor.onDidBlurEditorText((function (){
var temp__5825__auto__ = cljs.core.deref(on_blur_ref);
if(cljs.core.truth_(temp__5825__auto__)){
var f = temp__5825__auto__;
return (f.cljs$core$IFn$_invoke$arity$0 ? f.cljs$core$IFn$_invoke$arity$0() : f.call(null));
} else {
return null;
}
}));
return cljs.core.reset_BANG_(disposables,cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$1(cljs.core.identity),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [content_sub,focus_sub,blur_sub], null),mount_disposables)));
} else {
return null;
}
}catch (e21023){if((e21023 instanceof Error)){
var e = e21023;
return console.error("Monaco initialization failed:",e);
} else {
throw e21023;

}
}}),new cljs.core.Keyword(null,"component-did-update","component-did-update",-1468549173),(function (this$,___$1){
var map__21031 = reagent.core.props(this$);
var map__21031__$1 = cljs.core.__destructure_map(map__21031);
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21031__$1,new cljs.core.Keyword(null,"value","value",305978217));
var language = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21031__$1,new cljs.core.Keyword(null,"language","language",-1591107564));
var mode = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21031__$1,new cljs.core.Keyword(null,"mode","mode",654403691));
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21031__$1,new cljs.core.Keyword(null,"options","options",99638489));
var on_change = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21031__$1,new cljs.core.Keyword(null,"on-change","on-change",-732046149));
var on_focus = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21031__$1,new cljs.core.Keyword(null,"on-focus","on-focus",-13737624));
var on_blur = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21031__$1,new cljs.core.Keyword(null,"on-blur","on-blur",814300747));
var aria_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21031__$1,new cljs.core.Keyword(null,"aria-label","aria-label",455891514));
var editor = cljs.core.deref(editor_instance);
var settings = cljs.core.deref(global_settings);
cljs.core.reset_BANG_(on_change_ref,on_change);

cljs.core.reset_BANG_(on_focus_ref,on_focus);

cljs.core.reset_BANG_(on_blur_ref,on_blur);

if(cljs.core.truth_(editor)){
var norm_prop_21093 = bb_web_ds_tools.components.editor.normalize_value(value);
var norm_curr_21094 = bb_web_ds_tools.components.editor.normalize_value(editor.getValue());
var map__21034_21095 = bb_web_ds_tools.components.editor.reconcile_prop_update(cljs.core.deref(sync_state),norm_prop_21093,norm_curr_21094);
var map__21034_21096__$1 = cljs.core.__destructure_map(map__21034_21095);
var apply_QMARK__21097 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21034_21096__$1,new cljs.core.Keyword(null,"apply?","apply?",-887799265));
var last_prop_21098 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21034_21096__$1,new cljs.core.Keyword(null,"last-prop","last-prop",-648942989));
var pending_21099 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21034_21096__$1,new cljs.core.Keyword(null,"pending","pending",-220036727));
cljs.core.reset_BANG_(sync_state,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"last-prop","last-prop",-648942989),last_prop_21098,new cljs.core.Keyword(null,"pending","pending",-220036727),pending_21099], null));

if(cljs.core.truth_(apply_QMARK__21097)){
var model_21100 = editor.getModel();
cljs.core.reset_BANG_(applying_external_QMARK_,true);

try{if(cljs.core.truth_(new cljs.core.Keyword(null,"readOnly","readOnly",-1749118317).cljs$core$IFn$_invoke$arity$1(options))){
model_21100.setValue((function (){var or__5162__auto__ = value;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());
} else {
var full_range_21101 = model_21100.getFullModelRange();
editor.executeEdits("update-value",cljs.core.clj__GT_js(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"range","range",1639692286),full_range_21101,new cljs.core.Keyword(null,"text","text",-1790561697),(function (){var or__5162__auto__ = value;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"forceMoveMarkers","forceMoveMarkers",236880097),true], null)], null)));

editor.pushUndoStop();
}
}finally {cljs.core.reset_BANG_(applying_external_QMARK_,false);
}} else {
}

var lang_21102 = bb_web_ds_tools.components.editor.resolve_language(language,mode);
var model_21103 = editor.getModel();
var current_lang_21104 = (cljs.core.truth_(model_21103)?model_21103.getLanguageId():null);
if(cljs.core.truth_((function (){var and__5160__auto__ = model_21103;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = lang_21102;
if(cljs.core.truth_(and__5160__auto____$1)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(current_lang_21104,lang_21102);
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())){
shadow.js.shim.module$monaco_editor$esm$vs$editor$editor_api.editor.setModelLanguage(model_21103,lang_21102);
} else {
}

var new_options = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([options,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"fontSize","fontSize",919623033),new cljs.core.Keyword(null,"font-size","font-size",-1847940346).cljs$core$IFn$_invoke$arity$1(settings),new cljs.core.Keyword(null,"wordWrap","wordWrap",-1526424241),new cljs.core.Keyword(null,"word-wrap","word-wrap",-1700975926).cljs$core$IFn$_invoke$arity$1(settings),new cljs.core.Keyword(null,"ariaLabel","ariaLabel",-1840366247),(function (){var or__5162__auto__ = aria_label;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"ariaLabel","ariaLabel",-1840366247).cljs$core$IFn$_invoke$arity$1(options);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "Code editor";
}
}
})()], null)], 0));
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new_options,cljs.core.deref(last_options))){
cljs.core.reset_BANG_(last_options,new_options);

return editor.updateOptions(cljs.core.clj__GT_js(new_options));
} else {
return null;
}
} else {
return null;
}
}),new cljs.core.Keyword(null,"component-will-unmount","component-will-unmount",-2058314698),(function (___$1){
var seq__21043_21105 = cljs.core.seq(cljs.core.deref(disposables));
var chunk__21044_21106 = null;
var count__21045_21107 = (0);
var i__21046_21108 = (0);
while(true){
if((i__21046_21108 < count__21045_21107)){
var d_21109 = chunk__21044_21106.cljs$core$IIndexed$_nth$arity$2(null,i__21046_21108);
if(cljs.core.truth_((function (){var and__5160__auto__ = d_21109;
if(cljs.core.truth_(and__5160__auto__)){
return d_21109.dispose;
} else {
return and__5160__auto__;
}
})())){
d_21109.dispose();
} else {
}


var G__21110 = seq__21043_21105;
var G__21111 = chunk__21044_21106;
var G__21112 = count__21045_21107;
var G__21113 = (i__21046_21108 + (1));
seq__21043_21105 = G__21110;
chunk__21044_21106 = G__21111;
count__21045_21107 = G__21112;
i__21046_21108 = G__21113;
continue;
} else {
var temp__5825__auto___21114 = cljs.core.seq(seq__21043_21105);
if(temp__5825__auto___21114){
var seq__21043_21115__$1 = temp__5825__auto___21114;
if(cljs.core.chunked_seq_QMARK_(seq__21043_21115__$1)){
var c__5694__auto___21116 = cljs.core.chunk_first(seq__21043_21115__$1);
var G__21117 = cljs.core.chunk_rest(seq__21043_21115__$1);
var G__21118 = c__5694__auto___21116;
var G__21119 = cljs.core.count(c__5694__auto___21116);
var G__21120 = (0);
seq__21043_21105 = G__21117;
chunk__21044_21106 = G__21118;
count__21045_21107 = G__21119;
i__21046_21108 = G__21120;
continue;
} else {
var d_21121 = cljs.core.first(seq__21043_21115__$1);
if(cljs.core.truth_((function (){var and__5160__auto__ = d_21121;
if(cljs.core.truth_(and__5160__auto__)){
return d_21121.dispose;
} else {
return and__5160__auto__;
}
})())){
d_21121.dispose();
} else {
}


var G__21122 = cljs.core.next(seq__21043_21115__$1);
var G__21123 = null;
var G__21124 = (0);
var G__21125 = (0);
seq__21043_21105 = G__21122;
chunk__21044_21106 = G__21123;
count__21045_21107 = G__21124;
i__21046_21108 = G__21125;
continue;
}
} else {
}
}
break;
}

cljs.core.reset_BANG_(disposables,cljs.core.PersistentVector.EMPTY);

var temp__5825__auto___21126 = cljs.core.deref(editor_instance);
if(cljs.core.truth_(temp__5825__auto___21126)){
var editor_21127 = temp__5825__auto___21126;
editor_21127.dispose();
} else {
}

cljs.core.reset_BANG_(editor_instance,null);

return cljs.core.reset_BANG_(container_ref,null);
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (props){
var map__21047 = props;
var map__21047__$1 = cljs.core.__destructure_map(map__21047);
var style = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21047__$1,new cljs.core.Keyword(null,"style","style",-496642736));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21047__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
cljs.core.deref(current_theme);

cljs.core.deref(global_settings);

return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.editor-wrapper","div.editor-wrapper",1872306278),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"relative "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$)),new cljs.core.Keyword(null,"style","style",-496642736),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"width","width",-384071477),"100%",new cljs.core.Keyword(null,"height","height",1025178622),"100%"], null),style], 0))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ref","ref",1289896967),(function (p1__21020_SHARP_){
return cljs.core.reset_BANG_(container_ref,p1__21020_SHARP_);
}),new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"width","width",-384071477),"100%",new cljs.core.Keyword(null,"height","height",1025178622),"100%"], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"sr-only"], null),"Press Ctrl+M to toggle Tab key moving focus out of the editor."], null)], null);
})], null));
});
/**
 * Gets the code to evaluate from the editor (selected text or full content).
 * 
 *   Args:
 *  editor (object): The Monaco editor instance.
 * 
 *   Returns:
 *  string: The code string.
 */
bb_web_ds_tools.components.editor.get_code_to_eval = (function bb_web_ds_tools$components$editor$get_code_to_eval(editor){
var selection = editor.getSelection();
var model = editor.getModel();
if(cljs.core.truth_((function (){var and__5160__auto__ = selection;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not(selection.isEmpty());
} else {
return and__5160__auto__;
}
})())){
return model.getValueInRange(selection);
} else {
return editor.getValue();
}
});
/**
 * Gets the Control key constant for the current platform.
 * 
 *   Args:
 *  mac-os? (boolean): Whether running on macOS.
 * 
 *   Returns:
 *  number: The KeyMod constant.
 */
bb_web_ds_tools.components.editor.get_ctrl_key = (function bb_web_ds_tools$components$editor$get_ctrl_key(mac_os_QMARK_){
if(cljs.core.truth_(mac_os_QMARK_)){
return shadow.js.shim.module$monaco_editor$esm$vs$editor$editor_api.KeyMod.WinCtrl;
} else {
return shadow.js.shim.module$monaco_editor$esm$vs$editor$editor_api.KeyMod.CtrlCmd;
}
});
/**
 * Sets up standard actions (like Evaluate Buffer) for the editor.
 * 
 *   Args:
 *  editor (object): The editor instance.
 *  mac-os? (boolean): Platform flag.
 *  eval-action (fn): Callback(code) to execute.
 * 
 *   Returns:
 *  IDisposable: The Monaco disposable handle.
 */
bb_web_ds_tools.components.editor.setup_editor_actions = (function bb_web_ds_tools$components$editor$setup_editor_actions(editor,mac_os_QMARK_,eval_action){
var ctrl_key = bb_web_ds_tools.components.editor.get_ctrl_key(mac_os_QMARK_);
return editor.addAction(cljs.core.clj__GT_js(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),"eval-buffer",new cljs.core.Keyword(null,"label","label",1718410804),"Evaluate Buffer",new cljs.core.Keyword(null,"keybindings","keybindings",656951934),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(ctrl_key | shadow.js.shim.module$monaco_editor$esm$vs$editor$editor_api.KeyCode.Enter)], null),new cljs.core.Keyword(null,"run","run",-1821166653),(function (ed){
var G__21051 = bb_web_ds_tools.components.editor.get_code_to_eval(ed);
return (eval_action.cljs$core$IFn$_invoke$arity$1 ? eval_action.cljs$core$IFn$_invoke$arity$1(G__21051) : eval_action.call(null,G__21051));
})], null)));
});
/**
 * Renders a list of output messages with stable keys.
 * 
 *   Args:
 *  output (seq): List of message maps {:type :text}.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.editor.render_output = (function bb_web_ds_tools$components$editor$render_output(output){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632)], null),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$1((function (idx,p__21053){
var map__21055 = p__21053;
var map__21055__$1 = cljs.core.__destructure_map(map__21055);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21055__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var text = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21055__$1,new cljs.core.Keyword(null,"text","text",-1790561697));
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pre","pre",2118456869),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(function (){var G__21057 = type;
var G__21057__$1 = (((G__21057 instanceof cljs.core.Keyword))?G__21057.fqn:null);
switch (G__21057__$1) {
case "result":
return bb_web_ds_tools.theme.text_primary;

break;
case "stdout":
return bb_web_ds_tools.theme.text_primary;

break;
case "stderr":
return bb_web_ds_tools.theme.text_danger;

break;
case "error":
return bb_web_ds_tools.theme.text_danger;

break;
default:
return bb_web_ds_tools.theme.text_primary;

}
})()], null),text], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null));
})),output);
});

//# sourceMappingURL=bb_web_ds_tools.components.editor.js.map
