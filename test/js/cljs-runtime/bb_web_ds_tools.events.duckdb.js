import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.portal.js";
import "./bb_web_ds_tools.runtime.duckdb.js";
import "./clojure.string.js";
import "./goog.object.object.js";
import "./re_frame.core.js";
goog.provide('bb_web_ds_tools.events.duckdb');
goog.scope(function(){
  bb_web_ds_tools.events.duckdb.goog$module$goog$object = goog.module.get('goog.object');
});
bb_web_ds_tools.events.duckdb.default_sql_code = "SELECT 1 AS ok, version() AS duckdb_version;";
bb_web_ds_tools.events.duckdb.default_sql_status = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"row-count","row-count",1060167988),null,new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null);
/**
 * Extracts a human-readable string from an error object or string.
 */
bb_web_ds_tools.events.duckdb.error_message = (function bb_web_ds_tools$events$duckdb$error_message(err){
if((err == null)){
return "Unknown DuckDB error";
} else {
if(typeof err === 'string'){
return err;
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.object_QMARK_(err);
if(and__5160__auto__){
return bb_web_ds_tools.events.duckdb.goog$module$goog$object.get(err,"message");
} else {
return and__5160__auto__;
}
})())){
return bb_web_ds_tools.events.duckdb.goog$module$goog$object.get(err,"message");
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err));

}
}
}
});
/**
 * Returns the subset of `datasets` not yet registered in DuckDB.
 */
bb_web_ds_tools.events.duckdb.unsynced_datasets = (function bb_web_ds_tools$events$duckdb$unsynced_datasets(datasets){
var registered = bb_web_ds_tools.runtime.duckdb.registered_tables();
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$1((function (p__35793){
var vec__35794 = p__35793;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35794,(0),null);
var ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35794,(1),null);
if(((cljs.core.map_QMARK_(ds)) && (((cljs.core.sequential_QMARK_(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(ds))) && (cljs.core.seq(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(ds))))))){
var tname = (((!(clojure.string.blank_QMARK_((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()))))))?new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)));
var safe = bb_web_ds_tools.runtime.duckdb.sanitize_table_name(tname);
if(cljs.core.contains_QMARK_(registered,safe)){
return null;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,ds], null);
}
} else {
return null;
}
})),datasets);
});
/**
 * Initializes DuckDB-WASM and invokes `on-success` or `on-error`.
 */
bb_web_ds_tools.events.duckdb.run_init_duckdb_fx_BANG_ = (function bb_web_ds_tools$events$duckdb$run_init_duckdb_fx_BANG_(p__35797){
var map__35798 = p__35797;
var map__35798__$1 = cljs.core.__destructure_map(map__35798);
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35798__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35798__$1,new cljs.core.Keyword(null,"on-error","on-error",1728533530));
return bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0().then((function (_){
if(cljs.core.truth_(on_success)){
return (on_success.cljs$core$IFn$_invoke$arity$0 ? on_success.cljs$core$IFn$_invoke$arity$0() : on_success.call(null));
} else {
return null;
}
})).catch((function (err){
if(cljs.core.truth_(on_error)){
var G__35799 = bb_web_ds_tools.events.duckdb.error_message(err);
return (on_error.cljs$core$IFn$_invoke$arity$1 ? on_error.cljs$core$IFn$_invoke$arity$1(G__35799) : on_error.call(null,G__35799));
} else {
return null;
}
}));
});
/**
 * Ensures DuckDB is initialized, syncs unsynced datasets, and runs `sql`.
 */
