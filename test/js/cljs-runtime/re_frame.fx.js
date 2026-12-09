import "./cljs_env.js";
import "./cljs.core.js";
import "./re_frame.router.js";
import "./re_frame.db.js";
import "./re_frame.interceptor.js";
import "./re_frame.interop.js";
import "./re_frame.events.js";
import "./re_frame.registrar.js";
import "./re_frame.loggers.js";
import "./re_frame.trace.js";
goog.provide('re_frame.fx');
re_frame.fx.kind = new cljs.core.Keyword(null,"fx","fx",-1237829572);
if(cljs.core.truth_((re_frame.registrar.kinds.cljs$core$IFn$_invoke$arity$1 ? re_frame.registrar.kinds.cljs$core$IFn$_invoke$arity$1(re_frame.fx.kind) : re_frame.registrar.kinds.call(null,re_frame.fx.kind)))){
} else {
throw (new Error("Assert failed: (re-frame.registrar/kinds kind)"));
}
re_frame.fx.reg_fx = (function re_frame$fx$reg_fx(id,handler){
return re_frame.registrar.register_handler(re_frame.fx.kind,id,handler);
});
/**
 * Per-fx-execution-frame override map. Bound by `do-fx-after`
 * from the current event's `:re-frame/fx-overrides` metadata.
 */
re_frame.fx._STAR_current_overrides_STAR_ = null;
/**
 * Resolve an fx handler: prefer an override from
 * `*current-overrides*` (set by do-fx-after for the active
 * dispatch); fall back to the global registrar.
 */
re_frame.fx.effect_handler = (function re_frame$fx$effect_handler(effect_key){
var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(re_frame.fx._STAR_current_overrides_STAR_,effect_key);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
}
});
/**
 * Apply the `:db` effect first, then every other effect via
 * `effect-handler`. Extracted so `do-fx-after` can call it with OR
 * without a `*current-overrides*` binding pushed — the no-overrides
 * hot path skips the binding entirely.
 */
re_frame.fx.run_effects_BANG_ = (function re_frame$fx$run_effects_BANG_(effects,effects_without_db){
var temp__5825__auto___27689 = new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(effects);
if(cljs.core.truth_(temp__5825__auto___27689)){
var new_db_27690 = temp__5825__auto___27689;
var fexpr__27550_27691 = re_frame.fx.effect_handler(new cljs.core.Keyword(null,"db","db",993250759));
(fexpr__27550_27691.cljs$core$IFn$_invoke$arity$1 ? fexpr__27550_27691.cljs$core$IFn$_invoke$arity$1(new_db_27690) : fexpr__27550_27691.call(null,new_db_27690));
} else {
}

var seq__27552 = cljs.core.seq(effects_without_db);
var chunk__27553 = null;
var count__27554 = (0);
var i__27555 = (0);
while(true){
if((i__27555 < count__27554)){
var vec__27565 = chunk__27553.cljs$core$IIndexed$_nth$arity$2(null,i__27555);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27565,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27565,(1),null);
var temp__5823__auto___27692 = re_frame.fx.effect_handler(effect_key);
if(cljs.core.truth_(temp__5823__auto___27692)){
var effect_fn_27693 = temp__5823__auto___27692;
(effect_fn_27693.cljs$core$IFn$_invoke$arity$1 ? effect_fn_27693.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_27693.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?(""+"You may be trying to return a coeffect map from an event-fx handler. "+"See https://day8.github.io/re-frame/FAQs/use-cofx-as-fx/"):null)], 0));
}


var G__27694 = seq__27552;
var G__27695 = chunk__27553;
var G__27696 = count__27554;
var G__27697 = (i__27555 + (1));
seq__27552 = G__27694;
chunk__27553 = G__27695;
count__27554 = G__27696;
i__27555 = G__27697;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__27552);
if(temp__5825__auto__){
var seq__27552__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__27552__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__27552__$1);
var G__27698 = cljs.core.chunk_rest(seq__27552__$1);
var G__27699 = c__5694__auto__;
var G__27700 = cljs.core.count(c__5694__auto__);
var G__27701 = (0);
seq__27552 = G__27698;
chunk__27553 = G__27699;
count__27554 = G__27700;
i__27555 = G__27701;
continue;
} else {
var vec__27580 = cljs.core.first(seq__27552__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27580,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27580,(1),null);
var temp__5823__auto___27703 = re_frame.fx.effect_handler(effect_key);
if(cljs.core.truth_(temp__5823__auto___27703)){
var effect_fn_27704 = temp__5823__auto___27703;
(effect_fn_27704.cljs$core$IFn$_invoke$arity$1 ? effect_fn_27704.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_27704.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?(""+"You may be trying to return a coeffect map from an event-fx handler. "+"See https://day8.github.io/re-frame/FAQs/use-cofx-as-fx/"):null)], 0));
}


