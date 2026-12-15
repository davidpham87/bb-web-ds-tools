import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.components.common.js";
import "./bb_web_ds_tools.components.layout.js";
import "./bb_web_ds_tools.components.navigation.js";
import "./bb_web_ds_tools.events.settings.js";
import "./bb_web_ds_tools.events.theme.js";
import "./bb_web_ds_tools.portal.js";
import "./bb_web_ds_tools.theme.js";
import "./bb_web_ds_tools.utils.compression.js";
import "./bb_web_ds_tools.utils.share.js";
import "./bb_web_ds_tools.vfs.state.js";
import "./bb_web_ds_tools.views.app_db.js";
import "./bb_web_ds_tools.views.changelog.js";
import "./bb_web_ds_tools.views.code.js";
import "./bb_web_ds_tools.views.datasets.js";
import "./bb_web_ds_tools.views.gemma.js";
import "./bb_web_ds_tools.views.honeysql.js";
import "./bb_web_ds_tools.views.landing.js";
import "./bb_web_ds_tools.views.malli.js";
import "./bb_web_ds_tools.views.settings.js";
import "./bb_web_ds_tools.views.vega_lite.core.js";
import "./bb_web_ds_tools.views.workspaces.js";
import "./clojure.string.js";
import "./malli.core.js";
import "./malli.experimental.time.js";
import "./malli.registry.js";
import "./re_frame.core.js";
import "./reagent.dom.client.js";
import "./reitit.coercion.spec.js";
import "./reitit.frontend.js";
import "./reitit.frontend.easy.js";
goog.provide('bb_web_ds_tools.core');
/**
 * Declarative tab dispatch metadata keyed by route name.
 */
