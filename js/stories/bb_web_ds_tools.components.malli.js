var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./malli.provider.js");
require("./malli.generator.js");
require("./malli.core.js");
require("./malli.json_schema.js");
require("./clojure.string.js");
require("./cljs.pprint.js");
require("./clojure.edn.js");
require("./bb_web_ds_tools.components.common.js");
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

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.components.malli.js");

goog.provide('bb_web_ds_tools.components.malli');
/**
 * Comparator for time objects (Java time or JS Joda).
 * 
 *   Args:
 *  a (any): First time object.
 *  b (any): Second time object.
 * 
 *   Returns:
 *  int: Negative if a < b, positive if a > b, 0 if equal.
 */
bb_web_ds_tools.components.malli.compare_time = (function bb_web_ds_tools$components$malli$compare_time(a,b){
if(cljs.core.truth_((function (){var and__5160__auto__ = a;
if(cljs.core.truth_(and__5160__auto__)){
return a.compareTo;
} else {
return and__5160__auto__;
}
})())){
return a.compareTo(b);
} else {
return cljs.core.compare(a,b);
}
});
/**
 * Parses a string or number to an integer. Cross-platform.
 * 
 *   Args:
 *  s (string|int): The value to parse.
 * 
 *   Returns:
 *  integer: The parsed integer.
 */
bb_web_ds_tools.components.malli.parse_int = (function bb_web_ds_tools$components$malli$parse_int(s){
if(cljs.core.int_QMARK_(s)){
return s;
} else {
return cljs.core.parse_long(clojure.string.trim((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(s))));
}
});
/**
 * Reads EDN from a string. Cross-platform.
 * 
 *   Args:
 *  s (string): The EDN string.
 * 
 *   Returns:
 *  any: The parsed data.
 */
bb_web_ds_tools.components.malli.read_edn = (function bb_web_ds_tools$components$malli$read_edn(s){
return clojure.edn.read_string.cljs$core$IFn$_invoke$arity$1(s);
});
/**
 * Parses a JSON string. Cross-platform.
 * 
 *   Args:
 *  s (string): The JSON string.
 * 
 *   Returns:
 *  any: The parsed data (keywordized keys in Clojure).
 */
bb_web_ds_tools.components.malli.parse_json = (function bb_web_ds_tools$components$malli$parse_json(s){
return cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(JSON.parse(s),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
});
/**
 * Generates a JSON string from data. Cross-platform.
 * 
 *   Args:
 *  data (any): The data to serialize.
 * 
 *   Returns:
 *  string: The JSON string.
 */
bb_web_ds_tools.components.malli.generate_json = (function bb_web_ds_tools$components$malli$generate_json(data){
return JSON.stringify(cljs.core.clj__GT_js(data),null,(2));
});
/**
 * Pretty prints data to a string. Cross-platform.
 * 
 *   Args:
 *  data (any): The data to print.
 * 
 *   Returns:
 *  string: The formatted string.
 */
bb_web_ds_tools.components.malli.pretty_print_str = (function bb_web_ds_tools$components$malli$pretty_print_str(data){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__36747_36967 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__36748_36968 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__36749_36969 = true;
var _STAR_print_fn_STAR__temp_val__36750_36970 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__36749_36969);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__36750_36970);

try{cljs.pprint.pprint.cljs$core$IFn$_invoke$arity$1(data);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__36748_36968);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__36747_36967);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
});
/**
 * Detects input format (EDN or JSON) and parses it.
 * 
 *   Args:
 *  text (string): The input text.
 * 
 *   Returns:
 *  any: The parsed data or nil.
 */
bb_web_ds_tools.components.malli.detect_and_parse = (function bb_web_ds_tools$components$malli$detect_and_parse(text){
if(clojure.string.blank_QMARK_(text)){
return null;
} else {
try{return bb_web_ds_tools.components.malli.read_edn(text);
}catch (e36782){var _ = e36782;
try{return bb_web_ds_tools.components.malli.parse_json(text);
}catch (e36783){var ___$1 = e36783;
return null;
}}}
});
/**
 * Parses a Malli schema from EDN string.
 * 
 *   Args:
 *  schema-text (string): The schema EDN string.
 * 
 *   Returns:
 *  map: {:success true :schema ...} or {:success false :error ...}.
 */
bb_web_ds_tools.components.malli.parse_schema_and_generate = (function bb_web_ds_tools$components$malli$parse_schema_and_generate(schema_text){
try{var schema = bb_web_ds_tools.components.malli.read_edn(schema_text);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"success","success",1890645906),true,new cljs.core.Keyword(null,"schema","schema",-1582001791),schema], null);
}catch (e36784){var e = e36784;
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"success","success",1890645906),false,new cljs.core.Keyword(null,"error","error",-978969032),(""+"Invalid schema EDN: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ex_message(e)))], null);
}});
/**
 * Generates random data from a Malli schema.
 * 
 *   Args:
 *  schema (any): The Malli schema.
 *  samples (int): Number of samples.
 *  format (keyword): Output format (:edn or :json).
 * 
 *   Returns:
 *  map: {:success true :output string :data any}.
 */
