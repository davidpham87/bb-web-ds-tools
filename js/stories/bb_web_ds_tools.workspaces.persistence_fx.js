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
var workspaces = (function (){var G__59693 = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"find","find",496279456),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.list(new cljs.core.Symbol(null,"pull","pull",779986722,null),new cljs.core.Symbol(null,"?e","?e",-1194391683,null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("workspace","id","workspace/id",1734778271),new cljs.core.Keyword("workspace","name","workspace/name",-1408521004),new cljs.core.Keyword("workspace","created-at","workspace/created-at",-1131011801),new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881)], null)),new cljs.core.Symbol(null,"...","...",-1926939749,null)], null),new cljs.core.Keyword(null,"where","where",-2044795965),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"?e","?e",-1194391683,null),new cljs.core.Keyword("workspace","id","workspace/id",1734778271)], null)], null);
var G__59694 = snapshot;
return (datascript.core.q.cljs$core$IFn$_invoke$arity$2 ? datascript.core.q.cljs$core$IFn$_invoke$arity$2(G__59693,G__59694) : datascript.core.q.call(null,G__59693,G__59694));
})();
var inputs = (function (){var G__59696 = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"find","find",496279456),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.list(new cljs.core.Symbol(null,"pull","pull",779986722,null),new cljs.core.Symbol(null,"?e","?e",-1194391683,null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("input","id","input/id",-1287388534),new cljs.core.Keyword("input","type","input/type",1543186790),new cljs.core.Keyword("input","name","input/name",1609508871),new cljs.core.Keyword("input","content","input/content",-159506254),new cljs.core.Keyword("input","metadata","input/metadata",1699910183),new cljs.core.Keyword("input","updated-at","input/updated-at",-1491743930),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("input","workspace","input/workspace",-660968483),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("workspace","id","workspace/id",1734778271)], null)], null)], null)),new cljs.core.Symbol(null,"...","...",-1926939749,null)], null),new cljs.core.Keyword(null,"where","where",-2044795965),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"?e","?e",-1194391683,null),new cljs.core.Keyword("input","id","input/id",-1287388534)], null)], null);
var G__59697 = snapshot;
return (datascript.core.q.cljs$core$IFn$_invoke$arity$2 ? datascript.core.q.cljs$core$IFn$_invoke$arity$2(G__59696,G__59697) : datascript.core.q.call(null,G__59696,G__59697));
})();
db.exec("BEGIN TRANSACTION;");

try{db.exec("DELETE FROM workspaces; DELETE FROM inputs;");

var seq__59701_59925 = cljs.core.seq(workspaces);
var chunk__59702_59927 = null;
var count__59703_59930 = (0);
var i__59704_59931 = (0);
while(true){
if((i__59704_59931 < count__59703_59930)){
var map__59738_59932 = chunk__59702_59927.cljs$core$IIndexed$_nth$arity$2(null,i__59704_59931);
var map__59738_59933__$1 = cljs.core.__destructure_map(map__59738_59932);
var id_59934 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59738_59933__$1,new cljs.core.Keyword("workspace","id","workspace/id",1734778271));
var name_59935 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59738_59933__$1,new cljs.core.Keyword("workspace","name","workspace/name",-1408521004));
var created_at_59936 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59738_59933__$1,new cljs.core.Keyword("workspace","created-at","workspace/created-at",-1131011801));
var updated_at_59937 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59738_59933__$1,new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881));
db.exec(({"sql": "INSERT INTO workspaces (id, name, created_at, updated_at) VALUES (?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59934)),(function (){var or__5162__auto__ = name_59935;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),(cljs.core.truth_(created_at_59936)?created_at_59936.getTime():(0)),(cljs.core.truth_(updated_at_59937)?updated_at_59937.getTime():(0))]}));


var G__59938 = seq__59701_59925;
var G__59939 = chunk__59702_59927;
var G__59940 = count__59703_59930;
var G__59941 = (i__59704_59931 + (1));
seq__59701_59925 = G__59938;
chunk__59702_59927 = G__59939;
count__59703_59930 = G__59940;
i__59704_59931 = G__59941;
continue;
} else {
var temp__5825__auto___59942 = cljs.core.seq(seq__59701_59925);
if(temp__5825__auto___59942){
var seq__59701_59943__$1 = temp__5825__auto___59942;
if(cljs.core.chunked_seq_QMARK_(seq__59701_59943__$1)){
var c__5694__auto___59944 = cljs.core.chunk_first(seq__59701_59943__$1);
var G__59945 = cljs.core.chunk_rest(seq__59701_59943__$1);
var G__59946 = c__5694__auto___59944;
var G__59947 = cljs.core.count(c__5694__auto___59944);
var G__59948 = (0);
seq__59701_59925 = G__59945;
chunk__59702_59927 = G__59946;
count__59703_59930 = G__59947;
i__59704_59931 = G__59948;
continue;
} else {
var map__59755_59949 = cljs.core.first(seq__59701_59943__$1);
var map__59755_59950__$1 = cljs.core.__destructure_map(map__59755_59949);
var id_59951 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59755_59950__$1,new cljs.core.Keyword("workspace","id","workspace/id",1734778271));
var name_59952 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59755_59950__$1,new cljs.core.Keyword("workspace","name","workspace/name",-1408521004));
var created_at_59953 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59755_59950__$1,new cljs.core.Keyword("workspace","created-at","workspace/created-at",-1131011801));
var updated_at_59954 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59755_59950__$1,new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881));
db.exec(({"sql": "INSERT INTO workspaces (id, name, created_at, updated_at) VALUES (?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59951)),(function (){var or__5162__auto__ = name_59952;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),(cljs.core.truth_(created_at_59953)?created_at_59953.getTime():(0)),(cljs.core.truth_(updated_at_59954)?updated_at_59954.getTime():(0))]}));


var G__59955 = cljs.core.next(seq__59701_59943__$1);
var G__59956 = null;
var G__59957 = (0);
var G__59958 = (0);
seq__59701_59925 = G__59955;
chunk__59702_59927 = G__59956;
count__59703_59930 = G__59957;
i__59704_59931 = G__59958;
continue;
}
} else {
}
}
break;
}

