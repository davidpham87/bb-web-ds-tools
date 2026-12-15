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
var module$shadow_js_shim_module$$bokuweb$zstd_wasm=$CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm || ($CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm = {});
var malli=$CLJS.malli || ($CLJS.malli = {});
var module$shadow_js_shim_module$$duckdb$duckdb_wasm=$CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm || ($CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api = {});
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
}catch (e20871){var _ = e20871;
return true;
}});
/**
 * Resolves :system to :zenburn or :nord-light based on OS color scheme preference.
 */
bb_web_ds_tools.events.theme.resolve_theme_name = (function bb_web_ds_tools$events$theme$resolve_theme_name(var_args){
var G__20876 = arguments.length;
switch (G__20876) {
case 1:
return bb_web_ds_tools.events.theme.resolve_theme_name.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.events.theme.resolve_theme_name.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.events.theme.resolve_theme_name.cljs$core$IFn$_invoke$arity$1 = (function (theme_name){
return bb_web_ds_tools.events.theme.resolve_theme_name.cljs$core$IFn$_invoke$arity$2(theme_name,bb_web_ds_tools.events.theme.prefers_dark_QMARK_());
}));

(bb_web_ds_tools.events.theme.resolve_theme_name.cljs$core$IFn$_invoke$arity$2 = (function (theme_name,dark_QMARK_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(theme_name,new cljs.core.Keyword(null,"system","system",-29381724))){
if(cljs.core.truth_(dark_QMARK_)){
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
}));

(bb_web_ds_tools.events.theme.resolve_theme_name.cljs$lang$maxFixedArity = 2);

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
}catch (e20878){var _ = e20878;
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
}catch (e20881){var _ = e20881;
return null;
}});
re_frame.core.reg_cofx(new cljs.core.Keyword("theme","prefers-dark?","theme/prefers-dark?",-1898591620),(function (cofx,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cofx,new cljs.core.Keyword("theme","prefers-dark?","theme/prefers-dark?",-1898591620),bb_web_ds_tools.events.theme.prefers_dark_QMARK_());
}));
re_frame.core.reg_cofx(new cljs.core.Keyword("theme","persisted","theme/persisted",-1283203622),(function (cofx,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cofx,new cljs.core.Keyword("theme","persisted","theme/persisted",-1283203622),bb_web_ds_tools.events.theme.get_persisted_theme());
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("bb-web-ds-tools.events.theme","set-theme","bb-web-ds-tools.events.theme/set-theme",607625894),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [re_frame.core.inject_cofx.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("theme","prefers-dark?","theme/prefers-dark?",-1898591620))], null),(function (p__20885,p__20886){
var map__20893 = p__20885;
var map__20893__$1 = cljs.core.__destructure_map(map__20893);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20893__$1,new cljs.core.Keyword(null,"db","db",993250759));
var prefers_dark_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20893__$1,new cljs.core.Keyword("theme","prefers-dark?","theme/prefers-dark?",-1898591620));
var vec__20894 = p__20886;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20894,(0),null);
var theme_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20894,(1),null);
var opts = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20894,(2),null);
var selected = ((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(theme_name,new cljs.core.Keyword(null,"system","system",-29381724))) || (cljs.core.contains_QMARK_(bb_web_ds_tools.utils.themes.themes,theme_name))))?theme_name:new cljs.core.Keyword(null,"zenburn","zenburn",-688714384));
var resolved_name = bb_web_ds_tools.events.theme.resolve_theme_name.cljs$core$IFn$_invoke$arity$2(selected,prefers_dark_QMARK_);
var theme = bb_web_ds_tools.utils.themes.get_theme(resolved_name);
var persist_QMARK_ = ((cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"persist?","persist?",-1772568760)))?new cljs.core.Keyword(null,"persist?","persist?",-1772568760).cljs$core$IFn$_invoke$arity$1(opts):true);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.events.theme","current-theme","bb-web-ds-tools.events.theme/current-theme",-1882747906),selected),new cljs.core.Keyword("theme","apply","theme/apply",1476395918),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"selected","selected",574897764),selected,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.name(resolved_name),new cljs.core.Keyword(null,"data","data",-232669377),theme,new cljs.core.Keyword(null,"css-vars","css-vars",57967357),bb_web_ds_tools.theme.resolve_theme_colors(theme),new cljs.core.Keyword(null,"persist?","persist?",-1772568760),persist_QMARK_], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("bb-web-ds-tools.events.theme","init-theme","bb-web-ds-tools.events.theme/init-theme",1036413984),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [re_frame.core.inject_cofx.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("theme","persisted","theme/persisted",-1283203622))], null),(function (p__20911,_){
var map__20912 = p__20911;
var map__20912__$1 = cljs.core.__destructure_map(map__20912);
var persisted = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20912__$1,new cljs.core.Keyword("theme","persisted","theme/persisted",-1283203622));
var initial = (function (){var or__5162__auto__ = persisted;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"system","system",-29381724);
}
})();
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.events.theme","set-theme","bb-web-ds-tools.events.theme/set-theme",607625894),initial,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"persist?","persist?",-1772568760),false], null)], null),new cljs.core.Keyword("theme","install-listeners","theme/install-listeners",-27142442),true], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("bb-web-ds-tools.events.theme","sync-system-theme","bb-web-ds-tools.events.theme/sync-system-theme",-1003094443),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [re_frame.core.inject_cofx.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("theme","prefers-dark?","theme/prefers-dark?",-1898591620))], null),(function (p__20923,_){
var map__20924 = p__20923;
var map__20924__$1 = cljs.core.__destructure_map(map__20924);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20924__$1,new cljs.core.Keyword(null,"db","db",993250759));
var prefers_dark_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20924__$1,new cljs.core.Keyword("theme","prefers-dark?","theme/prefers-dark?",-1898591620));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.Keyword("bb-web-ds-tools.events.theme","current-theme","bb-web-ds-tools.events.theme/current-theme",-1882747906)),new cljs.core.Keyword(null,"system","system",-29381724))){
var resolved_name = bb_web_ds_tools.events.theme.resolve_theme_name.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"system","system",-29381724),prefers_dark_QMARK_);
var theme = bb_web_ds_tools.utils.themes.get_theme(resolved_name);
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("theme","apply","theme/apply",1476395918),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"selected","selected",574897764),new cljs.core.Keyword(null,"system","system",-29381724),new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.name(resolved_name),new cljs.core.Keyword(null,"data","data",-232669377),theme,new cljs.core.Keyword(null,"css-vars","css-vars",57967357),bb_web_ds_tools.theme.resolve_theme_colors(theme),new cljs.core.Keyword(null,"persist?","persist?",-1772568760),false], null)], null);
} else {
return cljs.core.PersistentArrayMap.EMPTY;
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
re_frame.core.reg_fx(new cljs.core.Keyword("theme","apply","theme/apply",1476395918),(function (p__20934){
var map__20935 = p__20934;
var map__20935__$1 = cljs.core.__destructure_map(map__20935);
var selected = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20935__$1,new cljs.core.Keyword(null,"selected","selected",574897764));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20935__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20935__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var css_vars = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20935__$1,new cljs.core.Keyword(null,"css-vars","css-vars",57967357));
var persist_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20935__$1,new cljs.core.Keyword(null,"persist?","persist?",-1772568760));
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
var root_20973 = document.documentElement;
var base_theme_20974 = (function (){var temp__5825__auto__ = new cljs.core.Keyword("portal.colors","background","portal.colors/background",-1400610375).cljs$core$IFn$_invoke$arity$1(data);
if(cljs.core.truth_(temp__5825__auto__)){
var bg = temp__5825__auto__;
return bb_web_ds_tools.events.theme.get_base_theme(bg);
} else {
return null;
}
})();
var scheme_20975 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(base_theme_20974,"vs"))?"light":"dark");
var seq__20940_20976 = cljs.core.seq(css_vars);
var chunk__20941_20977 = null;
var count__20942_20978 = (0);
var i__20943_20979 = (0);
while(true){
if((i__20943_20979 < count__20942_20978)){
var vec__20950_20980 = chunk__20941_20977.cljs$core$IIndexed$_nth$arity$2(null,i__20943_20979);
var k_20981 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20950_20980,(0),null);
var v_20982 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20950_20980,(1),null);
root_20973.style.setProperty(k_20981,v_20982);


