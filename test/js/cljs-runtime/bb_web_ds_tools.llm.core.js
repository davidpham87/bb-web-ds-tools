import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.llm.tools.js";
import "./clojure.edn.js";
import "./clojure.string.js";
goog.provide('bb_web_ds_tools.llm.core');
/**
 * Safely parses JSON string `s` into keywordized Clojure data.
 * Returns `{:ok data}` or `{:error message}`.
 */
bb_web_ds_tools.llm.core.parse_json_safe = (function bb_web_ds_tools$llm$core$parse_json_safe(s){
if((((!(typeof s === 'string'))) || (clojure.string.blank_QMARK_(s)))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),"Empty JSON input."], null);
} else {
try{var parsed = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(JSON.parse(s),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),parsed], null);
}catch (e62435){var e = e62435;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),(function (){var or__5162__auto__ = cljs.core.ex_message(e);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e));
}
})()], null);
}}
});
/**
 * Serializes Clojure data to pretty-printed JSON.
 */
bb_web_ds_tools.llm.core.generate_json = (function bb_web_ds_tools$llm$core$generate_json(data){
return JSON.stringify(cljs.core.clj__GT_js(data),null,(2));
});
/**
 * Serializes Clojure data to compact single-line JSON.
 */
bb_web_ds_tools.llm.core.generate_json_compact = (function bb_web_ds_tools$llm$core$generate_json_compact(data){
return JSON.stringify(cljs.core.clj__GT_js(data));
});
/**
 * Infers the MediaPipe / LiteRT model artifact format keyword from a URL or path.
 */
bb_web_ds_tools.llm.core.infer_model_format = (function bb_web_ds_tools$llm$core$infer_model_format(url_or_path){
if((((!(typeof url_or_path === 'string'))) || (clojure.string.blank_QMARK_(url_or_path)))){
return new cljs.core.Keyword(null,"unknown","unknown",-935977881);
} else {
var clean = clojure.string.lower_case(cljs.core.first(clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(url_or_path),/[?#]/)));
if(clojure.string.ends_with_QMARK_(clean,".task")){
return new cljs.core.Keyword(null,"task","task",-1476607993);
} else {
if(clojure.string.ends_with_QMARK_(clean,".litertlm")){
return new cljs.core.Keyword(null,"litertlm","litertlm",-1828335710);
} else {
if(clojure.string.ends_with_QMARK_(clean,".bin")){
return new cljs.core.Keyword(null,"bin","bin",-200999690);
} else {
if(clojure.string.ends_with_QMARK_(clean,".tflite")){
return new cljs.core.Keyword(null,"tflite","tflite",1496205801);
} else {
return new cljs.core.Keyword(null,"unknown","unknown",-935977881);

}
}
}
}
}
});
/**
 * Curated Gemma 4 and Gemma 3 MediaPipe `.task` / `.litertlm` presets.
 */
bb_web_ds_tools.llm.core.model_presets = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"format","format",-1306924766),new cljs.core.Keyword(null,"family","family",-1313145692),new cljs.core.Keyword(null,"recommended?","recommended?",657620874),new cljs.core.Keyword(null,"size-mb","size-mb",-1631732181),new cljs.core.Keyword(null,"supports-webgpu?","supports-webgpu?",-1805133581),new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"url","url",276297046)],["Recommended default for browser MediaPipe GenAI WebGPU (~1.9 GB).",new cljs.core.Keyword(null,"task","task",-1476607993),new cljs.core.Keyword(null,"gemma-4","gemma-4",-498444090),true,(1900),true,"Gemma 4 E2B IT (Web .task)",new cljs.core.Keyword(null,"gemma-4-e2b-web","gemma-4-e2b-web",413899127),"https://huggingface.co/litert-community/gemma-4-E2B-it-litert-lm/resolve/main/gemma-4-E2B-it-web.task"]),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"format","format",-1306924766),new cljs.core.Keyword(null,"family","family",-1313145692),new cljs.core.Keyword(null,"recommended?","recommended?",657620874),new cljs.core.Keyword(null,"size-mb","size-mb",-1631732181),new cljs.core.Keyword(null,"supports-webgpu?","supports-webgpu?",-1805133581),new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"url","url",276297046)],["Higher-capacity Gemma 4 E4B Web .task bundle (~2.8 GB) for larger GPU budgets.",new cljs.core.Keyword(null,"task","task",-1476607993),new cljs.core.Keyword(null,"gemma-4","gemma-4",-498444090),false,(2800),true,"Gemma 4 E4B IT (Web .task)",new cljs.core.Keyword(null,"gemma-4-e4b-web","gemma-4-e4b-web",93327474),"https://huggingface.co/litert-community/gemma-4-E4B-it-litert-lm/resolve/main/gemma-4-E4B-it-web.task"]),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"format","format",-1306924766),new cljs.core.Keyword(null,"family","family",-1313145692),new cljs.core.Keyword(null,"recommended?","recommended?",657620874),new cljs.core.Keyword(null,"size-mb","size-mb",-1631732181),new cljs.core.Keyword(null,"supports-webgpu?","supports-webgpu?",-1805133581),new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"url","url",276297046)],["LiteRT-LM archive (~2.5 GB); browser MediaPipe GenAI primarily targets .task web bundles.",new cljs.core.Keyword(null,"litertlm","litertlm",-1828335710),new cljs.core.Keyword(null,"gemma-4","gemma-4",-498444090),false,(2500),false,"Gemma 4 E2B IT (.litertlm)",new cljs.core.Keyword(null,"gemma-4-e2b-litertlm","gemma-4-e2b-litertlm",-2083555625),"https://huggingface.co/litert-community/gemma-4-E2B-it-litert-lm/resolve/main/gemma-4-E2B-it.litertlm"]),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"format","format",-1306924766),new cljs.core.Keyword(null,"family","family",-1313145692),new cljs.core.Keyword(null,"recommended?","recommended?",657620874),new cljs.core.Keyword(null,"size-mb","size-mb",-1631732181),new cljs.core.Keyword(null,"supports-webgpu?","supports-webgpu?",-1805133581),new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"url","url",276297046)],["Lightweight int4 Gemma 3 1B Web .task bundle (~550 MB) for constrained devices.",new cljs.core.Keyword(null,"task","task",-1476607993),new cljs.core.Keyword(null,"gemma-3","gemma-3",-913492940),false,(550),true,"Gemma 3 1B IT (Web int4 .task)",new cljs.core.Keyword(null,"gemma3-1b-web","gemma3-1b-web",655435897),"https://huggingface.co/litert-community/Gemma3-1B-IT/resolve/main/gemma3-1b-it-int4-web.task"])], null);
/**
 * Lookup map from preset `:id` keyword to preset definition map.
 */