var G__27705 = cljs.core.next(seq__27552__$1);
var G__27706 = null;
var G__27707 = (0);
var G__27708 = (0);
seq__27552 = G__27705;
chunk__27553 = G__27706;
count__27554 = G__27707;
i__27555 = G__27708;
continue;
}
} else {
return null;
}
}
break;
}
});
/**
 * An interceptor whose `:after` actions the contents of `:effects`. As a result,
 *   this interceptor is Domino 3.
 * 
 *   This interceptor is silently added (by reg-event-db etc) to the front of
 *   interceptor chains for all events.
 * 
 *   For each key in `:effects` (a map), it calls the registered `effects handler`
 *   (see `reg-fx` for registration of effect handlers).
 * 
 *   So, if `:effects` was:
 *    {:dispatch  [:hello 42]
 *     :db        {...}
 *     :undo      "set flag"}
 * 
 *   it will call the registered effect handlers for each of the map's keys:
 *   `:dispatch`, `:undo` and `:db`. When calling each handler, provides the map
 *   value for that key - so in the example above the effect handler for :dispatch
 *   will be given one arg `[:hello 42]`.
 * 
 *   You cannot rely on the ordering in which effects are executed, other than that
 *   `:db` is guaranteed to be executed first.
 */
re_frame.fx.do_fx = re_frame.interceptor.__GT_interceptor.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"do-fx","do-fx",1194163050),new cljs.core.Keyword(null,"after","after",594996914),(function re_frame$fx$do_fx_after(context){
if(re_frame.trace.is_trace_enabled_QMARK_()){
var _STAR_current_trace_STAR__orig_val__27586 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__27587 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword("event","do-fx","event/do-fx",1357330452)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__27587);

try{try{var effects = new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(context);
var effects_without_db = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(effects,new cljs.core.Keyword(null,"db","db",993250759));
var event = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(context,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"coeffects","coeffects",497912985),new cljs.core.Keyword(null,"event","event",301435442)], null));
var overrides = new cljs.core.Keyword("re-frame","fx-overrides","re-frame/fx-overrides",1984520294).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(event));
if(cljs.core.truth_(overrides)){
var _STAR_current_overrides_STAR__orig_val__27588 = re_frame.fx._STAR_current_overrides_STAR_;
var _STAR_current_overrides_STAR__temp_val__27589 = overrides;
(re_frame.fx._STAR_current_overrides_STAR_ = _STAR_current_overrides_STAR__temp_val__27589);

try{return re_frame.fx.run_effects_BANG_(effects,effects_without_db);
}finally {(re_frame.fx._STAR_current_overrides_STAR_ = _STAR_current_overrides_STAR__orig_val__27588);
}} else {
return re_frame.fx.run_effects_BANG_(effects,effects_without_db);
}
}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__27077__auto___27709 = re_frame.interop.now();
var duration__27078__auto___27710 = (end__27077__auto___27709 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
var finished__27079__auto___27711 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__27078__auto___27710,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),end__27077__auto___27709], 0));
if(re_frame.trace.validate_trace_enabled_QMARK_){
re_frame.trace.check_trace_against_schema(finished__27079__auto___27711);
} else {
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,finished__27079__auto___27711);