bb_web_ds_tools.events.duckdb.run_sql_fx_BANG_ = (function bb_web_ds_tools$events$duckdb$run_sql_fx_BANG_(p__35800){
var map__35801 = p__35800;
var map__35801__$1 = cljs.core.__destructure_map(map__35801);
var sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35801__$1,new cljs.core.Keyword(null,"sql","sql",1251448786));
var datasets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35801__$1,new cljs.core.Keyword(null,"datasets","datasets",1896364419));
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35801__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35801__$1,new cljs.core.Keyword(null,"on-error","on-error",1728533530));
return bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0().then((function (_){
if(cljs.core.seq(datasets)){
var unsynced = bb_web_ds_tools.events.duckdb.unsynced_datasets(datasets);
if(cljs.core.seq(unsynced)){
return bb_web_ds_tools.runtime.duckdb.sync_datasets_BANG_(unsynced);
} else {
return null;
}
} else {
return null;
}
})).then((function (_){
return bb_web_ds_tools.runtime.duckdb.query_BANG_(sql);
})).then((function (res){
if(cljs.core.truth_(on_success)){
return (on_success.cljs$core$IFn$_invoke$arity$2 ? on_success.cljs$core$IFn$_invoke$arity$2(sql,res) : on_success.call(null,sql,res));
} else {
return null;
}
})).catch((function (err){
if(cljs.core.truth_(on_error)){
var G__35802 = bb_web_ds_tools.events.duckdb.error_message(err);
return (on_error.cljs$core$IFn$_invoke$arity$1 ? on_error.cljs$core$IFn$_invoke$arity$1(G__35802) : on_error.call(null,G__35802));
} else {
return null;
}
}));
});
bb_web_ds_tools.events.duckdb.initial_runtime_state = (function bb_web_ds_tools$events$duckdb$initial_runtime_state(){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),((bb_web_ds_tools.runtime.duckdb.ready_QMARK_())?new cljs.core.Keyword(null,"ready","ready",1086465795):new cljs.core.Keyword(null,"idle","idle",-2007156861)),new cljs.core.Keyword(null,"error","error",-978969032),null], null);
});
bb_web_ds_tools.events.duckdb.init_duckdb_fx_plan = (function bb_web_ds_tools$events$duckdb$init_duckdb_fx_plan(rt_state,fx_key){
if(bb_web_ds_tools.runtime.duckdb.ready_QMARK_()){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"error","error",-978969032),null], null)], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(rt_state),new cljs.core.Keyword(null,"initializing","initializing",1479340450))){
return cljs.core.PersistentArrayMap.EMPTY;
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"initializing","initializing",1479340450),new cljs.core.Keyword(null,"error","error",-978969032),null], null),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [fx_key], null)], null)], null);

}
}
});
bb_web_ds_tools.events.duckdb.sql_success_state = (function bb_web_ds_tools$events$duckdb$sql_success_state(res){
var rows = cljs.core.vec((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"rows","rows",850049680).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})());
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"error","error",-978969032),null], null),new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"row-count","row-count",1060167988),new cljs.core.Keyword(null,"row-count","row-count",1060167988).cljs$core$IFn$_invoke$arity$2(res,cljs.core.count(rows)),new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978),new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978).cljs$core$IFn$_invoke$arity$1(res),new cljs.core.Keyword(null,"error","error",-978969032),null], null),new cljs.core.Keyword(null,"rows","rows",850049680),rows], null);
});
bb_web_ds_tools.events.duckdb.sql_error_state = (function bb_web_ds_tools$events$duckdb$sql_error_state(msg){
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"row-count","row-count",1060167988),null,new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978),null,new cljs.core.Keyword(null,"error","error",-978969032),msg], null);
});
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","init-duckdb-fx","bb-web-ds-tools.events.duckdb/init-duckdb-fx",2122453881),(function (_){
return bb_web_ds_tools.events.duckdb.run_init_duckdb_fx_BANG_(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-success","on-success",1786904109),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","init-success","bb-web-ds-tools.events.duckdb/init-success",-1924660185)], null));
}),new cljs.core.Keyword(null,"on-error","on-error",1728533530),(function (p1__35806_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","init-error","bb-web-ds-tools.events.duckdb/init-error",-1441670722),p1__35806_SHARP_], null));
})], null));
}));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","run-sql-fx","bb-web-ds-tools.events.duckdb/run-sql-fx",609872564),(function (opts){
return bb_web_ds_tools.events.duckdb.run_sql_fx_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(opts,new cljs.core.Keyword(null,"on-success","on-success",1786904109),(function (p1__35807_SHARP_,p2__35808_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","sql-success","bb-web-ds-tools.events.duckdb/sql-success",-901548504),p1__35807_SHARP_,p2__35808_SHARP_], null));
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"on-error","on-error",1728533530),(function (p1__35809_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","sql-error","bb-web-ds-tools.events.duckdb/sql-error",-1160086636),p1__35809_SHARP_], null));
})], 0)));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","initialize","bb-web-ds-tools.events.duckdb/initialize",-1254475784),(function (db,_){
var G__35810 = db;
var G__35810__$1 = (((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"code","code",1586293142)], null)) == null))?cljs.core.assoc_in(G__35810,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"code","code",1586293142)], null),bb_web_ds_tools.events.duckdb.default_sql_code):G__35810);
var G__35810__$2 = (((new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","sql-status","bb-web-ds-tools.events.duckdb/sql-status",-1704210542).cljs$core$IFn$_invoke$arity$1(db) == null))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35810__$1,new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","sql-status","bb-web-ds-tools.events.duckdb/sql-status",-1704210542),bb_web_ds_tools.events.duckdb.default_sql_status):G__35810__$1);
if((new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","runtime","bb-web-ds-tools.events.duckdb/runtime",-2126240139).cljs$core$IFn$_invoke$arity$1(db) == null)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35810__$2,new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","runtime","bb-web-ds-tools.events.duckdb/runtime",-2126240139),bb_web_ds_tools.events.duckdb.initial_runtime_state());
} else {
return G__35810__$2;
}
}));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","sql-code","bb-web-ds-tools.events.duckdb/sql-code",504318923),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"code","code",1586293142)], null),bb_web_ds_tools.events.duckdb.default_sql_code);
})], 0));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","set-sql-code","bb-web-ds-tools.events.duckdb/set-sql-code",-358635199),(function (db,p__35811){
var vec__35815 = p__35811;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35815,(0),null);
var sql = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35815,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"code","code",1586293142)], null),sql);
}));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","sql-status","bb-web-ds-tools.events.duckdb/sql-status",-1704210542),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.events.duckdb.default_sql_status,new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","sql-status","bb-web-ds-tools.events.duckdb/sql-status",-1704210542).cljs$core$IFn$_invoke$arity$1(db)], 0));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","runtime","bb-web-ds-tools.events.duckdb/runtime",-2126240139),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
var or__5162__auto__ = new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","runtime","bb-web-ds-tools.events.duckdb/runtime",-2126240139).cljs$core$IFn$_invoke$arity$1(db);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),((bb_web_ds_tools.runtime.duckdb.ready_QMARK_())?new cljs.core.Keyword(null,"ready","ready",1086465795):bb_web_ds_tools.runtime.duckdb.status()),new cljs.core.Keyword(null,"error","error",-978969032),null], null);
}
})], 0));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","init-duckdb","bb-web-ds-tools.events.duckdb/init-duckdb",-95088119),(function (p__35818,_){
var map__35819 = p__35818;
var map__35819__$1 = cljs.core.__destructure_map(map__35819);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35819__$1,new cljs.core.Keyword(null,"db","db",993250759));
var map__35820 = bb_web_ds_tools.events.duckdb.init_duckdb_fx_plan(new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","runtime","bb-web-ds-tools.events.duckdb/runtime",-2126240139).cljs$core$IFn$_invoke$arity$1(db),new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","init-duckdb-fx","bb-web-ds-tools.events.duckdb/init-duckdb-fx",2122453881));
var map__35820__$1 = cljs.core.__destructure_map(map__35820);
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35820__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var fx = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35820__$1,new cljs.core.Keyword(null,"fx","fx",-1237829572));
var G__35821 = cljs.core.PersistentArrayMap.EMPTY;
var G__35821__$1 = (cljs.core.truth_(runtime)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35821,new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","runtime","bb-web-ds-tools.events.duckdb/runtime",-2126240139),runtime)):G__35821);
if(cljs.core.truth_(fx)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35821__$1,new cljs.core.Keyword(null,"fx","fx",-1237829572),fx);
} else {
return G__35821__$1;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","init-success","bb-web-ds-tools.events.duckdb/init-success",-1924660185),(function (db,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","runtime","bb-web-ds-tools.events.duckdb/runtime",-2126240139),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"error","error",-978969032),null], null));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","init-error","bb-web-ds-tools.events.duckdb/init-error",-1441670722),(function (db,p__35827){
var vec__35828 = p__35827;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35828,(0),null);
var msg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35828,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","runtime","bb-web-ds-tools.events.duckdb/runtime",-2126240139),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032),msg], null));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","run-sql","bb-web-ds-tools.events.duckdb/run-sql",-1118034501),(function (p__35831,p__35832){
var map__35833 = p__35831;
var map__35833__$1 = cljs.core.__destructure_map(map__35833);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35833__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35834 = p__35832;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35834,(0),null);
var sql = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35834,(1),null);
var query_sql = (function (){var or__5162__auto__ = sql;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"code","code",1586293142)], null),bb_web_ds_tools.events.duckdb.default_sql_code);
}
})();
if(clojure.string.blank_QMARK_(query_sql)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","sql-status","bb-web-ds-tools.events.duckdb/sql-status",-1704210542),bb_web_ds_tools.events.duckdb.sql_error_state("Enter a SQL query to execute."))], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),(function (){var G__35838 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","sql-status","bb-web-ds-tools.events.duckdb/sql-status",-1704210542),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"row-count","row-count",1060167988),null,new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null));
if((!(bb_web_ds_tools.runtime.duckdb.ready_QMARK_()))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35838,new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","runtime","bb-web-ds-tools.events.duckdb/runtime",-2126240139),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"initializing","initializing",1479340450),new cljs.core.Keyword(null,"error","error",-978969032),null], null));
} else {
return G__35838;
}
})(),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","run-sql-fx","bb-web-ds-tools.events.duckdb/run-sql-fx",609872564),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"sql","sql",1251448786),query_sql,new cljs.core.Keyword(null,"datasets","datasets",1896364419),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null))], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","sql-success","bb-web-ds-tools.events.duckdb/sql-success",-901548504),(function (p__35842,p__35843){
var map__35844 = p__35842;
var map__35844__$1 = cljs.core.__destructure_map(map__35844);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35844__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35845 = p__35843;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35845,(0),null);
var sql = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35845,(1),null);
var res = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35845,(2),null);
var map__35848 = bb_web_ds_tools.events.duckdb.sql_success_state(res);
var map__35848__$1 = cljs.core.__destructure_map(map__35848);
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35848__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35848__$1,new cljs.core.Keyword(null,"status","status",-1997798413));
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35848__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","runtime","bb-web-ds-tools.events.duckdb/runtime",-2126240139),runtime),new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","sql-status","bb-web-ds-tools.events.duckdb/sql-status",-1704210542),status),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),sql,new cljs.core.Keyword("portal.viewer","code","portal.viewer/code",-1645894814)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),rows,new cljs.core.Keyword("portal.viewer","table","portal.viewer/table",-566304232)], null)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","sql-error","bb-web-ds-tools.events.duckdb/sql-error",-1160086636),(function (p__35849,p__35850){
var map__35851 = p__35849;
var map__35851__$1 = cljs.core.__destructure_map(map__35851);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35851__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35852 = p__35850;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35852,(0),null);
var msg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35852,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.events.duckdb","sql-status","bb-web-ds-tools.events.duckdb/sql-status",-1704210542),bb_web_ds_tools.events.duckdb.sql_error_state(msg)),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"text","text",-1790561697),msg], null)], null)], null)], null)], null);
}));

//# sourceMappingURL=bb_web_ds_tools.events.duckdb.js.map
