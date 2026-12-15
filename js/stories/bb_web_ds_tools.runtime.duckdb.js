var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./shadow.js.shim.module$$duckdb$duckdb_wasm.js");
require("./clojure.string.js");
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
var module$shadow_js_shim_module$$bokuweb$zstd_wasm=$CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm || ($CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm = {});
var malli=$CLJS.malli || ($CLJS.malli = {});
var module$shadow_js_shim_module$$duckdb$duckdb_wasm=$CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm || ($CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api = {});
var com=$CLJS.com || ($CLJS.com = {});

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.runtime.duckdb.js");

goog.provide('bb_web_ds_tools.runtime.duckdb');
goog.scope(function(){
  bb_web_ds_tools.runtime.duckdb.goog$module$goog$object = goog.module.get('goog.object');
});
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.runtime !== 'undefined') && (typeof bb_web_ds_tools.runtime.duckdb !== 'undefined') && (typeof bb_web_ds_tools.runtime.duckdb.state !== 'undefined')){
} else {
bb_web_ds_tools.runtime.duckdb.state = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"idle","idle",-2007156861),new cljs.core.Keyword(null,"db","db",993250759),null,new cljs.core.Keyword(null,"conn","conn",278309663),null,new cljs.core.Keyword(null,"worker","worker",938239996),null,new cljs.core.Keyword(null,"tables","tables",1334623052),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"error","error",-978969032),null], null));
}
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.runtime !== 'undefined') && (typeof bb_web_ds_tools.runtime.duckdb !== 'undefined') && (typeof bb_web_ds_tools.runtime.duckdb.pending_init !== 'undefined')){
} else {
bb_web_ds_tools.runtime.duckdb.pending_init = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.runtime !== 'undefined') && (typeof bb_web_ds_tools.runtime.duckdb !== 'undefined') && (typeof bb_web_ds_tools.runtime.duckdb.worker_object_url !== 'undefined')){
} else {
bb_web_ds_tools.runtime.duckdb.worker_object_url = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
/**
 * Returns the current DuckDB-WASM lifecycle status keyword.
 */
bb_web_ds_tools.runtime.duckdb.status = (function bb_web_ds_tools$runtime$duckdb$status(){
return new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(bb_web_ds_tools.runtime.duckdb.state));
});
/**
 * Returns true when DuckDB-WASM is initialized with an active connection.
 */
bb_web_ds_tools.runtime.duckdb.ready_QMARK_ = (function bb_web_ds_tools$runtime$duckdb$ready_QMARK_(){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(bb_web_ds_tools.runtime.duckdb.state)))) && ((!((new cljs.core.Keyword(null,"conn","conn",278309663).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(bb_web_ds_tools.runtime.duckdb.state)) == null)))));
});
/**
 * Returns the map of registered DuckDB tables keyed by sanitized table name.
 */
bb_web_ds_tools.runtime.duckdb.registered_tables = (function bb_web_ds_tools$runtime$duckdb$registered_tables(){
return new cljs.core.Keyword(null,"tables","tables",1334623052).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(bb_web_ds_tools.runtime.duckdb.state));
});
/**
 * Normalizes an arbitrary string or ident into a lowercase DuckDB table name.
 * Non-alphanumeric/underscore runs become `_`, leading/trailing `_` are trimmed,
 * digit-prefixed names get `t_`, and blank/empty names fall back to "dataset".
 */
bb_web_ds_tools.runtime.duckdb.sanitize_table_name = (function bb_web_ds_tools$runtime$duckdb$sanitize_table_name(s){
var raw = (((s == null))?"":((cljs.core.ident_QMARK_(s))?(function (){var temp__5823__auto__ = cljs.core.namespace(s);
if(cljs.core.truth_(temp__5823__auto__)){
var ns_part = temp__5823__auto__;
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns_part)+"_"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(s)));
} else {
return cljs.core.name(s);
}
})():(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(s))
));
var cleaned = clojure.string.replace(clojure.string.replace(clojure.string.lower_case(raw),/[^a-z0-9_]+/,"_"),/^_+|_+$/,"");
if(clojure.string.blank_QMARK_(cleaned)){
return "dataset";
} else {
if(cljs.core.truth_(cljs.core.re_find(/^[0-9]/,cleaned))){
return (""+"t_"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cleaned));
} else {
return cleaned;

}
}
});
/**
 * Quotes a SQL identifier with double quotes, escaping internal `"` as `""`.
 */