re_frame.trace.run_tracing_callbacks_BANG_(end__27077__auto___27709);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__27586);
}} else {
var effects = new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(context);
var effects_without_db = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(effects,new cljs.core.Keyword(null,"db","db",993250759));
var event = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(context,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"coeffects","coeffects",497912985),new cljs.core.Keyword(null,"event","event",301435442)], null));
var overrides = new cljs.core.Keyword("re-frame","fx-overrides","re-frame/fx-overrides",1984520294).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(event));
if(cljs.core.truth_(overrides)){
var _STAR_current_overrides_STAR__orig_val__27590 = re_frame.fx._STAR_current_overrides_STAR_;
var _STAR_current_overrides_STAR__temp_val__27591 = overrides;
(re_frame.fx._STAR_current_overrides_STAR_ = _STAR_current_overrides_STAR__temp_val__27591);

try{return re_frame.fx.run_effects_BANG_(effects,effects_without_db);
}finally {(re_frame.fx._STAR_current_overrides_STAR_ = _STAR_current_overrides_STAR__orig_val__27590);
}} else {
return re_frame.fx.run_effects_BANG_(effects,effects_without_db);
}
}
})], 0));
re_frame.fx.dispatch_later = (function re_frame$fx$dispatch_later(p__27593){
var map__27594 = p__27593;
var map__27594__$1 = cljs.core.__destructure_map(map__27594);
var effect = map__27594__$1;
var ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27594__$1,new cljs.core.Keyword(null,"ms","ms",-1152709733));
var dispatch = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27594__$1,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009));
if(((cljs.core.empty_QMARK_(dispatch)) || ((!(typeof ms === 'number'))))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: ignoring bad :dispatch-later value:",effect], 0));
} else {
return re_frame.interop.set_timeout_BANG_((function (){
return re_frame.router.dispatch(dispatch);
}),ms);
}
});
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"dispatch-later","dispatch-later",291951390),(function (value){
if(cljs.core.map_QMARK_(value)){
return re_frame.fx.dispatch_later(value);
} else {
var seq__27595 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,value));
var chunk__27596 = null;
var count__27597 = (0);
var i__27598 = (0);
while(true){
if((i__27598 < count__27597)){
var effect = chunk__27596.cljs$core$IIndexed$_nth$arity$2(null,i__27598);
re_frame.fx.dispatch_later(effect);


var G__27714 = seq__27595;
var G__27715 = chunk__27596;
var G__27716 = count__27597;
var G__27717 = (i__27598 + (1));
seq__27595 = G__27714;
chunk__27596 = G__27715;
count__27597 = G__27716;
i__27598 = G__27717;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__27595);
if(temp__5825__auto__){
var seq__27595__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__27595__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__27595__$1);
var G__27718 = cljs.core.chunk_rest(seq__27595__$1);
var G__27719 = c__5694__auto__;
var G__27720 = cljs.core.count(c__5694__auto__);
var G__27721 = (0);
seq__27595 = G__27718;
chunk__27596 = G__27719;
count__27597 = G__27720;
i__27598 = G__27721;
continue;
} else {
var effect = cljs.core.first(seq__27595__$1);
re_frame.fx.dispatch_later(effect);


var G__27722 = cljs.core.next(seq__27595__$1);
var G__27723 = null;
var G__27724 = (0);
var G__27725 = (0);
seq__27595 = G__27722;
chunk__27596 = G__27723;
count__27597 = G__27724;
i__27598 = G__27725;
continue;
}
} else {
return null;
}
}
break;
}
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"fx","fx",-1237829572),(function (seq_of_effects){
if((!(cljs.core.sequential_QMARK_(seq_of_effects)))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect expects a seq, but was given ",cljs.core.type(seq_of_effects)], 0));
} else {
var seq__27603 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,seq_of_effects));
var chunk__27604 = null;
var count__27605 = (0);
var i__27606 = (0);
while(true){
if((i__27606 < count__27605)){
var vec__27614 = chunk__27604.cljs$core$IIndexed$_nth$arity$2(null,i__27606);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27614,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27614,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),effect_key)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect should not contain a :db effect"], 0));
} else {
}

var temp__5823__auto___27732 = re_frame.fx.effect_handler(effect_key);
if(cljs.core.truth_(temp__5823__auto___27732)){
var effect_fn_27734 = temp__5823__auto___27732;
(effect_fn_27734.cljs$core$IFn$_invoke$arity$1 ? effect_fn_27734.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_27734.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: in \":fx\" effect found ",effect_key," which has no associated handler. Ignoring."], 0));
}


var G__27735 = seq__27603;
var G__27736 = chunk__27604;
var G__27737 = count__27605;
var G__27738 = (i__27606 + (1));
seq__27603 = G__27735;
chunk__27604 = G__27736;
count__27605 = G__27737;
i__27606 = G__27738;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__27603);
if(temp__5825__auto__){
var seq__27603__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__27603__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__27603__$1);
var G__27739 = cljs.core.chunk_rest(seq__27603__$1);
var G__27740 = c__5694__auto__;
var G__27741 = cljs.core.count(c__5694__auto__);
var G__27742 = (0);
seq__27603 = G__27739;
chunk__27604 = G__27740;
count__27605 = G__27741;
i__27606 = G__27742;
continue;
} else {
var vec__27617 = cljs.core.first(seq__27603__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27617,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27617,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),effect_key)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect should not contain a :db effect"], 0));
} else {
}

var temp__5823__auto___27743 = re_frame.fx.effect_handler(effect_key);
if(cljs.core.truth_(temp__5823__auto___27743)){
var effect_fn_27744 = temp__5823__auto___27743;
(effect_fn_27744.cljs$core$IFn$_invoke$arity$1 ? effect_fn_27744.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_27744.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: in \":fx\" effect found ",effect_key," which has no associated handler. Ignoring."], 0));
}


