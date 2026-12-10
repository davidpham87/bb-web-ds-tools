var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./re_frame.events.js");
require("./re_frame.interop.js");
require("./re_frame.loggers.js");
require("./re_frame.trace.js");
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

$CLJS.SHADOW_ENV.setLoaded("re_frame.router.js");

goog.provide('re_frame.router');
re_frame.router.later_fns = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"flush-dom","flush-dom",-933676816),(function (f){
var G__24394 = (function (){
return (re_frame.interop.next_tick.cljs$core$IFn$_invoke$arity$1 ? re_frame.interop.next_tick.cljs$core$IFn$_invoke$arity$1(f) : re_frame.interop.next_tick.call(null,f));
});
return (re_frame.interop.after_render.cljs$core$IFn$_invoke$arity$1 ? re_frame.interop.after_render.cljs$core$IFn$_invoke$arity$1(G__24394) : re_frame.interop.after_render.call(null,G__24394));
}),new cljs.core.Keyword(null,"yield","yield",177875009),re_frame.interop.next_tick], null);

/**
 * @interface
 */
re_frame.router.IEventQueue = function(){};

var re_frame$router$IEventQueue$push$dyn_24638 = (function (this$,event){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (re_frame.router.push[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(this$,event) : m__5520__auto__.call(null,this$,event));
} else {
var m__5518__auto__ = (re_frame.router.push["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(this$,event) : m__5518__auto__.call(null,this$,event));
} else {
throw cljs.core.missing_protocol("IEventQueue.push",this$);
}
}
});
re_frame.router.push = (function re_frame$router$push(this$,event){
if((((!((this$ == null)))) && ((!((this$.re_frame$router$IEventQueue$push$arity$2 == null)))))){
return this$.re_frame$router$IEventQueue$push$arity$2(this$,event);
} else {
return re_frame$router$IEventQueue$push$dyn_24638(this$,event);
}
});

var re_frame$router$IEventQueue$add_post_event_callback$dyn_24639 = (function (this$,id,callback_fn){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (re_frame.router.add_post_event_callback[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(this$,id,callback_fn) : m__5520__auto__.call(null,this$,id,callback_fn));
} else {
var m__5518__auto__ = (re_frame.router.add_post_event_callback["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(this$,id,callback_fn) : m__5518__auto__.call(null,this$,id,callback_fn));
} else {
throw cljs.core.missing_protocol("IEventQueue.add-post-event-callback",this$);
}
}
});
re_frame.router.add_post_event_callback = (function re_frame$router$add_post_event_callback(this$,id,callback_fn){
if((((!((this$ == null)))) && ((!((this$.re_frame$router$IEventQueue$add_post_event_callback$arity$3 == null)))))){
return this$.re_frame$router$IEventQueue$add_post_event_callback$arity$3(this$,id,callback_fn);
} else {
return re_frame$router$IEventQueue$add_post_event_callback$dyn_24639(this$,id,callback_fn);
}
});

var re_frame$router$IEventQueue$remove_post_event_callback$dyn_24640 = (function (this$,id){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (re_frame.router.remove_post_event_callback[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(this$,id) : m__5520__auto__.call(null,this$,id));
} else {
var m__5518__auto__ = (re_frame.router.remove_post_event_callback["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(this$,id) : m__5518__auto__.call(null,this$,id));
} else {
throw cljs.core.missing_protocol("IEventQueue.remove-post-event-callback",this$);
}
}
});
re_frame.router.remove_post_event_callback = (function re_frame$router$remove_post_event_callback(this$,id){
if((((!((this$ == null)))) && ((!((this$.re_frame$router$IEventQueue$remove_post_event_callback$arity$2 == null)))))){
return this$.re_frame$router$IEventQueue$remove_post_event_callback$arity$2(this$,id);
} else {
return re_frame$router$IEventQueue$remove_post_event_callback$dyn_24640(this$,id);
}
});

var re_frame$router$IEventQueue$purge$dyn_24642 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (re_frame.router.purge[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (re_frame.router.purge["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IEventQueue.purge",this$);
}
}
});
re_frame.router.purge = (function re_frame$router$purge(this$){
if((((!((this$ == null)))) && ((!((this$.re_frame$router$IEventQueue$purge$arity$1 == null)))))){
return this$.re_frame$router$IEventQueue$purge$arity$1(this$);
} else {
return re_frame$router$IEventQueue$purge$dyn_24642(this$);
}
});

var re_frame$router$IEventQueue$_fsm_trigger$dyn_24644 = (function (this$,trigger,arg){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (re_frame.router._fsm_trigger[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(this$,trigger,arg) : m__5520__auto__.call(null,this$,trigger,arg));
} else {
var m__5518__auto__ = (re_frame.router._fsm_trigger["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(this$,trigger,arg) : m__5518__auto__.call(null,this$,trigger,arg));
} else {
throw cljs.core.missing_protocol("IEventQueue.-fsm-trigger",this$);
}
}
});
re_frame.router._fsm_trigger = (function re_frame$router$_fsm_trigger(this$,trigger,arg){
if((((!((this$ == null)))) && ((!((this$.re_frame$router$IEventQueue$_fsm_trigger$arity$3 == null)))))){
return this$.re_frame$router$IEventQueue$_fsm_trigger$arity$3(this$,trigger,arg);
} else {
return re_frame$router$IEventQueue$_fsm_trigger$dyn_24644(this$,trigger,arg);
}
});

var re_frame$router$IEventQueue$_add_event$dyn_24646 = (function (this$,event){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (re_frame.router._add_event[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(this$,event) : m__5520__auto__.call(null,this$,event));
} else {
var m__5518__auto__ = (re_frame.router._add_event["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(this$,event) : m__5518__auto__.call(null,this$,event));
} else {
throw cljs.core.missing_protocol("IEventQueue.-add-event",this$);
}
}
});
re_frame.router._add_event = (function re_frame$router$_add_event(this$,event){
if((((!((this$ == null)))) && ((!((this$.re_frame$router$IEventQueue$_add_event$arity$2 == null)))))){
return this$.re_frame$router$IEventQueue$_add_event$arity$2(this$,event);
} else {
return re_frame$router$IEventQueue$_add_event$dyn_24646(this$,event);
}
});

var re_frame$router$IEventQueue$_process_1st_event_in_queue$dyn_24647 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (re_frame.router._process_1st_event_in_queue[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (re_frame.router._process_1st_event_in_queue["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IEventQueue.-process-1st-event-in-queue",this$);
}
}
});
re_frame.router._process_1st_event_in_queue = (function re_frame$router$_process_1st_event_in_queue(this$){
if((((!((this$ == null)))) && ((!((this$.re_frame$router$IEventQueue$_process_1st_event_in_queue$arity$1 == null)))))){
return this$.re_frame$router$IEventQueue$_process_1st_event_in_queue$arity$1(this$);
} else {
return re_frame$router$IEventQueue$_process_1st_event_in_queue$dyn_24647(this$);
}
});

var re_frame$router$IEventQueue$_run_next_tick$dyn_24648 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (re_frame.router._run_next_tick[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (re_frame.router._run_next_tick["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IEventQueue.-run-next-tick",this$);
}
}
});
re_frame.router._run_next_tick = (function re_frame$router$_run_next_tick(this$){
if((((!((this$ == null)))) && ((!((this$.re_frame$router$IEventQueue$_run_next_tick$arity$1 == null)))))){
return this$.re_frame$router$IEventQueue$_run_next_tick$arity$1(this$);
} else {
return re_frame$router$IEventQueue$_run_next_tick$dyn_24648(this$);
}
});

var re_frame$router$IEventQueue$_run_queue$dyn_24649 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (re_frame.router._run_queue[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (re_frame.router._run_queue["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IEventQueue.-run-queue",this$);
}
}
});
re_frame.router._run_queue = (function re_frame$router$_run_queue(this$){
if((((!((this$ == null)))) && ((!((this$.re_frame$router$IEventQueue$_run_queue$arity$1 == null)))))){
return this$.re_frame$router$IEventQueue$_run_queue$arity$1(this$);
} else {
return re_frame$router$IEventQueue$_run_queue$dyn_24649(this$);
}
});

var re_frame$router$IEventQueue$_exception$dyn_24650 = (function (this$,ex){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (re_frame.router._exception[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(this$,ex) : m__5520__auto__.call(null,this$,ex));
} else {
var m__5518__auto__ = (re_frame.router._exception["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(this$,ex) : m__5518__auto__.call(null,this$,ex));
} else {
throw cljs.core.missing_protocol("IEventQueue.-exception",this$);
}
}
});
re_frame.router._exception = (function re_frame$router$_exception(this$,ex){
if((((!((this$ == null)))) && ((!((this$.re_frame$router$IEventQueue$_exception$arity$2 == null)))))){
return this$.re_frame$router$IEventQueue$_exception$arity$2(this$,ex);
} else {
return re_frame$router$IEventQueue$_exception$dyn_24650(this$,ex);
}
});

var re_frame$router$IEventQueue$_pause$dyn_24653 = (function (this$,later_fn){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (re_frame.router._pause[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(this$,later_fn) : m__5520__auto__.call(null,this$,later_fn));
} else {
var m__5518__auto__ = (re_frame.router._pause["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(this$,later_fn) : m__5518__auto__.call(null,this$,later_fn));
} else {
throw cljs.core.missing_protocol("IEventQueue.-pause",this$);
}
}
});
re_frame.router._pause = (function re_frame$router$_pause(this$,later_fn){
if((((!((this$ == null)))) && ((!((this$.re_frame$router$IEventQueue$_pause$arity$2 == null)))))){
return this$.re_frame$router$IEventQueue$_pause$arity$2(this$,later_fn);
} else {
return re_frame$router$IEventQueue$_pause$dyn_24653(this$,later_fn);
}
});

var re_frame$router$IEventQueue$_resume$dyn_24656 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (re_frame.router._resume[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (re_frame.router._resume["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IEventQueue.-resume",this$);
}
}
});
re_frame.router._resume = (function re_frame$router$_resume(this$){
if((((!((this$ == null)))) && ((!((this$.re_frame$router$IEventQueue$_resume$arity$1 == null)))))){
return this$.re_frame$router$IEventQueue$_resume$arity$1(this$);
} else {
return re_frame$router$IEventQueue$_resume$dyn_24656(this$);
}
});

var re_frame$router$IEventQueue$_call_post_event_callbacks$dyn_24657 = (function (this$,event){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (re_frame.router._call_post_event_callbacks[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(this$,event) : m__5520__auto__.call(null,this$,event));
} else {
var m__5518__auto__ = (re_frame.router._call_post_event_callbacks["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(this$,event) : m__5518__auto__.call(null,this$,event));
} else {
throw cljs.core.missing_protocol("IEventQueue.-call-post-event-callbacks",this$);
}
}
});
re_frame.router._call_post_event_callbacks = (function re_frame$router$_call_post_event_callbacks(this$,event){
if((((!((this$ == null)))) && ((!((this$.re_frame$router$IEventQueue$_call_post_event_callbacks$arity$2 == null)))))){
return this$.re_frame$router$IEventQueue$_call_post_event_callbacks$arity$2(this$,event);
} else {
return re_frame$router$IEventQueue$_call_post_event_callbacks$dyn_24657(this$,event);
}
});


/**
* @constructor
 * @implements {re_frame.router.IEventQueue}
*/
re_frame.router.EventQueue = (function (fsm_state,queue,post_event_callback_fns){
this.fsm_state = fsm_state;
this.queue = queue;
this.post_event_callback_fns = post_event_callback_fns;
});
(re_frame.router.EventQueue.prototype.re_frame$router$IEventQueue$ = cljs.core.PROTOCOL_SENTINEL);

(re_frame.router.EventQueue.prototype.re_frame$router$IEventQueue$_run_queue$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
var n = cljs.core.count(self__.queue);
while(true){
if((n === (0))){
return this$__$1.re_frame$router$IEventQueue$_fsm_trigger$arity$3(null,new cljs.core.Keyword(null,"finish-run","finish-run",753148477),null);
} else {
var temp__5823__auto__ = cljs.core.some(re_frame.router.later_fns,cljs.core.keys(cljs.core.meta(cljs.core.peek(self__.queue))));
if(cljs.core.truth_(temp__5823__auto__)){
var later_fn = temp__5823__auto__;
return this$__$1.re_frame$router$IEventQueue$_fsm_trigger$arity$3(null,new cljs.core.Keyword(null,"pause","pause",-2095325672),later_fn);
} else {
this$__$1.re_frame$router$IEventQueue$_process_1st_event_in_queue$arity$1(null);

var G__24666 = (n - (1));
n = G__24666;
continue;
}
}
break;
}
}));

(re_frame.router.EventQueue.prototype.re_frame$router$IEventQueue$remove_post_event_callback$arity$2 = (function (_,id){
var self__ = this;
var ___$1 = this;
if((!(cljs.core.contains_QMARK_(self__.post_event_callback_fns,id)))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: could not remove post event call back with id:",id], 0));
} else {
return (self__.post_event_callback_fns = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.post_event_callback_fns,id));
}
}));