bb_web_ds_tools.runtime.duckdb.quote_ident = (function bb_web_ds_tools$runtime$duckdb$quote_ident(s){
var raw = (((s == null))?"":((cljs.core.ident_QMARK_(s))?(function (){var temp__5823__auto__ = cljs.core.namespace(s);
if(cljs.core.truth_(temp__5823__auto__)){
var ns_part = temp__5823__auto__;
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns_part)+"/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(s)));
} else {
return cljs.core.name(s);
}
})():(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(s))
));
return (""+"\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace(raw,"\"","\"\""))+"\"");
});
/**
 * Wraps a value in single quotes as a SQL string literal, escaping `'` as `''`.
 */
bb_web_ds_tools.runtime.duckdb.escape_sql_literal = (function bb_web_ds_tools$runtime$duckdb$escape_sql_literal(s){
return (""+"'"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((((s == null))?"":s))),"'","''"))+"'");
});
/**
 * Builds `{:data-sql ... :count-sql ...}` for server/WASM-side filtering,
 * sorting, and pagination.
 */
bb_web_ds_tools.runtime.duckdb.build_page_query = (function bb_web_ds_tools$runtime$duckdb$build_page_query(p__35472){
var map__35473 = p__35472;
var map__35473__$1 = cljs.core.__destructure_map(map__35473);
var table = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35473__$1,new cljs.core.Keyword(null,"table","table",-564943036));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35473__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
var filters = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35473__$1,new cljs.core.Keyword(null,"filters","filters",974726919));
var sort_col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35473__$1,new cljs.core.Keyword(null,"sort-col","sort-col",-718754882));
var sort_dir = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35473__$1,new cljs.core.Keyword(null,"sort-dir","sort-dir",35994757));
var page = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35473__$1,new cljs.core.Keyword(null,"page","page",849072397));
var rows_per_page = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35473__$1,new cljs.core.Keyword(null,"rows-per-page","rows-per-page",249655959));
var quoted_table = bb_web_ds_tools.runtime.duckdb.quote_ident(bb_web_ds_tools.runtime.duckdb.sanitize_table_name(table));
var select_cols = ((cljs.core.seq(columns))?clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",cljs.core.map.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.runtime.duckdb.quote_ident,columns)):"*");
var where_parts = cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (p__35484){
var vec__35485 = p__35484;
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35485,(0),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35485,(1),null);
var v = (((!((val == null))))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(val)):null);
if(cljs.core.truth_((function (){var and__5160__auto__ = v;
if(cljs.core.truth_(and__5160__auto__)){
return (!(clojure.string.blank_QMARK_(v)));
} else {
return and__5160__auto__;
}
})())){
return (""+"CAST("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.quote_ident(col))+" AS VARCHAR) ILIKE "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.escape_sql_literal((""+"%"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)+"%"))));
} else {
return null;
}
}),filters);
var where_sql = ((cljs.core.seq(where_parts))?(""+" WHERE "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(" AND ",where_parts))):"");
var order_sql = (((((!((sort_col == null)))) && ((!(((typeof sort_col === 'string') && (clojure.string.blank_QMARK_(sort_col))))))))?(function (){var dir_kw = (((sort_dir instanceof cljs.core.Keyword))?sort_dir:((typeof sort_dir === 'string')?cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(clojure.string.lower_case(sort_dir)):new cljs.core.Keyword(null,"asc","asc",356854569)
));
var dir = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(dir_kw,new cljs.core.Keyword(null,"desc","desc",2093485764)))?"DESC":"ASC");
return (""+" ORDER BY "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.quote_ident(sort_col))+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(dir));
})():null);
var limit_n = cljs.core.max.cljs$core$IFn$_invoke$arity$2((1),((function (){var or__5162__auto__ = rows_per_page;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (25);
}
})() | 0));
var page_n = cljs.core.max.cljs$core$IFn$_invoke$arity$2((0),((function (){var or__5162__auto__ = page;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})() | 0));
var offset_n = (page_n * limit_n);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-sql","data-sql",1472239065),(""+"SELECT "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(select_cols)+" FROM "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(quoted_table)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(where_sql)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(order_sql)+" LIMIT "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(limit_n)+" OFFSET "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(offset_n)),new cljs.core.Keyword(null,"count-sql","count-sql",-574031723),(""+"SELECT COUNT(*) AS total FROM "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(quoted_table)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(where_sql))], null);
});
bb_web_ds_tools.runtime.duckdb.max_arrow_depth = (16);
bb_web_ds_tools.runtime.duckdb.arrow_coll__GT_clj = (function bb_web_ds_tools$runtime$duckdb$arrow_coll__GT_clj(v,depth){
var next_depth = (depth + (1));
if(cljs.core.map_QMARK_(v)){
return cljs.core.reduce_kv((function (acc,k,val){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,((typeof k === 'string')?cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(k):k),(bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2 ? bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2(val,next_depth) : bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.call(null,val,next_depth)));
}),cljs.core.PersistentArrayMap.EMPTY,v);
} else {
if(cljs.core.vector_QMARK_(v)){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__35495_SHARP_){
return (bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2 ? bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2(p1__35495_SHARP_,next_depth) : bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.call(null,p1__35495_SHARP_,next_depth));
}),v);
} else {
if(cljs.core.coll_QMARK_(v)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p1__35496_SHARP_){
return (bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2 ? bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2(p1__35496_SHARP_,next_depth) : bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.call(null,p1__35496_SHARP_,next_depth));
})),v);
} else {
if(cljs.core.truth_(Array.isArray(v))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__35497_SHARP_){
return (bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2 ? bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2(p1__35497_SHARP_,next_depth) : bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.call(null,p1__35497_SHARP_,next_depth));
}),cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(v));
} else {
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__35498_SHARP_){
return (bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2 ? bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2(p1__35498_SHARP_,next_depth) : bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.call(null,p1__35498_SHARP_,next_depth));
}),cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(Array.from(v)));

}
}
}
}
});
bb_web_ds_tools.runtime.duckdb.arrow_obj__GT_clj = (function bb_web_ds_tools$runtime$duckdb$arrow_obj__GT_clj(v,depth){
var next_depth = (depth + (1));
if(cljs.core.fn_QMARK_((v["toJSON"]))){
var G__35508 = cljs.core.js_invoke(v,"toJSON");
var G__35509 = next_depth;
return (bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2 ? bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2(G__35508,G__35509) : bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.call(null,G__35508,G__35509));
} else {
if(cljs.core.object_QMARK_(v)){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,k){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(k),(function (){var G__35510 = (v[k]);
var G__35511 = next_depth;
return (bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2 ? bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2(G__35510,G__35511) : bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.call(null,G__35510,G__35511));
})());
}),cljs.core.PersistentArrayMap.EMPTY,Object.keys(v));
} else {
return v;

}
}
});
/**
 * Recursively converts Arrow/DuckDB JS values into immutable CLJS values,
 * guarded against cyclic `toJSON` objects beyond depth 16.
 */
bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj = (function bb_web_ds_tools$runtime$duckdb$arrow_value__GT_clj(var_args){
var G__35515 = arguments.length;
switch (G__35515) {
case 1:
return bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$1 = (function (v){
return bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2(v,(0));
}));

(bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$2 = (function (v,depth){
if((v == null)){
return null;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(goog.typeOf(v),"bigint")){
var n = Number(v);
if((Math.abs(n) <= Number.MAX_SAFE_INTEGER)){
return n;
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v));
}
} else {
if(((typeof v === 'string') || (((typeof v === 'number') || (((cljs.core.boolean_QMARK_(v)) || ((((v instanceof cljs.core.Keyword)) || ((v instanceof cljs.core.Symbol)))))))))){
return v;
} else {
if((depth >= bb_web_ds_tools.runtime.duckdb.max_arrow_depth)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v));
} else {
if((v instanceof Date)){
return v.toISOString();
} else {
if(cljs.core.truth_((v[Symbol["for"]("isArrowBigNum")]))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v));
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = cljs.core.map_QMARK_(v);
if(or__5162__auto__){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = cljs.core.coll_QMARK_(v);
if(or__5162__auto____$1){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = Array.isArray(v);
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
return ArrayBuffer.isView(v);
}
}
}
})())){
return bb_web_ds_tools.runtime.duckdb.arrow_coll__GT_clj(v,depth);
} else {
return bb_web_ds_tools.runtime.duckdb.arrow_obj__GT_clj(v,depth);

}
}
}
}
}
}
}
}));

(bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$lang$maxFixedArity = 2);

/**
 * Extracts column keywords, column names, and converted CLJS row maps from an
 * Apache Arrow Table into `{:columns :column-names :rows :row-count :elapsed-ms}`.
 */
