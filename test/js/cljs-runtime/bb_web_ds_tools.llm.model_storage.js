import "./cljs_env.js";
import "./cljs.core.js";
import "./clojure.string.js";
goog.provide('bb_web_ds_tools.llm.model_storage');
/**
 * OPFS subdirectory storing cached LLM weight bundles.
 */
bb_web_ds_tools.llm.model_storage.opfs_dir_name = "bb-gemma-models";
/**
 * Returns true when Origin Private File System (`navigator.storage.getDirectory`)
 * is available in the current runtime.
 */
bb_web_ds_tools.llm.model_storage.opfs_supported_QMARK_ = (function bb_web_ds_tools$llm$model_storage$opfs_supported_QMARK_(){
return cljs.core.boolean$((((typeof navigator !== 'undefined')) && ((((!((navigator.storage == null)))) && (cljs.core.fn_QMARK_(navigator.storage.getDirectory))))));
});
/**
 * Normalizes a model filename to a safe single-segment filename.
 */
bb_web_ds_tools.llm.model_storage.sanitize_filename = (function bb_web_ds_tools$llm$model_storage$sanitize_filename(filename){
var cleaned = clojure.string.replace(cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = filename;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()))),/[\/\\]/)),/[^a-zA-Z0-9._-]+/,"_");
if(((clojure.string.blank_QMARK_(cleaned)) || (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(".",cleaned)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("..",cleaned)))))){
return "model.task";
} else {
return cleaned;
}
});
/**
 * Extracts a clean model filename from a download URL.
 */
bb_web_ds_tools.llm.model_storage.filename_from_url = (function bb_web_ds_tools$llm$model_storage$filename_from_url(url){
if((((!(typeof url === 'string'))) || (clojure.string.blank_QMARK_(url)))){
return "model.task";
} else {
var without_query = cljs.core.first(clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(url),/[?#]/));
var base = cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(without_query,/\//));
return bb_web_ds_tools.llm.model_storage.sanitize_filename(base);
}
});
/**
 * Formats byte counts into a human-readable string.
 */
bb_web_ds_tools.llm.model_storage.format_bytes = (function bb_web_ds_tools$llm$model_storage$format_bytes(bytes){
var b = (function (){var or__5162__auto__ = bytes;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})();
if((b >= (((1024) * (1024)) * (1024)))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((b / (((1024) * (1024)) * (1024))).toFixed((2)))+" GB");
} else {
if((b >= ((1024) * (1024)))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((b / ((1024) * (1024))).toFixed((1)))+" MB");
} else {
if((b >= (1024))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((b / (1024)).toFixed((1)))+" KB");
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(Math.round(b))+" B");

}
}
}
});
/**
 * Creates a new `AbortController` if supported by the JS runtime.
 */
bb_web_ds_tools.llm.model_storage.create_abort_controller = (function bb_web_ds_tools$llm$model_storage$create_abort_controller(){
if((typeof AbortController !== 'undefined')){
return (new AbortController());
} else {
return null;
}
});
/**
 * Returns a Promise resolving to the OPFS `bb-gemma-models` directory handle.
 */
bb_web_ds_tools.llm.model_storage.get_models_dir = (function bb_web_ds_tools$llm$model_storage$get_models_dir(var_args){
var G__65182 = arguments.length;
switch (G__65182) {
case 0:
return bb_web_ds_tools.llm.model_storage.get_models_dir.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return bb_web_ds_tools.llm.model_storage.get_models_dir.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.llm.model_storage.get_models_dir.cljs$core$IFn$_invoke$arity$0 = (function (){
return bb_web_ds_tools.llm.model_storage.get_models_dir.cljs$core$IFn$_invoke$arity$1(true);
}));

(bb_web_ds_tools.llm.model_storage.get_models_dir.cljs$core$IFn$_invoke$arity$1 = (function (create_QMARK_){
if((!(bb_web_ds_tools.llm.model_storage.opfs_supported_QMARK_()))){
return Promise.reject((new Error("Origin Private File System (OPFS) is not supported in this browser.")));
} else {
return navigator.storage.getDirectory().then((function (root){
return root.getDirectoryHandle(bb_web_ds_tools.llm.model_storage.opfs_dir_name,({"create": cljs.core.boolean$(create_QMARK_)}));
}));
}
}));

(bb_web_ds_tools.llm.model_storage.get_models_dir.cljs$lang$maxFixedArity = 1);

/**
 * Produces a clear, user-friendly error message from OPFS or fetch failures.
 */
bb_web_ds_tools.llm.model_storage.classify_error = (function bb_web_ds_tools$llm$model_storage$classify_error(err){
var err_name = ((cljs.core.object_QMARK_(err))?err.name:null);
var err_msg = ((cljs.core.object_QMARK_(err))?(function (){var or__5162__auto__ = err.message;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err));
}
})():(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err)));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("AbortError",err_name)){
return "Download cancelled.";
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("QuotaExceededError",err_name);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return cljs.core.re_find(/quota/i,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err_msg)));
}
})())){
return "OPFS storage quota exceeded. Delete cached models or free disk space and try again.";
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("NotAllowedError",err_name)){
return "Storage permission denied for OPFS.";
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("NotFoundError",err_name)){
return "Cached model file not found in OPFS.";
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err_msg));

}
}
}
}
});
/**
 * Lists cached model files in OPFS `bb-gemma-models`.
 * Returns a Promise resolving to a sorted vector of
 * `{:name string :size-bytes number :last-modified number}`.
 */