bb_web_ds_tools.llm.core.preset_by_id = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(cljs.core.juxt.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092),cljs.core.identity)),bb_web_ds_tools.llm.core.model_presets);
bb_web_ds_tools.llm.core.normalize_lang = (function bb_web_ds_tools$llm$core$normalize_lang(lang){
var s = (function (){var G__62440 = (((lang instanceof cljs.core.Keyword))?cljs.core.name(lang):((typeof lang === 'string')?lang:null
));
var G__62440__$1 = (((G__62440 == null))?null:clojure.string.trim(G__62440));
if((G__62440__$1 == null)){
return null;
} else {
return clojure.string.lower_case(G__62440__$1);
}
})();
if(cljs.core.truth_((function (){var fexpr__62441 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, ["clojure",null,"r",null,"python",null], null), null);
return (fexpr__62441.cljs$core$IFn$_invoke$arity$1 ? fexpr__62441.cljs$core$IFn$_invoke$arity$1(s) : fexpr__62441.call(null,s));
})())){
return s;
} else {
return "clojure";
}
});
bb_web_ds_tools.llm.core.normalize_file_entry = (function bb_web_ds_tools$llm$core$normalize_file_entry(entry){
if(((cljs.core.map_QMARK_(entry)) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(entry))))){
var path = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(entry,"path");
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
return new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(entry);
}
}
}
})();
var content = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","content","file/content",12680964).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"content","content",15833224).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(entry,"content");
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
return "";
}
}
}
})();
var fmt = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","format","file/format",-1320554930).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"format","format",-1306924766).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(entry,"format");
}
}
})();
if(((typeof path === 'string') && ((!(clojure.string.blank_QMARK_(path)))))){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"path","path",-188191168),path,new cljs.core.Keyword(null,"content","content",15833224),((typeof content === 'string')?content:cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([content], 0))),new cljs.core.Keyword(null,"format","format",-1306924766),(function (){var G__62442 = fmt;
var G__62442__$1 = (((G__62442 == null))?null:cljs.core.name(G__62442));
if((G__62442__$1 == null)){
return null;
} else {
return clojure.string.lower_case(G__62442__$1);
}
})(),new cljs.core.Keyword(null,"updated-at","updated-at",-1592622336),(function (){var or__5162__auto__ = new cljs.core.Keyword("file","updated-at","file/updated-at",-1597851268).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"updated-at","updated-at",-1592622336).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return (0);
}
}
})(),new cljs.core.Keyword(null,"rev","rev",12702670),(function (){var or__5162__auto__ = new cljs.core.Keyword("file","rev","file/rev",20037202).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"rev","rev",12702670).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return (1);
}
}
})()], null);
} else {
return null;
}
} else {
return null;
}
});
bb_web_ds_tools.llm.core.normalize_workspace_files = (function bb_web_ds_tools$llm$core$normalize_workspace_files(workspace_files){
var entries = (((workspace_files == null))?cljs.core.PersistentVector.EMPTY:((cljs.core.map_QMARK_(workspace_files))?cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (p__62443){
var vec__62444 = p__62443;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62444,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62444,(1),null);
if(cljs.core.map_QMARK_(v)){
return bb_web_ds_tools.llm.core.normalize_file_entry((cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(v);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(v);
}
})())?v:cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(v,new cljs.core.Keyword(null,"path","path",-188191168),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)))));
} else {
if(typeof v === 'string'){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"path","path",-188191168),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)),new cljs.core.Keyword(null,"content","content",15833224),v,new cljs.core.Keyword(null,"format","format",-1306924766),null,new cljs.core.Keyword(null,"updated-at","updated-at",-1592622336),(0),new cljs.core.Keyword(null,"rev","rev",12702670),(1)], null);
} else {
return null;

}
}
}),workspace_files):((cljs.core.sequential_QMARK_(workspace_files))?cljs.core.keep.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.core.normalize_file_entry,workspace_files):cljs.core.PersistentVector.EMPTY
)));
return cljs.core.vec(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168),entries));
});
bb_web_ds_tools.llm.core.truncate_content = (function bb_web_ds_tools$llm$core$truncate_content(content,max_chars){
var limit = ((((cljs.core.integer_QMARK_(max_chars)) && ((max_chars > (0)))))?max_chars:(1200));
var total = cljs.core.count((function (){var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());
if((total > limit)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.subs.cljs$core$IFn$_invoke$arity$3(content,(0),limit))+"\n... [truncated, showing "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(limit)+" of "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(total)+" chars]");
} else {
var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
}
});
/**
 * Formats executed tool results into a clean summary string for follow-up generation.
 */
bb_web_ds_tools.llm.core.format_tool_results_message = (function bb_web_ds_tools$llm$core$format_tool_results_message(results){
if(cljs.core.empty_QMARK_(results)){
return "";
} else {
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n\n",cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (idx,res){
var call_id = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"call-id","call-id",1043012968).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return (""+"call-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((idx + (1))));
}
}
})();
var tool = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"tool","tool",-1298696470).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"tool-name","tool-name",613742581).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "unknown";
}
}
})();
var err = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(res);
var ok_QMARK_ = ((cljs.core.contains_QMARK_(res,new cljs.core.Keyword(null,"ok?","ok?",447310304)))?cljs.core.boolean$(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(res)):((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(false,new cljs.core.Keyword(null,"valid?","valid?",-212412379).cljs$core$IFn$_invoke$arity$1(res))) && (((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(false,new cljs.core.Keyword(null,"success","success",1890645906).cljs$core$IFn$_invoke$arity$1(res))) && ((err == null))))));
var status = ((ok_QMARK_)?"OK":"ERROR");
var payload = ((ok_QMARK_)?(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"result","result",1415092211).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"output","output",-1105869043).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
return "Completed.";
}
}
}
})():(function (){var or__5162__auto__ = err;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "Execution failed.";
}
})());
var body = ((typeof payload === 'string')?payload:((cljs.core.map_QMARK_(payload))?bb_web_ds_tools.llm.core.generate_json(payload):((cljs.core.coll_QMARK_(payload))?cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([payload], 0)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(payload))
)));
var clipped = bb_web_ds_tools.llm.core.truncate_content(body,(2000));
return (""+"[Tool Result "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(call_id)+" | "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tool)+" | "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(status)+"]\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clipped));
}),results));
}
});
bb_web_ds_tools.llm.core.format_history_turn = (function bb_web_ds_tools$llm$core$format_history_turn(turn){
var role = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(turn);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(turn,"role");
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return new cljs.core.Keyword(null,"user","user",1532431356);
}
}
})();
var role_kw = (((role instanceof cljs.core.Keyword))?role:cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(clojure.string.lower_case((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(role)))));
var label = (function (){var G__62447 = role_kw;
var G__62447__$1 = (((G__62447 instanceof cljs.core.Keyword))?G__62447.fqn:null);
switch (G__62447__$1) {
case "model":
case "assistant":
return "Assistant";

break;
case "system":
return "System";

break;
case "tool":
return "Tool";

break;
default:
return "User";

}
})();
var content = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"content","content",15833224).cljs$core$IFn$_invoke$arity$1(turn);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"text","text",-1790561697).cljs$core$IFn$_invoke$arity$1(turn);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(turn,"content");
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
var or__5162__auto____$3 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(turn,"text");
if(cljs.core.truth_(or__5162__auto____$3)){
return or__5162__auto____$3;
} else {
return "";
}
}
}
}
})();
if(clojure.string.blank_QMARK_(content)){
return null;
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(label)+": "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(content));
}
});
/**
 * Builds a concise, Gemma 4-friendly prompt incorporating tool schemas,
 * preferred language guidance, active Workspace VFS context & truncated file
 * snippets, prior turns, and optional executed tool results.
 */
