var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./bb_web_ds_tools.workspaces.core.js");
require("./cljs.core.async.js");
require("./cljs.core.async.interop.js");
require("./clojure.string.js");
require("./cognitect.transit.js");
require("./datascript.core.js");
require("./re_frame.core.js");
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

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.workspaces.persistence_fx.js");

goog.provide('bb_web_ds_tools.workspaces.persistence_fx');
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.workspaces !== 'undefined') && (typeof bb_web_ds_tools.workspaces.persistence_fx !== 'undefined') && (typeof bb_web_ds_tools.workspaces.persistence_fx.sqlite_lib !== 'undefined')){
} else {
bb_web_ds_tools.workspaces.persistence_fx.sqlite_lib = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.workspaces !== 'undefined') && (typeof bb_web_ds_tools.workspaces.persistence_fx !== 'undefined') && (typeof bb_web_ds_tools.workspaces.persistence_fx.sql_db !== 'undefined')){
} else {
bb_web_ds_tools.workspaces.persistence_fx.sql_db = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.workspaces !== 'undefined') && (typeof bb_web_ds_tools.workspaces.persistence_fx !== 'undefined') && (typeof bb_web_ds_tools.workspaces.persistence_fx.worker !== 'undefined')){
} else {
bb_web_ds_tools.workspaces.persistence_fx.worker = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
bb_web_ds_tools.workspaces.persistence_fx.shared_writer = cognitect.transit.writer.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"json","json",1279968570));
bb_web_ds_tools.workspaces.persistence_fx.shared_reader = cognitect.transit.reader.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"json","json",1279968570));
/**
 * Encodes a Clojure data structure to a Transit JSON string.
 */
bb_web_ds_tools.workspaces.persistence_fx.transit_encode = (function bb_web_ds_tools$workspaces$persistence_fx$transit_encode(x){
return cognitect.transit.write(bb_web_ds_tools.workspaces.persistence_fx.shared_writer,x);
});
/**
 * Decodes a Transit JSON string to a Clojure data structure.
 */
bb_web_ds_tools.workspaces.persistence_fx.transit_decode = (function bb_web_ds_tools$workspaces$persistence_fx$transit_decode(x){
return cognitect.transit.read(bb_web_ds_tools.workspaces.persistence_fx.shared_reader,x);
});
/**
 * Creates the necessary tables in the SQLite database.
 */
bb_web_ds_tools.workspaces.persistence_fx.create_tables_BANG_ = (function bb_web_ds_tools$workspaces$persistence_fx$create_tables_BANG_(db){
var sql = clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["CREATE TABLE IF NOT EXISTS workspaces (id TEXT PRIMARY KEY, name TEXT, created_at INTEGER, updated_at INTEGER);","CREATE TABLE IF NOT EXISTS inputs (id TEXT PRIMARY KEY, workspace_id TEXT, type TEXT, name TEXT, content TEXT, metadata TEXT, updated_at INTEGER);","CREATE TABLE IF NOT EXISTS datasets (id TEXT PRIMARY KEY, name TEXT, content TEXT, created_at INTEGER);"], null));
return db.exec(sql);
});
/**
 * Dumps the current DataScript state to the SQLite database using pull queries
 * (partiality-safe) and parameterized SQL statements.
 */
