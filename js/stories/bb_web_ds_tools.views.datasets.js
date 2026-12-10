var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./reagent.core.js");
require("./re_frame.core.js");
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
require("./bb_web_ds_tools.workspaces.persistence.js");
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
var datascript=$CLJS.datascript || ($CLJS.datascript = {});
var module$shadow_js_shim_module$$bokuweb$zstd_wasm=$CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm || ($CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm = {});
var malli=$CLJS.malli || ($CLJS.malli = {});
var module$shadow_js_shim_module$$duckdb$duckdb_wasm=$CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm || ($CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm = {});
var me=$CLJS.me || ($CLJS.me = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api = {});
var extend_clj=$CLJS.extend_clj || ($CLJS.extend_clj = {});
var com=$CLJS.com || ($CLJS.com = {});

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.views.datasets.js");

goog.provide('bb_web_ds_tools.views.datasets');
goog.scope(function(){
  bb_web_ds_tools.views.datasets.goog$module$goog$object = goog.module.get('goog.object');
});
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
var len__5897__auto___60597 = arguments.length;
var i__5898__auto___60598 = (0);
while(true){
if((i__5898__auto___60598 < len__5897__auto___60597)){
args__5903__auto__.push((arguments[i__5898__auto___60598]));

var G__60599 = (i__5898__auto___60598 + (1));
i__5898__auto___60598 = G__60599;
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
(bb_web_ds_tools.views.datasets.deep_merge.cljs$lang$applyTo = (function (seq60082){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq60082));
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
var row_xf = cljs.core.comp.cljs$core$IFn$_invoke$arity$3(cljs.core.map.cljs$core$IFn$_invoke$arity$1(coerce_row),cljs.core.map.cljs$core$IFn$_invoke$arity$1(norm_row),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p1__60089_SHARP_){
if(cljs.core.truth_(new cljs.core.Keyword(null,"_uuid","_uuid",797900280).cljs$core$IFn$_invoke$arity$1(p1__60089_SHARP_))){
return p1__60089_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__60089_SHARP_,new cljs.core.Keyword(null,"_uuid","_uuid",797900280),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid())));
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
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__60097_SHARP_){
return p1__60097_SHARP_.innerText;
}),cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(doc.querySelectorAll("a")));
})():cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.second,cljs.core.re_seq(/>([^<]+)<\/a>/,(function (){var or__5162__auto__ = html_content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})())));
return cljs.core.vec(cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.sorted_set(),cljs.core.filter.cljs$core$IFn$_invoke$arity$1((function (p1__60099_SHARP_){
return cljs.core.re_find(/\.(json|csv|tsv|md)$/,p1__60099_SHARP_);
})),matches));
}
});
/**
 * Finds an existing `[id item]` pair in `items` matching `norm-path` by `:vfs-path`,
 * or falling back to an unlinked item with matching `:name`.
 */
