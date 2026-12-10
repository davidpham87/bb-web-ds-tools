var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./re_frame.core.js");
require("./bb_web_ds_tools.utils.themes.js");
require("./bb_web_ds_tools.theme.js");
require("./shadow.js.shim.module$monaco_editor$esm$vs$editor$editor_api.js");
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
var datascript=$CLJS.datascript || ($CLJS.datascript = {});
var module$shadow_js_shim_module$$bokuweb$zstd_wasm=$CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm || ($CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm = {});
var malli=$CLJS.malli || ($CLJS.malli = {});
var module$shadow_js_shim_module$$duckdb$duckdb_wasm=$CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm || ($CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm = {});
var me=$CLJS.me || ($CLJS.me = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api = {});
var extend_clj=$CLJS.extend_clj || ($CLJS.extend_clj = {});
var com=$CLJS.com || ($CLJS.com = {});

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.events.theme.js");

goog.provide('bb_web_ds_tools.events.theme');
bb_web_ds_tools.events.theme.storage_key = "bb-web-ds-tools-theme";
bb_web_ds_tools.events.theme.prefers_dark_QMARK_ = (function bb_web_ds_tools$events$theme$prefers_dark_QMARK_(){
try{var and__5160__auto__ = (typeof window !== 'undefined');
if(and__5160__auto__){
var and__5160__auto____$1 = window.matchMedia;
if(cljs.core.truth_(and__5160__auto____$1)){
return window.matchMedia("(prefers-color-scheme: dark)").matches;
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
}catch (e25254){var _ = e25254;
return true;
}});
/**
 * Resolves :system to :zenburn or :nord-light based on OS color scheme preference.
 */
bb_web_ds_tools.events.theme.resolve_theme_name = (function bb_web_ds_tools$events$theme$resolve_theme_name(theme_name){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(theme_name,new cljs.core.Keyword(null,"system","system",-29381724))){
if(cljs.core.truth_(bb_web_ds_tools.events.theme.prefers_dark_QMARK_())){
return new cljs.core.Keyword(null,"zenburn","zenburn",-688714384);
} else {
return new cljs.core.Keyword(null,"nord-light","nord-light",647278355);
}
} else {
if(cljs.core.contains_QMARK_(bb_web_ds_tools.utils.themes.themes,theme_name)){
return theme_name;
} else {
return new cljs.core.Keyword(null,"zenburn","zenburn",-688714384);

}
}
});
/**
 * Reads the persisted theme keyword from localStorage, returning nil if unavailable or invalid.
 */
bb_web_ds_tools.events.theme.get_persisted_theme = (function bb_web_ds_tools$events$theme$get_persisted_theme(){
try{if(cljs.core.truth_((function (){var and__5160__auto__ = (typeof window !== 'undefined');
if(and__5160__auto__){
return window.localStorage;
} else {
return and__5160__auto__;
}
})())){
var temp__5825__auto__ = window.localStorage.getItem(bb_web_ds_tools.events.theme.storage_key);
if(cljs.core.truth_(temp__5825__auto__)){
var stored = temp__5825__auto__;
var k = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(stored);
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,new cljs.core.Keyword(null,"system","system",-29381724))) || (cljs.core.contains_QMARK_(bb_web_ds_tools.utils.themes.themes,k)))){
return k;
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
}catch (e25259){var _ = e25259;
return null;
}});
bb_web_ds_tools.events.theme.persist_theme_BANG_ = (function bb_web_ds_tools$events$theme$persist_theme_BANG_(theme_name){
try{if(cljs.core.truth_((function (){var and__5160__auto__ = (typeof window !== 'undefined');
if(and__5160__auto__){
return window.localStorage;
} else {
return and__5160__auto__;
}
})())){
return window.localStorage.setItem(bb_web_ds_tools.events.theme.storage_key,cljs.core.name(theme_name));
} else {
return null;
}
}catch (e25260){var _ = e25260;
return null;
}});
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.events.theme","set-theme","bb-web-ds-tools.events.theme/set-theme",607625894),(function (p__25261,p__25262){
var map__25263 = p__25261;
var map__25263__$1 = cljs.core.__destructure_map(map__25263);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25263__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__25265 = p__25262;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25265,(0),null);
var theme_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25265,(1),null);
var opts = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25265,(2),null);
var selected = ((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(theme_name,new cljs.core.Keyword(null,"system","system",-29381724))) || (cljs.core.contains_QMARK_(bb_web_ds_tools.utils.themes.themes,theme_name))))?theme_name:new cljs.core.Keyword(null,"zenburn","zenburn",-688714384));
var resolved_name = bb_web_ds_tools.events.theme.resolve_theme_name(selected);
var theme = bb_web_ds_tools.utils.themes.get_theme(resolved_name);
var persist_QMARK_ = ((cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"persist?","persist?",-1772568760)))?new cljs.core.Keyword(null,"persist?","persist?",-1772568760).cljs$core$IFn$_invoke$arity$1(opts):true);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.events.theme","current-theme","bb-web-ds-tools.events.theme/current-theme",-1882747906),selected),new cljs.core.Keyword("theme","apply","theme/apply",1476395918),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"selected","selected",574897764),selected,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.name(resolved_name),new cljs.core.Keyword(null,"data","data",-232669377),theme,new cljs.core.Keyword(null,"css-vars","css-vars",57967357),bb_web_ds_tools.theme.resolve_theme_colors(theme),new cljs.core.Keyword(null,"persist?","persist?",-1772568760),persist_QMARK_], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.events.theme","init-theme","bb-web-ds-tools.events.theme/init-theme",1036413984),(function (_,___$1){
var initial = (function (){var or__5162__auto__ = bb_web_ds_tools.events.theme.get_persisted_theme();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"system","system",-29381724);
}
})();
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.events.theme","set-theme","bb-web-ds-tools.events.theme/set-theme",607625894),initial,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"persist?","persist?",-1772568760),false], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.events.theme","sync-system-theme","bb-web-ds-tools.events.theme/sync-system-theme",-1003094443),(function (p__25294,_){
var map__25295 = p__25294;
var map__25295__$1 = cljs.core.__destructure_map(map__25295);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25295__$1,new cljs.core.Keyword(null,"db","db",993250759));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.Keyword("bb-web-ds-tools.events.theme","current-theme","bb-web-ds-tools.events.theme/current-theme",-1882747906)),new cljs.core.Keyword(null,"system","system",-29381724))){
var resolved_name = bb_web_ds_tools.events.theme.resolve_theme_name(new cljs.core.Keyword(null,"system","system",-29381724));
var theme = bb_web_ds_tools.utils.themes.get_theme(resolved_name);
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("theme","apply","theme/apply",1476395918),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"selected","selected",574897764),new cljs.core.Keyword(null,"system","system",-29381724),new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.name(resolved_name),new cljs.core.Keyword(null,"data","data",-232669377),theme,new cljs.core.Keyword(null,"css-vars","css-vars",57967357),bb_web_ds_tools.theme.resolve_theme_colors(theme),new cljs.core.Keyword(null,"persist?","persist?",-1772568760),false], null)], null);
} else {
return null;
}
}));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.events.theme","current-theme","bb-web-ds-tools.events.theme/current-theme",-1882747906),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.events.theme","current-theme","bb-web-ds-tools.events.theme/current-theme",-1882747906),new cljs.core.Keyword(null,"zenburn","zenburn",-688714384));
})], 0));
bb_web_ds_tools.events.theme.get_base_theme = (function bb_web_ds_tools$events$theme$get_base_theme(bg_color){
var r = parseInt(cljs.core.subs.cljs$core$IFn$_invoke$arity$3(bg_color,(1),(3)),(16));
var g = parseInt(cljs.core.subs.cljs$core$IFn$_invoke$arity$3(bg_color,(3),(5)),(16));
var b = parseInt(cljs.core.subs.cljs$core$IFn$_invoke$arity$3(bg_color,(5),(7)),(16));
var brightness = ((((r * (299)) + (g * (587))) + (b * (114))) / (1000));
if((brightness > (128))){
return "vs";
} else {
return "vs-dark";
}
});
re_frame.core.reg_fx(new cljs.core.Keyword("theme","apply","theme/apply",1476395918),(function (p__25304){
var map__25305 = p__25304;
var map__25305__$1 = cljs.core.__destructure_map(map__25305);
var selected = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25305__$1,new cljs.core.Keyword(null,"selected","selected",574897764));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25305__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25305__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var css_vars = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25305__$1,new cljs.core.Keyword(null,"css-vars","css-vars",57967357));
var persist_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25305__$1,new cljs.core.Keyword(null,"persist?","persist?",-1772568760));
if(cljs.core.truth_((function (){var and__5160__auto__ = selected;
if(cljs.core.truth_(and__5160__auto__)){
return (!(persist_QMARK_ === false));
} else {
return and__5160__auto__;
}
})())){
bb_web_ds_tools.events.theme.persist_theme_BANG_(selected);
} else {
}

