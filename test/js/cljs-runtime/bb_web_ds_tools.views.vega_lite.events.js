import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.utils.dataset_processing.js";
import "./bb_web_ds_tools.views.vega_lite.common.js";
import "./cljs.pprint.js";
import "./clojure.edn.js";
import "./clojure.string.js";
import "./malli.provider.js";
import "./re_frame.core.js";
goog.provide('bb_web_ds_tools.views.vega_lite.events');
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.views !== 'undefined') && (typeof bb_web_ds_tools.views.vega_lite !== 'undefined') && (typeof bb_web_ds_tools.views.vega_lite.events !== 'undefined') && (typeof bb_web_ds_tools.views.vega_lite.events.debounce_timers !== 'undefined')){
} else {
bb_web_ds_tools.views.vega_lite.events.debounce_timers = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","dispatch-debounce","bb-web-ds-tools.views.vega-lite.events/dispatch-debounce",-1362779340),(function (p__65400){
var map__65401 = p__65400;
var map__65401__$1 = cljs.core.__destructure_map(map__65401);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65401__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65401__$1,new cljs.core.Keyword(null,"ms","ms",-1152709733));
var dispatch = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65401__$1,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009));
var temp__5825__auto___65549 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(bb_web_ds_tools.views.vega_lite.events.debounce_timers),id);
if(cljs.core.truth_(temp__5825__auto___65549)){
var prev_65550 = temp__5825__auto___65549;
clearTimeout(prev_65550);
} else {
}

