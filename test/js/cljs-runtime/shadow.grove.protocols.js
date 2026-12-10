import "./cljs_env.js";
import "./cljs.core.js";
goog.provide('shadow.grove.protocols');

/**
 * @interface
 */
shadow.grove.protocols.IWork = function(){};

var shadow$grove$protocols$IWork$work_BANG_$dyn_80152 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.protocols.work_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (shadow.grove.protocols.work_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IWork.work!",this$);
}
}
});
shadow.grove.protocols.work_BANG_ = (function shadow$grove$protocols$work_BANG_(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$protocols$IWork$work_BANG_$arity$1 == null)))))){
return this$.shadow$grove$protocols$IWork$work_BANG_$arity$1(this$);
} else {
return shadow$grove$protocols$IWork$work_BANG_$dyn_80152(this$);
}
});


/**
 * @interface
 */
shadow.grove.protocols.IScheduleWork = function(){};

var shadow$grove$protocols$IScheduleWork$schedule_work_BANG_$dyn_80153 = (function (this$,task,trigger){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.protocols.schedule_work_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(this$,task,trigger) : m__5520__auto__.call(null,this$,task,trigger));
} else {
var m__5518__auto__ = (shadow.grove.protocols.schedule_work_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(this$,task,trigger) : m__5518__auto__.call(null,this$,task,trigger));
} else {
throw cljs.core.missing_protocol("IScheduleWork.schedule-work!",this$);
}
}
});
shadow.grove.protocols.schedule_work_BANG_ = (function shadow$grove$protocols$schedule_work_BANG_(this$,task,trigger){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$protocols$IScheduleWork$schedule_work_BANG_$arity$3 == null)))))){
return this$.shadow$grove$protocols$IScheduleWork$schedule_work_BANG_$arity$3(this$,task,trigger);
} else {
return shadow$grove$protocols$IScheduleWork$schedule_work_BANG_$dyn_80153(this$,task,trigger);
}
});

var shadow$grove$protocols$IScheduleWork$unschedule_BANG_$dyn_80156 = (function (this$,task){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.protocols.unschedule_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(this$,task) : m__5520__auto__.call(null,this$,task));
} else {
var m__5518__auto__ = (shadow.grove.protocols.unschedule_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(this$,task) : m__5518__auto__.call(null,this$,task));
} else {
throw cljs.core.missing_protocol("IScheduleWork.unschedule!",this$);
}
}
});
shadow.grove.protocols.unschedule_BANG_ = (function shadow$grove$protocols$unschedule_BANG_(this$,task){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$protocols$IScheduleWork$unschedule_BANG_$arity$2 == null)))))){
return this$.shadow$grove$protocols$IScheduleWork$unschedule_BANG_$arity$2(this$,task);
} else {
return shadow$grove$protocols$IScheduleWork$unschedule_BANG_$dyn_80156(this$,task);
}
});

var shadow$grove$protocols$IScheduleWork$did_suspend_BANG_$dyn_80161 = (function (this$,target){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.protocols.did_suspend_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(this$,target) : m__5520__auto__.call(null,this$,target));
} else {
var m__5518__auto__ = (shadow.grove.protocols.did_suspend_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(this$,target) : m__5518__auto__.call(null,this$,target));
} else {
throw cljs.core.missing_protocol("IScheduleWork.did-suspend!",this$);
}
}
});
shadow.grove.protocols.did_suspend_BANG_ = (function shadow$grove$protocols$did_suspend_BANG_(this$,target){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$protocols$IScheduleWork$did_suspend_BANG_$arity$2 == null)))))){
return this$.shadow$grove$protocols$IScheduleWork$did_suspend_BANG_$arity$2(this$,target);
} else {
return shadow$grove$protocols$IScheduleWork$did_suspend_BANG_$dyn_80161(this$,target);
}
});

