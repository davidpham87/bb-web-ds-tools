import "./cljs_env.js";
import "./cljs.core.js";
import "./goog.async.nexttick.js";
import "./shadow.grove.protocols.js";
goog.provide('shadow.grove.runtime');
if((typeof shadow !== 'undefined') && (typeof shadow.grove !== 'undefined') && (typeof shadow.grove.runtime !== 'undefined') && (typeof shadow.grove.runtime.known_runtimes_ref !== 'undefined')){
} else {
shadow.grove.runtime.known_runtimes_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}
shadow.grove.runtime.ref_QMARK_ = (function shadow$grove$runtime$ref_QMARK_(x){
var and__5160__auto__ = (x instanceof cljs.core.Atom);
if(and__5160__auto__){
return new cljs.core.Keyword("shadow.grove","runtime","shadow.grove/runtime",-1898524983).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(x));
} else {
return and__5160__auto__;
}
});
if((typeof shadow !== 'undefined') && (typeof shadow.grove !== 'undefined') && (typeof shadow.grove.runtime !== 'undefined') && (typeof shadow.grove.runtime.id_seq !== 'undefined')){
} else {
shadow.grove.runtime.id_seq = cljs.core.volatile_BANG_((0));
}
shadow.grove.runtime.next_id = (function shadow$grove$runtime$next_id(){
return shadow.grove.runtime.id_seq.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,(shadow.grove.runtime.id_seq.cljs$core$IDeref$_deref$arity$1(null) + (1)));
});
if((typeof shadow !== 'undefined') && (typeof shadow.grove !== 'undefined') && (typeof shadow.grove.runtime !== 'undefined') && (typeof shadow.grove.runtime.ticker !== 'undefined')){
} else {
shadow.grove.runtime.ticker = Promise.resolve(null);
}
shadow.grove.runtime.next_tick = (function shadow$grove$runtime$next_tick(callback){
return goog.async.nextTick(callback);
});
shadow.grove.runtime.microtask = (function shadow$grove$runtime$microtask(callback){
return shadow.grove.runtime.ticker.then(callback);
});
shadow.grove.runtime._STAR_env_STAR_ = null;
shadow.grove.runtime._STAR_slot_provider_STAR_ = null;
shadow.grove.runtime._STAR_slot_idx_STAR_ = null;
shadow.grove.runtime._STAR_slot_value_STAR_ = new cljs.core.Keyword("shadow.grove.runtime","pending","shadow.grove.runtime/pending",373379514);
shadow.grove.runtime._STAR_claimed_STAR_ = null;
shadow.grove.runtime._STAR_ready_STAR_ = true;

/**
* @constructor
 * @implements {shadow.grove.protocols.IInvalidateSlot}
 * @implements {cljs.core.IReset}
 * @implements {cljs.core.ISwap}
 * @implements {cljs.core.IDeref}
*/
shadow.grove.runtime.SlotRef = (function (provider,idx,state,cleanup){
this.provider = provider;
this.idx = idx;
this.state = state;
this.cleanup = cleanup;
this.cljs$lang$protocol_mask$partition0$ = 32768;
this.cljs$lang$protocol_mask$partition1$ = 98304;
});
(shadow.grove.runtime.SlotRef.prototype.shadow$grove$protocols$IInvalidateSlot$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.grove.runtime.SlotRef.prototype.shadow$grove$protocols$IInvalidateSlot$invalidate_BANG_$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return shadow.grove.protocols._invalidate_slot_BANG_(self__.provider,self__.idx);
}));

(shadow.grove.runtime.SlotRef.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.state;
}));

(shadow.grove.runtime.SlotRef.prototype.cljs$core$IReset$_reset_BANG_$arity$2 = (function (this$,nval){
var self__ = this;
var this$__$1 = this;
var oval_80232 = self__.state;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(oval_80232,nval)){
(self__.state = nval);

if((shadow.grove.runtime._STAR_slot_provider_STAR_ === self__.provider)){
} else {
if((self__.idx === shadow.grove.runtime._STAR_slot_idx_STAR_)){
} else {
this$__$1.shadow$grove$protocols$IInvalidateSlot$invalidate_BANG_$arity$1(null);
}
}
} else {
}

return nval;
}));