bb_web_ds_tools.llm.model_storage.list_cached_models = (function bb_web_ds_tools$llm$model_storage$list_cached_models(){
if((!(bb_web_ds_tools.llm.model_storage.opfs_supported_QMARK_()))){
return Promise.resolve(cljs.core.PersistentVector.EMPTY);
} else {
return bb_web_ds_tools.llm.model_storage.get_models_dir.cljs$core$IFn$_invoke$arity$1(true).then((function (dir){
var iter = dir.values();
var pending = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY);
var collect = (function bb_web_ds_tools$llm$model_storage$list_cached_models_$_collect(){
return iter.next().then((function (step){
if(cljs.core.truth_(step.done)){
return Promise.all(cljs.core.clj__GT_js(cljs.core.deref(pending)));
} else {
var handle = step.value;
if(cljs.core.truth_((function (){var and__5160__auto__ = handle;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("file",handle.kind);
} else {
return and__5160__auto__;
}
})())){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(pending,cljs.core.conj,handle.getFile().then((function (f){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),handle.name,new cljs.core.Keyword(null,"size-bytes","size-bytes",2109643324),f.size,new cljs.core.Keyword(null,"last-modified","last-modified",1593411791),f.lastModified], null);
})).catch((function (_){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),handle.name,new cljs.core.Keyword(null,"size-bytes","size-bytes",2109643324),(0),new cljs.core.Keyword(null,"last-modified","last-modified",1593411791),(0)], null);
})));
} else {
}

return bb_web_ds_tools$llm$model_storage$list_cached_models_$_collect();
}
}));
});
return collect();
})).then((function (items){
return cljs.core.vec(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(items)));
}));
}
});
/**
 * Deletes a cached model file from OPFS `bb-gemma-models`.
 * Returns a Promise resolving to `{:ok? true :filename ...}`.
 */
bb_web_ds_tools.llm.model_storage.delete_cached_model = (function bb_web_ds_tools$llm$model_storage$delete_cached_model(filename){
var clean = bb_web_ds_tools.llm.model_storage.sanitize_filename(filename);
return bb_web_ds_tools.llm.model_storage.get_models_dir.cljs$core$IFn$_invoke$arity$1(true).then((function (dir){
return dir.removeEntry(clean);
})).then((function (_){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok?","ok?",447310304),true,new cljs.core.Keyword(null,"filename","filename",-1428840783),clean], null);
}));
});
/**
 * Opens an OPFS cached model file as a `ReadableStreamDefaultReader`
 * compatible directly with MediaPipe `baseOptions.modelAssetBuffer`.
 */
bb_web_ds_tools.llm.model_storage.open_model_reader = (function bb_web_ds_tools$llm$model_storage$open_model_reader(filename){
var clean = bb_web_ds_tools.llm.model_storage.sanitize_filename(filename);
return bb_web_ds_tools.llm.model_storage.get_models_dir.cljs$core$IFn$_invoke$arity$1(false).then((function (dir){
return dir.getFileHandle(clean);
})).then((function (handle){
return handle.getFile();
})).then((function (file){
return file.stream().getReader();
}));
});
/**
 * Returns a `ReadableStreamDefaultReader` for a browser `File` or `Blob`
 * (e.g. from `<input type="file">`), compatible with MediaPipe
 * `baseOptions.modelAssetBuffer`.
 */