var shadow$grove$protocols$IScheduleWork$did_finish_BANG_$dyn_80163 = (function (this$,target){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.protocols.did_finish_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(this$,target) : m__5520__auto__.call(null,this$,target));
} else {
var m__5518__auto__ = (shadow.grove.protocols.did_finish_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(this$,target) : m__5518__auto__.call(null,this$,target));
} else {
throw cljs.core.missing_protocol("IScheduleWork.did-finish!",this$);
}
}
});
shadow.grove.protocols.did_finish_BANG_ = (function shadow$grove$protocols$did_finish_BANG_(this$,target){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$protocols$IScheduleWork$did_finish_BANG_$arity$2 == null)))))){
return this$.shadow$grove$protocols$IScheduleWork$did_finish_BANG_$arity$2(this$,target);
} else {
return shadow$grove$protocols$IScheduleWork$did_finish_BANG_$dyn_80163(this$,target);
}
});


/**
 * @interface
 */
shadow.grove.protocols.IHandleEvents = function(){};

var shadow$grove$protocols$IHandleEvents$handle_event_BANG_$dyn_80164 = (function (this$,ev_map,e,origin){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.protocols.handle_event_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$4(this$,ev_map,e,origin) : m__5520__auto__.call(null,this$,ev_map,e,origin));
} else {
var m__5518__auto__ = (shadow.grove.protocols.handle_event_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$4(this$,ev_map,e,origin) : m__5518__auto__.call(null,this$,ev_map,e,origin));
} else {
throw cljs.core.missing_protocol("IHandleEvents.handle-event!",this$);
}
}
});
shadow.grove.protocols.handle_event_BANG_ = (function shadow$grove$protocols$handle_event_BANG_(this$,ev_map,e,origin){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$protocols$IHandleEvents$handle_event_BANG_$arity$4 == null)))))){
return this$.shadow$grove$protocols$IHandleEvents$handle_event_BANG_$arity$4(this$,ev_map,e,origin);
} else {
return shadow$grove$protocols$IHandleEvents$handle_event_BANG_$dyn_80164(this$,ev_map,e,origin);
}
});


/**
 * @interface
 */
shadow.grove.protocols.IEnvSource = function(){};

var shadow$grove$protocols$IEnvSource$get_component_env$dyn_80169 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.protocols.get_component_env[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (shadow.grove.protocols.get_component_env["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IEnvSource.get-component-env",this$);
}
}
});
shadow.grove.protocols.get_component_env = (function shadow$grove$protocols$get_component_env(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$protocols$IEnvSource$get_component_env$arity$1 == null)))))){
return this$.shadow$grove$protocols$IEnvSource$get_component_env$arity$1(this$);
} else {
return shadow$grove$protocols$IEnvSource$get_component_env$dyn_80169(this$);
}
});


/**
 * @interface
 */
shadow.grove.protocols.ISchedulerSource = function(){};

var shadow$grove$protocols$ISchedulerSource$get_scheduler$dyn_80170 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.protocols.get_scheduler[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (shadow.grove.protocols.get_scheduler["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("ISchedulerSource.get-scheduler",this$);
}
}
});
shadow.grove.protocols.get_scheduler = (function shadow$grove$protocols$get_scheduler(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$protocols$ISchedulerSource$get_scheduler$arity$1 == null)))))){
return this$.shadow$grove$protocols$ISchedulerSource$get_scheduler$arity$1(this$);
} else {
return shadow$grove$protocols$ISchedulerSource$get_scheduler$dyn_80170(this$);
}
});


/**
 * @interface
 */
shadow.grove.protocols.IInvalidateSlot = function(){};

var shadow$grove$protocols$IInvalidateSlot$invalidate_BANG_$dyn_80172 = (function (ref){
var x__5519__auto__ = (((ref == null))?null:ref);
var m__5520__auto__ = (shadow.grove.protocols.invalidate_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(ref) : m__5520__auto__.call(null,ref));
} else {
var m__5518__auto__ = (shadow.grove.protocols.invalidate_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(ref) : m__5518__auto__.call(null,ref));
} else {
throw cljs.core.missing_protocol("IInvalidateSlot.invalidate!",ref);
}
}
});
/**
 * invalidates slot and causes it to execute again
 */
shadow.grove.protocols.invalidate_BANG_ = (function shadow$grove$protocols$invalidate_BANG_(ref){
if((((!((ref == null)))) && ((!((ref.shadow$grove$protocols$IInvalidateSlot$invalidate_BANG_$arity$1 == null)))))){
return ref.shadow$grove$protocols$IInvalidateSlot$invalidate_BANG_$arity$1(ref);
} else {
return shadow$grove$protocols$IInvalidateSlot$invalidate_BANG_$dyn_80172(ref);
}
});