bb_web_ds_tools.workspaces.persistence_fx.persist_all_BANG_ = (function bb_web_ds_tools$workspaces$persistence_fx$persist_all_BANG_(db){
bb_web_ds_tools.workspaces.persistence_fx.create_tables_BANG_(db);

var snapshot = cljs.core.deref(bb_web_ds_tools.workspaces.core.conn);
var workspaces = (function (){var G__59594 = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"find","find",496279456),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.list(new cljs.core.Symbol(null,"pull","pull",779986722,null),new cljs.core.Symbol(null,"?e","?e",-1194391683,null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("workspace","id","workspace/id",1734778271),new cljs.core.Keyword("workspace","name","workspace/name",-1408521004),new cljs.core.Keyword("workspace","created-at","workspace/created-at",-1131011801),new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881)], null)),new cljs.core.Symbol(null,"...","...",-1926939749,null)], null),new cljs.core.Keyword(null,"where","where",-2044795965),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"?e","?e",-1194391683,null),new cljs.core.Keyword("workspace","id","workspace/id",1734778271)], null)], null);
var G__59595 = snapshot;
return (datascript.core.q.cljs$core$IFn$_invoke$arity$2 ? datascript.core.q.cljs$core$IFn$_invoke$arity$2(G__59594,G__59595) : datascript.core.q.call(null,G__59594,G__59595));
})();
var inputs = (function (){var G__59596 = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"find","find",496279456),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.list(new cljs.core.Symbol(null,"pull","pull",779986722,null),new cljs.core.Symbol(null,"?e","?e",-1194391683,null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("input","id","input/id",-1287388534),new cljs.core.Keyword("input","type","input/type",1543186790),new cljs.core.Keyword("input","name","input/name",1609508871),new cljs.core.Keyword("input","content","input/content",-159506254),new cljs.core.Keyword("input","metadata","input/metadata",1699910183),new cljs.core.Keyword("input","updated-at","input/updated-at",-1491743930),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("input","workspace","input/workspace",-660968483),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("workspace","id","workspace/id",1734778271)], null)], null)], null)),new cljs.core.Symbol(null,"...","...",-1926939749,null)], null),new cljs.core.Keyword(null,"where","where",-2044795965),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"?e","?e",-1194391683,null),new cljs.core.Keyword("input","id","input/id",-1287388534)], null)], null);
var G__59597 = snapshot;
return (datascript.core.q.cljs$core$IFn$_invoke$arity$2 ? datascript.core.q.cljs$core$IFn$_invoke$arity$2(G__59596,G__59597) : datascript.core.q.call(null,G__59596,G__59597));
})();
db.exec("BEGIN TRANSACTION;");

try{db.exec("DELETE FROM workspaces; DELETE FROM inputs;");

var seq__59599_59809 = cljs.core.seq(workspaces);
var chunk__59600_59810 = null;
var count__59601_59811 = (0);
var i__59602_59812 = (0);
while(true){
if((i__59602_59812 < count__59601_59811)){
var map__59608_59813 = chunk__59600_59810.cljs$core$IIndexed$_nth$arity$2(null,i__59602_59812);
var map__59608_59814__$1 = cljs.core.__destructure_map(map__59608_59813);
var id_59815 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59608_59814__$1,new cljs.core.Keyword("workspace","id","workspace/id",1734778271));
var name_59816 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59608_59814__$1,new cljs.core.Keyword("workspace","name","workspace/name",-1408521004));
var created_at_59817 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59608_59814__$1,new cljs.core.Keyword("workspace","created-at","workspace/created-at",-1131011801));
var updated_at_59818 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59608_59814__$1,new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881));
db.exec(({"sql": "INSERT INTO workspaces (id, name, created_at, updated_at) VALUES (?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59815)),(function (){var or__5162__auto__ = name_59816;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),(cljs.core.truth_(created_at_59817)?created_at_59817.getTime():(0)),(cljs.core.truth_(updated_at_59818)?updated_at_59818.getTime():(0))]}));


var G__59819 = seq__59599_59809;
var G__59820 = chunk__59600_59810;
var G__59821 = count__59601_59811;
var G__59822 = (i__59602_59812 + (1));
seq__59599_59809 = G__59819;
chunk__59600_59810 = G__59820;
count__59601_59811 = G__59821;
i__59602_59812 = G__59822;
continue;
} else {
var temp__5825__auto___59823 = cljs.core.seq(seq__59599_59809);
if(temp__5825__auto___59823){
var seq__59599_59824__$1 = temp__5825__auto___59823;
if(cljs.core.chunked_seq_QMARK_(seq__59599_59824__$1)){
var c__5694__auto___59825 = cljs.core.chunk_first(seq__59599_59824__$1);
var G__59826 = cljs.core.chunk_rest(seq__59599_59824__$1);
var G__59827 = c__5694__auto___59825;
var G__59828 = cljs.core.count(c__5694__auto___59825);
var G__59829 = (0);
seq__59599_59809 = G__59826;
chunk__59600_59810 = G__59827;
count__59601_59811 = G__59828;
i__59602_59812 = G__59829;
continue;
} else {
var map__59631_59830 = cljs.core.first(seq__59599_59824__$1);
var map__59631_59831__$1 = cljs.core.__destructure_map(map__59631_59830);
var id_59832 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59631_59831__$1,new cljs.core.Keyword("workspace","id","workspace/id",1734778271));
var name_59833 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59631_59831__$1,new cljs.core.Keyword("workspace","name","workspace/name",-1408521004));
var created_at_59834 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59631_59831__$1,new cljs.core.Keyword("workspace","created-at","workspace/created-at",-1131011801));
var updated_at_59835 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59631_59831__$1,new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881));
db.exec(({"sql": "INSERT INTO workspaces (id, name, created_at, updated_at) VALUES (?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59832)),(function (){var or__5162__auto__ = name_59833;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),(cljs.core.truth_(created_at_59834)?created_at_59834.getTime():(0)),(cljs.core.truth_(updated_at_59835)?updated_at_59835.getTime():(0))]}));


var G__59836 = cljs.core.next(seq__59599_59824__$1);
var G__59837 = null;
var G__59838 = (0);
var G__59839 = (0);
seq__59599_59809 = G__59836;
chunk__59600_59810 = G__59837;
count__59601_59811 = G__59838;
i__59602_59812 = G__59839;
continue;
}
} else {
}
}
break;
}

