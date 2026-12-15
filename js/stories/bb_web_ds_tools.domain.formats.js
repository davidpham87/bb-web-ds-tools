var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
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

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.domain.formats.js");

goog.provide('bb_web_ds_tools.domain.formats');
/**
 * Human-readable labels for dataset structures.
 */
bb_web_ds_tools.domain.formats.structure_labels = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"columnar","columnar",-1122999701),"Columnar",new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284),"Row (Maps)",new cljs.core.Keyword(null,"row-arrays","row-arrays",1352579974),"Array (Arrays)",new cljs.core.Keyword(null,"tree","tree",-196312028),"Tree (Raw)",new cljs.core.Keyword(null,"lines","lines",-700165781),"Lines",new cljs.core.Keyword(null,"raw","raw",1604651272),"Raw Text"], null);
/**
 * Open registry mapping format keywords to their declarative capabilities.
 */
bb_web_ds_tools.domain.formats.formats = cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"markdown","markdown",1227225089),new cljs.core.Keyword(null,"r","r",-471384190),new cljs.core.Keyword(null,"csv","csv",-1164440893),new cljs.core.Keyword(null,"clojure","clojure",438975815),new cljs.core.Keyword(null,"tsv","tsv",-1254214356),new cljs.core.Keyword(null,"yaml","yaml",2065170959),new cljs.core.Keyword(null,"sql","sql",1251448786),new cljs.core.Keyword(null,"edn","edn",1317840885),new cljs.core.Keyword(null,"python","python",-1034889161),new cljs.core.Keyword(null,"json","json",1279968570),new cljs.core.Keyword(null,"text","text",-1790561697)],[cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword("format","export?","format/export?",-750703997),new cljs.core.Keyword("format","mime","format/mime",1565649637),new cljs.core.Keyword("format","dataset-order","format/dataset-order",138855528),new cljs.core.Keyword("format","default-ext","format/default-ext",1648452777),new cljs.core.Keyword("format","label","format/label",604825131),new cljs.core.Keyword("format","dataset?","format/dataset?",-70324048),new cljs.core.Keyword("format","default-structure","format/default-structure",1110367632),new cljs.core.Keyword("format","monaco-lang","format/monaco-lang",-2068529964),new cljs.core.Keyword("format","extensions","format/extensions",446135389),new cljs.core.Keyword("format","structures","format/structures",1389626877),new cljs.core.Keyword("format","id","format/id",438215229)],[true,"text/markdown",(6),"md","MD",true,new cljs.core.Keyword(null,"columnar","columnar",-1122999701),"markdown",new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["md",null,"markdown",null], null), null),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"columnar","columnar",-1122999701),null], null), null),new cljs.core.Keyword(null,"markdown","markdown",1227225089)]),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword("format","id","format/id",438215229),new cljs.core.Keyword(null,"r","r",-471384190),new cljs.core.Keyword("format","label","format/label",604825131),"R",new cljs.core.Keyword("format","extensions","format/extensions",446135389),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["r",null], null), null),new cljs.core.Keyword("format","default-ext","format/default-ext",1648452777),"R",new cljs.core.Keyword("format","mime","format/mime",1565649637),"text/x-r",new cljs.core.Keyword("format","monaco-lang","format/monaco-lang",-2068529964),"r",new cljs.core.Keyword("format","runtime","format/runtime",1153553147),new cljs.core.Keyword(null,"r-repl","r-repl",-2114415565)], null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword("format","export?","format/export?",-750703997),new cljs.core.Keyword("format","mime","format/mime",1565649637),new cljs.core.Keyword("format","dataset-order","format/dataset-order",138855528),new cljs.core.Keyword("format","default-ext","format/default-ext",1648452777),new cljs.core.Keyword("format","label","format/label",604825131),new cljs.core.Keyword("format","dataset?","format/dataset?",-70324048),new cljs.core.Keyword("format","default-structure","format/default-structure",1110367632),new cljs.core.Keyword("format","monaco-lang","format/monaco-lang",-2068529964),new cljs.core.Keyword("format","extensions","format/extensions",446135389),new cljs.core.Keyword("format","structures","format/structures",1389626877),new cljs.core.Keyword("format","id","format/id",438215229)],[true,"text/csv",(1),"csv","CSV",true,new cljs.core.Keyword(null,"columnar","columnar",-1122999701),"plaintext",new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["csv",null], null), null),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"columnar","columnar",-1122999701),null], null), null),new cljs.core.Keyword(null,"csv","csv",-1164440893)]),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword("format","id","format/id",438215229),new cljs.core.Keyword(null,"clojure","clojure",438975815),new cljs.core.Keyword("format","label","format/label",604825131),"Clojure",new cljs.core.Keyword("format","extensions","format/extensions",446135389),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, ["cljc",null,"cljs",null,"clj",null,"bb",null], null), null),new cljs.core.Keyword("format","default-ext","format/default-ext",1648452777),"clj",new cljs.core.Keyword("format","mime","format/mime",1565649637),"text/x-clojure",new cljs.core.Keyword("format","monaco-lang","format/monaco-lang",-2068529964),"clojure",new cljs.core.Keyword("format","runtime","format/runtime",1153553147),new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991)], null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword("format","export?","format/export?",-750703997),new cljs.core.Keyword("format","mime","format/mime",1565649637),new cljs.core.Keyword("format","dataset-order","format/dataset-order",138855528),new cljs.core.Keyword("format","default-ext","format/default-ext",1648452777),new cljs.core.Keyword("format","label","format/label",604825131),new cljs.core.Keyword("format","dataset?","format/dataset?",-70324048),new cljs.core.Keyword("format","default-structure","format/default-structure",1110367632),new cljs.core.Keyword("format","monaco-lang","format/monaco-lang",-2068529964),new cljs.core.Keyword("format","extensions","format/extensions",446135389),new cljs.core.Keyword("format","structures","format/structures",1389626877),new cljs.core.Keyword("format","id","format/id",438215229)],[true,"text/tab-separated-values",(2),"tsv","TSV",true,new cljs.core.Keyword(null,"columnar","columnar",-1122999701),"plaintext",new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["tsv",null], null), null),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"columnar","columnar",-1122999701),null], null), null),new cljs.core.Keyword(null,"tsv","tsv",-1254214356)]),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword("format","export?","format/export?",-750703997),new cljs.core.Keyword("format","mime","format/mime",1565649637),new cljs.core.Keyword("format","dataset-order","format/dataset-order",138855528),new cljs.core.Keyword("format","default-ext","format/default-ext",1648452777),new cljs.core.Keyword("format","label","format/label",604825131),new cljs.core.Keyword("format","dataset?","format/dataset?",-70324048),new cljs.core.Keyword("format","default-structure","format/default-structure",1110367632),new cljs.core.Keyword("format","monaco-lang","format/monaco-lang",-2068529964),new cljs.core.Keyword("format","extensions","format/extensions",446135389),new cljs.core.Keyword("format","structures","format/structures",1389626877),new cljs.core.Keyword("format","id","format/id",438215229)],[true,"text/yaml",(5),"yaml","YAML",true,new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284),"yaml",new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["yml",null,"yaml",null], null), null),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"tree","tree",-196312028),null,new cljs.core.Keyword(null,"row-arrays","row-arrays",1352579974),null,new cljs.core.Keyword(null,"columnar","columnar",-1122999701),null,new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284),null], null), null),new cljs.core.Keyword(null,"yaml","yaml",2065170959)]),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword("format","id","format/id",438215229),new cljs.core.Keyword(null,"sql","sql",1251448786),new cljs.core.Keyword("format","label","format/label",604825131),"SQL",new cljs.core.Keyword("format","extensions","format/extensions",446135389),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["sql",null], null), null),new cljs.core.Keyword("format","default-ext","format/default-ext",1648452777),"sql",new cljs.core.Keyword("format","mime","format/mime",1565649637),"application/sql",new cljs.core.Keyword("format","monaco-lang","format/monaco-lang",-2068529964),"sql",new cljs.core.Keyword("format","runtime","format/runtime",1153553147),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword("format","export?","format/export?",-750703997),new cljs.core.Keyword("format","mime","format/mime",1565649637),new cljs.core.Keyword("format","dataset-order","format/dataset-order",138855528),new cljs.core.Keyword("format","default-ext","format/default-ext",1648452777),new cljs.core.Keyword("format","label","format/label",604825131),new cljs.core.Keyword("format","dataset?","format/dataset?",-70324048),new cljs.core.Keyword("format","default-structure","format/default-structure",1110367632),new cljs.core.Keyword("format","monaco-lang","format/monaco-lang",-2068529964),new cljs.core.Keyword("format","runtime","format/runtime",1153553147),new cljs.core.Keyword("format","extensions","format/extensions",446135389),new cljs.core.Keyword("format","structures","format/structures",1389626877),new cljs.core.Keyword("format","id","format/id",438215229)],[true,"application/edn",(4),"edn","EDN",true,new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284),"clojure",new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["edn",null], null), null),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"tree","tree",-196312028),null,new cljs.core.Keyword(null,"row-arrays","row-arrays",1352579974),null,new cljs.core.Keyword(null,"columnar","columnar",-1122999701),null,new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284),null], null), null),new cljs.core.Keyword(null,"edn","edn",1317840885)]),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword("format","id","format/id",438215229),new cljs.core.Keyword(null,"python","python",-1034889161),new cljs.core.Keyword("format","label","format/label",604825131),"Python",new cljs.core.Keyword("format","extensions","format/extensions",446135389),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["py",null], null), null),new cljs.core.Keyword("format","default-ext","format/default-ext",1648452777),"py",new cljs.core.Keyword("format","mime","format/mime",1565649637),"text/x-python",new cljs.core.Keyword("format","monaco-lang","format/monaco-lang",-2068529964),"python",new cljs.core.Keyword("format","runtime","format/runtime",1153553147),new cljs.core.Keyword(null,"pyodide","pyodide",-2009894763)], null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword("format","export?","format/export?",-750703997),new cljs.core.Keyword("format","mime","format/mime",1565649637),new cljs.core.Keyword("format","dataset-order","format/dataset-order",138855528),new cljs.core.Keyword("format","default-ext","format/default-ext",1648452777),new cljs.core.Keyword("format","label","format/label",604825131),new cljs.core.Keyword("format","dataset?","format/dataset?",-70324048),new cljs.core.Keyword("format","default-structure","format/default-structure",1110367632),new cljs.core.Keyword("format","monaco-lang","format/monaco-lang",-2068529964),new cljs.core.Keyword("format","extensions","format/extensions",446135389),new cljs.core.Keyword("format","structures","format/structures",1389626877),new cljs.core.Keyword("format","id","format/id",438215229)],[true,"application/json",(3),"json","JSON",true,new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284),"json",new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["json",null], null), null),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"tree","tree",-196312028),null,new cljs.core.Keyword(null,"row-arrays","row-arrays",1352579974),null,new cljs.core.Keyword(null,"columnar","columnar",-1122999701),null,new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284),null], null), null),new cljs.core.Keyword(null,"json","json",1279968570)]),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword("format","mime","format/mime",1565649637),new cljs.core.Keyword("format","dataset-order","format/dataset-order",138855528),new cljs.core.Keyword("format","default-ext","format/default-ext",1648452777),new cljs.core.Keyword("format","label","format/label",604825131),new cljs.core.Keyword("format","dataset?","format/dataset?",-70324048),new cljs.core.Keyword("format","default-structure","format/default-structure",1110367632),new cljs.core.Keyword("format","monaco-lang","format/monaco-lang",-2068529964),new cljs.core.Keyword("format","extensions","format/extensions",446135389),new cljs.core.Keyword("format","structures","format/structures",1389626877),new cljs.core.Keyword("format","id","format/id",438215229)],["text/plain",(7),"txt","TEXT",true,new cljs.core.Keyword(null,"lines","lines",-700165781),"plaintext",new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["txt",null], null), null),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"raw","raw",1604651272),null,new cljs.core.Keyword(null,"lines","lines",-700165781),null], null), null),new cljs.core.Keyword(null,"text","text",-1790561697)])]);
/**
 * Derived lookup map from lowercase file extension string to format keyword.
 */