bb_web_ds_tools.llm.model_storage.open_local_file_reader = (function bb_web_ds_tools$llm$model_storage$open_local_file_reader(js_file){
if(cljs.core.truth_((function (){var and__5160__auto__ = js_file;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.fn_QMARK_(js_file.stream);
} else {
return and__5160__auto__;
}
})())){
return js_file.stream().getReader();
} else {
return null;
}
});
bb_web_ds_tools.llm.model_storage.compute_progress = (function bb_web_ds_tools$llm$model_storage$compute_progress(loaded_bytes,total_bytes,start_ms){
var elapsed_s = cljs.core.max.cljs$core$IFn$_invoke$arity$2(0.001,((Date.now() - start_ms) / 1000.0));
var speed_bps = Math.round((loaded_bytes / elapsed_s));
var percent = (cljs.core.truth_((function (){var and__5160__auto__ = total_bytes;
if(cljs.core.truth_(and__5160__auto__)){
return (total_bytes > (0));
} else {
return and__5160__auto__;
}
})())?cljs.core.min.cljs$core$IFn$_invoke$arity$2((100),Math.round((100.0 * (loaded_bytes / total_bytes)))):null);
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"loaded-bytes","loaded-bytes",-1141520756),loaded_bytes,new cljs.core.Keyword(null,"total-bytes","total-bytes",1693967112),total_bytes,new cljs.core.Keyword(null,"percent","percent",2031453817),(function (){var or__5162__auto__ = percent;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})(),new cljs.core.Keyword(null,"speed-bps","speed-bps",1035729816),speed_bps], null);
});
/**
 * Streams a model file from `url` into OPFS `bb-gemma-models/<filename>`
 * chunk-by-chunk using backpressure (`FileSystemFileHandle.createWritable()`),
 * reporting `:loaded-bytes`, `:total-bytes`, `:percent`, and `:speed-bps`.
 * 
 * Returns a Promise resolving to `{:ok? true :filename ... :size-bytes ...}`
 * or `{:ok? false :error ...}` (after invoking `:on-complete` / `:on-error`).
 */