var seq__59633_59840 = cljs.core.seq(inputs);
var chunk__59634_59841 = null;
var count__59635_59842 = (0);
var i__59636_59843 = (0);
while(true){
if((i__59636_59843 < count__59635_59842)){
var map__59654_59846 = chunk__59634_59841.cljs$core$IIndexed$_nth$arity$2(null,i__59636_59843);
var map__59654_59847__$1 = cljs.core.__destructure_map(map__59654_59846);
var id_59848 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59654_59847__$1,new cljs.core.Keyword("input","id","input/id",-1287388534));
var workspace_59849 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59654_59847__$1,new cljs.core.Keyword("input","workspace","input/workspace",-660968483));
var type_59850 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59654_59847__$1,new cljs.core.Keyword("input","type","input/type",1543186790));
var name_59851 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59654_59847__$1,new cljs.core.Keyword("input","name","input/name",1609508871));
var content_59852 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59654_59847__$1,new cljs.core.Keyword("input","content","input/content",-159506254));
var metadata_59853 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59654_59847__$1,new cljs.core.Keyword("input","metadata","input/metadata",1699910183));
var updated_at_59854 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59654_59847__$1,new cljs.core.Keyword("input","updated-at","input/updated-at",-1491743930));
db.exec(({"sql": "INSERT INTO inputs (id, workspace_id, type, name, content, metadata, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59848)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(workspace_59849))),(((type_59850 instanceof cljs.core.Keyword))?cljs.core.subs.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type_59850)),(1)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type_59850))),(function (){var or__5162__auto__ = name_59851;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),(function (){var or__5162__auto__ = content_59852;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5162__auto__ = metadata_59853;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()], 0)),(cljs.core.truth_(updated_at_59854)?updated_at_59854.getTime():(0))]}));


var G__59859 = seq__59633_59840;
var G__59860 = chunk__59634_59841;
var G__59861 = count__59635_59842;
var G__59862 = (i__59636_59843 + (1));
seq__59633_59840 = G__59859;
chunk__59634_59841 = G__59860;
count__59635_59842 = G__59861;
i__59636_59843 = G__59862;
continue;
} else {
var temp__5825__auto___59863 = cljs.core.seq(seq__59633_59840);
if(temp__5825__auto___59863){
var seq__59633_59864__$1 = temp__5825__auto___59863;
if(cljs.core.chunked_seq_QMARK_(seq__59633_59864__$1)){
var c__5694__auto___59865 = cljs.core.chunk_first(seq__59633_59864__$1);
var G__59866 = cljs.core.chunk_rest(seq__59633_59864__$1);
var G__59867 = c__5694__auto___59865;
var G__59868 = cljs.core.count(c__5694__auto___59865);
var G__59869 = (0);
seq__59633_59840 = G__59866;
chunk__59634_59841 = G__59867;
count__59635_59842 = G__59868;
i__59636_59843 = G__59869;
continue;
} else {
var map__59679_59870 = cljs.core.first(seq__59633_59864__$1);
var map__59679_59871__$1 = cljs.core.__destructure_map(map__59679_59870);
var id_59872 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59679_59871__$1,new cljs.core.Keyword("input","id","input/id",-1287388534));
var workspace_59873 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59679_59871__$1,new cljs.core.Keyword("input","workspace","input/workspace",-660968483));
var type_59874 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59679_59871__$1,new cljs.core.Keyword("input","type","input/type",1543186790));
var name_59875 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59679_59871__$1,new cljs.core.Keyword("input","name","input/name",1609508871));
var content_59876 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59679_59871__$1,new cljs.core.Keyword("input","content","input/content",-159506254));
var metadata_59877 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59679_59871__$1,new cljs.core.Keyword("input","metadata","input/metadata",1699910183));
var updated_at_59878 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59679_59871__$1,new cljs.core.Keyword("input","updated-at","input/updated-at",-1491743930));
db.exec(({"sql": "INSERT INTO inputs (id, workspace_id, type, name, content, metadata, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59872)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(workspace_59873))),(((type_59874 instanceof cljs.core.Keyword))?cljs.core.subs.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type_59874)),(1)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type_59874))),(function (){var or__5162__auto__ = name_59875;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),(function (){var or__5162__auto__ = content_59876;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5162__auto__ = metadata_59877;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()], 0)),(cljs.core.truth_(updated_at_59878)?updated_at_59878.getTime():(0))]}));


var G__59879 = cljs.core.next(seq__59633_59864__$1);
var G__59880 = null;
var G__59881 = (0);
var G__59882 = (0);
seq__59633_59840 = G__59879;
chunk__59634_59841 = G__59880;
count__59635_59842 = G__59881;
i__59636_59843 = G__59882;
continue;
}
} else {
}
}
break;
}