bb_web_ds_tools.components.malli.generate_data = (function bb_web_ds_tools$components$malli$generate_data(schema,samples,format){
if(cljs.core.truth_((function (){var and__5160__auto__ = schema;
if(cljs.core.truth_(and__5160__auto__)){
return (samples > (0));
} else {
return and__5160__auto__;
}
})())){
try{var data = (((samples > (1)))?cljs.core.vec(cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$2(samples,(function (){
return malli.generator.generate.cljs$core$IFn$_invoke$arity$1(schema);
}))):malli.generator.generate.cljs$core$IFn$_invoke$arity$1(schema));
var output = (function (){var G__36787 = format;
var G__36787__$1 = (((G__36787 instanceof cljs.core.Keyword))?G__36787.fqn:null);
switch (G__36787__$1) {
case "edn":
return bb_web_ds_tools.components.malli.pretty_print_str(data);

break;
case "json":
return bb_web_ds_tools.components.malli.generate_json(data);

break;
default:
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([data], 0));

}
})();
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"success","success",1890645906),true,new cljs.core.Keyword(null,"output","output",-1105869043),output,new cljs.core.Keyword(null,"data","data",-232669377),data], null);
}catch (e36785){var e = e36785;
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"success","success",1890645906),false,new cljs.core.Keyword(null,"error","error",-978969032),(""+"Generation failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ex_message(e)))], null);
}} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"success","success",1890645906),false,new cljs.core.Keyword(null,"error","error",-978969032),"Invalid schema or samples."], null);
}
});
bb_web_ds_tools.components.malli.default_provider_sample_size = (500);
/**
 * Deterministically samples up to `max-n` evenly-spaced items (including index 0
 * and `(dec n)`) when `data` is a sequential collection exceeding `max-n`.
 */
bb_web_ds_tools.components.malli.sample_for_provider = (function bb_web_ds_tools$components$malli$sample_for_provider(data,max_n){
if(((cljs.core.sequential_QMARK_(data)) && (((typeof max_n === 'number') && ((max_n > (0))))))){
var v = ((cljs.core.vector_QMARK_(data))?data:cljs.core.vec(data));
var n = cljs.core.count(v);
var limit = (max_n | 0);
if((((limit > (0))) && ((n > limit)))){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),limit)){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.nth.cljs$core$IFn$_invoke$arity$2(v,(0))], null);
} else {
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__36795_SHARP_){
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(v,cljs.core.quot((p1__36795_SHARP_ * (n - (1))),(limit - (1))));
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(limit));
}
} else {
return data;
}
} else {
return data;
}
});
bb_web_ds_tools.components.malli.annotate_map_entry = (function bb_web_ds_tools$components$malli$annotate_map_entry(entry,maps){
if(cljs.core.vector_QMARK_(entry)){
var has_props_QMARK_ = cljs.core.map_QMARK_(cljs.core.second(entry));
var k = cljs.core.first(entry);
var vec__36798 = ((has_props_QMARK_)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.second(entry),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(entry,(2))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,cljs.core.second(entry)], null));
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36798,(0),null);
var v_schema = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36798,(1),null);
var col_vals = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__36796_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__36796_SHARP_,k);
}),maps);
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"entry","entry",505168823),new cljs.core.Keyword(null,"key","key",-1516042587),k,new cljs.core.Keyword(null,"props","props",453281727),p,new cljs.core.Keyword(null,"child","child",623967545),(bb_web_ds_tools.components.malli.annotate_schema.cljs$core$IFn$_invoke$arity$2 ? bb_web_ds_tools.components.malli.annotate_schema.cljs$core$IFn$_invoke$arity$2(v_schema,col_vals) : bb_web_ds_tools.components.malli.annotate_schema.call(null,v_schema,col_vals))], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"entry-raw","entry-raw",-690420231),new cljs.core.Keyword(null,"original","original",-445386197),entry], null);
}
});
/**
 * Recursively builds a tree of {:type ... :data ...} to align data with schema.
 */
