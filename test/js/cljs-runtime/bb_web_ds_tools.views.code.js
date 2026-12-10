import "./cljs_env.js";
import "./cljs.core.js";
import "./reagent.core.js";
import "./re_frame.core.js";
import "./clojure.edn.js";
import "./clojure.string.js";
import "./goog.object.object.js";
import "./shadow.js.shim.module$monaco_editor$esm$vs$basic_languages$sql$sql_contribution.js";
import "./bb_web_ds_tools.components.common.js";
import "./bb_web_ds_tools.components.editor.js";
import "./bb_web_ds_tools.components.layout.js";
import "./bb_web_ds_tools.components.navigation.js";
import "./bb_web_ds_tools.components.workspace_shell.js";
import "./bb_web_ds_tools.domain.formats.js";
import "./bb_web_ds_tools.portal.js";
import "./bb_web_ds_tools.runtime.duckdb.js";
import "./bb_web_ds_tools.runtime.sci.js";
import "./bb_web_ds_tools.theme.js";
import "./bb_web_ds_tools.vfs.core.js";
import "./bb_web_ds_tools.vfs.state.js";
import "./bb_web_ds_tools.views.pyodide.js";
import "./bb_web_ds_tools.views.repl.js";
import "./bb_web_ds_tools.views.editor.js";
import "./bb_web_ds_tools.views.r_repl.js";
import "./bb_web_ds_tools.events.settings.js";
goog.provide('bb_web_ds_tools.views.code');
goog.scope(function(){
  bb_web_ds_tools.views.code.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * Default SQL query loaded into the DuckDB SQL scratchpad.
 */
bb_web_ds_tools.views.code.default_sql_code = "SELECT 1 AS ok, version() AS duckdb_version;";
/**
 * Default execution status map for the DuckDB SQL runner.
 */
bb_web_ds_tools.views.code.default_sql_status = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"row-count","row-count",1060167988),null,new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null);
/**
 * Extracts a human-readable string from an error object or string.
 */
