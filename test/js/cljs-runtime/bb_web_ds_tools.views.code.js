import "./cljs_env.js";
import "./cljs.core.js";
import "./reagent.core.js";
import "./re_frame.core.js";
import "./clojure.edn.js";
import "./clojure.string.js";
import "./shadow.js.shim.module$monaco_editor$esm$vs$basic_languages$sql$sql_contribution.js";
import "./bb_web_ds_tools.components.common.js";
import "./bb_web_ds_tools.components.editor.js";
import "./bb_web_ds_tools.components.layout.js";
import "./bb_web_ds_tools.components.navigation.js";
import "./bb_web_ds_tools.components.workspace_shell.js";
import "./bb_web_ds_tools.domain.formats.js";
import "./bb_web_ds_tools.events.duckdb.js";
import "./bb_web_ds_tools.events.settings.js";
import "./bb_web_ds_tools.portal.js";
import "./bb_web_ds_tools.runtime.duckdb.js";
import "./bb_web_ds_tools.runtime.sci.js";
import "./bb_web_ds_tools.theme.js";
import "./bb_web_ds_tools.vfs.core.js";
import "./bb_web_ds_tools.vfs.state.js";
import "./bb_web_ds_tools.views.editor.js";
import "./bb_web_ds_tools.views.pyodide.js";
import "./bb_web_ds_tools.views.r_repl.js";
import "./bb_web_ds_tools.views.repl.js";
goog.provide('bb_web_ds_tools.views.code');
bb_web_ds_tools.views.code.default_sql_code = bb_web_ds_tools.events.duckdb.default_sql_code;
bb_web_ds_tools.views.code.default_sql_status = bb_web_ds_tools.events.duckdb.default_sql_status;
bb_web_ds_tools.views.code.try_parse_json = (function bb_web_ds_tools$views$code$try_parse_json(s){
try{return cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(JSON.parse(s),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
}catch (e39562){var _ = e39562;
return new cljs.core.Keyword("bb-web-ds-tools.views.code","err","bb-web-ds-tools.views.code/err",-1083348941);
}});
bb_web_ds_tools.views.code.try_parse_edn = (function bb_web_ds_tools$views$code$try_parse_edn(s){
try{return clojure.edn.read_string.cljs$core$IFn$_invoke$arity$1(s);
}catch (e39567){var _ = e39567;
return new cljs.core.Keyword("bb-web-ds-tools.views.code","err","bb-web-ds-tools.views.code/err",-1083348941);
}});
/**
 * Parses `text` using extension hints (`.json`, `.edn`) or JSON/EDN detection.
 */
bb_web_ds_tools.views.code.parse_inspect_value = (function bb_web_ds_tools$views$code$parse_inspect_value(path,text){
var fmt = (cljs.core.truth_(path)?bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2(path,new cljs.core.Keyword(null,"text","text",-1790561697)):null);
var s = (function (){var or__5162__auto__ = text;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})();
if(clojure.string.blank_QMARK_(s)){
return s;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,new cljs.core.Keyword(null,"json","json",1279968570))){
var r = bb_web_ds_tools.views.code.try_parse_json(s);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(r,new cljs.core.Keyword("bb-web-ds-tools.views.code","err","bb-web-ds-tools.views.code/err",-1083348941))){
return s;
} else {
return r;
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,new cljs.core.Keyword(null,"edn","edn",1317840885))){
var r = bb_web_ds_tools.views.code.try_parse_edn(s);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(r,new cljs.core.Keyword("bb-web-ds-tools.views.code","err","bb-web-ds-tools.views.code/err",-1083348941))){
return s;
} else {
return r;
}
} else {
var trimmed = clojure.string.triml(s);
if(cljs.core.truth_(cljs.core.some((function (p1__39571_SHARP_){
return clojure.string.starts_with_QMARK_(trimmed,p1__39571_SHARP_);
}),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["{","[","(","#{"], null)))){
var j = bb_web_ds_tools.views.code.try_parse_json(s);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(j,new cljs.core.Keyword("bb-web-ds-tools.views.code","err","bb-web-ds-tools.views.code/err",-1083348941))){
return j;
} else {
var e = bb_web_ds_tools.views.code.try_parse_edn(s);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(e,new cljs.core.Keyword("bb-web-ds-tools.views.code","err","bb-web-ds-tools.views.code/err",-1083348941))){
return s;
} else {
return e;
}
}
} else {
return s;
}

}
}
}
});
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","initialize","bb-web-ds-tools.views.code/initialize",1752373785),(function (db,_){
var G__39575 = db;
var G__39575__$1 = (((new cljs.core.Keyword("bb-web-ds-tools.views.code","active-tab","bb-web-ds-tools.views.code/active-tab",95275616).cljs$core$IFn$_invoke$arity$1(db) == null))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__39575,new cljs.core.Keyword("bb-web-ds-tools.views.code","active-tab","bb-web-ds-tools.views.code/active-tab",95275616),new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991)):G__39575);
var G__39575__$2 = (((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"code","code",1586293142)], null)) == null))?cljs.core.assoc_in(G__39575__$1,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"code","code",1586293142)], null),bb_web_ds_tools.views.code.default_sql_code):G__39575__$1);
var G__39575__$3 = (((new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489).cljs$core$IFn$_invoke$arity$1(db) == null))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__39575__$2,new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489),bb_web_ds_tools.views.code.default_sql_status):G__39575__$2);
if((new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954).cljs$core$IFn$_invoke$arity$1(db) == null)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__39575__$3,new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954),bb_web_ds_tools.events.duckdb.initial_runtime_state());
} else {
return G__39575__$3;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","set-active-tab","bb-web-ds-tools.views.code/set-active-tab",-1083304053),(function (db,p__39576){
var vec__39577 = p__39576;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39577,(0),null);
var tab = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39577,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","active-tab","bb-web-ds-tools.views.code/active-tab",95275616),tab);
}));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.code","active-tab","bb-web-ds-tools.views.code/active-tab",95275616),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","active-tab","bb-web-ds-tools.views.code/active-tab",95275616),new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991));
})], 0));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","set-mobile-view-mode","bb-web-ds-tools.views.code/set-mobile-view-mode",192678378),(function (db,p__39580){
var vec__39581 = p__39580;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39581,(0),null);
var mode = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39581,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","mobile-view-mode","bb-web-ds-tools.views.code/mobile-view-mode",-1491968158),mode);
}));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.code","mobile-view-mode","bb-web-ds-tools.views.code/mobile-view-mode",-1491968158),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","mobile-view-mode","bb-web-ds-tools.views.code/mobile-view-mode",-1491968158),new cljs.core.Keyword(null,"editor","editor",-989377770));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.code","mac-os?","bb-web-ds-tools.views.code/mac-os?",-335036697),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.boolean$((function (){var or__5162__auto__ = new cljs.core.Keyword("platform","mac-os?","platform/mac-os?",1453464836).cljs$core$IFn$_invoke$arity$1(db);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"platform","platform",-1086422114),new cljs.core.Keyword(null,"mac-os?","mac-os?",-1478507137)], null));
}
})());
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-code","bb-web-ds-tools.views.code/sql-code",695626242),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"code","code",1586293142)], null),bb_web_ds_tools.views.code.default_sql_code);
})], 0));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","set-sql-code","bb-web-ds-tools.views.code/set-sql-code",-1353798760),(function (db,p__39589){
var vec__39590 = p__39589;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39590,(0),null);
var sql = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39590,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"code","code",1586293142)], null),sql);
}));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.code.default_sql_status,new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489).cljs$core$IFn$_invoke$arity$1(db)], 0));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
var or__5162__auto__ = new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954).cljs$core$IFn$_invoke$arity$1(db);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),((bb_web_ds_tools.runtime.duckdb.ready_QMARK_())?new cljs.core.Keyword(null,"ready","ready",1086465795):bb_web_ds_tools.runtime.duckdb.status()),new cljs.core.Keyword(null,"error","error",-978969032),null], null);
}
})], 0));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.code","init-duckdb-fx","bb-web-ds-tools.views.code/init-duckdb-fx",-878888588),(function (_){
return bb_web_ds_tools.events.duckdb.run_init_duckdb_fx_BANG_(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-success","on-success",1786904109),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-init-success","bb-web-ds-tools.views.code/duckdb-init-success",590814863)], null));
}),new cljs.core.Keyword(null,"on-error","on-error",1728533530),(function (p1__39597_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-init-error","bb-web-ds-tools.views.code/duckdb-init-error",569244608),p1__39597_SHARP_], null));
})], null));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","init-duckdb","bb-web-ds-tools.views.code/init-duckdb",124680162),(function (p__39602,_){
var map__39603 = p__39602;
var map__39603__$1 = cljs.core.__destructure_map(map__39603);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39603__$1,new cljs.core.Keyword(null,"db","db",993250759));
var map__39605 = bb_web_ds_tools.events.duckdb.init_duckdb_fx_plan(new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954).cljs$core$IFn$_invoke$arity$1(db),new cljs.core.Keyword("bb-web-ds-tools.views.code","init-duckdb-fx","bb-web-ds-tools.views.code/init-duckdb-fx",-878888588));
var map__39605__$1 = cljs.core.__destructure_map(map__39605);
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39605__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var fx = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39605__$1,new cljs.core.Keyword(null,"fx","fx",-1237829572));
var G__39606 = cljs.core.PersistentArrayMap.EMPTY;
var G__39606__$1 = (cljs.core.truth_(runtime)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__39606,new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954),runtime)):G__39606);
if(cljs.core.truth_(fx)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__39606__$1,new cljs.core.Keyword(null,"fx","fx",-1237829572),fx);
} else {
return G__39606__$1;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-init-success","bb-web-ds-tools.views.code/duckdb-init-success",590814863),(function (db,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"error","error",-978969032),null], null));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-init-error","bb-web-ds-tools.views.code/duckdb-init-error",569244608),(function (db,p__39607){
var vec__39608 = p__39607;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39608,(0),null);
var msg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39608,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032),msg], null));
}));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.code","run-sql-fx","bb-web-ds-tools.views.code/run-sql-fx",1907412037),(function (opts){
return bb_web_ds_tools.events.duckdb.run_sql_fx_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(opts,new cljs.core.Keyword(null,"on-success","on-success",1786904109),(function (p1__39611_SHARP_,p2__39612_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-success","bb-web-ds-tools.views.code/sql-success",262822025),p1__39611_SHARP_,p2__39612_SHARP_], null));
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"on-error","on-error",1728533530),(function (p1__39613_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-error","bb-web-ds-tools.views.code/sql-error",-440296261),p1__39613_SHARP_], null));
})], 0)));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","run-sql","bb-web-ds-tools.views.code/run-sql",-493418476),(function (p__39614,p__39615){
var map__39616 = p__39614;
var map__39616__$1 = cljs.core.__destructure_map(map__39616);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39616__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__39617 = p__39615;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39617,(0),null);
var sql = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39617,(1),null);
var q = (function (){var or__5162__auto__ = sql;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"code","code",1586293142)], null),bb_web_ds_tools.views.code.default_sql_code);
}
})();
if(clojure.string.blank_QMARK_(q)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489),bb_web_ds_tools.events.duckdb.sql_error_state("Enter a SQL query to execute."))], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),(function (){var G__39623 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"row-count","row-count",1060167988),null,new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null));
if((!(bb_web_ds_tools.runtime.duckdb.ready_QMARK_()))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__39623,new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"initializing","initializing",1479340450),new cljs.core.Keyword(null,"error","error",-978969032),null], null));
} else {
return G__39623;
}
})(),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","run-sql-fx","bb-web-ds-tools.views.code/run-sql-fx",1907412037),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"sql","sql",1251448786),q,new cljs.core.Keyword(null,"datasets","datasets",1896364419),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null))], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-success","bb-web-ds-tools.views.code/sql-success",262822025),(function (p__39629,p__39630){
var map__39632 = p__39629;
var map__39632__$1 = cljs.core.__destructure_map(map__39632);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39632__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__39633 = p__39630;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39633,(0),null);
var sql = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39633,(1),null);
var res = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39633,(2),null);
var map__39638 = bb_web_ds_tools.events.duckdb.sql_success_state(res);
var map__39638__$1 = cljs.core.__destructure_map(map__39638);
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39638__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39638__$1,new cljs.core.Keyword(null,"status","status",-1997798413));
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39638__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954),runtime),new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489),status),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),sql,new cljs.core.Keyword("portal.viewer","code","portal.viewer/code",-1645894814)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),rows,new cljs.core.Keyword("portal.viewer","table","portal.viewer/table",-566304232)], null)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-error","bb-web-ds-tools.views.code/sql-error",-440296261),(function (p__39645,p__39646){
var map__39647 = p__39645;
var map__39647__$1 = cljs.core.__destructure_map(map__39647);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39647__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__39648 = p__39646;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39648,(0),null);
var msg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39648,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489),bb_web_ds_tools.events.duckdb.sql_error_state(msg)),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"text","text",-1790561697),msg], null)], null)], null)], null)], null);
}));
bb_web_ds_tools.views.code.runtime_ui_specs = new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"btn-label","btn-label",572483756),"Eval",new cljs.core.Keyword(null,"async-loading?","async-loading?",1652373075),false], null),new cljs.core.Keyword(null,"r-repl","r-repl",-2114415565),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"btn-label","btn-label",572483756),"Eval",new cljs.core.Keyword(null,"async-loading?","async-loading?",1652373075),true], null),new cljs.core.Keyword(null,"pyodide","pyodide",-2009894763),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"btn-label","btn-label",572483756),"Run",new cljs.core.Keyword(null,"async-loading?","async-loading?",1652373075),true], null),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"btn-label","btn-label",572483756),"Run",new cljs.core.Keyword(null,"async-loading?","async-loading?",1652373075),true], null),new cljs.core.Keyword(null,"editor","editor",-989377770),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"btn-label","btn-label",572483756),"Inspect in Portal",new cljs.core.Keyword(null,"async-loading?","async-loading?",1652373075),false], null)], null);
bb_web_ds_tools.views.code.runtime_btn_label = (function bb_web_ds_tools$views$code$runtime_btn_label(runtime_id){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.views.code.runtime_ui_specs,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [runtime_id,new cljs.core.Keyword(null,"btn-label","btn-label",572483756)], null),"Run");
});
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.views !== 'undefined') && (typeof bb_web_ds_tools.views.code !== 'undefined') && (typeof bb_web_ds_tools.views.code.ensure_runtime_initialized_BANG_ !== 'undefined')){
} else {
/**
 * Lazily initializes `runtime-id` without leaving the VFS buffer.
 */
bb_web_ds_tools.views.code.ensure_runtime_initialized_BANG_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__39652 = cljs.core.get_global_hierarchy;
return (fexpr__39652.cljs$core$IFn$_invoke$arity$0 ? fexpr__39652.cljs$core$IFn$_invoke$arity$0() : fexpr__39652.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("bb-web-ds-tools.views.code","ensure-runtime-initialized!"),(function (runtime_id,_ctx){
return runtime_id;
}),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
}
bb_web_ds_tools.views.code.ensure_runtime_initialized_BANG_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991),(function (_,___$1){
return bb_web_ds_tools.runtime.sci.init_BANG_.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.repl.on_worker_message], 0));
}));
bb_web_ds_tools.views.code.ensure_runtime_initialized_BANG_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"pyodide","pyodide",-2009894763),(function (_,p__39657){
var map__39658 = p__39657;
var map__39658__$1 = cljs.core.__destructure_map(map__39658);
var py_ready_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39658__$1,new cljs.core.Keyword(null,"py-ready?","py-ready?",1701643557));
var py_loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39658__$1,new cljs.core.Keyword(null,"py-loading?","py-loading?",-1063633575));
if(((cljs.core.not(py_ready_QMARK_)) && (cljs.core.not(py_loading_QMARK_)))){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.pyodide","initialize","bb-web-ds-tools.views.pyodide/initialize",-110047080)], null));
} else {
return null;
}
}));
bb_web_ds_tools.views.code.ensure_runtime_initialized_BANG_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"r-repl","r-repl",-2114415565),(function (_,p__39664){
var map__39665 = p__39664;
var map__39665__$1 = cljs.core.__destructure_map(map__39665);
var r_ready_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39665__$1,new cljs.core.Keyword(null,"r-ready?","r-ready?",-635117957));
var r_loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39665__$1,new cljs.core.Keyword(null,"r-loading?","r-loading?",1286240811));
if(((cljs.core.not(r_ready_QMARK_)) && (cljs.core.not(r_loading_QMARK_)))){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.r-repl","initialize","bb-web-ds-tools.views.r-repl/initialize",-1256766244)], null));
} else {
return null;
}
}));
bb_web_ds_tools.views.code.ensure_runtime_initialized_BANG_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),(function (_,p__39670){
var map__39672 = p__39670;
var map__39672__$1 = cljs.core.__destructure_map(map__39672);
var duck_status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39672__$1,new cljs.core.Keyword(null,"duck-status","duck-status",-2063189536));
if((((!(bb_web_ds_tools.runtime.duckdb.ready_QMARK_()))) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"initializing","initializing",1479340450),duck_status)))){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","init-duckdb","bb-web-ds-tools.views.code/init-duckdb",124680162)], null));
} else {
return null;
}
}));
bb_web_ds_tools.views.code.ensure_runtime_initialized_BANG_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"default","default",-1987822328),(function (_,___$1){
return null;
}));
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.views !== 'undefined') && (typeof bb_web_ds_tools.views.code !== 'undefined') && (typeof bb_web_ds_tools.views.code.runtime_status_info !== 'undefined')){
} else {
/**
 * Returns `{:label string :loading? boolean :error string/nil}` for `runtime-id`.
 */
bb_web_ds_tools.views.code.runtime_status_info = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__39673 = cljs.core.get_global_hierarchy;
return (fexpr__39673.cljs$core$IFn$_invoke$arity$0 ? fexpr__39673.cljs$core$IFn$_invoke$arity$0() : fexpr__39673.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("bb-web-ds-tools.views.code","runtime-status-info"),(function (runtime_id,_ctx){
return runtime_id;
}),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
}
bb_web_ds_tools.views.code.runtime_status_info.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991),(function (_,p__39674){
var map__39675 = p__39674;
var map__39675__$1 = cljs.core.__destructure_map(map__39675);
var sci_ready_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39675__$1,new cljs.core.Keyword(null,"sci-ready?","sci-ready?",431155562));
if(cljs.core.truth_((function (){var or__5162__auto__ = sci_ready_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.deref(bb_web_ds_tools.runtime.sci.sci_worker);
}
})())){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Ready",new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Loading...",new cljs.core.Keyword(null,"loading?","loading?",1905707049),true], null);
}
}));
bb_web_ds_tools.views.code.runtime_status_info.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"pyodide","pyodide",-2009894763),(function (_,p__39678){
var map__39679 = p__39678;
var map__39679__$1 = cljs.core.__destructure_map(map__39679);
var py_ready_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39679__$1,new cljs.core.Keyword(null,"py-ready?","py-ready?",1701643557));
var py_loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39679__$1,new cljs.core.Keyword(null,"py-loading?","py-loading?",-1063633575));
if(cljs.core.truth_(py_ready_QMARK_)){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Ready",new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], null);
} else {
if(cljs.core.truth_(py_loading_QMARK_)){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Loading...",new cljs.core.Keyword(null,"loading?","loading?",1905707049),true], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Idle",new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], null);

}
}
}));
bb_web_ds_tools.views.code.runtime_status_info.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"r-repl","r-repl",-2114415565),(function (_,p__39682){
var map__39683 = p__39682;
var map__39683__$1 = cljs.core.__destructure_map(map__39683);
var r_ready_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39683__$1,new cljs.core.Keyword(null,"r-ready?","r-ready?",-635117957));
var r_loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39683__$1,new cljs.core.Keyword(null,"r-loading?","r-loading?",1286240811));
var r_error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39683__$1,new cljs.core.Keyword(null,"r-error","r-error",1388228056));
if(cljs.core.truth_(r_error)){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),"Error",new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),r_error], null);
} else {
if(cljs.core.truth_(r_ready_QMARK_)){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Ready",new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], null);
} else {
if(cljs.core.truth_(r_loading_QMARK_)){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Loading...",new cljs.core.Keyword(null,"loading?","loading?",1905707049),true], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Idle",new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], null);

}
}
}
}));
bb_web_ds_tools.views.code.runtime_status_info.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),(function (_,p__39689){
var map__39690 = p__39689;
var map__39690__$1 = cljs.core.__destructure_map(map__39690);
var duck_rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39690__$1,new cljs.core.Keyword(null,"duck-rt","duck-rt",689720545));
var sql_status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39690__$1,new cljs.core.Keyword(null,"sql-status","sql-status",-1588806863));
var rt_status = new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(duck_rt);
var err = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(sql_status);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(duck_rt);
}
})();
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"loading?","loading?",1905707049).cljs$core$IFn$_invoke$arity$1(sql_status);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"initializing","initializing",1479340450),rt_status);
}
})())){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Loading...",new cljs.core.Keyword(null,"loading?","loading?",1905707049),true], null);
} else {
if(cljs.core.truth_(err)){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),((((bb_web_ds_tools.runtime.duckdb.ready_QMARK_()) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ready","ready",1086465795),rt_status))))?"Ready":"Error"),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),err], null);
} else {
if(((bb_web_ds_tools.runtime.duckdb.ready_QMARK_()) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ready","ready",1086465795),rt_status)))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Ready",new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Idle",new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], null);

}
}
}
}));
bb_web_ds_tools.views.code.runtime_status_info.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"default","default",-1987822328),(function (_,___$1){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Ready",new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], null);
}));
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.views !== 'undefined') && (typeof bb_web_ds_tools.views.code !== 'undefined') && (typeof bb_web_ds_tools.views.code.run_vfs_buffer_BANG_ !== 'undefined')){
} else {
/**
 * Executes `content` using `runtime-id` for VFS file `active-path`.
 */
bb_web_ds_tools.views.code.run_vfs_buffer_BANG_ = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__39697 = cljs.core.get_global_hierarchy;
return (fexpr__39697.cljs$core$IFn$_invoke$arity$0 ? fexpr__39697.cljs$core$IFn$_invoke$arity$0() : fexpr__39697.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("bb-web-ds-tools.views.code","run-vfs-buffer!"),(function (runtime_id,_active_path,_content){
return runtime_id;
}),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
}
bb_web_ds_tools.views.code.run_vfs_buffer_BANG_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991),(function (_,active_path,content){
bb_web_ds_tools.runtime.sci.init_BANG_.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.repl.on_worker_message], 0));

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.repl","eval-code","bb-web-ds-tools.views.repl/eval-code",1526213909),(function (){var or__5162__auto__ = active_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"vfs","vfs",-1881234018);
}
})(),content], null));
}));
bb_web_ds_tools.views.code.run_vfs_buffer_BANG_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"pyodide","pyodide",-2009894763),(function (_,___$1,content){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.pyodide","run-code","bb-web-ds-tools.views.pyodide/run-code",-897547225),content], null));
}));
bb_web_ds_tools.views.code.run_vfs_buffer_BANG_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"r-repl","r-repl",-2114415565),(function (_,___$1,content){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.r-repl","run-code","bb-web-ds-tools.views.r-repl/run-code",-1991503277),content], null));
}));
bb_web_ds_tools.views.code.run_vfs_buffer_BANG_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),(function (_,___$1,content){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","run-sql","bb-web-ds-tools.views.code/run-sql",-493418476),content], null));
}));
bb_web_ds_tools.views.code.run_vfs_buffer_BANG_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"editor","editor",-989377770),(function (_,active_path,content){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),bb_web_ds_tools.views.code.parse_inspect_value(active_path,content)], null));
}));
bb_web_ds_tools.views.code.run_vfs_buffer_BANG_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"default","default",-1987822328),(function (_,___$1,___$2){
return null;
}));
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.views !== 'undefined') && (typeof bb_web_ds_tools.views.code !== 'undefined') && (typeof bb_web_ds_tools.views.code.current_buffer_content !== 'undefined')){
} else {
/**
 * Extracts the current scratch buffer string for `runtime-id`.
 */
bb_web_ds_tools.views.code.current_buffer_content = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__39713 = cljs.core.get_global_hierarchy;
return (fexpr__39713.cljs$core$IFn$_invoke$arity$0 ? fexpr__39713.cljs$core$IFn$_invoke$arity$0() : fexpr__39713.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("bb-web-ds-tools.views.code","current-buffer-content"),(function (runtime_id,_ctx){
return runtime_id;
}),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
}
bb_web_ds_tools.views.code.current_buffer_content.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991),(function (_,p__39716){
var map__39717 = p__39716;
var map__39717__$1 = cljs.core.__destructure_map(map__39717);
var repl_instances = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39717__$1,new cljs.core.Keyword(null,"repl-instances","repl-instances",644113363));
var or__5162__auto__ = (function (){var G__39718 = repl_instances;
var G__39718__$1 = (((G__39718 == null))?null:cljs.core.vals(G__39718));
var G__39718__$2 = (((G__39718__$1 == null))?null:cljs.core.first(G__39718__$1));
if((G__39718__$2 == null)){
return null;
} else {
return new cljs.core.Keyword(null,"code","code",1586293142).cljs$core$IFn$_invoke$arity$1(G__39718__$2);
}
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
}));
bb_web_ds_tools.views.code.current_buffer_content.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"pyodide","pyodide",-2009894763),(function (_,p__39721){
var map__39723 = p__39721;
var map__39723__$1 = cljs.core.__destructure_map(map__39723);
var py_code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39723__$1,new cljs.core.Keyword(null,"py-code","py-code",-666672833));
var or__5162__auto__ = py_code;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
}));
bb_web_ds_tools.views.code.current_buffer_content.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"r-repl","r-repl",-2114415565),(function (_,p__39725){
var map__39726 = p__39725;
var map__39726__$1 = cljs.core.__destructure_map(map__39726);
var r_code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39726__$1,new cljs.core.Keyword(null,"r-code","r-code",875146513));
var or__5162__auto__ = r_code;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
}));
bb_web_ds_tools.views.code.current_buffer_content.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),(function (_,p__39729){
var map__39730 = p__39729;
var map__39730__$1 = cljs.core.__destructure_map(map__39730);
var sql_code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39730__$1,new cljs.core.Keyword(null,"sql-code","sql-code",1835941738));
var or__5162__auto__ = sql_code;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
}));
bb_web_ds_tools.views.code.current_buffer_content.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"editor","editor",-989377770),(function (_,p__39735){
var map__39736 = p__39735;
var map__39736__$1 = cljs.core.__destructure_map(map__39736);
var editor_code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39736__$1,new cljs.core.Keyword(null,"editor-code","editor-code",-1126918772));
var or__5162__auto__ = editor_code;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
}));
bb_web_ds_tools.views.code.current_buffer_content.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"default","default",-1987822328),(function (_,___$1){
return "";
}));
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.views !== 'undefined') && (typeof bb_web_ds_tools.views.code !== 'undefined') && (typeof bb_web_ds_tools.views.code.scratch_panel !== 'undefined')){
} else {
/**
 * Renders the scratch panel component for `runtime-id`.
 */
bb_web_ds_tools.views.code.scratch_panel = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__39737 = cljs.core.get_global_hierarchy;
return (fexpr__39737.cljs$core$IFn$_invoke$arity$0 ? fexpr__39737.cljs$core$IFn$_invoke$arity$0() : fexpr__39737.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("bb-web-ds-tools.views.code","scratch-panel"),(function (runtime_id,_props){
return runtime_id;
}),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
}
bb_web_ds_tools.views.code.scratch_panel.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991),(function (_,props){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.repl.panel,props], null);
}));
bb_web_ds_tools.views.code.scratch_panel.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"pyodide","pyodide",-2009894763),(function (_,props){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.pyodide.panel,props], null);
}));
bb_web_ds_tools.views.code.scratch_panel.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"r-repl","r-repl",-2114415565),(function (_,props){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.r_repl.panel,props], null);
}));
bb_web_ds_tools.views.code.scratch_panel.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),(function (_,___$1){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.code.sql_scratch_panel], null);
}));
bb_web_ds_tools.views.code.scratch_panel.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"editor","editor",-989377770),(function (_,___$1){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.editor.panel], null);
}));
bb_web_ds_tools.views.code.scratch_panel.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"default","default",-1987822328),(function (_,props){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.repl.panel,props], null);
}));
/**
 * Renders the mobile Editor/Portal toggle strip.
 */