bb_web_ds_tools.views.datasets.find_dataset_for_vfs_path = (function bb_web_ds_tools$views$datasets$find_dataset_for_vfs_path(items,norm_path,file_name){
var or__5162__auto__ = cljs.core.some((function (p__60102){
var vec__60103 = p__60102;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60103,(0),null);
var item = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60103,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(item),norm_path)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,item], null);
} else {
return null;
}
}),items);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.some((function (p__60106){
var vec__60107 = p__60106;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60107,(0),null);
var item = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60107,(1),null);
if((((new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(item) == null)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(item),file_name)))){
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
if(((cljs.core.coll_QMARK_(parsed)) && (((cljs.core.empty_QMARK_(parsed)) && ((((!(clojure.string.blank_QMARK_(text)))) && ((!(cljs.core.contains_QMARK_(cljs.core.set(bb_web_ds_tools.domain.formats.dataset_import_formats),fmt)))))))))){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"raw","raw",1604651272),text], null)], null);
} else {
return parsed;

}
}
}catch (e60115){var _ = e60115;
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
if(cljs.core.contains_QMARK_(cljs.core.set(bb_web_ds_tools.domain.formats.dataset_export_formats),fmt)){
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
bb_web_ds_tools.views.datasets.compute_save_context = (function bb_web_ds_tools$views$datasets$compute_save_context(p__60125){
var map__60126 = p__60125;
var map__60126__$1 = cljs.core.__destructure_map(map__60126);
var active_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60126__$1,new cljs.core.Keyword(null,"active-id","active-id",-59238656));
var active_dataset = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60126__$1,new cljs.core.Keyword(null,"active-dataset","active-dataset",771380472));
var sql_mode_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60126__$1,new cljs.core.Keyword(null,"sql-mode?","sql-mode?",1723513541));
var duck_state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60126__$1,new cljs.core.Keyword(null,"duck-state","duck-state",1827747789));
var new_ds_state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60126__$1,new cljs.core.Keyword(null,"new-ds-state","new-ds-state",-356645911));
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
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","http-fetch-text","bb-web-ds-tools.views.datasets/http-fetch-text",638643166),(function (p__60131){
var map__60132 = p__60131;
var map__60132__$1 = cljs.core.__destructure_map(map__60132);
var url = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60132__$1,new cljs.core.Keyword(null,"url","url",276297046));
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60132__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60132__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","initialize","bb-web-ds-tools.views.datasets/initialize",2092636843),(function (p__60139,_){
var map__60140 = p__60139;
var map__60140__$1 = cljs.core.__destructure_map(map__60140);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60140__$1,new cljs.core.Keyword(null,"db","db",993250759));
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
})()], 0)),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),(function (p1__60138_SHARP_){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60138_SHARP_], 0));
})));
var G__60145 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),new_db], null);
if((((vega_list == null)) && (((cljs.core.not(loading_list_QMARK_)) && ((typeof fetch !== 'undefined')))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60145,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-datasets","bb-web-ds-tools.views.datasets/fetch-vega-datasets",202932363)], null));
} else {
return G__60145;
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
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset","bb-web-ds-tools.views.datasets/active-dataset",366618334),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","items","bb-web-ds-tools.views.datasets/items",-2099094664)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset-id","bb-web-ds-tools.views.datasets/active-dataset-id",-1144874757)], null),(function (p__60152){
var vec__60153 = p__60152;
var items = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60153,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60153,(1),null);
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(items,id);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","dataset-list-state","bb-web-ds-tools.views.datasets/dataset-list-state",381011768),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","items","bb-web-ds-tools.views.datasets/items",-2099094664)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset-id","bb-web-ds-tools.views.datasets/active-dataset-id",-1144874757)], null),(function (p__60156,_){
var vec__60157 = p__60156;
var items = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60157,(0),null);
var active_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60157,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"items","items",1031954938),items,new cljs.core.Keyword(null,"active-id","active-id",-59238656),active_id], null);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","panel-state","bb-web-ds-tools.views.datasets/panel-state",-1661363564),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset-id","bb-web-ds-tools.views.datasets/active-dataset-id",-1144874757)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset","bb-web-ds-tools.views.datasets/active-dataset",366618334)], null),(function (p__60163,_){
var vec__60164 = p__60163;
var active_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60164,(0),null);
var active_dataset = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60164,(1),null);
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
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-active-dataset-id","bb-web-ds-tools.views.datasets/set-active-dataset-id",1361188762),(function (db,p__60168){
var vec__60169 = p__60168;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60169,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60169,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),id);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-view-tab","bb-web-ds-tools.views.datasets/set-view-tab",-1131698103),(function (db,p__60173){
var vec__60174 = p__60173;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60174,(0),null);
var tab = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60174,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),tab);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","select-dataset-item","bb-web-ds-tools.views.datasets/select-dataset-item",-522171942),(function (p__60180,p__60181){
var map__60182 = p__60180;
var map__60182__$1 = cljs.core.__destructure_map(map__60182);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60182__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60183 = p__60181;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60183,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60183,(1),null);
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","activate-new-dataset","bb-web-ds-tools.views.datasets/activate-new-dataset",-192561255),(function (p__60191,_){
var map__60192 = p__60191;
var map__60192__$1 = cljs.core.__destructure_map(map__60192);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60192__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vfs_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.vfs.state.vfs_db_key);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),new cljs.core.Keyword(null,"new","new",-2085437848)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627)], null),null),new cljs.core.Keyword(null,"fx","fx",-1237829572),(cljs.core.truth_(vfs_val)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","activate-scratch","bb-web-ds-tools.vfs.state/activate-scratch",-1799130596),new cljs.core.Keyword(null,"datasets","datasets",1896364419)], null)], null)], null):cljs.core.PersistentVector.EMPTY)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-new-dataset-state","bb-web-ds-tools.views.datasets/update-new-dataset-state",-1930125405),(function (db,p__60195){
var vec__60196 = p__60195;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60196,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60196,(1),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60196,(2),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"new-dataset-state","new-dataset-state",1109324301),k], null),v);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","select-import-format","bb-web-ds-tools.views.datasets/select-import-format",1464693858),(function (db,p__60201){
var vec__60202 = p__60201;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60202,(0),null);
var fmt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60202,(1),null);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$variadic(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"new-dataset-state","new-dataset-state",1109324301)], null),cljs.core.assoc,new cljs.core.Keyword(null,"format","format",-1306924766),fmt,new cljs.core.Keyword(null,"structure","structure",1563832083),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.domain.formats.default_structure(fmt)], 0));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","add-dataset","bb-web-ds-tools.views.datasets/add-dataset",1462625692),(function (db,p__60206){
var vec__60207 = p__60206;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60207,(0),null);
var map__60210 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60207,(1),null);
var map__60210__$1 = cljs.core.__destructure_map(map__60210);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60210__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60210__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60210__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var norm_config = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60210__$1,new cljs.core.Keyword(null,"norm-config","norm-config",1030876611));
var vfs_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60210__$1,new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494));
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
var map__60211 = bb_web_ds_tools.views.datasets.prepare_dataset_rows(data,norm_config);
var map__60211__$1 = cljs.core.__destructure_map(map__60211);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60211__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60211__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
var existing_ds = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id], null));
var view_state = cljs.core.get.cljs$core$IFn$_invoke$arity$3(existing_ds,new cljs.core.Keyword(null,"view-state","view-state",-976675614),bb_web_ds_tools.views.datasets.default_view_state());
var resolved_vfs = (function (){var or__5162__auto__ = vfs_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(existing_ds);
}
})();
return cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id], null),(function (){var G__60212 = new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),ds_id,new cljs.core.Keyword(null,"name","name",1843675177),(function (){var or__5162__auto__ = name;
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
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60212,new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494),resolved_vfs);
} else {
return G__60212;
}
})()),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),ds_id),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","delete-dataset","bb-web-ds-tools.views.datasets/delete-dataset",243110744),(function (db,p__60213){
var vec__60214 = p__60213;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60214,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60214,(1),null);
return cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),cljs.core.dissoc,id),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),new cljs.core.Keyword(null,"new","new",-2085437848)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","remove-dataset-item","bb-web-ds-tools.views.datasets/remove-dataset-item",1377351166),(function (p__60217,p__60218){
var map__60219 = p__60217;
var map__60219__$1 = cljs.core.__destructure_map(map__60219);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60219__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60220 = p__60218;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60220,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60220,(1),null);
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
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),(function (){var G__60223 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","delete-dataset","bb-web-ds-tools.views.datasets/delete-dataset",243110744),id], null)], null)], null);
if(cljs.core.truth_(clear_tab_QMARK_)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__60223,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","activate-scratch","bb-web-ds-tools.vfs.state/activate-scratch",-1799130596),new cljs.core.Keyword(null,"datasets","datasets",1896364419)], null)], null));
} else {
return G__60223;
}
})()], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","open-vfs-file","bb-web-ds-tools.views.datasets/open-vfs-file",1553605296),(function (p__60227,p__60228){
var map__60229 = p__60227;
var map__60229__$1 = cljs.core.__destructure_map(map__60229);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60229__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60230 = p__60228;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60230,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60230,(1),null);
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
var map__60237 = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res);
var map__60237__$1 = cljs.core.__destructure_map(map__60237);
var norm_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60237__$1,new cljs.core.Keyword("file","path","file/path",-191335748));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60237__$1,new cljs.core.Keyword("file","name","file/name",1848919477));
var content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60237__$1,new cljs.core.Keyword("file","content","file/content",12680964));
var format = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60237__$1,new cljs.core.Keyword("file","format","file/format",-1320554930));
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
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60225_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60225_SHARP_], 0)),new cljs.core.Keyword(null,"sql","sql",1251448786),(function (){var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627),norm_path], 0));
})),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),new cljs.core.Keyword(null,"sql","sql",1251448786)),new cljs.core.Keyword(null,"fx","fx",-1237829572),open_tab_fx], null);
} else {
var items = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),cljs.core.PersistentArrayMap.EMPTY);
var existing = bb_web_ds_tools.views.datasets.find_dataset_for_vfs_path(items,norm_path,file_name);
if(cljs.core.truth_(existing)){
var vec__60248 = existing;
var ds_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60248,(0),null);
var ds_item = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60248,(1),null);
var updated_item = (function (){var G__60251 = ds_item;
if((new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(ds_item) == null)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60251,new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494),norm_path);
} else {
return G__60251;
}
})();
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id], null),updated_item),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),ds_id),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627)], null),null),new cljs.core.Keyword(null,"fx","fx",-1237829572),open_tab_fx], null);
} else {
var parsed = bb_web_ds_tools.views.datasets.parse_vfs_dataset_content(fmt,(function (){var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());
var map__60256 = bb_web_ds_tools.views.datasets.prepare_dataset_rows(parsed,null);
var map__60256__$1 = cljs.core.__destructure_map(map__60256);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60256__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60256__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
var ds_id = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid()));
var new_ds = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),ds_id,new cljs.core.Keyword(null,"name","name",1843675177),file_name,new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494),norm_path,new cljs.core.Keyword(null,"data","data",-232669377),rows,new cljs.core.Keyword(null,"columns","columns",1998437288),columns,new cljs.core.Keyword(null,"view-state","view-state",-976675614),bb_web_ds_tools.views.datasets.default_view_state()], null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id], null),new_ds),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),ds_id),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627)], null),null),new cljs.core.Keyword(null,"fx","fx",-1237829572),open_tab_fx], null);
}
}
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-sql-vfs-path","bb-web-ds-tools.views.datasets/set-sql-vfs-path",167206650),(function (db,p__60263){
var vec__60264 = p__60263;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60264,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60264,(1),null);
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627)], null),path),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),new cljs.core.Keyword(null,"sql","sql",1251448786));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-dataset-vfs-path","bb-web-ds-tools.views.datasets/set-dataset-vfs-path",-745797105),(function (db,p__60270){
var vec__60272 = p__60270;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60272,(0),null);
var ds_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60272,(1),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60272,(2),null);
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id], null)))){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id,new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494)], null),path);
} else {
return db;
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-sql-to-vfs","bb-web-ds-tools.views.datasets/save-sql-to-vfs",2120323234),(function (p__60283,p__60284){
var map__60285 = p__60283;
var map__60285__$1 = cljs.core.__destructure_map(map__60285);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60285__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60286 = p__60284;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60286,(0),null);
var save_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60286,(1),null);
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-dataset-to-vfs","bb-web-ds-tools.views.datasets/save-dataset-to-vfs",35864005),(function (p__60300,p__60301){
var map__60302 = p__60300;
var map__60302__$1 = cljs.core.__destructure_map(map__60302);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60302__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60304 = p__60301;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60304,(0),null);
var ds_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60304,(1),null);
var save_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60304,(2),null);
var override_content = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60304,(3),null);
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-new-buffer-to-vfs","bb-web-ds-tools.views.datasets/save-new-buffer-to-vfs",-949055063),(function (p__60318,p__60319){
var map__60320 = p__60318;
var map__60320__$1 = cljs.core.__destructure_map(map__60320);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60320__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60321 = p__60319;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60321,(0),null);
var save_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60321,(1),null);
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-active-buffer-to-vfs","bb-web-ds-tools.views.datasets/save-active-buffer-to-vfs",360113258),(function (p__60332,p__60333){
var map__60335 = p__60332;
var map__60335__$1 = cljs.core.__destructure_map(map__60335);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60335__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60336 = p__60333;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60336,(0),null);
var save_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60336,(1),null);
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
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-dataset-name","bb-web-ds-tools.views.datasets/update-dataset-name",798576715),(function (db,p__60345){
var vec__60346 = p__60345;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60346,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60346,(1),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60346,(2),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),id,new cljs.core.Keyword(null,"name","name",1843675177)], null),name);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","patch-datasets","bb-web-ds-tools.views.datasets/patch-datasets",-67060040),(function (db,p__60352){
var vec__60354 = p__60352;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60354,(0),null);
var patch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60354,(1),null);
var removed_keys = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60354,(2),null);
var G__60357 = cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),cljs.core.merge,patch);
if(cljs.core.seq(removed_keys)){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(G__60357,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),(function (p1__60351_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc,p1__60351_SHARP_,removed_keys);
}));
} else {
return G__60357;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","patch-datasets-from-r","bb-web-ds-tools.views.datasets/patch-datasets-from-r",-125752359),(function (db,p__60361){
var vec__60362 = p__60361;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60362,(0),null);
var r_datasets = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60362,(1),null);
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
var raw_rows = ((cljs.core.map_QMARK_(data))?bb_web_ds_tools.utils.dataset_processing.normalize_columnar(data):((cljs.core.sequential_QMARK_(data))?cljs.core.vec(data):cljs.core.PersistentVector.EMPTY
));
var map__60367 = bb_web_ds_tools.views.datasets.prepare_dataset_rows(raw_rows,null);
var map__60367__$1 = cljs.core.__destructure_map(map__60367);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60367__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60367__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,id,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),id,new cljs.core.Keyword(null,"name","name",1843675177),ds_name_str,new cljs.core.Keyword(null,"data","data",-232669377),rows,new cljs.core.Keyword(null,"columns","columns",1998437288),columns,new cljs.core.Keyword(null,"view-state","view-state",-976675614),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(current_items,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,new cljs.core.Keyword(null,"view-state","view-state",-976675614)], null),bb_web_ds_tools.views.datasets.default_view_state())], null));
}),cljs.core.PersistentArrayMap.EMPTY,r_datasets);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),cljs.core.merge,updates);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-cell","bb-web-ds-tools.views.datasets/update-cell",-1975400601),(function (db,p__60373){
var vec__60374 = p__60373;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60374,(0),null);
var dataset_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60374,(1),null);
var row_uuid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60374,(2),null);
var col_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60374,(3),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60374,(4),null);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),dataset_id,new cljs.core.Keyword(null,"data","data",-232669377)], null),(function (data){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (row){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"_uuid","_uuid",797900280).cljs$core$IFn$_invoke$arity$1(row),row_uuid)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(row,col_key,value);
} else {
return row;
}
}),data);
}));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-view-state","bb-web-ds-tools.views.datasets/update-view-state",951614371),(function (db,p__60379){
var vec__60380 = p__60379;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60380,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60380,(1),null);
var key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60380,(2),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60380,(3),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),id,new cljs.core.Keyword(null,"view-state","view-state",-976675614),key], null),value);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","toggle-sort","bb-web-ds-tools.views.datasets/toggle-sort",-1133753569),(function (db,p__60385){
var vec__60386 = p__60385;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60386,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60386,(1),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60386,(2),null);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),id,new cljs.core.Keyword(null,"view-state","view-state",-976675614)], null),(function (p__60391){
var map__60392 = p__60391;
var map__60392__$1 = cljs.core.__destructure_map(map__60392);
var vs = map__60392__$1;
var sort_col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60392__$1,new cljs.core.Keyword(null,"sort-col","sort-col",-718754882));
var sort_dir = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60392__$1,new cljs.core.Keyword(null,"sort-dir","sort-dir",35994757));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(vs,new cljs.core.Keyword(null,"sort-col","sort-col",-718754882),col,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"sort-dir","sort-dir",35994757),((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(sort_col,col)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(sort_dir,new cljs.core.Keyword(null,"asc","asc",356854569)))))?new cljs.core.Keyword(null,"desc","desc",2093485764):new cljs.core.Keyword(null,"asc","asc",356854569))], 0));
}));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-filter","bb-web-ds-tools.views.datasets/set-filter",-1187705346),(function (db,p__60397){
var vec__60398 = p__60397;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60398,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60398,(1),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60398,(2),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60398,(3),null);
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-datasets","bb-web-ds-tools.views.datasets/fetch-vega-datasets",202932363),(function (p__60404,_){
var map__60405 = p__60404;
var map__60405__$1 = cljs.core.__destructure_map(map__60405);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60405__$1,new cljs.core.Keyword(null,"db","db",993250759));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"loading-vega-list?","loading-vega-list?",-1403989695)], null),true),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","http-fetch-text","bb-web-ds-tools.views.datasets/http-fetch-text",638643166),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"url","url",276297046),"https://cdn.jsdelivr.net/npm/vega-datasets/data/",new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","receive-vega-datasets","bb-web-ds-tools.views.datasets/receive-vega-datasets",-736628262)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-datasets-failed","bb-web-ds-tools.views.datasets/fetch-vega-datasets-failed",-497417640)], null)], null)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-datasets-failed","bb-web-ds-tools.views.datasets/fetch-vega-datasets-failed",-497417640),(function (db,_){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"loading-vega-list?","loading-vega-list?",-1403989695)], null),false);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","receive-vega-datasets","bb-web-ds-tools.views.datasets/receive-vega-datasets",-736628262),(function (db,p__60406){
var vec__60407 = p__60406;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60407,(0),null);
var html_content = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60407,(1),null);
var filenames = bb_web_ds_tools.views.datasets.parse_vega_links(html_content);
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"vega-datasets-list","vega-datasets-list",-841202224)], null),filenames),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"loading-vega-list?","loading-vega-list?",-1403989695)], null),false);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-dataset","bb-web-ds-tools.views.datasets/fetch-vega-dataset",1814090652),(function (p__60410,p__60411){
var map__60412 = p__60410;
var map__60412__$1 = cljs.core.__destructure_map(map__60412);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60412__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60413 = p__60411;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60413,(0),null);
var filename = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60413,(1),null);
var req_id = (cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"vega-fetch-req-id","vega-fetch-req-id",841103775)], null),(0)) + (1));
var url = (""+"https://cdn.jsdelivr.net/npm/vega-datasets@3/data/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(filename));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"loading-vega-dataset?","loading-vega-dataset?",-1002270211)], null),true),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"vega-fetch-req-id","vega-fetch-req-id",841103775)], null),req_id),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","http-fetch-text","bb-web-ds-tools.views.datasets/http-fetch-text",638643166),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"url","url",276297046),url,new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","receive-vega-dataset-content","bb-web-ds-tools.views.datasets/receive-vega-dataset-content",-385162532),filename,req_id], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-dataset-failed","bb-web-ds-tools.views.datasets/fetch-vega-dataset-failed",543137509),req_id], null)], null)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-dataset-failed","bb-web-ds-tools.views.datasets/fetch-vega-dataset-failed",543137509),(function (db,p__60416){
var vec__60417 = p__60416;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60417,(0),null);
var req_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60417,(1),null);
var _err = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60417,(2),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(req_id,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"vega-fetch-req-id","vega-fetch-req-id",841103775)], null)))){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"loading-vega-dataset?","loading-vega-dataset?",-1002270211)], null),false);
} else {
return db;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","receive-vega-dataset-content","bb-web-ds-tools.views.datasets/receive-vega-dataset-content",-385162532),(function (db,p__60420){
var vec__60421 = p__60420;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60421,(0),null);
var filename = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60421,(1),null);
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60421,(2),null);
var b = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60421,(3),null);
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
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-init-fx","bb-web-ds-tools.views.datasets/duckdb-init-fx",-963474126),(function (p__60424){
var map__60425 = p__60424;
var map__60425__$1 = cljs.core.__destructure_map(map__60425);
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60425__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60425__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
return bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0().then((function (_){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_success,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"tables","tables",1334623052),bb_web_ds_tools.runtime.duckdb.registered_tables()], null)));
})).catch((function (err){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_failure,bb_web_ds_tools.views.datasets.js_error_message(err)));
}));
}));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-sync-fx","bb-web-ds-tools.views.datasets/duckdb-sync-fx",-447048923),(function (p__60426){
var map__60427 = p__60426;
var map__60427__$1 = cljs.core.__destructure_map(map__60427);
var table_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60427__$1,new cljs.core.Keyword(null,"table-name","table-name",-2117866341));
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60427__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60427__$1,new cljs.core.Keyword(null,"sql","sql",1251448786));
var preview_sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60427__$1,new cljs.core.Keyword(null,"preview-sql","preview-sql",1215822704));
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60427__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60427__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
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
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-query-fx","bb-web-ds-tools.views.datasets/duckdb-query-fx",762834126),(function (p__60428){
var map__60429 = p__60428;
var map__60429__$1 = cljs.core.__destructure_map(map__60429);
var sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60429__$1,new cljs.core.Keyword(null,"sql","sql",1251448786));
var auto_sync = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60429__$1,new cljs.core.Keyword(null,"auto-sync","auto-sync",-1923672032));
var table_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60429__$1,new cljs.core.Keyword(null,"table-name","table-name",-2117866341));
var summarize_table = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60429__$1,new cljs.core.Keyword(null,"summarize-table","summarize-table",-1405068839));
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60429__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60429__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
return (cljs.core.truth_(auto_sync)?bb_web_ds_tools.runtime.duckdb.register_rows_BANG_(new cljs.core.Keyword(null,"table-name","table-name",-2117866341).cljs$core$IFn$_invoke$arity$1(auto_sync),new cljs.core.Keyword(null,"rows","rows",850049680).cljs$core$IFn$_invoke$arity$1(auto_sync)):bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0()).then((function (_){
if(cljs.core.truth_(summarize_table)){
return bb_web_ds_tools.runtime.duckdb.summarize_table_BANG_(summarize_table);
} else {
return bb_web_ds_tools.runtime.duckdb.query_BANG_(sql);
}
})).then((function (res){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_success,(function (){var G__60430 = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"result","result",1415092211),res,new cljs.core.Keyword(null,"tables","tables",1334623052),bb_web_ds_tools.runtime.duckdb.registered_tables()], null);
if(cljs.core.truth_(table_name)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60430,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),table_name);
} else {
return G__60430;
}
})()));
})).catch((function (err){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_failure,bb_web_ds_tools.views.datasets.js_error_message(err)));
}));
}));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-import-csv-fx","bb-web-ds-tools.views.datasets/duckdb-import-csv-fx",65390022),(function (p__60431){
var map__60432 = p__60431;
var map__60432__$1 = cljs.core.__destructure_map(map__60432);
var file_or_text = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60432__$1,new cljs.core.Keyword(null,"file-or-text","file-or-text",1743782664));
var table_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60432__$1,new cljs.core.Keyword(null,"table-name","table-name",-2117866341));
var preview_sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60432__$1,new cljs.core.Keyword(null,"preview-sql","preview-sql",1215822704));
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60432__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60432__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-set-sql","bb-web-ds-tools.views.datasets/duckdb-set-sql",1917914820),(function (p__60433,p__60434){
var map__60435 = p__60433;
var map__60435__$1 = cljs.core.__destructure_map(map__60435);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60435__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60436 = p__60434;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60436,(0),null);
var sql = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60436,(1),null);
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
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929),(function (db,p__60439){
var vec__60440 = p__60439;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60440,(0),null);
var payload = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60440,(1),null);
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
var G__60443 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,st], 0)),new cljs.core.Keyword(null,"status","status",-1997798413),status,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),null], 0));
var G__60443__$1 = (((!((res == null))))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60443,new cljs.core.Keyword(null,"result","result",1415092211),res):G__60443);
var G__60443__$2 = (((!((table_name == null))))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60443__$1,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),table_name):G__60443__$1);
var G__60443__$3 = (((!((tables == null))))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60443__$2,new cljs.core.Keyword(null,"tables","tables",1334623052),tables):G__60443__$2);
if((!((sql == null)))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60443__$3,new cljs.core.Keyword(null,"sql","sql",1251448786),sql);
} else {
return G__60443__$3;
}
}));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472),(function (db,p__60444){
var vec__60445 = p__60444;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60445,(0),null);
var err = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60445,(1),null);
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-init","bb-web-ds-tools.views.datasets/duckdb-init",-1399876471),(function (p__60449,_){
var map__60450 = p__60449;
var map__60450__$1 = cljs.core.__destructure_map(map__60450);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60450__$1,new cljs.core.Keyword(null,"db","db",993250759));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60448_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60448_SHARP_], 0)),new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"initializing","initializing",1479340450),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"error","error",-978969032),null], 0));
})),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-init-fx","bb-web-ds-tools.views.datasets/duckdb-init-fx",-963474126),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472)], null)], null)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-sync-active","bb-web-ds-tools.views.datasets/duckdb-sync-active",-267872903),(function (p__60453,_){
var map__60454 = p__60453;
var map__60454__$1 = cljs.core.__destructure_map(map__60454);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60454__$1,new cljs.core.Keyword(null,"db","db",993250759));
var active_id = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null));
var active_ds = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),active_id], null));
var rows = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(active_ds);
if((((active_ds == null)) || (cljs.core.empty_QMARK_(rows)))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60451_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60451_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),"No active dataset rows to sync to DuckDB."], 0));
}))], null);
} else {
var safe_name = bb_web_ds_tools.runtime.duckdb.sanitize_table_name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(active_ds));
var current_sql = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql","sql",1251448786)], null));
var blank_sql_QMARK_ = clojure.string.blank_QMARK_(current_sql);
var preview_sql = (""+"SELECT * FROM "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.quote_ident(safe_name))+" LIMIT 25");
var next_sql = ((blank_sql_QMARK_)?preview_sql:current_sql);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60452_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60452_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"sql","sql",1251448786),next_sql], 0));
})),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-sync-fx","bb-web-ds-tools.views.datasets/duckdb-sync-fx",-447048923),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"rows","rows",850049680),rows,new cljs.core.Keyword(null,"sql","sql",1251448786),next_sql,new cljs.core.Keyword(null,"preview-sql","preview-sql",1215822704),((blank_sql_QMARK_)?preview_sql:null),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472)], null)], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-run-query","bb-web-ds-tools.views.datasets/duckdb-run-query",-859815014),(function (p__60457,p__60458){
var map__60459 = p__60457;
var map__60459__$1 = cljs.core.__destructure_map(map__60459);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60459__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60460 = p__60458;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60460,(0),null);
var sql_override = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60460,(1),null);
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
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60455_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60455_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),"Enter a SQL query to execute."], 0));
}))], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60456_SHARP_){
var G__60463 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60456_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"sql","sql",1251448786),sql], 0));
if(cljs.core.truth_(table_name)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60463,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),table_name);
} else {
return G__60463;
}
})),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-query-fx","bb-web-ds-tools.views.datasets/duckdb-query-fx",762834126),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"sql","sql",1251448786),sql,new cljs.core.Keyword(null,"auto-sync","auto-sync",-1923672032),auto_sync,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),table_name,new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472)], null)], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-summarize","bb-web-ds-tools.views.datasets/duckdb-summarize",-1651013438),(function (p__60466,p__60467){
var map__60468 = p__60466;
var map__60468__$1 = cljs.core.__destructure_map(map__60468);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60468__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60469 = p__60467;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60469,(0),null);
var table_override = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60469,(1),null);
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
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60464_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60464_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),"No table available to summarize."], 0));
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
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60465_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60465_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"sql","sql",1251448786),sql], 0));
})),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-query-fx","bb-web-ds-tools.views.datasets/duckdb-query-fx",762834126),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"sql","sql",1251448786),sql,new cljs.core.Keyword(null,"auto-sync","auto-sync",-1923672032),auto_sync,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"summarize-table","summarize-table",-1405068839),safe_name,new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472)], null)], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-import-csv-file","bb-web-ds-tools.views.datasets/duckdb-import-csv-file",-1130916892),(function (p__60473,p__60474){
var map__60475 = p__60473;
var map__60475__$1 = cljs.core.__destructure_map(map__60475);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60475__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60476 = p__60474;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60476,(0),null);
var file_or_opts = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60476,(1),null);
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
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60472_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60472_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"sql","sql",1251448786),preview_sql], 0));
})),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-import-csv-fx","bb-web-ds-tools.views.datasets/duckdb-import-csv-fx",65390022),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"file-or-text","file-or-text",1743782664),file_or_opts,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"preview-sql","preview-sql",1215822704),preview_sql,new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472)], null)], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-save-result-as-dataset","bb-web-ds-tools.views.datasets/duckdb-save-result-as-dataset",646323168),(function (p__60479,p__60480){
var map__60481 = p__60479;
var map__60481__$1 = cljs.core.__destructure_map(map__60481);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60481__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60482 = p__60480;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60482,(0),null);
var custom_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60482,(1),null);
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-send-to-portal","bb-web-ds-tools.views.datasets/duckdb-send-to-portal",142772923),(function (p__60485,_){
var map__60486 = p__60485;
var map__60486__$1 = cljs.core.__destructure_map(map__60486);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60486__$1,new cljs.core.Keyword(null,"db","db",993250759));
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
var len__5897__auto___60733 = arguments.length;
var i__5898__auto___60734 = (0);
while(true){
if((i__5898__auto___60734 < len__5897__auto___60733)){
args__5903__auto__.push((arguments[i__5898__auto___60734]));

var G__60735 = (i__5898__auto___60734 + (1));
i__5898__auto___60734 = G__60735;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.views.datasets.datasets_native_dialog.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.views.datasets.datasets_native_dialog.cljs$core$IFn$_invoke$arity$variadic = (function (p__60490,_children){
var map__60491 = p__60490;
var map__60491__$1 = cljs.core.__destructure_map(map__60491);
var open_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60491__$1,new cljs.core.Keyword(null,"open?","open?",1238443125));
var title_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60491__$1,new cljs.core.Keyword(null,"title-id","title-id",-1819439594));
var on_close = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60491__$1,new cljs.core.Keyword(null,"on-close","on-close",-761178394));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60491__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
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
var G__60736__delegate = function (p__60492,children){
var map__60493 = p__60492;
var map__60493__$1 = cljs.core.__destructure_map(map__60493);
var open_QMARK___$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60493__$1,new cljs.core.Keyword(null,"open?","open?",1238443125));
var title_id__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60493__$1,new cljs.core.Keyword(null,"title-id","title-id",-1819439594));
var on_close__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60493__$1,new cljs.core.Keyword(null,"on-close","on-close",-761178394));
var class$__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60493__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dialog","dialog",1415150135),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"ref","ref",1289896967),(function (p1__60487_SHARP_){
return cljs.core.reset_BANG_(dialog_ref,p1__60487_SHARP_);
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
var G__60736 = function (p__60492,var_args){
var children = null;
if (arguments.length > 1) {
var G__60739__i = 0, G__60739__a = new Array(arguments.length -  1);
while (G__60739__i < G__60739__a.length) {G__60739__a[G__60739__i] = arguments[G__60739__i + 1]; ++G__60739__i;}
  children = new cljs.core.IndexedSeq(G__60739__a,0,null);
} 
return G__60736__delegate.call(this,p__60492,children);};
G__60736.cljs$lang$maxFixedArity = 1;
G__60736.cljs$lang$applyTo = (function (arglist__60740){
var p__60492 = cljs.core.first(arglist__60740);
var children = cljs.core.rest(arglist__60740);
return G__60736__delegate(p__60492,children);
});
G__60736.cljs$core$IFn$_invoke$arity$variadic = G__60736__delegate;
return G__60736;
})()
], null));
}));