bb_web_ds_tools.views.code.error_message = (function bb_web_ds_tools$views$code$error_message(err){
if((err == null)){
return "Unknown DuckDB error";
} else {
if(typeof err === 'string'){
return err;
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.object_QMARK_(err);
if(and__5160__auto__){
return bb_web_ds_tools.views.code.goog$module$goog$object.get(err,"message");
} else {
return and__5160__auto__;
}
})())){
return bb_web_ds_tools.views.code.goog$module$goog$object.get(err,"message");
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err));

}
}
}
});
/**
 * Parses `text` using extension hints (`.json`, `.edn`) or JSON/EDN detection
 * when inspecting plain editor buffers in Portal, falling back to the raw string.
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
try{return cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(JSON.parse(s),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
}catch (e62149){var _ = e62149;
return s;
}} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,new cljs.core.Keyword(null,"edn","edn",1317840885))){
try{return clojure.edn.read_string.cljs$core$IFn$_invoke$arity$1(s);
}catch (e62150){var _ = e62150;
return s;
}} else {
var trimmed = clojure.string.triml(s);
if(((clojure.string.starts_with_QMARK_(trimmed,"{")) || (((clojure.string.starts_with_QMARK_(trimmed,"[")) || (((clojure.string.starts_with_QMARK_(trimmed,"(")) || (clojure.string.starts_with_QMARK_(trimmed,"#{")))))))){
try{return cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(JSON.parse(s),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
}catch (e62151){var _ = e62151;
try{return clojure.edn.read_string.cljs$core$IFn$_invoke$arity$1(s);
}catch (e62152){var ___$1 = e62152;
return s;
}}} else {
return s;
}

}
}
}
});
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","initialize","bb-web-ds-tools.views.code/initialize",1752373785),(function (db,_){
var G__62154 = db;
var G__62154__$1 = (((new cljs.core.Keyword("bb-web-ds-tools.views.code","active-tab","bb-web-ds-tools.views.code/active-tab",95275616).cljs$core$IFn$_invoke$arity$1(db) == null))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__62154,new cljs.core.Keyword("bb-web-ds-tools.views.code","active-tab","bb-web-ds-tools.views.code/active-tab",95275616),new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991)):G__62154);
var G__62154__$2 = (((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"code","code",1586293142)], null)) == null))?cljs.core.assoc_in(G__62154__$1,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"code","code",1586293142)], null),bb_web_ds_tools.views.code.default_sql_code):G__62154__$1);
var G__62154__$3 = (((new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489).cljs$core$IFn$_invoke$arity$1(db) == null))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__62154__$2,new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489),bb_web_ds_tools.views.code.default_sql_status):G__62154__$2);
if((new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954).cljs$core$IFn$_invoke$arity$1(db) == null)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__62154__$3,new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),((bb_web_ds_tools.runtime.duckdb.ready_QMARK_())?new cljs.core.Keyword(null,"ready","ready",1086465795):new cljs.core.Keyword(null,"idle","idle",-2007156861)),new cljs.core.Keyword(null,"error","error",-978969032),null], null));
} else {
return G__62154__$3;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","set-active-tab","bb-web-ds-tools.views.code/set-active-tab",-1083304053),(function (db,p__62156){
var vec__62166 = p__62156;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62166,(0),null);
var tab = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62166,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","active-tab","bb-web-ds-tools.views.code/active-tab",95275616),tab);
}));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.code","active-tab","bb-web-ds-tools.views.code/active-tab",95275616),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","active-tab","bb-web-ds-tools.views.code/active-tab",95275616),new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991));
})], 0));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","set-mobile-view-mode","bb-web-ds-tools.views.code/set-mobile-view-mode",192678378),(function (db,p__62172){
var vec__62173 = p__62172;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62173,(0),null);
var mode = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62173,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","mobile-view-mode","bb-web-ds-tools.views.code/mobile-view-mode",-1491968158),mode);
}));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.code","mobile-view-mode","bb-web-ds-tools.views.code/mobile-view-mode",-1491968158),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","mobile-view-mode","bb-web-ds-tools.views.code/mobile-view-mode",-1491968158),new cljs.core.Keyword(null,"editor","editor",-989377770));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.code","mac-os?","bb-web-ds-tools.views.code/mac-os?",-335036697),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.boolean$(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"platform","platform",-1086422114),new cljs.core.Keyword(null,"mac-os?","mac-os?",-1478507137)], null)));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-code","bb-web-ds-tools.views.code/sql-code",695626242),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"code","code",1586293142)], null),bb_web_ds_tools.views.code.default_sql_code);
})], 0));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","set-sql-code","bb-web-ds-tools.views.code/set-sql-code",-1353798760),(function (db,p__62179){
var vec__62180 = p__62179;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62180,(0),null);
var sql = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62180,(1),null);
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
return bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0().then((function (___$1){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-init-success","bb-web-ds-tools.views.code/duckdb-init-success",590814863)], null));
})).catch((function (err){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-init-error","bb-web-ds-tools.views.code/duckdb-init-error",569244608),bb_web_ds_tools.views.code.error_message(err)], null));
}));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","init-duckdb","bb-web-ds-tools.views.code/init-duckdb",124680162),(function (p__62202,_){
var map__62203 = p__62202;
var map__62203__$1 = cljs.core.__destructure_map(map__62203);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62203__$1,new cljs.core.Keyword(null,"db","db",993250759));
var status = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954),new cljs.core.Keyword(null,"status","status",-1997798413)], null));
if(bb_web_ds_tools.runtime.duckdb.ready_QMARK_()){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"error","error",-978969032),null], null))], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(status,new cljs.core.Keyword(null,"initializing","initializing",1479340450))){
return cljs.core.PersistentArrayMap.EMPTY;
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"initializing","initializing",1479340450),new cljs.core.Keyword(null,"error","error",-978969032),null], null)),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","init-duckdb-fx","bb-web-ds-tools.views.code/init-duckdb-fx",-878888588)], null)], null)], null);

}
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-init-success","bb-web-ds-tools.views.code/duckdb-init-success",590814863),(function (db,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"error","error",-978969032),null], null));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-init-error","bb-web-ds-tools.views.code/duckdb-init-error",569244608),(function (db,p__62216){
var vec__62217 = p__62216;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62217,(0),null);
var msg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62217,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032),msg], null));
}));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.code","run-sql-fx","bb-web-ds-tools.views.code/run-sql-fx",1907412037),(function (p__62222){
var map__62226 = p__62222;
var map__62226__$1 = cljs.core.__destructure_map(map__62226);
var sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62226__$1,new cljs.core.Keyword(null,"sql","sql",1251448786));
var datasets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62226__$1,new cljs.core.Keyword(null,"datasets","datasets",1896364419));
return bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0().then((function (_){
if(cljs.core.seq(datasets)){
var registered = bb_web_ds_tools.runtime.duckdb.registered_tables();
var unsynced = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$1((function (p__62232){
var vec__62234 = p__62232;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62234,(0),null);
var ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62234,(1),null);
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
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-success","bb-web-ds-tools.views.code/sql-success",262822025),sql,res], null));
})).catch((function (err){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-error","bb-web-ds-tools.views.code/sql-error",-440296261),bb_web_ds_tools.views.code.error_message(err)], null));
}));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","run-sql","bb-web-ds-tools.views.code/run-sql",-493418476),(function (p__62254,p__62255){
var map__62256 = p__62254;
var map__62256__$1 = cljs.core.__destructure_map(map__62256);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62256__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__62257 = p__62255;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62257,(0),null);
var sql = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62257,(1),null);
var query_sql = (function (){var or__5162__auto__ = sql;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"code","code",1586293142)], null),bb_web_ds_tools.views.code.default_sql_code);
}
})();
if(clojure.string.blank_QMARK_(query_sql)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"row-count","row-count",1060167988),null,new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978),null,new cljs.core.Keyword(null,"error","error",-978969032),"Enter a SQL query to execute."], null))], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),(function (){var G__62265 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"row-count","row-count",1060167988),null,new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null));
if((!(bb_web_ds_tools.runtime.duckdb.ready_QMARK_()))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__62265,new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"initializing","initializing",1479340450),new cljs.core.Keyword(null,"error","error",-978969032),null], null));
} else {
return G__62265;
}
})(),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","run-sql-fx","bb-web-ds-tools.views.code/run-sql-fx",1907412037),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"sql","sql",1251448786),query_sql,new cljs.core.Keyword(null,"datasets","datasets",1896364419),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null))], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-success","bb-web-ds-tools.views.code/sql-success",262822025),(function (p__62270,p__62271){
var map__62272 = p__62270;
var map__62272__$1 = cljs.core.__destructure_map(map__62272);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62272__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__62273 = p__62271;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62273,(0),null);
var sql = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62273,(1),null);
var res = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62273,(2),null);
var rows = cljs.core.vec((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"rows","rows",850049680).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})());
var row_count = new cljs.core.Keyword(null,"row-count","row-count",1060167988).cljs$core$IFn$_invoke$arity$2(res,cljs.core.count(rows));
var elapsed = new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978).cljs$core$IFn$_invoke$arity$1(res);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"error","error",-978969032),null], null)),new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"row-count","row-count",1060167988),row_count,new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978),elapsed,new cljs.core.Keyword(null,"error","error",-978969032),null], null)),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),sql,new cljs.core.Keyword("portal.viewer","code","portal.viewer/code",-1645894814)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),rows,new cljs.core.Keyword("portal.viewer","table","portal.viewer/table",-566304232)], null)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-error","bb-web-ds-tools.views.code/sql-error",-440296261),(function (p__62282,p__62283){
var map__62284 = p__62282;
var map__62284__$1 = cljs.core.__destructure_map(map__62284);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62284__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__62287 = p__62283;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62287,(0),null);
var msg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62287,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"row-count","row-count",1060167988),null,new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978),null,new cljs.core.Keyword(null,"error","error",-978969032),msg], null)),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"text","text",-1790561697),msg], null)], null)], null)], null)], null);
}));
/**
 * Renders the mobile Editor/Portal toggle strip.
 */