(re_frame.router.EventQueue.prototype.re_frame$router$IEventQueue$_add_event$arity$2 = (function (_,event){
var self__ = this;
var ___$1 = this;
return (self__.queue = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(self__.queue,event));
}));

(re_frame.router.EventQueue.prototype.re_frame$router$IEventQueue$_resume$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
this$__$1.re_frame$router$IEventQueue$_process_1st_event_in_queue$arity$1(null);

return this$__$1.re_frame$router$IEventQueue$_run_queue$arity$1(null);
}));

(re_frame.router.EventQueue.prototype.re_frame$router$IEventQueue$push$arity$2 = (function (this$,event){
var self__ = this;
var this$__$1 = this;
return this$__$1.re_frame$router$IEventQueue$_fsm_trigger$arity$3(null,new cljs.core.Keyword(null,"add-event","add-event",938429088),event);
}));

(re_frame.router.EventQueue.prototype.re_frame$router$IEventQueue$_run_next_tick$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
var G__24460 = (function (){
return this$__$1.re_frame$router$IEventQueue$_fsm_trigger$arity$3(null,new cljs.core.Keyword(null,"run-queue","run-queue",-1701798027),null);
});
return (re_frame.interop.next_tick.cljs$core$IFn$_invoke$arity$1 ? re_frame.interop.next_tick.cljs$core$IFn$_invoke$arity$1(G__24460) : re_frame.interop.next_tick.call(null,G__24460));
}));