bb_web_ds_tools.core.tab_routes = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"malli","malli",814072082),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"event","event",301435442),new cljs.core.Keyword("malli","set-active-tab","malli/set-active-tab",227854602),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"inference","inference",1425333267)], null),new cljs.core.Keyword(null,"malli-tab","malli-tab",1001902861),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"event","event",301435442),new cljs.core.Keyword("malli","set-active-tab","malli/set-active-tab",227854602),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"inference","inference",1425333267)], null),new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"event","event",301435442),new cljs.core.Keyword("bb-web-ds-tools.views.code","set-active-tab","bb-web-ds-tools.views.code/set-active-tab",-1083304053),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991)], null),new cljs.core.Keyword(null,"code-tab","code-tab",-2022166816),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"event","event",301435442),new cljs.core.Keyword("bb-web-ds-tools.views.code","set-active-tab","bb-web-ds-tools.views.code/set-active-tab",-1083304053),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991)], null)], null);
bb_web_ds_tools.core.routes = new cljs.core.PersistentVector(null, 12, 5, cljs.core.PersistentVector.EMPTY_NODE, ["/",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"landing-page","landing-page",1687415187),new cljs.core.Keyword(null,"label","label",1718410804),"Home",new cljs.core.Keyword(null,"view","view",1247994814),bb_web_ds_tools.views.landing.landing_page], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["workspaces",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"workspaces","workspaces",168825563),new cljs.core.Keyword(null,"label","label",1718410804),"Workspaces",new cljs.core.Keyword(null,"view","view",1247994814),bb_web_ds_tools.views.workspaces.main_panel], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["malli",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Malli",new cljs.core.Keyword(null,"view","view",1247994814),bb_web_ds_tools.views.malli.panel], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"malli","malli",814072082)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["/:tab",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"malli-tab","malli-tab",1001902861),new cljs.core.Keyword(null,"label","label",1718410804),"Malli",new cljs.core.Keyword(null,"parameters","parameters",-1229919748),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tab","tab",-559583621),cljs.core.string_QMARK_], null)], null)], null)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["honeysql",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"honeysql","honeysql",1617091670),new cljs.core.Keyword(null,"label","label",1718410804),"HoneySQL",new cljs.core.Keyword(null,"view","view",1247994814),bb_web_ds_tools.views.honeysql.panel], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["vega-lite",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"label","label",1718410804),"Vega-Lite",new cljs.core.Keyword(null,"view","view",1247994814),bb_web_ds_tools.views.vega_lite.core.panel], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["gemma",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"gemma","gemma",2017704848),new cljs.core.Keyword(null,"label","label",1718410804),"Gemma",new cljs.core.Keyword(null,"view","view",1247994814),bb_web_ds_tools.views.gemma.panel], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["code",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Code",new cljs.core.Keyword(null,"view","view",1247994814),bb_web_ds_tools.views.code.panel], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"code","code",1586293142)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["/:tab",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"code-tab","code-tab",-2022166816),new cljs.core.Keyword(null,"label","label",1718410804),"Code",new cljs.core.Keyword(null,"parameters","parameters",-1229919748),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tab","tab",-559583621),cljs.core.string_QMARK_], null)], null)], null)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["datasets",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"label","label",1718410804),"Datasets",new cljs.core.Keyword(null,"view","view",1247994814),bb_web_ds_tools.views.datasets.panel], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["changelog",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"changelog","changelog",-435725878),new cljs.core.Keyword(null,"label","label",1718410804),"Changelog",new cljs.core.Keyword(null,"view","view",1247994814),bb_web_ds_tools.views.changelog.panel], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["settings",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"settings","settings",1556144875),new cljs.core.Keyword(null,"label","label",1718410804),"Settings",new cljs.core.Keyword(null,"view","view",1247994814),bb_web_ds_tools.views.settings.panel], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["app-db",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"label","label",1718410804),"App DB",new cljs.core.Keyword(null,"view","view",1247994814),bb_web_ds_tools.views.app_db.panel], null)], null)], null);
bb_web_ds_tools.core.router = reitit.frontend.router.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.core.routes,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"coercion","coercion",904067157),reitit.coercion.spec.coercion], null)], null));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.core","current-route","bb-web-ds-tools.core/current-route",-183395378),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db){
return new cljs.core.Keyword(null,"current-route","current-route",2067529448).cljs$core$IFn$_invoke$arity$1(db);
})], 0));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),(function (_,p__44755){
var vec__44756 = p__44755;
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44756,(0),null);
var route_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44756,(1),null);
var params = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44756,(2),null);
var query = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44756,(3),null);
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"navigate","navigate",657596805),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [route_name,params,query], null)], null);
}));
re_frame.core.reg_fx(new cljs.core.Keyword(null,"navigate","navigate",657596805),(function (p__44759){
var vec__44760 = p__44759;
var route_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44760,(0),null);
var params = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44760,(1),null);
var query = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44760,(2),null);
return reitit.frontend.easy.push_state.cljs$core$IFn$_invoke$arity$3(route_name,params,query);
}));
/**
 * Retrieves the display label for a given route name from route metadata or nav-items.
 * 
 *   Args:
 *  route-name (keyword): The route name.
 * 
 *   Returns:
 *  string: The label.
 */
bb_web_ds_tools.core.get_route_label = (function bb_web_ds_tools$core$get_route_label(route_name){
var or__5162__auto__ = (function (){var G__44764 = reitit.frontend.match_by_name.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.core.router,route_name);
var G__44764__$1 = (((G__44764 == null))?null:new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(G__44764));
if((G__44764__$1 == null)){
return null;
} else {
return new cljs.core.Keyword(null,"label","label",1718410804).cljs$core$IFn$_invoke$arity$1(G__44764__$1);
}
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = cljs.core.some((function (p1__44763_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"route","route",329891309).cljs$core$IFn$_invoke$arity$1(p1__44763_SHARP_),route_name)){
return new cljs.core.Keyword(null,"label","label",1718410804).cljs$core$IFn$_invoke$arity$1(p1__44763_SHARP_);
} else {
return null;
}
}),bb_web_ds_tools.components.common.nav_items);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = (cljs.core.truth_(route_name)?((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(route_name,new cljs.core.Keyword(null,"landing-page","landing-page",1687415187)))?"Home":cljs.core.name(route_name)):null);
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
return "";
}
}
}
});
/**
 * Allowlisted root app-db keys that may be restored from a shared URL state.
 */