bb_web_ds_tools.components.malli.annotate_schema = (function bb_web_ds_tools$components$malli$annotate_schema(schema,data){
if(((cljs.core.vector_QMARK_(schema)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"map","map",1371690461),cljs.core.first(schema))))){
var vec__36806 = schema;
var seq__36807 = cljs.core.seq(vec__36806);
var first__36808 = cljs.core.first(seq__36807);
var seq__36807__$1 = cljs.core.next(seq__36807);
var type = first__36808;
var tail = seq__36807__$1;
var vec__36809 = ((cljs.core.map_QMARK_(cljs.core.first(tail)))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.first(tail),cljs.core.rest(tail)], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,tail], null));
var props = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36809,(0),null);
var entries = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36809,(1),null);
var maps = ((cljs.core.map_QMARK_(data))?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [data], null):((((cljs.core.vector_QMARK_(data)) && (cljs.core.every_QMARK_(cljs.core.map_QMARK_,data))))?data:cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.filter.cljs$core$IFn$_invoke$arity$1(cljs.core.map_QMARK_),data)
));
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"map","map",1371690461),new cljs.core.Keyword(null,"schema-type","schema-type",-1474759536),type,new cljs.core.Keyword(null,"props","props",453281727),props,new cljs.core.Keyword(null,"children","children",-940561982),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__36804_SHARP_){
return bb_web_ds_tools.components.malli.annotate_map_entry(p1__36804_SHARP_,maps);
}),entries)], null);
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.vector_QMARK_(schema);
if(and__5160__auto__){
var G__36813 = cljs.core.first(schema);
var fexpr__36812 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"sequential","sequential",-1082983960),null,new cljs.core.Keyword(null,"vector","vector",1902966158),null,new cljs.core.Keyword(null,"set","set",304602554),null], null), null);
return (fexpr__36812.cljs$core$IFn$_invoke$arity$1 ? fexpr__36812.cljs$core$IFn$_invoke$arity$1(G__36813) : fexpr__36812.call(null,G__36813));
} else {
return and__5160__auto__;
}
})())){
var vec__36814 = schema;
var type = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36814,(0),null);
var child_schema = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36814,(1),null);
var child_data = ((cljs.core.every_QMARK_(cljs.core.coll_QMARK_,data))?cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.cat,data):data);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"collection","collection",-683361892),new cljs.core.Keyword(null,"collection-type","collection-type",-448917118),type,new cljs.core.Keyword(null,"child","child",623967545),(bb_web_ds_tools.components.malli.annotate_schema.cljs$core$IFn$_invoke$arity$2 ? bb_web_ds_tools.components.malli.annotate_schema.cljs$core$IFn$_invoke$arity$2(child_schema,child_data) : bb_web_ds_tools.components.malli.annotate_schema.call(null,child_schema,child_data))], null);
} else {
if(((cljs.core.vector_QMARK_(schema)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"maybe","maybe",-314397560),cljs.core.first(schema))))){
var vec__36821 = schema;
var type = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36821,(0),null);
var child_schema = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36821,(1),null);
var child_data = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$1(cljs.core.nil_QMARK_),data);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"wrapper","wrapper",-969103524),new cljs.core.Keyword(null,"wrapper-type","wrapper-type",-1307888434),type,new cljs.core.Keyword(null,"child","child",623967545),(bb_web_ds_tools.components.malli.annotate_schema.cljs$core$IFn$_invoke$arity$2 ? bb_web_ds_tools.components.malli.annotate_schema.cljs$core$IFn$_invoke$arity$2(child_schema,child_data) : bb_web_ds_tools.components.malli.annotate_schema.call(null,child_schema,child_data))], null);
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"leaf","leaf",1306118732),new cljs.core.Keyword(null,"schema","schema",-1582001791),schema,new cljs.core.Keyword(null,"data","data",-232669377),data], null);

}
}
}
});
/**
 * Single-pass O(N) [min max] using comparator `cmp` over values matching `pred`.
 */
