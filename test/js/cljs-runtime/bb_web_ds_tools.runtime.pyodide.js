import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.utils.worker.js";
import "./portal.web.js";
import "./re_frame.core.js";
import "./goog.object.object.js";
goog.provide('bb_web_ds_tools.runtime.pyodide');
goog.scope(function(){
  bb_web_ds_tools.runtime.pyodide.goog$module$goog$object = goog.module.get('goog.object');
});
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.runtime !== 'undefined') && (typeof bb_web_ds_tools.runtime.pyodide !== 'undefined') && (typeof bb_web_ds_tools.runtime.pyodide.pyodide_worker !== 'undefined')){
} else {
bb_web_ds_tools.runtime.pyodide.pyodide_worker = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.runtime !== 'undefined') && (typeof bb_web_ds_tools.runtime.pyodide !== 'undefined') && (typeof bb_web_ds_tools.runtime.pyodide.main_pyodide !== 'undefined')){
} else {
bb_web_ds_tools.runtime.pyodide.main_pyodide = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.runtime !== 'undefined') && (typeof bb_web_ds_tools.runtime.pyodide !== 'undefined') && (typeof bb_web_ds_tools.runtime.pyodide.main_loading !== 'undefined')){
} else {
bb_web_ds_tools.runtime.pyodide.main_loading = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
/**
 * CDN base URL for Pyodide ES module runtime.
 */
bb_web_ds_tools.runtime.pyodide.pyodide_cdn_base = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";
/**
 * ES Module Web Worker source for Pyodide v314.0.8 (classic workers are rejected by Pyodide 314+).
 */
bb_web_ds_tools.runtime.pyodide.pyodide_esm_worker_source = (""+"const PYODIDE_BASE = "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(JSON.stringify(bb_web_ds_tools.runtime.pyodide.pyodide_cdn_base))+";\n"+"let pyodideInstance = null;\n"+"let loadPromise = null;\n"+"const datasetsTarget = Object.create(null);\n"+"\n"+"function toPlainJs(val) {\n"+"  if (val && typeof val.toJs === 'function') {\n"+"    try {\n"+"      return val.toJs({ create_pyproxies: false, dict_converter: Object.fromEntries });\n"+"    } finally {\n"+"      if (typeof val.destroy === 'function') val.destroy();\n"+"    }\n"+"  }\n"+"  return (val === null || val === undefined) ? 'None' : val;\n"+"}\n"+"\n"+"function createDatasetsProxy() {\n"+"  return new Proxy(datasetsTarget, {\n"+"    set(obj, prop, value, receiver) {\n"+"      const jsVal = (value && typeof value.toJs === 'function') ? toPlainJs(value) : value;\n"+"      Reflect.set(obj, prop, jsVal, receiver);\n"+"      self.postMessage({ type: 'dataset-update', key: prop, value: jsVal });\n"+"      return true;\n"+"    },\n"+"    deleteProperty(obj, prop) {\n"+"      Reflect.deleteProperty(obj, prop);\n"+"      self.postMessage({ type: 'dataset-delete', key: prop });\n"+"      return true;\n"+"    }\n"+"  });\n"+"}\n"+"\n"+"function updateDatasets(newDatasets) {\n"+"  for (const k of Object.keys(datasetsTarget)) {\n"+"    Reflect.deleteProperty(datasetsTarget, k);\n"+"  }\n"+"  if (newDatasets && typeof newDatasets === 'object') {\n"+"    for (const [k, v] of Object.entries(newDatasets)) {\n"+"      Reflect.set(datasetsTarget, k, v);\n"+"    }\n"+"  }\n"+"}\n"+"\n"+"async function loadRuntime() {\n"+"  if (pyodideInstance) {\n"+"    self.postMessage({ type: 'ready' });\n"+"    return;\n"+"  }\n"+"  if (loadPromise) return loadPromise;\n"+"  loadPromise = (async () => {\n"+"    try {\n"+"      const { loadPyodide } = await import(PYODIDE_BASE + 'pyodide.mjs');\n"+"      const py = await loadPyodide({\n"+"        indexURL: PYODIDE_BASE,\n"+"        stdout: (text) => self.postMessage({ type: 'stdout', text: String(text) }),\n"+"        stderr: (text) => self.postMessage({ type: 'error', text: String(text) })\n"+"      });\n"+"      pyodideInstance = py;\n"+"      py.registerJsModule('datasets', { datasets: createDatasetsProxy() });\n"+"      await py.loadPackage('micropip');\n"+"      self.postMessage({ type: 'ready' });\n"+"    } catch (e) {\n"+"      loadPromise = null;\n"+"      self.postMessage({ type: 'error', text: 'Load Error: ' + String(e) });\n"+"    }\n"+"  })();\n"+"  return loadPromise;\n"+"}\n"+"\n"+"async function runCode(code) {\n"+"  if (!pyodideInstance && loadPromise) await loadPromise;\n"+"  if (!pyodideInstance) {\n"+"    self.postMessage({ type: 'error', text: 'Pyodide not loaded' });\n"+"    return;\n"+"  }\n"+"  try {\n"+"    const res = await pyodideInstance.runPythonAsync(code);\n"+"    self.postMessage({ type: 'result', value: toPlainJs(res) });\n"+"  } catch (err) {\n"+"    console.error(err);\n"+"    self.postMessage({ type: 'error', text: String(err) });\n"+"  }\n"+"}\n"+"\n"+"self.addEventListener('message', (e) => {\n"+"  const data = e.data || {};\n"+"  switch (data.type) {\n"+"    case 'load': loadRuntime(); break;\n"+"    case 'run': runCode(data.code); break;\n"+"    case 'update-datasets': updateDatasets(data.datasets); break;\n"+"    default: console.warn('Unknown message type:', data.type);\n"+"  }\n"+"});\n");
/**
 * Default handler for messages from the Pyodide worker.
 * 
 *   Args:
 *  msg (map): The message map.
 * 
 *   Returns:
 *  nil: Side-effects (logging).
 */
bb_web_ds_tools.runtime.pyodide.default_on_message = (function bb_web_ds_tools$runtime$pyodide$default_on_message(msg){
var map__37431 = msg;
var map__37431__$1 = cljs.core.__destructure_map(map__37431);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37431__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var text = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37431__$1,new cljs.core.Keyword(null,"text","text",-1790561697));
var G__37432 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(type);
var G__37432__$1 = (((G__37432 instanceof cljs.core.Keyword))?G__37432.fqn:null);
switch (G__37432__$1) {
case "ready":
return console.log("Pyodide worker ready");

break;
case "error":
return console.error("Pyodide worker error",text);

break;
default:
return console.warn("Unknown worker msg:",msg);

}
});
/**
 * Revokes and clears the Blob URL stored on `pyodide-worker`.
 */
