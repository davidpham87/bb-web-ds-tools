var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./bb_web_ds_tools.components.common.js");
require("./bb_web_ds_tools.theme.js");
require("./reagent.core.js");
require("./reitit.frontend.easy.js");
require("./shadow.js.shim.module$react_dom.js");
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

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.components.navigation.js");

goog.provide('bb_web_ds_tools.components.navigation');
bb_web_ds_tools.components.navigation.wiki_base_url = "https://davidpham87.github.io//bb-web-ds-tools/wiki/";
bb_web_ds_tools.components.navigation.wiki_mapping = cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"changelog","changelog",-435725878),new cljs.core.Keyword(null,"settings","settings",1556144875),new cljs.core.Keyword(null,"gemma","gemma",2017704848),new cljs.core.Keyword(null,"malli","malli",814072082),new cljs.core.Keyword(null,"landing-page","landing-page",1687415187),new cljs.core.Keyword(null,"honeysql","honeysql",1617091670),new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.Keyword(null,"workspaces","workspaces",168825563),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770)],["datasets.md","changelog.md","index.md","gemma.md","malli.md","index.md","honeysql.md","code_environments.md","index.md","app_db.md","vega_lite.md"]);
/**
 * Returns the wiki URL for a given route name.
 */
bb_web_ds_tools.components.navigation.get_wiki_url = (function bb_web_ds_tools$components$navigation$get_wiki_url(route_name){
var page = cljs.core.get.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.components.navigation.wiki_mapping,route_name,"index.md");
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.navigation.wiki_base_url)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(page));
});
/**
 * Normalizes nested tab routes to their parent nav route for aria-current matching.
 */
bb_web_ds_tools.components.navigation.normalize_route = (function bb_web_ds_tools$components$navigation$normalize_route(route_name){
var G__27443 = route_name;
var G__27443__$1 = (((G__27443 instanceof cljs.core.Keyword))?G__27443.fqn:null);
switch (G__27443__$1) {
case "code-tab":
return new cljs.core.Keyword(null,"code","code",1586293142);

break;
case "malli-tab":
return new cljs.core.Keyword(null,"malli","malli",814072082);

break;
default:
return route_name;

}
});
/**
 * Closes the site navigation popover if supported by the browser.
 */