bb_web_ds_tools.components.malli.min_max_by = (function bb_web_ds_tools$components$malli$min_max_by(pred,cmp,xs){
return cljs.core.transduce.cljs$core$IFn$_invoke$arity$4(cljs.core.filter.cljs$core$IFn$_invoke$arity$1(pred),cljs.core.completing.cljs$core$IFn$_invoke$arity$1((function (acc,x){
if((acc == null)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [x,x], null);
} else {
var vec__36825 = acc;
var lo = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36825,(0),null);
var hi = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36825,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [((((cmp.cljs$core$IFn$_invoke$arity$2 ? cmp.cljs$core$IFn$_invoke$arity$2(x,lo) : cmp.call(null,x,lo)) < (0)))?x:lo),((((cmp.cljs$core$IFn$_invoke$arity$2 ? cmp.cljs$core$IFn$_invoke$arity$2(x,hi) : cmp.call(null,x,hi)) > (0)))?x:hi)], null);
}
})),null,xs);
});
bb_web_ds_tools.components.malli.refine_enum = (function bb_web_ds_tools$components$malli$refine_enum(node,max_values){
var d = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(node);
var res = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__36828,x){
var vec__36829 = p__36828;
var seen = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36829,(0),null);
var max_len = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36829,(1),null);
var acc = vec__36829;
if(((typeof x === 'string') && ((!(cljs.core.contains_QMARK_(seen,x)))))){
var seen_SINGLEQUOTE_ = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(seen,x);
if((cljs.core.count(seen_SINGLEQUOTE_) > max_values)){
return cljs.core.reduced(new cljs.core.Keyword(null,"exceeded","exceeded",-343172424));
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [seen_SINGLEQUOTE_,cljs.core.max.cljs$core$IFn$_invoke$arity$2(max_len,cljs.core.count(x))], null);
}
} else {
return acc;
}
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.PersistentHashSet.EMPTY,(0)], null),d);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"exceeded","exceeded",-343172424),res)){
return node;
} else {
var vec__36836 = res;
var seen = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36836,(0),null);
var max_len = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36836,(1),null);
var unique_count = cljs.core.count(seen);
var total = cljs.core.count(d);
if((((unique_count > (0))) && ((((unique_count <= max_values)) && ((((unique_count < (0.1 * total))) || ((max_len < (60))))))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(node,new cljs.core.Keyword(null,"schema","schema",-1582001791),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"enum","enum",1679018432)], null),cljs.core.sort.cljs$core$IFn$_invoke$arity$1(seen)));
} else {
return node;
}
}
});
bb_web_ds_tools.components.malli.add_min_max = (function bb_web_ds_tools$components$malli$add_min_max(node,min_val,max_val){
var s = new cljs.core.Keyword(null,"schema","schema",-1582001791).cljs$core$IFn$_invoke$arity$1(node);
var existing_props = ((((cljs.core.vector_QMARK_(s)) && (cljs.core.map_QMARK_(cljs.core.second(s)))))?cljs.core.second(s):null);
var new_props = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([existing_props,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"min","min",444991522),min_val,new cljs.core.Keyword(null,"max","max",61366548),max_val], null)], 0));
var new_schema = ((cljs.core.vector_QMARK_(s))?((cljs.core.map_QMARK_(cljs.core.second(s)))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(s,(1),new_props):cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.first(s),new_props], null),cljs.core.rest(s))):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [s,new_props], null));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(node,new cljs.core.Keyword(null,"schema","schema",-1582001791),new_schema);
});
bb_web_ds_tools.components.malli.refine_leaf = (function bb_web_ds_tools$components$malli$refine_leaf(var_args){
var G__36844 = arguments.length;
switch (G__36844) {
case 2:
return bb_web_ds_tools.components.malli.refine_leaf.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return bb_web_ds_tools.components.malli.refine_leaf.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.components.malli.refine_leaf.cljs$core$IFn$_invoke$arity$2 = (function (node,max_values){
return bb_web_ds_tools.components.malli.refine_leaf.cljs$core$IFn$_invoke$arity$3(node,max_values,false);
}));

(bb_web_ds_tools.components.malli.refine_leaf.cljs$core$IFn$_invoke$arity$3 = (function (node,max_values,sampled_QMARK_){
var s = new cljs.core.Keyword(null,"schema","schema",-1582001791).cljs$core$IFn$_invoke$arity$1(node);
var d = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(node);
var s_type = ((cljs.core.vector_QMARK_(s))?cljs.core.first(s):s);
var refined_node = ((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s_type,new cljs.core.Symbol(null,"string?","string?",-1129175764,null))) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s_type,new cljs.core.Keyword(null,"string","string",-1989541586)))))?bb_web_ds_tools.components.malli.refine_enum(node,max_values):(cljs.core.truth_((function (){var fexpr__36845 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"double","double",884886883),null,new cljs.core.Symbol(null,"int?","int?",1799729645,null),null,new cljs.core.Keyword(null,"int","int",-1741416922),null,new cljs.core.Keyword(null,"number","number",1570378438),null,new cljs.core.Symbol(null,"number?","number?",-1747282210,null),null,new cljs.core.Symbol(null,"double?","double?",-2146564276,null),null], null), null);
return (fexpr__36845.cljs$core$IFn$_invoke$arity$1 ? fexpr__36845.cljs$core$IFn$_invoke$arity$1(s_type) : fexpr__36845.call(null,s_type));
})())?(function (){var temp__5823__auto__ = bb_web_ds_tools.components.malli.min_max_by(cljs.core.number_QMARK_,cljs.core.compare,d);
if(cljs.core.truth_(temp__5823__auto__)){
var vec__36846 = temp__5823__auto__;
var lo = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36846,(0),null);
var hi = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36846,(1),null);
return bb_web_ds_tools.components.malli.add_min_max(node,lo,hi);
} else {
return node;
}
})():((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s_type,new cljs.core.Symbol(null,"inst?","inst?",1614698981,null))) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s_type,new cljs.core.Keyword(null,"inst","inst",645962501)))))?(function (){var temp__5823__auto__ = bb_web_ds_tools.components.malli.min_max_by(cljs.core.inst_QMARK_,cljs.core.compare,d);
if(cljs.core.truth_(temp__5823__auto__)){
var vec__36852 = temp__5823__auto__;
var lo = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36852,(0),null);
var hi = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36852,(1),null);
return bb_web_ds_tools.components.malli.add_min_max(node,lo,hi);
} else {
return node;
}
})():(cljs.core.truth_((function (){var fexpr__36856 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword("time","local-date","time/local-date",1831222439),null,new cljs.core.Keyword("time","local-date-time","time/local-date-time",-1739557259),null,new cljs.core.Keyword("time","instant","time/instant",641198777),null], null), null);
return (fexpr__36856.cljs$core$IFn$_invoke$arity$1 ? fexpr__36856.cljs$core$IFn$_invoke$arity$1(s_type) : fexpr__36856.call(null,s_type));
})())?(function (){var temp__5823__auto__ = bb_web_ds_tools.components.malli.min_max_by(cljs.core.some_QMARK_,bb_web_ds_tools.components.malli.compare_time,d);
if(cljs.core.truth_(temp__5823__auto__)){
var vec__36857 = temp__5823__auto__;
var lo = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36857,(0),null);
var hi = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36857,(1),null);
return bb_web_ds_tools.components.malli.add_min_max(node,lo,hi);
} else {
return node;
}
})():node
))));
var refined_s = new cljs.core.Keyword(null,"schema","schema",-1582001791).cljs$core$IFn$_invoke$arity$1(refined_node);
var refined_s_type = ((cljs.core.vector_QMARK_(refined_s))?cljs.core.first(refined_s):refined_s);
if(cljs.core.truth_((function (){var and__5160__auto__ = sampled_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = cljs.core.not((function (){var fexpr__36860 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Symbol(null,"nil?","nil?",1612038930,null),null,new cljs.core.Keyword(null,"maybe","maybe",-314397560),null,new cljs.core.Symbol(null,"any?","any?",-318999933,null),null,new cljs.core.Keyword(null,"nil","nil",99600501),null,new cljs.core.Keyword(null,"any","any",1705907423),null], null), null);
return (fexpr__36860.cljs$core$IFn$_invoke$arity$1 ? fexpr__36860.cljs$core$IFn$_invoke$arity$1(refined_s_type) : fexpr__36860.call(null,refined_s_type));
})());
if(and__5160__auto____$1){
return cljs.core.some(cljs.core.nil_QMARK_,d);
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(refined_node,new cljs.core.Keyword(null,"schema","schema",-1582001791),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"maybe","maybe",-314397560),refined_s], null));
} else {
return refined_node;
}
}));