(re_frame.router.EventQueue.prototype.re_frame$router$IEventQueue$_fsm_trigger$arity$3 = (function (this$,trigger,arg){
var self__ = this;
var this$__$1 = this;
if(re_frame.trace.is_trace_enabled_QMARK_()){
var _STAR_current_trace_STAR__orig_val__24461 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__24462 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword("re-frame.router","fsm-trigger","re-frame.router/fsm-trigger",1379787274)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__24462);

try{try{var vec__24463 = (function (){var G__24466 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [self__.fsm_state,trigger], null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"idle","idle",-2007156861),new cljs.core.Keyword(null,"add-event","add-event",938429088)], null),G__24466)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scheduled","scheduled",553898551),(function (){
this$__$1.re_frame$router$IEventQueue$_add_event$arity$2(null,arg);

return this$__$1.re_frame$router$IEventQueue$_run_next_tick$arity$1(null);
})], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"running","running",1554969103),new cljs.core.Keyword(null,"exception","exception",-335277064)], null),G__24466)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"idle","idle",-2007156861),(function (){
return this$__$1.re_frame$router$IEventQueue$_exception$arity$2(null,arg);
})], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"running","running",1554969103),new cljs.core.Keyword(null,"finish-run","finish-run",753148477)], null),G__24466)){
if(cljs.core.empty_QMARK_(self__.queue)){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"idle","idle",-2007156861)], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scheduled","scheduled",553898551),(function (){
return this$__$1.re_frame$router$IEventQueue$_run_next_tick$arity$1(null);
})], null);
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"running","running",1554969103),new cljs.core.Keyword(null,"pause","pause",-2095325672)], null),G__24466)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"paused","paused",-1710376127),(function (){
return this$__$1.re_frame$router$IEventQueue$_pause$arity$2(null,arg);
})], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"paused","paused",-1710376127),new cljs.core.Keyword(null,"resume","resume",-118572261)], null),G__24466)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"running","running",1554969103),(function (){
return this$__$1.re_frame$router$IEventQueue$_resume$arity$1(null);
})], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scheduled","scheduled",553898551),new cljs.core.Keyword(null,"run-queue","run-queue",-1701798027)], null),G__24466)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"running","running",1554969103),(function (){
return this$__$1.re_frame$router$IEventQueue$_run_queue$arity$1(null);
})], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"paused","paused",-1710376127),new cljs.core.Keyword(null,"add-event","add-event",938429088)], null),G__24466)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"paused","paused",-1710376127),(function (){
return this$__$1.re_frame$router$IEventQueue$_add_event$arity$2(null,arg);
})], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"running","running",1554969103),new cljs.core.Keyword(null,"add-event","add-event",938429088)], null),G__24466)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"running","running",1554969103),(function (){
return this$__$1.re_frame$router$IEventQueue$_add_event$arity$2(null,arg);
})], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scheduled","scheduled",553898551),new cljs.core.Keyword(null,"add-event","add-event",938429088)], null),G__24466)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scheduled","scheduled",553898551),(function (){
return this$__$1.re_frame$router$IEventQueue$_add_event$arity$2(null,arg);
})], null);
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"re-frame: router state transition not found. "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.fsm_state)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(trigger)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fsm-state","fsm-state",1656310533),self__.fsm_state,new cljs.core.Keyword(null,"trigger","trigger",103466139),trigger], null));

}
}
}
}
}
}
}
}
}
})();
var new_fsm_state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24463,(0),null);
var action_fn = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24463,(1),null);
if(re_frame.trace.is_trace_enabled_QMARK_()){
var new_trace__23873__auto___24674 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.update.cljs$core$IFn$_invoke$arity$4(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"tags","tags",1771418977),cljs.core.merge,new cljs.core.Keyword(null,"tags","tags",1771418977).cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"operation","operation",-1267664310),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [self__.fsm_state,trigger], null),new cljs.core.Keyword(null,"tags","tags",1771418977),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"current-state","current-state",1048284452),self__.fsm_state,new cljs.core.Keyword(null,"new-state","new-state",-490349212),new_fsm_state], null)], null))),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"operation","operation",-1267664310),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [self__.fsm_state,trigger], null),new cljs.core.Keyword(null,"tags","tags",1771418977),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"current-state","current-state",1048284452),self__.fsm_state,new cljs.core.Keyword(null,"new-state","new-state",-490349212),new_fsm_state], null)], null),new cljs.core.Keyword(null,"tags","tags",1771418977))], 0));
(re_frame.trace._STAR_current_trace_STAR_ = new_trace__23873__auto___24674);

} else {
}

(self__.fsm_state = new_fsm_state);

if(cljs.core.truth_(action_fn)){
return (action_fn.cljs$core$IFn$_invoke$arity$0 ? action_fn.cljs$core$IFn$_invoke$arity$0() : action_fn.call(null));
} else {
return null;
}
}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__23870__auto___24678 = re_frame.interop.now();
var duration__23871__auto___24679 = (end__23870__auto___24678 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
var finished__23872__auto___24680 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__23871__auto___24679,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),end__23870__auto___24678], 0));
if(re_frame.trace.validate_trace_enabled_QMARK_){
re_frame.trace.check_trace_against_schema(finished__23872__auto___24680);
} else {
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,finished__23872__auto___24680);

re_frame.trace.run_tracing_callbacks_BANG_(end__23870__auto___24678);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__24461);
}} else {
var vec__24467 = (function (){var G__24470 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [self__.fsm_state,trigger], null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"idle","idle",-2007156861),new cljs.core.Keyword(null,"add-event","add-event",938429088)], null),G__24470)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scheduled","scheduled",553898551),(function (){
this$__$1.re_frame$router$IEventQueue$_add_event$arity$2(null,arg);

return this$__$1.re_frame$router$IEventQueue$_run_next_tick$arity$1(null);
})], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"running","running",1554969103),new cljs.core.Keyword(null,"exception","exception",-335277064)], null),G__24470)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"idle","idle",-2007156861),(function (){
return this$__$1.re_frame$router$IEventQueue$_exception$arity$2(null,arg);
})], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"running","running",1554969103),new cljs.core.Keyword(null,"finish-run","finish-run",753148477)], null),G__24470)){
if(cljs.core.empty_QMARK_(self__.queue)){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"idle","idle",-2007156861)], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scheduled","scheduled",553898551),(function (){
return this$__$1.re_frame$router$IEventQueue$_run_next_tick$arity$1(null);
})], null);
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"running","running",1554969103),new cljs.core.Keyword(null,"pause","pause",-2095325672)], null),G__24470)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"paused","paused",-1710376127),(function (){
return this$__$1.re_frame$router$IEventQueue$_pause$arity$2(null,arg);
})], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"paused","paused",-1710376127),new cljs.core.Keyword(null,"resume","resume",-118572261)], null),G__24470)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"running","running",1554969103),(function (){
return this$__$1.re_frame$router$IEventQueue$_resume$arity$1(null);
})], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scheduled","scheduled",553898551),new cljs.core.Keyword(null,"run-queue","run-queue",-1701798027)], null),G__24470)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"running","running",1554969103),(function (){
return this$__$1.re_frame$router$IEventQueue$_run_queue$arity$1(null);
})], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"paused","paused",-1710376127),new cljs.core.Keyword(null,"add-event","add-event",938429088)], null),G__24470)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"paused","paused",-1710376127),(function (){
return this$__$1.re_frame$router$IEventQueue$_add_event$arity$2(null,arg);
})], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"running","running",1554969103),new cljs.core.Keyword(null,"add-event","add-event",938429088)], null),G__24470)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"running","running",1554969103),(function (){
return this$__$1.re_frame$router$IEventQueue$_add_event$arity$2(null,arg);
})], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scheduled","scheduled",553898551),new cljs.core.Keyword(null,"add-event","add-event",938429088)], null),G__24470)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scheduled","scheduled",553898551),(function (){
return this$__$1.re_frame$router$IEventQueue$_add_event$arity$2(null,arg);
})], null);
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"re-frame: router state transition not found. "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.fsm_state)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(trigger)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fsm-state","fsm-state",1656310533),self__.fsm_state,new cljs.core.Keyword(null,"trigger","trigger",103466139),trigger], null));

}
}
}
}
}
}
}
}
}
})();
var new_fsm_state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24467,(0),null);
var action_fn = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24467,(1),null);
if(re_frame.trace.is_trace_enabled_QMARK_()){
var new_trace__23873__auto___24683 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.update.cljs$core$IFn$_invoke$arity$4(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"tags","tags",1771418977),cljs.core.merge,new cljs.core.Keyword(null,"tags","tags",1771418977).cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"operation","operation",-1267664310),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [self__.fsm_state,trigger], null),new cljs.core.Keyword(null,"tags","tags",1771418977),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"current-state","current-state",1048284452),self__.fsm_state,new cljs.core.Keyword(null,"new-state","new-state",-490349212),new_fsm_state], null)], null))),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"operation","operation",-1267664310),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [self__.fsm_state,trigger], null),new cljs.core.Keyword(null,"tags","tags",1771418977),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"current-state","current-state",1048284452),self__.fsm_state,new cljs.core.Keyword(null,"new-state","new-state",-490349212),new_fsm_state], null)], null),new cljs.core.Keyword(null,"tags","tags",1771418977))], 0));
(re_frame.trace._STAR_current_trace_STAR_ = new_trace__23873__auto___24683);

} else {
}

