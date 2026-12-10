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
var temp__5825__auto___27687 = new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(effects);
if(cljs.core.truth_(temp__5825__auto___27687)){
var new_db_27688 = temp__5825__auto___27687;
var fexpr__27567_27689 = re_frame.fx.effect_handler(new cljs.core.Keyword(null,"db","db",993250759));
(fexpr__27567_27689.cljs$core$IFn$_invoke$arity$1 ? fexpr__27567_27689.cljs$core$IFn$_invoke$arity$1(new_db_27688) : fexpr__27567_27689.call(null,new_db_27688));
} else {
}

var seq__27568 = cljs.core.seq(effects_without_db);
var chunk__27569 = null;
var count__27570 = (0);
var i__27571 = (0);
while(true){
if((i__27571 < count__27570)){
var vec__27585 = chunk__27569.cljs$core$IIndexed$_nth$arity$2(null,i__27571);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27585,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27585,(1),null);
var temp__5823__auto___27690 = re_frame.fx.effect_handler(effect_key);
if(cljs.core.truth_(temp__5823__auto___27690)){
var effect_fn_27691 = temp__5823__auto___27690;
(effect_fn_27691.cljs$core$IFn$_invoke$arity$1 ? effect_fn_27691.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_27691.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?(""+"You may be trying to return a coeffect map from an event-fx handler. "+"See https://day8.github.io/re-frame/FAQs/use-cofx-as-fx/"):null)], 0));
}


var G__27692 = seq__27568;
var G__27693 = chunk__27569;
var G__27694 = count__27570;
var G__27695 = (i__27571 + (1));
seq__27568 = G__27692;
chunk__27569 = G__27693;
count__27570 = G__27694;
i__27571 = G__27695;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__27568);
if(temp__5825__auto__){
var seq__27568__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__27568__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__27568__$1);
var G__27696 = cljs.core.chunk_rest(seq__27568__$1);
var G__27697 = c__5694__auto__;
var G__27698 = cljs.core.count(c__5694__auto__);
var G__27699 = (0);
seq__27568 = G__27696;
chunk__27569 = G__27697;
count__27570 = G__27698;
i__27571 = G__27699;
continue;
} else {
var vec__27609 = cljs.core.first(seq__27568__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27609,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27609,(1),null);
var temp__5823__auto___27700 = re_frame.fx.effect_handler(effect_key);
if(cljs.core.truth_(temp__5823__auto___27700)){
var effect_fn_27701 = temp__5823__auto___27700;
(effect_fn_27701.cljs$core$IFn$_invoke$arity$1 ? effect_fn_27701.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_27701.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?(""+"You may be trying to return a coeffect map from an event-fx handler. "+"See https://day8.github.io/re-frame/FAQs/use-cofx-as-fx/"):null)], 0));
}


var G__27702 = cljs.core.next(seq__27568__$1);
var G__27703 = null;
var G__27704 = (0);
var G__27705 = (0);
seq__27568 = G__27702;
chunk__27569 = G__27703;
count__27570 = G__27704;
i__27571 = G__27705;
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
var _STAR_current_trace_STAR__orig_val__27620 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__27621 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword("event","do-fx","event/do-fx",1357330452)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__27621);

try{try{var effects = new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(context);
var effects_without_db = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(effects,new cljs.core.Keyword(null,"db","db",993250759));
var event = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(context,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"coeffects","coeffects",497912985),new cljs.core.Keyword(null,"event","event",301435442)], null));
var overrides = new cljs.core.Keyword("re-frame","fx-overrides","re-frame/fx-overrides",1984520294).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(event));
if(cljs.core.truth_(overrides)){
var _STAR_current_overrides_STAR__orig_val__27625 = re_frame.fx._STAR_current_overrides_STAR_;
var _STAR_current_overrides_STAR__temp_val__27626 = overrides;
(re_frame.fx._STAR_current_overrides_STAR_ = _STAR_current_overrides_STAR__temp_val__27626);

try{return re_frame.fx.run_effects_BANG_(effects,effects_without_db);
}finally {(re_frame.fx._STAR_current_overrides_STAR_ = _STAR_current_overrides_STAR__orig_val__27625);
}} else {
return re_frame.fx.run_effects_BANG_(effects,effects_without_db);
}
}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__27077__auto___27707 = re_frame.interop.now();
var duration__27078__auto___27708 = (end__27077__auto___27707 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
var finished__27079__auto___27709 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__27078__auto___27708,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),end__27077__auto___27707], 0));
if(re_frame.trace.validate_trace_enabled_QMARK_){
re_frame.trace.check_trace_against_schema(finished__27079__auto___27709);
} else {
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,finished__27079__auto___27709);