bb_web_ds_tools.domain.formats.extension__GT_format = cljs.core.reduce_kv((function (acc,fmt_k,p__27708){
var map__27717 = p__27708;
var map__27717__$1 = cljs.core.__destructure_map(map__27717);
var extensions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27717__$1,new cljs.core.Keyword("format","extensions","format/extensions",446135389));
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,ext){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,ext,fmt_k);
}),acc,extensions);
}),cljs.core.PersistentArrayMap.EMPTY,bb_web_ds_tools.domain.formats.formats);
/**
 * Ordered list of formats supported by the dataset importer.
 */
bb_web_ds_tools.domain.formats.dataset_import_formats = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("format","id","format/id",438215229),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("format","dataset-order","format/dataset-order",138855528),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("format","dataset?","format/dataset?",-70324048),cljs.core.vals(bb_web_ds_tools.domain.formats.formats))));
/**
 * Ordered list of formats supported by the dataset exporter.
 */
bb_web_ds_tools.domain.formats.dataset_export_formats = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("format","id","format/id",438215229),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("format","dataset-order","format/dataset-order",138855528),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__27722_SHARP_){
var and__5160__auto__ = new cljs.core.Keyword("format","dataset?","format/dataset?",-70324048).cljs$core$IFn$_invoke$arity$1(p1__27722_SHARP_);
if(cljs.core.truth_(and__5160__auto__)){
return new cljs.core.Keyword("format","export?","format/export?",-750703997).cljs$core$IFn$_invoke$arity$1(p1__27722_SHARP_);
} else {
return and__5160__auto__;
}
}),cljs.core.vals(bb_web_ds_tools.domain.formats.formats))));
/**
 * Set of format keywords supported by the dataset importer.
 */
