var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./shadow.js.shim.module$papaparse.js");
require("./shadow.js.shim.module$js_yaml.js");
require("./sci.core.js");
require("./clojure.string.js");
require("./clojure.edn.js");
require("./cljs.pprint.js");
require("./camel_snake_kebab.core.js");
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

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.utils.dataset_processing.js");

goog.provide('bb_web_ds_tools.utils.dataset_processing');
/**
 * Returns an ordered vector of all distinct column keys across all row maps.
 */
bb_web_ds_tools.utils.dataset_processing.all_columns = (function bb_web_ds_tools$utils$dataset_processing$all_columns(rows){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.mapcat.cljs$core$IFn$_invoke$arity$1(cljs.core.keys),cljs.core.distinct.cljs$core$IFn$_invoke$arity$0()),rows);
});
/**
 * Normalizes a column name based on the provided configuration, preserving
 * namespaces when outputting keywords or symbols.
 * 
 *   Args:
 *  col-name (keyword/string/symbol): The original column name.
 *  config (map): Normalization config with keys :case and :output.
 * 
 *   Returns:
 *  keyword/string/symbol: The normalized column name.
 */
bb_web_ds_tools.utils.dataset_processing.normalize_column_name = (function bb_web_ds_tools$utils$dataset_processing$normalize_column_name(col_name,p__35042){
var map__35043 = p__35042;
var map__35043__$1 = cljs.core.__destructure_map(map__35043);
var case$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35043__$1,new cljs.core.Keyword(null,"case","case",1143702196));
var output = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35043__$1,new cljs.core.Keyword(null,"output","output",-1105869043));
var ns_part = ((cljs.core.ident_QMARK_(col_name))?cljs.core.namespace(col_name):null);
var s = cljs.core.name(col_name);
var s_case = (function (){var G__35044 = case$;
var G__35044__$1 = (((G__35044 instanceof cljs.core.Keyword))?G__35044.fqn:null);
switch (G__35044__$1) {
case "snake_case":
return camel_snake_kebab.core.__GT_snake_case(s);

break;
case "CamelCase":
return camel_snake_kebab.core.__GT_PascalCase(s);

break;
case "kebab-case":
return camel_snake_kebab.core.__GT_kebab_case(s);

break;
default:
return s;

}
})();
var G__35048 = output;
var G__35048__$1 = (((G__35048 instanceof cljs.core.Keyword))?G__35048.fqn:null);
switch (G__35048__$1) {
case "keyword":
if(cljs.core.truth_(ns_part)){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$2(ns_part,s_case);
} else {
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(s_case);
}

break;
case "symbol":
if(cljs.core.truth_(ns_part)){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(ns_part,s_case);
} else {
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(s_case);
}

break;
default:
return s_case;

}
});
/**
 * Default configuration for dataset parsing and formatting.
 */
bb_web_ds_tools.utils.dataset_processing.config = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"markdown","markdown",1227225089),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"cell-separator","cell-separator",565874660)," | ",new cljs.core.Keyword(null,"row-start","row-start",-1075739176),"| ",new cljs.core.Keyword(null,"row-end","row-end",231209112)," |",new cljs.core.Keyword(null,"header-dash","header-dash",-1691335542),"---"], null),new cljs.core.Keyword(null,"json","json",1279968570),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"indent","indent",-148200125),(2),new cljs.core.Keyword(null,"error-msg","error-msg",-1409360623),"JSON Parse Error"], null)], null);
/**
 * Normalizes columnar data (map of arrays) into a sequence of row maps.
 * 
 *   Args:
 *  data (map): Data in columnar format e.g. {:col1 [v1 v2] :col2 [v3 v4]}.
 * 
 *   Returns:
 *  vector: A vector of maps e.g. [{:col1 v1 :col2 v3} ...].
 */
bb_web_ds_tools.utils.dataset_processing.normalize_columnar = (function bb_web_ds_tools$utils$dataset_processing$normalize_columnar(data){
var cols = cljs.core.vec(cljs.core.keys(data));
var col_vecs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__35050_SHARP_){
if(cljs.core.vector_QMARK_(p1__35050_SHARP_)){
return p1__35050_SHARP_;
} else {
return cljs.core.vec(p1__35050_SHARP_);
}
}),cljs.core.vals(data));
var cnt = cljs.core.transduce.cljs$core$IFn$_invoke$arity$4(cljs.core.map.cljs$core$IFn$_invoke$arity$1(cljs.core.count),cljs.core.max,(0),col_vecs);
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return cljs.core.reduce_kv((function (m,idx,col){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,col,cljs.core.nth.cljs$core$IFn$_invoke$arity$3(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(col_vecs,idx),i,null));
}),cljs.core.PersistentArrayMap.EMPTY,cols);
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
});
/**
 * Normalizes row-array data (vector of vectors, first is header) into a sequence of row maps.
 * 
 *   Args:
 *  data (vector): Data in row-array format e.g. [[col1 col2] [v1 v2]].
 * 
 *   Returns:
 *  vector: A vector of maps.
 */
bb_web_ds_tools.utils.dataset_processing.normalize_row_arrays = (function bb_web_ds_tools$utils$dataset_processing$normalize_row_arrays(data){
var header = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.keyword,cljs.core.first(data));
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.drop.cljs$core$IFn$_invoke$arity$1((1)),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p1__35053_SHARP_){
return cljs.core.zipmap(header,p1__35053_SHARP_);
}))),data);
});
/**
 * Parses a JSON string into Clojure data.
 * 
 *   Args:
 *  text (string): The JSON string.
 *  conf (map, optional): Configuration map.
 * 
 *   Returns:
 *  any: Parsed Clojure data or nil on error.
 */
bb_web_ds_tools.utils.dataset_processing.parse_json = (function bb_web_ds_tools$utils$dataset_processing$parse_json(var_args){
var G__35058 = arguments.length;
switch (G__35058) {
case 1:
return bb_web_ds_tools.utils.dataset_processing.parse_json.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.utils.dataset_processing.parse_json.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.utils.dataset_processing.parse_json.cljs$core$IFn$_invoke$arity$1 = (function (text){
return bb_web_ds_tools.utils.dataset_processing.parse_json.cljs$core$IFn$_invoke$arity$2(text,new cljs.core.Keyword(null,"json","json",1279968570).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.utils.dataset_processing.config));
}));

(bb_web_ds_tools.utils.dataset_processing.parse_json.cljs$core$IFn$_invoke$arity$2 = (function (text,conf){
var conf__$1 = (function (){var or__5162__auto__ = conf;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"json","json",1279968570).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.utils.dataset_processing.config);
}
})();
try{return cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(JSON.parse(text),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
}catch (e35061){if((e35061 instanceof Error)){
var e = e35061;
console.error(new cljs.core.Keyword(null,"error-msg","error-msg",-1409360623).cljs$core$IFn$_invoke$arity$1(conf__$1),e);

return null;
} else {
throw e35061;

}
}}));

(bb_web_ds_tools.utils.dataset_processing.parse_json.cljs$lang$maxFixedArity = 2);