bb_web_ds_tools.views.code.mobile_view_toggle = (function bb_web_ds_tools$views$code$mobile_view_toggle(mode,set_mode_fn){
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fieldset","fieldset",-1949770816),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-row space-x-4 p-2 md:hidden justify-center border-b "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"legend","legend",-1027192245),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"sr-only"], null),"View mode"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"mobile-view-mode-editor",new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center space-x-2 cursor-pointer"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),"mobile-view-mode-editor",new cljs.core.Keyword(null,"type","type",1174270348),"radio",new cljs.core.Keyword(null,"name","name",1843675177),"mobile-view-mode",new cljs.core.Keyword(null,"checked","checked",-50955819),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"editor","editor",-989377770)),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (){
return (set_mode_fn.cljs$core$IFn$_invoke$arity$1 ? set_mode_fn.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"editor","editor",-989377770)) : set_mode_fn.call(null,new cljs.core.Keyword(null,"editor","editor",-989377770)));
}),new cljs.core.Keyword(null,"class","class",-2030961996),"form-radio text-blue-600"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),"Editor"], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"mobile-view-mode-portal",new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center space-x-2 cursor-pointer"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),"mobile-view-mode-portal",new cljs.core.Keyword(null,"type","type",1174270348),"radio",new cljs.core.Keyword(null,"name","name",1843675177),"mobile-view-mode",new cljs.core.Keyword(null,"checked","checked",-50955819),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"portal","portal",2002989957)),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (){
return (set_mode_fn.cljs$core$IFn$_invoke$arity$1 ? set_mode_fn.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"portal","portal",2002989957)) : set_mode_fn.call(null,new cljs.core.Keyword(null,"portal","portal",2002989957)));
}),new cljs.core.Keyword(null,"class","class",-2030961996),"form-radio text-blue-600"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),"Portal"], null)], null)], null);
});
/**
 * Renders the compact DuckDB execution status/error strip.
 */
bb_web_ds_tools.views.code.sql_status_strip = (function bb_web_ds_tools$views$code$sql_status_strip(p__62297,duck_err){
var map__62298 = p__62297;
var map__62298__$1 = cljs.core.__destructure_map(map__62298);
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62298__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var row_count = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62298__$1,new cljs.core.Keyword(null,"row-count","row-count",1060167988));
var elapsed_ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62298__$1,new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62298__$1,new cljs.core.Keyword(null,"error","error",-978969032));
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
var loading_QMARK_ = cljs.core.boolean$(new cljs.core.Keyword(null,"loading?","loading?",1905707049).cljs$core$IFn$_invoke$arity$1(sql_status));
var rt_status = new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(duck_rt);
var badge_text = ((loading_QMARK_)?"Running...":((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"initializing","initializing",1479340450),rt_status))?"Loading DuckDB...":((((bb_web_ds_tools.runtime.duckdb.ready_QMARK_()) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ready","ready",1086465795),rt_status))))?"DuckDB Ready":((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"error","error",-978969032),rt_status))?"DuckDB Error":"DuckDB Idle"
))));
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-col h-full w-full overflow-hidden "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_page))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center justify-between gap-2 px-3 py-2 border-b shrink-0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2 min-w-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-bold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),"SQL (DuckDB)"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] font-mono px-2 py-0.5 rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"error","error",-978969032),rt_status))?bb_web_ds_tools.theme.text_danger:((((loading_QMARK_) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"initializing","initializing",1479340450),rt_status))))?bb_web_ds_tools.theme.text_accent:bb_web_ds_tools.theme.text_secondary
))))], null),badge_text], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1.5 shrink-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),loading_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","run-sql","bb-web-ds-tools.views.code/run-sql",-493418476),sql], null));
})], null),((loading_QMARK_)?"Running...":"Run SQL")], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.help_button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),bb_web_ds_tools.components.navigation.get_wiki_url(new cljs.core.Keyword(null,"code","code",1586293142)),new cljs.core.Keyword(null,"title","title",636505583),"Help: SQL (DuckDB)",new cljs.core.Keyword(null,"class","class",-2030961996),"!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100 !mb-0"], null)], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-h-0 relative overflow-hidden"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.editor.monaco_editor,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"value","value",305978217),(function (){var or__5162__auto__ = sql;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"language","language",-1591107564),"sql",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"SQL (DuckDB) scratchpad editor",new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"rulers","rulers",756731282),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(80)], null),new cljs.core.Keyword(null,"lineNumbers","lineNumbers",1374890941),"off"], null),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__62307_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","set-sql-code","bb-web-ds-tools.views.code/set-sql-code",-1353798760),p1__62307_SHARP_], null));
}),new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840),(function (p1__62308_SHARP_){
return bb_web_ds_tools.components.editor.setup_editor_actions(p1__62308_SHARP_,mac_os_QMARK_,(function (code_to_run){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","run-sql","bb-web-ds-tools.views.code/run-sql",-493418476),code_to_run], null));
}));
})], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.code.sql_status_strip,sql_status,new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(duck_rt)], null)], null);
})], null));
});
/**
 * Renders the inline `<select aria-label="Buffer runtime">` and auto/override reset control.
 */