bb_web_ds_tools.domain.formats.dataset_import_format_set = cljs.core.set(bb_web_ds_tools.domain.formats.dataset_import_formats);
/**
 * Set of format keywords supported by the dataset exporter.
 */
bb_web_ds_tools.domain.formats.dataset_export_format_set = cljs.core.set(bb_web_ds_tools.domain.formats.dataset_export_formats);
/**
 * Returns the capability map for format keyword `fmt`, or nil.
 */
bb_web_ds_tools.domain.formats.format_spec = (function bb_web_ds_tools$domain$formats$format_spec(fmt){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.domain.formats.formats,fmt);
});
/**
 * Returns the display label for format keyword `fmt`.
 */
bb_web_ds_tools.domain.formats.label = (function bb_web_ds_tools$domain$formats$label(fmt){
var or__5162__auto__ = new cljs.core.Keyword("format","label","format/label",604825131).cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.domain.formats.formats,fmt));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = (cljs.core.truth_(fmt)?clojure.string.upper_case(cljs.core.name(fmt)):null);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "TEXT";
}
}
});
/**
 * Returns the MIME type string for format keyword `fmt`.
 */
bb_web_ds_tools.domain.formats.mime_type = (function bb_web_ds_tools$domain$formats$mime_type(fmt){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.domain.formats.formats,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [fmt,new cljs.core.Keyword("format","mime","format/mime",1565649637)], null),"text/plain");
});
/**
 * Returns the Monaco editor language ID for format keyword `fmt`.
 */