/**
 * Parses a YAML string into Clojure data.
 * 
 *   Args:
 *  text (string): The YAML string.
 * 
 *   Returns:
 *  any: Parsed Clojure data or nil on error.
 */
bb_web_ds_tools.utils.dataset_processing.parse_yaml = (function bb_web_ds_tools$utils$dataset_processing$parse_yaml(text){
try{return cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(shadow.js.shim.module$js_yaml.load(text),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
}catch (e35063){if((e35063 instanceof Error)){
var e = e35063;
console.error("YAML Parse Error",e);

return null;
} else {
throw e35063;

}
}});
/**
 * Parses structured text (JSON/EDN/YAML) and normalizes it based on the target structure.
 * 
 *   Args:
 *  parse-fn (fn): Function to parse text into data (e.g., parse-json, edn/read-string).
 *  structure (keyword): Target structure (:columnar, :row-maps, :row-arrays, :tree).
 *  text (string): The text to parse.
 * 
 *   Returns:
 *  any: The normalized data.
 */
bb_web_ds_tools.utils.dataset_processing.parse_structured = (function bb_web_ds_tools$utils$dataset_processing$parse_structured(parse_fn,structure,text){
var data = (parse_fn.cljs$core$IFn$_invoke$arity$1 ? parse_fn.cljs$core$IFn$_invoke$arity$1(text) : parse_fn.call(null,text));
var G__35066 = structure;
var G__35066__$1 = (((G__35066 instanceof cljs.core.Keyword))?G__35066.fqn:null);
switch (G__35066__$1) {
case "columnar":
var G__35067 = data;
if((G__35067 == null)){
return null;
} else {
return bb_web_ds_tools.utils.dataset_processing.normalize_columnar(G__35067);
}

break;
case "row-maps":
return data;

break;
case "row-arrays":
var G__35068 = data;
if((G__35068 == null)){
return null;
} else {
return bb_web_ds_tools.utils.dataset_processing.normalize_row_arrays(G__35068);
}

break;
case "tree":
return data;

break;
default:
return data;

}
});
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.utils !== 'undefined') && (typeof bb_web_ds_tools.utils.dataset_processing !== 'undefined') && (typeof bb_web_ds_tools.utils.dataset_processing.parse_dataset !== 'undefined')){
} else {
/**
 * Parses raw text into a dataset based on format and structure.
 * 
 *   Args:
 *  format (keyword): The format of the input text (:csv, :tsv, :json, :edn, :yaml, :markdown, :text).
 *  structure (keyword): The desired structure of the output data (:columnar, :row-maps, :row-arrays, :tree, :lines, :raw).
 *  text (string): The raw input text.
 * 
 *   Returns:
 *  any: The parsed dataset.
 */
bb_web_ds_tools.utils.dataset_processing.parse_dataset = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__35069 = cljs.core.get_global_hierarchy;
return (fexpr__35069.cljs$core$IFn$_invoke$arity$0 ? fexpr__35069.cljs$core$IFn$_invoke$arity$0() : fexpr__35069.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("bb-web-ds-tools.utils.dataset-processing","parse-dataset"),(function (format,structure,_text){
if(cljs.core.truth_((function (){var fexpr__35070 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"yaml","yaml",2065170959),null,new cljs.core.Keyword(null,"edn","edn",1317840885),null,new cljs.core.Keyword(null,"json","json",1279968570),null], null), null);
return (fexpr__35070.cljs$core$IFn$_invoke$arity$1 ? fexpr__35070.cljs$core$IFn$_invoke$arity$1(format) : fexpr__35070.call(null,format));
})())){
return format;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [format,structure], null);
}
}),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
}
bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"csv","csv",-1164440893),new cljs.core.Keyword(null,"columnar","columnar",-1122999701)], null),(function (_,___$1,text){
var res = shadow.js.shim.module$papaparse.parse(text,({"header": true, "dynamicTyping": true, "skipEmptyLines": true}));
return cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(res.data,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
}));
bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tsv","tsv",-1254214356),new cljs.core.Keyword(null,"columnar","columnar",-1122999701)], null),(function (_,___$1,text){
var res = shadow.js.shim.module$papaparse.parse(text,({"delimiter": "\t", "header": true, "dynamicTyping": true, "skipEmptyLines": true}));
return cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(res.data,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
}));
bb_web_ds_tools.utils.dataset_processing.parse_markdown_row = (function bb_web_ds_tools$utils$dataset_processing$parse_markdown_row(line){
if(clojure.string.blank_QMARK_(line)){
return cljs.core.PersistentVector.EMPTY;
} else {
var parts = clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/\|/);
var first_empty_QMARK_ = cljs.core.empty_QMARK_(cljs.core.nth.cljs$core$IFn$_invoke$arity$3(parts,(0),""));
var last_empty_QMARK_ = cljs.core.empty_QMARK_(cljs.core.peek(parts));
var trimmed = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(clojure.string.trim),parts);
var G__35073 = trimmed;
var G__35073__$1 = ((((first_empty_QMARK_) && ((cljs.core.count(trimmed) > (0)))))?cljs.core.subvec.cljs$core$IFn$_invoke$arity$2(G__35073,(1)):G__35073);
if(((last_empty_QMARK_) && ((cljs.core.count(trimmed) > (0))))){
return cljs.core.pop(G__35073__$1);
} else {
return G__35073__$1;
}
}
});
bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"markdown","markdown",1227225089),new cljs.core.Keyword(null,"columnar","columnar",-1122999701)], null),(function (_,___$1,text){
var lines = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$1(clojure.string.trim),cljs.core.remove.cljs$core$IFn$_invoke$arity$1(cljs.core.empty_QMARK_)),clojure.string.split_lines(text));
var vec__35082 = lines;
var seq__35083 = cljs.core.seq(vec__35082);
var first__35084 = cljs.core.first(seq__35083);
var seq__35083__$1 = cljs.core.next(seq__35083);
var header_line = first__35084;
var first__35084__$1 = cljs.core.first(seq__35083__$1);
var seq__35083__$2 = cljs.core.next(seq__35083__$1);
var ___$2 = first__35084__$1;
var data_lines = seq__35083__$2;
var header = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.keyword,bb_web_ds_tools.utils.dataset_processing.parse_markdown_row(header_line));
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (line){
return cljs.core.zipmap(header,bb_web_ds_tools.utils.dataset_processing.parse_markdown_row(line));
}),data_lines);
}));
bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"json","json",1279968570),(function (_,structure,text){
return bb_web_ds_tools.utils.dataset_processing.parse_structured(bb_web_ds_tools.utils.dataset_processing.parse_json,structure,text);
}));
bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"edn","edn",1317840885),(function (_,structure,text){
return bb_web_ds_tools.utils.dataset_processing.parse_structured(clojure.edn.read_string,structure,text);
}));
bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"yaml","yaml",2065170959),(function (_,structure,text){
return bb_web_ds_tools.utils.dataset_processing.parse_structured(bb_web_ds_tools.utils.dataset_processing.parse_yaml,structure,text);
}));
bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"text","text",-1790561697),new cljs.core.Keyword(null,"lines","lines",-700165781)], null),(function (_,___$1,text){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (line){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"line","line",212345235),line], null);
}),clojure.string.split_lines(text));
}));
bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"text","text",-1790561697),new cljs.core.Keyword(null,"raw","raw",1604651272)], null),(function (_,___$1,text){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"text","text",-1790561697),text], null)], null);
}));
bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"default","default",-1987822328),(function (_,___$1,___$2){
return cljs.core.PersistentVector.EMPTY;
}));
/**
 * Example dataset rows used for generating sample data.
 */