bb_web_ds_tools.core.shared_state_keys = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 10, [new cljs.core.Keyword(null,"datasets","datasets",1896364419),null,new cljs.core.Keyword(null,"user-input","user-input",-504242422),null,new cljs.core.Keyword(null,"settings","settings",1556144875),null,new cljs.core.Keyword(null,"theme","theme",-1247880880),null,new cljs.core.Keyword(null,"malli","malli",814072082),null,new cljs.core.Keyword(null,"custom-key","custom-key",-759831596),null,new cljs.core.Keyword(null,"repl","repl",-35398667),null,new cljs.core.Keyword(null,"honeysql","honeysql",1617091670),null,new cljs.core.Keyword(null,"code","code",1586293142),null,new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),null], null), null);
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.core","load-shared-state","bb-web-ds-tools.core/load-shared-state",-1474832379),(function (db,p__44769){
var vec__44770 = p__44769;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44770,(0),null);
var encoded_state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44770,(1),null);
var temp__5823__auto__ = bb_web_ds_tools.utils.share.decode_state(encoded_state);
if(cljs.core.truth_(temp__5823__auto__)){
var decoded = temp__5823__auto__;
var payload = (cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(decoded);
if(and__5160__auto__){
var and__5160__auto____$1 = new cljs.core.Keyword("envelope","version","envelope/version",-1891957782).cljs$core$IFn$_invoke$arity$1(decoded);
if(cljs.core.truth_(and__5160__auto____$1)){
return cljs.core.map_QMARK_(new cljs.core.Keyword("share","data","share/data",111964002).cljs$core$IFn$_invoke$arity$1(decoded));
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())?new cljs.core.Keyword("share","data","share/data",111964002).cljs$core$IFn$_invoke$arity$1(decoded):decoded);
if(cljs.core.map_QMARK_(payload)){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([db,cljs.core.select_keys(payload,bb_web_ds_tools.core.shared_state_keys)], 0));
} else {
return db;
}
} else {
return db;
}
}));
re_frame.core.reg_fx(new cljs.core.Keyword(null,"set-document-title","set-document-title",-2058707748),(function (title){
if((typeof document !== 'undefined')){
return (document.title = title);
} else {
return null;
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.core","navigated","bb-web-ds-tools.core/navigated",386373854),(function (p__44775,p__44776){
var map__44777 = p__44775;
var map__44777__$1 = cljs.core.__destructure_map(map__44777);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44777__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__44778 = p__44776;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44778,(0),null);
var match = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44778,(1),null);
var route_name = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(match,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.Keyword(null,"name","name",1843675177)], null));
var tab = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(match,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"parameters","parameters",-1229919748),new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword(null,"tab","tab",-559583621)], null));
var state_str = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(match,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"query-params","query-params",900640534),new cljs.core.Keyword(null,"state","state",-1988618099)], null));
var tab_spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.core.tab_routes,route_name);
var label = (function (){var or__5162__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(match,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.Keyword(null,"label","label",1718410804)], null));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.core.get_route_label(route_name);
}
})();
var doc_title = (((((route_name == null)) || (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(route_name,new cljs.core.Keyword(null,"landing-page","landing-page",1687415187))) || (clojure.string.blank_QMARK_(label))))))?"BB Web DS Tools":(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(label)+" | BB Web DS Tools"));
var dispatches = (function (){var G__44782 = cljs.core.PersistentVector.EMPTY;
var G__44782__$1 = (cljs.core.truth_(state_str)?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__44782,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","load-shared-state","bb-web-ds-tools.core/load-shared-state",-1474832379),state_str], null)):G__44782);
if(cljs.core.truth_(tab_spec)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__44782__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"event","event",301435442).cljs$core$IFn$_invoke$arity$1(tab_spec),(cljs.core.truth_(tab)?cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(tab):new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(tab_spec))], null));
} else {
return G__44782__$1;
}
})();
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"current-route","current-route",2067529448),match),new cljs.core.Keyword(null,"set-document-title","set-document-title",-2058707748),doc_title,new cljs.core.Keyword(null,"dispatch-n","dispatch-n",-504469236),dispatches], null);
}));
/**
 * Callback function triggered when the router navigates to a new match.
 * 
 *   Args:
 *  match (map): The Reitit match object containing route data.
 *  _ (any): Unused history object.
 * 
 *   Returns:
 *  nil: Dispatches a re-frame event.
 */
bb_web_ds_tools.core.on_navigate = (function bb_web_ds_tools$core$on_navigate(match,_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigated","bb-web-ds-tools.core/navigated",386373854),match], null));
});
/**
 * Initializes the Reitit router and starts the HTML5 history listener.
 * 
 *   Returns:
 *  nil: Starts the router side-effect.
 */