bb_web_ds_tools.runtime.duckdb.arrow_table__GT_result = (function bb_web_ds_tools$runtime$duckdb$arrow_table__GT_result(table,elapsed_ms){
if(cljs.core.not(table)){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"columns","columns",1998437288),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"column-names","column-names",1982574647),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"rows","rows",850049680),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"row-count","row-count",1060167988),(0),new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978),elapsed_ms], null);
} else {
var schema = (table["schema"]);
var fields_arr = (cljs.core.truth_(schema)?(schema["fields"]):null);
var col_names = (cljs.core.truth_(fields_arr)?cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (f){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((f["name"])));
}),cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(fields_arr)):cljs.core.PersistentVector.EMPTY);
var cols = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.keyword,col_names);
var raw_rows = ((cljs.core.fn_QMARK_((table["toArray"])))?cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(cljs.core.js_invoke(table,"toArray")):cljs.core.PersistentVector.EMPTY);
var rows = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (row){
var json_obj = (cljs.core.truth_((function (){var and__5160__auto__ = row;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.fn_QMARK_((row["toJSON"]));
} else {
return and__5160__auto__;
}
})())?cljs.core.js_invoke(row,"toJSON"):row);
return bb_web_ds_tools.runtime.duckdb.arrow_value__GT_clj.cljs$core$IFn$_invoke$arity$1(json_obj);
}),raw_rows);
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"columns","columns",1998437288),cols,new cljs.core.Keyword(null,"column-names","column-names",1982574647),col_names,new cljs.core.Keyword(null,"rows","rows",850049680),rows,new cljs.core.Keyword(null,"row-count","row-count",1060167988),cljs.core.count(rows),new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978),elapsed_ms], null);
}
});
bb_web_ds_tools.runtime.duckdb.now_ms = (function bb_web_ds_tools$runtime$duckdb$now_ms(){
if((((typeof performance !== 'undefined')) && (cljs.core.fn_QMARK_(bb_web_ds_tools.runtime.duckdb.goog$module$goog$object.get(performance,"now"))))){
return performance.now();
} else {
return Date.now();
}
});
bb_web_ds_tools.runtime.duckdb.error_message = (function bb_web_ds_tools$runtime$duckdb$error_message(err){
if((err == null)){
return "Unknown DuckDB error";
} else {
if(typeof err === 'string'){
return err;
} else {
var or__5162__auto__ = bb_web_ds_tools.runtime.duckdb.goog$module$goog$object.get(err,"message");
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err));
}

}
}
});
bb_web_ds_tools.runtime.duckdb.revoke_worker_url_BANG_ = (function bb_web_ds_tools$runtime$duckdb$revoke_worker_url_BANG_(){
var temp__5825__auto__ = cljs.core.deref(bb_web_ds_tools.runtime.duckdb.worker_object_url);
if(cljs.core.truth_(temp__5825__auto__)){
var url = temp__5825__auto__;
cljs.core.reset_BANG_(bb_web_ds_tools.runtime.duckdb.worker_object_url,null);

if((((typeof URL !== 'undefined')) && (cljs.core.fn_QMARK_(bb_web_ds_tools.runtime.duckdb.goog$module$goog$object.get(URL,"revokeObjectURL"))))){
try{return URL.revokeObjectURL(url);
}catch (e35536){var _ = e35536;
return null;
}} else {
return null;
}
} else {
return null;
}
});
bb_web_ds_tools.runtime.duckdb.create_browser_worker = (function bb_web_ds_tools$runtime$duckdb$create_browser_worker(bundle){
var main_worker = bb_web_ds_tools.runtime.duckdb.goog$module$goog$object.get(bundle,"mainWorker");
if(clojure.string.blank_QMARK_((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = main_worker;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})())))){
throw (new Error("DuckDB bundle does not define mainWorker"));
} else {
}

var script = (""+"importScripts("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(JSON.stringify(main_worker))+");");
var blob = (new Blob([script],({"type": "application/javascript"})));
var worker_url = URL.createObjectURL(blob);
var worker = (new Worker(worker_url));
cljs.core.reset_BANG_(bb_web_ds_tools.runtime.duckdb.worker_object_url,worker_url);

return worker;
});
bb_web_ds_tools.runtime.duckdb.default_logger = (function bb_web_ds_tools$runtime$duckdb$default_logger(){
var ConsoleLogger = bb_web_ds_tools.runtime.duckdb.goog$module$goog$object.get(shadow.js.shim.module$$duckdb$duckdb_wasm,"ConsoleLogger");
var LogLevel = bb_web_ds_tools.runtime.duckdb.goog$module$goog$object.get(shadow.js.shim.module$$duckdb$duckdb_wasm,"LogLevel");
var warn_level = (cljs.core.truth_(LogLevel)?bb_web_ds_tools.runtime.duckdb.goog$module$goog$object.get(LogLevel,"WARNING"):(3));
return (new ConsoleLogger(warn_level));
});
/**
 * Idempotently initializes the DuckDB-WASM worker and database connection.
 * Optional `opts` map supports custom `:bundle`, `:worker`, `:db`, `:logger`,
 * and `:skip-instantiate?` for testing or custom hosting.
 */