bb_web_ds_tools.utils.dataset_processing.example_rows = new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),(1),new cljs.core.Keyword(null,"score","score",-1963588780),12.5,new cljs.core.Keyword(null,"category","category",-593092832),"a",new cljs.core.Keyword(null,"date","date",-1463434462),"2023-01-01"], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),(2),new cljs.core.Keyword(null,"score","score",-1963588780),10.2,new cljs.core.Keyword(null,"category","category",-593092832),"b",new cljs.core.Keyword(null,"date","date",-1463434462),"2023-01-02"], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),(3),new cljs.core.Keyword(null,"score","score",-1963588780),8.7,new cljs.core.Keyword(null,"category","category",-593092832),"c",new cljs.core.Keyword(null,"date","date",-1463434462),"2023-01-03"], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),(4),new cljs.core.Keyword(null,"score","score",-1963588780),15.0,new cljs.core.Keyword(null,"category","category",-593092832),"a",new cljs.core.Keyword(null,"date","date",-1463434462),"2023-01-04"], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),(5),new cljs.core.Keyword(null,"score","score",-1963588780),9.9,new cljs.core.Keyword(null,"category","category",-593092832),"b",new cljs.core.Keyword(null,"date","date",-1463434462),"2023-01-05"], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),(6),new cljs.core.Keyword(null,"score","score",-1963588780),11.1,new cljs.core.Keyword(null,"category","category",-593092832),"c",new cljs.core.Keyword(null,"date","date",-1463434462),"2023-01-06"], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),(7),new cljs.core.Keyword(null,"score","score",-1963588780),13.4,new cljs.core.Keyword(null,"category","category",-593092832),"a",new cljs.core.Keyword(null,"date","date",-1463434462),"2023-01-07"], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),(8),new cljs.core.Keyword(null,"score","score",-1963588780),7.8,new cljs.core.Keyword(null,"category","category",-593092832),"b",new cljs.core.Keyword(null,"date","date",-1463434462),"2023-01-08"], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),(9),new cljs.core.Keyword(null,"score","score",-1963588780),14.2,new cljs.core.Keyword(null,"category","category",-593092832),"c",new cljs.core.Keyword(null,"date","date",-1463434462),"2023-01-09"], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),(10),new cljs.core.Keyword(null,"score","score",-1963588780),10.0,new cljs.core.Keyword(null,"category","category",-593092832),"a",new cljs.core.Keyword(null,"date","date",-1463434462),"2023-01-10"], null)], null);
/**
 * Example tree data for testing.
 */
bb_web_ds_tools.utils.dataset_processing.example_tree = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"root",new cljs.core.Keyword(null,"children","children",-940561982),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"child1",new cljs.core.Keyword(null,"value","value",305978217),(1)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),"child2",new cljs.core.Keyword(null,"value","value",305978217),(2),new cljs.core.Keyword(null,"children","children",-940561982),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"grandchild1",new cljs.core.Keyword(null,"value","value",305978217),(3)], null)], null)], null)], null)], null);
/**
 * Converts a sequence of row maps to columnar format in a single pass.
 */
bb_web_ds_tools.utils.dataset_processing.to_columnar = (function bb_web_ds_tools$utils$dataset_processing$to_columnar(rows){
if(cljs.core.empty_QMARK_(rows)){
return cljs.core.PersistentArrayMap.EMPTY;
} else {
var ks = bb_web_ds_tools.utils.dataset_processing.all_columns(rows);
var init = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,k){
return cljs.core.assoc_BANG_.cljs$core$IFn$_invoke$arity$3(m,k,cljs.core.transient$(cljs.core.PersistentVector.EMPTY));
}),cljs.core.transient$(cljs.core.PersistentArrayMap.EMPTY),ks);
var filled = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,row){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (a,k){
return cljs.core.assoc_BANG_.cljs$core$IFn$_invoke$arity$3(a,k,cljs.core.conj_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,k),cljs.core.get.cljs$core$IFn$_invoke$arity$2(row,k)));
}),acc,ks);
}),init,rows);
return cljs.core.persistent_BANG_(cljs.core.reduce_kv((function (m,k,v){
return cljs.core.assoc_BANG_.cljs$core$IFn$_invoke$arity$3(m,k,cljs.core.persistent_BANG_(v));
}),cljs.core.transient$(cljs.core.PersistentArrayMap.EMPTY),cljs.core.persistent_BANG_(filled)));
}
});
/**
 * Converts a sequence of row maps to row-array format (with header).
 */
bb_web_ds_tools.utils.dataset_processing.to_row_arrays = (function bb_web_ds_tools$utils$dataset_processing$to_row_arrays(rows){
var ks = bb_web_ds_tools.utils.dataset_processing.all_columns(rows);
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ks], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (row){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__35092_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(row,p1__35092_SHARP_);
}),ks);
})),rows);
});
/**
 * Formats data as a Markdown table.
 */
bb_web_ds_tools.utils.dataset_processing.to_markdown_table = (function bb_web_ds_tools$utils$dataset_processing$to_markdown_table(var_args){
var G__35095 = arguments.length;
switch (G__35095) {
case 1:
return bb_web_ds_tools.utils.dataset_processing.to_markdown_table.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.utils.dataset_processing.to_markdown_table.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.utils.dataset_processing.to_markdown_table.cljs$core$IFn$_invoke$arity$1 = (function (rows){
return bb_web_ds_tools.utils.dataset_processing.to_markdown_table.cljs$core$IFn$_invoke$arity$2(rows,new cljs.core.Keyword(null,"markdown","markdown",1227225089).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.utils.dataset_processing.config));
}));

(bb_web_ds_tools.utils.dataset_processing.to_markdown_table.cljs$core$IFn$_invoke$arity$2 = (function (rows,conf){
var map__35096 = (function (){var or__5162__auto__ = conf;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"markdown","markdown",1227225089).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.utils.dataset_processing.config);
}
})();
var map__35096__$1 = cljs.core.__destructure_map(map__35096);
var cell_separator = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35096__$1,new cljs.core.Keyword(null,"cell-separator","cell-separator",565874660));
var row_start = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35096__$1,new cljs.core.Keyword(null,"row-start","row-start",-1075739176));
var row_end = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35096__$1,new cljs.core.Keyword(null,"row-end","row-end",231209112));
var header_dash = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35096__$1,new cljs.core.Keyword(null,"header-dash","header-dash",-1691335542));
var ks = bb_web_ds_tools.utils.dataset_processing.all_columns(rows);
var row_fmt = (function (vals){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(row_start)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(cell_separator,vals))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(row_end));
});
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",cljs.core.cons(row_fmt(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.name,ks)),cljs.core.cons(row_fmt(cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(cljs.core.count(ks),header_dash)),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__35093_SHARP_){
return row_fmt(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (k){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__35093_SHARP_,k);
}),ks));
}),rows))));
}));