bb_web_ds_tools.llm.core.build_prompt = (function bb_web_ds_tools$llm$core$build_prompt(p__62448){
var map__62449 = p__62448;
var map__62449__$1 = cljs.core.__destructure_map(map__62449);
var user_query = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62449__$1,new cljs.core.Keyword(null,"user-query","user-query",828192213));
var preferred_lang = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62449__$1,new cljs.core.Keyword(null,"preferred-lang","preferred-lang",1285988782));
var workspace_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62449__$1,new cljs.core.Keyword(null,"workspace-id","workspace-id",-196897435));
var workspace_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62449__$1,new cljs.core.Keyword(null,"workspace-name","workspace-name",-1644178709));
var workspace_files = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62449__$1,new cljs.core.Keyword(null,"workspace-files","workspace-files",2129954136));
var history__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62449__$1,new cljs.core.Keyword(null,"history","history",-247395220));
var tool_results = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62449__$1,new cljs.core.Keyword(null,"tool-results","tool-results",-888507743));
var max_file_chars = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__62449__$1,new cljs.core.Keyword(null,"max-file-chars","max-file-chars",115534813),(1200));
var lang = bb_web_ds_tools.llm.core.normalize_lang(preferred_lang);
var files = bb_web_ds_tools.llm.core.normalize_workspace_files(workspace_files);
var ws_header = (cljs.core.truth_((function (){var and__5160__auto__ = workspace_name;
if(cljs.core.truth_(and__5160__auto__)){
return workspace_id;
} else {
return and__5160__auto__;
}
})())?(""+"Active Workspace: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(workspace_name)+" (id: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(workspace_id)+")"):(cljs.core.truth_(workspace_name)?(""+"Active Workspace: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(workspace_name)):(cljs.core.truth_(workspace_id)?(""+"Active Workspace ID: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(workspace_id)):"Active Workspace: Default"
)));
var lang_rule = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("clojure",lang))?"Prefer \"clojure\" (`lang`: \"clojure\") for `code_write` unless the user specifically asks for Python or R.":(""+"Prefer \""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(lang)+"\" (`lang`: \""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(lang)+"\") for `code_write` as requested (Clojure is otherwise the default)."));
var sys_block = clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, ["You are the bb-web-ds-tools data-science workbench assistant.","Follow these workbench rules:",(""+"1. "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(lang_rule)),"2. Store cleaned or derived tabular datasets via `vfs_write_data` (setting `load-dataset?`: true when appropriate).","3. Build dashboard charts via `plot_vega_lite` with a valid Vega-Lite v5 spec (`$schema`, `mark`, `encoding`, `data.values` or `data-path`) so plots render in Dashboard Plots and Portal.","4. Emit every tool invocation inside fenced ```tool_call\\n{\"tool\": \"...\", \"args\": {...}}\\n``` blocks.","",bb_web_ds_tools.llm.tools.render_tools_prompt.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"preferred-lang","preferred-lang",1285988782),lang], null))], null));
var files_text = ((cljs.core.seq(files))?clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n\n",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__62450){
var map__62451 = p__62450;
var map__62451__$1 = cljs.core.__destructure_map(map__62451);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62451__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62451__$1,new cljs.core.Keyword(null,"content","content",15833224));
var format = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62451__$1,new cljs.core.Keyword(null,"format","format",-1306924766));
return (""+"File: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(format)?(""+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(format)+")"):null))+"\n```\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.core.truncate_content(content,max_file_chars))+"\n```");
}),files)):"(no files attached in workspace)");
var hist_text = ((cljs.core.seq(history__$1))?clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n\n",cljs.core.keep.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.core.format_history_turn,history__$1)):null);
var res_text = ((cljs.core.seq(tool_results))?bb_web_ds_tools.llm.core.format_tool_results_message(tool_results):null);
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n\n",(function (){var G__62452 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [sys_block,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ws_header)+"\n\nWorkspace Files:\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(files_text))], null);
var G__62452__$1 = (((!(clojure.string.blank_QMARK_(hist_text))))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__62452,(""+"Conversation History:\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(hist_text))):G__62452);
var G__62452__$2 = (((!(clojure.string.blank_QMARK_(res_text))))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__62452__$1,(""+"Tool Execution Results:\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(res_text))):G__62452__$1);
var G__62452__$3 = (((!(clojure.string.blank_QMARK_(user_query))))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__62452__$2,(""+"User: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(user_query))):G__62452__$2);
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__62452__$3,"Assistant:");

})());
});
bb_web_ds_tools.llm.core.line_start_QMARK_ = (function bb_web_ds_tools$llm$core$line_start_QMARK_(s,idx){
return (((idx === (0))) || (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("\n",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(s,(idx - (1))))) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("\r",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(s,(idx - (1))))))));
});
/**
 * Finds the closing ``` fence for a code block starting at `content-start`.
 */
bb_web_ds_tools.llm.core.find_closing_fence = (function bb_web_ds_tools$llm$core$find_closing_fence(s,content_start,inline_rest){
while(true){
var temp__5823__auto__ = (((!(clojure.string.blank_QMARK_(inline_rest))))?clojure.string.index_of.cljs$core$IFn$_invoke$arity$3(s,"```",content_start):null);
if(cljs.core.truth_(temp__5823__auto__)){
var same_line_close = temp__5823__auto__;
var next_nl = (function (){var or__5162__auto__ = clojure.string.index_of.cljs$core$IFn$_invoke$arity$3(s,"\n",content_start);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.count(s);
}
})();
if((same_line_close < next_nl)){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"body-end","body-end",67906429),same_line_close,new cljs.core.Keyword(null,"block-end","block-end",745263901),(same_line_close + (3))], null);
} else {
var G__62644 = s;
var G__62645 = next_nl;
var G__62646 = null;
s = G__62644;
content_start = G__62645;
inline_rest = G__62646;
continue;
}
} else {
var n = cljs.core.count(s);
var pos = content_start;
while(true){
var temp__5823__auto____$1 = clojure.string.index_of.cljs$core$IFn$_invoke$arity$3(s,"```",pos);
if(cljs.core.truth_(temp__5823__auto____$1)){
var idx = temp__5823__auto____$1;
var line_begin = (function (){var i = idx;
while(true){
if((((i === (0))) || (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("\n",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(s,(i - (1))))) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("\r",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(s,(i - (1))))))))){
return i;
} else {
if(cljs.core.truth_((function (){var G__62464 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(s,(i - (1)));
var fexpr__62463 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [" ",null,"\t",null], null), null);
return (fexpr__62463.cljs$core$IFn$_invoke$arity$1 ? fexpr__62463.cljs$core$IFn$_invoke$arity$1(G__62464) : fexpr__62463.call(null,G__62464));
})())){
var G__62647 = (i - (1));
i = G__62647;
continue;
} else {
return (-1);
}
}
break;
}
})();
if((line_begin >= (0))){
var after = (idx + (3));
var eol = (function (){var or__5162__auto__ = clojure.string.index_of.cljs$core$IFn$_invoke$arity$3(s,"\n",after);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return n;
}
})();
var tail = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(s,after,eol);
if(clojure.string.blank_QMARK_(tail)){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"body-end","body-end",67906429),line_begin,new cljs.core.Keyword(null,"block-end","block-end",745263901),cljs.core.min.cljs$core$IFn$_invoke$arity$2(n,(((eol < n))?(eol + (1)):eol))], null);
} else {
var G__62648 = (idx + (3));
pos = G__62648;
continue;
}
} else {
var G__62649 = (idx + (3));
pos = G__62649;
continue;
}
} else {
var temp__5825__auto__ = clojure.string.index_of.cljs$core$IFn$_invoke$arity$3(s,"```",content_start);
if(cljs.core.truth_(temp__5825__auto__)){
var fallback = temp__5825__auto__;
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"body-end","body-end",67906429),fallback,new cljs.core.Keyword(null,"block-end","block-end",745263901),(fallback + (3))], null);
} else {
return null;
}
}
break;
}
}
break;
}
});
bb_web_ds_tools.llm.core.evaluate_tool_payload = (function bb_web_ds_tools$llm$core$evaluate_tool_payload(parsed,call_idx){
var tool_name = new cljs.core.Keyword(null,"tool","tool",-1298696470).cljs$core$IFn$_invoke$arity$1(parsed);
if((!(typeof tool_name === 'string'))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),"Tool call JSON object must include a string \"tool\" field."], null);
} else {
var raw_args = ((cljs.core.contains_QMARK_(parsed,new cljs.core.Keyword(null,"args","args",1315556576)))?new cljs.core.Keyword(null,"args","args",1315556576).cljs$core$IFn$_invoke$arity$1(parsed):cljs.core.PersistentArrayMap.EMPTY);
var validation = bb_web_ds_tools.llm.tools.validate_tool_call(tool_name,raw_args);
var call_id = (""+"call-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(call_idx));
if(cljs.core.truth_(new cljs.core.Keyword(null,"valid?","valid?",-212412379).cljs$core$IFn$_invoke$arity$1(validation))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"call","call",-519999866),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"tool","tool",-1298696470).cljs$core$IFn$_invoke$arity$1(validation)),new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"args","args",1315556576).cljs$core$IFn$_invoke$arity$1(validation),new cljs.core.Keyword(null,"valid?","valid?",-212412379),true,new cljs.core.Keyword(null,"error","error",-978969032),null], null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"call","call",-519999866),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),new cljs.core.Keyword(null,"tool-name","tool-name",613742581).cljs$core$IFn$_invoke$arity$1(validation),new cljs.core.Keyword(null,"args","args",1315556576),((cljs.core.map_QMARK_(raw_args))?bb_web_ds_tools.llm.tools.normalize_args(raw_args):raw_args),new cljs.core.Keyword(null,"valid?","valid?",-212412379),false,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(validation)], null)], null);
}
}
});
bb_web_ds_tools.llm.core.clean_assistant_text = (function bb_web_ds_tools$llm$core$clean_assistant_text(chunks){
return clojure.string.trim(clojure.string.replace(clojure.string.replace(cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,chunks),/\r\n/,"\n"),/\n{3,}/,"\n\n"));
});
/**
 * Parses fenced ```tool_call``` blocks (with clean fallback to ```json``` blocks
 * containing both "tool" and "args") from `raw-text`.
 * Returns `{:assistant-text ... :tool-calls [...] :parse-errors [...]}`.
 */