bb_web_ds_tools.views.code.mobile_view_toggle = (function bb_web_ds_tools$views$code$mobile_view_toggle(mode,set_mode_fn){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fieldset","fieldset",-1949770816),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-row space-x-4 p-2 md:hidden justify-center border-b "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"legend","legend",-1027192245),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"sr-only"], null),"View mode"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$code$mobile_view_toggle_$_iter__39742(s__39743){
return (new cljs.core.LazySeq(null,(function (){
var s__39743__$1 = s__39743;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__39743__$1);
if(temp__5825__auto__){
var s__39743__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__39743__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__39743__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__39745 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__39744 = (0);
while(true){
if((i__39744 < size__5648__auto__)){
var vec__39748 = cljs.core._nth(c__5647__auto__,i__39744);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39748,(0),null);
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39748,(1),null);
cljs.core.chunk_append(b__39745,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),(""+"mobile-view-mode-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(id))),new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center space-x-2 cursor-pointer"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),(""+"mobile-view-mode-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(id))),new cljs.core.Keyword(null,"type","type",1174270348),"radio",new cljs.core.Keyword(null,"name","name",1843675177),"mobile-view-mode",new cljs.core.Keyword(null,"checked","checked",-50955819),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,id),new cljs.core.Keyword(null,"on-change","on-change",-732046149),((function (i__39744,vec__39748,id,label,c__5647__auto__,size__5648__auto__,b__39745,s__39743__$2,temp__5825__auto__){
return (function (){
return (set_mode_fn.cljs$core$IFn$_invoke$arity$1 ? set_mode_fn.cljs$core$IFn$_invoke$arity$1(id) : set_mode_fn.call(null,id));
});})(i__39744,vec__39748,id,label,c__5647__auto__,size__5648__auto__,b__39745,s__39743__$2,temp__5825__auto__))
,new cljs.core.Keyword(null,"class","class",-2030961996),"form-radio text-blue-600"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),label], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.name(id)], null)));