(shadow.grove.runtime.SlotRef.prototype.cljs$core$ISwap$_swap_BANG_$arity$2 = (function (this$,f){
var self__ = this;
var this$__$1 = this;
return this$__$1.cljs$core$IReset$_reset_BANG_$arity$2(null,(f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(self__.state) : f.call(null,self__.state)));
}));

(shadow.grove.runtime.SlotRef.prototype.cljs$core$ISwap$_swap_BANG_$arity$3 = (function (this$,f,a){
var self__ = this;
var this$__$1 = this;
return this$__$1.cljs$core$IReset$_reset_BANG_$arity$2(null,(f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(self__.state,a) : f.call(null,self__.state,a)));
}));

(shadow.grove.runtime.SlotRef.prototype.cljs$core$ISwap$_swap_BANG_$arity$4 = (function (this$,f,a,b){
var self__ = this;
var this$__$1 = this;
return this$__$1.cljs$core$IReset$_reset_BANG_$arity$2(null,(f.cljs$core$IFn$_invoke$arity$3 ? f.cljs$core$IFn$_invoke$arity$3(self__.state,a,b) : f.call(null,self__.state,a,b)));
}));

(shadow.grove.runtime.SlotRef.prototype.cljs$core$ISwap$_swap_BANG_$arity$5 = (function (this$,f,a,b,xs){
var self__ = this;
var this$__$1 = this;
return this$__$1.cljs$core$IReset$_reset_BANG_$arity$2(null,cljs.core.apply.cljs$core$IFn$_invoke$arity$5(f,self__.state,a,b,xs));
}));

(shadow.grove.runtime.SlotRef.getBasis = (function (){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"provider","provider",1338474627,null),new cljs.core.Symbol(null,"idx","idx",-1600747296,null),cljs.core.with_meta(new cljs.core.Symbol(null,"state","state",-348086572,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"cleanup","cleanup",-1608658810,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null))], null);
}));

(shadow.grove.runtime.SlotRef.cljs$lang$type = true);

(shadow.grove.runtime.SlotRef.cljs$lang$ctorStr = "shadow.grove.runtime/SlotRef");

(shadow.grove.runtime.SlotRef.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.grove.runtime/SlotRef");
}));

/**
 * Positional factory function for shadow.grove.runtime/SlotRef.
 */
shadow.grove.runtime.__GT_SlotRef = (function shadow$grove$runtime$__GT_SlotRef(provider,idx,state,cleanup){
return (new shadow.grove.runtime.SlotRef(provider,idx,state,cleanup));
});

shadow.grove.runtime.claim_slot_BANG_ = (function shadow$grove$runtime$claim_slot_BANG_(claim_id){
if(cljs.core.truth_(shadow.grove.runtime._STAR_slot_provider_STAR_)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("can only be used in component bind",cljs.core.PersistentArrayMap.EMPTY);
}

if(cljs.core.not(shadow.grove.runtime._STAR_claimed_STAR_)){
(shadow.grove.runtime._STAR_claimed_STAR_ = claim_id);
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("slot already claimed",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"idx","idx",1053688473),shadow.grove.runtime._STAR_slot_idx_STAR_,new cljs.core.Keyword(null,"claimed","claimed",-1569508946),shadow.grove.runtime._STAR_claimed_STAR_,new cljs.core.Keyword(null,"attempt","attempt",1611761308),claim_id], null));
}

return shadow.grove.protocols._init_slot_ref(shadow.grove.runtime._STAR_slot_provider_STAR_,shadow.grove.runtime._STAR_slot_idx_STAR_);
});
/**
 * creates the ref a slot provider returns from gp/-init-slot-ref for slot idx
 */
shadow.grove.runtime.slot_ref = (function shadow$grove$runtime$slot_ref(provider,idx){
return (new shadow.grove.runtime.SlotRef(provider,idx,null,null));
});
/**
 * calls (f) as slot idx of provider, the way a component runs a bind, so claiming
 * helpers (sg/kv-lookup, sg/query, ...) work inside it. prev-value is what sg/suspend!
 * returns. returns the result of (f), or ::suspended if it called sg/suspend!
 */