bb_web_ds_tools.runtime.pyodide.revoke_worker_blob_BANG_ = (function bb_web_ds_tools$runtime$pyodide$revoke_worker_blob_BANG_(){
var temp__5825__auto__ = new cljs.core.Keyword(null,"blob-url","blob-url",507818262).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(bb_web_ds_tools.runtime.pyodide.pyodide_worker));
if(cljs.core.truth_(temp__5825__auto__)){
var url = temp__5825__auto__;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.runtime.pyodide.pyodide_worker,cljs.core.dissoc,new cljs.core.Keyword(null,"blob-url","blob-url",507818262));

try{return URL.revokeObjectURL(url);
}catch (e37434){var _ = e37434;
return null;
}} else {
return null;
}
});
/**
 * Binds message and error handlers onto an ES Module worker wrapper.
 */
bb_web_ds_tools.runtime.pyodide.wire_esm_handlers_BANG_ = (function bb_web_ds_tools$runtime$pyodide$wire_esm_handlers_BANG_(worker,on_message){
var cb = (function (){var or__5162__auto__ = on_message;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.runtime.pyodide.default_on_message;
}
})();
(worker.onmessage = (function (e){
var msg = cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(e.data,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0)),new cljs.core.Keyword(null,"type","type",1174270348),cljs.core.keyword);
if(cljs.core.truth_((function (){var G__37436 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(msg);
var fexpr__37435 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ready","ready",1086465795),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__37435.cljs$core$IFn$_invoke$arity$1 ? fexpr__37435.cljs$core$IFn$_invoke$arity$1(G__37436) : fexpr__37435.call(null,G__37436));
})())){
bb_web_ds_tools.runtime.pyodide.revoke_worker_blob_BANG_();
} else {
}

return (cb.cljs$core$IFn$_invoke$arity$1 ? cb.cljs$core$IFn$_invoke$arity$1(msg) : cb.call(null,msg));
}));

