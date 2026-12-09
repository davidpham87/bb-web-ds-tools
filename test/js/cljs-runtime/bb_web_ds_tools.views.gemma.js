import "./cljs_env.js";
import "./cljs.core.js";
import "./shadow.js.shim.module$$mediapipe$tasks_genai.js";
import "./bb_web_ds_tools.components.common.js";
import "./bb_web_ds_tools.components.editor.js";
import "./bb_web_ds_tools.components.navigation.js";
import "./bb_web_ds_tools.components.tabs.js";
import "./bb_web_ds_tools.llm.core.js";
import "./bb_web_ds_tools.llm.executor.js";
import "./bb_web_ds_tools.llm.model_storage.js";
import "./bb_web_ds_tools.portal.js";
import "./bb_web_ds_tools.theme.js";
import "./bb_web_ds_tools.vfs.core.js";
import "./bb_web_ds_tools.vfs.state.js";
import "./bb_web_ds_tools.views.vega_lite.core.js";
import "./clojure.string.js";
import "./re_frame.core.js";
import "./reagent.core.js";
goog.provide('bb_web_ds_tools.views.gemma');
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.views !== 'undefined') && (typeof bb_web_ds_tools.views.gemma !== 'undefined') && (typeof bb_web_ds_tools.views.gemma.llm_instance !== 'undefined')){
} else {
bb_web_ds_tools.views.gemma.llm_instance = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.views !== 'undefined') && (typeof bb_web_ds_tools.views.gemma !== 'undefined') && (typeof bb_web_ds_tools.views.gemma.download_controller !== 'undefined')){
} else {
bb_web_ds_tools.views.gemma.download_controller = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
bb_web_ds_tools.views.gemma.genai_wasm_base = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-genai/wasm";
bb_web_ds_tools.views.gemma.sample_prompts = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),"Analyze data in Clojure & plot dashboard",new cljs.core.Keyword(null,"lang","lang",-1819677104),"clojure",new cljs.core.Keyword(null,"text","text",-1790561697),"Analyze the active workspace dataset in Clojure, save a summary CSV, and build a Dashboard Plot."], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),"Convert CSV to EDN/JSON & infer Malli schema",new cljs.core.Keyword(null,"lang","lang",-1819677104),"clojure",new cljs.core.Keyword(null,"text","text",-1790561697),"Inspect the workspace CSV, convert the summary to structured data, and infer a Malli schema."], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),"Write Python analysis & Vega-Lite chart",new cljs.core.Keyword(null,"lang","lang",-1819677104),"python",new cljs.core.Keyword(null,"text","text",-1790561697),"Write a Python pandas analysis script for the workspace dataset and create a Vega-Lite dashboard chart."], null)], null);
bb_web_ds_tools.views.gemma.close_previous_llm_BANG_ = (function bb_web_ds_tools$views$gemma$close_previous_llm_BANG_(){
var temp__5825__auto__ = cljs.core.deref(bb_web_ds_tools.views.gemma.llm_instance);
if(cljs.core.truth_(temp__5825__auto__)){
var prev = temp__5825__auto__;
cljs.core.reset_BANG_(bb_web_ds_tools.views.gemma.llm_instance,null);

if(cljs.core.truth_(prev.close)){
try{return prev.close();
}catch (e65874){var _ = e65874;
return null;
}} else {
return null;
}
} else {
return null;
}
});
bb_web_ds_tools.views.gemma.create_llm_from_base_options_BANG_ = (function bb_web_ds_tools$views$gemma$create_llm_from_base_options_BANG_(base_opts,label){
return shadow.js.shim.module$$mediapipe$tasks_genai.FilesetResolver.forGenAiTasks(bb_web_ds_tools.views.gemma.genai_wasm_base).then((function (genai_fileset){
return shadow.js.shim.module$$mediapipe$tasks_genai.LlmInference.createFromOptions(genai_fileset,({"baseOptions": base_opts}));
})).then((function (llm){
bb_web_ds_tools.views.gemma.close_previous_llm_BANG_();

cljs.core.reset_BANG_(bb_web_ds_tools.views.gemma.llm_instance,llm);

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","model-loaded","bb-web-ds-tools.views.gemma/model-loaded",-265479602),label], null));
})).catch((function (err){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-error","bb-web-ds-tools.views.gemma/set-error",1578779084),(""+"Failed to load model: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err))], null));
}));
});
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","load-model-fx","bb-web-ds-tools.views.gemma/load-model-fx",225161033),(function (model_source){
if(cljs.core.map_QMARK_(model_source)){
var G__65876 = new cljs.core.Keyword(null,"source","source",-433931539).cljs$core$IFn$_invoke$arity$1(model_source);
var G__65876__$1 = (((G__65876 instanceof cljs.core.Keyword))?G__65876.fqn:null);
switch (G__65876__$1) {
case "opfs":
var fname = new cljs.core.Keyword(null,"filename","filename",-1428840783).cljs$core$IFn$_invoke$arity$1(model_source);
return bb_web_ds_tools.llm.model_storage.open_model_reader(fname).then((function (reader){
return bb_web_ds_tools.views.gemma.create_llm_from_base_options_BANG_(({"modelAssetBuffer": reader}),fname);
})).catch((function (err){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-error","bb-web-ds-tools.views.gemma/set-error",1578779084),(""+"Failed to open cached OPFS model: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err))], null));
}));

break;
case "local-file":
var f = new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(model_source);
var fname = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(model_source);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = (cljs.core.truth_(f)?f.name:null);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "local-model";
}
}
})();
var temp__5823__auto__ = bb_web_ds_tools.llm.model_storage.open_local_file_reader(f);
if(cljs.core.truth_(temp__5823__auto__)){
var reader = temp__5823__auto__;
return bb_web_ds_tools.views.gemma.create_llm_from_base_options_BANG_(({"modelAssetBuffer": reader}),fname);
} else {
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-error","bb-web-ds-tools.views.gemma/set-error",1578779084),"Selected file does not support ReadableStream streaming."], null));
}

break;
default:
var url = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(model_source);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})();
if(clojure.string.blank_QMARK_(url)){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-error","bb-web-ds-tools.views.gemma/set-error",1578779084),"Please provide a model URL, OPFS cached model, or local file."], null));
} else {
return bb_web_ds_tools.views.gemma.create_llm_from_base_options_BANG_(({"modelAssetPath": url}),url);
}

}
} else {
if(((typeof model_source === 'string') && ((!(clojure.string.blank_QMARK_(model_source)))))){
return bb_web_ds_tools.views.gemma.create_llm_from_base_options_BANG_(({"modelAssetPath": model_source}),model_source);
} else {
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-error","bb-web-ds-tools.views.gemma/set-error",1578779084),"Please provide a model URL, OPFS cached model, or local file."], null));

}
}
}));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","generate-response-fx","bb-web-ds-tools.views.gemma/generate-response-fx",-476111213),(function (prompt_text){
var temp__5823__auto__ = cljs.core.deref(bb_web_ds_tools.views.gemma.llm_instance);
if(cljs.core.truth_(temp__5823__auto__)){
var llm = temp__5823__auto__;
try{return Promise.resolve(llm.generateResponse(prompt_text)).then((function (response){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","handle-llm-response","bb-web-ds-tools.views.gemma/handle-llm-response",-1485796488),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(response))], null));
})).catch((function (err){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-error","bb-web-ds-tools.views.gemma/set-error",1578779084),(""+"Generation failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err))], null));
}));
}catch (e65883){if((e65883 instanceof Error)){
var e = e65883;
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-error","bb-web-ds-tools.views.gemma/set-error",1578779084),(""+"Generation failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e))], null));
} else {
throw e65883;

}
}} else {
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-error","bb-web-ds-tools.views.gemma/set-error",1578779084),"Model instance is not loaded."], null));
}
}));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","refresh-cached-models-fx","bb-web-ds-tools.views.gemma/refresh-cached-models-fx",-1863203273),(function (_){
try{return bb_web_ds_tools.llm.model_storage.list_cached_models().then((function (models){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-cached-models","bb-web-ds-tools.views.gemma/set-cached-models",-1213473652),models], null));
})).catch((function (___$1){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-cached-models","bb-web-ds-tools.views.gemma/set-cached-models",-1213473652),cljs.core.PersistentVector.EMPTY], null));
}));
}catch (e65884){var ___$1 = e65884;
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-cached-models","bb-web-ds-tools.views.gemma/set-cached-models",-1213473652),cljs.core.PersistentVector.EMPTY], null));
}}));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","download-model-fx","bb-web-ds-tools.views.gemma/download-model-fx",384806671),(function (p__65885){
var map__65886 = p__65885;
var map__65886__$1 = cljs.core.__destructure_map(map__65886);
var url = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65886__$1,new cljs.core.Keyword(null,"url","url",276297046));
var filename = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65886__$1,new cljs.core.Keyword(null,"filename","filename",-1428840783));
var temp__5825__auto___66028 = cljs.core.deref(bb_web_ds_tools.views.gemma.download_controller);
if(cljs.core.truth_(temp__5825__auto___66028)){
var prev_66029 = temp__5825__auto___66028;
try{prev_66029.abort();
}catch (e65887){var __66030 = e65887;
}} else {
}

var ctrl = bb_web_ds_tools.llm.model_storage.create_abort_controller();
cljs.core.reset_BANG_(bb_web_ds_tools.views.gemma.download_controller,ctrl);