(bb_web_ds_tools.views.datasets.datasets_native_dialog.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.views.datasets.datasets_native_dialog.cljs$lang$applyTo = (function (seq60488){
var G__60489 = cljs.core.first(seq60488);
var seq60488__$1 = cljs.core.next(seq60488);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__60489,seq60488__$1);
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
var map__60498 = cljs.core.deref(state);
var map__60498__$1 = cljs.core.__destructure_map(map__60498);
var fmt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60498__$1,new cljs.core.Keyword(null,"format","format",-1306924766));
var name_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60498__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var text = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60498__$1,new cljs.core.Keyword(null,"text","text",-1790561697));
var structure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60498__$1,new cljs.core.Keyword(null,"structure","structure",1563832083));
var override_norm_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60498__$1,new cljs.core.Keyword(null,"override-norm?","override-norm?",-1769899077));
var norm_case = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60498__$1,new cljs.core.Keyword(null,"norm-case","norm-case",165299926));
var norm_output = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60498__$1,new cljs.core.Keyword(null,"norm-output","norm-output",2009733096));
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
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.tool_view.tool_view,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"title","title",636505583),"Create New Dataset",new cljs.core.Keyword(null,"wiki-key","wiki-key",-1495409073),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"actions","actions",-812656882),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center space-x-2"], null),(cljs.core.truth_(cljs.core.deref(loading_list_QMARK_))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),"status",new cljs.core.Keyword(null,"class","class",-2030961996),"inline-flex items-center gap-2 text-sm text-gray-400"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"progress","progress",244323547),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Loading example datasets",new cljs.core.Keyword(null,"class","class",-2030961996),"w-16 h-2"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),"Loading datasets..."], null)], null):new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center space-x-1.5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"datasets-vega-example-select",new cljs.core.Keyword(null,"class","class",-2030961996),"sr-only"], null),"Example Dataset"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),"datasets-vega-example-select",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Example Dataset",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm border rounded p-1 max-w-[160px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(selected_vega),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60494_SHARP_){
return cljs.core.reset_BANG_(selected_vega,p1__60494_SHARP_.target.value);
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),""], null),"Select Example Data..."], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$datasets$importer_view_$_iter__60499(s__60500){
return (new cljs.core.LazySeq(null,(function (){
var s__60500__$1 = s__60500;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__60500__$1);
if(temp__5825__auto__){
var s__60500__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__60500__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__60500__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__60502 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__60501 = (0);
while(true){
if((i__60501 < size__5648__auto__)){
var ds = cljs.core._nth(c__5647__auto__,i__60501);
cljs.core.chunk_append(b__60502,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),ds], null),ds], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),ds], null)));

