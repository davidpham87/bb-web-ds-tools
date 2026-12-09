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
var len__5897__auto___60532 = arguments.length;
var i__5898__auto___60533 = (0);
while(true){
if((i__5898__auto___60533 < len__5897__auto___60532)){
args__5903__auto__.push((arguments[i__5898__auto___60533]));

var G__60535 = (i__5898__auto___60533 + (1));
i__5898__auto___60533 = G__60535;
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
(bb_web_ds_tools.views.datasets.deep_merge.cljs$lang$applyTo = (function (seq60103){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq60103));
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
var row_xf = cljs.core.comp.cljs$core$IFn$_invoke$arity$3(cljs.core.map.cljs$core$IFn$_invoke$arity$1(coerce_row),cljs.core.map.cljs$core$IFn$_invoke$arity$1(norm_row),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p1__60114_SHARP_){
if(cljs.core.truth_(new cljs.core.Keyword(null,"_uuid","_uuid",797900280).cljs$core$IFn$_invoke$arity$1(p1__60114_SHARP_))){
return p1__60114_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__60114_SHARP_,new cljs.core.Keyword(null,"_uuid","_uuid",797900280),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid())));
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
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__60124_SHARP_){
return p1__60124_SHARP_.innerText;
}),cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(doc.querySelectorAll("a")));
})():cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.second,cljs.core.re_seq(/>([^<]+)<\/a>/,(function (){var or__5162__auto__ = html_content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})())));
return cljs.core.vec(cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.sorted_set(),cljs.core.filter.cljs$core$IFn$_invoke$arity$1((function (p1__60126_SHARP_){
return cljs.core.re_find(/\.(json|csv|tsv|md)$/,p1__60126_SHARP_);
})),matches));
}
});
/**
 * Finds an existing `[id item]` pair in `items` matching `norm-path` by `:vfs-path`,
 * or falling back to an unlinked item with matching `:name`.
 */