return (worker.onerror = (function (e){
bb_web_ds_tools.runtime.pyodide.revoke_worker_blob_BANG_();

var G__37437 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"text","text",-1790561697),(""+"Worker Error: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = e.message;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e));
}
})()))], null);
return (cb.cljs$core$IFn$_invoke$arity$1 ? cb.cljs$core$IFn$_invoke$arity$1(G__37437) : cb.call(null,G__37437));
}));
});
/**
 * Creates an ES Module Web Worker from `pyodide-esm-worker-source`.
 */
bb_web_ds_tools.runtime.pyodide.create_esm_worker = (function bb_web_ds_tools$runtime$pyodide$create_esm_worker(on_message){
var blob = (new Blob([bb_web_ds_tools.runtime.pyodide.pyodide_esm_worker_source],({"type": "application/javascript"})));
var blob_url = URL.createObjectURL(blob);
var worker = (new Worker(blob_url,({"type": "module"})));
bb_web_ds_tools.runtime.pyodide.wire_esm_handlers_BANG_(worker,on_message);

return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"worker","worker",938239996),worker,new cljs.core.Keyword(null,"blob-url","blob-url",507818262),blob_url,new cljs.core.Keyword(null,"esm?","esm?",1315309965),true], null);
});
/**
 * Updates the message handler for an ES Module or standard worker.
 */
bb_web_ds_tools.runtime.pyodide.set_esm_handler_BANG_ = (function bb_web_ds_tools$runtime$pyodide$set_esm_handler_BANG_(w,on_message){
if(cljs.core.truth_(new cljs.core.Keyword(null,"esm?","esm?",1315309965).cljs$core$IFn$_invoke$arity$1(w))){
return bb_web_ds_tools.runtime.pyodide.wire_esm_handlers_BANG_(new cljs.core.Keyword(null,"worker","worker",938239996).cljs$core$IFn$_invoke$arity$1(w),on_message);
} else {
return bb_web_ds_tools.utils.worker.set_handler(w,on_message);
}
});
/**
 * Posts a message map to either an ES Module worker (structured clone) or classic worker (Transit).
 */
bb_web_ds_tools.runtime.pyodide.post_worker_msg_BANG_ = (function bb_web_ds_tools$runtime$pyodide$post_worker_msg_BANG_(w,msg){
if(cljs.core.truth_(new cljs.core.Keyword(null,"esm?","esm?",1315309965).cljs$core$IFn$_invoke$arity$1(w))){
return new cljs.core.Keyword(null,"worker","worker",938239996).cljs$core$IFn$_invoke$arity$1(w).postMessage(cljs.core.clj__GT_js(msg));
} else {
return bb_web_ds_tools.utils.worker.post_message(w,msg);
}
});
/**
 * Initializes the Pyodide worker as an ES Module Web Worker.
 */