var timer = setTimeout((function (){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.views.vega_lite.events.debounce_timers,cljs.core.dissoc,id);

return re_frame.core.dispatch(dispatch);
}),(function (){var or__5162__auto__ = ms;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (200);
}
})());
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(bb_web_ds_tools.views.vega_lite.events.debounce_timers,cljs.core.assoc,id,timer);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","initialize","bb-web-ds-tools.views.vega-lite.events/initialize",-1222516143),(function (p__65402,_){
var map__65403 = p__65402;
var map__65403__$1 = cljs.core.__destructure_map(map__65403);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65403__$1,new cljs.core.Keyword(null,"db","db",993250759));
var user_input_exists_QMARK_ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770)], null));
var component_state_exists_QMARK_ = bb_web_ds_tools.views.vega_lite.common.state_key.cljs$core$IFn$_invoke$arity$1(db);
var new_db = (function (){var G__65404 = db;
var G__65404__$1 = ((cljs.core.not(user_input_exists_QMARK_))?cljs.core.assoc_in(G__65404,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770)], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"saved-configs","saved-configs",1634320315),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"data-input","data-input",-1083421732),"",new cljs.core.Keyword(null,"config-input","config-input",-1590708818),bb_web_ds_tools.views.vega_lite.common.default_config_json,new cljs.core.Keyword(null,"config-mode","config-mode",-325176811),new cljs.core.Keyword(null,"json","json",1279968570)], null)], null)):G__65404);
var G__65404__$2 = ((cljs.core.not(component_state_exists_QMARK_))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__65404__$1,bb_web_ds_tools.views.vega_lite.common.state_key,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"format","format",-1306924766),new cljs.core.Keyword(null,"csv","csv",-1164440893),new cljs.core.Keyword(null,"structure","structure",1563832083),new cljs.core.Keyword(null,"columnar","columnar",-1122999701),new cljs.core.Keyword(null,"parsed-data","parsed-data",-2043430652),null,new cljs.core.Keyword(null,"inferred-schema","inferred-schema",1558411545),null,new cljs.core.Keyword(null,"active-left-tab","active-left-tab",49789881),new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.Keyword(null,"active-right-tab","active-right-tab",373601478),new cljs.core.Keyword(null,"plot","plot",2086832225)], null)):G__65404__$1);
if(cljs.core.not(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"logs","logs",1068148008)], null)))){
return cljs.core.assoc_in(G__65404__$2,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"logs","logs",1068148008)], null),cljs.core.PersistentVector.EMPTY);
} else {
return G__65404__$2;
}
})();
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),new_db], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-data-input","bb-web-ds-tools.views.vega-lite.events/set-data-input",1499556021),(function (db,p__65409){
var vec__65410 = p__65409;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65410,(0),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65410,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"data-input","data-input",-1083421732)], null),val);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","update-data-input","bb-web-ds-tools.views.vega-lite.events/update-data-input",1369440052),(function (p__65415,p__65416){
var map__65417 = p__65415;
var map__65417__$1 = cljs.core.__destructure_map(map__65417);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65417__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__65418 = p__65416;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65418,(0),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65418,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"data-input","data-input",-1083421732)], null),val),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","parse-data","bb-web-ds-tools.views.vega-lite.events/parse-data",1051780767)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","load-example","bb-web-ds-tools.views.vega-lite.events/load-example",452291731),(function (p__65423,p__65424){
var map__65425 = p__65423;
var map__65425__$1 = cljs.core.__destructure_map(map__65425);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65425__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__65426 = p__65424;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65426,(0),null);
var fmt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65426,(1),null);
var structure = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65426,(2),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.vega_lite.common.state_key,new cljs.core.Keyword(null,"format","format",-1306924766)], null),fmt),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.vega_lite.common.state_key,new cljs.core.Keyword(null,"structure","structure",1563832083)], null),structure),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"data-input","data-input",-1083421732)], null),bb_web_ds_tools.utils.dataset_processing.example_data.cljs$core$IFn$_invoke$arity$2(fmt,structure)),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","parse-data","bb-web-ds-tools.views.vega-lite.events/parse-data",1051780767)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-config-input","bb-web-ds-tools.views.vega-lite.events/set-config-input",-195817504),(function (p__65429,p__65430){
var map__65431 = p__65429;
var map__65431__$1 = cljs.core.__destructure_map(map__65431);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65431__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__65432 = p__65430;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65432,(0),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65432,(1),null);
var debounce_ms = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"settings","settings",1556144875),new cljs.core.Keyword(null,"vega-lite-debounce-ms","vega-lite-debounce-ms",32674187)], null),(200));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"config-input","config-input",-1590708818)], null),val),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","dispatch-debounce","bb-web-ds-tools.views.vega-lite.events/dispatch-debounce",-1362779340),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","commit-config","bb-web-ds-tools.views.vega-lite.events/commit-config",-1490354792),new cljs.core.Keyword(null,"ms","ms",-1152709733),debounce_ms,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","commit-config","bb-web-ds-tools.views.vega-lite.events/commit-config",-1490354792)], null)], null)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-config-mode","bb-web-ds-tools.views.vega-lite.events/set-config-mode",-2057938962),(function (db,p__65435){
var vec__65436 = p__65435;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65436,(0),null);
var new_mode = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65436,(1),null);
var user_input = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
var current_mode = new cljs.core.Keyword(null,"config-mode","config-mode",-325176811).cljs$core$IFn$_invoke$arity$1(user_input);
var current_input = new cljs.core.Keyword(null,"config-input","config-input",-1590708818).cljs$core$IFn$_invoke$arity$1(user_input);
var new_input = ((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current_mode,new cljs.core.Keyword(null,"json","json",1279968570))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new_mode,new cljs.core.Keyword(null,"edn","edn",1317840885)))))?(function (){try{var obj = JSON.parse(current_input);
var edn_data = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(obj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__65441_65570 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__65442_65571 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__65443_65572 = true;
var _STAR_print_fn_STAR__temp_val__65444_65573 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__65443_65572);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__65444_65573);

try{cljs.pprint.pprint.cljs$core$IFn$_invoke$arity$1(edn_data);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__65442_65571);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__65441_65570);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
}catch (e65439){if((e65439 instanceof Error)){
var ___$1 = e65439;
return current_input;
} else {
throw e65439;

}
}})():((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current_mode,new cljs.core.Keyword(null,"edn","edn",1317840885))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new_mode,new cljs.core.Keyword(null,"json","json",1279968570)))))?(function (){try{var edn_data = clojure.edn.read_string.cljs$core$IFn$_invoke$arity$1(current_input);
var obj = cljs.core.clj__GT_js(edn_data);
return JSON.stringify(obj,null,(2));
}catch (e65446){if((e65446 instanceof Error)){
var ___$1 = e65446;
return current_input;
} else {
throw e65446;

}
}})():current_input
));
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"config-mode","config-mode",-325176811)], null),new_mode),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"config-input","config-input",-1590708818)], null),new_input);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-active-config-name","bb-web-ds-tools.views.vega-lite.events/set-active-config-name",-1030567933),(function (db,p__65447){
var vec__65448 = p__65447;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65448,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65448,(1),null);
if(clojure.string.blank_QMARK_(name)){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328)], null),cljs.core.dissoc,new cljs.core.Keyword(null,"active-config-name","active-config-name",-312789601));
} else {
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"active-config-name","active-config-name",-312789601)], null),name);
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-format","bb-web-ds-tools.views.vega-lite.events/set-format",-370233380),(function (db,p__65452){
var vec__65453 = p__65452;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65453,(0),null);
var fmt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65453,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.vega_lite.common.state_key,new cljs.core.Keyword(null,"format","format",-1306924766)], null),fmt);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-structure","bb-web-ds-tools.views.vega-lite.events/set-structure",234846197),(function (db,p__65456){
var vec__65457 = p__65456;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65457,(0),null);
var s = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65457,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.vega_lite.common.state_key,new cljs.core.Keyword(null,"structure","structure",1563832083)], null),s);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-active-left-tab","bb-web-ds-tools.views.vega-lite.events/set-active-left-tab",-880549579),(function (db,p__65460){
var vec__65461 = p__65460;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65461,(0),null);
var tab = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65461,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.vega_lite.common.state_key,new cljs.core.Keyword(null,"active-left-tab","active-left-tab",49789881)], null),tab);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-active-right-tab","bb-web-ds-tools.views.vega-lite.events/set-active-right-tab",688298150),(function (db,p__65465){
var vec__65466 = p__65465;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65466,(0),null);
var tab = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65466,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.vega_lite.common.state_key,new cljs.core.Keyword(null,"active-right-tab","active-right-tab",373601478)], null),tab);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","save-config","bb-web-ds-tools.views.vega-lite.events/save-config",549818302),(function (db,p__65474){
var vec__65476 = p__65474;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65476,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65476,(1),null);
if(clojure.string.blank_QMARK_(name)){
return db;
} else {
var root = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
var config = cljs.core.select_keys(root,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"config-input","config-input",-1590708818),new cljs.core.Keyword(null,"config-mode","config-mode",-325176811)], null));
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"saved-configs","saved-configs",1634320315),name], null),config),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"active-config-name","active-config-name",-312789601)], null),name);
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","load-config","bb-web-ds-tools.views.vega-lite.events/load-config",1873202338),(function (db,p__65480){
var vec__65481 = p__65480;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65481,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65481,(1),null);
if(clojure.string.blank_QMARK_(name)){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328)], null),cljs.core.dissoc,new cljs.core.Keyword(null,"active-config-name","active-config-name",-312789601));
} else {
var config = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"saved-configs","saved-configs",1634320315),name], null));
return cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328)], null),cljs.core.merge,config),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"active-config-name","active-config-name",-312789601)], null),name);
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","delete-config","bb-web-ds-tools.views.vega-lite.events/delete-config",223100310),(function (db,p__65490){
var vec__65491 = p__65490;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65491,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65491,(1),null);
var active_name = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"active-config-name","active-config-name",-312789601)], null));
var G__65494 = db;
var G__65494__$1 = cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(G__65494,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"saved-configs","saved-configs",1634320315)], null),cljs.core.dissoc,name)
;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_name,name)){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(G__65494__$1,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328)], null),cljs.core.dissoc,new cljs.core.Keyword(null,"active-config-name","active-config-name",-312789601));
} else {
return G__65494__$1;
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","import-dataset","bb-web-ds-tools.views.vega-lite.events/import-dataset",-1293640811),(function (p__65498,p__65499){
var map__65500 = p__65498;
var map__65500__$1 = cljs.core.__destructure_map(map__65500);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65500__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__65501 = p__65499;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65501,(0),null);
var dataset_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65501,(1),null);
var datasets = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null));
var dataset = cljs.core.get.cljs$core$IFn$_invoke$arity$2(datasets,dataset_id);
var data = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(dataset);
var clean_data = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__65495_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__65495_SHARP_,new cljs.core.Keyword(null,"_uuid","_uuid",797900280));
}),data);
var data_str = (function (){var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__65510_65591 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__65511_65592 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__65512_65593 = true;
var _STAR_print_fn_STAR__temp_val__65513_65594 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__65512_65593);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__65513_65594);

