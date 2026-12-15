import "./cljs_env.js";
import "./cljs.core.js";
import "./goog.object.object.js";
import "./shadow.cljs.modern.js";
import "./shadow.arborist.js";
import "./shadow.arborist.common.js";
import "./shadow.arborist.protocols.js";
import "./shadow.arborist.attributes.js";
import "./shadow.grove.trace.js";
import "./shadow.grove.runtime.js";
import "./shadow.grove.protocols.js";
goog.provide('shadow.grove.components');
goog.scope(function(){
  shadow.grove.components.goog$module$goog$object = goog.module.get('goog.object');
});
/**
 * @define {boolean}
 */
shadow.grove.components.DEBUG = goog.define("shadow.grove.components.DEBUG",goog.DEBUG);
if((typeof shadow !== 'undefined') && (typeof shadow.grove !== 'undefined') && (typeof shadow.grove.components !== 'undefined') && (typeof shadow.grove.components.components_ref !== 'undefined')){
} else {
shadow.grove.components.components_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}
if((typeof shadow !== 'undefined') && (typeof shadow.grove !== 'undefined') && (typeof shadow.grove.components !== 'undefined') && (typeof shadow.grove.components.instances_ref !== 'undefined')){
} else {
shadow.grove.components.instances_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}
shadow.grove.components.debug_find_roots = (function shadow$grove$components$debug_find_roots(){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (all,instance){
if(cljs.core.truth_(new cljs.core.Keyword("shadow.grove.components","parent","shadow.grove.components/parent",522357606).cljs$core$IFn$_invoke$arity$1(instance.component_env))){
return all;
} else {
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(all,instance);
}
}),cljs.core.PersistentVector.EMPTY,cljs.core.vals(cljs.core.deref(shadow.grove.components.instances_ref)));
});
shadow.grove.components.debug_component_seq = (function shadow$grove$components$debug_component_seq(var_args){
var G__80333 = arguments.length;
switch (G__80333) {
case 0:
return shadow.grove.components.debug_component_seq.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return shadow.grove.components.debug_component_seq.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.grove.components.debug_component_seq.cljs$core$IFn$_invoke$arity$0 = (function (){
return shadow.grove.components.debug_component_seq.cljs$core$IFn$_invoke$arity$1(cljs.core.first(shadow.grove.components.debug_find_roots()));
}));

(shadow.grove.components.debug_component_seq.cljs$core$IFn$_invoke$arity$1 = (function (root){
return cljs.core.tree_seq((function (component){
return true;
}),(function (component){
return component.child_components;
}),root);
}));

(shadow.grove.components.debug_component_seq.cljs$lang$maxFixedArity = 1);

shadow.grove.components.debug_find_suspended = (function shadow$grove$components$debug_find_suspended(){
return cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__80334_SHARP_){
return p1__80334_SHARP_.suspended_QMARK_;
}),shadow.grove.components.debug_component_seq.cljs$core$IFn$_invoke$arity$0()));
});
shadow.grove.components.get_component = (function shadow$grove$components$get_component(env){
return new cljs.core.Keyword("shadow.grove.components","component","shadow.grove.components/component",-1606419021).cljs$core$IFn$_invoke$arity$1(env);
});
shadow.grove.components.mark_all_dirty_BANG_ = (function shadow$grove$components$mark_all_dirty_BANG_(){
var seq__80335 = cljs.core.seq(cljs.core.vals(cljs.core.deref(shadow.grove.components.instances_ref)));
var chunk__80336 = null;
var count__80337 = (0);
var i__80338 = (0);
while(true){
if((i__80338 < count__80337)){
var comp = chunk__80336.cljs$core$IIndexed$_nth$arity$2(null,i__80338);
comp.set_render_required_BANG_();


var G__80445 = seq__80335;
var G__80446 = chunk__80336;
var G__80447 = count__80337;
var G__80448 = (i__80338 + (1));
seq__80335 = G__80445;
chunk__80336 = G__80446;
count__80337 = G__80447;
i__80338 = G__80448;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__80335);
if(temp__5825__auto__){
var seq__80335__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__80335__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__80335__$1);
var G__80449 = cljs.core.chunk_rest(seq__80335__$1);
var G__80450 = c__5694__auto__;
var G__80451 = cljs.core.count(c__5694__auto__);
var G__80452 = (0);
seq__80335 = G__80449;
chunk__80336 = G__80450;
count__80337 = G__80451;
i__80338 = G__80452;
continue;
} else {
var comp = cljs.core.first(seq__80335__$1);
comp.set_render_required_BANG_();


var G__80453 = cljs.core.next(seq__80335__$1);
var G__80454 = null;
var G__80455 = (0);
var G__80456 = (0);
seq__80335 = G__80453;
chunk__80336 = G__80454;
count__80337 = G__80455;
i__80338 = G__80456;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.grove.components.check_arity_BANG_ = (function shadow$grove$components$check_arity_BANG_(config,n){
if((n >= config.min_args)){
return null;
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+"component "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(config.component_name)+" expected at least "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(config.min_args)+" arguments, got "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)))+"\n"+"(>= n (.-min-args config))")));
}
});
(shadow.grove.protocols.ComponentConfig.prototype.cljs$core$IFn$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.grove.protocols.ComponentConfig.prototype.call = (function (unused__2830__auto__){
var self__ = this;
var G__80340 = (arguments.length - (1));
switch (G__80340) {
case (0):
return self__.cljs$core$IFn$_invoke$arity$0();

break;
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
case (2):
return self__.cljs$core$IFn$_invoke$arity$2((arguments[(1)]),(arguments[(2)]));

break;
case (3):
return self__.cljs$core$IFn$_invoke$arity$3((arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case (4):
return self__.cljs$core$IFn$_invoke$arity$4((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case (5):
return self__.cljs$core$IFn$_invoke$arity$5((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
case (6):
return self__.cljs$core$IFn$_invoke$arity$6((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(shadow.grove.protocols.ComponentConfig.prototype.apply = (function (self__,args80339){
var self____$1 = this;
var args__2831__auto__ = cljs.core.aclone(args80339);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__2831__auto__.length > (20)))?(function (){var G__80341 = args__2831__auto__.slice((0),(20));
G__80341.push(args__2831__auto__.slice((20)));

return G__80341;
})():args__2831__auto__)));
}));

(shadow.grove.protocols.ComponentConfig.prototype.cljs$core$IFn$_invoke$arity$0 = (function (){
var this$ = this;
shadow.grove.components.check_arity_BANG_(this$,(0));

return (new shadow.grove.components.ComponentInit(this$,this$.args_fn()));
}));

(shadow.grove.protocols.ComponentConfig.prototype.cljs$core$IFn$_invoke$arity$1 = (function (a1){
var this$ = this;
shadow.grove.components.check_arity_BANG_(this$,(1));

return (new shadow.grove.components.ComponentInit(this$,this$.args_fn(a1)));
}));

(shadow.grove.protocols.ComponentConfig.prototype.cljs$core$IFn$_invoke$arity$2 = (function (a1,a2){
var this$ = this;
shadow.grove.components.check_arity_BANG_(this$,(2));

return (new shadow.grove.components.ComponentInit(this$,this$.args_fn(a1,a2)));
}));

(shadow.grove.protocols.ComponentConfig.prototype.cljs$core$IFn$_invoke$arity$3 = (function (a1,a2,a3){
var this$ = this;
shadow.grove.components.check_arity_BANG_(this$,(3));

return (new shadow.grove.components.ComponentInit(this$,this$.args_fn(a1,a2,a3)));
}));

(shadow.grove.protocols.ComponentConfig.prototype.cljs$core$IFn$_invoke$arity$4 = (function (a1,a2,a3,a4){
var this$ = this;
shadow.grove.components.check_arity_BANG_(this$,(4));

return (new shadow.grove.components.ComponentInit(this$,this$.args_fn(a1,a2,a3,a4)));
}));

(shadow.grove.protocols.ComponentConfig.prototype.cljs$core$IFn$_invoke$arity$5 = (function (a1,a2,a3,a4,a5){
var this$ = this;
shadow.grove.components.check_arity_BANG_(this$,(5));

return (new shadow.grove.components.ComponentInit(this$,this$.args_fn(a1,a2,a3,a4,a5)));
}));

(shadow.grove.protocols.ComponentConfig.prototype.cljs$core$IFn$_invoke$arity$6 = (function (a1,a2,a3,a4,a5,a6){
var this$ = this;
shadow.grove.components.check_arity_BANG_(this$,(6));

return (new shadow.grove.components.ComponentInit(this$,this$.args_fn(a1,a2,a3,a4,a5,a6)));
}));
shadow.grove.components.component_config_QMARK_ = (function shadow$grove$components$component_config_QMARK_(x){
return (x instanceof shadow.grove.protocols.ComponentConfig);
});
shadow.grove.components.safe_inc = (function shadow$grove$components$safe_inc(x){
if((x == null)){
return (0);
} else {
return (x + (1));
}
});
shadow.grove.components.sort_fn = (function shadow$grove$components$sort_fn(a,b){
return cljs.core.compare(new cljs.core.Keyword("shadow.grove.components","depth","shadow.grove.components/depth",-20661449).cljs$core$IFn$_invoke$arity$1(a.component_env),new cljs.core.Keyword("shadow.grove.components","depth","shadow.grove.components/depth",-20661449).cljs$core$IFn$_invoke$arity$1(b.component_env));
});
shadow.grove.components.find_first_set_bit_idx = (function shadow$grove$components$find_first_set_bit_idx(search){
if((!((search === (0))))){
} else {
throw (new Error("Assert failed: (not (zero? search))"));
}

var search__$1 = search;
var idx = (0);
while(true){
if(((1) === (search__$1 & (1)))){
return idx;
} else {
var G__80458 = (search__$1 >> (1));
var G__80459 = (idx + (1));
search__$1 = G__80458;
idx = G__80459;
continue;
}
break;
}
});
shadow.grove.components.handle_error_state_BANG_ = (function shadow$grove$components$handle_error_state_BANG_(component,ex){
console.error("component failed to render",component);

return console.error(ex);
});
shadow.grove.components.ManagedComponent = class shadow$grove$components$ManagedComponent {
  constructor(G__80344,G__80345,G__80346) {
var e_80460 = G__80344;
var c_80461 = G__80345;
var a_80462 = G__80346;
var self__ = this;
(self__.current_idx = ((0) | 0));

(self__.on_destroy = cljs.core.PersistentArrayMap.EMPTY);

(self__.after_render = cljs.core.PersistentArrayMap.EMPTY);

(self__.after_render_cleanup = cljs.core.PersistentArrayMap.EMPTY);

(self__.before_render = cljs.core.PersistentArrayMap.EMPTY);

(self__.slot_refs = cljs.core.PersistentArrayMap.EMPTY);

(self__.dirty_from_args = ((0) | 0));

(self__.dirty_slots = ((0) | 0));

(self__.updated_slots = ((0) | 0));

(self__.needs_render_QMARK_ = true);

(self__.work_set = (new Set()));

(self__.parent_env = e_80460);

(self__.config = c_80461);

(self__.args = a_80462);

(self__.scheduler = new cljs.core.Keyword("shadow.grove","scheduler","shadow.grove/scheduler",905620149).cljs$core$IFn$_invoke$arity$1(self__.parent_env));

if(shadow.grove.components.DEBUG){
(self__.child_components = (new Set()));

var temp__5829__auto___80463 = new cljs.core.Keyword("shadow.grove.components","component","shadow.grove.components/component",-1606419021).cljs$core$IFn$_invoke$arity$1(self__.parent_env);
if((temp__5829__auto___80463 == null)){
} else {
var parent_80464 = temp__5829__auto___80463;
parent_80464.child_components.add(self__);
}
} else {
}

(self__.component_env = cljs.core.persistent_BANG_(cljs.core.assoc_BANG_.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_BANG_.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_BANG_.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_BANG_.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_BANG_.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_BANG_.cljs$core$IFn$_invoke$arity$3(cljs.core.transient$(self__.parent_env),new cljs.core.Keyword("shadow.grove.components","depth","shadow.grove.components/depth",-20661449),shadow.grove.components.safe_inc(new cljs.core.Keyword("shadow.grove.components","depth","shadow.grove.components/depth",-20661449).cljs$core$IFn$_invoke$arity$1(self__.parent_env))),new cljs.core.Keyword("shadow.grove.components","parent","shadow.grove.components/parent",522357606),new cljs.core.Keyword("shadow.grove.components","component","shadow.grove.components/component",-1606419021).cljs$core$IFn$_invoke$arity$1(self__.parent_env)),new cljs.core.Keyword("shadow.arborist.protocols","dom-event-handler","shadow.arborist.protocols/dom-event-handler",-755471285),self__),new cljs.core.Keyword("shadow.grove.components","component","shadow.grove.components/component",-1606419021),self__),new cljs.core.Keyword("shadow.grove.components","event-target","shadow.grove.components/event-target",-649187734),self__),new cljs.core.Keyword("shadow.grove","scheduler","shadow.grove/scheduler",905620149),self__)));

if(shadow.grove.components.DEBUG){
var id_80466 = shadow.grove.runtime.next_id();
(self__.instance_id = id_80466);

shadow.grove.trace.component_create(self__);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(shadow.grove.components.instances_ref,cljs.core.assoc,id_80466,self__);

(self__.marker_before = (function (){var G__80347 = document.createComment((""+"component: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.config.component_name)));
(G__80347.shadow$instance = self__);

return G__80347;
})());

(self__.marker_after = (function (){var G__80348 = document.createComment((""+"/component: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.config.component_name)));
(G__80348.shadow$instance = self__);

return G__80348;
})());
} else {
}

var temp__5829__auto___80467 = self__.config.refs;
if((temp__5829__auto___80467 == null)){
} else {
var ref_fns_80468 = temp__5829__auto___80467;
(self__.ref_values = (new Array(ref_fns_80468.length)));

var n__5762__auto___80469 = ref_fns_80468.length;
var idx_80470 = (0);
while(true){
if((idx_80470 < n__5762__auto___80469)){
var init_80471 = (function (){var fexpr__80349 = (ref_fns_80468[idx_80470]);
return (fexpr__80349.cljs$core$IFn$_invoke$arity$1 ? fexpr__80349.cljs$core$IFn$_invoke$arity$1(self__) : fexpr__80349.call(null,self__));
})();
var val_80472 = (((((!((init_80471 == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === init_80471.shadow$grove$protocols$IRefInit$))))?true:(((!init_80471.cljs$lang$protocol_mask$partition$))?cljs.core.native_satisfies_QMARK_(shadow.grove.protocols.IRefInit,init_80471):false)):cljs.core.native_satisfies_QMARK_(shadow.grove.protocols.IRefInit,init_80471)))?shadow.grove.protocols._ref_init(init_80471,self__.component_env):init_80471);
(self__.ref_values[idx_80470] = val_80472);

if((((!((val_80472 == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === val_80472.shadow$grove$protocols$IRefRender$))))?true:(((!val_80472.cljs$lang$protocol_mask$partition$))?cljs.core.native_satisfies_QMARK_(shadow.grove.protocols.IRefRender,val_80472):false)):cljs.core.native_satisfies_QMARK_(shadow.grove.protocols.IRefRender,val_80472))){
if((self__.ref_render == null)){
(self__.ref_render = []);
} else {
}

self__.ref_render.push(val_80472);
} else {
}

var G__80473 = (idx_80470 + (1));
idx_80470 = G__80473;
continue;
} else {
}
break;
}
}

(self__.root = shadow.arborist.common.managed_root(self__.component_env));

(self__.dirty_slots = self__.config.slot_init_bits);

(self__.slot_values = (new Array(self__.config.slots.length)));
  }
};
(shadow.grove.components.ManagedComponent.prototype.cljs$core$IHash$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.grove.components.ManagedComponent.prototype.cljs$core$IHash$_hash$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return goog.getUid(this$__$1);
}));

(shadow.grove.components.ManagedComponent.prototype.shadow$arborist$protocols$IManaged$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.grove.components.ManagedComponent.prototype.shadow$arborist$protocols$IManaged$dom_first$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
if(shadow.grove.components.DEBUG){
return this$__$1.marker_before;
} else {
return shadow.arborist.protocols.dom_first(self__.root);
}
}));

