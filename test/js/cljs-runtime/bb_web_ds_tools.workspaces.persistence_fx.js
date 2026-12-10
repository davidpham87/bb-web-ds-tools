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
var workspaces = (function (){var G__59346 = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"find","find",496279456),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.list(new cljs.core.Symbol(null,"pull","pull",779986722,null),new cljs.core.Symbol(null,"?e","?e",-1194391683,null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("workspace","id","workspace/id",1734778271),new cljs.core.Keyword("workspace","name","workspace/name",-1408521004),new cljs.core.Keyword("workspace","created-at","workspace/created-at",-1131011801),new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881)], null)),new cljs.core.Symbol(null,"...","...",-1926939749,null)], null),new cljs.core.Keyword(null,"where","where",-2044795965),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"?e","?e",-1194391683,null),new cljs.core.Keyword("workspace","id","workspace/id",1734778271)], null)], null);
var G__59347 = snapshot;
return (datascript.core.q.cljs$core$IFn$_invoke$arity$2 ? datascript.core.q.cljs$core$IFn$_invoke$arity$2(G__59346,G__59347) : datascript.core.q.call(null,G__59346,G__59347));
})();
var inputs = (function (){var G__59348 = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"find","find",496279456),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.list(new cljs.core.Symbol(null,"pull","pull",779986722,null),new cljs.core.Symbol(null,"?e","?e",-1194391683,null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("input","id","input/id",-1287388534),new cljs.core.Keyword("input","type","input/type",1543186790),new cljs.core.Keyword("input","name","input/name",1609508871),new cljs.core.Keyword("input","content","input/content",-159506254),new cljs.core.Keyword("input","metadata","input/metadata",1699910183),new cljs.core.Keyword("input","updated-at","input/updated-at",-1491743930),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("input","workspace","input/workspace",-660968483),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("workspace","id","workspace/id",1734778271)], null)], null)], null)),new cljs.core.Symbol(null,"...","...",-1926939749,null)], null),new cljs.core.Keyword(null,"where","where",-2044795965),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"?e","?e",-1194391683,null),new cljs.core.Keyword("input","id","input/id",-1287388534)], null)], null);
var G__59349 = snapshot;
return (datascript.core.q.cljs$core$IFn$_invoke$arity$2 ? datascript.core.q.cljs$core$IFn$_invoke$arity$2(G__59348,G__59349) : datascript.core.q.call(null,G__59348,G__59349));
})();
db.exec("BEGIN TRANSACTION;");

try{db.exec("DELETE FROM workspaces; DELETE FROM inputs;");

var seq__59351_59390 = cljs.core.seq(workspaces);
var chunk__59352_59391 = null;
var count__59353_59392 = (0);
var i__59354_59393 = (0);
while(true){
if((i__59354_59393 < count__59353_59392)){
var map__59357_59394 = chunk__59352_59391.cljs$core$IIndexed$_nth$arity$2(null,i__59354_59393);
var map__59357_59395__$1 = cljs.core.__destructure_map(map__59357_59394);
var id_59396 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59357_59395__$1,new cljs.core.Keyword("workspace","id","workspace/id",1734778271));
var name_59397 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59357_59395__$1,new cljs.core.Keyword("workspace","name","workspace/name",-1408521004));
var created_at_59398 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59357_59395__$1,new cljs.core.Keyword("workspace","created-at","workspace/created-at",-1131011801));
var updated_at_59399 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59357_59395__$1,new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881));
db.exec(({"sql": "INSERT INTO workspaces (id, name, created_at, updated_at) VALUES (?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59396)),(function (){var or__5162__auto__ = name_59397;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),(cljs.core.truth_(created_at_59398)?created_at_59398.getTime():(0)),(cljs.core.truth_(updated_at_59399)?updated_at_59399.getTime():(0))]}));


var G__59400 = seq__59351_59390;
var G__59401 = chunk__59352_59391;
var G__59402 = count__59353_59392;
var G__59403 = (i__59354_59393 + (1));
seq__59351_59390 = G__59400;
chunk__59352_59391 = G__59401;
count__59353_59392 = G__59402;
i__59354_59393 = G__59403;
continue;
} else {
var temp__5825__auto___59404 = cljs.core.seq(seq__59351_59390);
if(temp__5825__auto___59404){
var seq__59351_59405__$1 = temp__5825__auto___59404;
if(cljs.core.chunked_seq_QMARK_(seq__59351_59405__$1)){
var c__5694__auto___59406 = cljs.core.chunk_first(seq__59351_59405__$1);
var G__59407 = cljs.core.chunk_rest(seq__59351_59405__$1);
var G__59408 = c__5694__auto___59406;
var G__59409 = cljs.core.count(c__5694__auto___59406);
var G__59410 = (0);
seq__59351_59390 = G__59407;
chunk__59352_59391 = G__59408;
count__59353_59392 = G__59409;
i__59354_59393 = G__59410;
continue;
} else {
var map__59358_59411 = cljs.core.first(seq__59351_59405__$1);
var map__59358_59412__$1 = cljs.core.__destructure_map(map__59358_59411);
var id_59413 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59358_59412__$1,new cljs.core.Keyword("workspace","id","workspace/id",1734778271));
var name_59414 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59358_59412__$1,new cljs.core.Keyword("workspace","name","workspace/name",-1408521004));
var created_at_59415 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59358_59412__$1,new cljs.core.Keyword("workspace","created-at","workspace/created-at",-1131011801));
var updated_at_59416 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59358_59412__$1,new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881));
db.exec(({"sql": "INSERT INTO workspaces (id, name, created_at, updated_at) VALUES (?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59413)),(function (){var or__5162__auto__ = name_59414;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),(cljs.core.truth_(created_at_59415)?created_at_59415.getTime():(0)),(cljs.core.truth_(updated_at_59416)?updated_at_59416.getTime():(0))]}));


var G__59417 = cljs.core.next(seq__59351_59405__$1);
var G__59418 = null;
var G__59419 = (0);
var G__59420 = (0);
seq__59351_59390 = G__59417;
chunk__59352_59391 = G__59418;
count__59353_59392 = G__59419;
i__59354_59393 = G__59420;
continue;
}
} else {
}
}
break;
}