(bb_web_ds_tools.components.malli.refine_leaf.cljs$lang$maxFixedArity = 3);

bb_web_ds_tools.components.malli.refine_annotated_tree = (function bb_web_ds_tools$components$malli$refine_annotated_tree(node,max_values,sampled_QMARK_){
if(cljs.core.map_QMARK_(node)){
var G__36862 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(node);
var G__36862__$1 = (((G__36862 instanceof cljs.core.Keyword))?G__36862.fqn:null);
switch (G__36862__$1) {
case "map":
return cljs.core.into.cljs$core$IFn$_invoke$arity$3((cljs.core.truth_(new cljs.core.Keyword(null,"props","props",453281727).cljs$core$IFn$_invoke$arity$1(node))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"schema-type","schema-type",-1474759536).cljs$core$IFn$_invoke$arity$1(node),new cljs.core.Keyword(null,"props","props",453281727).cljs$core$IFn$_invoke$arity$1(node)], null):new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"schema-type","schema-type",-1474759536).cljs$core$IFn$_invoke$arity$1(node)], null)),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p1__36861_SHARP_){
return (bb_web_ds_tools.components.malli.refine_annotated_tree.cljs$core$IFn$_invoke$arity$3 ? bb_web_ds_tools.components.malli.refine_annotated_tree.cljs$core$IFn$_invoke$arity$3(p1__36861_SHARP_,max_values,sampled_QMARK_) : bb_web_ds_tools.components.malli.refine_annotated_tree.call(null,p1__36861_SHARP_,max_values,sampled_QMARK_));
})),new cljs.core.Keyword(null,"children","children",-940561982).cljs$core$IFn$_invoke$arity$1(node));

