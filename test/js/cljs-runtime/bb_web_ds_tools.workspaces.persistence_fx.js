import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.workspaces.core.js";
import "./cljs.core.async.js";
import "./cljs.core.async.interop.js";
import "./clojure.string.js";
import "./cognitect.transit.js";
import "./datascript.core.js";
import "./re_frame.core.js";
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
var workspaces = (function (){var G__59297 = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"find","find",496279456),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.list(new cljs.core.Symbol(null,"pull","pull",779986722,null),new cljs.core.Symbol(null,"?e","?e",-1194391683,null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("workspace","id","workspace/id",1734778271),new cljs.core.Keyword("workspace","name","workspace/name",-1408521004),new cljs.core.Keyword("workspace","created-at","workspace/created-at",-1131011801),new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881)], null)),new cljs.core.Symbol(null,"...","...",-1926939749,null)], null),new cljs.core.Keyword(null,"where","where",-2044795965),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"?e","?e",-1194391683,null),new cljs.core.Keyword("workspace","id","workspace/id",1734778271)], null)], null);
var G__59298 = snapshot;
return (datascript.core.q.cljs$core$IFn$_invoke$arity$2 ? datascript.core.q.cljs$core$IFn$_invoke$arity$2(G__59297,G__59298) : datascript.core.q.call(null,G__59297,G__59298));
})();
var inputs = (function (){var G__59299 = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"find","find",496279456),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.list(new cljs.core.Symbol(null,"pull","pull",779986722,null),new cljs.core.Symbol(null,"?e","?e",-1194391683,null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("input","id","input/id",-1287388534),new cljs.core.Keyword("input","type","input/type",1543186790),new cljs.core.Keyword("input","name","input/name",1609508871),new cljs.core.Keyword("input","content","input/content",-159506254),new cljs.core.Keyword("input","metadata","input/metadata",1699910183),new cljs.core.Keyword("input","updated-at","input/updated-at",-1491743930),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("input","workspace","input/workspace",-660968483),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("workspace","id","workspace/id",1734778271)], null)], null)], null)),new cljs.core.Symbol(null,"...","...",-1926939749,null)], null),new cljs.core.Keyword(null,"where","where",-2044795965),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"?e","?e",-1194391683,null),new cljs.core.Keyword("input","id","input/id",-1287388534)], null)], null);
var G__59300 = snapshot;
return (datascript.core.q.cljs$core$IFn$_invoke$arity$2 ? datascript.core.q.cljs$core$IFn$_invoke$arity$2(G__59299,G__59300) : datascript.core.q.call(null,G__59299,G__59300));
})();
db.exec("BEGIN TRANSACTION;");

try{db.exec("DELETE FROM workspaces; DELETE FROM inputs;");

var seq__59302_59343 = cljs.core.seq(workspaces);
var chunk__59303_59344 = null;
var count__59304_59345 = (0);
var i__59305_59346 = (0);
while(true){
if((i__59305_59346 < count__59304_59345)){
var map__59308_59347 = chunk__59303_59344.cljs$core$IIndexed$_nth$arity$2(null,i__59305_59346);
var map__59308_59348__$1 = cljs.core.__destructure_map(map__59308_59347);
var id_59350 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59308_59348__$1,new cljs.core.Keyword("workspace","id","workspace/id",1734778271));
var name_59351 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59308_59348__$1,new cljs.core.Keyword("workspace","name","workspace/name",-1408521004));
var created_at_59352 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59308_59348__$1,new cljs.core.Keyword("workspace","created-at","workspace/created-at",-1131011801));
var updated_at_59353 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59308_59348__$1,new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881));
db.exec(({"sql": "INSERT INTO workspaces (id, name, created_at, updated_at) VALUES (?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59350)),(function (){var or__5162__auto__ = name_59351;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),(cljs.core.truth_(created_at_59352)?created_at_59352.getTime():(0)),(cljs.core.truth_(updated_at_59353)?updated_at_59353.getTime():(0))]}));


var G__59357 = seq__59302_59343;
var G__59358 = chunk__59303_59344;
var G__59359 = count__59304_59345;
var G__59360 = (i__59305_59346 + (1));
seq__59302_59343 = G__59357;
chunk__59303_59344 = G__59358;
count__59304_59345 = G__59359;
i__59305_59346 = G__59360;
continue;
} else {
var temp__5825__auto___59361 = cljs.core.seq(seq__59302_59343);
if(temp__5825__auto___59361){
var seq__59302_59362__$1 = temp__5825__auto___59361;
if(cljs.core.chunked_seq_QMARK_(seq__59302_59362__$1)){
var c__5694__auto___59363 = cljs.core.chunk_first(seq__59302_59362__$1);
var G__59364 = cljs.core.chunk_rest(seq__59302_59362__$1);
var G__59365 = c__5694__auto___59363;
var G__59366 = cljs.core.count(c__5694__auto___59363);
var G__59367 = (0);
seq__59302_59343 = G__59364;
chunk__59303_59344 = G__59365;
count__59304_59345 = G__59366;
i__59305_59346 = G__59367;
continue;
} else {
var map__59309_59368 = cljs.core.first(seq__59302_59362__$1);
var map__59309_59369__$1 = cljs.core.__destructure_map(map__59309_59368);
var id_59370 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59309_59369__$1,new cljs.core.Keyword("workspace","id","workspace/id",1734778271));
var name_59371 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59309_59369__$1,new cljs.core.Keyword("workspace","name","workspace/name",-1408521004));
var created_at_59372 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59309_59369__$1,new cljs.core.Keyword("workspace","created-at","workspace/created-at",-1131011801));
var updated_at_59373 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59309_59369__$1,new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881));
db.exec(({"sql": "INSERT INTO workspaces (id, name, created_at, updated_at) VALUES (?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59370)),(function (){var or__5162__auto__ = name_59371;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),(cljs.core.truth_(created_at_59372)?created_at_59372.getTime():(0)),(cljs.core.truth_(updated_at_59373)?updated_at_59373.getTime():(0))]}));


var G__59374 = cljs.core.next(seq__59302_59362__$1);
var G__59375 = null;
var G__59376 = (0);
var G__59377 = (0);
seq__59302_59343 = G__59374;
chunk__59303_59344 = G__59375;
count__59304_59345 = G__59376;
i__59305_59346 = G__59377;
continue;
}
} else {
}
}
break;
}