var G__39818 = (i__39744 + (1));
i__39744 = G__39818;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__39745),bb_web_ds_tools$views$code$mobile_view_toggle_$_iter__39742(cljs.core.chunk_rest(s__39743__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__39745),null);
}
} else {
var vec__39753 = cljs.core.first(s__39743__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39753,(0),null);
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39753,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),(""+"mobile-view-mode-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(id))),new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center space-x-2 cursor-pointer"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),(""+"mobile-view-mode-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(id))),new cljs.core.Keyword(null,"type","type",1174270348),"radio",new cljs.core.Keyword(null,"name","name",1843675177),"mobile-view-mode",new cljs.core.Keyword(null,"checked","checked",-50955819),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,id),new cljs.core.Keyword(null,"on-change","on-change",-732046149),((function (vec__39753,id,label,s__39743__$2,temp__5825__auto__){
return (function (){
return (set_mode_fn.cljs$core$IFn$_invoke$arity$1 ? set_mode_fn.cljs$core$IFn$_invoke$arity$1(id) : set_mode_fn.call(null,id));
});})(vec__39753,id,label,s__39743__$2,temp__5825__auto__))
,new cljs.core.Keyword(null,"class","class",-2030961996),"form-radio text-blue-600"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),label], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.name(id)], null)),bb_web_ds_tools$views$code$mobile_view_toggle_$_iter__39742(cljs.core.rest(s__39743__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"editor","editor",-989377770),"Editor"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"portal","portal",2002989957),"Portal"], null)], null));
})()], null);
});
bb_web_ds_tools.views.code.sql_status_strip = (function bb_web_ds_tools$views$code$sql_status_strip(p__39759,duck_err){
var map__39760 = p__39759;
var map__39760__$1 = cljs.core.__destructure_map(map__39760);
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39760__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var row_count = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39760__$1,new cljs.core.Keyword(null,"row-count","row-count",1060167988));
var elapsed_ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39760__$1,new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39760__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var err_msg = (function (){var or__5162__auto__ = error;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return duck_err;
}
})();
if(cljs.core.truth_((function (){var or__5162__auto__ = err_msg;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = loading_QMARK_;
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return (!((row_count == null)));
}
}
})())){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-3 py-1.5 text-xs font-mono border-t shrink-0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(err_msg)?bb_web_ds_tools.theme.text_danger:bb_web_ds_tools.theme.text_secondary)))], null),(cljs.core.truth_(err_msg)?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"role","role",-736691072),"alert"], null):new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),"status",new cljs.core.Keyword(null,"aria-live","aria-live",-467182502),"polite"], null))], 0)),(cljs.core.truth_(err_msg)?err_msg:(cljs.core.truth_(loading_QMARK_)?"Executing SQL on DuckDB-WASM...":(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(row_count)+" rows"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((typeof elapsed_ms === 'number')?(""+" \u00B7 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(elapsed_ms.toFixed((2)))+" ms"):null)))
))], null);
} else {
return null;
}
});
bb_web_ds_tools.views.code.sql_badge_text = (function bb_web_ds_tools$views$code$sql_badge_text(loading_QMARK_,rt_status){
if(cljs.core.truth_(loading_QMARK_)){
return "Running...";
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"initializing","initializing",1479340450),rt_status)){
return "Loading DuckDB...";
} else {
if(((bb_web_ds_tools.runtime.duckdb.ready_QMARK_()) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ready","ready",1086465795),rt_status)))){
return "DuckDB Ready";
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"error","error",-978969032),rt_status)){
return "DuckDB Error";
} else {
return "DuckDB Idle";

}
}
}
}
});
bb_web_ds_tools.views.code.sql_scratch_toolbar = (function bb_web_ds_tools$views$code$sql_scratch_toolbar(sql,loading_QMARK_,rt_status){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center justify-between gap-2 px-3 py-2 border-b shrink-0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2 min-w-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-bold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),"SQL (DuckDB)"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] font-mono px-2 py-0.5 rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"error","error",-978969032),rt_status))?bb_web_ds_tools.theme.text_danger:(cljs.core.truth_((function (){var or__5162__auto__ = loading_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"initializing","initializing",1479340450),rt_status);
}
})())?bb_web_ds_tools.theme.text_accent:bb_web_ds_tools.theme.text_secondary
))))], null),bb_web_ds_tools.views.code.sql_badge_text(loading_QMARK_,rt_status)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1.5 shrink-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),loading_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","run-sql","bb-web-ds-tools.views.code/run-sql",-493418476),sql], null));
})], null),(cljs.core.truth_(loading_QMARK_)?"Running...":"Run SQL")], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.help_button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),bb_web_ds_tools.components.navigation.get_wiki_url(new cljs.core.Keyword(null,"code","code",1586293142)),new cljs.core.Keyword(null,"title","title",636505583),"Help: SQL (DuckDB)",new cljs.core.Keyword(null,"class","class",-2030961996),"!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100 !mb-0"], null)], null)], null)], null);
});
/**
 * Renders the DuckDB-WASM SQL scratchpad editor, toolbar, and status strip.
 */