(shadow.grove.components.ManagedComponent.prototype.shadow$arborist$protocols$IManaged$dom_insert$arity$3 = (function (this$,parent,anchor){
var self__ = this;
var this$__$1 = this;
if(shadow.grove.components.DEBUG){
parent.insertBefore(this$__$1.marker_before,anchor);
} else {
}

shadow.arborist.protocols.dom_insert(self__.root,parent,anchor);

if(shadow.grove.components.DEBUG){
return parent.insertBefore(this$__$1.marker_after,anchor);
} else {
return null;
}
}));

(shadow.grove.components.ManagedComponent.prototype.shadow$arborist$protocols$IManaged$dom_entered_BANG_$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
(self__.dom_entered_QMARK_ = true);

shadow.arborist.protocols.dom_entered_BANG_(self__.root);

return this$__$1.did_update_BANG_(true);
}));

(shadow.grove.components.ManagedComponent.prototype.shadow$arborist$protocols$IManaged$supports_QMARK_$arity$2 = (function (this$,next){
var self__ = this;
var this$__$1 = this;
var and__5160__auto__ = shadow.grove.components.component_init_QMARK_(next);
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = (function (){var other = next.component;
return (self__.config === other);
})();
if(and__5160__auto____$1){
var and__5160__auto____$2 = (function (){var stable_args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.config.opts,new cljs.core.Keyword("shadow.grove.components","stable-args","shadow.grove.components/stable-args",691139503));
var or__5162__auto__ = (stable_args == null);
if(or__5162__auto__){
return or__5162__auto__;
} else {
var old_args = self__.args;
var new_args = next.args;
return cljs.core.every_QMARK_((function (p1__80342_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(old_args,p1__80342_SHARP_),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(new_args,p1__80342_SHARP_));
}),stable_args);
}
})();
if(and__5160__auto____$2){
var custom_check = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.config.opts,new cljs.core.Keyword(null,"supports?","supports?",1642448130));
var or__5162__auto__ = (custom_check == null);
if(or__5162__auto__){
return or__5162__auto__;
} else {
var G__80352 = self__.args;
var G__80353 = next.args;
return (custom_check.cljs$core$IFn$_invoke$arity$2 ? custom_check.cljs$core$IFn$_invoke$arity$2(G__80352,G__80353) : custom_check.call(null,G__80352,G__80353));
}
} else {
return and__5160__auto____$2;
}
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
}));