bb_web_ds_tools.components.navigation.hide_site_menu_BANG_ = (function bb_web_ds_tools$components$navigation$hide_site_menu_BANG_(){
if((typeof document !== 'undefined')){
var temp__5825__auto__ = document.getElementById("site-menu");
if(cljs.core.truth_(temp__5825__auto__)){
var el = temp__5825__auto__;
if(cljs.core.truth_(el.hidePopover)){
return el.hidePopover();
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
});
/**
 * Renders a menu button that toggles a native Popover navigation menu.
 * 
 *   Args:
 *  props (map, optional): Props. Keys:
 *    - :active-route (keyword): The current route name for aria-current.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.navigation.menu_button = (function bb_web_ds_tools$components$navigation$menu_button(var_args){
var G__27445 = arguments.length;
switch (G__27445) {
case 0:
return bb_web_ds_tools.components.navigation.menu_button.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return bb_web_ds_tools.components.navigation.menu_button.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.components.navigation.menu_button.cljs$core$IFn$_invoke$arity$0 = (function (){
return bb_web_ds_tools.components.navigation.menu_button.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.components.navigation.menu_button.cljs$core$IFn$_invoke$arity$1 = (function (p__27446){
var map__27447 = p__27446;
var map__27447__$1 = cljs.core.__destructure_map(map__27447);
var active_route = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27447__$1,new cljs.core.Keyword(null,"active-route","active-route",-1914333809));
var current_route = bb_web_ds_tools.components.navigation.normalize_route(active_route);
var home_active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current_route,new cljs.core.Keyword(null,"landing-page","landing-page",1687415187));
var close_popover = (function (_){
return bb_web_ds_tools.components.navigation.hide_site_menu_BANG_();
});
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"relative"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"popovertarget","popovertarget",2018537531),"site-menu",new cljs.core.Keyword(null,"popovertargetaction","popovertargetaction",-1156702325),"toggle",new cljs.core.Keyword(null,"aria-controls","aria-controls",-1872379154),"site-menu",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Menu",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-2 min-w-6 min-h-6 rounded hover:bg-white/10 transition-colors "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"),new cljs.core.Keyword(null,"title","title",636505583),"Menu"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"xmlns","xmlns",-1862095571),"http://www.w3.org/2000/svg",new cljs.core.Keyword(null,"fill","fill",883462889),"none",new cljs.core.Keyword(null,"viewBox","viewBox",-469489477),"0 0 24 24",new cljs.core.Keyword(null,"stroke-width","stroke-width",716836435),"1.5",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"currentColor",new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true",new cljs.core.Keyword(null,"class","class",-2030961996),"w-6 h-6"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"stroke-linecap","stroke-linecap",-1201103248),"round",new cljs.core.Keyword(null,"stroke-linejoin","stroke-linejoin",-1810816406),"round",new cljs.core.Keyword(null,"d","d",1972142424),"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"], null)], null)], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ul","ul",-1349521403),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),"site-menu",new cljs.core.Keyword(null,"popover","popover",-1809582136),"auto",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"m-0 top-[3.25rem] left-4 inset-auto w-56 rounded-md shadow-lg "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" py-1 list-none")], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"href","href",-793805698),reitit.frontend.easy.href.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"landing-page","landing-page",1687415187)),new cljs.core.Keyword(null,"aria-current","aria-current",1889851611),((home_active_QMARK_)?"page":null),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"block px-4 py-2 text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" hover:bg-white/5 "+"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((home_active_QMARK_)?(""+"font-semibold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)):null))),new cljs.core.Keyword(null,"on-click","on-click",1632826543),close_popover], null),"Home"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),"separator",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"border-t "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" my-1")], null)], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$components$navigation$iter__27448(s__27449){
return (new cljs.core.LazySeq(null,(function (){
var s__27449__$1 = s__27449;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__27449__$1);
if(temp__5825__auto__){
var s__27449__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__27449__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__27449__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__27451 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__27450 = (0);
while(true){
if((i__27450 < size__5648__auto__)){
var item = cljs.core._nth(c__5647__auto__,i__27450);
cljs.core.chunk_append(b__27451,(function (){var item_active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current_route,new cljs.core.Keyword(null,"route","route",329891309).cljs$core$IFn$_invoke$arity$1(item));
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"href","href",-793805698),reitit.frontend.easy.href.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"route","route",329891309).cljs$core$IFn$_invoke$arity$1(item)),new cljs.core.Keyword(null,"aria-current","aria-current",1889851611),((item_active_QMARK_)?"page":null),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-4 py-2 text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" hover:bg-white/5 flex items-center gap-2 "+"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((item_active_QMARK_)?(""+"font-semibold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)):null))),new cljs.core.Keyword(null,"on-click","on-click",1632826543),close_popover], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null),new cljs.core.Keyword(null,"icon","icon",1679606541).cljs$core$IFn$_invoke$arity$1(item)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.Keyword(null,"label","label",1718410804).cljs$core$IFn$_invoke$arity$1(item)], null)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"route","route",329891309).cljs$core$IFn$_invoke$arity$1(item)], null));
})());

var G__27472 = (i__27450 + (1));
i__27450 = G__27472;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__27451),bb_web_ds_tools$components$navigation$iter__27448(cljs.core.chunk_rest(s__27449__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__27451),null);
}
} else {
var item = cljs.core.first(s__27449__$2);
return cljs.core.cons((function (){var item_active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current_route,new cljs.core.Keyword(null,"route","route",329891309).cljs$core$IFn$_invoke$arity$1(item));
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"href","href",-793805698),reitit.frontend.easy.href.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"route","route",329891309).cljs$core$IFn$_invoke$arity$1(item)),new cljs.core.Keyword(null,"aria-current","aria-current",1889851611),((item_active_QMARK_)?"page":null),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-4 py-2 text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" hover:bg-white/5 flex items-center gap-2 "+"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((item_active_QMARK_)?(""+"font-semibold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)):null))),new cljs.core.Keyword(null,"on-click","on-click",1632826543),close_popover], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null),new cljs.core.Keyword(null,"icon","icon",1679606541).cljs$core$IFn$_invoke$arity$1(item)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.Keyword(null,"label","label",1718410804).cljs$core$IFn$_invoke$arity$1(item)], null)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"route","route",329891309).cljs$core$IFn$_invoke$arity$1(item)], null));
})(),bb_web_ds_tools$components$navigation$iter__27448(cljs.core.rest(s__27449__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(bb_web_ds_tools.components.common.nav_items);
})()], null)], null);
}));

(bb_web_ds_tools.components.navigation.menu_button.cljs$lang$maxFixedArity = 1);

if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.components !== 'undefined') && (typeof bb_web_ds_tools.components.navigation !== 'undefined') && (typeof bb_web_ds_tools.components.navigation.top_bar_el !== 'undefined')){
} else {
bb_web_ds_tools.components.navigation.top_bar_el = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
/**
 * Sets the localized top-bar DOM portal container ref (kept outside app-db).
 */
bb_web_ds_tools.components.navigation.set_top_bar_ref_BANG_ = (function bb_web_ds_tools$components$navigation$set_top_bar_ref_BANG_(el){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(bb_web_ds_tools.components.navigation.top_bar_el),el)){
return cljs.core.reset_BANG_(bb_web_ds_tools.components.navigation.top_bar_el,el);
} else {
return null;
}
});
/**
 * Renders children into the top bar via a React portal.
 * 
 *   Args:
 *  children (rest): Child elements to render.
 * 
 *   Returns:
 *  ReactPortal: The portal element.
 */
bb_web_ds_tools.components.navigation.portal_to_top_bar = (function bb_web_ds_tools$components$navigation$portal_to_top_bar(var_args){
var args__5903__auto__ = [];
var len__5897__auto___27473 = arguments.length;
var i__5898__auto___27474 = (0);
while(true){
if((i__5898__auto___27474 < len__5897__auto___27473)){
args__5903__auto__.push((arguments[i__5898__auto___27474]));

var G__27475 = (i__5898__auto___27474 + (1));
i__5898__auto___27474 = G__27475;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return bb_web_ds_tools.components.navigation.portal_to_top_bar.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(bb_web_ds_tools.components.navigation.portal_to_top_bar.cljs$core$IFn$_invoke$arity$variadic = (function (children){
var temp__5825__auto__ = cljs.core.deref(bb_web_ds_tools.components.navigation.top_bar_el);
if(cljs.core.truth_(temp__5825__auto__)){
var el = temp__5825__auto__;
return shadow.js.shim.module$react_dom.createPortal(reagent.core.as_element.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"h-full flex items-center"], null)], null),children)),el);
} else {
return null;
}
}));