bb_web_ds_tools.views.datasets.find_dataset_for_vfs_path = (function bb_web_ds_tools$views$datasets$find_dataset_for_vfs_path(items,norm_path,file_name){
var or__5162__auto__ = cljs.core.some((function (p__60149){
var vec__60151 = p__60149;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60151,(0),null);
var item = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60151,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(item),norm_path)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,item], null);
} else {
return null;
}
}),items);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.some((function (p__60156){
var vec__60158 = p__60156;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60158,(0),null);
var item = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60158,(1),null);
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
}catch (e60164){var _ = e60164;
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
bb_web_ds_tools.views.datasets.compute_save_context = (function bb_web_ds_tools$views$datasets$compute_save_context(p__60192){
var map__60193 = p__60192;
var map__60193__$1 = cljs.core.__destructure_map(map__60193);
var active_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60193__$1,new cljs.core.Keyword(null,"active-id","active-id",-59238656));
var active_dataset = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60193__$1,new cljs.core.Keyword(null,"active-dataset","active-dataset",771380472));
var sql_mode_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60193__$1,new cljs.core.Keyword(null,"sql-mode?","sql-mode?",1723513541));
var duck_state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60193__$1,new cljs.core.Keyword(null,"duck-state","duck-state",1827747789));
var new_ds_state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60193__$1,new cljs.core.Keyword(null,"new-ds-state","new-ds-state",-356645911));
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
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","http-fetch-text","bb-web-ds-tools.views.datasets/http-fetch-text",638643166),(function (p__60200){
var map__60201 = p__60200;
var map__60201__$1 = cljs.core.__destructure_map(map__60201);
var url = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60201__$1,new cljs.core.Keyword(null,"url","url",276297046));
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60201__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60201__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","initialize","bb-web-ds-tools.views.datasets/initialize",2092636843),(function (p__60210,_){
var map__60211 = p__60210;
var map__60211__$1 = cljs.core.__destructure_map(map__60211);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60211__$1,new cljs.core.Keyword(null,"db","db",993250759));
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
})()], 0)),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),(function (p1__60209_SHARP_){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60209_SHARP_], 0));
})));
var G__60216 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),new_db], null);
if((((vega_list == null)) && (((cljs.core.not(loading_list_QMARK_)) && ((typeof fetch !== 'undefined')))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60216,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-datasets","bb-web-ds-tools.views.datasets/fetch-vega-datasets",202932363)], null));
} else {
return G__60216;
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
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset","bb-web-ds-tools.views.datasets/active-dataset",366618334),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","items","bb-web-ds-tools.views.datasets/items",-2099094664)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset-id","bb-web-ds-tools.views.datasets/active-dataset-id",-1144874757)], null),(function (p__60222){
var vec__60223 = p__60222;
var items = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60223,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60223,(1),null);
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(items,id);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","dataset-list-state","bb-web-ds-tools.views.datasets/dataset-list-state",381011768),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","items","bb-web-ds-tools.views.datasets/items",-2099094664)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset-id","bb-web-ds-tools.views.datasets/active-dataset-id",-1144874757)], null),(function (p__60228,_){
var vec__60229 = p__60228;
var items = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60229,(0),null);
var active_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60229,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"items","items",1031954938),items,new cljs.core.Keyword(null,"active-id","active-id",-59238656),active_id], null);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","panel-state","bb-web-ds-tools.views.datasets/panel-state",-1661363564),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset-id","bb-web-ds-tools.views.datasets/active-dataset-id",-1144874757)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","active-dataset","bb-web-ds-tools.views.datasets/active-dataset",366618334)], null),(function (p__60232,_){
var vec__60233 = p__60232;
var active_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60233,(0),null);
var active_dataset = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60233,(1),null);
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
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-active-dataset-id","bb-web-ds-tools.views.datasets/set-active-dataset-id",1361188762),(function (db,p__60240){
var vec__60241 = p__60240;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60241,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60241,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),id);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-view-tab","bb-web-ds-tools.views.datasets/set-view-tab",-1131698103),(function (db,p__60247){
var vec__60248 = p__60247;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60248,(0),null);
var tab = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60248,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),tab);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","select-dataset-item","bb-web-ds-tools.views.datasets/select-dataset-item",-522171942),(function (p__60252,p__60253){
var map__60254 = p__60252;
var map__60254__$1 = cljs.core.__destructure_map(map__60254);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60254__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60255 = p__60253;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60255,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60255,(1),null);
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","activate-new-dataset","bb-web-ds-tools.views.datasets/activate-new-dataset",-192561255),(function (p__60261,_){
var map__60262 = p__60261;
var map__60262__$1 = cljs.core.__destructure_map(map__60262);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60262__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vfs_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.vfs.state.vfs_db_key);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),new cljs.core.Keyword(null,"new","new",-2085437848)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627)], null),null),new cljs.core.Keyword(null,"fx","fx",-1237829572),(cljs.core.truth_(vfs_val)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","activate-scratch","bb-web-ds-tools.vfs.state/activate-scratch",-1799130596),new cljs.core.Keyword(null,"datasets","datasets",1896364419)], null)], null)], null):cljs.core.PersistentVector.EMPTY)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-new-dataset-state","bb-web-ds-tools.views.datasets/update-new-dataset-state",-1930125405),(function (db,p__60263){
var vec__60264 = p__60263;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60264,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60264,(1),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60264,(2),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"new-dataset-state","new-dataset-state",1109324301),k], null),v);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","select-import-format","bb-web-ds-tools.views.datasets/select-import-format",1464693858),(function (db,p__60267){
var vec__60268 = p__60267;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60268,(0),null);
var fmt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60268,(1),null);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$variadic(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"new-dataset-state","new-dataset-state",1109324301)], null),cljs.core.assoc,new cljs.core.Keyword(null,"format","format",-1306924766),fmt,new cljs.core.Keyword(null,"structure","structure",1563832083),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.domain.formats.default_structure(fmt)], 0));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","add-dataset","bb-web-ds-tools.views.datasets/add-dataset",1462625692),(function (db,p__60271){
var vec__60272 = p__60271;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60272,(0),null);
var map__60275 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60272,(1),null);
var map__60275__$1 = cljs.core.__destructure_map(map__60275);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60275__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60275__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60275__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var norm_config = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60275__$1,new cljs.core.Keyword(null,"norm-config","norm-config",1030876611));
var vfs_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60275__$1,new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494));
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
var map__60276 = bb_web_ds_tools.views.datasets.prepare_dataset_rows(data,norm_config);
var map__60276__$1 = cljs.core.__destructure_map(map__60276);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60276__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60276__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
var existing_ds = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id], null));
var view_state = cljs.core.get.cljs$core$IFn$_invoke$arity$3(existing_ds,new cljs.core.Keyword(null,"view-state","view-state",-976675614),bb_web_ds_tools.views.datasets.default_view_state());
var resolved_vfs = (function (){var or__5162__auto__ = vfs_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(existing_ds);
}
})();
return cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id], null),(function (){var G__60277 = new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),ds_id,new cljs.core.Keyword(null,"name","name",1843675177),(function (){var or__5162__auto__ = name;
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
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60277,new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494),resolved_vfs);
} else {
return G__60277;
}
})()),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),ds_id),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","delete-dataset","bb-web-ds-tools.views.datasets/delete-dataset",243110744),(function (db,p__60278){
var vec__60279 = p__60278;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60279,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60279,(1),null);
return cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),cljs.core.dissoc,id),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),new cljs.core.Keyword(null,"new","new",-2085437848)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","remove-dataset-item","bb-web-ds-tools.views.datasets/remove-dataset-item",1377351166),(function (p__60282,p__60283){
var map__60284 = p__60282;
var map__60284__$1 = cljs.core.__destructure_map(map__60284);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60284__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60285 = p__60283;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60285,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60285,(1),null);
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
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),(function (){var G__60288 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","delete-dataset","bb-web-ds-tools.views.datasets/delete-dataset",243110744),id], null)], null)], null);
if(cljs.core.truth_(clear_tab_QMARK_)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__60288,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","activate-scratch","bb-web-ds-tools.vfs.state/activate-scratch",-1799130596),new cljs.core.Keyword(null,"datasets","datasets",1896364419)], null)], null));
} else {
return G__60288;
}
})()], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","open-vfs-file","bb-web-ds-tools.views.datasets/open-vfs-file",1553605296),(function (p__60290,p__60291){
var map__60292 = p__60290;
var map__60292__$1 = cljs.core.__destructure_map(map__60292);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60292__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60293 = p__60291;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60293,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60293,(1),null);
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
var map__60296 = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res);
var map__60296__$1 = cljs.core.__destructure_map(map__60296);
var norm_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60296__$1,new cljs.core.Keyword("file","path","file/path",-191335748));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60296__$1,new cljs.core.Keyword("file","name","file/name",1848919477));
var content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60296__$1,new cljs.core.Keyword("file","content","file/content",12680964));
var format = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60296__$1,new cljs.core.Keyword("file","format","file/format",-1320554930));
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
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60289_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60289_SHARP_], 0)),new cljs.core.Keyword(null,"sql","sql",1251448786),(function (){var or__5162__auto__ = content;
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
var vec__60297 = existing;
var ds_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60297,(0),null);
var ds_item = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60297,(1),null);
var updated_item = (function (){var G__60300 = ds_item;
if((new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(ds_item) == null)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60300,new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494),norm_path);
} else {
return G__60300;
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
var map__60301 = bb_web_ds_tools.views.datasets.prepare_dataset_rows(parsed,null);
var map__60301__$1 = cljs.core.__destructure_map(map__60301);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60301__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60301__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
var ds_id = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid()));
var new_ds = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),ds_id,new cljs.core.Keyword(null,"name","name",1843675177),file_name,new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494),norm_path,new cljs.core.Keyword(null,"data","data",-232669377),rows,new cljs.core.Keyword(null,"columns","columns",1998437288),columns,new cljs.core.Keyword(null,"view-state","view-state",-976675614),bb_web_ds_tools.views.datasets.default_view_state()], null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id], null),new_ds),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null),ds_id),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627)], null),null),new cljs.core.Keyword(null,"fx","fx",-1237829572),open_tab_fx], null);
}
}
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-sql-vfs-path","bb-web-ds-tools.views.datasets/set-sql-vfs-path",167206650),(function (db,p__60302){
var vec__60303 = p__60302;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60303,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60303,(1),null);
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627)], null),path),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805)], null),new cljs.core.Keyword(null,"sql","sql",1251448786));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-dataset-vfs-path","bb-web-ds-tools.views.datasets/set-dataset-vfs-path",-745797105),(function (db,p__60306){
var vec__60307 = p__60306;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60307,(0),null);
var ds_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60307,(1),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60307,(2),null);
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id], null)))){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),ds_id,new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494)], null),path);
} else {
return db;
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-sql-to-vfs","bb-web-ds-tools.views.datasets/save-sql-to-vfs",2120323234),(function (p__60310,p__60311){
var map__60312 = p__60310;
var map__60312__$1 = cljs.core.__destructure_map(map__60312);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60312__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60313 = p__60311;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60313,(0),null);
var save_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60313,(1),null);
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-dataset-to-vfs","bb-web-ds-tools.views.datasets/save-dataset-to-vfs",35864005),(function (p__60316,p__60317){
var map__60318 = p__60316;
var map__60318__$1 = cljs.core.__destructure_map(map__60318);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60318__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60319 = p__60317;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60319,(0),null);
var ds_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60319,(1),null);
var save_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60319,(2),null);
var override_content = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60319,(3),null);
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-new-buffer-to-vfs","bb-web-ds-tools.views.datasets/save-new-buffer-to-vfs",-949055063),(function (p__60322,p__60323){
var map__60324 = p__60322;
var map__60324__$1 = cljs.core.__destructure_map(map__60324);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60324__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60325 = p__60323;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60325,(0),null);
var save_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60325,(1),null);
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-active-buffer-to-vfs","bb-web-ds-tools.views.datasets/save-active-buffer-to-vfs",360113258),(function (p__60328,p__60329){
var map__60330 = p__60328;
var map__60330__$1 = cljs.core.__destructure_map(map__60330);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60330__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60331 = p__60329;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60331,(0),null);
var save_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60331,(1),null);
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
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-dataset-name","bb-web-ds-tools.views.datasets/update-dataset-name",798576715),(function (db,p__60334){
var vec__60335 = p__60334;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60335,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60335,(1),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60335,(2),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),id,new cljs.core.Keyword(null,"name","name",1843675177)], null),name);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","patch-datasets","bb-web-ds-tools.views.datasets/patch-datasets",-67060040),(function (db,p__60339){
var vec__60340 = p__60339;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60340,(0),null);
var patch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60340,(1),null);
var removed_keys = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60340,(2),null);
var G__60343 = cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),cljs.core.merge,patch);
if(cljs.core.seq(removed_keys)){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(G__60343,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),(function (p1__60338_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc,p1__60338_SHARP_,removed_keys);
}));
} else {
return G__60343;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","patch-datasets-from-r","bb-web-ds-tools.views.datasets/patch-datasets-from-r",-125752359),(function (db,p__60344){
var vec__60345 = p__60344;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60345,(0),null);
var r_datasets = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60345,(1),null);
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
var map__60348 = bb_web_ds_tools.views.datasets.prepare_dataset_rows(raw_rows,null);
var map__60348__$1 = cljs.core.__destructure_map(map__60348);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60348__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60348__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,id,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),id,new cljs.core.Keyword(null,"name","name",1843675177),ds_name_str,new cljs.core.Keyword(null,"data","data",-232669377),rows,new cljs.core.Keyword(null,"columns","columns",1998437288),columns,new cljs.core.Keyword(null,"view-state","view-state",-976675614),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(current_items,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,new cljs.core.Keyword(null,"view-state","view-state",-976675614)], null),bb_web_ds_tools.views.datasets.default_view_state())], null));
}),cljs.core.PersistentArrayMap.EMPTY,r_datasets);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),cljs.core.merge,updates);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-cell","bb-web-ds-tools.views.datasets/update-cell",-1975400601),(function (db,p__60349){
var vec__60350 = p__60349;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60350,(0),null);
var dataset_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60350,(1),null);
var row_uuid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60350,(2),null);
var col_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60350,(3),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60350,(4),null);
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
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-view-state","bb-web-ds-tools.views.datasets/update-view-state",951614371),(function (db,p__60353){
var vec__60354 = p__60353;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60354,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60354,(1),null);
var key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60354,(2),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60354,(3),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),id,new cljs.core.Keyword(null,"view-state","view-state",-976675614),key], null),value);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","toggle-sort","bb-web-ds-tools.views.datasets/toggle-sort",-1133753569),(function (db,p__60357){
var vec__60358 = p__60357;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60358,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60358,(1),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60358,(2),null);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),id,new cljs.core.Keyword(null,"view-state","view-state",-976675614)], null),(function (p__60361){
var map__60362 = p__60361;
var map__60362__$1 = cljs.core.__destructure_map(map__60362);
var vs = map__60362__$1;
var sort_col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60362__$1,new cljs.core.Keyword(null,"sort-col","sort-col",-718754882));
var sort_dir = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60362__$1,new cljs.core.Keyword(null,"sort-dir","sort-dir",35994757));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(vs,new cljs.core.Keyword(null,"sort-col","sort-col",-718754882),col,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"sort-dir","sort-dir",35994757),((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(sort_col,col)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(sort_dir,new cljs.core.Keyword(null,"asc","asc",356854569)))))?new cljs.core.Keyword(null,"desc","desc",2093485764):new cljs.core.Keyword(null,"asc","asc",356854569))], 0));
}));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-filter","bb-web-ds-tools.views.datasets/set-filter",-1187705346),(function (db,p__60363){
var vec__60364 = p__60363;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60364,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60364,(1),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60364,(2),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60364,(3),null);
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-datasets","bb-web-ds-tools.views.datasets/fetch-vega-datasets",202932363),(function (p__60367,_){
var map__60368 = p__60367;
var map__60368__$1 = cljs.core.__destructure_map(map__60368);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60368__$1,new cljs.core.Keyword(null,"db","db",993250759));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"loading-vega-list?","loading-vega-list?",-1403989695)], null),true),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","http-fetch-text","bb-web-ds-tools.views.datasets/http-fetch-text",638643166),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"url","url",276297046),"https://cdn.jsdelivr.net/npm/vega-datasets/data/",new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","receive-vega-datasets","bb-web-ds-tools.views.datasets/receive-vega-datasets",-736628262)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-datasets-failed","bb-web-ds-tools.views.datasets/fetch-vega-datasets-failed",-497417640)], null)], null)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-datasets-failed","bb-web-ds-tools.views.datasets/fetch-vega-datasets-failed",-497417640),(function (db,_){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"loading-vega-list?","loading-vega-list?",-1403989695)], null),false);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","receive-vega-datasets","bb-web-ds-tools.views.datasets/receive-vega-datasets",-736628262),(function (db,p__60369){
var vec__60370 = p__60369;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60370,(0),null);
var html_content = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60370,(1),null);
var filenames = bb_web_ds_tools.views.datasets.parse_vega_links(html_content);
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"vega-datasets-list","vega-datasets-list",-841202224)], null),filenames),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"loading-vega-list?","loading-vega-list?",-1403989695)], null),false);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-dataset","bb-web-ds-tools.views.datasets/fetch-vega-dataset",1814090652),(function (p__60373,p__60374){
var map__60375 = p__60373;
var map__60375__$1 = cljs.core.__destructure_map(map__60375);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60375__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60376 = p__60374;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60376,(0),null);
var filename = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60376,(1),null);
var req_id = (cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"vega-fetch-req-id","vega-fetch-req-id",841103775)], null),(0)) + (1));
var url = (""+"https://cdn.jsdelivr.net/npm/vega-datasets@3/data/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(filename));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"loading-vega-dataset?","loading-vega-dataset?",-1002270211)], null),true),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"vega-fetch-req-id","vega-fetch-req-id",841103775)], null),req_id),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","http-fetch-text","bb-web-ds-tools.views.datasets/http-fetch-text",638643166),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"url","url",276297046),url,new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","receive-vega-dataset-content","bb-web-ds-tools.views.datasets/receive-vega-dataset-content",-385162532),filename,req_id], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-dataset-failed","bb-web-ds-tools.views.datasets/fetch-vega-dataset-failed",543137509),req_id], null)], null)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-dataset-failed","bb-web-ds-tools.views.datasets/fetch-vega-dataset-failed",543137509),(function (db,p__60379){
var vec__60380 = p__60379;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60380,(0),null);
var req_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60380,(1),null);
var _err = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60380,(2),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(req_id,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"vega-fetch-req-id","vega-fetch-req-id",841103775)], null)))){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"loading-vega-dataset?","loading-vega-dataset?",-1002270211)], null),false);
} else {
return db;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","receive-vega-dataset-content","bb-web-ds-tools.views.datasets/receive-vega-dataset-content",-385162532),(function (db,p__60383){
var vec__60384 = p__60383;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60384,(0),null);
var filename = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60384,(1),null);
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60384,(2),null);
var b = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60384,(3),null);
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
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-init-fx","bb-web-ds-tools.views.datasets/duckdb-init-fx",-963474126),(function (p__60387){
var map__60388 = p__60387;
var map__60388__$1 = cljs.core.__destructure_map(map__60388);
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60388__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60388__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
return bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0().then((function (_){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_success,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"tables","tables",1334623052),bb_web_ds_tools.runtime.duckdb.registered_tables()], null)));
})).catch((function (err){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_failure,bb_web_ds_tools.views.datasets.js_error_message(err)));
}));
}));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-sync-fx","bb-web-ds-tools.views.datasets/duckdb-sync-fx",-447048923),(function (p__60389){
var map__60390 = p__60389;
var map__60390__$1 = cljs.core.__destructure_map(map__60390);
var table_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60390__$1,new cljs.core.Keyword(null,"table-name","table-name",-2117866341));
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60390__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60390__$1,new cljs.core.Keyword(null,"sql","sql",1251448786));
var preview_sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60390__$1,new cljs.core.Keyword(null,"preview-sql","preview-sql",1215822704));
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60390__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60390__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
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
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-query-fx","bb-web-ds-tools.views.datasets/duckdb-query-fx",762834126),(function (p__60391){
var map__60392 = p__60391;
var map__60392__$1 = cljs.core.__destructure_map(map__60392);
var sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60392__$1,new cljs.core.Keyword(null,"sql","sql",1251448786));
var auto_sync = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60392__$1,new cljs.core.Keyword(null,"auto-sync","auto-sync",-1923672032));
var table_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60392__$1,new cljs.core.Keyword(null,"table-name","table-name",-2117866341));
var summarize_table = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60392__$1,new cljs.core.Keyword(null,"summarize-table","summarize-table",-1405068839));
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60392__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60392__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
return (cljs.core.truth_(auto_sync)?bb_web_ds_tools.runtime.duckdb.register_rows_BANG_(new cljs.core.Keyword(null,"table-name","table-name",-2117866341).cljs$core$IFn$_invoke$arity$1(auto_sync),new cljs.core.Keyword(null,"rows","rows",850049680).cljs$core$IFn$_invoke$arity$1(auto_sync)):bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0()).then((function (_){
if(cljs.core.truth_(summarize_table)){
return bb_web_ds_tools.runtime.duckdb.summarize_table_BANG_(summarize_table);
} else {
return bb_web_ds_tools.runtime.duckdb.query_BANG_(sql);
}
})).then((function (res){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_success,(function (){var G__60393 = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"result","result",1415092211),res,new cljs.core.Keyword(null,"tables","tables",1334623052),bb_web_ds_tools.runtime.duckdb.registered_tables()], null);
if(cljs.core.truth_(table_name)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60393,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),table_name);
} else {
return G__60393;
}
})()));
})).catch((function (err){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_failure,bb_web_ds_tools.views.datasets.js_error_message(err)));
}));
}));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-import-csv-fx","bb-web-ds-tools.views.datasets/duckdb-import-csv-fx",65390022),(function (p__60394){
var map__60395 = p__60394;
var map__60395__$1 = cljs.core.__destructure_map(map__60395);
var file_or_text = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60395__$1,new cljs.core.Keyword(null,"file-or-text","file-or-text",1743782664));
var table_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60395__$1,new cljs.core.Keyword(null,"table-name","table-name",-2117866341));
var preview_sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60395__$1,new cljs.core.Keyword(null,"preview-sql","preview-sql",1215822704));
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60395__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60395__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-set-sql","bb-web-ds-tools.views.datasets/duckdb-set-sql",1917914820),(function (p__60396,p__60397){
var map__60398 = p__60396;
var map__60398__$1 = cljs.core.__destructure_map(map__60398);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60398__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60399 = p__60397;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60399,(0),null);
var sql = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60399,(1),null);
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
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929),(function (db,p__60402){
var vec__60403 = p__60402;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60403,(0),null);
var payload = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60403,(1),null);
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
var G__60406 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,st], 0)),new cljs.core.Keyword(null,"status","status",-1997798413),status,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),null], 0));
var G__60406__$1 = (((!((res == null))))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60406,new cljs.core.Keyword(null,"result","result",1415092211),res):G__60406);
var G__60406__$2 = (((!((table_name == null))))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60406__$1,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),table_name):G__60406__$1);
var G__60406__$3 = (((!((tables == null))))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60406__$2,new cljs.core.Keyword(null,"tables","tables",1334623052),tables):G__60406__$2);
if((!((sql == null)))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60406__$3,new cljs.core.Keyword(null,"sql","sql",1251448786),sql);
} else {
return G__60406__$3;
}
}));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472),(function (db,p__60407){
var vec__60408 = p__60407;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60408,(0),null);
var err = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60408,(1),null);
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-init","bb-web-ds-tools.views.datasets/duckdb-init",-1399876471),(function (p__60412,_){
var map__60413 = p__60412;
var map__60413__$1 = cljs.core.__destructure_map(map__60413);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60413__$1,new cljs.core.Keyword(null,"db","db",993250759));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60411_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60411_SHARP_], 0)),new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"initializing","initializing",1479340450),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"error","error",-978969032),null], 0));
})),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-init-fx","bb-web-ds-tools.views.datasets/duckdb-init-fx",-963474126),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472)], null)], null)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-sync-active","bb-web-ds-tools.views.datasets/duckdb-sync-active",-267872903),(function (p__60416,_){
var map__60417 = p__60416;
var map__60417__$1 = cljs.core.__destructure_map(map__60417);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60417__$1,new cljs.core.Keyword(null,"db","db",993250759));
var active_id = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"active-dataset-id","active-dataset-id",-735937827)], null));
var active_ds = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938),active_id], null));
var rows = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(active_ds);
if((((active_ds == null)) || (cljs.core.empty_QMARK_(rows)))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60414_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60414_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),"No active dataset rows to sync to DuckDB."], 0));
}))], null);
} else {
var safe_name = bb_web_ds_tools.runtime.duckdb.sanitize_table_name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(active_ds));
var current_sql = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"sql","sql",1251448786)], null));
var blank_sql_QMARK_ = clojure.string.blank_QMARK_(current_sql);
var preview_sql = (""+"SELECT * FROM "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.quote_ident(safe_name))+" LIMIT 25");
var next_sql = ((blank_sql_QMARK_)?preview_sql:current_sql);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60415_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60415_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"sql","sql",1251448786),next_sql], 0));
})),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-sync-fx","bb-web-ds-tools.views.datasets/duckdb-sync-fx",-447048923),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"rows","rows",850049680),rows,new cljs.core.Keyword(null,"sql","sql",1251448786),next_sql,new cljs.core.Keyword(null,"preview-sql","preview-sql",1215822704),((blank_sql_QMARK_)?preview_sql:null),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472)], null)], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-run-query","bb-web-ds-tools.views.datasets/duckdb-run-query",-859815014),(function (p__60420,p__60421){
var map__60422 = p__60420;
var map__60422__$1 = cljs.core.__destructure_map(map__60422);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60422__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60423 = p__60421;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60423,(0),null);
var sql_override = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60423,(1),null);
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
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60418_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60418_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),"Enter a SQL query to execute."], 0));
}))], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60419_SHARP_){
var G__60426 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60419_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"sql","sql",1251448786),sql], 0));
if(cljs.core.truth_(table_name)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__60426,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),table_name);
} else {
return G__60426;
}
})),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-query-fx","bb-web-ds-tools.views.datasets/duckdb-query-fx",762834126),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"sql","sql",1251448786),sql,new cljs.core.Keyword(null,"auto-sync","auto-sync",-1923672032),auto_sync,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),table_name,new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472)], null)], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-summarize","bb-web-ds-tools.views.datasets/duckdb-summarize",-1651013438),(function (p__60429,p__60430){
var map__60431 = p__60429;
var map__60431__$1 = cljs.core.__destructure_map(map__60431);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60431__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60432 = p__60430;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60432,(0),null);
var table_override = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60432,(1),null);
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
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60427_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60427_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),"No table available to summarize."], 0));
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
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60428_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60428_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"sql","sql",1251448786),sql], 0));
})),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-query-fx","bb-web-ds-tools.views.datasets/duckdb-query-fx",762834126),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"sql","sql",1251448786),sql,new cljs.core.Keyword(null,"auto-sync","auto-sync",-1923672032),auto_sync,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"summarize-table","summarize-table",-1405068839),safe_name,new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472)], null)], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-import-csv-file","bb-web-ds-tools.views.datasets/duckdb-import-csv-file",-1130916892),(function (p__60436,p__60437){
var map__60438 = p__60436;
var map__60438__$1 = cljs.core.__destructure_map(map__60438);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60438__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60439 = p__60437;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60439,(0),null);
var file_or_opts = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60439,(1),null);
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
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),(function (p1__60435_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.datasets.default_duckdb_state,p1__60435_SHARP_], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"sql","sql",1251448786),preview_sql], 0));
})),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-import-csv-fx","bb-web-ds-tools.views.datasets/duckdb-import-csv-fx",65390022),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"file-or-text","file-or-text",1743782664),file_or_opts,new cljs.core.Keyword(null,"table-name","table-name",-2117866341),safe_name,new cljs.core.Keyword(null,"preview-sql","preview-sql",1215822704),preview_sql,new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-result","bb-web-ds-tools.views.datasets/duckdb-result",2043967929)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-error","bb-web-ds-tools.views.datasets/duckdb-error",-331683472)], null)], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-save-result-as-dataset","bb-web-ds-tools.views.datasets/duckdb-save-result-as-dataset",646323168),(function (p__60442,p__60443){
var map__60444 = p__60442;
var map__60444__$1 = cljs.core.__destructure_map(map__60444);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60444__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__60445 = p__60443;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60445,(0),null);
var custom_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60445,(1),null);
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-send-to-portal","bb-web-ds-tools.views.datasets/duckdb-send-to-portal",142772923),(function (p__60448,_){
var map__60449 = p__60448;
var map__60449__$1 = cljs.core.__destructure_map(map__60449);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60449__$1,new cljs.core.Keyword(null,"db","db",993250759));
var temp__5823__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","datasets","bb-web-ds-tools.views.datasets/datasets",-1461208347),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.Keyword(null,"rows","rows",850049680)], null));
if(cljs.core.truth_(temp__5823__auto__)){
var rows = temp__5823__auto__;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),rows,new cljs.core.Keyword("portal.viewer","table","portal.viewer/table",-566304232)], null)], null)], null)], null);
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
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
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"relative group"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" px-4 py-2 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default))], null),"Select Columns"], null),cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"absolute hidden group-hover:block "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" p-2 rounded shadow-lg z-10 w-48 max-h-60 overflow-y-auto")], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (col){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center space-x-2 p-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"checkbox",new cljs.core.Keyword(null,"class","class",-2030961996),"w-auto",new cljs.core.Keyword(null,"checked","checked",-50955819),(!(cljs.core.contains_QMARK_(hidden_set,col))),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (){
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
return (function (){
var map__60454 = cljs.core.deref(state);
var map__60454__$1 = cljs.core.__destructure_map(map__60454);
var fmt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60454__$1,new cljs.core.Keyword(null,"format","format",-1306924766));
var name_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60454__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var text = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60454__$1,new cljs.core.Keyword(null,"text","text",-1790561697));
var structure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60454__$1,new cljs.core.Keyword(null,"structure","structure",1563832083));
var override_norm_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60454__$1,new cljs.core.Keyword(null,"override-norm?","override-norm?",-1769899077));
var norm_case = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60454__$1,new cljs.core.Keyword(null,"norm-case","norm-case",165299926));
var norm_output = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60454__$1,new cljs.core.Keyword(null,"norm-output","norm-output",2009733096));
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
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.tool_view.tool_view,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"title","title",636505583),"Create New Dataset",new cljs.core.Keyword(null,"wiki-key","wiki-key",-1495409073),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"actions","actions",-812656882),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center space-x-2"], null),(cljs.core.truth_(cljs.core.deref(loading_list_QMARK_))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-sm text-gray-500"], null),"Loading datasets..."], null):new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm border rounded p-1 max-w-[150px] "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)),new cljs.core.Keyword(null,"value","value",305978217),"",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60450_SHARP_){
if(cljs.core.truth_(cljs.core.not_empty(p1__60450_SHARP_.target.value))){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","fetch-vega-dataset","bb-web-ds-tools.views.datasets/fetch-vega-dataset",1814090652),p1__60450_SHARP_.target.value], null));
} else {
return null;
}
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),""], null),"Select Example Data..."], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$datasets$importer_view_$_iter__60455(s__60456){
return (new cljs.core.LazySeq(null,(function (){
var s__60456__$1 = s__60456;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__60456__$1);
if(temp__5825__auto__){
var s__60456__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__60456__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__60456__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__60458 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__60457 = (0);
while(true){
if((i__60457 < size__5648__auto__)){
var ds = cljs.core._nth(c__5647__auto__,i__60457);
cljs.core.chunk_append(b__60458,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),ds], null),ds], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),ds], null)));