var seq__59310_59378 = cljs.core.seq(inputs);
var chunk__59311_59379 = null;
var count__59312_59380 = (0);
var i__59313_59381 = (0);
while(true){
if((i__59313_59381 < count__59312_59380)){
var map__59316_59382 = chunk__59311_59379.cljs$core$IIndexed$_nth$arity$2(null,i__59313_59381);
var map__59316_59383__$1 = cljs.core.__destructure_map(map__59316_59382);
var id_59384 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59316_59383__$1,new cljs.core.Keyword("input","id","input/id",-1287388534));
var workspace_59385 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59316_59383__$1,new cljs.core.Keyword("input","workspace","input/workspace",-660968483));
var type_59386 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59316_59383__$1,new cljs.core.Keyword("input","type","input/type",1543186790));
var name_59387 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59316_59383__$1,new cljs.core.Keyword("input","name","input/name",1609508871));
var content_59388 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59316_59383__$1,new cljs.core.Keyword("input","content","input/content",-159506254));
var metadata_59389 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59316_59383__$1,new cljs.core.Keyword("input","metadata","input/metadata",1699910183));
var updated_at_59390 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59316_59383__$1,new cljs.core.Keyword("input","updated-at","input/updated-at",-1491743930));
db.exec(({"sql": "INSERT INTO inputs (id, workspace_id, type, name, content, metadata, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59384)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(workspace_59385))),(((type_59386 instanceof cljs.core.Keyword))?cljs.core.subs.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type_59386)),(1)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type_59386))),(function (){var or__5162__auto__ = name_59387;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),(function (){var or__5162__auto__ = content_59388;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5162__auto__ = metadata_59389;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()], 0)),(cljs.core.truth_(updated_at_59390)?updated_at_59390.getTime():(0))]}));


var G__59391 = seq__59310_59378;
var G__59392 = chunk__59311_59379;
var G__59393 = count__59312_59380;
var G__59394 = (i__59313_59381 + (1));
seq__59310_59378 = G__59391;
chunk__59311_59379 = G__59392;
count__59312_59380 = G__59393;
i__59313_59381 = G__59394;
continue;
} else {
var temp__5825__auto___59395 = cljs.core.seq(seq__59310_59378);
if(temp__5825__auto___59395){
var seq__59310_59396__$1 = temp__5825__auto___59395;
if(cljs.core.chunked_seq_QMARK_(seq__59310_59396__$1)){
var c__5694__auto___59397 = cljs.core.chunk_first(seq__59310_59396__$1);
var G__59398 = cljs.core.chunk_rest(seq__59310_59396__$1);
var G__59399 = c__5694__auto___59397;
var G__59400 = cljs.core.count(c__5694__auto___59397);
var G__59401 = (0);
seq__59310_59378 = G__59398;
chunk__59311_59379 = G__59399;
count__59312_59380 = G__59400;
i__59313_59381 = G__59401;
continue;
} else {
var map__59317_59402 = cljs.core.first(seq__59310_59396__$1);
var map__59317_59403__$1 = cljs.core.__destructure_map(map__59317_59402);
var id_59404 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59317_59403__$1,new cljs.core.Keyword("input","id","input/id",-1287388534));
var workspace_59405 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59317_59403__$1,new cljs.core.Keyword("input","workspace","input/workspace",-660968483));
var type_59406 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59317_59403__$1,new cljs.core.Keyword("input","type","input/type",1543186790));
var name_59407 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59317_59403__$1,new cljs.core.Keyword("input","name","input/name",1609508871));
var content_59408 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59317_59403__$1,new cljs.core.Keyword("input","content","input/content",-159506254));
var metadata_59409 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59317_59403__$1,new cljs.core.Keyword("input","metadata","input/metadata",1699910183));
var updated_at_59410 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59317_59403__$1,new cljs.core.Keyword("input","updated-at","input/updated-at",-1491743930));
db.exec(({"sql": "INSERT INTO inputs (id, workspace_id, type, name, content, metadata, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59404)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(workspace_59405))),(((type_59406 instanceof cljs.core.Keyword))?cljs.core.subs.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type_59406)),(1)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type_59406))),(function (){var or__5162__auto__ = name_59407;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),(function (){var or__5162__auto__ = content_59408;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5162__auto__ = metadata_59409;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()], 0)),(cljs.core.truth_(updated_at_59410)?updated_at_59410.getTime():(0))]}));


var G__59411 = cljs.core.next(seq__59310_59396__$1);
var G__59412 = null;
var G__59413 = (0);
var G__59414 = (0);
seq__59310_59378 = G__59411;
chunk__59311_59379 = G__59412;
count__59312_59380 = G__59413;
i__59313_59381 = G__59414;
continue;
}
} else {
}
}
break;
}

