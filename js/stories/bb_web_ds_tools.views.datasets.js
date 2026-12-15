var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./reagent.core.js");
require("./re_frame.core.js");
require("./cljs.reader.js");
require("./clojure.string.js");
require("./bb_web_ds_tools.components.common.js");
require("./bb_web_ds_tools.components.editor.js");
require("./bb_web_ds_tools.components.layout.js");
require("./bb_web_ds_tools.components.layout.tool_view.js");
require("./bb_web_ds_tools.components.navigation.js");
require("./bb_web_ds_tools.components.workspace_shell.js");
require("./bb_web_ds_tools.domain.formats.js");
require("./bb_web_ds_tools.portal.js");
require("./bb_web_ds_tools.events.settings.js");
require("./bb_web_ds_tools.theme.js");
require("./bb_web_ds_tools.utils.dataset_processing.js");
require("./bb_web_ds_tools.vfs.core.js");
require("./bb_web_ds_tools.vfs.state.js");
require("./bb_web_ds_tools.utils.io.js");
require("./bb_web_ds_tools.runtime.duckdb.js");
require("./shadow.js.shim.module$monaco_editor$esm$vs$basic_languages$sql$sql_contribution.js");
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

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.views.datasets.js");

goog.provide('bb_web_ds_tools.views.datasets');
goog.scope(function(){
  bb_web_ds_tools.views.datasets.goog$module$goog$object = goog.module.get('goog.object');
});
bb_web_ds_tools.views.datasets.datasets_storage_key = "bb-web-ds-tools/datasets-v1";
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-datasets-fx","bb-web-ds-tools.views.datasets/save-datasets-fx",-1305346479),(function (items){
if((typeof localStorage !== 'undefined')){
try{return localStorage.setItem(bb_web_ds_tools.views.datasets.datasets_storage_key,cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5162__auto__ = items;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()], 0)));
}catch (e35658){var _ = e35658;
return null;
}} else {
return null;
}
}));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","load-datasets-fx","bb-web-ds-tools.views.datasets/load-datasets-fx",-498656447),(function (on_loaded_event){
var items = (((typeof localStorage !== 'undefined'))?(function (){try{var temp__5825__auto__ = localStorage.getItem(bb_web_ds_tools.views.datasets.datasets_storage_key);
if(cljs.core.truth_(temp__5825__auto__)){
var raw = temp__5825__auto__;
var parsed = cljs.reader.read_string.cljs$core$IFn$_invoke$arity$1(raw);
if(cljs.core.map_QMARK_(parsed)){
return parsed;
} else {
return null;
}
} else {
return null;
}
}catch (e35659){var _ = e35659;
return null;
}})():null);
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [on_loaded_event,items], null));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-datasets","bb-web-ds-tools.views.datasets/save-datasets",1450836566),(function (p__35660,_){
var map__35661 = p__35660;
var map__35661__$1 = cljs.core.__destructure_map(map__35661);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35661__$1,new cljs.core.Keyword(null,"db","db",993250759));
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-datasets-fx","bb-web-ds-tools.views.datasets/save-datasets-fx",-1305346479),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),cljs.core.PersistentArrayMap.EMPTY)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","load-datasets","bb-web-ds-tools.views.datasets/load-datasets",-220895474),(function (_,___$1){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","load-datasets-fx","bb-web-ds-tools.views.datasets/load-datasets-fx",-498656447),new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets-loaded","bb-web-ds-tools.views.datasets/datasets-loaded",669448966)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets-loaded","bb-web-ds-tools.views.datasets/datasets-loaded",669448966),(function (db,p__35663){
var vec__35664 = p__35663;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35664,(0),null);
var items = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35664,(1),null);
if(cljs.core.map_QMARK_(items)){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),cljs.core.merge,items);
} else {
return db;
}
}));
/**
 * Recursively merges maps.
 * 
 *   Args:
 *  maps (rest): Maps to merge.
 * 
 *   Returns:
 *  map: The merged map.
 */
bb_web_ds_tools.views.datasets.deep_merge = (function bb_web_ds_tools$views$datasets$deep_merge(var_args){
var args__5903__auto__ = [];
var len__5897__auto___36005 = arguments.length;
var i__5898__auto___36006 = (0);
while(true){
if((i__5898__auto___36006 < len__5897__auto___36005)){
args__5903__auto__.push((arguments[i__5898__auto___36006]));

var G__36007 = (i__5898__auto___36006 + (1));
i__5898__auto___36006 = G__36007;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return bb_web_ds_tools.views.datasets.deep_merge.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(bb_web_ds_tools.views.datasets.deep_merge.cljs$core$IFn$_invoke$arity$variadic = (function (maps){
if(cljs.core.every_QMARK_(cljs.core.map_QMARK_,maps)){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.merge_with,bb_web_ds_tools.views.datasets.deep_merge,maps);
} else {
return cljs.core.last(maps);
}
}));

(bb_web_ds_tools.views.datasets.deep_merge.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(bb_web_ds_tools.views.datasets.deep_merge.cljs$lang$applyTo = (function (seq35667){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq35667));
}));

bb_web_ds_tools.views.datasets.default_view_state = (function bb_web_ds_tools$views$datasets$default_view_state(){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"page","page",849072397),(0),new cljs.core.Keyword(null,"rows-per-page","rows-per-page",249655959),(10),new cljs.core.Keyword(null,"filters","filters",974726919),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hidden-columns","hidden-columns",-1045524800),cljs.core.PersistentHashSet.EMPTY,new cljs.core.Keyword(null,"mode","mode",654403691),new cljs.core.Keyword(null,"table","table",-564943036)], null);
});
/**
 * Coerces, normalizes columns, and stamps :_uuid in a single transducer pass.
 */
bb_web_ds_tools.views.datasets.prepare_dataset_rows = (function bb_web_ds_tools$views$datasets$prepare_dataset_rows(data,norm_config){
var raw_rows = ((cljs.core.map_QMARK_(data))?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [data], null):((((cljs.core.coll_QMARK_(data)) && (cljs.core.seq(data))))?data:cljs.core.PersistentVector.EMPTY
));
var coerce_row = (function (row){
if(cljs.core.map_QMARK_(row)){
return row;
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),row], null);
}
});
var norm_row = (cljs.core.truth_(norm_config)?(function (row){
return cljs.core.reduce_kv((function (m,k,v){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,bb_web_ds_tools.utils.dataset_processing.normalize_column_name(k,norm_config),v);
}),cljs.core.PersistentArrayMap.EMPTY,row);
}):cljs.core.identity);
var row_xf = cljs.core.comp.cljs$core$IFn$_invoke$arity$3(cljs.core.map.cljs$core$IFn$_invoke$arity$1(coerce_row),cljs.core.map.cljs$core$IFn$_invoke$arity$1(norm_row),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p1__35670_SHARP_){
if(cljs.core.truth_(new cljs.core.Keyword(null,"_uuid","_uuid",797900280).cljs$core$IFn$_invoke$arity$1(p1__35670_SHARP_))){
return p1__35670_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__35670_SHARP_,new cljs.core.Keyword(null,"_uuid","_uuid",797900280),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid())));
}
})));
var rows = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,row_xf,raw_rows);
var cols = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"_uuid","_uuid",797900280),null], null), null)),bb_web_ds_tools.utils.dataset_processing.all_columns(rows));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"rows","rows",850049680),rows,new cljs.core.Keyword(null,"columns","columns",1998437288),cols], null);
});
bb_web_ds_tools.views.datasets.parse_vega_links = (function bb_web_ds_tools$views$datasets$parse_vega_links(html_content){
if(cljs.core.sequential_QMARK_(html_content)){
return cljs.core.vec(html_content);
} else {
var matches = (((typeof DOMParser !== 'undefined'))?(function (){var doc = (new DOMParser()).parseFromString((function (){var or__5162__auto__ = html_content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),"text/html");
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__35671_SHARP_){
return p1__35671_SHARP_.innerText;
}),cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(doc.querySelectorAll("a")));
})():cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.second,cljs.core.re_seq(/>([^<]+)<\/a>/,(function (){var or__5162__auto__ = html_content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})())));
return cljs.core.vec(cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.sorted_set(),cljs.core.filter.cljs$core$IFn$_invoke$arity$1((function (p1__35672_SHARP_){
return cljs.core.re_find(/\.(json|csv|tsv|md)$/,p1__35672_SHARP_);
})),matches));
}
});
/**
 * Finds an existing `[id item]` pair in `items` scoped to `ws-id` and `norm-path`,
 * or falling back to an unlinked item with matching `:name`.
 */
bb_web_ds_tools.views.datasets.find_dataset_for_vfs_path = (function bb_web_ds_tools$views$datasets$find_dataset_for_vfs_path(items,ws_id,norm_path,file_name){
var or__5162__auto__ = cljs.core.some((function (p__35677){
var vec__35678 = p__35677;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35678,(0),null);
var item = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35678,(1),null);
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"vfs-workspace-id","vfs-workspace-id",1681293180).cljs$core$IFn$_invoke$arity$1(item),ws_id)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(item),norm_path)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,item], null);
} else {
return null;
}
}),items);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.some((function (p__35681){
var vec__35682 = p__35681;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35682,(0),null);
var item = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35682,(1),null);
if((((new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(item) == null)) && ((((new cljs.core.Keyword(null,"vfs-workspace-id","vfs-workspace-id",1681293180).cljs$core$IFn$_invoke$arity$1(item) == null)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(item),file_name)))))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,item], null);
} else {
return null;
}
}),items);
}
});
/**
 * Parses raw VFS file `content` for `fmt`, falling back to `[{:raw content}]`
 * when parsing fails or returns empty for non-tabular text.
 */
bb_web_ds_tools.views.datasets.parse_vfs_dataset_content = (function bb_web_ds_tools$views$datasets$parse_vfs_dataset_content(fmt,content){
var text = (function (){var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})();
try{var parsed = bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IFn$_invoke$arity$3(fmt,bb_web_ds_tools.domain.formats.default_structure(fmt),text);
if((parsed == null)){
if(clojure.string.blank_QMARK_(text)){
return cljs.core.PersistentVector.EMPTY;
} else {
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"raw","raw",1604651272),text], null)], null);
}
} else {
if(((cljs.core.coll_QMARK_(parsed)) && (((cljs.core.empty_QMARK_(parsed)) && ((((!(clojure.string.blank_QMARK_(text)))) && ((!(cljs.core.contains_QMARK_(bb_web_ds_tools.domain.formats.dataset_import_format_set,fmt)))))))))){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"raw","raw",1604651272),text], null)], null);
} else {
return parsed;

}
}
}catch (e35686){var _ = e35686;
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"raw","raw",1604651272),text], null)], null);
}});
/**
 * Serializes `dataset` into text matching the target VFS `path` extension.
 * Defaults to CSV (`:columnar`) when the extension is unknown.
 */
bb_web_ds_tools.views.datasets.serialize_dataset_for_path = (function bb_web_ds_tools$views$datasets$serialize_dataset_for_path(dataset,path){
var rows = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(dataset);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})();
var fmt = bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2(path,new cljs.core.Keyword(null,"csv","csv",-1164440893));
if(cljs.core.contains_QMARK_(bb_web_ds_tools.domain.formats.dataset_export_format_set,fmt)){
return bb_web_ds_tools.utils.dataset_processing.convert_data(rows,fmt,bb_web_ds_tools.domain.formats.default_structure(fmt));
} else {
return bb_web_ds_tools.utils.dataset_processing.convert_data(rows,new cljs.core.Keyword(null,"csv","csv",-1164440893),new cljs.core.Keyword(null,"columnar","columnar",-1122999701));
}
});
/**
 * Computes the default VFS save path for the `:new` importer buffer.
 */
bb_web_ds_tools.views.datasets.default_new_dataset_save_path = (function bb_web_ds_tools$views$datasets$default_new_dataset_save_path(new_ds_state){
var fmt = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"format","format",-1306924766).cljs$core$IFn$_invoke$arity$1(new_ds_state);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"csv","csv",-1164440893);
}
})();
var ext = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.domain.formats.formats,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [fmt,new cljs.core.Keyword("format","default-ext","format/default-ext",1648452777)], null),"csv");
var stem = bb_web_ds_tools.runtime.duckdb.sanitize_table_name((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new_ds_state);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "dataset";
}
})());
return (""+"/data/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(stem)+"."+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ext));
});
/**
 * Computes `{:mode ... :default-path ...}` for `workspace-shell`'s `+ Save File` bar.
 */