bb_web_ds_tools.views.code.sql_scratch_panel = (function bb_web_ds_tools$views$code$sql_scratch_panel(){
var sql_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-code","bb-web-ds-tools.views.code/sql-code",695626242)], null));
var status_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489)], null));
var duck_rt_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954)], null));
var mac_os_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","mac-os?","bb-web-ds-tools.views.code/mac-os?",-335036697)], null));
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"sql-scratch-panel",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (_){
if((((!(bb_web_ds_tools.runtime.duckdb.ready_QMARK_()))) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"initializing","initializing",1479340450),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(duck_rt_sub)))))){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","init-duckdb","bb-web-ds-tools.views.code/init-duckdb",124680162)], null));
} else {
return null;
}
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (){
var sql = cljs.core.deref(sql_sub);
var sql_status = cljs.core.deref(status_sub);
var duck_rt = cljs.core.deref(duck_rt_sub);
var mac_os_QMARK_ = cljs.core.deref(mac_os_sub);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-col h-full w-full overflow-hidden "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_page))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.code.sql_scratch_toolbar,sql,cljs.core.boolean$(new cljs.core.Keyword(null,"loading?","loading?",1905707049).cljs$core$IFn$_invoke$arity$1(sql_status)),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(duck_rt)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-h-0 relative overflow-hidden"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.editor.monaco_editor,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"value","value",305978217),(function (){var or__5162__auto__ = sql;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"language","language",-1591107564),"sql",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"SQL (DuckDB) scratchpad editor",new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"rulers","rulers",756731282),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(80)], null),new cljs.core.Keyword(null,"lineNumbers","lineNumbers",1374890941),"off"], null),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__39765_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","set-sql-code","bb-web-ds-tools.views.code/set-sql-code",-1353798760),p1__39765_SHARP_], null));
}),new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840),(function (p1__39766_SHARP_){
return bb_web_ds_tools.components.editor.setup_editor_actions(p1__39766_SHARP_,mac_os_QMARK_,(function (code_to_run){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","run-sql","bb-web-ds-tools.views.code/run-sql",-493418476),code_to_run], null));
}));
})], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.code.sql_status_strip,sql_status,new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(duck_rt)], null)], null);
})], null));
});
bb_web_ds_tools.views.code.runtime_badge = (function bb_web_ds_tools$views$code$runtime_badge(p__39767){
var map__39768 = p__39767;
var map__39768__$1 = cljs.core.__destructure_map(map__39768);
var active_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39768__$1,new cljs.core.Keyword(null,"active-path","active-path",-899675889));
var effective_runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39768__$1,new cljs.core.Keyword(null,"effective-runtime","effective-runtime",556381105));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39768__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var current_spec = bb_web_ds_tools.domain.formats.runtime_spec(effective_runtime);
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1 shrink-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Buffer runtime",new cljs.core.Keyword(null,"title","title",636505583),(function (){var or__5162__auto__ = new cljs.core.Keyword("runtime","label","runtime/label",-874770932).cljs$core$IFn$_invoke$arity$1(current_spec);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "Active buffer runtime";
}
})(),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs py-0.5 px-1.5 min-h-[24px] rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_focus)+" focus-visible:outline focus-visible:outline-2"),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(effective_runtime),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
var rt_kw = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(e.target.value);
return re_frame.core.dispatch((cljs.core.truth_(active_path)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","set-tab-runtime","bb-web-ds-tools.vfs.state/set-tab-runtime",-41941844),active_path,rt_kw], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","set-active-tab","bb-web-ds-tools.views.code/set-active-tab",-1083304053),rt_kw], null)));
})], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$code$runtime_badge_$_iter__39769(s__39770){
return (new cljs.core.LazySeq(null,(function (){
var s__39770__$1 = s__39770;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__39770__$1);
if(temp__5825__auto__){
var s__39770__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__39770__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__39770__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__39772 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__39771 = (0);
while(true){
if((i__39771 < size__5648__auto__)){
var map__39773 = cljs.core._nth(c__5647__auto__,i__39771);
var map__39773__$1 = cljs.core.__destructure_map(map__39773);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39773__$1,new cljs.core.Keyword("runtime","id","runtime/id",1110211164));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39773__$1,new cljs.core.Keyword("runtime","label","runtime/label",-874770932));
var short_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39773__$1,new cljs.core.Keyword("runtime","short-label","runtime/short-label",-914393493));
cljs.core.chunk_append(b__39772,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(id)], null),(function (){var or__5162__auto__ = short_label;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return label;
}
})()], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.name(id)], null)));