var seq__59359_59421 = cljs.core.seq(inputs);
var chunk__59360_59422 = null;
var count__59361_59423 = (0);
var i__59362_59424 = (0);
while(true){
if((i__59362_59424 < count__59361_59423)){
var map__59365_59425 = chunk__59360_59422.cljs$core$IIndexed$_nth$arity$2(null,i__59362_59424);
var map__59365_59426__$1 = cljs.core.__destructure_map(map__59365_59425);
var id_59427 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59365_59426__$1,new cljs.core.Keyword("input","id","input/id",-1287388534));
var workspace_59428 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59365_59426__$1,new cljs.core.Keyword("input","workspace","input/workspace",-660968483));
var type_59429 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59365_59426__$1,new cljs.core.Keyword("input","type","input/type",1543186790));
var name_59430 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59365_59426__$1,new cljs.core.Keyword("input","name","input/name",1609508871));
var content_59431 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59365_59426__$1,new cljs.core.Keyword("input","content","input/content",-159506254));
var metadata_59432 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59365_59426__$1,new cljs.core.Keyword("input","metadata","input/metadata",1699910183));
var updated_at_59433 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59365_59426__$1,new cljs.core.Keyword("input","updated-at","input/updated-at",-1491743930));
db.exec(({"sql": "INSERT INTO inputs (id, workspace_id, type, name, content, metadata, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59427)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(workspace_59428))),(((type_59429 instanceof cljs.core.Keyword))?cljs.core.subs.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type_59429)),(1)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type_59429))),(function (){var or__5162__auto__ = name_59430;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),(function (){var or__5162__auto__ = content_59431;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5162__auto__ = metadata_59432;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()], 0)),(cljs.core.truth_(updated_at_59433)?updated_at_59433.getTime():(0))]}));


var G__59434 = seq__59359_59421;
var G__59435 = chunk__59360_59422;
var G__59436 = count__59361_59423;
var G__59437 = (i__59362_59424 + (1));
seq__59359_59421 = G__59434;
chunk__59360_59422 = G__59435;
count__59361_59423 = G__59436;
i__59362_59424 = G__59437;
continue;
} else {
var temp__5825__auto___59440 = cljs.core.seq(seq__59359_59421);
if(temp__5825__auto___59440){
var seq__59359_59441__$1 = temp__5825__auto___59440;
if(cljs.core.chunked_seq_QMARK_(seq__59359_59441__$1)){
var c__5694__auto___59442 = cljs.core.chunk_first(seq__59359_59441__$1);
var G__59443 = cljs.core.chunk_rest(seq__59359_59441__$1);
var G__59444 = c__5694__auto___59442;
var G__59445 = cljs.core.count(c__5694__auto___59442);
var G__59446 = (0);
seq__59359_59421 = G__59443;
chunk__59360_59422 = G__59444;
count__59361_59423 = G__59445;
i__59362_59424 = G__59446;
continue;
} else {
var map__59366_59447 = cljs.core.first(seq__59359_59441__$1);
var map__59366_59448__$1 = cljs.core.__destructure_map(map__59366_59447);
var id_59449 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59366_59448__$1,new cljs.core.Keyword("input","id","input/id",-1287388534));
var workspace_59450 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59366_59448__$1,new cljs.core.Keyword("input","workspace","input/workspace",-660968483));
var type_59451 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59366_59448__$1,new cljs.core.Keyword("input","type","input/type",1543186790));
var name_59452 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59366_59448__$1,new cljs.core.Keyword("input","name","input/name",1609508871));
var content_59453 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59366_59448__$1,new cljs.core.Keyword("input","content","input/content",-159506254));
var metadata_59454 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59366_59448__$1,new cljs.core.Keyword("input","metadata","input/metadata",1699910183));
var updated_at_59455 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59366_59448__$1,new cljs.core.Keyword("input","updated-at","input/updated-at",-1491743930));
db.exec(({"sql": "INSERT INTO inputs (id, workspace_id, type, name, content, metadata, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59449)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(workspace_59450))),(((type_59451 instanceof cljs.core.Keyword))?cljs.core.subs.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type_59451)),(1)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type_59451))),(function (){var or__5162__auto__ = name_59452;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),(function (){var or__5162__auto__ = content_59453;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5162__auto__ = metadata_59454;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()], 0)),(cljs.core.truth_(updated_at_59455)?updated_at_59455.getTime():(0))]}));


var G__59460 = cljs.core.next(seq__59359_59441__$1);
var G__59461 = null;
var G__59462 = (0);
var G__59463 = (0);
seq__59359_59421 = G__59460;
chunk__59360_59422 = G__59461;
count__59361_59423 = G__59462;
i__59362_59424 = G__59463;
continue;
}
} else {
}
}
break;
}