var G__60746 = (i__60501 + (1));
i__60501 = G__60746;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__60502),bb_web_ds_tools$views$datasets$importer_view_$_iter__60499(cljs.core.chunk_rest(s__60500__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__60502),null);
}
} else {
var ds = cljs.core.first(s__60500__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),ds], null),ds], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),ds], null)),bb_web_ds_tools$views$datasets$importer_view_$_iter__60499(cljs.core.rest(s__60500__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(cljs.core.deref(vega_list));
})()], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),clojure.string.blank_QMARK_(cljs.core.deref(selected_vega)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
if(clojure.string.blank_QMARK_(cljs.core.deref(selected_vega))){
return null;
} else {
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-dataset","bb-web-ds-tools.views.datasets/fetch-vega-dataset",1814090652),cljs.core.deref(selected_vega)], null));
}
})], null),"Load"], null)], null))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"role","role",-736691072),"group",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Import format",new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-row space-x-2"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$datasets$importer_view_$_iter__60503(s__60504){
return (new cljs.core.LazySeq(null,(function (){
var s__60504__$1 = s__60504;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__60504__$1);
if(temp__5825__auto__){
var s__60504__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__60504__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__60504__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__60506 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__60505 = (0);
while(true){
if((i__60505 < size__5648__auto__)){
var f = cljs.core._nth(c__5647__auto__,i__60505);
cljs.core.chunk_append(b__60506,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"aria-pressed","aria-pressed",-1749058631),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,f),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,f))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):""),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__60505,f,c__5647__auto__,size__5648__auto__,b__60506,s__60504__$2,temp__5825__auto__,map__60498,map__60498__$1,fmt,name_val,text,structure,override_norm_QMARK_,norm_case,norm_output,structure__$1,dataset_name,norm_config,set_state,supported_structures,struct_labels,state,default_norm_config,vega_list,loading_list_QMARK_,loading_dataset_QMARK_,selected_vega){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","select-import-format","bb-web-ds-tools.views.datasets/select-import-format",1464693858),f], null));
});})(i__60505,f,c__5647__auto__,size__5648__auto__,b__60506,s__60504__$2,temp__5825__auto__,map__60498,map__60498__$1,fmt,name_val,text,structure,override_norm_QMARK_,norm_case,norm_output,structure__$1,dataset_name,norm_config,set_state,supported_structures,struct_labels,state,default_norm_config,vega_list,loading_list_QMARK_,loading_dataset_QMARK_,selected_vega))
], null),bb_web_ds_tools.domain.formats.label(f)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),f], null)));