var G__60630 = (i__60457 + (1));
i__60457 = G__60630;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__60458),bb_web_ds_tools$views$datasets$importer_view_$_iter__60455(cljs.core.chunk_rest(s__60456__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__60458),null);
}
} else {
var ds = cljs.core.first(s__60456__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),ds], null),ds], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),ds], null)),bb_web_ds_tools$views$datasets$importer_view_$_iter__60455(cljs.core.rest(s__60456__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(cljs.core.deref(vega_list));
})()], null))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-x-2"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$datasets$importer_view_$_iter__60459(s__60460){
return (new cljs.core.LazySeq(null,(function (){
var s__60460__$1 = s__60460;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__60460__$1);
if(temp__5825__auto__){
var s__60460__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__60460__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__60460__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__60462 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__60461 = (0);
while(true){
if((i__60461 < size__5648__auto__)){
var f = cljs.core._nth(c__5647__auto__,i__60461);
cljs.core.chunk_append(b__60462,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,f))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):""),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__60461,f,c__5647__auto__,size__5648__auto__,b__60462,s__60460__$2,temp__5825__auto__,map__60454,map__60454__$1,fmt,name_val,text,structure,override_norm_QMARK_,norm_case,norm_output,structure__$1,dataset_name,norm_config,set_state,supported_structures,struct_labels,state,default_norm_config,vega_list,loading_list_QMARK_,loading_dataset_QMARK_){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","select-import-format","bb-web-ds-tools.views.datasets/select-import-format",1464693858),f], null));
});})(i__60461,f,c__5647__auto__,size__5648__auto__,b__60462,s__60460__$2,temp__5825__auto__,map__60454,map__60454__$1,fmt,name_val,text,structure,override_norm_QMARK_,norm_case,norm_output,structure__$1,dataset_name,norm_config,set_state,supported_structures,struct_labels,state,default_norm_config,vega_list,loading_list_QMARK_,loading_dataset_QMARK_))
], null),bb_web_ds_tools.domain.formats.label(f)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),f], null)));