bb_web_ds_tools.llm.core.parse_response = (function bb_web_ds_tools$llm$core$parse_response(raw_text){
if((((!(typeof raw_text === 'string'))) || (clojure.string.blank_QMARK_(raw_text)))){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"assistant-text","assistant-text",-151196533),"",new cljs.core.Keyword(null,"tool-calls","tool-calls",-1569301404),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"parse-errors","parse-errors",1696049102),cljs.core.PersistentVector.EMPTY], null);
} else {
var n = cljs.core.count(raw_text);
var cursor = cljs.core.long$((0));
var prose_chunks = cljs.core.PersistentVector.EMPTY;
var tool_calls = cljs.core.PersistentVector.EMPTY;
var parse_errors = cljs.core.PersistentVector.EMPTY;
while(true){
if((cursor >= n)){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"assistant-text","assistant-text",-151196533),bb_web_ds_tools.llm.core.clean_assistant_text(prose_chunks),new cljs.core.Keyword(null,"tool-calls","tool-calls",-1569301404),tool_calls,new cljs.core.Keyword(null,"parse-errors","parse-errors",1696049102),parse_errors], null);
} else {
var temp__5823__auto__ = clojure.string.index_of.cljs$core$IFn$_invoke$arity$3(raw_text,"```",cursor);
if(cljs.core.truth_(temp__5823__auto__)){
var fence_start = temp__5823__auto__;
var fence_idx = cljs.core.long$(fence_start);
var next_nl = cljs.core.long$((function (){var or__5162__auto__ = clojure.string.index_of.cljs$core$IFn$_invoke$arity$3(raw_text,"\n",fence_idx);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return n;
}
})());
var header_raw = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,(fence_idx + (3)),next_nl);
var header = clojure.string.trim(clojure.string.replace(header_raw,/\r$/,""));
var parts = ((clojure.string.blank_QMARK_(header))?null:clojure.string.split.cljs$core$IFn$_invoke$arity$3(header,/\s+/,(2)));
var tag = (function (){var G__62480 = cljs.core.first(parts);
if((G__62480 == null)){
return null;
} else {
return clojure.string.lower_case(G__62480);
}
})();
var inline_rest = cljs.core.second(parts);
var content_from = (((!(clojure.string.blank_QMARK_(inline_rest))))?((fence_idx + (3)) + cljs.core.long$((function (){var or__5162__auto__ = clojure.string.index_of.cljs$core$IFn$_invoke$arity$2(header_raw,inline_rest);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})())):cljs.core.min.cljs$core$IFn$_invoke$arity$2(n,(next_nl + (1))));
var tool_fence_QMARK_ = cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["tool_call",null,"tool-call",null], null), null),tag);
var json_fence_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("json",tag);
var at_boundary_QMARK_ = ((bb_web_ds_tools.llm.core.line_start_QMARK_(raw_text,fence_idx)) || (tool_fence_QMARK_));
if((!(at_boundary_QMARK_))){
var G__62695 = (fence_idx + (3));
var G__62696 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,(fence_idx + (3))));
var G__62697 = tool_calls;
var G__62698 = parse_errors;
cursor = G__62695;
prose_chunks = G__62696;
tool_calls = G__62697;
parse_errors = G__62698;
continue;
} else {
var temp__5823__auto____$1 = bb_web_ds_tools.llm.core.find_closing_fence(raw_text,content_from,inline_rest);
if(cljs.core.truth_(temp__5823__auto____$1)){
var map__62481 = temp__5823__auto____$1;
var map__62481__$1 = cljs.core.__destructure_map(map__62481);
var body_end = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62481__$1,new cljs.core.Keyword(null,"body-end","body-end",67906429));
var block_end = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62481__$1,new cljs.core.Keyword(null,"block-end","block-end",745263901));
var body = clojure.string.trim(cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,content_from,body_end));
var next_cursor = cljs.core.long$(block_end);
if(tool_fence_QMARK_){
var parsed_res = bb_web_ds_tools.llm.core.parse_json_safe(body);
var temp__5823__auto____$2 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(parsed_res);
if(cljs.core.truth_(temp__5823__auto____$2)){
var err = temp__5823__auto____$2;
var G__62700 = next_cursor;
var G__62701 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,fence_idx));
var G__62702 = tool_calls;
var G__62703 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(parse_errors,(""+"Invalid JSON in tool_call block: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err)));
cursor = G__62700;
prose_chunks = G__62701;
tool_calls = G__62702;
parse_errors = G__62703;
continue;
} else {
var map__62482 = bb_web_ds_tools.llm.core.evaluate_tool_payload(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(parsed_res),(cljs.core.count(tool_calls) + (1)));
var map__62482__$1 = cljs.core.__destructure_map(map__62482);
var call = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62482__$1,new cljs.core.Keyword(null,"call","call",-519999866));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62482__$1,new cljs.core.Keyword(null,"error","error",-978969032));
if(cljs.core.truth_(error)){
var G__62705 = next_cursor;
var G__62706 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,fence_idx));
var G__62707 = tool_calls;
var G__62708 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(parse_errors,error);
cursor = G__62705;
prose_chunks = G__62706;
tool_calls = G__62707;
parse_errors = G__62708;
continue;
} else {
var G__62712 = next_cursor;
var G__62713 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,fence_idx));
var G__62714 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(tool_calls,call);
var G__62715 = parse_errors;
cursor = G__62712;
prose_chunks = G__62713;
tool_calls = G__62714;
parse_errors = G__62715;
continue;
}
}
} else {
if(json_fence_QMARK_){
var parsed_res = bb_web_ds_tools.llm.core.parse_json_safe(body);
var temp__5823__auto____$2 = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(parsed_res);
if(cljs.core.truth_(temp__5823__auto____$2)){
var parsed = temp__5823__auto____$2;
if(((cljs.core.map_QMARK_(parsed)) && (((typeof new cljs.core.Keyword(null,"tool","tool",-1298696470).cljs$core$IFn$_invoke$arity$1(parsed) === 'string') && (cljs.core.contains_QMARK_(parsed,new cljs.core.Keyword(null,"args","args",1315556576))))))){
var map__62483 = bb_web_ds_tools.llm.core.evaluate_tool_payload(parsed,(cljs.core.count(tool_calls) + (1)));
var map__62483__$1 = cljs.core.__destructure_map(map__62483);
var call = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62483__$1,new cljs.core.Keyword(null,"call","call",-519999866));
var G__62729 = next_cursor;
var G__62730 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,fence_idx));
var G__62731 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(tool_calls,call);
var G__62732 = parse_errors;
cursor = G__62729;
prose_chunks = G__62730;
tool_calls = G__62731;
parse_errors = G__62732;
continue;
} else {
var G__62733 = next_cursor;
var G__62734 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,next_cursor));
var G__62735 = tool_calls;
var G__62736 = parse_errors;
cursor = G__62733;
prose_chunks = G__62734;
tool_calls = G__62735;
parse_errors = G__62736;
continue;
}
} else {
if(cljs.core.truth_(cljs.core.re_find(/\"tool\"\s*:/,body))){
var G__62741 = next_cursor;
var G__62742 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,fence_idx));
var G__62743 = tool_calls;
var G__62744 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(parse_errors,(""+"Invalid JSON in json tool_call block: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(parsed_res))));
cursor = G__62741;
prose_chunks = G__62742;
tool_calls = G__62743;
parse_errors = G__62744;
continue;
} else {
var G__62745 = next_cursor;
var G__62746 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,next_cursor));
var G__62747 = tool_calls;
var G__62748 = parse_errors;
cursor = G__62745;
prose_chunks = G__62746;
tool_calls = G__62747;
parse_errors = G__62748;
continue;
}
}
} else {
var G__62749 = next_cursor;
var G__62750 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,next_cursor));
var G__62751 = tool_calls;
var G__62752 = parse_errors;
cursor = G__62749;
prose_chunks = G__62750;
tool_calls = G__62751;
parse_errors = G__62752;
continue;

}
}
} else {
if(tool_fence_QMARK_){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"assistant-text","assistant-text",-151196533),bb_web_ds_tools.llm.core.clean_assistant_text(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,fence_idx))),new cljs.core.Keyword(null,"tool-calls","tool-calls",-1569301404),tool_calls,new cljs.core.Keyword(null,"parse-errors","parse-errors",1696049102),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(parse_errors,"Unclosed tool_call block.")], null);
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"assistant-text","assistant-text",-151196533),bb_web_ds_tools.llm.core.clean_assistant_text(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$2(raw_text,cursor))),new cljs.core.Keyword(null,"tool-calls","tool-calls",-1569301404),tool_calls,new cljs.core.Keyword(null,"parse-errors","parse-errors",1696049102),parse_errors], null);
}
}
}
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"assistant-text","assistant-text",-151196533),bb_web_ds_tools.llm.core.clean_assistant_text(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$2(raw_text,cursor))),new cljs.core.Keyword(null,"tool-calls","tool-calls",-1569301404),tool_calls,new cljs.core.Keyword(null,"parse-errors","parse-errors",1696049102),parse_errors], null);
}
}
break;
}
}
});
bb_web_ds_tools.llm.core.sample_sales_rows = new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["region","North","quarter","Q1","revenue",(12400),"units",(42)], null),new cljs.core.PersistentArrayMap(null, 4, ["region","South","quarter","Q1","revenue",(9800),"units",(31)], null),new cljs.core.PersistentArrayMap(null, 4, ["region","West","quarter","Q1","revenue",(11600),"units",(39)], null),new cljs.core.PersistentArrayMap(null, 4, ["region","North","quarter","Q2","revenue",(15100),"units",(53)], null),new cljs.core.PersistentArrayMap(null, 4, ["region","South","quarter","Q2","revenue",(11200),"units",(38)], null),new cljs.core.PersistentArrayMap(null, 4, ["region","West","quarter","Q2","revenue",(13900),"units",(47)], null)], null);
bb_web_ds_tools.llm.core.coerce_scalar = (function bb_web_ds_tools$llm$core$coerce_scalar(s){
if((!(typeof s === 'string'))){
return s;
} else {
var trimmed = clojure.string.trim(s);
if(cljs.core.truth_(cljs.core.re_matches(/^-?\d+$/,trimmed))){
return parseInt(trimmed,(10));
} else {
if(cljs.core.truth_(cljs.core.re_matches(/^-?\d+\.\d+$/,trimmed))){
return parseFloat(trimmed);
} else {
return trimmed;

}
}
}
});
bb_web_ds_tools.llm.core.split_delimited_line = (function bb_web_ds_tools$llm$core$split_delimited_line(line,delim){
var n = cljs.core.count(line);
var i = (0);
var in_q_QMARK_ = false;
var cur = cljs.core.PersistentVector.EMPTY;
var acc = cljs.core.PersistentVector.EMPTY;
while(true){
if((i >= n)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cur));
} else {
var ch = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(line,i);
if(cljs.core.truth_((function (){var and__5160__auto__ = in_q_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ch,"\"");
} else {
return and__5160__auto__;
}
})())){
if(((((i + (1)) < n)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(line,(i + (1))),"\"")))){
var G__62772 = (i + (2));
var G__62773 = true;
var G__62774 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cur,"\"");
var G__62775 = acc;
i = G__62772;
in_q_QMARK_ = G__62773;
cur = G__62774;
acc = G__62775;
continue;
} else {
var G__62776 = (i + (1));
var G__62777 = false;
var G__62778 = cur;
var G__62779 = acc;
i = G__62776;
in_q_QMARK_ = G__62777;
cur = G__62778;
acc = G__62779;
continue;
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ch,"\"")){
var G__62783 = (i + (1));
var G__62784 = true;
var G__62785 = cur;
var G__62786 = acc;
i = G__62783;
in_q_QMARK_ = G__62784;
cur = G__62785;
acc = G__62786;
continue;
} else {
if(((cljs.core.not(in_q_QMARK_)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ch,delim)))){
var G__62787 = (i + (1));
var G__62788 = false;
var G__62789 = cljs.core.PersistentVector.EMPTY;
var G__62790 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cur));
i = G__62787;
in_q_QMARK_ = G__62788;
cur = G__62789;
acc = G__62790;
continue;
} else {
var G__62791 = (i + (1));
var G__62792 = in_q_QMARK_;
var G__62793 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cur,ch);
var G__62794 = acc;
i = G__62791;
in_q_QMARK_ = G__62792;
cur = G__62793;
acc = G__62794;
continue;

}
}
}
}
break;
}
});
bb_web_ds_tools.llm.core.parse_delimited_rows = (function bb_web_ds_tools$llm$core$parse_delimited_rows(text,delim){
var lines = cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(clojure.string.blank_QMARK_,clojure.string.split.cljs$core$IFn$_invoke$arity$2((function (){var or__5162__auto__ = text;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),/\r?\n/)));
if((cljs.core.count(lines) >= (2))){
var headers = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,cljs.core.str),bb_web_ds_tools.llm.core.split_delimited_line(cljs.core.first(lines),delim));
var rows = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (ln){
var cells = bb_web_ds_tools.llm.core.split_delimited_line(ln,delim);
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$1((function (idx,h){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [h,bb_web_ds_tools.llm.core.coerce_scalar(cljs.core.nth.cljs$core$IFn$_invoke$arity$3(cells,idx,""))], null);
})),headers);
}),cljs.core.take.cljs$core$IFn$_invoke$arity$2((50),cljs.core.rest(lines)));
if(((cljs.core.seq(headers)) && (cljs.core.seq(rows)))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"columns","columns",1998437288),headers,new cljs.core.Keyword(null,"rows","rows",850049680),rows], null);
} else {
return null;
}
} else {
return null;
}
});
bb_web_ds_tools.llm.core.columnar__GT_rows = (function bb_web_ds_tools$llm$core$columnar__GT_rows(col_map){
var cols = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.name,cljs.core.keys(col_map));
var vecs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.vec,cljs.core.vals(col_map));
var cnt = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core.max,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,vecs));
if(((cljs.core.seq(cols)) && ((cnt > (0))))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"columns","columns",1998437288),cols,new cljs.core.Keyword(null,"rows","rows",850049680),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$1((function (ci,c){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [c,bb_web_ds_tools.llm.core.coerce_scalar(cljs.core.nth.cljs$core$IFn$_invoke$arity$3(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(vecs,ci),i,null))], null);
})),cols);
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.min.cljs$core$IFn$_invoke$arity$2(cnt,(50))))], null);
} else {
return null;
}
});
bb_web_ds_tools.llm.core.stringify_row_keys = (function bb_web_ds_tools$llm$core$stringify_row_keys(row){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__62492){
var vec__62493 = p__62492;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62493,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62493,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(((k instanceof cljs.core.Keyword))?cljs.core.name(k):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k))),v], null);
})),row);
});
bb_web_ds_tools.llm.core.parse_tabular_file = (function bb_web_ds_tools$llm$core$parse_tabular_file(p__62496){
var map__62497 = p__62496;
var map__62497__$1 = cljs.core.__destructure_map(map__62497);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62497__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62497__$1,new cljs.core.Keyword(null,"content","content",15833224));
var format = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62497__$1,new cljs.core.Keyword(null,"format","format",-1306924766));
var lower_path = clojure.string.lower_case(path);
var fmt = (function (){var or__5162__auto__ = format;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
if(clojure.string.ends_with_QMARK_(lower_path,".csv")){
return "csv";
} else {
if(clojure.string.ends_with_QMARK_(lower_path,".tsv")){
return "tsv";
} else {
if(clojure.string.ends_with_QMARK_(lower_path,".json")){
return "json";
} else {
if(clojure.string.ends_with_QMARK_(lower_path,".edn")){
return "edn";
} else {
return null;

}
}
}
}
}
})();
var G__62498 = fmt;
switch (G__62498) {
case "csv":
return bb_web_ds_tools.llm.core.parse_delimited_rows(content,",");

break;
case "tsv":
return bb_web_ds_tools.llm.core.parse_delimited_rows(content,"\t");

break;
case "json":
var map__62499 = bb_web_ds_tools.llm.core.parse_json_safe(content);
var map__62499__$1 = cljs.core.__destructure_map(map__62499);
var ok = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62499__$1,new cljs.core.Keyword(null,"ok","ok",967785236));
if(((cljs.core.sequential_QMARK_(ok)) && (cljs.core.map_QMARK_(cljs.core.first(ok))))){
var rows = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.core.stringify_row_keys,cljs.core.take.cljs$core$IFn$_invoke$arity$2((50),ok));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"columns","columns",1998437288),cljs.core.vec(cljs.core.keys(cljs.core.first(rows))),new cljs.core.Keyword(null,"rows","rows",850049680),rows], null);
} else {
if(((cljs.core.map_QMARK_(ok)) && (cljs.core.every_QMARK_(cljs.core.sequential_QMARK_,cljs.core.vals(ok))))){
return bb_web_ds_tools.llm.core.columnar__GT_rows(ok);
} else {
return null;

}
}