return db.exec("COMMIT;");
}catch (e59598){var e = e59598;
db.exec("ROLLBACK;");

throw e;
}});
/**
 * Persists user datasets to the SQLite DB using parameterized bindings and Transit encoding.
 */
bb_web_ds_tools.workspaces.persistence_fx.persist_datasets_BANG_ = (function bb_web_ds_tools$workspaces$persistence_fx$persist_datasets_BANG_(db,datasets_map){
bb_web_ds_tools.workspaces.persistence_fx.create_tables_BANG_(db);

db.exec("BEGIN TRANSACTION;");

try{db.exec("DELETE FROM datasets;");

var seq__59690_59883 = cljs.core.seq(datasets_map);
var chunk__59691_59884 = null;
var count__59692_59885 = (0);
var i__59693_59886 = (0);
while(true){
if((i__59693_59886 < count__59692_59885)){
var vec__59710_59887 = chunk__59691_59884.cljs$core$IIndexed$_nth$arity$2(null,i__59693_59886);
var id_59888 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59710_59887,(0),null);
var dataset_59889 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59710_59887,(1),null);
db.exec(({"sql": "INSERT INTO datasets (id, name, content, created_at) VALUES (?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59888)),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset_59889);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),bb_web_ds_tools.workspaces.persistence_fx.transit_encode(dataset_59889),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"created-at","created-at",-89248644).cljs$core$IFn$_invoke$arity$1(dataset_59889);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return Date.now();
}
})()]}));