bb_web_ds_tools.views.code.runtime_badge = (function bb_web_ds_tools$views$code$runtime_badge(p__62332){
var map__62333 = p__62332;
var map__62333__$1 = cljs.core.__destructure_map(map__62333);
var active_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62333__$1,new cljs.core.Keyword(null,"active-path","active-path",-899675889));
var effective_runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62333__$1,new cljs.core.Keyword(null,"effective-runtime","effective-runtime",556381105));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62333__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var current_spec = bb_web_ds_tools.domain.formats.runtime_spec(effective_runtime);
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1 shrink-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Buffer runtime",new cljs.core.Keyword(null,"title","title",636505583),(function (){var or__5162__auto__ = new cljs.core.Keyword("runtime","label","runtime/label",-874770932).cljs$core$IFn$_invoke$arity$1(current_spec);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "Active buffer runtime";
}
})(),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs py-0.5 px-1.5 min-h-[24px] rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_focus)+" focus-visible:outline focus-visible:outline-2"),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(effective_runtime),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
var rt_kw = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(e.target.value);
if(cljs.core.truth_(active_path)){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","set-tab-runtime","bb-web-ds-tools.vfs.state/set-tab-runtime",-41941844),active_path,rt_kw], null));
} else {
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","set-active-tab","bb-web-ds-tools.views.code/set-active-tab",-1083304053),rt_kw], null));
}
})], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$code$runtime_badge_$_iter__62336(s__62337){
return (new cljs.core.LazySeq(null,(function (){
var s__62337__$1 = s__62337;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__62337__$1);
if(temp__5825__auto__){
var s__62337__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__62337__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__62337__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__62339 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__62338 = (0);
while(true){
if((i__62338 < size__5648__auto__)){
var map__62342 = cljs.core._nth(c__5647__auto__,i__62338);
var map__62342__$1 = cljs.core.__destructure_map(map__62342);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62342__$1,new cljs.core.Keyword("runtime","id","runtime/id",1110211164));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62342__$1,new cljs.core.Keyword("runtime","label","runtime/label",-874770932));
var short_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62342__$1,new cljs.core.Keyword("runtime","short-label","runtime/short-label",-914393493));
cljs.core.chunk_append(b__62339,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(id)], null),(function (){var or__5162__auto__ = short_label;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return label;
}
})()], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.name(id)], null)));

var G__62495 = (i__62338 + (1));
i__62338 = G__62495;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__62339),bb_web_ds_tools$views$code$runtime_badge_$_iter__62336(cljs.core.chunk_rest(s__62337__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__62339),null);
}
} else {
var map__62344 = cljs.core.first(s__62337__$2);
var map__62344__$1 = cljs.core.__destructure_map(map__62344);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62344__$1,new cljs.core.Keyword("runtime","id","runtime/id",1110211164));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62344__$1,new cljs.core.Keyword("runtime","label","runtime/label",-874770932));
var short_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62344__$1,new cljs.core.Keyword("runtime","short-label","runtime/short-label",-914393493));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(id)], null),(function (){var or__5162__auto__ = short_label;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return label;
}
})()], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.name(id)], null)),bb_web_ds_tools$views$code$runtime_badge_$_iter__62336(cljs.core.rest(s__62337__$2)));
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
/**
 * Lazily initializes `runtime-id` in the background without leaving the VFS buffer.
 */
bb_web_ds_tools.views.code.ensure_runtime_initialized_BANG_ = (function bb_web_ds_tools$views$code$ensure_runtime_initialized_BANG_(runtime_id,p__62349){
var map__62350 = p__62349;
var map__62350__$1 = cljs.core.__destructure_map(map__62350);
var py_ready_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62350__$1,new cljs.core.Keyword(null,"py-ready?","py-ready?",1701643557));
var py_loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62350__$1,new cljs.core.Keyword(null,"py-loading?","py-loading?",-1063633575));
var r_ready_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62350__$1,new cljs.core.Keyword(null,"r-ready?","r-ready?",-635117957));
var r_loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62350__$1,new cljs.core.Keyword(null,"r-loading?","r-loading?",1286240811));
var duck_status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62350__$1,new cljs.core.Keyword(null,"duck-status","duck-status",-2063189536));
var G__62351 = runtime_id;
var G__62351__$1 = (((G__62351 instanceof cljs.core.Keyword))?G__62351.fqn:null);
switch (G__62351__$1) {
case "clojure-repl":
return bb_web_ds_tools.runtime.sci.init_BANG_.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.repl.on_worker_message], 0));

break;
case "pyodide":
if(((cljs.core.not(py_ready_QMARK_)) && (cljs.core.not(py_loading_QMARK_)))){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.pyodide","initialize","bb-web-ds-tools.views.pyodide/initialize",-110047080)], null));
} else {
return null;
}

break;
case "r-repl":
if(((cljs.core.not(r_ready_QMARK_)) && (cljs.core.not(r_loading_QMARK_)))){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.r-repl","initialize","bb-web-ds-tools.views.r-repl/initialize",-1256766244)], null));
} else {
return null;
}

break;
case "duckdb":
if((((!(bb_web_ds_tools.runtime.duckdb.ready_QMARK_()))) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"initializing","initializing",1479340450),duck_status)))){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","init-duckdb","bb-web-ds-tools.views.code/init-duckdb",124680162)], null));
} else {
return null;
}

break;
default:
return null;

}
});
/**
 * Returns `{:label string :loading? boolean :error string/nil}` for `effective-runtime`.
 */