break;
case "edn":
try{var data = clojure.edn.read_string.cljs$core$IFn$_invoke$arity$1(content);
if(((cljs.core.sequential_QMARK_(data)) && (cljs.core.map_QMARK_(cljs.core.first(data))))){
var rows = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.core.stringify_row_keys,cljs.core.take.cljs$core$IFn$_invoke$arity$2((50),data));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"columns","columns",1998437288),cljs.core.vec(cljs.core.keys(cljs.core.first(rows))),new cljs.core.Keyword(null,"rows","rows",850049680),rows], null);
} else {
if(((cljs.core.map_QMARK_(data)) && (cljs.core.every_QMARK_(cljs.core.sequential_QMARK_,cljs.core.vals(data))))){
return bb_web_ds_tools.llm.core.columnar__GT_rows(data);
} else {
return null;

}
}
}catch (e62500){var _ = e62500;
return null;
}
break;
default:
return null;

}
});
bb_web_ds_tools.llm.core.data_file_candidate_QMARK_ = (function bb_web_ds_tools$llm$core$data_file_candidate_QMARK_(p__62502){
var map__62503 = p__62502;
var map__62503__$1 = cljs.core.__destructure_map(map__62503);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62503__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var lp = clojure.string.lower_case(path);
return ((((clojure.string.ends_with_QMARK_(lp,".csv")) || (((clojure.string.ends_with_QMARK_(lp,".tsv")) || (((clojure.string.ends_with_QMARK_(lp,".json")) || (clojure.string.ends_with_QMARK_(lp,".edn")))))))) && ((((!(clojure.string.starts_with_QMARK_(lp,"/schemas/")))) && ((((!(clojure.string.starts_with_QMARK_(lp,"/queries/")))) && ((!(clojure.string.starts_with_QMARK_(lp,"/charts/")))))))));
});
bb_web_ds_tools.llm.core.pick_workspace_dataset = (function bb_web_ds_tools$llm$core$pick_workspace_dataset(query,workspace_files){
var files = bb_web_ds_tools.llm.core.normalize_workspace_files(workspace_files);
var q_lower = clojure.string.lower_case((function (){var or__5162__auto__ = query;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());
var candidates = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.core.data_file_candidate_QMARK_,files);
var ordered = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p__62504){
var map__62505 = p__62504;
var map__62505__$1 = cljs.core.__destructure_map(map__62505);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62505__$1,new cljs.core.Keyword(null,"path","path",-188191168));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(((((!(clojure.string.blank_QMARK_(q_lower)))) && (((clojure.string.includes_QMARK_(q_lower,clojure.string.lower_case(path))) || (clojure.string.includes_QMARK_(q_lower,clojure.string.lower_case(cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(path,/\//)))))))))?(0):(1)),((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(path,"/data/sales.csv"))?(0):(1)),path], null);
}),candidates);
var or__5162__auto__ = cljs.core.some((function (f){
var temp__5825__auto__ = bb_web_ds_tools.llm.core.parse_tabular_file(f);
if(cljs.core.truth_(temp__5825__auto__)){
var parsed = temp__5825__auto__;
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(parsed,new cljs.core.Keyword(null,"source-path","source-path",-1955873712),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(f));
} else {
return null;
}
}),ordered);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"source-path","source-path",-1955873712),null,new cljs.core.Keyword(null,"columns","columns",1998437288),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["region","quarter","revenue","units"], null),new cljs.core.Keyword(null,"rows","rows",850049680),bb_web_ds_tools.llm.core.sample_sales_rows], null);
}
});
bb_web_ds_tools.llm.core.numeric_column_QMARK_ = (function bb_web_ds_tools$llm$core$numeric_column_QMARK_(rows,col){
var vals = cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__62510_SHARP_){
return (((p1__62510_SHARP_ == null)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("",p1__62510_SHARP_)));
}),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__62509_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__62509_SHARP_,col);
}),rows));
return ((cljs.core.seq(vals)) && (cljs.core.every_QMARK_(cljs.core.number_QMARK_,vals)));
});
bb_web_ds_tools.llm.core.pick_chart_fields = (function bb_web_ds_tools$llm$core$pick_chart_fields(columns,rows){
var num_cols = cljs.core.filterv((function (p1__62512_SHARP_){
return bb_web_ds_tools.llm.core.numeric_column_QMARK_(rows,p1__62512_SHARP_);
}),columns);
var cat_cols = cljs.core.filterv((function (p1__62513_SHARP_){
return (!(bb_web_ds_tools.llm.core.numeric_column_QMARK_(rows,p1__62513_SHARP_)));
}),columns);
var preferred_y = cljs.core.some((function (p1__62514_SHARP_){
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([clojure.string.lower_case(p1__62514_SHARP_)]),new cljs.core.PersistentVector(null, 9, 5, cljs.core.PersistentVector.EMPTY_NODE, ["revenue","sales","amount","total","value","count","units","score","price"], null)))){
return p1__62514_SHARP_;
} else {
return null;
}
}),num_cols);
var y_field = (function (){var or__5162__auto__ = preferred_y;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.first(num_cols);
}
})();
var x_field = (function (){var or__5162__auto__ = cljs.core.first(cat_cols);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.first(columns);
}
})();
var color_col = cljs.core.second(cat_cols);
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"x-field","x-field",668701803),x_field,new cljs.core.Keyword(null,"y-field","y-field",-1847638006),y_field,new cljs.core.Keyword(null,"color-field","color-field",-1445350917),color_col,new cljs.core.Keyword(null,"rows","rows",850049680),(cljs.core.truth_(y_field)?rows:cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__62515_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__62515_SHARP_,"count",(1));
}),rows)),new cljs.core.Keyword(null,"y-label","y-label",414010672),(function (){var or__5162__auto__ = y_field;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "count";
}
})()], null);
});
bb_web_ds_tools.llm.core.aggregate_summary = (function bb_web_ds_tools$llm$core$aggregate_summary(rows,x_field,y_field){
var ordered_keys = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,r){
var k = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$3(r,x_field,"All")));
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([k]),acc))){
return acc;
} else {
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,k);
}
}),cljs.core.PersistentVector.EMPTY,rows);
var grouped = cljs.core.group_by((function (p1__62520_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$3(p1__62520_SHARP_,x_field,"All")));
}),rows);
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (k){
var grp = cljs.core.get.cljs$core$IFn$_invoke$arity$2(grouped,k);
var total = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__62523_SHARP_){
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$3(p1__62523_SHARP_,y_field,(0));
if(typeof v === 'number'){
return v;
} else {
return (0);
}
}),grp));
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"group","group",582596132),k,new cljs.core.Keyword(null,"total","total",1916810418),total,new cljs.core.Keyword(null,"count","count",2139924085),cljs.core.count(grp)], null);
}),ordered_keys);
});
bb_web_ds_tools.llm.core.csv_cell = (function bb_web_ds_tools$llm$core$csv_cell(v){
var s = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v));
if(((clojure.string.includes_QMARK_(s,",")) || (((clojure.string.includes_QMARK_(s,"\"")) || (clojure.string.includes_QMARK_(s,"\n")))))){
return (""+"\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace(s,"\"","\"\""))+"\"");
} else {
return s;
}
});
bb_web_ds_tools.llm.core.summary__GT_csv = (function bb_web_ds_tools$llm$core$summary__GT_csv(x_field,y_field,summary){
var y_col = (""+"total_"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace(clojure.string.lower_case(y_field),/[^a-z0-9]+/,"_")));
var header = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.core.csv_cell(x_field))+","+cljs.core.str.cljs$core$IFn$_invoke$arity$1(y_col)+",rows");
var lines = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__62528){
var map__62529 = p__62528;
var map__62529__$1 = cljs.core.__destructure_map(map__62529);
var group = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62529__$1,new cljs.core.Keyword(null,"group","group",582596132));
var total = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62529__$1,new cljs.core.Keyword(null,"total","total",1916810418));
var count = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62529__$1,new cljs.core.Keyword(null,"count","count",2139924085));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.core.csv_cell(group))+","+cljs.core.str.cljs$core$IFn$_invoke$arity$1(total)+","+cljs.core.str.cljs$core$IFn$_invoke$arity$1(count));
}),summary);
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",cljs.core.cons(header,lines));
});
bb_web_ds_tools.llm.core.derive_slug = (function bb_web_ds_tools$llm$core$derive_slug(source_path,x_field,y_field){
var base = (cljs.core.truth_(source_path)?clojure.string.replace(cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(source_path,/\//)),/\.[^.]+$/,""):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(y_field)+"_by_"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x_field)));
var cleaned = clojure.string.replace(clojure.string.replace(clojure.string.lower_case(base),/[^a-z0-9_-]+/,"_"),/^_+|_+$/,"");
if(clojure.string.blank_QMARK_(cleaned)){
return "metrics_analysis";
} else {
return cleaned;
}
});
bb_web_ds_tools.llm.core.format_clojure_code = (function bb_web_ds_tools$llm$core$format_clojure_code(source_path,x_field,y_field,chart_rows){
var sample = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2((12),chart_rows));
return (""+";; Demo analysis script"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(source_path)?(""+" for "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(source_path)):null))+"\n"+"(let [rows "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sample], 0)))+"\n"+"      grouped (reduce (fn [acc row]\n"+"                        (update acc (get row "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([x_field], 0)))+") (fnil + 0) (get row "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([y_field], 0)))+" 0)))\n"+"                      {}\n"+"                      rows)\n"+"      grand-total (reduce + 0 (vals grouped))]\n"+"  {:group-by "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([x_field], 0)))+"\n"+"   :metric "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([y_field], 0)))+"\n"+"   :totals grouped\n"+"   :grand-total grand-total\n"+"   :row-count (count rows)})\n");
});
bb_web_ds_tools.llm.core.format_python_code = (function bb_web_ds_tools$llm$core$format_python_code(source_path,x_field,y_field,chart_rows){
var json_rows = bb_web_ds_tools.llm.core.generate_json_compact(cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2((12),chart_rows)));
return (""+"# Demo Python analysis"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(source_path)?(""+" for "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(source_path)):null))+"\n"+"import json\n"+"import pandas as pd\n\n"+"rows = json.loads("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([json_rows], 0)))+")\n"+"df = pd.DataFrame(rows)\n"+"summary = df.groupby("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([x_field], 0)))+", as_index=False)["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([y_field], 0)))+"].sum()\n"+"print(summary.to_string(index=False))\n"+"summary\n");
});
bb_web_ds_tools.llm.core.format_r_code = (function bb_web_ds_tools$llm$core$format_r_code(source_path,x_field,y_field,summary){
var groups = clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__62543_SHARP_){
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"group","group",582596132).cljs$core$IFn$_invoke$arity$1(p1__62543_SHARP_)], 0));
}),summary));
var totals = clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"total","total",1916810418),summary));
return (""+"# Demo R analysis"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(source_path)?(""+" for "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(source_path)):null))+"\n"+"df <- data.frame(\n"+"  "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace(x_field,/[^a-zA-Z0-9_.]/,"_"))+" = c("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(groups)+"),\n"+"  "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace(y_field,/[^a-zA-Z0-9_.]/,"_"))+" = c("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(totals)+")\n"+")\n"+"print(df)\n"+"cat(\"Grand total:\", sum(df[[2]]), \"\\n\")\n");
});
bb_web_ds_tools.llm.core.format_tool_call_block = (function bb_web_ds_tools$llm$core$format_tool_call_block(tool_name,args){
return (""+"```tool_call\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.core.generate_json(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tool","tool",-1298696470),tool_name,new cljs.core.Keyword(null,"args","args",1315556576),args], null)))+"\n```");
});
/**
 * Deterministic offline/CI simulator that inspects uploaded CSV/JSON/EDN
 * workspace files (or falls back to sample sales metrics) and emits realistic
 * prose plus valid ```tool_call``` blocks for:
 * 1) `vfs_write_data` (summary CSV + Dataset registration)
 * 2) `code_write` in the requested `preferred-lang` (default "clojure")
 * 3) `plot_vega_lite` with a complete Vega-Lite v5 spec & inline values.
 */