var G__59890 = seq__59690_59883;
var G__59891 = chunk__59691_59884;
var G__59892 = count__59692_59885;
var G__59893 = (i__59693_59886 + (1));
seq__59690_59883 = G__59890;
chunk__59691_59884 = G__59891;
count__59692_59885 = G__59892;
i__59693_59886 = G__59893;
continue;
} else {
var temp__5825__auto___59894 = cljs.core.seq(seq__59690_59883);
if(temp__5825__auto___59894){
var seq__59690_59895__$1 = temp__5825__auto___59894;
if(cljs.core.chunked_seq_QMARK_(seq__59690_59895__$1)){
var c__5694__auto___59896 = cljs.core.chunk_first(seq__59690_59895__$1);
var G__59897 = cljs.core.chunk_rest(seq__59690_59895__$1);
var G__59898 = c__5694__auto___59896;
var G__59899 = cljs.core.count(c__5694__auto___59896);
var G__59900 = (0);
seq__59690_59883 = G__59897;
chunk__59691_59884 = G__59898;
count__59692_59885 = G__59899;
i__59693_59886 = G__59900;
continue;
} else {
var vec__59737_59922 = cljs.core.first(seq__59690_59895__$1);
var id_59923 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59737_59922,(0),null);
var dataset_59924 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59737_59922,(1),null);
db.exec(({"sql": "INSERT INTO datasets (id, name, content, created_at) VALUES (?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59923)),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset_59924);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),bb_web_ds_tools.workspaces.persistence_fx.transit_encode(dataset_59924),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"created-at","created-at",-89248644).cljs$core$IFn$_invoke$arity$1(dataset_59924);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return Date.now();
}
})()]}));


var G__59927 = cljs.core.next(seq__59690_59895__$1);
var G__59928 = null;
var G__59929 = (0);
var G__59930 = (0);
seq__59690_59883 = G__59927;
chunk__59691_59884 = G__59928;
count__59692_59885 = G__59929;
i__59693_59886 = G__59930;
continue;
}
} else {
}
}
break;
}

return db.exec("COMMIT;");
}catch (e59687){var e = e59687;
db.exec("ROLLBACK;");

throw e;
}});
/**
 * Loads datasets from the SQLite DB as a pure map.
 */
bb_web_ds_tools.workspaces.persistence_fx.load_datasets_from_db = (function bb_web_ds_tools$workspaces$persistence_fx$load_datasets_from_db(db){
var rows = db.exec(({"sql": "SELECT id, content FROM datasets", "rowMode": "array", "returnValue": "resultRows"}));
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__59747){
var vec__59748 = p__59747;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59748,(0),null);
var content = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59748,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,bb_web_ds_tools.workspaces.persistence_fx.transit_decode(content)], null);
})),rows);
});
/**
 * Exports the SQLite database as a binary blob.
 * 
 *   Args:
 *  db (object): The SQLite database instance.
 * 
 *   Returns:
 *  Blob: The database blob.
 */
bb_web_ds_tools.workspaces.persistence_fx.export_db = (function bb_web_ds_tools$workspaces$persistence_fx$export_db(db){
bb_web_ds_tools.workspaces.persistence_fx.persist_all_BANG_(db);

var capi = cljs.core.deref(bb_web_ds_tools.workspaces.persistence_fx.sqlite_lib).capi;
var p_db = db.pointer;
var bytes = capi.sqlite3_js_db_export(p_db);
var blob = (new Blob(cljs.core.clj__GT_js(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bytes], null)),cljs.core.clj__GT_js(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),"application/x-sqlite3"], null))));
return blob;
});
/**
 * Initializes the SQLite database via Web Worker.
 * 
 *   Returns:
 *  nil: Starts the worker.
 */
bb_web_ds_tools.workspaces.persistence_fx.init_db_BANG_ = (function bb_web_ds_tools$workspaces$persistence_fx$init_db_BANG_(){
var w = (new Worker("js/compiled/persistence-worker.js",cljs.core.clj__GT_js(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),"module"], null))));
cljs.core.reset_BANG_(bb_web_ds_tools.workspaces.persistence_fx.worker,w);