bb_web_ds_tools.domain.formats.monaco_language = (function bb_web_ds_tools$domain$formats$monaco_language(fmt){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.domain.formats.formats,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [fmt,new cljs.core.Keyword("format","monaco-lang","format/monaco-lang",-2068529964)], null),"plaintext");
});
/**
 * Returns the set of supported structures for dataset format `fmt`.
 */
bb_web_ds_tools.domain.formats.supported_structures = (function bb_web_ds_tools$domain$formats$supported_structures(fmt){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.domain.formats.formats,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [fmt,new cljs.core.Keyword("format","structures","format/structures",1389626877)], null),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"row-arrays","row-arrays",1352579974),null,new cljs.core.Keyword(null,"columnar","columnar",-1122999701),null,new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284),null], null), null));
});
/**
 * Returns the default structure for dataset format `fmt`.
 */
bb_web_ds_tools.domain.formats.default_structure = (function bb_web_ds_tools$domain$formats$default_structure(fmt){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.domain.formats.formats,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [fmt,new cljs.core.Keyword("format","default-structure","format/default-structure",1110367632)], null),new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284));
});
/**
 * Extracts the lowercase extension (without leading dot) from `filename`, or nil.
 */
bb_web_ds_tools.domain.formats.file_extension = (function bb_web_ds_tools$domain$formats$file_extension(filename){
if(typeof filename === 'string'){
var slash = clojure.string.last_index_of.cljs$core$IFn$_invoke$arity$2(filename,"/");
var start = (cljs.core.truth_(slash)?(slash + (1)):(0));
var dot = clojure.string.last_index_of.cljs$core$IFn$_invoke$arity$2(filename,".");
if(cljs.core.truth_((function (){var and__5160__auto__ = dot;
if(cljs.core.truth_(and__5160__auto__)){
return (((dot > start)) && (((dot + (1)) < ((filename).length))));
} else {
return and__5160__auto__;
}
})())){
return clojure.string.lower_case(cljs.core.subs.cljs$core$IFn$_invoke$arity$2(filename,(dot + (1))));
} else {
return null;
}
} else {
return null;
}
});
/**
 * Infers the format keyword from a filename or path, defaulting to `default-fmt`.
 */