bb_web_ds_tools.views.datasets.compute_save_context = (function bb_web_ds_tools$views$datasets$compute_save_context(p__35689){
var map__35690 = p__35689;
var map__35690__$1 = cljs.core.__destructure_map(map__35690);
var active_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35690__$1,new cljs.core.Keyword(null,"active-id","active-id",-59238656));
var active_dataset = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35690__$1,new cljs.core.Keyword(null,"active-dataset","active-dataset",771380472));
var sql_mode_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35690__$1,new cljs.core.Keyword(null,"sql-mode?","sql-mode?",1723513541));
var duck_state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35690__$1,new cljs.core.Keyword(null,"duck-state","duck-state",1827747789));
var new_ds_state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35690__$1,new cljs.core.Keyword(null,"new-ds-state","new-ds-state",-356645911));
if(cljs.core.truth_(sql_mode_QMARK_)){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"mode","mode",654403691),new cljs.core.Keyword(null,"sql","sql",1251448786),new cljs.core.Keyword(null,"default-path","default-path",-1046856029),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627).cljs$core$IFn$_invoke$arity$1(duck_state);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "/queries/query.sql";
}
})()], null);
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = active_dataset;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(active_id,new cljs.core.Keyword(null,"new","new",-2085437848));
} else {
return and__5160__auto__;
}
})())){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"mode","mode",654403691),new cljs.core.Keyword(null,"dataset","dataset",1159262238),new cljs.core.Keyword(null,"default-path","default-path",-1046856029),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(active_dataset);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (""+"/data/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.sanitize_table_name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(active_dataset)))+".csv");
}
})()], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"mode","mode",654403691),new cljs.core.Keyword(null,"new","new",-2085437848),new cljs.core.Keyword(null,"default-path","default-path",-1046856029),bb_web_ds_tools.views.datasets.default_new_dataset_save_path(new_ds_state)], null);

}
}
});
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","http-fetch-text","bb-web-ds-tools.views.datasets/http-fetch-text",638643166),(function (p__35691){
var map__35692 = p__35691;
var map__35692__$1 = cljs.core.__destructure_map(map__35692);
var url = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35692__$1,new cljs.core.Keyword(null,"url","url",276297046));
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35692__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35692__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
return fetch(url).then((function (resp){
if(cljs.core.truth_(resp.ok)){
return resp.text();
} else {
return Promise.reject((new Error((""+"HTTP "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resp.status)))));
}
})).then((function (text){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_success,text));
})).catch((function (err){
console.error("HTTP fetch failed:",url,err);

if(cljs.core.truth_(on_failure)){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_failure,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err))));
} else {
return null;
}
}));
}));
bb_web_ds_tools.views.datasets.default_duckdb_state = new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"idle","idle",-2007156861),new cljs.core.Keyword(null,"table-name","table-name",-2117866341),null,new cljs.core.Keyword(null,"sql","sql",1251448786),"",new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627),null,new cljs.core.Keyword(null,"result","result",1415092211),null,new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"tables","tables",1334623052),cljs.core.PersistentArrayMap.EMPTY], null);
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","initialize","bb-web-ds-tools.views.datasets/initialize",2092636843),(function (p__35694,_){
var map__35695 = p__35694;
var map__35695__$1 = cljs.core.__destructure_map(map__35695);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35695__$1,new cljs.core.Keyword(null,"db","db",993250759));
var default_new_ds = new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"name","name",1843675177),"New Dataset",new cljs.core.Keyword(null,"text","text",-1790561697),"",new cljs.core.Keyword(null,"format","format",-1306924766),new cljs.core.Keyword(null,"csv","csv",-1164440893),new cljs.core.Keyword(null,"structure","structure",1563832083),new cljs.core.Keyword(null,"columnar","columnar",-1122999701),new cljs.core.Keyword(null,"override-norm?","override-norm?",-1769899077),false], null);
var existing_ds = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419)], null));
var existing_comp = new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347).cljs$core$IFn$_invoke$arity$1(db);
var vega_list = new cljs.core.Keyword(null,"vega-datasets-list","vega-datasets-list",-841202224).cljs$core$IFn$_invoke$arity$1(existing_comp);
var loading_list_QMARK_ = new cljs.core.Keyword(null,"loading-vega-list?","loading-vega-list?",-1403989695).cljs$core$IFn$_invoke$arity$1(existing_comp);
var new_db = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419)], null),bb_web_ds_tools.views.datasets.deep_merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"items","items",1031954938),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"new-dataset-state","new-dataset-state",1109324301),default_new_ds], null),(function (){var or__5162__auto__ = existing_ds;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()], 0))),new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827),new cljs.core.Keyword(null,"new","new",-2085437848)], null),(function (){var or__5162__auto__ = existing_comp;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()], 0)),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),(function (p1__35693_SHARP_){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__35693_SHARP_], 0));
})));
var G__35696 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),new_db], null);
if((((vega_list == null)) && (((cljs.core.not(loading_list_QMARK_)) && ((typeof fetch !== 'undefined')))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35696,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-datasets","bb-web-ds-tools.views.datasets/fetch-vega-datasets",202932363)], null));
} else {
return G__35696;
}
}));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","user-input-root","bb-web-ds-tools.views.datasets/user-input-root",540281190),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","user-input","bb-web-ds-tools.core/user-input",1937733608)], null),(function (user_input){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(user_input,new cljs.core.Keyword(null,"datasets","datasets",1896364419));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","component-root","bb-web-ds-tools.views.datasets/component-root",-1162643412),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db){
return new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347).cljs$core$IFn$_invoke$arity$1(db);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","items","bb-web-ds-tools.views.datasets/items",-2099094664),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","user-input-root","bb-web-ds-tools.views.datasets/user-input-root",540281190)], null),(function (root){
return new cljs.core.Keyword(null,"items","items",1031954938).cljs$core$IFn$_invoke$arity$1(root);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset-id","bb-web-ds-tools.views.datasets/active-dataset-id",-1144874757),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","component-root","bb-web-ds-tools.views.datasets/component-root",-1162643412)], null),(function (root){
return new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827).cljs$core$IFn$_invoke$arity$1(root);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","view-tab","bb-web-ds-tools.views.datasets/view-tab",-1909325025),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","component-root","bb-web-ds-tools.views.datasets/component-root",-1162643412)], null),(function (root){
return new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805).cljs$core$IFn$_invoke$arity$1(root);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","new-dataset-state","bb-web-ds-tools.views.datasets/new-dataset-state",-1723938765),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","user-input-root","bb-web-ds-tools.views.datasets/user-input-root",540281190)], null),(function (root){
return new cljs.core.Keyword(null,"new-dataset-state","new-dataset-state",1109324301).cljs$core$IFn$_invoke$arity$1(root);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset","bb-web-ds-tools.views.datasets/active-dataset",366618334),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","items","bb-web-ds-tools.views.datasets/items",-2099094664)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset-id","bb-web-ds-tools.views.datasets/active-dataset-id",-1144874757)], null),(function (p__35697){
var vec__35698 = p__35697;
var items = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35698,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35698,(1),null);
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(items,id);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","dataset-list-state","bb-web-ds-tools.views.datasets/dataset-list-state",381011768),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","items","bb-web-ds-tools.views.datasets/items",-2099094664)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset-id","bb-web-ds-tools.views.datasets/active-dataset-id",-1144874757)], null),(function (p__35701,_){
var vec__35702 = p__35701;
var items = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35702,(0),null);
var active_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35702,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"items","items",1031954938),items,new cljs.core.Keyword(null,"active-id","active-id",-59238656),active_id], null);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","panel-state","bb-web-ds-tools.views.datasets/panel-state",-1661363564),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset-id","bb-web-ds-tools.views.datasets/active-dataset-id",-1144874757)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset","bb-web-ds-tools.views.datasets/active-dataset",366618334)], null),(function (p__35705,_){
var vec__35706 = p__35705;
var active_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35706,(0),null);
var active_dataset = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35706,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"active-id","active-id",-59238656),active_id,new cljs.core.Keyword(null,"active-dataset","active-dataset",771380472),active_dataset], null);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","vega-datasets-list","bb-web-ds-tools.views.datasets/vega-datasets-list",-168017942),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","component-root","bb-web-ds-tools.views.datasets/component-root",-1162643412)], null),(function (root){
return new cljs.core.Keyword(null,"vega-datasets-list","vega-datasets-list",-841202224).cljs$core$IFn$_invoke$arity$1(root);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","loading-vega-list?","bb-web-ds-tools.views.datasets/loading-vega-list?",-2047809625),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","component-root","bb-web-ds-tools.views.datasets/component-root",-1162643412)], null),(function (root){
return new cljs.core.Keyword(null,"loading-vega-list?","loading-vega-list?",-1403989695).cljs$core$IFn$_invoke$arity$1(root);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","loading-vega-dataset?","bb-web-ds-tools.views.datasets/loading-vega-dataset?",-35488745),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","component-root","bb-web-ds-tools.views.datasets/component-root",-1162643412)], null),(function (root){
return new cljs.core.Keyword(null,"loading-vega-dataset?","loading-vega-dataset?",-1002270211).cljs$core$IFn$_invoke$arity$1(root);
})], 0));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-active-dataset-id","bb-web-ds-tools.views.datasets/set-active-dataset-id",1361188762),(function (db,p__35709){
var vec__35710 = p__35709;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35710,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35710,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),id);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-view-tab","bb-web-ds-tools.views.datasets/set-view-tab",-1131698103),(function (db,p__35713){
var vec__35714 = p__35713;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35714,(0),null);
var tab = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35714,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),tab);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","select-dataset-item","bb-web-ds-tools.views.datasets/select-dataset-item",-522171942),(function (p__35717,p__35718){
var map__35719 = p__35717;
var map__35719__$1 = cljs.core.__destructure_map(map__35719);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35719__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35720 = p__35718;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35720,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35720,(1),null);
var ds = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),id], null));
var vfs_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.vfs.state.vfs_db_key);
var vfs_p = new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(ds);
var in_vfs_QMARK_ = (function (){var and__5160__auto__ = vfs_val;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = vfs_p;
if(cljs.core.truth_(and__5160__auto____$1)){
return bb_web_ds_tools.vfs.core.ok_QMARK_(bb_web_ds_tools.vfs.core.read_file.cljs$core$IFn$_invoke$arity$2(vfs_val,vfs_p));
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})();
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),id),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627)], null),null),new cljs.core.Keyword(null,"fx","fx",-1237829572),(cljs.core.truth_(vfs_val)?(cljs.core.truth_(in_vfs_QMARK_)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","open-tab","bb-web-ds-tools.vfs.state/open-tab",1402858965),new cljs.core.Keyword(null,"datasets","datasets",1896364419),vfs_p], null)], null)], null):new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","activate-scratch","bb-web-ds-tools.vfs.state/activate-scratch",-1799130596),new cljs.core.Keyword(null,"datasets","datasets",1896364419)], null)], null)], null)):cljs.core.PersistentVector.EMPTY)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","activate-new-dataset","bb-web-ds-tools.views.datasets/activate-new-dataset",-192561255),(function (p__35723,_){
var map__35724 = p__35723;
var map__35724__$1 = cljs.core.__destructure_map(map__35724);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35724__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vfs_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.vfs.state.vfs_db_key);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),new cljs.core.Keyword(null,"new","new",-2085437848)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627)], null),null),new cljs.core.Keyword(null,"fx","fx",-1237829572),(cljs.core.truth_(vfs_val)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","activate-scratch","bb-web-ds-tools.vfs.state/activate-scratch",-1799130596),new cljs.core.Keyword(null,"datasets","datasets",1896364419)], null)], null)], null):cljs.core.PersistentVector.EMPTY)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-new-dataset-state","bb-web-ds-tools.views.datasets/update-new-dataset-state",-1930125405),(function (db,p__35725){
var vec__35726 = p__35725;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35726,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35726,(1),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35726,(2),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"new-dataset-state","new-dataset-state",1109324301),k], null),v);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","select-import-format","bb-web-ds-tools.views.datasets/select-import-format",1464693858),(function (db,p__35729){
var vec__35730 = p__35729;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35730,(0),null);
var fmt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35730,(1),null);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$variadic(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"new-dataset-state","new-dataset-state",1109324301)], null),cljs.core.assoc,new cljs.core.Keyword(null,"format","format",-1306924766),fmt,new cljs.core.Keyword(null,"structure","structure",1563832083),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.domain.formats.default_structure(fmt)], 0));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","add-dataset","bb-web-ds-tools.views.datasets/add-dataset",1462625692),(function (db,p__35733){
var vec__35734 = p__35733;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35734,(0),null);
var map__35737 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35734,(1),null);
var map__35737__$1 = cljs.core.__destructure_map(map__35737);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35737__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35737__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35737__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var norm_config = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35737__$1,new cljs.core.Keyword(null,"norm-config","norm-config",1030876611));
var vfs_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35737__$1,new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494));
var existing_id = (cljs.core.truth_((function (){var and__5160__auto__ = id;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),id], null));
} else {
return and__5160__auto__;
}
})())?id:null);
var ds_id = (function (){var or__5162__auto__ = existing_id;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = id;
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid()));
}
}
})();
var map__35738 = bb_web_ds_tools.views.datasets.prepare_dataset_rows(data,norm_config);
var map__35738__$1 = cljs.core.__destructure_map(map__35738);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35738__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35738__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
var existing_ds = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id], null));
var view_state = cljs.core.get.cljs$core$IFn$_invoke$arity$3(existing_ds,new cljs.core.Keyword(null,"view-state","view-state",-976675614),bb_web_ds_tools.views.datasets.default_view_state());
var resolved_vfs = (function (){var or__5162__auto__ = vfs_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(existing_ds);
}
})();
return cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id], null),(function (){var G__35739 = new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),ds_id,new cljs.core.Keyword(null,"name","name",1843675177),(function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(existing_ds);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "Untitled Dataset";
}
}
})(),new cljs.core.Keyword(null,"data","data",-232669377),rows,new cljs.core.Keyword(null,"columns","columns",1998437288),columns,new cljs.core.Keyword(null,"view-state","view-state",-976675614),view_state], null);
if(cljs.core.truth_(resolved_vfs)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35739,new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494),resolved_vfs);
} else {
return G__35739;
}
})()),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),ds_id),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","delete-dataset","bb-web-ds-tools.views.datasets/delete-dataset",243110744),(function (db,p__35740){
var vec__35741 = p__35740;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35741,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35741,(1),null);
return cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),cljs.core.dissoc,id),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),new cljs.core.Keyword(null,"new","new",-2085437848)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","remove-dataset-item","bb-web-ds-tools.views.datasets/remove-dataset-item",1377351166),(function (p__35744,p__35745){
var map__35746 = p__35744;
var map__35746__$1 = cljs.core.__destructure_map(map__35746);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35746__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35747 = p__35745;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35747,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35747,(1),null);
var ds = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),id], null));
var vfs_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.vfs.state.vfs_db_key);
var ws_id = (cljs.core.truth_(vfs_val)?bb_web_ds_tools.vfs.core.active_workspace_id(vfs_val):null);
var cur_active_tab = (cljs.core.truth_(ws_id)?cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"view-active","view-active",-244514017),new cljs.core.Keyword(null,"datasets","datasets",1896364419)], null)):null);
var clear_tab_QMARK_ = (function (){var and__5160__auto__ = ws_id;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(ds);
if(cljs.core.truth_(and__5160__auto____$1)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cur_active_tab,new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(ds));
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})();
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),(function (){var G__35750 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","delete-dataset","bb-web-ds-tools.views.datasets/delete-dataset",243110744),id], null)], null)], null);
if(cljs.core.truth_(clear_tab_QMARK_)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__35750,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","activate-scratch","bb-web-ds-tools.vfs.state/activate-scratch",-1799130596),new cljs.core.Keyword(null,"datasets","datasets",1896364419)], null)], null));
} else {
return G__35750;
}
})()], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","open-vfs-file","bb-web-ds-tools.views.datasets/open-vfs-file",1553605296),(function (p__35752,p__35753){
var map__35754 = p__35752;
var map__35754__$1 = cljs.core.__destructure_map(map__35754);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35754__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35755 = p__35753;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35755,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35755,(1),null);
var vfs_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.vfs.state.vfs_db_key);
var res = (cljs.core.truth_(vfs_val)?bb_web_ds_tools.vfs.core.read_file.cljs$core$IFn$_invoke$arity$2(vfs_val,path):null);
if(cljs.core.not((function (){var and__5160__auto__ = res;
if(cljs.core.truth_(and__5160__auto__)){
return bb_web_ds_tools.vfs.core.ok_QMARK_(res);
} else {
return and__5160__auto__;
}
})())){
return cljs.core.PersistentArrayMap.EMPTY;
} else {
var map__35758 = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res);
var map__35758__$1 = cljs.core.__destructure_map(map__35758);
var norm_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35758__$1,new cljs.core.Keyword("file","path","file/path",-191335748));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35758__$1,new cljs.core.Keyword("file","name","file/name",1848919477));
var content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35758__$1,new cljs.core.Keyword("file","content","file/content",12680964));
var format = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35758__$1,new cljs.core.Keyword("file","format","file/format",-1320554930));
var rev = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35758__$1,new cljs.core.Keyword("file","rev","file/rev",20037202));
var file_name = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.vfs.core.file_name(norm_path);
}
})();
var fmt = (function (){var or__5162__auto__ = format;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2(norm_path,new cljs.core.Keyword(null,"text","text",-1790561697));
}
})();
var ws_id = bb_web_ds_tools.vfs.core.active_workspace_id(vfs_val);
var cur_active_tab = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"view-active","view-active",-244514017),new cljs.core.Keyword(null,"datasets","datasets",1896364419)], null));
var open_tab_fx = ((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(cur_active_tab,norm_path))?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","open-tab","bb-web-ds-tools.vfs.state/open-tab",1402858965),new cljs.core.Keyword(null,"datasets","datasets",1896364419),norm_path], null)], null)], null):cljs.core.PersistentVector.EMPTY);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"sql","sql",1251448786),bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2(norm_path,fmt))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__35751_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__35751_SHARP_], 0)),new cljs.core.Keyword(null,"sql","sql",1251448786),(function (){var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627),norm_path], 0));
})),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),new cljs.core.Keyword(null,"sql","sql",1251448786)),new cljs.core.Keyword(null,"fx","fx",-1237829572),open_tab_fx], null);
} else {
var items = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),cljs.core.PersistentArrayMap.EMPTY);
var existing = bb_web_ds_tools.views.datasets.find_dataset_for_vfs_path(items,ws_id,norm_path,file_name);
if(cljs.core.truth_(existing)){
var vec__35759 = existing;
var ds_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35759,(0),null);
var ds_item = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35759,(1),null);
var stale_QMARK_ = ((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"vfs-workspace-id","vfs-workspace-id",1681293180).cljs$core$IFn$_invoke$arity$1(ds_item),ws_id)) || (((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(ds_item),norm_path)) || (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"vfs-rev","vfs-rev",2084995878).cljs$core$IFn$_invoke$arity$1(ds_item),rev)))));
var updated_item = ((stale_QMARK_)?(function (){var parsed = bb_web_ds_tools.views.datasets.parse_vfs_dataset_content(fmt,(function (){var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());
var map__35762 = bb_web_ds_tools.views.datasets.prepare_dataset_rows(parsed,null);
var map__35762__$1 = cljs.core.__destructure_map(map__35762);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35762__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35762__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(ds_item,new cljs.core.Keyword(null,"vfs-workspace-id","vfs-workspace-id",1681293180),ws_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494),norm_path,new cljs.core.Keyword(null,"vfs-rev","vfs-rev",2084995878),rev,new cljs.core.Keyword(null,"data","data",-232669377),rows,new cljs.core.Keyword(null,"columns","columns",1998437288),columns], 0));
})():ds_item);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id], null),updated_item),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),ds_id),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627)], null),null),new cljs.core.Keyword(null,"fx","fx",-1237829572),open_tab_fx], null);
} else {
var parsed = bb_web_ds_tools.views.datasets.parse_vfs_dataset_content(fmt,(function (){var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());
var map__35763 = bb_web_ds_tools.views.datasets.prepare_dataset_rows(parsed,null);
var map__35763__$1 = cljs.core.__destructure_map(map__35763);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35763__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35763__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
var ds_id = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid()));
var new_ds = new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),ds_id,new cljs.core.Keyword(null,"name","name",1843675177),file_name,new cljs.core.Keyword(null,"vfs-workspace-id","vfs-workspace-id",1681293180),ws_id,new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494),norm_path,new cljs.core.Keyword(null,"vfs-rev","vfs-rev",2084995878),rev,new cljs.core.Keyword(null,"data","data",-232669377),rows,new cljs.core.Keyword(null,"columns","columns",1998437288),columns,new cljs.core.Keyword(null,"view-state","view-state",-976675614),bb_web_ds_tools.views.datasets.default_view_state()], null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id], null),new_ds),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),ds_id),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627)], null),null),new cljs.core.Keyword(null,"fx","fx",-1237829572),open_tab_fx], null);
}
}
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-sql-vfs-path","bb-web-ds-tools.views.datasets/set-sql-vfs-path",167206650),(function (db,p__35764){
var vec__35765 = p__35764;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35765,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35765,(1),null);
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627)], null),path),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),new cljs.core.Keyword(null,"sql","sql",1251448786));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-dataset-vfs-path","bb-web-ds-tools.views.datasets/set-dataset-vfs-path",-745797105),(function (db,p__35768){
var vec__35769 = p__35768;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35769,(0),null);
var ds_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35769,(1),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35769,(2),null);
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id], null)))){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id,new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494)], null),path);
} else {
return db;
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-sql-to-vfs","bb-web-ds-tools.views.datasets/save-sql-to-vfs",2120323234),(function (p__35772,p__35773){
var map__35774 = p__35772;
var map__35774__$1 = cljs.core.__destructure_map(map__35774);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35774__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35775 = p__35773;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35775,(0),null);
var save_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35775,(1),null);
var duck_state = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null))], 0));
var raw_path = (function (){var or__5162__auto__ = ((clojure.string.blank_QMARK_((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = save_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()))))?null:save_path);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627).cljs$core$IFn$_invoke$arity$1(duck_state);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "/queries/query.sql";
}
}
})();
var norm_res = bb_web_ds_tools.vfs.core.normalize_path(raw_path);
var norm_path = ((bb_web_ds_tools.vfs.core.ok_QMARK_(norm_res))?new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(norm_res):raw_path);
var sql = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"sql","sql",1251448786).cljs$core$IFn$_invoke$arity$1(duck_state);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})();
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","create-file-from-buffer","bb-web-ds-tools.vfs.state/create-file-from-buffer",-1740371394),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"path","path",-188191168),norm_path,new cljs.core.Keyword(null,"content","content",15833224),sql,new cljs.core.Keyword(null,"view-key","view-key",1465449844),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"on-created-dispatch","on-created-dispatch",975413954),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-sql-vfs-path","bb-web-ds-tools.views.datasets/set-sql-vfs-path",167206650),norm_path], null)], null)], null)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-dataset-to-vfs","bb-web-ds-tools.views.datasets/save-dataset-to-vfs",35864005),(function (p__35778,p__35779){
var map__35780 = p__35778;
var map__35780__$1 = cljs.core.__destructure_map(map__35780);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35780__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35781 = p__35779;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35781,(0),null);
var ds_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35781,(1),null);
var save_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35781,(2),null);
var override_content = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35781,(3),null);
var temp__5823__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id], null));
if(cljs.core.truth_(temp__5823__auto__)){
var ds = temp__5823__auto__;
var raw_path = (function (){var or__5162__auto__ = ((clojure.string.blank_QMARK_((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = save_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()))))?null:save_path);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(ds);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return (""+"/data/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.sanitize_table_name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds)))+".csv");
}
}
})();
var norm_res = bb_web_ds_tools.vfs.core.normalize_path(raw_path);
var norm_path = ((bb_web_ds_tools.vfs.core.ok_QMARK_(norm_res))?new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(norm_res):raw_path);
var content = (((!((override_content == null))))?override_content:bb_web_ds_tools.views.datasets.serialize_dataset_for_path(ds,norm_path));
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","create-file-from-buffer","bb-web-ds-tools.vfs.state/create-file-from-buffer",-1740371394),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"path","path",-188191168),norm_path,new cljs.core.Keyword(null,"content","content",15833224),content,new cljs.core.Keyword(null,"view-key","view-key",1465449844),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"on-created-dispatch","on-created-dispatch",975413954),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-dataset-vfs-path","bb-web-ds-tools.views.datasets/set-dataset-vfs-path",-745797105),ds_id,norm_path], null)], null)], null)], null)], null)], null);
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-new-buffer-to-vfs","bb-web-ds-tools.views.datasets/save-new-buffer-to-vfs",-949055063),(function (p__35784,p__35785){
var map__35786 = p__35784;
var map__35786__$1 = cljs.core.__destructure_map(map__35786);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35786__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35787 = p__35785;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35787,(0),null);
var save_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35787,(1),null);
var new_ds = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"new-dataset-state","new-dataset-state",1109324301)], null));
var raw_path = (function (){var or__5162__auto__ = ((clojure.string.blank_QMARK_((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = save_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()))))?null:save_path);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.views.datasets.default_new_dataset_save_path(new_ds);
}
})();
var norm_res = bb_web_ds_tools.vfs.core.normalize_path(raw_path);
var norm_path = ((bb_web_ds_tools.vfs.core.ok_QMARK_(norm_res))?new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(norm_res):raw_path);
var content = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"text","text",-1790561697).cljs$core$IFn$_invoke$arity$1(new_ds);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})();
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","create-file-from-buffer","bb-web-ds-tools.vfs.state/create-file-from-buffer",-1740371394),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"path","path",-188191168),norm_path,new cljs.core.Keyword(null,"content","content",15833224),content,new cljs.core.Keyword(null,"view-key","view-key",1465449844),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"on-created-dispatch","on-created-dispatch",975413954),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","open-vfs-file","bb-web-ds-tools.views.datasets/open-vfs-file",1553605296),norm_path], null)], null)], null)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-active-buffer-to-vfs","bb-web-ds-tools.views.datasets/save-active-buffer-to-vfs",360113258),(function (p__35790,p__35791){
var map__35792 = p__35790;
var map__35792__$1 = cljs.core.__destructure_map(map__35792);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35792__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35793 = p__35791;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35793,(0),null);
var save_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35793,(1),null);
var active_id = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null));
var active_dataset = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),active_id], null));
var active_sub_tab = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null));
var sql_mode_QMARK_ = (function (){var or__5162__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_sub_tab,new cljs.core.Keyword(null,"sql","sql",1251448786));
if(or__5162__auto__){
return or__5162__auto__;
} else {
var and__5160__auto__ = active_dataset;
if(cljs.core.truth_(and__5160__auto__)){
return ((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(active_id,new cljs.core.Keyword(null,"new","new",-2085437848))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"sql","sql",1251448786),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(active_dataset,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"view-state","view-state",-976675614),new cljs.core.Keyword(null,"mode","mode",654403691)], null)))));
} else {
return and__5160__auto__;
}
}
})();
if(cljs.core.truth_(sql_mode_QMARK_)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-sql-to-vfs","bb-web-ds-tools.views.datasets/save-sql-to-vfs",2120323234),save_path], null)], null)], null)], null);
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = active_dataset;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(active_id,new cljs.core.Keyword(null,"new","new",-2085437848));
} else {
return and__5160__auto__;
}
})())){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-dataset-to-vfs","bb-web-ds-tools.views.datasets/save-dataset-to-vfs",35864005),active_id,save_path], null)], null)], null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-new-buffer-to-vfs","bb-web-ds-tools.views.datasets/save-new-buffer-to-vfs",-949055063),save_path], null)], null)], null)], null);

}
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-dataset-name","bb-web-ds-tools.views.datasets/update-dataset-name",798576715),(function (db,p__35796){
var vec__35797 = p__35796;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35797,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35797,(1),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35797,(2),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),id,new cljs.core.Keyword(null,"name","name",1843675177)], null),name);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","patch-datasets","bb-web-ds-tools.views.datasets/patch-datasets",-67060040),(function (db,p__35801){
var vec__35802 = p__35801;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35802,(0),null);
var patch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35802,(1),null);
var removed_keys = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35802,(2),null);
var G__35805 = cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),cljs.core.merge,patch);
if(cljs.core.seq(removed_keys)){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(G__35805,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),(function (p1__35800_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc,p1__35800_SHARP_,removed_keys);
}));
} else {
return G__35805;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","patch-datasets-from-r","bb-web-ds-tools.views.datasets/patch-datasets-from-r",-125752359),(function (db,p__35806){
var vec__35807 = p__35806;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35807,(0),null);
var r_datasets = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35807,(1),null);
var current_items = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null));
var name_to_id = cljs.core.reduce_kv((function (acc,id,item){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(item),id);
}),cljs.core.PersistentArrayMap.EMPTY,current_items);
var updates = cljs.core.reduce_kv((function (acc,ds_name,data){
var ds_name_str = (((ds_name instanceof cljs.core.Keyword))?cljs.core.name(ds_name):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ds_name)));
var existing_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(name_to_id,ds_name_str);
var id = (function (){var or__5162__auto__ = existing_id;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid()));
}
})();
var prev = cljs.core.get.cljs$core$IFn$_invoke$arity$2(current_items,id);
var raw_rows = ((cljs.core.map_QMARK_(data))?bb_web_ds_tools.utils.dataset_processing.normalize_columnar(data):((cljs.core.sequential_QMARK_(data))?cljs.core.vec(data):cljs.core.PersistentVector.EMPTY
));
var map__35810 = bb_web_ds_tools.views.datasets.prepare_dataset_rows(raw_rows,null);
var map__35810__$1 = cljs.core.__destructure_map(map__35810);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35810__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35810__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
var entry = (function (){var G__35811 = new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),id,new cljs.core.Keyword(null,"name","name",1843675177),ds_name_str,new cljs.core.Keyword(null,"data","data",-232669377),rows,new cljs.core.Keyword(null,"columns","columns",1998437288),columns,new cljs.core.Keyword(null,"view-state","view-state",-976675614),cljs.core.get.cljs$core$IFn$_invoke$arity$3(prev,new cljs.core.Keyword(null,"view-state","view-state",-976675614),bb_web_ds_tools.views.datasets.default_view_state())], null);
var G__35811__$1 = (cljs.core.truth_(new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(prev))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35811,new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494),new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(prev)):G__35811);
var G__35811__$2 = (cljs.core.truth_(new cljs.core.Keyword(null,"vfs-workspace-id","vfs-workspace-id",1681293180).cljs$core$IFn$_invoke$arity$1(prev))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35811__$1,new cljs.core.Keyword(null,"vfs-workspace-id","vfs-workspace-id",1681293180),new cljs.core.Keyword(null,"vfs-workspace-id","vfs-workspace-id",1681293180).cljs$core$IFn$_invoke$arity$1(prev)):G__35811__$1);
if(cljs.core.truth_(new cljs.core.Keyword(null,"vfs-rev","vfs-rev",2084995878).cljs$core$IFn$_invoke$arity$1(prev))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35811__$2,new cljs.core.Keyword(null,"vfs-rev","vfs-rev",2084995878),new cljs.core.Keyword(null,"vfs-rev","vfs-rev",2084995878).cljs$core$IFn$_invoke$arity$1(prev));
} else {
return G__35811__$2;
}
})();
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,id,entry);
}),cljs.core.PersistentArrayMap.EMPTY,r_datasets);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),cljs.core.merge,updates);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-cell","bb-web-ds-tools.views.datasets/update-cell",-1975400601),(function (p__35812,p__35813){
var map__35814 = p__35812;
var map__35814__$1 = cljs.core.__destructure_map(map__35814);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35814__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35815 = p__35813;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35815,(0),null);
var dataset_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35815,(1),null);
var row_uuid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35815,(2),null);
var col_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35815,(3),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35815,(4),null);
var db_SINGLEQUOTE_ = cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),dataset_id,new cljs.core.Keyword(null,"data","data",-232669377)], null),(function (data){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (row){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"_uuid","_uuid",797900280).cljs$core$IFn$_invoke$arity$1(row),row_uuid)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(row,col_key,value);
} else {
return row;
}
}),data);
}));
var updated_ds = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db_SINGLEQUOTE_,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),dataset_id], null));
var vfs_path = new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(updated_ds);
var ws_id = new cljs.core.Keyword(null,"vfs-workspace-id","vfs-workspace-id",1681293180).cljs$core$IFn$_invoke$arity$1(updated_ds);
var G__35818 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),db_SINGLEQUOTE_], null);
if(cljs.core.truth_(vfs_path)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35818,new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","write-file","bb-web-ds-tools.vfs.state/write-file",78632367),vfs_path,bb_web_ds_tools.views.datasets.serialize_dataset_for_path(updated_ds,vfs_path),(cljs.core.truth_(ws_id)?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"workspace-id","workspace-id",-196897435),ws_id], null):null)], null)], null)], null));
} else {
return G__35818;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-view-state","bb-web-ds-tools.views.datasets/update-view-state",951614371),(function (db,p__35819){
var vec__35820 = p__35819;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35820,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35820,(1),null);
var key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35820,(2),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35820,(3),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),id,new cljs.core.Keyword(null,"view-state","view-state",-976675614),key], null),value);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","toggle-sort","bb-web-ds-tools.views.datasets/toggle-sort",-1133753569),(function (db,p__35823){
var vec__35824 = p__35823;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35824,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35824,(1),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35824,(2),null);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),id,new cljs.core.Keyword(null,"view-state","view-state",-976675614)], null),(function (p__35827){
var map__35828 = p__35827;
var map__35828__$1 = cljs.core.__destructure_map(map__35828);
var vs = map__35828__$1;
var sort_col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35828__$1,new cljs.core.Keyword(null,"sort-col","sort-col",-718754882));
var sort_dir = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35828__$1,new cljs.core.Keyword(null,"sort-dir","sort-dir",35994757));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(vs,new cljs.core.Keyword(null,"sort-col","sort-col",-718754882),col,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"sort-dir","sort-dir",35994757),((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(sort_col,col)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(sort_dir,new cljs.core.Keyword(null,"asc","asc",356854569)))))?new cljs.core.Keyword(null,"desc","desc",2093485764):new cljs.core.Keyword(null,"asc","asc",356854569))], 0));
}));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-filter","bb-web-ds-tools.views.datasets/set-filter",-1187705346),(function (db,p__35829){
var vec__35830 = p__35829;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35830,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35830,(1),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35830,(2),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35830,(3),null);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),id,new cljs.core.Keyword(null,"view-state","view-state",-976675614),new cljs.core.Keyword(null,"filters","filters",974726919)], null),(function (filters){
if(clojure.string.blank_QMARK_(val)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2((function (){var or__5162__auto__ = filters;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})(),col);
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var or__5162__auto__ = filters;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})(),col,val);
}
}));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-datasets","bb-web-ds-tools.views.datasets/fetch-vega-datasets",202932363),(function (p__35833,_){
var map__35834 = p__35833;
var map__35834__$1 = cljs.core.__destructure_map(map__35834);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35834__$1,new cljs.core.Keyword(null,"db","db",993250759));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"loading-vega-list?","loading-vega-list?",-1403989695)], null),true),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","http-fetch-text","bb-web-ds-tools.views.datasets/http-fetch-text",638643166),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"url","url",276297046),"https://cdn.jsdelivr.net/npm/vega-datasets/data/",new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","receive-vega-datasets","bb-web-ds-tools.views.datasets/receive-vega-datasets",-736628262)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-datasets-failed","bb-web-ds-tools.views.datasets/fetch-vega-datasets-failed",-497417640)], null)], null)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-datasets-failed","bb-web-ds-tools.views.datasets/fetch-vega-datasets-failed",-497417640),(function (db,_){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"loading-vega-list?","loading-vega-list?",-1403989695)], null),false);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","receive-vega-datasets","bb-web-ds-tools.views.datasets/receive-vega-datasets",-736628262),(function (db,p__35835){
var vec__35836 = p__35835;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35836,(0),null);
var html_content = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35836,(1),null);
var filenames = bb_web_ds_tools.views.datasets.parse_vega_links(html_content);
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"vega-datasets-list","vega-datasets-list",-841202224)], null),filenames),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"loading-vega-list?","loading-vega-list?",-1403989695)], null),false);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-dataset","bb-web-ds-tools.views.datasets/fetch-vega-dataset",1814090652),(function (p__35839,p__35840){
var map__35841 = p__35839;
var map__35841__$1 = cljs.core.__destructure_map(map__35841);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35841__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35842 = p__35840;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35842,(0),null);
var filename = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35842,(1),null);
var req_id = (cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"vega-fetch-req-id","vega-fetch-req-id",841103775)], null),(0)) + (1));
var url = (""+"https://cdn.jsdelivr.net/npm/vega-datasets@3/data/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(filename));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"loading-vega-dataset?","loading-vega-dataset?",-1002270211)], null),true),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"vega-fetch-req-id","vega-fetch-req-id",841103775)], null),req_id),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","http-fetch-text","bb-web-ds-tools.views.datasets/http-fetch-text",638643166),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"url","url",276297046),url,new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","receive-vega-dataset-content","bb-web-ds-tools.views.datasets/receive-vega-dataset-content",-385162532),filename,req_id], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-dataset-failed","bb-web-ds-tools.views.datasets/fetch-vega-dataset-failed",543137509),req_id], null)], null)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-dataset-failed","bb-web-ds-tools.views.datasets/fetch-vega-dataset-failed",543137509),(function (db,p__35845){
var vec__35846 = p__35845;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35846,(0),null);
var req_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35846,(1),null);
var _err = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35846,(2),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(req_id,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"vega-fetch-req-id","vega-fetch-req-id",841103775)], null)))){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"loading-vega-dataset?","loading-vega-dataset?",-1002270211)], null),false);
} else {
return db;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","receive-vega-dataset-content","bb-web-ds-tools.views.datasets/receive-vega-dataset-content",-385162532),(function (db,p__35849){
var vec__35850 = p__35849;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35850,(0),null);
var filename = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35850,(1),null);
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35850,(2),null);
var b = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35850,(3),null);
var has_req_id_QMARK_ = (!((b == null)));
var req_id = ((has_req_id_QMARK_)?a:null);
var content = ((has_req_id_QMARK_)?b:a);
var latest_id = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"vega-fetch-req-id","vega-fetch-req-id",841103775)], null));
if(cljs.core.truth_((function (){var and__5160__auto__ = has_req_id_QMARK_;
if(and__5160__auto__){
var and__5160__auto____$1 = latest_id;
if(cljs.core.truth_(and__5160__auto____$1)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(req_id,latest_id);
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())){
return db;
} else {
var fmt = bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2(filename,new cljs.core.Keyword(null,"csv","csv",-1164440893));
return cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"new-dataset-state","new-dataset-state",1109324301),new cljs.core.Keyword(null,"text","text",-1790561697)], null),content),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"new-dataset-state","new-dataset-state",1109324301),new cljs.core.Keyword(null,"name","name",1843675177)], null),filename),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"new-dataset-state","new-dataset-state",1109324301),new cljs.core.Keyword(null,"format","format",-1306924766)], null),fmt),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"new-dataset-state","new-dataset-state",1109324301),new cljs.core.Keyword(null,"structure","structure",1563832083)], null),bb_web_ds_tools.domain.formats.default_structure(fmt)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"loading-vega-dataset?","loading-vega-dataset?",-1002270211)], null),false);
}
}));
bb_web_ds_tools.views.datasets.js_error_message = (function bb_web_ds_tools$views$datasets$js_error_message(err){
if(typeof err === 'string'){
return err;
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.object_QMARK_(err);
if(and__5160__auto__){
return bb_web_ds_tools.views.datasets.goog$module$goog$object.get(err,"message");
} else {
return and__5160__auto__;
}
})())){
return bb_web_ds_tools.views.datasets.goog$module$goog$object.get(err,"message");
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err));

}
}
});
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-init-fx","bb-web-ds-tools.views.datasets/duckdb-init-fx",-963474126),(function (p__35853){
var map__35854 = p__35853;
var map__35854__$1 = cljs.core.__destructure_map(map__35854);
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35854__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35854__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
return bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0().then((function (_){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_success,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"tables","tables",1334623052),bb_web_ds_tools.runtime.duckdb.registered_tables()], null)));
})).catch((function (err){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_failure,bb_web_ds_tools.views.datasets.js_error_message(err)));
}));
}));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-sync-fx","bb-web-ds-tools.views.datasets/duckdb-sync-fx",-447048923),(function (p__35855){
var map__35856 = p__35855;
var map__35856__$1 = cljs.core.__destructure_map(map__35856);
var table_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35856__$1,new cljs.core.Keyword(null,"table-name","table-name",-2117866341));
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35856__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35856__$1,new cljs.core.Keyword(null,"sql","sql",1251448786));
var preview_sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35856__$1,new cljs.core.Keyword(null,"preview-sql","preview-sql",1215822704));
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35856__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35856__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
return bb_web_ds_tools.runtime.duckdb.register_rows_BANG_(table_name,rows).then((function (_){
if(cljs.core.truth_(preview_sql)){
return bb_web_ds_tools.runtime.duckdb.query_BANG_(preview_sql).then((function (res){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"table-name","table-name",-2117866341),table_name,new cljs.core.Keyword(null,"tables","tables",1334623052),bb_web_ds_tools.runtime.duckdb.registered_tables(),new cljs.core.Keyword(null,"sql","sql",1251448786),sql,new cljs.core.Keyword(null,"result","result",1415092211),res], null);
}));
} else {
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"table-name","table-name",-2117866341),table_name,new cljs.core.Keyword(null,"tables","tables",1334623052),bb_web_ds_tools.runtime.duckdb.registered_tables(),new cljs.core.Keyword(null,"sql","sql",1251448786),sql], null);
}
})).then((function (payload){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_success,payload));
})).catch((function (err){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_failure,bb_web_ds_tools.views.datasets.js_error_message(err)));
}));
}));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-query-fx","bb-web-ds-tools.views.datasets/duckdb-query-fx",762834126),(function (p__35857){
var map__35858 = p__35857;
var map__35858__$1 = cljs.core.__destructure_map(map__35858);
var sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35858__$1,new cljs.core.Keyword(null,"sql","sql",1251448786));
var auto_sync = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35858__$1,new cljs.core.Keyword(null,"auto-sync","auto-sync",-1923672032));
var table_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35858__$1,new cljs.core.Keyword(null,"table-name","table-name",-2117866341));
var summarize_table = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35858__$1,new cljs.core.Keyword(null,"summarize-table","summarize-table",-1405068839));
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35858__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35858__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
return (cljs.core.truth_(auto_sync)?bb_web_ds_tools.runtime.duckdb.register_rows_BANG_(new cljs.core.Keyword(null,"table-name","table-name",-2117866341).cljs$core$IFn$_invoke$arity$1(auto_sync),new cljs.core.Keyword(null,"rows","rows",850049680).cljs$core$IFn$_invoke$arity$1(auto_sync)):bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0()).then((function (_){
if(cljs.core.truth_(summarize_table)){
return bb_web_ds_tools.runtime.duckdb.summarize_table_BANG_(summarize_table);
} else {
return bb_web_ds_tools.runtime.duckdb.query_BANG_(sql);
}
})).then((function (res){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_success,(function (){var G__35859 = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"result","result",1415092211),res,new cljs.core.Keyword(null,"tables","tables",1334623052),bb_web_ds_tools.runtime.duckdb.registered_tables()], null);
if(cljs.core.truth_(table_name)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35859,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),table_name);
} else {
return G__35859;
}
})()));
})).catch((function (err){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_failure,bb_web_ds_tools.views.datasets.js_error_message(err)));
}));
}));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-import-csv-fx","bb-web-ds-tools.views.datasets/duckdb-import-csv-fx",65390022),(function (p__35860){
var map__35861 = p__35860;
var map__35861__$1 = cljs.core.__destructure_map(map__35861);
var file_or_text = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35861__$1,new cljs.core.Keyword(null,"file-or-text","file-or-text",1743782664));
var table_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35861__$1,new cljs.core.Keyword(null,"table-name","table-name",-2117866341));
var preview_sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35861__$1,new cljs.core.Keyword(null,"preview-sql","preview-sql",1215822704));
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35861__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35861__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
return ((cljs.core.map_QMARK_(file_or_text))?Promise.resolve((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"csv-text","csv-text",1774103392).cljs$core$IFn$_invoke$arity$1(file_or_text);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()):cljs.core.js_invoke(file_or_text,"text")).then((function (csv_text){
return bb_web_ds_tools.runtime.duckdb.register_csv_BANG_(table_name,csv_text);
})).then((function (_){
return bb_web_ds_tools.runtime.duckdb.query_BANG_(preview_sql);
})).then((function (res){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_success,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"table-name","table-name",-2117866341),table_name,new cljs.core.Keyword(null,"tables","tables",1334623052),bb_web_ds_tools.runtime.duckdb.registered_tables(),new cljs.core.Keyword(null,"sql","sql",1251448786),preview_sql,new cljs.core.Keyword(null,"result","result",1415092211),res], null)));
})).catch((function (err){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_failure,bb_web_ds_tools.views.datasets.js_error_message(err)));
}));
}));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-state","bb-web-ds-tools.views.datasets/duckdb-state",-1824380614),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","component-root","bb-web-ds-tools.views.datasets/component-root",-1162643412)], null),(function (root){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729).cljs$core$IFn$_invoke$arity$1(root)], 0));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","dataset-by-id","bb-web-ds-tools.views.datasets/dataset-by-id",-1425538760),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","items","bb-web-ds-tools.views.datasets/items",-2099094664)], null),(function (items,p__35862){
var vec__35863 = p__35862;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35863,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35863,(1),null);
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(items,id);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","processed-active-table","bb-web-ds-tools.views.datasets/processed-active-table",-1220112461),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (p__35866,_){
var vec__35867 = p__35866;
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35867,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35867,(1),null);
if(cljs.core.truth_(id)){
return re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","dataset-by-id","bb-web-ds-tools.views.datasets/dataset-by-id",-1425538760),id], null));
} else {
return re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset","bb-web-ds-tools.views.datasets/active-dataset",366618334)], null));
}
}),(function (dataset,_){
if(cljs.core.truth_(dataset)){
return bb_web_ds_tools.utils.dataset_processing.process_table_data(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(dataset),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"view-state","view-state",-976675614).cljs$core$IFn$_invoke$arity$1(dataset),new cljs.core.Keyword(null,"columns","columns",1998437288),new cljs.core.Keyword(null,"columns","columns",1998437288).cljs$core$IFn$_invoke$arity$1(dataset)));
} else {
return null;
}
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-export-text","bb-web-ds-tools.views.datasets/active-export-text",890478992),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (p__35870,_){
var vec__35871 = p__35870;
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35871,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35871,(1),null);
var _fmt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35871,(2),null);
var _struct = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35871,(3),null);
if(cljs.core.truth_(id)){
return re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","dataset-by-id","bb-web-ds-tools.views.datasets/dataset-by-id",-1425538760),id], null));
} else {
return re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset","bb-web-ds-tools.views.datasets/active-dataset",366618334)], null));
}
}),(function (dataset,p__35874){
var vec__35875 = p__35874;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35875,(0),null);
var _id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35875,(1),null);
var fmt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35875,(2),null);
var struct = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35875,(3),null);
if(cljs.core.truth_(dataset)){
try{return bb_web_ds_tools.utils.dataset_processing.convert_data(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(dataset),fmt,struct);
}catch (e35878){var e = e35878;
return (""+"Error: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e));
}} else {
return null;
}
})], 0));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-set-sql","bb-web-ds-tools.views.datasets/duckdb-set-sql",1917914820),(function (p__35879,p__35880){
var map__35881 = p__35879;
var map__35881__$1 = cljs.core.__destructure_map(map__35881);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35881__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35882 = p__35880;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35882,(0),null);
var sql = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35882,(1),null);
var active_sub_tab = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null));
var sql_vfs_path = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627)], null));
var new_sql = (function (){var or__5162__auto__ = sql;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})();
var db_SINGLEQUOTE_ = cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql","sql",1251448786)], null),new_sql);
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_sub_tab,new cljs.core.Keyword(null,"sql","sql",1251448786))) && ((!((sql_vfs_path == null)))))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),db_SINGLEQUOTE_,new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","write-file","bb-web-ds-tools.vfs.state/write-file",78632367),sql_vfs_path,new_sql], null)], null)], null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),db_SINGLEQUOTE_], null);
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929),(function (db,p__35885){
var vec__35886 = p__35885;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35886,(0),null);
var payload = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35886,(1),null);
var has_result_key_QMARK_ = ((cljs.core.map_QMARK_(payload)) && (cljs.core.contains_QMARK_(payload,new cljs.core.Keyword(null,"result","result",1415092211))));
var res = ((has_result_key_QMARK_)?new cljs.core.Keyword(null,"result","result",1415092211).cljs$core$IFn$_invoke$arity$1(payload):payload);
var table_name = ((cljs.core.map_QMARK_(payload))?new cljs.core.Keyword(null,"table-name","table-name",-2117866341).cljs$core$IFn$_invoke$arity$1(payload):null);
var tables = ((cljs.core.map_QMARK_(payload))?new cljs.core.Keyword(null,"tables","tables",1334623052).cljs$core$IFn$_invoke$arity$1(payload):null);
var sql = ((cljs.core.map_QMARK_(payload))?new cljs.core.Keyword(null,"sql","sql",1251448786).cljs$core$IFn$_invoke$arity$1(payload):null);
var status = (function (){var or__5162__auto__ = ((cljs.core.map_QMARK_(payload))?new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(payload):null);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"ready","ready",1086465795);
}
})();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (st){
var G__35889 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,st], 0)),new cljs.core.Keyword(null,"status","status",-1997798413),status,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),null], 0));
var G__35889__$1 = (((!((res == null))))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35889,new cljs.core.Keyword(null,"result","result",1415092211),res):G__35889);
var G__35889__$2 = (((!((table_name == null))))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35889__$1,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),table_name):G__35889__$1);
var G__35889__$3 = (((!((tables == null))))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35889__$2,new cljs.core.Keyword(null,"tables","tables",1334623052),tables):G__35889__$2);
if((!((sql == null)))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35889__$3,new cljs.core.Keyword(null,"sql","sql",1251448786),sql);
} else {
return G__35889__$3;
}
}));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472),(function (db,p__35890){
var vec__35891 = p__35890;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35891,(0),null);
var err = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35891,(1),null);
var msg = ((cljs.core.map_QMARK_(err))?(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(err);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err));
}
})():bb_web_ds_tools.views.datasets.js_error_message(err));
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (st){
var st_SINGLEQUOTE_ = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,st], 0));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(st_SINGLEQUOTE_,new cljs.core.Keyword(null,"status","status",-1997798413),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(st_SINGLEQUOTE_),new cljs.core.Keyword(null,"ready","ready",1086465795)))?new cljs.core.Keyword(null,"ready","ready",1086465795):new cljs.core.Keyword(null,"error","error",-978969032)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),msg], 0));
}));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-init","bb-web-ds-tools.views.datasets/duckdb-init",-1399876471),(function (p__35895,_){
var map__35896 = p__35895;
var map__35896__$1 = cljs.core.__destructure_map(map__35896);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35896__$1,new cljs.core.Keyword(null,"db","db",993250759));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__35894_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__35894_SHARP_], 0)),new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"initializing","initializing",1479340450),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"error","error",-978969032),null], 0));
})),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-init-fx","bb-web-ds-tools.views.datasets/duckdb-init-fx",-963474126),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472)], null)], null)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-sync-active","bb-web-ds-tools.views.datasets/duckdb-sync-active",-267872903),(function (p__35899,_){
var map__35900 = p__35899;
var map__35900__$1 = cljs.core.__destructure_map(map__35900);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35900__$1,new cljs.core.Keyword(null,"db","db",993250759));
var active_id = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null));
var active_ds = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),active_id], null));
var rows = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(active_ds);
if((((active_ds == null)) || (cljs.core.empty_QMARK_(rows)))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__35897_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__35897_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),"No active dataset rows to sync to DuckDB."], 0));
}))], null);
} else {
var safe_name = bb_web_ds_tools.runtime.duckdb.sanitize_table_name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(active_ds));
var current_sql = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql","sql",1251448786)], null));
var blank_sql_QMARK_ = clojure.string.blank_QMARK_(current_sql);
var preview_sql = (""+"SELECT * FROM "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.quote_ident(safe_name))+" LIMIT 25");
var next_sql = ((blank_sql_QMARK_)?preview_sql:current_sql);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__35898_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__35898_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"sql","sql",1251448786),next_sql], 0));
})),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-sync-fx","bb-web-ds-tools.views.datasets/duckdb-sync-fx",-447048923),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"rows","rows",850049680),rows,new cljs.core.Keyword(null,"sql","sql",1251448786),next_sql,new cljs.core.Keyword(null,"preview-sql","preview-sql",1215822704),((blank_sql_QMARK_)?preview_sql:null),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472)], null)], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-run-query","bb-web-ds-tools.views.datasets/duckdb-run-query",-859815014),(function (p__35903,p__35904){
var map__35905 = p__35903;
var map__35905__$1 = cljs.core.__destructure_map(map__35905);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35905__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35906 = p__35904;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35906,(0),null);
var sql_override = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35906,(1),null);
var duck_state = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null))], 0));
var sql = (function (){var or__5162__auto__ = sql_override;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"sql","sql",1251448786).cljs$core$IFn$_invoke$arity$1(duck_state);
}
})();
var active_id = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null));
var active_ds = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),active_id], null));
var active_name = (cljs.core.truth_((function (){var and__5160__auto__ = active_ds;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.seq(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(active_ds));
} else {
return and__5160__auto__;
}
})())?bb_web_ds_tools.runtime.duckdb.sanitize_table_name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(active_ds)):null);
var auto_sync = (cljs.core.truth_((function (){var and__5160__auto__ = active_name;
if(cljs.core.truth_(and__5160__auto__)){
return (!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"tables","tables",1334623052).cljs$core$IFn$_invoke$arity$1(duck_state),active_name)));
} else {
return and__5160__auto__;
}
})())?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"table-name","table-name",-2117866341),active_name,new cljs.core.Keyword(null,"rows","rows",850049680),new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(active_ds)], null):null);
var table_name = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"table-name","table-name",-2117866341).cljs$core$IFn$_invoke$arity$1(duck_state);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return active_name;
}
})();
if(clojure.string.blank_QMARK_(sql)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__35901_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__35901_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),"Enter a SQL query to execute."], 0));
}))], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__35902_SHARP_){
var G__35909 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__35902_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"sql","sql",1251448786),sql], 0));
if(cljs.core.truth_(table_name)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35909,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),table_name);
} else {
return G__35909;
}
})),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-query-fx","bb-web-ds-tools.views.datasets/duckdb-query-fx",762834126),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"sql","sql",1251448786),sql,new cljs.core.Keyword(null,"auto-sync","auto-sync",-1923672032),auto_sync,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),table_name,new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472)], null)], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-summarize","bb-web-ds-tools.views.datasets/duckdb-summarize",-1651013438),(function (p__35912,p__35913){
var map__35914 = p__35912;
var map__35914__$1 = cljs.core.__destructure_map(map__35914);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35914__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35915 = p__35913;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35915,(0),null);
var table_override = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35915,(1),null);
var duck_state = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null))], 0));
var active_id = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null));
var active_ds = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),active_id], null));
var active_name = (cljs.core.truth_((function (){var and__5160__auto__ = active_ds;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.seq(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(active_ds));
} else {
return and__5160__auto__;
}
})())?bb_web_ds_tools.runtime.duckdb.sanitize_table_name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(active_ds)):null);
var raw_tname = (function (){var or__5162__auto__ = table_override;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"table-name","table-name",-2117866341).cljs$core$IFn$_invoke$arity$1(duck_state);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return active_name;
}
}
})();
if(clojure.string.blank_QMARK_((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = raw_tname;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})())))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__35910_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__35910_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),"No table available to summarize."], 0));
}))], null);
} else {
var safe_name = bb_web_ds_tools.runtime.duckdb.sanitize_table_name(raw_tname);
var sql = (""+"SUMMARIZE "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.quote_ident(safe_name)));
var auto_sync = (cljs.core.truth_((function (){var and__5160__auto__ = active_name;
if(cljs.core.truth_(and__5160__auto__)){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(safe_name,active_name)) && ((!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"tables","tables",1334623052).cljs$core$IFn$_invoke$arity$1(duck_state),safe_name)))));
} else {
return and__5160__auto__;
}
})())?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"table-name","table-name",-2117866341),active_name,new cljs.core.Keyword(null,"rows","rows",850049680),new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(active_ds)], null):null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__35911_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__35911_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"sql","sql",1251448786),sql], 0));
})),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-query-fx","bb-web-ds-tools.views.datasets/duckdb-query-fx",762834126),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"sql","sql",1251448786),sql,new cljs.core.Keyword(null,"auto-sync","auto-sync",-1923672032),auto_sync,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"summarize-table","summarize-table",-1405068839),safe_name,new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472)], null)], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-import-csv-file","bb-web-ds-tools.views.datasets/duckdb-import-csv-file",-1130916892),(function (p__35919,p__35920){
var map__35921 = p__35919;
var map__35921__$1 = cljs.core.__destructure_map(map__35921);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35921__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35922 = p__35920;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35922,(0),null);
var file_or_opts = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35922,(1),null);
if(cljs.core.not(file_or_opts)){
return cljs.core.PersistentArrayMap.EMPTY;
} else {
var raw_name = ((cljs.core.map_QMARK_(file_or_opts))?(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"table-name","table-name",-2117866341).cljs$core$IFn$_invoke$arity$1(file_or_opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"file-name","file-name",-1654217259).cljs$core$IFn$_invoke$arity$1(file_or_opts);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "csv_import";
}
}
})():((cljs.core.object_QMARK_(file_or_opts))?(function (){var or__5162__auto__ = bb_web_ds_tools.views.datasets.goog$module$goog$object.get(file_or_opts,"name");
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "csv_import";
}
})():"csv_import"
));
var base_name = clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(raw_name)),/\.(csv|CSV|tsv|TSV)$/,"");
var safe_name = bb_web_ds_tools.runtime.duckdb.sanitize_table_name(base_name);
var preview_sql = (""+"SELECT * FROM "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.quote_ident(safe_name))+" LIMIT 25");
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__35918_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__35918_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"sql","sql",1251448786),preview_sql], 0));
})),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-import-csv-fx","bb-web-ds-tools.views.datasets/duckdb-import-csv-fx",65390022),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"file-or-text","file-or-text",1743782664),file_or_opts,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"preview-sql","preview-sql",1215822704),preview_sql,new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472)], null)], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-save-result-as-dataset","bb-web-ds-tools.views.datasets/duckdb-save-result-as-dataset",646323168),(function (p__35925,p__35926){
var map__35927 = p__35925;
var map__35927__$1 = cljs.core.__destructure_map(map__35927);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35927__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35928 = p__35926;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35928,(0),null);
var custom_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35928,(1),null);
var duck_state = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null));
var res = new cljs.core.Keyword(null,"result","result",1415092211).cljs$core$IFn$_invoke$arity$1(duck_state);
var table_name = new cljs.core.Keyword(null,"table-name","table-name",-2117866341).cljs$core$IFn$_invoke$arity$1(duck_state);
if((!((res == null)))){
var ds_name = (function (){var or__5162__auto__ = ((clojure.string.blank_QMARK_((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = custom_name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()))))?null:custom_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto____$1 = table_name;
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "duckdb";
}
})())+" (SQL)");
}
})();
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","add-dataset","bb-web-ds-tools.views.datasets/add-dataset",1462625692),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),ds_name,new cljs.core.Keyword(null,"data","data",-232669377),cljs.core.vec(new cljs.core.Keyword(null,"rows","rows",850049680).cljs$core$IFn$_invoke$arity$1(res))], null)], null)], null)], null)], null);
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-send-to-portal","bb-web-ds-tools.views.datasets/duckdb-send-to-portal",142772923),(function (p__35931,_){
var map__35932 = p__35931;
var map__35932__$1 = cljs.core.__destructure_map(map__35932);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35932__$1,new cljs.core.Keyword(null,"db","db",993250759));
var temp__5823__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.Keyword(null,"rows","rows",850049680)], null));
if(cljs.core.truth_(temp__5823__auto__)){
var rows = temp__5823__auto__;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),rows,new cljs.core.Keyword("portal.viewer","table","portal.viewer/table",-566304232)], null)], null)], null)], null);
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
}));
/**
 * Native modal <dialog> helper synced with `open?`.
 */
