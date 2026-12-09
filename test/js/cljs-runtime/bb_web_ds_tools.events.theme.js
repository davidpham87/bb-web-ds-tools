import "./cljs_env.js";
import "./cljs.core.js";
import "./re_frame.core.js";
import "./bb_web_ds_tools.utils.themes.js";
import "./bb_web_ds_tools.theme.js";
import "./shadow.js.shim.module$monaco_editor$esm$vs$editor$editor_api.js";
goog.provide('bb_web_ds_tools.events.theme');
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.events.theme","set-theme","bb-web-ds-tools.events.theme/set-theme",607625894),(function (p__29816,p__29817){
var map__29818 = p__29816;
var map__29818__$1 = cljs.core.__destructure_map(map__29818);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29818__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__29819 = p__29817;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29819,(0),null);
var theme_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29819,(1),null);
var theme = bb_web_ds_tools.utils.themes.get_theme(theme_name);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.events.theme","current-theme","bb-web-ds-tools.events.theme/current-theme",-1882747906),theme_name),new cljs.core.Keyword("theme","apply","theme/apply",1476395918),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.name(theme_name),new cljs.core.Keyword(null,"data","data",-232669377),theme,new cljs.core.Keyword(null,"css-vars","css-vars",57967357),bb_web_ds_tools.theme.resolve_theme_colors(theme)], null)], null);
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
re_frame.core.reg_fx(new cljs.core.Keyword("theme","apply","theme/apply",1476395918),(function (p__29824){
var map__29825 = p__29824;
var map__29825__$1 = cljs.core.__destructure_map(map__29825);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29825__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29825__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var css_vars = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29825__$1,new cljs.core.Keyword(null,"css-vars","css-vars",57967357));
var root_29853 = document.documentElement;
var body_29854 = document.body;
var seq__29830_29855 = cljs.core.seq(css_vars);
var chunk__29831_29856 = null;
var count__29832_29857 = (0);
var i__29833_29858 = (0);
while(true){
if((i__29833_29858 < count__29832_29857)){
var vec__29841_29859 = chunk__29831_29856.cljs$core$IIndexed$_nth$arity$2(null,i__29833_29858);
var k_29860 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29841_29859,(0),null);
var v_29861 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29841_29859,(1),null);
root_29853.style.setProperty(k_29860,v_29861);


var G__29862 = seq__29830_29855;
var G__29863 = chunk__29831_29856;
var G__29864 = count__29832_29857;
var G__29865 = (i__29833_29858 + (1));
seq__29830_29855 = G__29862;
chunk__29831_29856 = G__29863;
count__29832_29857 = G__29864;
i__29833_29858 = G__29865;
continue;
} else {
var temp__5825__auto___29866 = cljs.core.seq(seq__29830_29855);
if(temp__5825__auto___29866){
var seq__29830_29867__$1 = temp__5825__auto___29866;
if(cljs.core.chunked_seq_QMARK_(seq__29830_29867__$1)){
var c__5694__auto___29868 = cljs.core.chunk_first(seq__29830_29867__$1);
var G__29869 = cljs.core.chunk_rest(seq__29830_29867__$1);
var G__29870 = c__5694__auto___29868;
var G__29871 = cljs.core.count(c__5694__auto___29868);
var G__29872 = (0);
seq__29830_29855 = G__29869;
chunk__29831_29856 = G__29870;
count__29832_29857 = G__29871;
i__29833_29858 = G__29872;
continue;
} else {
var vec__29844_29874 = cljs.core.first(seq__29830_29867__$1);
var k_29875 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29844_29874,(0),null);
var v_29876 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29844_29874,(1),null);
root_29853.style.setProperty(k_29875,v_29876);


var G__29877 = cljs.core.next(seq__29830_29867__$1);
var G__29878 = null;
var G__29879 = (0);
var G__29880 = (0);
seq__29830_29855 = G__29877;
chunk__29831_29856 = G__29878;
count__29832_29857 = G__29879;
i__29833_29858 = G__29880;
continue;
}
} else {
}
}
break;
}

body_29854.style.setProperty("background-color","var(--bg-page)");

body_29854.style.setProperty("color","var(--text-primary)");

try{shadow.js.shim.module$monaco_editor$esm$vs$editor$editor_api.editor.defineTheme(name,cljs.core.clj__GT_js(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"base","base",185279322),bb_web_ds_tools.events.theme.get_base_theme(new cljs.core.Keyword("portal.colors","background","portal.colors/background",-1400610375).cljs$core$IFn$_invoke$arity$1(data)),new cljs.core.Keyword(null,"inherit","inherit",-1840815422),true,new cljs.core.Keyword(null,"rules","rules",1198912366),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"background","background",-863952629),new cljs.core.Keyword("portal.colors","background","portal.colors/background",-1400610375).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"foreground","foreground",499022036),new cljs.core.Keyword("portal.colors","text","portal.colors/text",1967472969).cljs$core$IFn$_invoke$arity$1(data)], null)], null),new cljs.core.Keyword(null,"colors","colors",1157174732),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"editor.background","editor.background",2026633319),new cljs.core.Keyword("portal.colors","background","portal.colors/background",-1400610375).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"editor.foreground","editor.foreground",1303499970),new cljs.core.Keyword("portal.colors","text","portal.colors/text",1967472969).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"editorCursor.foreground","editorCursor.foreground",1866693001),new cljs.core.Keyword("portal.colors","namespace","portal.colors/namespace",159276238).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"editor.lineHighlightBackground","editor.lineHighlightBackground",-130612686),new cljs.core.Keyword("portal.colors","background2","portal.colors/background2",-2075622390).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"editor.selectionBackground","editor.selectionBackground",-454164974),new cljs.core.Keyword("portal.colors","border","portal.colors/border",-165446507).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"editor.inactiveSelectionBackground","editor.inactiveSelectionBackground",997371136),new cljs.core.Keyword("portal.colors","background2","portal.colors/background2",-2075622390).cljs$core$IFn$_invoke$arity$1(data)], null)], null)));

return shadow.js.shim.module$monaco_editor$esm$vs$editor$editor_api.editor.setTheme(name);
}catch (e29851){if((e29851 instanceof Error)){
var e = e29851;
return console.error("Failed to apply Monaco theme",e);
} else {
throw e29851;

}
}}));

//# sourceMappingURL=bb_web_ds_tools.events.theme.js.map