(bb_web_ds_tools.utils.dataset_processing.to_markdown_table.cljs$lang$maxFixedArity = 2);

/**
 * Converts data to a JSON string with indentation.
 */
bb_web_ds_tools.utils.dataset_processing.stringify_json = (function bb_web_ds_tools$utils$dataset_processing$stringify_json(var_args){
var G__35098 = arguments.length;
switch (G__35098) {
case 1:
return bb_web_ds_tools.utils.dataset_processing.stringify_json.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.utils.dataset_processing.stringify_json.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.utils.dataset_processing.stringify_json.cljs$core$IFn$_invoke$arity$1 = (function (data){
return bb_web_ds_tools.utils.dataset_processing.stringify_json.cljs$core$IFn$_invoke$arity$2(data,new cljs.core.Keyword(null,"json","json",1279968570).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.utils.dataset_processing.config));
}));

(bb_web_ds_tools.utils.dataset_processing.stringify_json.cljs$core$IFn$_invoke$arity$2 = (function (data,conf){
var conf__$1 = (function (){var or__5162__auto__ = conf;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"json","json",1279968570).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.utils.dataset_processing.config);
}
})();
return JSON.stringify(cljs.core.clj__GT_js(data),null,new cljs.core.Keyword(null,"indent","indent",-148200125).cljs$core$IFn$_invoke$arity$1(conf__$1));
}));

(bb_web_ds_tools.utils.dataset_processing.stringify_json.cljs$lang$maxFixedArity = 2);

/**
 * Converts data to a YAML string.
 */
bb_web_ds_tools.utils.dataset_processing.stringify_yaml = (function bb_web_ds_tools$utils$dataset_processing$stringify_yaml(data){
return shadow.js.shim.module$js_yaml.dump(cljs.core.clj__GT_js(data));
});
/**
 * Returns the example data in the requested structure.
 */
bb_web_ds_tools.utils.dataset_processing.get_structured_data = (function bb_web_ds_tools$utils$dataset_processing$get_structured_data(structure){
var G__35099 = structure;
var G__35099__$1 = (((G__35099 instanceof cljs.core.Keyword))?G__35099.fqn:null);
switch (G__35099__$1) {
case "row-maps":
return bb_web_ds_tools.utils.dataset_processing.example_rows;

break;
case "columnar":
return bb_web_ds_tools.utils.dataset_processing.to_columnar(bb_web_ds_tools.utils.dataset_processing.example_rows);

break;
case "row-arrays":
return bb_web_ds_tools.utils.dataset_processing.to_row_arrays(bb_web_ds_tools.utils.dataset_processing.example_rows);

break;
case "tree":
return bb_web_ds_tools.utils.dataset_processing.example_tree;

break;
default:
return bb_web_ds_tools.utils.dataset_processing.example_rows;

}
});
/**
 * Generates example data for structured formats (JSON/EDN).
 * 
 *   Args:
 *  format-fn (fn): Function to format data as string.
 *  structure (keyword): Target structure.
 *  conf (map, optional): Configuration map (passed to format-fn if supported).
 * 
 *   Returns:
 *  string: The formatted example data.
 */