bb_web_ds_tools.runtime.duckdb.init_BANG_ = (function bb_web_ds_tools$runtime$duckdb$init_BANG_(var_args){
var G__35554 = arguments.length;
switch (G__35554) {
case 0:
return bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0 = (function (){
return bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$1(null);
}));

(bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$1 = (function (opts){
if(bb_web_ds_tools.runtime.duckdb.ready_QMARK_()){
return Promise.resolve(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(bb_web_ds_tools.runtime.duckdb.state)),new cljs.core.Keyword(null,"conn","conn",278309663),new cljs.core.Keyword(null,"conn","conn",278309663).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(bb_web_ds_tools.runtime.duckdb.state))], null));
} else {
if(cljs.core.truth_(cljs.core.deref(bb_web_ds_tools.runtime.duckdb.pending_init))){
return cljs.core.deref(bb_web_ds_tools.runtime.duckdb.pending_init);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(bb_web_ds_tools.runtime.duckdb.state,cljs.core.assoc,new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"initializing","initializing",1479340450),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null], 0));

var p = (cljs.core.truth_(new cljs.core.Keyword(null,"bundle","bundle",-1741503734).cljs$core$IFn$_invoke$arity$1(opts))?Promise.resolve(new cljs.core.Keyword(null,"bundle","bundle",-1741503734).cljs$core$IFn$_invoke$arity$1(opts)):(cljs.core.truth_(new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(opts))?Promise.resolve(({})):(function (){var bundles = cljs.core.js_invoke(shadow.js.shim.module$$duckdb$duckdb_wasm,"getJsDelivrBundles");
return cljs.core.js_invoke.cljs$core$IFn$_invoke$arity$variadic(shadow.js.shim.module$$duckdb$duckdb_wasm,"selectBundle",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bundles], 0));
})()
)).then((function (bundle){
var worker = ((cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"worker","worker",938239996)))?new cljs.core.Keyword(null,"worker","worker",938239996).cljs$core$IFn$_invoke$arity$1(opts):(cljs.core.truth_(new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(opts))?null:bb_web_ds_tools.runtime.duckdb.create_browser_worker(bundle)
));
var logger = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"logger","logger",-220675947).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.runtime.duckdb.default_logger();
}
})();
var AsyncDuckDB = bb_web_ds_tools.runtime.duckdb.goog$module$goog$object.get(shadow.js.shim.module$$duckdb$duckdb_wasm,"AsyncDuckDB");
var db = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (new AsyncDuckDB(logger,worker));
}
})();
var main_mod = (cljs.core.truth_(bundle)?bb_web_ds_tools.runtime.duckdb.goog$module$goog$object.get(bundle,"mainModule"):null);
var pthread_w = (cljs.core.truth_(bundle)?bb_web_ds_tools.runtime.duckdb.goog$module$goog$object.get(bundle,"pthreadWorker"):null);
return ((((cljs.core.fn_QMARK_(bb_web_ds_tools.runtime.duckdb.goog$module$goog$object.get(db,"instantiate"))) && (cljs.core.not(new cljs.core.Keyword(null,"skip-instantiate?","skip-instantiate?",595241656).cljs$core$IFn$_invoke$arity$1(opts)))))?cljs.core.js_invoke.cljs$core$IFn$_invoke$arity$variadic(db,"instantiate",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([main_mod,pthread_w], 0)):Promise.resolve(null)).then((function (_){
bb_web_ds_tools.runtime.duckdb.revoke_worker_url_BANG_();

return cljs.core.js_invoke(db,"connect");
})).then((function (conn){
cljs.core.reset_BANG_(bb_web_ds_tools.runtime.duckdb.pending_init,null);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(bb_web_ds_tools.runtime.duckdb.state,cljs.core.assoc,new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"db","db",993250759),db,new cljs.core.Keyword(null,"conn","conn",278309663),conn,new cljs.core.Keyword(null,"worker","worker",938239996),worker,new cljs.core.Keyword(null,"error","error",-978969032),null], 0));

