import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.components.honeysql.js";
import "./bb_web_ds_tools.components.malli.js";
import "./bb_web_ds_tools.domain.formats.js";
import "./bb_web_ds_tools.llm.core.js";
import "./bb_web_ds_tools.llm.model_storage.js";
import "./bb_web_ds_tools.llm.tools.js";
import "./bb_web_ds_tools.utils.dataset_processing.js";
import "./bb_web_ds_tools.vfs.core.js";
import "./bb_web_ds_tools.vfs.state.js";
import "./clojure.edn.js";
import "./clojure.string.js";
import "./re_frame.core.js";
goog.provide('bb_web_ds_tools.llm.executor');
bb_web_ds_tools.llm.executor.gemma_db_key = new cljs.core.Keyword("bb-web-ds-tools.views.gemma","gemma","bb-web-ds-tools.views.gemma/gemma",999339256);
bb_web_ds_tools.llm.executor.default_preset_id = new cljs.core.Keyword(null,"gemma-4-e2b-web","gemma-4-e2b-web",413899127);
bb_web_ds_tools.llm.executor.now_ms = (function bb_web_ds_tools$llm$executor$now_ms(opts){
var or__5162__auto__ = new cljs.core.Keyword(null,"now","now",-1650525531).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return Date.now();
}
});
bb_web_ds_tools.llm.executor.make_id = (function bb_web_ds_tools$llm$executor$make_id(opts,prefix){
var temp__5823__auto__ = new cljs.core.Keyword(null,"id-fn","id-fn",316222798).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(temp__5823__auto__)){
var id_fn = temp__5823__auto__;
return (id_fn.cljs$core$IFn$_invoke$arity$0 ? id_fn.cljs$core$IFn$_invoke$arity$0() : id_fn.call(null));
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(prefix)+"-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid()));
}
});
bb_web_ds_tools.llm.executor.sanitize_slug = (function bb_web_ds_tools$llm$executor$sanitize_slug(s){
var cleaned = clojure.string.replace(clojure.string.replace(clojure.string.lower_case(clojure.string.trim((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = s;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})())))),/[^a-z0-9_-]+/,"_"),/^[_-]+|[_-]+$/,"");
if(clojure.string.blank_QMARK_(cleaned)){
return "item";
} else {
return cleaned;
}
});
bb_web_ds_tools.llm.executor.sanitize_upload_name = (function bb_web_ds_tools$llm$executor$sanitize_upload_name(filename){
var cleaned = clojure.string.replace(cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = filename;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()))),/[\/\\]/)),/[^a-zA-Z0-9._-]+/,"_");
if(((clojure.string.blank_QMARK_(cleaned)) || (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(".",cleaned)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("..",cleaned)))))){
return "uploaded.txt";
} else {
return cleaned;
}
});
/**
 * Returns `[db-with-vfs vfs-val]`, lazily seeding the starter VFS if missing.
 */
bb_web_ds_tools.llm.executor.ensure_vfs = (function bb_web_ds_tools$llm$executor$ensure_vfs(db,opts){
var temp__5823__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.vfs.state.vfs_db_key);
if(cljs.core.truth_(temp__5823__auto__)){
var v = temp__5823__auto__;
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [db,v], null);
} else {
var starter = bb_web_ds_tools.vfs.core.create_starter_vfs.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"now","now",-1650525531),bb_web_ds_tools.llm.executor.now_ms(opts)], null));
var db_SINGLEQUOTE_ = (function (){var G__65606 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,bb_web_ds_tools.vfs.state.vfs_db_key,starter);
if(cljs.core.not(cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.vfs.state.ui_db_key))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__65606,bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"selected-path","selected-path",-759818842),"/data/sales.csv",new cljs.core.Keyword(null,"expanded-dirs","expanded-dirs",-450922980),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 7, ["/schemas",null,"/experiments",null,"/",null,"/scripts",null,"/charts",null,"/data",null,"/queries",null], null), null),new cljs.core.Keyword(null,"search-query","search-query",-1077556709),"",new cljs.core.Keyword(null,"search-content?","search-content?",-1836293858),false], null));
} else {
return G__65606;
}
})();
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [db_SINGLEQUOTE_,starter], null);
}
});
bb_web_ds_tools.llm.executor.write_vfs_into_db = (function bb_web_ds_tools$llm$executor$write_vfs_into_db(db,path,content,write_opts,opts){
var vec__65607 = bb_web_ds_tools.llm.executor.ensure_vfs(db,opts);
var db0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65607,(0),null);
var vfs0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65607,(1),null);
var res = bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$4(vfs0,path,content,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(write_opts,new cljs.core.Keyword(null,"now","now",-1650525531),bb_web_ds_tools.llm.executor.now_ms(opts)));
if(bb_web_ds_tools.vfs.core.ok_QMARK_(res)){
var vfs_SINGLEQUOTE_ = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res);
var entry = new cljs.core.Keyword(null,"result","result",1415092211).cljs$core$IFn$_invoke$arity$1(res);
var ancs = bb_web_ds_tools.vfs.core.ancestor_paths(new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry));
var db_SINGLEQUOTE_ = cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc_in(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db0,bb_web_ds_tools.vfs.state.vfs_db_key,vfs_SINGLEQUOTE_),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842)], null),new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"expanded-dirs","expanded-dirs",-450922980)], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.into,new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["/",null], null), null)),ancs);
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"ok?","ok?",447310304),true,new cljs.core.Keyword(null,"db","db",993250759),db_SINGLEQUOTE_,new cljs.core.Keyword(null,"vfs","vfs",-1881234018),vfs_SINGLEQUOTE_,new cljs.core.Keyword(null,"entry","entry",505168823),entry], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(res,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword("error","message","error/message",-502809098)], null),"Failed to write file to VFS.")], null);
}
});
bb_web_ds_tools.llm.executor.resolve_data_format = (function bb_web_ds_tools$llm$executor$resolve_data_format(fmt_arg,path){
var raw = (cljs.core.truth_(fmt_arg)?clojure.string.lower_case(clojure.string.trim((((fmt_arg instanceof cljs.core.Keyword))?cljs.core.name(fmt_arg):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fmt_arg))))):null);
var G__65610 = raw;
switch (G__65610) {
case "csv":
return new cljs.core.Keyword(null,"csv","csv",-1164440893);

break;
case "tsv":
return new cljs.core.Keyword(null,"tsv","tsv",-1254214356);

break;
case "json":
return new cljs.core.Keyword(null,"json","json",1279968570);

break;
case "edn":
return new cljs.core.Keyword(null,"edn","edn",1317840885);

break;
case "yaml":
return new cljs.core.Keyword(null,"yaml","yaml",2065170959);

break;
case "yml":
return new cljs.core.Keyword(null,"yaml","yaml",2065170959);

break;
case "markdown":
return new cljs.core.Keyword(null,"markdown","markdown",1227225089);

break;
case "md":
return new cljs.core.Keyword(null,"markdown","markdown",1227225089);

break;
case "txt":
return new cljs.core.Keyword(null,"text","text",-1790561697);

break;
case "text":
return new cljs.core.Keyword(null,"text","text",-1790561697);

break;
default:
return bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2(path,new cljs.core.Keyword(null,"text","text",-1790561697));

}
});
/**
 * Normalizes arbitrary parsed JSON/EDN/YAML data into a sequence of row maps.
 */
bb_web_ds_tools.llm.executor.normalize_parsed_collection = (function bb_web_ds_tools$llm$executor$normalize_parsed_collection(data){
if((data == null)){
return cljs.core.PersistentVector.EMPTY;
} else {
if(((cljs.core.map_QMARK_(data)) && (((cljs.core.seq(data)) && (cljs.core.every_QMARK_(cljs.core.sequential_QMARK_,cljs.core.vals(data))))))){
return bb_web_ds_tools.utils.dataset_processing.normalize_columnar(data);
} else {
if(cljs.core.map_QMARK_(data)){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [data], null);
} else {
if(((cljs.core.sequential_QMARK_(data)) && (cljs.core.seq(data)))){
var head = cljs.core.first(data);
if(cljs.core.map_QMARK_(head)){
return cljs.core.vec(data);
} else {
if(cljs.core.sequential_QMARK_(head)){
return bb_web_ds_tools.utils.dataset_processing.normalize_row_arrays(cljs.core.vec(data));
} else {
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (v){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),v], null);
}),data);

}
}
} else {
if(cljs.core.sequential_QMARK_(data)){
return cljs.core.PersistentVector.EMPTY;
} else {
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),data], null)], null);

}
}
}
}
}
});
/**
 * Parses text in `fmt` into a vector of row maps suitable for Datasets,
 * Vega-Lite, and Malli schema inference.
 */
bb_web_ds_tools.llm.executor.parse_content_as_rows = (function bb_web_ds_tools$llm$executor$parse_content_as_rows(fmt,content){
try{var G__65612 = fmt;
var G__65612__$1 = (((G__65612 instanceof cljs.core.Keyword))?G__65612.fqn:null);
switch (G__65612__$1) {
case "csv":
case "tsv":
case "markdown":
return cljs.core.vec((function (){var or__5162__auto__ = bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IFn$_invoke$arity$3(fmt,new cljs.core.Keyword(null,"columnar","columnar",-1122999701),content);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})());

break;
case "text":
return cljs.core.vec((function (){var or__5162__auto__ = bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"text","text",-1790561697),new cljs.core.Keyword(null,"lines","lines",-700165781),content);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})());

break;
case "json":
var map__65613 = bb_web_ds_tools.llm.core.parse_json_safe(content);
var map__65613__$1 = cljs.core.__destructure_map(map__65613);
var ok = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65613__$1,new cljs.core.Keyword(null,"ok","ok",967785236));
if(cljs.core.truth_(ok)){
return bb_web_ds_tools.llm.executor.normalize_parsed_collection(ok);
} else {
return cljs.core.PersistentVector.EMPTY;
}

break;
case "edn":
var parsed = clojure.edn.read_string.cljs$core$IFn$_invoke$arity$1(content);
return bb_web_ds_tools.llm.executor.normalize_parsed_collection(parsed);

break;
case "yaml":
var parsed = bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"yaml","yaml",2065170959),new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284),content);
return bb_web_ds_tools.llm.executor.normalize_parsed_collection(parsed);