(shadow.grove.components.ManagedComponent.prototype.shadow$arborist$protocols$IManaged$dom_sync_BANG_$arity$2 = (function (this$,next){
var self__ = this;
var this$__$1 = this;
self__.config.check_args_fn(this$__$1,self__.args,next.args);

(self__.args = next.args);

var t_80474 = shadow.grove.trace.component_dom_sync(this$__$1,self__.dirty_from_args,self__.dirty_slots);
this$__$1.run_own_work_BANG_();

this$__$1.run_work_set_BANG_();

shadow.grove.trace.component_dom_sync_done(this$__$1,t_80474);

return undefined;
}));

(shadow.grove.components.ManagedComponent.prototype.shadow$arborist$protocols$IManaged$destroy_BANG_$arity$2 = (function (this$,dom_remove_QMARK_){
var self__ = this;
var this$__$1 = this;
this$__$1.unschedule_BANG_();

if(shadow.grove.components.DEBUG){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(shadow.grove.components.instances_ref,cljs.core.dissoc,this$__$1.instance_id);

var temp__5829__auto___80475 = new cljs.core.Keyword("shadow.grove.components","parent","shadow.grove.components/parent",522357606).cljs$core$IFn$_invoke$arity$1(self__.component_env);
if((temp__5829__auto___80475 == null)){
} else {
var parent_80476 = temp__5829__auto___80475;
parent_80476.child_components.delete(this$__$1);
}

if(dom_remove_QMARK_){
this$__$1.marker_before.remove();

this$__$1.marker_after.remove();
} else {
}
} else {
}

(self__.destroyed_QMARK_ = true);

self__.slot_refs.cljs$core$IKVReduce$_kv_reduce$arity$3(null,(function (_,slot_idx,ref){
var temp__5829__auto__ = ref.cleanup;
if((temp__5829__auto__ == null)){
return null;
} else {
var cleanup = temp__5829__auto__;
var t_80477 = shadow.grove.trace.component_slot_cleanup(this$__$1,slot_idx);
var G__80354_80478 = cljs.core.deref(ref);
(cleanup.cljs$core$IFn$_invoke$arity$1 ? cleanup.cljs$core$IFn$_invoke$arity$1(G__80354_80478) : cleanup.call(null,G__80354_80478));

shadow.grove.trace.component_slot_cleanup_done(this$__$1,slot_idx,t_80477);

return undefined;
}
}),null);

if(cljs.core.seq(self__.after_render_cleanup)){
var t_80479 = shadow.grove.trace.component_after_render_cleanup(this$__$1);
self__.after_render_cleanup.cljs$core$IKVReduce$_kv_reduce$arity$3(null,(function (_,ref,callback){
return (callback.cljs$core$IFn$_invoke$arity$0 ? callback.cljs$core$IFn$_invoke$arity$0() : callback.call(null));
}),null);

shadow.grove.trace.component_after_render_cleanup_done(this$__$1,t_80479);
} else {
}

var t_80480 = shadow.grove.trace.component_destroy(this$__$1);
shadow.arborist.protocols.destroy_BANG_(self__.root,dom_remove_QMARK_);

shadow.grove.trace.component_destroy_done(this$__$1,t_80480);

if((self__.ref_values == null)){
} else {
var idx_80483 = (self__.ref_values.length - (1));
while(true){
if((idx_80483 >= (0))){
var val_80484 = (self__.ref_values[idx_80483]);
if((((!((val_80484 == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === val_80484.shadow$grove$protocols$IRefDestroy$))))?true:(((!val_80484.cljs$lang$protocol_mask$partition$))?cljs.core.native_satisfies_QMARK_(shadow.grove.protocols.IRefDestroy,val_80484):false)):cljs.core.native_satisfies_QMARK_(shadow.grove.protocols.IRefDestroy,val_80484))){
shadow.grove.protocols._ref_destroy_BANG_(val_80484);
} else {
}

var G__80485 = (idx_80483 - (1));
idx_80483 = G__80485;
continue;
} else {
}
break;
}
}

return undefined;
}));