return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),db,new cljs.core.Keyword(null,"conn","conn",278309663),conn], null);
})).catch((function (err){
if(cljs.core.truth_((function (){var and__5160__auto__ = worker;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.fn_QMARK_(bb_web_ds_tools.runtime.duckdb.goog$module$goog$object.get(worker,"terminate"));
} else {
return and__5160__auto__;
}
})())){
try{cljs.core.js_invoke(worker,"terminate");
}catch (e35579){var __35618 = e35579;
}} else {
}

return Promise.reject(err);
}));
})).catch((function (err){
cljs.core.reset_BANG_(bb_web_ds_tools.runtime.duckdb.pending_init,null);

bb_web_ds_tools.runtime.duckdb.revoke_worker_url_BANG_();

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(bb_web_ds_tools.runtime.duckdb.state,cljs.core.assoc,new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"db","db",993250759),null,new cljs.core.Keyword(null,"conn","conn",278309663),null,new cljs.core.Keyword(null,"worker","worker",938239996),null,new cljs.core.Keyword(null,"error","error",-978969032),bb_web_ds_tools.runtime.duckdb.error_message(err)], 0));

return Promise.reject(err);
}));
cljs.core.reset_BANG_(bb_web_ds_tools.runtime.duckdb.pending_init,p);

return p;

}
}
}));

(bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$lang$maxFixedArity = 1);

/**
 * Executes a SQL query on DuckDB-WASM and resolves to an `arrow-table->result` map.
 */
bb_web_ds_tools.runtime.duckdb.query_BANG_ = (function bb_web_ds_tools$runtime$duckdb$query_BANG_(sql){
return bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0().then((function (p__35580){
var map__35581 = p__35580;
var map__35581__$1 = cljs.core.__destructure_map(map__35581);
var conn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35581__$1,new cljs.core.Keyword(null,"conn","conn",278309663));
var t0 = bb_web_ds_tools.runtime.duckdb.now_ms();
return cljs.core.js_invoke.cljs$core$IFn$_invoke$arity$variadic(conn,"query",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sql], 0)).then((function (table){
return bb_web_ds_tools.runtime.duckdb.arrow_table__GT_result(table,(bb_web_ds_tools.runtime.duckdb.now_ms() - t0));
}));
}));
});
bb_web_ds_tools.runtime.duckdb.register_file_and_create_table_BANG_ = (function bb_web_ds_tools$runtime$duckdb$register_file_and_create_table_BANG_(table_name,ext,text,read_fn_sql){
var safe_name = bb_web_ds_tools.runtime.duckdb.sanitize_table_name(table_name);
var fname = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(safe_name)+"."+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ext));
var quoted_t = bb_web_ds_tools.runtime.duckdb.quote_ident(safe_name);
var t0 = bb_web_ds_tools.runtime.duckdb.now_ms();
return bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0().then((function (p__35584){
var map__35585 = p__35584;
var map__35585__$1 = cljs.core.__destructure_map(map__35585);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35585__$1,new cljs.core.Keyword(null,"db","db",993250759));
var conn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35585__$1,new cljs.core.Keyword(null,"conn","conn",278309663));
return cljs.core.js_invoke.cljs$core$IFn$_invoke$arity$variadic(db,"registerFileText",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fname,(function (){var or__5162__auto__ = text;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()], 0)).then((function (_){
return cljs.core.js_invoke.cljs$core$IFn$_invoke$arity$variadic(conn,"query",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+"CREATE OR REPLACE TABLE "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(quoted_t)+" AS SELECT * FROM "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(read_fn_sql)+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.escape_sql_literal(fname))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ext,"csv"))?", header=true":null))+")")], 0));
})).then((function (_){
return cljs.core.js_invoke.cljs$core$IFn$_invoke$arity$variadic(conn,"query",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+"SELECT COUNT(*) AS cnt FROM "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(quoted_t))], 0));
})).then((function (count_table){
var cnt_res = bb_web_ds_tools.runtime.duckdb.arrow_table__GT_result(count_table,(0));
var first_row = cljs.core.first(new cljs.core.Keyword(null,"rows","rows",850049680).cljs$core$IFn$_invoke$arity$1(cnt_res));
var row_count = cljs.core.long$((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"cnt","cnt",283978798).cljs$core$IFn$_invoke$arity$1(first_row);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = cljs.core.first(cljs.core.vals(first_row));
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return (0);
}
}
})());
return cljs.core.js_invoke.cljs$core$IFn$_invoke$arity$variadic(conn,"query",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+"SELECT * FROM "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(quoted_t)+" LIMIT 0")], 0)).then((function (schema_table){
var schema_res = bb_web_ds_tools.runtime.duckdb.arrow_table__GT_result(schema_table,(0));
var elapsed = (bb_web_ds_tools.runtime.duckdb.now_ms() - t0);
var info = new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"table","table",-564943036),safe_name,new cljs.core.Keyword(null,"row-count","row-count",1060167988),row_count,new cljs.core.Keyword(null,"columns","columns",1998437288),new cljs.core.Keyword(null,"columns","columns",1998437288).cljs$core$IFn$_invoke$arity$1(schema_res),new cljs.core.Keyword(null,"column-names","column-names",1982574647),new cljs.core.Keyword(null,"column-names","column-names",1982574647).cljs$core$IFn$_invoke$arity$1(schema_res),new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978),elapsed], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(bb_web_ds_tools.runtime.duckdb.state,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tables","tables",1334623052),safe_name], null),info);

return info;
}));
}));
}));
});
/**
 * Registers CSV text as a DuckDB virtual file and materializes it into a table.
 */