break;
default:
return cljs.core.PersistentVector.EMPTY;

}
}catch (e65611){var _ = e65611;
return cljs.core.PersistentVector.EMPTY;
}});
bb_web_ds_tools.llm.executor.parse_malli_input_data = (function bb_web_ds_tools$llm$executor$parse_malli_input_data(fmt,content){
var rows = bb_web_ds_tools.llm.executor.parse_content_as_rows(fmt,content);
if(cljs.core.seq(rows)){
return rows;
} else {
return bb_web_ds_tools.components.malli.detect_and_parse(content);
}
});
bb_web_ds_tools.llm.executor.parse_spec_value = (function bb_web_ds_tools$llm$executor$parse_spec_value(spec_arg){
if(cljs.core.map_QMARK_(spec_arg)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),bb_web_ds_tools.llm.tools.normalize_args(spec_arg)], null);
} else {
if(typeof spec_arg === 'string'){
var json_res = bb_web_ds_tools.llm.core.parse_json_safe(spec_arg);
var temp__5823__auto__ = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(json_res);
if(cljs.core.truth_(temp__5823__auto__)){
var m = temp__5823__auto__;
if(cljs.core.map_QMARK_(m)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),bb_web_ds_tools.llm.tools.normalize_args(m)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),"Vega-Lite spec JSON must decode to a map/object."], null);
}
} else {
try{var edn_val = clojure.edn.read_string.cljs$core$IFn$_invoke$arity$1(spec_arg);
if(cljs.core.map_QMARK_(edn_val)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),bb_web_ds_tools.llm.tools.normalize_args(edn_val)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),"Vega-Lite spec string must be a JSON object or EDN map."], null);
}
}catch (e65615){var _ = e65615;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),(""+"Invalid Vega-Lite spec JSON: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(json_res)))], null);
}}
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),"Vega-Lite spec must be a map or JSON string."], null);

}
}
});
bb_web_ds_tools.llm.executor.exec_vfs_list = (function bb_web_ds_tools$llm$executor$exec_vfs_list(db,call_id,p__65616,opts){
var map__65617 = p__65616;
var map__65617__$1 = cljs.core.__destructure_map(map__65617);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65617__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var vec__65618 = bb_web_ds_tools.llm.executor.ensure_vfs(db,opts);
var db0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65618,(0),null);
var vfs0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65618,(1),null);
var target = ((clojure.string.blank_QMARK_(path))?"/":path);
var res = bb_web_ds_tools.vfs.core.list_dir.cljs$core$IFn$_invoke$arity$2(vfs0,target);
if(bb_web_ds_tools.vfs.core.ok_QMARK_(res)){
var entries = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (e){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(e),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("file","name","file/name",1848919477).cljs$core$IFn$_invoke$arity$1(e),new cljs.core.Keyword(null,"kind","kind",-717265803),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(e),new cljs.core.Keyword(null,"format","format",-1306924766),new cljs.core.Keyword("file","format","file/format",-1320554930).cljs$core$IFn$_invoke$arity$1(e),new cljs.core.Keyword(null,"chars","chars",-1094630317),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(e)))?cljs.core.count((function (){var or__5162__auto__ = new cljs.core.Keyword("file","content","file/content",12680964).cljs$core$IFn$_invoke$arity$1(e);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()):null)], null);
}),new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res));
var norm = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.vfs.core.normalize_path(target));
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db0,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"vfs_list",new cljs.core.Keyword(null,"ok?","ok?",447310304),true,new cljs.core.Keyword(null,"path","path",-188191168),norm,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),norm,new cljs.core.Keyword(null,"entries","entries",-86943161),entries], null),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Listed "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(entries))+" entries in "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(norm))], null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db0,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"vfs_list",new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"path","path",-188191168),target,new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(res,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword("error","message","error/message",-502809098)], null),"Failed to list directory."),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Failed to list "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(target))], null)], null);
}
});
bb_web_ds_tools.llm.executor.exec_vfs_read = (function bb_web_ds_tools$llm$executor$exec_vfs_read(db,call_id,p__65629,opts){
var map__65630 = p__65629;
var map__65630__$1 = cljs.core.__destructure_map(map__65630);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65630__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var max_chars = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65630__$1,new cljs.core.Keyword(null,"max-chars","max-chars",899663888));
var vec__65631 = bb_web_ds_tools.llm.executor.ensure_vfs(db,opts);
var db0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65631,(0),null);
var vfs0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65631,(1),null);
var res = bb_web_ds_tools.vfs.core.read_file.cljs$core$IFn$_invoke$arity$2(vfs0,path);
if(bb_web_ds_tools.vfs.core.ok_QMARK_(res)){
var entry = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res);
var full = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","content","file/content",12680964).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})();
var limit = ((((cljs.core.integer_QMARK_(max_chars)) && ((max_chars > (0)))))?max_chars:(8000));
var truncated_QMARK_ = (cljs.core.count(full) > limit);
var snippet = ((truncated_QMARK_)?cljs.core.subs.cljs$core$IFn$_invoke$arity$3(full,(0),limit):full);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db0,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"vfs_read",new cljs.core.Keyword(null,"ok?","ok?",447310304),true,new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry),new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry),new cljs.core.Keyword(null,"format","format",-1306924766),(function (){var G__65634 = new cljs.core.Keyword("file","format","file/format",-1320554930).cljs$core$IFn$_invoke$arity$1(entry);
if((G__65634 == null)){
return null;
} else {
return cljs.core.name(G__65634);
}
})(),new cljs.core.Keyword(null,"chars","chars",-1094630317),cljs.core.count(full),new cljs.core.Keyword(null,"truncated?","truncated?",1556855098),truncated_QMARK_,new cljs.core.Keyword(null,"content","content",15833224),snippet], null),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Read "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry))+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(full))+" chars)")], null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db0,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"vfs_read",new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"path","path",-188191168),path,new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(res,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword("error","message","error/message",-502809098)], null),"File not found."),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Failed to read "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path))], null)], null);
}
});
bb_web_ds_tools.llm.executor.exec_vfs_write_data = (function bb_web_ds_tools$llm$executor$exec_vfs_write_data(db,call_id,p__65638,opts){
var map__65639 = p__65638;
var map__65639__$1 = cljs.core.__destructure_map(map__65639);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65639__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var format = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65639__$1,new cljs.core.Keyword(null,"format","format",-1306924766));
var content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65639__$1,new cljs.core.Keyword(null,"content","content",15833224));
var dataset_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65639__$1,new cljs.core.Keyword(null,"dataset-name","dataset-name",1000135725));
var load_dataset_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65639__$1,new cljs.core.Keyword(null,"load-dataset?","load-dataset?",217196540));
var fmt = bb_web_ds_tools.llm.executor.resolve_data_format(format,path);
var write_res = bb_web_ds_tools.llm.executor.write_vfs_into_db(db,path,(function (){var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"format","format",-1306924766),fmt], null),opts);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(write_res))){
var entry = new cljs.core.Keyword(null,"entry","entry",505168823).cljs$core$IFn$_invoke$arity$1(write_res);
var load_QMARK_ = (((!((load_dataset_QMARK_ == null))))?cljs.core.boolean$(load_dataset_QMARK_):(!(clojure.string.blank_QMARK_(dataset_name))));
var parsed_rows = ((load_QMARK_)?bb_web_ds_tools.llm.executor.parse_content_as_rows(fmt,(function (){var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()):null);
var ds_name = (((!(clojure.string.blank_QMARK_(dataset_name))))?dataset_name:new cljs.core.Keyword("file","name","file/name",1848919477).cljs$core$IFn$_invoke$arity$1(entry));
var fx = (function (){var G__65640 = cljs.core.PersistentVector.EMPTY;
if(load_QMARK_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__65640,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","add-dataset","bb-web-ds-tools.views.datasets/add-dataset",1462625692),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),(""+"vfs:"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry))),new cljs.core.Keyword(null,"name","name",1843675177),ds_name,new cljs.core.Keyword(null,"data","data",-232669377),parsed_rows], null)], null)], null));
} else {
return G__65640;
}
})();
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"db","db",993250759),new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(write_res),new cljs.core.Keyword(null,"fx","fx",-1237829572),fx,new cljs.core.Keyword(null,"vfs-changed?","vfs-changed?",1423992616),true,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"vfs_write_data",new cljs.core.Keyword(null,"ok?","ok?",447310304),true,new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry),new cljs.core.Keyword(null,"format","format",-1306924766),cljs.core.name(fmt),new cljs.core.Keyword(null,"target-view","target-view",-2032886926),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry),new cljs.core.Keyword(null,"format","format",-1306924766),cljs.core.name(fmt),new cljs.core.Keyword(null,"dataset-name","dataset-name",1000135725),((load_QMARK_)?ds_name:null),new cljs.core.Keyword(null,"rows","rows",850049680),((load_QMARK_)?cljs.core.count(parsed_rows):null),new cljs.core.Keyword(null,"loaded?","loaded?",-1108015206),load_QMARK_], null),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Saved "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry))+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.domain.formats.label(fmt))+")"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((load_QMARK_)?(""+" & loaded dataset \""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ds_name)+"\" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(parsed_rows))+" rows)"):null)))], null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"vfs_write_data",new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"path","path",-188191168),path,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(write_res),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Failed to write "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path))], null)], null);
}
});
bb_web_ds_tools.llm.executor.upsert_generated_code = (function bb_web_ds_tools$llm$executor$upsert_generated_code(items,artifact){
var target_path = new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(artifact);
var filtered = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$1((function (p1__65644_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(p1__65644_SHARP_),target_path);
})),(function (){var or__5162__auto__ = items;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})());
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(filtered,artifact);
});
bb_web_ds_tools.llm.executor.exec_code_write = (function bb_web_ds_tools$llm$executor$exec_code_write(db,call_id,p__65650,opts){
var map__65651 = p__65650;
var map__65651__$1 = cljs.core.__destructure_map(map__65651);
var lang = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65651__$1,new cljs.core.Keyword(null,"lang","lang",-1819677104));
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65651__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65651__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var open_tab_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65651__$1,new cljs.core.Keyword(null,"open-tab?","open-tab?",1808006613));
var norm_lang = (function (){var s = (function (){var G__65652 = (((lang instanceof cljs.core.Keyword))?cljs.core.name(lang):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(lang)));
var G__65652__$1 = (((G__65652 == null))?null:clojure.string.trim(G__65652));
if((G__65652__$1 == null)){
return null;
} else {
return clojure.string.lower_case(G__65652__$1);
}
})();
if(cljs.core.truth_((function (){var fexpr__65653 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, ["clojure",null,"r",null,"python",null], null), null);
return (fexpr__65653.cljs$core$IFn$_invoke$arity$1 ? fexpr__65653.cljs$core$IFn$_invoke$arity$1(s) : fexpr__65653.call(null,s));
})())){
return s;
} else {
return "clojure";
}
})();
var target_path = ((clojure.string.blank_QMARK_(path))?bb_web_ds_tools.llm.tools.recommended_path_for_lang(norm_lang,(""+"analysis_"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(call_id))):path);
var code_str = (function (){var or__5162__auto__ = code;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})();
var fmt = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(norm_lang);
var write_res = bb_web_ds_tools.llm.executor.write_vfs_into_db(db,target_path,code_str,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"format","format",-1306924766),fmt], null),opts);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(write_res))){
var entry = new cljs.core.Keyword(null,"entry","entry",505168823).cljs$core$IFn$_invoke$arity$1(write_res);
var v_path = new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry);
var code_tab = cljs.core.get.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.llm.tools.lang__GT_code_tab,norm_lang,new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991));
var now = bb_web_ds_tools.llm.executor.now_ms(opts);
var artifact = new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("file","id","file/id",-1385257768).cljs$core$IFn$_invoke$arity$1(entry),new cljs.core.Keyword(null,"path","path",-188191168),v_path,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("file","name","file/name",1848919477).cljs$core$IFn$_invoke$arity$1(entry),new cljs.core.Keyword(null,"lang","lang",-1819677104),norm_lang,new cljs.core.Keyword(null,"code-tab","code-tab",-2022166816),code_tab,new cljs.core.Keyword(null,"code","code",1586293142),code_str,new cljs.core.Keyword(null,"created-at","created-at",-89248644),now,new cljs.core.Keyword(null,"updated-at","updated-at",-1592622336),now], null);
var db1 = new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(write_res);
var repl_id = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(norm_lang,"clojure"))?(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"default-repl-id","default-repl-id",-432350337).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = cljs.core.first(cljs.core.keys(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"repl","repl",-35398667)], null))));
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "default";
}
}
})():null);
var db2 = (function (){var G__65659 = cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"generated-code","generated-code",1080010665)], null),bb_web_ds_tools.llm.executor.upsert_generated_code,artifact),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"selected-code-path","selected-code-path",1761994292)], null),v_path);
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(norm_lang,"clojure")) && (cljs.core.not(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db1,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"repl","repl",-35398667),repl_id,new cljs.core.Keyword(null,"id","id",-1388402092)], null)))))){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(G__65659,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"repl","repl",-35398667),repl_id], null),(function (existing){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),repl_id,new cljs.core.Keyword(null,"code","code",1586293142),"",new cljs.core.Keyword(null,"output","output",-1105869043),cljs.core.PersistentVector.EMPTY], null),existing], 0));
}));
} else {
return G__65659;
}
})();
var repl_fx = (function (){var G__65660 = norm_lang;
switch (G__65660) {
case "clojure":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.repl","update-code","bb-web-ds-tools.views.repl/update-code",-179820027),repl_id,code_str], null)], null);

break;
case "python":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.pyodide","set-code","bb-web-ds-tools.views.pyodide/set-code",-948832189),code_str], null)], null);

break;
case "r":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.r-repl","set-code","bb-web-ds-tools.views.r-repl/set-code",-1945147945),code_str], null)], null);

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__65660))));

}
})();
var fx = (function (){var G__65661 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [repl_fx], null);
if(cljs.core.truth_((function (){var and__5160__auto__ = open_tab_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
return new cljs.core.Keyword(null,"navigate?","navigate?",1528402194).cljs$core$IFn$_invoke$arity$1(opts);
} else {
return and__5160__auto__;
}
})())){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__65661,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"code-tab","code-tab",-2022166816),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tab","tab",-559583621),cljs.core.name(code_tab)], null)], null)], null));
} else {
return G__65661;
}
})();
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"db","db",993250759),db2,new cljs.core.Keyword(null,"fx","fx",-1237829572),fx,new cljs.core.Keyword(null,"vfs-changed?","vfs-changed?",1423992616),true,new cljs.core.Keyword(null,"new-code-count","new-code-count",-2061857073),(1),new cljs.core.Keyword(null,"result","result",1415092211),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ok?","ok?",447310304),new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword(null,"code-tab","code-tab",-2022166816),new cljs.core.Keyword(null,"tool","tool",-1298696470),new cljs.core.Keyword(null,"lang","lang",-1819677104),new cljs.core.Keyword(null,"summary","summary",380847952),new cljs.core.Keyword(null,"target-view","target-view",-2032886926),new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.Keyword("call","id","call/id",-1385615370)],[true,v_path,code_tab,"code_write",norm_lang,(""+"Wrote "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(norm_lang)+" script to "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v_path)+" & loaded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(code_tab))),new cljs.core.Keyword(null,"code-tab","code-tab",-2022166816),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"path","path",-188191168),v_path,new cljs.core.Keyword(null,"lang","lang",-1819677104),norm_lang,new cljs.core.Keyword(null,"code-tab","code-tab",-2022166816),cljs.core.name(code_tab)], null),call_id])], null);
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"code_write",new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"path","path",-188191168),target_path,new cljs.core.Keyword(null,"lang","lang",-1819677104),norm_lang,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(write_res),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Failed to write code to "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(target_path))], null)], null);
}
});
bb_web_ds_tools.llm.executor.exec_plot_vega_lite = (function bb_web_ds_tools$llm$executor$exec_plot_vega_lite(db,call_id,p__65662,opts){
var map__65663 = p__65662;
var map__65663__$1 = cljs.core.__destructure_map(map__65663);
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65663__$1,new cljs.core.Keyword(null,"title","title",636505583));
var spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65663__$1,new cljs.core.Keyword(null,"spec","spec",347520401));
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65663__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var data_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65663__$1,new cljs.core.Keyword(null,"data-path","data-path",674802181));
var send_to_portal_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65663__$1,new cljs.core.Keyword(null,"send-to-portal?","send-to-portal?",-201447828));
var spec_res = bb_web_ds_tools.llm.executor.parse_spec_value(spec);
var temp__5823__auto__ = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(spec_res);
if(cljs.core.truth_(temp__5823__auto__)){
var err = temp__5823__auto__;
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"plot_vega_lite",new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"error","error",-978969032),err,new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Invalid Vega-Lite spec: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err))], null)], null);
} else {
var spec_map = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(spec_res);
var vec__65664 = bb_web_ds_tools.llm.executor.ensure_vfs(db,opts);
var db0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65664,(0),null);
var vfs0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65664,(1),null);
var inline_vals = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(spec_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.Keyword(null,"values","values",372645556)], null));
var data_res = ((((cljs.core.sequential_QMARK_(inline_vals)) && (cljs.core.seq(inline_vals))))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok?","ok?",447310304),true,new cljs.core.Keyword(null,"rows","rows",850049680),cljs.core.vec(inline_vals)], null):(((!(clojure.string.blank_QMARK_(data_path))))?(function (){var read_res = bb_web_ds_tools.vfs.core.read_file.cljs$core$IFn$_invoke$arity$2(vfs0,data_path);
if(bb_web_ds_tools.vfs.core.ok_QMARK_(read_res)){
var entry = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(read_res);
var fmt = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","format","file/format",-1320554930).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("file","name","file/name",1848919477).cljs$core$IFn$_invoke$arity$1(entry),new cljs.core.Keyword(null,"csv","csv",-1164440893));
}
})();
var rows = bb_web_ds_tools.llm.executor.parse_content_as_rows(fmt,(function (){var or__5162__auto__ = new cljs.core.Keyword("file","content","file/content",12680964).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok?","ok?",447310304),true,new cljs.core.Keyword(null,"rows","rows",850049680),rows], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(read_res,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword("error","message","error/message",-502809098)], null),(""+"Data file not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(data_path)))], null);
}
})():new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok?","ok?",447310304),true,new cljs.core.Keyword(null,"rows","rows",850049680),cljs.core.vec((function (){var or__5162__auto__ = inline_vals;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})())], null)
));
if(cljs.core.not(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(data_res))){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db0,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"plot_vega_lite",new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(data_res),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Plot failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(data_res)))], null)], null);
} else {
var rows = cljs.core.vec(new cljs.core.Keyword(null,"rows","rows",850049680).cljs$core$IFn$_invoke$arity$1(data_res));
var chart_title = (function (){var or__5162__auto__ = ((clojure.string.blank_QMARK_(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(spec_map)))?null:new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(spec_map));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = ((clojure.string.blank_QMARK_(title))?null:title);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "Dashboard Plot";
}
}
})();
var final_spec = (function (){var G__65669 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(spec_map,new cljs.core.Keyword(null,"$schema","$schema",1635092088),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"$schema","$schema",1635092088).cljs$core$IFn$_invoke$arity$1(spec_map);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "https://vega.github.io/schema/vega-lite/v5.json";
}
})(),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"title","title",636505583),chart_title], 0));
if(((cljs.core.seq(rows)) || ((new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(spec_map) == null)))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__65669,new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"values","values",372645556),rows], null));
} else {
return G__65669;
}
})();
var chart_path = (((!(clojure.string.blank_QMARK_(path))))?path:(""+"/charts/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.executor.sanitize_slug(chart_title))+".vl.json"));
var spec_json = bb_web_ds_tools.llm.core.generate_json(final_spec);
var write_res = bb_web_ds_tools.llm.executor.write_vfs_into_db(db0,chart_path,spec_json,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"format","format",-1306924766),new cljs.core.Keyword(null,"json","json",1279968570)], null),opts);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(write_res))){
var entry = new cljs.core.Keyword(null,"entry","entry",505168823).cljs$core$IFn$_invoke$arity$1(write_res);
var now = bb_web_ds_tools.llm.executor.now_ms(opts);
var plot_entry = new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"id","id",-1388402092),bb_web_ds_tools.llm.executor.make_id(opts,"plot"),new cljs.core.Keyword(null,"title","title",636505583),chart_title,new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry),new cljs.core.Keyword(null,"data-path","data-path",674802181),data_path,new cljs.core.Keyword(null,"spec-edn","spec-edn",-357661522),final_spec,new cljs.core.Keyword(null,"data","data",-232669377),rows,new cljs.core.Keyword(null,"created-at","created-at",-89248644),now], null);
var portal_QMARK_ = cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(false,send_to_portal_QMARK_);
var db1 = cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(write_res),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"plots","plots",-405750310)], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),plot_entry);
var data_json = bb_web_ds_tools.llm.core.generate_json(rows);
var config_json = bb_web_ds_tools.llm.core.generate_json(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(final_spec,new cljs.core.Keyword(null,"data","data",-232669377)));
var fx = (function (){var G__65671 = cljs.core.PersistentVector.EMPTY;
var G__65671__$1 = ((portal_QMARK_)?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__65671,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),final_spec,new cljs.core.Keyword("portal.viewer","vega-lite","portal.viewer/vega-lite",-646682422)], null)], null)):G__65671);
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(G__65671__$1,new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","initialize","bb-web-ds-tools.views.vega-lite.events/initialize",-1222516143)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-format","bb-web-ds-tools.views.vega-lite.events/set-format",-370233380),new cljs.core.Keyword(null,"json","json",1279968570)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-structure","bb-web-ds-tools.views.vega-lite.events/set-structure",234846197),new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","update-data-input","bb-web-ds-tools.views.vega-lite.events/update-data-input",1369440052),data_json], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-config-mode","bb-web-ds-tools.views.vega-lite.events/set-config-mode",-2057938962),new cljs.core.Keyword(null,"json","json",1279968570)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-config-input","bb-web-ds-tools.views.vega-lite.events/set-config-input",-195817504),config_json], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-active-right-tab","bb-web-ds-tools.views.vega-lite.events/set-active-right-tab",688298150),new cljs.core.Keyword(null,"plot","plot",2086832225)], null)], null)], null));

})();
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"db","db",993250759),db1,new cljs.core.Keyword(null,"fx","fx",-1237829572),fx,new cljs.core.Keyword(null,"vfs-changed?","vfs-changed?",1423992616),true,new cljs.core.Keyword(null,"new-plots-count","new-plots-count",-1590959103),(1),new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"plot_vega_lite",new cljs.core.Keyword(null,"ok?","ok?",447310304),true,new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry),new cljs.core.Keyword(null,"target-view","target-view",-2032886926),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"title","title",636505583),chart_title,new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry),new cljs.core.Keyword(null,"rows","rows",850049680),cljs.core.count(rows),new cljs.core.Keyword(null,"sent-to-portal?","sent-to-portal?",1912905703),portal_QMARK_], null),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Created Vega-Lite plot \""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(chart_title)+"\" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(rows))+" rows) at "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((portal_QMARK_)?" & sent to Portal":null)))], null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db0,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"plot_vega_lite",new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"path","path",-188191168),chart_path,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(write_res),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Failed to save chart to "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(chart_path))], null)], null);
}
}
}
});
bb_web_ds_tools.llm.executor.exec_malli_infer = (function bb_web_ds_tools$llm$executor$exec_malli_infer(db,call_id,p__65672,opts){
var map__65673 = p__65672;
var map__65673__$1 = cljs.core.__destructure_map(map__65673);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65673__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var save_to = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65673__$1,new cljs.core.Keyword(null,"save-to","save-to",-478647620));
var max_enum = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65673__$1,new cljs.core.Keyword(null,"max-enum","max-enum",-1522169879));
var vec__65674 = bb_web_ds_tools.llm.executor.ensure_vfs(db,opts);
var db0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65674,(0),null);
var vfs0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65674,(1),null);
var read_res = bb_web_ds_tools.vfs.core.read_file.cljs$core$IFn$_invoke$arity$2(vfs0,path);
if(bb_web_ds_tools.vfs.core.error_QMARK_(read_res)){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db0,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"malli_infer",new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"path","path",-188191168),path,new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(read_res,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword("error","message","error/message",-502809098)], null),"Dataset file not found."),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Failed to read "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path))], null)], null);
} else {
var entry = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(read_res);
var fmt = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","format","file/format",-1320554930).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("file","name","file/name",1848919477).cljs$core$IFn$_invoke$arity$1(entry),new cljs.core.Keyword(null,"edn","edn",1317840885));
}
})();
var raw_content = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","content","file/content",12680964).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})();
var parsed = bb_web_ds_tools.llm.executor.parse_malli_input_data(fmt,raw_content);
var infer_res = bb_web_ds_tools.components.malli.infer_schema.cljs$core$IFn$_invoke$arity$2(parsed,(function (){var or__5162__auto__ = max_enum;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (20);
}
})());
if(cljs.core.not(new cljs.core.Keyword(null,"success","success",1890645906).cljs$core$IFn$_invoke$arity$1(infer_res))){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db0,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"malli_infer",new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"path","path",-188191168),path,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(infer_res),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Malli inference failed for "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path))], null)], null);
} else {
var schema_str = bb_web_ds_tools.components.malli.pretty_print_str(new cljs.core.Keyword(null,"schema","schema",-1582001791).cljs$core$IFn$_invoke$arity$1(infer_res));
var save_res = ((clojure.string.blank_QMARK_(save_to))?null:bb_web_ds_tools.llm.executor.write_vfs_into_db(db0,save_to,schema_str,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"format","format",-1306924766),new cljs.core.Keyword(null,"edn","edn",1317840885)], null),opts));
if(cljs.core.truth_((function (){var and__5160__auto__ = save_res;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(save_res));
} else {
return and__5160__auto__;
}
})())){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db0,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"malli_infer",new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"path","path",-188191168),save_to,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(save_res),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Failed to save Malli schema to "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(save_to))], null)], null);
} else {
var db1 = (cljs.core.truth_(save_res)?new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(save_res):db0);
var saved_path = (cljs.core.truth_(save_res)?cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(save_res,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"entry","entry",505168823),new cljs.core.Keyword("file","path","file/path",-191335748)], null)):null);
var malli_fmt = (cljs.core.truth_((function (){var fexpr__65678 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"csv","csv",-1164440893),null,new cljs.core.Keyword(null,"tsv","tsv",-1254214356),null,new cljs.core.Keyword(null,"edn","edn",1317840885),null,new cljs.core.Keyword(null,"json","json",1279968570),null], null), null);
return (fexpr__65678.cljs$core$IFn$_invoke$arity$1 ? fexpr__65678.cljs$core$IFn$_invoke$arity$1(fmt) : fexpr__65678.call(null,fmt));
})())?fmt:null);
var fx = (function (){var G__65679 = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("malli","initialize","malli/initialize",521496988)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("malli","update-schema-text","malli/update-schema-text",1159069507),schema_str], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("malli","update-inference-input","malli/update-inference-input",-2041829946),raw_content], null)], null)], null);
if(cljs.core.truth_(malli_fmt)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__65679,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("malli","set-input-format","malli/set-input-format",1977658647),malli_fmt], null)], null));
} else {
return G__65679;
}
})();
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"db","db",993250759),db1,new cljs.core.Keyword(null,"fx","fx",-1237829572),fx,new cljs.core.Keyword(null,"vfs-changed?","vfs-changed?",1423992616),cljs.core.boolean$(save_res),new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"malli_infer",new cljs.core.Keyword(null,"ok?","ok?",447310304),true,new cljs.core.Keyword(null,"path","path",-188191168),(function (){var or__5162__auto__ = saved_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return path;
}
})(),new cljs.core.Keyword(null,"target-view","target-view",-2032886926),new cljs.core.Keyword(null,"malli","malli",814072082),new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"source-path","source-path",-1955873712),path,new cljs.core.Keyword(null,"save-to","save-to",-478647620),saved_path,new cljs.core.Keyword(null,"schema-text","schema-text",-90970505),schema_str], null),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Inferred Malli schema from "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(saved_path)?(""+" & saved to "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(saved_path)):null)))], null)], null);
}
}
}
});
bb_web_ds_tools.llm.executor.exec_honeysql_compile = (function bb_web_ds_tools$llm$executor$exec_honeysql_compile(db,call_id,p__65687,opts){
var map__65688 = p__65687;
var map__65688__$1 = cljs.core.__destructure_map(map__65688);
var query_edn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65688__$1,new cljs.core.Keyword(null,"query-edn","query-edn",-2059015228));
var save_to = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65688__$1,new cljs.core.Keyword(null,"save-to","save-to",-478647620));
var res = bb_web_ds_tools.components.honeysql.convert_to_sql((function (){var or__5162__auto__ = query_edn;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());
if(cljs.core.not(new cljs.core.Keyword(null,"success","success",1890645906).cljs$core$IFn$_invoke$arity$1(res))){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"honeysql_compile",new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(res),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"HoneySQL compile failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(res)))], null)], null);
} else {
var sql_str = new cljs.core.Keyword(null,"output","output",-1105869043).cljs$core$IFn$_invoke$arity$1(res);
var sql_ext_QMARK_ = ((typeof save_to === 'string') && (clojure.string.ends_with_QMARK_(clojure.string.lower_case(clojure.string.trim(save_to)),".sql")));
var save_res = ((clojure.string.blank_QMARK_(save_to))?null:bb_web_ds_tools.llm.executor.write_vfs_into_db(db,save_to,((sql_ext_QMARK_)?sql_str:query_edn),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"format","format",-1306924766),((sql_ext_QMARK_)?new cljs.core.Keyword(null,"sql","sql",1251448786):new cljs.core.Keyword(null,"edn","edn",1317840885))], null),opts));
if(cljs.core.truth_((function (){var and__5160__auto__ = save_res;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(save_res));
} else {
return and__5160__auto__;
}
})())){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"honeysql_compile",new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"path","path",-188191168),save_to,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(save_res),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Failed to save query to "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(save_to))], null)], null);
} else {
var db1 = (cljs.core.truth_(save_res)?new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(save_res):db);
var saved_path = (cljs.core.truth_(save_res)?cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(save_res,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"entry","entry",505168823),new cljs.core.Keyword("file","path","file/path",-191335748)], null)):null);
var fx = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","update-input","honeysql/update-input",1611103297),query_edn], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","convert-to-sql","honeysql/convert-to-sql",1363941562)], null)], null)], null);
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"db","db",993250759),db1,new cljs.core.Keyword(null,"fx","fx",-1237829572),fx,new cljs.core.Keyword(null,"vfs-changed?","vfs-changed?",1423992616),cljs.core.boolean$(save_res),new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),"honeysql_compile",new cljs.core.Keyword(null,"ok?","ok?",447310304),true,new cljs.core.Keyword(null,"path","path",-188191168),saved_path,new cljs.core.Keyword(null,"target-view","target-view",-2032886926),new cljs.core.Keyword(null,"honeysql","honeysql",1617091670),new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"sql","sql",1251448786),sql_str,new cljs.core.Keyword(null,"save-to","save-to",-478647620),saved_path], null),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Compiled HoneySQL to SQL"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(saved_path)?(""+" & saved to "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(saved_path)):null)))], null)], null);
}
}
});
/**
 * Executes a single tool call map against `db`, returning
 * `{:db new-db :fx [...] :result {...} :vfs-changed? bool ...}`.
 */