bb_web_ds_tools.views.code.runtime_status_info = (function bb_web_ds_tools$views$code$runtime_status_info(effective_runtime,p__62356){
var map__62357 = p__62356;
var map__62357__$1 = cljs.core.__destructure_map(map__62357);
var sci_ready_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62357__$1,new cljs.core.Keyword(null,"sci-ready?","sci-ready?",431155562));
var py_ready_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62357__$1,new cljs.core.Keyword(null,"py-ready?","py-ready?",1701643557));
var py_loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62357__$1,new cljs.core.Keyword(null,"py-loading?","py-loading?",-1063633575));
var r_ready_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62357__$1,new cljs.core.Keyword(null,"r-ready?","r-ready?",-635117957));
var r_loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62357__$1,new cljs.core.Keyword(null,"r-loading?","r-loading?",1286240811));
var r_error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62357__$1,new cljs.core.Keyword(null,"r-error","r-error",1388228056));
var duck_rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62357__$1,new cljs.core.Keyword(null,"duck-rt","duck-rt",689720545));
var sql_status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62357__$1,new cljs.core.Keyword(null,"sql-status","sql-status",-1588806863));
var G__62358 = effective_runtime;
var G__62358__$1 = (((G__62358 instanceof cljs.core.Keyword))?G__62358.fqn:null);
switch (G__62358__$1) {
case "clojure-repl":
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

break;
case "pyodide":
if(cljs.core.truth_(py_ready_QMARK_)){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Ready",new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], null);
} else {
if(cljs.core.truth_(py_loading_QMARK_)){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Loading...",new cljs.core.Keyword(null,"loading?","loading?",1905707049),true], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Idle",new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], null);

}
}

break;
case "r-repl":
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

break;
case "duckdb":
var rt_status = new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(duck_rt);
var rt_err = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(duck_rt);
var sql_err = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(sql_status);
if(cljs.core.truth_(new cljs.core.Keyword(null,"loading?","loading?",1905707049).cljs$core$IFn$_invoke$arity$1(sql_status))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Loading...",new cljs.core.Keyword(null,"loading?","loading?",1905707049),true], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"initializing","initializing",1479340450),rt_status)){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Loading...",new cljs.core.Keyword(null,"loading?","loading?",1905707049),true], null);
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = sql_err;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return rt_err;
}
})())){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),((((bb_web_ds_tools.runtime.duckdb.ready_QMARK_()) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ready","ready",1086465795),rt_status))))?"Ready":"Error"),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),(function (){var or__5162__auto__ = sql_err;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return rt_err;
}
})()], null);
} else {
if(((bb_web_ds_tools.runtime.duckdb.ready_QMARK_()) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ready","ready",1086465795),rt_status)))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Ready",new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Idle",new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], null);

}
}
}
}

break;
case "editor":
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Ready",new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], null);

break;
default:
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"Ready",new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], null);

}
});
/**
 * Executes `content` using `effective-runtime` for the open VFS file `active-path`.
 */
bb_web_ds_tools.views.code.run_vfs_buffer_BANG_ = (function bb_web_ds_tools$views$code$run_vfs_buffer_BANG_(effective_runtime,active_path,content){
var G__62360 = effective_runtime;
var G__62360__$1 = (((G__62360 instanceof cljs.core.Keyword))?G__62360.fqn:null);
switch (G__62360__$1) {
case "clojure-repl":
bb_web_ds_tools.runtime.sci.init_BANG_.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.repl.on_worker_message], 0));

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.repl","eval-code","bb-web-ds-tools.views.repl/eval-code",1526213909),(function (){var or__5162__auto__ = active_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"vfs","vfs",-1881234018);
}
})(),content], null));

break;
case "pyodide":
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.pyodide","run-code","bb-web-ds-tools.views.pyodide/run-code",-897547225),content], null));

break;
case "r-repl":
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.r-repl","run-code","bb-web-ds-tools.views.r-repl/run-code",-1991503277),content], null));

break;
case "duckdb":
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","run-sql","bb-web-ds-tools.views.code/run-sql",-493418476),content], null));

break;
case "editor":
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),bb_web_ds_tools.views.code.parse_inspect_value(active_path,content)], null));

break;
default:
return null;

}
});
/**
 * Renders the live VFS file editor, execution toolbar, and lazy runtime init.
 */