(shadow.grove.components.ManagedComponent.prototype.shadow$grove$protocols$IHandleEvents$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.grove.components.ManagedComponent.prototype.shadow$grove$protocols$IHandleEvents$handle_event_BANG_$arity$4 = (function (this$,p__80356,e,origin){
var self__ = this;
var map__80357 = p__80356;
var map__80357__$1 = cljs.core.__destructure_map(map__80357);
var ev_map = map__80357__$1;
var ev_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80357__$1,new cljs.core.Keyword(null,"e","e",1381269198));
var this$__$1 = this;
var handler = (((ev_id instanceof cljs.core.Keyword))?(function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.config.events,ev_id);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.config.opts,ev_id);
}
})():(function (){throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("unknown event",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"event","event",301435442),ev_map], null))})());
if(cljs.core.truth_(handler)){
return (handler.cljs$core$IFn$_invoke$arity$4 ? handler.cljs$core$IFn$_invoke$arity$4(self__.component_env,ev_map,e,origin) : handler.call(null,self__.component_env,ev_map,e,origin));
} else {
var temp__5827__auto__ = new cljs.core.Keyword("shadow.grove.components","event-target","shadow.grove.components/event-target",-649187734).cljs$core$IFn$_invoke$arity$1(self__.parent_env);
if((temp__5827__auto__ == null)){
return console.warn("event not handled",ev_id,ev_map);
} else {
var parent = temp__5827__auto__;
return shadow.grove.protocols.handle_event_BANG_(parent,ev_map,e,origin);
}
}
}));

(shadow.grove.components.ManagedComponent.prototype.shadow$grove$protocols$IScheduleWork$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.grove.components.ManagedComponent.prototype.shadow$grove$protocols$IScheduleWork$did_suspend_BANG_$arity$2 = (function (this$,work_task){
var self__ = this;
var this$__$1 = this;
return self__.scheduler.shadow$grove$protocols$IScheduleWork$did_suspend_BANG_$arity$2(null,work_task);
}));

(shadow.grove.components.ManagedComponent.prototype.shadow$grove$protocols$IScheduleWork$did_finish_BANG_$arity$2 = (function (this$,work_task){
var self__ = this;
var this$__$1 = this;
return self__.scheduler.shadow$grove$protocols$IScheduleWork$did_finish_BANG_$arity$2(null,work_task);
}));

(shadow.grove.components.ManagedComponent.prototype.shadow$grove$protocols$IScheduleWork$schedule_work_BANG_$arity$3 = (function (this$,work_task,trigger){
var self__ = this;
var this$__$1 = this;
if((self__.work_set.size === (0))){
self__.scheduler.shadow$grove$protocols$IScheduleWork$schedule_work_BANG_$arity$3(null,this$__$1,trigger);
} else {
}

return self__.work_set.add(work_task);
}));

(shadow.grove.components.ManagedComponent.prototype.shadow$grove$protocols$IScheduleWork$unschedule_BANG_$arity$2 = (function (this$,work_task){
var self__ = this;
var this$__$1 = this;
self__.work_set.delete(work_task);

if((self__.work_set.size === (0))){
return self__.scheduler.shadow$grove$protocols$IScheduleWork$unschedule_BANG_$arity$2(null,this$__$1);
} else {
return null;
}
}));

(shadow.grove.components.ManagedComponent.prototype.shadow$grove$protocols$IWork$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.grove.components.ManagedComponent.prototype.shadow$grove$protocols$IWork$work_BANG_$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
var t_80490 = shadow.grove.trace.component_work(this$__$1,self__.dirty_slots);
this$__$1.run_own_work_BANG_();

this$__$1.run_work_set_BANG_();

shadow.grove.trace.component_work_done(this$__$1,t_80490);

return undefined;
}));

(shadow.grove.components.ManagedComponent.prototype.shadow$grove$protocols$IProvideSlot$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.grove.components.ManagedComponent.prototype.shadow$grove$protocols$IProvideSlot$_init_slot_ref$arity$2 = (function (this$,idx){
var self__ = this;
var this$__$1 = this;
var or__5162__auto__ = self__.slot_refs.cljs$core$ILookup$_lookup$arity$2(null,idx);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var ref = (new shadow.grove.runtime.SlotRef(this$__$1,idx,null,null));
(self__.slot_refs = self__.slot_refs.cljs$core$IAssociative$_assoc$arity$3(null,idx,ref));

return ref;
}
}));

(shadow.grove.components.ManagedComponent.prototype.shadow$grove$protocols$IProvideSlot$_invalidate_slot_BANG_$arity$2 = (function (this$,idx){
var self__ = this;
var this$__$1 = this;
if(self__.destroyed_QMARK_){
} else {
(self__.dirty_slots = (self__.dirty_slots | (1 << idx)));

(self__.current_idx = Math.min(idx,self__.current_idx));

(self__.suspended_QMARK_ = false);

this$__$1.schedule_BANG_(new cljs.core.Keyword("shadow.grove.components","slot-invalidate!","shadow.grove.components/slot-invalidate!",-867939939));
}

return undefined;
}));

(shadow.grove.components.ManagedComponent.prototype.get_slot_value = (function (idx){
var self__ = this;
var this$ = this;
return (self__.slot_values[idx]);
}));

(shadow.grove.components.ManagedComponent.prototype.mark_slots_dirty_BANG_ = (function (dirty_bits){
var self__ = this;
var this$ = this;
(self__.dirty_slots = (self__.dirty_slots | dirty_bits));

return (self__.current_idx = shadow.grove.components.find_first_set_bit_idx(self__.dirty_slots));
}));

(shadow.grove.components.ManagedComponent.prototype.mark_dirty_from_args_BANG_ = (function (dirty_bits){
var self__ = this;
var this$ = this;
(self__.dirty_from_args = (self__.dirty_from_args | dirty_bits));

return this$.mark_slots_dirty_BANG_(dirty_bits);
}));

(shadow.grove.components.ManagedComponent.prototype.set_render_required_BANG_ = (function (){
var self__ = this;
var this$ = this;
(self__.needs_render_QMARK_ = true);

(self__.current_idx = Math.min(self__.current_idx,self__.config.slots.length));

return undefined;
}));

(shadow.grove.components.ManagedComponent.prototype.add_after_render_effect = (function (key,callback){
var self__ = this;
var this$ = this;
(self__.after_render = self__.after_render.cljs$core$IAssociative$_assoc$arity$3(null,key,callback));

return this$;
}));

