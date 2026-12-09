var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./re_frame.router.js");
require("./re_frame.db.js");
require("./re_frame.interceptor.js");
require("./re_frame.interop.js");
require("./re_frame.events.js");
require("./re_frame.registrar.js");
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

$CLJS.SHADOW_ENV.setLoaded("re_frame.fx.js");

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
var temp__5825__auto___24827 = new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(effects);
if(cljs.core.truth_(temp__5825__auto___24827)){
var new_db_24828 = temp__5825__auto___24827;
var fexpr__24678_24829 = re_frame.fx.effect_handler(new cljs.core.Keyword(null,"db","db",993250759));
(fexpr__24678_24829.cljs$core$IFn$_invoke$arity$1 ? fexpr__24678_24829.cljs$core$IFn$_invoke$arity$1(new_db_24828) : fexpr__24678_24829.call(null,new_db_24828));
} else {
}

var seq__24680 = cljs.core.seq(effects_without_db);
var chunk__24681 = null;
var count__24682 = (0);
var i__24683 = (0);
while(true){
if((i__24683 < count__24682)){
var vec__24698 = chunk__24681.cljs$core$IIndexed$_nth$arity$2(null,i__24683);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24698,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24698,(1),null);
var temp__5823__auto___24833 = re_frame.fx.effect_handler(effect_key);
if(cljs.core.truth_(temp__5823__auto___24833)){
var effect_fn_24834 = temp__5823__auto___24833;
(effect_fn_24834.cljs$core$IFn$_invoke$arity$1 ? effect_fn_24834.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_24834.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?(""+"You may be trying to return a coeffect map from an event-fx handler. "+"See https://day8.github.io/re-frame/FAQs/use-cofx-as-fx/"):null)], 0));
}


var G__24835 = seq__24680;
var G__24836 = chunk__24681;
var G__24837 = count__24682;
var G__24838 = (i__24683 + (1));
seq__24680 = G__24835;
chunk__24681 = G__24836;
count__24682 = G__24837;
i__24683 = G__24838;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__24680);
if(temp__5825__auto__){
var seq__24680__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__24680__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__24680__$1);
var G__24839 = cljs.core.chunk_rest(seq__24680__$1);
var G__24840 = c__5694__auto__;
var G__24841 = cljs.core.count(c__5694__auto__);
var G__24842 = (0);
seq__24680 = G__24839;
chunk__24681 = G__24840;
count__24682 = G__24841;
i__24683 = G__24842;
continue;
} else {
var vec__24702 = cljs.core.first(seq__24680__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24702,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24702,(1),null);
var temp__5823__auto___24843 = re_frame.fx.effect_handler(effect_key);
if(cljs.core.truth_(temp__5823__auto___24843)){
var effect_fn_24844 = temp__5823__auto___24843;
(effect_fn_24844.cljs$core$IFn$_invoke$arity$1 ? effect_fn_24844.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_24844.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?(""+"You may be trying to return a coeffect map from an event-fx handler. "+"See https://day8.github.io/re-frame/FAQs/use-cofx-as-fx/"):null)], 0));
}


var G__24846 = cljs.core.next(seq__24680__$1);
var G__24847 = null;
var G__24848 = (0);
var G__24849 = (0);
seq__24680 = G__24846;
chunk__24681 = G__24847;
count__24682 = G__24848;
i__24683 = G__24849;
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
var _STAR_current_trace_STAR__orig_val__24708 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__24709 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword("event","do-fx","event/do-fx",1357330452)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__24709);

try{try{var effects = new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(context);
var effects_without_db = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(effects,new cljs.core.Keyword(null,"db","db",993250759));
var event = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(context,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"coeffects","coeffects",497912985),new cljs.core.Keyword(null,"event","event",301435442)], null));
var overrides = new cljs.core.Keyword("re-frame","fx-overrides","re-frame/fx-overrides",1984520294).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(event));
if(cljs.core.truth_(overrides)){
var _STAR_current_overrides_STAR__orig_val__24719 = re_frame.fx._STAR_current_overrides_STAR_;
var _STAR_current_overrides_STAR__temp_val__24720 = overrides;
(re_frame.fx._STAR_current_overrides_STAR_ = _STAR_current_overrides_STAR__temp_val__24720);

try{return re_frame.fx.run_effects_BANG_(effects,effects_without_db);
}finally {(re_frame.fx._STAR_current_overrides_STAR_ = _STAR_current_overrides_STAR__orig_val__24719);
}} else {
return re_frame.fx.run_effects_BANG_(effects,effects_without_db);
}
}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__24029__auto___24851 = re_frame.interop.now();
var duration__24030__auto___24852 = (end__24029__auto___24851 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
var finished__24031__auto___24853 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__24030__auto___24852,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),end__24029__auto___24851], 0));
if(re_frame.trace.validate_trace_enabled_QMARK_){
re_frame.trace.check_trace_against_schema(finished__24031__auto___24853);
} else {
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,finished__24031__auto___24853);