var G__60643 = (i__60461 + (1));
i__60461 = G__60643;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__60462),bb_web_ds_tools$views$datasets$importer_view_$_iter__60459(cljs.core.chunk_rest(s__60460__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__60462),null);
}
} else {
var f = cljs.core.first(s__60460__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,f))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):""),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (f,s__60460__$2,temp__5825__auto__,map__60454,map__60454__$1,fmt,name_val,text,structure,override_norm_QMARK_,norm_case,norm_output,structure__$1,dataset_name,norm_config,set_state,supported_structures,struct_labels,state,default_norm_config,vega_list,loading_list_QMARK_,loading_dataset_QMARK_){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","select-import-format","bb-web-ds-tools.views.datasets/select-import-format",1464693858),f], null));
});})(f,s__60460__$2,temp__5825__auto__,map__60454,map__60454__$1,fmt,name_val,text,structure,override_norm_QMARK_,norm_case,norm_output,structure__$1,dataset_name,norm_config,set_state,supported_structures,struct_labels,state,default_norm_config,vega_list,loading_list_QMARK_,loading_dataset_QMARK_))
], null),bb_web_ds_tools.domain.formats.label(f)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),f], null)),bb_web_ds_tools$views$datasets$importer_view_$_iter__60459(cljs.core.rest(s__60460__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(bb_web_ds_tools.domain.formats.dataset_import_formats);
})()], null)], null),new cljs.core.Keyword(null,"editor","editor",-989377770),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-col space-y-4 h-full"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"value","value",305978217),dataset_name,new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"Dataset Name",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60451_SHARP_){
return set_state(new cljs.core.Keyword(null,"name","name",1843675177),p1__60451_SHARP_.target.value);
})], null)], null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center space-x-4 flex-wrap gap-y-2"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-baseline space-x-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary))], null),"Structure:"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$datasets$importer_view_$_iter__60463(s__60464){
return (new cljs.core.LazySeq(null,(function (){
var s__60464__$1 = s__60464;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__60464__$1);
if(temp__5825__auto__){
var s__60464__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__60464__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__60464__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__60466 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__60465 = (0);
while(true){
if((i__60465 < size__5648__auto__)){
var s = cljs.core._nth(c__5647__auto__,i__60465);
cljs.core.chunk_append(b__60466,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(!(cljs.core.contains_QMARK_(supported_structures,s))),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(structure__$1,s))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):(((!(cljs.core.contains_QMARK_(supported_structures,s))))?"hidden":"")),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__60465,s,c__5647__auto__,size__5648__auto__,b__60466,s__60464__$2,temp__5825__auto__,map__60454,map__60454__$1,fmt,name_val,text,structure,override_norm_QMARK_,norm_case,norm_output,structure__$1,dataset_name,norm_config,set_state,supported_structures,struct_labels,state,default_norm_config,vega_list,loading_list_QMARK_,loading_dataset_QMARK_){
return (function (){
return set_state(new cljs.core.Keyword(null,"structure","structure",1563832083),s);
});})(i__60465,s,c__5647__auto__,size__5648__auto__,b__60466,s__60464__$2,temp__5825__auto__,map__60454,map__60454__$1,fmt,name_val,text,structure,override_norm_QMARK_,norm_case,norm_output,structure__$1,dataset_name,norm_config,set_state,supported_structures,struct_labels,state,default_norm_config,vega_list,loading_list_QMARK_,loading_dataset_QMARK_))
], null),cljs.core.get.cljs$core$IFn$_invoke$arity$2(struct_labels,s)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),s], null)));