(w.onmessage = (function (e){
return console.log("Msg from worker:",e.data);
}));

return console.log("Worker started.");
});
re_frame.core.reg_fx(new cljs.core.Keyword("persistence","init","persistence/init",-1559746299),(function (_){
return bb_web_ds_tools.workspaces.persistence_fx.init_db_BANG_();
}));
bb_web_ds_tools.workspaces.persistence_fx.datasets_storage_key = "bb-web-ds-tools/datasets-v1";
re_frame.core.reg_fx(new cljs.core.Keyword("persistence","save-datasets","persistence/save-datasets",-1056785523),(function (datasets){
var temp__5823__auto__ = cljs.core.deref(bb_web_ds_tools.workspaces.persistence_fx.sql_db);
if(cljs.core.truth_(temp__5823__auto__)){
var db = temp__5823__auto__;
return bb_web_ds_tools.workspaces.persistence_fx.persist_datasets_BANG_(db,datasets);
} else {
if((typeof localStorage !== 'undefined')){
try{return localStorage.setItem(bb_web_ds_tools.workspaces.persistence_fx.datasets_storage_key,bb_web_ds_tools.workspaces.persistence_fx.transit_encode((function (){var or__5162__auto__ = datasets;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()));
}catch (e59759){var e = e59759;
return console.error("Failed to save datasets to localStorage:",e);
}} else {
return null;
}
}
}));
re_frame.core.reg_fx(new cljs.core.Keyword("persistence","load-datasets","persistence/load-datasets",2001936203),(function (_){
var temp__5823__auto__ = cljs.core.deref(bb_web_ds_tools.workspaces.persistence_fx.sql_db);
if(cljs.core.truth_(temp__5823__auto__)){
var db = temp__5823__auto__;
var datasets = bb_web_ds_tools.workspaces.persistence_fx.load_datasets_from_db(db);
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.workspaces.persistence","datasets-loaded","bb-web-ds-tools.workspaces.persistence/datasets-loaded",1851286842),datasets], null));
} else {
if((typeof localStorage !== 'undefined')){
try{var temp__5825__auto__ = localStorage.getItem(bb_web_ds_tools.workspaces.persistence_fx.datasets_storage_key);
if(cljs.core.truth_(temp__5825__auto__)){
var raw = temp__5825__auto__;
var datasets = bb_web_ds_tools.workspaces.persistence_fx.transit_decode(raw);
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.workspaces.persistence","datasets-loaded","bb-web-ds-tools.workspaces.persistence/datasets-loaded",1851286842),datasets], null));
} else {
return null;
}
}catch (e59785){var e = e59785;
return console.error("Failed to load datasets from localStorage:",e);
}} else {
return null;
}
}
}));
re_frame.core.reg_fx(new cljs.core.Keyword("persistence","export","persistence/export",-1043786355),(function (datasets){
var temp__5825__auto__ = cljs.core.deref(bb_web_ds_tools.workspaces.persistence_fx.sql_db);
if(cljs.core.truth_(temp__5825__auto__)){
var db = temp__5825__auto__;
bb_web_ds_tools.workspaces.persistence_fx.persist_datasets_BANG_(db,datasets);

var temp__5825__auto____$1 = bb_web_ds_tools.workspaces.persistence_fx.export_db(db);
if(cljs.core.truth_(temp__5825__auto____$1)){
var blob = temp__5825__auto____$1;
var url = URL.createObjectURL(blob);
var a = document.createElement("a");
(a.href = url);

(a.download = "bb-web-ds-tools.sqlite");

document.body.appendChild(a);

a.click();

document.body.removeChild(a);

return URL.revokeObjectURL(url);
} else {
return null;
}
} else {
return null;
}
}));

//# sourceMappingURL=bb_web_ds_tools.workspaces.persistence_fx.js.map
