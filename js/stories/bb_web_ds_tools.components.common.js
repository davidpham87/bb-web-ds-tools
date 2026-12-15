var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./bb_web_ds_tools.theme.js");
require("./re_frame.core.js");
require("./reagent.core.js");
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

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.components.common.js");

goog.provide('bb_web_ds_tools.components.common');
/**
 * Returns CSS classes for a button based on variant and disabled state.
 */
bb_web_ds_tools.components.common.get_button_classes = (function bb_web_ds_tools$components$common$get_button_classes(variant,disabled_QMARK_,size){
var size_classes = (function (){var G__20870 = size;
var G__20870__$1 = (((G__20870 instanceof cljs.core.Keyword))?G__20870.fqn:null);
switch (G__20870__$1) {
case "xs":
return "text-xs px-2 py-1 rounded transition-colors";

break;
case "sm":
return "py-1 px-3 text-sm font-medium rounded shadow-sm transition-all duration-200";

break;
default:
return "py-2 px-4 text-sm font-bold rounded shadow-sm transition-all duration-200";

}
})();
var color_classes = (cljs.core.truth_(disabled_QMARK_)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_disabled)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_disabled)+" cursor-not-allowed"):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__20872 = variant;
var G__20872__$1 = (((G__20872 instanceof cljs.core.Keyword))?G__20872.fqn:null);
switch (G__20872__$1) {
case "primary":
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary_hover)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button_primary));

break;
case "danger":
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_danger)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_danger_hover)+" text-white");

break;
case "info":
return "bg-blue-600 hover:bg-blue-700 text-white";

break;
default:
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(size,new cljs.core.Keyword(null,"xs","xs",649443341))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_xs)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_xs_hover)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button));
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button));
}

}
})())+" active:scale-[0.98]"));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(size_classes)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(color_classes)+" focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2");
});
/**
 * Renders a styled button component.
 * Unified component.
 * 
 *   Args:
 *  props (map): Standard HTML attributes.
 *    - :size (keyword): :sm, :xs, or :md (default).
 *    - :variant (keyword): :primary, :danger, :info, or nil (default).
 *  children (rest): Child elements.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.button = (function bb_web_ds_tools$components$common$button(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21037 = arguments.length;
var i__5898__auto___21038 = (0);
while(true){
if((i__5898__auto___21038 < len__5897__auto___21037)){
args__5903__auto__.push((arguments[i__5898__auto___21038]));

var G__21039 = (i__5898__auto___21038 + (1));
i__5898__auto___21038 = G__21039;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.components.common.button.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.components.common.button.cljs$core$IFn$_invoke$arity$variadic = (function (props,children){
var map__20877 = props;
var map__20877__$1 = cljs.core.__destructure_map(map__20877);
var variant = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20877__$1,new cljs.core.Keyword(null,"variant","variant",-424354234));
var disabled = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20877__$1,new cljs.core.Keyword(null,"disabled","disabled",-1529784218));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20877__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var size = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20877__$1,new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"md","md",707286655));
var clean_props = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(props,new cljs.core.Keyword(null,"variant","variant",-424354234),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"size","size",1098693007)], 0));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),"button"], null),clean_props,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.common.get_button_classes(variant,disabled,size))+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$))], null)], 0))], null),children);
}));

(bb_web_ds_tools.components.common.button.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.components.common.button.cljs$lang$applyTo = (function (seq20873){
var G__20874 = cljs.core.first(seq20873);
var seq20873__$1 = cljs.core.next(seq20873);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20874,seq20873__$1);
}));

/**
 * Renders an informational button (blue style).
 */
bb_web_ds_tools.components.common.button_info = (function bb_web_ds_tools$components$common$button_info(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21040 = arguments.length;
var i__5898__auto___21041 = (0);
while(true){
if((i__5898__auto___21041 < len__5897__auto___21040)){
args__5903__auto__.push((arguments[i__5898__auto___21041]));

var G__21042 = (i__5898__auto___21041 + (1));
i__5898__auto___21041 = G__21042;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.components.common.button_info.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.components.common.button_info.cljs$core$IFn$_invoke$arity$variadic = (function (props,children){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341)], null),props,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"info","info",-317069002)], null)], 0))], null),children);
}));

(bb_web_ds_tools.components.common.button_info.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.components.common.button_info.cljs$lang$applyTo = (function (seq20879){
var G__20880 = cljs.core.first(seq20879);
var seq20879__$1 = cljs.core.next(seq20879);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20880,seq20879__$1);
}));