var G__60646 = (i__60465 + (1));
i__60465 = G__60646;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__60466),bb_web_ds_tools$views$datasets$importer_view_$_iter__60463(cljs.core.chunk_rest(s__60464__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__60466),null);
}
} else {
var s = cljs.core.first(s__60464__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(!(cljs.core.contains_QMARK_(supported_structures,s))),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(structure__$1,s))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):(((!(cljs.core.contains_QMARK_(supported_structures,s))))?"hidden":"")),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (s,s__60464__$2,temp__5825__auto__,map__60454,map__60454__$1,fmt,name_val,text,structure,override_norm_QMARK_,norm_case,norm_output,structure__$1,dataset_name,norm_config,set_state,supported_structures,struct_labels,state,default_norm_config,vega_list,loading_list_QMARK_,loading_dataset_QMARK_){
return (function (){
return set_state(new cljs.core.Keyword(null,"structure","structure",1563832083),s);
});})(s,s__60464__$2,temp__5825__auto__,map__60454,map__60454__$1,fmt,name_val,text,structure,override_norm_QMARK_,norm_case,norm_output,structure__$1,dataset_name,norm_config,set_state,supported_structures,struct_labels,state,default_norm_config,vega_list,loading_list_QMARK_,loading_dataset_QMARK_))
], null),cljs.core.get.cljs$core$IFn$_invoke$arity$2(struct_labels,s)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),s], null)),bb_web_ds_tools$views$datasets$importer_view_$_iter__60463(cljs.core.rest(s__60464__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"columnar","columnar",-1122999701),new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284),new cljs.core.Keyword(null,"row-arrays","row-arrays",1352579974),new cljs.core.Keyword(null,"tree","tree",-196312028),new cljs.core.Keyword(null,"lines","lines",-700165781),new cljs.core.Keyword(null,"raw","raw",1604651272)], null));
})()], null),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,new cljs.core.Keyword(null,"text","text",-1790561697)))?new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs text-gray-400 p-2 bg-black/10 rounded space-y-1"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),"Work directly on text files. Load as 'Lines' (split by newline) or 'Raw' (single text block)."], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono"], null),";; Example: Slurp (simulated via raw text)"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono"], null),"(def content (-> @user/datasets :ds-id :data first :text))"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono"], null),";; Example: Regex Match"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono"], null),"(re-seq #\"[0-9]+\" content)"], null)], null):null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"space-x-2 text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" items-center")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button_info,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return set_state(new cljs.core.Keyword(null,"text","text",-1790561697),bb_web_ds_tools.utils.dataset_processing.example_data.cljs$core$IFn$_invoke$arity$2(fmt,structure__$1));
})], null),"Load Local Example"], null),(cljs.core.truth_(cljs.core.deref(loading_dataset_QMARK_))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs animate-pulse text-yellow-500"], null),"Fetching..."], null):null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow"], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center gap-2"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),"CLI: ",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-black/20 p-1 rounded"], null),"bb -m dstools datasets convert"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary_hover)+" text-white px-4"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
var parsed = bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IFn$_invoke$arity$3(fmt,structure__$1,text);
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","add-dataset","bb-web-ds-tools.views.datasets/add-dataset",1462625692),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),dataset_name,new cljs.core.Keyword(null,"data","data",-232669377),parsed,new cljs.core.Keyword(null,"norm-config","norm-config",1030876611),norm_config], null)], null));
})], null),"Create"], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.card,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"p-2 space-y-2"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center space-x-2 mb-2"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"checkbox",new cljs.core.Keyword(null,"class","class",-2030961996),"w-auto",new cljs.core.Keyword(null,"checked","checked",-50955819),override_norm_QMARK_,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (){
return set_state(new cljs.core.Keyword(null,"override-norm?","override-norm?",-1769899077),cljs.core.not(override_norm_QMARK_));
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-sm font-bold"], null),"Override Column Normalization"], null)], null),(cljs.core.truth_(override_norm_QMARK_)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center space-x-4"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs block mb-1 text-gray-400"], null),"Case"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm border rounded p-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(new cljs.core.Keyword(null,"case","case",1143702196).cljs$core$IFn$_invoke$arity$1(norm_config)),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60452_SHARP_){
return set_state(new cljs.core.Keyword(null,"norm-case","norm-case",165299926),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(p1__60452_SHARP_.target.value));
})], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$datasets$importer_view_$_iter__60467(s__60468){
return (new cljs.core.LazySeq(null,(function (){
var s__60468__$1 = s__60468;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__60468__$1);
if(temp__5825__auto__){
var s__60468__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__60468__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__60468__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__60470 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__60469 = (0);
while(true){
if((i__60469 < size__5648__auto__)){
var c = cljs.core._nth(c__5647__auto__,i__60469);
cljs.core.chunk_append(b__60470,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(c)], null),cljs.core.name(c)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),c], null)));

var G__60651 = (i__60469 + (1));
i__60469 = G__60651;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__60470),bb_web_ds_tools$views$datasets$importer_view_$_iter__60467(cljs.core.chunk_rest(s__60468__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__60470),null);
}
} else {
var c = cljs.core.first(s__60468__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(c)], null),cljs.core.name(c)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),c], null)),bb_web_ds_tools$views$datasets$importer_view_$_iter__60467(cljs.core.rest(s__60468__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"snake_case","snake_case",-83605242),new cljs.core.Keyword(null,"CamelCase","CamelCase",989004190),new cljs.core.Keyword(null,"kebab-case","kebab-case",2130396283)], null));
})()], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs block mb-1 text-gray-400"], null),"Output"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm border rounded p-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(new cljs.core.Keyword(null,"output","output",-1105869043).cljs$core$IFn$_invoke$arity$1(norm_config)),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60453_SHARP_){
return set_state(new cljs.core.Keyword(null,"norm-output","norm-output",2009733096),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(p1__60453_SHARP_.target.value));
})], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$datasets$importer_view_$_iter__60471(s__60472){
return (new cljs.core.LazySeq(null,(function (){
var s__60472__$1 = s__60472;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__60472__$1);
if(temp__5825__auto__){
var s__60472__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__60472__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__60472__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__60474 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__60473 = (0);
while(true){
if((i__60473 < size__5648__auto__)){
var o = cljs.core._nth(c__5647__auto__,i__60473);
cljs.core.chunk_append(b__60474,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(o)], null),cljs.core.name(o)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),o], null)));

var G__60662 = (i__60473 + (1));
i__60473 = G__60662;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__60474),bb_web_ds_tools$views$datasets$importer_view_$_iter__60471(cljs.core.chunk_rest(s__60472__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__60474),null);
}
} else {
var o = cljs.core.first(s__60472__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(o)], null),cljs.core.name(o)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),o], null)),bb_web_ds_tools$views$datasets$importer_view_$_iter__60471(cljs.core.rest(s__60472__$2)));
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
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tr,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),row_uuid], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (col){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.td,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),col], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"bg-transparent focus:"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" focus:ring-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.ring_focus)+" rounded px-1 outline-none border-0"),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.get.cljs$core$IFn$_invoke$arity$3(row,col,""),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60475_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-cell","bb-web-ds-tools.views.datasets/update-cell",-1975400601),id,row_uuid,col,p1__60475_SHARP_.target.value], null));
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
var map__60480 = dataset__$1;
var map__60480__$1 = cljs.core.__destructure_map(map__60480);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60480__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60480__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60480__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
var view_state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60480__$1,new cljs.core.Keyword(null,"view-state","view-state",-976675614));
var map__60481 = view_state;
var map__60481__$1 = cljs.core.__destructure_map(map__60481);
var page = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60481__$1,new cljs.core.Keyword(null,"page","page",849072397));
var rows_per_page = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60481__$1,new cljs.core.Keyword(null,"rows-per-page","rows-per-page",249655959));
var filters = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60481__$1,new cljs.core.Keyword(null,"filters","filters",974726919));
var hidden_columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60481__$1,new cljs.core.Keyword(null,"hidden-columns","hidden-columns",-1045524800));
var sort_col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60481__$1,new cljs.core.Keyword(null,"sort-col","sort-col",-718754882));
var sort_dir = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60481__$1,new cljs.core.Keyword(null,"sort-dir","sort-dir",35994757));
var map__60482 = bb_web_ds_tools.utils.dataset_processing.process_table_data(data,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(view_state,new cljs.core.Keyword(null,"columns","columns",1998437288),columns));
var map__60482__$1 = cljs.core.__destructure_map(map__60482);
var page_data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60482__$1,new cljs.core.Keyword(null,"page-data","page-data",1443840710));
var total_rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60482__$1,new cljs.core.Keyword(null,"total-rows","total-rows",1745495528));
var start_idx = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60482__$1,new cljs.core.Keyword(null,"start-idx","start-idx",-1600773745));
var end_idx = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60482__$1,new cljs.core.Keyword(null,"end-idx","end-idx",-85750788));
var visible_columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60482__$1,new cljs.core.Keyword(null,"visible-columns","visible-columns",1134718660));
var filtered_data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60482__$1,new cljs.core.Keyword(null,"filtered-data","filtered-data",732030032));
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_col,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-4 p-4"], null),(cljs.core.truth_(cljs.core.deref(save_modal_open_QMARK_))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"fixed inset-0 z-50 flex items-center justify-center bg-black/50"], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.card,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"p-6 space-y-4 w-96 shadow-xl border border-gray-600"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-lg font-bold"], null),"Save Filtered Data"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"block text-sm font-medium mb-1"], null),"New Dataset Name"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(new_dataset_name),new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60476_SHARP_){
return cljs.core.reset_BANG_(new_dataset_name,p1__60476_SHARP_.target.value);
}),new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),(function (p1__60477_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("Enter",p1__60477_SHARP_.key)){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","add-dataset","bb-web-ds-tools.views.datasets/add-dataset",1462625692),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.deref(new_dataset_name),new cljs.core.Keyword(null,"data","data",-232669377),filtered_data], null)], null));

return cljs.core.reset_BANG_(save_modal_open_QMARK_,false);
} else {
return null;
}
})], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"justify-end space-x-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-gray-600 hover:bg-gray-500 text-white",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.reset_BANG_(save_modal_open_QMARK_,false);
})], null),"Cancel"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary_hover)+" text-white"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","add-dataset","bb-web-ds-tools.views.datasets/add-dataset",1462625692),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.deref(new_dataset_name),new cljs.core.Keyword(null,"data","data",-232669377),filtered_data], null)], null));