break;
case "entry":
var child_schema = (function (){var G__36864 = new cljs.core.Keyword(null,"child","child",623967545).cljs$core$IFn$_invoke$arity$1(node);
var G__36865 = max_values;
var G__36866 = sampled_QMARK_;
return (bb_web_ds_tools.components.malli.refine_annotated_tree.cljs$core$IFn$_invoke$arity$3 ? bb_web_ds_tools.components.malli.refine_annotated_tree.cljs$core$IFn$_invoke$arity$3(G__36864,G__36865,G__36866) : bb_web_ds_tools.components.malli.refine_annotated_tree.call(null,G__36864,G__36865,G__36866));
})();
if(cljs.core.truth_(new cljs.core.Keyword(null,"props","props",453281727).cljs$core$IFn$_invoke$arity$1(node))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"key","key",-1516042587).cljs$core$IFn$_invoke$arity$1(node),new cljs.core.Keyword(null,"props","props",453281727).cljs$core$IFn$_invoke$arity$1(node),child_schema], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"key","key",-1516042587).cljs$core$IFn$_invoke$arity$1(node),child_schema], null);
}

break;
case "entry-raw":
return new cljs.core.Keyword(null,"original","original",-445386197).cljs$core$IFn$_invoke$arity$1(node);

break;
case "collection":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"collection-type","collection-type",-448917118).cljs$core$IFn$_invoke$arity$1(node),(function (){var G__36869 = new cljs.core.Keyword(null,"child","child",623967545).cljs$core$IFn$_invoke$arity$1(node);
var G__36870 = max_values;
var G__36871 = sampled_QMARK_;
return (bb_web_ds_tools.components.malli.refine_annotated_tree.cljs$core$IFn$_invoke$arity$3 ? bb_web_ds_tools.components.malli.refine_annotated_tree.cljs$core$IFn$_invoke$arity$3(G__36869,G__36870,G__36871) : bb_web_ds_tools.components.malli.refine_annotated_tree.call(null,G__36869,G__36870,G__36871));
})()], null);

break;
case "wrapper":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"wrapper-type","wrapper-type",-1307888434).cljs$core$IFn$_invoke$arity$1(node),(function (){var G__36874 = new cljs.core.Keyword(null,"child","child",623967545).cljs$core$IFn$_invoke$arity$1(node);
var G__36875 = max_values;
var G__36876 = sampled_QMARK_;
return (bb_web_ds_tools.components.malli.refine_annotated_tree.cljs$core$IFn$_invoke$arity$3 ? bb_web_ds_tools.components.malli.refine_annotated_tree.cljs$core$IFn$_invoke$arity$3(G__36874,G__36875,G__36876) : bb_web_ds_tools.components.malli.refine_annotated_tree.call(null,G__36874,G__36875,G__36876));
})()], null);

break;
case "leaf":
return new cljs.core.Keyword(null,"schema","schema",-1582001791).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.malli.refine_leaf.cljs$core$IFn$_invoke$arity$3(node,max_values,sampled_QMARK_));

break;
default:
return node;

}
} else {
return node;
}
});
/**
 * Refines schema by replacing string types with enums and adding min/max to numbers and dates.
 */