bb_web_ds_tools.views.datasets.datasets_native_dialog = (function bb_web_ds_tools$views$datasets$datasets_native_dialog(var_args){
var args__5903__auto__ = [];
var len__5897__auto___36073 = arguments.length;
var i__5898__auto___36074 = (0);
while(true){
if((i__5898__auto___36074 < len__5897__auto___36073)){
args__5903__auto__.push((arguments[i__5898__auto___36074]));

var G__36075 = (i__5898__auto___36074 + (1));
i__5898__auto___36074 = G__36075;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.views.datasets.datasets_native_dialog.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.views.datasets.datasets_native_dialog.cljs$core$IFn$_invoke$arity$variadic = (function (p__35936,_children){
var map__35937 = p__35936;
var map__35937__$1 = cljs.core.__destructure_map(map__35937);
var open_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35937__$1,new cljs.core.Keyword(null,"open?","open?",1238443125));
var title_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35937__$1,new cljs.core.Keyword(null,"title-id","title-id",-1819439594));
var on_close = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35937__$1,new cljs.core.Keyword(null,"on-close","on-close",-761178394));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35937__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var dialog_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var sync_open_BANG_ = (function (is_open_QMARK_){
var temp__5825__auto__ = cljs.core.deref(dialog_ref);
if(cljs.core.truth_(temp__5825__auto__)){
var el = temp__5825__auto__;
if(cljs.core.truth_(is_open_QMARK_)){
if(cljs.core.truth_(el.open)){
return null;
} else {
if(cljs.core.truth_(el.showModal)){
return el.showModal();
} else {
return el.setAttribute("open","");
}
}
} else {
if(cljs.core.truth_(el.open)){
if(cljs.core.truth_(el.close)){
return el.close();
} else {
return el.removeAttribute("open");
}
} else {
return null;
}
}
} else {
return null;
}
});
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"datasets-native-dialog",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (this$){
return sync_open_BANG_(new cljs.core.Keyword(null,"open?","open?",1238443125).cljs$core$IFn$_invoke$arity$1(reagent.core.props(this$)));
}),new cljs.core.Keyword(null,"component-did-update","component-did-update",-1468549173),(function (this$,_){
return sync_open_BANG_(new cljs.core.Keyword(null,"open?","open?",1238443125).cljs$core$IFn$_invoke$arity$1(reagent.core.props(this$)));
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function() { 
var G__36081__delegate = function (p__35938,children){
var map__35939 = p__35938;
var map__35939__$1 = cljs.core.__destructure_map(map__35939);
var open_QMARK___$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35939__$1,new cljs.core.Keyword(null,"open?","open?",1238443125));
var title_id__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35939__$1,new cljs.core.Keyword(null,"title-id","title-id",-1819439594));
var on_close__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35939__$1,new cljs.core.Keyword(null,"on-close","on-close",-761178394));
var class$__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35939__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dialog","dialog",1415150135),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"ref","ref",1289896967),(function (p1__35933_SHARP_){
return cljs.core.reset_BANG_(dialog_ref,p1__35933_SHARP_);
}),new cljs.core.Keyword(null,"aria-labelledby","aria-labelledby",1817118667),title_id__$1,new cljs.core.Keyword(null,"on-close","on-close",-761178394),(function (){
if(cljs.core.truth_(open_QMARK___$1)){
return (on_close__$1.cljs$core$IFn$_invoke$arity$0 ? on_close__$1.cljs$core$IFn$_invoke$arity$0() : on_close__$1.call(null));
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-cancel","on-cancel",-2071892932),(function (e){
e.preventDefault();

return (on_close__$1.cljs$core$IFn$_invoke$arity$0 ? on_close__$1.cljs$core$IFn$_invoke$arity$0() : on_close__$1.call(null));
}),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"m-auto p-6 rounded shadow-xl border w-full max-w-md backdrop:bg-black/60 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$__$1))], null)], null),children);
};
var G__36081 = function (p__35938,var_args){
var children = null;
if (arguments.length > 1) {
var G__36085__i = 0, G__36085__a = new Array(arguments.length -  1);
while (G__36085__i < G__36085__a.length) {G__36085__a[G__36085__i] = arguments[G__36085__i + 1]; ++G__36085__i;}
  children = new cljs.core.IndexedSeq(G__36085__a,0,null);
} 
return G__36081__delegate.call(this,p__35938,children);};
G__36081.cljs$lang$maxFixedArity = 1;
G__36081.cljs$lang$applyTo = (function (arglist__36086){
var p__35938 = cljs.core.first(arglist__36086);
var children = cljs.core.rest(arglist__36086);
return G__36081__delegate(p__35938,children);
});
G__36081.cljs$core$IFn$_invoke$arity$variadic = G__36081__delegate;
return G__36081;
})()
], null));
}));