/**
 * @interface
 */
shadow.grove.protocols.IProvideSlot = function(){};

var shadow$grove$protocols$IProvideSlot$_invalidate_slot_BANG_$dyn_80177 = (function (this$,idx){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.protocols._invalidate_slot_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(this$,idx) : m__5520__auto__.call(null,this$,idx));
} else {
var m__5518__auto__ = (shadow.grove.protocols._invalidate_slot_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(this$,idx) : m__5518__auto__.call(null,this$,idx));
} else {
throw cljs.core.missing_protocol("IProvideSlot.-invalidate-slot!",this$);
}
}
});
shadow.grove.protocols._invalidate_slot_BANG_ = (function shadow$grove$protocols$_invalidate_slot_BANG_(this$,idx){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$protocols$IProvideSlot$_invalidate_slot_BANG_$arity$2 == null)))))){
return this$.shadow$grove$protocols$IProvideSlot$_invalidate_slot_BANG_$arity$2(this$,idx);
} else {
return shadow$grove$protocols$IProvideSlot$_invalidate_slot_BANG_$dyn_80177(this$,idx);
}
});

var shadow$grove$protocols$IProvideSlot$_init_slot_ref$dyn_80179 = (function (this$,idx){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.protocols._init_slot_ref[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(this$,idx) : m__5520__auto__.call(null,this$,idx));
} else {
var m__5518__auto__ = (shadow.grove.protocols._init_slot_ref["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(this$,idx) : m__5518__auto__.call(null,this$,idx));
} else {
throw cljs.core.missing_protocol("IProvideSlot.-init-slot-ref",this$);
}
}
});
shadow.grove.protocols._init_slot_ref = (function shadow$grove$protocols$_init_slot_ref(this$,idx){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$protocols$IProvideSlot$_init_slot_ref$arity$2 == null)))))){
return this$.shadow$grove$protocols$IProvideSlot$_init_slot_ref$arity$2(this$,idx);
} else {
return shadow$grove$protocols$IProvideSlot$_init_slot_ref$dyn_80179(this$,idx);
}
});


/**
 * @interface
 */
shadow.grove.protocols.IRefInit = function(){};

var shadow$grove$protocols$IRefInit$_ref_init$dyn_80184 = (function (this$,env){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.protocols._ref_init[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(this$,env) : m__5520__auto__.call(null,this$,env));
} else {
var m__5518__auto__ = (shadow.grove.protocols._ref_init["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(this$,env) : m__5518__auto__.call(null,this$,env));
} else {
throw cljs.core.missing_protocol("IRefInit.-ref-init",this$);
}
}
});
shadow.grove.protocols._ref_init = (function shadow$grove$protocols$_ref_init(this$,env){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$protocols$IRefInit$_ref_init$arity$2 == null)))))){
return this$.shadow$grove$protocols$IRefInit$_ref_init$arity$2(this$,env);
} else {
return shadow$grove$protocols$IRefInit$_ref_init$dyn_80184(this$,env);
}
});


/**
 * @interface
 */
shadow.grove.protocols.IRefDestroy = function(){};

var shadow$grove$protocols$IRefDestroy$_ref_destroy_BANG_$dyn_80185 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.protocols._ref_destroy_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (shadow.grove.protocols._ref_destroy_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IRefDestroy.-ref-destroy!",this$);
}
}
});
shadow.grove.protocols._ref_destroy_BANG_ = (function shadow$grove$protocols$_ref_destroy_BANG_(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$protocols$IRefDestroy$_ref_destroy_BANG_$arity$1 == null)))))){
return this$.shadow$grove$protocols$IRefDestroy$_ref_destroy_BANG_$arity$1(this$);
} else {
return shadow$grove$protocols$IRefDestroy$_ref_destroy_BANG_$dyn_80185(this$);
}
});


/**
 * @interface
 */
shadow.grove.protocols.IRefRender = function(){};