bb_web_ds_tools.utils.dataset_processing.example_structured = (function bb_web_ds_tools$utils$dataset_processing$example_structured(format_fn,structure,conf){
var data = bb_web_ds_tools.utils.dataset_processing.get_structured_data(structure);
return (format_fn.cljs$core$IFn$_invoke$arity$2 ? format_fn.cljs$core$IFn$_invoke$arity$2(data,conf) : format_fn.call(null,data,conf));
});
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.utils !== 'undefined') && (typeof bb_web_ds_tools.utils.dataset_processing !== 'undefined') && (typeof bb_web_ds_tools.utils.dataset_processing.example_data !== 'undefined')){
} else {
/**
 * Generates example data string for a given format and structure.
 * 
 *   Args:
 *  fmt (keyword): Output format (:csv, :tsv, :json, :edn, :yaml, :markdown, :text).
 *  structure (keyword): Data structure (:columnar, :row-maps, :row-arrays, :tree, :lines, :raw).
 *  conf (map, optional): Configuration map.
 * 
 *   Returns:
 *  string: The example data string.
 */
bb_web_ds_tools.utils.dataset_processing.example_data = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__35100 = cljs.core.get_global_hierarchy;
return (fexpr__35100.cljs$core$IFn$_invoke$arity$0 ? fexpr__35100.cljs$core$IFn$_invoke$arity$0() : fexpr__35100.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("bb-web-ds-tools.utils.dataset-processing","example-data"),(function() { 
var G__35263__delegate = function (fmt,structure,p__35101){
var vec__35102 = p__35101;
var conf = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35102,(0),null);
if(cljs.core.truth_((function (){var fexpr__35105 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"yaml","yaml",2065170959),null,new cljs.core.Keyword(null,"edn","edn",1317840885),null,new cljs.core.Keyword(null,"json","json",1279968570),null], null), null);
return (fexpr__35105.cljs$core$IFn$_invoke$arity$1 ? fexpr__35105.cljs$core$IFn$_invoke$arity$1(fmt) : fexpr__35105.call(null,fmt));
})())){
return fmt;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [fmt,structure], null);
}
};
var G__35263 = function (fmt,structure,var_args){
var p__35101 = null;
if (arguments.length > 2) {
var G__35264__i = 0, G__35264__a = new Array(arguments.length -  2);
while (G__35264__i < G__35264__a.length) {G__35264__a[G__35264__i] = arguments[G__35264__i + 2]; ++G__35264__i;}
  p__35101 = new cljs.core.IndexedSeq(G__35264__a,0,null);
} 
return G__35263__delegate.call(this,fmt,structure,p__35101);};
G__35263.cljs$lang$maxFixedArity = 2;
G__35263.cljs$lang$applyTo = (function (arglist__35267){
var fmt = cljs.core.first(arglist__35267);
arglist__35267 = cljs.core.next(arglist__35267);
var structure = cljs.core.first(arglist__35267);
var p__35101 = cljs.core.rest(arglist__35267);
return G__35263__delegate(fmt,structure,p__35101);
});
G__35263.cljs$core$IFn$_invoke$arity$variadic = G__35263__delegate;
return G__35263;
})()
,new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
}
bb_web_ds_tools.utils.dataset_processing.example_data.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"csv","csv",-1164440893),new cljs.core.Keyword(null,"columnar","columnar",-1122999701)], null),(function() { 
var G__35271__delegate = function (_,___$1,p__35106){
var vec__35107 = p__35106;
var conf = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35107,(0),null);
return shadow.js.shim.module$papaparse.unparse(cljs.core.clj__GT_js(bb_web_ds_tools.utils.dataset_processing.example_rows),({"header": true}));
};
var G__35271 = function (_,___$1,var_args){
var p__35106 = null;
if (arguments.length > 2) {
var G__35272__i = 0, G__35272__a = new Array(arguments.length -  2);
while (G__35272__i < G__35272__a.length) {G__35272__a[G__35272__i] = arguments[G__35272__i + 2]; ++G__35272__i;}
  p__35106 = new cljs.core.IndexedSeq(G__35272__a,0,null);
} 
return G__35271__delegate.call(this,_,___$1,p__35106);};
G__35271.cljs$lang$maxFixedArity = 2;
G__35271.cljs$lang$applyTo = (function (arglist__35273){
var _ = cljs.core.first(arglist__35273);
arglist__35273 = cljs.core.next(arglist__35273);
var ___$1 = cljs.core.first(arglist__35273);
var p__35106 = cljs.core.rest(arglist__35273);
return G__35271__delegate(_,___$1,p__35106);
});
G__35271.cljs$core$IFn$_invoke$arity$variadic = G__35271__delegate;
return G__35271;
})()
);
bb_web_ds_tools.utils.dataset_processing.example_data.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tsv","tsv",-1254214356),new cljs.core.Keyword(null,"columnar","columnar",-1122999701)], null),(function() { 
var G__35274__delegate = function (_,___$1,p__35110){
var vec__35111 = p__35110;
var conf = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35111,(0),null);
return shadow.js.shim.module$papaparse.unparse(cljs.core.clj__GT_js(bb_web_ds_tools.utils.dataset_processing.example_rows),({"delimiter": "\t", "header": true}));
};
var G__35274 = function (_,___$1,var_args){
var p__35110 = null;
if (arguments.length > 2) {
var G__35275__i = 0, G__35275__a = new Array(arguments.length -  2);
while (G__35275__i < G__35275__a.length) {G__35275__a[G__35275__i] = arguments[G__35275__i + 2]; ++G__35275__i;}
  p__35110 = new cljs.core.IndexedSeq(G__35275__a,0,null);
} 
return G__35274__delegate.call(this,_,___$1,p__35110);};
G__35274.cljs$lang$maxFixedArity = 2;
G__35274.cljs$lang$applyTo = (function (arglist__35276){
var _ = cljs.core.first(arglist__35276);
arglist__35276 = cljs.core.next(arglist__35276);
var ___$1 = cljs.core.first(arglist__35276);
var p__35110 = cljs.core.rest(arglist__35276);
return G__35274__delegate(_,___$1,p__35110);
});
G__35274.cljs$core$IFn$_invoke$arity$variadic = G__35274__delegate;
return G__35274;
})()
);
bb_web_ds_tools.utils.dataset_processing.example_data.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"markdown","markdown",1227225089),new cljs.core.Keyword(null,"columnar","columnar",-1122999701)], null),(function() { 
var G__35277__delegate = function (_,___$1,p__35114){
var vec__35115 = p__35114;
var conf = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35115,(0),null);
return bb_web_ds_tools.utils.dataset_processing.to_markdown_table.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.utils.dataset_processing.example_rows,new cljs.core.Keyword(null,"markdown","markdown",1227225089).cljs$core$IFn$_invoke$arity$1(conf));
};
var G__35277 = function (_,___$1,var_args){
var p__35114 = null;
if (arguments.length > 2) {
var G__35278__i = 0, G__35278__a = new Array(arguments.length -  2);
while (G__35278__i < G__35278__a.length) {G__35278__a[G__35278__i] = arguments[G__35278__i + 2]; ++G__35278__i;}
  p__35114 = new cljs.core.IndexedSeq(G__35278__a,0,null);
} 
return G__35277__delegate.call(this,_,___$1,p__35114);};
G__35277.cljs$lang$maxFixedArity = 2;
G__35277.cljs$lang$applyTo = (function (arglist__35279){
var _ = cljs.core.first(arglist__35279);
arglist__35279 = cljs.core.next(arglist__35279);
var ___$1 = cljs.core.first(arglist__35279);
var p__35114 = cljs.core.rest(arglist__35279);
return G__35277__delegate(_,___$1,p__35114);
});
G__35277.cljs$core$IFn$_invoke$arity$variadic = G__35277__delegate;
return G__35277;
})()
);
bb_web_ds_tools.utils.dataset_processing.example_data.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"json","json",1279968570),(function() { 
var G__35280__delegate = function (_,structure,p__35118){
var vec__35119 = p__35118;
var conf = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35119,(0),null);
return bb_web_ds_tools.utils.dataset_processing.example_structured(bb_web_ds_tools.utils.dataset_processing.stringify_json,structure,conf);
};
var G__35280 = function (_,structure,var_args){
var p__35118 = null;
if (arguments.length > 2) {
var G__35281__i = 0, G__35281__a = new Array(arguments.length -  2);
while (G__35281__i < G__35281__a.length) {G__35281__a[G__35281__i] = arguments[G__35281__i + 2]; ++G__35281__i;}
  p__35118 = new cljs.core.IndexedSeq(G__35281__a,0,null);
} 
return G__35280__delegate.call(this,_,structure,p__35118);};
G__35280.cljs$lang$maxFixedArity = 2;
G__35280.cljs$lang$applyTo = (function (arglist__35282){
var _ = cljs.core.first(arglist__35282);
arglist__35282 = cljs.core.next(arglist__35282);
var structure = cljs.core.first(arglist__35282);
var p__35118 = cljs.core.rest(arglist__35282);
return G__35280__delegate(_,structure,p__35118);
});
G__35280.cljs$core$IFn$_invoke$arity$variadic = G__35280__delegate;
return G__35280;
})()
);
bb_web_ds_tools.utils.dataset_processing.example_data.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"edn","edn",1317840885),(function() { 
var G__35283__delegate = function (_,structure,p__35122){
var vec__35123 = p__35122;
var conf = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35123,(0),null);
return bb_web_ds_tools.utils.dataset_processing.example_structured((function (d,___$1){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__35126_35284 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__35127_35285 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__35128_35286 = true;
var _STAR_print_fn_STAR__temp_val__35129_35287 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__35128_35286);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__35129_35287);

try{cljs.pprint.pprint.cljs$core$IFn$_invoke$arity$1(d);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__35127_35285);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__35126_35284);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
}),structure,conf);
};
var G__35283 = function (_,structure,var_args){
var p__35122 = null;
if (arguments.length > 2) {
var G__35288__i = 0, G__35288__a = new Array(arguments.length -  2);
while (G__35288__i < G__35288__a.length) {G__35288__a[G__35288__i] = arguments[G__35288__i + 2]; ++G__35288__i;}
  p__35122 = new cljs.core.IndexedSeq(G__35288__a,0,null);
} 
return G__35283__delegate.call(this,_,structure,p__35122);};
G__35283.cljs$lang$maxFixedArity = 2;
G__35283.cljs$lang$applyTo = (function (arglist__35289){
var _ = cljs.core.first(arglist__35289);
arglist__35289 = cljs.core.next(arglist__35289);
var structure = cljs.core.first(arglist__35289);
var p__35122 = cljs.core.rest(arglist__35289);
return G__35283__delegate(_,structure,p__35122);
});
G__35283.cljs$core$IFn$_invoke$arity$variadic = G__35283__delegate;
return G__35283;
})()
);
bb_web_ds_tools.utils.dataset_processing.example_data.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"yaml","yaml",2065170959),(function() { 
var G__35290__delegate = function (_,structure,p__35130){
var vec__35131 = p__35130;
var conf = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35131,(0),null);
return bb_web_ds_tools.utils.dataset_processing.example_structured((function (d,___$1){
return bb_web_ds_tools.utils.dataset_processing.stringify_yaml(d);
}),structure,conf);
};
var G__35290 = function (_,structure,var_args){
var p__35130 = null;
if (arguments.length > 2) {
var G__35291__i = 0, G__35291__a = new Array(arguments.length -  2);
while (G__35291__i < G__35291__a.length) {G__35291__a[G__35291__i] = arguments[G__35291__i + 2]; ++G__35291__i;}
  p__35130 = new cljs.core.IndexedSeq(G__35291__a,0,null);
} 
return G__35290__delegate.call(this,_,structure,p__35130);};
G__35290.cljs$lang$maxFixedArity = 2;
G__35290.cljs$lang$applyTo = (function (arglist__35292){
var _ = cljs.core.first(arglist__35292);
arglist__35292 = cljs.core.next(arglist__35292);
var structure = cljs.core.first(arglist__35292);
var p__35130 = cljs.core.rest(arglist__35292);
return G__35290__delegate(_,structure,p__35130);
});
G__35290.cljs$core$IFn$_invoke$arity$variadic = G__35290__delegate;
return G__35290;
})()
);
bb_web_ds_tools.utils.dataset_processing.example_data.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"text","text",-1790561697),new cljs.core.Keyword(null,"lines","lines",-700165781)], null),(function() { 
var G__35293__delegate = function (_,___$1,p__35134){
var vec__35135 = p__35134;
var conf = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35135,(0),null);
return "Line 1: Hello World\nLine 2: This is a text file\nLine 3: 123-456-7890";
};
var G__35293 = function (_,___$1,var_args){
var p__35134 = null;
if (arguments.length > 2) {
var G__35294__i = 0, G__35294__a = new Array(arguments.length -  2);
while (G__35294__i < G__35294__a.length) {G__35294__a[G__35294__i] = arguments[G__35294__i + 2]; ++G__35294__i;}
  p__35134 = new cljs.core.IndexedSeq(G__35294__a,0,null);
} 
return G__35293__delegate.call(this,_,___$1,p__35134);};
G__35293.cljs$lang$maxFixedArity = 2;
G__35293.cljs$lang$applyTo = (function (arglist__35295){
var _ = cljs.core.first(arglist__35295);
arglist__35295 = cljs.core.next(arglist__35295);
var ___$1 = cljs.core.first(arglist__35295);
var p__35134 = cljs.core.rest(arglist__35295);
return G__35293__delegate(_,___$1,p__35134);
});
G__35293.cljs$core$IFn$_invoke$arity$variadic = G__35293__delegate;
return G__35293;
})()
);
bb_web_ds_tools.utils.dataset_processing.example_data.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"text","text",-1790561697),new cljs.core.Keyword(null,"raw","raw",1604651272)], null),(function() { 
var G__35299__delegate = function (_,___$1,p__35138){
var vec__35139 = p__35138;
var conf = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35139,(0),null);
return "This is a raw text block.\nIt contains newlines and special characters.\n\nUse it to test regex matching on the whole content.";
};
var G__35299 = function (_,___$1,var_args){
var p__35138 = null;
if (arguments.length > 2) {
var G__35300__i = 0, G__35300__a = new Array(arguments.length -  2);
while (G__35300__i < G__35300__a.length) {G__35300__a[G__35300__i] = arguments[G__35300__i + 2]; ++G__35300__i;}
  p__35138 = new cljs.core.IndexedSeq(G__35300__a,0,null);
} 
return G__35299__delegate.call(this,_,___$1,p__35138);};
G__35299.cljs$lang$maxFixedArity = 2;
G__35299.cljs$lang$applyTo = (function (arglist__35301){
var _ = cljs.core.first(arglist__35301);
arglist__35301 = cljs.core.next(arglist__35301);
var ___$1 = cljs.core.first(arglist__35301);
var p__35138 = cljs.core.rest(arglist__35301);
return G__35299__delegate(_,___$1,p__35138);
});
G__35299.cljs$core$IFn$_invoke$arity$variadic = G__35299__delegate;
return G__35299;
})()
);
bb_web_ds_tools.utils.dataset_processing.example_data.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"default","default",-1987822328),(function() { 
var G__35302__delegate = function (_,___$1,p__35142){
var vec__35143 = p__35142;
var conf = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35143,(0),null);
return "";
};
var G__35302 = function (_,___$1,var_args){
var p__35142 = null;
if (arguments.length > 2) {
var G__35303__i = 0, G__35303__a = new Array(arguments.length -  2);
while (G__35303__i < G__35303__a.length) {G__35303__a[G__35303__i] = arguments[G__35303__i + 2]; ++G__35303__i;}
  p__35142 = new cljs.core.IndexedSeq(G__35303__a,0,null);
} 
return G__35302__delegate.call(this,_,___$1,p__35142);};
G__35302.cljs$lang$maxFixedArity = 2;
G__35302.cljs$lang$applyTo = (function (arglist__35304){
var _ = cljs.core.first(arglist__35304);
arglist__35304 = cljs.core.next(arglist__35304);
var ___$1 = cljs.core.first(arglist__35304);
var p__35142 = cljs.core.rest(arglist__35304);
return G__35302__delegate(_,___$1,p__35142);
});
G__35302.cljs$core$IFn$_invoke$arity$variadic = G__35302__delegate;
return G__35302;
})()
);
bb_web_ds_tools.utils.dataset_processing.remove_internal_keys = (function bb_web_ds_tools$utils$dataset_processing$remove_internal_keys(data){
if(((cljs.core.sequential_QMARK_(data)) && (cljs.core.map_QMARK_(cljs.core.first(data))))){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p1__35154_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__35154_SHARP_,new cljs.core.Keyword(null,"_uuid","_uuid",797900280));
})),data);
} else {
return data;
}
});
/**
 * Sanitizes a value for CSV/TSV export to prevent formula injection.
 * Prepends a single quote if the string starts with =, +, -, or @.
 */