var G__60748 = (i__60505 + (1));
i__60505 = G__60748;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__60506),bb_web_ds_tools$views$datasets$importer_view_$_iter__60503(cljs.core.chunk_rest(s__60504__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__60506),null);
}
} else {
var f = cljs.core.first(s__60504__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"aria-pressed","aria-pressed",-1749058631),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,f),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,f))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):""),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (f,s__60504__$2,temp__5825__auto__,map__60498,map__60498__$1,fmt,name_val,text,structure,override_norm_QMARK_,norm_case,norm_output,structure__$1,dataset_name,norm_config,set_state,supported_structures,struct_labels,state,default_norm_config,vega_list,loading_list_QMARK_,loading_dataset_QMARK_,selected_vega){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","select-import-format","bb-web-ds-tools.views.datasets/select-import-format",1464693858),f], null));
});})(f,s__60504__$2,temp__5825__auto__,map__60498,map__60498__$1,fmt,name_val,text,structure,override_norm_QMARK_,norm_case,norm_output,structure__$1,dataset_name,norm_config,set_state,supported_structures,struct_labels,state,default_norm_config,vega_list,loading_list_QMARK_,loading_dataset_QMARK_,selected_vega))
], null),bb_web_ds_tools.domain.formats.label(f)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),f], null)),bb_web_ds_tools$views$datasets$importer_view_$_iter__60503(cljs.core.rest(s__60504__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(bb_web_ds_tools.domain.formats.dataset_import_formats);
})()], null)], null),new cljs.core.Keyword(null,"editor","editor",-989377770),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-col space-y-4 h-full"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"datasets-new-name",new cljs.core.Keyword(null,"class","class",-2030961996),"sr-only"], null),"Dataset Name"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),"datasets-new-name",new cljs.core.Keyword(null,"value","value",305978217),dataset_name,new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"Dataset Name",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60495_SHARP_){
return set_state(new cljs.core.Keyword(null,"name","name",1843675177),p1__60495_SHARP_.target.value);
})], null)], null)], null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center space-x-4 flex-wrap gap-y-2"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"role","role",-736691072),"group",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Data structure",new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-row items-baseline space-x-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary))], null),"Structure:"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$datasets$importer_view_$_iter__60507(s__60508){
return (new cljs.core.LazySeq(null,(function (){
var s__60508__$1 = s__60508;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__60508__$1);
if(temp__5825__auto__){
var s__60508__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__60508__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__60508__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__60510 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__60509 = (0);
while(true){
if((i__60509 < size__5648__auto__)){
var s = cljs.core._nth(c__5647__auto__,i__60509);
cljs.core.chunk_append(b__60510,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"aria-pressed","aria-pressed",-1749058631),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(structure__$1,s),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(!(cljs.core.contains_QMARK_(supported_structures,s))),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(structure__$1,s))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):(((!(cljs.core.contains_QMARK_(supported_structures,s))))?"hidden":"")),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__60509,s,c__5647__auto__,size__5648__auto__,b__60510,s__60508__$2,temp__5825__auto__,map__60498,map__60498__$1,fmt,name_val,text,structure,override_norm_QMARK_,norm_case,norm_output,structure__$1,dataset_name,norm_config,set_state,supported_structures,struct_labels,state,default_norm_config,vega_list,loading_list_QMARK_,loading_dataset_QMARK_,selected_vega){
return (function (){
return set_state(new cljs.core.Keyword(null,"structure","structure",1563832083),s);
});})(i__60509,s,c__5647__auto__,size__5648__auto__,b__60510,s__60508__$2,temp__5825__auto__,map__60498,map__60498__$1,fmt,name_val,text,structure,override_norm_QMARK_,norm_case,norm_output,structure__$1,dataset_name,norm_config,set_state,supported_structures,struct_labels,state,default_norm_config,vega_list,loading_list_QMARK_,loading_dataset_QMARK_,selected_vega))
], null),cljs.core.get.cljs$core$IFn$_invoke$arity$2(struct_labels,s)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),s], null)));

var G__60751 = (i__60509 + (1));
i__60509 = G__60751;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__60510),bb_web_ds_tools$views$datasets$importer_view_$_iter__60507(cljs.core.chunk_rest(s__60508__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__60510),null);
}
} else {
var s = cljs.core.first(s__60508__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"aria-pressed","aria-pressed",-1749058631),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(structure__$1,s),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(!(cljs.core.contains_QMARK_(supported_structures,s))),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(structure__$1,s))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):(((!(cljs.core.contains_QMARK_(supported_structures,s))))?"hidden":"")),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (s,s__60508__$2,temp__5825__auto__,map__60498,map__60498__$1,fmt,name_val,text,structure,override_norm_QMARK_,norm_case,norm_output,structure__$1,dataset_name,norm_config,set_state,supported_structures,struct_labels,state,default_norm_config,vega_list,loading_list_QMARK_,loading_dataset_QMARK_,selected_vega){
return (function (){
return set_state(new cljs.core.Keyword(null,"structure","structure",1563832083),s);
});})(s,s__60508__$2,temp__5825__auto__,map__60498,map__60498__$1,fmt,name_val,text,structure,override_norm_QMARK_,norm_case,norm_output,structure__$1,dataset_name,norm_config,set_state,supported_structures,struct_labels,state,default_norm_config,vega_list,loading_list_QMARK_,loading_dataset_QMARK_,selected_vega))
], null),cljs.core.get.cljs$core$IFn$_invoke$arity$2(struct_labels,s)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),s], null)),bb_web_ds_tools$views$datasets$importer_view_$_iter__60507(cljs.core.rest(s__60508__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"columnar","columnar",-1122999701),new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284),new cljs.core.Keyword(null,"row-arrays","row-arrays",1352579974),new cljs.core.Keyword(null,"tree","tree",-196312028),new cljs.core.Keyword(null,"lines","lines",-700165781),new cljs.core.Keyword(null,"raw","raw",1604651272)], null));
})()], null),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,new cljs.core.Keyword(null,"text","text",-1790561697)))?new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs text-gray-400 p-2 bg-black/10 rounded space-y-1"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),"Work directly on text files. Load as 'Lines' (split by newline) or 'Raw' (single text block)."], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono"], null),";; Example: Slurp (simulated via raw text)"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono"], null),"(def content (-> @user/datasets :ds-id :data first :text))"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono"], null),";; Example: Regex Match"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono"], null),"(re-seq #\"[0-9]+\" content)"], null)], null):null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"space-x-2 text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" items-center")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button_info,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return set_state(new cljs.core.Keyword(null,"text","text",-1790561697),bb_web_ds_tools.utils.dataset_processing.example_data.cljs$core$IFn$_invoke$arity$2(fmt,structure__$1));
})], null),"Load Local Example"], null),(cljs.core.truth_(cljs.core.deref(loading_dataset_QMARK_))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),"status",new cljs.core.Keyword(null,"class","class",-2030961996),"inline-flex items-center gap-2 text-xs text-yellow-500"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"progress","progress",244323547),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Fetching example dataset",new cljs.core.Keyword(null,"class","class",-2030961996),"w-16 h-2"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),"Fetching..."], null)], null):null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow"], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center gap-2"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),"CLI: ",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-black/20 p-1 rounded"], null),"bb -m dstools datasets convert"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary_hover)+" text-white px-4"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
var parsed = bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IFn$_invoke$arity$3(fmt,structure__$1,text);
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","add-dataset","bb-web-ds-tools.views.datasets/add-dataset",1462625692),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),dataset_name,new cljs.core.Keyword(null,"data","data",-232669377),parsed,new cljs.core.Keyword(null,"norm-config","norm-config",1030876611),norm_config], null)], null));
})], null),"Create"], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.card,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"p-2 space-y-2"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"datasets-override-norm",new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center space-x-2 mb-2 cursor-pointer"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),"datasets-override-norm",new cljs.core.Keyword(null,"type","type",1174270348),"checkbox",new cljs.core.Keyword(null,"class","class",-2030961996),"w-auto",new cljs.core.Keyword(null,"checked","checked",-50955819),override_norm_QMARK_,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (){
return set_state(new cljs.core.Keyword(null,"override-norm?","override-norm?",-1769899077),cljs.core.not(override_norm_QMARK_));
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-sm font-bold"], null),"Override Column Normalization"], null)], null),(cljs.core.truth_(override_norm_QMARK_)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center space-x-4"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"datasets-norm-case",new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs block mb-1 text-gray-400"], null),"Case"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),"datasets-norm-case",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm border rounded p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(new cljs.core.Keyword(null,"case","case",1143702196).cljs$core$IFn$_invoke$arity$1(norm_config)),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60496_SHARP_){
return set_state(new cljs.core.Keyword(null,"norm-case","norm-case",165299926),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(p1__60496_SHARP_.target.value));
})], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$datasets$importer_view_$_iter__60511(s__60512){
return (new cljs.core.LazySeq(null,(function (){
var s__60512__$1 = s__60512;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__60512__$1);
if(temp__5825__auto__){
var s__60512__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__60512__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__60512__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__60514 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__60513 = (0);
while(true){
if((i__60513 < size__5648__auto__)){
var c = cljs.core._nth(c__5647__auto__,i__60513);
cljs.core.chunk_append(b__60514,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(c)], null),cljs.core.name(c)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),c], null)));

var G__60755 = (i__60513 + (1));
i__60513 = G__60755;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__60514),bb_web_ds_tools$views$datasets$importer_view_$_iter__60511(cljs.core.chunk_rest(s__60512__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__60514),null);
}
} else {
var c = cljs.core.first(s__60512__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(c)], null),cljs.core.name(c)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),c], null)),bb_web_ds_tools$views$datasets$importer_view_$_iter__60511(cljs.core.rest(s__60512__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"snake_case","snake_case",-83605242),new cljs.core.Keyword(null,"CamelCase","CamelCase",989004190),new cljs.core.Keyword(null,"kebab-case","kebab-case",2130396283)], null));
})()], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"datasets-norm-output",new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs block mb-1 text-gray-400"], null),"Output"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),"datasets-norm-output",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm border rounded p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(new cljs.core.Keyword(null,"output","output",-1105869043).cljs$core$IFn$_invoke$arity$1(norm_config)),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60497_SHARP_){
return set_state(new cljs.core.Keyword(null,"norm-output","norm-output",2009733096),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(p1__60497_SHARP_.target.value));
})], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$datasets$importer_view_$_iter__60515(s__60516){
return (new cljs.core.LazySeq(null,(function (){
var s__60516__$1 = s__60516;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__60516__$1);
if(temp__5825__auto__){
var s__60516__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__60516__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__60516__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__60518 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__60517 = (0);
while(true){
if((i__60517 < size__5648__auto__)){
var o = cljs.core._nth(c__5647__auto__,i__60517);
cljs.core.chunk_append(b__60518,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(o)], null),cljs.core.name(o)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),o], null)));

var G__60756 = (i__60517 + (1));
i__60517 = G__60756;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__60518),bb_web_ds_tools$views$datasets$importer_view_$_iter__60515(cljs.core.chunk_rest(s__60516__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__60518),null);
}
} else {
var o = cljs.core.first(s__60516__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(o)], null),cljs.core.name(o)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),o], null)),bb_web_ds_tools$views$datasets$importer_view_$_iter__60515(cljs.core.rest(s__60516__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"string","string",-1989541586),new cljs.core.Keyword(null,"keyword","keyword",811389747),new cljs.core.Keyword(null,"symbol","symbol",-1038572696)], null));
})()], null)], null)], null):null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-grow "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" rounded overflow-hidden shadow-inner border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.editor.monaco_editor,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"value","value",305978217),text,new cljs.core.Keyword(null,"language","language",-1591107564),bb_web_ds_tools.domain.formats.monaco_language(fmt),new cljs.core.Keyword(null,"on-change","on-change",-732046149),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-new-dataset-state","bb-web-ds-tools.views.datasets/update-new-dataset-state",-1930125405),new cljs.core.Keyword(null,"text","text",-1790561697)], null)], null)], null)], null)], null)], null)], null);
});
});
/**
 * Renders a single data row.
 */