return bb_web_ds_tools.llm.model_storage.download_model_BANG_(new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"url","url",276297046),url,new cljs.core.Keyword(null,"filename","filename",-1428840783),filename,new cljs.core.Keyword(null,"abort-controller","abort-controller",1036109818),ctrl,new cljs.core.Keyword(null,"on-progress","on-progress",1196110410),(function (prog){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","update-download","bb-web-ds-tools.views.gemma/update-download",-122106599),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(prog,new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"downloading","downloading",-213530737))], null));
}),new cljs.core.Keyword(null,"on-complete","on-complete",-1531183971),(function (info){
cljs.core.reset_BANG_(bb_web_ds_tools.views.gemma.download_controller,null);

re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","update-download","bb-web-ds-tools.views.gemma/update-download",-122106599),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"completed","completed",-486056503),new cljs.core.Keyword(null,"filename","filename",-1428840783),new cljs.core.Keyword(null,"filename","filename",-1428840783).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Keyword(null,"loaded-bytes","loaded-bytes",-1141520756),new cljs.core.Keyword(null,"size-bytes","size-bytes",2109643324).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Keyword(null,"percent","percent",2031453817),(100),new cljs.core.Keyword(null,"error","error",-978969032),null], null)], null));

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","refresh-cached-models","bb-web-ds-tools.views.gemma/refresh-cached-models",1213427365)], null));
}),new cljs.core.Keyword(null,"on-error","on-error",1728533530),(function (msg){
cljs.core.reset_BANG_(bb_web_ds_tools.views.gemma.download_controller,null);

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","update-download","bb-web-ds-tools.views.gemma/update-download",-122106599),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(msg,"Download cancelled."))?new cljs.core.Keyword(null,"cancelled","cancelled",488726224):new cljs.core.Keyword(null,"error","error",-978969032)),new cljs.core.Keyword(null,"error","error",-978969032),msg], null)], null));
})], null));
}));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","cancel-download-fx","bb-web-ds-tools.views.gemma/cancel-download-fx",-1189452788),(function (_){
var temp__5825__auto__ = cljs.core.deref(bb_web_ds_tools.views.gemma.download_controller);
if(cljs.core.truth_(temp__5825__auto__)){
var ctrl = temp__5825__auto__;
cljs.core.reset_BANG_(bb_web_ds_tools.views.gemma.download_controller,null);

try{return ctrl.abort();
}catch (e65888){var ___$1 = e65888;
return null;
}} else {
return null;
}
}));
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.gemma","delete-cached-model-fx","bb-web-ds-tools.views.gemma/delete-cached-model-fx",1483484799),(function (filename){
return bb_web_ds_tools.llm.model_storage.delete_cached_model(filename).then((function (_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","refresh-cached-models","bb-web-ds-tools.views.gemma/refresh-cached-models",1213427365)], null));
})).catch((function (err){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-error","bb-web-ds-tools.views.gemma/set-error",1578779084),(""+"Failed to delete cached model: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err))], null));
}));
}));
bb_web_ds_tools.views.gemma.format_icons = cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"markdown","markdown",1227225089),new cljs.core.Keyword(null,"r","r",-471384190),new cljs.core.Keyword(null,"csv","csv",-1164440893),new cljs.core.Keyword(null,"clojure","clojure",438975815),new cljs.core.Keyword(null,"tsv","tsv",-1254214356),new cljs.core.Keyword(null,"yaml","yaml",2065170959),new cljs.core.Keyword(null,"sql","sql",1251448786),new cljs.core.Keyword(null,"edn","edn",1317840885),new cljs.core.Keyword(null,"python","python",-1034889161),new cljs.core.Keyword(null,"json","json",1279968570),new cljs.core.Keyword(null,"text","text",-1790561697)],["\uD83D\uDCDD","\uD83D\uDCC8","\uD83D\uDCCA","\u03BB","\uD83D\uDCCA","\uD83D\uDCC4","\uD83C\uDF6F","\uD83C\uDF3F","\uD83D\uDC0D","\uD83D\uDCCB","\uD83D\uDCC4"]);
bb_web_ds_tools.views.gemma.file_icon = (function bb_web_ds_tools$views$gemma$file_icon(fmt){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.views.gemma.format_icons,fmt,"\uD83D\uDCC4");
});
bb_web_ds_tools.views.gemma.format_speed = (function bb_web_ds_tools$views$gemma$format_speed(bps){
if(cljs.core.truth_((function (){var and__5160__auto__ = bps;
if(cljs.core.truth_(and__5160__auto__)){
return (bps > (0));
} else {
return and__5160__auto__;
}
})())){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.model_storage.format_bytes(bps))+"/s");
} else {
return "\u2014";
}
});
bb_web_ds_tools.views.gemma.tool_result_badge = (function bb_web_ds_tools$views$gemma$tool_result_badge(ok_QMARK_){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-1.5 py-0.5 rounded text-[10px] font-bold uppercase "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(ok_QMARK_)?"bg-emerald-900/60 text-emerald-300 border border-emerald-700/60":"bg-red-900/60 text-red-300 border border-red-700/60")))], null),(cljs.core.truth_(ok_QMARK_)?"OK":"ERROR")], null);
});
bb_web_ds_tools.views.gemma.workspace_files_sorted = (function bb_web_ds_tools$views$gemma$workspace_files_sorted(vfs_val){
if(cljs.core.truth_(vfs_val)){
return cljs.core.vec(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("file","path","file/path",-191335748),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__65889_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(p1__65889_SHARP_));
}),cljs.core.vals(bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$1(vfs_val)))));
} else {
return null;
}
});
/**
 * Renders the Gemma 4 / LiteRT model loader, OPFS downloader, local weight
 * uploader, and Simulated Demo Mode toggle.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.gemma.model_loader = (function bb_web_ds_tools$views$gemma$model_loader(){
var loading_QMARK__sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","loading?","bb-web-ds-tools.views.gemma/loading?",851422753)], null));
var error_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","error","bb-web-ds-tools.views.gemma/error",-95351856)], null));
var model_loaded_QMARK__sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","model-loaded?","bb-web-ds-tools.views.gemma/model-loaded?",598946638)], null));
var demo_mode_QMARK__sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","demo-mode?","bb-web-ds-tools.views.gemma/demo-mode?",1431025820)], null));
var selected_preset_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","selected-preset","bb-web-ds-tools.views.gemma/selected-preset",1158723899)], null));
var model_url_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","model-url","bb-web-ds-tools.views.gemma/model-url",159460177)], null));
var opfs_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","opfs-supported?","bb-web-ds-tools.views.gemma/opfs-supported?",-1009432194)], null));
var cached_models_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","cached-models","bb-web-ds-tools.views.gemma/cached-models",-956700013)], null));
var download_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","download","bb-web-ds-tools.views.gemma/download",676263956)], null));
return (function (){
var loading_QMARK_ = cljs.core.deref(loading_QMARK__sub);
var error = cljs.core.deref(error_sub);
var loaded_QMARK_ = cljs.core.deref(model_loaded_QMARK__sub);
var demo_QMARK_ = cljs.core.deref(demo_mode_QMARK__sub);
var selected_preset = cljs.core.deref(selected_preset_sub);
var model_url = (function (){var or__5162__auto__ = cljs.core.deref(model_url_sub);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})();
var opfs_QMARK_ = cljs.core.deref(opfs_sub);
var cached_models = cljs.core.deref(cached_models_sub);
var download = (function (){var or__5162__auto__ = cljs.core.deref(download_sub);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})();
var downloading_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"downloading","downloading",-213530737),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(download));
var active_preset = cljs.core.get.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.core.preset_by_id,selected_preset);
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"max-w-4xl mx-auto space-y-4"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.card,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-4 border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-col sm:flex-row sm:items-center justify-between gap-3"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-base"], null),"\u26A1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h4","h4",2004862993),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"font-bold text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),"Zero-Download Gemma 4 Tool Workbench Simulator"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),"Test Workspace VFS uploads, Clojure/Python/R code generation, Malli/HoneySQL tools, Dashboard Plots, and Portal immediately without downloading multi-GB weights."], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2 shrink-0"], null),(cljs.core.truth_((function (){var or__5162__auto__ = loaded_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return demo_QMARK_;
}
})())?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-show-model-panel","bb-web-ds-tools.views.gemma/set-show-model-panel",1726390516),false], null));
})], null),"\u2190 Back to Workbench"], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-demo-mode","bb-web-ds-tools.views.gemma/set-demo-mode",1983372063),true], null));
})], null),"Enable Demo Mode (No Download)"], null)], null)], null)], null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.card,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"p-5 space-y-5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.section_header,"Load Gemma Model",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.help_button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),bb_web_ds_tools.components.navigation.get_wiki_url(new cljs.core.Keyword(null,"gemma","gemma",2017704848)),new cljs.core.Keyword(null,"title","title",636505583),"Help: Gemma",new cljs.core.Keyword(null,"class","class",-2030961996),"!p-1 !w-5 !h-5 opacity-50 hover:opacity-100"], null)], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center justify-between"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-semibold uppercase tracking-wider "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),"Model Preset (Gemma 4 / LiteRT Web)"], null),(cljs.core.truth_(active_preset)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-mono "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),(""+"~"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"size-mb","size-mb",-1631732181).cljs$core$IFn$_invoke$arity$1(active_preset))+" MB \u00B7 ."+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"format","format",-1306924766).cljs$core$IFn$_invoke$arity$1(active_preset)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(new cljs.core.Keyword(null,"supports-webgpu?","supports-webgpu?",-1805133581).cljs$core$IFn$_invoke$arity$1(active_preset))?" \u00B7 WebGPU":null)))], null):null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"grid grid-cols-1 sm:grid-cols-2 gap-2"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$gemma$model_loader_$_iter__65891(s__65892){
return (new cljs.core.LazySeq(null,(function (){
var s__65892__$1 = s__65892;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__65892__$1);
if(temp__5825__auto__){
var s__65892__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__65892__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__65892__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__65894 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__65893 = (0);
while(true){
if((i__65893 < size__5648__auto__)){
var map__65895 = cljs.core._nth(c__5647__auto__,i__65893);
var map__65895__$1 = cljs.core.__destructure_map(map__65895);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65895__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65895__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var size_mb = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65895__$1,new cljs.core.Keyword(null,"size-mb","size-mb",-1631732181));
var format = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65895__$1,new cljs.core.Keyword(null,"format","format",-1306924766));
var recommended_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65895__$1,new cljs.core.Keyword(null,"recommended?","recommended?",657620874));
var supports_webgpu_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65895__$1,new cljs.core.Keyword(null,"supports-webgpu?","supports-webgpu?",-1805133581));
cljs.core.chunk_append(b__65894,(function (){var active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(id,selected_preset);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-left p-2.5 rounded border transition-colors text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((active_QMARK_)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover))))),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__65893,active_QMARK_,map__65895,map__65895__$1,id,label,size_mb,format,recommended_QMARK_,supports_webgpu_QMARK_,c__5647__auto__,size__5648__auto__,b__65894,s__65892__$2,temp__5825__auto__,loading_QMARK_,error,loaded_QMARK_,demo_QMARK_,selected_preset,model_url,opfs_QMARK_,cached_models,download,downloading_QMARK_,active_preset,loading_QMARK__sub,error_sub,model_loaded_QMARK__sub,demo_mode_QMARK__sub,selected_preset_sub,model_url_sub,opfs_sub,cached_models_sub,download_sub){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","select-preset","bb-web-ds-tools.views.gemma/select-preset",669488363),id], null));
});})(i__65893,active_QMARK_,map__65895,map__65895__$1,id,label,size_mb,format,recommended_QMARK_,supports_webgpu_QMARK_,c__5647__auto__,size__5648__auto__,b__65894,s__65892__$2,temp__5825__auto__,loading_QMARK_,error,loaded_QMARK_,demo_QMARK_,selected_preset,model_url,opfs_QMARK_,cached_models,download,downloading_QMARK_,active_preset,loading_QMARK__sub,error_sub,model_loaded_QMARK__sub,demo_mode_QMARK__sub,selected_preset_sub,model_url_sub,opfs_sub,cached_models_sub,download_sub))
], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center justify-between gap-2 font-semibold"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"truncate"], null),label], null),(cljs.core.truth_(recommended_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"px-1.5 py-0.5 rounded text-[10px] bg-emerald-900/60 text-emerald-300 border border-emerald-700/60"], null),"Recommended"], null):null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"mt-1 text-[11px] font-mono "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),(""+"~"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(size_mb)+" MB \u00B7 ."+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(format))+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(supports_webgpu_QMARK_)?" \u00B7 WebGPU":" \u00B7 Archive")))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null));
})());

var G__66031 = (i__65893 + (1));
i__65893 = G__66031;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__65894),bb_web_ds_tools$views$gemma$model_loader_$_iter__65891(cljs.core.chunk_rest(s__65892__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__65894),null);
}
} else {
var map__65896 = cljs.core.first(s__65892__$2);
var map__65896__$1 = cljs.core.__destructure_map(map__65896);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65896__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65896__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var size_mb = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65896__$1,new cljs.core.Keyword(null,"size-mb","size-mb",-1631732181));
var format = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65896__$1,new cljs.core.Keyword(null,"format","format",-1306924766));
var recommended_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65896__$1,new cljs.core.Keyword(null,"recommended?","recommended?",657620874));
var supports_webgpu_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65896__$1,new cljs.core.Keyword(null,"supports-webgpu?","supports-webgpu?",-1805133581));
return cljs.core.cons((function (){var active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(id,selected_preset);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-left p-2.5 rounded border transition-colors text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((active_QMARK_)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover))))),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (active_QMARK_,map__65896,map__65896__$1,id,label,size_mb,format,recommended_QMARK_,supports_webgpu_QMARK_,s__65892__$2,temp__5825__auto__,loading_QMARK_,error,loaded_QMARK_,demo_QMARK_,selected_preset,model_url,opfs_QMARK_,cached_models,download,downloading_QMARK_,active_preset,loading_QMARK__sub,error_sub,model_loaded_QMARK__sub,demo_mode_QMARK__sub,selected_preset_sub,model_url_sub,opfs_sub,cached_models_sub,download_sub){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","select-preset","bb-web-ds-tools.views.gemma/select-preset",669488363),id], null));
});})(active_QMARK_,map__65896,map__65896__$1,id,label,size_mb,format,recommended_QMARK_,supports_webgpu_QMARK_,s__65892__$2,temp__5825__auto__,loading_QMARK_,error,loaded_QMARK_,demo_QMARK_,selected_preset,model_url,opfs_QMARK_,cached_models,download,downloading_QMARK_,active_preset,loading_QMARK__sub,error_sub,model_loaded_QMARK__sub,demo_mode_QMARK__sub,selected_preset_sub,model_url_sub,opfs_sub,cached_models_sub,download_sub))
], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center justify-between gap-2 font-semibold"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"truncate"], null),label], null),(cljs.core.truth_(recommended_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"px-1.5 py-0.5 rounded text-[10px] bg-emerald-900/60 text-emerald-300 border border-emerald-700/60"], null),"Recommended"], null):null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"mt-1 text-[11px] font-mono "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),(""+"~"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(size_mb)+" MB \u00B7 ."+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(format))+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(supports_webgpu_QMARK_)?" \u00B7 WebGPU":" \u00B7 Archive")))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null));
})(),bb_web_ds_tools$views$gemma$model_loader_$_iter__65891(cljs.core.rest(s__65892__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(bb_web_ds_tools.llm.core.model_presets);
})(),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-left p-2.5 rounded border transition-colors text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"custom","custom",340151948),selected_preset))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover))))),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","select-preset","bb-web-ds-tools.views.gemma/select-preset",669488363),new cljs.core.Keyword(null,"custom","custom",340151948)], null));
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold"], null),"Custom Model URL"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"mt-1 text-[11px] "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),"Enter any Hugging Face, local HTTP, or relative .task / .bin URL"], null)], null)], null),(cljs.core.truth_(active_preset)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),new cljs.core.Keyword(null,"description","description",-1428560544).cljs$core$IFn$_invoke$arity$1(active_preset)], null):null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-submit","on-submit",1227871159),(function (e){
e.preventDefault();

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","load-model","bb-web-ds-tools.views.gemma/load-model",595672016),model_url], null));
}),new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-3"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"block text-xs font-semibold mb-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),"Model Asset URL (.task / .litertlm / .bin)"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),"text",new cljs.core.Keyword(null,"name","name",1843675177),"url",new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"Model URL (e.g. https://huggingface.co/.../gemma-4-E2B-it-web.task)",new cljs.core.Keyword(null,"value","value",305978217),model_url,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__65890_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-model-url","bb-web-ds-tools.views.gemma/set-model-url",1948344338),p1__65890_SHARP_.target.value], null));
}),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-full font-mono text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" rounded p-2.5 focus:ring-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.ring_focus)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.outline_none))], null)], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"submit",new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(function (){var or__5162__auto__ = loading_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return clojure.string.blank_QMARK_(model_url);
}
})()], null),(cljs.core.truth_(loading_QMARK_)?"Loading Model...":"Load Gemma Model")], null),((downloading_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"danger","danger",-624338030),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","cancel-download","bb-web-ds-tools.views.gemma/cancel-download",306854448)], null));
})], null),"Cancel Download"], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"disabled","disabled",-1529784218),((cljs.core.not(opfs_QMARK_)) || (clojure.string.blank_QMARK_(model_url))),new cljs.core.Keyword(null,"title","title",636505583),(cljs.core.truth_(opfs_QMARK_)?"Stream weights chunk-by-chunk into browser OPFS cache":"OPFS is unavailable in this browser"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","start-download","bb-web-ds-tools.views.gemma/start-download",905905122),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"url","url",276297046),model_url], null)], null));
})], null),"Download to OPFS"], null)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"inline-flex items-center gap-1.5 cursor-pointer py-2 px-4 text-sm font-bold rounded shadow-sm transition-all duration-200 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),"Upload Local Weights (.task / .litertlm / .bin)"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"file",new cljs.core.Keyword(null,"accept","accept",1874130431),".task,.litertlm,.bin,.tflite",new cljs.core.Keyword(null,"class","class",-2030961996),"hidden",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
var temp__5825__auto___66032 = e.target.files.item((0));
if(cljs.core.truth_(temp__5825__auto___66032)){
var f_66033 = temp__5825__auto___66032;
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","load-local-file","bb-web-ds-tools.views.gemma/load-local-file",1248359240),f_66033], null));
} else {
}

return (e.target.value = "");
})], null)], null)], null)], null),(cljs.core.truth_((function (){var G__65898 = new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(download);
var fexpr__65897 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"completed","completed",-486056503),null,new cljs.core.Keyword(null,"downloading","downloading",-213530737),null,new cljs.core.Keyword(null,"cancelled","cancelled",488726224),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__65897.cljs$core$IFn$_invoke$arity$1 ? fexpr__65897.cljs$core$IFn$_invoke$arity$1(G__65898) : fexpr__65897.call(null,G__65898));
})())?new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-3 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" space-y-2 text-xs")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center justify-between gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono truncate"], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__65899 = new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(download);
var G__65899__$1 = (((G__65899 instanceof cljs.core.Keyword))?G__65899.fqn:null);
switch (G__65899__$1) {
case "downloading":
return "Downloading to OPFS: ";

break;
case "completed":
return "Cached in OPFS: ";

break;
case "cancelled":
return "Cancelled: ";

break;
case "error":
return "Download error: ";

break;
default:
return "";

}
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"filename","filename",-1428840783).cljs$core$IFn$_invoke$arity$1(download)))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono shrink-0"], null),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"downloading","downloading",-213530737),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(download)))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.model_storage.format_bytes(new cljs.core.Keyword(null,"loaded-bytes","loaded-bytes",-1141520756).cljs$core$IFn$_invoke$arity$1(download)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(new cljs.core.Keyword(null,"total-bytes","total-bytes",1693967112).cljs$core$IFn$_invoke$arity$1(download))?(""+" / "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.model_storage.format_bytes(new cljs.core.Keyword(null,"total-bytes","total-bytes",1693967112).cljs$core$IFn$_invoke$arity$1(download)))):null))+" \u00B7 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.views.gemma.format_speed(new cljs.core.Keyword(null,"speed-bps","speed-bps",1035729816).cljs$core$IFn$_invoke$arity$1(download)))):(cljs.core.truth_(new cljs.core.Keyword(null,"loaded-bytes","loaded-bytes",-1141520756).cljs$core$IFn$_invoke$arity$1(download))?bb_web_ds_tools.llm.model_storage.format_bytes(new cljs.core.Keyword(null,"loaded-bytes","loaded-bytes",-1141520756).cljs$core$IFn$_invoke$arity$1(download)):null))], null)], null),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"downloading","downloading",-213530737),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(download)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-full h-2 rounded bg-black/30 overflow-hidden"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"h-full transition-all duration-150 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)),new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"width","width",-384071477),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.max.cljs$core$IFn$_invoke$arity$2((2),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"percent","percent",2031453817).cljs$core$IFn$_invoke$arity$1(download);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})()))+"%")], null)], null)], null)], null):null),(function (){var temp__5825__auto__ = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(download);
if(cljs.core.truth_(temp__5825__auto__)){
var dl_err = temp__5825__auto__;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),bb_web_ds_tools.theme.text_danger], null),dl_err], null);
} else {
return null;
}
})()], null):null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"pt-3 border-t "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" space-y-2")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center justify-between"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-semibold uppercase tracking-wider "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),"Cached OPFS Models"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] font-mono px-1.5 py-0.5 rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),(cljs.core.truth_(opfs_QMARK_)?"OPFS Ready":"OPFS Unavailable")], null)], null),(cljs.core.truth_(opfs_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","refresh-cached-models","bb-web-ds-tools.views.gemma/refresh-cached-models",1213427365)], null));
})], null),"Refresh"], null):null)], null),((cljs.core.seq(cached_models))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1.5"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$gemma$model_loader_$_iter__65900(s__65901){
return (new cljs.core.LazySeq(null,(function (){
var s__65901__$1 = s__65901;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__65901__$1);
if(temp__5825__auto__){
var s__65901__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__65901__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__65901__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__65903 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__65902 = (0);
while(true){
if((i__65902 < size__5648__auto__)){
var map__65904 = cljs.core._nth(c__5647__auto__,i__65902);
var map__65904__$1 = cljs.core.__destructure_map(map__65904);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65904__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var size_bytes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65904__$1,new cljs.core.Keyword(null,"size-bytes","size-bytes",2109643324));
cljs.core.chunk_append(b__65903,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center justify-between gap-2 p-2 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" text-xs")], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"min-w-0 flex items-center gap-2"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),"\uD83D\uDCBE"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono truncate"], null),name], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"font-mono text-[11px] "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),bb_web_ds_tools.llm.model_storage.format_bytes(size_bytes)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1.5 shrink-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"disabled","disabled",-1529784218),loading_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__65902,map__65904,map__65904__$1,name,size_bytes,c__5647__auto__,size__5648__auto__,b__65903,s__65901__$2,temp__5825__auto__,loading_QMARK_,error,loaded_QMARK_,demo_QMARK_,selected_preset,model_url,opfs_QMARK_,cached_models,download,downloading_QMARK_,active_preset,loading_QMARK__sub,error_sub,model_loaded_QMARK__sub,demo_mode_QMARK__sub,selected_preset_sub,model_url_sub,opfs_sub,cached_models_sub,download_sub){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","load-opfs-model","bb-web-ds-tools.views.gemma/load-opfs-model",22432492),name], null));
});})(i__65902,map__65904,map__65904__$1,name,size_bytes,c__5647__auto__,size__5648__auto__,b__65903,s__65901__$2,temp__5825__auto__,loading_QMARK_,error,loaded_QMARK_,demo_QMARK_,selected_preset,model_url,opfs_QMARK_,cached_models,download,downloading_QMARK_,active_preset,loading_QMARK__sub,error_sub,model_loaded_QMARK__sub,demo_mode_QMARK__sub,selected_preset_sub,model_url_sub,opfs_sub,cached_models_sub,download_sub))
], null),"Load"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"danger","danger",-624338030),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__65902,map__65904,map__65904__$1,name,size_bytes,c__5647__auto__,size__5648__auto__,b__65903,s__65901__$2,temp__5825__auto__,loading_QMARK_,error,loaded_QMARK_,demo_QMARK_,selected_preset,model_url,opfs_QMARK_,cached_models,download,downloading_QMARK_,active_preset,loading_QMARK__sub,error_sub,model_loaded_QMARK__sub,demo_mode_QMARK__sub,selected_preset_sub,model_url_sub,opfs_sub,cached_models_sub,download_sub){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","delete-cached-model","bb-web-ds-tools.views.gemma/delete-cached-model",-648260861),name], null));
});})(i__65902,map__65904,map__65904__$1,name,size_bytes,c__5647__auto__,size__5648__auto__,b__65903,s__65901__$2,temp__5825__auto__,loading_QMARK_,error,loaded_QMARK_,demo_QMARK_,selected_preset,model_url,opfs_QMARK_,cached_models,download,downloading_QMARK_,active_preset,loading_QMARK__sub,error_sub,model_loaded_QMARK__sub,demo_mode_QMARK__sub,selected_preset_sub,model_url_sub,opfs_sub,cached_models_sub,download_sub))
], null),"Delete"], null)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),name], null)));

var G__66035 = (i__65902 + (1));
i__65902 = G__66035;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__65903),bb_web_ds_tools$views$gemma$model_loader_$_iter__65900(cljs.core.chunk_rest(s__65901__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__65903),null);
}
} else {
var map__65905 = cljs.core.first(s__65901__$2);
var map__65905__$1 = cljs.core.__destructure_map(map__65905);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65905__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var size_bytes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65905__$1,new cljs.core.Keyword(null,"size-bytes","size-bytes",2109643324));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center justify-between gap-2 p-2 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" text-xs")], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"min-w-0 flex items-center gap-2"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),"\uD83D\uDCBE"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono truncate"], null),name], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"font-mono text-[11px] "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),bb_web_ds_tools.llm.model_storage.format_bytes(size_bytes)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1.5 shrink-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"disabled","disabled",-1529784218),loading_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (map__65905,map__65905__$1,name,size_bytes,s__65901__$2,temp__5825__auto__,loading_QMARK_,error,loaded_QMARK_,demo_QMARK_,selected_preset,model_url,opfs_QMARK_,cached_models,download,downloading_QMARK_,active_preset,loading_QMARK__sub,error_sub,model_loaded_QMARK__sub,demo_mode_QMARK__sub,selected_preset_sub,model_url_sub,opfs_sub,cached_models_sub,download_sub){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","load-opfs-model","bb-web-ds-tools.views.gemma/load-opfs-model",22432492),name], null));
});})(map__65905,map__65905__$1,name,size_bytes,s__65901__$2,temp__5825__auto__,loading_QMARK_,error,loaded_QMARK_,demo_QMARK_,selected_preset,model_url,opfs_QMARK_,cached_models,download,downloading_QMARK_,active_preset,loading_QMARK__sub,error_sub,model_loaded_QMARK__sub,demo_mode_QMARK__sub,selected_preset_sub,model_url_sub,opfs_sub,cached_models_sub,download_sub))
], null),"Load"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"danger","danger",-624338030),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (map__65905,map__65905__$1,name,size_bytes,s__65901__$2,temp__5825__auto__,loading_QMARK_,error,loaded_QMARK_,demo_QMARK_,selected_preset,model_url,opfs_QMARK_,cached_models,download,downloading_QMARK_,active_preset,loading_QMARK__sub,error_sub,model_loaded_QMARK__sub,demo_mode_QMARK__sub,selected_preset_sub,model_url_sub,opfs_sub,cached_models_sub,download_sub){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","delete-cached-model","bb-web-ds-tools.views.gemma/delete-cached-model",-648260861),name], null));
});})(map__65905,map__65905__$1,name,size_bytes,s__65901__$2,temp__5825__auto__,loading_QMARK_,error,loaded_QMARK_,demo_QMARK_,selected_preset,model_url,opfs_QMARK_,cached_models,download,downloading_QMARK_,active_preset,loading_QMARK__sub,error_sub,model_loaded_QMARK__sub,demo_mode_QMARK__sub,selected_preset_sub,model_url_sub,opfs_sub,cached_models_sub,download_sub))
], null),"Delete"], null)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),name], null)),bb_web_ds_tools$views$gemma$model_loader_$_iter__65900(cljs.core.rest(s__65901__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(cached_models);
})()], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs italic "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),(cljs.core.truth_(opfs_QMARK_)?"No cached models in OPFS yet. Click \"Download to OPFS\" or upload local weights above.":"Origin Private File System is unavailable in this environment. You can still load a local file directly or enable Demo Mode.")], null))], null),(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_danger)+" p-3 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" rounded text-xs")], null),error], null):null)], null)], null);
});
});
bb_web_ds_tools.views.gemma.workspace_uploader_card = (function bb_web_ds_tools$views$gemma$workspace_uploader_card(vfs_val,draft_prompt){
var workspaces = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","workspaces","bb-web-ds-tools.vfs.state/workspaces",14203704)], null)));
var active_ws = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-workspace","bb-web-ds-tools.vfs.state/active-workspace",-1955629572)], null)));
var files = bb_web_ds_tools.views.gemma.workspace_files_sorted(vfs_val);
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.card,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"p-3 space-y-2.5 border border-white/10"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center justify-between gap-2"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-bold uppercase tracking-wider "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),"Workspace VFS"], null),(cljs.core.truth_(active_ws)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-mono px-2 py-0.5 rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),(""+"\uD83D\uDCC2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("workspace","name","workspace/name",-1408521004).cljs$core$IFn$_invoke$arity$1(active_ws))+" \u00B7 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(files))+" files")], null):null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2"], null),((cljs.core.seq(workspaces))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs py-1 px-2 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)),new cljs.core.Keyword(null,"value","value",305978217),(function (){var or__5162__auto__ = new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(active_ws);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"title","title",636505583),"Switch active Workspace VFS",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__65906_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","switch-workspace","bb-web-ds-tools.vfs.state/switch-workspace",247421195),p1__65906_SHARP_.target.value], null));
})], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$gemma$workspace_uploader_card_$_iter__65907(s__65908){
return (new cljs.core.LazySeq(null,(function (){
var s__65908__$1 = s__65908;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__65908__$1);
if(temp__5825__auto__){
var s__65908__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__65908__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__65908__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__65910 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__65909 = (0);
while(true){
if((i__65909 < size__5648__auto__)){
var ws = cljs.core._nth(c__5647__auto__,i__65909);
cljs.core.chunk_append(b__65910,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(ws)], null),new cljs.core.Keyword("workspace","name","workspace/name",-1408521004).cljs$core$IFn$_invoke$arity$1(ws)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(ws)], null)));

var G__66036 = (i__65909 + (1));
i__65909 = G__66036;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__65910),bb_web_ds_tools$views$gemma$workspace_uploader_card_$_iter__65907(cljs.core.chunk_rest(s__65908__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__65910),null);
}
} else {
var ws = cljs.core.first(s__65908__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(ws)], null),new cljs.core.Keyword("workspace","name","workspace/name",-1408521004).cljs$core$IFn$_invoke$arity$1(ws)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(ws)], null)),bb_web_ds_tools$views$gemma$workspace_uploader_card_$_iter__65907(cljs.core.rest(s__65908__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(workspaces);
})()], null):null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"cursor-pointer text-xs px-2.5 py-1 rounded font-semibold transition-colors "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary_hover)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button_primary))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),"+ Upload Files"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"file",new cljs.core.Keyword(null,"multiple","multiple",1244445549),true,new cljs.core.Keyword(null,"accept","accept",1874130431),".csv,.tsv,.json,.edn,.yaml,.yml,.md,.txt,.clj,.py,.r,.R,.sql",new cljs.core.Keyword(null,"class","class",-2030961996),"hidden",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
var file_list = e.target.files;
var n__5762__auto___66037 = file_list.length;
var i_66038 = (0);
while(true){
if((i_66038 < n__5762__auto___66037)){
var temp__5825__auto___66039 = file_list.item(i_66038);
if(cljs.core.truth_(temp__5825__auto___66039)){
var f_66040 = temp__5825__auto___66039;
var fname_66041 = f_66040.name;
f_66040.text().then(((function (i_66038,fname_66041,f_66040,temp__5825__auto___66039,n__5762__auto___66037,file_list,workspaces,active_ws,files){
return (function (txt){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","upload-vfs-file","bb-web-ds-tools.views.gemma/upload-vfs-file",-1716225860),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),fname_66041,new cljs.core.Keyword(null,"content","content",15833224),txt], null)], null));
});})(i_66038,fname_66041,f_66040,temp__5825__auto___66039,n__5762__auto___66037,file_list,workspaces,active_ws,files))
);
} else {
}

var G__66045 = (i_66038 + (1));
i_66038 = G__66045;
continue;
} else {
}
break;
}

return (e.target.value = "");
})], null)], null)], null)], null)], null),((cljs.core.seq(files))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap gap-1.5 max-h-24 overflow-y-auto"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$gemma$workspace_uploader_card_$_iter__65916(s__65917){
return (new cljs.core.LazySeq(null,(function (){
var s__65917__$1 = s__65917;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__65917__$1);
if(temp__5825__auto__){
var s__65917__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__65917__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__65917__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__65919 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__65918 = (0);
while(true){
if((i__65918 < size__5648__auto__)){
var map__65920 = cljs.core._nth(c__5647__auto__,i__65918);
var map__65920__$1 = cljs.core.__destructure_map(map__65920);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65920__$1,new cljs.core.Keyword("file","path","file/path",-191335748));
var format = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65920__$1,new cljs.core.Keyword("file","format","file/format",-1320554930));
var content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65920__$1,new cljs.core.Keyword("file","content","file/content",12680964));
cljs.core.chunk_append(b__65919,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"title","title",636505583),(""+"Click to reference "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)+" in prompt ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count((function (){var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()))+" chars)"),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono border transition-colors "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__65918,map__65920,map__65920__$1,path,format,content,c__5647__auto__,size__5648__auto__,b__65919,s__65917__$2,temp__5825__auto__,workspaces,active_ws,files){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-draft-prompt","bb-web-ds-tools.views.gemma/set-draft-prompt",-756841313),((clojure.string.blank_QMARK_(draft_prompt))?(""+"Analyze "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)+" "):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(draft_prompt)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)))], null));
});})(i__65918,map__65920,map__65920__$1,path,format,content,c__5647__auto__,size__5648__auto__,b__65919,s__65917__$2,temp__5825__auto__,workspaces,active_ws,files))
], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),bb_web_ds_tools.views.gemma.file_icon(format)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),path], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),path], null)));

var G__66046 = (i__65918 + (1));
i__65918 = G__66046;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__65919),bb_web_ds_tools$views$gemma$workspace_uploader_card_$_iter__65916(cljs.core.chunk_rest(s__65917__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__65919),null);
}
} else {
var map__65921 = cljs.core.first(s__65917__$2);
var map__65921__$1 = cljs.core.__destructure_map(map__65921);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65921__$1,new cljs.core.Keyword("file","path","file/path",-191335748));
var format = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65921__$1,new cljs.core.Keyword("file","format","file/format",-1320554930));
var content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65921__$1,new cljs.core.Keyword("file","content","file/content",12680964));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"title","title",636505583),(""+"Click to reference "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)+" in prompt ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count((function (){var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()))+" chars)"),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono border transition-colors "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (map__65921,map__65921__$1,path,format,content,s__65917__$2,temp__5825__auto__,workspaces,active_ws,files){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-draft-prompt","bb-web-ds-tools.views.gemma/set-draft-prompt",-756841313),((clojure.string.blank_QMARK_(draft_prompt))?(""+"Analyze "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)+" "):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(draft_prompt)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)))], null));
});})(map__65921,map__65921__$1,path,format,content,s__65917__$2,temp__5825__auto__,workspaces,active_ws,files))
], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),bb_web_ds_tools.views.gemma.file_icon(format)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),path], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),path], null)),bb_web_ds_tools$views$gemma$workspace_uploader_card_$_iter__65916(cljs.core.rest(s__65917__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(files);
})()], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs italic "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),"No files in active workspace yet. Upload CSV, JSON, EDN, or code files above."], null))], null);
});
bb_web_ds_tools.views.gemma.tool_activity_cards = (function bb_web_ds_tools$views$gemma$tool_activity_cards(activity){
var map__65922 = activity;
var map__65922__$1 = cljs.core.__destructure_map(map__65922);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65922__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var tool_calls = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65922__$1,new cljs.core.Keyword(null,"tool-calls","tool-calls",-1569301404));
var parse_errors = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65922__$1,new cljs.core.Keyword(null,"parse-errors","parse-errors",1696049102));
var results = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65922__$1,new cljs.core.Keyword(null,"results","results",-1134170113));
var executed_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65922__$1,new cljs.core.Keyword(null,"executed?","executed?",802143904));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mt-2 space-y-1.5 text-left"], null),((cljs.core.seq(parse_errors))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"p-2 rounded bg-amber-950/50 border border-amber-700/50 text-[11px] text-amber-200 space-y-0.5"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$gemma$tool_activity_cards_$_iter__65923(s__65924){
return (new cljs.core.LazySeq(null,(function (){
var s__65924__$1 = s__65924;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__65924__$1);
if(temp__5825__auto__){
var s__65924__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__65924__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__65924__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__65926 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__65925 = (0);
while(true){
if((i__65925 < size__5648__auto__)){
var vec__65927 = cljs.core._nth(c__5647__auto__,i__65925);
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65927,(0),null);
var err = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65927,(1),null);
cljs.core.chunk_append(b__65926,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),(""+"\u26A0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),i], null)));

var G__66058 = (i__65925 + (1));
i__65925 = G__66058;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__65926),bb_web_ds_tools$views$gemma$tool_activity_cards_$_iter__65923(cljs.core.chunk_rest(s__65924__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__65926),null);
}
} else {
var vec__65930 = cljs.core.first(s__65924__$2);
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65930,(0),null);
var err = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65930,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),(""+"\u26A0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),i], null)),bb_web_ds_tools$views$gemma$tool_activity_cards_$_iter__65923(cljs.core.rest(s__65924__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,parse_errors));
})()], null):null),(cljs.core.truth_(executed_QMARK_)?(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$gemma$tool_activity_cards_$_iter__65933(s__65934){
return (new cljs.core.LazySeq(null,(function (){
var s__65934__$1 = s__65934;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__65934__$1);
if(temp__5825__auto__){
var s__65934__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__65934__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__65934__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__65936 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__65935 = (0);
while(true){
if((i__65935 < size__5648__auto__)){
var vec__65937 = cljs.core._nth(c__5647__auto__,i__65935);
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65937,(0),null);
var res = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65937,(1),null);
cljs.core.chunk_append(b__65936,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-2.5 rounded border text-xs space-y-1.5 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center justify-between gap-1.5"], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center gap-1.5"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.gemma.tool_result_badge,new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(res)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"font-mono font-bold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),new cljs.core.Keyword(null,"tool","tool",-1298696470).cljs$core$IFn$_invoke$arity$1(res)], null),(function (){var temp__5825__auto____$1 = new cljs.core.Keyword(null,"lang","lang",-1819677104).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(temp__5825__auto____$1)){
var lang = temp__5825__auto____$1;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"px-1.5 py-0.5 rounded text-[10px] font-mono bg-blue-950/60 text-blue-300 border border-blue-700/50"], null),lang], null);
} else {
return null;
}
})(),(function (){var temp__5825__auto____$1 = new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(temp__5825__auto____$1)){
var p = temp__5825__auto____$1;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-1.5 py-0.5 rounded text-[10px] font-mono "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),p], null);
} else {
return null;
}
})()], null),(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(res))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1"], null),(function (){var G__65940 = new cljs.core.Keyword(null,"tool","tool",-1298696470).cljs$core$IFn$_invoke$arity$1(res);
switch (G__65940) {
case "plot_vega_lite":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__65935,G__65940,vec__65937,i,res,c__5647__auto__,size__5648__auto__,b__65936,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-active-output-tab","bb-web-ds-tools.views.gemma/set-active-output-tab",1357483131),new cljs.core.Keyword(null,"plots","plots",-405750310)], null));
});})(i__65935,G__65940,vec__65937,i,res,c__5647__auto__,size__5648__auto__,b__65936,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_))
], null),"Plot"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__65935,G__65940,vec__65937,i,res,c__5647__auto__,size__5648__auto__,b__65936,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-active-output-tab","bb-web-ds-tools.views.gemma/set-active-output-tab",1357483131),new cljs.core.Keyword(null,"portal","portal",2002989957)], null));
});})(i__65935,G__65940,vec__65937,i,res,c__5647__auto__,size__5648__auto__,b__65936,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_))
], null),"Portal"], null)], null);

break;
case "code_write":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__65935,G__65940,vec__65937,i,res,c__5647__auto__,size__5648__auto__,b__65936,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_){
return (function (){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","select-code-path","bb-web-ds-tools.views.gemma/select-code-path",203182076),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(res)], null));

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-active-output-tab","bb-web-ds-tools.views.gemma/set-active-output-tab",1357483131),new cljs.core.Keyword(null,"code","code",1586293142)], null));
});})(i__65935,G__65940,vec__65937,i,res,c__5647__auto__,size__5648__auto__,b__65936,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_))
], null),"Editor"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__65935,G__65940,vec__65937,i,res,c__5647__auto__,size__5648__auto__,b__65936,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","open-code-in-tab","bb-web-ds-tools.views.gemma/open-code-in-tab",-26317430),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(res)], null));
});})(i__65935,G__65940,vec__65937,i,res,c__5647__auto__,size__5648__auto__,b__65936,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_))
], null),"Open REPL"], null)], null);

break;
case "vfs_write_data":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__65935,G__65940,vec__65937,i,res,c__5647__auto__,size__5648__auto__,b__65936,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"datasets","datasets",1896364419)], null));
});})(i__65935,G__65940,vec__65937,i,res,c__5647__auto__,size__5648__auto__,b__65936,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_))
], null),"Datasets"], null);

break;
case "malli_infer":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__65935,G__65940,vec__65937,i,res,c__5647__auto__,size__5648__auto__,b__65936,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"malli","malli",814072082)], null));
});})(i__65935,G__65940,vec__65937,i,res,c__5647__auto__,size__5648__auto__,b__65936,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_))
], null),"Malli"], null);

break;
case "honeysql_compile":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__65935,G__65940,vec__65937,i,res,c__5647__auto__,size__5648__auto__,b__65936,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"honeysql","honeysql",1617091670)], null));
});})(i__65935,G__65940,vec__65937,i,res,c__5647__auto__,size__5648__auto__,b__65936,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_))
], null),"HoneySQL"], null);

break;
default:
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__65935,G__65940,vec__65937,i,res,c__5647__auto__,size__5648__auto__,b__65936,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"workspaces","workspaces",168825563)], null));
});})(i__65935,G__65940,vec__65937,i,res,c__5647__auto__,size__5648__auto__,b__65936,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_))
], null),"Workspaces"], null);

}
})()], null):null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(res))?bb_web_ds_tools.theme.text_secondary:bb_web_ds_tools.theme.text_danger)))], null),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"summary","summary",380847952).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(res);
}
})()], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),(function (){var or__5162__auto__ = new cljs.core.Keyword("call","id","call/id",-1385615370).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return i;
}
})()], null)));

var G__66062 = (i__65935 + (1));
i__65935 = G__66062;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__65936),bb_web_ds_tools$views$gemma$tool_activity_cards_$_iter__65933(cljs.core.chunk_rest(s__65934__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__65936),null);
}
} else {
var vec__65941 = cljs.core.first(s__65934__$2);
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65941,(0),null);
var res = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65941,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-2.5 rounded border text-xs space-y-1.5 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center justify-between gap-1.5"], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center gap-1.5"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.gemma.tool_result_badge,new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(res)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"font-mono font-bold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),new cljs.core.Keyword(null,"tool","tool",-1298696470).cljs$core$IFn$_invoke$arity$1(res)], null),(function (){var temp__5825__auto____$1 = new cljs.core.Keyword(null,"lang","lang",-1819677104).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(temp__5825__auto____$1)){
var lang = temp__5825__auto____$1;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"px-1.5 py-0.5 rounded text-[10px] font-mono bg-blue-950/60 text-blue-300 border border-blue-700/50"], null),lang], null);
} else {
return null;
}
})(),(function (){var temp__5825__auto____$1 = new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(temp__5825__auto____$1)){
var p = temp__5825__auto____$1;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-1.5 py-0.5 rounded text-[10px] font-mono "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),p], null);
} else {
return null;
}
})()], null),(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(res))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1"], null),(function (){var G__65944 = new cljs.core.Keyword(null,"tool","tool",-1298696470).cljs$core$IFn$_invoke$arity$1(res);
switch (G__65944) {
case "plot_vega_lite":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (G__65944,vec__65941,i,res,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-active-output-tab","bb-web-ds-tools.views.gemma/set-active-output-tab",1357483131),new cljs.core.Keyword(null,"plots","plots",-405750310)], null));
});})(G__65944,vec__65941,i,res,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_))
], null),"Plot"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (G__65944,vec__65941,i,res,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-active-output-tab","bb-web-ds-tools.views.gemma/set-active-output-tab",1357483131),new cljs.core.Keyword(null,"portal","portal",2002989957)], null));
});})(G__65944,vec__65941,i,res,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_))
], null),"Portal"], null)], null);

break;
case "code_write":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (G__65944,vec__65941,i,res,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_){
return (function (){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","select-code-path","bb-web-ds-tools.views.gemma/select-code-path",203182076),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(res)], null));

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-active-output-tab","bb-web-ds-tools.views.gemma/set-active-output-tab",1357483131),new cljs.core.Keyword(null,"code","code",1586293142)], null));
});})(G__65944,vec__65941,i,res,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_))
], null),"Editor"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (G__65944,vec__65941,i,res,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","open-code-in-tab","bb-web-ds-tools.views.gemma/open-code-in-tab",-26317430),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(res)], null));
});})(G__65944,vec__65941,i,res,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_))
], null),"Open REPL"], null)], null);

break;
case "vfs_write_data":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (G__65944,vec__65941,i,res,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"datasets","datasets",1896364419)], null));
});})(G__65944,vec__65941,i,res,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_))
], null),"Datasets"], null);

break;
case "malli_infer":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (G__65944,vec__65941,i,res,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"malli","malli",814072082)], null));
});})(G__65944,vec__65941,i,res,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_))
], null),"Malli"], null);

break;
case "honeysql_compile":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (G__65944,vec__65941,i,res,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"honeysql","honeysql",1617091670)], null));
});})(G__65944,vec__65941,i,res,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_))
], null),"HoneySQL"], null);

break;
default:
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (G__65944,vec__65941,i,res,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"workspaces","workspaces",168825563)], null));
});})(G__65944,vec__65941,i,res,s__65934__$2,temp__5825__auto__,map__65922,map__65922__$1,id,tool_calls,parse_errors,results,executed_QMARK_))
], null),"Workspaces"], null);

}
})()], null):null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(res))?bb_web_ds_tools.theme.text_secondary:bb_web_ds_tools.theme.text_danger)))], null),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"summary","summary",380847952).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(res);
}
})()], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),(function (){var or__5162__auto__ = new cljs.core.Keyword("call","id","call/id",-1385615370).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return i;
}
})()], null)),bb_web_ds_tools$views$gemma$tool_activity_cards_$_iter__65933(cljs.core.rest(s__65934__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,results));
})():((cljs.core.seq(tool_calls))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-2.5 rounded border space-y-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center justify-between gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-semibold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(tool_calls))+" pending tool call(s)")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","apply-tool-activity","bb-web-ds-tools.views.gemma/apply-tool-activity",-2097119674),id], null));
})], null),"Apply Tools"], null)], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$gemma$tool_activity_cards_$_iter__65945(s__65946){
return (new cljs.core.LazySeq(null,(function (){
var s__65946__$1 = s__65946;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__65946__$1);
if(temp__5825__auto__){
var s__65946__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__65946__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__65946__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__65948 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__65947 = (0);
while(true){
if((i__65947 < size__5648__auto__)){
var call = cljs.core._nth(c__5647__auto__,i__65947);
cljs.core.chunk_append(b__65948,cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2 text-[11px] font-mono"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(cljs.core.truth_(new cljs.core.Keyword(null,"valid?","valid?",-212412379).cljs$core$IFn$_invoke$arity$1(call))?"text-amber-300":"text-red-400")], null),(cljs.core.truth_(new cljs.core.Keyword(null,"valid?","valid?",-212412379).cljs$core$IFn$_invoke$arity$1(call))?"\u23F3":"\u2717")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-bold"], null),new cljs.core.Keyword(null,"tool","tool",-1298696470).cljs$core$IFn$_invoke$arity$1(call)], null),(function (){var temp__5825__auto____$1 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(call,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"path","path",-188191168)], null));
if(cljs.core.truth_(temp__5825__auto____$1)){
var p = temp__5825__auto____$1;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),bb_web_ds_tools.theme.text_muted], null),p], null);
} else {
return null;
}
})()], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(call)], null)));

var G__66064 = (i__65947 + (1));
i__65947 = G__66064;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__65948),bb_web_ds_tools$views$gemma$tool_activity_cards_$_iter__65945(cljs.core.chunk_rest(s__65946__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__65948),null);
}
} else {
var call = cljs.core.first(s__65946__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2 text-[11px] font-mono"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(cljs.core.truth_(new cljs.core.Keyword(null,"valid?","valid?",-212412379).cljs$core$IFn$_invoke$arity$1(call))?"text-amber-300":"text-red-400")], null),(cljs.core.truth_(new cljs.core.Keyword(null,"valid?","valid?",-212412379).cljs$core$IFn$_invoke$arity$1(call))?"\u23F3":"\u2717")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-bold"], null),new cljs.core.Keyword(null,"tool","tool",-1298696470).cljs$core$IFn$_invoke$arity$1(call)], null),(function (){var temp__5825__auto____$1 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(call,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"path","path",-188191168)], null));
if(cljs.core.truth_(temp__5825__auto____$1)){
var p = temp__5825__auto____$1;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),bb_web_ds_tools.theme.text_muted], null),p], null);
} else {
return null;
}
})()], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(call)], null)),bb_web_ds_tools$views$gemma$tool_activity_cards_$_iter__65945(cljs.core.rest(s__65946__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(tool_calls);
})()], null):null))], null);
});
bb_web_ds_tools.views.gemma.dashboard_plots_tab = (function bb_web_ds_tools$views$gemma$dashboard_plots_tab(plots){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"h-full flex flex-col gap-3 overflow-y-auto p-3"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center justify-between"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-semibold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),((cljs.core.seq(plots))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(plots))+" Dashboard Plot(s)"):"No Dashboard Plots yet")], null),((cljs.core.seq(plots))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","clear-plots","bb-web-ds-tools.views.gemma/clear-plots",22165555)], null));
})], null),"Clear Plots"], null):null)], null),((cljs.core.seq(plots))?(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$gemma$dashboard_plots_tab_$_iter__65949(s__65950){
return (new cljs.core.LazySeq(null,(function (){
var s__65950__$1 = s__65950;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__65950__$1);
if(temp__5825__auto__){
var s__65950__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__65950__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__65950__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__65952 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__65951 = (0);
while(true){
if((i__65951 < size__5648__auto__)){
var plot = cljs.core._nth(c__5647__auto__,i__65951);
cljs.core.chunk_append(b__65952,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.card,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-3 space-y-2.5 border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center justify-between gap-2"], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"min-w-0 flex items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-sm"], null),"\uD83D\uDCC8"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h4","h4",2004862993),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"font-bold text-sm truncate "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(plot);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "Dashboard Plot";
}
})()], null),(function (){var temp__5825__auto____$1 = new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(plot);
if(cljs.core.truth_(temp__5825__auto____$1)){
var p = temp__5825__auto____$1;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] font-mono px-2 py-0.5 rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),p], null);
} else {
return null;
}
})(),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] font-mono "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(plot)))+" rows")], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1.5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__65951,plot,c__5647__auto__,size__5648__auto__,b__65952,s__65950__$2,temp__5825__auto__){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","send-plot-to-portal","bb-web-ds-tools.views.gemma/send-plot-to-portal",1208016579),plot], null));
});})(i__65951,plot,c__5647__auto__,size__5648__auto__,b__65952,s__65950__$2,temp__5825__auto__))
], null),"Send to Portal"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__65951,plot,c__5647__auto__,size__5648__auto__,b__65952,s__65950__$2,temp__5825__auto__){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","open-plot-in-vega-lite","bb-web-ds-tools.views.gemma/open-plot-in-vega-lite",319716960),plot], null));
});})(i__65951,plot,c__5647__auto__,size__5648__auto__,b__65952,s__65950__$2,temp__5825__auto__))
], null),"Open in Vega-Lite"], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-white rounded p-2 h-[320px] w-full overflow-hidden border border-black/10"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.vega_lite.core.vega_viz,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"spec-edn","spec-edn",-357661522),new cljs.core.Keyword(null,"spec-edn","spec-edn",-357661522).cljs$core$IFn$_invoke$arity$1(plot),new cljs.core.Keyword(null,"data","data",-232669377),cljs.core.vec((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(plot);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})())], null)], null)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(plot)], null)));

var G__66065 = (i__65951 + (1));
i__65951 = G__66065;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__65952),bb_web_ds_tools$views$gemma$dashboard_plots_tab_$_iter__65949(cljs.core.chunk_rest(s__65950__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__65952),null);
}
} else {
var plot = cljs.core.first(s__65950__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.card,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-3 space-y-2.5 border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center justify-between gap-2"], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"min-w-0 flex items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-sm"], null),"\uD83D\uDCC8"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h4","h4",2004862993),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"font-bold text-sm truncate "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(plot);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "Dashboard Plot";
}
})()], null),(function (){var temp__5825__auto____$1 = new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(plot);
if(cljs.core.truth_(temp__5825__auto____$1)){
var p = temp__5825__auto____$1;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] font-mono px-2 py-0.5 rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),p], null);
} else {
return null;
}
})(),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] font-mono "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(plot)))+" rows")], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1.5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (plot,s__65950__$2,temp__5825__auto__){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","send-plot-to-portal","bb-web-ds-tools.views.gemma/send-plot-to-portal",1208016579),plot], null));
});})(plot,s__65950__$2,temp__5825__auto__))
], null),"Send to Portal"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (plot,s__65950__$2,temp__5825__auto__){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","open-plot-in-vega-lite","bb-web-ds-tools.views.gemma/open-plot-in-vega-lite",319716960),plot], null));
});})(plot,s__65950__$2,temp__5825__auto__))
], null),"Open in Vega-Lite"], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-white rounded p-2 h-[320px] w-full overflow-hidden border border-black/10"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.vega_lite.core.vega_viz,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"spec-edn","spec-edn",-357661522),new cljs.core.Keyword(null,"spec-edn","spec-edn",-357661522).cljs$core$IFn$_invoke$arity$1(plot),new cljs.core.Keyword(null,"data","data",-232669377),cljs.core.vec((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(plot);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})())], null)], null)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(plot)], null)),bb_web_ds_tools$views$gemma$dashboard_plots_tab_$_iter__65949(cljs.core.rest(s__65950__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(cljs.core.reverse(plots));
})():new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 flex flex-col items-center justify-center text-center p-8 border border-dashed rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-3xl mb-2"], null),"\uD83D\uDCCA"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-sm font-medium mb-1"], null),"No Dashboard Plots generated yet"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs max-w-md"], null),"Ask Gemma to analyze a workspace dataset or click one of the quick sample prompts on the left. Generated Vega-Lite v5 charts render live here and are submitted to Portal."], null)], null))], null);
});
bb_web_ds_tools.views.gemma.portal_tab = (function bb_web_ds_tools$views$gemma$portal_tab(plots){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"h-full flex flex-col"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center justify-between px-3 py-2 border-b "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-medium "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),"Live Portal Inspector (Vega-Lite Plots & Structured Tool Outputs)"], null),(function (){var temp__5825__auto__ = cljs.core.peek(plots);
if(cljs.core.truth_(temp__5825__auto__)){
var latest = temp__5825__auto__;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","send-plot-to-portal","bb-web-ds-tools.views.gemma/send-plot-to-portal",1208016579),latest], null));
})], null),"Submit Latest Plot"], null);
} else {
return null;
}
})()], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-h-[460px] overflow-hidden"], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.portal.portal_frame], null)], null)], null);
});
bb_web_ds_tools.views.gemma.generated_code_tab = (function bb_web_ds_tools$views$gemma$generated_code_tab(generated_code,selected_code_path){
var active_code = (function (){var or__5162__auto__ = cljs.core.some((function (p1__65973_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(p1__65973_SHARP_),selected_code_path)){
return p1__65973_SHARP_;
} else {
return null;
}
}),generated_code);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.peek(generated_code);
}
})();
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"h-full flex flex-col gap-2 p-3"], null),((cljs.core.seq(generated_code))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center gap-1.5"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$gemma$generated_code_tab_$_iter__65974(s__65975){
return (new cljs.core.LazySeq(null,(function (){
var s__65975__$1 = s__65975;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__65975__$1);
if(temp__5825__auto__){
var s__65975__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__65975__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__65975__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__65977 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__65976 = (0);
while(true){
if((i__65976 < size__5648__auto__)){
var map__65978 = cljs.core._nth(c__5647__auto__,i__65976);
var map__65978__$1 = cljs.core.__destructure_map(map__65978);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65978__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var lang = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65978__$1,new cljs.core.Keyword(null,"lang","lang",-1819677104));
cljs.core.chunk_append(b__65977,(function (){var active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(path,new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(active_code));
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-2.5 py-1 rounded text-xs font-mono border transition-colors "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((active_QMARK_)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover))))),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__65976,active_QMARK_,map__65978,map__65978__$1,path,lang,c__5647__auto__,size__5648__auto__,b__65977,s__65975__$2,temp__5825__auto__,active_code){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","select-code-path","bb-web-ds-tools.views.gemma/select-code-path",203182076),path], null));
});})(i__65976,active_QMARK_,map__65978,map__65978__$1,path,lang,c__5647__auto__,size__5648__auto__,b__65977,s__65975__$2,temp__5825__auto__,active_code))
], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__65979 = lang;
switch (G__65979) {
case "clojure":
return "\u03BB ";

break;
case "python":
return "\uD83D\uDC0D ";

break;
case "r":
return "\uD83D\uDCC8 ";

break;
default:
return "\uD83D\uDCC4 ";

}
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),path], null));
})());

var G__66067 = (i__65976 + (1));
i__65976 = G__66067;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__65977),bb_web_ds_tools$views$gemma$generated_code_tab_$_iter__65974(cljs.core.chunk_rest(s__65975__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__65977),null);
}
} else {
var map__65980 = cljs.core.first(s__65975__$2);
var map__65980__$1 = cljs.core.__destructure_map(map__65980);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65980__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var lang = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65980__$1,new cljs.core.Keyword(null,"lang","lang",-1819677104));
return cljs.core.cons((function (){var active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(path,new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(active_code));
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-2.5 py-1 rounded text-xs font-mono border transition-colors "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((active_QMARK_)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover))))),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (active_QMARK_,map__65980,map__65980__$1,path,lang,s__65975__$2,temp__5825__auto__,active_code){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","select-code-path","bb-web-ds-tools.views.gemma/select-code-path",203182076),path], null));
});})(active_QMARK_,map__65980,map__65980__$1,path,lang,s__65975__$2,temp__5825__auto__,active_code))
], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__65981 = lang;
switch (G__65981) {
case "clojure":
return "\u03BB ";

break;
case "python":
return "\uD83D\uDC0D ";

break;
case "r":
return "\uD83D\uDCC8 ";

break;
default:
return "\uD83D\uDCC4 ";

}
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),path], null));
})(),bb_web_ds_tools$views$gemma$generated_code_tab_$_iter__65974(cljs.core.rest(s__65975__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(generated_code);
})()], null),(cljs.core.truth_(active_code)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-wrap items-center justify-between gap-2 p-2 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2 min-w-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"font-mono text-xs font-bold truncate "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(active_code)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"px-1.5 py-0.5 rounded text-[10px] font-mono uppercase bg-blue-950/60 text-blue-300 border border-blue-700/50"], null),new cljs.core.Keyword(null,"lang","lang",-1819677104).cljs$core$IFn$_invoke$arity$1(active_code)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1.5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","save-generated-code-to-vfs","bb-web-ds-tools.views.gemma/save-generated-code-to-vfs",-1242252613),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(active_code)], null));
})], null),"Save to Workspace"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","open-code-in-tab","bb-web-ds-tools.views.gemma/open-code-in-tab",-26317430),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(active_code)], null));
})], null),"Load & Open in Code Tab"], null)], null)], null):null),(cljs.core.truth_(active_code)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 min-h-[420px] relative rounded overflow-hidden border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default))], null),cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.editor.monaco_editor,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"value","value",305978217),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"code","code",1586293142).cljs$core$IFn$_invoke$arity$1(active_code);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"language","language",-1591107564),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"lang","lang",-1819677104).cljs$core$IFn$_invoke$arity$1(active_code);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "clojure";
}
})(),new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"minimap","minimap",-1428643929),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"enabled","enabled",1195909756),false], null),new cljs.core.Keyword(null,"rulers","rulers",756731282),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(80)], null),new cljs.core.Keyword(null,"lineNumbers","lineNumbers",1374890941),"on"], null),new cljs.core.Keyword(null,"on-change","on-change",-732046149),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","update-generated-code","bb-web-ds-tools.views.gemma/update-generated-code",2071905990),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(active_code)], null)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(active_code)], null))], null):null)], null):new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 flex flex-col items-center justify-center text-center p-8 border border-dashed rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-3xl mb-2"], null),"\u03BB"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-sm font-medium mb-1"], null),"No Generated Code yet"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs max-w-md"], null),"Gemma prefers writing idiomatic Clojure (or Python / R when selected), saving scripts to Workspace VFS, and loading them directly into the Code REPL."], null)], null))], null);
});
/**
 * Renders the split Gemma 4 Tool Workbench: Workspace VFS uploader, prompt
 * controls, chat & tool cards on the left; Dashboard Plots, Portal, and
 * Generated Code Monaco editor on the right.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.gemma.chat_interface = (function bb_web_ds_tools$views$gemma$chat_interface(){
var messages_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","messages","bb-web-ds-tools.views.gemma/messages",-815148230)], null));
var loading_QMARK__sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","loading?","bb-web-ds-tools.views.gemma/loading?",851422753)], null));
var error_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","error","bb-web-ds-tools.views.gemma/error",-95351856)], null));
var demo_mode_QMARK__sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","demo-mode?","bb-web-ds-tools.views.gemma/demo-mode?",1431025820)], null));
var loaded_name_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","loaded-model-name","bb-web-ds-tools.views.gemma/loaded-model-name",991542446)], null));
var preferred_lang_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","preferred-lang","bb-web-ds-tools.views.gemma/preferred-lang",2129917830)], null));
var auto_execute_QMARK__sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","auto-execute?","bb-web-ds-tools.views.gemma/auto-execute?",1692447648)], null));
var draft_prompt_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","draft-prompt","bb-web-ds-tools.views.gemma/draft-prompt",1799694253)], null));
var active_output_tab_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","active-output-tab","bb-web-ds-tools.views.gemma/active-output-tab",-1166694661)], null));
var plots_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","plots","bb-web-ds-tools.views.gemma/plots",-1247573006)], null));
var generated_code_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","generated-code","bb-web-ds-tools.views.gemma/generated-code",506878929)], null));
var selected_code_path_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","selected-code-path","bb-web-ds-tools.views.gemma/selected-code-path",607428604)], null));
var tool_activity_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","tool-activity","bb-web-ds-tools.views.gemma/tool-activity",2142079113)], null));
var vfs_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","vfs","bb-web-ds-tools.vfs.state/vfs",-1766568633)], null));
return (function (){
var messages = (function (){var or__5162__auto__ = cljs.core.deref(messages_sub);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})();
var loading_QMARK_ = cljs.core.deref(loading_QMARK__sub);
var error = cljs.core.deref(error_sub);
var demo_mode_QMARK_ = cljs.core.deref(demo_mode_QMARK__sub);
var loaded_name = cljs.core.deref(loaded_name_sub);
var preferred_lang = (function (){var or__5162__auto__ = cljs.core.deref(preferred_lang_sub);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "clojure";
}
})();
var auto_execute_QMARK_ = cljs.core.deref(auto_execute_QMARK__sub);
var draft_prompt = (function (){var or__5162__auto__ = cljs.core.deref(draft_prompt_sub);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})();
var active_output_tab = (function (){var or__5162__auto__ = cljs.core.deref(active_output_tab_sub);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"plots","plots",-405750310);
}
})();
var plots = (function (){var or__5162__auto__ = cljs.core.deref(plots_sub);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})();
var generated_code = (function (){var or__5162__auto__ = cljs.core.deref(generated_code_sub);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})();
var selected_code_path = cljs.core.deref(selected_code_path_sub);
var tool_activity = (function (){var or__5162__auto__ = cljs.core.deref(tool_activity_sub);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})();
var activity_by_msg = cljs.core.group_by(new cljs.core.Keyword(null,"msg-idx","msg-idx",-542401289),tool_activity);
var vfs_val = cljs.core.deref(vfs_sub);
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-col h-full gap-3"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.card,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default))], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2.5 min-w-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-lg"], null),"\uD83E\uDD16"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"font-bold text-base truncate "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),"Gemma 4 Tool Workbench"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.help_button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),bb_web_ds_tools.components.navigation.get_wiki_url(new cljs.core.Keyword(null,"gemma","gemma",2017704848)),new cljs.core.Keyword(null,"title","title",636505583),"Help: Gemma",new cljs.core.Keyword(null,"class","class",-2030961996),"!p-1 !w-5 !h-5 opacity-50 hover:opacity-100"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-2 py-0.5 rounded text-[11px] font-semibold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(demo_mode_QMARK_)?"bg-emerald-900/60 text-emerald-300 border border-emerald-700/60":"bg-blue-900/60 text-blue-300 border border-blue-700/60")))], null),(cljs.core.truth_(demo_mode_QMARK_)?"Demo Mode (Offline Simulator)":(""+"Model: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = loaded_name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "Loaded";
}
})())))], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center gap-2"], null),(cljs.core.truth_(demo_mode_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-demo-mode","bb-web-ds-tools.views.gemma/set-demo-mode",1983372063),false], null));
})], null),"Exit Demo Mode"], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-demo-mode","bb-web-ds-tools.views.gemma/set-demo-mode",1983372063),true], null));
})], null),"Enable Demo Mode"], null)),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-show-model-panel","bb-web-ds-tools.views.gemma/set-show-model-panel",1726390516),true], null));
})], null),"Model & Weights"], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 min-h-[580px]"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"lg:col-span-5 flex flex-col gap-3 min-h-[540px]"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.gemma.workspace_uploader_card,vfs_val,draft_prompt], null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.card,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 flex flex-col p-3 gap-2.5 border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" min-h-[380px]")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-semibold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),"Code Lang:"], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.select,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),"py-1 px-2 text-xs",new cljs.core.Keyword(null,"value","value",305978217),preferred_lang,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__65988_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-preferred-lang","bb-web-ds-tools.views.gemma/set-preferred-lang",-1435465443),p1__65988_SHARP_.target.value], null));
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),"clojure"], null),"Clojure (Preferred)"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),"python"], null),"Python (Pyodide)"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),"r"], null),"R (WebR)"], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1.5 text-xs cursor-pointer select-none"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"checkbox",new cljs.core.Keyword(null,"checked","checked",-50955819),auto_execute_QMARK_,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__65989_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-auto-execute","bb-web-ds-tools.views.gemma/set-auto-execute",-58419806),p1__65989_SHARP_.target.checked], null));
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),bb_web_ds_tools.theme.text_secondary], null),"Auto-execute tools"], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap gap-1.5"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$gemma$chat_interface_$_iter__66001(s__66002){
return (new cljs.core.LazySeq(null,(function (){
var s__66002__$1 = s__66002;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__66002__$1);
if(temp__5825__auto__){
var s__66002__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__66002__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__66002__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__66004 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__66003 = (0);
while(true){
if((i__66003 < size__5648__auto__)){
var map__66006 = cljs.core._nth(c__5647__auto__,i__66003);
var map__66006__$1 = cljs.core.__destructure_map(map__66006);
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66006__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var lang = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66006__$1,new cljs.core.Keyword(null,"lang","lang",-1819677104));
var text = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66006__$1,new cljs.core.Keyword(null,"text","text",-1790561697));
cljs.core.chunk_append(b__66004,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] px-2 py-1 rounded border transition-colors text-left "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__66003,map__66006,map__66006__$1,label,lang,text,c__5647__auto__,size__5648__auto__,b__66004,s__66002__$2,temp__5825__auto__,messages,loading_QMARK_,error,demo_mode_QMARK_,loaded_name,preferred_lang,auto_execute_QMARK_,draft_prompt,active_output_tab,plots,generated_code,selected_code_path,tool_activity,activity_by_msg,vfs_val,messages_sub,loading_QMARK__sub,error_sub,demo_mode_QMARK__sub,loaded_name_sub,preferred_lang_sub,auto_execute_QMARK__sub,draft_prompt_sub,active_output_tab_sub,plots_sub,generated_code_sub,selected_code_path_sub,tool_activity_sub,vfs_sub){
return (function (){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-preferred-lang","bb-web-ds-tools.views.gemma/set-preferred-lang",-1435465443),lang], null));

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-draft-prompt","bb-web-ds-tools.views.gemma/set-draft-prompt",-756841313),text], null));
});})(i__66003,map__66006,map__66006__$1,label,lang,text,c__5647__auto__,size__5648__auto__,b__66004,s__66002__$2,temp__5825__auto__,messages,loading_QMARK_,error,demo_mode_QMARK_,loaded_name,preferred_lang,auto_execute_QMARK_,draft_prompt,active_output_tab,plots,generated_code,selected_code_path,tool_activity,activity_by_msg,vfs_val,messages_sub,loading_QMARK__sub,error_sub,demo_mode_QMARK__sub,loaded_name_sub,preferred_lang_sub,auto_execute_QMARK__sub,draft_prompt_sub,active_output_tab_sub,plots_sub,generated_code_sub,selected_code_path_sub,tool_activity_sub,vfs_sub))
], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),label], null)));

var G__66069 = (i__66003 + (1));
i__66003 = G__66069;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__66004),bb_web_ds_tools$views$gemma$chat_interface_$_iter__66001(cljs.core.chunk_rest(s__66002__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__66004),null);
}
} else {
var map__66007 = cljs.core.first(s__66002__$2);
var map__66007__$1 = cljs.core.__destructure_map(map__66007);
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66007__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var lang = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66007__$1,new cljs.core.Keyword(null,"lang","lang",-1819677104));
var text = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66007__$1,new cljs.core.Keyword(null,"text","text",-1790561697));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] px-2 py-1 rounded border transition-colors text-left "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (map__66007,map__66007__$1,label,lang,text,s__66002__$2,temp__5825__auto__,messages,loading_QMARK_,error,demo_mode_QMARK_,loaded_name,preferred_lang,auto_execute_QMARK_,draft_prompt,active_output_tab,plots,generated_code,selected_code_path,tool_activity,activity_by_msg,vfs_val,messages_sub,loading_QMARK__sub,error_sub,demo_mode_QMARK__sub,loaded_name_sub,preferred_lang_sub,auto_execute_QMARK__sub,draft_prompt_sub,active_output_tab_sub,plots_sub,generated_code_sub,selected_code_path_sub,tool_activity_sub,vfs_sub){
return (function (){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-preferred-lang","bb-web-ds-tools.views.gemma/set-preferred-lang",-1435465443),lang], null));

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-draft-prompt","bb-web-ds-tools.views.gemma/set-draft-prompt",-756841313),text], null));
});})(map__66007,map__66007__$1,label,lang,text,s__66002__$2,temp__5825__auto__,messages,loading_QMARK_,error,demo_mode_QMARK_,loaded_name,preferred_lang,auto_execute_QMARK_,draft_prompt,active_output_tab,plots,generated_code,selected_code_path,tool_activity,activity_by_msg,vfs_val,messages_sub,loading_QMARK__sub,error_sub,demo_mode_QMARK__sub,loaded_name_sub,preferred_lang_sub,auto_execute_QMARK__sub,draft_prompt_sub,active_output_tab_sub,plots_sub,generated_code_sub,selected_code_path_sub,tool_activity_sub,vfs_sub))
], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),label], null)),bb_web_ds_tools$views$gemma$chat_interface_$_iter__66001(cljs.core.rest(s__66002__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(bb_web_ds_tools.views.gemma.sample_prompts);
})()], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.messages","div.messages",-55661322),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" rounded-lg p-3 overflow-y-auto custom-scrollbar min-h-[220px] max-h-[420px] space-y-3")], null),((cljs.core.empty_QMARK_(messages))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"h-full flex flex-col items-center justify-center text-center p-4 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-2xl mb-1"], null),"\uD83D\uDCAC"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs max-w-sm"], null),"Upload a CSV/JSON/EDN file above or pick a sample prompt pill, then send a message to generate code, datasets, schemas, and Dashboard Plots."], null)], null):(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$gemma$chat_interface_$_iter__66008(s__66009){
return (new cljs.core.LazySeq(null,(function (){
var s__66009__$1 = s__66009;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__66009__$1);
if(temp__5825__auto__){
var s__66009__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__66009__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__66009__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__66011 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__66010 = (0);
while(true){
if((i__66010 < size__5648__auto__)){
var vec__66012 = cljs.core._nth(c__5647__auto__,i__66010);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66012,(0),null);
var msg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66012,(1),null);
cljs.core.chunk_append(b__66011,(function (){var user_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"user","user",1532431356),new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(msg));
var activities = cljs.core.get.cljs$core$IFn$_invoke$arity$2(activity_by_msg,idx);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"space-y-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((user_QMARK_)?"text-right":"text-left")))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"inline-block px-3 py-2 rounded-lg max-w-[92%] text-xs whitespace-pre-wrap "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((user_QMARK_)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button_primary)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)))))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-[10px] opacity-75 mb-0.5 font-bold"], null),((user_QMARK_)?"You":"Gemma")], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.Keyword(null,"content","content",15833224).cljs$core$IFn$_invoke$arity$1(msg)], null)], null),((cljs.core.seq(activities))?(function (){var iter__5649__auto__ = ((function (i__66010,user_QMARK_,activities,vec__66012,idx,msg,c__5647__auto__,size__5648__auto__,b__66011,s__66009__$2,temp__5825__auto__,messages,loading_QMARK_,error,demo_mode_QMARK_,loaded_name,preferred_lang,auto_execute_QMARK_,draft_prompt,active_output_tab,plots,generated_code,selected_code_path,tool_activity,activity_by_msg,vfs_val,messages_sub,loading_QMARK__sub,error_sub,demo_mode_QMARK__sub,loaded_name_sub,preferred_lang_sub,auto_execute_QMARK__sub,draft_prompt_sub,active_output_tab_sub,plots_sub,generated_code_sub,selected_code_path_sub,tool_activity_sub,vfs_sub){
return (function bb_web_ds_tools$views$gemma$chat_interface_$_iter__66008_$_iter__66015(s__66016){
return (new cljs.core.LazySeq(null,((function (i__66010,user_QMARK_,activities,vec__66012,idx,msg,c__5647__auto__,size__5648__auto__,b__66011,s__66009__$2,temp__5825__auto__,messages,loading_QMARK_,error,demo_mode_QMARK_,loaded_name,preferred_lang,auto_execute_QMARK_,draft_prompt,active_output_tab,plots,generated_code,selected_code_path,tool_activity,activity_by_msg,vfs_val,messages_sub,loading_QMARK__sub,error_sub,demo_mode_QMARK__sub,loaded_name_sub,preferred_lang_sub,auto_execute_QMARK__sub,draft_prompt_sub,active_output_tab_sub,plots_sub,generated_code_sub,selected_code_path_sub,tool_activity_sub,vfs_sub){
return (function (){
var s__66016__$1 = s__66016;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__66016__$1);
if(temp__5825__auto____$1){
var s__66016__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__66016__$2)){
var c__5647__auto____$1 = cljs.core.chunk_first(s__66016__$2);
var size__5648__auto____$1 = cljs.core.count(c__5647__auto____$1);
var b__66018 = cljs.core.chunk_buffer(size__5648__auto____$1);
if((function (){var i__66017 = (0);
while(true){
if((i__66017 < size__5648__auto____$1)){
var act = cljs.core._nth(c__5647__auto____$1,i__66017);
cljs.core.chunk_append(b__66018,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.gemma.tool_activity_cards,act], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(act)], null)));

var G__66088 = (i__66017 + (1));
i__66017 = G__66088;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__66018),bb_web_ds_tools$views$gemma$chat_interface_$_iter__66008_$_iter__66015(cljs.core.chunk_rest(s__66016__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__66018),null);
}
} else {
var act = cljs.core.first(s__66016__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.gemma.tool_activity_cards,act], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(act)], null)),bb_web_ds_tools$views$gemma$chat_interface_$_iter__66008_$_iter__66015(cljs.core.rest(s__66016__$2)));
}
} else {
return null;
}
break;
}
});})(i__66010,user_QMARK_,activities,vec__66012,idx,msg,c__5647__auto__,size__5648__auto__,b__66011,s__66009__$2,temp__5825__auto__,messages,loading_QMARK_,error,demo_mode_QMARK_,loaded_name,preferred_lang,auto_execute_QMARK_,draft_prompt,active_output_tab,plots,generated_code,selected_code_path,tool_activity,activity_by_msg,vfs_val,messages_sub,loading_QMARK__sub,error_sub,demo_mode_QMARK__sub,loaded_name_sub,preferred_lang_sub,auto_execute_QMARK__sub,draft_prompt_sub,active_output_tab_sub,plots_sub,generated_code_sub,selected_code_path_sub,tool_activity_sub,vfs_sub))
,null,null));
});})(i__66010,user_QMARK_,activities,vec__66012,idx,msg,c__5647__auto__,size__5648__auto__,b__66011,s__66009__$2,temp__5825__auto__,messages,loading_QMARK_,error,demo_mode_QMARK_,loaded_name,preferred_lang,auto_execute_QMARK_,draft_prompt,active_output_tab,plots,generated_code,selected_code_path,tool_activity,activity_by_msg,vfs_val,messages_sub,loading_QMARK__sub,error_sub,demo_mode_QMARK__sub,loaded_name_sub,preferred_lang_sub,auto_execute_QMARK__sub,draft_prompt_sub,active_output_tab_sub,plots_sub,generated_code_sub,selected_code_path_sub,tool_activity_sub,vfs_sub))
;
return iter__5649__auto__(activities);
})():null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null));
})());

var G__66090 = (i__66010 + (1));
i__66010 = G__66090;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__66011),bb_web_ds_tools$views$gemma$chat_interface_$_iter__66008(cljs.core.chunk_rest(s__66009__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__66011),null);
}
} else {
var vec__66019 = cljs.core.first(s__66009__$2);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66019,(0),null);
var msg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66019,(1),null);
return cljs.core.cons((function (){var user_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"user","user",1532431356),new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(msg));
var activities = cljs.core.get.cljs$core$IFn$_invoke$arity$2(activity_by_msg,idx);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"space-y-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((user_QMARK_)?"text-right":"text-left")))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"inline-block px-3 py-2 rounded-lg max-w-[92%] text-xs whitespace-pre-wrap "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((user_QMARK_)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button_primary)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)))))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-[10px] opacity-75 mb-0.5 font-bold"], null),((user_QMARK_)?"You":"Gemma")], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.Keyword(null,"content","content",15833224).cljs$core$IFn$_invoke$arity$1(msg)], null)], null),((cljs.core.seq(activities))?(function (){var iter__5649__auto__ = ((function (user_QMARK_,activities,vec__66019,idx,msg,s__66009__$2,temp__5825__auto__,messages,loading_QMARK_,error,demo_mode_QMARK_,loaded_name,preferred_lang,auto_execute_QMARK_,draft_prompt,active_output_tab,plots,generated_code,selected_code_path,tool_activity,activity_by_msg,vfs_val,messages_sub,loading_QMARK__sub,error_sub,demo_mode_QMARK__sub,loaded_name_sub,preferred_lang_sub,auto_execute_QMARK__sub,draft_prompt_sub,active_output_tab_sub,plots_sub,generated_code_sub,selected_code_path_sub,tool_activity_sub,vfs_sub){
return (function bb_web_ds_tools$views$gemma$chat_interface_$_iter__66008_$_iter__66022(s__66023){
return (new cljs.core.LazySeq(null,(function (){
var s__66023__$1 = s__66023;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__66023__$1);
if(temp__5825__auto____$1){
var s__66023__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__66023__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__66023__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__66025 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__66024 = (0);
while(true){
if((i__66024 < size__5648__auto__)){
var act = cljs.core._nth(c__5647__auto__,i__66024);
cljs.core.chunk_append(b__66025,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.gemma.tool_activity_cards,act], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(act)], null)));

var G__66097 = (i__66024 + (1));
i__66024 = G__66097;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__66025),bb_web_ds_tools$views$gemma$chat_interface_$_iter__66008_$_iter__66022(cljs.core.chunk_rest(s__66023__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__66025),null);
}
} else {
var act = cljs.core.first(s__66023__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.gemma.tool_activity_cards,act], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(act)], null)),bb_web_ds_tools$views$gemma$chat_interface_$_iter__66008_$_iter__66022(cljs.core.rest(s__66023__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(user_QMARK_,activities,vec__66019,idx,msg,s__66009__$2,temp__5825__auto__,messages,loading_QMARK_,error,demo_mode_QMARK_,loaded_name,preferred_lang,auto_execute_QMARK_,draft_prompt,active_output_tab,plots,generated_code,selected_code_path,tool_activity,activity_by_msg,vfs_val,messages_sub,loading_QMARK__sub,error_sub,demo_mode_QMARK__sub,loaded_name_sub,preferred_lang_sub,auto_execute_QMARK__sub,draft_prompt_sub,active_output_tab_sub,plots_sub,generated_code_sub,selected_code_path_sub,tool_activity_sub,vfs_sub))
;
return iter__5649__auto__(activities);
})():null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null));
})(),bb_web_ds_tools$views$gemma$chat_interface_$_iter__66008(cljs.core.rest(s__66009__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,messages));
})())], null),(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_danger)+" px-3 py-2 text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" rounded")], null),error], null):null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-submit","on-submit",1227871159),(function (e){
e.preventDefault();

if(cljs.core.truth_((function (){var or__5162__auto__ = loading_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return clojure.string.blank_QMARK_(draft_prompt);
}
})())){
return null;
} else {
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","send-message","bb-web-ds-tools.views.gemma/send-message",1070168611),draft_prompt], null));
}
}),new cljs.core.Keyword(null,"class","class",-2030961996),"flex gap-2 items-end"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"textarea","textarea",-650375824),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"name","name",1843675177),"text",new cljs.core.Keyword(null,"value","value",305978217),draft_prompt,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__65996_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-draft-prompt","bb-web-ds-tools.views.gemma/set-draft-prompt",-756841313),p1__65996_SHARP_.target.value], null));
}),new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),(function (e){
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("Enter",e.key);
if(and__5160__auto__){
var or__5162__auto__ = e.ctrlKey;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return e.metaKey;
}
} else {
return and__5160__auto__;
}
})())){
e.preventDefault();

if(cljs.core.truth_((function (){var or__5162__auto__ = loading_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return clojure.string.blank_QMARK_(draft_prompt);
}
})())){
return null;
} else {
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","send-message","bb-web-ds-tools.views.gemma/send-message",1070168611),draft_prompt], null));
}
} else {
return null;
}
}),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" rounded p-2.5 h-20 text-xs focus:ring-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.ring_focus)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.outline_none)+" resize-none"),new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"Ask Gemma to analyze workspace files, write Clojure/Python/R, or plot Vega-Lite charts...",new cljs.core.Keyword(null,"disabled","disabled",-1529784218),loading_QMARK_], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"submit",new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(function (){var or__5162__auto__ = loading_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return clojure.string.blank_QMARK_(draft_prompt);
}
})(),new cljs.core.Keyword(null,"class","class",-2030961996),"h-20 px-6"], null),(cljs.core.truth_(loading_QMARK_)?"Running...":"Send")], null)], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"lg:col-span-7 flex flex-col min-h-[540px]"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.card,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 flex flex-col overflow-hidden border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.tabs.tabs,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"tabs","tabs",-779855354),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"plots","plots",-405750310),new cljs.core.Keyword(null,"label","label",1718410804),(""+"Dashboard Plots"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core.seq(plots))?(""+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(plots))+")"):null)))], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"portal","portal",2002989957),new cljs.core.Keyword(null,"label","label",1718410804),"Portal"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.Keyword(null,"label","label",1718410804),(""+"Generated Code"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core.seq(generated_code))?(""+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(generated_code))+")"):null)))], null)], null),new cljs.core.Keyword(null,"active-tab-id","active-tab-id",1961631694),active_output_tab,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__65998_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","set-active-output-tab","bb-web-ds-tools.views.gemma/set-active-output-tab",1357483131),p1__65998_SHARP_], null));
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 overflow-hidden"], null),(function (){var G__66026 = active_output_tab;
var G__66026__$1 = (((G__66026 instanceof cljs.core.Keyword))?G__66026.fqn:null);
switch (G__66026__$1) {
case "plots":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.gemma.dashboard_plots_tab,plots], null);

break;
case "portal":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.gemma.portal_tab,plots], null);

break;
case "code":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.gemma.generated_code_tab,generated_code,selected_code_path], null);

break;
default:
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.gemma.dashboard_plots_tab,plots], null);

}
})()], null)], null)], null)], null)], null);
});
});
/**
 * Renders the main Gemma view panel.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.gemma.panel = (function bb_web_ds_tools$views$gemma$panel(){
var loaded_QMARK__sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","model-loaded?","bb-web-ds-tools.views.gemma/model-loaded?",598946638)], null));
var demo_QMARK__sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","demo-mode?","bb-web-ds-tools.views.gemma/demo-mode?",1431025820)], null));
var show_panel_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","show-model-panel?","bb-web-ds-tools.views.gemma/show-model-panel?",1585524435)], null));
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"gemma-panel",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.gemma","initialize","bb-web-ds-tools.views.gemma/initialize",1645538905)], null));
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (){
var loaded_QMARK_ = cljs.core.deref(loaded_QMARK__sub);
var demo_QMARK_ = cljs.core.deref(demo_QMARK__sub);
var show_panel_QMARK_ = cljs.core.deref(show_panel_sub);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.gemma-page","div.gemma-page",1923665236),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"h-full w-full overflow-y-auto"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"container mx-auto px-4 py-4 h-full"], null),(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var or__5162__auto__ = loaded_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return demo_QMARK_;
}
})();
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not(show_panel_QMARK_);
} else {
return and__5160__auto__;
}
})())?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.gemma.chat_interface], null):new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.gemma.model_loader], null))], null)], null);
})], null));
});

//# sourceMappingURL=bb_web_ds_tools.views.gemma.js.map