/**
 * Renders an icon button that acts as a link, opening in a new tab.
 * 
 *   Args:
 *  props (map): Props. Keys:
 *    - :href (string): The URL.
 *    - :icon (hiccup): The icon SVG.
 *    - :title (string): Tooltip.
 *    - :aria-label (string, optional): Accessible label (defaults to title).
 *    - :class (string): Extra classes.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.icon_button_link = (function bb_web_ds_tools$components$common$icon_button_link(p__20882){
var map__20883 = p__20882;
var map__20883__$1 = cljs.core.__destructure_map(map__20883);
var href = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20883__$1,new cljs.core.Keyword(null,"href","href",-793805698));
var icon = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20883__$1,new cljs.core.Keyword(null,"icon","icon",1679606541));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20883__$1,new cljs.core.Keyword(null,"title","title",636505583));
var aria_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20883__$1,new cljs.core.Keyword(null,"aria-label","aria-label",455891514));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20883__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"href","href",-793805698),href,new cljs.core.Keyword(null,"target","target",253001721),"_blank",new cljs.core.Keyword(null,"rel","rel",1378823488),"noopener noreferrer",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(function (){var or__5162__auto__ = aria_label;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return title;
}
})(),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-2 min-w-6 min-h-6 rounded hover:bg-white/10 transition-colors "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" hover:text-white inline-flex items-center justify-center "+"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$)),new cljs.core.Keyword(null,"title","title",636505583),title], null),icon], null);
});
bb_web_ds_tools.components.common.help_icon = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"xmlns","xmlns",-1862095571),"http://www.w3.org/2000/svg",new cljs.core.Keyword(null,"fill","fill",883462889),"none",new cljs.core.Keyword(null,"viewBox","viewBox",-469489477),"0 0 24 24",new cljs.core.Keyword(null,"stroke-width","stroke-width",716836435),"1.5",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"currentColor",new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true",new cljs.core.Keyword(null,"class","class",-2030961996),"w-4 h-4"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"stroke-linecap","stroke-linecap",-1201103248),"round",new cljs.core.Keyword(null,"stroke-linejoin","stroke-linejoin",-1810816406),"round",new cljs.core.Keyword(null,"d","d",1972142424),"M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"], null)], null)], null);
/**
 * Renders a help button linking to a URL.
 * 
 *   Args:
 *  props (map): Props. Keys:
 *    - :href (string): The URL.
 *    - :title (string): Tooltip.
 *    - :aria-label (string, optional): Accessible label.
 *    - :class (string): Extra classes.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.help_button = (function bb_web_ds_tools$components$common$help_button(p__20887){
var map__20888 = p__20887;
var map__20888__$1 = cljs.core.__destructure_map(map__20888);
var href = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20888__$1,new cljs.core.Keyword(null,"href","href",-793805698));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20888__$1,new cljs.core.Keyword(null,"title","title",636505583));
var aria_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20888__$1,new cljs.core.Keyword(null,"aria-label","aria-label",455891514));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20888__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.icon_button_link,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"href","href",-793805698),href,new cljs.core.Keyword(null,"title","title",636505583),(function (){var or__5162__auto__ = title;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "Help";
}
})(),new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(function (){var or__5162__auto__ = aria_label;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = title;
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "Help";
}
}
})(),new cljs.core.Keyword(null,"class","class",-2030961996),(function (){var or__5162__auto__ = class$;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "p-1 min-w-6 min-h-6 opacity-70 hover:opacity-100 mb-2";
}
})(),new cljs.core.Keyword(null,"icon","icon",1679606541),bb_web_ds_tools.components.common.help_icon], null)], null);
});
/**
 * Renders a styled input element. Dispatches a re-frame event on change if provided.
 * 
 *   Args:
 *  props (map): Input attributes. Keys:
 *    - :value (any): Current value.
 *    - :on-change (fn): Callback function.
 *    - :on-change-event (vector): Re-frame event vector to dispatch on change (value appended).
 *    - :placeholder (string): Placeholder text.
 *    - :class (string): CSS classes.
 *    - :type (string): Input type (default 'text').
 *    - :checked (boolean): Checked state for checkboxes.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.input = (function bb_web_ds_tools$components$common$input(p__20897){
var map__20898 = p__20897;
var map__20898__$1 = cljs.core.__destructure_map(map__20898);
var props = map__20898__$1;
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20898__$1,new cljs.core.Keyword(null,"value","value",305978217));
var on_change = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20898__$1,new cljs.core.Keyword(null,"on-change","on-change",-732046149));
var on_change_event = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20898__$1,new cljs.core.Keyword(null,"on-change-event","on-change-event",-1723026359));
var placeholder = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20898__$1,new cljs.core.Keyword(null,"placeholder","placeholder",-104873083));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20898__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20898__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var checked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20898__$1,new cljs.core.Keyword(null,"checked","checked",-50955819));
var handle_change = (function (e){
if(cljs.core.truth_(on_change)){
(on_change.cljs$core$IFn$_invoke$arity$1 ? on_change.cljs$core$IFn$_invoke$arity$1(e) : on_change.call(null,e));
} else {
}

if(cljs.core.truth_(on_change_event)){
var new_val = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(type,"checkbox"))?e.target.checked:e.target.value);
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_change_event,new_val));
} else {
return null;
}
});
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-full "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" rounded px-2 py-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_focus)+" focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transition-colors "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$)),new cljs.core.Keyword(null,"type","type",1174270348),(function (){var or__5162__auto__ = type;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "text";
}
})(),new cljs.core.Keyword(null,"value","value",305978217),value,new cljs.core.Keyword(null,"checked","checked",-50955819),checked,new cljs.core.Keyword(null,"on-change","on-change",-732046149),handle_change,new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),placeholder], null),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(props,new cljs.core.Keyword(null,"class","class",-2030961996),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"on-change","on-change",-732046149),new cljs.core.Keyword(null,"on-change-event","on-change-event",-1723026359),new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"checked","checked",-50955819)], 0))], 0))], null);
});
/**
 * Renders a styled select dropdown.
 * 
 *   Args:
 *  props (map): Select attributes. Keys:
 *    - :value (any): Selected value.
 *    - :on-change (fn): Callback function.
 *    - :on-change-event (vector): Re-frame event vector.
 *    - :class (string): CSS classes.
 *  children (rest): Option elements.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.select = (function bb_web_ds_tools$components$common$select(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21048 = arguments.length;
var i__5898__auto___21049 = (0);
while(true){
if((i__5898__auto___21049 < len__5897__auto___21048)){
args__5903__auto__.push((arguments[i__5898__auto___21049]));

var G__21050 = (i__5898__auto___21049 + (1));
i__5898__auto___21049 = G__21050;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.components.common.select.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.components.common.select.cljs$core$IFn$_invoke$arity$variadic = (function (props,children){
var map__20925 = props;
var map__20925__$1 = cljs.core.__destructure_map(map__20925);
var on_change = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20925__$1,new cljs.core.Keyword(null,"on-change","on-change",-732046149));
var on_change_event = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20925__$1,new cljs.core.Keyword(null,"on-change-event","on-change-event",-1723026359));
var handle_change = (function (e){
if(cljs.core.truth_(on_change)){
(on_change.cljs$core$IFn$_invoke$arity$1 ? on_change.cljs$core$IFn$_invoke$arity$1(e) : on_change.call(null,e));
} else {
}

if(cljs.core.truth_(on_change_event)){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_change_event,e.target.value));
} else {
return null;
}
});
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" p-2 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props))),new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"value","value",305978217).cljs$core$IFn$_invoke$arity$1(props),new cljs.core.Keyword(null,"on-change","on-change",-732046149),handle_change], null),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(props,new cljs.core.Keyword(null,"class","class",-2030961996),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"on-change","on-change",-732046149),new cljs.core.Keyword(null,"on-change-event","on-change-event",-1723026359)], 0))], 0))], null),children);
}));

(bb_web_ds_tools.components.common.select.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.components.common.select.cljs$lang$applyTo = (function (seq20913){
var G__20914 = cljs.core.first(seq20913);
var seq20913__$1 = cljs.core.next(seq20913);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20914,seq20913__$1);
}));

/**
 * Renders a styled textarea element.
 * 
 *   Args:
 *  props (map): Textarea attributes.
 *    - :value (string): Content.
 *    - :on-change (fn): Callback.
 *    - :on-change-event (vector): Re-frame event.
 *    - :placeholder (string): Placeholder text.
 *    - :class (string): CSS classes.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.textarea = (function bb_web_ds_tools$components$common$textarea(p__20930){
var map__20931 = p__20930;
var map__20931__$1 = cljs.core.__destructure_map(map__20931);
var props = map__20931__$1;
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20931__$1,new cljs.core.Keyword(null,"value","value",305978217));
var on_change = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20931__$1,new cljs.core.Keyword(null,"on-change","on-change",-732046149));
var on_change_event = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20931__$1,new cljs.core.Keyword(null,"on-change-event","on-change-event",-1723026359));
var placeholder = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20931__$1,new cljs.core.Keyword(null,"placeholder","placeholder",-104873083));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20931__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var handle_change = (function (e){
if(cljs.core.truth_(on_change)){
(on_change.cljs$core$IFn$_invoke$arity$1 ? on_change.cljs$core$IFn$_invoke$arity$1(e) : on_change.call(null,e));
} else {
}

if(cljs.core.truth_(on_change_event)){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_change_event,e.target.value));
} else {
return null;
}
});
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"textarea","textarea",-650375824),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-full "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" rounded p-4 font-mono text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_focus)+" focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transition-colors "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$)),new cljs.core.Keyword(null,"value","value",305978217),value,new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),placeholder,new cljs.core.Keyword(null,"on-change","on-change",-732046149),handle_change], null),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(props,new cljs.core.Keyword(null,"class","class",-2030961996),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),new cljs.core.Keyword(null,"on-change","on-change",-732046149),new cljs.core.Keyword(null,"on-change-event","on-change-event",-1723026359)], 0))], 0))], null);
});
/**
 * Renders a preformatted code block.
 * 
 *   Args:
 *  props (map): Props. Keys:
 *    - :content (string): The text content.
 *    - :aria-label (string, optional): Accessible label for the region.
 *    - :class (string): CSS classes.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.pre_block = (function bb_web_ds_tools$components$common$pre_block(p__20932){
var map__20933 = p__20932;
var map__20933__$1 = cljs.core.__destructure_map(map__20933);
var props = map__20933__$1;
var content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20933__$1,new cljs.core.Keyword(null,"content","content",15833224));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20933__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var aria_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20933__$1,new cljs.core.Keyword(null,"aria-label","aria-label",455891514));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pre","pre",2118456869),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"tab-index","tab-index",895755393),(0),new cljs.core.Keyword(null,"role","role",-736691072),"region",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(function (){var or__5162__auto__ = aria_label;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "Code output";
}
})(),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-full "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_code)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" rounded p-4 font-mono text-sm overflow-auto scrollbar-thin "+"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$))], null),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(props,new cljs.core.Keyword(null,"content","content",15833224),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"aria-label","aria-label",455891514)], 0))], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"code","code",1586293142),content], null)], null);
});
/**
 * Renders a card container component.
 * 
 *   Args:
 *  props (map): HTML attributes.
 *  children (rest): Child elements.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.card = (function bb_web_ds_tools$components$common$card(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21052 = arguments.length;
var i__5898__auto___21054 = (0);
while(true){
if((i__5898__auto___21054 < len__5897__auto___21052)){
args__5903__auto__.push((arguments[i__5898__auto___21054]));

var G__21056 = (i__5898__auto___21054 + (1));
i__5898__auto___21054 = G__21056;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.components.common.card.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.components.common.card.cljs$core$IFn$_invoke$arity$variadic = (function (props,children){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" rounded shadow-md "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props)))], null),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996))], 0))], null),children);
}));

(bb_web_ds_tools.components.common.card.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.components.common.card.cljs$lang$applyTo = (function (seq20936){
var G__20937 = cljs.core.first(seq20936);
var seq20936__$1 = cljs.core.next(seq20936);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20937,seq20936__$1);
}));

/**
 * Renders a responsive container for a table.
 * 
 *   Args:
 *  props (map): HTML attributes.
 *  children (rest): Child elements.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.table_container = (function bb_web_ds_tools$components$common$table_container(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21058 = arguments.length;
var i__5898__auto___21059 = (0);
while(true){
if((i__5898__auto___21059 < len__5897__auto___21058)){
args__5903__auto__.push((arguments[i__5898__auto___21059]));

var G__21060 = (i__5898__auto___21059 + (1));
i__5898__auto___21059 = G__21060;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.components.common.table_container.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.components.common.table_container.cljs$core$IFn$_invoke$arity$variadic = (function (props,children){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"tab-index","tab-index",895755393),(0),new cljs.core.Keyword(null,"role","role",-736691072),"region",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"overflow-x-auto "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_table_body)+" rounded shadow-md border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props)))], null),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996))], 0))], null),children);
}));

(bb_web_ds_tools.components.common.table_container.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.components.common.table_container.cljs$lang$applyTo = (function (seq20938){
var G__20939 = cljs.core.first(seq20938);
var seq20938__$1 = cljs.core.next(seq20938);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20939,seq20938__$1);
}));

/**
 * Renders a styled table element.
 * 
 *   Args:
 *  props (map): HTML attributes.
 *  children (rest): Child elements.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.table = (function bb_web_ds_tools$components$common$table(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21063 = arguments.length;
var i__5898__auto___21064 = (0);
while(true){
if((i__5898__auto___21064 < len__5897__auto___21063)){
args__5903__auto__.push((arguments[i__5898__auto___21064]));

var G__21065 = (i__5898__auto___21064 + (1));
i__5898__auto___21064 = G__21065;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.components.common.table.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.components.common.table.cljs$core$IFn$_invoke$arity$variadic = (function (props,children){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"table","table",-564943036),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"min-w-full divide-y "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props)))], null),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996))], 0))], null),children);
}));

(bb_web_ds_tools.components.common.table.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.components.common.table.cljs$lang$applyTo = (function (seq20953){
var G__20954 = cljs.core.first(seq20953);
var seq20953__$1 = cljs.core.next(seq20953);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20954,seq20953__$1);
}));

/**
 * Renders a table head element.
 * 
 *   Args:
 *  props (map): HTML attributes.
 *  children (rest): Child elements.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.thead = (function bb_web_ds_tools$components$common$thead(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21067 = arguments.length;
var i__5898__auto___21068 = (0);
while(true){
if((i__5898__auto___21068 < len__5897__auto___21067)){
args__5903__auto__.push((arguments[i__5898__auto___21068]));

var G__21069 = (i__5898__auto___21068 + (1));
i__5898__auto___21068 = G__21069;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.components.common.thead.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.components.common.thead.cljs$core$IFn$_invoke$arity$variadic = (function (props,children){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"thead","thead",-291875296),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_table_head)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props)))], null),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996))], 0))], null),children);
}));

(bb_web_ds_tools.components.common.thead.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.components.common.thead.cljs$lang$applyTo = (function (seq20959){
var G__20960 = cljs.core.first(seq20959);
var seq20959__$1 = cljs.core.next(seq20959);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20960,seq20959__$1);
}));

/**
 * Renders a table body element.
 * 
 *   Args:
 *  props (map): HTML attributes.
 *  children (rest): Child elements.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.tbody = (function bb_web_ds_tools$components$common$tbody(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21071 = arguments.length;
var i__5898__auto___21072 = (0);
while(true){
if((i__5898__auto___21072 < len__5897__auto___21071)){
args__5903__auto__.push((arguments[i__5898__auto___21072]));

var G__21073 = (i__5898__auto___21072 + (1));
i__5898__auto___21072 = G__21073;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.components.common.tbody.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.components.common.tbody.cljs$core$IFn$_invoke$arity$variadic = (function (props,children){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tbody","tbody",-80678300),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_table_body)+" divide-y "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props)))], null),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996))], 0))], null),children);
}));

(bb_web_ds_tools.components.common.tbody.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.components.common.tbody.cljs$lang$applyTo = (function (seq20962){
var G__20963 = cljs.core.first(seq20962);
var seq20962__$1 = cljs.core.next(seq20962);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20963,seq20962__$1);
}));

/**
 * Renders a table row element.
 * 
 *   Args:
 *  props (map): HTML attributes.
 *  children (rest): Child elements.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.tr = (function bb_web_ds_tools$components$common$tr(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21074 = arguments.length;
var i__5898__auto___21075 = (0);
while(true){
if((i__5898__auto___21075 < len__5897__auto___21074)){
args__5903__auto__.push((arguments[i__5898__auto___21075]));

var G__21076 = (i__5898__auto___21075 + (1));
i__5898__auto___21075 = G__21076;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.components.common.tr.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.components.common.tr.cljs$core$IFn$_invoke$arity$variadic = (function (props,children){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tr","tr",-1424774646),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_table_row_hover)+" transition-colors "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props)))], null),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996))], 0))], null),children);
}));

(bb_web_ds_tools.components.common.tr.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.components.common.tr.cljs$lang$applyTo = (function (seq20964){
var G__20965 = cljs.core.first(seq20964);
var seq20964__$1 = cljs.core.next(seq20964);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20965,seq20964__$1);
}));

/**
 * Renders a table header cell.
 * 
 *   Args:
 *  props (map): HTML attributes.
 *  children (rest): Child elements.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.th = (function bb_web_ds_tools$components$common$th(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21077 = arguments.length;
var i__5898__auto___21078 = (0);
while(true){
if((i__5898__auto___21078 < len__5897__auto___21077)){
args__5903__auto__.push((arguments[i__5898__auto___21078]));

var G__21079 = (i__5898__auto___21078 + (1));
i__5898__auto___21078 = G__21079;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.components.common.th.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.components.common.th.cljs$core$IFn$_invoke$arity$variadic = (function (props,children){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"th","th",-545608566),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"scope","scope",-439358418),"col",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-3 py-2 text-left text-xs font-medium "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)+" uppercase tracking-wider "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props)))], null),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996))], 0))], null),children);
}));

(bb_web_ds_tools.components.common.th.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.components.common.th.cljs$lang$applyTo = (function (seq20967){
var G__20968 = cljs.core.first(seq20967);
var seq20967__$1 = cljs.core.next(seq20967);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20968,seq20967__$1);
}));

/**
 * Renders a table data cell.
 * 
 *   Args:
 *  props (map): HTML attributes.
 *  children (rest): Child elements.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.td = (function bb_web_ds_tools$components$common$td(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21080 = arguments.length;
var i__5898__auto___21081 = (0);
while(true){
if((i__5898__auto___21081 < len__5897__auto___21080)){
args__5903__auto__.push((arguments[i__5898__auto___21081]));

var G__21082 = (i__5898__auto___21081 + (1));
i__5898__auto___21081 = G__21082;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.components.common.td.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.components.common.td.cljs$core$IFn$_invoke$arity$variadic = (function (props,children){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"td","td",1479933353),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-3 py-1.5 whitespace-nowrap text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props)))], null),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996))], 0))], null),children);
}));

(bb_web_ds_tools.components.common.td.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.components.common.td.cljs$lang$applyTo = (function (seq20969){
var G__20970 = cljs.core.first(seq20969);
var seq20969__$1 = cljs.core.next(seq20969);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20970,seq20969__$1);
}));

/**
 * Renders a standard page header.
 * 
 *   Args:
 *  text (string): Header text.
 *  children (rest): Optional additional content (e.g., buttons) to place on the right.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.page_header = (function bb_web_ds_tools$components$common$page_header(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21083 = arguments.length;
var i__5898__auto___21084 = (0);
while(true){
if((i__5898__auto___21084 < len__5897__auto___21083)){
args__5903__auto__.push((arguments[i__5898__auto___21084]));

var G__21085 = (i__5898__auto___21084 + (1));
i__5898__auto___21084 = G__21085;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.components.common.page_header.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.components.common.page_header.cljs$core$IFn$_invoke$arity$variadic = (function (text,children){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center justify-between mb-6 pb-2 border-b "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-2xl font-bold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),text], null)], null),children);
}));

(bb_web_ds_tools.components.common.page_header.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.components.common.page_header.cljs$lang$applyTo = (function (seq20971){
var G__20972 = cljs.core.first(seq20971);
var seq20971__$1 = cljs.core.next(seq20971);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20972,seq20971__$1);
}));

/**
 * Renders a standard section header.
 * 
 *   Args:
 *  text (string): Header text.
 *  children (rest): Optional additional content.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.section_header = (function bb_web_ds_tools$components$common$section_header(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21086 = arguments.length;
var i__5898__auto___21087 = (0);
while(true){
if((i__5898__auto___21087 < len__5897__auto___21086)){
args__5903__auto__.push((arguments[i__5898__auto___21087]));

var G__21088 = (i__5898__auto___21087 + (1));
i__5898__auto___21087 = G__21088;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.components.common.section_header.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.components.common.section_header.cljs$core$IFn$_invoke$arity$variadic = (function (text,children){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center justify-between mb-4"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xl font-semibold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),text], null)], null),children);
}));

(bb_web_ds_tools.components.common.section_header.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.components.common.section_header.cljs$lang$applyTo = (function (seq20997){
var G__20998 = cljs.core.first(seq20997);
var seq20997__$1 = cljs.core.next(seq20997);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20998,seq20997__$1);
}));

/**
 * Renders a label element.
 * 
 *   Args:
 *  props (map, optional): HTML attributes (e.g. :for, :class).
 *  text (string): The label text.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.label = (function bb_web_ds_tools$components$common$label(var_args){
var G__21006 = arguments.length;
switch (G__21006) {
case 1:
return bb_web_ds_tools.components.common.label.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.components.common.label.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.components.common.label.cljs$core$IFn$_invoke$arity$1 = (function (text){
return bb_web_ds_tools.components.common.label.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,text);
}));

(bb_web_ds_tools.components.common.label.cljs$core$IFn$_invoke$arity$2 = (function (props,text){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"block text-sm font-medium "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" mb-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props)))], null),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996))], 0)),text], null);
}));

(bb_web_ds_tools.components.common.label.cljs$lang$maxFixedArity = 2);

/**
 * Renders a trash/delete icon SVG.
 * 
 *   Args:
 *  props (map, optional): SVG attributes.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.dustbin_icon = (function bb_web_ds_tools$components$common$dustbin_icon(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21090 = arguments.length;
var i__5898__auto___21091 = (0);
while(true){
if((i__5898__auto___21091 < len__5897__auto___21090)){
args__5903__auto__.push((arguments[i__5898__auto___21091]));

var G__21092 = (i__5898__auto___21091 + (1));
i__5898__auto___21091 = G__21092;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return bb_web_ds_tools.components.common.dustbin_icon.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(bb_web_ds_tools.components.common.dustbin_icon.cljs$core$IFn$_invoke$arity$variadic = (function (p__21012){
var vec__21013 = p__21012;
var props = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21013,(0),null);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"xmlns","xmlns",-1862095571),"http://www.w3.org/2000/svg",new cljs.core.Keyword(null,"fill","fill",883462889),"none",new cljs.core.Keyword(null,"viewBox","viewBox",-469489477),"0 0 24 24",new cljs.core.Keyword(null,"stroke-width","stroke-width",716836435),"1.5",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"currentColor",new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true",new cljs.core.Keyword(null,"class","class",-2030961996),"w-4 h-4"], null),props], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"stroke-linecap","stroke-linecap",-1201103248),"round",new cljs.core.Keyword(null,"stroke-linejoin","stroke-linejoin",-1810816406),"round",new cljs.core.Keyword(null,"d","d",1972142424),"m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.052.68-.107 1.022-.166m-1.022.165L5.34 19.673a2.25 2.25 0 0 0 2.244 2.077H8.084a2.25 2.25 0 0 0 2.244-2.077L14.74 9m-6.42 10.668L9.26 9m9.968-3.21c-1.378-.225-2.776-.39-4.188-.475M6.887 5.79c1.378-.225 2.776-.39 4.188-.475m0 0V4.868a2.25 2.25 0 0 1 2.25-2.25h1.5a2.25 2.25 0 0 1 2.25 2.25v.912m-6 0h6m-6 0a48.11 48.11 0 0 1-3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"], null)], null)], null);
}));

(bb_web_ds_tools.components.common.dustbin_icon.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(bb_web_ds_tools.components.common.dustbin_icon.cljs$lang$applyTo = (function (seq21011){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq21011));
}));

bb_web_ds_tools.components.common.nav_items = new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),"Workspaces",new cljs.core.Keyword(null,"route","route",329891309),new cljs.core.Keyword(null,"workspaces","workspaces",168825563),new cljs.core.Keyword(null,"icon","icon",1679606541),"\uD83D\uDCC2"], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),"Datasets",new cljs.core.Keyword(null,"route","route",329891309),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"icon","icon",1679606541),"\uD83D\uDCCA"], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),"Vega-Lite",new cljs.core.Keyword(null,"route","route",329891309),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"icon","icon",1679606541),"\uD83D\uDCC8"], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),"Code",new cljs.core.Keyword(null,"route","route",329891309),new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.Keyword(null,"icon","icon",1679606541),"\uD83D\uDCBB"], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),"Malli",new cljs.core.Keyword(null,"route","route",329891309),new cljs.core.Keyword(null,"malli","malli",814072082),new cljs.core.Keyword(null,"icon","icon",1679606541),"\u2705"], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),"HoneySQL",new cljs.core.Keyword(null,"route","route",329891309),new cljs.core.Keyword(null,"honeysql","honeysql",1617091670),new cljs.core.Keyword(null,"icon","icon",1679606541),"\uD83C\uDF6F"], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),"Gemma",new cljs.core.Keyword(null,"route","route",329891309),new cljs.core.Keyword(null,"gemma","gemma",2017704848),new cljs.core.Keyword(null,"icon","icon",1679606541),"\uD83E\uDD16"], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),"App DB",new cljs.core.Keyword(null,"route","route",329891309),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"icon","icon",1679606541),"\uD83D\uDDC4\uFE0F"], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),"Settings",new cljs.core.Keyword(null,"route","route",329891309),new cljs.core.Keyword(null,"settings","settings",1556144875),new cljs.core.Keyword(null,"icon","icon",1679606541),"\u2699\uFE0F"], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),"Changelog",new cljs.core.Keyword(null,"route","route",329891309),new cljs.core.Keyword(null,"changelog","changelog",-435725878),new cljs.core.Keyword(null,"icon","icon",1679606541),"\uD83D\uDCDC"], null)], null);
/**
 * Renders a top-level navigation tab bar (secondary nav).
 * 
 *   Args:
 *  props (map): Props. Keys:
 *    - :tabs (seq): List of maps with :id, :label.
 *    - :active-tab-id (any): ID of active tab.
 *    - :on-change (fn): Callback(id).
 *    - :aria-label (string, optional): Accessible label for the nav landmark.
 *    - :class (string): CSS classes.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.nav_tabs = (function bb_web_ds_tools$components$common$nav_tabs(p__21016){
var map__21017 = p__21016;
var map__21017__$1 = cljs.core.__destructure_map(map__21017);
var tabs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21017__$1,new cljs.core.Keyword(null,"tabs","tabs",-779855354));
var active_tab_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21017__$1,new cljs.core.Keyword(null,"active-tab-id","active-tab-id",1961631694));
var on_change = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21017__$1,new cljs.core.Keyword(null,"on-change","on-change",-732046149));
var aria_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21017__$1,new cljs.core.Keyword(null,"aria-label","aria-label",455891514));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21017__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"nav","nav",719540477),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(function (){var or__5162__auto__ = aria_label;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "Section";
}
})(),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-row space-x-6 border-b "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" px-4 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar)+" shrink-0 overflow-x-auto "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$))], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__21018){
var map__21019 = p__21018;
var map__21019__$1 = cljs.core.__destructure_map(map__21019);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21019__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21019__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_tab_id,id);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-current","aria-current",1889851611),((active_QMARK_)?"page":null),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"py-3 font-medium whitespace-nowrap transition-colors border-b-2 "+"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((active_QMARK_)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)):(""+"border-transparent "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" hover:opacity-100")))),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
if(cljs.core.truth_(on_change)){
return (on_change.cljs$core$IFn$_invoke$arity$1 ? on_change.cljs$core$IFn$_invoke$arity$1(id) : on_change.call(null,id));
} else {
return null;
}
})], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id))], null));
})),tabs);
});
/**
 * Renders a card that can be collapsed vertically.
 * 
 *   Args:
 *  props (map): Props. Keys:
 *    - :title (string): The card title.
 *    - :default-expanded? (boolean): Initial state (default true).
 *    - :class (string): Extra classes for the container.
 *    - :header-class (string): Extra classes for the header.
 *    - :body-class (string): Extra classes for the body.
 *  children (rest): The content of the card.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.common.collapsible_card = (function bb_web_ds_tools$components$common$collapsible_card(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21128 = arguments.length;
var i__5898__auto___21129 = (0);
while(true){
if((i__5898__auto___21129 < len__5897__auto___21128)){
args__5903__auto__.push((arguments[i__5898__auto___21129]));

var G__21130 = (i__5898__auto___21129 + (1));
i__5898__auto___21129 = G__21130;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.components.common.collapsible_card.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.components.common.collapsible_card.cljs$core$IFn$_invoke$arity$variadic = (function (props,children){
var with_let21024 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let21024","with-let21024",1872522939));
var temp__5829__auto___21131 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___21131 == null)){
} else {
var c__20257__auto___21132 = temp__5829__auto___21131;
if((with_let21024.generation === c__20257__auto___21132.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let21024.generation = c__20257__auto___21132.ratomGeneration);
}

var init21025 = (with_let21024.length === (0));
var expanded_QMARK_ = ((((init21025) || (cljs.core.not(with_let21024.hasOwnProperty((0))))))?(with_let21024[(0)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"default-expanded?","default-expanded?",1897894874).cljs$core$IFn$_invoke$arity$2(props,true))):(with_let21024[(0)]));
var panel_id = ((((init21025) || (cljs.core.not(with_let21024.hasOwnProperty((1))))))?(with_let21024[(1)] = (""+"collapsible-card-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid()))):(with_let21024[(1)]));
var res21026 = (function (){var map__21028 = props;
var map__21028__$1 = cljs.core.__destructure_map(map__21028);
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21028__$1,new cljs.core.Keyword(null,"title","title",636505583));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21028__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var header_class = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21028__$1,new cljs.core.Keyword(null,"header-class","header-class",-689805555));
var body_class = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21028__$1,new cljs.core.Keyword(null,"body-class","body-class",-633564203));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" rounded shadow-md "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"m-0"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-expanded","aria-expanded",-1360942393),cljs.core.boolean$(cljs.core.deref(expanded_QMARK_)),new cljs.core.Keyword(null,"aria-controls","aria-controls",-1872379154),panel_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-full flex items-center justify-between px-4 py-3 text-left font-bold text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)+" rounded-t "+"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(cljs.core.deref(expanded_QMARK_))?(""+"border-b "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)):null))+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(header_class)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(expanded_QMARK_,cljs.core.not);
})], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),title], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"xmlns","xmlns",-1862095571),"http://www.w3.org/2000/svg",new cljs.core.Keyword(null,"fill","fill",883462889),"none",new cljs.core.Keyword(null,"viewBox","viewBox",-469489477),"0 0 24 24",new cljs.core.Keyword(null,"stroke-width","stroke-width",716836435),"1.5",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"currentColor",new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-4 h-4 shrink-0 transition-transform duration-200 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(cljs.core.deref(expanded_QMARK_))?"rotate-180":"rotate-0")))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"stroke-linecap","stroke-linecap",-1201103248),"round",new cljs.core.Keyword(null,"stroke-linejoin","stroke-linejoin",-1810816406),"round",new cljs.core.Keyword(null,"d","d",1972142424),"m19.5 8.25-7.5 7.5-7.5-7.5"], null)], null)], null)], null)], null),(cljs.core.truth_(cljs.core.deref(expanded_QMARK_))?cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),panel_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-4 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(body_class))], null)], null),children):null)], null);
})();
return res21026;
}));

(bb_web_ds_tools.components.common.collapsible_card.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.components.common.collapsible_card.cljs$lang$applyTo = (function (seq21021){
var G__21022 = cljs.core.first(seq21021);
var seq21021__$1 = cljs.core.next(seq21021);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__21022,seq21021__$1);
}));

/**
 * Renders a centered modal dialog overlay.
 */