(shadow.grove.components.ManagedComponent.prototype.add_after_render_effect_once = (function (key,callback){
var self__ = this;
var this$ = this;
(self__.after_render = self__.after_render.cljs$core$IAssociative$_assoc$arity$3(null,key,(function (env){
(self__.after_render = self__.after_render.cljs$core$IMap$_dissoc$arity$2(null,key));

return (callback.cljs$core$IFn$_invoke$arity$1 ? callback.cljs$core$IFn$_invoke$arity$1(env) : callback.call(null,env));
})));

return this$;
}));

(shadow.grove.components.ManagedComponent.prototype.run_slot_BANG_ = (function (idx){
var self__ = this;
var this$ = this;
if((!(((self__.dirty_slots & (1 << idx)) != 0)))){
(self__.current_idx = (self__.current_idx + (1)));
} else {
var slot_config_80491 = (self__.config.slots[idx]);
var prev_val_80492 = (self__.slot_values[idx]);
var t_80493 = shadow.grove.trace.component_run_slot(this$,idx);
var _STAR_slot_provider_STAR__orig_val__80358_80494 = shadow.grove.runtime._STAR_slot_provider_STAR_;
var _STAR_env_STAR__orig_val__80359_80495 = shadow.grove.runtime._STAR_env_STAR_;
var _STAR_slot_idx_STAR__orig_val__80360_80496 = shadow.grove.runtime._STAR_slot_idx_STAR_;
var _STAR_slot_value_STAR__orig_val__80361_80497 = shadow.grove.runtime._STAR_slot_value_STAR_;
var _STAR_claimed_STAR__orig_val__80362_80498 = shadow.grove.runtime._STAR_claimed_STAR_;
var _STAR_ready_STAR__orig_val__80363_80499 = shadow.grove.runtime._STAR_ready_STAR_;
var _STAR_slot_provider_STAR__temp_val__80364_80500 = this$;
var _STAR_env_STAR__temp_val__80365_80501 = self__.component_env;
var _STAR_slot_idx_STAR__temp_val__80366_80502 = idx;
var _STAR_slot_value_STAR__temp_val__80367_80503 = prev_val_80492;
var _STAR_claimed_STAR__temp_val__80368_80504 = false;
var _STAR_ready_STAR__temp_val__80369_80505 = true;
(shadow.grove.runtime._STAR_slot_provider_STAR_ = _STAR_slot_provider_STAR__temp_val__80364_80500);

(shadow.grove.runtime._STAR_env_STAR_ = _STAR_env_STAR__temp_val__80365_80501);

(shadow.grove.runtime._STAR_slot_idx_STAR_ = _STAR_slot_idx_STAR__temp_val__80366_80502);

(shadow.grove.runtime._STAR_slot_value_STAR_ = _STAR_slot_value_STAR__temp_val__80367_80503);

(shadow.grove.runtime._STAR_claimed_STAR_ = _STAR_claimed_STAR__temp_val__80368_80504);

(shadow.grove.runtime._STAR_ready_STAR_ = _STAR_ready_STAR__temp_val__80369_80505);

try{var val_80506 = slot_config_80491.run(this$);
if(cljs.core.not(shadow.grove.runtime._STAR_ready_STAR_)){
this$.suspend_BANG_(idx);
} else {
(self__.dirty_slots = (self__.dirty_slots & ~(1 << idx)));

this$.check_slot_value_BANG_(idx,slot_config_80491,val_80506);

(self__.current_idx = (self__.current_idx + (1)));
}

shadow.grove.trace.component_run_slot_done(this$,idx,t_80493);
}finally {(shadow.grove.runtime._STAR_ready_STAR_ = _STAR_ready_STAR__orig_val__80363_80499);

(shadow.grove.runtime._STAR_claimed_STAR_ = _STAR_claimed_STAR__orig_val__80362_80498);

(shadow.grove.runtime._STAR_slot_value_STAR_ = _STAR_slot_value_STAR__orig_val__80361_80497);

(shadow.grove.runtime._STAR_slot_idx_STAR_ = _STAR_slot_idx_STAR__orig_val__80360_80496);

(shadow.grove.runtime._STAR_env_STAR_ = _STAR_env_STAR__orig_val__80359_80495);

(shadow.grove.runtime._STAR_slot_provider_STAR_ = _STAR_slot_provider_STAR__orig_val__80358_80494);
}}

return undefined;
}));

(shadow.grove.components.ManagedComponent.prototype.check_slot_value_BANG_ = (function (idx,slot_config,val){
var self__ = this;
var this$ = this;
var temp__5827__auto___80507 = slot_config.check;
if((temp__5827__auto___80507 == null)){
var affects_80508 = slot_config.affects;
var render_QMARK__80509 = ((self__.config.render_deps & (1 << idx)) != 0);
if(((render_QMARK__80509) || ((affects_80508 > (0))))){
this$.slot_check_BANG_(idx,val,affects_80508,render_QMARK__80509);
} else {
(self__.slot_values[idx] = val);
}
} else {
var check_80510 = temp__5827__auto___80507;
(check_80510.cljs$core$IFn$_invoke$arity$2 ? check_80510.cljs$core$IFn$_invoke$arity$2(this$,val) : check_80510.call(null,this$,val));
}

return undefined;
}));

(shadow.grove.components.ManagedComponent.prototype.slot_check_BANG_ = (function (idx,val,affects,render_QMARK_){
var self__ = this;
var this$ = this;
var prev = (self__.slot_values[idx]);
(self__.slot_values[idx] = val);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(prev,val)){
return false;
} else {
this$.slot_changed_BANG_(idx,affects,render_QMARK_);

return true;
}
}));

(shadow.grove.components.ManagedComponent.prototype.slot_force_BANG_ = (function (idx,val,affects,render_QMARK_){
var self__ = this;
var this$ = this;
(self__.slot_values[idx] = val);

this$.slot_changed_BANG_(idx,affects,render_QMARK_);

return true;
}));

(shadow.grove.components.ManagedComponent.prototype.slot_changed_BANG_ = (function (idx,affects,render_QMARK_){
var self__ = this;
var this$ = this;
(self__.updated_slots = (self__.updated_slots | (1 << idx)));

(self__.dirty_slots = (self__.dirty_slots | affects));

if(render_QMARK_){
(self__.needs_render_QMARK_ = true);
} else {
}

return undefined;
}));

(shadow.grove.components.ManagedComponent.prototype.run_next_BANG_ = (function (){
var self__ = this;
var this$ = this;
if((self__.current_idx === self__.config.slots.length)){
this$.component_render_BANG_();
} else {
this$.run_slot_BANG_(self__.current_idx);
}

return undefined;
}));

(shadow.grove.components.ManagedComponent.prototype.work_pending_QMARK_ = (function (){
var self__ = this;
var this$ = this;
return (((!(self__.destroyed_QMARK_))) && ((((!(self__.suspended_QMARK_))) && ((((self__.dirty_slots > (0))) || (((self__.needs_render_QMARK_) || ((self__.config.slots.length >= self__.current_idx)))))))));
}));

(shadow.grove.components.ManagedComponent.prototype.run_own_work_BANG_ = (function (){
var self__ = this;
var this$ = this;
try{while(true){
if(this$.work_pending_QMARK_()){
this$.run_next_BANG_();

continue;
} else {
}
break;
}
}catch (e80370){var e_80511 = e80370;
shadow.grove.components.handle_error_state_BANG_(this$,e_80511);
}
return undefined;
}));