bb_web_ds_tools.utils.dataset_processing.sanitize_value = (function bb_web_ds_tools$utils$dataset_processing$sanitize_value(v){
if(cljs.core.truth_((function (){var and__5160__auto__ = typeof v === 'string';
if(and__5160__auto__){
return cljs.core.re_find(/^[=\+\-@]/,v);
} else {
return and__5160__auto__;
}
})())){
return (""+"'"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v));
} else {
return v;
}
});
/**
 * Sanitizes all values in a row map.
 */
bb_web_ds_tools.utils.dataset_processing.sanitize_row = (function bb_web_ds_tools$utils$dataset_processing$sanitize_row(row){
return cljs.core.reduce_kv((function (m,k,v){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,k,bb_web_ds_tools.utils.dataset_processing.sanitize_value(v));
}),cljs.core.PersistentArrayMap.EMPTY,row);
});
/**
 * Sanitizes a sequence of row maps for CSV/TSV export.
 */
bb_web_ds_tools.utils.dataset_processing.sanitize_dataset = (function bb_web_ds_tools$utils$dataset_processing$sanitize_dataset(data){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.utils.dataset_processing.sanitize_row,data);
});
bb_web_ds_tools.utils.dataset_processing.csv_export_xf = cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (row){
return cljs.core.reduce_kv((function (m,k,v){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,new cljs.core.Keyword(null,"_uuid","_uuid",797900280))){
return m;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,k,bb_web_ds_tools.utils.dataset_processing.sanitize_value(v));
}
}),cljs.core.PersistentArrayMap.EMPTY,row);
}));
bb_web_ds_tools.utils.dataset_processing.edn_pprint_max_items = (200);
/**
 * Returns true when `x` is small enough to pretty-print without stalling the UI thread.
 */