re_frame.trace.run_tracing_callbacks_BANG_(end__24029__auto___24851);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__24708);
}} else {
var effects = new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(context);
var effects_without_db = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(effects,new cljs.core.Keyword(null,"db","db",993250759));
var event = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(context,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"coeffects","coeffects",497912985),new cljs.core.Keyword(null,"event","event",301435442)], null));
var overrides = new cljs.core.Keyword("re-frame","fx-overrides","re-frame/fx-overrides",1984520294).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(event));
if(cljs.core.truth_(overrides)){
var _STAR_current_overrides_STAR__orig_val__24723 = re_frame.fx._STAR_current_overrides_STAR_;
var _STAR_current_overrides_STAR__temp_val__24724 = overrides;
(re_frame.fx._STAR_current_overrides_STAR_ = _STAR_current_overrides_STAR__temp_val__24724);

try{return re_frame.fx.run_effects_BANG_(effects,effects_without_db);
}finally {(re_frame.fx._STAR_current_overrides_STAR_ = _STAR_current_overrides_STAR__orig_val__24723);
}} else {
return re_frame.fx.run_effects_BANG_(effects,effects_without_db);
}
}
})], 0));
re_frame.fx.dispatch_later = (function re_frame$fx$dispatch_later(p__24725){
var map__24726 = p__24725;
var map__24726__$1 = cljs.core.__destructure_map(map__24726);
var effect = map__24726__$1;
var ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24726__$1,new cljs.core.Keyword(null,"ms","ms",-1152709733));
var dispatch = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24726__$1,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009));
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
var seq__24731 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,value));
var chunk__24732 = null;
var count__24733 = (0);
var i__24734 = (0);
while(true){
if((i__24734 < count__24733)){
var effect = chunk__24732.cljs$core$IIndexed$_nth$arity$2(null,i__24734);
re_frame.fx.dispatch_later(effect);


var G__24857 = seq__24731;
var G__24858 = chunk__24732;
var G__24859 = count__24733;
var G__24860 = (i__24734 + (1));
seq__24731 = G__24857;
chunk__24732 = G__24858;
count__24733 = G__24859;
i__24734 = G__24860;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__24731);
if(temp__5825__auto__){
var seq__24731__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__24731__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__24731__$1);
var G__24861 = cljs.core.chunk_rest(seq__24731__$1);
var G__24862 = c__5694__auto__;
var G__24863 = cljs.core.count(c__5694__auto__);
var G__24864 = (0);
seq__24731 = G__24861;
chunk__24732 = G__24862;
count__24733 = G__24863;
i__24734 = G__24864;
continue;
} else {
var effect = cljs.core.first(seq__24731__$1);
re_frame.fx.dispatch_later(effect);


var G__24865 = cljs.core.next(seq__24731__$1);
var G__24866 = null;
var G__24867 = (0);
var G__24868 = (0);
seq__24731 = G__24865;
chunk__24732 = G__24866;
count__24733 = G__24867;
i__24734 = G__24868;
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
var seq__24756 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,seq_of_effects));
var chunk__24757 = null;
var count__24758 = (0);
var i__24759 = (0);
while(true){
if((i__24759 < count__24758)){
var vec__24774 = chunk__24757.cljs$core$IIndexed$_nth$arity$2(null,i__24759);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24774,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24774,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),effect_key)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect should not contain a :db effect"], 0));
} else {
}

var temp__5823__auto___24869 = re_frame.fx.effect_handler(effect_key);
if(cljs.core.truth_(temp__5823__auto___24869)){
var effect_fn_24870 = temp__5823__auto___24869;
(effect_fn_24870.cljs$core$IFn$_invoke$arity$1 ? effect_fn_24870.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_24870.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: in \":fx\" effect found ",effect_key," which has no associated handler. Ignoring."], 0));
}


var G__24872 = seq__24756;
var G__24873 = chunk__24757;
var G__24874 = count__24758;
var G__24875 = (i__24759 + (1));
seq__24756 = G__24872;
chunk__24757 = G__24873;
count__24758 = G__24874;
i__24759 = G__24875;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__24756);
if(temp__5825__auto__){
var seq__24756__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__24756__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__24756__$1);
var G__24876 = cljs.core.chunk_rest(seq__24756__$1);
var G__24877 = c__5694__auto__;
var G__24878 = cljs.core.count(c__5694__auto__);
var G__24879 = (0);
seq__24756 = G__24876;
chunk__24757 = G__24877;
count__24758 = G__24878;
i__24759 = G__24879;
continue;
} else {
var vec__24782 = cljs.core.first(seq__24756__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24782,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24782,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),effect_key)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect should not contain a :db effect"], 0));
} else {
}