(shadow.grove.components.ManagedComponent.prototype.run_work_set_BANG_ = (function (){
var self__ = this;
var this$ = this;
var iter_80512 = self__.work_set.values();
while(true){
var current_80513 = iter_80512.next();
if((!(current_80513.done))){
current_80513.value.shadow$grove$protocols$IWork$work_BANG_$arity$1(null);

continue;
} else {
}
break;
}

return undefined;
}));

(shadow.grove.components.ManagedComponent.prototype.suspend_BANG_ = (function (hook_causing_suspend){
var self__ = this;
var this$ = this;
this$.unschedule_BANG_();

self__.scheduler.shadow$grove$protocols$IScheduleWork$did_suspend_BANG_$arity$2(null,this$);

return (self__.suspended_QMARK_ = true);
}));

(shadow.grove.components.ManagedComponent.prototype.schedule_BANG_ = (function (trigger){
var self__ = this;
var this$ = this;
if(self__.destroyed_QMARK_){
return null;
} else {
return self__.scheduler.shadow$grove$protocols$IScheduleWork$schedule_work_BANG_$arity$3(null,this$,trigger);
}
}));

(shadow.grove.components.ManagedComponent.prototype.unschedule_BANG_ = (function (){
var self__ = this;
var this$ = this;
return self__.scheduler.shadow$grove$protocols$IScheduleWork$unschedule_BANG_$arity$2(null,this$);
}));

(shadow.grove.components.ManagedComponent.prototype.component_render_BANG_ = (function (){
var self__ = this;
var this$ = this;
if((self__.dirty_slots === (0))){
} else {
throw (new Error((""+"Assert failed: "+"Got to render while slots are dirty"+"\n"+"(zero? dirty-slots)")));
}

var did_render_QMARK_ = self__.needs_render_QMARK_;
if(self__.needs_render_QMARK_){
var t_80514 = shadow.grove.trace.component_render(this$,self__.updated_slots);
var __80515 = (((self__.ref_render == null))?null:(function (){var n__5762__auto__ = self__.ref_render.length;
var idx = (0);
while(true){
if((idx < n__5762__auto__)){
shadow.grove.protocols._ref_before_render_BANG_((self__.ref_render[idx]),self__.component_env);

var G__80517 = (idx + (1));
idx = G__80517;
continue;
} else {
return null;
}
break;
}
})());
var frag_80516 = self__.config.render_fn(this$);
(self__.rendered_args = self__.args);

(self__.needs_render_QMARK_ = false);

shadow.arborist.protocols.update_BANG_(self__.root,frag_80516);

if((self__.ref_render == null)){
} else {
var n__5762__auto___80518 = self__.ref_render.length;
var idx_80519 = (0);
while(true){
if((idx_80519 < n__5762__auto___80518)){
shadow.grove.protocols._ref_after_render_BANG_((self__.ref_render[idx_80519]),self__.component_env);

var G__80520 = (idx_80519 + (1));
idx_80519 = G__80520;
continue;
} else {
}
break;
}
}

shadow.grove.trace.component_render_done(this$,t_80514);
} else {
}

(self__.updated_slots = ((0) | 0));

(self__.dirty_from_args = ((0) | 0));

(self__.current_idx = (self__.current_idx + (1)));

self__.scheduler.shadow$grove$protocols$IScheduleWork$did_finish_BANG_$arity$2(null,this$);

this$.unschedule_BANG_();

if(self__.dom_entered_QMARK_){
return this$.did_update_BANG_(did_render_QMARK_);
} else {
return null;
}
}));

(shadow.grove.components.ManagedComponent.prototype.did_update_BANG_ = (function (did_render_QMARK_){
var self__ = this;
var this$ = this;
self__.after_render.cljs$core$IKVReduce$_kv_reduce$arity$3(null,(function (_,key,callback){
var temp__5829__auto___80521 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.after_render_cleanup,key);
if((temp__5829__auto___80521 == null)){
} else {
var x_80522 = temp__5829__auto___80521;
x_80522();

(self__.after_render_cleanup = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.after_render_cleanup,key));
}

var result_80523 = (callback.cljs$core$IFn$_invoke$arity$1 ? callback.cljs$core$IFn$_invoke$arity$1(self__.component_env) : callback.call(null,self__.component_env));
if(cljs.core.fn_QMARK_(result_80523)){
(self__.after_render_cleanup = self__.after_render_cleanup.cljs$core$IAssociative$_assoc$arity$3(null,key,result_80523));
} else {
}

return null;
}),null);

return undefined;
}));
(shadow.grove.components.ManagedComponent.prototype.shadow$arborist$protocols$IHandleDOMEvents$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.grove.components.ManagedComponent.prototype.shadow$arborist$protocols$IHandleDOMEvents$validate_dom_event_value_BANG_$arity$4 = (function (this$,env,event,ev_value){
var this$__$1 = this;
if((((ev_value instanceof cljs.core.Keyword)) || (cljs.core.map_QMARK_(ev_value)))){
return null;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"event: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(event)+" expects a map or keyword value"),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"event","event",301435442),event,new cljs.core.Keyword(null,"value","value",305978217),ev_value], null));
}
}));

(shadow.grove.components.ManagedComponent.prototype.shadow$arborist$protocols$IHandleDOMEvents$handle_dom_event_BANG_$arity$5 = (function (this$,event_env,event,ev_value,dom_event){
var this$__$1 = this;
var ev_map = ((cljs.core.map_QMARK_(ev_value))?ev_value:new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"e","e",1381269198),ev_value], null));
return shadow.grove.protocols.handle_event_BANG_(this$__$1,ev_map,dom_event,event_env);
}));
shadow.grove.components.component_create = (function shadow$grove$components$component_create(env,config,args){
if(goog.DEBUG){
if((config instanceof shadow.grove.protocols.ComponentConfig)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("not a component definition",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"config","config",994861415),config,new cljs.core.Keyword(null,"props","props",453281727),args], null));
}
} else {
}

var G__80382 = (new shadow.grove.components.ManagedComponent(env,config,args));
shadow.grove.protocols.work_BANG_(G__80382);

return G__80382;
});

/**
* @constructor
 * @implements {cljs.core.IEquiv}
 * @implements {shadow.arborist.protocols.IConstruct}
*/
shadow.grove.components.ComponentInit = (function (component,args){
this.component = component;
this.args = args;
this.cljs$lang$protocol_mask$partition0$ = 2097152;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.grove.components.ComponentInit.prototype.shadow$arborist$protocols$IConstruct$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.grove.components.ComponentInit.prototype.shadow$arborist$protocols$IConstruct$as_managed$arity$2 = (function (this$,env){
var self__ = this;
var this$__$1 = this;
return shadow.grove.components.component_create(env,self__.component,self__.args);
}));

(shadow.grove.components.ComponentInit.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this$,other){
var self__ = this;
var this$__$1 = this;
return (((other instanceof shadow.grove.components.ComponentInit)) && ((((self__.component === other.component)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(self__.args,other.args)))));
}));

(shadow.grove.components.ComponentInit.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"component","component",-1098498987,null),new cljs.core.Symbol(null,"args","args",-1338879193,null)], null);
}));

(shadow.grove.components.ComponentInit.cljs$lang$type = true);

(shadow.grove.components.ComponentInit.cljs$lang$ctorStr = "shadow.grove.components/ComponentInit");

(shadow.grove.components.ComponentInit.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.grove.components/ComponentInit");
}));

/**
 * Positional factory function for shadow.grove.components/ComponentInit.
 */