bb_web_ds_tools.utils.dataset_processing.small_for_pprint_QMARK_ = (function bb_web_ds_tools$utils$dataset_processing$small_for_pprint_QMARK_(x){
if(cljs.core.map_QMARK_(x)){
return (((cljs.core.count(x) <= (50))) && (cljs.core.every_QMARK_((function (p1__35172_SHARP_){
return (((!(cljs.core.counted_QMARK_(p1__35172_SHARP_)))) || ((cljs.core.count(p1__35172_SHARP_) <= bb_web_ds_tools.utils.dataset_processing.edn_pprint_max_items)));
}),cljs.core.vals(x))));
} else {
if(cljs.core.counted_QMARK_(x)){
return (cljs.core.count(x) <= bb_web_ds_tools.utils.dataset_processing.edn_pprint_max_items);
} else {
return false;

}
}
});
/**
 * Converts the dataset to the specified format and structure.
 * 
 *   Args:
 *  data (seq): Sequence of row maps (the internal dataset representation).
 *  format (keyword): Target format (:csv, :tsv, :json, :edn, :yaml, :markdown).
 *  structure (keyword): Target structure (:columnar, :row-maps, :row-arrays, :tree).
 * 
 *   Returns:
 *  string: The converted data string.
 */
bb_web_ds_tools.utils.dataset_processing.convert_data = (function bb_web_ds_tools$utils$dataset_processing$convert_data(data,format,structure){
var G__35186 = format;
var G__35186__$1 = (((G__35186 instanceof cljs.core.Keyword))?G__35186.fqn:null);
switch (G__35186__$1) {
case "csv":
case "tsv":
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(structure,new cljs.core.Keyword(null,"columnar","columnar",-1122999701))){
var rows = ((((cljs.core.sequential_QMARK_(data)) && (cljs.core.map_QMARK_(cljs.core.first(data)))))?cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,bb_web_ds_tools.utils.dataset_processing.csv_export_xf,data):data);
var opts = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(format,new cljs.core.Keyword(null,"tsv","tsv",-1254214356)))?({"delimiter": "\t", "header": true}):({"header": true}));
return shadow.js.shim.module$papaparse.unparse(cljs.core.clj__GT_js(rows),opts);
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.upper_case(cljs.core.name(format)))+" only supports columnar structure.");
}

break;
case "markdown":
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(structure,new cljs.core.Keyword(null,"columnar","columnar",-1122999701))){
return bb_web_ds_tools.utils.dataset_processing.to_markdown_table.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.utils.dataset_processing.remove_internal_keys(data));
} else {
return "Markdown only supports columnar structure.";
}

break;
case "json":
case "edn":
case "yaml":
var clean_data = bb_web_ds_tools.utils.dataset_processing.remove_internal_keys(data);
var structured_data = (function (){var G__35191 = structure;
var G__35191__$1 = (((G__35191 instanceof cljs.core.Keyword))?G__35191.fqn:null);
switch (G__35191__$1) {
case "columnar":
return bb_web_ds_tools.utils.dataset_processing.to_columnar(clean_data);

break;
case "row-arrays":
return bb_web_ds_tools.utils.dataset_processing.to_row_arrays(clean_data);

break;
default:
return clean_data;

}
})();
var G__35192 = format;
var G__35192__$1 = (((G__35192 instanceof cljs.core.Keyword))?G__35192.fqn:null);
switch (G__35192__$1) {
case "json":
return bb_web_ds_tools.utils.dataset_processing.stringify_json.cljs$core$IFn$_invoke$arity$1(structured_data);

break;
case "edn":
if(bb_web_ds_tools.utils.dataset_processing.small_for_pprint_QMARK_(structured_data)){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__35193_35311 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__35194_35312 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__35195_35313 = true;
var _STAR_print_fn_STAR__temp_val__35196_35314 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__35195_35313);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__35196_35314);

try{cljs.pprint.pprint.cljs$core$IFn$_invoke$arity$1(structured_data);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__35194_35312);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__35193_35311);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
} else {
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([structured_data], 0));
}

break;
case "yaml":
return bb_web_ds_tools.utils.dataset_processing.stringify_yaml(structured_data);

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__35192__$1))));

}

break;
default:
return "Unsupported format";

}
});
bb_web_ds_tools.utils.dataset_processing.filter_ctx = sci.core.init(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"classes","classes",2037804510),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"clojure.core","clojure.core",-189332625,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Symbol(null,"first","first",996428481,null),new cljs.core.Symbol(null,">=",">=",1016916022,null),new cljs.core.Symbol(null,">",">",1085014381,null),new cljs.core.Symbol(null,"count","count",-514511684,null),new cljs.core.Symbol(null,"last","last",-1548700637,null),new cljs.core.Symbol(null,"inc","inc",324505433,null),new cljs.core.Symbol(null,"not","not",1044554643,null),new cljs.core.Symbol(null,"<=","<=",1244895369,null),new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.Symbol(null,"dec","dec",-766002333,null),new cljs.core.Symbol(null,"<","<",993667236,null),new cljs.core.Symbol(null,"nth","nth",1529209554,null),new cljs.core.Symbol(null,"subs","subs",1453849536,null)],[cljs.core.first,cljs.core._GT__EQ_,cljs.core._GT_,cljs.core.count,cljs.core.last,cljs.core.inc,cljs.core.not,cljs.core._LT__EQ_,cljs.core._EQ_,cljs.core.dec,cljs.core._LT_,cljs.core.nth,cljs.core.subs]),new cljs.core.Symbol(null,"clojure.string","clojure.string",-1415552165,null),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Symbol(null,"includes?","includes?",-2049283381,null),clojure.string.includes_QMARK_,new cljs.core.Symbol(null,"lower-case","lower-case",1428172944,null),clojure.string.lower_case,new cljs.core.Symbol(null,"upper-case","upper-case",1427515769,null),clojure.string.upper_case,new cljs.core.Symbol(null,"starts-with?","starts-with?",1014173927,null),clojure.string.starts_with_QMARK_,new cljs.core.Symbol(null,"ends-with?","ends-with?",-346570208,null),clojure.string.ends_with_QMARK_], null)], null)], null));
/**
 * Compiles a filter string into a predicate function using SCI.
 */