(self__.fsm_state = new_fsm_state);

if(cljs.core.truth_(action_fn)){
return (action_fn.cljs$core$IFn$_invoke$arity$0 ? action_fn.cljs$core$IFn$_invoke$arity$0() : action_fn.call(null));
} else {
return null;
}
}
}));

(re_frame.router.EventQueue.prototype.re_frame$router$IEventQueue$_pause$arity$2 = (function (this$,later_fn){
var self__ = this;
var this$__$1 = this;
var G__24471 = (function (){
return this$__$1.re_frame$router$IEventQueue$_fsm_trigger$arity$3(null,new cljs.core.Keyword(null,"resume","resume",-118572261),null);
});
return (later_fn.cljs$core$IFn$_invoke$arity$1 ? later_fn.cljs$core$IFn$_invoke$arity$1(G__24471) : later_fn.call(null,G__24471));
}));

(re_frame.router.EventQueue.prototype.re_frame$router$IEventQueue$add_post_event_callback$arity$3 = (function (_,id,callback_fn){
var self__ = this;
var ___$1 = this;
if(cljs.core.contains_QMARK_(self__.post_event_callback_fns,id)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: overwriting existing post event call back with id:",id], 0));
} else {
}

return (self__.post_event_callback_fns = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.post_event_callback_fns,id,callback_fn));
}));

(re_frame.router.EventQueue.prototype.re_frame$router$IEventQueue$_process_1st_event_in_queue$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
var event_v = cljs.core.peek(self__.queue);
try{var _STAR_handling_STAR__orig_val__24473_24688 = re_frame.events._STAR_handling_STAR_;
var _STAR_current_dispatch_id_STAR__orig_val__24474_24689 = re_frame.events._STAR_current_dispatch_id_STAR_;
var _STAR_on_dispatch_id_STAR__orig_val__24475_24690 = re_frame.events._STAR_on_dispatch_id_STAR_;
var _STAR_current_trace_STAR__orig_val__24476_24691 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_handling_STAR__temp_val__24477_24692 = null;
var _STAR_current_dispatch_id_STAR__temp_val__24478_24693 = null;
var _STAR_on_dispatch_id_STAR__temp_val__24479_24694 = null;
var _STAR_current_trace_STAR__temp_val__24480_24695 = null;
(re_frame.events._STAR_handling_STAR_ = _STAR_handling_STAR__temp_val__24477_24692);

(re_frame.events._STAR_current_dispatch_id_STAR_ = _STAR_current_dispatch_id_STAR__temp_val__24478_24693);

(re_frame.events._STAR_on_dispatch_id_STAR_ = _STAR_on_dispatch_id_STAR__temp_val__24479_24694);

(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__24480_24695);

try{re_frame.events.handle(event_v);
}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__24476_24691);

(re_frame.events._STAR_on_dispatch_id_STAR_ = _STAR_on_dispatch_id_STAR__orig_val__24475_24690);

(re_frame.events._STAR_current_dispatch_id_STAR_ = _STAR_current_dispatch_id_STAR__orig_val__24474_24689);

(re_frame.events._STAR_handling_STAR_ = _STAR_handling_STAR__orig_val__24473_24688);
}
(self__.queue = cljs.core.pop(self__.queue));

return this$__$1.re_frame$router$IEventQueue$_call_post_event_callbacks$arity$2(null,event_v);
}catch (e24472){var ex = e24472;
return this$__$1.re_frame$router$IEventQueue$_fsm_trigger$arity$3(null,new cljs.core.Keyword(null,"exception","exception",-335277064),ex);
}}));

(re_frame.router.EventQueue.prototype.re_frame$router$IEventQueue$_call_post_event_callbacks$arity$2 = (function (_,event_v){
var self__ = this;
var ___$1 = this;
var seq__24481 = cljs.core.seq(cljs.core.vals(self__.post_event_callback_fns));
var chunk__24482 = null;
var count__24483 = (0);
var i__24484 = (0);
while(true){
if((i__24484 < count__24483)){
var callback = chunk__24482.cljs$core$IIndexed$_nth$arity$2(null,i__24484);
(callback.cljs$core$IFn$_invoke$arity$2 ? callback.cljs$core$IFn$_invoke$arity$2(event_v,self__.queue) : callback.call(null,event_v,self__.queue));


var G__24696 = seq__24481;
var G__24697 = chunk__24482;
var G__24698 = count__24483;
var G__24699 = (i__24484 + (1));
seq__24481 = G__24696;
chunk__24482 = G__24697;
count__24483 = G__24698;
i__24484 = G__24699;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__24481);
if(temp__5825__auto__){
var seq__24481__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__24481__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__24481__$1);
var G__24701 = cljs.core.chunk_rest(seq__24481__$1);
var G__24702 = c__5694__auto__;
var G__24703 = cljs.core.count(c__5694__auto__);
var G__24704 = (0);
seq__24481 = G__24701;
chunk__24482 = G__24702;
count__24483 = G__24703;
i__24484 = G__24704;
continue;
} else {
var callback = cljs.core.first(seq__24481__$1);
(callback.cljs$core$IFn$_invoke$arity$2 ? callback.cljs$core$IFn$_invoke$arity$2(event_v,self__.queue) : callback.call(null,event_v,self__.queue));


var G__24705 = cljs.core.next(seq__24481__$1);
var G__24706 = null;
var G__24707 = (0);
var G__24708 = (0);
seq__24481 = G__24705;
chunk__24482 = G__24706;
count__24483 = G__24707;
i__24484 = G__24708;
continue;
}
} else {
return null;
}
}
break;
}
}));

(re_frame.router.EventQueue.prototype.re_frame$router$IEventQueue$purge$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return (self__.queue = re_frame.interop.empty_queue);
}));

(re_frame.router.EventQueue.prototype.re_frame$router$IEventQueue$_exception$arity$2 = (function (this$,ex){
var self__ = this;
var this$__$1 = this;
this$__$1.re_frame$router$IEventQueue$purge$arity$1(null);

throw ex;
}));

(re_frame.router.EventQueue.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.with_meta(new cljs.core.Symbol(null,"fsm-state","fsm-state",-998125236,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"queue","queue",-1198599890,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"post-event-callback-fns","post-event-callback-fns",-297038335,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null))], null);
}));

(re_frame.router.EventQueue.cljs$lang$type = true);

(re_frame.router.EventQueue.cljs$lang$ctorStr = "re-frame.router/EventQueue");

(re_frame.router.EventQueue.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"re-frame.router/EventQueue");
}));

/**
 * Positional factory function for re-frame.router/EventQueue.
 */
re_frame.router.__GT_EventQueue = (function re_frame$router$__GT_EventQueue(fsm_state,queue,post_event_callback_fns){
return (new re_frame.router.EventQueue(fsm_state,queue,post_event_callback_fns));
});