if((typeof document !== 'undefined')){
var root_25324 = document.documentElement;
var base_theme_25325 = (function (){var temp__5825__auto__ = new cljs.core.Keyword("portal.colors","background","portal.colors/background",-1400610375).cljs$core$IFn$_invoke$arity$1(data);
if(cljs.core.truth_(temp__5825__auto__)){
var bg = temp__5825__auto__;
return bb_web_ds_tools.events.theme.get_base_theme(bg);
} else {
return null;
}
})();
var scheme_25326 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(base_theme_25325,"vs"))?"light":"dark");
var seq__25306_25327 = cljs.core.seq(css_vars);
var chunk__25307_25328 = null;
var count__25308_25329 = (0);
var i__25309_25330 = (0);
while(true){
if((i__25309_25330 < count__25308_25329)){
var vec__25316_25331 = chunk__25307_25328.cljs$core$IIndexed$_nth$arity$2(null,i__25309_25330);
var k_25332 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25316_25331,(0),null);
var v_25333 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25316_25331,(1),null);
root_25324.style.setProperty(k_25332,v_25333);


var G__25335 = seq__25306_25327;
var G__25336 = chunk__25307_25328;
var G__25337 = count__25308_25329;
var G__25338 = (i__25309_25330 + (1));
seq__25306_25327 = G__25335;
chunk__25307_25328 = G__25336;
count__25308_25329 = G__25337;
i__25309_25330 = G__25338;
continue;
} else {
var temp__5825__auto___25339 = cljs.core.seq(seq__25306_25327);
if(temp__5825__auto___25339){
var seq__25306_25340__$1 = temp__5825__auto___25339;
if(cljs.core.chunked_seq_QMARK_(seq__25306_25340__$1)){
var c__5694__auto___25341 = cljs.core.chunk_first(seq__25306_25340__$1);
var G__25342 = cljs.core.chunk_rest(seq__25306_25340__$1);
var G__25343 = c__5694__auto___25341;
var G__25344 = cljs.core.count(c__5694__auto___25341);
var G__25345 = (0);
seq__25306_25327 = G__25342;
chunk__25307_25328 = G__25343;
count__25308_25329 = G__25344;
i__25309_25330 = G__25345;
continue;
} else {
var vec__25319_25346 = cljs.core.first(seq__25306_25340__$1);
var k_25347 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25319_25346,(0),null);
var v_25348 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25319_25346,(1),null);
root_25324.style.setProperty(k_25347,v_25348);


var G__25349 = cljs.core.next(seq__25306_25340__$1);
var G__25350 = null;
var G__25351 = (0);
var G__25352 = (0);
seq__25306_25327 = G__25349;
chunk__25307_25328 = G__25350;
count__25308_25329 = G__25351;
i__25309_25330 = G__25352;
continue;
}
} else {
}
}
break;
}