shadow.grove.components.__GT_ComponentInit = (function shadow$grove$components$__GT_ComponentInit(component,args){
return (new shadow.grove.components.ComponentInit(component,args));
});

shadow.grove.components.component_init_QMARK_ = (function shadow$grove$components$component_init_QMARK_(x){
return (x instanceof shadow.grove.components.ComponentInit);
});

/**
* @constructor
*/
shadow.grove.components.SlotConfig = (function (depends_on,affects,run,check,debug_info){
this.depends_on = depends_on;
this.affects = affects;
this.run = run;
this.check = check;
this.debug_info = debug_info;
});

(shadow.grove.components.SlotConfig.getBasis = (function (){
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"depends-on","depends-on",192089505,null),new cljs.core.Symbol(null,"affects","affects",-118795949,null),new cljs.core.Symbol(null,"run","run",-180635126,null),new cljs.core.Symbol(null,"check","check",-1428126865,null),new cljs.core.Symbol(null,"debug-info","debug-info",1773135838,null)], null);
}));

(shadow.grove.components.SlotConfig.cljs$lang$type = true);

(shadow.grove.components.SlotConfig.cljs$lang$ctorStr = "shadow.grove.components/SlotConfig");

(shadow.grove.components.SlotConfig.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.grove.components/SlotConfig");
}));

/**
 * Positional factory function for shadow.grove.components/SlotConfig.
 */
shadow.grove.components.__GT_SlotConfig = (function shadow$grove$components$__GT_SlotConfig(depends_on,affects,run,check,debug_info){
return (new shadow.grove.components.SlotConfig(depends_on,affects,run,check,debug_info));
});

/**
 * used by defc macro, do not use directly
 */
shadow.grove.components.make_slot_config = (function shadow$grove$components$make_slot_config(depends_on,affects,run,check,debug_info){
if(cljs.core.nat_int_QMARK_(depends_on)){
} else {
throw (new Error("Assert failed: (nat-int? depends-on)"));
}

if(cljs.core.nat_int_QMARK_(affects)){
} else {
throw (new Error("Assert failed: (nat-int? affects)"));
}

if((((run == null)) || (cljs.core.fn_QMARK_(run)))){
} else {
throw (new Error("Assert failed: (or (nil? run) (fn? run))"));
}

if((((check == null)) || (cljs.core.fn_QMARK_(check)))){
} else {
throw (new Error("Assert failed: (or (nil? check) (fn? check))"));
}

return (new shadow.grove.components.SlotConfig(depends_on,affects,run,check,debug_info));
});
/**
 * used by defc macro, do not use directly
 */
shadow.grove.components.make_component_config = (function shadow$grove$components$make_component_config(component_name,min_args,args_fn,slots,refs,slot_dirty_bits,opts,check_args_fn,render_deps,render_fn,events,debug_info){
if(typeof component_name === 'string'){
} else {
throw (new Error("Assert failed: (string? component-name)"));
}

if(cljs.core.nat_int_QMARK_(min_args)){
} else {
throw (new Error("Assert failed: (nat-int? min-args)"));
}

if(cljs.core.fn_QMARK_(args_fn)){
} else {
throw (new Error("Assert failed: (fn? args-fn)"));
}

if(cljs.core.truth_(cljs.core.array_QMARK_(slots))){
} else {
throw (new Error("Assert failed: (array? slots)"));
}

if(cljs.core.every_QMARK_((function (p1__80389_SHARP_){
return (p1__80389_SHARP_ instanceof shadow.grove.components.SlotConfig);
}),slots)){
} else {
throw (new Error("Assert failed: (every? (fn* [p1__80389#] (instance? SlotConfig p1__80389#)) slots)"));
}

if(cljs.core.truth_((function (){var or__5162__auto__ = (refs == null);
if(or__5162__auto__){
return or__5162__auto__;
} else {
var and__5160__auto__ = cljs.core.array_QMARK_(refs);
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.every_QMARK_(cljs.core.fn_QMARK_,refs);
} else {
return and__5160__auto__;
}
}
})())){
} else {
throw (new Error("Assert failed: (or (nil? refs) (and (array? refs) (every? fn? refs)))"));
}

if(cljs.core.map_QMARK_(opts)){
} else {
throw (new Error("Assert failed: (map? opts)"));
}

if(cljs.core.fn_QMARK_(check_args_fn)){
} else {
throw (new Error("Assert failed: (fn? check-args-fn)"));
}

if(cljs.core.nat_int_QMARK_(render_deps)){
} else {
throw (new Error("Assert failed: (nat-int? render-deps)"));
}

if(cljs.core.fn_QMARK_(render_fn)){
} else {
throw (new Error("Assert failed: (fn? render-fn)"));
}

if(cljs.core.map_QMARK_(events)){
} else {
throw (new Error("Assert failed: (map? events)"));
}

var cfg = (new shadow.grove.protocols.ComponentConfig(component_name,min_args,args_fn,slots,refs,slot_dirty_bits,opts,check_args_fn,render_deps,render_fn,events,debug_info));
if(goog.DEBUG){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(shadow.grove.components.components_ref,cljs.core.assoc,component_name,cfg);
} else {
}

return cfg;
});
shadow.grove.components.get_arg = (function shadow$grove$components$get_arg(comp,idx){
return comp.args.cljs$core$IIndexed$_nth$arity$2(null,idx);
});
shadow.grove.components.arg_triggers_slots_BANG_ = (function shadow$grove$components$arg_triggers_slots_BANG_(comp,idx,dirty_bits){
return comp.mark_dirty_from_args_BANG_(dirty_bits);
});
shadow.grove.components.arg_triggers_render_BANG_ = (function shadow$grove$components$arg_triggers_render_BANG_(comp,idx){
return comp.set_render_required_BANG_();
});
shadow.grove.components.get_slot_value = (function shadow$grove$components$get_slot_value(comp,idx){
return comp.get_slot_value(idx);
});
shadow.grove.components.get_ref = (function shadow$grove$components$get_ref(comp,idx){
return (comp.ref_values[idx]);
});
/**
 * stores value, marks dependents dirty if it changed. returns true if changed.
 */
shadow.grove.components.slot_check_BANG_ = (function shadow$grove$components$slot_check_BANG_(comp,idx,val,affects,render_QMARK_){
return comp.slot_check_BANG_(idx,val,affects,render_QMARK_);
});
/**
 * stores value, marks dependents dirty without comparing
 */
shadow.grove.components.slot_force_BANG_ = (function shadow$grove$components$slot_force_BANG_(comp,idx,val,affects,render_QMARK_){
return comp.slot_force_BANG_(idx,val,affects,render_QMARK_);
});
/**
 * stores value, for values nothing depends on (only accessed by events)
 */