bb_web_ds_tools.domain.formats.format_from_filename = (function bb_web_ds_tools$domain$formats$format_from_filename(var_args){
var G__27724 = arguments.length;
switch (G__27724) {
case 1:
return bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$1 = (function (filename){
return bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2(filename,new cljs.core.Keyword(null,"text","text",-1790561697));
}));

(bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2 = (function (filename,default_fmt){
var temp__5823__auto__ = bb_web_ds_tools.domain.formats.file_extension(filename);
if(cljs.core.truth_(temp__5823__auto__)){
var ext = temp__5823__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.domain.formats.extension__GT_format,ext,default_fmt);
} else {
return default_fmt;
}
}));

(bb_web_ds_tools.domain.formats.format_from_filename.cljs$lang$maxFixedArity = 2);

/**
 * Infers the MIME type string from a filename or path.
 */
bb_web_ds_tools.domain.formats.mime_from_filename = (function bb_web_ds_tools$domain$formats$mime_from_filename(filename){
return bb_web_ds_tools.domain.formats.mime_type(bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2(filename,new cljs.core.Keyword(null,"text","text",-1790561697)));
});
/**
 * Infers the Monaco editor language ID from a filename or path.
 */
bb_web_ds_tools.domain.formats.monaco_language_from_filename = (function bb_web_ds_tools$domain$formats$monaco_language_from_filename(filename){
return bb_web_ds_tools.domain.formats.monaco_language(bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2(filename,new cljs.core.Keyword(null,"text","text",-1790561697)));
});
/**
 * Ordered vector of declarative runtime specification maps.
 */
bb_web_ds_tools.domain.formats.runtimes = new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword("runtime","id","runtime/id",1110211164),new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991),new cljs.core.Keyword("runtime","label","runtime/label",-874770932),"Clojure (SCI)",new cljs.core.Keyword("runtime","short-label","runtime/short-label",-914393493),"Clojure",new cljs.core.Keyword("runtime","icon","runtime/icon",1152332485),"\u03BB",new cljs.core.Keyword("runtime","monaco-lang","runtime/monaco-lang",-324594253),"clojure",new cljs.core.Keyword("runtime","default-ext","runtime/default-ext",1521699914),"clj",new cljs.core.Keyword("runtime","default-dir","runtime/default-dir",-673883272),"/scripts"], null),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword("runtime","id","runtime/id",1110211164),new cljs.core.Keyword(null,"pyodide","pyodide",-2009894763),new cljs.core.Keyword("runtime","label","runtime/label",-874770932),"Python (Pyodide)",new cljs.core.Keyword("runtime","short-label","runtime/short-label",-914393493),"Python",new cljs.core.Keyword("runtime","icon","runtime/icon",1152332485),"py",new cljs.core.Keyword("runtime","monaco-lang","runtime/monaco-lang",-324594253),"python",new cljs.core.Keyword("runtime","default-ext","runtime/default-ext",1521699914),"py",new cljs.core.Keyword("runtime","default-dir","runtime/default-dir",-673883272),"/scripts"], null),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword("runtime","id","runtime/id",1110211164),new cljs.core.Keyword(null,"r-repl","r-repl",-2114415565),new cljs.core.Keyword("runtime","label","runtime/label",-874770932),"R (WebR)",new cljs.core.Keyword("runtime","short-label","runtime/short-label",-914393493),"R",new cljs.core.Keyword("runtime","icon","runtime/icon",1152332485),"R",new cljs.core.Keyword("runtime","monaco-lang","runtime/monaco-lang",-324594253),"r",new cljs.core.Keyword("runtime","default-ext","runtime/default-ext",1521699914),"R",new cljs.core.Keyword("runtime","default-dir","runtime/default-dir",-673883272),"/scripts"], null),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword("runtime","id","runtime/id",1110211164),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword("runtime","label","runtime/label",-874770932),"SQL (DuckDB)",new cljs.core.Keyword("runtime","short-label","runtime/short-label",-914393493),"SQL",new cljs.core.Keyword("runtime","icon","runtime/icon",1152332485),"sql",new cljs.core.Keyword("runtime","monaco-lang","runtime/monaco-lang",-324594253),"sql",new cljs.core.Keyword("runtime","default-ext","runtime/default-ext",1521699914),"sql",new cljs.core.Keyword("runtime","default-dir","runtime/default-dir",-673883272),"/queries"], null),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword("runtime","id","runtime/id",1110211164),new cljs.core.Keyword(null,"editor","editor",-989377770),new cljs.core.Keyword("runtime","label","runtime/label",-874770932),"Plain Editor",new cljs.core.Keyword("runtime","short-label","runtime/short-label",-914393493),"Editor",new cljs.core.Keyword("runtime","icon","runtime/icon",1152332485),"txt",new cljs.core.Keyword("runtime","monaco-lang","runtime/monaco-lang",-324594253),"markdown",new cljs.core.Keyword("runtime","default-ext","runtime/default-ext",1521699914),"txt",new cljs.core.Keyword("runtime","default-dir","runtime/default-dir",-673883272),"/notes"], null)], null);
/**
 * Returns the specification map from `runtimes` for `runtime-id`, or nil.
 */