bb_web_ds_tools.llm.core.simulate_response = (function bb_web_ds_tools$llm$core$simulate_response(p__62544){
var map__62545 = p__62544;
var map__62545__$1 = cljs.core.__destructure_map(map__62545);
var query = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62545__$1,new cljs.core.Keyword(null,"query","query",-1288509510));
var preferred_lang = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62545__$1,new cljs.core.Keyword(null,"preferred-lang","preferred-lang",1285988782));
var workspace_files = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62545__$1,new cljs.core.Keyword(null,"workspace-files","workspace-files",2129954136));
var lang = bb_web_ds_tools.llm.core.normalize_lang(preferred_lang);
var map__62546 = bb_web_ds_tools.llm.core.pick_workspace_dataset(query,workspace_files);
var map__62546__$1 = cljs.core.__destructure_map(map__62546);
var source_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62546__$1,new cljs.core.Keyword(null,"source-path","source-path",-1955873712));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62546__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62546__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var map__62547 = bb_web_ds_tools.llm.core.pick_chart_fields(columns,rows);
var map__62547__$1 = cljs.core.__destructure_map(map__62547);
var x_field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62547__$1,new cljs.core.Keyword(null,"x-field","x-field",668701803));
var y_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62547__$1,new cljs.core.Keyword(null,"y-label","y-label",414010672));
var color_field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62547__$1,new cljs.core.Keyword(null,"color-field","color-field",-1445350917));
var rows__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62547__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var summary = bb_web_ds_tools.llm.core.aggregate_summary(rows__$1,x_field,y_label);
var slug = bb_web_ds_tools.llm.core.derive_slug(source_path,x_field,y_label);
var data_path = (""+"/data/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(slug)+"_summary.csv");
var code_path = bb_web_ds_tools.llm.tools.recommended_path_for_lang(lang,slug);
var chart_path = (""+"/charts/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(slug)+"_chart.json");
var csv_out = bb_web_ds_tools.llm.core.summary__GT_csv(x_field,y_label,summary);
var ds_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.capitalize(clojure.string.replace(slug,/[_-]+/," ")))+" Summary");
var chart_title = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.capitalize(y_label))+" by "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.capitalize(x_field)));
var q_lower = clojure.string.lower_case((function (){var or__5162__auto__ = query;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());
var line_QMARK_ = cljs.core.boolean$((function (){var or__5162__auto__ = cljs.core.re_find(/\b(line|trend|over time|timeseries|timeline)\b/,q_lower);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.re_find(/(date|month|quarter|year|week|day)/,clojure.string.lower_case(x_field));
}
})());
var vega_spec = new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"$schema","$schema",1635092088),"https://vega.github.io/schema/vega-lite/v5.json",new cljs.core.Keyword(null,"title","title",636505583),chart_title,new cljs.core.Keyword(null,"width","width",-384071477),"container",new cljs.core.Keyword(null,"height","height",1025178622),(300),new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"values","values",372645556),cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2((50),rows__$1))], null),new cljs.core.Keyword(null,"mark","mark",-373816345),((line_QMARK_)?new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"line",new cljs.core.Keyword(null,"point","point",1813198264),true,new cljs.core.Keyword(null,"tooltip","tooltip",-1809677058),true], null):new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"bar",new cljs.core.Keyword(null,"tooltip","tooltip",-1809677058),true,new cljs.core.Keyword(null,"cornerRadiusTopLeft","cornerRadiusTopLeft",-1216951048),(4),new cljs.core.Keyword(null,"cornerRadiusTopRight","cornerRadiusTopRight",-2094306983),(4)], null)),new cljs.core.Keyword(null,"encoding","encoding",1728578272),(function (){var G__62550 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"field","field",-1302436500),x_field,new cljs.core.Keyword(null,"type","type",1174270348),"nominal",new cljs.core.Keyword(null,"axis","axis",-1215390822),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"labelAngle","labelAngle",-15299184),(0)], null),new cljs.core.Keyword(null,"title","title",636505583),clojure.string.capitalize(x_field)], null),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"field","field",-1302436500),y_label,new cljs.core.Keyword(null,"type","type",1174270348),"quantitative",new cljs.core.Keyword(null,"aggregate","aggregate",1511468442),"sum",new cljs.core.Keyword(null,"title","title",636505583),clojure.string.capitalize(y_label)], null)], null);
if(cljs.core.truth_(color_field)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__62550,new cljs.core.Keyword(null,"color","color",1011675173),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"field","field",-1302436500),color_field,new cljs.core.Keyword(null,"type","type",1174270348),"nominal"], null));
} else {
return G__62550;
}
})()], null);
var code_body = (function (){var G__62551 = lang;
switch (G__62551) {
case "python":
return bb_web_ds_tools.llm.core.format_python_code(source_path,x_field,y_label,rows__$1);

break;
case "r":
return bb_web_ds_tools.llm.core.format_r_code(source_path,x_field,y_label,summary);

break;
default:
return bb_web_ds_tools.llm.core.format_clojure_code(source_path,x_field,y_label,rows__$1);

}
})();
var prose_intro = (cljs.core.truth_(source_path)?(""+"Inspected `"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(source_path)+"` ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(rows__$1))+" rows, columns: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",columns))+"). "):(""+"No tabular workspace file was found, so I used the built-in sample sales dataset ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(rows__$1))+" rows). "));
var prose = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(prose_intro)+"I saved the aggregated summary to `"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(data_path)+"`, wrote a `"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(lang)+"` analysis script at `"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(code_path)+"`, and built a Vega-Lite v5 `"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((line_QMARK_)?"line":"bar"))+"` chart (`"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(chart_title)+"`) for Dashboard Plots & Portal.");
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n\n",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [prose,bb_web_ds_tools.llm.core.format_tool_call_block("vfs_write_data",new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"path","path",-188191168),data_path,new cljs.core.Keyword(null,"format","format",-1306924766),"csv",new cljs.core.Keyword(null,"content","content",15833224),csv_out,new cljs.core.Keyword(null,"dataset-name","dataset-name",1000135725),ds_name,new cljs.core.Keyword(null,"load-dataset?","load-dataset?",217196540),true], null)),bb_web_ds_tools.llm.core.format_tool_call_block("code_write",new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"lang","lang",-1819677104),lang,new cljs.core.Keyword(null,"path","path",-188191168),code_path,new cljs.core.Keyword(null,"code","code",1586293142),code_body,new cljs.core.Keyword(null,"open-tab?","open-tab?",1808006613),true], null)),bb_web_ds_tools.llm.core.format_tool_call_block("plot_vega_lite",new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"title","title",636505583),chart_title,new cljs.core.Keyword(null,"path","path",-188191168),chart_path,new cljs.core.Keyword(null,"data-path","data-path",674802181),data_path,new cljs.core.Keyword(null,"send-to-portal?","send-to-portal?",-201447828),true,new cljs.core.Keyword(null,"spec","spec",347520401),vega_spec], null))], null));
});

//# sourceMappingURL=bb_web_ds_tools.llm.core.js.map