bb_web_ds_tools.llm.executor.execute_tool_call = (function bb_web_ds_tools$llm$executor$execute_tool_call(var_args){
var G__65693 = arguments.length;
switch (G__65693) {
case 2:
return bb_web_ds_tools.llm.executor.execute_tool_call.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return bb_web_ds_tools.llm.executor.execute_tool_call.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.llm.executor.execute_tool_call.cljs$core$IFn$_invoke$arity$2 = (function (db,tool_call){
return bb_web_ds_tools.llm.executor.execute_tool_call.cljs$core$IFn$_invoke$arity$3(db,tool_call,cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.llm.executor.execute_tool_call.cljs$core$IFn$_invoke$arity$3 = (function (db,tool_call,opts){
var call_id = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(tool_call);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword("call","id","call/id",-1385615370).cljs$core$IFn$_invoke$arity$1(tool_call);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return bb_web_ds_tools.llm.executor.make_id(opts,"call");
}
}
})();
var raw_tool = new cljs.core.Keyword(null,"tool","tool",-1298696470).cljs$core$IFn$_invoke$arity$1(tool_call);
var raw_args = new cljs.core.Keyword(null,"args","args",1315556576).cljs$core$IFn$_invoke$arity$1(tool_call);
if(new cljs.core.Keyword(null,"valid?","valid?",-212412379).cljs$core$IFn$_invoke$arity$1(tool_call) === false){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = raw_tool;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "unknown";
}
})())),new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"error","error",-978969032),((typeof new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(tool_call) === 'string')?new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(tool_call):cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(tool_call)], 0))),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Invalid tool call arguments for "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(raw_tool))], null)], null);
} else {
var validation = bb_web_ds_tools.llm.tools.validate_tool_call(raw_tool,(function (){var or__5162__auto__ = raw_args;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})());
if(cljs.core.not(new cljs.core.Keyword(null,"valid?","valid?",-212412379).cljs$core$IFn$_invoke$arity$1(validation))){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),new cljs.core.Keyword(null,"tool-name","tool-name",613742581).cljs$core$IFn$_invoke$arity$1(validation),new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"error","error",-978969032),((typeof new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(validation) === 'string')?new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(validation):cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(validation)], 0))),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Validation failed for "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"tool-name","tool-name",613742581).cljs$core$IFn$_invoke$arity$1(validation)))], null)], null);
} else {
var tool_name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"tool","tool",-1298696470).cljs$core$IFn$_invoke$arity$1(validation));
var args = new cljs.core.Keyword(null,"args","args",1315556576).cljs$core$IFn$_invoke$arity$1(validation);
var G__65699 = tool_name;
switch (G__65699) {
case "vfs_list":
return bb_web_ds_tools.llm.executor.exec_vfs_list(db,call_id,args,opts);

break;
case "vfs_read":
return bb_web_ds_tools.llm.executor.exec_vfs_read(db,call_id,args,opts);

break;
case "vfs_write_data":
return bb_web_ds_tools.llm.executor.exec_vfs_write_data(db,call_id,args,opts);

break;
case "code_write":
return bb_web_ds_tools.llm.executor.exec_code_write(db,call_id,args,opts);

break;
case "plot_vega_lite":
return bb_web_ds_tools.llm.executor.exec_plot_vega_lite(db,call_id,args,opts);

break;
case "malli_infer":
return bb_web_ds_tools.llm.executor.exec_malli_infer(db,call_id,args,opts);

break;
case "honeysql_compile":
return bb_web_ds_tools.llm.executor.exec_honeysql_compile(db,call_id,args,opts);

break;
default:
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword("call","id","call/id",-1385615370),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),tool_name,new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"error","error",-978969032),(""+"Unsupported tool: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tool_name)),new cljs.core.Keyword(null,"summary","summary",380847952),(""+"Unsupported tool: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tool_name))], null)], null);

}
}
}
}));