return cljs.core.reset_BANG_(save_modal_open_QMARK_,false);
})], null),"Save"], null)], null)], null)], null):null),new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-wrap gap-4 items-end "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar)+" p-2 rounded shadow-sm")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.label,"Rows"], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.select,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),"py-1",new cljs.core.Keyword(null,"value","value",305978217),rows_per_page,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60478_SHARP_){
var temp__5825__auto__ = cljs.core.parse_long(p1__60478_SHARP_.target.value);
if(cljs.core.truth_(temp__5825__auto__)){
var n = temp__5825__auto__;
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-view-state","bb-web-ds-tools.views.datasets/update-view-state",951614371),id,new cljs.core.Keyword(null,"rows-per-page","rows-per-page",249655959),n], null));
} else {
return null;
}
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),(5)], null),"5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),(10)], null),"10"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),(25)], null),"25"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),(50)], null),"50"], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.label,"Columns"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.column_toggle_dropdown,id,columns,hidden_columns], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core.seq(filters))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):"opacity-50 cursor-not-allowed"),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core.empty_QMARK_(filters),new cljs.core.Keyword(null,"title","title",636505583),"Save current filtered results as a new dataset",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
cljs.core.reset_BANG_(new_dataset_name,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset__$1))+" (filtered)"));

return cljs.core.reset_BANG_(save_modal_open_QMARK_,true);
})], null),"Save Filtered"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((((total_rows > (0)))?(start_idx + (1)):(0)))+"-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(end_idx)+" of "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(total_rows))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-x-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-view-state","bb-web-ds-tools.views.datasets/update-view-state",951614371),id,new cljs.core.Keyword(null,"page","page",849072397),(page - (1))], null));
}),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(page === (0))], null),"Prev"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-view-state","bb-web-ds-tools.views.datasets/update-view-state",951614371),id,new cljs.core.Keyword(null,"page","page",849072397),(page + (1))], null));
}),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(end_idx >= total_rows)], null),"Next"], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.table_container,cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.table,cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.thead,cljs.core.PersistentArrayMap.EMPTY,cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tr,cljs.core.PersistentArrayMap.EMPTY], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (col){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.th,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"key","key",-1516042587),col,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"cursor-pointer "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","toggle-sort","bb-web-ds-tools.views.datasets/toggle-sort",-1133753569),id,col], null));
})], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center space-x-1"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),cljs.core.name(col)], null),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(sort_col,col))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-[10px] transform translate-y-px"], null),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(sort_dir,new cljs.core.Keyword(null,"asc","asc",356854569)))?"\u25B2":"\u25BC")], null):null)], null)], null);
})),visible_columns)], null),cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tbody,cljs.core.PersistentArrayMap.EMPTY,cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tr,cljs.core.PersistentArrayMap.EMPTY], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (col){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.td,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),(""+"filter-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(col)),new cljs.core.Keyword(null,"class","class",-2030961996),"px-3 py-1.5"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-sm",new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),(""+"Filter "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(col))+" (expr)"),new cljs.core.Keyword(null,"title","title",636505583),"Enter a value or a Clojure expression (e.g. #(> % 10))",new cljs.core.Keyword(null,"value","value",305978217),cljs.core.get.cljs$core$IFn$_invoke$arity$3(filters,col,""),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60479_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","set-filter","bb-web-ds-tools.views.datasets/set-filter",-1187705346),id,col,p1__60479_SHARP_.target.value], null));
})], null)], null)], null);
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
var map__60483 = cljs.core.deref(export_state);
var map__60483__$1 = cljs.core.__destructure_map(map__60483);
var fmt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60483__$1,new cljs.core.Keyword(null,"fmt","fmt",332300772));
var struct = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60483__$1,new cljs.core.Keyword(null,"struct","struct",-1314558596));
var supported_structures = bb_web_ds_tools.domain.formats.supported_structures(fmt);
var preview = (function (){try{return bb_web_ds_tools.utils.dataset_processing.convert_data(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(dataset__$1),fmt,struct);
}catch (e60484){var e = e60484;
return (""+"Error: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e));
}})();
var filename = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset__$1))+"."+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.domain.formats.formats,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [fmt,new cljs.core.Keyword("format","default-ext","format/default-ext",1648452777)], null),cljs.core.name(fmt))));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.tool_view.tool_view,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),"Export / Download",new cljs.core.Keyword(null,"wiki-key","wiki-key",-1495409073),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"editor","editor",-989377770),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-col space-y-4 h-full"], null),cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-row space-x-2"], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (f){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,f))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):""),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.reset_BANG_(export_state,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fmt","fmt",332300772),f,new cljs.core.Keyword(null,"struct","struct",-1314558596),bb_web_ds_tools.domain.formats.default_structure(f)], null));
})], null),bb_web_ds_tools.domain.formats.label(f)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),f], null));
})),bb_web_ds_tools.domain.formats.dataset_export_formats),cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-row items-baseline space-x-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary))], null),"Structure:"], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (s){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(!(cljs.core.contains_QMARK_(supported_structures,s))),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(struct,s))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):(((!(cljs.core.contains_QMARK_(supported_structures,s))))?"hidden":"")),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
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
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"title","title",636505583),(""+"Save export to VFS: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(vfs_out_path)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-dataset-to-vfs","bb-web-ds-tools.views.datasets/save-dataset-to-vfs",35864005),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(dataset__$1),vfs_out_path,preview], null));
})], null),"Save to VFS"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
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
var vec__60485 = reagent.core.argv(this$);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60485,(0),null);
var ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60485,(1),null);
var map__60488 = cljs.core.deref(duck_sub);
var map__60488__$1 = cljs.core.__destructure_map(map__60488);
var sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60488__$1,new cljs.core.Keyword(null,"sql","sql",1251448786));
var sql_vfs_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60488__$1,new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627));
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
var map__60489 = cljs.core.deref(duck_sub);
var map__60489__$1 = cljs.core.__destructure_map(map__60489);
var status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60489__$1,new cljs.core.Keyword(null,"status","status",-1997798413));
var table_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60489__$1,new cljs.core.Keyword(null,"table-name","table-name",-2117866341));
var sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60489__$1,new cljs.core.Keyword(null,"sql","sql",1251448786));
var sql_vfs_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60489__$1,new cljs.core.Keyword(null,"sql-vfs-path","sql-vfs-path",-116048627));
var result = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60489__$1,new cljs.core.Keyword(null,"result","result",1415092211));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60489__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60489__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var tables = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60489__$1,new cljs.core.Keyword(null,"tables","tables",1334623052));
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
var status_cls = (function (){var G__60490 = status;
var G__60490__$1 = (((G__60490 instanceof cljs.core.Keyword))?G__60490.fqn:null);
switch (G__60490__$1) {
case "ready":
return "bg-green-900/50 text-green-300 border-green-700/60";

break;
case "initializing":
return "bg-yellow-900/50 text-yellow-300 border-yellow-700/60 animate-pulse";

break;
case "error":
return "bg-red-900/50 text-red-300 border-red-700/60";

break;
default:
return "bg-black/30 text-gray-300 border-gray-700";

}
})();
var status_lbl = (function (){var G__60491 = status;
var G__60491__$1 = (((G__60491 instanceof cljs.core.Keyword))?G__60491.fqn:null);
switch (G__60491__$1) {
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
return new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_col,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-3 p-4 flex-grow overflow-hidden"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-wrap gap-2 items-center justify-between "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar)+" p-2 rounded shadow-sm")], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-wrap items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs px-2 py-0.5 rounded border font-medium "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(status_cls))], null),status_lbl], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-mono px-2 py-0.5 rounded bg-black/20 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),(""+"table: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(active_tbl))], null),(cljs.core.truth_(sql_vfs_path)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-mono px-2 py-0.5 rounded bg-black/20 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)),new cljs.core.Keyword(null,"title","title",636505583),"Synced VFS SQL file"], null),sql_vfs_path], null):null),(cljs.core.truth_(loading_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs text-yellow-400 animate-pulse"], null),"Running..."], null):null)], null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-wrap items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),loading_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-sync-active","bb-web-ds-tools.views.datasets/duckdb-sync-active",-267872903)], null));
})], null),"Sync Table"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs px-2 py-1 rounded cursor-pointer transition-colors "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_xs)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_xs_hover)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button))], null),"Load CSV to DuckDB",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"file",new cljs.core.Keyword(null,"accept","accept",1874130431),".csv,.tsv,text/csv",new cljs.core.Keyword(null,"class","class",-2030961996),"hidden",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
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
})], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),loading_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-summarize","bb-web-ds-tools.views.datasets/duckdb-summarize",-1651013438)], null));
})], null),"SUMMARIZE (WASM)"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"title","title",636505583),(""+"Save SQL to VFS: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(target_sql_path)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-sql-to-vfs","bb-web-ds-tools.views.datasets/save-sql-to-vfs",2120323234),target_sql_path], null));
})], null),"Save SQL \u2192 VFS"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),loading_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-run-query","bb-web-ds-tools.views.datasets/duckdb-run-query",-859815014)], null));
})], null),"Run SQL"], null)], null)], null),((cljs.core.seq(tables))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-wrap items-center gap-1.5 text-xs"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),bb_web_ds_tools.theme.text_muted], null),"Registered:"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$datasets$duckdb_sql_view_$_iter__60492(s__60493){
return (new cljs.core.LazySeq(null,(function (){
var s__60493__$1 = s__60493;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__60493__$1);
if(temp__5825__auto__){
var s__60493__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__60493__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__60493__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__60495 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__60494 = (0);
while(true){
if((i__60494 < size__5648__auto__)){
var vec__60496 = cljs.core._nth(c__5647__auto__,i__60494);
var tname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60496,(0),null);
var info = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60496,(1),null);
cljs.core.chunk_append(b__60495,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-2 py-0.5 rounded font-mono border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" hover:opacity-90"),new cljs.core.Keyword(null,"title","title",636505583),"Load SELECT preview for this table",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__60494,vec__60496,tname,info,c__5647__auto__,size__5648__auto__,b__60495,s__60493__$2,temp__5825__auto__,map__60489,map__60489__$1,status,table_name,sql,sql_vfs_path,result,error,loading_QMARK_,tables,ds_table,active_tbl,target_sql_path,status_cls,status_lbl,cols,col_names,rows,max_preview,shown_rows,duck_sub){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-set-sql","bb-web-ds-tools.views.datasets/duckdb-set-sql",1917914820),(""+"SELECT * FROM "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.quote_ident(tname))+" LIMIT 25")], null));
});})(i__60494,vec__60496,tname,info,c__5647__auto__,size__5648__auto__,b__60495,s__60493__$2,temp__5825__auto__,map__60489,map__60489__$1,status,table_name,sql,sql_vfs_path,result,error,loading_QMARK_,tables,ds_table,active_tbl,target_sql_path,status_cls,status_lbl,cols,col_names,rows,max_preview,shown_rows,duck_sub))
], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tname)+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"row-count","row-count",1060167988).cljs$core$IFn$_invoke$arity$2(info,(0)))+")")], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),tname], null)));

