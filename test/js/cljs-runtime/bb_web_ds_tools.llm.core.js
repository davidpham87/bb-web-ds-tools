import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.llm.simulator.js";
import "./bb_web_ds_tools.llm.tools.js";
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
}catch (e40786){var e = e40786;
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
var s = (function (){var G__40787 = (((lang instanceof cljs.core.Keyword))?cljs.core.name(lang):((typeof lang === 'string')?lang:null
));
var G__40787__$1 = (((G__40787 == null))?null:clojure.string.trim(G__40787));
if((G__40787__$1 == null)){
return null;
} else {
return clojure.string.lower_case(G__40787__$1);
}
})();
if(cljs.core.truth_((function (){var fexpr__40788 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, ["clojure",null,"r",null,"python",null], null), null);
return (fexpr__40788.cljs$core$IFn$_invoke$arity$1 ? fexpr__40788.cljs$core$IFn$_invoke$arity$1(s) : fexpr__40788.call(null,s));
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
var fmt = (function (){var G__40789 = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","format","file/format",-1320554930).cljs$core$IFn$_invoke$arity$1(entry);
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
var G__40789__$1 = (((G__40789 == null))?null:cljs.core.name(G__40789));
if((G__40789__$1 == null)){
return null;
} else {
return clojure.string.lower_case(G__40789__$1);
}
})();
var updated = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","updated-at","file/updated-at",-1597851268).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"updated-at","updated-at",-1592622336).cljs$core$IFn$_invoke$arity$1(entry);
}
})();
var rev = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","rev","file/rev",20037202).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"rev","rev",12702670).cljs$core$IFn$_invoke$arity$1(entry);
}
})();
if(((typeof path === 'string') && ((!(clojure.string.blank_QMARK_(path)))))){
var G__40790 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("file","path","file/path",-191335748),path,new cljs.core.Keyword("file","content","file/content",12680964),((typeof content === 'string')?content:cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([content], 0)))], null);
var G__40790__$1 = (cljs.core.truth_(fmt)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__40790,new cljs.core.Keyword("file","format","file/format",-1320554930),fmt):G__40790);
var G__40790__$2 = (((!((updated == null))))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__40790__$1,new cljs.core.Keyword("file","updated-at","file/updated-at",-1597851268),updated):G__40790__$1);
if((!((rev == null)))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__40790__$2,new cljs.core.Keyword("file","rev","file/rev",20037202),rev);
} else {
return G__40790__$2;
}
} else {
return null;
}
} else {
return null;
}
});
bb_web_ds_tools.llm.core.normalize_workspace_files = (function bb_web_ds_tools$llm$core$normalize_workspace_files(workspace_files){
var entries = (((workspace_files == null))?cljs.core.PersistentVector.EMPTY:((cljs.core.map_QMARK_(workspace_files))?cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (p__40795){
var vec__40796 = p__40795;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__40796,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__40796,(1),null);
if(cljs.core.map_QMARK_(v)){
return bb_web_ds_tools.llm.core.normalize_file_entry((cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(v);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(v);
}
})())?v:cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(v,new cljs.core.Keyword("file","path","file/path",-191335748),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)))));
} else {
if(typeof v === 'string'){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("file","path","file/path",-191335748),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)),new cljs.core.Keyword("file","content","file/content",12680964),v], null);
} else {
return null;

}
}
}),workspace_files):((cljs.core.sequential_QMARK_(workspace_files))?cljs.core.keep.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.core.normalize_file_entry,workspace_files):cljs.core.PersistentVector.EMPTY
)));
return cljs.core.vec(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("file","path","file/path",-191335748),entries));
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
var label = (function (){var G__40820 = role_kw;
var G__40820__$1 = (((G__40820 instanceof cljs.core.Keyword))?G__40820.fqn:null);
switch (G__40820__$1) {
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
bb_web_ds_tools.llm.core.build_prompt = (function bb_web_ds_tools$llm$core$build_prompt(p__40831){
var map__40833 = p__40831;
var map__40833__$1 = cljs.core.__destructure_map(map__40833);
var user_query = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40833__$1,new cljs.core.Keyword(null,"user-query","user-query",828192213));
var preferred_lang = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40833__$1,new cljs.core.Keyword(null,"preferred-lang","preferred-lang",1285988782));
var workspace_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40833__$1,new cljs.core.Keyword(null,"workspace-id","workspace-id",-196897435));
var workspace_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40833__$1,new cljs.core.Keyword(null,"workspace-name","workspace-name",-1644178709));
var workspace_files = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40833__$1,new cljs.core.Keyword(null,"workspace-files","workspace-files",2129954136));
var history__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40833__$1,new cljs.core.Keyword(null,"history","history",-247395220));
var tool_results = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40833__$1,new cljs.core.Keyword(null,"tool-results","tool-results",-888507743));
var max_file_chars = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__40833__$1,new cljs.core.Keyword(null,"max-file-chars","max-file-chars",115534813),(1200));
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
var files_text = ((cljs.core.seq(files))?clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n\n",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__40851){
var map__40852 = p__40851;
var map__40852__$1 = cljs.core.__destructure_map(map__40852);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40852__$1,new cljs.core.Keyword("file","path","file/path",-191335748));
var content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40852__$1,new cljs.core.Keyword("file","content","file/content",12680964));
var format = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40852__$1,new cljs.core.Keyword("file","format","file/format",-1320554930));
return (""+"File: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(format)?(""+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(format)+")"):null))+"\n```\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.core.truncate_content(content,max_file_chars))+"\n```");
}),files)):"(no files attached in workspace)");
var hist_text = ((cljs.core.seq(history__$1))?clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n\n",cljs.core.keep.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.core.format_history_turn,history__$1)):null);
var res_text = ((cljs.core.seq(tool_results))?bb_web_ds_tools.llm.core.format_tool_results_message(tool_results):null);
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n\n",(function (){var G__40860 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [sys_block,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ws_header)+"\n\nWorkspace Files:\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(files_text))], null);
var G__40860__$1 = (((!(clojure.string.blank_QMARK_(hist_text))))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__40860,(""+"Conversation History:\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(hist_text))):G__40860);
var G__40860__$2 = (((!(clojure.string.blank_QMARK_(res_text))))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__40860__$1,(""+"Tool Execution Results:\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(res_text))):G__40860__$1);
var G__40860__$3 = (((!(clojure.string.blank_QMARK_(user_query))))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__40860__$2,(""+"User: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(user_query))):G__40860__$2);
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__40860__$3,"Assistant:");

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
var G__40950 = s;
var G__40951 = next_nl;
var G__40952 = null;
s = G__40950;
content_start = G__40951;
inline_rest = G__40952;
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
if(cljs.core.truth_((function (){var G__40894 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(s,(i - (1)));
var fexpr__40893 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [" ",null,"\t",null], null), null);
return (fexpr__40893.cljs$core$IFn$_invoke$arity$1 ? fexpr__40893.cljs$core$IFn$_invoke$arity$1(G__40894) : fexpr__40893.call(null,G__40894));
})())){
var G__40953 = (i - (1));
i = G__40953;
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
var G__40954 = (idx + (3));
pos = G__40954;
continue;
}
} else {
var G__40955 = (idx + (3));
pos = G__40955;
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
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"call","call",-519999866),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"tool","tool",-1298696470).cljs$core$IFn$_invoke$arity$1(validation)),new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"args","args",1315556576).cljs$core$IFn$_invoke$arity$1(validation),new cljs.core.Keyword(null,"valid?","valid?",-212412379),true], null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"call","call",-519999866),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),call_id,new cljs.core.Keyword(null,"tool","tool",-1298696470),new cljs.core.Keyword(null,"tool-name","tool-name",613742581).cljs$core$IFn$_invoke$arity$1(validation),new cljs.core.Keyword(null,"args","args",1315556576),((cljs.core.map_QMARK_(raw_args))?bb_web_ds_tools.llm.tools.normalize_args.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"schema","schema",-1582001791).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.tools.get_tool(tool_name)),raw_args):raw_args),new cljs.core.Keyword(null,"valid?","valid?",-212412379),false,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(validation)], null)], null);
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
var tag = (function (){var G__40917 = cljs.core.first(parts);
if((G__40917 == null)){
return null;
} else {
return clojure.string.lower_case(G__40917);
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
var G__40964 = (fence_idx + (3));
var G__40965 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,(fence_idx + (3))));
var G__40966 = tool_calls;
var G__40967 = parse_errors;
cursor = G__40964;
prose_chunks = G__40965;
tool_calls = G__40966;
parse_errors = G__40967;
continue;
} else {
var temp__5823__auto____$1 = bb_web_ds_tools.llm.core.find_closing_fence(raw_text,content_from,inline_rest);
if(cljs.core.truth_(temp__5823__auto____$1)){
var map__40918 = temp__5823__auto____$1;
var map__40918__$1 = cljs.core.__destructure_map(map__40918);
var body_end = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40918__$1,new cljs.core.Keyword(null,"body-end","body-end",67906429));
var block_end = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40918__$1,new cljs.core.Keyword(null,"block-end","block-end",745263901));
var body = clojure.string.trim(cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,content_from,body_end));
var next_cursor = cljs.core.long$(block_end);
if(tool_fence_QMARK_){
var parsed_res = bb_web_ds_tools.llm.core.parse_json_safe(body);
var temp__5823__auto____$2 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(parsed_res);
if(cljs.core.truth_(temp__5823__auto____$2)){
var err = temp__5823__auto____$2;
var G__40968 = next_cursor;
var G__40969 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,fence_idx));
var G__40970 = tool_calls;
var G__40971 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(parse_errors,(""+"Invalid JSON in tool_call block: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err)));
cursor = G__40968;
prose_chunks = G__40969;
tool_calls = G__40970;
parse_errors = G__40971;
continue;
} else {
var map__40919 = bb_web_ds_tools.llm.core.evaluate_tool_payload(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(parsed_res),(cljs.core.count(tool_calls) + (1)));
var map__40919__$1 = cljs.core.__destructure_map(map__40919);
var call = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40919__$1,new cljs.core.Keyword(null,"call","call",-519999866));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40919__$1,new cljs.core.Keyword(null,"error","error",-978969032));
if(cljs.core.truth_(error)){
var G__40972 = next_cursor;
var G__40973 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,fence_idx));
var G__40974 = tool_calls;
var G__40975 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(parse_errors,error);
cursor = G__40972;
prose_chunks = G__40973;
tool_calls = G__40974;
parse_errors = G__40975;
continue;
} else {
var G__40976 = next_cursor;
var G__40977 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,fence_idx));
var G__40978 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(tool_calls,call);
var G__40979 = parse_errors;
cursor = G__40976;
prose_chunks = G__40977;
tool_calls = G__40978;
parse_errors = G__40979;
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
var map__40924 = bb_web_ds_tools.llm.core.evaluate_tool_payload(parsed,(cljs.core.count(tool_calls) + (1)));
var map__40924__$1 = cljs.core.__destructure_map(map__40924);
var call = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40924__$1,new cljs.core.Keyword(null,"call","call",-519999866));
var G__40980 = next_cursor;
var G__40981 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,fence_idx));
var G__40982 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(tool_calls,call);
var G__40983 = parse_errors;
cursor = G__40980;
prose_chunks = G__40981;
tool_calls = G__40982;
parse_errors = G__40983;
continue;
} else {
var G__40984 = next_cursor;
var G__40985 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,next_cursor));
var G__40986 = tool_calls;
var G__40987 = parse_errors;
cursor = G__40984;
prose_chunks = G__40985;
tool_calls = G__40986;
parse_errors = G__40987;
continue;
}
} else {
if(cljs.core.truth_(cljs.core.re_find(/\"tool\"\s*:/,body))){
var G__40988 = next_cursor;
var G__40989 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,fence_idx));
var G__40990 = tool_calls;
var G__40991 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(parse_errors,(""+"Invalid JSON in json tool_call block: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(parsed_res))));
cursor = G__40988;
prose_chunks = G__40989;
tool_calls = G__40990;
parse_errors = G__40991;
continue;
} else {
var G__40992 = next_cursor;
var G__40993 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,next_cursor));
var G__40994 = tool_calls;
var G__40995 = parse_errors;
cursor = G__40992;
prose_chunks = G__40993;
tool_calls = G__40994;
parse_errors = G__40995;
continue;
}
}
} else {
var G__40996 = next_cursor;
var G__40997 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prose_chunks,cljs.core.subs.cljs$core$IFn$_invoke$arity$3(raw_text,cursor,next_cursor));
var G__40998 = tool_calls;
var G__40999 = parse_errors;
cursor = G__40996;
prose_chunks = G__40997;
tool_calls = G__40998;
parse_errors = G__40999;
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
/**
 * Deterministic offline/CI simulator; delegates to `bb-web-ds-tools.llm.simulator/simulate-response`.
 */
bb_web_ds_tools.llm.core.simulate_response = (function bb_web_ds_tools$llm$core$simulate_response(opts){
return bb_web_ds_tools.llm.simulator.simulate_response(opts);
});

//# sourceMappingURL=bb_web_ds_tools.llm.core.js.map