(bb_web_ds_tools.views.datasets.datasets_native_dialog.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.views.datasets.datasets_native_dialog.cljs$lang$applyTo = (function (seq35934){
var G__35935 = cljs.core.first(seq35934);
var seq35934__$1 = cljs.core.next(seq35934);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__35935,seq35934__$1);
}));

/**
 * Renders a dropdown menu to toggle column visibility.
 * 
 *   Args:
 *  id (string): The dataset ID.
 *  columns (seq): List of all columns.
 *  hidden-columns (set): Set of hidden columns.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.datasets.column_toggle_dropdown = (function bb_web_ds_tools$views$datasets$column_toggle_dropdown(id,columns,hidden_columns){
var hidden_set = ((cljs.core.set_QMARK_(hidden_columns))?hidden_columns:cljs.core.set(cljs.core.keys(hidden_columns)));
var popover_id = (""+"datasets-col-toggle-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)),/[^a-zA-Z0-9_-]+/,"-")));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"relative"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"popovertarget","popovertarget",2018537531),popover_id,new cljs.core.Keyword(null,"aria-controls","aria-controls",-1872379154),popover_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" px-4 py-2 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")], null),"Select Columns"], null),cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),popover_id,new cljs.core.Keyword(null,"popover","popover",-1809582136),"auto",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"m-auto "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" p-2 rounded shadow-lg z-50 w-56 max-h-60 overflow-y-auto")], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (col){
var cb_id = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(popover_id)+"-col-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace(cljs.core.name(col),/[^a-zA-Z0-9_-]+/,"-")));
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),cb_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center space-x-2 p-1.5 rounded cursor-pointer "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),cb_id,new cljs.core.Keyword(null,"type","type",1174270348),"checkbox",new cljs.core.Keyword(null,"class","class",-2030961996),"w-auto",new cljs.core.Keyword(null,"checked","checked",-50955819),(!(cljs.core.contains_QMARK_(hidden_set,col))),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (){
if(cljs.core.contains_QMARK_(hidden_set,col)){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-view-state","bb-web-ds-tools.views.datasets/update-view-state",951614371),id,new cljs.core.Keyword(null,"hidden-columns","hidden-columns",-1045524800),cljs.core.disj.cljs$core$IFn$_invoke$arity$2(hidden_set,col)], null));
} else {
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-view-state","bb-web-ds-tools.views.datasets/update-view-state",951614371),id,new cljs.core.Keyword(null,"hidden-columns","hidden-columns",-1045524800),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(hidden_set,col)], null));
}
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),bb_web_ds_tools.theme.text_primary], null),cljs.core.name(col)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),col], null));
})),columns)], null);
});
/**
 * Renders the dataset importer view.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.datasets.importer_view = (function bb_web_ds_tools$views$datasets$importer_view(){
var state = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","new-dataset-state","bb-web-ds-tools.views.datasets/new-dataset-state",-1723938765)], null));
var default_norm_config = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.events.settings","column-normalizer","bb-web-ds-tools.events.settings/column-normalizer",-462853964)], null));
var vega_list = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","vega-datasets-list","bb-web-ds-tools.views.datasets/vega-datasets-list",-168017942)], null));
var loading_list_QMARK_ = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","loading-vega-list?","bb-web-ds-tools.views.datasets/loading-vega-list?",-2047809625)], null));
var loading_dataset_QMARK_ = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","loading-vega-dataset?","bb-web-ds-tools.views.datasets/loading-vega-dataset?",-35488745)], null));
var selected_vega = reagent.core.atom.cljs$core$IFn$_invoke$arity$1("");
return (function (){
var map__35944 = cljs.core.deref(state);
var map__35944__$1 = cljs.core.__destructure_map(map__35944);
var fmt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35944__$1,new cljs.core.Keyword(null,"format","format",-1306924766));
var name_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35944__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var text = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35944__$1,new cljs.core.Keyword(null,"text","text",-1790561697));
var structure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35944__$1,new cljs.core.Keyword(null,"structure","structure",1563832083));
var override_norm_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35944__$1,new cljs.core.Keyword(null,"override-norm?","override-norm?",-1769899077));
var norm_case = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35944__$1,new cljs.core.Keyword(null,"norm-case","norm-case",165299926));
var norm_output = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35944__$1,new cljs.core.Keyword(null,"norm-output","norm-output",2009733096));
var structure__$1 = (function (){var or__5162__auto__ = structure;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"columnar","columnar",-1122999701);
}
})();
var dataset_name = (function (){var or__5162__auto__ = name_val;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "New Dataset";
}
})();
var norm_config = (cljs.core.truth_(override_norm_QMARK_)?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"case","case",1143702196),(function (){var or__5162__auto__ = norm_case;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"case","case",1143702196).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(default_norm_config));
}
})(),new cljs.core.Keyword(null,"output","output",-1105869043),(function (){var or__5162__auto__ = norm_output;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"output","output",-1105869043).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(default_norm_config));
}
})()], null):cljs.core.deref(default_norm_config));
var set_state = (function (k,v){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-new-dataset-state","bb-web-ds-tools.views.datasets/update-new-dataset-state",-1930125405),k,v], null));
});
var supported_structures = bb_web_ds_tools.domain.formats.supported_structures(fmt);
var struct_labels = bb_web_ds_tools.domain.formats.structure_labels;
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.tool_view.tool_view,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"title","title",636505583),"Create New Dataset",new cljs.core.Keyword(null,"wiki-key","wiki-key",-1495409073),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"actions","actions",-812656882),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center space-x-2"], null),(cljs.core.truth_(cljs.core.deref(loading_list_QMARK_))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),"status",new cljs.core.Keyword(null,"class","class",-2030961996),"inline-flex items-center gap-2 text-sm text-gray-400"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"progress","progress",244323547),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Loading example datasets",new cljs.core.Keyword(null,"class","class",-2030961996),"w-16 h-2"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),"Loading datasets..."], null)], null):new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center space-x-1.5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"datasets-vega-example-select",new cljs.core.Keyword(null,"class","class",-2030961996),"sr-only"], null),"Example Dataset"], null),cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),"datasets-vega-example-select",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Example Dataset",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm border rounded p-1 max-w-[160px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(selected_vega),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__35940_SHARP_){
return cljs.core.reset_BANG_(selected_vega,p1__35940_SHARP_.target.value);
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),""], null),"Select Example Data..."], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (ds){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),ds], null),ds], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),ds], null));
})),cljs.core.deref(vega_list)),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),clojure.string.blank_QMARK_(cljs.core.deref(selected_vega)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
if(clojure.string.blank_QMARK_(cljs.core.deref(selected_vega))){
return null;
} else {
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-dataset","bb-web-ds-tools.views.datasets/fetch-vega-dataset",1814090652),cljs.core.deref(selected_vega)], null));
}
})], null),"Load"], null)], null))], null),cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"role","role",-736691072),"group",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Import format",new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-row space-x-2"], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (f){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"aria-pressed","aria-pressed",-1749058631),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,f),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,f))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):""),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","select-import-format","bb-web-ds-tools.views.datasets/select-import-format",1464693858),f], null));
})], null),bb_web_ds_tools.domain.formats.label(f)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),f], null));
})),bb_web_ds_tools.domain.formats.dataset_import_formats)], null),new cljs.core.Keyword(null,"editor","editor",-989377770),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-col space-y-4 h-full"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"datasets-new-name",new cljs.core.Keyword(null,"class","class",-2030961996),"sr-only"], null),"Dataset Name"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),"datasets-new-name",new cljs.core.Keyword(null,"value","value",305978217),dataset_name,new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"Dataset Name",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__35941_SHARP_){
return set_state(new cljs.core.Keyword(null,"name","name",1843675177),p1__35941_SHARP_.target.value);
})], null)], null)], null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center space-x-4 flex-wrap gap-y-2"], null),cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"role","role",-736691072),"group",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Data structure",new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-row items-baseline space-x-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary))], null),"Structure:"], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (s){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"aria-pressed","aria-pressed",-1749058631),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(structure__$1,s),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(!(cljs.core.contains_QMARK_(supported_structures,s))),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(structure__$1,s))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):(((!(cljs.core.contains_QMARK_(supported_structures,s))))?"hidden":"")),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return set_state(new cljs.core.Keyword(null,"structure","structure",1563832083),s);
})], null),cljs.core.get.cljs$core$IFn$_invoke$arity$2(struct_labels,s)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),s], null));
})),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"columnar","columnar",-1122999701),new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284),new cljs.core.Keyword(null,"row-arrays","row-arrays",1352579974),new cljs.core.Keyword(null,"tree","tree",-196312028),new cljs.core.Keyword(null,"lines","lines",-700165781),new cljs.core.Keyword(null,"raw","raw",1604651272)], null)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,new cljs.core.Keyword(null,"text","text",-1790561697)))?new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs text-gray-400 p-2 bg-black/10 rounded space-y-1"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),"Work directly on text files. Load as 'Lines' (split by newline) or 'Raw' (single text block)."], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono"], null),";; Example: Slurp (simulated via raw text)"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono"], null),"(def content (-> @user/datasets :ds-id :data first :text))"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono"], null),";; Example: Regex Match"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono"], null),"(re-seq #\"[0-9]+\" content)"], null)], null):null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"space-x-2 text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" items-center")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button_info,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return set_state(new cljs.core.Keyword(null,"text","text",-1790561697),bb_web_ds_tools.utils.dataset_processing.example_data.cljs$core$IFn$_invoke$arity$2(fmt,structure__$1));
})], null),"Load Local Example"], null),(cljs.core.truth_(cljs.core.deref(loading_dataset_QMARK_))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),"status",new cljs.core.Keyword(null,"class","class",-2030961996),"inline-flex items-center gap-2 text-xs text-yellow-500"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"progress","progress",244323547),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Fetching example dataset",new cljs.core.Keyword(null,"class","class",-2030961996),"w-16 h-2"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),"Fetching..."], null)], null):null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow"], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center gap-2"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),"CLI: ",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-black/20 p-1 rounded"], null),"bb -m dstools datasets convert"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary_hover)+" text-white px-4"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
var parsed = bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IFn$_invoke$arity$3(fmt,structure__$1,text);
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","add-dataset","bb-web-ds-tools.views.datasets/add-dataset",1462625692),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),dataset_name,new cljs.core.Keyword(null,"data","data",-232669377),parsed,new cljs.core.Keyword(null,"norm-config","norm-config",1030876611),norm_config], null)], null));
})], null),"Create"], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.card,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"p-2 space-y-2"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"datasets-override-norm",new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center space-x-2 mb-2 cursor-pointer"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),"datasets-override-norm",new cljs.core.Keyword(null,"type","type",1174270348),"checkbox",new cljs.core.Keyword(null,"class","class",-2030961996),"w-auto",new cljs.core.Keyword(null,"checked","checked",-50955819),override_norm_QMARK_,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (){
return set_state(new cljs.core.Keyword(null,"override-norm?","override-norm?",-1769899077),cljs.core.not(override_norm_QMARK_));
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-sm font-bold"], null),"Override Column Normalization"], null)], null),(cljs.core.truth_(override_norm_QMARK_)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center space-x-4"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"datasets-norm-case",new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs block mb-1 text-gray-400"], null),"Case"], null),cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),"datasets-norm-case",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm border rounded p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(new cljs.core.Keyword(null,"case","case",1143702196).cljs$core$IFn$_invoke$arity$1(norm_config)),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__35942_SHARP_){
return set_state(new cljs.core.Keyword(null,"norm-case","norm-case",165299926),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(p1__35942_SHARP_.target.value));
})], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (c){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(c)], null),cljs.core.name(c)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),c], null));
})),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"snake_case","snake_case",-83605242),new cljs.core.Keyword(null,"CamelCase","CamelCase",989004190),new cljs.core.Keyword(null,"kebab-case","kebab-case",2130396283)], null))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"datasets-norm-output",new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs block mb-1 text-gray-400"], null),"Output"], null),cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),"datasets-norm-output",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm border rounded p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(new cljs.core.Keyword(null,"output","output",-1105869043).cljs$core$IFn$_invoke$arity$1(norm_config)),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__35943_SHARP_){
return set_state(new cljs.core.Keyword(null,"norm-output","norm-output",2009733096),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(p1__35943_SHARP_.target.value));
})], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (o){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(o)], null),cljs.core.name(o)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),o], null));
})),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"string","string",-1989541586),new cljs.core.Keyword(null,"keyword","keyword",811389747),new cljs.core.Keyword(null,"symbol","symbol",-1038572696)], null))], null)], null):null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-grow "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" rounded overflow-hidden shadow-inner border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.editor.monaco_editor,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"value","value",305978217),text,new cljs.core.Keyword(null,"language","language",-1591107564),bb_web_ds_tools.domain.formats.monaco_language(fmt),new cljs.core.Keyword(null,"on-change","on-change",-732046149),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-new-dataset-state","bb-web-ds-tools.views.datasets/update-new-dataset-state",-1930125405),new cljs.core.Keyword(null,"text","text",-1790561697)], null)], null)], null)], null)], null)], null)], null);
});
});
/**
 * Renders a single data row.
 */