(root_25324.style.colorScheme = scheme_25326);

var temp__5825__auto___25353 = document.querySelector("meta[name=\"color-scheme\"]");
if(cljs.core.truth_(temp__5825__auto___25353)){
var meta_el_25354 = temp__5825__auto___25353;
(meta_el_25354.content = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(selected,new cljs.core.Keyword(null,"system","system",-29381724)))?"light dark":scheme_25326));
} else {
}
} else {
}

try{if(cljs.core.truth_(data)){
shadow.js.shim.module$monaco_editor$esm$vs$editor$editor_api.editor.defineTheme(name,cljs.core.clj__GT_js(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"base","base",185279322),bb_web_ds_tools.events.theme.get_base_theme(new cljs.core.Keyword("portal.colors","background","portal.colors/background",-1400610375).cljs$core$IFn$_invoke$arity$1(data)),new cljs.core.Keyword(null,"inherit","inherit",-1840815422),true,new cljs.core.Keyword(null,"rules","rules",1198912366),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"background","background",-863952629),new cljs.core.Keyword("portal.colors","background","portal.colors/background",-1400610375).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"foreground","foreground",499022036),new cljs.core.Keyword("portal.colors","text","portal.colors/text",1967472969).cljs$core$IFn$_invoke$arity$1(data)], null)], null),new cljs.core.Keyword(null,"colors","colors",1157174732),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"editor.background","editor.background",2026633319),new cljs.core.Keyword("portal.colors","background","portal.colors/background",-1400610375).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"editor.foreground","editor.foreground",1303499970),new cljs.core.Keyword("portal.colors","text","portal.colors/text",1967472969).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"editorCursor.foreground","editorCursor.foreground",1866693001),new cljs.core.Keyword("portal.colors","namespace","portal.colors/namespace",159276238).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"editor.lineHighlightBackground","editor.lineHighlightBackground",-130612686),new cljs.core.Keyword("portal.colors","background2","portal.colors/background2",-2075622390).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"editor.selectionBackground","editor.selectionBackground",-454164974),new cljs.core.Keyword("app.colors","surface","app.colors/surface",920801185).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"editor.inactiveSelectionBackground","editor.inactiveSelectionBackground",997371136),new cljs.core.Keyword("portal.colors","background2","portal.colors/background2",-2075622390).cljs$core$IFn$_invoke$arity$1(data)], null)], null)));