var G__39820 = (i__39771 + (1));
i__39771 = G__39820;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__39772),bb_web_ds_tools$views$code$runtime_badge_$_iter__39769(cljs.core.chunk_rest(s__39770__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__39772),null);
}
} else {
var map__39774 = cljs.core.first(s__39770__$2);
var map__39774__$1 = cljs.core.__destructure_map(map__39774);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39774__$1,new cljs.core.Keyword("runtime","id","runtime/id",1110211164));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39774__$1,new cljs.core.Keyword("runtime","label","runtime/label",-874770932));
var short_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39774__$1,new cljs.core.Keyword("runtime","short-label","runtime/short-label",-914393493));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(id)], null),(function (){var or__5162__auto__ = short_label;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return label;
}
})()], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.name(id)], null)),bb_web_ds_tools$views$code$runtime_badge_$_iter__39769(cljs.core.rest(s__39770__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(bb_web_ds_tools.domain.formats.runtimes);
})()], null),(cljs.core.truth_((function (){var and__5160__auto__ = active_path;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"override","override",1422085626),source);
} else {
return and__5160__auto__;
}
})())?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Reset runtime to auto",new cljs.core.Keyword(null,"title","title",636505583),"Reset runtime to auto-detected extension",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] px-1.5 py-0.5 min-h-[24px] rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)+" hover:opacity-90 whitespace-nowrap focus-visible:outline focus-visible:outline-2"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","clear-tab-runtime","bb-web-ds-tools.vfs.state/clear-tab-runtime",-2116918605),active_path], null));
})], null),"override \u21BA"], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] px-1.5 py-0.5 rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted)+" whitespace-nowrap"),new cljs.core.Keyword(null,"title","title",636505583),"Runtime inferred automatically"], null),"auto"], null))], null);
});
bb_web_ds_tools.views.code.vfs_toolbar = (function bb_web_ds_tools$views$code$vfs_toolbar(p__39775){
var map__39776 = p__39775;
var map__39776__$1 = cljs.core.__destructure_map(map__39776);
var active_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39776__$1,new cljs.core.Keyword(null,"active-path","active-path",-899675889));
var rt_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39776__$1,new cljs.core.Keyword(null,"rt-label","rt-label",2092249447));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39776__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var effective_runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39776__$1,new cljs.core.Keyword(null,"effective-runtime","effective-runtime",556381105));
var status_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39776__$1,new cljs.core.Keyword(null,"status-info","status-info",-1481747204));
var content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39776__$1,new cljs.core.Keyword(null,"content","content",15833224));
var async_rt_QMARK_ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.views.code.runtime_ui_specs,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [effective_runtime,new cljs.core.Keyword(null,"async-loading?","async-loading?",1652373075)], null),false);
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 border-b shrink-0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar))], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2 min-w-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"font-mono text-xs font-bold truncate "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)),new cljs.core.Keyword(null,"title","title",636505583),active_path], null),active_path], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] px-1.5 py-0.5 rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" whitespace-nowrap")], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(rt_label)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"override","override",1422085626),source))?" \u00B7 override":null)))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] font-mono px-1.5 py-0.5 rounded whitespace-nowrap inline-flex items-center gap-1.5 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(status_info))?bb_web_ds_tools.theme.text_danger:(cljs.core.truth_(new cljs.core.Keyword(null,"loading?","loading?",1905707049).cljs$core$IFn$_invoke$arity$1(status_info))?bb_web_ds_tools.theme.text_accent:bb_web_ds_tools.theme.text_muted
))))], null),(cljs.core.truth_((function (){var and__5160__auto__ = new cljs.core.Keyword(null,"loading?","loading?",1905707049).cljs$core$IFn$_invoke$arity$1(status_info);
if(cljs.core.truth_(and__5160__auto__)){
return async_rt_QMARK_;
} else {
return and__5160__auto__;
}
})())?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"progress","progress",244323547),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Loading runtime",new cljs.core.Keyword(null,"class","class",-2030961996),"w-12 h-1.5"], null)], null):null),new cljs.core.Keyword(null,"label","label",1718410804).cljs$core$IFn$_invoke$arity$1(status_info)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1.5 shrink-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core.boolean$((function (){var and__5160__auto__ = async_rt_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
return new cljs.core.Keyword(null,"loading?","loading?",1905707049).cljs$core$IFn$_invoke$arity$1(status_info);
} else {
return and__5160__auto__;
}
})()),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return bb_web_ds_tools.views.code.run_vfs_buffer_BANG_.cljs$core$IFn$_invoke$arity$3(effective_runtime,active_path,content);
})], null),bb_web_ds_tools.views.code.runtime_btn_label(effective_runtime)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.help_button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),bb_web_ds_tools.components.navigation.get_wiki_url(new cljs.core.Keyword(null,"code","code",1586293142)),new cljs.core.Keyword(null,"title","title",636505583),"Help: Code File Runner",new cljs.core.Keyword(null,"class","class",-2030961996),"!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100 !mb-0"], null)], null)], null)], null);
});
bb_web_ds_tools.views.code.sync_vfs_runtime_BANG_ = (function bb_web_ds_tools$views$code$sync_vfs_runtime_BANG_(effective_runtime,subs,sci_ready_QMARK_){
bb_web_ds_tools.views.code.ensure_runtime_initialized_BANG_.cljs$core$IFn$_invoke$arity$2(effective_runtime,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"py-ready?","py-ready?",1701643557),cljs.core.deref(new cljs.core.Keyword(null,"py-ready","py-ready",-740149926).cljs$core$IFn$_invoke$arity$1(subs)),new cljs.core.Keyword(null,"py-loading?","py-loading?",-1063633575),cljs.core.deref(new cljs.core.Keyword(null,"py-loading","py-loading",-309254217).cljs$core$IFn$_invoke$arity$1(subs)),new cljs.core.Keyword(null,"r-ready?","r-ready?",-635117957),cljs.core.deref(new cljs.core.Keyword(null,"r-ready","r-ready",1185384490).cljs$core$IFn$_invoke$arity$1(subs)),new cljs.core.Keyword(null,"r-loading?","r-loading?",1286240811),cljs.core.deref(new cljs.core.Keyword(null,"r-loading","r-loading",1874688980).cljs$core$IFn$_invoke$arity$1(subs)),new cljs.core.Keyword(null,"duck-status","duck-status",-2063189536),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"duck-rt","duck-rt",689720545).cljs$core$IFn$_invoke$arity$1(subs)))], null));

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(effective_runtime,new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991))){
var ready = cljs.core.boolean$(cljs.core.deref(bb_web_ds_tools.runtime.sci.sci_worker));
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(sci_ready_QMARK_),ready)){
return cljs.core.reset_BANG_(sci_ready_QMARK_,ready);
} else {
return null;
}
} else {
return null;
}
});
bb_web_ds_tools.views.code.vfs_status_footer = (function bb_web_ds_tools$views$code$vfs_status_footer(effective_runtime,sql_status,duck_rt,r_error){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(effective_runtime,new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.code.sql_status_strip,sql_status,new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(duck_rt)], null);
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(effective_runtime,new cljs.core.Keyword(null,"r-repl","r-repl",-2114415565));
if(and__5160__auto__){
return r_error;
} else {
return and__5160__auto__;
}
})())){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),"alert",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-3 py-1.5 text-xs font-mono border-t shrink-0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_danger))], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(r_error))], null);
} else {
return null;
}
}
});
bb_web_ds_tools.views.code.vfs_file_editor = (function bb_web_ds_tools$views$code$vfs_file_editor(_props){
var subs = new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"py-ready","py-ready",-740149926),re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.pyodide","ready?","bb-web-ds-tools.views.pyodide/ready?",1283113202)], null)),new cljs.core.Keyword(null,"py-loading","py-loading",-309254217),re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.pyodide","loading?","bb-web-ds-tools.views.pyodide/loading?",445355050)], null)),new cljs.core.Keyword(null,"r-ready","r-ready",1185384490),re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.r-repl","ready?","bb-web-ds-tools.views.r-repl/ready?",-1998175386)], null)),new cljs.core.Keyword(null,"r-loading","r-loading",1874688980),re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.r-repl","loading?","bb-web-ds-tools.views.r-repl/loading?",-507319898)], null)),new cljs.core.Keyword(null,"r-error","r-error",1388228056),re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.r-repl","error","bb-web-ds-tools.views.r-repl/error",1431453769)], null)),new cljs.core.Keyword(null,"duck-rt","duck-rt",689720545),re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954)], null)),new cljs.core.Keyword(null,"sql-status","sql-status",-1588806863),re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489)], null))], null);
var sci_ready_QMARK_ = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.boolean$(cljs.core.deref(bb_web_ds_tools.runtime.sci.sci_worker)));
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"vfs-file-editor",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (this$){
return bb_web_ds_tools.views.code.sync_vfs_runtime_BANG_(new cljs.core.Keyword(null,"effective-runtime","effective-runtime",556381105).cljs$core$IFn$_invoke$arity$1(cljs.core.second(reagent.core.argv(this$))),subs,sci_ready_QMARK_);
}),new cljs.core.Keyword(null,"component-did-update","component-did-update",-1468549173),(function (this$,p__39779){
var vec__39780 = p__39779;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39780,(0),null);
var prev_props = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39780,(1),null);
var rt = new cljs.core.Keyword(null,"effective-runtime","effective-runtime",556381105).cljs$core$IFn$_invoke$arity$1(cljs.core.second(reagent.core.argv(this$)));
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"effective-runtime","effective-runtime",556381105).cljs$core$IFn$_invoke$arity$1(prev_props),rt)){
return bb_web_ds_tools.views.code.sync_vfs_runtime_BANG_(rt,subs,sci_ready_QMARK_);
} else {
return null;
}
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (p__39783){
var map__39784 = p__39783;
var map__39784__$1 = cljs.core.__destructure_map(map__39784);
var active_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39784__$1,new cljs.core.Keyword(null,"active-path","active-path",-899675889));
var active_file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39784__$1,new cljs.core.Keyword(null,"active-file","active-file",1544777749));
var effective_runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39784__$1,new cljs.core.Keyword(null,"effective-runtime","effective-runtime",556381105));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39784__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var mac_os_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39784__$1,new cljs.core.Keyword(null,"mac-os?","mac-os?",-1478507137));
var content = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","content","file/content",12680964).cljs$core$IFn$_invoke$arity$1(active_file);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"content","content",15833224).cljs$core$IFn$_invoke$arity$1(active_file);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "";
}
}
})();
var rt_spec = bb_web_ds_tools.domain.formats.runtime_spec(effective_runtime);
var rt_label = (function (){var or__5162__auto__ = new cljs.core.Keyword("runtime","label","runtime/label",-874770932).cljs$core$IFn$_invoke$arity$1(rt_spec);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(effective_runtime);
}
})();
var monaco_lang = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(effective_runtime,new cljs.core.Keyword(null,"editor","editor",-989377770)))?bb_web_ds_tools.domain.formats.monaco_language_from_filename(active_path):(function (){var or__5162__auto__ = new cljs.core.Keyword("runtime","monaco-lang","runtime/monaco-lang",-324594253).cljs$core$IFn$_invoke$arity$1(rt_spec);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.domain.formats.monaco_language_from_filename(active_path);
}
})());
var status_info = bb_web_ds_tools.views.code.runtime_status_info.cljs$core$IFn$_invoke$arity$2(effective_runtime,new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"sci-ready?","sci-ready?",431155562),cljs.core.deref(sci_ready_QMARK_),new cljs.core.Keyword(null,"py-ready?","py-ready?",1701643557),cljs.core.deref(new cljs.core.Keyword(null,"py-ready","py-ready",-740149926).cljs$core$IFn$_invoke$arity$1(subs)),new cljs.core.Keyword(null,"py-loading?","py-loading?",-1063633575),cljs.core.deref(new cljs.core.Keyword(null,"py-loading","py-loading",-309254217).cljs$core$IFn$_invoke$arity$1(subs)),new cljs.core.Keyword(null,"r-ready?","r-ready?",-635117957),cljs.core.deref(new cljs.core.Keyword(null,"r-ready","r-ready",1185384490).cljs$core$IFn$_invoke$arity$1(subs)),new cljs.core.Keyword(null,"r-loading?","r-loading?",1286240811),cljs.core.deref(new cljs.core.Keyword(null,"r-loading","r-loading",1874688980).cljs$core$IFn$_invoke$arity$1(subs)),new cljs.core.Keyword(null,"r-error","r-error",1388228056),cljs.core.deref(new cljs.core.Keyword(null,"r-error","r-error",1388228056).cljs$core$IFn$_invoke$arity$1(subs)),new cljs.core.Keyword(null,"duck-rt","duck-rt",689720545),cljs.core.deref(new cljs.core.Keyword(null,"duck-rt","duck-rt",689720545).cljs$core$IFn$_invoke$arity$1(subs)),new cljs.core.Keyword(null,"sql-status","sql-status",-1588806863),cljs.core.deref(new cljs.core.Keyword(null,"sql-status","sql-status",-1588806863).cljs$core$IFn$_invoke$arity$1(subs))], null));
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-col h-full w-full overflow-hidden "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_page))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.code.vfs_toolbar,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"active-path","active-path",-899675889),active_path,new cljs.core.Keyword(null,"rt-label","rt-label",2092249447),rt_label,new cljs.core.Keyword(null,"source","source",-433931539),source,new cljs.core.Keyword(null,"effective-runtime","effective-runtime",556381105),effective_runtime,new cljs.core.Keyword(null,"status-info","status-info",-1481747204),status_info,new cljs.core.Keyword(null,"content","content",15833224),content], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-h-0 relative overflow-hidden"], null),cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.editor.monaco_editor,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"value","value",305978217),content,new cljs.core.Keyword(null,"language","language",-1591107564),monaco_lang,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = active_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "Workspace file";
}
})())+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(rt_label)+" editor)"),new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"rulers","rulers",756731282),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(80)], null),new cljs.core.Keyword(null,"lineNumbers","lineNumbers",1374890941),"off"], null),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__39777_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","write-file","bb-web-ds-tools.vfs.state/write-file",78632367),active_path,p1__39777_SHARP_], null));
}),new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840),(function (p1__39778_SHARP_){
return bb_web_ds_tools.components.editor.setup_editor_actions(p1__39778_SHARP_,mac_os_QMARK_,(function (c){
return bb_web_ds_tools.views.code.run_vfs_buffer_BANG_.cljs$core$IFn$_invoke$arity$3(effective_runtime,active_path,c);
}));
})], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(active_path)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(effective_runtime)))], null))], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.code.vfs_status_footer,effective_runtime,cljs.core.deref(new cljs.core.Keyword(null,"sql-status","sql-status",-1588806863).cljs$core$IFn$_invoke$arity$1(subs)),cljs.core.deref(new cljs.core.Keyword(null,"duck-rt","duck-rt",689720545).cljs$core$IFn$_invoke$arity$1(subs)),cljs.core.deref(new cljs.core.Keyword(null,"r-error","r-error",1388228056).cljs$core$IFn$_invoke$arity$1(subs))], null)], null);
})], null));
});
bb_web_ds_tools.views.code.track_md_breakpoint = (function bb_web_ds_tools$views$code$track_md_breakpoint(){
var with_let39785 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let39785","with-let39785",701756444));
var temp__5829__auto___39836 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___39836 == null)){
} else {
var c__21670__auto___39837 = temp__5829__auto___39836;
if((with_let39785.generation === c__21670__auto___39837.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let39785.generation = c__21670__auto___39837.ratomGeneration);
}

var init39786 = (with_let39785.length === (0));
var mql = ((((init39786) || (cljs.core.not(with_let39785.hasOwnProperty((0))))))?(with_let39785[(0)] = window.matchMedia("(min-width: 768px)")):(with_let39785[(0)]));
var match = ((((init39786) || (cljs.core.not(with_let39785.hasOwnProperty((1))))))?(with_let39785[(1)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(mql.matches)):(with_let39785[(1)]));
var handler = ((((init39786) || (cljs.core.not(with_let39785.hasOwnProperty((2))))))?(with_let39785[(2)] = (function (e){
return cljs.core.reset_BANG_(match,e.matches);
})):(with_let39785[(2)]));
var _ = ((((init39786) || (cljs.core.not(with_let39785.hasOwnProperty((3))))))?(with_let39785[(3)] = mql.addEventListener("change",handler)):(with_let39785[(3)]));
var res39787 = cljs.core.deref(match);
var destroy__21669__auto___39838 = (function (){
return mql.removeEventListener("change",handler);
});
if(reagent.ratom.reactive_QMARK_()){
if((with_let39785.destroy == null)){
(with_let39785.destroy = destroy__21669__auto___39838);
} else {
}
} else {
destroy__21669__auto___39838();
}

return res39787;
});
/**
 * Renders the Code view with `workspace-shell` and Portal inspector.
 */