re_frame.router.event_queue = re_frame.router.__GT_EventQueue(new cljs.core.Keyword(null,"idle","idle",-2007156861),re_frame.interop.empty_queue,cljs.core.PersistentArrayMap.EMPTY);
re_frame.router.can_carry_meta_QMARK_ = (function re_frame$router$can_carry_meta_QMARK_(x){
if((!((x == null)))){
if((((x.cljs$lang$protocol_mask$partition0$ & (262144))) || ((cljs.core.PROTOCOL_SENTINEL === x.cljs$core$IWithMeta$)))){
return true;
} else {
if((!x.cljs$lang$protocol_mask$partition0$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.IWithMeta,x);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.IWithMeta,x);
}
});
re_frame.router.inherit_event_meta = (function re_frame$router$inherit_event_meta(var_args){
var G__24487 = arguments.length;
switch (G__24487) {
case 3:
return re_frame.router.inherit_event_meta.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return re_frame.router.inherit_event_meta.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(re_frame.router.inherit_event_meta.cljs$core$IFn$_invoke$arity$3 = (function (event,k,v){
return re_frame.router.inherit_event_meta.cljs$core$IFn$_invoke$arity$4(event,k,v,true);
}));

(re_frame.router.inherit_event_meta.cljs$core$IFn$_invoke$arity$4 = (function (event,k,v,overwrite_QMARK_){
if(cljs.core.truth_((function (){var or__5162__auto__ = (v == null);
if(or__5162__auto__){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = (function (){var and__5160__auto__ = cljs.core.not(overwrite_QMARK_);
if(and__5160__auto__){
var G__24488 = event;
var G__24488__$1 = (((G__24488 == null))?null:cljs.core.meta(G__24488));
if((G__24488__$1 == null)){
return null;
} else {
return (k.cljs$core$IFn$_invoke$arity$1 ? k.cljs$core$IFn$_invoke$arity$1(G__24488__$1) : k.call(null,G__24488__$1));
}
} else {
return and__5160__auto__;
}
})();
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return (!(re_frame.router.can_carry_meta_QMARK_(event)));
}
}
})())){
return event;
} else {
return cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$4(event,cljs.core.assoc,k,v);
}
}));

(re_frame.router.inherit_event_meta.cljs$lang$maxFixedArity = 4);

re_frame.router.tag_with_parent_dispatch_id = (function re_frame$router$tag_with_parent_dispatch_id(event){
return re_frame.router.inherit_event_meta.cljs$core$IFn$_invoke$arity$3(event,new cljs.core.Keyword("re-frame","parent-dispatch-id","re-frame/parent-dispatch-id",-525731802),re_frame.events._STAR_current_dispatch_id_STAR_);
});
re_frame.router.tag_with_fx_overrides = (function re_frame$router$tag_with_fx_overrides(event){
return re_frame.router.inherit_event_meta.cljs$core$IFn$_invoke$arity$4(event,new cljs.core.Keyword("re-frame","fx-overrides","re-frame/fx-overrides",1984520294),(function (){var G__24489 = re_frame.events._STAR_handling_STAR_;
var G__24489__$1 = (((G__24489 == null))?null:cljs.core.meta(G__24489));
if((G__24489__$1 == null)){
return null;
} else {
return new cljs.core.Keyword("re-frame","fx-overrides","re-frame/fx-overrides",1984520294).cljs$core$IFn$_invoke$arity$1(G__24489__$1);
}
})(),false);
});
re_frame.router.dispatch = (function re_frame$router$dispatch(event){
if((event == null)){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("re-frame: you called \"dispatch\" without an event vector.",cljs.core.PersistentArrayMap.EMPTY);
} else {
re_frame.router.event_queue.re_frame$router$IEventQueue$push$arity$2(null,(function (){var G__24490 = event;
var G__24490__$1 = (cljs.core.truth_(re_frame.events._STAR_current_dispatch_id_STAR_)?re_frame.router.tag_with_parent_dispatch_id(G__24490):G__24490);
if(cljs.core.truth_(re_frame.events._STAR_handling_STAR_)){
return re_frame.router.tag_with_fx_overrides(G__24490__$1);
} else {
return G__24490__$1;
}
})());
}

return null;
});
re_frame.router.dispatch_sync = (function re_frame$router$dispatch_sync(event_v){
re_frame.events.handle(event_v);

re_frame.router.event_queue.re_frame$router$IEventQueue$_call_post_event_callbacks$arity$2(null,event_v);

if(re_frame.trace.is_trace_enabled_QMARK_()){
var _STAR_current_trace_STAR__orig_val__24495_24714 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__24496_24715 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword(null,"sync","sync",-624148946)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__24496_24715);

try{try{}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__23870__auto___24716 = re_frame.interop.now();
var duration__23871__auto___24717 = (end__23870__auto___24716 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
var finished__23872__auto___24718 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__23871__auto___24717,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),end__23870__auto___24716], 0));
if(re_frame.trace.validate_trace_enabled_QMARK_){
re_frame.trace.check_trace_against_schema(finished__23872__auto___24718);
} else {
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,finished__23872__auto___24718);

re_frame.trace.run_tracing_callbacks_BANG_(end__23870__auto___24716);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__24495_24714);
}} else {
}

return null;
});
re_frame.router.mk_deferred = (function re_frame$router$mk_deferred(){
var resolve_fn = cljs.core.volatile_BANG_(null);
var p = (new Promise((function (resolve,_reject){
return cljs.core.vreset_BANG_(resolve_fn,resolve);
})));
var done_QMARK_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"value","value",305978217),p,new cljs.core.Keyword(null,"resolve!","resolve!",500381887),(function (v){
if(cljs.core.compare_and_set_BANG_(done_QMARK_,false,true)){
var fexpr__24497 = cljs.core.deref(resolve_fn);
return (fexpr__24497.cljs$core$IFn$_invoke$arity$1 ? fexpr__24497.cljs$core$IFn$_invoke$arity$1(v) : fexpr__24497.call(null,v));
} else {
return null;
}
})], null);
});

/**
 * @interface
 */
re_frame.router.ICascadeTracker = function(){};

var re_frame$router$ICascadeTracker$_register_BANG_$dyn_24724 = (function (_,on_cascade){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (re_frame.router._register_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(_,on_cascade) : m__5520__auto__.call(null,_,on_cascade));
} else {
var m__5518__auto__ = (re_frame.router._register_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(_,on_cascade) : m__5518__auto__.call(null,_,on_cascade));
} else {
throw cljs.core.missing_protocol("ICascadeTracker.-register!",_);
}
}
});
/**
 * Subscribe to event/epoch arrivals. Calls `on-cascade` once per
 *   delivery that contributed something to the cascade.
 */
re_frame.router._register_BANG_ = (function re_frame$router$_register_BANG_(_,on_cascade){
if((((!((_ == null)))) && ((!((_.re_frame$router$ICascadeTracker$_register_BANG_$arity$2 == null)))))){
return _.re_frame$router$ICascadeTracker$_register_BANG_$arity$2(_,on_cascade);
} else {
return re_frame$router$ICascadeTracker$_register_BANG_$dyn_24724(_,on_cascade);
}
});

var re_frame$router$ICascadeTracker$_unregister_BANG_$dyn_24725 = (function (_){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (re_frame.router._unregister_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5520__auto__.call(null,_));
} else {
var m__5518__auto__ = (re_frame.router._unregister_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5518__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("ICascadeTracker.-unregister!",_);
}
}
});
/**
 * Tear down the subscription and reset internal collections.
 */
re_frame.router._unregister_BANG_ = (function re_frame$router$_unregister_BANG_(_){
if((((!((_ == null)))) && ((!((_.re_frame$router$ICascadeTracker$_unregister_BANG_$arity$1 == null)))))){
return _.re_frame$router$ICascadeTracker$_unregister_BANG_$arity$1(_);
} else {
return re_frame$router$ICascadeTracker$_unregister_BANG_$dyn_24725(_);
}
});

var re_frame$router$ICascadeTracker$_after_root_dispatched_BANG_$dyn_24728 = (function (_){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (re_frame.router._after_root_dispatched_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5520__auto__.call(null,_));
} else {
var m__5518__auto__ = (re_frame.router._after_root_dispatched_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5518__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("ICascadeTracker.-after-root-dispatched!",_);
}
}
});
/**
 * Hook fired after `dispatch-sync` returns. Trackers that key off
 *   a captured root-id seed their bookkeeping here.
 */
re_frame.router._after_root_dispatched_BANG_ = (function re_frame$router$_after_root_dispatched_BANG_(_){
if((((!((_ == null)))) && ((!((_.re_frame$router$ICascadeTracker$_after_root_dispatched_BANG_$arity$1 == null)))))){
return _.re_frame$router$ICascadeTracker$_after_root_dispatched_BANG_$arity$1(_);
} else {
return re_frame$router$ICascadeTracker$_after_root_dispatched_BANG_$dyn_24728(_);
}
});