var shadow$grove$protocols$IRefRender$_ref_before_render_BANG_$dyn_80189 = (function (this$,env){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.protocols._ref_before_render_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(this$,env) : m__5520__auto__.call(null,this$,env));
} else {
var m__5518__auto__ = (shadow.grove.protocols._ref_before_render_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(this$,env) : m__5518__auto__.call(null,this$,env));
} else {
throw cljs.core.missing_protocol("IRefRender.-ref-before-render!",this$);
}
}
});
shadow.grove.protocols._ref_before_render_BANG_ = (function shadow$grove$protocols$_ref_before_render_BANG_(this$,env){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$protocols$IRefRender$_ref_before_render_BANG_$arity$2 == null)))))){
return this$.shadow$grove$protocols$IRefRender$_ref_before_render_BANG_$arity$2(this$,env);
} else {
return shadow$grove$protocols$IRefRender$_ref_before_render_BANG_$dyn_80189(this$,env);
}
});

var shadow$grove$protocols$IRefRender$_ref_after_render_BANG_$dyn_80192 = (function (this$,env){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.protocols._ref_after_render_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(this$,env) : m__5520__auto__.call(null,this$,env));
} else {
var m__5518__auto__ = (shadow.grove.protocols._ref_after_render_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(this$,env) : m__5518__auto__.call(null,this$,env));
} else {
throw cljs.core.missing_protocol("IRefRender.-ref-after-render!",this$);
}
}
});
shadow.grove.protocols._ref_after_render_BANG_ = (function shadow$grove$protocols$_ref_after_render_BANG_(this$,env){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$protocols$IRefRender$_ref_after_render_BANG_$arity$2 == null)))))){
return this$.shadow$grove$protocols$IRefRender$_ref_after_render_BANG_$arity$2(this$,env);
} else {
return shadow$grove$protocols$IRefRender$_ref_after_render_BANG_$dyn_80192(this$,env);
}
});


/**
* @constructor
*/
shadow.grove.protocols.ComponentConfig = (function (component_name,min_args,args_fn,slots,refs,slot_init_bits,opts,check_args_fn,render_deps,render_fn,events,debug_info){
this.component_name = component_name;
this.min_args = min_args;
this.args_fn = args_fn;
this.slots = slots;
this.refs = refs;
this.slot_init_bits = slot_init_bits;
this.opts = opts;
this.check_args_fn = check_args_fn;
this.render_deps = render_deps;
this.render_fn = render_fn;
this.events = events;
this.debug_info = debug_info;
});

(shadow.grove.protocols.ComponentConfig.getBasis = (function (){
return new cljs.core.PersistentVector(null, 12, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"component-name","component-name",321855471,null),new cljs.core.Symbol(null,"min-args","min-args",-1680863425,null),new cljs.core.Symbol(null,"args-fn","args-fn",1871977757,null),new cljs.core.Symbol(null,"slots","slots",1917350125,null),new cljs.core.Symbol(null,"refs","refs",80480079,null),new cljs.core.Symbol(null,"slot-init-bits","slot-init-bits",-214377725,null),new cljs.core.Symbol(null,"opts","opts",1795607228,null),new cljs.core.Symbol(null,"check-args-fn","check-args-fn",-1217445005,null),new cljs.core.Symbol(null,"render-deps","render-deps",481702797,null),new cljs.core.Symbol(null,"render-fn","render-fn",2039328045,null),new cljs.core.Symbol(null,"events","events",-861883568,null),new cljs.core.Symbol(null,"debug-info","debug-info",1773135838,null)], null);
}));

(shadow.grove.protocols.ComponentConfig.cljs$lang$type = true);

(shadow.grove.protocols.ComponentConfig.cljs$lang$ctorStr = "shadow.grove.protocols/ComponentConfig");

(shadow.grove.protocols.ComponentConfig.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.grove.protocols/ComponentConfig");
}));

/**
 * Positional factory function for shadow.grove.protocols/ComponentConfig.
 */
shadow.grove.protocols.__GT_ComponentConfig = (function shadow$grove$protocols$__GT_ComponentConfig(component_name,min_args,args_fn,slots,refs,slot_init_bits,opts,check_args_fn,render_deps,render_fn,events,debug_info){
return (new shadow.grove.protocols.ComponentConfig(component_name,min_args,args_fn,slots,refs,slot_init_bits,opts,check_args_fn,render_deps,render_fn,events,debug_info));
});


//# sourceMappingURL=shadow.grove.protocols.js.map