bb_web_ds_tools.views.datasets.data_row = (function bb_web_ds_tools$views$datasets$data_row(id,row,visible_columns){
var row_uuid = new cljs.core.Keyword(null,"_uuid","_uuid",797900280).cljs$core$IFn$_invoke$arity$1(row);
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tr,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),row_uuid,new cljs.core.Keyword(null,"class","class",-2030961996),"[content-visibility:auto] [contain-intrinsic-size:auto_none_auto_32px]"], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (col){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.td,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),col], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(col))+" cell"),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"bg-transparent focus:"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" rounded px-1 border-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1"),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.get.cljs$core$IFn$_invoke$arity$3(row,col,""),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__35945_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-cell","bb-web-ds-tools.views.datasets/update-cell",-1975400601),id,row_uuid,col,p1__35945_SHARP_.target.value], null));
})], null)], null)], null);
})),visible_columns);
});
/**
 * Renders the interactive data table for a dataset.
 * 
 *   Args:
 *  dataset (map): The dataset map containing :data, :columns, etc.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.datasets.data_table = (function bb_web_ds_tools$views$datasets$data_table(dataset){
var save_modal_open_QMARK_ = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(false);
var new_dataset_name = reagent.core.atom.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset))+" (filtered)"));
return (function (dataset__$1){
var map__35950 = dataset__$1;
var map__35950__$1 = cljs.core.__destructure_map(map__35950);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35950__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35950__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35950__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
var view_state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35950__$1,new cljs.core.Keyword(null,"view-state","view-state",-976675614));
var map__35951 = view_state;
var map__35951__$1 = cljs.core.__destructure_map(map__35951);
var page = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35951__$1,new cljs.core.Keyword(null,"page","page",849072397));
var rows_per_page = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35951__$1,new cljs.core.Keyword(null,"rows-per-page","rows-per-page",249655959));
var filters = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35951__$1,new cljs.core.Keyword(null,"filters","filters",974726919));
var hidden_columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35951__$1,new cljs.core.Keyword(null,"hidden-columns","hidden-columns",-1045524800));
var sort_col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35951__$1,new cljs.core.Keyword(null,"sort-col","sort-col",-718754882));
var sort_dir = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35951__$1,new cljs.core.Keyword(null,"sort-dir","sort-dir",35994757));
var map__35952 = (function (){var or__5162__auto__ = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","processed-active-table","bb-web-ds-tools.views.datasets/processed-active-table",-1220112461),id], null)));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.utils.dataset_processing.process_table_data(data,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(view_state,new cljs.core.Keyword(null,"columns","columns",1998437288),columns));
}
})();
var map__35952__$1 = cljs.core.__destructure_map(map__35952);
var page_data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35952__$1,new cljs.core.Keyword(null,"page-data","page-data",1443840710));
var total_rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35952__$1,new cljs.core.Keyword(null,"total-rows","total-rows",1745495528));
var start_idx = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35952__$1,new cljs.core.Keyword(null,"start-idx","start-idx",-1600773745));
var end_idx = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35952__$1,new cljs.core.Keyword(null,"end-idx","end-idx",-85750788));
var visible_columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35952__$1,new cljs.core.Keyword(null,"visible-columns","visible-columns",1134718660));
var filtered_data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35952__$1,new cljs.core.Keyword(null,"filtered-data","filtered-data",732030032));
var caption_id = (""+"datasets-table-caption-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)),/[^a-zA-Z0-9_-]+/,"-")));
var rows_select_id = (""+"datasets-rows-per-page-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)),/[^a-zA-Z0-9_-]+/,"-")));
var save_title_id = "datasets-save-filtered-title";
var sort_announcement = (cljs.core.truth_(sort_col)?(""+"Sorted by "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(sort_col))+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(sort_dir,new cljs.core.Keyword(null,"asc","asc",356854569)))?"ascending":"descending"))):"");
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_col,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-4 p-4"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.datasets_native_dialog,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"open?","open?",1238443125),cljs.core.deref(save_modal_open_QMARK_),new cljs.core.Keyword(null,"title-id","title-id",-1819439594),save_title_id,new cljs.core.Keyword(null,"on-close","on-close",-761178394),(function (){
return cljs.core.reset_BANG_(save_modal_open_QMARK_,false);
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),save_title_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-lg font-bold mb-3 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),"Save Filtered Data"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-4",new cljs.core.Keyword(null,"on-submit","on-submit",1227871159),(function (e){
e.preventDefault();

re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","add-dataset","bb-web-ds-tools.views.datasets/add-dataset",1462625692),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.deref(new_dataset_name),new cljs.core.Keyword(null,"data","data",-232669377),filtered_data], null)], null));

return cljs.core.reset_BANG_(save_modal_open_QMARK_,false);
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"datasets-save-filtered-name",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"block text-sm font-medium mb-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),"New Dataset Name"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),"datasets-save-filtered-name",new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(new_dataset_name),new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__35946_SHARP_){
return cljs.core.reset_BANG_(new_dataset_name,p1__35946_SHARP_.target.value);
}),new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),(function (p1__35947_SHARP_){
if(((cljs.core.not(p1__35947_SHARP_.isComposing)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("Escape",p1__35947_SHARP_.key)))){
return cljs.core.reset_BANG_(save_modal_open_QMARK_,false);
} else {
return null;
}
})], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"justify-end space-x-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.reset_BANG_(save_modal_open_QMARK_,false);
})], null),"Cancel"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"submit",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892)], null),"Save"], null)], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),"status",new cljs.core.Keyword(null,"class","class",-2030961996),"sr-only"], null),sort_announcement], null),new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-wrap gap-4 items-end "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar)+" p-2 rounded shadow-sm")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),rows_select_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"block text-sm font-medium "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" mb-2")], null),"Rows"], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.select,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),rows_select_id,new cljs.core.Keyword(null,"class","class",-2030961996),"py-1",new cljs.core.Keyword(null,"value","value",305978217),rows_per_page,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__35948_SHARP_){
var temp__5825__auto__ = cljs.core.parse_long(p1__35948_SHARP_.target.value);
if(cljs.core.truth_(temp__5825__auto__)){
var n = temp__5825__auto__;
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-view-state","bb-web-ds-tools.views.datasets/update-view-state",951614371),id,new cljs.core.Keyword(null,"rows-per-page","rows-per-page",249655959),n], null));
} else {
return null;
}
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),(5)], null),"5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),(10)], null),"10"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),(25)], null),"25"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),(50)], null),"50"], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"block text-sm font-medium "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" mb-2")], null),"Columns"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.column_toggle_dropdown,id,columns,hidden_columns], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core.seq(filters))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):"opacity-50 cursor-not-allowed"),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core.empty_QMARK_(filters),new cljs.core.Keyword(null,"title","title",636505583),"Save current filtered results as a new dataset",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
cljs.core.reset_BANG_(new_dataset_name,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset__$1))+" (filtered)"));

return cljs.core.reset_BANG_(save_modal_open_QMARK_,true);
})], null),"Save Filtered"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((((total_rows > (0)))?(start_idx + (1)):(0)))+"-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(end_idx)+" of "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(total_rows))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-x-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-view-state","bb-web-ds-tools.views.datasets/update-view-state",951614371),id,new cljs.core.Keyword(null,"page","page",849072397),(page - (1))], null));
}),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(page === (0))], null),"Prev"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-view-state","bb-web-ds-tools.views.datasets/update-view-state",951614371),id,new cljs.core.Keyword(null,"page","page",849072397),(page + (1))], null));
}),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(end_idx >= total_rows)], null),"Next"], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"tab-index","tab-index",895755393),(0),new cljs.core.Keyword(null,"role","role",-736691072),"region",new cljs.core.Keyword(null,"aria-labelledby","aria-labelledby",1817118667),caption_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"overflow-auto "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_table_body)+" rounded shadow-md border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.table,cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"caption","caption",-855383902),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),caption_id,new cljs.core.Keyword(null,"class","class",-2030961996),"sr-only"], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset__$1))+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(total_rows)+" rows)")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.thead,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"sticky top-0 z-10 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_table_head))], null),cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tr,cljs.core.PersistentArrayMap.EMPTY], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (col){
var sorted_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(sort_col,col);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.th,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"key","key",-1516042587),col,new cljs.core.Keyword(null,"scope","scope",-439358418),"col",new cljs.core.Keyword(null,"aria-sort","aria-sort",1212555796),((sorted_QMARK_)?((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(sort_dir,new cljs.core.Keyword(null,"asc","asc",356854569)))?"ascending":"descending"):null),new cljs.core.Keyword(null,"class","class",-2030961996),bb_web_ds_tools.theme.bg_item_hover], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-description","aria-description",582390895),"Sortable",new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center space-x-1 w-full text-left min-h-6 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","toggle-sort","bb-web-ds-tools.views.datasets/toggle-sort",-1133753569),id,col], null));
})], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),cljs.core.name(col)], null),((sorted_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true",new cljs.core.Keyword(null,"class","class",-2030961996),"text-[10px] transform translate-y-px"], null),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(sort_dir,new cljs.core.Keyword(null,"asc","asc",356854569)))?"\u25B2":"\u25BC")], null):null)], null)], null);
})),visible_columns)], null),cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tbody,cljs.core.PersistentArrayMap.EMPTY,cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tr,cljs.core.PersistentArrayMap.EMPTY], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (col){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.td,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),(""+"filter-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(col)),new cljs.core.Keyword(null,"class","class",-2030961996),"px-3 py-1.5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"search","search",1564939822),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+"Filter "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(col)))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-sm",new cljs.core.Keyword(null,"type","type",1174270348),"search",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+"Filter "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(col))),new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),(""+"Filter "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(col))+" (expr)"),new cljs.core.Keyword(null,"title","title",636505583),"Enter a value or a Clojure expression (e.g. #(> % 10))",new cljs.core.Keyword(null,"value","value",305978217),cljs.core.get.cljs$core$IFn$_invoke$arity$3(filters,col,""),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__35949_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-filter","bb-web-ds-tools.views.datasets/set-filter",-1187705346),id,col,p1__35949_SHARP_.target.value], null));
})], null)], null)], null)], null);
})),visible_columns)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (row){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.data_row,id,row,visible_columns], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"_uuid","_uuid",797900280).cljs$core$IFn$_invoke$arity$1(row)], null));
})),page_data)], null)], null)], null);
});
});
/**
 * Renders the export/download view for a dataset.
 */