shadow.grove.runtime.run_slot = (function shadow$grove$runtime$run_slot(provider,idx,env,prev_value,f){
var _STAR_slot_provider_STAR__orig_val__80219 = shadow.grove.runtime._STAR_slot_provider_STAR_;
var _STAR_env_STAR__orig_val__80220 = shadow.grove.runtime._STAR_env_STAR_;
var _STAR_slot_idx_STAR__orig_val__80221 = shadow.grove.runtime._STAR_slot_idx_STAR_;
var _STAR_slot_value_STAR__orig_val__80222 = shadow.grove.runtime._STAR_slot_value_STAR_;
var _STAR_claimed_STAR__orig_val__80223 = shadow.grove.runtime._STAR_claimed_STAR_;
var _STAR_ready_STAR__orig_val__80224 = shadow.grove.runtime._STAR_ready_STAR_;
var _STAR_slot_provider_STAR__temp_val__80225 = provider;
var _STAR_env_STAR__temp_val__80226 = env;
var _STAR_slot_idx_STAR__temp_val__80227 = idx;
var _STAR_slot_value_STAR__temp_val__80228 = prev_value;
var _STAR_claimed_STAR__temp_val__80229 = false;
var _STAR_ready_STAR__temp_val__80230 = true;
(shadow.grove.runtime._STAR_slot_provider_STAR_ = _STAR_slot_provider_STAR__temp_val__80225);

(shadow.grove.runtime._STAR_env_STAR_ = _STAR_env_STAR__temp_val__80226);

(shadow.grove.runtime._STAR_slot_idx_STAR_ = _STAR_slot_idx_STAR__temp_val__80227);

(shadow.grove.runtime._STAR_slot_value_STAR_ = _STAR_slot_value_STAR__temp_val__80228);

(shadow.grove.runtime._STAR_claimed_STAR_ = _STAR_claimed_STAR__temp_val__80229);

(shadow.grove.runtime._STAR_ready_STAR_ = _STAR_ready_STAR__temp_val__80230);

try{var result = (f.cljs$core$IFn$_invoke$arity$0 ? f.cljs$core$IFn$_invoke$arity$0() : f.call(null));
if(cljs.core.truth_(shadow.grove.runtime._STAR_ready_STAR_)){
return result;
} else {
return new cljs.core.Keyword("shadow.grove.runtime","suspended","shadow.grove.runtime/suspended",1995922654);
}
}finally {(shadow.grove.runtime._STAR_ready_STAR_ = _STAR_ready_STAR__orig_val__80224);

(shadow.grove.runtime._STAR_claimed_STAR_ = _STAR_claimed_STAR__orig_val__80223);

(shadow.grove.runtime._STAR_slot_value_STAR_ = _STAR_slot_value_STAR__orig_val__80222);

(shadow.grove.runtime._STAR_slot_idx_STAR_ = _STAR_slot_idx_STAR__orig_val__80221);

(shadow.grove.runtime._STAR_env_STAR_ = _STAR_env_STAR__orig_val__80220);

(shadow.grove.runtime._STAR_slot_provider_STAR_ = _STAR_slot_provider_STAR__orig_val__80219);
}});
/**
 * runs the cleanup registered for ref (comp/set-cleanup!) with its value, once.
 * slot providers call it when they are destroyed, so claims release what they hold
 */
shadow.grove.runtime.cleanup_slot_ref_BANG_ = (function shadow$grove$runtime$cleanup_slot_ref_BANG_(ref){
var temp__5829__auto__ = ref.cleanup;
if((temp__5829__auto__ == null)){
return null;
} else {
var cleanup = temp__5829__auto__;
(ref.cleanup = null);

var G__80231 = ref.state;
return (cleanup.cljs$core$IFn$_invoke$arity$1 ? cleanup.cljs$core$IFn$_invoke$arity$1(G__80231) : cleanup.call(null,G__80231));
}
});

//# sourceMappingURL=shadow.grove.runtime.js.map
