import "./cljs_env.js";
import "./cljs.core.js";
import "./re_frame.core.js";
import "./bb_web_ds_tools.utils.themes.js";
import "./bb_web_ds_tools.theme.js";
import "./shadow.js.shim.module$monaco_editor$esm$vs$editor$editor_api.js";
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
}catch (e29843){var _ = e29843;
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
}catch (e29845){var _ = e29845;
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
}catch (e29849){var _ = e29849;
return null;
}});
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.events.theme","set-theme","bb-web-ds-tools.events.theme/set-theme",607625894),(function (p__29850,p__29851){
var map__29852 = p__29850;
var map__29852__$1 = cljs.core.__destructure_map(map__29852);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29852__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__29853 = p__29851;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29853,(0),null);
var theme_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29853,(1),null);
var opts = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29853,(2),null);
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.events.theme","sync-system-theme","bb-web-ds-tools.events.theme/sync-system-theme",-1003094443),(function (p__29860,_){
var map__29861 = p__29860;
var map__29861__$1 = cljs.core.__destructure_map(map__29861);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29861__$1,new cljs.core.Keyword(null,"db","db",993250759));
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
re_frame.core.reg_fx(new cljs.core.Keyword("theme","apply","theme/apply",1476395918),(function (p__29870){
var map__29871 = p__29870;
var map__29871__$1 = cljs.core.__destructure_map(map__29871);
var selected = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29871__$1,new cljs.core.Keyword(null,"selected","selected",574897764));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29871__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29871__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var css_vars = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29871__$1,new cljs.core.Keyword(null,"css-vars","css-vars",57967357));
var persist_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29871__$1,new cljs.core.Keyword(null,"persist?","persist?",-1772568760));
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
var root_29924 = document.documentElement;
var base_theme_29925 = (function (){var temp__5825__auto__ = new cljs.core.Keyword("portal.colors","background","portal.colors/background",-1400610375).cljs$core$IFn$_invoke$arity$1(data);
if(cljs.core.truth_(temp__5825__auto__)){
var bg = temp__5825__auto__;
return bb_web_ds_tools.events.theme.get_base_theme(bg);
} else {
return null;
}
})();
var scheme_29926 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(base_theme_29925,"vs"))?"light":"dark");
var seq__29872_29927 = cljs.core.seq(css_vars);
var chunk__29873_29928 = null;
var count__29874_29929 = (0);
var i__29875_29930 = (0);
while(true){
if((i__29875_29930 < count__29874_29929)){
var vec__29884_29931 = chunk__29873_29928.cljs$core$IIndexed$_nth$arity$2(null,i__29875_29930);
var k_29932 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29884_29931,(0),null);
var v_29933 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29884_29931,(1),null);
root_29924.style.setProperty(k_29932,v_29933);


var G__29934 = seq__29872_29927;
var G__29935 = chunk__29873_29928;
var G__29936 = count__29874_29929;
var G__29937 = (i__29875_29930 + (1));
seq__29872_29927 = G__29934;
chunk__29873_29928 = G__29935;
count__29874_29929 = G__29936;
i__29875_29930 = G__29937;
continue;
} else {
var temp__5825__auto___29938 = cljs.core.seq(seq__29872_29927);
if(temp__5825__auto___29938){
var seq__29872_29939__$1 = temp__5825__auto___29938;
if(cljs.core.chunked_seq_QMARK_(seq__29872_29939__$1)){
var c__5694__auto___29940 = cljs.core.chunk_first(seq__29872_29939__$1);
var G__29941 = cljs.core.chunk_rest(seq__29872_29939__$1);
var G__29942 = c__5694__auto___29940;
var G__29943 = cljs.core.count(c__5694__auto___29940);
var G__29944 = (0);
seq__29872_29927 = G__29941;
chunk__29873_29928 = G__29942;
count__29874_29929 = G__29943;
i__29875_29930 = G__29944;
continue;
} else {
var vec__29887_29945 = cljs.core.first(seq__29872_29939__$1);
var k_29946 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29887_29945,(0),null);
var v_29947 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29887_29945,(1),null);
root_29924.style.setProperty(k_29946,v_29947);


var G__29948 = cljs.core.next(seq__29872_29939__$1);
var G__29949 = null;
var G__29950 = (0);
var G__29951 = (0);
seq__29872_29927 = G__29948;
chunk__29873_29928 = G__29949;
count__29874_29929 = G__29950;
i__29875_29930 = G__29951;
continue;
}
} else {
}
}
break;
}

(root_29924.style.colorScheme = scheme_29926);

var temp__5825__auto___29952 = document.querySelector("meta[name=\"color-scheme\"]");
if(cljs.core.truth_(temp__5825__auto___29952)){
var meta_el_29953 = temp__5825__auto___29952;
(meta_el_29953.content = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(selected,new cljs.core.Keyword(null,"system","system",-29381724)))?"light dark":scheme_29926));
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
}catch (e29890){if((e29890 instanceof Error)){
var e = e29890;
return console.error("Failed to apply Monaco theme",e);
} else {
throw e29890;

}
}}));
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.events !== 'undefined') && (typeof bb_web_ds_tools.events.theme !== 'undefined') && (typeof bb_web_ds_tools.events.theme._theme_listeners_installed !== 'undefined')){
} else {
bb_web_ds_tools.events.theme._theme_listeners_installed = (function (){try{if((typeof window !== 'undefined')){
if(cljs.core.truth_(window.matchMedia)){
var mql_29955 = window.matchMedia("(prefers-color-scheme: dark)");
if(cljs.core.truth_(mql_29955.addEventListener)){
mql_29955.addEventListener("change",(function (_){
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
}catch (e29891){var _ = e29891;
return false;
}})();
}

//# sourceMappingURL=bb_web_ds_tools.events.theme.js.map