var G__20983 = seq__20940_20976;
var G__20984 = chunk__20941_20977;
var G__20985 = count__20942_20978;
var G__20986 = (i__20943_20979 + (1));
seq__20940_20976 = G__20983;
chunk__20941_20977 = G__20984;
count__20942_20978 = G__20985;
i__20943_20979 = G__20986;
continue;
} else {
var temp__5825__auto___20987 = cljs.core.seq(seq__20940_20976);
if(temp__5825__auto___20987){
var seq__20940_20988__$1 = temp__5825__auto___20987;
if(cljs.core.chunked_seq_QMARK_(seq__20940_20988__$1)){
var c__5694__auto___20989 = cljs.core.chunk_first(seq__20940_20988__$1);
var G__20990 = cljs.core.chunk_rest(seq__20940_20988__$1);
var G__20991 = c__5694__auto___20989;
var G__20992 = cljs.core.count(c__5694__auto___20989);
var G__20993 = (0);
seq__20940_20976 = G__20990;
chunk__20941_20977 = G__20991;
count__20942_20978 = G__20992;
i__20943_20979 = G__20993;
continue;
} else {
var vec__20955_20994 = cljs.core.first(seq__20940_20988__$1);
var k_20995 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20955_20994,(0),null);
var v_20996 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20955_20994,(1),null);
root_20973.style.setProperty(k_20995,v_20996);


var G__20999 = cljs.core.next(seq__20940_20988__$1);
var G__21000 = null;
var G__21001 = (0);
var G__21002 = (0);
seq__20940_20976 = G__20999;
chunk__20941_20977 = G__21000;
count__20942_20978 = G__21001;
i__20943_20979 = G__21002;
continue;
}
} else {
}
}
break;
}