bb_web_ds_tools.views.datasets.dataset_export_view = (function bb_web_ds_tools$views$datasets$dataset_export_view(dataset){
var export_state = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fmt","fmt",332300772),new cljs.core.Keyword(null,"csv","csv",-1164440893),new cljs.core.Keyword(null,"struct","struct",-1314558596),new cljs.core.Keyword(null,"columnar","columnar",-1122999701)], null));
return (function (dataset__$1){
var map__35953 = cljs.core.deref(export_state);
var map__35953__$1 = cljs.core.__destructure_map(map__35953);
var fmt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35953__$1,new cljs.core.Keyword(null,"fmt","fmt",332300772));
var struct = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35953__$1,new cljs.core.Keyword(null,"struct","struct",-1314558596));
var supported_structures = bb_web_ds_tools.domain.formats.supported_structures(fmt);
var preview = (function (){var or__5162__auto__ = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-export-text","bb-web-ds-tools.views.datasets/active-export-text",890478992),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(dataset__$1),fmt,struct], null)));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
try{return bb_web_ds_tools.utils.dataset_processing.convert_data(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(dataset__$1),fmt,struct);
}catch (e35954){var e = e35954;
return (""+"Error: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e));
}}
})();
var filename = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset__$1))+"."+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.domain.formats.formats,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [fmt,new cljs.core.Keyword("format","default-ext","format/default-ext",1648452777)], null),cljs.core.name(fmt))));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.tool_view.tool_view,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),"Export / Download",new cljs.core.Keyword(null,"wiki-key","wiki-key",-1495409073),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"editor","editor",-989377770),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-col space-y-4 h-full"], null),cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"role","role",-736691072),"group",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Export format",new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-row space-x-2"], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (f){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"aria-pressed","aria-pressed",-1749058631),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,f),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,f))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):""),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.reset_BANG_(export_state,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fmt","fmt",332300772),f,new cljs.core.Keyword(null,"struct","struct",-1314558596),bb_web_ds_tools.domain.formats.default_structure(f)], null));
})], null),bb_web_ds_tools.domain.formats.label(f)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),f], null));
})),bb_web_ds_tools.domain.formats.dataset_export_formats),cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"role","role",-736691072),"group",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Export structure",new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-row items-baseline space-x-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary))], null),"Structure:"], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (s){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"aria-pressed","aria-pressed",-1749058631),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(struct,s),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(!(cljs.core.contains_QMARK_(supported_structures,s))),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(struct,s))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):(((!(cljs.core.contains_QMARK_(supported_structures,s))))?"hidden":"")),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(export_state,cljs.core.assoc,new cljs.core.Keyword(null,"struct","struct",-1314558596),s);
})], null),cljs.core.get.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.domain.formats.structure_labels,s,cljs.core.name(s))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),s], null));
})),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"columnar","columnar",-1122999701),new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284),new cljs.core.Keyword(null,"row-arrays","row-arrays",1352579974),new cljs.core.Keyword(null,"tree","tree",-196312028)], null)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"justify-between items-center"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-sm text-gray-500"], null),(""+"Preview ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(filename)+")")], null),(function (){var export_ext = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.domain.formats.formats,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [fmt,new cljs.core.Keyword("format","default-ext","format/default-ext",1648452777)], null),cljs.core.name(fmt));
var clean_stem = clojure.string.replace((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset__$1);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "dataset";
}
})(),/\.[^.\/]+$/,"");
var vfs_out_path = (cljs.core.truth_((function (){var and__5160__auto__ = new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(dataset__$1);
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(dataset__$1)));
} else {
return and__5160__auto__;
}
})())?new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(dataset__$1):(""+"/data/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.sanitize_table_name(clean_stem))+"."+cljs.core.str.cljs$core$IFn$_invoke$arity$1(export_ext)));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"title","title",636505583),(""+"Save export to VFS: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(vfs_out_path)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-dataset-to-vfs","bb-web-ds-tools.views.datasets/save-dataset-to-vfs",35864005),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(dataset__$1),vfs_out_path,preview], null));
})], null),"Save to VFS"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return bb_web_ds_tools.utils.io.download_file(preview,filename,bb_web_ds_tools.domain.formats.mime_type(fmt));
})], null),"Download"], null)], null);
})()], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-grow "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" rounded overflow-hidden shadow-inner border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.editor.monaco_editor,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"value","value",305978217),preview,new cljs.core.Keyword(null,"language","language",-1591107564),bb_web_ds_tools.domain.formats.monaco_language(fmt),new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"readOnly","readOnly",-1749118317),true], null)], null)], null)], null)], null)], null)], null);
});
});
bb_web_ds_tools.views.datasets.format_sql_cell = (function bb_web_ds_tools$views$datasets$format_sql_cell(v){
if((v == null)){
return "null";
} else {
if(((cljs.core.map_QMARK_(v)) || (cljs.core.vector_QMARK_(v)))){
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([v], 0));
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v));

}
}
});
/**
 * Renders the DuckDB-WASM SQL query, CSV streaming import, and SUMMARIZE panel.
 */