bb_web_ds_tools.views.code.vfs_file_editor = (function bb_web_ds_tools$views$code$vfs_file_editor(_props){
var py_ready_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.pyodide","ready?","bb-web-ds-tools.views.pyodide/ready?",1283113202)], null));
var py_loading_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.pyodide","loading?","bb-web-ds-tools.views.pyodide/loading?",445355050)], null));
var r_ready_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.r-repl","ready?","bb-web-ds-tools.views.r-repl/ready?",-1998175386)], null));
var r_loading_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.r-repl","loading?","bb-web-ds-tools.views.r-repl/loading?",-507319898)], null));
var r_error_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.r-repl","error","bb-web-ds-tools.views.r-repl/error",1431453769)], null));
var duck_rt_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","duckdb-runtime","bb-web-ds-tools.views.code/duckdb-runtime",-2006034954)], null));
var sql_status_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-status","bb-web-ds-tools.views.code/sql-status",1700066489)], null));
var sci_ready_QMARK_ = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.boolean$(cljs.core.deref(bb_web_ds_tools.runtime.sci.sci_worker)));
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"vfs-file-editor",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (this$){
var map__62387 = cljs.core.second(reagent.core.argv(this$));
var map__62387__$1 = cljs.core.__destructure_map(map__62387);
var effective_runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62387__$1,new cljs.core.Keyword(null,"effective-runtime","effective-runtime",556381105));
bb_web_ds_tools.views.code.ensure_runtime_initialized_BANG_(effective_runtime,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"py-ready?","py-ready?",1701643557),cljs.core.deref(py_ready_sub),new cljs.core.Keyword(null,"py-loading?","py-loading?",-1063633575),cljs.core.deref(py_loading_sub),new cljs.core.Keyword(null,"r-ready?","r-ready?",-635117957),cljs.core.deref(r_ready_sub),new cljs.core.Keyword(null,"r-loading?","r-loading?",1286240811),cljs.core.deref(r_loading_sub),new cljs.core.Keyword(null,"duck-status","duck-status",-2063189536),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(duck_rt_sub))], null));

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
}),new cljs.core.Keyword(null,"component-did-update","component-did-update",-1468549173),(function (this$,p__62403){
var vec__62404 = p__62403;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62404,(0),null);
var prev_props = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62404,(1),null);
var map__62407 = cljs.core.second(reagent.core.argv(this$));
var map__62407__$1 = cljs.core.__destructure_map(map__62407);
var effective_runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62407__$1,new cljs.core.Keyword(null,"effective-runtime","effective-runtime",556381105));
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"effective-runtime","effective-runtime",556381105).cljs$core$IFn$_invoke$arity$1(prev_props),effective_runtime)){
bb_web_ds_tools.views.code.ensure_runtime_initialized_BANG_(effective_runtime,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"py-ready?","py-ready?",1701643557),cljs.core.deref(py_ready_sub),new cljs.core.Keyword(null,"py-loading?","py-loading?",-1063633575),cljs.core.deref(py_loading_sub),new cljs.core.Keyword(null,"r-ready?","r-ready?",-635117957),cljs.core.deref(r_ready_sub),new cljs.core.Keyword(null,"r-loading?","r-loading?",1286240811),cljs.core.deref(r_loading_sub),new cljs.core.Keyword(null,"duck-status","duck-status",-2063189536),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(duck_rt_sub))], null));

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
} else {
return null;
}
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (p__62408){
var map__62409 = p__62408;
var map__62409__$1 = cljs.core.__destructure_map(map__62409);
var active_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62409__$1,new cljs.core.Keyword(null,"active-path","active-path",-899675889));
var active_file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62409__$1,new cljs.core.Keyword(null,"active-file","active-file",1544777749));
var effective_runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62409__$1,new cljs.core.Keyword(null,"effective-runtime","effective-runtime",556381105));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62409__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var mac_os_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62409__$1,new cljs.core.Keyword(null,"mac-os?","mac-os?",-1478507137));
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
var sql_status = cljs.core.deref(sql_status_sub);
var duck_rt = cljs.core.deref(duck_rt_sub);
var r_error = cljs.core.deref(r_error_sub);
var status_info = bb_web_ds_tools.views.code.runtime_status_info(effective_runtime,new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"sci-ready?","sci-ready?",431155562),cljs.core.deref(sci_ready_QMARK_),new cljs.core.Keyword(null,"py-ready?","py-ready?",1701643557),cljs.core.deref(py_ready_sub),new cljs.core.Keyword(null,"py-loading?","py-loading?",-1063633575),cljs.core.deref(py_loading_sub),new cljs.core.Keyword(null,"r-ready?","r-ready?",-635117957),cljs.core.deref(r_ready_sub),new cljs.core.Keyword(null,"r-loading?","r-loading?",1286240811),cljs.core.deref(r_loading_sub),new cljs.core.Keyword(null,"r-error","r-error",1388228056),r_error,new cljs.core.Keyword(null,"duck-rt","duck-rt",689720545),duck_rt,new cljs.core.Keyword(null,"sql-status","sql-status",-1588806863),sql_status], null));
var btn_label = (function (){var G__62418 = effective_runtime;
var G__62418__$1 = (((G__62418 instanceof cljs.core.Keyword))?G__62418.fqn:null);
switch (G__62418__$1) {
case "clojure-repl":
return "Eval";

break;
case "r-repl":
return "Eval";

break;
case "pyodide":
return "Run";

break;
case "duckdb":
return "Run";

break;
case "editor":
return "Inspect in Portal";

break;
default:
return "Run";

}
})();
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-col h-full w-full overflow-hidden "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_page))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 border-b shrink-0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar))], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2 min-w-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"font-mono text-xs font-bold truncate "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)),new cljs.core.Keyword(null,"title","title",636505583),active_path], null),active_path], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] px-1.5 py-0.5 rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" whitespace-nowrap")], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(rt_label)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"override","override",1422085626),source))?" \u00B7 override":null)))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] font-mono px-1.5 py-0.5 rounded whitespace-nowrap inline-flex items-center gap-1.5 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(status_info))?bb_web_ds_tools.theme.text_danger:(cljs.core.truth_(new cljs.core.Keyword(null,"loading?","loading?",1905707049).cljs$core$IFn$_invoke$arity$1(status_info))?bb_web_ds_tools.theme.text_accent:bb_web_ds_tools.theme.text_muted
))))], null),(cljs.core.truth_((function (){var and__5160__auto__ = new cljs.core.Keyword(null,"loading?","loading?",1905707049).cljs$core$IFn$_invoke$arity$1(status_info);
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"r-repl","r-repl",-2114415565),null,new cljs.core.Keyword(null,"pyodide","pyodide",-2009894763),null,new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),null], null), null),effective_runtime);
} else {
return and__5160__auto__;
}
})())?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"progress","progress",244323547),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Loading runtime",new cljs.core.Keyword(null,"class","class",-2030961996),"w-12 h-1.5"], null)], null):null),new cljs.core.Keyword(null,"label","label",1718410804).cljs$core$IFn$_invoke$arity$1(status_info)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1.5 shrink-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core.boolean$((function (){var and__5160__auto__ = cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"r-repl","r-repl",-2114415565),null,new cljs.core.Keyword(null,"pyodide","pyodide",-2009894763),null,new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),null], null), null),effective_runtime);
if(and__5160__auto__){
return new cljs.core.Keyword(null,"loading?","loading?",1905707049).cljs$core$IFn$_invoke$arity$1(status_info);
} else {
return and__5160__auto__;
}
})()),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return bb_web_ds_tools.views.code.run_vfs_buffer_BANG_(effective_runtime,active_path,content);
})], null),btn_label], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.help_button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),bb_web_ds_tools.components.navigation.get_wiki_url(new cljs.core.Keyword(null,"code","code",1586293142)),new cljs.core.Keyword(null,"title","title",636505583),"Help: Code File Runner",new cljs.core.Keyword(null,"class","class",-2030961996),"!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100 !mb-0"], null)], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-h-0 relative overflow-hidden"], null),cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.editor.monaco_editor,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"value","value",305978217),content,new cljs.core.Keyword(null,"language","language",-1591107564),monaco_lang,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = active_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "Workspace file";
}
})())+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(rt_label)+" editor)"),new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"rulers","rulers",756731282),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(80)], null),new cljs.core.Keyword(null,"lineNumbers","lineNumbers",1374890941),"off"], null),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__62365_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","write-file","bb-web-ds-tools.vfs.state/write-file",78632367),active_path,p1__62365_SHARP_], null));
}),new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840),(function (ed){
return bb_web_ds_tools.components.editor.setup_editor_actions(ed,mac_os_QMARK_,(function (code_to_run){
return bb_web_ds_tools.views.code.run_vfs_buffer_BANG_(effective_runtime,active_path,code_to_run);
}));
})], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(active_path)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(effective_runtime)))], null))], null),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(effective_runtime,new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.code.sql_status_strip,sql_status,new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(duck_rt)], null):(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(effective_runtime,new cljs.core.Keyword(null,"r-repl","r-repl",-2114415565));
if(and__5160__auto__){
return r_error;
} else {
return and__5160__auto__;
}
})())?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),"alert",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-3 py-1.5 text-xs font-mono border-t shrink-0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_danger))], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(r_error))], null):null))], null);
})], null));
});
/**
 * Renders the content of the Code view, wrapping the left Code/REPL pane inside
 * `workspace-shell` while keeping the Portal inspector on the right split pane.
 * 
 *   Returns:
 *  vector: A hiccup vector.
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
var map__62440 = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","resolved-runtime","bb-web-ds-tools.vfs.state/resolved-runtime",1427724431),((vfs_mode_QMARK_)?active_path:null),fallback_rt], null)));
var map__62440__$1 = cljs.core.__destructure_map(map__62440);
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62440__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62440__$1,new cljs.core.Keyword(null,"source","source",-433931539));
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
var repl_instances = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.repl","instances","bb-web-ds-tools.views.repl/instances",-1476688547)], null)));
var py_code = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.pyodide","code","bb-web-ds-tools.views.pyodide/code",-1315684971)], null)));
var r_code = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.r-repl","code","bb-web-ds-tools.views.r-repl/code",-302987231)], null)));
var sql_code = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","sql-code","bb-web-ds-tools.views.code/sql-code",695626242)], null)));
var editor_code = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","code","bb-web-ds-tools.core/code",-403485604)], null)));
var current_buffer_content = ((vfs_mode_QMARK_)?(function (){var or__5162__auto__ = new cljs.core.Keyword("file","content","file/content",12680964).cljs$core$IFn$_invoke$arity$1(active_file);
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
})():(function (){var G__62450 = fallback_rt;
var G__62450__$1 = (((G__62450 instanceof cljs.core.Keyword))?G__62450.fqn:null);
switch (G__62450__$1) {
case "clojure-repl":
var or__5162__auto__ = (function (){var G__62451 = repl_instances;
var G__62451__$1 = (((G__62451 == null))?null:cljs.core.vals(G__62451));
var G__62451__$2 = (((G__62451__$1 == null))?null:cljs.core.first(G__62451__$1));
if((G__62451__$2 == null)){
return null;
} else {
return new cljs.core.Keyword(null,"code","code",1586293142).cljs$core$IFn$_invoke$arity$1(G__62451__$2);
}
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}

break;
case "pyodide":
var or__5162__auto__ = py_code;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}

break;
case "r-repl":
var or__5162__auto__ = r_code;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}

break;
case "duckdb":
var or__5162__auto__ = sql_code;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}

break;
case "editor":
var or__5162__auto__ = editor_code;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}

break;
default:
return "";

}
})());
var default_save_path = bb_web_ds_tools.domain.formats.default_file_path.cljs$core$IFn$_invoke$arity$2(effective_runtime,((vfs_mode_QMARK_)?bb_web_ds_tools.vfs.core.file_name(active_path):"scratch"));
var is_md_QMARK_ = (function (){var with_let62454 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let62454","with-let62454",-1133920286));
var temp__5829__auto___62531 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___62531 == null)){
} else {
var c__23895__auto___62532 = temp__5829__auto___62531;
if((with_let62454.generation === c__23895__auto___62532.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let62454.generation = c__23895__auto___62532.ratomGeneration);
}

var init62455 = (with_let62454.length === (0));
var mql = ((((init62455) || (cljs.core.not(with_let62454.hasOwnProperty((0))))))?(with_let62454[(0)] = window.matchMedia("(min-width: 768px)")):(with_let62454[(0)]));
var match = ((((init62455) || (cljs.core.not(with_let62454.hasOwnProperty((1))))))?(with_let62454[(1)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(mql.matches)):(with_let62454[(1)]));
var handler = ((((init62455) || (cljs.core.not(with_let62454.hasOwnProperty((2))))))?(with_let62454[(2)] = (function (e){
return cljs.core.reset_BANG_(match,e.matches);
})):(with_let62454[(2)]));
var _ = ((((init62455) || (cljs.core.not(with_let62454.hasOwnProperty((3))))))?(with_let62454[(3)] = mql.addEventListener("change",handler)):(with_let62454[(3)]));
var res62456 = cljs.core.deref(match);
var destroy__23894__auto___62533 = (function (){
return mql.removeEventListener("change",handler);
});
if(reagent.ratom.reactive_QMARK_()){
if((with_let62454.destroy == null)){
(with_let62454.destroy = destroy__23894__auto___62533);
} else {
}
} else {
destroy__23894__auto___62533();
}

return res62456;
})();
var tabs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p__62472){
var map__62473 = p__62472;
var map__62473__$1 = cljs.core.__destructure_map(map__62473);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62473__$1,new cljs.core.Keyword("runtime","id","runtime/id",1110211164));
var short_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62473__$1,new cljs.core.Keyword("runtime","short-label","runtime/short-label",-914393493));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),id,new cljs.core.Keyword(null,"label","label",1718410804),short_label], null);
}),bb_web_ds_tools.domain.formats.runtimes);
var tabs_component = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.nav_tabs,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"tabs","tabs",-779855354),tabs,new cljs.core.Keyword(null,"active-tab-id","active-tab-id",1961631694),effective_runtime,new cljs.core.Keyword(null,"class","class",-2030961996),"border-b-0 bg-transparent px-0 text-xs",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (rt_id){
if(vfs_mode_QMARK_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","set-tab-runtime","bb-web-ds-tools.vfs.state/set-tab-runtime",-41941844),active_path,rt_id], null));
} else {
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","set-active-tab","bb-web-ds-tools.views.code/set-active-tab",-1083304053),rt_id], null));
}
})], null)], null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_col,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"h-full w-full overflow-hidden"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.navigation.portal_to_top_bar,tabs_component], null),(cljs.core.truth_(is_md_QMARK_)?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.code.mobile_view_toggle,mobile_view_mode,(function (p1__62438_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","set-mobile-view-mode","bb-web-ds-tools.views.code/set-mobile-view-mode",192678378),p1__62438_SHARP_], null));
})], null)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-col md:flex-row flex-1 min-h-0 h-full w-full overflow-hidden"], null),(cljs.core.truth_((function (){var or__5162__auto__ = is_md_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mobile_view_mode,new cljs.core.Keyword(null,"editor","editor",-989377770));
}
})())?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"h-full md:h-full flex flex-col overflow-hidden border-r border-[#3f3f3f] flex-shrink-0",new cljs.core.Keyword(null,"style","style",-496642736),(cljs.core.truth_(is_md_QMARK_)?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"width","width",-384071477),new cljs.core.Keyword(null,"width","width",-384071477).cljs$core$IFn$_invoke$arity$1(editor_settings)], null):null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.workspace_shell.workspace_shell,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"view-key","view-key",1465449844),new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.Keyword(null,"scratch-label","scratch-label",-1440786141),"Scratch",new cljs.core.Keyword(null,"runtime-badge","runtime-badge",1735257900),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.code.runtime_badge,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"active-path","active-path",-899675889),((vfs_mode_QMARK_)?active_path:null),new cljs.core.Keyword(null,"effective-runtime","effective-runtime",556381105),effective_runtime,new cljs.core.Keyword(null,"source","source",-433931539),source], null)], null),new cljs.core.Keyword(null,"default-save-path","default-save-path",1065152302),default_save_path,new cljs.core.Keyword(null,"on-save-as-file","on-save-as-file",-986079829),(function (p1__62439_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","create-file-from-buffer","bb-web-ds-tools.vfs.state/create-file-from-buffer",-1740371394),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"path","path",-188191168),p1__62439_SHARP_,new cljs.core.Keyword(null,"content","content",15833224),current_buffer_content,new cljs.core.Keyword(null,"view-key","view-key",1465449844),new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.Keyword(null,"runtime","runtime",-1331573996),effective_runtime], null)], null));
})], null),((vfs_mode_QMARK_)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.code.vfs_file_editor,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"active-path","active-path",-899675889),active_path,new cljs.core.Keyword(null,"active-file","active-file",1544777749),active_file,new cljs.core.Keyword(null,"effective-runtime","effective-runtime",556381105),effective_runtime,new cljs.core.Keyword(null,"source","source",-433931539),source,new cljs.core.Keyword(null,"mac-os?","mac-os?",-1478507137),mac_os_QMARK_], null)], null):(function (){var props = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"header-content","header-content",-2015916786),tabs_component], null);
var G__62474 = fallback_rt;
var G__62474__$1 = (((G__62474 instanceof cljs.core.Keyword))?G__62474.fqn:null);
switch (G__62474__$1) {
case "clojure-repl":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.repl.panel,props], null);

break;
case "pyodide":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.pyodide.panel,props], null);

break;
case "r-repl":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.r_repl.panel,props], null);

break;
case "duckdb":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.code.sql_scratch_panel], null);

break;
case "editor":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.editor.panel], null);

break;
default:
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.repl.panel,props], null);

}
})())], null)], null):null),(cljs.core.truth_((function (){var or__5162__auto__ = is_md_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mobile_view_mode,new cljs.core.Keyword(null,"portal","portal",2002989957));
}
})())?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"h-full md:h-full flex-grow min-w-0 overflow-auto"], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.portal.portal_frame], null)], null):null)], null)], null);
});
/**
 * Main component for the Code view. Initializes state on mount.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.code.panel = (function bb_web_ds_tools$views$code$panel(){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.create_panel,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"code-panel",new cljs.core.Keyword(null,"init-event","init-event",-2064696416),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.code","initialize","bb-web-ds-tools.views.code/initialize",1752373785)], null),new cljs.core.Keyword(null,"render-fn","render-fn",398796518),bb_web_ds_tools.views.code.panel_render], null)], null);
});

//# sourceMappingURL=bb_web_ds_tools.views.code.js.map