bb_web_ds_tools.core.init_routes_BANG_ = (function bb_web_ds_tools$core$init_routes_BANG_(){
return reitit.frontend.easy.start_BANG_(bb_web_ds_tools.core.router,bb_web_ds_tools.core.on_navigate,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"use-fragment","use-fragment",-1617737154),true], null));
});
re_frame.core.reg_cofx(new cljs.core.Keyword("bb-web-ds-tools.core","platform","bb-web-ds-tools.core/platform",924069476),(function (cofx,_){
var plat = (((typeof navigator !== 'undefined'))?navigator.platform:null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cofx,new cljs.core.Keyword("bb-web-ds-tools.core","platform","bb-web-ds-tools.core/platform",924069476),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mac-os?","mac-os?",-1478507137),cljs.core.boolean$((function (){var and__5160__auto__ = plat;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.re_find(/(Mac|iPhone|iPod|iPad)/,plat);
} else {
return and__5160__auto__;
}
})())], null));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("bb-web-ds-tools.core","initialize-db","bb-web-ds-tools.core/initialize-db",-1812964254),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [re_frame.core.inject_cofx.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("bb-web-ds-tools.core","platform","bb-web-ds-tools.core/platform",924069476))], null),(function (p__44797,_){
var map__44798 = p__44797;
var map__44798__$1 = cljs.core.__destructure_map(map__44798);
var platform = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44798__$1,new cljs.core.Keyword("bb-web-ds-tools.core","platform","bb-web-ds-tools.core/platform",924069476));
var repl_id = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid()));
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"platform","platform",-1086422114),platform,new cljs.core.Keyword(null,"repl","repl",-35398667),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"portal","portal",2002989957),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"editor","editor",-989377770),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"code","code",1586293142),"initial code"], null)], null),new cljs.core.Keyword(null,"repl","repl",-35398667),cljs.core.PersistentArrayMap.createAsIfByAssoc([repl_id,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),repl_id,new cljs.core.Keyword(null,"code","code",1586293142),"",new cljs.core.Keyword(null,"output","output",-1105869043),cljs.core.PersistentVector.EMPTY], null)])], null)], null)], null);
}));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("platform","mac-os?","platform/mac-os?",1453464836),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.boolean$(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"platform","platform",-1086422114),new cljs.core.Keyword(null,"mac-os?","mac-os?",-1478507137)], null)));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.core","user-input","bb-web-ds-tools.core/user-input",1937733608),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db){
return new cljs.core.Keyword(null,"user-input","user-input",-504242422).cljs$core$IFn$_invoke$arity$1(db);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.core","editor","bb-web-ds-tools.core/editor",791716804),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","user-input","bb-web-ds-tools.core/user-input",1937733608)], null),(function (user_input){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(user_input,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"editor","editor",-989377770),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.core","code","bb-web-ds-tools.core/code",-403485604),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","editor","bb-web-ds-tools.core/editor",791716804)], null),(function (editor){
return new cljs.core.Keyword(null,"code","code",1586293142).cljs$core$IFn$_invoke$arity$1(editor);
})], 0));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.core","code-changed","bb-web-ds-tools.core/code-changed",-2041081013),(function (db,p__44853){
var vec__44854 = p__44853;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44854,(0),null);
var new_code = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44854,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"editor","editor",-989377770),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"code","code",1586293142)], null),new_code);
}));
/**
 * Renders the view component attached to the current Reitit match's `:data :view`.
 */
bb_web_ds_tools.core.view = (function bb_web_ds_tools$core$view(match){
var temp__5823__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(match,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.Keyword(null,"view","view",1247994814)], null));
if(cljs.core.truth_(temp__5823__auto__)){
var view_fn = temp__5823__auto__;
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [view_fn], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),"404! Sorry"], null);
}
});
/**
 * Renders the main application panel containing the tab bar and the current view.
 * 
 *   Returns:
 *  vector: A hiccup vector representing the main panel.
 */