bb_web_ds_tools.domain.formats.runtime_spec = (function bb_web_ds_tools$domain$formats$runtime_spec(runtime_id){
return cljs.core.some((function (p1__27725_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("runtime","id","runtime/id",1110211164).cljs$core$IFn$_invoke$arity$1(p1__27725_SHARP_),runtime_id)){
return p1__27725_SHARP_;
} else {
return null;
}
}),bb_web_ds_tools.domain.formats.runtimes);
});
/**
 * Returns `:format/runtime` from `(format-spec fmt)`, or nil.
 */
bb_web_ds_tools.domain.formats.runtime_from_format = (function bb_web_ds_tools$domain$formats$runtime_from_format(fmt){
return new cljs.core.Keyword("format","runtime","format/runtime",1153553147).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.domain.formats.format_spec(fmt));
});
/**
 * Infers the runtime keyword from `filename` via `format-from-filename`.
 * Returns nil when `filename` is nil or blank; defaults non-runtime
 * formats to `:editor`.
 */
bb_web_ds_tools.domain.formats.runtime_from_filename = (function bb_web_ds_tools$domain$formats$runtime_from_filename(filename){
if(((typeof filename === 'string') && ((!(clojure.string.blank_QMARK_(filename)))))){
var or__5162__auto__ = bb_web_ds_tools.domain.formats.runtime_from_format(bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$1(filename));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"editor","editor",-989377770);
}
} else {
return null;
}
});
/**
 * Returns the runtime keyword matching `:runtime/monaco-lang` for `lang`
 * (case-insensitive, trimmed), or nil when nil, blank, or unmapped.
 */
bb_web_ds_tools.domain.formats.runtime_from_monaco_lang = (function bb_web_ds_tools$domain$formats$runtime_from_monaco_lang(lang){
if(((typeof lang === 'string') && ((!(clojure.string.blank_QMARK_(lang)))))){
var norm = clojure.string.lower_case(clojure.string.trim(lang));
return cljs.core.some((function (p__27736){
var map__27737 = p__27736;
var map__27737__$1 = cljs.core.__destructure_map(map__27737);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27737__$1,new cljs.core.Keyword("runtime","id","runtime/id",1110211164));
var monaco_lang = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27737__$1,new cljs.core.Keyword("runtime","monaco-lang","runtime/monaco-lang",-324594253));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(clojure.string.lower_case(monaco_lang),norm)){
return id;
} else {
return null;
}
}),bb_web_ds_tools.domain.formats.runtimes);
} else {
return null;
}
});
/**
 * Resolves the effective buffer runtime from `{:keys [path monaco-lang override fallback]}`.
 * Returns `{:runtime kw :source <:override|:extension|:language|:fallback> :auto-runtime kw}`.
 */