bb_web_ds_tools.views.datasets.data_row = (function bb_web_ds_tools$views$datasets$data_row(id,row,visible_columns){
var row_uuid = new cljs.core.Keyword(null,"_uuid","_uuid",797900280).cljs$core$IFn$_invoke$arity$1(row);
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tr,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),row_uuid,new cljs.core.Keyword(null,"class","class",-2030961996),"[content-visibility:auto] [contain-intrinsic-size:auto_none_auto_32px]"], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (col){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.td,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),col], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(col))+" cell"),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"bg-transparent focus:"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" rounded px-1 border-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1"),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.get.cljs$core$IFn$_invoke$arity$3(row,col,""),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60519_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-cell","bb-web-ds-tools.views.datasets/update-cell",-1975400601),id,row_uuid,col,p1__60519_SHARP_.target.value], null));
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
var map__60524 = dataset__$1;
var map__60524__$1 = cljs.core.__destructure_map(map__60524);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60524__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60524__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60524__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
var view_state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60524__$1,new cljs.core.Keyword(null,"view-state","view-state",-976675614));
var map__60525 = view_state;
var map__60525__$1 = cljs.core.__destructure_map(map__60525);
var page = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60525__$1,new cljs.core.Keyword(null,"page","page",849072397));
var rows_per_page = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60525__$1,new cljs.core.Keyword(null,"rows-per-page","rows-per-page",249655959));
var filters = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60525__$1,new cljs.core.Keyword(null,"filters","filters",974726919));
var hidden_columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60525__$1,new cljs.core.Keyword(null,"hidden-columns","hidden-columns",-1045524800));
var sort_col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60525__$1,new cljs.core.Keyword(null,"sort-col","sort-col",-718754882));
var sort_dir = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60525__$1,new cljs.core.Keyword(null,"sort-dir","sort-dir",35994757));
var map__60526 = bb_web_ds_tools.utils.dataset_processing.process_table_data(data,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(view_state,new cljs.core.Keyword(null,"columns","columns",1998437288),columns));
var map__60526__$1 = cljs.core.__destructure_map(map__60526);
var page_data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60526__$1,new cljs.core.Keyword(null,"page-data","page-data",1443840710));
var total_rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60526__$1,new cljs.core.Keyword(null,"total-rows","total-rows",1745495528));
var start_idx = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60526__$1,new cljs.core.Keyword(null,"start-idx","start-idx",-1600773745));
var end_idx = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60526__$1,new cljs.core.Keyword(null,"end-idx","end-idx",-85750788));
var visible_columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60526__$1,new cljs.core.Keyword(null,"visible-columns","visible-columns",1134718660));
var filtered_data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60526__$1,new cljs.core.Keyword(null,"filtered-data","filtered-data",732030032));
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
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"datasets-save-filtered-name",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"block text-sm font-medium mb-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),"New Dataset Name"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),"datasets-save-filtered-name",new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(new_dataset_name),new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60520_SHARP_){
return cljs.core.reset_BANG_(new_dataset_name,p1__60520_SHARP_.target.value);
}),new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),(function (p1__60521_SHARP_){
if(((cljs.core.not(p1__60521_SHARP_.isComposing)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("Escape",p1__60521_SHARP_.key)))){
return cljs.core.reset_BANG_(save_modal_open_QMARK_,false);
} else {
return null;
}
})], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"justify-end space-x-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.reset_BANG_(save_modal_open_QMARK_,false);
})], null),"Cancel"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"submit",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892)], null),"Save"], null)], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),"status",new cljs.core.Keyword(null,"class","class",-2030961996),"sr-only"], null),sort_announcement], null),new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-wrap gap-4 items-end "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar)+" p-2 rounded shadow-sm")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),rows_select_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"block text-sm font-medium "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" mb-2")], null),"Rows"], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.select,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),rows_select_id,new cljs.core.Keyword(null,"class","class",-2030961996),"py-1",new cljs.core.Keyword(null,"value","value",305978217),rows_per_page,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60522_SHARP_){
var temp__5825__auto__ = cljs.core.parse_long(p1__60522_SHARP_.target.value);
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
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.td,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),(""+"filter-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(col)),new cljs.core.Keyword(null,"class","class",-2030961996),"px-3 py-1.5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"search","search",1564939822),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+"Filter "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(col)))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-sm",new cljs.core.Keyword(null,"type","type",1174270348),"search",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+"Filter "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(col))),new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),(""+"Filter "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(col))+" (expr)"),new cljs.core.Keyword(null,"title","title",636505583),"Enter a value or a Clojure expression (e.g. #(> % 10))",new cljs.core.Keyword(null,"value","value",305978217),cljs.core.get.cljs$core$IFn$_invoke$arity$3(filters,col,""),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60523_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-filter","bb-web-ds-tools.views.datasets/set-filter",-1187705346),id,col,p1__60523_SHARP_.target.value], null));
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
var map__60527 = cljs.core.deref(export_state);
var map__60527__$1 = cljs.core.__destructure_map(map__60527);
var fmt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60527__$1,new cljs.core.Keyword(null,"fmt","fmt",332300772));
var struct = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60527__$1,new cljs.core.Keyword(null,"struct","struct",-1314558596));
var supported_structures = bb_web_ds_tools.domain.formats.supported_structures(fmt);
var preview = (function (){try{return bb_web_ds_tools.utils.dataset_processing.convert_data(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(dataset__$1),fmt,struct);
}catch (e60528){var e = e60528;
return (""+"Error: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e));
}})();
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
var vec__60529 = reagent.core.argv(this$);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60529,(0),null);
var ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60529,(1),null);
var map__60532 = cljs.core.deref(duck_sub);
var map__60532__$1 = cljs.core.__destructure_map(map__60532);
var sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60532__$1,new cljs.core.Keyword(null,"sql","sql",1251448786));
var sql_vfs_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60532__$1,new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627));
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
var map__60533 = cljs.core.deref(duck_sub);
var map__60533__$1 = cljs.core.__destructure_map(map__60533);
var status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60533__$1,new cljs.core.Keyword(null,"status","status",-1997798413));
var table_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60533__$1,new cljs.core.Keyword(null,"table-name","table-name",-2117866341));
var sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60533__$1,new cljs.core.Keyword(null,"sql","sql",1251448786));
var sql_vfs_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60533__$1,new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627));
var result = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60533__$1,new cljs.core.Keyword(null,"result","result",1415092211));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60533__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60533__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var tables = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60533__$1,new cljs.core.Keyword(null,"tables","tables",1334623052));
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
var status_cls = (function (){var G__60534 = status;
var G__60534__$1 = (((G__60534 instanceof cljs.core.Keyword))?G__60534.fqn:null);
switch (G__60534__$1) {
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
var status_lbl = (function (){var G__60535 = status;
var G__60535__$1 = (((G__60535 instanceof cljs.core.Keyword))?G__60535.fqn:null);
switch (G__60535__$1) {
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
var shown_rows = cljs.core.take.cljs$core$IFn$_invoke$arity$2(max_preview,rows);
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
})], null),"Run SQL"], null)], null)], null),((cljs.core.seq(tables))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-wrap items-center gap-1.5 text-xs"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),bb_web_ds_tools.theme.text_muted], null),"Registered:"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$datasets$duckdb_sql_view_$_iter__60536(s__60537){
return (new cljs.core.LazySeq(null,(function (){
var s__60537__$1 = s__60537;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__60537__$1);
if(temp__5825__auto__){
var s__60537__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__60537__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__60537__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__60539 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__60538 = (0);
while(true){
if((i__60538 < size__5648__auto__)){
var vec__60540 = cljs.core._nth(c__5647__auto__,i__60538);
var tname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60540,(0),null);
var info = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60540,(1),null);
cljs.core.chunk_append(b__60539,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-2 py-0.5 rounded font-mono border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" hover:opacity-90"),new cljs.core.Keyword(null,"title","title",636505583),"Load SELECT preview for this table",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__60538,vec__60540,tname,info,c__5647__auto__,size__5648__auto__,b__60539,s__60537__$2,temp__5825__auto__,map__60533,map__60533__$1,status,table_name,sql,sql_vfs_path,result,error,loading_QMARK_,tables,ds_table,active_tbl,target_sql_path,status_cls,status_lbl,cols,col_names,rows,max_preview,shown_rows,caption_id,duck_sub){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-set-sql","bb-web-ds-tools.views.datasets/duckdb-set-sql",1917914820),(""+"SELECT * FROM "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.quote_ident(tname))+" LIMIT 25")], null));
});})(i__60538,vec__60540,tname,info,c__5647__auto__,size__5648__auto__,b__60539,s__60537__$2,temp__5825__auto__,map__60533,map__60533__$1,status,table_name,sql,sql_vfs_path,result,error,loading_QMARK_,tables,ds_table,active_tbl,target_sql_path,status_cls,status_lbl,cols,col_names,rows,max_preview,shown_rows,caption_id,duck_sub))
], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tname)+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"row-count","row-count",1060167988).cljs$core$IFn$_invoke$arity$2(info,(0)))+")")], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),tname], null)));