var G__60682 = (i__60494 + (1));
i__60494 = G__60682;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__60495),bb_web_ds_tools$views$datasets$duckdb_sql_view_$_iter__60492(cljs.core.chunk_rest(s__60493__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__60495),null);
}
} else {
var vec__60499 = cljs.core.first(s__60493__$2);
var tname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60499,(0),null);
var info = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60499,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-2 py-0.5 rounded font-mono border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" hover:opacity-90"),new cljs.core.Keyword(null,"title","title",636505583),"Load SELECT preview for this table",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (vec__60499,tname,info,s__60493__$2,temp__5825__auto__,map__60489,map__60489__$1,status,table_name,sql,sql_vfs_path,result,error,loading_QMARK_,tables,ds_table,active_tbl,target_sql_path,status_cls,status_lbl,cols,col_names,rows,max_preview,shown_rows,duck_sub){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-set-sql","bb-web-ds-tools.views.datasets/duckdb-set-sql",1917914820),(""+"SELECT * FROM "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.runtime.duckdb.quote_ident(tname))+" LIMIT 25")], null));
});})(vec__60499,tname,info,s__60493__$2,temp__5825__auto__,map__60489,map__60489__$1,status,table_name,sql,sql_vfs_path,result,error,loading_QMARK_,tables,ds_table,active_tbl,target_sql_path,status_cls,status_lbl,cols,col_names,rows,max_preview,shown_rows,duck_sub))
], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tname)+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"row-count","row-count",1060167988).cljs$core$IFn$_invoke$arity$2(info,(0)))+")")], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),tname], null)),bb_web_ds_tools$views$datasets$duckdb_sql_view_$_iter__60492(cljs.core.rest(s__60493__$2)));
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
})()], null))], null),(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"p-2.5 rounded border border-red-500/60 bg-red-950/40 text-red-200 text-xs font-mono whitespace-pre-wrap"], null),error], null):null),(cljs.core.truth_(result)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_col,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2 flex-grow overflow-hidden"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center justify-between flex-wrap gap-2"], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center gap-3 text-xs"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"font-medium "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"row-count","row-count",1060167988).cljs$core$IFn$_invoke$arity$2(result,cljs.core.count(rows)))+" rows")], null),((typeof new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978).cljs$core$IFn$_invoke$arity$1(result) === 'number')?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-2 py-0.5 rounded bg-black/20 font-mono "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978).cljs$core$IFn$_invoke$arity$1(result).toFixed((2)))+" ms")], null):null),(((cljs.core.count(rows) > max_preview))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),bb_web_ds_tools.theme.text_muted], null),(""+"(showing first "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(max_preview)+" rows)")], null):null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-save-result-as-dataset","bb-web-ds-tools.views.datasets/duckdb-save-result-as-dataset",646323168)], null));
})], null),"Save Result as Dataset"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","duckdb-send-to-portal","bb-web-ds-tools.views.datasets/duckdb-send-to-portal",142772923)], null));
})], null),"Send to Portal"], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.table_container,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow overflow-auto"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.table,cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.thead,cljs.core.PersistentArrayMap.EMPTY,cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tr,cljs.core.PersistentArrayMap.EMPTY], null),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (idx,cname){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.th,cljs.core.PersistentArrayMap.EMPTY,cname], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null));
}),col_names))], null),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tbody,cljs.core.PersistentArrayMap.EMPTY], null),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (ridx,row){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tr,cljs.core.PersistentArrayMap.EMPTY], null),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (cidx,col){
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
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_col,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"h-full min-h-0 overflow-hidden"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"justify-between "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar)+" p-2 rounded shadow-sm m-4 mt-3 mb-0 shrink-0")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-baseline space-x-4"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-2xl font-bold bg-transparent "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)+" border-b border-transparent "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_focus_accent)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.outline_none)),new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(dataset__$1),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60502_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-dataset-name","bb-web-ds-tools.views.datasets/update-dataset-name",798576715),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(dataset__$1),p1__60502_SHARP_.target.value], null));
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" text-sm")], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(dataset__$1)))+" rows")], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-x-2 items-center"], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex rounded bg-black/20 p-1 space-x-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(view_mode,new cljs.core.Keyword(null,"table","table",-564943036)))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):"opacity-50 hover:opacity-100"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return switch_mode_BANG_(new cljs.core.Keyword(null,"table","table",-564943036));
})], null),"Table"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(view_mode,new cljs.core.Keyword(null,"portal","portal",2002989957)))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):"opacity-50 hover:opacity-100"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return switch_mode_BANG_(new cljs.core.Keyword(null,"portal","portal",2002989957));
})], null),"Portal"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(view_mode,new cljs.core.Keyword(null,"export","export",214356590)))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):"opacity-50 hover:opacity-100"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return switch_mode_BANG_(new cljs.core.Keyword(null,"export","export",214356590));
})], null),"Export"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(view_mode,new cljs.core.Keyword(null,"sql","sql",1251448786)))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" text-white"):"opacity-50 hover:opacity-100"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return switch_mode_BANG_(new cljs.core.Keyword(null,"sql","sql",1251448786));
})], null),"SQL (WASM)"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_danger)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_danger_hover)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button_primary)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","remove-dataset-item","bb-web-ds-tools.views.datasets/remove-dataset-item",1377351166),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(dataset__$1)], null));
})], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.dustbin_icon,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-5 h-5"], null)], null)], null)], null)], null),(function (){var G__60503 = view_mode;
var G__60503__$1 = (((G__60503 instanceof cljs.core.Keyword))?G__60503.fqn:null);
switch (G__60503__$1) {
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
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.datasets.dataset_list_item = (function bb_web_ds_tools$views$datasets$dataset_list_item(id,ds,active_id){
var editing_QMARK_ = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(false);
var temp_name = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds));
return (function (id__$1,ds__$1,active_id__$1){
var active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(id__$1,active_id__$1);
if(cljs.core.truth_(cljs.core.deref(editing_QMARK_))){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-2 rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_focus)+" flex items-center space-x-2")], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow h-6 text-sm py-0",new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(temp_name),new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__60504_SHARP_){
return cljs.core.reset_BANG_(temp_name,p1__60504_SHARP_.target.value);
}),new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),(function (p1__60505_SHARP_){
var G__60506 = p1__60505_SHARP_.key;
switch (G__60506) {
case "Enter":
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-dataset-name","bb-web-ds-tools.views.datasets/update-dataset-name",798576715),id__$1,cljs.core.deref(temp_name)], null));

return cljs.core.reset_BANG_(editing_QMARK_,false);

break;
case "Escape":
cljs.core.reset_BANG_(temp_name,new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds__$1));

return cljs.core.reset_BANG_(editing_QMARK_,false);

break;
default:
return null;

}
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","update-dataset-name","bb-web-ds-tools.views.datasets/update-dataset-name",798576715),id__$1,cljs.core.deref(temp_name)], null));

return cljs.core.reset_BANG_(editing_QMARK_,false);
})], null),"Save"], null)], null);
} else {
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"group flex items-center justify-between py-2 px-2.5 rounded cursor-pointer transition-colors text-xs font-medium "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((active_QMARK_)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)+" shadow-sm"):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover))))),new cljs.core.Keyword(null,"title","title",636505583),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(ds__$1);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds__$1);
}
})(),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","select-dataset-item","bb-web-ds-tools.views.datasets/select-dataset-item",-522171942),id__$1], null));
})], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1.5 min-w-0 flex-grow"], null),(cljs.core.truth_(new cljs.core.Keyword(null,"vfs-path","vfs-path",-1167005494).cljs$core$IFn$_invoke$arity$1(ds__$1))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[10px] shrink-0 opacity-75 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)),new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null),"\uD83D\uDCC4"], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"truncate"], null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds__$1)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((active_QMARK_)?"opacity-100":null)))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-1 rounded hover:"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)+" text-xs"),new cljs.core.Keyword(null,"title","title",636505583),"Rename",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (e){
e.stopPropagation();

cljs.core.reset_BANG_(temp_name,new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds__$1));