bb_web_ds_tools.llm.model_storage.download_model_BANG_ = (function bb_web_ds_tools$llm$model_storage$download_model_BANG_(p__65219){
var map__65220 = p__65219;
var map__65220__$1 = cljs.core.__destructure_map(map__65220);
var url = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65220__$1,new cljs.core.Keyword(null,"url","url",276297046));
var filename = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65220__$1,new cljs.core.Keyword(null,"filename","filename",-1428840783));
var abort_controller = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65220__$1,new cljs.core.Keyword(null,"abort-controller","abort-controller",1036109818));
var on_progress = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65220__$1,new cljs.core.Keyword(null,"on-progress","on-progress",1196110410));
var on_complete = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65220__$1,new cljs.core.Keyword(null,"on-complete","on-complete",-1531183971));
var on_error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65220__$1,new cljs.core.Keyword(null,"on-error","on-error",1728533530));
var clean_url = ((typeof url === 'string')?clojure.string.trim(url):null);
var clean_name = (((!(clojure.string.blank_QMARK_(filename))))?bb_web_ds_tools.llm.model_storage.sanitize_filename(filename):bb_web_ds_tools.llm.model_storage.filename_from_url(clean_url));
if((!(bb_web_ds_tools.llm.model_storage.opfs_supported_QMARK_()))){
var msg = "Origin Private File System (OPFS) is not supported in this browser. Load a local file or direct URL instead.";
if(cljs.core.truth_(on_error)){
(on_error.cljs$core$IFn$_invoke$arity$1 ? on_error.cljs$core$IFn$_invoke$arity$1(msg) : on_error.call(null,msg));
} else {
}

return Promise.resolve(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"error","error",-978969032),msg], null));
} else {
if(clojure.string.blank_QMARK_(clean_url)){
var msg = "Please provide a valid model URL to download.";
if(cljs.core.truth_(on_error)){
(on_error.cljs$core$IFn$_invoke$arity$1 ? on_error.cljs$core$IFn$_invoke$arity$1(msg) : on_error.call(null,msg));
} else {
}

return Promise.resolve(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"error","error",-978969032),msg], null));
} else {
var dir_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var writable_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var reader_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var completed_QMARK_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
var signal = (cljs.core.truth_(abort_controller)?abort_controller.signal:null);
var start_ms = Date.now();
return bb_web_ds_tools.llm.model_storage.get_models_dir.cljs$core$IFn$_invoke$arity$1(true).then((function (dir){
cljs.core.reset_BANG_(dir_ref,dir);

return dir.getFileHandle(clean_name,({"create": true}));
})).then((function (file_handle){
if(cljs.core.fn_QMARK_(file_handle.createWritable)){
} else {
throw (new Error("This browser does not support OPFS createWritable(). Use a Chromium-based browser or select a local model file directly."));
}

return file_handle.createWritable().then((function (writable){
cljs.core.reset_BANG_(writable_ref,writable);

var fetch_opts = (cljs.core.truth_(signal)?({"signal": signal}):({}));
return fetch(clean_url,fetch_opts);
}));
})).then((function (resp){
if(cljs.core.truth_(resp.ok)){
} else {
throw (new Error((""+"Download failed: HTTP "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resp.status)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((clojure.string.blank_QMARK_(resp.statusText))?null:(""+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resp.statusText)))))));
}

var body = resp.body;
var cl_raw = resp.headers.get("content-length");
var cl_num = (cljs.core.truth_(cl_raw)?parseInt(cl_raw,(10)):null);
var total_bytes = (cljs.core.truth_((function (){var and__5160__auto__ = cl_num;
if(cljs.core.truth_(and__5160__auto__)){
return ((cljs.core.not(isNaN(cl_num))) && ((cl_num > (0))));
} else {
return and__5160__auto__;
}
})())?cl_num:null);
if(cljs.core.truth_(body)){
} else {
throw (new Error("Streaming response body is unavailable."));
}

var reader = body.getReader();
var writable = cljs.core.deref(writable_ref);
var loaded_bytes = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
var last_report_ms = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
cljs.core.reset_BANG_(reader_ref,reader);

var pump = (function bb_web_ds_tools$llm$model_storage$download_model_BANG__$_pump(){
return reader.read().then((function (chunk_res){
if(cljs.core.truth_(chunk_res.done)){
return writable.close().then((function (_){
cljs.core.reset_BANG_(completed_QMARK_,true);

if(cljs.core.truth_(on_progress)){
var G__65235_65250 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.llm.model_storage.compute_progress(cljs.core.deref(loaded_bytes),total_bytes,start_ms),new cljs.core.Keyword(null,"percent","percent",2031453817),(100));
(on_progress.cljs$core$IFn$_invoke$arity$1 ? on_progress.cljs$core$IFn$_invoke$arity$1(G__65235_65250) : on_progress.call(null,G__65235_65250));
} else {
}

var info = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ok?","ok?",447310304),true,new cljs.core.Keyword(null,"filename","filename",-1428840783),clean_name,new cljs.core.Keyword(null,"size-bytes","size-bytes",2109643324),cljs.core.deref(loaded_bytes)], null);
if(cljs.core.truth_(on_complete)){
(on_complete.cljs$core$IFn$_invoke$arity$1 ? on_complete.cljs$core$IFn$_invoke$arity$1(info) : on_complete.call(null,info));
} else {
}

return info;
}));
} else {
var chunk = chunk_res.value;
var chunk_len = (cljs.core.truth_(chunk)?chunk.byteLength:(0));
return writable.write(chunk).then((function (_){
var new_loaded = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(loaded_bytes,cljs.core._PLUS_,chunk_len);
var now = Date.now();
if(cljs.core.truth_((function (){var and__5160__auto__ = on_progress;
if(cljs.core.truth_(and__5160__auto__)){
return ((now - cljs.core.deref(last_report_ms)) >= (100));
} else {
return and__5160__auto__;
}
})())){
cljs.core.reset_BANG_(last_report_ms,now);

var G__65237_65251 = bb_web_ds_tools.llm.model_storage.compute_progress(new_loaded,total_bytes,start_ms);
(on_progress.cljs$core$IFn$_invoke$arity$1 ? on_progress.cljs$core$IFn$_invoke$arity$1(G__65237_65251) : on_progress.call(null,G__65237_65251));
} else {
}

return bb_web_ds_tools$llm$model_storage$download_model_BANG__$_pump();
}));
}
}));
});
return pump();
})).catch((function (err){
var msg = bb_web_ds_tools.llm.model_storage.classify_error(err);
var cleanup_p = Promise.all([(function (){var temp__5823__auto__ = cljs.core.deref(reader_ref);
if(cljs.core.truth_(temp__5823__auto__)){
var r = temp__5823__auto__;
return r.cancel().catch((function (_){
return null;
}));
} else {
return Promise.resolve(null);
}
})(),(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.not(cljs.core.deref(completed_QMARK_));
if(and__5160__auto__){
return cljs.core.deref(writable_ref);
} else {
return and__5160__auto__;
}
})())?(function (){var w = cljs.core.deref(writable_ref);
if(cljs.core.fn_QMARK_(w.abort)){
return w.abort().catch((function (_){
return null;
}));
} else {
return w.close().catch((function (_){
return null;
}));
}
})():Promise.resolve(null))]);
return cleanup_p.then((function (_){
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.not(cljs.core.deref(completed_QMARK_));
if(and__5160__auto__){
return cljs.core.deref(dir_ref);
} else {
return and__5160__auto__;
}
})())){
return cljs.core.deref(dir_ref).removeEntry(clean_name).catch((function (___$1){
return null;
}));
} else {
return null;
}
})).then((function (_){
if(cljs.core.truth_(on_error)){
(on_error.cljs$core$IFn$_invoke$arity$1 ? on_error.cljs$core$IFn$_invoke$arity$1(msg) : on_error.call(null,msg));
} else {
}

return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"error","error",-978969032),msg], null);
}));
}));

}
}
});

//# sourceMappingURL=bb_web_ds_tools.llm.model_storage.js.map