bb_web_ds_tools.domain.formats.resolve_buffer_runtime = (function bb_web_ds_tools$domain$formats$resolve_buffer_runtime(var_args){
var G__27745 = arguments.length;
switch (G__27745) {
case 0:
return bb_web_ds_tools.domain.formats.resolve_buffer_runtime.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return bb_web_ds_tools.domain.formats.resolve_buffer_runtime.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.domain.formats.resolve_buffer_runtime.cljs$core$IFn$_invoke$arity$0 = (function (){
return bb_web_ds_tools.domain.formats.resolve_buffer_runtime.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.domain.formats.resolve_buffer_runtime.cljs$core$IFn$_invoke$arity$1 = (function (p__27746){
var map__27747 = p__27746;
var map__27747__$1 = cljs.core.__destructure_map(map__27747);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27747__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var monaco_lang = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27747__$1,new cljs.core.Keyword(null,"monaco-lang","monaco-lang",-1345010485));
var override = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27747__$1,new cljs.core.Keyword(null,"override","override",1422085626));
var fallback = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27747__$1,new cljs.core.Keyword(null,"fallback","fallback",761637929));
var ext_rt = bb_web_ds_tools.domain.formats.runtime_from_filename(path);
var lang_rt = bb_web_ds_tools.domain.formats.runtime_from_monaco_lang(monaco_lang);
var auto_rt = (function (){var or__5162__auto__ = ext_rt;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = lang_rt;
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = fallback;
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
return new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991);
}
}
}
})();
var source = (cljs.core.truth_(override)?new cljs.core.Keyword(null,"override","override",1422085626):(cljs.core.truth_(ext_rt)?new cljs.core.Keyword(null,"extension","extension",1453374065):(cljs.core.truth_(lang_rt)?new cljs.core.Keyword(null,"language","language",-1591107564):new cljs.core.Keyword(null,"fallback","fallback",761637929)
)));
var runtime = (function (){var or__5162__auto__ = override;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return auto_rt;
}
})();
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime,new cljs.core.Keyword(null,"source","source",-433931539),source,new cljs.core.Keyword(null,"auto-runtime","auto-runtime",-40963941),auto_rt], null);
}));

(bb_web_ds_tools.domain.formats.resolve_buffer_runtime.cljs$lang$maxFixedArity = 1);

/**
 * Returns a normalized VFS path such as `"/scripts/untitled.clj"` or
 * `"/queries/my_query.sql"` using `:runtime/default-dir` and `:runtime/default-ext`
 * from `(or (runtime-spec runtime-id) (runtime-spec :editor))`. Uses `"untitled"`
 * when `stem` is nil or blank, strips leading `/`, and appends `.ext` only when
 * `stem` does not already have an extension.
 */
bb_web_ds_tools.domain.formats.default_file_path = (function bb_web_ds_tools$domain$formats$default_file_path(var_args){
var G__27755 = arguments.length;
switch (G__27755) {
case 1:
return bb_web_ds_tools.domain.formats.default_file_path.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.domain.formats.default_file_path.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.domain.formats.default_file_path.cljs$core$IFn$_invoke$arity$1 = (function (runtime_id){
return bb_web_ds_tools.domain.formats.default_file_path.cljs$core$IFn$_invoke$arity$2(runtime_id,null);
}));

(bb_web_ds_tools.domain.formats.default_file_path.cljs$core$IFn$_invoke$arity$2 = (function (runtime_id,stem){
var map__27757 = (function (){var or__5162__auto__ = bb_web_ds_tools.domain.formats.runtime_spec(runtime_id);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.domain.formats.runtime_spec(new cljs.core.Keyword(null,"editor","editor",-989377770));
}
})();
var map__27757__$1 = cljs.core.__destructure_map(map__27757);
var default_dir = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27757__$1,new cljs.core.Keyword("runtime","default-dir","runtime/default-dir",-673883272));
var default_ext = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27757__$1,new cljs.core.Keyword("runtime","default-ext","runtime/default-ext",1521699914));
var cleaned = ((typeof stem === 'string')?clojure.string.trim(clojure.string.replace(clojure.string.trim(stem),/^\/+/,"")):null);
var base = ((clojure.string.blank_QMARK_(cleaned))?"untitled":cleaned);
var fname = (cljs.core.truth_(bb_web_ds_tools.domain.formats.file_extension(base))?base:(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(base)+"."+cljs.core.str.cljs$core$IFn$_invoke$arity$1(default_ext)));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(default_dir)+"/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fname));
}));

(bb_web_ds_tools.domain.formats.default_file_path.cljs$lang$maxFixedArity = 2);


//# sourceMappingURL=bb_web_ds_tools.domain.formats.js.map