var re_frame$router$ICascadeTracker$_result$dyn_24730 = (function (_,include_cascaded_QMARK_){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (re_frame.router._result[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(_,include_cascaded_QMARK_) : m__5520__auto__.call(null,_,include_cascaded_QMARK_));
} else {
var m__5518__auto__ = (re_frame.router._result["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(_,include_cascaded_QMARK_) : m__5518__auto__.call(null,_,include_cascaded_QMARK_));
} else {
throw cljs.core.missing_protocol("ICascadeTracker.-result",_);
}
}
});
/**
 * Build the success result map, or nil if the cascade hasn't started
 *   yet (root not seen). Honours `include-cascaded?`.
 */
re_frame.router._result = (function re_frame$router$_result(_,include_cascaded_QMARK_){
if((((!((_ == null)))) && ((!((_.re_frame$router$ICascadeTracker$_result$arity$2 == null)))))){
return _.re_frame$router$ICascadeTracker$_result$arity$2(_,include_cascaded_QMARK_);
} else {
return re_frame$router$ICascadeTracker$_result$dyn_24730(_,include_cascaded_QMARK_);
}
});

var re_frame$router$ICascadeTracker$_captured$dyn_24732 = (function (_){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (re_frame.router._captured[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5520__auto__.call(null,_));
} else {
var m__5518__auto__ = (re_frame.router._captured["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5518__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("ICascadeTracker.-captured",_);
}
}
});
/**
 * Snapshot of collected records for the timeout result's
 *   `:captured-epochs` key.
 */
re_frame.router._captured = (function re_frame$router$_captured(_){
if((((!((_ == null)))) && ((!((_.re_frame$router$ICascadeTracker$_captured$arity$1 == null)))))){
return _.re_frame$router$ICascadeTracker$_captured$arity$1(_);
} else {
return re_frame$router$ICascadeTracker$_captured$dyn_24732(_);
}
});

/**
 * Return event vectors synchronously queued by re-frame's built-in
 * dispatch effects. `:dispatch-later` is intentionally excluded: it is
 * timer-driven async work, not part of dispatch-and-settle's synchronous
 * cascade contract.
 */
re_frame.router.immediate_dispatch_events = (function re_frame$router$immediate_dispatch_events(effects){
var event_vectors = (function re_frame$router$immediate_dispatch_events_$_event_vectors(effect_key,effect_value){
var G__24516 = effect_key;
var G__24516__$1 = (((G__24516 instanceof cljs.core.Keyword))?G__24516.fqn:null);
switch (G__24516__$1) {
case "dispatch":
if(cljs.core.vector_QMARK_(effect_value)){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [effect_value], null);
} else {
return cljs.core.PersistentVector.EMPTY;
}

break;
case "dispatch-n":
if(cljs.core.sequential_QMARK_(effect_value)){
return cljs.core.filterv(cljs.core.vector_QMARK_,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,effect_value));
} else {
return cljs.core.PersistentVector.EMPTY;
}

break;
case "fx":
if(cljs.core.sequential_QMARK_(effect_value)){
return cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (p__24519){
var vec__24520 = p__24519;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24520,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24520,(1),null);
return re_frame$router$immediate_dispatch_events_$_event_vectors(k,v);
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,effect_value)], 0));
} else {
return cljs.core.PersistentVector.EMPTY;
}

break;
default:
return cljs.core.PersistentVector.EMPTY;

}
});
return cljs.core.vec(cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (p__24526){
var vec__24528 = p__24526;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24528,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24528,(1),null);
return event_vectors(k,v);
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([effects], 0)));
});
re_frame.router.decrement_pending_child = (function re_frame$router$decrement_pending_child(pending,parent_id){
if(cljs.core.truth_(parent_id)){
var n = cljs.core.get.cljs$core$IFn$_invoke$arity$3(pending,parent_id,(0));
if((n > (1))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(pending,parent_id,(n - (1)));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n,(1))){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(pending,parent_id);
} else {
return pending;

}
}
} else {
return pending;
}
});
re_frame.router.trace_tracker_initial_state = (function re_frame$router$trace_tracker_initial_state(){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"cascade-ids","cascade-ids",-212936960),cljs.core.PersistentHashSet.EMPTY,new cljs.core.Keyword(null,"seen-ids","seen-ids",-1177312243),cljs.core.PersistentHashSet.EMPTY,new cljs.core.Keyword(null,"cascade-epochs","cascade-epochs",2068026941),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"pending-children","pending-children",469249061),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"unmatched-epochs","unmatched-epochs",661963895),cljs.core.PersistentVector.EMPTY], null);
});
re_frame.router.trace_epoch_accepted_QMARK_ = (function re_frame$router$trace_epoch_accepted_QMARK_(root_id,state,epoch){
var id = new cljs.core.Keyword(null,"dispatch-id","dispatch-id",1118805678).cljs$core$IFn$_invoke$arity$1(epoch);
var parent_id = new cljs.core.Keyword(null,"parent-dispatch-id","parent-dispatch-id",1812056977).cljs$core$IFn$_invoke$arity$1(epoch);
return (((!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"seen-ids","seen-ids",-1177312243).cljs$core$IFn$_invoke$arity$1(state),id)))) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(root_id,id)) || (cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"cascade-ids","cascade-ids",-212936960).cljs$core$IFn$_invoke$arity$1(state),parent_id)))));
});
re_frame.router.accept_trace_epoch = (function re_frame$router$accept_trace_epoch(state,epoch){
var id = new cljs.core.Keyword(null,"dispatch-id","dispatch-id",1118805678).cljs$core$IFn$_invoke$arity$1(epoch);
var parent_id = new cljs.core.Keyword(null,"parent-dispatch-id","parent-dispatch-id",1812056977).cljs$core$IFn$_invoke$arity$1(epoch);
var expected = cljs.core.count(re_frame.router.immediate_dispatch_events(new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(epoch)));
var G__24534 = cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$4(state,new cljs.core.Keyword(null,"seen-ids","seen-ids",-1177312243),cljs.core.conj,id),new cljs.core.Keyword(null,"pending-children","pending-children",469249061),re_frame.router.decrement_pending_child,parent_id),new cljs.core.Keyword(null,"cascade-epochs","cascade-epochs",2068026941),cljs.core.conj,epoch);
var G__24534__$1 = (((expected > (0)))?cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(G__24534,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pending-children","pending-children",469249061),id], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,(0)),expected):G__24534);
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__24534__$1,new cljs.core.Keyword(null,"cascade-ids","cascade-ids",-212936960),cljs.core.conj,id);

});
re_frame.router.process_trace_epochs = (function re_frame$router$process_trace_epochs(root_id,changed_QMARK_,state,epochs){
var state__$1 = cljs.core.update.cljs$core$IFn$_invoke$arity$4(state,new cljs.core.Keyword(null,"unmatched-epochs","unmatched-epochs",661963895),cljs.core.into,epochs);
while(true){
var map__24536 = cljs.core.group_by(((function (state__$1){
return (function (p1__24535_SHARP_){
return re_frame.router.trace_epoch_accepted_QMARK_(root_id,state__$1,p1__24535_SHARP_);
});})(state__$1))
,new cljs.core.Keyword(null,"unmatched-epochs","unmatched-epochs",661963895).cljs$core$IFn$_invoke$arity$1(state__$1));
var map__24536__$1 = cljs.core.__destructure_map(map__24536);
var accepted = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24536__$1,true);
var pending = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24536__$1,false);
if(cljs.core.seq(accepted)){
cljs.core.reset_BANG_(changed_QMARK_,true);

var G__24741 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(re_frame.router.accept_trace_epoch,state__$1,accepted),new cljs.core.Keyword(null,"unmatched-epochs","unmatched-epochs",661963895),cljs.core.vec(pending));
state__$1 = G__24741;
continue;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state__$1,new cljs.core.Keyword(null,"unmatched-epochs","unmatched-epochs",661963895),cljs.core.vec(pending));
}
break;
}
});