var G__60762 = (i__60538 + (1));
i__60538 = G__60762;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__60539),bb_web_ds_tools$views$datasets$duckdb_sql_view_$_iter__60536(cljs.core.chunk_rest(s__60537__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__60539),null);
}
} else {
var vec__60543 = cljs.core.first(s__60537__$2);
var tname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60543,(0),null);
var info = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60543,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-2 py-0.5 rounded font-mono border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" hover:opacity-90"),new cljs.core.Keyword(null,"title","title",636505583),"Load SELECT preview for this table",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (vec__60543,tname,info,s__60537__$2,temp__5825__auto__,map__60533,map__60533__$1,status,table_name,sql,sql_vfs_path,result,error,loading_QMARK_,tables,ds_table,active_tbl,target_sql_path,status_cls,status_lbl,cols,col_names,rows,max_preview,shown_rows,caption_id,duck_sub){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-set-sql","bb-web-ds-tools.views.datasets/duckdb-set-sql",1917914820),(""+"SELECT * FROM "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.quote_ident(tname))+" LIMIT 25")], null));
});})(vec__60543,tname,info,s__60537__$2,temp__5825__auto__,map__60533,map__60533__$1,status,table_name,sql,sql_vfs_path,result,error,loading_QMARK_,tables,ds_table,active_tbl,target_sql_path,status_cls,status_lbl,cols,col_names,rows,max_preview,shown_rows,caption_id,duck_sub))
], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tname)+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"row-count","row-count",1060167988).cljs$core$IFn$_invoke$arity$2(info,(0)))+")")], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),tname], null)),bb_web_ds_tools$views$datasets$duckdb_sql_view_$_iter__60536(cljs.core.rest(s__60537__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(tables);
})()], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"h-44 shrink-0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" rounded overflow-hidden border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default))], null),cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.editor.monaco_editor,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"value","value",305978217),(function (){var or__5162__auto__ = sql;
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
})], null),"Send to Portal"], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"tab-index","tab-index",895755393),(0),new cljs.core.Keyword(null,"role","role",-736691072),"region",new cljs.core.Keyword(null,"aria-labelledby","aria-labelledby",1817118667),caption_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-grow overflow-auto "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_table_body)+" rounded shadow-md border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.table,cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"caption","caption",-855383902),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),caption_id,new cljs.core.Keyword(null,"class","class",-2030961996),"sr-only"], null),(""+"DuckDB SQL results for "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(active_tbl)+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"row-count","row-count",1060167988).cljs$core$IFn$_invoke$arity$2(result,cljs.core.count(rows)))+" rows)")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.thead,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"sticky top-0 z-10 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_table_head))], null),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tr,cljs.core.PersistentArrayMap.EMPTY], null),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (idx,cname){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.th,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"scope","scope",-439358418),"col"], null),cname], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null));
}),col_names))], null),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tbody,cljs.core.PersistentArrayMap.EMPTY], null),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (ridx,row){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tr,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"[content-visibility:auto] [contain-intrinsic-size:auto_none_auto_32px]"], null)], null),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (cidx,col){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.td,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono text-xs"], null),bb_web_ds_tools.views.datasets.format_sql_cell(cljs.core.get.cljs$core$IFn$_invoke$arity$2(row,col))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cidx], null));
}),cols));
}),shown_rows))], null)], null)], null):null)], null);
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
})], null),"Delete"], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"justify-between "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar)+" p-2 rounded shadow-sm m-4 mt-3 mb-0 shrink-0")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-baseline space-x-4"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Dataset name",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-2xl font-bold bg-transparent "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)+" border-b border-transparent "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_focus_accent)+" focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded"),new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset__$1),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60546_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-dataset-name","bb-web-ds-tools.views.datasets/update-dataset-name",798576715),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(dataset__$1),p1__60546_SHARP_.target.value], null));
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
})], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.dustbin_icon,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-5 h-5",new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null)], null)], null)], null)], null),(function (){var G__60547 = view_mode;
var G__60547__$1 = (((G__60547 instanceof cljs.core.Keyword))?G__60547.fqn:null);
switch (G__60547__$1) {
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
var len__5897__auto___60766 = arguments.length;
var i__5898__auto___60767 = (0);
while(true){
if((i__5898__auto___60767 < len__5897__auto___60766)){
args__5903__auto__.push((arguments[i__5898__auto___60767]));

var G__60768 = (i__5898__auto___60767 + (1));
i__5898__auto___60767 = G__60768;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return bb_web_ds_tools.views.datasets.dataset_list_item.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(bb_web_ds_tools.views.datasets.dataset_list_item.cljs$core$IFn$_invoke$arity$variadic = (function (id,ds,active_id,p__60553){
var vec__60554 = p__60553;
var on_request_delete = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60554,(0),null);
var editing_QMARK_ = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(false);
var temp_name = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds));
return (function() { 
var G__60769__delegate = function (id__$1,ds__$1,active_id__$1,p__60557){
var vec__60558 = p__60557;
var on_request_delete__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60558,(0),null);
var active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(id__$1,active_id__$1);
if(cljs.core.truth_(cljs.core.deref(editing_QMARK_))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-2 rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_focus))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center space-x-2",new cljs.core.Keyword(null,"on-submit","on-submit",1227871159),(function (e){
e.preventDefault();

re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-dataset-name","bb-web-ds-tools.views.datasets/update-dataset-name",798576715),id__$1,cljs.core.deref(temp_name)], null));

return cljs.core.reset_BANG_(editing_QMARK_,false);
})], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow h-6 text-sm py-0",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+"Rename dataset "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds__$1))),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(temp_name),new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60548_SHARP_){
return cljs.core.reset_BANG_(temp_name,p1__60548_SHARP_.target.value);
}),new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),(function (e){
if(cljs.core.truth_(e.isComposing)){
return null;
} else {
var G__60561 = e.key;
switch (G__60561) {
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
var G__60769 = function (id__$1,ds__$1,active_id__$1,var_args){
var p__60557 = null;
if (arguments.length > 3) {
var G__60774__i = 0, G__60774__a = new Array(arguments.length -  3);
while (G__60774__i < G__60774__a.length) {G__60774__a[G__60774__i] = arguments[G__60774__i + 3]; ++G__60774__i;}
  p__60557 = new cljs.core.IndexedSeq(G__60774__a,0,null);
} 
return G__60769__delegate.call(this,id__$1,ds__$1,active_id__$1,p__60557);};
G__60769.cljs$lang$maxFixedArity = 3;
G__60769.cljs$lang$applyTo = (function (arglist__60775){
var id__$1 = cljs.core.first(arglist__60775);
arglist__60775 = cljs.core.next(arglist__60775);
var ds__$1 = cljs.core.first(arglist__60775);
arglist__60775 = cljs.core.next(arglist__60775);
var active_id__$1 = cljs.core.first(arglist__60775);
var p__60557 = cljs.core.rest(arglist__60775);
return G__60769__delegate(id__$1,ds__$1,active_id__$1,p__60557);
});
G__60769.cljs$core$IFn$_invoke$arity$variadic = G__60769__delegate;
return G__60769;
})()
;
}));