bb_web_ds_tools.components.common.modal_dialog = (function bb_web_ds_tools$components$common$modal_dialog(var_args){
var args__5903__auto__ = [];
var len__5897__auto___21134 = arguments.length;
var i__5898__auto___21135 = (0);
while(true){
if((i__5898__auto___21135 < len__5897__auto___21134)){
args__5903__auto__.push((arguments[i__5898__auto___21135]));

var G__21136 = (i__5898__auto___21135 + (1));
i__5898__auto___21135 = G__21136;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.components.common.modal_dialog.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.components.common.modal_dialog.cljs$core$IFn$_invoke$arity$variadic = (function (p__21032,children){
var map__21033 = p__21032;
var map__21033__$1 = cljs.core.__destructure_map(map__21033);
var open_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__21033__$1,new cljs.core.Keyword(null,"open?","open?",1238443125),true);
var on_close = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21033__$1,new cljs.core.Keyword(null,"on-close","on-close",-761178394));
var aria_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21033__$1,new cljs.core.Keyword(null,"aria-label","aria-label",455891514));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21033__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
if(cljs.core.truth_(open_QMARK_)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"class","class",-2030961996),"fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4",new cljs.core.Keyword(null,"role","role",-736691072),"dialog",new cljs.core.Keyword(null,"aria-modal","aria-modal",553474260),"true",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),aria_label,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (e){
if(cljs.core.truth_((function (){var and__5160__auto__ = on_close;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(e.target,e.currentTarget);
} else {
return and__5160__auto__;
}
})())){
return (on_close.cljs$core$IFn$_invoke$arity$1 ? on_close.cljs$core$IFn$_invoke$arity$1(e) : on_close.call(null,e));
} else {
return null;
}
})], null),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" rounded-lg shadow-xl max-w-lg w-full p-6 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$))], null)], null),children)], null);
} else {
return null;
}
}));

(bb_web_ds_tools.components.common.modal_dialog.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.components.common.modal_dialog.cljs$lang$applyTo = (function (seq21029){
var G__21030 = cljs.core.first(seq21029);
var seq21029__$1 = cljs.core.next(seq21029);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__21030,seq21029__$1);
}));


//# sourceMappingURL=bb_web_ds_tools.components.common.js.map