/**
* @constructor
 * @implements {re_frame.router.ICascadeTracker}
*/
re_frame.router.TraceTracker = (function (cb_key,root_id,state){
this.cb_key = cb_key;
this.root_id = root_id;
this.state = state;
});
(re_frame.router.TraceTracker.prototype.re_frame$router$ICascadeTracker$ = cljs.core.PROTOCOL_SENTINEL);

(re_frame.router.TraceTracker.prototype.re_frame$router$ICascadeTracker$_register_BANG_$arity$2 = (function (_,on_cascade){
var self__ = this;
var ___$1 = this;
return re_frame.trace.register_epoch_cb(self__.cb_key,(function (epochs){
var changed_QMARK_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(self__.state,(function (p1__24540_SHARP_){
return re_frame.router.process_trace_epochs(cljs.core.deref(self__.root_id),changed_QMARK_,p1__24540_SHARP_,epochs);
}));

if(cljs.core.truth_(cljs.core.deref(changed_QMARK_))){
return (on_cascade.cljs$core$IFn$_invoke$arity$0 ? on_cascade.cljs$core$IFn$_invoke$arity$0() : on_cascade.call(null));
} else {
return null;
}
}));
}));

(re_frame.router.TraceTracker.prototype.re_frame$router$ICascadeTracker$_unregister_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
re_frame.trace.remove_epoch_cb(self__.cb_key);

cljs.core.reset_BANG_(self__.state,re_frame.router.trace_tracker_initial_state());

return cljs.core.reset_BANG_(self__.root_id,null);
}));

(re_frame.router.TraceTracker.prototype.re_frame$router$ICascadeTracker$_after_root_dispatched_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
var temp__5825__auto__ = cljs.core.deref(self__.root_id);
if(cljs.core.truth_(temp__5825__auto__)){
var id = temp__5825__auto__;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(self__.state,cljs.core.update,new cljs.core.Keyword(null,"cascade-ids","cascade-ids",-212936960),cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([id], 0));
} else {
return null;
}
}));

(re_frame.router.TraceTracker.prototype.re_frame$router$ICascadeTracker$_result$arity$2 = (function (_,include_cascaded_QMARK_){
var self__ = this;
var ___$1 = this;
if((!((cljs.core.deref(self__.root_id) == null)))){
var map__24589 = cljs.core.deref(self__.state);
var map__24589__$1 = cljs.core.__destructure_map(map__24589);
var cascade_epochs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24589__$1,new cljs.core.Keyword(null,"cascade-epochs","cascade-epochs",2068026941));
var pending_children = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24589__$1,new cljs.core.Keyword(null,"pending-children","pending-children",469249061));
var eps = cascade_epochs;
var root_ep = cljs.core.some((function (p1__24541_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.root_id),new cljs.core.Keyword(null,"dispatch-id","dispatch-id",1118805678).cljs$core$IFn$_invoke$arity$1(p1__24541_SHARP_))){
return p1__24541_SHARP_;
} else {
return null;
}
}),eps);
var cascaded = cljs.core.filterv((function (p1__24542_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.root_id),new cljs.core.Keyword(null,"dispatch-id","dispatch-id",1118805678).cljs$core$IFn$_invoke$arity$1(p1__24542_SHARP_));
}),eps);
if(cljs.core.truth_((function (){var and__5160__auto__ = root_ep;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.empty_QMARK_(pending_children);
} else {
return and__5160__auto__;
}
})())){
var G__24591 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok?","ok?",447310304),true,new cljs.core.Keyword(null,"root-epoch","root-epoch",-2136185377),root_ep], null);
if(cljs.core.truth_(include_cascaded_QMARK_)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__24591,new cljs.core.Keyword(null,"cascaded-epochs","cascaded-epochs",-1926999754),cascaded);
} else {
return G__24591;
}
} else {
return null;
}
} else {
return null;
}
}));

(re_frame.router.TraceTracker.prototype.re_frame$router$ICascadeTracker$_captured$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return new cljs.core.Keyword(null,"cascade-epochs","cascade-epochs",2068026941).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(self__.state));
}));

(re_frame.router.TraceTracker.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"cb-key","cb-key",2009412887,null),new cljs.core.Symbol(null,"root-id","root-id",-1359751960,null),new cljs.core.Symbol(null,"state","state",-348086572,null)], null);
}));

(re_frame.router.TraceTracker.cljs$lang$type = true);

(re_frame.router.TraceTracker.cljs$lang$ctorStr = "re-frame.router/TraceTracker");

(re_frame.router.TraceTracker.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"re-frame.router/TraceTracker");
}));

/**
 * Positional factory function for re-frame.router/TraceTracker.
 */
re_frame.router.__GT_TraceTracker = (function re_frame$router$__GT_TraceTracker(cb_key,root_id,state){
return (new re_frame.router.TraceTracker(cb_key,root_id,state));
});


/**
* @constructor
 * @implements {re_frame.router.ICascadeTracker}
*/
re_frame.router.PostEventTracker = (function (post_cb_key,cascade_events){
this.post_cb_key = post_cb_key;
this.cascade_events = cascade_events;
});
(re_frame.router.PostEventTracker.prototype.re_frame$router$ICascadeTracker$ = cljs.core.PROTOCOL_SENTINEL);

(re_frame.router.PostEventTracker.prototype.re_frame$router$ICascadeTracker$_register_BANG_$arity$2 = (function (_,on_cascade){
var self__ = this;
var ___$1 = this;
return re_frame.router.event_queue.re_frame$router$IEventQueue$add_post_event_callback$arity$3(null,self__.post_cb_key,(function (event_v,_queue){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cascade_events,cljs.core.conj,event_v);

return (on_cascade.cljs$core$IFn$_invoke$arity$0 ? on_cascade.cljs$core$IFn$_invoke$arity$0() : on_cascade.call(null));
}));
}));

(re_frame.router.PostEventTracker.prototype.re_frame$router$ICascadeTracker$_unregister_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
re_frame.router.event_queue.re_frame$router$IEventQueue$remove_post_event_callback$arity$2(null,self__.post_cb_key);

return cljs.core.reset_BANG_(self__.cascade_events,cljs.core.PersistentVector.EMPTY);
}));

(re_frame.router.PostEventTracker.prototype.re_frame$router$ICascadeTracker$_after_root_dispatched_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return null;
}));

(re_frame.router.PostEventTracker.prototype.re_frame$router$ICascadeTracker$_result$arity$2 = (function (_,include_cascaded_QMARK_){
var self__ = this;
var ___$1 = this;
var evs = cljs.core.deref(self__.cascade_events);
if(cljs.core.seq(evs)){
var G__24597 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok?","ok?",447310304),true,new cljs.core.Keyword(null,"root-epoch","root-epoch",-2136185377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"event","event",301435442),cljs.core.first(evs)], null)], null);
if(cljs.core.truth_(include_cascaded_QMARK_)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__24597,new cljs.core.Keyword(null,"cascaded-epochs","cascaded-epochs",-1926999754),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (ev){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"event","event",301435442),ev], null);
}),cljs.core.rest(evs)));
} else {
return G__24597;
}
} else {
return null;
}
}));

(re_frame.router.PostEventTracker.prototype.re_frame$router$ICascadeTracker$_captured$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.PersistentVector.EMPTY;
}));

(re_frame.router.PostEventTracker.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"post-cb-key","post-cb-key",1594213235,null),new cljs.core.Symbol(null,"cascade-events","cascade-events",-841855849,null)], null);
}));

(re_frame.router.PostEventTracker.cljs$lang$type = true);

(re_frame.router.PostEventTracker.cljs$lang$ctorStr = "re-frame.router/PostEventTracker");

(re_frame.router.PostEventTracker.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"re-frame.router/PostEventTracker");
}));

/**
 * Positional factory function for re-frame.router/PostEventTracker.
 */