return cljs.core.reset_BANG_(editing_QMARK_,true);
})], null),"\u270E"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-1 rounded hover:"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_danger_hover)+" hover:text-white text-xs"),new cljs.core.Keyword(null,"title","title",636505583),"Delete",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (e){
e.stopPropagation();

if(cljs.core.truth_(confirm((""+"Delete dataset '"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ds__$1))+"'?")))){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","remove-dataset-item","bb-web-ds-tools.views.datasets/remove-dataset-item",1377351166),id__$1], null));
} else {
return null;
}
})], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.dustbin_icon], null)], null)], null)], null);
}
});
});
/**
 * Renders the loaded datasets section embedded inside `workspace-explorer`.
 */
bb_web_ds_tools.views.datasets.dataset_list_section = (function bb_web_ds_tools$views$datasets$dataset_list_section(){
var state_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","dataset-list-state","bb-web-ds-tools.views.datasets/dataset-list-state",381011768)], null));
return (function (){
var map__60507 = cljs.core.deref(state_sub);
var map__60507__$1 = cljs.core.__destructure_map(map__60507);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60507__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var active_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60507__$1,new cljs.core.Keyword(null,"active-id","active-id",-59238656));
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-full border-t "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_sidebar)+" flex flex-col p-2.5 gap-2")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center justify-between"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] font-bold uppercase tracking-wider "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),"Datasets"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.help_button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),bb_web_ds_tools.components.navigation.get_wiki_url(new cljs.core.Keyword(null,"datasets","datasets",1896364419)),new cljs.core.Keyword(null,"title","title",636505583),"Help: Datasets",new cljs.core.Keyword(null,"class","class",-2030961996),"!p-1 !w-5 !h-5 opacity-50 hover:opacity-100"], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"gap-1.5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)),new cljs.core.Keyword(null,"title","title",636505583),"Save all datasets to browser storage",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.workspaces.persistence","save-datasets","bb-web-ds-tools.workspaces.persistence/save-datasets",-553694078)], null));
})], null),"Save All"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)),new cljs.core.Keyword(null,"title","title",636505583),"Load datasets from browser storage",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.workspaces.persistence","load-datasets","bb-web-ds-tools.workspaces.persistence/load-datasets",425111618)], null));
})], null),"Load All"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-full "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)+" justify-center"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","activate-new-dataset","bb-web-ds-tools.views.datasets/activate-new-dataset",-192561255)], null));
})], null),"+ New Dataset"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1"], null),((cljs.core.seq(items))?(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$datasets$dataset_list_section_$_iter__60508(s__60509){
return (new cljs.core.LazySeq(null,(function (){
var s__60509__$1 = s__60509;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__60509__$1);
if(temp__5825__auto__){
var s__60509__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__60509__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__60509__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__60511 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__60510 = (0);
while(true){
if((i__60510 < size__5648__auto__)){
var vec__60512 = cljs.core._nth(c__5647__auto__,i__60510);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60512,(0),null);
var ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60512,(1),null);
cljs.core.chunk_append(b__60511,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.dataset_list_item,id,ds,active_id], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null)));

var G__60690 = (i__60510 + (1));
i__60510 = G__60690;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__60511),bb_web_ds_tools$views$datasets$dataset_list_section_$_iter__60508(cljs.core.chunk_rest(s__60509__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__60511),null);
}
} else {
var vec__60515 = cljs.core.first(s__60509__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60515,(0),null);
var ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60515,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.dataset_list_item,id,ds,active_id], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null)),bb_web_ds_tools$views$datasets$dataset_list_section_$_iter__60508(cljs.core.rest(s__60509__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(items);
})():new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted)+" italic px-1 py-1")], null),"No datasets"], null))], null)], null);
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
return (function (){
var map__60518 = cljs.core.deref(state_sub);
var map__60518__$1 = cljs.core.__destructure_map(map__60518);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60518__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var active_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60518__$1,new cljs.core.Keyword(null,"active-id","active-id",-59238656));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"h-full w-full "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_sidebar)+" flex flex-col p-4 border-r border-[#3f3f3f]")], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"pb-4 border-b "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)+" flex flex-col gap-2")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.section_header,"Datasets",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.help_button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),bb_web_ds_tools.components.navigation.get_wiki_url(new cljs.core.Keyword(null,"datasets","datasets",1896364419)),new cljs.core.Keyword(null,"title","title",636505583),"Help: Datasets",new cljs.core.Keyword(null,"class","class",-2030961996),"!p-1 !w-5 !h-5 opacity-50 hover:opacity-100"], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)),new cljs.core.Keyword(null,"title","title",636505583),"Save all datasets to browser storage",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.workspaces.persistence","save-datasets","bb-web-ds-tools.workspaces.persistence/save-datasets",-553694078)], null));
})], null),"Save All"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)),new cljs.core.Keyword(null,"title","title",636505583),"Load datasets from browser storage",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.workspaces.persistence","load-datasets","bb-web-ds-tools.workspaces.persistence/load-datasets",425111618)], null));
})], null),"Load All"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-full "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)+" justify-center"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","activate-new-dataset","bb-web-ds-tools.views.datasets/activate-new-dataset",-192561255)], null));
})], null),"+ New Dataset"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow overflow-y-auto pt-4 space-y-1"], null),((cljs.core.seq(items))?(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$datasets$dataset_list_$_iter__60519(s__60520){
return (new cljs.core.LazySeq(null,(function (){
var s__60520__$1 = s__60520;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__60520__$1);
if(temp__5825__auto__){
var s__60520__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__60520__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__60520__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__60522 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__60521 = (0);
while(true){
if((i__60521 < size__5648__auto__)){
var vec__60523 = cljs.core._nth(c__5647__auto__,i__60521);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60523,(0),null);
var ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60523,(1),null);
cljs.core.chunk_append(b__60522,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.dataset_list_item,id,ds,active_id], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null)));

var G__60692 = (i__60521 + (1));
i__60521 = G__60692;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__60522),bb_web_ds_tools$views$datasets$dataset_list_$_iter__60519(cljs.core.chunk_rest(s__60520__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__60522),null);
}
} else {
var vec__60526 = cljs.core.first(s__60520__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60526,(0),null);
var ds = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60526,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.datasets.dataset_list_item,id,ds,active_id], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null)),bb_web_ds_tools$views$datasets$dataset_list_$_iter__60519(cljs.core.rest(s__60520__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(items);
})():new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted)+" italic p-2")], null),"No datasets"], null))], null)], null);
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
var map__60530 = cljs.core.deref(latest_state);
var map__60530__$1 = cljs.core.__destructure_map(map__60530);
var curr_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60530__$1,new cljs.core.Keyword(null,"curr-path","curr-path",145126567));
var active_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60530__$1,new cljs.core.Keyword(null,"active-id","active-id",-59238656));
var active_dataset = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60530__$1,new cljs.core.Keyword(null,"active-dataset","active-dataset",771380472));
var active_sub_tab = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60530__$1,new cljs.core.Keyword(null,"active-sub-tab","active-sub-tab",-1634292805));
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
var map__60531 = cljs.core.deref(state_sub);
var map__60531__$1 = cljs.core.__destructure_map(map__60531);
var active_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60531__$1,new cljs.core.Keyword(null,"active-id","active-id",-59238656));
var active_dataset = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60531__$1,new cljs.core.Keyword(null,"active-dataset","active-dataset",771380472));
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
}),new cljs.core.Keyword(null,"default-save-path","default-save-path",1065152302),new cljs.core.Keyword(null,"default-path","default-path",-1046856029).cljs$core$IFn$_invoke$arity$1(save_ctx),new cljs.core.Keyword(null,"on-save-as-file","on-save-as-file",-986079829),(function (p1__60529_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","save-active-buffer-to-vfs","bb-web-ds-tools.views.datasets/save-active-buffer-to-vfs",360113258),p1__60529_SHARP_], null));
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