return db.exec("COMMIT;");
}catch (e59301){var e = e59301;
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

var seq__59319_59415 = cljs.core.seq(datasets_map);
var chunk__59320_59416 = null;
var count__59321_59417 = (0);
var i__59322_59418 = (0);
while(true){
if((i__59322_59418 < count__59321_59417)){
var vec__59329_59419 = chunk__59320_59416.cljs$core$IIndexed$_nth$arity$2(null,i__59322_59418);
var id_59420 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59329_59419,(0),null);
var dataset_59421 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59329_59419,(1),null);
db.exec(({"sql": "INSERT INTO datasets (id, name, content, created_at) VALUES (?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59420)),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset_59421);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),bb_web_ds_tools.workspaces.persistence_fx.transit_encode(dataset_59421),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"created-at","created-at",-89248644).cljs$core$IFn$_invoke$arity$1(dataset_59421);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return Date.now();
}
})()]}));


var G__59422 = seq__59319_59415;
var G__59423 = chunk__59320_59416;
var G__59424 = count__59321_59417;
var G__59425 = (i__59322_59418 + (1));
seq__59319_59415 = G__59422;
chunk__59320_59416 = G__59423;
count__59321_59417 = G__59424;
i__59322_59418 = G__59425;
continue;
} else {
var temp__5825__auto___59426 = cljs.core.seq(seq__59319_59415);
if(temp__5825__auto___59426){
var seq__59319_59427__$1 = temp__5825__auto___59426;
if(cljs.core.chunked_seq_QMARK_(seq__59319_59427__$1)){
var c__5694__auto___59428 = cljs.core.chunk_first(seq__59319_59427__$1);
var G__59429 = cljs.core.chunk_rest(seq__59319_59427__$1);
var G__59430 = c__5694__auto___59428;
var G__59431 = cljs.core.count(c__5694__auto___59428);
var G__59432 = (0);
seq__59319_59415 = G__59429;
chunk__59320_59416 = G__59430;
count__59321_59417 = G__59431;
i__59322_59418 = G__59432;
continue;
} else {
var vec__59332_59433 = cljs.core.first(seq__59319_59427__$1);
var id_59434 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59332_59433,(0),null);
var dataset_59435 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59332_59433,(1),null);
db.exec(({"sql": "INSERT INTO datasets (id, name, content, created_at) VALUES (?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59434)),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset_59435);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),bb_web_ds_tools.workspaces.persistence_fx.transit_encode(dataset_59435),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"created-at","created-at",-89248644).cljs$core$IFn$_invoke$arity$1(dataset_59435);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return Date.now();
}
})()]}));


var G__59436 = cljs.core.next(seq__59319_59427__$1);
var G__59437 = null;
var G__59438 = (0);
var G__59439 = (0);
seq__59319_59415 = G__59436;
chunk__59320_59416 = G__59437;
count__59321_59417 = G__59438;
i__59322_59418 = G__59439;
continue;
}
} else {
}
}
break;
}

return db.exec("COMMIT;");
}catch (e59318){var e = e59318;
db.exec("ROLLBACK;");

throw e;
}});
/**
 * Loads datasets from the SQLite DB as a pure map.
 */
bb_web_ds_tools.workspaces.persistence_fx.load_datasets_from_db = (function bb_web_ds_tools$workspaces$persistence_fx$load_datasets_from_db(db){
var rows = db.exec(({"sql": "SELECT id, content FROM datasets", "rowMode": "array", "returnValue": "resultRows"}));
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__59335){
var vec__59336 = p__59335;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59336,(0),null);
var content = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59336,(1),null);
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
}catch (e59339){var e = e59339;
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
}catch (e59340){var e = e59340;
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
