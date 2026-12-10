var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./bb_web_ds_tools.utils.compression.js");
require("./bb_web_ds_tools.vfs.schema.js");
require("./cognitect.transit.js");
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

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.vfs.persistence.js");

goog.provide('bb_web_ds_tools.vfs.persistence');
bb_web_ds_tools.vfs.persistence.storage_key = "bb-web-ds-tools/vfs-v1";
bb_web_ds_tools.vfs.persistence.compression_threshold_chars = (4096);
bb_web_ds_tools.vfs.persistence.transit_writer = cognitect.transit.writer.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"json","json",1279968570));
bb_web_ds_tools.vfs.persistence.transit_reader = cognitect.transit.reader.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"json","json",1279968570));
/**
 * Serializes a VFS value to a Transit JSON string (Zstd-compressed with `z1:`
 * when Zstd-WASM is ready and payload exceeds `compression-threshold-chars`).
 */
bb_web_ds_tools.vfs.persistence.encode_vfs = (function bb_web_ds_tools$vfs$persistence$encode_vfs(vfs){
var raw = cognitect.transit.write(bb_web_ds_tools.vfs.persistence.transit_writer,vfs);
if(((bb_web_ds_tools.utils.compression.ready_QMARK_()) && ((cljs.core.count(raw) > bb_web_ds_tools.vfs.persistence.compression_threshold_chars)))){
return bb_web_ds_tools.utils.compression.compress_uri.cljs$core$IFn$_invoke$arity$1(raw);
} else {
return raw;
}
});
/**
 * Deserializes a Transit JSON string (plain or `z1:` Zstd-compressed) back into
 * a VFS value, validating against the open VFS schema. Returns `{:ok vfs}` or
 * `{:error ...}`.
 */
bb_web_ds_tools.vfs.persistence.decode_vfs = (function bb_web_ds_tools$vfs$persistence$decode_vfs(s){
if((!(((typeof s === 'string') && (cljs.core.seq(s)))))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("error","type","error/type",1532272548),new cljs.core.Keyword("vfs","empty-storage","vfs/empty-storage",877768792),new cljs.core.Keyword("error","message","error/message",-502809098),"No persisted VFS found."], null)], null);
} else {
try{var raw = ((bb_web_ds_tools.utils.compression.zstd_encoded_QMARK_(s))?bb_web_ds_tools.utils.compression.decompress_uri(s):s);
if((!(((typeof raw === 'string') && (cljs.core.seq(raw)))))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("error","type","error/type",1532272548),new cljs.core.Keyword("vfs","decode-error","vfs/decode-error",-453980502),new cljs.core.Keyword("error","message","error/message",-502809098),"Failed to decode compressed VFS payload."], null)], null);
} else {
var data = cognitect.transit.read(bb_web_ds_tools.vfs.persistence.transit_reader,raw);
if(cljs.core.truth_(bb_web_ds_tools.vfs.schema.valid_vfs_QMARK_(data))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),data], null);
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("error","type","error/type",1532272548),new cljs.core.Keyword("vfs","invalid-persisted-data","vfs/invalid-persisted-data",1647744861),new cljs.core.Keyword("error","message","error/message",-502809098),"Persisted VFS failed schema validation."], null)], null);
}
}
}catch (e49435){var e = e49435;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("error","type","error/type",1532272548),new cljs.core.Keyword("vfs","decode-error","vfs/decode-error",-453980502),new cljs.core.Keyword("error","message","error/message",-502809098),(""+"Failed to decode persisted VFS: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e))], null)], null);
}}
});
/**
 * Saves the immutable VFS value to browser localStorage.
 * Returns `{:ok true}` or `{:error ...}`.
 */
bb_web_ds_tools.vfs.persistence.save_vfs_BANG_ = (function bb_web_ds_tools$vfs$persistence$save_vfs_BANG_(vfs){
try{if((typeof localStorage !== 'undefined')){
localStorage.setItem(bb_web_ds_tools.vfs.persistence.storage_key,bb_web_ds_tools.vfs.persistence.encode_vfs(vfs));
} else {
}

return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),true], null);
}catch (e49465){var e = e49465;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("error","type","error/type",1532272548),new cljs.core.Keyword("vfs","storage-write-error","vfs/storage-write-error",9549259),new cljs.core.Keyword("error","message","error/message",-502809098),(""+"Failed to persist VFS: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e))], null)], null);
}});
/**
 * Loads and validates the persisted VFS value from browser localStorage.
 * Returns `{:ok vfs}` or `{:error ...}`.
 */
bb_web_ds_tools.vfs.persistence.load_vfs_BANG_ = (function bb_web_ds_tools$vfs$persistence$load_vfs_BANG_(){
try{if((typeof localStorage !== 'undefined')){
return bb_web_ds_tools.vfs.persistence.decode_vfs(localStorage.getItem(bb_web_ds_tools.vfs.persistence.storage_key));
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("error","type","error/type",1532272548),new cljs.core.Keyword("vfs","no-storage","vfs/no-storage",-1062847390),new cljs.core.Keyword("error","message","error/message",-502809098),"localStorage unavailable."], null)], null);
}
}catch (e49521){var e = e49521;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("error","type","error/type",1532272548),new cljs.core.Keyword("vfs","storage-read-error","vfs/storage-read-error",-287439339),new cljs.core.Keyword("error","message","error/message",-502809098),(""+"Failed to read persisted VFS: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e))], null)], null);
}});
/**
 * Removes the persisted VFS entry from browser localStorage.
 */
bb_web_ds_tools.vfs.persistence.clear_vfs_BANG_ = (function bb_web_ds_tools$vfs$persistence$clear_vfs_BANG_(){
try{if((typeof localStorage !== 'undefined')){
localStorage.removeItem(bb_web_ds_tools.vfs.persistence.storage_key);
} else {
}

return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),true], null);
}catch (e49540){var _ = e49540;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),false], null);
}});

//# sourceMappingURL=bb_web_ds_tools.vfs.persistence.js.map