bb_web_ds_tools.views.datasets.duckdb_sql_view = (function bb_web_ds_tools$views$datasets$duckdb_sql_view(dataset){
var duck_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-state","bb-web-ds-tools.views.datasets/duckdb-state",-1824380614)], null));
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"duckdb-sql-view",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (this$){
var vec__35955 = reagent.core.argv(this$);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35955,(0),null);
var ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35955,(1),null);
var map__35958 = cljs.core.deref(duck_sub);
var map__35958__$1 = cljs.core.__destructure_map(map__35958);
var sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35958__$1,new cljs.core.Keyword(null,"sql","sql",1251448786));
var sql_vfs_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35958__$1,new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627));
if(cljs.core.truth_((function (){var and__5160__auto__ = clojure.string.blank_QMARK_(sql);
if(and__5160__auto__){
var and__5160__auto____$1 = (sql_vfs_path == null);
if(and__5160__auto____$1){
return new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds);
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())){
var tname = bb_web_ds_tools.runtime.duckdb.sanitize_table_name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds));
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-set-sql","bb-web-ds-tools.views.datasets/duckdb-set-sql",1917914820),(""+"SELECT * FROM "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.quote_ident(tname))+" LIMIT 25")], null));
} else {
return null;
}
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (dataset__$1){
var map__35959 = cljs.core.deref(duck_sub);
var map__35959__$1 = cljs.core.__destructure_map(map__35959);
var status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35959__$1,new cljs.core.Keyword(null,"status","status",-1997798413));
var table_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35959__$1,new cljs.core.Keyword(null,"table-name","table-name",-2117866341));
var sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35959__$1,new cljs.core.Keyword(null,"sql","sql",1251448786));
var sql_vfs_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35959__$1,new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627));
var result = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35959__$1,new cljs.core.Keyword(null,"result","result",1415092211));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35959__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35959__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var tables = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35959__$1,new cljs.core.Keyword(null,"tables","tables",1334623052));
var ds_table = bb_web_ds_tools.runtime.duckdb.sanitize_table_name((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset__$1);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "dataset";
}
})());
var active_tbl = (function (){var or__5162__auto__ = table_name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return ds_table;
}
})();
var target_sql_path = (function (){var or__5162__auto__ = sql_vfs_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (""+"/queries/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_((function (){var and__5160__auto__ = active_tbl;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(active_tbl,"dataset");
} else {
return and__5160__auto__;
}
})())?active_tbl:"query"))+".sql");
}
})();
var status_cls = (function (){var G__35960 = status;
var G__35960__$1 = (((G__35960 instanceof cljs.core.Keyword))?G__35960.fqn:null);
switch (G__35960__$1) {
case "ready":
return "bg-green-900/50 text-green-300 border-green-700/60";

break;
case "initializing":
return "bg-yellow-900/50 text-yellow-300 border-yellow-700/60";

break;
case "error":
return "bg-red-900/50 text-red-300 border-red-700/60";

break;
default:
return "bg-black/30 text-gray-300 border-gray-700";

}
})();
var status_lbl = (function (){var G__35961 = status;
var G__35961__$1 = (((G__35961 instanceof cljs.core.Keyword))?G__35961.fqn:null);
switch (G__35961__$1) {
case "ready":
return "DuckDB Ready";

break;
case "initializing":
return "Loading WASM...";

break;
case "error":
return "DuckDB Error";

break;
default:
return "DuckDB Idle";

}
})();
var cols = new cljs.core.Keyword(null,"columns","columns",1998437288).cljs$core$IFn$_invoke$arity$1(result);
var col_names = (function (){var or__5162__auto__ = cljs.core.seq(new cljs.core.Keyword(null,"column-names","column-names",1982574647).cljs$core$IFn$_invoke$arity$1(result));
if(or__5162__auto__){
return or__5162__auto__;
} else {
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.name,cols);
}
})();
var rows = new cljs.core.Keyword(null,"rows","rows",850049680).cljs$core$IFn$_invoke$arity$1(result);
var max_preview = (200);
var caption_id = "datasets-duckdb-result-caption";
return new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_col,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-3 p-4 flex-grow overflow-hidden"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-wrap gap-2 items-center justify-between "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar)+" p-2 rounded shadow-sm")], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-wrap items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs px-2 py-0.5 rounded border font-medium "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(status_cls))], null),status_lbl], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-mono px-2 py-0.5 rounded bg-black/20 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),(""+"table: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(active_tbl))], null),(cljs.core.truth_(sql_vfs_path)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-mono px-2 py-0.5 rounded bg-black/20 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)),new cljs.core.Keyword(null,"title","title",636505583),"Synced VFS SQL file"], null),sql_vfs_path], null):null),(cljs.core.truth_((function (){var or__5162__auto__ = loading_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(status,new cljs.core.Keyword(null,"initializing","initializing",1479340450));
}
})())?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),"status",new cljs.core.Keyword(null,"class","class",-2030961996),"inline-flex items-center gap-2 text-xs text-yellow-400"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"progress","progress",244323547),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(status,new cljs.core.Keyword(null,"initializing","initializing",1479340450)))?"Loading DuckDB-WASM":"Running DuckDB SQL query"),new cljs.core.Keyword(null,"class","class",-2030961996),"w-16 h-2"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(status,new cljs.core.Keyword(null,"initializing","initializing",1479340450)))?"Loading WASM...":"Running...")], null)], null):null)], null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-wrap items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),loading_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-sync-active","bb-web-ds-tools.views.datasets/duckdb-sync-active",-267872903)], null));
})], null),"Sync Table"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs px-2 py-1 rounded cursor-pointer transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_xs)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_xs_hover)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button))], null),"Load CSV to DuckDB",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"file",new cljs.core.Keyword(null,"accept","accept",1874130431),".csv,.tsv,text/csv",new cljs.core.Keyword(null,"class","class",-2030961996),"sr-only",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
var target = e.target;
var files = target.files;
var file = (cljs.core.truth_((function (){var and__5160__auto__ = files;
if(cljs.core.truth_(and__5160__auto__)){
return (files.length > (0));
} else {
return and__5160__auto__;
}
})())?(files[(0)]):null);
if(cljs.core.truth_(file)){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-import-csv-file","bb-web-ds-tools.views.datasets/duckdb-import-csv-file",-1130916892),file], null));
} else {
}

return (target.value = "");
})], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),loading_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-summarize","bb-web-ds-tools.views.datasets/duckdb-summarize",-1651013438)], null));
})], null),"SUMMARIZE (WASM)"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"title","title",636505583),(""+"Save SQL to VFS: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(target_sql_path)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-sql-to-vfs","bb-web-ds-tools.views.datasets/save-sql-to-vfs",2120323234),target_sql_path], null));
})], null),"Save SQL \u2192 VFS"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),loading_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-run-query","bb-web-ds-tools.views.datasets/duckdb-run-query",-859815014)], null));
})], null),"Run SQL"], null)], null)], null),((cljs.core.seq(tables))?cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-wrap items-center gap-1.5 text-xs"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),bb_web_ds_tools.theme.text_muted], null),"Registered:"], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__35962){
var vec__35963 = p__35962;
var tname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35963,(0),null);
var info = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35963,(1),null);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-2 py-0.5 rounded font-mono border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" hover:opacity-90"),new cljs.core.Keyword(null,"title","title",636505583),"Load SELECT preview for this table",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-set-sql","bb-web-ds-tools.views.datasets/duckdb-set-sql",1917914820),(""+"SELECT * FROM "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.quote_ident(tname))+" LIMIT 25")], null));
})], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tname)+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"row-count","row-count",1060167988).cljs$core$IFn$_invoke$arity$2(info,(0)))+")")], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),tname], null));
})),tables):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"h-44 shrink-0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" rounded overflow-hidden border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default))], null),cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.editor.monaco_editor,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"value","value",305978217),(function (){var or__5162__auto__ = sql;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"language","language",-1591107564),"sql",new cljs.core.Keyword(null,"on-change","on-change",-732046149),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-set-sql","bb-web-ds-tools.views.datasets/duckdb-set-sql",1917914820)], null)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),(function (){var or__5162__auto__ = sql_vfs_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "sql";
}
})()], null))], null),(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),"alert",new cljs.core.Keyword(null,"class","class",-2030961996),"p-2.5 rounded border border-red-500/60 bg-red-950/40 text-red-200 text-xs font-mono whitespace-pre-wrap"], null),error], null):null),(cljs.core.truth_(result)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_col,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2 flex-grow overflow-hidden"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center justify-between flex-wrap gap-2"], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center gap-3 text-xs"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"font-medium "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"row-count","row-count",1060167988).cljs$core$IFn$_invoke$arity$2(result,cljs.core.count(rows)))+" rows")], null),((typeof new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978).cljs$core$IFn$_invoke$arity$1(result) === 'number')?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-2 py-0.5 rounded bg-black/20 font-mono "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978).cljs$core$IFn$_invoke$arity$1(result).toFixed((2)))+" ms")], null):null),(((cljs.core.count(rows) > max_preview))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),bb_web_ds_tools.theme.text_muted], null),(""+"(showing first "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(max_preview)+" rows)")], null):null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-save-result-as-dataset","bb-web-ds-tools.views.datasets/duckdb-save-result-as-dataset",646323168)], null));
})], null),"Save Result as Dataset"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-send-to-portal","bb-web-ds-tools.views.datasets/duckdb-send-to-portal",142772923)], null));
})], null),"Send to Portal"], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"tab-index","tab-index",895755393),(0),new cljs.core.Keyword(null,"role","role",-736691072),"region",new cljs.core.Keyword(null,"aria-labelledby","aria-labelledby",1817118667),caption_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-grow overflow-auto "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_table_body)+" rounded shadow-md border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.table,cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"caption","caption",-855383902),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),caption_id,new cljs.core.Keyword(null,"class","class",-2030961996),"sr-only"], null),(""+"DuckDB SQL results for "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(active_tbl)+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"row-count","row-count",1060167988).cljs$core$IFn$_invoke$arity$2(result,cljs.core.count(rows)))+" rows)")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.thead,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"sticky top-0 z-10 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_table_head))], null),cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tr,cljs.core.PersistentArrayMap.EMPTY], null),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$1((function (idx,cname){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.th,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"scope","scope",-439358418),"col"], null),cname], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null));
})),col_names)], null),cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tbody,cljs.core.PersistentArrayMap.EMPTY], null),cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.take.cljs$core$IFn$_invoke$arity$1(max_preview),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$1((function (ridx,row){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tr,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"[content-visibility:auto] [contain-intrinsic-size:auto_none_auto_32px]"], null)], null),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$1((function (cidx,col){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.td,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono text-xs"], null),bb_web_ds_tools.views.datasets.format_sql_cell(cljs.core.get.cljs$core$IFn$_invoke$arity$2(row,col))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cidx], null));
})),cols);
}))),rows)], null)], null)], null):null)], null);
})], null));
});
/**
 * Renders the main view for a single dataset (table or portal).
 * 
 *   Args:
 *  dataset (map): The dataset map.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.datasets.dataset_view = (function bb_web_ds_tools$views$datasets$dataset_view(dataset){
var view_tab_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","view-tab","bb-web-ds-tools.views.datasets/view-tab",-1909325025)], null));
var confirm_delete_QMARK_ = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(false);
return (function (dataset__$1){
var active_sub_tab = cljs.core.deref(view_tab_sub);
var view_mode = (function (){var or__5162__auto__ = active_sub_tab;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(dataset__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"view-state","view-state",-976675614),new cljs.core.Keyword(null,"mode","mode",654403691)], null),new cljs.core.Keyword(null,"table","table",-564943036));
}
})();
var switch_mode_BANG_ = (function (mode){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-view-tab","bb-web-ds-tools.views.datasets/set-view-tab",-1131698103),null], null));

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-view-state","bb-web-ds-tools.views.datasets/update-view-state",951614371),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(dataset__$1),new cljs.core.Keyword(null,"mode","mode",654403691),mode], null));
});
var del_title_id = "datasets-view-delete-title";
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_col,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"h-full min-h-0 overflow-hidden"], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.datasets_native_dialog,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"open?","open?",1238443125),cljs.core.deref(confirm_delete_QMARK_),new cljs.core.Keyword(null,"title-id","title-id",-1819439594),del_title_id,new cljs.core.Keyword(null,"on-close","on-close",-761178394),(function (){
return cljs.core.reset_BANG_(confirm_delete_QMARK_,false);
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),del_title_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-lg font-bold mb-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),"Delete Dataset"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm mb-4 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),(""+"Delete dataset '"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset__$1))+"'? This cannot be undone.")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"method","method",55703592),"dialog",new cljs.core.Keyword(null,"class","class",-2030961996),"flex justify-end gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.reset_BANG_(confirm_delete_QMARK_,false);
})], null),"Cancel"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"danger","danger",-624338030),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","remove-dataset-item","bb-web-ds-tools.views.datasets/remove-dataset-item",1377351166),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(dataset__$1)], null));

return cljs.core.reset_BANG_(confirm_delete_QMARK_,false);
})], null),"Delete"], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"justify-between "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar)+" p-2 rounded shadow-sm m-4 mt-3 mb-0 shrink-0")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-baseline space-x-4"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Dataset name",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-2xl font-bold bg-transparent "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)+" border-b border-transparent "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_focus_accent)+" focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded"),new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset__$1),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__35966_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-dataset-name","bb-web-ds-tools.views.datasets/update-dataset-name",798576715),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(dataset__$1),p1__35966_SHARP_.target.value], null));
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" text-sm")], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(dataset__$1)))+" rows")], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-x-2 items-center"], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"role","role",-736691072),"group",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Dataset view mode",new cljs.core.Keyword(null,"class","class",-2030961996),"flex rounded bg-black/20 p-1 space-x-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"aria-pressed","aria-pressed",-1749058631),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(view_mode,new cljs.core.Keyword(null,"table","table",-564943036)),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(view_mode,new cljs.core.Keyword(null,"table","table",-564943036)))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):"opacity-50 hover:opacity-100"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return switch_mode_BANG_(new cljs.core.Keyword(null,"table","table",-564943036));
})], null),"Table"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"aria-pressed","aria-pressed",-1749058631),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(view_mode,new cljs.core.Keyword(null,"portal","portal",2002989957)),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(view_mode,new cljs.core.Keyword(null,"portal","portal",2002989957)))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):"opacity-50 hover:opacity-100"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return switch_mode_BANG_(new cljs.core.Keyword(null,"portal","portal",2002989957));
})], null),"Portal"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"aria-pressed","aria-pressed",-1749058631),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(view_mode,new cljs.core.Keyword(null,"export","export",214356590)),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(view_mode,new cljs.core.Keyword(null,"export","export",214356590)))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):"opacity-50 hover:opacity-100"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return switch_mode_BANG_(new cljs.core.Keyword(null,"export","export",214356590));
})], null),"Export"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"aria-pressed","aria-pressed",-1749058631),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(view_mode,new cljs.core.Keyword(null,"sql","sql",1251448786)),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(view_mode,new cljs.core.Keyword(null,"sql","sql",1251448786)))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):"opacity-50 hover:opacity-100"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return switch_mode_BANG_(new cljs.core.Keyword(null,"sql","sql",1251448786));
})], null),"SQL (WASM)"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+"Delete dataset "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset__$1))),new cljs.core.Keyword(null,"title","title",636505583),(""+"Delete dataset "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset__$1))),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"min-w-6 min-h-6 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_danger)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_danger_hover)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button_primary)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.reset_BANG_(confirm_delete_QMARK_,true);
})], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.dustbin_icon,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-5 h-5",new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null)], null)], null)], null)], null),(function (){var G__35967 = view_mode;
var G__35967__$1 = (((G__35967 instanceof cljs.core.Keyword))?G__35967.fqn:null);
switch (G__35967__$1) {
case "portal":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-h-0 overflow-hidden"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.portal.portal_panel,dataset__$1], null)], null);

break;
case "export":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-h-0 overflow-auto"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.dataset_export_view,dataset__$1], null)], null);

break;
case "sql":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-h-0 flex flex-col overflow-hidden"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.duckdb_sql_view,dataset__$1], null)], null);

break;
default:
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-h-0 overflow-auto"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.data_table,dataset__$1], null)], null);

}
})()], null);
});
});
/**
 * Renders a single dataset item in the sidebar list.
 * 
 *   Args:
 *  id (string): The dataset ID.
 *  ds (map): The dataset map.
 *  active-id (string): The currently active dataset ID.
 *  on-request-delete (fn, optional): Callback invoked with [id ds] to confirm delete.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.datasets.dataset_list_item = (function bb_web_ds_tools$views$datasets$dataset_list_item(var_args){
var args__5903__auto__ = [];
var len__5897__auto___36161 = arguments.length;
var i__5898__auto___36162 = (0);
while(true){
if((i__5898__auto___36162 < len__5897__auto___36161)){
args__5903__auto__.push((arguments[i__5898__auto___36162]));

var G__36163 = (i__5898__auto___36162 + (1));
i__5898__auto___36162 = G__36163;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return bb_web_ds_tools.views.datasets.dataset_list_item.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(bb_web_ds_tools.views.datasets.dataset_list_item.cljs$core$IFn$_invoke$arity$variadic = (function (id,ds,active_id,p__35973){
var vec__35974 = p__35973;
var on_request_delete = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35974,(0),null);
var editing_QMARK_ = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(false);
var temp_name = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds));
return (function() { 
var G__36164__delegate = function (id__$1,ds__$1,active_id__$1,p__35977){
var vec__35978 = p__35977;
var on_request_delete__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35978,(0),null);
var active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(id__$1,active_id__$1);
if(cljs.core.truth_(cljs.core.deref(editing_QMARK_))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-2 rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_focus))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center space-x-2",new cljs.core.Keyword(null,"on-submit","on-submit",1227871159),(function (e){
e.preventDefault();

re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-dataset-name","bb-web-ds-tools.views.datasets/update-dataset-name",798576715),id__$1,cljs.core.deref(temp_name)], null));

return cljs.core.reset_BANG_(editing_QMARK_,false);
})], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow h-6 text-sm py-0",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+"Rename dataset "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds__$1))),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(temp_name),new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__35968_SHARP_){
return cljs.core.reset_BANG_(temp_name,p1__35968_SHARP_.target.value);
}),new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),(function (e){
if(cljs.core.truth_(e.isComposing)){
return null;
} else {
var G__35981 = e.key;
switch (G__35981) {
case "Escape":
cljs.core.reset_BANG_(temp_name,new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds__$1));

return cljs.core.reset_BANG_(editing_QMARK_,false);

break;
default:
return null;

}
}
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"submit",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341)], null),"Save"], null)], null)], null);
} else {
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"group flex items-center justify-between rounded transition-colors text-xs font-medium "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((active_QMARK_)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)+" shadow-sm"):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover)))))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-current","aria-current",1889851611),((active_QMARK_)?"true":null),new cljs.core.Keyword(null,"title","title",636505583),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(ds__$1);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds__$1);
}
})(),new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1.5 min-w-0 flex-grow text-left py-2 px-2.5 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","select-dataset-item","bb-web-ds-tools.views.datasets/select-dataset-item",-522171942),id__$1], null));
})], null),(cljs.core.truth_(new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(ds__$1))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[10px] shrink-0 opacity-75 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)),new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null),"\uD83D\uDCC4"], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"truncate"], null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds__$1)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center space-x-1 pr-1.5 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 touch-visible transition-opacity shrink-0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((active_QMARK_)?"opacity-100":null)))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-1 min-w-6 min-h-6 flex items-center justify-center rounded hover:"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)+" text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"),new cljs.core.Keyword(null,"title","title",636505583),(""+"Rename dataset "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds__$1))),new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+"Rename dataset "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds__$1))),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (_){
cljs.core.reset_BANG_(temp_name,new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds__$1));

return cljs.core.reset_BANG_(editing_QMARK_,true);
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null),"\u270E"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-1 min-w-6 min-h-6 flex items-center justify-center rounded hover:"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_danger_hover)+" hover:text-white text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"),new cljs.core.Keyword(null,"title","title",636505583),(""+"Delete dataset "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds__$1))),new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+"Delete dataset "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds__$1))),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (_){
if(cljs.core.truth_(on_request_delete__$1)){
return (on_request_delete__$1.cljs$core$IFn$_invoke$arity$2 ? on_request_delete__$1.cljs$core$IFn$_invoke$arity$2(id__$1,ds__$1) : on_request_delete__$1.call(null,id__$1,ds__$1));
} else {
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","remove-dataset-item","bb-web-ds-tools.views.datasets/remove-dataset-item",1377351166),id__$1], null));
}
})], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.dustbin_icon,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null)], null)], null)], null)], null);
}
};
var G__36164 = function (id__$1,ds__$1,active_id__$1,var_args){
var p__35977 = null;
if (arguments.length > 3) {
var G__36169__i = 0, G__36169__a = new Array(arguments.length -  3);
while (G__36169__i < G__36169__a.length) {G__36169__a[G__36169__i] = arguments[G__36169__i + 3]; ++G__36169__i;}
  p__35977 = new cljs.core.IndexedSeq(G__36169__a,0,null);
} 
return G__36164__delegate.call(this,id__$1,ds__$1,active_id__$1,p__35977);};
G__36164.cljs$lang$maxFixedArity = 3;
G__36164.cljs$lang$applyTo = (function (arglist__36170){
var id__$1 = cljs.core.first(arglist__36170);
arglist__36170 = cljs.core.next(arglist__36170);
var ds__$1 = cljs.core.first(arglist__36170);
arglist__36170 = cljs.core.next(arglist__36170);
var active_id__$1 = cljs.core.first(arglist__36170);
var p__35977 = cljs.core.rest(arglist__36170);
return G__36164__delegate(id__$1,ds__$1,active_id__$1,p__35977);
});
G__36164.cljs$core$IFn$_invoke$arity$variadic = G__36164__delegate;
return G__36164;
})()
;
}));

(bb_web_ds_tools.views.datasets.dataset_list_item.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(bb_web_ds_tools.views.datasets.dataset_list_item.cljs$lang$applyTo = (function (seq35969){
var G__35970 = cljs.core.first(seq35969);
var seq35969__$1 = cljs.core.next(seq35969);
var G__35971 = cljs.core.first(seq35969__$1);
var seq35969__$2 = cljs.core.next(seq35969__$1);
var G__35972 = cljs.core.first(seq35969__$2);
var seq35969__$3 = cljs.core.next(seq35969__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__35970,G__35971,G__35972,seq35969__$3);
}));

/**
 * Renders the loaded datasets section embedded inside `workspace-explorer`.
 */