re_frame.trace.run_tracing_callbacks_BANG_(end__27077__auto___27707);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__27620);
}} else {
var effects = new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(context);
var effects_without_db = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(effects,new cljs.core.Keyword(null,"db","db",993250759));
var event = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(context,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"coeffects","coeffects",497912985),new cljs.core.Keyword(null,"event","event",301435442)], null));
var overrides = new cljs.core.Keyword("re-frame","fx-overrides","re-frame/fx-overrides",1984520294).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(event));
if(cljs.core.truth_(overrides)){
var _STAR_current_overrides_STAR__orig_val__27628 = re_frame.fx._STAR_current_overrides_STAR_;
var _STAR_current_overrides_STAR__temp_val__27629 = overrides;
(re_frame.fx._STAR_current_overrides_STAR_ = _STAR_current_overrides_STAR__temp_val__27629);

try{return re_frame.fx.run_effects_BANG_(effects,effects_without_db);
}finally {(re_frame.fx._STAR_current_overrides_STAR_ = _STAR_current_overrides_STAR__orig_val__27628);
}} else {
return re_frame.fx.run_effects_BANG_(effects,effects_without_db);
}
}
})], 0));
re_frame.fx.dispatch_later = (function re_frame$fx$dispatch_later(p__27631){
var map__27632 = p__27631;
var map__27632__$1 = cljs.core.__destructure_map(map__27632);
var effect = map__27632__$1;
var ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27632__$1,new cljs.core.Keyword(null,"ms","ms",-1152709733));
var dispatch = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27632__$1,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009));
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
var seq__27633 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,value));
var chunk__27634 = null;
var count__27635 = (0);
var i__27636 = (0);
while(true){
if((i__27636 < count__27635)){
var effect = chunk__27634.cljs$core$IIndexed$_nth$arity$2(null,i__27636);
re_frame.fx.dispatch_later(effect);


var G__27712 = seq__27633;
var G__27713 = chunk__27634;
var G__27714 = count__27635;
var G__27715 = (i__27636 + (1));
seq__27633 = G__27712;
chunk__27634 = G__27713;
count__27635 = G__27714;
i__27636 = G__27715;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__27633);
if(temp__5825__auto__){
var seq__27633__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__27633__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__27633__$1);
var G__27716 = cljs.core.chunk_rest(seq__27633__$1);
var G__27717 = c__5694__auto__;
var G__27718 = cljs.core.count(c__5694__auto__);
var G__27719 = (0);
seq__27633 = G__27716;
chunk__27634 = G__27717;
count__27635 = G__27718;
i__27636 = G__27719;
continue;
} else {
var effect = cljs.core.first(seq__27633__$1);
re_frame.fx.dispatch_later(effect);


var G__27720 = cljs.core.next(seq__27633__$1);
var G__27721 = null;
var G__27722 = (0);
var G__27723 = (0);
seq__27633 = G__27720;
chunk__27634 = G__27721;
count__27635 = G__27722;
i__27636 = G__27723;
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
var seq__27638 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,seq_of_effects));
var chunk__27639 = null;
var count__27640 = (0);
var i__27641 = (0);
while(true){
if((i__27641 < count__27640)){
var vec__27669 = chunk__27639.cljs$core$IIndexed$_nth$arity$2(null,i__27641);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27669,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27669,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),effect_key)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect should not contain a :db effect"], 0));
} else {
}

var temp__5823__auto___27724 = re_frame.fx.effect_handler(effect_key);
if(cljs.core.truth_(temp__5823__auto___27724)){
var effect_fn_27725 = temp__5823__auto___27724;
(effect_fn_27725.cljs$core$IFn$_invoke$arity$1 ? effect_fn_27725.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_27725.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: in \":fx\" effect found ",effect_key," which has no associated handler. Ignoring."], 0));
}


var G__27726 = seq__27638;
var G__27727 = chunk__27639;
var G__27728 = count__27640;
var G__27729 = (i__27641 + (1));
seq__27638 = G__27726;
chunk__27639 = G__27727;
count__27640 = G__27728;
i__27641 = G__27729;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__27638);
if(temp__5825__auto__){
var seq__27638__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__27638__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__27638__$1);
var G__27730 = cljs.core.chunk_rest(seq__27638__$1);
var G__27731 = c__5694__auto__;
var G__27732 = cljs.core.count(c__5694__auto__);
var G__27733 = (0);
seq__27638 = G__27730;
chunk__27639 = G__27731;
count__27640 = G__27732;
i__27641 = G__27733;
continue;
} else {
var vec__27674 = cljs.core.first(seq__27638__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27674,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27674,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),effect_key)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect should not contain a :db effect"], 0));
} else {
}