bb_web_ds_tools.runtime.pyodide.init_worker_BANG_ = (function bb_web_ds_tools$runtime$pyodide$init_worker_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___37492 = arguments.length;
var i__5898__auto___37493 = (0);
while(true){
if((i__5898__auto___37493 < len__5897__auto___37492)){
args__5903__auto__.push((arguments[i__5898__auto___37493]));

var G__37494 = (i__5898__auto___37493 + (1));
i__5898__auto___37493 = G__37494;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return bb_web_ds_tools.runtime.pyodide.init_worker_BANG_.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(bb_web_ds_tools.runtime.pyodide.init_worker_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (p__37447){
var vec__37448 = p__37447;
var on_message = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37448,(0),null);
if(cljs.core.not(cljs.core.deref(bb_web_ds_tools.runtime.pyodide.pyodide_worker))){
return cljs.core.reset_BANG_(bb_web_ds_tools.runtime.pyodide.pyodide_worker,bb_web_ds_tools.runtime.pyodide.create_esm_worker((function (){var or__5162__auto__ = on_message;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.runtime.pyodide.default_on_message;
}
})()));
} else {
if(cljs.core.truth_(on_message)){
return bb_web_ds_tools.runtime.pyodide.set_esm_handler_BANG_(cljs.core.deref(bb_web_ds_tools.runtime.pyodide.pyodide_worker),on_message);
} else {
return null;
}
}
}));

(bb_web_ds_tools.runtime.pyodide.init_worker_BANG_.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(bb_web_ds_tools.runtime.pyodide.init_worker_BANG_.cljs$lang$applyTo = (function (seq37442){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq37442));
}));

/**
 * Terminates the active Pyodide worker and revokes its Blob URL.
 */
bb_web_ds_tools.runtime.pyodide.terminate_worker_BANG_ = (function bb_web_ds_tools$runtime$pyodide$terminate_worker_BANG_(){
var temp__5825__auto__ = cljs.core.deref(bb_web_ds_tools.runtime.pyodide.pyodide_worker);
if(cljs.core.truth_(temp__5825__auto__)){
var w = temp__5825__auto__;
bb_web_ds_tools.runtime.pyodide.revoke_worker_blob_BANG_();

if(cljs.core.truth_(new cljs.core.Keyword(null,"esm?","esm?",1315309965).cljs$core$IFn$_invoke$arity$1(w))){
var temp__5825__auto___37495__$1 = new cljs.core.Keyword(null,"worker","worker",938239996).cljs$core$IFn$_invoke$arity$1(w);
if(cljs.core.truth_(temp__5825__auto___37495__$1)){
var worker_37496 = temp__5825__auto___37495__$1;
worker_37496.terminate();
} else {
}
} else {
bb_web_ds_tools.utils.worker.terminate(w);
}

return cljs.core.reset_BANG_(bb_web_ds_tools.runtime.pyodide.pyodide_worker,null);
} else {
return null;
}
});
/**
 * Loads the Pyodide runtime inside the worker.
 * 
 *   Returns:
 *  nil: Posts a load message to the worker.
 */
bb_web_ds_tools.runtime.pyodide.load_runtime_worker = (function bb_web_ds_tools$runtime$pyodide$load_runtime_worker(var_args){
var args__5903__auto__ = [];
var len__5897__auto___37497 = arguments.length;
var i__5898__auto___37499 = (0);
while(true){
if((i__5898__auto___37499 < len__5897__auto___37497)){
args__5903__auto__.push((arguments[i__5898__auto___37499]));

var G__37500 = (i__5898__auto___37499 + (1));
i__5898__auto___37499 = G__37500;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return bb_web_ds_tools.runtime.pyodide.load_runtime_worker.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(bb_web_ds_tools.runtime.pyodide.load_runtime_worker.cljs$core$IFn$_invoke$arity$variadic = (function (p__37456){
var vec__37457 = p__37456;
var on_message = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37457,(0),null);
bb_web_ds_tools.runtime.pyodide.init_worker_BANG_.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([on_message], 0));

return bb_web_ds_tools.runtime.pyodide.post_worker_msg_BANG_(cljs.core.deref(bb_web_ds_tools.runtime.pyodide.pyodide_worker),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),"load"], null));
}));

(bb_web_ds_tools.runtime.pyodide.load_runtime_worker.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(bb_web_ds_tools.runtime.pyodide.load_runtime_worker.cljs$lang$applyTo = (function (seq37451){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq37451));
}));