return db.exec("COMMIT;");
}catch (e59350){var e = e59350;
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

var seq__59368_59464 = cljs.core.seq(datasets_map);
var chunk__59369_59465 = null;
var count__59370_59466 = (0);
var i__59371_59467 = (0);
while(true){
if((i__59371_59467 < count__59370_59466)){
var vec__59378_59468 = chunk__59369_59465.cljs$core$IIndexed$_nth$arity$2(null,i__59371_59467);
var id_59469 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59378_59468,(0),null);
var dataset_59470 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59378_59468,(1),null);
db.exec(({"sql": "INSERT INTO datasets (id, name, content, created_at) VALUES (?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59469)),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset_59470);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),bb_web_ds_tools.workspaces.persistence_fx.transit_encode(dataset_59470),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"created-at","created-at",-89248644).cljs$core$IFn$_invoke$arity$1(dataset_59470);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return Date.now();
}
})()]}));


var G__59471 = seq__59368_59464;
var G__59472 = chunk__59369_59465;
var G__59473 = count__59370_59466;
var G__59474 = (i__59371_59467 + (1));
seq__59368_59464 = G__59471;
chunk__59369_59465 = G__59472;
count__59370_59466 = G__59473;
i__59371_59467 = G__59474;
continue;
} else {
var temp__5825__auto___59475 = cljs.core.seq(seq__59368_59464);
if(temp__5825__auto___59475){
var seq__59368_59476__$1 = temp__5825__auto___59475;
if(cljs.core.chunked_seq_QMARK_(seq__59368_59476__$1)){
var c__5694__auto___59477 = cljs.core.chunk_first(seq__59368_59476__$1);
var G__59478 = cljs.core.chunk_rest(seq__59368_59476__$1);
var G__59479 = c__5694__auto___59477;
var G__59480 = cljs.core.count(c__5694__auto___59477);
var G__59481 = (0);
seq__59368_59464 = G__59478;
chunk__59369_59465 = G__59479;
count__59370_59466 = G__59480;
i__59371_59467 = G__59481;
continue;
} else {
var vec__59381_59482 = cljs.core.first(seq__59368_59476__$1);
var id_59483 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59381_59482,(0),null);
var dataset_59484 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59381_59482,(1),null);
db.exec(({"sql": "INSERT INTO datasets (id, name, content, created_at) VALUES (?, ?, ?, ?)", "bind": [(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id_59483)),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset_59484);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),bb_web_ds_tools.workspaces.persistence_fx.transit_encode(dataset_59484),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"created-at","created-at",-89248644).cljs$core$IFn$_invoke$arity$1(dataset_59484);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return Date.now();
}
})()]}));


var G__59485 = cljs.core.next(seq__59368_59476__$1);
var G__59486 = null;
var G__59487 = (0);
var G__59488 = (0);
seq__59368_59464 = G__59485;
chunk__59369_59465 = G__59486;
count__59370_59466 = G__59487;
i__59371_59467 = G__59488;
continue;
}
} else {
}
}
break;
}

return db.exec("COMMIT;");
}catch (e59367){var e = e59367;
db.exec("ROLLBACK;");

throw e;
}});
/**
 * Loads datasets from the SQLite DB as a pure map.
 */
bb_web_ds_tools.workspaces.persistence_fx.load_datasets_from_db = (function bb_web_ds_tools$workspaces$persistence_fx$load_datasets_from_db(db){
var rows = db.exec(({"sql": "SELECT id, content FROM datasets", "rowMode": "array", "returnValue": "resultRows"}));
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__59384){
var vec__59385 = p__59384;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59385,(0),null);
var content = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59385,(1),null);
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
}catch (e59388){var e = e59388;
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
}catch (e59389){var e = e59389;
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