var seq__59760_59959 = cljs.core.seq(inputs);
var chunk__59761_59960 = null;
var count__59762_59961 = (0);
var i__59763_59962 = (0);
while(true){
if((i__59763_59962 < count__59762_59961)){
var map__59786_59963 = chunk__59761_59960.cljs$core$IIndexed$_nth$arity$2(null,i__59763_59962);
var map__59786_59964__$1 = cljs.core.__destructure_map(map__59786_59963);
var id_59965 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59786_59964__$1,new cljs.core.Keyword("input","id","input/id",-1287388534));
var workspace_59966 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59786_59964__$1,new cljs.core.Keyword("input","workspace","input/workspace",-660968483));
var type_59967 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59786_59964__$1,new cljs.core.Keyword("input","type","input/type",1543186790));
var name_59968 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59786_59964__$1,new cljs.core.Keyword("input","name","input/name",1609508871));
var content_59969 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59786_59964__$1,new cljs.core.Keyword("input","content","input/content",-159506254));
var metadata_59970 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59786_59964__$1,new cljs.core.Keyword("input","metadata","input/metadata",1699910183));
var updated_at_59971 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59786_59964__$1,new cljs.core.Keyword("input","updated-at","input/updated-at",-1491743930));
db.exec(({"sql": "INSERT INTO inputs (id, workspace_id, type, name, content, metadata, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59965)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(workspace_59966))),(((type_59967 instanceof cljs.core.Keyword))?cljs.core.subs.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type_59967)),(1)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type_59967))),(function (){var or__5162__auto__ = name_59968;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),(function (){var or__5162__auto__ = content_59969;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5162__auto__ = metadata_59970;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()], 0)),(cljs.core.truth_(updated_at_59971)?updated_at_59971.getTime():(0))]}));


var G__59973 = seq__59760_59959;
var G__59974 = chunk__59761_59960;
var G__59975 = count__59762_59961;
var G__59976 = (i__59763_59962 + (1));
seq__59760_59959 = G__59973;
chunk__59761_59960 = G__59974;
count__59762_59961 = G__59975;
i__59763_59962 = G__59976;
continue;
} else {
var temp__5825__auto___59977 = cljs.core.seq(seq__59760_59959);
if(temp__5825__auto___59977){
var seq__59760_59978__$1 = temp__5825__auto___59977;
if(cljs.core.chunked_seq_QMARK_(seq__59760_59978__$1)){
var c__5694__auto___59979 = cljs.core.chunk_first(seq__59760_59978__$1);
var G__59980 = cljs.core.chunk_rest(seq__59760_59978__$1);
var G__59981 = c__5694__auto___59979;
var G__59982 = cljs.core.count(c__5694__auto___59979);
var G__59983 = (0);
seq__59760_59959 = G__59980;
chunk__59761_59960 = G__59981;
count__59762_59961 = G__59982;
i__59763_59962 = G__59983;
continue;
} else {
var map__59808_59984 = cljs.core.first(seq__59760_59978__$1);
var map__59808_59985__$1 = cljs.core.__destructure_map(map__59808_59984);
var id_59986 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59808_59985__$1,new cljs.core.Keyword("input","id","input/id",-1287388534));
var workspace_59987 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59808_59985__$1,new cljs.core.Keyword("input","workspace","input/workspace",-660968483));
var type_59988 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59808_59985__$1,new cljs.core.Keyword("input","type","input/type",1543186790));
var name_59989 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59808_59985__$1,new cljs.core.Keyword("input","name","input/name",1609508871));
var content_59990 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59808_59985__$1,new cljs.core.Keyword("input","content","input/content",-159506254));
var metadata_59991 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59808_59985__$1,new cljs.core.Keyword("input","metadata","input/metadata",1699910183));
var updated_at_59992 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59808_59985__$1,new cljs.core.Keyword("input","updated-at","input/updated-at",-1491743930));
db.exec(({"sql": "INSERT INTO inputs (id, workspace_id, type, name, content, metadata, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59986)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(workspace_59987))),(((type_59988 instanceof cljs.core.Keyword))?cljs.core.subs.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type_59988)),(1)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type_59988))),(function (){var or__5162__auto__ = name_59989;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),(function (){var or__5162__auto__ = content_59990;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5162__auto__ = metadata_59991;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()], 0)),(cljs.core.truth_(updated_at_59992)?updated_at_59992.getTime():(0))]}));


var G__59996 = cljs.core.next(seq__59760_59978__$1);
var G__59997 = null;
var G__59998 = (0);
var G__59999 = (0);
seq__59760_59959 = G__59996;
chunk__59761_59960 = G__59997;
count__59762_59961 = G__59998;
i__59763_59962 = G__59999;
continue;
}
} else {
}
}
break;
}