/**
 * Evaluates Python code in the Pyodide worker.
 * 
 *   Args:
 *  code (string): The Python code to evaluate.
 * 
 *   Returns:
 *  nil: Posts a run message to the worker.
 */
bb_web_ds_tools.runtime.pyodide.eval_in_worker = (function bb_web_ds_tools$runtime$pyodide$eval_in_worker(code){
bb_web_ds_tools.runtime.pyodide.init_worker_BANG_();

return bb_web_ds_tools.runtime.pyodide.post_worker_msg_BANG_(cljs.core.deref(bb_web_ds_tools.runtime.pyodide.pyodide_worker),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"run",new cljs.core.Keyword(null,"code","code",1586293142),code], null));
});
/**
 * Syncs datasets to the Pyodide worker.
 * 
 *   Args:
 *  datasets (map): The datasets map.
 * 
 *   Returns:
 *  nil: Posts a message.
 */
bb_web_ds_tools.runtime.pyodide.sync_datasets = (function bb_web_ds_tools$runtime$pyodide$sync_datasets(datasets){
bb_web_ds_tools.runtime.pyodide.init_worker_BANG_();

return bb_web_ds_tools.runtime.pyodide.post_worker_msg_BANG_(cljs.core.deref(bb_web_ds_tools.runtime.pyodide.pyodide_worker),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"update-datasets",new cljs.core.Keyword(null,"datasets","datasets",1896364419),datasets], null));
});
/**
 * Dynamically loads a script tag into the document, deduplicating existing tags.
 */
bb_web_ds_tools.runtime.pyodide.load_script = (function bb_web_ds_tools$runtime$pyodide$load_script(src,onload,onerror){
var temp__5823__auto__ = document.querySelector((""+"script[src="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(JSON.stringify(src))+"]"));
if(cljs.core.truth_(temp__5823__auto__)){
var existing = temp__5823__auto__;
if(cljs.core.truth_(bb_web_ds_tools.runtime.pyodide.goog$module$goog$object.get(existing,"data-loaded"))){
return (onload.cljs$core$IFn$_invoke$arity$0 ? onload.cljs$core$IFn$_invoke$arity$0() : onload.call(null));
} else {
existing.addEventListener("load",onload,({"once": true}));

return existing.addEventListener("error",onerror,({"once": true}));
}
} else {
var script = document.createElement("script");
(script.src = src);

(script.onload = (function (_){
bb_web_ds_tools.runtime.pyodide.goog$module$goog$object.set(script,"data-loaded",true);

return (onload.cljs$core$IFn$_invoke$arity$0 ? onload.cljs$core$IFn$_invoke$arity$0() : onload.call(null));
}));

(script.onerror = onerror);

return document.body.appendChild(script);
}
});
/**
 * Instantiates main-thread Pyodide after the script tag has loaded.
 */
bb_web_ds_tools.runtime.pyodide.boot_main_pyodide_BANG_ = (function bb_web_ds_tools$runtime$pyodide$boot_main_pyodide_BANG_(index_url,on_ready,on_error){
return loadPyodide(cljs.core.clj__GT_js(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"indexURL","indexURL",-1448338433),index_url,new cljs.core.Keyword(null,"stdout","stdout",-531490018),(function (text){
return portal.web.submit(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"stdout","stdout",-531490018),new cljs.core.Keyword(null,"text","text",-1790561697),text], null));
}),new cljs.core.Keyword(null,"stderr","stderr",-1571650309),(function (text){
return portal.web.submit(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"stderr","stderr",-1571650309),new cljs.core.Keyword(null,"text","text",-1790561697),text], null));
})], null))).then((function (py){
cljs.core.reset_BANG_(bb_web_ds_tools.runtime.pyodide.main_pyodide,py);

cljs.core.reset_BANG_(bb_web_ds_tools.runtime.pyodide.main_loading,false);

return (on_ready.cljs$core$IFn$_invoke$arity$0 ? on_ready.cljs$core$IFn$_invoke$arity$0() : on_ready.call(null));
})).catch((function (e){
cljs.core.reset_BANG_(bb_web_ds_tools.runtime.pyodide.main_loading,false);

var G__37468 = (""+"Load Error: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e));
return (on_error.cljs$core$IFn$_invoke$arity$1 ? on_error.cljs$core$IFn$_invoke$arity$1(G__37468) : on_error.call(null,G__37468));
}));
});
/**
 * Loads the Pyodide runtime in the main thread.
 */