bb_web_ds_tools.views.datasets.dataset_list_section = (function bb_web_ds_tools$views$datasets$dataset_list_section(){
var state_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","dataset-list-state","bb-web-ds-tools.views.datasets/dataset-list-state",381011768)], null));
var delete_target = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
return (function (){
var map__35984 = cljs.core.deref(state_sub);
var map__35984__$1 = cljs.core.__destructure_map(map__35984);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35984__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var active_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35984__$1,new cljs.core.Keyword(null,"active-id","active-id",-59238656));
var vec__35985 = cljs.core.deref(delete_target);
var del_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35985,(0),null);
var del_ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35985,(1),null);
var del_title_id = "datasets-section-delete-title";
return new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-full border-t "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_sidebar)+" flex flex-col p-2.5 gap-2")], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.datasets_native_dialog,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"open?","open?",1238443125),(!((cljs.core.deref(delete_target) == null))),new cljs.core.Keyword(null,"title-id","title-id",-1819439594),del_title_id,new cljs.core.Keyword(null,"on-close","on-close",-761178394),(function (){
return cljs.core.reset_BANG_(delete_target,null);
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),del_title_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-lg font-bold mb-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),"Delete Dataset"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm mb-4 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),(""+"Delete dataset '"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(del_ds))+"'?")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"method","method",55703592),"dialog",new cljs.core.Keyword(null,"class","class",-2030961996),"flex justify-end gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.reset_BANG_(delete_target,null);
})], null),"Cancel"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"danger","danger",-624338030),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
if(cljs.core.truth_(del_id)){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","remove-dataset-item","bb-web-ds-tools.views.datasets/remove-dataset-item",1377351166),del_id], null));
} else {
}

return cljs.core.reset_BANG_(delete_target,null);
})], null),"Delete"], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center justify-between"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] font-bold uppercase tracking-wider "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),"Datasets"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.help_button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),bb_web_ds_tools.components.navigation.get_wiki_url(new cljs.core.Keyword(null,"datasets","datasets",1896364419)),new cljs.core.Keyword(null,"title","title",636505583),"Help: Datasets",new cljs.core.Keyword(null,"class","class",-2030961996),"!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100"], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"gap-1.5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)),new cljs.core.Keyword(null,"title","title",636505583),"Save all datasets to browser storage",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-datasets","bb-web-ds-tools.views.datasets/save-datasets",1450836566)], null));
})], null),"Save All"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)),new cljs.core.Keyword(null,"title","title",636505583),"Load datasets from browser storage",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","load-datasets","bb-web-ds-tools.views.datasets/load-datasets",-220895474)], null));
})], null),"Load All"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-full "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)+" justify-center"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","activate-new-dataset","bb-web-ds-tools.views.datasets/activate-new-dataset",-192561255)], null));
})], null),"+ New Dataset"], null),((cljs.core.seq(items))?cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ul","ul",-1349521403),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1"], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__35988){
var vec__35989 = p__35988;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35989,(0),null);
var ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35989,(1),null);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.dataset_list_item,id,ds,active_id,(function (p1__35982_SHARP_,p2__35983_SHARP_){
return cljs.core.reset_BANG_(delete_target,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__35982_SHARP_,p2__35983_SHARP_], null));
})], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null));
})),items):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted)+" italic px-1 py-1")], null),"No datasets"], null))], null);
});
});
/**
 * Renders the sidebar list of datasets.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.datasets.dataset_list = (function bb_web_ds_tools$views$datasets$dataset_list(){
var state_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","dataset-list-state","bb-web-ds-tools.views.datasets/dataset-list-state",381011768)], null));
var delete_target = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
return (function (){
var map__35994 = cljs.core.deref(state_sub);
var map__35994__$1 = cljs.core.__destructure_map(map__35994);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35994__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var active_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35994__$1,new cljs.core.Keyword(null,"active-id","active-id",-59238656));
var vec__35995 = cljs.core.deref(delete_target);
var del_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35995,(0),null);
var del_ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35995,(1),null);
var del_title_id = "datasets-list-delete-title";
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"h-full w-full "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_sidebar)+" flex flex-col p-4 border-r "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main))], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.datasets_native_dialog,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"open?","open?",1238443125),(!((cljs.core.deref(delete_target) == null))),new cljs.core.Keyword(null,"title-id","title-id",-1819439594),del_title_id,new cljs.core.Keyword(null,"on-close","on-close",-761178394),(function (){
return cljs.core.reset_BANG_(delete_target,null);
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),del_title_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-lg font-bold mb-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),"Delete Dataset"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm mb-4 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),(""+"Delete dataset '"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(del_ds))+"'?")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"method","method",55703592),"dialog",new cljs.core.Keyword(null,"class","class",-2030961996),"flex justify-end gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.reset_BANG_(delete_target,null);
})], null),"Cancel"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"danger","danger",-624338030),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
if(cljs.core.truth_(del_id)){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","remove-dataset-item","bb-web-ds-tools.views.datasets/remove-dataset-item",1377351166),del_id], null));
} else {
}

return cljs.core.reset_BANG_(delete_target,null);
})], null),"Delete"], null)], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"pb-4 border-b "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)+" flex flex-col gap-2")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.section_header,"Datasets",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.help_button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),bb_web_ds_tools.components.navigation.get_wiki_url(new cljs.core.Keyword(null,"datasets","datasets",1896364419)),new cljs.core.Keyword(null,"title","title",636505583),"Help: Datasets",new cljs.core.Keyword(null,"class","class",-2030961996),"!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100"], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)),new cljs.core.Keyword(null,"title","title",636505583),"Save all datasets to browser storage",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-datasets","bb-web-ds-tools.views.datasets/save-datasets",1450836566)], null));
})], null),"Save All"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)),new cljs.core.Keyword(null,"title","title",636505583),"Load datasets from browser storage",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","load-datasets","bb-web-ds-tools.views.datasets/load-datasets",-220895474)], null));
})], null),"Load All"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-full "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)+" justify-center"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","activate-new-dataset","bb-web-ds-tools.views.datasets/activate-new-dataset",-192561255)], null));
})], null),"+ New Dataset"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow overflow-y-auto pt-4"], null),((cljs.core.seq(items))?cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ul","ul",-1349521403),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1"], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__35998){
var vec__35999 = p__35998;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35999,(0),null);
var ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35999,(1),null);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.dataset_list_item,id,ds,active_id,(function (p1__35992_SHARP_,p2__35993_SHARP_){
return cljs.core.reset_BANG_(delete_target,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__35992_SHARP_,p2__35993_SHARP_], null));
})], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null));
})),items):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted)+" italic p-2")], null),"No datasets"], null))], null)], null);
});
});
/**
 * Renders DuckDB SQL workbench cleanly when viewing a `.sql` VFS file with no active dataset.
 */
bb_web_ds_tools.views.datasets.sql_standalone_view = (function bb_web_ds_tools$views$datasets$sql_standalone_view(duck_state,items){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-col flex-1 min-h-0 overflow-hidden"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center justify-between px-4 py-2 border-b "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar)+" shrink-0")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2 min-w-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-base font-bold font-mono truncate "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627).cljs$core$IFn$_invoke$arity$1(duck_state);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "DuckDB SQL";
}
})()], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),"DuckDB-WASM SQL"], null)], null),((cljs.core.seq(items))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(items))+" dataset(s) loaded")], null):null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-h-0 flex flex-col overflow-hidden"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.duckdb_sql_view,null], null)], null)], null);
});
/**
 * Renders the datasets panel content inside the unified workspace shell.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.datasets.panel_render = (function bb_web_ds_tools$views$datasets$panel_render(){
var state_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","panel-state","bb-web-ds-tools.views.datasets/panel-state",-1661363564)], null));
var active_vfs_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-tab-path","bb-web-ds-tools.vfs.state/active-tab-path",999099528),new cljs.core.Keyword(null,"datasets","datasets",1896364419)], null));
var view_tab_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","view-tab","bb-web-ds-tools.views.datasets/view-tab",-1909325025)], null));
var duck_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-state","bb-web-ds-tools.views.datasets/duckdb-state",-1824380614)], null));
var new_ds_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","new-dataset-state","bb-web-ds-tools.views.datasets/new-dataset-state",-1723938765)], null));
var items_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","items","bb-web-ds-tools.views.datasets/items",-2099094664)], null));
var last_vfs_path = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var sync_vfs_tab_BANG_ = (function (){
var curr_path = cljs.core.deref(active_vfs_sub);
var map__36003 = cljs.core.deref(state_sub);
var map__36003__$1 = cljs.core.__destructure_map(map__36003);
var active_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36003__$1,new cljs.core.Keyword(null,"active-id","active-id",-59238656));
var active_dataset = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36003__$1,new cljs.core.Keyword(null,"active-dataset","active-dataset",771380472));
var active_sub_tab = cljs.core.deref(view_tab_sub);
var prev_path = cljs.core.deref(last_vfs_path);
if((((!((curr_path == null)))) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(curr_path,prev_path)))){
cljs.core.reset_BANG_(last_vfs_path,curr_path);

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","open-vfs-file","bb-web-ds-tools.views.datasets/open-vfs-file",1553605296),curr_path], null));
} else {
if((((!((prev_path == null)))) && ((curr_path == null)))){
cljs.core.reset_BANG_(last_vfs_path,null);

if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_sub_tab,new cljs.core.Keyword(null,"sql","sql",1251448786))) || ((((!((new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(active_dataset) == null)))) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_id,new cljs.core.Keyword(null,"new","new",-2085437848))))))){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","activate-new-dataset","bb-web-ds-tools.views.datasets/activate-new-dataset",-192561255)], null));
} else {
return null;
}
} else {
return null;
}
}
});
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"datasets-panel-render",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (_){
return sync_vfs_tab_BANG_();
}),new cljs.core.Keyword(null,"component-did-update","component-did-update",-1468549173),(function (_,___$1){
return sync_vfs_tab_BANG_();
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (){
var map__36004 = cljs.core.deref(state_sub);
var map__36004__$1 = cljs.core.__destructure_map(map__36004);
var active_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36004__$1,new cljs.core.Keyword(null,"active-id","active-id",-59238656));
var active_dataset = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36004__$1,new cljs.core.Keyword(null,"active-dataset","active-dataset",771380472));
var active_sub_tab = cljs.core.deref(view_tab_sub);
var duck_state = cljs.core.deref(duck_sub);
var new_ds_state = cljs.core.deref(new_ds_sub);
var items = cljs.core.deref(items_sub);
var _ = cljs.core.deref(active_vfs_sub);
var sql_mode_QMARK_ = (function (){var or__5162__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_sub_tab,new cljs.core.Keyword(null,"sql","sql",1251448786));
if(or__5162__auto__){
return or__5162__auto__;
} else {
var and__5160__auto__ = active_dataset;
if(cljs.core.truth_(and__5160__auto__)){
return ((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(active_id,new cljs.core.Keyword(null,"new","new",-2085437848))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"sql","sql",1251448786),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(active_dataset,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"view-state","view-state",-976675614),new cljs.core.Keyword(null,"mode","mode",654403691)], null)))));
} else {
return and__5160__auto__;
}
}
})();
var save_ctx = bb_web_ds_tools.views.datasets.compute_save_context(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"active-id","active-id",-59238656),active_id,new cljs.core.Keyword(null,"active-dataset","active-dataset",771380472),active_dataset,new cljs.core.Keyword(null,"sql-mode?","sql-mode?",1723513541),sql_mode_QMARK_,new cljs.core.Keyword(null,"duck-state","duck-state",1827747789),duck_state,new cljs.core.Keyword(null,"new-ds-state","new-ds-state",-356645911),new_ds_state], null));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.workspace_shell.workspace_shell,new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"view-key","view-key",1465449844),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"scratch-label","scratch-label",-1440786141),"+ New Dataset",new cljs.core.Keyword(null,"explorer-extra-sections","explorer-extra-sections",802370178),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.dataset_list_section], null),new cljs.core.Keyword(null,"on-select-file","on-select-file",-1862682351),(function (entry){
var temp__5825__auto__ = new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(temp__5825__auto__)){
var p = temp__5825__auto__;
cljs.core.reset_BANG_(last_vfs_path,p);

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","open-vfs-file","bb-web-ds-tools.views.datasets/open-vfs-file",1553605296),p], null));
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-new-file","on-new-file",-1926667346),(function (p){
if(cljs.core.truth_(p)){
cljs.core.reset_BANG_(last_vfs_path,p);

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","open-vfs-file","bb-web-ds-tools.views.datasets/open-vfs-file",1553605296),p], null));
} else {
return null;
}
}),new cljs.core.Keyword(null,"default-save-path","default-save-path",1065152302),new cljs.core.Keyword(null,"default-path","default-path",-1046856029).cljs$core$IFn$_invoke$arity$1(save_ctx),new cljs.core.Keyword(null,"on-save-as-file","on-save-as-file",-986079829),(function (p1__36002_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-active-buffer-to-vfs","bb-web-ds-tools.views.datasets/save-active-buffer-to-vfs",360113258),p1__36002_SHARP_], null));
})], null),(cljs.core.truth_(sql_mode_QMARK_)?(cljs.core.truth_((function (){var and__5160__auto__ = active_dataset;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(active_id,new cljs.core.Keyword(null,"new","new",-2085437848));
} else {
return and__5160__auto__;
}
})())?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.dataset_view,active_dataset], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.sql_standalone_view,duck_state,items], null)):((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_id,new cljs.core.Keyword(null,"new","new",-2085437848)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-h-0 overflow-auto"], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.importer_view], null)], null):(cljs.core.truth_(active_dataset)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.dataset_view,active_dataset], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-center "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted)+" mt-20")], null),"Select a dataset."], null)
)))], null);
})], null));
});
/**
 * Main component for the Datasets view. Initializes state on mount.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.datasets.panel = (function bb_web_ds_tools$views$datasets$panel(){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.create_panel,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"datasets-panel",new cljs.core.Keyword(null,"init-event","init-event",-2064696416),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","initialize","bb-web-ds-tools.views.datasets/initialize",2092636843)], null),new cljs.core.Keyword(null,"render-fn","render-fn",398796518),bb_web_ds_tools.views.datasets.panel_render], null)], null);
});

//# sourceMappingURL=bb_web_ds_tools.views.datasets.js.map