bb_web_ds_tools.views.code.panel_render = (function bb_web_ds_tools$views$code$panel_render(){
var active_tab = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","active-tab","bb-web-ds-tools.views.code/active-tab",95275616)], null)));
var editor_settings = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.events.settings","editor-settings","bb-web-ds-tools.events.settings/editor-settings",74758155)], null)));
var mobile_view_mode = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","mobile-view-mode","bb-web-ds-tools.views.code/mobile-view-mode",-1491968158)], null)));
var mac_os_QMARK_ = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","mac-os?","bb-web-ds-tools.views.code/mac-os?",-335036697)], null)));
var active_path = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-tab-path","bb-web-ds-tools.vfs.state/active-tab-path",999099528),new cljs.core.Keyword(null,"code","code",1586293142)], null)));
var active_file = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-tab-file","bb-web-ds-tools.vfs.state/active-tab-file",1313895981),new cljs.core.Keyword(null,"code","code",1586293142)], null)));
var vfs_mode_QMARK_ = (((!((active_path == null)))) && ((!((active_file == null)))));
var fallback_rt = (function (){var or__5162__auto__ = active_tab;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991);
}
})();
var map__39790 = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","resolved-runtime","bb-web-ds-tools.vfs.state/resolved-runtime",1427724431),((vfs_mode_QMARK_)?active_path:null),fallback_rt], null)));
var map__39790__$1 = cljs.core.__destructure_map(map__39790);
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39790__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39790__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var effective_runtime = (function (){var or__5162__auto__ = runtime;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = fallback_rt;
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991);
}
}
})();
var buf_content = ((vfs_mode_QMARK_)?(function (){var or__5162__auto__ = new cljs.core.Keyword("file","content","file/content",12680964).cljs$core$IFn$_invoke$arity$1(active_file);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"content","content",15833224).cljs$core$IFn$_invoke$arity$1(active_file);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "";
}
}
})():bb_web_ds_tools.views.code.current_buffer_content.cljs$core$IFn$_invoke$arity$2(fallback_rt,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"repl-instances","repl-instances",644113363),cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.repl","instances","bb-web-ds-tools.views.repl/instances",-1476688547)], null))),new cljs.core.Keyword(null,"py-code","py-code",-666672833),cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.pyodide","code","bb-web-ds-tools.views.pyodide/code",-1315684971)], null))),new cljs.core.Keyword(null,"r-code","r-code",875146513),cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.r-repl","code","bb-web-ds-tools.views.r-repl/code",-302987231)], null))),new cljs.core.Keyword(null,"sql-code","sql-code",1835941738),cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-code","bb-web-ds-tools.views.code/sql-code",695626242)], null))),new cljs.core.Keyword(null,"editor-code","editor-code",-1126918772),cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","code","bb-web-ds-tools.core/code",-403485604)], null)))], null)));
var default_save_path = bb_web_ds_tools.domain.formats.default_file_path.cljs$core$IFn$_invoke$arity$2(effective_runtime,((vfs_mode_QMARK_)?bb_web_ds_tools.vfs.core.file_name(active_path):"scratch"));
var is_md_QMARK_ = bb_web_ds_tools.views.code.track_md_breakpoint();
var tabs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p__39791){
var map__39792 = p__39791;
var map__39792__$1 = cljs.core.__destructure_map(map__39792);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39792__$1,new cljs.core.Keyword("runtime","id","runtime/id",1110211164));
var short_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39792__$1,new cljs.core.Keyword("runtime","short-label","runtime/short-label",-914393493));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),id,new cljs.core.Keyword(null,"label","label",1718410804),short_label], null);
}),bb_web_ds_tools.domain.formats.runtimes);
var tabs_component = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.nav_tabs,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"tabs","tabs",-779855354),tabs,new cljs.core.Keyword(null,"active-tab-id","active-tab-id",1961631694),effective_runtime,new cljs.core.Keyword(null,"class","class",-2030961996),"border-b-0 bg-transparent px-0 text-xs",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (rt_id){
return re_frame.core.dispatch(((vfs_mode_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","set-tab-runtime","bb-web-ds-tools.vfs.state/set-tab-runtime",-41941844),active_path,rt_id], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","set-active-tab","bb-web-ds-tools.views.code/set-active-tab",-1083304053),rt_id], null)));
})], null)], null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_col,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"h-full w-full overflow-hidden"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.navigation.portal_to_top_bar,tabs_component], null),(cljs.core.truth_(is_md_QMARK_)?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.code.mobile_view_toggle,mobile_view_mode,(function (p1__39788_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","set-mobile-view-mode","bb-web-ds-tools.views.code/set-mobile-view-mode",192678378),p1__39788_SHARP_], null));
})], null)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-col md:flex-row flex-1 min-h-0 h-full w-full overflow-hidden"], null),(cljs.core.truth_((function (){var or__5162__auto__ = is_md_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mobile_view_mode,new cljs.core.Keyword(null,"editor","editor",-989377770));
}
})())?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"h-full md:h-full flex flex-col overflow-hidden border-r flex-shrink-0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)),new cljs.core.Keyword(null,"style","style",-496642736),(cljs.core.truth_(is_md_QMARK_)?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"width","width",-384071477),new cljs.core.Keyword(null,"width","width",-384071477).cljs$core$IFn$_invoke$arity$1(editor_settings)], null):null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.workspace_shell.workspace_shell,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"view-key","view-key",1465449844),new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.Keyword(null,"scratch-label","scratch-label",-1440786141),"Scratch",new cljs.core.Keyword(null,"runtime-badge","runtime-badge",1735257900),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.code.runtime_badge,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"active-path","active-path",-899675889),((vfs_mode_QMARK_)?active_path:null),new cljs.core.Keyword(null,"effective-runtime","effective-runtime",556381105),effective_runtime,new cljs.core.Keyword(null,"source","source",-433931539),source], null)], null),new cljs.core.Keyword(null,"default-save-path","default-save-path",1065152302),default_save_path,new cljs.core.Keyword(null,"on-save-as-file","on-save-as-file",-986079829),(function (p1__39789_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","create-file-from-buffer","bb-web-ds-tools.vfs.state/create-file-from-buffer",-1740371394),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"path","path",-188191168),p1__39789_SHARP_,new cljs.core.Keyword(null,"content","content",15833224),buf_content,new cljs.core.Keyword(null,"view-key","view-key",1465449844),new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.Keyword(null,"runtime","runtime",-1331573996),effective_runtime], null)], null));
})], null),((vfs_mode_QMARK_)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.code.vfs_file_editor,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"active-path","active-path",-899675889),active_path,new cljs.core.Keyword(null,"active-file","active-file",1544777749),active_file,new cljs.core.Keyword(null,"effective-runtime","effective-runtime",556381105),effective_runtime,new cljs.core.Keyword(null,"source","source",-433931539),source,new cljs.core.Keyword(null,"mac-os?","mac-os?",-1478507137),mac_os_QMARK_], null)], null):cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.code.scratch_panel,fallback_rt,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"header-content","header-content",-2015916786),tabs_component], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),fallback_rt], null)))], null)], null):null),(cljs.core.truth_((function (){var or__5162__auto__ = is_md_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mobile_view_mode,new cljs.core.Keyword(null,"portal","portal",2002989957));
}
})())?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"h-full md:h-full flex-grow min-w-0 overflow-auto"], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.portal.portal_frame], null)], null):null)], null)], null);
});
/**
 * Main component for the Code view. Initializes state on mount.
 */
bb_web_ds_tools.views.code.panel = (function bb_web_ds_tools$views$code$panel(){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.create_panel,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"code-panel",new cljs.core.Keyword(null,"init-event","init-event",-2064696416),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","initialize","bb-web-ds-tools.views.code/initialize",1752373785)], null),new cljs.core.Keyword(null,"render-fn","render-fn",398796518),bb_web_ds_tools.views.code.panel_render], null)], null);
});

//# sourceMappingURL=bb_web_ds_tools.views.code.js.map