bb_web_ds_tools.runtime.duckdb.register_csv_BANG_ = (function bb_web_ds_tools$runtime$duckdb$register_csv_BANG_(table_name,csv_text){
return bb_web_ds_tools.runtime.duckdb.register_file_and_create_table_BANG_(table_name,"csv",(function (){var or__5162__auto__ = csv_text;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),"read_csv_auto");
});
/**
 * Registers JSON text as a DuckDB virtual file and materializes it into a table.
 */
bb_web_ds_tools.runtime.duckdb.register_json_BANG_ = (function bb_web_ds_tools$runtime$duckdb$register_json_BANG_(table_name,json_text){
return bb_web_ds_tools.runtime.duckdb.register_file_and_create_table_BANG_(table_name,"json",(function (){var or__5162__auto__ = json_text;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "[]";
}
})(),"read_json_auto");
});
/**
 * Strips `:_uuid`, serializes CLJS row maps to JSON, and registers them in DuckDB.
 */
bb_web_ds_tools.runtime.duckdb.register_rows_BANG_ = (function bb_web_ds_tools$runtime$duckdb$register_rows_BANG_(table_name,rows){
var clean_rows = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__35588_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__35588_SHARP_,new cljs.core.Keyword(null,"_uuid","_uuid",797900280));
}),(function (){var or__5162__auto__ = rows;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})());
if(cljs.core.empty_QMARK_(clean_rows)){
var safe_name = bb_web_ds_tools.runtime.duckdb.sanitize_table_name(table_name);
var info = new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"table","table",-564943036),safe_name,new cljs.core.Keyword(null,"row-count","row-count",1060167988),(0),new cljs.core.Keyword(null,"columns","columns",1998437288),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"column-names","column-names",1982574647),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978),(0)], null);
return bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0().then((function (_){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(bb_web_ds_tools.runtime.duckdb.state,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tables","tables",1334623052),safe_name], null),info);

return info;
}));
} else {
return bb_web_ds_tools.runtime.duckdb.register_json_BANG_(table_name,JSON.stringify(cljs.core.clj__GT_js(clean_rows)));
}
});
/**
 * Executes `:count-sql` and `:data-sql` from `build-page-query` and returns
 * `{:page-data :total-rows :columns :elapsed-ms}`.
 */
bb_web_ds_tools.runtime.duckdb.query_page_BANG_ = (function bb_web_ds_tools$runtime$duckdb$query_page_BANG_(opts){
var map__35589 = bb_web_ds_tools.runtime.duckdb.build_page_query(opts);
var map__35589__$1 = cljs.core.__destructure_map(map__35589);
var data_sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35589__$1,new cljs.core.Keyword(null,"data-sql","data-sql",1472239065));
var count_sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35589__$1,new cljs.core.Keyword(null,"count-sql","count-sql",-574031723));
var t0 = bb_web_ds_tools.runtime.duckdb.now_ms();
return bb_web_ds_tools.runtime.duckdb.query_BANG_(count_sql).then((function (count_res){
var first_row = cljs.core.first(new cljs.core.Keyword(null,"rows","rows",850049680).cljs$core$IFn$_invoke$arity$1(count_res));
var total_rows = cljs.core.long$((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"total","total",1916810418).cljs$core$IFn$_invoke$arity$1(first_row);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = cljs.core.first(cljs.core.vals(first_row));
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return (0);
}
}
})());
return bb_web_ds_tools.runtime.duckdb.query_BANG_(data_sql).then((function (data_res){
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"page-data","page-data",1443840710),new cljs.core.Keyword(null,"rows","rows",850049680).cljs$core$IFn$_invoke$arity$1(data_res),new cljs.core.Keyword(null,"total-rows","total-rows",1745495528),total_rows,new cljs.core.Keyword(null,"columns","columns",1998437288),new cljs.core.Keyword(null,"columns","columns",1998437288).cljs$core$IFn$_invoke$arity$1(data_res),new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978),(bb_web_ds_tools.runtime.duckdb.now_ms() - t0)], null);
}));
}));
});
/**
 * Executes DuckDB `SUMMARIZE` on the sanitized table name.
 */