bb_web_ds_tools.runtime.pyodide.load_runtime_main = (function bb_web_ds_tools$runtime$pyodide$load_runtime_main(on_ready,on_error){
if(cljs.core.truth_(cljs.core.deref(bb_web_ds_tools.runtime.pyodide.main_pyodide))){
return (on_ready.cljs$core$IFn$_invoke$arity$0 ? on_ready.cljs$core$IFn$_invoke$arity$0() : on_ready.call(null));
} else {
if(cljs.core.truth_(cljs.core.deref(bb_web_ds_tools.runtime.pyodide.main_loading))){
return console.warn("Pyodide is already loading...");
} else {
cljs.core.reset_BANG_(bb_web_ds_tools.runtime.pyodide.main_loading,true);

var url = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.js";
var index_url = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";
return bb_web_ds_tools.runtime.pyodide.load_script(url,(function (){
return bb_web_ds_tools.runtime.pyodide.boot_main_pyodide_BANG_(index_url,on_ready,on_error);
}),(function (e){
cljs.core.reset_BANG_(bb_web_ds_tools.runtime.pyodide.main_loading,false);

var G__37475 = (""+"Script Load Error: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e));
return (on_error.cljs$core$IFn$_invoke$arity$1 ? on_error.cljs$core$IFn$_invoke$arity$1(G__37475) : on_error.call(null,G__37475));
}));

}
}
});
/**
 * Converts a Pyodide PyProxy to plain CLJS data and destroys it in finally.
 */
bb_web_ds_tools.runtime.pyodide.pyproxy__GT_clj = (function bb_web_ds_tools$runtime$pyodide$pyproxy__GT_clj(res){
if(cljs.core.truth_((function (){var and__5160__auto__ = res;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.fn_QMARK_(bb_web_ds_tools.runtime.pyodide.goog$module$goog$object.get(res,"toJs"));
} else {
return and__5160__auto__;
}
})())){
try{return cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(cljs.core.js_invoke.cljs$core$IFn$_invoke$arity$variadic(res,"toJs",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([({"create_pyproxies": false, "dict_converter": Object.fromEntries})], 0)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
}finally {if(cljs.core.fn_QMARK_(bb_web_ds_tools.runtime.pyodide.goog$module$goog$object.get(res,"destroy"))){
cljs.core.js_invoke(res,"destroy");
} else {
}
}} else {
return res;
}
});
/**
 * Evaluates Python code in the main thread using Pyodide.
 */
bb_web_ds_tools.runtime.pyodide.eval_in_main = (function bb_web_ds_tools$runtime$pyodide$eval_in_main(code){
var temp__5823__auto__ = cljs.core.deref(bb_web_ds_tools.runtime.pyodide.main_pyodide);
if(cljs.core.truth_(temp__5823__auto__)){
var py = temp__5823__auto__;
return cljs.core.js_invoke.cljs$core$IFn$_invoke$arity$variadic(py,"runPythonAsync",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([code], 0)).then((function (res){
return portal.web.submit(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.Keyword(null,"value","value",305978217),bb_web_ds_tools.runtime.pyodide.pyproxy__GT_clj(res)], null));
})).catch((function (err){
return portal.web.submit(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"text","text",-1790561697),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err))], null));
}));
} else {
return portal.web.submit(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"text","text",-1790561697),"Pyodide not loaded"], null));
}
});

//# sourceMappingURL=bb_web_ds_tools.runtime.pyodide.js.map