var temp__5823__auto___27735 = re_frame.fx.effect_handler(effect_key);
if(cljs.core.truth_(temp__5823__auto___27735)){
var effect_fn_27737 = temp__5823__auto___27735;
(effect_fn_27737.cljs$core$IFn$_invoke$arity$1 ? effect_fn_27737.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_27737.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: in \":fx\" effect found ",effect_key," which has no associated handler. Ignoring."], 0));
}


var G__27738 = cljs.core.next(seq__27638__$1);
var G__27739 = null;
var G__27740 = (0);
var G__27741 = (0);
seq__27638 = G__27738;
chunk__27639 = G__27739;
count__27640 = G__27740;
i__27641 = G__27741;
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
var seq__27677 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,value));
var chunk__27678 = null;
var count__27679 = (0);
var i__27680 = (0);
while(true){
if((i__27680 < count__27679)){
var event = chunk__27678.cljs$core$IIndexed$_nth$arity$2(null,i__27680);
re_frame.router.dispatch(event);


var G__27756 = seq__27677;
var G__27757 = chunk__27678;
var G__27758 = count__27679;
var G__27759 = (i__27680 + (1));
seq__27677 = G__27756;
chunk__27678 = G__27757;
count__27679 = G__27758;
i__27680 = G__27759;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__27677);
if(temp__5825__auto__){
var seq__27677__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__27677__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__27677__$1);
var G__27760 = cljs.core.chunk_rest(seq__27677__$1);
var G__27761 = c__5694__auto__;
var G__27762 = cljs.core.count(c__5694__auto__);
var G__27763 = (0);
seq__27677 = G__27760;
chunk__27678 = G__27761;
count__27679 = G__27762;
i__27680 = G__27763;
continue;
} else {
var event = cljs.core.first(seq__27677__$1);
re_frame.router.dispatch(event);


var G__27764 = cljs.core.next(seq__27677__$1);
var G__27765 = null;
var G__27766 = (0);
var G__27767 = (0);
seq__27677 = G__27764;
chunk__27678 = G__27765;
count__27679 = G__27766;
i__27680 = G__27767;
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
var seq__27681 = cljs.core.seq(value);
var chunk__27682 = null;
var count__27683 = (0);
var i__27684 = (0);
while(true){
if((i__27684 < count__27683)){
var event = chunk__27682.cljs$core$IIndexed$_nth$arity$2(null,i__27684);
clear_event(event);


var G__27772 = seq__27681;
var G__27773 = chunk__27682;
var G__27774 = count__27683;
var G__27775 = (i__27684 + (1));
seq__27681 = G__27772;
chunk__27682 = G__27773;
count__27683 = G__27774;
i__27684 = G__27775;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__27681);
if(temp__5825__auto__){
var seq__27681__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__27681__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__27681__$1);
var G__27777 = cljs.core.chunk_rest(seq__27681__$1);
var G__27778 = c__5694__auto__;
var G__27779 = cljs.core.count(c__5694__auto__);
var G__27780 = (0);
seq__27681 = G__27777;
chunk__27682 = G__27778;
count__27683 = G__27779;
i__27684 = G__27780;
continue;
} else {
var event = cljs.core.first(seq__27681__$1);
clear_event(event);


var G__27781 = cljs.core.next(seq__27681__$1);
var G__27782 = null;
var G__27783 = (0);
var G__27784 = (0);
seq__27681 = G__27781;
chunk__27682 = G__27782;
count__27683 = G__27783;
i__27684 = G__27784;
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
var _STAR_current_trace_STAR__orig_val__27685 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__27686 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword("reagent","quiescent","reagent/quiescent",-16138681)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__27686);

try{try{return null;
}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__27077__auto___27785 = re_frame.interop.now();
var duration__27078__auto___27786 = (end__27077__auto___27785 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
var finished__27079__auto___27787 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__27078__auto___27786,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),end__27077__auto___27785], 0));
if(re_frame.trace.validate_trace_enabled_QMARK_){
re_frame.trace.check_trace_against_schema(finished__27079__auto___27787);
} else {
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,finished__27079__auto___27787);

re_frame.trace.run_tracing_callbacks_BANG_(end__27077__auto___27785);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__27685);
}} else {
return null;
}
}
}));

//# sourceMappingURL=re_frame.fx.js.map