(bb_web_ds_tools.views.datasets.dataset_list_item.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(bb_web_ds_tools.views.datasets.dataset_list_item.cljs$lang$applyTo = (function (seq60549){
var G__60550 = cljs.core.first(seq60549);
var seq60549__$1 = cljs.core.next(seq60549);
var G__60551 = cljs.core.first(seq60549__$1);
var seq60549__$2 = cljs.core.next(seq60549__$1);
var G__60552 = cljs.core.first(seq60549__$2);
var seq60549__$3 = cljs.core.next(seq60549__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__60550,G__60551,G__60552,seq60549__$3);
}));

/**
 * Renders the loaded datasets section embedded inside `workspace-explorer`.
 */
bb_web_ds_tools.views.datasets.dataset_list_section = (function bb_web_ds_tools$views$datasets$dataset_list_section(){
var state_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","dataset-list-state","bb-web-ds-tools.views.datasets/dataset-list-state",381011768)], null));
var delete_target = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
return (function (){
var map__60564 = cljs.core.deref(state_sub);
var map__60564__$1 = cljs.core.__destructure_map(map__60564);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60564__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var active_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60564__$1,new cljs.core.Keyword(null,"active-id","active-id",-59238656));
var vec__60565 = cljs.core.deref(delete_target);
var del_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60565,(0),null);
var del_ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60565,(1),null);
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
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.workspaces.persistence","save-datasets","bb-web-ds-tools.workspaces.persistence/save-datasets",-553694078)], null));
})], null),"Save All"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)),new cljs.core.Keyword(null,"title","title",636505583),"Load datasets from browser storage",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.workspaces.persistence","load-datasets","bb-web-ds-tools.workspaces.persistence/load-datasets",425111618)], null));
})], null),"Load All"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-full "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)+" justify-center"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","activate-new-dataset","bb-web-ds-tools.views.datasets/activate-new-dataset",-192561255)], null));
})], null),"+ New Dataset"], null),((cljs.core.seq(items))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ul","ul",-1349521403),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$datasets$dataset_list_section_$_iter__60568(s__60569){
return (new cljs.core.LazySeq(null,(function (){
var s__60569__$1 = s__60569;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__60569__$1);
if(temp__5825__auto__){
var s__60569__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__60569__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__60569__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__60571 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__60570 = (0);
while(true){
if((i__60570 < size__5648__auto__)){
var vec__60572 = cljs.core._nth(c__5647__auto__,i__60570);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60572,(0),null);
var ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60572,(1),null);
cljs.core.chunk_append(b__60571,cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.dataset_list_item,id,ds,active_id,((function (i__60570,vec__60572,id,ds,c__5647__auto__,size__5648__auto__,b__60571,s__60569__$2,temp__5825__auto__,map__60564,map__60564__$1,items,active_id,vec__60565,del_id,del_ds,del_title_id,state_sub,delete_target){
return (function (p1__60562_SHARP_,p2__60563_SHARP_){
return cljs.core.reset_BANG_(delete_target,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__60562_SHARP_,p2__60563_SHARP_], null));
});})(i__60570,vec__60572,id,ds,c__5647__auto__,size__5648__auto__,b__60571,s__60569__$2,temp__5825__auto__,map__60564,map__60564__$1,items,active_id,vec__60565,del_id,del_ds,del_title_id,state_sub,delete_target))
], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null)));

var G__60776 = (i__60570 + (1));
i__60570 = G__60776;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__60571),bb_web_ds_tools$views$datasets$dataset_list_section_$_iter__60568(cljs.core.chunk_rest(s__60569__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__60571),null);
}
} else {
var vec__60575 = cljs.core.first(s__60569__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60575,(0),null);
var ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60575,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.dataset_list_item,id,ds,active_id,((function (vec__60575,id,ds,s__60569__$2,temp__5825__auto__,map__60564,map__60564__$1,items,active_id,vec__60565,del_id,del_ds,del_title_id,state_sub,delete_target){
return (function (p1__60562_SHARP_,p2__60563_SHARP_){
return cljs.core.reset_BANG_(delete_target,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__60562_SHARP_,p2__60563_SHARP_], null));
});})(vec__60575,id,ds,s__60569__$2,temp__5825__auto__,map__60564,map__60564__$1,items,active_id,vec__60565,del_id,del_ds,del_title_id,state_sub,delete_target))
], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null)),bb_web_ds_tools$views$datasets$dataset_list_section_$_iter__60568(cljs.core.rest(s__60569__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(items);
})()], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted)+" italic px-1 py-1")], null),"No datasets"], null))], null);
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
var map__60580 = cljs.core.deref(state_sub);
var map__60580__$1 = cljs.core.__destructure_map(map__60580);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60580__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var active_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60580__$1,new cljs.core.Keyword(null,"active-id","active-id",-59238656));
var vec__60581 = cljs.core.deref(delete_target);
var del_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60581,(0),null);
var del_ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60581,(1),null);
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
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.workspaces.persistence","save-datasets","bb-web-ds-tools.workspaces.persistence/save-datasets",-553694078)], null));
})], null),"Save All"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)),new cljs.core.Keyword(null,"title","title",636505583),"Load datasets from browser storage",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.workspaces.persistence","load-datasets","bb-web-ds-tools.workspaces.persistence/load-datasets",425111618)], null));
})], null),"Load All"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-full "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)+" justify-center"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","activate-new-dataset","bb-web-ds-tools.views.datasets/activate-new-dataset",-192561255)], null));
})], null),"+ New Dataset"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow overflow-y-auto pt-4"], null),((cljs.core.seq(items))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ul","ul",-1349521403),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$datasets$dataset_list_$_iter__60584(s__60585){
return (new cljs.core.LazySeq(null,(function (){
var s__60585__$1 = s__60585;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__60585__$1);
if(temp__5825__auto__){
var s__60585__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__60585__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__60585__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__60587 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__60586 = (0);
while(true){
if((i__60586 < size__5648__auto__)){
var vec__60588 = cljs.core._nth(c__5647__auto__,i__60586);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60588,(0),null);
var ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60588,(1),null);
cljs.core.chunk_append(b__60587,cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.dataset_list_item,id,ds,active_id,((function (i__60586,vec__60588,id,ds,c__5647__auto__,size__5648__auto__,b__60587,s__60585__$2,temp__5825__auto__,map__60580,map__60580__$1,items,active_id,vec__60581,del_id,del_ds,del_title_id,state_sub,delete_target){
return (function (p1__60578_SHARP_,p2__60579_SHARP_){
return cljs.core.reset_BANG_(delete_target,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__60578_SHARP_,p2__60579_SHARP_], null));
});})(i__60586,vec__60588,id,ds,c__5647__auto__,size__5648__auto__,b__60587,s__60585__$2,temp__5825__auto__,map__60580,map__60580__$1,items,active_id,vec__60581,del_id,del_ds,del_title_id,state_sub,delete_target))
], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null)));

var G__60777 = (i__60586 + (1));
i__60586 = G__60777;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__60587),bb_web_ds_tools$views$datasets$dataset_list_$_iter__60584(cljs.core.chunk_rest(s__60585__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__60587),null);
}
} else {
var vec__60591 = cljs.core.first(s__60585__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60591,(0),null);
var ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60591,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.dataset_list_item,id,ds,active_id,((function (vec__60591,id,ds,s__60585__$2,temp__5825__auto__,map__60580,map__60580__$1,items,active_id,vec__60581,del_id,del_ds,del_title_id,state_sub,delete_target){
return (function (p1__60578_SHARP_,p2__60579_SHARP_){
return cljs.core.reset_BANG_(delete_target,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__60578_SHARP_,p2__60579_SHARP_], null));
});})(vec__60591,id,ds,s__60585__$2,temp__5825__auto__,map__60580,map__60580__$1,items,active_id,vec__60581,del_id,del_ds,del_title_id,state_sub,delete_target))
], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null)),bb_web_ds_tools$views$datasets$dataset_list_$_iter__60584(cljs.core.rest(s__60585__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(items);
})()], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted)+" italic p-2")], null),"No datasets"], null))], null)], null);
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
var latest_state = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var sync_vfs_tab_BANG_ = (function (){
var map__60595 = cljs.core.deref(latest_state);
var map__60595__$1 = cljs.core.__destructure_map(map__60595);
var curr_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60595__$1,new cljs.core.Keyword(null,"curr-path","curr-path",145126567));
var active_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60595__$1,new cljs.core.Keyword(null,"active-id","active-id",-59238656));
var active_dataset = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60595__$1,new cljs.core.Keyword(null,"active-dataset","active-dataset",771380472));
var active_sub_tab = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60595__$1,new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805));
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
var map__60596 = cljs.core.deref(state_sub);
var map__60596__$1 = cljs.core.__destructure_map(map__60596);
var active_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60596__$1,new cljs.core.Keyword(null,"active-id","active-id",-59238656));
var active_dataset = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60596__$1,new cljs.core.Keyword(null,"active-dataset","active-dataset",771380472));
var active_sub_tab = cljs.core.deref(view_tab_sub);
var duck_state = cljs.core.deref(duck_sub);
var new_ds_state = cljs.core.deref(new_ds_sub);
var items = cljs.core.deref(items_sub);
var curr_vfs_path = cljs.core.deref(active_vfs_sub);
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
cljs.core.reset_BANG_(latest_state,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"curr-path","curr-path",145126567),curr_vfs_path,new cljs.core.Keyword(null,"active-id","active-id",-59238656),active_id,new cljs.core.Keyword(null,"active-dataset","active-dataset",771380472),active_dataset,new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805),active_sub_tab], null));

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
}),new cljs.core.Keyword(null,"default-save-path","default-save-path",1065152302),new cljs.core.Keyword(null,"default-path","default-path",-1046856029).cljs$core$IFn$_invoke$arity$1(save_ctx),new cljs.core.Keyword(null,"on-save-as-file","on-save-as-file",-986079829),(function (p1__60594_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-active-buffer-to-vfs","bb-web-ds-tools.views.datasets/save-active-buffer-to-vfs",360113258),p1__60594_SHARP_], null));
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