try{cljs.pprint.pprint.cljs$core$IFn$_invoke$arity$1(clean_data);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__65511_65592);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__65510_65591);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
})();
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"data-input","data-input",-1083421732)], null),data_str),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.vega_lite.common.state_key,new cljs.core.Keyword(null,"format","format",-1306924766)], null),new cljs.core.Keyword(null,"edn","edn",1317840885)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.vega_lite.common.state_key,new cljs.core.Keyword(null,"structure","structure",1563832083)], null),new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.vega_lite.common.state_key,new cljs.core.Keyword(null,"active-left-tab","active-left-tab",49789881)], null),new cljs.core.Keyword(null,"config","config",994861415)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.vega_lite.common.state_key,new cljs.core.Keyword(null,"active-right-tab","active-right-tab",373601478)], null),new cljs.core.Keyword(null,"plot","plot",2086832225)),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","parse-data","bb-web-ds-tools.views.vega-lite.events/parse-data",1051780767)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","parse-data","bb-web-ds-tools.views.vega-lite.events/parse-data",1051780767),(function (db,_){
var user_input = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
var component_state = bb_web_ds_tools.views.vega_lite.common.state_key.cljs$core$IFn$_invoke$arity$1(db);
var text = new cljs.core.Keyword(null,"data-input","data-input",-1083421732).cljs$core$IFn$_invoke$arity$1(user_input);
var fmt = new cljs.core.Keyword(null,"format","format",-1306924766).cljs$core$IFn$_invoke$arity$1(component_state);
var structure = new cljs.core.Keyword(null,"structure","structure",1563832083).cljs$core$IFn$_invoke$arity$1(component_state);
var parsed = bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IFn$_invoke$arity$3(fmt,structure,text);
var schema = (function (){try{return malli.provider.provide.cljs$core$IFn$_invoke$arity$1(parsed);
}catch (e65517){if((e65517 instanceof Error)){
var e = e65517;
return (""+"Error inferring schema: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e.message));
} else {
throw e65517;

}
}})();
return cljs.core.update.cljs$core$IFn$_invoke$arity$variadic(db,bb_web_ds_tools.views.vega_lite.common.state_key,cljs.core.assoc,new cljs.core.Keyword(null,"parsed-data","parsed-data",-2043430652),parsed,new cljs.core.Keyword(null,"inferred-schema","inferred-schema",1558411545),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([schema], 0));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","commit-config","bb-web-ds-tools.views.vega-lite.events/commit-config",-1490354792),(function (p__65520,_){
var map__65521 = p__65520;
var map__65521__$1 = cljs.core.__destructure_map(map__65521);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65521__$1,new cljs.core.Keyword(null,"db","db",993250759));
var user_input = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
var input = new cljs.core.Keyword(null,"config-input","config-input",-1590708818).cljs$core$IFn$_invoke$arity$1(user_input);
var mode = new cljs.core.Keyword(null,"config-mode","config-mode",-325176811).cljs$core$IFn$_invoke$arity$1(user_input);
try{var parsed = (function (){var G__65526 = mode;
var G__65526__$1 = (((G__65526 instanceof cljs.core.Keyword))?G__65526.fqn:null);
switch (G__65526__$1) {
case "json":
return cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(JSON.parse(input),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));

break;
case "edn":
return clojure.edn.read_string.cljs$core$IFn$_invoke$arity$1(input);

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__65526__$1))));

}
})();
if((!(cljs.core.map_QMARK_(parsed)))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","log-error","bb-web-ds-tools.views.vega-lite.events/log-error",1968812207),"Config must be a map/object."], null)], null);
} else {
if(cljs.core.not(cljs.core.some((function (p1__65518_SHARP_){
return cljs.core.contains_QMARK_(parsed,p1__65518_SHARP_);
}),new cljs.core.PersistentVector(null, 9, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"mark","mark",-373816345),new cljs.core.Keyword(null,"layer","layer",-1601820589),new cljs.core.Keyword(null,"concat","concat",-2108183992),new cljs.core.Keyword(null,"hconcat","hconcat",633077476),new cljs.core.Keyword(null,"vconcat","vconcat",-2012274180),new cljs.core.Keyword(null,"repeat","repeat",832692087),new cljs.core.Keyword(null,"facet","facet",-801327574),new cljs.core.Keyword(null,"spec","spec",347520401),new cljs.core.Keyword(null,"$schema","$schema",1635092088)], null)))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","log-error","bb-web-ds-tools.views.vega-lite.events/log-error",1968812207),"Config missing required fields (mark, layer, etc)."], null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","validation-success","bb-web-ds-tools.views.vega-lite.events/validation-success",-877919319)], null)], null);

}
}
}catch (e65525){if((e65525 instanceof Error)){
var e = e65525;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","log-error","bb-web-ds-tools.views.vega-lite.events/log-error",1968812207),(""+"Invalid Config: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e.message))], null)], null);
} else {
throw e65525;

}
}}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","log-error","bb-web-ds-tools.views.vega-lite.events/log-error",1968812207),(function (db,p__65530){
var vec__65531 = p__65530;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65531,(0),null);
var msg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65531,(1),null);
var logs = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"logs","logs",1068148008)], null),cljs.core.PersistentVector.EMPTY);
var new_logs = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2((10),cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"text","text",-1790561697),msg,new cljs.core.Keyword(null,"timestamp","timestamp",579478971),(new Date())], null),logs)));
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"error","error",-978969032)], null),msg),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"logs","logs",1068148008)], null),new_logs);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","validation-success","bb-web-ds-tools.views.vega-lite.events/validation-success",-877919319),(function (db,_){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770)], null),cljs.core.dissoc,new cljs.core.Keyword(null,"error","error",-978969032));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","format-config","bb-web-ds-tools.views.vega-lite.events/format-config",-30276299),(function (db,_){
var user_input = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
var input = new cljs.core.Keyword(null,"config-input","config-input",-1590708818).cljs$core$IFn$_invoke$arity$1(user_input);
var mode = new cljs.core.Keyword(null,"config-mode","config-mode",-325176811).cljs$core$IFn$_invoke$arity$1(user_input);
var formatted = (function (){try{var G__65535 = mode;
var G__65535__$1 = (((G__65535 instanceof cljs.core.Keyword))?G__65535.fqn:null);
switch (G__65535__$1) {
case "json":
return JSON.stringify(JSON.parse(input),null,(2));

break;
case "edn":
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__65538_65602 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__65539_65603 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__65540_65604 = true;
var _STAR_print_fn_STAR__temp_val__65541_65605 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__65540_65604);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__65541_65605);

try{cljs.pprint.pprint.cljs$core$IFn$_invoke$arity$1(clojure.edn.read_string.cljs$core$IFn$_invoke$arity$1(input));
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__65539_65603);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__65538_65602);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__65535__$1))));

}
}catch (e65534){if((e65534 instanceof Error)){
var ___$1 = e65534;
return input;
} else {
throw e65534;

}
}})();
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"config-input","config-input",-1590708818)], null),formatted);
}));

//# sourceMappingURL=bb_web_ds_tools.views.vega_lite.events.js.map