return db.exec("COMMIT;");
}catch (e59700){var e = e59700;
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

var seq__59825_60001 = cljs.core.seq(datasets_map);
var chunk__59826_60002 = null;
var count__59827_60003 = (0);
var i__59828_60004 = (0);
while(true){
if((i__59828_60004 < count__59827_60003)){
var vec__59843_60012 = chunk__59826_60002.cljs$core$IIndexed$_nth$arity$2(null,i__59828_60004);
var id_60013 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59843_60012,(0),null);
var dataset_60014 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59843_60012,(1),null);
db.exec(({"sql": "INSERT INTO datasets (id, name, content, created_at) VALUES (?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_60013)),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset_60014);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),bb_web_ds_tools.workspaces.persistence_fx.transit_encode(dataset_60014),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"created-at","created-at",-89248644).cljs$core$IFn$_invoke$arity$1(dataset_60014);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return Date.now();
}
})()]}));


var G__60015 = seq__59825_60001;
var G__60016 = chunk__59826_60002;
var G__60017 = count__59827_60003;
var G__60018 = (i__59828_60004 + (1));
seq__59825_60001 = G__60015;
chunk__59826_60002 = G__60016;
count__59827_60003 = G__60017;
i__59828_60004 = G__60018;
continue;
} else {
var temp__5825__auto___60019 = cljs.core.seq(seq__59825_60001);
if(temp__5825__auto___60019){
var seq__59825_60020__$1 = temp__5825__auto___60019;
if(cljs.core.chunked_seq_QMARK_(seq__59825_60020__$1)){
var c__5694__auto___60021 = cljs.core.chunk_first(seq__59825_60020__$1);
var G__60022 = cljs.core.chunk_rest(seq__59825_60020__$1);
var G__60023 = c__5694__auto___60021;
var G__60024 = cljs.core.count(c__5694__auto___60021);
var G__60025 = (0);
seq__59825_60001 = G__60022;
chunk__59826_60002 = G__60023;
count__59827_60003 = G__60024;
i__59828_60004 = G__60025;
continue;
} else {
var vec__59848_60026 = cljs.core.first(seq__59825_60020__$1);
var id_60027 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59848_60026,(0),null);
var dataset_60028 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59848_60026,(1),null);
db.exec(({"sql": "INSERT INTO datasets (id, name, content, created_at) VALUES (?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_60027)),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset_60028);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),bb_web_ds_tools.workspaces.persistence_fx.transit_encode(dataset_60028),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"created-at","created-at",-89248644).cljs$core$IFn$_invoke$arity$1(dataset_60028);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return Date.now();
}
})()]}));


var G__60031 = cljs.core.next(seq__59825_60020__$1);
var G__60032 = null;
var G__60033 = (0);
var G__60034 = (0);
seq__59825_60001 = G__60031;
chunk__59826_60002 = G__60032;
count__59827_60003 = G__60033;
i__59828_60004 = G__60034;
continue;
}
} else {
}
}
break;
}

return db.exec("COMMIT;");
}catch (e59814){var e = e59814;
db.exec("ROLLBACK;");

throw e;
}});
/**
 * Loads datasets from the SQLite DB as a pure map.
 */
bb_web_ds_tools.workspaces.persistence_fx.load_datasets_from_db = (function bb_web_ds_tools$workspaces$persistence_fx$load_datasets_from_db(db){
var rows = db.exec(({"sql": "SELECT id, content FROM datasets", "rowMode": "array", "returnValue": "resultRows"}));
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__59879){
var vec__59880 = p__59879;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59880,(0),null);
var content = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59880,(1),null);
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
}catch (e59909){var e = e59909;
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
}catch (e59911){var e = e59911;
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