(bb_web_ds_tools.components.navigation.portal_to_top_bar.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(bb_web_ds_tools.components.navigation.portal_to_top_bar.cljs$lang$applyTo = (function (seq27453){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq27453));
}));

/**
 * Renders the top navigation bar.
 * 
 *   Args:
 *  props (map): Props. Keys:
 *    - :active-label (string): The label of the current section.
 *    - :active-route (keyword): The current route name.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.navigation.top_bar = (function bb_web_ds_tools$components$navigation$top_bar(p__27463){
var map__27464 = p__27463;
var map__27464__$1 = cljs.core.__destructure_map(map__27464);
var active_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27464__$1,new cljs.core.Keyword(null,"active-label","active-label",1965964916));
var active_route = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27464__$1,new cljs.core.Keyword(null,"active-route","active-route",-1914333809));
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"header","header",119441134),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center w-full min-h-12 px-4 border-b "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"href","href",-793805698),"#main-content",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 "+"focus:px-3 focus:py-2 focus:rounded focus:outline focus:outline-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent))], null),"Skip to main content"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"nav","nav",719540477),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Primary"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.navigation.menu_button,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"active-route","active-route",-1914333809),active_route], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"ml-4 font-bold text-lg truncate "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),active_label], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow h-full flex items-center justify-end",new cljs.core.Keyword(null,"ref","ref",1289896967),bb_web_ds_tools.components.navigation.set_top_bar_ref_BANG_], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.help_button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),bb_web_ds_tools.components.navigation.get_wiki_url(active_route),new cljs.core.Keyword(null,"title","title",636505583),"Global Help (Wiki)",new cljs.core.Keyword(null,"class","class",-2030961996),"ml-2 px-2 py-1 min-w-6 min-h-6 opacity-70 hover:opacity-100"], null)], null)], null)], null);
});

//# sourceMappingURL=bb_web_ds_tools.components.navigation.js.map