(bb_web_ds_tools.llm.executor.execute_tool_call.cljs$lang$maxFixedArity = 3);

/**
 * Purely executes a sequence of validated (or raw) tool calls against `db`.
 * Returns:
 * `{:db new-db
 *   :fx [...]
 *   :results [{:call/id :tool :ok? :summary :error ...}]
 *   :vfs-changed? bool
 *   :new-plots-count int
 *   :new-code-count int}`.
 */
bb_web_ds_tools.llm.executor.execute_tool_calls = (function bb_web_ds_tools$llm$executor$execute_tool_calls(var_args){
var G__65701 = arguments.length;
switch (G__65701) {
case 2:
return bb_web_ds_tools.llm.executor.execute_tool_calls.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return bb_web_ds_tools.llm.executor.execute_tool_calls.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.llm.executor.execute_tool_calls.cljs$core$IFn$_invoke$arity$2 = (function (db,tool_calls){
return bb_web_ds_tools.llm.executor.execute_tool_calls.cljs$core$IFn$_invoke$arity$3(db,tool_calls,cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.llm.executor.execute_tool_calls.cljs$core$IFn$_invoke$arity$3 = (function (db,tool_calls,opts){
var init_state = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"db","db",993250759),db,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"results","results",-1134170113),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"vfs-changed?","vfs-changed?",1423992616),false,new cljs.core.Keyword(null,"new-plots-count","new-plots-count",-1590959103),(0),new cljs.core.Keyword(null,"new-code-count","new-code-count",-2061857073),(0)], null);
var final$ = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,call){
var step = bb_web_ds_tools.llm.executor.execute_tool_call.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(acc),call,opts);
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"db","db",993250759),new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(step),new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"fx","fx",-1237829572).cljs$core$IFn$_invoke$arity$1(acc),new cljs.core.Keyword(null,"fx","fx",-1237829572).cljs$core$IFn$_invoke$arity$1(step)),new cljs.core.Keyword(null,"results","results",-1134170113),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"results","results",-1134170113).cljs$core$IFn$_invoke$arity$1(acc),new cljs.core.Keyword(null,"result","result",1415092211).cljs$core$IFn$_invoke$arity$1(step)),new cljs.core.Keyword(null,"vfs-changed?","vfs-changed?",1423992616),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"vfs-changed?","vfs-changed?",1423992616).cljs$core$IFn$_invoke$arity$1(acc);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.boolean$(new cljs.core.Keyword(null,"vfs-changed?","vfs-changed?",1423992616).cljs$core$IFn$_invoke$arity$1(step));
}
})(),new cljs.core.Keyword(null,"new-plots-count","new-plots-count",-1590959103),(new cljs.core.Keyword(null,"new-plots-count","new-plots-count",-1590959103).cljs$core$IFn$_invoke$arity$1(acc) + (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"new-plots-count","new-plots-count",-1590959103).cljs$core$IFn$_invoke$arity$1(step);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})()),new cljs.core.Keyword(null,"new-code-count","new-code-count",-2061857073),(new cljs.core.Keyword(null,"new-code-count","new-code-count",-2061857073).cljs$core$IFn$_invoke$arity$1(acc) + (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"new-code-count","new-code-count",-2061857073).cljs$core$IFn$_invoke$arity$1(step);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})())], null);
}),init_state,(function (){var or__5162__auto__ = tool_calls;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})());
var G__65702 = final$;
if(cljs.core.truth_(new cljs.core.Keyword(null,"vfs-changed?","vfs-changed?",1423992616).cljs$core$IFn$_invoke$arity$1(final$))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__65702,new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.conj,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","save","vfs/save",1849699810),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(final$,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"db","db",993250759),bb_web_ds_tools.vfs.state.vfs_db_key], null))], null));
} else {
return G__65702;
}
}));