shadow.grove.components.slot_store_BANG_ = (function shadow$grove$components$slot_store_BANG_(comp,idx,val){
return (comp.slot_values[idx] = val);
});
shadow.grove.components.get_events = (function shadow$grove$components$get_events(comp){
return comp.config.events;
});
shadow.grove.components.get_parent = (function shadow$grove$components$get_parent(comp){
return shadow.grove.components.get_component(comp.parent_env);
});
shadow.grove.components.get_component_name = (function shadow$grove$components$get_component_name(comp){
return comp.config.component_name;
});
shadow.grove.components.set_cleanup_BANG_ = (function shadow$grove$components$set_cleanup_BANG_(ref,callback){
return (ref.cleanup = callback);
});
shadow.grove.components.slot_effect = (function shadow$grove$components$slot_effect(deps,callback){
var ref = shadow.grove.runtime.claim_slot_BANG_(new cljs.core.Keyword("shadow.grove.components","slot-effect","shadow.grove.components/slot-effect",-1038005132));
var component = ref.provider;
if((component instanceof shadow.grove.components.ManagedComponent)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("only components support effects",cljs.core.PersistentArrayMap.EMPTY);
}

var G__80396_80524 = deps;
var G__80396_80525__$1 = (((G__80396_80524 instanceof cljs.core.Keyword))?G__80396_80524.fqn:null);
switch (G__80396_80525__$1) {
case "render":
component.add_after_render_effect(ref,callback);

break;
case "mount":
if(cljs.core.truth_(cljs.core.deref(ref))){
} else {
component.add_after_render_effect_once(ref,callback);

ref.cljs$core$IReset$_reset_BANG_$arity$2(null,new cljs.core.Keyword(null,"mount","mount",-1560582470));
}

break;
case "auto":
component.add_after_render_effect_once(ref,callback);

break;
default:
var prev_deps_80527 = cljs.core.deref(ref);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(prev_deps_80527,deps)){
ref.cljs$core$IReset$_reset_BANG_$arity$2(null,deps);

component.add_after_render_effect_once(ref,callback);
} else {
}

}

return null;
});
shadow.grove.components.env_watch = (function shadow$grove$components$env_watch(key_to_atom,path_in_atom,default$){
var ref = shadow.grove.runtime.claim_slot_BANG_(new cljs.core.Keyword("shadow.grove.components","env-watch","shadow.grove.components/env-watch",1903560838));
var map__80400 = cljs.core.deref(ref);
var map__80400__$1 = cljs.core.__destructure_map(map__80400);
var state = map__80400__$1;
var prev_atom = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80400__$1,new cljs.core.Keyword(null,"the-atom","the-atom",1473539112));
var the_atom = cljs.core.get.cljs$core$IFn$_invoke$arity$2(shadow.grove.runtime._STAR_env_STAR_,key_to_atom);
shadow.grove.components.set_cleanup_BANG_(ref,(function (p__80403){
var map__80404 = p__80403;
var map__80404__$1 = cljs.core.__destructure_map(map__80404);
var the_atom__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80404__$1,new cljs.core.Keyword(null,"the-atom","the-atom",1473539112));
return cljs.core.remove_watch(the_atom__$1,ref);
}));

if(cljs.core.truth_(the_atom)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("couldn't find to watch in env",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),key_to_atom], null));
}

if((the_atom === prev_atom)){
} else {
if(cljs.core.truth_(prev_atom)){
cljs.core.remove_watch(prev_atom,ref);
} else {
}

cljs.core.add_watch(the_atom,ref,(function (_,___$1,old,new$){
var map__80405 = cljs.core.deref(ref);
var map__80405__$1 = cljs.core.__destructure_map(map__80405);
var state__$1 = map__80405__$1;
var path_in_atom__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80405__$1,new cljs.core.Keyword(null,"path-in-atom","path-in-atom",1834195361));
var default$__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80405__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var oval = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(old,path_in_atom__$1,default$__$1);
var nval = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(new$,path_in_atom__$1,default$__$1);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(oval,nval)){
return shadow.grove.protocols.invalidate_BANG_(ref);
} else {
return null;
}
}));

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(ref,cljs.core.assoc,new cljs.core.Keyword(null,"the-atom","the-atom",1473539112),the_atom);
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(ref,cljs.core.assoc,new cljs.core.Keyword(null,"path-in-atom","path-in-atom",1834195361),path_in_atom,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"default","default",-1987822328),default$], 0));

return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(the_atom),path_in_atom,default$);
});
shadow.grove.components.atom_watch = (function shadow$grove$components$atom_watch(the_atom,access_fn){
var ref = shadow.grove.runtime.claim_slot_BANG_(new cljs.core.Keyword("shadow.grove.components","atom-watch","shadow.grove.components/atom-watch",86007328));
var map__80406 = cljs.core.deref(ref);
var map__80406__$1 = cljs.core.__destructure_map(map__80406);
var state = map__80406__$1;
var prev_atom = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80406__$1,new cljs.core.Keyword(null,"the-atom","the-atom",1473539112));
shadow.grove.components.set_cleanup_BANG_(ref,(function (p__80407){
var map__80408 = p__80407;
var map__80408__$1 = cljs.core.__destructure_map(map__80408);
var the_atom__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80408__$1,new cljs.core.Keyword(null,"the-atom","the-atom",1473539112));
return cljs.core.remove_watch(the_atom__$1,ref);
}));

if((the_atom === prev_atom)){
} else {
if(cljs.core.truth_(prev_atom)){
cljs.core.remove_watch(prev_atom,ref);
} else {
}

cljs.core.add_watch(the_atom,ref,(function (_,___$1,old,new$){
var map__80409 = cljs.core.deref(ref);
var map__80409__$1 = cljs.core.__destructure_map(map__80409);
var access_fn__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80409__$1,new cljs.core.Keyword(null,"access-fn","access-fn",1480536140));
var oval = (access_fn__$1.cljs$core$IFn$_invoke$arity$1 ? access_fn__$1.cljs$core$IFn$_invoke$arity$1(old) : access_fn__$1.call(null,old));
var nval = (access_fn__$1.cljs$core$IFn$_invoke$arity$1 ? access_fn__$1.cljs$core$IFn$_invoke$arity$1(new$) : access_fn__$1.call(null,new$));
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(oval,nval)){
return shadow.grove.protocols.invalidate_BANG_(ref);
} else {
return null;
}
}));

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(ref,cljs.core.assoc,new cljs.core.Keyword(null,"the-atom","the-atom",1473539112),the_atom);
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(ref,cljs.core.assoc,new cljs.core.Keyword(null,"access-fn","access-fn",1480536140),access_fn);

var G__80413 = cljs.core.deref(the_atom);
return (access_fn.cljs$core$IFn$_invoke$arity$1 ? access_fn.cljs$core$IFn$_invoke$arity$1(G__80413) : access_fn.call(null,G__80413));
});
shadow.grove.components.track_change = (function shadow$grove$components$track_change(val,trigger_fn){
var ref = shadow.grove.runtime.claim_slot_BANG_(new cljs.core.Keyword("shadow.grove.components","track-change","shadow.grove.components/track-change",50863972));
var map__80414 = cljs.core.deref(ref);
var map__80414__$1 = cljs.core.__destructure_map(map__80414);
var state = map__80414__$1;
var prev_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80414__$1,new cljs.core.Keyword(null,"val","val",128701612));
var prev_result = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80414__$1,new cljs.core.Keyword(null,"result","result",1415092211));
if((((!((state == null)))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(prev_val,val)))){
return prev_result;
} else {
var result = (trigger_fn.cljs$core$IFn$_invoke$arity$4 ? trigger_fn.cljs$core$IFn$_invoke$arity$4(shadow.grove.runtime._STAR_env_STAR_,prev_val,val,prev_result) : trigger_fn.call(null,shadow.grove.runtime._STAR_env_STAR_,prev_val,val,prev_result));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(ref,cljs.core.assoc,new cljs.core.Keyword(null,"val","val",128701612),val,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"result","result",1415092211),result], 0));

return result;
}
});

//# sourceMappingURL=shadow.grove.components.js.map