return shadow.js.shim.module$monaco_editor$esm$vs$editor$editor_api.editor.setTheme(name);
} else {
return null;
}
}catch (e25322){if((e25322 instanceof Error)){
var e = e25322;
return console.error("Failed to apply Monaco theme",e);
} else {
throw e25322;

}
}}));
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.events !== 'undefined') && (typeof bb_web_ds_tools.events.theme !== 'undefined') && (typeof bb_web_ds_tools.events.theme._theme_listeners_installed !== 'undefined')){
} else {
bb_web_ds_tools.events.theme._theme_listeners_installed = (function (){try{if((typeof window !== 'undefined')){
if(cljs.core.truth_(window.matchMedia)){
var mql_25357 = window.matchMedia("(prefers-color-scheme: dark)");
if(cljs.core.truth_(mql_25357.addEventListener)){
mql_25357.addEventListener("change",(function (_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.events.theme","sync-system-theme","bb-web-ds-tools.events.theme/sync-system-theme",-1003094443)], null));
}));
} else {
}
} else {
}

window.addEventListener("storage",(function (e){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(e.key,bb_web_ds_tools.events.theme.storage_key)){
var temp__5825__auto__ = e.newValue;
if(cljs.core.truth_(temp__5825__auto__)){
var new_val = temp__5825__auto__;
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.events.theme","set-theme","bb-web-ds-tools.events.theme/set-theme",607625894),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(new_val),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"persist?","persist?",-1772568760),false], null)], null));
} else {
return null;
}
} else {
return null;
}
}));

return true;
} else {
return null;
}
}catch (e25323){var _ = e25323;
return false;
}})();
}

//# sourceMappingURL=bb_web_ds_tools.events.theme.js.map