var temp__5823__auto___24881 = re_frame.fx.effect_handler(effect_key);
if(cljs.core.truth_(temp__5823__auto___24881)){
var effect_fn_24882 = temp__5823__auto___24881;
(effect_fn_24882.cljs$core$IFn$_invoke$arity$1 ? effect_fn_24882.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_24882.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: in \":fx\" effect found ",effect_key," which has no associated handler. Ignoring."], 0));
}


var G__24883 = cljs.core.next(seq__24756__$1);
var G__24884 = null;
var G__24885 = (0);
var G__24886 = (0);
seq__24756 = G__24883;
chunk__24757 = G__24884;
count__24758 = G__24885;
i__24759 = G__24886;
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
var seq__24805 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,value));
var chunk__24806 = null;
var count__24807 = (0);
var i__24808 = (0);
while(true){
if((i__24808 < count__24807)){
var event = chunk__24806.cljs$core$IIndexed$_nth$arity$2(null,i__24808);
re_frame.router.dispatch(event);


var G__24887 = seq__24805;
var G__24888 = chunk__24806;
var G__24889 = count__24807;
var G__24890 = (i__24808 + (1));
seq__24805 = G__24887;
chunk__24806 = G__24888;
count__24807 = G__24889;
i__24808 = G__24890;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__24805);
if(temp__5825__auto__){
var seq__24805__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__24805__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__24805__$1);
var G__24891 = cljs.core.chunk_rest(seq__24805__$1);
var G__24892 = c__5694__auto__;
var G__24893 = cljs.core.count(c__5694__auto__);
var G__24894 = (0);
seq__24805 = G__24891;
chunk__24806 = G__24892;
count__24807 = G__24893;
i__24808 = G__24894;
continue;
} else {
var event = cljs.core.first(seq__24805__$1);
re_frame.router.dispatch(event);


var G__24895 = cljs.core.next(seq__24805__$1);
var G__24896 = null;
var G__24897 = (0);
var G__24898 = (0);
seq__24805 = G__24895;
chunk__24806 = G__24896;
count__24807 = G__24897;
i__24808 = G__24898;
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
var seq__24816 = cljs.core.seq(value);
var chunk__24817 = null;
var count__24818 = (0);
var i__24819 = (0);
while(true){
if((i__24819 < count__24818)){
var event = chunk__24817.cljs$core$IIndexed$_nth$arity$2(null,i__24819);
clear_event(event);


var G__24899 = seq__24816;
var G__24900 = chunk__24817;
var G__24901 = count__24818;
var G__24902 = (i__24819 + (1));
seq__24816 = G__24899;
chunk__24817 = G__24900;
count__24818 = G__24901;
i__24819 = G__24902;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__24816);
if(temp__5825__auto__){
var seq__24816__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__24816__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__24816__$1);
var G__24903 = cljs.core.chunk_rest(seq__24816__$1);
var G__24904 = c__5694__auto__;
var G__24905 = cljs.core.count(c__5694__auto__);
var G__24906 = (0);
seq__24816 = G__24903;
chunk__24817 = G__24904;
count__24818 = G__24905;
i__24819 = G__24906;
continue;
} else {
var event = cljs.core.first(seq__24816__$1);
clear_event(event);


var G__24907 = cljs.core.next(seq__24816__$1);
var G__24908 = null;
var G__24909 = (0);
var G__24910 = (0);
seq__24816 = G__24907;
chunk__24817 = G__24908;
count__24818 = G__24909;
i__24819 = G__24910;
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
var _STAR_current_trace_STAR__orig_val__24821 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__24822 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword("reagent","quiescent","reagent/quiescent",-16138681)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__24822);

try{try{return null;
}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__24029__auto___24911 = re_frame.interop.now();
var duration__24030__auto___24912 = (end__24029__auto___24911 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
var finished__24031__auto___24913 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__24030__auto___24912,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),end__24029__auto___24911], 0));
if(re_frame.trace.validate_trace_enabled_QMARK_){
re_frame.trace.check_trace_against_schema(finished__24031__auto___24913);
} else {
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,finished__24031__auto___24913);

re_frame.trace.run_tracing_callbacks_BANG_(end__24029__auto___24911);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__24821);
}} else {
return null;
}
}
}));

//# sourceMappingURL=re_frame.fx.js.map