bb_web_ds_tools.runtime.duckdb.summarize_table_BANG_ = (function bb_web_ds_tools$runtime$duckdb$summarize_table_BANG_(table_name){
return bb_web_ds_tools.runtime.duckdb.query_BANG_((""+"SUMMARIZE "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.quote_ident(bb_web_ds_tools.runtime.duckdb.sanitize_table_name(table_name)))));
});
/**
 * Sequentially registers every non-empty dataset from `[:user-input :datasets :items]`
 * into DuckDB-WASM.
 */
bb_web_ds_tools.runtime.duckdb.sync_datasets_BANG_ = (function bb_web_ds_tools$runtime$duckdb$sync_datasets_BANG_(datasets_map){
var entries = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$1((function (p__35590){
var vec__35591 = p__35590;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35591,(0),null);
var ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35591,(1),null);
if(((cljs.core.map_QMARK_(ds)) && (((cljs.core.sequential_QMARK_(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(ds))) && (cljs.core.seq(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(ds))))))){
var tname = (((!(clojure.string.blank_QMARK_((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()))))))?new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tname,new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(ds)], null);
} else {
return null;
}
})),(function (){var or__5162__auto__ = datasets_map;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})());
return bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0().then((function (_){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p,p__35594){
var vec__35595 = p__35594;
var tname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35595,(0),null);
var rows = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35595,(1),null);
return p.then((function (acc){
return bb_web_ds_tools.runtime.duckdb.register_rows_BANG_(tname,rows).then((function (info){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,info);
}));
}));
}),Promise.resolve(cljs.core.PersistentVector.EMPTY),entries);
}));
});
/**
 * Closes the active connection, terminates the DuckDB instance and worker,
 * revokes any lingering Blob URL, and resets state to `:idle`.
 */
bb_web_ds_tools.runtime.duckdb.terminate_BANG_ = (function bb_web_ds_tools$runtime$duckdb$terminate_BANG_(){
var map__35598 = cljs.core.deref(bb_web_ds_tools.runtime.duckdb.state);
var map__35598__$1 = cljs.core.__destructure_map(map__35598);
var conn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35598__$1,new cljs.core.Keyword(null,"conn","conn",278309663));
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35598__$1,new cljs.core.Keyword(null,"db","db",993250759));
var worker = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35598__$1,new cljs.core.Keyword(null,"worker","worker",938239996));
cljs.core.reset_BANG_(bb_web_ds_tools.runtime.duckdb.pending_init,null);

bb_web_ds_tools.runtime.duckdb.revoke_worker_url_BANG_();

return (cljs.core.truth_((function (){var and__5160__auto__ = conn;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.fn_QMARK_(bb_web_ds_tools.runtime.duckdb.goog$module$goog$object.get(conn,"close"));
} else {
return and__5160__auto__;
}
})())?cljs.core.js_invoke(conn,"close").catch((function (_){
return null;
})):Promise.resolve(null)).then((function (_){
if(cljs.core.truth_((function (){var and__5160__auto__ = db;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.fn_QMARK_(bb_web_ds_tools.runtime.duckdb.goog$module$goog$object.get(db,"terminate"));
} else {
return and__5160__auto__;
}
})())){
return cljs.core.js_invoke(db,"terminate").catch((function (___$1){
return null;
}));
} else {
return Promise.resolve(null);
}
})).then((function (_){
if(cljs.core.truth_((function (){var and__5160__auto__ = worker;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.fn_QMARK_(bb_web_ds_tools.runtime.duckdb.goog$module$goog$object.get(worker,"terminate"));
} else {
return and__5160__auto__;
}
})())){
try{cljs.core.js_invoke(worker,"terminate");
}catch (e35599){var __35624__$1 = e35599;
}} else {
}

cljs.core.reset_BANG_(bb_web_ds_tools.runtime.duckdb.state,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"idle","idle",-2007156861),new cljs.core.Keyword(null,"db","db",993250759),null,new cljs.core.Keyword(null,"conn","conn",278309663),null,new cljs.core.Keyword(null,"worker","worker",938239996),null,new cljs.core.Keyword(null,"tables","tables",1334623052),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"error","error",-978969032),null], null));

return new cljs.core.Keyword(null,"idle","idle",-2007156861);
}));
});

//# sourceMappingURL=bb_web_ds_tools.runtime.duckdb.js.map