var G__27745 = cljs.core.next(seq__27603__$1);
var G__27746 = null;
var G__27747 = (0);
var G__27748 = (0);
seq__27603 = G__27745;
chunk__27604 = G__27746;
count__27605 = G__27747;
i__27606 = G__27748;
continue;
}
} else {
return null;
}
}
break;
}
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),(function (value){
if((!(cljs.core.vector_QMARK_(value)))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: ignoring bad :dispatch value. Expected a vector, but got:",value], 0));
} else {
return re_frame.router.dispatch(value);
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"dispatch-n","dispatch-n",-504469236),(function (value){
if((!(cljs.core.sequential_QMARK_(value)))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: ignoring bad :dispatch-n value. Expected a collection, but got:",value], 0));
} else {
var seq__27632 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,value));
var chunk__27633 = null;
var count__27634 = (0);
var i__27635 = (0);
while(true){
if((i__27635 < count__27634)){
var event = chunk__27633.cljs$core$IIndexed$_nth$arity$2(null,i__27635);
re_frame.router.dispatch(event);


var G__27751 = seq__27632;
var G__27752 = chunk__27633;
var G__27753 = count__27634;
var G__27754 = (i__27635 + (1));
seq__27632 = G__27751;
chunk__27633 = G__27752;
count__27634 = G__27753;
i__27635 = G__27754;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__27632);
if(temp__5825__auto__){
var seq__27632__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__27632__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__27632__$1);
var G__27755 = cljs.core.chunk_rest(seq__27632__$1);
var G__27756 = c__5694__auto__;
var G__27757 = cljs.core.count(c__5694__auto__);
var G__27758 = (0);
seq__27632 = G__27755;
chunk__27633 = G__27756;
count__27634 = G__27757;
i__27635 = G__27758;
continue;
} else {
var event = cljs.core.first(seq__27632__$1);
re_frame.router.dispatch(event);


var G__27759 = cljs.core.next(seq__27632__$1);
var G__27760 = null;
var G__27761 = (0);
var G__27762 = (0);
seq__27632 = G__27759;
chunk__27633 = G__27760;
count__27634 = G__27761;
i__27635 = G__27762;
continue;
}
} else {
return null;
}
}
break;
}
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"deregister-event-handler","deregister-event-handler",-1096518994),(function (value){
var clear_event = cljs.core.partial.cljs$core$IFn$_invoke$arity$2(re_frame.registrar.clear_handlers,re_frame.events.kind);
if(cljs.core.sequential_QMARK_(value)){
var seq__27644 = cljs.core.seq(value);
var chunk__27645 = null;
var count__27646 = (0);
var i__27647 = (0);
while(true){
if((i__27647 < count__27646)){
var event = chunk__27645.cljs$core$IIndexed$_nth$arity$2(null,i__27647);
clear_event(event);


var G__27766 = seq__27644;
var G__27767 = chunk__27645;
var G__27768 = count__27646;
var G__27769 = (i__27647 + (1));
seq__27644 = G__27766;
chunk__27645 = G__27767;
count__27646 = G__27768;
i__27647 = G__27769;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__27644);
if(temp__5825__auto__){
var seq__27644__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__27644__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__27644__$1);
var G__27770 = cljs.core.chunk_rest(seq__27644__$1);
var G__27771 = c__5694__auto__;
var G__27772 = cljs.core.count(c__5694__auto__);
var G__27773 = (0);
seq__27644 = G__27770;
chunk__27645 = G__27771;
count__27646 = G__27772;
i__27647 = G__27773;
continue;
} else {
var event = cljs.core.first(seq__27644__$1);
clear_event(event);


var G__27774 = cljs.core.next(seq__27644__$1);
var G__27775 = null;
var G__27776 = (0);
var G__27777 = (0);
seq__27644 = G__27774;
chunk__27645 = G__27775;
count__27646 = G__27776;
i__27647 = G__27777;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return clear_event(value);
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"db","db",993250759),(function (value){
if((!((cljs.core.deref(re_frame.db.app_db) === value)))){
return cljs.core.reset_BANG_(re_frame.db.app_db,value);
} else {
if(re_frame.trace.is_trace_enabled_QMARK_()){
var _STAR_current_trace_STAR__orig_val__27660 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__27661 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword("reagent","quiescent","reagent/quiescent",-16138681)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__27661);

try{try{return null;
}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__27077__auto___27778 = re_frame.interop.now();
var duration__27078__auto___27779 = (end__27077__auto___27778 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
var finished__27079__auto___27780 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__27078__auto___27779,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),end__27077__auto___27778], 0));
if(re_frame.trace.validate_trace_enabled_QMARK_){
re_frame.trace.check_trace_against_schema(finished__27079__auto___27780);
} else {
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,finished__27079__auto___27780);

re_frame.trace.run_tracing_callbacks_BANG_(end__27077__auto___27778);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__27660);
}} else {
return null;
}
}
}));

//# sourceMappingURL=re_frame.fx.js.map