bb_web_ds_tools.components.malli.refine_schema_with_data = (function bb_web_ds_tools$components$malli$refine_schema_with_data(var_args){
var G__36880 = arguments.length;
switch (G__36880) {
case 3:
return bb_web_ds_tools.components.malli.refine_schema_with_data.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return bb_web_ds_tools.components.malli.refine_schema_with_data.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.components.malli.refine_schema_with_data.cljs$core$IFn$_invoke$arity$3 = (function (schema,data,max_values){
return bb_web_ds_tools.components.malli.refine_schema_with_data.cljs$core$IFn$_invoke$arity$4(schema,data,max_values,false);
}));

(bb_web_ds_tools.components.malli.refine_schema_with_data.cljs$core$IFn$_invoke$arity$4 = (function (schema,data,max_values,sampled_QMARK_){
return bb_web_ds_tools.components.malli.refine_annotated_tree(bb_web_ds_tools.components.malli.annotate_schema(schema,data),max_values,sampled_QMARK_);
}));

(bb_web_ds_tools.components.malli.refine_schema_with_data.cljs$lang$maxFixedArity = 4);

/**
 * Infers a Malli schema from data.
 * 
 *   Args:
 *  input-data (coll): The input data sample.
 *  max-enum-values (int, optional): Max values to infer enum. Default 200.
 *  opts (map, optional): Options map supporting `:sample-size` (default 500).
 * 
 *   Returns:
 *  map: {:success true :schema any} or error.
 */
bb_web_ds_tools.components.malli.infer_schema = (function bb_web_ds_tools$components$malli$infer_schema(var_args){
var G__36888 = arguments.length;
switch (G__36888) {
case 1:
return bb_web_ds_tools.components.malli.infer_schema.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.components.malli.infer_schema.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return bb_web_ds_tools.components.malli.infer_schema.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.components.malli.infer_schema.cljs$core$IFn$_invoke$arity$1 = (function (input_data){
return bb_web_ds_tools.components.malli.infer_schema.cljs$core$IFn$_invoke$arity$3(input_data,(200),cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.components.malli.infer_schema.cljs$core$IFn$_invoke$arity$2 = (function (input_data,max_enum_values){
return bb_web_ds_tools.components.malli.infer_schema.cljs$core$IFn$_invoke$arity$3(input_data,max_enum_values,cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.components.malli.infer_schema.cljs$core$IFn$_invoke$arity$3 = (function (input_data,max_enum_values,p__36908){
var map__36909 = p__36908;
var map__36909__$1 = cljs.core.__destructure_map(map__36909);
var sample_size = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__36909__$1,new cljs.core.Keyword(null,"sample-size","sample-size",-783113780),bb_web_ds_tools.components.malli.default_provider_sample_size);
if(((cljs.core.coll_QMARK_(input_data)) && (cljs.core.seq(input_data)))){
var max_enum = (function (){var or__5162__auto__ = max_enum_values;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (200);
}
})();
var provider_data = bb_web_ds_tools.components.malli.sample_for_provider(input_data,sample_size);
var sampled_QMARK_ = (!((provider_data === input_data)));
var schema = malli.provider.provide.cljs$core$IFn$_invoke$arity$1(provider_data);
var refined_schema = bb_web_ds_tools.components.malli.refine_schema_with_data.cljs$core$IFn$_invoke$arity$4(schema,input_data,max_enum,sampled_QMARK_);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"success","success",1890645906),true,new cljs.core.Keyword(null,"schema","schema",-1582001791),refined_schema], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"success","success",1890645906),false,new cljs.core.Keyword(null,"error","error",-978969032),"Invalid input data or empty sequence."], null);
}
}));

(bb_web_ds_tools.components.malli.infer_schema.cljs$lang$maxFixedArity = 3);

/**
 * Parses generated data string back to data for saving.
 * 
 *   Args:
 *  generated-data (string): The data string.
 *  format (keyword): The format.
 * 
 *   Returns:
 *  any: The parsed data or nil.
 */
bb_web_ds_tools.components.malli.save_dataset_data = (function bb_web_ds_tools$components$malli$save_dataset_data(generated_data,format){
var data = (function (){var G__36912 = format;
var G__36912__$1 = (((G__36912 instanceof cljs.core.Keyword))?G__36912.fqn:null);
switch (G__36912__$1) {
case "edn":
try{return bb_web_ds_tools.components.malli.read_edn(generated_data);
}catch (e36914){var _ = e36914;
return null;
}
break;
case "json":
try{return bb_web_ds_tools.components.malli.parse_json(generated_data);
}catch (e36915){var _ = e36915;
return null;
}
break;
default:
return null;

}
})();
if(cljs.core.coll_QMARK_(data)){
return data;
} else {
return null;
}
});
/**
 * Validates data against a schema.
 * 
 *   Args:
 *  schema (any): The Malli schema.
 *  data (any): The data to validate.
 * 
 *   Returns:
 *  map: {:success true :result string} or error.
 */
bb_web_ds_tools.components.malli.validate_data = (function bb_web_ds_tools$components$malli$validate_data(schema,data){
if((!((schema == null)))){
try{if(cljs.core.truth_(malli.core.validate.cljs$core$IFn$_invoke$arity$2(schema,data))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"success","success",1890645906),true,new cljs.core.Keyword(null,"result","result",1415092211),"\u2705 Data is valid."], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"success","success",1890645906),false,new cljs.core.Keyword(null,"result","result",1415092211),malli.core.explain.cljs$core$IFn$_invoke$arity$2(schema,data)], null);
}
}catch (e36940){var e = e36940;
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"success","success",1890645906),false,new cljs.core.Keyword(null,"error","error",-978969032),(""+"Validation failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ex_message(e)))], null);
}} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"success","success",1890645906),false,new cljs.core.Keyword(null,"error","error",-978969032),"Invalid schema or data."], null);
}
});
/**
 * Transforms a Malli schema to JSON Schema.
 * 
 *   Args:
 *  schema (any): The Malli schema.
 * 
 *   Returns:
 *  map: {:success true :json-schema string} or error.
 */