(root_20973.style.colorScheme = scheme_20975);

var temp__5825__auto___21003 = document.querySelector("meta[name=\"color-scheme\"]");
if(cljs.core.truth_(temp__5825__auto___21003)){
var meta_el_21004 = temp__5825__auto___21003;
(meta_el_21004.content = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(selected,new cljs.core.Keyword(null,"system","system",-29381724)))?"light dark":scheme_20975));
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
}catch (e20958){if((e20958 instanceof Error)){
var e = e20958;
return console.error("Failed to apply Monaco theme",e);
} else {
throw e20958;

}
}}));
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.events !== 'undefined') && (typeof bb_web_ds_tools.events.theme !== 'undefined') && (typeof bb_web_ds_tools.events.theme.listeners_installed_QMARK_ !== 'undefined')){
} else {
bb_web_ds_tools.events.theme.listeners_installed_QMARK_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
re_frame.core.reg_fx(new cljs.core.Keyword("theme","install-listeners","theme/install-listeners",-27142442),(function (_){
if(cljs.core.compare_and_set_BANG_(bb_web_ds_tools.events.theme.listeners_installed_QMARK_,false,true)){
try{if((typeof window !== 'undefined')){
if(cljs.core.truth_(window.matchMedia)){
var mql_21010 = window.matchMedia("(prefers-color-scheme: dark)");
if(cljs.core.truth_(mql_21010.addEventListener)){
mql_21010.addEventListener("change",(function (___$1){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.events.theme","sync-system-theme","bb-web-ds-tools.events.theme/sync-system-theme",-1003094443)], null));
}));
} else {
}
} else {
}

return window.addEventListener("storage",(function (e){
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
} else {
return null;
}
}catch (e20961){var ___$1 = e20961;
return cljs.core.reset_BANG_(bb_web_ds_tools.events.theme.listeners_installed_QMARK_,false);
}} else {
return null;
}
}));

//# sourceMappingURL=bb_web_ds_tools.events.theme.js.map