re_frame.router.__GT_PostEventTracker = (function re_frame$router$__GT_PostEventTracker(post_cb_key,cascade_events){
return (new re_frame.router.PostEventTracker(post_cb_key,cascade_events));
});

re_frame.router.mk_tracker = (function re_frame$router$mk_tracker(root_id){
if(re_frame.trace.is_trace_enabled_QMARK_()){
return re_frame.router.__GT_TraceTracker(re_frame.interop.new_uuid(),root_id,cljs.core.atom.cljs$core$IFn$_invoke$arity$1(re_frame.router.trace_tracker_initial_state()));
} else {
return re_frame.router.__GT_PostEventTracker(re_frame.interop.new_uuid(),cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY));
}
});
/**
 * Dispatch `event` synchronously, then await the cascade of
 * `:fx [:dispatch ...]` children. See the long comment above for
 * shape, semantics, and limitations.
 */
re_frame.router.dispatch_and_settle = (function re_frame$router$dispatch_and_settle(var_args){
var G__24612 = arguments.length;
switch (G__24612) {
case 1:
return re_frame.router.dispatch_and_settle.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return re_frame.router.dispatch_and_settle.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(re_frame.router.dispatch_and_settle.cljs$core$IFn$_invoke$arity$1 = (function (event){
return re_frame.router.dispatch_and_settle.cljs$core$IFn$_invoke$arity$2(event,cljs.core.PersistentArrayMap.EMPTY);
}));

(re_frame.router.dispatch_and_settle.cljs$core$IFn$_invoke$arity$2 = (function (event,opts){
var opts__$1 = (function (){var or__5162__auto__ = opts;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})();
var map__24616 = opts__$1;
var map__24616__$1 = cljs.core.__destructure_map(map__24616);
var timeout_ms = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__24616__$1,new cljs.core.Keyword(null,"timeout-ms","timeout-ms",754221406),(5000));
var settle_window_ms = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__24616__$1,new cljs.core.Keyword(null,"settle-window-ms","settle-window-ms",-1199809943),(100));
var include_cascaded_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__24616__$1,new cljs.core.Keyword(null,"include-cascaded?","include-cascaded?",1266375815),true);
var dispatch_event = ((cljs.core.contains_QMARK_(opts__$1,new cljs.core.Keyword(null,"overrides","overrides",1738628867)))?cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$4(event,cljs.core.assoc,new cljs.core.Keyword("re-frame","fx-overrides","re-frame/fx-overrides",1984520294),new cljs.core.Keyword(null,"overrides","overrides",1738628867).cljs$core$IFn$_invoke$arity$1(opts__$1)):event);
var map__24617 = re_frame.router.mk_deferred();
var map__24617__$1 = cljs.core.__destructure_map(map__24617);
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24617__$1,new cljs.core.Keyword(null,"value","value",305978217));
var resolve_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24617__$1,new cljs.core.Keyword(null,"resolve!","resolve!",500381887));
var root_id = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var tracker = re_frame.router.mk_tracker(root_id);
var settle_tick = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
var cleaned_QMARK_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
var overall_timer = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var settle_timers = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY);
var finish_BANG_ = (function (result){
if(cljs.core.compare_and_set_BANG_(cleaned_QMARK_,false,true)){
re_frame.router._unregister_BANG_(tracker);

re_frame.interop.clear_timeout_BANG_(cljs.core.deref(overall_timer));

var seq__24623_24756 = cljs.core.seq(cljs.core.deref(settle_timers));
var chunk__24624_24757 = null;
var count__24625_24758 = (0);
var i__24626_24759 = (0);
while(true){
if((i__24626_24759 < count__24625_24758)){
var h_24760 = chunk__24624_24757.cljs$core$IIndexed$_nth$arity$2(null,i__24626_24759);
re_frame.interop.clear_timeout_BANG_(h_24760);


var G__24761 = seq__24623_24756;
var G__24762 = chunk__24624_24757;
var G__24763 = count__24625_24758;
var G__24764 = (i__24626_24759 + (1));
seq__24623_24756 = G__24761;
chunk__24624_24757 = G__24762;
count__24625_24758 = G__24763;
i__24626_24759 = G__24764;
continue;
} else {
var temp__5825__auto___24765 = cljs.core.seq(seq__24623_24756);
if(temp__5825__auto___24765){
var seq__24623_24766__$1 = temp__5825__auto___24765;
if(cljs.core.chunked_seq_QMARK_(seq__24623_24766__$1)){
var c__5694__auto___24767 = cljs.core.chunk_first(seq__24623_24766__$1);
var G__24768 = cljs.core.chunk_rest(seq__24623_24766__$1);
var G__24769 = c__5694__auto___24767;
var G__24770 = cljs.core.count(c__5694__auto___24767);
var G__24771 = (0);
seq__24623_24756 = G__24768;
chunk__24624_24757 = G__24769;
count__24625_24758 = G__24770;
i__24626_24759 = G__24771;
continue;
} else {
var h_24775 = cljs.core.first(seq__24623_24766__$1);
re_frame.interop.clear_timeout_BANG_(h_24775);


var G__24776 = cljs.core.next(seq__24623_24766__$1);
var G__24777 = null;
var G__24778 = (0);
var G__24779 = (0);
seq__24623_24756 = G__24776;
chunk__24624_24757 = G__24777;
count__24625_24758 = G__24778;
i__24626_24759 = G__24779;
continue;
}
} else {
}
}
break;
}

cljs.core.reset_BANG_(settle_timers,cljs.core.PersistentVector.EMPTY);
} else {
}

return (resolve_BANG_.cljs$core$IFn$_invoke$arity$1 ? resolve_BANG_.cljs$core$IFn$_invoke$arity$1(result) : resolve_BANG_.call(null,result));
});
var schedule_settle_check = (function re_frame$router$schedule_settle_check(){
var tick = cljs.core.deref(settle_tick);
var handle = re_frame.interop.set_timeout_BANG_((function (){
if(((cljs.core.not(cljs.core.deref(cleaned_QMARK_))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(tick,cljs.core.deref(settle_tick))))){
var temp__5825__auto__ = re_frame.router._result(tracker,include_cascaded_QMARK_);
if(cljs.core.truth_(temp__5825__auto__)){
var result = temp__5825__auto__;
return finish_BANG_(result);
} else {
return null;
}
} else {
return null;
}
}),settle_window_ms);
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(settle_timers,cljs.core.conj,handle);
});
re_frame.router._register_BANG_(tracker,(function (){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(settle_tick,cljs.core.inc);

return schedule_settle_check();
}));

cljs.core.reset_BANG_(overall_timer,re_frame.interop.set_timeout_BANG_((function (){
return finish_BANG_(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"reason","reason",-2070751759),new cljs.core.Keyword(null,"timeout","timeout",-318625318),new cljs.core.Keyword(null,"event","event",301435442),event,new cljs.core.Keyword(null,"captured-epochs","captured-epochs",-610618893),re_frame.router._captured(tracker)], null));
}),timeout_ms));

var _STAR_on_dispatch_id_STAR__orig_val__24634_24782 = re_frame.events._STAR_on_dispatch_id_STAR_;
var _STAR_on_dispatch_id_STAR__temp_val__24635_24783 = (function (p1__24610_SHARP_){
return cljs.core.reset_BANG_(root_id,p1__24610_SHARP_);
});
(re_frame.events._STAR_on_dispatch_id_STAR_ = _STAR_on_dispatch_id_STAR__temp_val__24635_24783);

try{re_frame.router.dispatch_sync(dispatch_event);
}finally {(re_frame.events._STAR_on_dispatch_id_STAR_ = _STAR_on_dispatch_id_STAR__orig_val__24634_24782);
}
re_frame.router._after_root_dispatched_BANG_(tracker);

schedule_settle_check();

return value;
}));

(re_frame.router.dispatch_and_settle.cljs$lang$maxFixedArity = 2);


//# sourceMappingURL=re_frame.router.js.map