bb_web_ds_tools.utils.dataset_processing.compile_filter = (function bb_web_ds_tools$utils$dataset_processing$compile_filter(expression_str){
try{if(clojure.string.blank_QMARK_(expression_str)){
return null;
} else {
var res = sci.core.eval_string.cljs$core$IFn$_invoke$arity$2(expression_str,bb_web_ds_tools.utils.dataset_processing.filter_ctx);
if(cljs.core.fn_QMARK_(res)){
return res;
} else {
return (function (val){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(val,res);
});
}
}
}catch (e35197){var _ = e35197;
var input_str = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(expression_str));
return (function (val){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(val)),input_str);
});
}});
/**
 * Compiles a map of raw filter strings into a map of predicate functions.
 */
bb_web_ds_tools.utils.dataset_processing.compile_filters = (function bb_web_ds_tools$utils$dataset_processing$compile_filters(filters){
return cljs.core.reduce_kv((function (m,k,v){
if(clojure.string.blank_QMARK_(v)){
return m;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,k,bb_web_ds_tools.utils.dataset_processing.compile_filter(v));
}
}),cljs.core.PersistentArrayMap.EMPTY,filters);
});
bb_web_ds_tools.utils.dataset_processing.match_filter_QMARK_ = (function bb_web_ds_tools$utils$dataset_processing$match_filter_QMARK_(row,p__35198){
var vec__35199 = p__35198;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35199,(0),null);
var f = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35199,(1),null);
try{var G__35203 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(row,k);
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(G__35203) : f.call(null,G__35203));
}catch (e35202){var _ = e35202;
return false;
}});
/**
 * Filters the data based on the compiled filters map.
 * Uses a transducer for performance.
 */
bb_web_ds_tools.utils.dataset_processing.apply_filters = (function bb_web_ds_tools$utils$dataset_processing$apply_filters(data,compiled_filters){
var temp__5823__auto__ = cljs.core.seq(compiled_filters);
if(temp__5823__auto__){
var filter_entries = temp__5823__auto__;
var entries = cljs.core.vec(filter_entries);
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.filter.cljs$core$IFn$_invoke$arity$1((function (row){
return cljs.core.every_QMARK_((function (p1__35204_SHARP_){
return bb_web_ds_tools.utils.dataset_processing.match_filter_QMARK_(row,p1__35204_SHARP_);
}),entries);
})),data);
} else {
return data;
}
});
/**
 * Sorts the data based on sort column and direction, returning a vector for O(1) subvec.
 */
bb_web_ds_tools.utils.dataset_processing.apply_sorting = (function bb_web_ds_tools$utils$dataset_processing$apply_sorting(data,sort_col,sort_dir){
if(cljs.core.truth_(sort_col)){
return cljs.core.vec(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$3((function (p1__35205_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__35205_SHARP_,sort_col);
}),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(sort_dir,new cljs.core.Keyword(null,"asc","asc",356854569)))?cljs.core.compare:(function (p1__35207_SHARP_,p2__35206_SHARP_){
return cljs.core.compare(p2__35206_SHARP_,p1__35207_SHARP_);
})),data));
} else {
if(cljs.core.vector_QMARK_(data)){
return data;
} else {
return cljs.core.vec(data);
}
}
});
/**
 * Calculates pagination indices and slices the data without unnecessary full copies.
 */
bb_web_ds_tools.utils.dataset_processing.get_pagination_info = (function bb_web_ds_tools$utils$dataset_processing$get_pagination_info(data,page,rows_per_page){
var total_rows = cljs.core.count(data);
var start_idx = cljs.core.min.cljs$core$IFn$_invoke$arity$2((page * rows_per_page),total_rows);
var end_idx = cljs.core.min.cljs$core$IFn$_invoke$arity$2((start_idx + rows_per_page),total_rows);
var page_data = ((cljs.core.vector_QMARK_(data))?cljs.core.subvec.cljs$core$IFn$_invoke$arity$3(data,start_idx,end_idx):cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.drop.cljs$core$IFn$_invoke$arity$1(start_idx),cljs.core.take.cljs$core$IFn$_invoke$arity$1(rows_per_page)),data));
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"total-rows","total-rows",1745495528),total_rows,new cljs.core.Keyword(null,"start-idx","start-idx",-1600773745),start_idx,new cljs.core.Keyword(null,"end-idx","end-idx",-85750788),end_idx,new cljs.core.Keyword(null,"page-data","page-data",1443840710),page_data], null);
});
bb_web_ds_tools.utils.dataset_processing.visible_all_columns = (function bb_web_ds_tools$utils$dataset_processing$visible_all_columns(rows){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.comp.cljs$core$IFn$_invoke$arity$3(cljs.core.mapcat.cljs$core$IFn$_invoke$arity$1(cljs.core.keys),cljs.core.distinct.cljs$core$IFn$_invoke$arity$0(),cljs.core.remove.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"_uuid","_uuid",797900280),null], null), null))),rows);
});
/**
 * Processes dataset data for display in a table: filtering, sorting, and pagination.
 * 
 *   Returns a map containing:
 *  - :filtered-data (seq): Data after filtering.
 *  - :page-data (vector): Data for the current page.
 *  - :total-rows (int): Total count after filtering.
 *  - :start-idx (int): Start index of display.
 *  - :end-idx (int): End index of display.
 *  - :visible-columns (vector): Eager vector of visible column keys.
 */
bb_web_ds_tools.utils.dataset_processing.process_table_data = (function bb_web_ds_tools$utils$dataset_processing$process_table_data(data,p__35208){
var map__35209 = p__35208;
var map__35209__$1 = cljs.core.__destructure_map(map__35209);
var page = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35209__$1,new cljs.core.Keyword(null,"page","page",849072397));
var rows_per_page = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35209__$1,new cljs.core.Keyword(null,"rows-per-page","rows-per-page",249655959));
var filters = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35209__$1,new cljs.core.Keyword(null,"filters","filters",974726919));
var hidden_columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35209__$1,new cljs.core.Keyword(null,"hidden-columns","hidden-columns",-1045524800));
var sort_col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35209__$1,new cljs.core.Keyword(null,"sort-col","sort-col",-718754882));
var sort_dir = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35209__$1,new cljs.core.Keyword(null,"sort-dir","sort-dir",35994757));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35209__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
var all_cols = (function (){var or__5162__auto__ = columns;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.utils.dataset_processing.visible_all_columns(data);
}
})();
var hidden_set = ((cljs.core.set_QMARK_(hidden_columns))?hidden_columns:cljs.core.set(cljs.core.keys(hidden_columns)));
var compiled_filters = ((cljs.core.seq(filters))?bb_web_ds_tools.utils.dataset_processing.compile_filters(filters):null);
var filtered_data = bb_web_ds_tools.utils.dataset_processing.apply_filters(data,compiled_filters);
var sorted_data = bb_web_ds_tools.utils.dataset_processing.apply_sorting(filtered_data,sort_col,sort_dir);
var pagination = bb_web_ds_tools.utils.dataset_processing.get_pagination_info(sorted_data,page,rows_per_page);
var visible_columns = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$1(hidden_set),all_cols);
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"filtered-data","filtered-data",732030032),filtered_data,new cljs.core.Keyword(null,"visible-columns","visible-columns",1134718660),visible_columns], null),pagination], 0));
});

//# sourceMappingURL=bb_web_ds_tools.utils.dataset_processing.js.map