bb_web_ds_tools.components.malli.transform_to_json_schema = (function bb_web_ds_tools$components$malli$transform_to_json_schema(schema){
if(cljs.core.truth_(schema)){
try{return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"success","success",1890645906),true,new cljs.core.Keyword(null,"json-schema","json-schema",389191695),bb_web_ds_tools.components.malli.generate_json(malli.json_schema.transform.cljs$core$IFn$_invoke$arity$1(schema))], null);
}catch (e36941){var e = e36941;
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"success","success",1890645906),false,new cljs.core.Keyword(null,"error","error",-978969032),(""+"Transformation failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ex_message(e)))], null);
}} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"success","success",1890645906),false,new cljs.core.Keyword(null,"error","error",-978969032),"Invalid schema."], null);
}
});
/**
 * Renders the legacy inference panel.
 * 
 *     Args:
 *       props (map): {:values, :handle-change, :on-infer, :inferred-schema}.
 * 
 *     Returns:
 *       vector: A hiccup vector.
 */
bb_web_ds_tools.components.malli.inference_panel = (function bb_web_ds_tools$components$malli$inference_panel(p__36944){
var map__36947 = p__36944;
var map__36947__$1 = cljs.core.__destructure_map(map__36947);
var values = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36947__$1,new cljs.core.Keyword(null,"values","values",372645556));
var handle_change = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36947__$1,new cljs.core.Keyword(null,"handle-change","handle-change",741134083));
var on_infer = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36947__$1,new cljs.core.Keyword(null,"on-infer","on-infer",78181482));
var inferred_schema = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36947__$1,new cljs.core.Keyword(null,"inferred-schema","inferred-schema",1558411545));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.card,cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-xl font-semibold text-white mb-4 flex items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null),"\uD83E\uDDE9"], null),"Schema Inference"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"grid grid-cols-1 lg:grid-cols-2 gap-6"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"malli-legacy-inference-input",new cljs.core.Keyword(null,"class","class",-2030961996),"block text-sm font-medium mb-2"], null),"Input Data (EDN)"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.textarea,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),"malli-legacy-inference-input",new cljs.core.Keyword(null,"value","value",305978217),cljs.core.get.cljs$core$IFn$_invoke$arity$2(values,"inference-input"),new cljs.core.Keyword(null,"name","name",1843675177),"inference-input",new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"{:user/name \"Alice\" :user/age 30}",new cljs.core.Keyword(null,"on-change","on-change",-732046149),handle_change,new cljs.core.Keyword(null,"class","class",-2030961996),"h-64"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mt-4"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_infer], null),"Infer Schema"], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h4","h4",2004862993),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"block text-sm font-medium mb-2"], null),"Inferred Schema"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.pre_block,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"content","content",15833224),inferred_schema,new cljs.core.Keyword(null,"class","class",-2030961996),"h-64"], null)], null)], null)], null)], null)], null);
});

/**
 * Renders the legacy generation panel.
 * 
 *     Args:
 *       props (map): {:values, :handle-change, :on-generate, :generated-data}.
 * 
 *     Returns:
 *       vector: A hiccup vector.
 */
bb_web_ds_tools.components.malli.generation_panel = (function bb_web_ds_tools$components$malli$generation_panel(p__36952){
var map__36953 = p__36952;
var map__36953__$1 = cljs.core.__destructure_map(map__36953);
var values = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36953__$1,new cljs.core.Keyword(null,"values","values",372645556));
var handle_change = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36953__$1,new cljs.core.Keyword(null,"handle-change","handle-change",741134083));
var on_generate = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36953__$1,new cljs.core.Keyword(null,"on-generate","on-generate",-1231561477));
var generated_data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36953__$1,new cljs.core.Keyword(null,"generated-data","generated-data",-924406973));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.card,cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-xl font-semibold text-white mb-4 flex items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null),"\uD83C\uDFB2"], null),"Data Generation"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"grid grid-cols-1 lg:grid-cols-2 gap-6"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"malli-legacy-schema-text",new cljs.core.Keyword(null,"class","class",-2030961996),"block text-sm font-medium mb-2"], null),"Schema (EDN)"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.textarea,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),"malli-legacy-schema-text",new cljs.core.Keyword(null,"value","value",305978217),cljs.core.get.cljs$core$IFn$_invoke$arity$2(values,"schema-text"),new cljs.core.Keyword(null,"name","name",1843675177),"schema-text",new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"[:map [:x int?] [:y int?]]",new cljs.core.Keyword(null,"on-change","on-change",-732046149),handle_change,new cljs.core.Keyword(null,"class","class",-2030961996),"h-64"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mt-4"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_generate], null),"Generate Data"], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h4","h4",2004862993),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"block text-sm font-medium mb-2"], null),"Generated Data"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.pre_block,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"content","content",15833224),generated_data,new cljs.core.Keyword(null,"class","class",-2030961996),"h-64"], null)], null)], null)], null)], null)], null);
});

//# sourceMappingURL=bb_web_ds_tools.components.malli.js.map