(bb_web_ds_tools.llm.executor.execute_tool_calls.cljs$lang$maxFixedArity = 3);

/**
 * Extracts prompt-building context (`llm.core/build-prompt` / `simulate-response`)
 * from current Re-frame `db` and `query`.
 */
bb_web_ds_tools.llm.executor.build_prompt_context = (function bb_web_ds_tools$llm$executor$build_prompt_context(db,query){
var vfs_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.vfs.state.vfs_db_key);
var ws = (cljs.core.truth_(vfs_val)?bb_web_ds_tools.vfs.core.get_workspace.cljs$core$IFn$_invoke$arity$1(vfs_val):null);
var ws_files = (cljs.core.truth_(vfs_val)?bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$1(vfs_val):null);
var history__$1 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"gemma","gemma",2017704848),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"messages","messages",345434482)], null),cljs.core.PersistentVector.EMPTY);
var lang = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"preferred-lang","preferred-lang",1285988782)], null),"clojure");
return new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"query","query",-1288509510),query,new cljs.core.Keyword(null,"user-query","user-query",828192213),query,new cljs.core.Keyword(null,"preferred-lang","preferred-lang",1285988782),lang,new cljs.core.Keyword(null,"workspace-id","workspace-id",-196897435),new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(ws),new cljs.core.Keyword(null,"workspace-name","workspace-name",-1644178709),new cljs.core.Keyword("workspace","name","workspace/name",-1408521004).cljs$core$IFn$_invoke$arity$1(ws),new cljs.core.Keyword(null,"workspace-files","workspace-files",2129954136),ws_files,new cljs.core.Keyword(null,"history","history",-247395220),history__$1], null);
});
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","generate-demo-fx","bb-web-ds-tools.views.gemma/generate-demo-fx",1667687387),(function (prompt_ctx){
var raw = bb_web_ds_tools.llm.core.simulate_response(prompt_ctx);
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","handle-llm-response","bb-web-ds-tools.views.gemma/handle-llm-response",-1485796488),raw], null));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","initialize","bb-web-ds-tools.views.gemma/initialize",1645538905),(function (p__65703,_){
var map__65704 = p__65703;
var map__65704__$1 = cljs.core.__destructure_map(map__65704);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65704__$1,new cljs.core.Keyword(null,"db","db",993250759));
var has_user_input_QMARK_ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"gemma","gemma",2017704848),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
var has_comp_state_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.llm.executor.gemma_db_key);
var has_vfs_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.vfs.state.vfs_db_key);
var starter_vfs = (cljs.core.truth_(has_vfs_QMARK_)?null:bb_web_ds_tools.vfs.core.create_starter_vfs.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"now","now",-1650525531),Date.now()], null)));
var default_url = new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1((bb_web_ds_tools.llm.core.preset_by_id.cljs$core$IFn$_invoke$arity$1 ? bb_web_ds_tools.llm.core.preset_by_id.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.executor.default_preset_id) : bb_web_ds_tools.llm.core.preset_by_id.call(null,bb_web_ds_tools.llm.executor.default_preset_id)));
var opfs_QMARK_ = bb_web_ds_tools.llm.model_storage.opfs_supported_QMARK_();
var new_db = (function (){var G__65705 = (function (){var G__65706 = (function (){var G__65707 = db;
if(cljs.core.not(has_user_input_QMARK_)){
return cljs.core.assoc_in(G__65707,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"gemma","gemma",2017704848),new cljs.core.Keyword(null,"default","default",-1987822328)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"messages","messages",345434482),cljs.core.PersistentVector.EMPTY], null));
} else {
return G__65707;
}
})();
if(cljs.core.not(has_comp_state_QMARK_)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__65706,bb_web_ds_tools.llm.executor.gemma_db_key,cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"tool-activity","tool-activity",1121730177),new cljs.core.Keyword(null,"active-output-tab","active-output-tab",-442798749),new cljs.core.Keyword(null,"demo-mode?","demo-mode?",-1407653244),new cljs.core.Keyword(null,"draft-prompt","draft-prompt",544239045),new cljs.core.Keyword(null,"model-loaded?","model-loaded?",1625615782),new cljs.core.Keyword(null,"loaded-model-name","loaded-model-name",-1073184122),new cljs.core.Keyword(null,"opfs-supported?","opfs-supported?",-2029620378),new cljs.core.Keyword(null,"loading?","loading?",1905707049),new cljs.core.Keyword(null,"generated-code","generated-code",1080010665),new cljs.core.Keyword(null,"cached-models","cached-models",-1815273365),new cljs.core.Keyword(null,"preferred-lang","preferred-lang",1285988782),new cljs.core.Keyword(null,"selected-preset","selected-preset",-1690341517),new cljs.core.Keyword(null,"selected-code-path","selected-code-path",1761994292),new cljs.core.Keyword(null,"follow-up-depth","follow-up-depth",-23698922),new cljs.core.Keyword(null,"auto-execute?","auto-execute?",934539704),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"model-url","model-url",-860460711),new cljs.core.Keyword(null,"plots","plots",-405750310),new cljs.core.Keyword(null,"show-model-panel?","show-model-panel?",592607419),new cljs.core.Keyword(null,"download","download",-300081668)],[cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"plots","plots",-405750310),false,"",false,null,opfs_QMARK_,false,cljs.core.PersistentVector.EMPTY,cljs.core.PersistentVector.EMPTY,"clojure",bb_web_ds_tools.llm.executor.default_preset_id,null,(0),true,null,default_url,cljs.core.PersistentVector.EMPTY,false,new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"idle","idle",-2007156861),new cljs.core.Keyword(null,"filename","filename",-1428840783),null,new cljs.core.Keyword(null,"loaded-bytes","loaded-bytes",-1141520756),(0),new cljs.core.Keyword(null,"total-bytes","total-bytes",1693967112),null,new cljs.core.Keyword(null,"percent","percent",2031453817),(0),new cljs.core.Keyword(null,"speed-bps","speed-bps",1035729816),(0),new cljs.core.Keyword(null,"error","error",-978969032),null], null)]));
} else {
return G__65706;
}
})();
if(cljs.core.truth_(starter_vfs)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(G__65705,bb_web_ds_tools.vfs.state.vfs_db_key,starter_vfs,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"selected-path","selected-path",-759818842),"/data/sales.csv",new cljs.core.Keyword(null,"expanded-dirs","expanded-dirs",-450922980),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 7, ["/schemas",null,"/experiments",null,"/",null,"/scripts",null,"/charts",null,"/data",null,"/queries",null], null), null),new cljs.core.Keyword(null,"search-query","search-query",-1077556709),"",new cljs.core.Keyword(null,"search-content?","search-content?",-1836293858),false], null)], 0));
} else {
return G__65705;
}
})();
var G__65708 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),new_db], null);
if(((cljs.core.not(has_comp_state_QMARK_)) && (opfs_QMARK_))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__65708,new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","refresh-cached-models-fx","bb-web-ds-tools.views.gemma/refresh-cached-models-fx",-1863203273)], null)], null));
} else {
return G__65708;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-loading","bb-web-ds-tools.views.gemma/set-loading",1961048351),(function (db,p__65709){
var vec__65710 = p__65709;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65710,(0),null);
var loading_QMARK_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65710,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),loading_QMARK_);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-error","bb-web-ds-tools.views.gemma/set-error",1578779084),(function (db,p__65713){
var vec__65714 = p__65713;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65714,(0),null);
var error = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65714,(1),null);
return cljs.core.update.cljs$core$IFn$_invoke$arity$variadic(db,bb_web_ds_tools.llm.executor.gemma_db_key,cljs.core.assoc,new cljs.core.Keyword(null,"error","error",-978969032),error,new cljs.core.Keyword(null,"loading?","loading?",1905707049),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([false], 0));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","model-loaded","bb-web-ds-tools.views.gemma/model-loaded",-265479602),(function (db,p__65717){
var vec__65718 = p__65717;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65718,(0),null);
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65718,(1),null);
var G__65721 = cljs.core.update.cljs$core$IFn$_invoke$arity$variadic(db,bb_web_ds_tools.llm.executor.gemma_db_key,cljs.core.assoc,new cljs.core.Keyword(null,"model-loaded?","model-loaded?",1625615782),true,new cljs.core.Keyword(null,"loading?","loading?",1905707049),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([false,new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"show-model-panel?","show-model-panel?",592607419),false], 0));
if((!(clojure.string.blank_QMARK_(label)))){
return cljs.core.assoc_in(G__65721,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"loaded-model-name","loaded-model-name",-1073184122)], null),label);
} else {
return G__65721;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","add-message","bb-web-ds-tools.views.gemma/add-message",-287683400),(function (db,p__65722){
var vec__65723 = p__65722;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65723,(0),null);
var role = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65723,(1),null);
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65723,(2),null);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"gemma","gemma",2017704848),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"messages","messages",345434482)], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),role,new cljs.core.Keyword(null,"content","content",15833224),text], null));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","load-model","bb-web-ds-tools.views.gemma/load-model",595672016),(function (p__65727,p__65728){
var map__65729 = p__65727;
var map__65729__$1 = cljs.core.__destructure_map(map__65729);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65729__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__65730 = p__65728;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65730,(0),null);
var model_source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65730,(1),null);
var label = ((typeof model_source === 'string')?model_source:((cljs.core.map_QMARK_(model_source))?(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"filename","filename",-1428840783).cljs$core$IFn$_invoke$arity$1(model_source);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(model_source);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(model_source);
}
}
})():null
));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),(function (){var G__65734 = cljs.core.update.cljs$core$IFn$_invoke$arity$variadic(db,bb_web_ds_tools.llm.executor.gemma_db_key,cljs.core.assoc,new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([null], 0));
if((!(clojure.string.blank_QMARK_(label)))){
return cljs.core.assoc_in(G__65734,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"loaded-model-name","loaded-model-name",-1073184122)], null),label);
} else {
return G__65734;
}
})(),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","load-model-fx","bb-web-ds-tools.views.gemma/load-model-fx",225161033),model_source], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","select-preset","bb-web-ds-tools.views.gemma/select-preset",669488363),(function (db,p__65737){
var vec__65738 = p__65737;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65738,(0),null);
var preset_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65738,(1),null);
var preset = cljs.core.get.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.core.preset_by_id,preset_id);
var G__65741 = cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"selected-preset","selected-preset",-1690341517)], null),preset_id);
if(cljs.core.truth_(preset)){
return cljs.core.assoc_in(G__65741,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"model-url","model-url",-860460711)], null),new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(preset));
} else {
return G__65741;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-model-url","bb-web-ds-tools.views.gemma/set-model-url",1948344338),(function (db,p__65742){
var vec__65743 = p__65742;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65743,(0),null);
var url = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65743,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"model-url","model-url",-860460711)], null),url);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-demo-mode","bb-web-ds-tools.views.gemma/set-demo-mode",1983372063),(function (db,p__65746){
var vec__65747 = p__65746;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65747,(0),null);
var enabled_QMARK_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65747,(1),null);
return cljs.core.update.cljs$core$IFn$_invoke$arity$variadic(db,bb_web_ds_tools.llm.executor.gemma_db_key,cljs.core.assoc,new cljs.core.Keyword(null,"demo-mode?","demo-mode?",-1407653244),cljs.core.boolean$(enabled_QMARK_),new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([null,new cljs.core.Keyword(null,"show-model-panel?","show-model-panel?",592607419),false], 0));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-preferred-lang","bb-web-ds-tools.views.gemma/set-preferred-lang",-1435465443),(function (db,p__65750){
var vec__65751 = p__65750;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65751,(0),null);
var lang = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65751,(1),null);
var norm = (function (){var s = (function (){var G__65754 = (((lang instanceof cljs.core.Keyword))?cljs.core.name(lang):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(lang)));
var G__65754__$1 = (((G__65754 == null))?null:clojure.string.trim(G__65754));
if((G__65754__$1 == null)){
return null;
} else {
return clojure.string.lower_case(G__65754__$1);
}
})();
if(cljs.core.truth_((function (){var fexpr__65755 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, ["clojure",null,"r",null,"python",null], null), null);
return (fexpr__65755.cljs$core$IFn$_invoke$arity$1 ? fexpr__65755.cljs$core$IFn$_invoke$arity$1(s) : fexpr__65755.call(null,s));
})())){
return s;
} else {
return "clojure";
}
})();
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"preferred-lang","preferred-lang",1285988782)], null),norm);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-auto-execute","bb-web-ds-tools.views.gemma/set-auto-execute",-58419806),(function (db,p__65756){
var vec__65757 = p__65756;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65757,(0),null);
var enabled_QMARK_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65757,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"auto-execute?","auto-execute?",934539704)], null),cljs.core.boolean$(enabled_QMARK_));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-draft-prompt","bb-web-ds-tools.views.gemma/set-draft-prompt",-756841313),(function (db,p__65760){
var vec__65761 = p__65760;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65761,(0),null);
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65761,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"draft-prompt","draft-prompt",544239045)], null),(function (){var or__5162__auto__ = text;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-active-output-tab","bb-web-ds-tools.views.gemma/set-active-output-tab",1357483131),(function (db,p__65764){
var vec__65765 = p__65764;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65765,(0),null);
var tab = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65765,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"active-output-tab","active-output-tab",-442798749)], null),tab);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","select-code-path","bb-web-ds-tools.views.gemma/select-code-path",203182076),(function (db,p__65768){
var vec__65769 = p__65768;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65769,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65769,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"selected-code-path","selected-code-path",1761994292)], null),path);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-show-model-panel","bb-web-ds-tools.views.gemma/set-show-model-panel",1726390516),(function (db,p__65772){
var vec__65773 = p__65772;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65773,(0),null);
var show_QMARK_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65773,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"show-model-panel?","show-model-panel?",592607419)], null),cljs.core.boolean$(show_QMARK_));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","clear-plots","bb-web-ds-tools.views.gemma/clear-plots",22165555),(function (db,_){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"plots","plots",-405750310)], null),cljs.core.PersistentVector.EMPTY);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","upload-vfs-file","bb-web-ds-tools.views.gemma/upload-vfs-file",-1716225860),(function (p__65782,p__65783){
var map__65784 = p__65782;
var map__65784__$1 = cljs.core.__destructure_map(map__65784);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65784__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__65785 = p__65783;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65785,(0),null);
var map__65788 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65785,(1),null);
var map__65788__$1 = cljs.core.__destructure_map(map__65788);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65788__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65788__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65788__$1,new cljs.core.Keyword(null,"content","content",15833224));
var format = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65788__$1,new cljs.core.Keyword(null,"format","format",-1306924766));
var clean_name = bb_web_ds_tools.llm.executor.sanitize_upload_name(name);
var target_path = (((!(clojure.string.blank_QMARK_(path))))?path:(""+"/uploads/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clean_name)));
var write_opts = (function (){var G__65790 = cljs.core.PersistentArrayMap.EMPTY;
if(cljs.core.truth_(format)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__65790,new cljs.core.Keyword(null,"format","format",-1306924766),format);
} else {
return G__65790;
}
})();
var write_res = bb_web_ds_tools.llm.executor.write_vfs_into_db(db,target_path,(function (){var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),write_opts,cljs.core.PersistentArrayMap.EMPTY);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(write_res))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(write_res),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"error","error",-978969032)], null),null),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","save","vfs/save",1849699810),new cljs.core.Keyword(null,"vfs","vfs",-1881234018).cljs$core$IFn$_invoke$arity$1(write_res)], null)], null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"error","error",-978969032)], null),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(write_res))], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","send-message","bb-web-ds-tools.views.gemma/send-message",1070168611),(function (p__65793,p__65794){
var map__65795 = p__65793;
var map__65795__$1 = cljs.core.__destructure_map(map__65795);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65795__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__65796 = p__65794;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65796,(0),null);
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65796,(1),null);
var clean_text = ((typeof text === 'string')?text:(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = text;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})())));
var demo_mode_QMARK_ = cljs.core.boolean$(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"demo-mode?","demo-mode?",-1407653244)], null)));
var loaded_QMARK_ = cljs.core.boolean$(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"model-loaded?","model-loaded?",1625615782)], null)));
if(clojure.string.blank_QMARK_(clean_text)){
return cljs.core.PersistentArrayMap.EMPTY;
} else {
if(demo_mode_QMARK_){
var prompt_ctx = bb_web_ds_tools.llm.executor.build_prompt_context(db,clean_text);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"gemma","gemma",2017704848),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"messages","messages",345434482)], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),new cljs.core.Keyword(null,"user","user",1532431356),new cljs.core.Keyword(null,"content","content",15833224),clean_text], null)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"draft-prompt","draft-prompt",544239045)], null),""),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"follow-up-depth","follow-up-depth",-23698922)], null),(0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),true),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"error","error",-978969032)], null),null),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","generate-demo-fx","bb-web-ds-tools.views.gemma/generate-demo-fx",1667687387),prompt_ctx], null)], null)], null);
} else {
if(loaded_QMARK_){
var full_prompt = bb_web_ds_tools.llm.core.build_prompt(bb_web_ds_tools.llm.executor.build_prompt_context(db,clean_text));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"gemma","gemma",2017704848),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"messages","messages",345434482)], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),new cljs.core.Keyword(null,"user","user",1532431356),new cljs.core.Keyword(null,"content","content",15833224),clean_text], null)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"draft-prompt","draft-prompt",544239045)], null),""),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"follow-up-depth","follow-up-depth",-23698922)], null),(0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),true),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"error","error",-978969032)], null),null),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","generate-response-fx","bb-web-ds-tools.views.gemma/generate-response-fx",-476111213),full_prompt], null)], null)], null);
} else {
return cljs.core.PersistentArrayMap.EMPTY;

}
}
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","handle-llm-response","bb-web-ds-tools.views.gemma/handle-llm-response",-1485796488),(function (p__65814,p__65815){
var map__65816 = p__65814;
var map__65816__$1 = cljs.core.__destructure_map(map__65816);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65816__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__65817 = p__65815;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65817,(0),null);
var raw_response = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65817,(1),null);
var parsed = bb_web_ds_tools.llm.core.parse_response(raw_response);
var assistant_text = new cljs.core.Keyword(null,"assistant-text","assistant-text",-151196533).cljs$core$IFn$_invoke$arity$1(parsed);
var tool_calls = new cljs.core.Keyword(null,"tool-calls","tool-calls",-1569301404).cljs$core$IFn$_invoke$arity$1(parsed);
var parse_errors = new cljs.core.Keyword(null,"parse-errors","parse-errors",1696049102).cljs$core$IFn$_invoke$arity$1(parsed);
var display_text = (((!(clojure.string.blank_QMARK_(assistant_text))))?assistant_text:((cljs.core.seq(tool_calls))?"Prepared workbench tool calls.":(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(raw_response))
));
var prev_msgs = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"gemma","gemma",2017704848),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"messages","messages",345434482)], null),cljs.core.PersistentVector.EMPTY);
var msg_idx = cljs.core.count(prev_msgs);
var db1 = cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"gemma","gemma",2017704848),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"messages","messages",345434482)], null),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prev_msgs,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),new cljs.core.Keyword(null,"model","model",331153215),new cljs.core.Keyword(null,"content","content",15833224),display_text], null)));
var auto_exec_QMARK_ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"auto-execute?","auto-execute?",934539704)], null),true);
var demo_mode_QMARK_ = cljs.core.boolean$(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"demo-mode?","demo-mode?",-1407653244)], null)));
var loaded_QMARK_ = cljs.core.boolean$(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"model-loaded?","model-loaded?",1625615782)], null)));
var depth = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"follow-up-depth","follow-up-depth",-23698922)], null),(0));
var now = Date.now();
if(cljs.core.truth_((function (){var and__5160__auto__ = auto_exec_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.seq(tool_calls);
} else {
return and__5160__auto__;
}
})())){
var exec_res = bb_web_ds_tools.llm.executor.execute_tool_calls.cljs$core$IFn$_invoke$arity$3(db1,tool_calls,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"navigate?","navigate?",1528402194),false,new cljs.core.Keyword(null,"now","now",-1650525531),now], null));
var activity = new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"id","id",-1388402092),(""+"turn-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_idx)+"-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(now)),new cljs.core.Keyword(null,"msg-idx","msg-idx",-542401289),msg_idx,new cljs.core.Keyword(null,"tool-calls","tool-calls",-1569301404),tool_calls,new cljs.core.Keyword(null,"parse-errors","parse-errors",1696049102),parse_errors,new cljs.core.Keyword(null,"results","results",-1134170113),new cljs.core.Keyword(null,"results","results",-1134170113).cljs$core$IFn$_invoke$arity$1(exec_res),new cljs.core.Keyword(null,"executed?","executed?",802143904),true,new cljs.core.Keyword(null,"created-at","created-at",-89248644),now], null);
var read_only_QMARK_ = (((!(demo_mode_QMARK_))) && (((loaded_QMARK_) && (((cljs.core.empty_QMARK_(parse_errors)) && (((cljs.core.every_QMARK_((function (p1__65809_SHARP_){
var G__65835 = new cljs.core.Keyword(null,"tool","tool",-1298696470).cljs$core$IFn$_invoke$arity$1(p1__65809_SHARP_);
var fexpr__65834 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["vfs_list",null,"vfs_read",null], null), null);
return (fexpr__65834.cljs$core$IFn$_invoke$arity$1 ? fexpr__65834.cljs$core$IFn$_invoke$arity$1(G__65835) : fexpr__65834.call(null,G__65835));
}),tool_calls)) && (((cljs.core.every_QMARK_(new cljs.core.Keyword(null,"ok?","ok?",447310304),new cljs.core.Keyword(null,"results","results",-1134170113).cljs$core$IFn$_invoke$arity$1(exec_res))) && ((depth < (2))))))))))));
var db2 = (function (){var G__65836 = (function (){var G__65837 = cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(exec_res),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"tool-activity","tool-activity",1121730177)], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),activity);
if((new cljs.core.Keyword(null,"new-plots-count","new-plots-count",-1590959103).cljs$core$IFn$_invoke$arity$1(exec_res) > (0))){
return cljs.core.assoc_in(G__65837,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"active-output-tab","active-output-tab",-442798749)], null),new cljs.core.Keyword(null,"plots","plots",-405750310));
} else {
return G__65837;
}
})();
if((((new cljs.core.Keyword(null,"new-plots-count","new-plots-count",-1590959103).cljs$core$IFn$_invoke$arity$1(exec_res) === (0))) && ((((new cljs.core.Keyword(null,"new-code-count","new-code-count",-2061857073).cljs$core$IFn$_invoke$arity$1(exec_res) > (0))) && (cljs.core.empty_QMARK_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(exec_res),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"plots","plots",-405750310)], null)))))))){
return cljs.core.assoc_in(G__65836,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"active-output-tab","active-output-tab",-442798749)], null),new cljs.core.Keyword(null,"code","code",1586293142));
} else {
return G__65836;
}
})();
var follow_prompt = ((read_only_QMARK_)?bb_web_ds_tools.llm.core.build_prompt(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.llm.executor.build_prompt_context(db2,null),new cljs.core.Keyword(null,"tool-results","tool-results",-888507743),new cljs.core.Keyword(null,"results","results",-1134170113).cljs$core$IFn$_invoke$arity$1(exec_res))):null);
var db3 = ((read_only_QMARK_)?cljs.core.assoc_in(cljs.core.assoc_in(db2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"follow-up-depth","follow-up-depth",-23698922)], null),(depth + (1))),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),true):cljs.core.assoc_in(db2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false));
var fx = (function (){var G__65842 = new cljs.core.Keyword(null,"fx","fx",-1237829572).cljs$core$IFn$_invoke$arity$1(exec_res);
if(read_only_QMARK_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__65842,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","generate-response-fx","bb-web-ds-tools.views.gemma/generate-response-fx",-476111213),follow_prompt], null));
} else {
return G__65842;
}
})();
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),db3,new cljs.core.Keyword(null,"fx","fx",-1237829572),fx], null);
} else {
var db2 = (function (){var G__65843 = cljs.core.assoc_in(db1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false);
if(((cljs.core.seq(tool_calls)) || (cljs.core.seq(parse_errors)))){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(G__65843,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"tool-activity","tool-activity",1121730177)], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"id","id",-1388402092),(""+"turn-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_idx)+"-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(now)),new cljs.core.Keyword(null,"msg-idx","msg-idx",-542401289),msg_idx,new cljs.core.Keyword(null,"tool-calls","tool-calls",-1569301404),tool_calls,new cljs.core.Keyword(null,"parse-errors","parse-errors",1696049102),parse_errors,new cljs.core.Keyword(null,"results","results",-1134170113),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"executed?","executed?",802143904),false,new cljs.core.Keyword(null,"created-at","created-at",-89248644),now], null));
} else {
return G__65843;
}
})();
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),db2], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","apply-tool-activity","bb-web-ds-tools.views.gemma/apply-tool-activity",-2097119674),(function (p__65846,p__65847){
var map__65848 = p__65846;
var map__65848__$1 = cljs.core.__destructure_map(map__65848);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65848__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__65849 = p__65847;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65849,(0),null);
var activity_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65849,(1),null);
var activities = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"tool-activity","tool-activity",1121730177)], null),cljs.core.PersistentVector.EMPTY);
var idx = cljs.core.first(cljs.core.keep_indexed.cljs$core$IFn$_invoke$arity$2((function (i,a){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(a),activity_id)){
return i;
} else {
return null;
}
}),activities));
var activity = (cljs.core.truth_(idx)?cljs.core.nth.cljs$core$IFn$_invoke$arity$2(activities,idx):null);
if(cljs.core.truth_((function (){var and__5160__auto__ = activity;
if(cljs.core.truth_(and__5160__auto__)){
return ((cljs.core.not(new cljs.core.Keyword(null,"executed?","executed?",802143904).cljs$core$IFn$_invoke$arity$1(activity))) && (cljs.core.seq(new cljs.core.Keyword(null,"tool-calls","tool-calls",-1569301404).cljs$core$IFn$_invoke$arity$1(activity))));
} else {
return and__5160__auto__;
}
})())){
var exec_res = bb_web_ds_tools.llm.executor.execute_tool_calls.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"tool-calls","tool-calls",-1569301404).cljs$core$IFn$_invoke$arity$1(activity),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"navigate?","navigate?",1528402194),false], null));
var db_SINGLEQUOTE_ = (function (){var G__65852 = (function (){var G__65853 = cljs.core.assoc_in(cljs.core.assoc_in(new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(exec_res),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"tool-activity","tool-activity",1121730177),idx,new cljs.core.Keyword(null,"results","results",-1134170113)], null),new cljs.core.Keyword(null,"results","results",-1134170113).cljs$core$IFn$_invoke$arity$1(exec_res)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"tool-activity","tool-activity",1121730177),idx,new cljs.core.Keyword(null,"executed?","executed?",802143904)], null),true);
if((new cljs.core.Keyword(null,"new-plots-count","new-plots-count",-1590959103).cljs$core$IFn$_invoke$arity$1(exec_res) > (0))){
return cljs.core.assoc_in(G__65853,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"active-output-tab","active-output-tab",-442798749)], null),new cljs.core.Keyword(null,"plots","plots",-405750310));
} else {
return G__65853;
}
})();
if((((new cljs.core.Keyword(null,"new-plots-count","new-plots-count",-1590959103).cljs$core$IFn$_invoke$arity$1(exec_res) === (0))) && ((((new cljs.core.Keyword(null,"new-code-count","new-code-count",-2061857073).cljs$core$IFn$_invoke$arity$1(exec_res) > (0))) && (cljs.core.empty_QMARK_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(exec_res),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"plots","plots",-405750310)], null)))))))){
return cljs.core.assoc_in(G__65852,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"active-output-tab","active-output-tab",-442798749)], null),new cljs.core.Keyword(null,"code","code",1586293142));
} else {
return G__65852;
}
})();
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),db_SINGLEQUOTE_,new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.Keyword(null,"fx","fx",-1237829572).cljs$core$IFn$_invoke$arity$1(exec_res)], null);
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","update-generated-code","bb-web-ds-tools.views.gemma/update-generated-code",2071905990),(function (db,p__65854){
var vec__65855 = p__65854;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65855,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65855,(1),null);
var new_code = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65855,(2),null);
var now = Date.now();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"generated-code","generated-code",1080010665)], null),(function (items){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (item){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(item),path)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(item,new cljs.core.Keyword(null,"code","code",1586293142),new_code,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"updated-at","updated-at",-1592622336),now], 0));
} else {
return item;
}
}),items);
}));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","save-generated-code-to-vfs","bb-web-ds-tools.views.gemma/save-generated-code-to-vfs",-1242252613),(function (p__65860,p__65861){
var map__65862 = p__65860;
var map__65862__$1 = cljs.core.__destructure_map(map__65862);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65862__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__65863 = p__65861;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65863,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65863,(1),null);
var artifact = cljs.core.some((function (p1__65859_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(p1__65859_SHARP_),path)){
return p1__65859_SHARP_;
} else {
return null;
}
}),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"generated-code","generated-code",1080010665)], null)));
if(cljs.core.truth_(artifact)){
var exec_res = bb_web_ds_tools.llm.executor.execute_tool_call.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tool","tool",-1298696470),"code_write",new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"lang","lang",-1819677104),new cljs.core.Keyword(null,"lang","lang",-1819677104).cljs$core$IFn$_invoke$arity$1(artifact),new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(artifact),new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.Keyword(null,"code","code",1586293142).cljs$core$IFn$_invoke$arity$1(artifact),new cljs.core.Keyword(null,"open-tab?","open-tab?",1808006613),false], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"navigate?","navigate?",1528402194),false], null));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(exec_res),new cljs.core.Keyword(null,"fx","fx",-1237829572),(function (){var G__65868 = new cljs.core.Keyword(null,"fx","fx",-1237829572).cljs$core$IFn$_invoke$arity$1(exec_res);
if(cljs.core.truth_(new cljs.core.Keyword(null,"vfs-changed?","vfs-changed?",1423992616).cljs$core$IFn$_invoke$arity$1(exec_res))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__65868,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","save","vfs/save",1849699810),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(exec_res,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"db","db",993250759),bb_web_ds_tools.vfs.state.vfs_db_key], null))], null));
} else {
return G__65868;
}
})()], null);
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","open-code-in-tab","bb-web-ds-tools.views.gemma/open-code-in-tab",-26317430),(function (p__65870,p__65871){
var map__65872 = p__65870;
var map__65872__$1 = cljs.core.__destructure_map(map__65872);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65872__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__65873 = p__65871;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65873,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65873,(1),null);
var artifact = cljs.core.some((function (p1__65869_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(p1__65869_SHARP_),path)){
return p1__65869_SHARP_;
} else {
return null;
}
}),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"generated-code","generated-code",1080010665)], null)));
if(cljs.core.truth_(artifact)){
var exec_res = bb_web_ds_tools.llm.executor.execute_tool_call.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tool","tool",-1298696470),"code_write",new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"lang","lang",-1819677104),new cljs.core.Keyword(null,"lang","lang",-1819677104).cljs$core$IFn$_invoke$arity$1(artifact),new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(artifact),new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.Keyword(null,"code","code",1586293142).cljs$core$IFn$_invoke$arity$1(artifact),new cljs.core.Keyword(null,"open-tab?","open-tab?",1808006613),true], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"navigate?","navigate?",1528402194),true], null));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(exec_res),new cljs.core.Keyword(null,"fx","fx",-1237829572),(function (){var G__65876 = new cljs.core.Keyword(null,"fx","fx",-1237829572).cljs$core$IFn$_invoke$arity$1(exec_res);
if(cljs.core.truth_(new cljs.core.Keyword(null,"vfs-changed?","vfs-changed?",1423992616).cljs$core$IFn$_invoke$arity$1(exec_res))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__65876,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","save","vfs/save",1849699810),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(exec_res,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"db","db",993250759),bb_web_ds_tools.vfs.state.vfs_db_key], null))], null));
} else {
return G__65876;
}
})()], null);
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","send-plot-to-portal","bb-web-ds-tools.views.gemma/send-plot-to-portal",1208016579),(function (_,p__65877){
var vec__65878 = p__65877;
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65878,(0),null);
var plot = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65878,(1),null);
var temp__5823__auto__ = new cljs.core.Keyword(null,"spec-edn","spec-edn",-357661522).cljs$core$IFn$_invoke$arity$1(plot);
if(cljs.core.truth_(temp__5823__auto__)){
var spec = temp__5823__auto__;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),spec,new cljs.core.Keyword("portal.viewer","vega-lite","portal.viewer/vega-lite",-646682422)], null)], null)], null)], null);
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","open-plot-in-vega-lite","bb-web-ds-tools.views.gemma/open-plot-in-vega-lite",319716960),(function (_,p__65881){
var vec__65882 = p__65881;
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65882,(0),null);
var plot = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65882,(1),null);
var temp__5823__auto__ = new cljs.core.Keyword(null,"spec-edn","spec-edn",-357661522).cljs$core$IFn$_invoke$arity$1(plot);
if(cljs.core.truth_(temp__5823__auto__)){
var spec = temp__5823__auto__;
var rows = cljs.core.vec((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(plot);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(spec,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.Keyword(null,"values","values",372645556)], null));
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return cljs.core.PersistentVector.EMPTY;
}
}
})());
var data_json = bb_web_ds_tools.llm.core.generate_json(rows);
var config_json = bb_web_ds_tools.llm.core.generate_json(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(spec,new cljs.core.Keyword(null,"data","data",-232669377)));
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","initialize","bb-web-ds-tools.views.vega-lite.events/initialize",-1222516143)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-format","bb-web-ds-tools.views.vega-lite.events/set-format",-370233380),new cljs.core.Keyword(null,"json","json",1279968570)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-structure","bb-web-ds-tools.views.vega-lite.events/set-structure",234846197),new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","update-data-input","bb-web-ds-tools.views.vega-lite.events/update-data-input",1369440052),data_json], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-config-mode","bb-web-ds-tools.views.vega-lite.events/set-config-mode",-2057938962),new cljs.core.Keyword(null,"json","json",1279968570)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-config-input","bb-web-ds-tools.views.vega-lite.events/set-config-input",-195817504),config_json], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-active-right-tab","bb-web-ds-tools.views.vega-lite.events/set-active-right-tab",688298150),new cljs.core.Keyword(null,"plot","plot",2086832225)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770)], null)], null)], null)], null);
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-cached-models","bb-web-ds-tools.views.gemma/set-cached-models",-1213473652),(function (db,p__65885){
var vec__65886 = p__65885;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65886,(0),null);
var models = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65886,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"cached-models","cached-models",-1815273365)], null),cljs.core.vec((function (){var or__5162__auto__ = models;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})()));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","update-download","bb-web-ds-tools.views.gemma/update-download",-122106599),(function (db,p__65889){
var vec__65890 = p__65889;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65890,(0),null);
var patch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65890,(1),null);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"download","download",-300081668)], null),cljs.core.merge,patch);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","start-download","bb-web-ds-tools.views.gemma/start-download",905905122),(function (p__65893,p__65894){
var map__65895 = p__65893;
var map__65895__$1 = cljs.core.__destructure_map(map__65895);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65895__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__65896 = p__65894;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65896,(0),null);
var map__65899 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65896,(1),null);
var map__65899__$1 = cljs.core.__destructure_map(map__65899);
var url = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65899__$1,new cljs.core.Keyword(null,"url","url",276297046));
var filename = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65899__$1,new cljs.core.Keyword(null,"filename","filename",-1428840783));
var target_url = (function (){var or__5162__auto__ = url;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"model-url","model-url",-860460711)], null));
}
})();
var target_name = (function (){var or__5162__auto__ = filename;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.llm.model_storage.filename_from_url(target_url);
}
})();
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"download","download",-300081668)], null),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"downloading","downloading",-213530737),new cljs.core.Keyword(null,"filename","filename",-1428840783),target_name,new cljs.core.Keyword(null,"loaded-bytes","loaded-bytes",-1141520756),(0),new cljs.core.Keyword(null,"total-bytes","total-bytes",1693967112),null,new cljs.core.Keyword(null,"percent","percent",2031453817),(0),new cljs.core.Keyword(null,"speed-bps","speed-bps",1035729816),(0),new cljs.core.Keyword(null,"error","error",-978969032),null], null)),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","download-model-fx","bb-web-ds-tools.views.gemma/download-model-fx",384806671),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"url","url",276297046),target_url,new cljs.core.Keyword(null,"filename","filename",-1428840783),target_name], null)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","cancel-download","bb-web-ds-tools.views.gemma/cancel-download",306854448),(function (p__65903,_){
var map__65904 = p__65903;
var map__65904__$1 = cljs.core.__destructure_map(map__65904);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65904__$1,new cljs.core.Keyword(null,"db","db",993250759));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update_in.cljs$core$IFn$_invoke$arity$variadic(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"download","download",-300081668)], null),cljs.core.assoc,new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"cancelled","cancelled",488726224),new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Download cancelled."], 0)),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","cancel-download-fx","bb-web-ds-tools.views.gemma/cancel-download-fx",-1189452788)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","delete-cached-model","bb-web-ds-tools.views.gemma/delete-cached-model",-648260861),(function (_,p__65905){
var vec__65906 = p__65905;
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65906,(0),null);
var filename = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65906,(1),null);
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","delete-cached-model-fx","bb-web-ds-tools.views.gemma/delete-cached-model-fx",1483484799),filename], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","refresh-cached-models","bb-web-ds-tools.views.gemma/refresh-cached-models",1213427365),(function (_,___$1){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","refresh-cached-models-fx","bb-web-ds-tools.views.gemma/refresh-cached-models-fx",-1863203273)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","load-opfs-model","bb-web-ds-tools.views.gemma/load-opfs-model",22432492),(function (p__65910,p__65911){
var map__65912 = p__65910;
var map__65912__$1 = cljs.core.__destructure_map(map__65912);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65912__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__65913 = p__65911;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65913,(0),null);
var filename = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65913,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update.cljs$core$IFn$_invoke$arity$variadic(db,bb_web_ds_tools.llm.executor.gemma_db_key,cljs.core.assoc,new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([null,new cljs.core.Keyword(null,"loaded-model-name","loaded-model-name",-1073184122),filename], 0)),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","load-model-fx","bb-web-ds-tools.views.gemma/load-model-fx",225161033),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"source","source",-433931539),new cljs.core.Keyword(null,"opfs","opfs",201409328),new cljs.core.Keyword(null,"filename","filename",-1428840783),filename], null)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","load-local-file","bb-web-ds-tools.views.gemma/load-local-file",1248359240),(function (p__65916,p__65917){
var map__65918 = p__65916;
var map__65918__$1 = cljs.core.__destructure_map(map__65918);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65918__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__65919 = p__65917;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65919,(0),null);
var js_file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65919,(1),null);
var fname = (cljs.core.truth_(js_file)?js_file.name:null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),(function (){var G__65922 = cljs.core.update.cljs$core$IFn$_invoke$arity$variadic(db,bb_web_ds_tools.llm.executor.gemma_db_key,cljs.core.assoc,new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([null], 0));
if(cljs.core.truth_(fname)){
return cljs.core.assoc_in(G__65922,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.llm.executor.gemma_db_key,new cljs.core.Keyword(null,"loaded-model-name","loaded-model-name",-1073184122)], null),fname);
} else {
return G__65922;
}
})(),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","load-model-fx","bb-web-ds-tools.views.gemma/load-model-fx",225161033),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"source","source",-433931539),new cljs.core.Keyword(null,"local-file","local-file",-672920445),new cljs.core.Keyword(null,"file","file",-1269645878),js_file,new cljs.core.Keyword(null,"name","name",1843675177),fname], null)], null)], null)], null);
}));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","user-input-root","bb-web-ds-tools.views.gemma/user-input-root",1533408284),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"gemma","gemma",2017704848),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.llm.executor.gemma_db_key);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","messages","bb-web-ds-tools.views.gemma/messages",-815148230),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","user-input-root","bb-web-ds-tools.views.gemma/user-input-root",1533408284)], null),(function (root,_){
return new cljs.core.Keyword(null,"messages","messages",345434482).cljs$core$IFn$_invoke$arity$1(root);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","loading?","bb-web-ds-tools.views.gemma/loading?",851422753),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return new cljs.core.Keyword(null,"loading?","loading?",1905707049).cljs$core$IFn$_invoke$arity$1(root);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","error","bb-web-ds-tools.views.gemma/error",-95351856),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(root);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","model-loaded?","bb-web-ds-tools.views.gemma/model-loaded?",598946638),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return new cljs.core.Keyword(null,"model-loaded?","model-loaded?",1625615782).cljs$core$IFn$_invoke$arity$1(root);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","loaded-model-name","bb-web-ds-tools.views.gemma/loaded-model-name",991542446),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return new cljs.core.Keyword(null,"loaded-model-name","loaded-model-name",-1073184122).cljs$core$IFn$_invoke$arity$1(root);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","demo-mode?","bb-web-ds-tools.views.gemma/demo-mode?",1431025820),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return cljs.core.boolean$(new cljs.core.Keyword(null,"demo-mode?","demo-mode?",-1407653244).cljs$core$IFn$_invoke$arity$1(root));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","auto-execute?","bb-web-ds-tools.views.gemma/auto-execute?",1692447648),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(root,new cljs.core.Keyword(null,"auto-execute?","auto-execute?",934539704),true);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","preferred-lang","bb-web-ds-tools.views.gemma/preferred-lang",2129917830),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(root,new cljs.core.Keyword(null,"preferred-lang","preferred-lang",1285988782),"clojure");
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","selected-preset","bb-web-ds-tools.views.gemma/selected-preset",1158723899),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(root,new cljs.core.Keyword(null,"selected-preset","selected-preset",-1690341517),bb_web_ds_tools.llm.executor.default_preset_id);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","model-url","bb-web-ds-tools.views.gemma/model-url",159460177),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return new cljs.core.Keyword(null,"model-url","model-url",-860460711).cljs$core$IFn$_invoke$arity$1(root);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","draft-prompt","bb-web-ds-tools.views.gemma/draft-prompt",1799694253),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(root,new cljs.core.Keyword(null,"draft-prompt","draft-prompt",544239045),"");
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","active-output-tab","bb-web-ds-tools.views.gemma/active-output-tab",-1166694661),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(root,new cljs.core.Keyword(null,"active-output-tab","active-output-tab",-442798749),new cljs.core.Keyword(null,"plots","plots",-405750310));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","plots","bb-web-ds-tools.views.gemma/plots",-1247573006),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(root,new cljs.core.Keyword(null,"plots","plots",-405750310),cljs.core.PersistentVector.EMPTY);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","generated-code","bb-web-ds-tools.views.gemma/generated-code",506878929),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(root,new cljs.core.Keyword(null,"generated-code","generated-code",1080010665),cljs.core.PersistentVector.EMPTY);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","selected-code-path","bb-web-ds-tools.views.gemma/selected-code-path",607428604),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return new cljs.core.Keyword(null,"selected-code-path","selected-code-path",1761994292).cljs$core$IFn$_invoke$arity$1(root);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","tool-activity","bb-web-ds-tools.views.gemma/tool-activity",2142079113),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(root,new cljs.core.Keyword(null,"tool-activity","tool-activity",1121730177),cljs.core.PersistentVector.EMPTY);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","show-model-panel?","bb-web-ds-tools.views.gemma/show-model-panel?",1585524435),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return cljs.core.boolean$(new cljs.core.Keyword(null,"show-model-panel?","show-model-panel?",592607419).cljs$core$IFn$_invoke$arity$1(root));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","opfs-supported?","bb-web-ds-tools.views.gemma/opfs-supported?",-1009432194),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return cljs.core.boolean$(new cljs.core.Keyword(null,"opfs-supported?","opfs-supported?",-2029620378).cljs$core$IFn$_invoke$arity$1(root));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","cached-models","bb-web-ds-tools.views.gemma/cached-models",-956700013),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(root,new cljs.core.Keyword(null,"cached-models","cached-models",-1815273365),cljs.core.PersistentVector.EMPTY);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","download","bb-web-ds-tools.views.gemma/download",676263956),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","component-root","bb-web-ds-tools.views.gemma/component-root",-1580948618)], null),(function (root,_){
return new cljs.core.Keyword(null,"download","download",-300081668).cljs$core$IFn$_invoke$arity$1(root);
})], 0));

//# sourceMappingURL=bb_web_ds_tools.llm.executor.js.map