bb_web_ds_tools.core.main_panel = (function bb_web_ds_tools$core$main_panel(){
var current_route = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","current-route","bb-web-ds-tools.core/current-route",-183395378)], null)));
var active_tab_id = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(current_route,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.Keyword(null,"name","name",1843675177)], null));
var label = (function (){var or__5162__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(current_route,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.Keyword(null,"label","label",1718410804)], null));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.core.get_route_label(active_tab_id);
}
})();
var landing_page_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_tab_id,new cljs.core.Keyword(null,"landing-page","landing-page",1687415187));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-col h-dvh w-full overflow-hidden "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_page)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.navigation.top_bar,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"active-label","active-label",1965964916),label,new cljs.core.Keyword(null,"active-route","active-route",-1914333809),active_tab_id], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.main,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),"main-content",new cljs.core.Keyword(null,"tab-index","tab-index",895755393),(-1)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-grow relative h-full "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((landing_page_QMARK_)?"overflow-y-auto":"overflow-hidden")))], null),(cljs.core.truth_(current_route)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.core.view,current_route], null):null)], null)], null)], null);
});
/**
 * The root component of the application.
 * 
 *   Returns:
 *  vector: A hiccup vector representing the root application component.
 */
bb_web_ds_tools.core.app = (function bb_web_ds_tools$core$app(){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.page_container,cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.core.main_panel], null)], null);
});
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.core !== 'undefined') && (typeof bb_web_ds_tools.core.root_atom !== 'undefined')){
} else {
bb_web_ds_tools.core.root_atom = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
bb_web_ds_tools.core.ensure_root_BANG_ = (function bb_web_ds_tools$core$ensure_root_BANG_(){
var or__5162__auto__ = cljs.core.deref(bb_web_ds_tools.core.root_atom);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var temp__5825__auto__ = (function (){var and__5160__auto__ = (typeof document !== 'undefined');
if(and__5160__auto__){
return document.getElementById("app");
} else {
return and__5160__auto__;
}
})();
if(cljs.core.truth_(temp__5825__auto__)){
var el = temp__5825__auto__;
var r = reagent.dom.client.create_root.cljs$core$IFn$_invoke$arity$1(el);
cljs.core.reset_BANG_(bb_web_ds_tools.core.root_atom,r);

return r;
} else {
return null;
}
}
});
/**
 * The entry point of the application. Initializes the database, router, and mounts the React root.
 * 
 *   Returns:
 *  nil: Performs side-effects to start the app.
 */
bb_web_ds_tools.core.init = (function bb_web_ds_tools$core$init(){
malli.registry.set_default_registry_BANG_(malli.registry.composite_registry.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([malli.core.default_schemas(),malli.experimental.time.schemas()], 0)));

re_frame.core.dispatch_sync(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","initialize-db","bb-web-ds-tools.core/initialize-db",-1812964254)], null));

re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","initialize","bb-web-ds-tools.vfs.state/initialize",1578236958)], null));

re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.events.theme","init-theme","bb-web-ds-tools.events.theme/init-theme",1036413984)], null));

re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.events.settings","initialize","bb-web-ds-tools.events.settings/initialize",-887932124)], null));

bb_web_ds_tools.utils.compression.init_BANG_.cljs$core$IFn$_invoke$arity$0().catch((function (e){
return console.warn("Zstd-WASM init failed, using lz-string fallback:",e);
}));

bb_web_ds_tools.core.init_routes_BANG_();

var temp__5825__auto__ = bb_web_ds_tools.core.ensure_root_BANG_();
if(cljs.core.truth_(temp__5825__auto__)){
var root = temp__5825__auto__;
return reagent.dom.client.render.cljs$core$IFn$_invoke$arity$2(root,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.core.app], null));
} else {
return null;
}
});
goog.exportSymbol('bb_web_ds_tools.core.init', bb_web_ds_tools.core.init);
/**
 * Reload hook for shadow-cljs. Re-mounts the application after code changes.
 * 
 *   Returns:
 *  nil: Re-renders the app.
 */
bb_web_ds_tools.core.reload_BANG_ = (function bb_web_ds_tools$core$reload_BANG_(){
console.log("reload");

var temp__5825__auto__ = bb_web_ds_tools.core.ensure_root_BANG_();
if(cljs.core.truth_(temp__5825__auto__)){
var root = temp__5825__auto__;
return reagent.dom.client.render.cljs$core$IFn$_invoke$arity$2(root,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.core.app], null));
} else {
return null;
}
});

//# sourceMappingURL=bb_web_ds_tools.core.js.map
