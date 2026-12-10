import "./cljs_env.js";
import "./cljs.core.js";
import "./cljs.tagged_literals.js";
import "./goog.object.object.js";
import "./sci.impl.types.js";
import "./sci.impl.jit.js";
import "./clojure.string.js";
import "./sci.ctx_store.js";
import "./sci.impl.async_macro.js";
import "./sci.impl.deftype.js";
import "./sci.impl.evaluator.js";
import "./sci.impl.faster.js";
import "./sci.impl.fns.js";
import "./sci.impl.interop.js";
import "./sci.impl.load.js";
import "./sci.impl.macros.js";
import "./sci.impl.records.js";
import "./sci.impl.resolve.js";
import "./sci.impl.utils.js";
import "./sci.impl.vars.js";
import "./sci.lang.js";
goog.provide('sci.impl.analyzer');
goog.scope(function(){
  sci.impl.analyzer.goog$module$goog$object = goog.module.get('goog.object');
});
sci.impl.analyzer.recur_target = (function sci$impl$analyzer$recur_target(ctx){
return new cljs.core.Keyword(null,"recur-target","recur-target",-1909494536).cljs$core$IFn$_invoke$arity$1(ctx);
});
sci.impl.analyzer.with_recur_target = (function sci$impl$analyzer$with_recur_target(ctx,v){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"recur-target","recur-target",-1909494536),v);
});
sci.impl.analyzer.without_recur_target = (function sci$impl$analyzer$without_recur_target(var_args){
var G__39189 = arguments.length;
switch (G__39189) {
case 1:
return sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1 = (function (ctx){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"recur-target","recur-target",-1909494536),false);
}));

(sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$2 = (function (ctx,reason){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(ctx,new cljs.core.Keyword(null,"recur-target","recur-target",-1909494536),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"no-recur-reason","no-recur-reason",-1993064353),reason], 0));
}));

(sci.impl.analyzer.without_recur_target.cljs$lang$maxFixedArity = 2);

sci.impl.analyzer.recur_target_QMARK_ = (function sci$impl$analyzer$recur_target_QMARK_(ctx){
return new cljs.core.Keyword(null,"recur-target","recur-target",-1909494536).cljs$core$IFn$_invoke$arity$1(ctx);
});
sci.impl.analyzer.throw_error_with_location = (function sci$impl$analyzer$throw_error_with_location(msg,node){
return sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$3(msg,node,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"phase","phase",575722892),"analysis"], null));
});




/**
 * True when x is an analyzed child whose value is already known: a
 *   ConstantNode, or a value that evaluates to itself (a class, a symbol, a
 *   constant collection).
 */
sci.impl.analyzer.const_node_QMARK_ = (function sci$impl$analyzer$const_node_QMARK_(x){
return (!(sci.impl.types.eval_node_QMARK_(x)));
});
sci.impl.analyzer.const_node_val = (function sci$impl$analyzer$const_node_val(x){
return x;
});
sci.impl.analyzer.analyze_children_tail = (function sci$impl$analyzer$analyze_children_tail(ctx,children){
var non_tail_ctx = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var children__$1 = cljs.core.seq(children);
var analyzed = cljs.core.PersistentVector.EMPTY;
while(true){
var temp__5823__auto__ = cljs.core.next(children__$1);
if(temp__5823__auto__){
var nxt = temp__5823__auto__;
var G__40674 = nxt;
var G__40675 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(analyzed,(function (){var G__39218 = non_tail_ctx;
var G__39219 = cljs.core.first(children__$1);
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39218,G__39219) : sci.impl.analyzer.analyze.call(null,G__39218,G__39219));
})());
children__$1 = G__40674;
analyzed = G__40675;
continue;
} else {
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(analyzed,(function (){var G__39223 = ctx;
var G__39224 = cljs.core.first(children__$1);
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39223,G__39224) : sci.impl.analyzer.analyze.call(null,G__39223,G__39224));
})());
}
break;
}
});
sci.impl.analyzer.return_do = (function sci$impl$analyzer$return_do(ctx,expr,children){
var child_count = cljs.core.count(children);
if((child_count > (5))){
var node1 = (function (){var G__39249 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var G__39250 = expr;
var G__39251 = cljs.core.take.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_do.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_do.cljs$core$IFn$_invoke$arity$3(G__39249,G__39250,G__39251) : sci.impl.analyzer.return_do.call(null,G__39249,G__39250,G__39251));
})();
var node2 = (function (){var G__39252 = ctx;
var G__39253 = expr;
var G__39254 = cljs.core.drop.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_do.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_do.cljs$core$IFn$_invoke$arity$3(G__39252,G__39253,G__39254) : sci.impl.analyzer.return_do.call(null,G__39252,G__39253,G__39254));
})();
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
sci.impl.types.eval(node1,ctx__$1,bindings);

return sci.impl.types.eval(node2,ctx__$1,bindings);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"do","do",46310725),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node1,node2], null)], null));
} else {
return n__32249__auto__;
}
} else {
var analyzed_children = sci.impl.analyzer.analyze_children_tail(ctx,children);
var node = (function (){var G__39255 = child_count;
switch (G__39255) {
case (0):
return null;

break;
case (1):
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));

break;
case (2):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var node1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
sci.impl.types.eval(node0,ctx__$1,bindings);

return sci.impl.types.eval(node1,ctx__$1,bindings);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (3):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var node1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var node2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
sci.impl.types.eval(node0,ctx__$1,bindings);

sci.impl.types.eval(node1,ctx__$1,bindings);

return sci.impl.types.eval(node2,ctx__$1,bindings);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (4):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var node1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var node2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var node3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
sci.impl.types.eval(node0,ctx__$1,bindings);

sci.impl.types.eval(node1,ctx__$1,bindings);

sci.impl.types.eval(node2,ctx__$1,bindings);

return sci.impl.types.eval(node3,ctx__$1,bindings);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (5):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var node1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var node2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var node3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var node4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
sci.impl.types.eval(node0,ctx__$1,bindings);

sci.impl.types.eval(node1,ctx__$1,bindings);

sci.impl.types.eval(node2,ctx__$1,bindings);

sci.impl.types.eval(node3,ctx__$1,bindings);

return sci.impl.types.eval(node4,ctx__$1,bindings);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39255))));

}
})();
if((child_count > (1))){
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"do","do",46310725),analyzed_children], null));
} else {
return n__32249__auto__;
}
} else {
return node;
}
}
});
sci.impl.analyzer.return_or = (function sci$impl$analyzer$return_or(ctx,expr,children){
var child_count_SHARP_ = cljs.core.count(children);
if((child_count_SHARP_ > (5))){
var a0_SHARP_ = (function (){var G__39258 = ctx;
var G__39259 = expr;
var G__39260 = cljs.core.take.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_or.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_or.cljs$core$IFn$_invoke$arity$3(G__39258,G__39259,G__39260) : sci.impl.analyzer.return_or.call(null,G__39258,G__39259,G__39260));
})();
var a1_SHARP_ = (function (){var G__39261 = ctx;
var G__39262 = expr;
var G__39263 = cljs.core.drop.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_or.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_or.cljs$core$IFn$_invoke$arity$3(G__39261,G__39262,G__39263) : sci.impl.analyzer.return_or.call(null,G__39261,G__39262,G__39263));
})();
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var or__5162__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"or","or",235744169),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [a0_SHARP_,a1_SHARP_], null)], null));
} else {
return n__32249__auto__;
}
} else {
var children__$1 = sci.impl.analyzer.analyze_children_tail(ctx,children);
var node = (function (){var G__39264 = child_count_SHARP_;
switch (G__39264) {
case (0):
return null;

break;
case (1):
var G__39265 = ctx;
var G__39266 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39265,G__39266) : sci.impl.analyzer.analyze.call(null,G__39265,G__39266));

break;
case (2):
var a0_SHARP_ = (function (){var G__39274 = ctx;
var G__39275 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39274,G__39275) : sci.impl.analyzer.analyze.call(null,G__39274,G__39275));
})();
var a1_SHARP_ = (function (){var G__39276 = ctx;
var G__39277 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39276,G__39277) : sci.impl.analyzer.analyze.call(null,G__39276,G__39277));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var or__5162__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (3):
var a0_SHARP_ = (function (){var G__39278 = ctx;
var G__39279 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39278,G__39279) : sci.impl.analyzer.analyze.call(null,G__39278,G__39279));
})();
var a1_SHARP_ = (function (){var G__39280 = ctx;
var G__39281 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39280,G__39281) : sci.impl.analyzer.analyze.call(null,G__39280,G__39281));
})();
var a2_SHARP_ = (function (){var G__39282 = ctx;
var G__39283 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39282,G__39283) : sci.impl.analyzer.analyze.call(null,G__39282,G__39283));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var or__5162__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return sci.impl.types.eval(a2_SHARP_,ctx__$1,bindings);
}
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (4):
var a0_SHARP_ = (function (){var G__39288 = ctx;
var G__39289 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39288,G__39289) : sci.impl.analyzer.analyze.call(null,G__39288,G__39289));
})();
var a1_SHARP_ = (function (){var G__39290 = ctx;
var G__39291 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39290,G__39291) : sci.impl.analyzer.analyze.call(null,G__39290,G__39291));
})();
var a2_SHARP_ = (function (){var G__39292 = ctx;
var G__39293 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39292,G__39293) : sci.impl.analyzer.analyze.call(null,G__39292,G__39293));
})();
var a3_SHARP_ = (function (){var G__39294 = ctx;
var G__39295 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39294,G__39295) : sci.impl.analyzer.analyze.call(null,G__39294,G__39295));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var or__5162__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = sci.impl.types.eval(a2_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
return sci.impl.types.eval(a3_SHARP_,ctx__$1,bindings);
}
}
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (5):
var a0_SHARP_ = (function (){var G__39297 = ctx;
var G__39298 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39297,G__39298) : sci.impl.analyzer.analyze.call(null,G__39297,G__39298));
})();
var a1_SHARP_ = (function (){var G__39299 = ctx;
var G__39300 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39299,G__39300) : sci.impl.analyzer.analyze.call(null,G__39299,G__39300));
})();
var a2_SHARP_ = (function (){var G__39301 = ctx;
var G__39302 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39301,G__39302) : sci.impl.analyzer.analyze.call(null,G__39301,G__39302));
})();
var a3_SHARP_ = (function (){var G__39303 = ctx;
var G__39304 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39303,G__39304) : sci.impl.analyzer.analyze.call(null,G__39303,G__39304));
})();
var a4_SHARP_ = (function (){var G__39305 = ctx;
var G__39306 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(4));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39305,G__39306) : sci.impl.analyzer.analyze.call(null,G__39305,G__39306));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var or__5162__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = sci.impl.types.eval(a2_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
var or__5162__auto____$3 = sci.impl.types.eval(a3_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto____$3)){
return or__5162__auto____$3;
} else {
return sci.impl.types.eval(a4_SHARP_,ctx__$1,bindings);
}
}
}
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39264))));

}
})();
if((child_count_SHARP_ > (1))){
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"or","or",235744169),children__$1], null));
} else {
return n__32249__auto__;
}
} else {
return node;
}
}
});
sci.impl.analyzer.return_and = (function sci$impl$analyzer$return_and(ctx,expr,children){
var child_count_SHARP_ = cljs.core.count(children);
if((child_count_SHARP_ > (5))){
var a0_SHARP_ = (function (){var G__39307 = ctx;
var G__39308 = expr;
var G__39309 = cljs.core.take.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_and.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_and.cljs$core$IFn$_invoke$arity$3(G__39307,G__39308,G__39309) : sci.impl.analyzer.return_and.call(null,G__39307,G__39308,G__39309));
})();
var a1_SHARP_ = (function (){var G__39310 = ctx;
var G__39311 = expr;
var G__39312 = cljs.core.drop.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_and.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_and.cljs$core$IFn$_invoke$arity$3(G__39310,G__39311,G__39312) : sci.impl.analyzer.return_and.call(null,G__39310,G__39311,G__39312));
})();
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var and__5160__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto__)){
return sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
} else {
return and__5160__auto__;
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"and","and",-971899817),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [a0_SHARP_,a1_SHARP_], null)], null));
} else {
return n__32249__auto__;
}
} else {
var children__$1 = sci.impl.analyzer.analyze_children_tail(ctx,children);
var node = (function (){var G__39317 = child_count_SHARP_;
switch (G__39317) {
case (0):
return true;

break;
case (1):
var G__39318 = ctx;
var G__39319 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39318,G__39319) : sci.impl.analyzer.analyze.call(null,G__39318,G__39319));

break;
case (2):
var a0_SHARP_ = (function (){var G__39320 = ctx;
var G__39321 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39320,G__39321) : sci.impl.analyzer.analyze.call(null,G__39320,G__39321));
})();
var a1_SHARP_ = (function (){var G__39322 = ctx;
var G__39323 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39322,G__39323) : sci.impl.analyzer.analyze.call(null,G__39322,G__39323));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var and__5160__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto__)){
return sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
} else {
return and__5160__auto__;
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (3):
var a0_SHARP_ = (function (){var G__39324 = ctx;
var G__39325 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39324,G__39325) : sci.impl.analyzer.analyze.call(null,G__39324,G__39325));
})();
var a1_SHARP_ = (function (){var G__39326 = ctx;
var G__39327 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39326,G__39327) : sci.impl.analyzer.analyze.call(null,G__39326,G__39327));
})();
var a2_SHARP_ = (function (){var G__39328 = ctx;
var G__39329 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39328,G__39329) : sci.impl.analyzer.analyze.call(null,G__39328,G__39329));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var and__5160__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto____$1)){
return sci.impl.types.eval(a2_SHARP_,ctx__$1,bindings);
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (4):
var a0_SHARP_ = (function (){var G__39330 = ctx;
var G__39331 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39330,G__39331) : sci.impl.analyzer.analyze.call(null,G__39330,G__39331));
})();
var a1_SHARP_ = (function (){var G__39332 = ctx;
var G__39333 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39332,G__39333) : sci.impl.analyzer.analyze.call(null,G__39332,G__39333));
})();
var a2_SHARP_ = (function (){var G__39334 = ctx;
var G__39335 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39334,G__39335) : sci.impl.analyzer.analyze.call(null,G__39334,G__39335));
})();
var a3_SHARP_ = (function (){var G__39336 = ctx;
var G__39337 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39336,G__39337) : sci.impl.analyzer.analyze.call(null,G__39336,G__39337));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var and__5160__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto____$1)){
var and__5160__auto____$2 = sci.impl.types.eval(a2_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto____$2)){
return sci.impl.types.eval(a3_SHARP_,ctx__$1,bindings);
} else {
return and__5160__auto____$2;
}
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (5):
var a0_SHARP_ = (function (){var G__39338 = ctx;
var G__39339 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39338,G__39339) : sci.impl.analyzer.analyze.call(null,G__39338,G__39339));
})();
var a1_SHARP_ = (function (){var G__39340 = ctx;
var G__39341 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39340,G__39341) : sci.impl.analyzer.analyze.call(null,G__39340,G__39341));
})();
var a2_SHARP_ = (function (){var G__39342 = ctx;
var G__39343 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39342,G__39343) : sci.impl.analyzer.analyze.call(null,G__39342,G__39343));
})();
var a3_SHARP_ = (function (){var G__39344 = ctx;
var G__39345 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39344,G__39345) : sci.impl.analyzer.analyze.call(null,G__39344,G__39345));
})();
var a4_SHARP_ = (function (){var G__39346 = ctx;
var G__39347 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(4));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39346,G__39347) : sci.impl.analyzer.analyze.call(null,G__39346,G__39347));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var and__5160__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto____$1)){
var and__5160__auto____$2 = sci.impl.types.eval(a2_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto____$2)){
var and__5160__auto____$3 = sci.impl.types.eval(a3_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto____$3)){
return sci.impl.types.eval(a4_SHARP_,ctx__$1,bindings);
} else {
return and__5160__auto____$3;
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
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39317))));

}
})();
if((child_count_SHARP_ > (1))){
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"and","and",-971899817),children__$1], null));
} else {
return n__32249__auto__;
}
} else {
return node;
}
}
});
sci.impl.analyzer.return_recur = (function sci$impl$analyzer$return_recur(ctx,expr,analyzed_children){
if(cljs.core.truth_(sci.impl.analyzer.recur_target_QMARK_(ctx))){
} else {
sci.impl.analyzer.throw_error_with_location((function (){var G__39356 = new cljs.core.Keyword(null,"no-recur-reason","no-recur-reason",-1993064353).cljs$core$IFn$_invoke$arity$1(ctx);
var G__39356__$1 = (((G__39356 instanceof cljs.core.Keyword))?G__39356.fqn:null);
switch (G__39356__$1) {
case "try":
return "Cannot recur across try";

break;
default:
return "Can only recur from tail position";

}
})(),expr);
}

var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(ctx);
var expected_count39354 = cljs.core.count(params);
var arg_count39355 = cljs.core.count(analyzed_children);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(expected_count39354,arg_count39355)){
} else {
sci.impl.analyzer.throw_error_with_location((""+"Mismatched argument count to recur, expected: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(expected_count39354)+" args, got: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arg_count39355)),expr);
}

var G__39357 = arg_count39355;
switch (G__39357) {
case (0):
var recur__37719__auto__ = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return recur__37719__auto__;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (1):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
(bindings[(0)] = eval_0);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (2):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (3):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (4):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (5):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (6):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (7):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (8):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (9):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (10):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (11):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (12):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var param11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(11));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
var eval_11 = sci.impl.types.eval(arg11,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

(bindings[(11)] = eval_11);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (13):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var param11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var param12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(12));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
var eval_11 = sci.impl.types.eval(arg11,ctx__$1,bindings);
var eval_12 = sci.impl.types.eval(arg12,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

(bindings[(11)] = eval_11);

(bindings[(12)] = eval_12);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (14):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var param11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var param12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var param13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(13));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
var eval_11 = sci.impl.types.eval(arg11,ctx__$1,bindings);
var eval_12 = sci.impl.types.eval(arg12,ctx__$1,bindings);
var eval_13 = sci.impl.types.eval(arg13,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

(bindings[(11)] = eval_11);

(bindings[(12)] = eval_12);

(bindings[(13)] = eval_13);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (15):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var param11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var param12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var param13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var param14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(14));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
var eval_11 = sci.impl.types.eval(arg11,ctx__$1,bindings);
var eval_12 = sci.impl.types.eval(arg12,ctx__$1,bindings);
var eval_13 = sci.impl.types.eval(arg13,ctx__$1,bindings);
var eval_14 = sci.impl.types.eval(arg14,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

(bindings[(11)] = eval_11);

(bindings[(12)] = eval_12);

(bindings[(13)] = eval_13);

(bindings[(14)] = eval_14);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (16):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var param11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var param12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var param13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var param14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(14));
var arg15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(15));
var param15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(15));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
var eval_11 = sci.impl.types.eval(arg11,ctx__$1,bindings);
var eval_12 = sci.impl.types.eval(arg12,ctx__$1,bindings);
var eval_13 = sci.impl.types.eval(arg13,ctx__$1,bindings);
var eval_14 = sci.impl.types.eval(arg14,ctx__$1,bindings);
var eval_15 = sci.impl.types.eval(arg15,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

(bindings[(11)] = eval_11);

(bindings[(12)] = eval_12);

(bindings[(13)] = eval_13);

(bindings[(14)] = eval_14);

(bindings[(15)] = eval_15);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (17):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var param11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var param12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var param13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var param14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(14));
var arg15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(15));
var param15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(15));
var arg16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(16));
var param16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(16));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
var eval_11 = sci.impl.types.eval(arg11,ctx__$1,bindings);
var eval_12 = sci.impl.types.eval(arg12,ctx__$1,bindings);
var eval_13 = sci.impl.types.eval(arg13,ctx__$1,bindings);
var eval_14 = sci.impl.types.eval(arg14,ctx__$1,bindings);
var eval_15 = sci.impl.types.eval(arg15,ctx__$1,bindings);
var eval_16 = sci.impl.types.eval(arg16,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

(bindings[(11)] = eval_11);

(bindings[(12)] = eval_12);

(bindings[(13)] = eval_13);

(bindings[(14)] = eval_14);

(bindings[(15)] = eval_15);

(bindings[(16)] = eval_16);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (18):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var param11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var param12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var param13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var param14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(14));
var arg15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(15));
var param15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(15));
var arg16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(16));
var param16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(16));
var arg17 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(17));
var param17 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(17));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
var eval_11 = sci.impl.types.eval(arg11,ctx__$1,bindings);
var eval_12 = sci.impl.types.eval(arg12,ctx__$1,bindings);
var eval_13 = sci.impl.types.eval(arg13,ctx__$1,bindings);
var eval_14 = sci.impl.types.eval(arg14,ctx__$1,bindings);
var eval_15 = sci.impl.types.eval(arg15,ctx__$1,bindings);
var eval_16 = sci.impl.types.eval(arg16,ctx__$1,bindings);
var eval_17 = sci.impl.types.eval(arg17,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

(bindings[(11)] = eval_11);

(bindings[(12)] = eval_12);

(bindings[(13)] = eval_13);

(bindings[(14)] = eval_14);

(bindings[(15)] = eval_15);

(bindings[(16)] = eval_16);

(bindings[(17)] = eval_17);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (19):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var param11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var param12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var param13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var param14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(14));
var arg15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(15));
var param15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(15));
var arg16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(16));
var param16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(16));
var arg17 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(17));
var param17 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(17));
var arg18 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(18));
var param18 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(18));
var recur39353 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
var eval_11 = sci.impl.types.eval(arg11,ctx__$1,bindings);
var eval_12 = sci.impl.types.eval(arg12,ctx__$1,bindings);
var eval_13 = sci.impl.types.eval(arg13,ctx__$1,bindings);
var eval_14 = sci.impl.types.eval(arg14,ctx__$1,bindings);
var eval_15 = sci.impl.types.eval(arg15,ctx__$1,bindings);
var eval_16 = sci.impl.types.eval(arg16,ctx__$1,bindings);
var eval_17 = sci.impl.types.eval(arg17,ctx__$1,bindings);
var eval_18 = sci.impl.types.eval(arg18,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

(bindings[(11)] = eval_11);

(bindings[(12)] = eval_12);

(bindings[(13)] = eval_13);

(bindings[(14)] = eval_14);

(bindings[(15)] = eval_15);

(bindings[(16)] = eval_16);

(bindings[(17)] = eval_17);

(bindings[(18)] = eval_18);

return recur39353;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
default:
var recur__37720__auto__ = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var evaled__37721__auto__ = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (a__37722__auto__){
return sci.impl.types.eval(a__37722__auto__,ctx__$1,bindings);
}),analyzed_children);
var n__5762__auto___40705 = arg_count39355;
var i__37723__auto___40706 = (0);
while(true){
if((i__37723__auto___40706 < n__5762__auto___40705)){
(bindings[(i__37723__auto___40706 | 0)] = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(evaled__37721__auto__,i__37723__auto___40706));

var G__40707 = (i__37723__auto___40706 + (1));
i__37723__auto___40706 = G__40707;
continue;
} else {
}
break;
}

return recur__37720__auto__;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

}
});
sci.impl.analyzer.analyze_children = (function sci$impl$analyzer$analyze_children(ctx,children){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__39536_SHARP_){
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,p1__39536_SHARP_) : sci.impl.analyzer.analyze.call(null,ctx,p1__39536_SHARP_));
}),children);
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
sci.impl.analyzer.FnBody = (function (params,body,fixed_arity,var_arg_name,self_ref_idx,iden__GT_invoke_idx,__meta,__extmap,__hash){
this.params = params;
this.body = body;
this.fixed_arity = fixed_arity;
this.var_arg_name = var_arg_name;
this.self_ref_idx = self_ref_idx;
this.iden__GT_invoke_idx = iden__GT_invoke_idx;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(sci.impl.analyzer.FnBody.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5469__auto__,k__5470__auto__){
var self__ = this;
var this__5469__auto____$1 = this;
return this__5469__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5470__auto__,null);
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5471__auto__,k39541,else__5472__auto__){
var self__ = this;
var this__5471__auto____$1 = this;
var G__39545 = k39541;
var G__39545__$1 = (((G__39545 instanceof cljs.core.Keyword))?G__39545.fqn:null);
switch (G__39545__$1) {
case "params":
return self__.params;

break;
case "body":
return self__.body;

break;
case "fixed-arity":
return self__.fixed_arity;

break;
case "var-arg-name":
return self__.var_arg_name;

break;
case "self-ref-idx":
return self__.self_ref_idx;

break;
case "iden->invoke-idx":
return self__.iden__GT_invoke_idx;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k39541,else__5472__auto__);

}
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5489__auto__,f__5490__auto__,init__5491__auto__){
var self__ = this;
var this__5489__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5492__auto__,p__39546){
var vec__39547 = p__39546;
var k__5493__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39547,(0),null);
var v__5494__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39547,(1),null);
return (f__5490__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5490__auto__.cljs$core$IFn$_invoke$arity$3(ret__5492__auto__,k__5493__auto__,v__5494__auto__) : f__5490__auto__.call(null,ret__5492__auto__,k__5493__auto__,v__5494__auto__));
}),init__5491__auto__,this__5489__auto____$1);
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5484__auto__,writer__5485__auto__,opts__5486__auto__){
var self__ = this;
var this__5484__auto____$1 = this;
var pr_pair__5487__auto__ = (function (keyval__5488__auto__){
return cljs.core.pr_sequential_writer(writer__5485__auto__,cljs.core.pr_writer,""," ","",opts__5486__auto__,keyval__5488__auto__);
});
return cljs.core.pr_sequential_writer(writer__5485__auto__,pr_pair__5487__auto__,"#sci.impl.analyzer.FnBody{",", ","}",opts__5486__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"params","params",710516235),self__.params],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"body","body",-2049205669),self__.body],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),self__.fixed_arity],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),self__.var_arg_name],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),self__.self_ref_idx],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),self__.iden__GT_invoke_idx],null))], null),self__.__extmap));
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__39540){
var self__ = this;
var G__39540__$1 = this;
return (new cljs.core.RecordIter((0),G__39540__$1,6,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5467__auto__){
var self__ = this;
var this__5467__auto____$1 = this;
return self__.__meta;
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5464__auto__){
var self__ = this;
var this__5464__auto____$1 = this;
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,self__.__hash));
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5473__auto__){
var self__ = this;
var this__5473__auto____$1 = this;
return (6 + cljs.core.count(self__.__extmap));
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5465__auto__){
var self__ = this;
var this__5465__auto____$1 = this;
var h__5272__auto__ = self__.__hash;
if((!((h__5272__auto__ == null)))){
return h__5272__auto__;
} else {
var h__5272__auto____$1 = (function (coll__5466__auto__){
return (1733662014 ^ cljs.core.hash_unordered_coll(coll__5466__auto__));
})(this__5465__auto____$1);
(self__.__hash = h__5272__auto____$1);

return h__5272__auto____$1;
}
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this39542,other39543){
var self__ = this;
var this39542__$1 = this;
return (((!((other39543 == null)))) && ((((this39542__$1.constructor === other39543.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this39542__$1.params,other39543.params)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this39542__$1.body,other39543.body)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this39542__$1.fixed_arity,other39543.fixed_arity)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this39542__$1.var_arg_name,other39543.var_arg_name)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this39542__$1.self_ref_idx,other39543.self_ref_idx)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this39542__$1.iden__GT_invoke_idx,other39543.iden__GT_invoke_idx)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this39542__$1.__extmap,other39543.__extmap)))))))))))))))));
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5479__auto__,k__5480__auto__){
var self__ = this;
var this__5479__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),null,new cljs.core.Keyword(null,"params","params",710516235),null,new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),null,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),null,new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),null,new cljs.core.Keyword(null,"body","body",-2049205669),null], null), null),k__5480__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5479__auto____$1),self__.__meta),k__5480__auto__);
} else {
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5480__auto__)),null));
}
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5476__auto__,k39541){
var self__ = this;
var this__5476__auto____$1 = this;
var G__39574 = k39541;
var G__39574__$1 = (((G__39574 instanceof cljs.core.Keyword))?G__39574.fqn:null);
switch (G__39574__$1) {
case "params":
case "body":
case "fixed-arity":
case "var-arg-name":
case "self-ref-idx":
case "iden->invoke-idx":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k39541);

}
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5477__auto__,k__5478__auto__,G__39540){
var self__ = this;
var this__5477__auto____$1 = this;
var pred__39578 = cljs.core.keyword_identical_QMARK_;
var expr__39579 = k__5478__auto__;
if(cljs.core.truth_((pred__39578.cljs$core$IFn$_invoke$arity$2 ? pred__39578.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),expr__39579) : pred__39578.call(null,new cljs.core.Keyword(null,"params","params",710516235),expr__39579)))){
return (new sci.impl.analyzer.FnBody(G__39540,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__39578.cljs$core$IFn$_invoke$arity$2 ? pred__39578.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"body","body",-2049205669),expr__39579) : pred__39578.call(null,new cljs.core.Keyword(null,"body","body",-2049205669),expr__39579)))){
return (new sci.impl.analyzer.FnBody(self__.params,G__39540,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__39578.cljs$core$IFn$_invoke$arity$2 ? pred__39578.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),expr__39579) : pred__39578.call(null,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),expr__39579)))){
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,G__39540,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__39578.cljs$core$IFn$_invoke$arity$2 ? pred__39578.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),expr__39579) : pred__39578.call(null,new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),expr__39579)))){
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,G__39540,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__39578.cljs$core$IFn$_invoke$arity$2 ? pred__39578.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),expr__39579) : pred__39578.call(null,new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),expr__39579)))){
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,G__39540,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__39578.cljs$core$IFn$_invoke$arity$2 ? pred__39578.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),expr__39579) : pred__39578.call(null,new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),expr__39579)))){
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,G__39540,self__.__meta,self__.__extmap,null));
} else {
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5478__auto__,G__39540),null));
}
}
}
}
}
}
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5482__auto__){
var self__ = this;
var this__5482__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"params","params",710516235),self__.params,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"body","body",-2049205669),self__.body,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),self__.fixed_arity,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),self__.var_arg_name,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),self__.self_ref_idx,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),self__.iden__GT_invoke_idx,null))], null),self__.__extmap));
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5468__auto__,G__39540){
var self__ = this;
var this__5468__auto____$1 = this;
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,G__39540,self__.__extmap,self__.__hash));
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5474__auto__,entry__5475__auto__){
var self__ = this;
var this__5474__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5475__auto__)){
return this__5474__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5475__auto__,(0)),cljs.core._nth(entry__5475__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5474__auto____$1,entry__5475__auto__);
}
}));

(sci.impl.analyzer.FnBody.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"params","params",-1943919534,null),new cljs.core.Symbol(null,"body","body",-408674142,null),new cljs.core.Symbol(null,"fixed-arity","fixed-arity",-1067989900,null),new cljs.core.Symbol(null,"var-arg-name","var-arg-name",540506640,null),new cljs.core.Symbol(null,"self-ref-idx","self-ref-idx",255993715,null),new cljs.core.Symbol(null,"iden->invoke-idx","iden->invoke-idx",-157095499,null)], null);
}));

(sci.impl.analyzer.FnBody.cljs$lang$type = true);

(sci.impl.analyzer.FnBody.cljs$lang$ctorPrSeq = (function (this__5515__auto__){
return (new cljs.core.List(null,"sci.impl.analyzer/FnBody",null,(1),null));
}));

(sci.impl.analyzer.FnBody.cljs$lang$ctorPrWriter = (function (this__5515__auto__,writer__5516__auto__){
return cljs.core._write(writer__5516__auto__,"sci.impl.analyzer/FnBody");
}));

/**
 * Positional factory function for sci.impl.analyzer/FnBody.
 */
sci.impl.analyzer.__GT_FnBody = (function sci$impl$analyzer$__GT_FnBody(params,body,fixed_arity,var_arg_name,self_ref_idx,iden__GT_invoke_idx){
return (new sci.impl.analyzer.FnBody(params,body,fixed_arity,var_arg_name,self_ref_idx,iden__GT_invoke_idx,null,null,null));
});

/**
 * Factory function for sci.impl.analyzer/FnBody, taking a map of keywords to field values.
 */
sci.impl.analyzer.map__GT_FnBody = (function sci$impl$analyzer$map__GT_FnBody(G__39544){
var extmap__5511__auto__ = (function (){var G__39604 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__39544,new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026)], 0));
if(cljs.core.record_QMARK_(G__39544)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__39604);
} else {
return G__39604;
}
})();
return (new sci.impl.analyzer.FnBody(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(G__39544),new cljs.core.Keyword(null,"body","body",-2049205669).cljs$core$IFn$_invoke$arity$1(G__39544),new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869).cljs$core$IFn$_invoke$arity$1(G__39544),new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887).cljs$core$IFn$_invoke$arity$1(G__39544),new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812).cljs$core$IFn$_invoke$arity$1(G__39544),new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026).cljs$core$IFn$_invoke$arity$1(G__39544),null,cljs.core.not_empty(extmap__5511__auto__),null));
});

sci.impl.analyzer.bind_params = (function sci$impl$analyzer$bind_params(bindings,param_names){
var param_count = cljs.core.count(param_names);
var i = (0);
var bindings__$1 = bindings;
var iden__GT_invoke_idx = cljs.core.PersistentArrayMap.EMPTY;
while(true){
if((i < param_count)){
var iden = cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
var param_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(param_names,i);
var G__40710 = (i + (1));
var G__40711 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(bindings__$1,param_name),param_name,iden);
var G__40712 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(iden__GT_invoke_idx,iden,i);
i = G__40710;
bindings__$1 = G__40711;
iden__GT_invoke_idx = G__40712;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bindings__$1,iden__GT_invoke_idx], null);
}
break;
}
});
sci.impl.analyzer.expand_fn_args_PLUS_body = (function sci$impl$analyzer$expand_fn_args_PLUS_body(p__39607,p__39608,_macro_QMARK_,fn_name,fn_id,async_QMARK_){
var map__39609 = p__39607;
var map__39609__$1 = cljs.core.__destructure_map(map__39609);
var ctx = map__39609__$1;
var fn_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39609__$1,new cljs.core.Keyword(null,"fn-expr","fn-expr",-933027985));
var vec__39610 = p__39608;
var seq__39611 = cljs.core.seq(vec__39610);
var first__39612 = cljs.core.first(seq__39611);
var seq__39611__$1 = cljs.core.next(seq__39611);
var binding_vector = first__39612;
var body_exprs = seq__39611__$1;
if(cljs.core.truth_(binding_vector)){
} else {
sci.impl.analyzer.throw_error_with_location("Parameter declaration missing.",fn_expr);
}

if(cljs.core.vector_QMARK_(binding_vector)){
} else {
sci.impl.analyzer.throw_error_with_location("Parameter declaration should be a vector",fn_expr);
}

var arg_count = cljs.core.count(binding_vector);
var fixed_arity = (function (){var i = (0);
while(true){
if((((i < arg_count)) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"&","&",-2144855648,null),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(binding_vector,i))))){
var G__40713 = (i + (1));
i = G__40713;
continue;
} else {
return i;
}
break;
}
})();
var var_arg_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(binding_vector,(fixed_arity + (1)));
var fixed_args = cljs.core.subvec.cljs$core$IFn$_invoke$arity$3(binding_vector,(0),fixed_arity);
var param_names = (function (){var G__39616 = fixed_args;
if(cljs.core.truth_(var_arg_name)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__39616,var_arg_name);
} else {
return G__39616;
}
})();
var ctx__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"params","params",710516235),param_names);
var vec__39613 = sci.impl.analyzer.bind_params(new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx__$1),param_names);
var bindings = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39613,(0),null);
var iden__GT_invoke_idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39613,(1),null);
var ctx__$2 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192),bindings);
var ctx__$3 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx__$2,new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),iden__GT_invoke_idx);
var ctx__$4 = cljs.core.update.cljs$core$IFn$_invoke$arity$4(ctx__$3,new cljs.core.Keyword(null,"parents","parents",-2027538891),cljs.core.conj,(function (){var or__5162__auto__ = var_arg_name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return fixed_arity;
}
})());
var _ = cljs.core._vreset_BANG_(new cljs.core.Keyword(null,"closure-bindings","closure-bindings",112932037).cljs$core$IFn$_invoke$arity$1(ctx__$4),cljs.core.assoc_in(cljs.core._deref(new cljs.core.Keyword(null,"closure-bindings","closure-bindings",112932037).cljs$core$IFn$_invoke$arity$1(ctx__$4)),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"parents","parents",-2027538891).cljs$core$IFn$_invoke$arity$1(ctx__$4),new cljs.core.Keyword(null,"syms","syms",-1575891762)),iden__GT_invoke_idx));
var body_exprs__$1 = (cljs.core.truth_(async_QMARK_)?(function (){var locals = cljs.core.set(cljs.core.keys(new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx__$4)));
return sci.impl.async_macro.transform_async_fn_body(ctx__$4,locals,body_exprs);
})():body_exprs);
var this_as_vol = cljs.core.volatile_BANG_(false);
var ctx__$5 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx__$4,new cljs.core.Keyword(null,"this-as","this-as",1805440029),this_as_vol);
var body = sci.impl.analyzer.return_do(sci.impl.analyzer.with_recur_target(ctx__$5,true),fn_expr,body_exprs__$1);
var iden__GT_invoke_idx__$1 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(new cljs.core.Keyword(null,"closure-bindings","closure-bindings",112932037).cljs$core$IFn$_invoke$arity$1(ctx__$5)),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"parents","parents",-2027538891).cljs$core$IFn$_invoke$arity$1(ctx__$5),new cljs.core.Keyword(null,"syms","syms",-1575891762)));
var self_ref_idx = (cljs.core.truth_(fn_name)?cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx__$1,fn_id):null);
var G__39618 = sci.impl.analyzer.__GT_FnBody(binding_vector,body,fixed_arity,var_arg_name,self_ref_idx,iden__GT_invoke_idx__$1);
var G__39618__$1 = (cljs.core.truth_(var_arg_name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__39618,new cljs.core.Keyword(null,"vararg-idx","vararg-idx",-590991228),cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx__$1,cljs.core.get.cljs$core$IFn$_invoke$arity$2(bindings,var_arg_name))):G__39618);
if(cljs.core.truth_(cljs.core.deref(this_as_vol))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__39618__$1,new cljs.core.Keyword(null,"this-as-idx","this-as-idx",-303187115),cljs.core.deref(this_as_vol));
} else {
return G__39618__$1;
}
});
sci.impl.analyzer.analyzed_fn_meta = (function sci$impl$analyzer$analyzed_fn_meta(ctx,m){
var meta_needs_eval_QMARK_ = (cljs.core.count(m) > (2));
var m__$1 = ((meta_needs_eval_QMARK_)?cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$4((function (){var G__39619 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"meta","meta",1499536964),true);
var G__39620 = m;
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39619,G__39620) : sci.impl.analyzer.analyze.call(null,G__39619,G__39620));
})(),cljs.core.assoc,new cljs.core.Keyword("sci.impl","op","sci.impl/op",950953978),new cljs.core.Keyword(null,"eval","eval",-1103567905)):m);
return m__$1;
});
/**
 * Returns (fn [ctx enclosed-array]) that makes the fn for one arity body.
 */
sci.impl.analyzer.fn_body_maker = (function sci$impl$analyzer$fn_body_maker(fn_body,fn_name,nsm,macro_QMARK_){
var fixed_arity = new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869).cljs$core$IFn$_invoke$arity$1(fn_body);
var copy_enclosed__GT_invocation = new cljs.core.Keyword(null,"copy-enclosed->invocation","copy-enclosed->invocation",-1322388729).cljs$core$IFn$_invoke$arity$1(fn_body);
var invoc_size = new cljs.core.Keyword(null,"invoc-size","invoc-size",2053298058).cljs$core$IFn$_invoke$arity$1(fn_body);
var invoc_size__$1 = (((invoc_size === (0)))?null:invoc_size);
var body = new cljs.core.Keyword(null,"body","body",-2049205669).cljs$core$IFn$_invoke$arity$1(fn_body);
var vararg_idx = new cljs.core.Keyword(null,"vararg-idx","vararg-idx",-590991228).cljs$core$IFn$_invoke$arity$1(fn_body);
var this_as_idx = new cljs.core.Keyword(null,"this-as-idx","this-as-idx",-303187115).cljs$core$IFn$_invoke$arity$1(fn_body);
var interpreted = (function (ctx,enclosed_array){
return sci.impl.fns.fun(ctx,enclosed_array,body,fn_name,macro_QMARK_,fixed_arity,copy_enclosed__GT_invocation,body,invoc_size__$1,nsm,vararg_idx,this_as_idx);
});
return sci.impl.jit.fn_maker(fn_body,interpreted);
});
sci.impl.analyzer.single_arity_fn = (function sci$impl$analyzer$single_arity_fn(bindings_fn,fn_body,fn_name,self_ref_in_enclosed_idx,self_ref_QMARK_,nsm,fn_meta,macro_QMARK_,capture_pairs,enclosed_array_cnt){
var maker = sci.impl.analyzer.fn_body_maker(fn_body,fn_name,nsm,macro_QMARK_);
var node = sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
var enclosed_array = (bindings_fn.cljs$core$IFn$_invoke$arity$1 ? bindings_fn.cljs$core$IFn$_invoke$arity$1(bindings) : bindings_fn.call(null,bindings));
var f = (maker.cljs$core$IFn$_invoke$arity$2 ? maker.cljs$core$IFn$_invoke$arity$2(ctx,enclosed_array) : maker.call(null,ctx,enclosed_array));
var f__$1 = (((fn_meta == null))?f:(function (){var fn_meta__$1 = sci.impl.types.eval(fn_meta,ctx,bindings);
return cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$3(f,cljs.core.merge,fn_meta__$1);
})());
var f__$2 = (cljs.core.truth_(macro_QMARK_)?cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$2(f__$1,(function (p1__39630_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__39630_SHARP_,new cljs.core.Keyword("sci","macro","sci/macro",-868536151),macro_QMARK_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword("sci.impl","inner-fn","sci.impl/inner-fn",1663302998),f__$1], 0));
})):f__$1);
if(cljs.core.truth_(self_ref_QMARK_)){
(enclosed_array[self_ref_in_enclosed_idx] = f__$2);
} else {
}

return f__$2;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
if(cljs.core.truth_((function (){var or__5162__auto__ = fn_meta;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return macro_QMARK_;
}
})())){
return node;
} else {
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"mkfn","mkfn",1271003421),(function (ctx,enclosed_array){
var f = (maker.cljs$core$IFn$_invoke$arity$2 ? maker.cljs$core$IFn$_invoke$arity$2(ctx,enclosed_array) : maker.call(null,ctx,enclosed_array));
if(cljs.core.truth_(self_ref_QMARK_)){
(enclosed_array[self_ref_in_enclosed_idx] = f);
} else {
}

return f;
}),capture_pairs,enclosed_array_cnt], null));
} else {
return n__32249__auto__;
}
}
});
sci.impl.analyzer.analyze_fn_STAR_ = (function sci$impl$analyzer$analyze_fn_STAR_(ctx,p__39676){
var vec__39677 = p__39676;
var seq__39678 = cljs.core.seq(vec__39677);
var first__39679 = cljs.core.first(seq__39678);
var seq__39678__$1 = cljs.core.next(seq__39678);
var fn_sym = first__39679;
var first__39679__$1 = cljs.core.first(seq__39678__$1);
var seq__39678__$2 = cljs.core.next(seq__39678__$1);
var name_QMARK_ = first__39679__$1;
var body = seq__39678__$2;
var fn_expr = vec__39677;
var fn_expr_m = cljs.core.meta(fn_expr);
var fn_extra_m = new cljs.core.Keyword("sci.impl","fn","sci.impl/fn",1695180073).cljs$core$IFn$_invoke$arity$1(fn_expr_m);
var macro_QMARK_ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(fn_extra_m);
var defn_name = new cljs.core.Keyword(null,"fn-name","fn-name",-766594004).cljs$core$IFn$_invoke$arity$1(fn_extra_m);
var fn_expr_m__$1 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(fn_expr_m,new cljs.core.Keyword("sci.impl","fn","sci.impl/fn",1695180073));
var ctx__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"fn-expr","fn-expr",-933027985),fn_expr);
var fn_name = (((name_QMARK_ instanceof cljs.core.Symbol))?name_QMARK_:null);
var body__$1 = (cljs.core.truth_(fn_name)?body:cljs.core.cons(name_QMARK_,body));
var bodies = ((cljs.core.seq_QMARK_(cljs.core.first(body__$1)))?body__$1:new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [body__$1], null));
var async_QMARK_ = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(fn_expr_m__$1);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(fn_sym));
}
})();
var fn_id = cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
var parents = cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY)(new cljs.core.Keyword(null,"parents","parents",-2027538891).cljs$core$IFn$_invoke$arity$1(ctx__$1),fn_id);
var ctx__$2 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx__$1,new cljs.core.Keyword(null,"parents","parents",-2027538891),parents);
var ctx__$3 = (cljs.core.truth_(fn_name)?cljs.core.assoc_in(ctx__$2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"bindings","bindings",1271397192),fn_name], null),fn_id):ctx__$2);
var fn_name__$1 = (function (){var or__5162__auto__ = defn_name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return fn_name;
}
})();
var bindings = new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx__$3);
var bound_idens = cljs.core.set(cljs.core.vals(bindings));
var ctx__$4 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx__$3,new cljs.core.Keyword(null,"outer-idens","outer-idens",1197381241),bound_idens);
var closure_bindings = new cljs.core.Keyword(null,"closure-bindings","closure-bindings",112932037).cljs$core$IFn$_invoke$arity$1(ctx__$4);
var analyzed_bodies = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__39687,body__$2){
var map__39688 = p__39687;
var map__39688__$1 = cljs.core.__destructure_map(map__39688);
var acc = map__39688__$1;
var max_fixed = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39688__$1,new cljs.core.Keyword(null,"max-fixed","max-fixed",166770124));
var min_varargs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39688__$1,new cljs.core.Keyword(null,"min-varargs","min-varargs",1999010596));
var orig_body = body__$2;
var arglist = cljs.core.first(body__$2);
var body__$3 = sci.impl.analyzer.expand_fn_args_PLUS_body(ctx__$4,body__$2,macro_QMARK_,fn_name__$1,fn_id,async_QMARK_);
var var_arg_name = new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887).cljs$core$IFn$_invoke$arity$1(body__$3);
var fixed_arity = new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869).cljs$core$IFn$_invoke$arity$1(body__$3);
var new_min_varargs = (cljs.core.truth_(var_arg_name)?fixed_arity:null);
if(cljs.core.truth_((function (){var and__5160__auto__ = var_arg_name;
if(cljs.core.truth_(and__5160__auto__)){
return min_varargs;
} else {
return and__5160__auto__;
}
})())){
sci.impl.analyzer.throw_error_with_location("Can't have more than 1 variadic overload",fn_expr);
} else {
}

if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.not(var_arg_name);
if(and__5160__auto__){
var and__5160__auto____$1 = min_varargs;
if(cljs.core.truth_(and__5160__auto____$1)){
return (fixed_arity > min_varargs);
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())){
sci.impl.analyzer.throw_error_with_location("Can't have fixed arity function with more params than variadic function",fn_expr);
} else {
}

return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(acc,new cljs.core.Keyword(null,"min-varargs","min-varargs",1999010596),new_min_varargs,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"max-fixed","max-fixed",166770124),cljs.core.max.cljs$core$IFn$_invoke$arity$2(fixed_arity,max_fixed)], 0)),new cljs.core.Keyword(null,"bodies","bodies",-1295887172),cljs.core.conj,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(body__$3,new cljs.core.Keyword(null,"orig","orig",-1678309870),orig_body)),new cljs.core.Keyword(null,"arglists","arglists",1661989754),cljs.core.conj,arglist);
}),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"bodies","bodies",-1295887172),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"arglists","arglists",1661989754),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"min-var-args","min-var-args",-1883389660),null,new cljs.core.Keyword(null,"max-fixed","max-fixed",166770124),(-1)], null),bodies);
var cb_idens_by_arity = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(closure_bindings),parents);
var cb_idens = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.merge,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"syms","syms",-1575891762),cljs.core.vals(cb_idens_by_arity)));
var self_ref_QMARK_ = (cljs.core.truth_(fn_name__$1)?cljs.core.contains_QMARK_(cb_idens,fn_id):null);
var closed_over_idens = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(bound_idens,cljs.core.keys(cb_idens));
var iden__GT_invoke_idx = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(closure_bindings),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.pop(parents),new cljs.core.Keyword(null,"syms","syms",-1575891762)));
var closed_over_iden__GT_binding_idx = (cljs.core.truth_(iden__GT_invoke_idx)?cljs.core.zipmap(closed_over_idens,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx,closed_over_idens)):null);
var closed_over_cnt = cljs.core.count(closed_over_idens);
var iden__GT_enclosed_idx = cljs.core.zipmap(closed_over_idens,cljs.core.range.cljs$core$IFn$_invoke$arity$1(closed_over_cnt));
var iden__GT_enclosed_idx__$1 = (cljs.core.truth_(fn_name__$1)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(iden__GT_enclosed_idx,fn_id,closed_over_cnt):iden__GT_enclosed_idx);
var vec__39680 = (((function (){var or__5162__auto__ = self_ref_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.seq(closed_over_iden__GT_binding_idx);
}
})())?(function (){var enclosed_array_cnt = (function (){var G__39703 = closed_over_cnt;
if(cljs.core.truth_(fn_name__$1)){
return (G__39703 + (1));
} else {
return G__39703;
}
})();
var binding__GT_enclosed = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (iden){
var temp__5825__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx,iden);
if(cljs.core.truth_(temp__5825__auto__)){
var binding_idx = temp__5825__auto__;
var enclosed_idx = cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_enclosed_idx__$1,iden);
var G__39708 = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1((2));
(G__39708[(0)] = binding_idx);

(G__39708[(1)] = enclosed_idx);

return G__39708;
} else {
return null;
}
}),closed_over_idens));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (bindings__$1){
var a__5759__auto__ = binding__GT_enclosed;
var l__5760__auto__ = a__5759__auto__.length;
var idx = (0);
var ret = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(enclosed_array_cnt);
while(true){
if((idx < l__5760__auto__)){
var G__40714 = (idx + (1));
var G__40715 = (function (){var idxs = (binding__GT_enclosed[idx]);
var binding_idx = (idxs[(0)]);
var binding_val = (bindings__$1[binding_idx]);
var enclosed_idx = (idxs[(1)]);
(ret[enclosed_idx] = binding_val);

return ret;
})();
idx = G__40714;
ret = G__40715;
continue;
} else {
return ret;
}
break;
}
}),enclosed_array_cnt,cljs.core.vec(cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (iden){
var temp__5825__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx,iden);
if(cljs.core.truth_(temp__5825__auto__)){
var binding_idx = temp__5825__auto__;
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [binding_idx,cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_enclosed_idx__$1,iden)], null);
} else {
return null;
}
}),closed_over_idens))], null);
})():new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.constantly(null)], null));
var bindings_fn = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39680,(0),null);
var enclosed_array_cnt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39680,(1),null);
var capture_pairs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39680,(2),null);
var bodies__$1 = new cljs.core.Keyword(null,"bodies","bodies",-1295887172).cljs$core$IFn$_invoke$arity$1(analyzed_bodies);
var bodies__$2 = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (body__$2){
var iden__GT_invocation_idx = new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026).cljs$core$IFn$_invoke$arity$1(body__$2);
var invocation_self_idx = new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812).cljs$core$IFn$_invoke$arity$1(body__$2);
var enclosed__GT_invocation = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (iden){
var temp__5825__auto__ = (iden__GT_invocation_idx.cljs$core$IFn$_invoke$arity$1 ? iden__GT_invocation_idx.cljs$core$IFn$_invoke$arity$1(iden) : iden__GT_invocation_idx.call(null,iden));
if(cljs.core.truth_(temp__5825__auto__)){
var invocation_idx = temp__5825__auto__;
var G__39709 = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1((2));
(G__39709[(0)] = (iden__GT_enclosed_idx__$1.cljs$core$IFn$_invoke$arity$1 ? iden__GT_enclosed_idx__$1.cljs$core$IFn$_invoke$arity$1(iden) : iden__GT_enclosed_idx__$1.call(null,iden)));

(G__39709[(1)] = invocation_idx);

return G__39709;
} else {
return null;
}
}),closed_over_idens));
var invoc_size = cljs.core.count(iden__GT_invocation_idx);
var copy_enclosed__GT_invocation = (((enclosed__GT_invocation.length > (0)))?(function (enclosed_array,invoc_array){
var a__5759__auto__ = enclosed__GT_invocation;
var l__5760__auto__ = a__5759__auto__.length;
var idx = (0);
var ret = invoc_array;
while(true){
if((idx < l__5760__auto__)){
var G__40716 = (idx + (1));
var G__40717 = (function (){var idxs = (enclosed__GT_invocation[idx]);
var enclosed_idx = (idxs[(0)]);
var enclosed_val = (enclosed_array[enclosed_idx]);
var invoc_idx = (idxs[(1)]);
(ret[invoc_idx] = enclosed_val);

return ret;
})();
idx = G__40716;
ret = G__40717;
continue;
} else {
return ret;
}
break;
}
}):null);
var body__$3 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(body__$2,new cljs.core.Keyword(null,"invoc-size","invoc-size",2053298058),invoc_size,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"invocation-self-idx","invocation-self-idx",-1258983407),invocation_self_idx,new cljs.core.Keyword(null,"copy-enclosed->invocation","copy-enclosed->invocation",-1322388729),copy_enclosed__GT_invocation,new cljs.core.Keyword(null,"enclosed->invocation-idxs","enclosed->invocation-idxs",1969813322),enclosed__GT_invocation], 0));
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(body__$3,new cljs.core.Keyword(null,"jit-template","jit-template",-137079397),(new cljs.core.Delay((function (){
return sci.impl.jit.compile_template(body__$3);
}),null)));
} else {
return body__$3;
}
}),bodies__$1);
var fn_meta = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(fn_expr_m__$1,new cljs.core.Keyword(null,"line","line",212345235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"column","column",2078222095)], 0));
var fn_meta__$1 = ((cljs.core.seq(fn_meta))?(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$4,fn_meta) : sci.impl.analyzer.analyze.call(null,ctx__$4,fn_meta)):null);
var single_arity = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),cljs.core.count(bodies__$2)))?cljs.core.first(bodies__$2):null);
var nsm = sci.impl.utils.current_ns_name();
var self_ref_in_enclosed_idx = (function (){var G__39715 = enclosed_array_cnt;
if((G__39715 == null)){
return null;
} else {
return (G__39715 - (1));
}
})();
var ret_node = (cljs.core.truth_(single_arity)?sci.impl.analyzer.single_arity_fn(bindings_fn,single_arity,fn_name__$1,self_ref_in_enclosed_idx,self_ref_QMARK_,nsm,fn_meta__$1,macro_QMARK_,capture_pairs,enclosed_array_cnt):(function (){var fixed_bodies = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),bodies__$2);
var variadic_body = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),bodies__$2));
var fixed_cnt = ((cljs.core.seq(fixed_bodies))?(cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.max,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),fixed_bodies)) + (1)):(0));
var fill_fixed = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (fill,fn_body){
var arity = new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869).cljs$core$IFn$_invoke$arity$1(fn_body);
var maker = sci.impl.analyzer.fn_body_maker(fn_body,fn_name__$1,nsm,macro_QMARK_);
return (function (ctx__$5,enclosed_array,fixed_fns){
(fill.cljs$core$IFn$_invoke$arity$3 ? fill.cljs$core$IFn$_invoke$arity$3(ctx__$5,enclosed_array,fixed_fns) : fill.call(null,ctx__$5,enclosed_array,fixed_fns));

return (fixed_fns[arity] = (maker.cljs$core$IFn$_invoke$arity$2 ? maker.cljs$core$IFn$_invoke$arity$2(ctx__$5,enclosed_array) : maker.call(null,ctx__$5,enclosed_array)));
});
}),(function (_ctx,_enclosed_array,_fixed_fns){
return null;
}),fixed_bodies);
var variadic_maker = (cljs.core.truth_(variadic_body)?sci.impl.analyzer.fn_body_maker(variadic_body,fn_name__$1,nsm,macro_QMARK_):null);
var variadic_min = (cljs.core.truth_(variadic_body)?new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869).cljs$core$IFn$_invoke$arity$1(variadic_body):null);
var mk = (function (ctx__$5,enclosed_array){
var fixed_fns = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(fixed_cnt);
(fill_fixed.cljs$core$IFn$_invoke$arity$3 ? fill_fixed.cljs$core$IFn$_invoke$arity$3(ctx__$5,enclosed_array,fixed_fns) : fill_fixed.call(null,ctx__$5,enclosed_array,fixed_fns));

return sci.impl.fns.multi_arity_dispatch(fixed_fns,(cljs.core.truth_(variadic_maker)?(variadic_maker.cljs$core$IFn$_invoke$arity$2 ? variadic_maker.cljs$core$IFn$_invoke$arity$2(ctx__$5,enclosed_array) : variadic_maker.call(null,ctx__$5,enclosed_array)):null),variadic_min,fn_name__$1,macro_QMARK_);
});
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$5,bindings__$1){
var enclosed_array = (bindings_fn.cljs$core$IFn$_invoke$arity$1 ? bindings_fn.cljs$core$IFn$_invoke$arity$1(bindings__$1) : bindings_fn.call(null,bindings__$1));
var f = mk(ctx__$5,enclosed_array);
var f__$1 = (((fn_meta__$1 == null))?f:(function (){var fn_meta__$2 = sci.impl.types.eval(fn_meta__$1,ctx__$5,bindings__$1);
return cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$3(f,cljs.core.merge,fn_meta__$2);
})());
var f__$2 = (cljs.core.truth_(macro_QMARK_)?cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$2(f__$1,(function (p1__39667_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__39667_SHARP_,new cljs.core.Keyword("sci","macro","sci/macro",-868536151),macro_QMARK_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword("sci.impl","inner-fn","sci.impl/inner-fn",1663302998),f__$1], 0));
})):f__$1);
if(cljs.core.truth_(self_ref_QMARK_)){
(enclosed_array[self_ref_in_enclosed_idx] = f__$2);
} else {
}

return f__$2;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
if(cljs.core.truth_((function (){var or__5162__auto__ = fn_meta__$1;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return macro_QMARK_;
}
})())){
return node;
} else {
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"mkfn","mkfn",1271003421),(function (ctx__$5,enclosed_array){
var f = mk(ctx__$5,enclosed_array);
if(cljs.core.truth_(self_ref_QMARK_)){
(enclosed_array[self_ref_in_enclosed_idx] = f);
} else {
}

return f;
}),capture_pairs,enclosed_array_cnt], null));
} else {
return n__32249__auto__;
}
}
})());
var tag = new cljs.core.Keyword(null,"tag","tag",-1290361223).cljs$core$IFn$_invoke$arity$1(fn_expr_m__$1);
var arglists = (cljs.core.truth_(defn_name)?new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(analyzed_bodies):null);
var G__39721 = ret_node;
if(cljs.core.truth_((function (){var or__5162__auto__ = tag;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return arglists;
}
})())){
return cljs.core.with_meta(G__39721,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"arglists","arglists",1661989754),arglists,new cljs.core.Keyword(null,"tag","tag",-1290361223),tag], null));
} else {
return G__39721;
}
});
/**
 * :syms = closed over values
 */
sci.impl.analyzer.update_parents = (function sci$impl$analyzer$update_parents(ctx,closure_bindings,ob){
var parents = new cljs.core.Keyword(null,"parents","parents",-2027538891).cljs$core$IFn$_invoke$arity$1(ctx);
var new_cb = cljs.core._vreset_BANG_(closure_bindings,(function (cb){
var entry = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cb,parents);
var iden__GT_invoke_idx = new cljs.core.Keyword(null,"syms","syms",-1575891762).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.contains_QMARK_(iden__GT_invoke_idx,ob)){
return cb;
} else {
return cljs.core.assoc_in(cb,parents,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(entry,new cljs.core.Keyword(null,"syms","syms",-1575891762),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(iden__GT_invoke_idx,ob,cljs.core.count(iden__GT_invoke_idx))));
}
})(cljs.core._deref(closure_bindings)));
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"syms","syms",-1575891762).cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(new_cb,parents)),ob);
});
sci.impl.analyzer.analyze_let_STAR_ = (function sci$impl$analyzer$analyze_let_STAR_(ctx,expr,destructured_let_bindings,exprs){
if((cljs.core.count(destructured_let_bindings) > (10))){
var G__39726 = ctx;
var G__39727 = expr;
var G__39728 = cljs.core.take.cljs$core$IFn$_invoke$arity$2((10),destructured_let_bindings);
var G__39729 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.with_meta(cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$3(new cljs.core.Symbol(null,"let*","let*",1920721458,null),cljs.core.vec(cljs.core.drop.cljs$core$IFn$_invoke$arity$2((10),destructured_let_bindings)),exprs),cljs.core.meta(expr))], null);
return (sci.impl.analyzer.analyze_let_STAR_.cljs$core$IFn$_invoke$arity$4 ? sci.impl.analyzer.analyze_let_STAR_.cljs$core$IFn$_invoke$arity$4(G__39726,G__39727,G__39728,G__39729) : sci.impl.analyzer.analyze_let_STAR_.call(null,G__39726,G__39727,G__39728,G__39729));
} else {
var rt = sci.impl.analyzer.recur_target(ctx);
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var stack = sci.impl.utils.make_stack.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),true);
var vec__39730 = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__39733,p__39734){
var vec__39735 = p__39733;
var ctx__$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39735,(0),null);
var let_nodes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39735,(1),null);
var idens = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39735,(2),null);
var vec__39738 = p__39734;
var binding_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39738,(0),null);
var binding_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39738,(1),null);
var this_as_binding_QMARK_ = (sci.impl.fns.this_as_sentinel === binding_value);
var m = cljs.core.meta(binding_value);
var t = (cljs.core.truth_(m)?new cljs.core.Keyword(null,"tag","tag",-1290361223).cljs$core$IFn$_invoke$arity$1(m):null);
var binding_name__$1 = (cljs.core.truth_(t)?cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$4(binding_name,cljs.core.assoc,new cljs.core.Keyword(null,"tag","tag",-1290361223),t):binding_name);
var new_iden = cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
var cb = new cljs.core.Keyword(null,"closure-bindings","closure-bindings",112932037).cljs$core$IFn$_invoke$arity$1(ctx__$2);
var idx = sci.impl.analyzer.update_parents(ctx__$2,cb,new_iden);
var _ = ((this_as_binding_QMARK_)?(function (){var temp__5825__auto__ = new cljs.core.Keyword(null,"this-as","this-as",1805440029).cljs$core$IFn$_invoke$arity$1(ctx__$2);
if(cljs.core.truth_(temp__5825__auto__)){
var ta = temp__5825__auto__;
return cljs.core.vreset_BANG_(ta,idx);
} else {
return null;
}
})():null);
var v = ((this_as_binding_QMARK_)?sci.impl.types.__GT_NodeR((function (this$,ctx__$3,bindings){
return (bindings[idx]);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null)):(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$2,binding_value) : sci.impl.analyzer.analyze.call(null,ctx__$2,binding_value)));
var iden__GT_invoke_idx = new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026).cljs$core$IFn$_invoke$arity$1(ctx__$2);
var iden__GT_invoke_idx__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(iden__GT_invoke_idx,new_iden,idx);
var ctx__$3 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx__$2,new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),iden__GT_invoke_idx__$1);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update.cljs$core$IFn$_invoke$arity$3(ctx__$3,new cljs.core.Keyword(null,"bindings","bindings",1271397192),(function (p1__39725_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__39725_SHARP_,binding_name__$1),binding_name__$1,new_iden);
})),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(let_nodes,v),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(idens,new_iden)], null);
}),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [ctx__$1,cljs.core.PersistentVector.EMPTY,cljs.core.PersistentVector.EMPTY], null),cljs.core.partition.cljs$core$IFn$_invoke$arity$2((2),destructured_let_bindings));
var ctx__$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39730,(0),null);
var let_nodes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39730,(1),null);
var idens = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39730,(2),null);
var body = sci.impl.analyzer.return_do(sci.impl.analyzer.with_recur_target(ctx__$2,rt),expr,exprs);
var iden__GT_invoke_idx = new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026).cljs$core$IFn$_invoke$arity$1(ctx__$2);
var idxs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx,idens);
var node = (function (){var G__39742 = cljs.core.count(idxs);
switch (G__39742) {
case (0):
return sci.impl.types.__GT_NodeR((function (this$,ctx__$3,bindings){
return sci.impl.types.eval(body,ctx__$3,bindings);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (1):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(0));
var idx0 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(0)) | 0);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$3,bindings){
var val0 = sci.impl.types.eval(node0,ctx__$3,bindings);
(bindings[idx0] = val0);

return sci.impl.types.eval(body,ctx__$3,bindings);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (2):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(0));
var node1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(1));
var idx0 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(0)) | 0);
var idx1 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(1)) | 0);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$3,bindings){
var val0 = sci.impl.types.eval(node0,ctx__$3,bindings);
(bindings[idx0] = val0);

var val1 = sci.impl.types.eval(node1,ctx__$3,bindings);
(bindings[idx1] = val1);

return sci.impl.types.eval(body,ctx__$3,bindings);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (3):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(0));
var node1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(1));
var node2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(2));
var idx0 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(0)) | 0);
var idx1 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(1)) | 0);
var idx2 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(2)) | 0);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$3,bindings){
var val0 = sci.impl.types.eval(node0,ctx__$3,bindings);
(bindings[idx0] = val0);

var val1 = sci.impl.types.eval(node1,ctx__$3,bindings);
(bindings[idx1] = val1);

var val2 = sci.impl.types.eval(node2,ctx__$3,bindings);
(bindings[idx2] = val2);

return sci.impl.types.eval(body,ctx__$3,bindings);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (4):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(0));
var node1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(1));
var node2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(2));
var node3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(3));
var idx0 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(0)) | 0);
var idx1 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(1)) | 0);
var idx2 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(2)) | 0);
var idx3 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(3)) | 0);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$3,bindings){
var val0 = sci.impl.types.eval(node0,ctx__$3,bindings);
(bindings[idx0] = val0);

var val1 = sci.impl.types.eval(node1,ctx__$3,bindings);
(bindings[idx1] = val1);

var val2 = sci.impl.types.eval(node2,ctx__$3,bindings);
(bindings[idx2] = val2);

var val3 = sci.impl.types.eval(node3,ctx__$3,bindings);
(bindings[idx3] = val3);

return sci.impl.types.eval(body,ctx__$3,bindings);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (5):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(0));
var node1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(1));
var node2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(2));
var node3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(3));
var node4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(4));
var idx0 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(0)) | 0);
var idx1 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(1)) | 0);
var idx2 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(2)) | 0);
var idx3 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(3)) | 0);
var idx4 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(4)) | 0);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$3,bindings){
var val0 = sci.impl.types.eval(node0,ctx__$3,bindings);
(bindings[idx0] = val0);

var val1 = sci.impl.types.eval(node1,ctx__$3,bindings);
(bindings[idx1] = val1);

var val2 = sci.impl.types.eval(node2,ctx__$3,bindings);
(bindings[idx2] = val2);

var val3 = sci.impl.types.eval(node3,ctx__$3,bindings);
(bindings[idx3] = val3);

var val4 = sci.impl.types.eval(node4,ctx__$3,bindings);
(bindings[idx4] = val4);

return sci.impl.types.eval(body,ctx__$3,bindings);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39742))));

}
})();
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"let","let",-1282412701),idxs,let_nodes,body], null));
} else {
return n__32249__auto__;
}
}
});
sci.impl.analyzer.init_var_BANG_ = (function sci$impl$analyzer$init_var_BANG_(ctx,name,expr){
var cnn_40719 = sci.impl.utils.current_ns_name();
var env_40720 = new cljs.core.Keyword(null,"env","env",-1815813235).cljs$core$IFn$_invoke$arity$1(ctx);
var the_current_ns_40721 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(env_40720),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),cnn_40719], null),cljs.core.PersistentArrayMap.EMPTY);
var refers_40722 = new cljs.core.Keyword(null,"refers","refers",158076809).cljs$core$IFn$_invoke$arity$1(the_current_ns_40721);
var the_current_ns_40723__$1 = (function (){var temp__5823__auto__ = (function (){var and__5160__auto__ = refers_40722;
if(cljs.core.truth_(and__5160__auto__)){
return refers_40722.get(name);
} else {
return and__5160__auto__;
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var x = temp__5823__auto__;
return sci.impl.analyzer.throw_error_with_location((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+" already refers to "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)+" in namespace "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cnn_40719)),expr);
} else {
if(cljs.core.truth_(the_current_ns_40721.get(name))){
return the_current_ns_40721;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(the_current_ns_40721,name,(function (){var G__39756 = sci.lang.__GT_Var(null,name,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),name,new cljs.core.Keyword(null,"ns","ns",441598760),cljs.core.deref(sci.impl.utils.current_ns),new cljs.core.Keyword(null,"file","file",-1269645878),cljs.core.deref(sci.impl.utils.current_file)], null),false,false,null,cljs.core.deref(sci.impl.utils.current_ns));
G__39756.sci$impl$vars$IVar$unbind$arity$1(null);

return G__39756;
})());
}
}
})();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(env_40720,(function (env__$1){
return cljs.core.update.cljs$core$IFn$_invoke$arity$5(env__$1,new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),cljs.core.assoc,cnn_40719,the_current_ns_40723__$1);
}));

return null;
});
sci.impl.analyzer.analyze_def = (function sci$impl$analyzer$analyze_def(ctx,expr){
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var vec__39760 = expr;
var _def = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39760,(0),null);
var var_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39760,(1),null);
var _QMARK_docstring = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39760,(2),null);
var _QMARK_init = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39760,(3),null);
var curr_ns = cljs.core.deref(sci.impl.utils.current_ns);
var simple_QMARK_ = cljs.core.simple_symbol_QMARK_(var_name);
if(((simple_QMARK_) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace(var_name),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.types.getName(curr_ns))))))){
} else {
sci.impl.analyzer.throw_error_with_location("Var name should be simple symbol.",expr);
}

var var_name__$1 = ((simple_QMARK_)?var_name:cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(var_name)));
sci.impl.analyzer.init_var_BANG_(ctx__$1,var_name__$1,expr);

var arg_count = cljs.core.count(expr);
var docstring = ((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((4),arg_count)) && (typeof _QMARK_docstring === 'string')))?_QMARK_docstring:null);
var expected_arg_count = (cljs.core.truth_(docstring)?(4):(3));
if((arg_count <= expected_arg_count)){
} else {
throw (new Error("Too many arguments to def"));
}

var init = (cljs.core.truth_(docstring)?_QMARK_init:_QMARK_docstring);
var init__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((2),arg_count))?sci.impl.utils.var_unbound:(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$1,init) : sci.impl.analyzer.analyze.call(null,ctx__$1,init)));
var expr_loc = cljs.core.meta(expr);
var expr_loc_QMARK_ = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(expr_loc);
var var_meta = cljs.core.meta(var_name__$1);
var m = (cljs.core.truth_(expr_loc_QMARK_)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(var_meta,new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(expr_loc)),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"column","column",2078222095).cljs$core$IFn$_invoke$arity$1(expr_loc)):(function (){var top_level_loc = sci.impl.utils._STAR_top_level_location_STAR_;
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(var_meta,new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(top_level_loc)),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"column","column",2078222095).cljs$core$IFn$_invoke$arity$1(top_level_loc));
})());
var m_needs_eval_QMARK_ = var_meta;
var m__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.Keyword(null,"ns","ns",441598760),curr_ns);
var m__$2 = (cljs.core.truth_(docstring)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m__$1,new cljs.core.Keyword(null,"doc","doc",1913296891),docstring):m__$1);
var m__$3 = (cljs.core.truth_(m_needs_eval_QMARK_)?(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$1,m__$2) : sci.impl.analyzer.analyze.call(null,ctx__$1,m__$2)):sci.impl.types.__GT_constant(m__$2));
var file = cljs.core.deref(sci.impl.utils.current_file);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.evaluator.eval_def(ctx__$2,bindings,var_name__$1,init__$1,m__$3,file);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
});
sci.impl.analyzer.analyze_loop_STAR_ = (function sci$impl$analyzer$analyze_loop_STAR_(ctx,expr){
var bv = cljs.core.second(expr);
var syms = cljs.core.take_nth.cljs$core$IFn$_invoke$arity$2((2),bv);
var body = cljs.core.nnext(expr);
var expansion = cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"let*","let*",1920721458,null),null,(1),null)),(new cljs.core.List(null,bv,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.with_meta(cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"fn*","fn*",-752876845,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(syms),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([body], 0)))),syms),cljs.core.meta(expr)),null,(1),null))], 0))));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,expansion) : sci.impl.analyzer.analyze.call(null,ctx,expansion));
});
sci.impl.analyzer.analyze_lazy_seq = (function sci$impl$analyzer$analyze_lazy_seq(ctx,expr){
var body = cljs.core.rest(expr);
var ctx__$1 = sci.impl.analyzer.with_recur_target(ctx,true);
var ana = sci.impl.analyzer.return_do(ctx__$1,expr,body);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return (new cljs.core.LazySeq(null,(function (){
return sci.impl.types.eval(ana,ctx__$2,bindings);
}),null,null));
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
});
sci.impl.analyzer.return_if = (function sci$impl$analyzer$return_if(ctx,expr){
var exprs = cljs.core.rest(expr);
var children = sci.impl.analyzer.analyze_children(ctx,exprs);
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$3(cljs.core.meta(expr),null,true);
var G__39771 = cljs.core.count(children);
switch (G__39771) {
case (0):
case (1):
return sci.impl.analyzer.throw_error_with_location("Too few arguments to if",expr);

break;
case (2):
var condition = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(0));
var then = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(1));
if(sci.impl.analyzer.const_node_QMARK_(condition)){
if(cljs.core.truth_(sci.impl.analyzer.const_node_val(condition))){
return then;
} else {
return null;
}
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
if(cljs.core.truth_(sci.impl.types.eval(condition,ctx__$1,bindings))){
return sci.impl.types.eval(then,ctx__$1,bindings);
} else {
return null;
}
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"if","if",-458814265),condition,then,null], null):null));
}

break;
case (3):
var condition = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(0));
var then = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(1));
var else$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(2));
if(sci.impl.analyzer.const_node_QMARK_(condition)){
if(cljs.core.truth_(sci.impl.analyzer.const_node_val(condition))){
return then;
} else {
return else$;
}
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
if(cljs.core.truth_(sci.impl.types.eval(condition,ctx__$1,bindings))){
return sci.impl.types.eval(then,ctx__$1,bindings);
} else {
return sci.impl.types.eval(else$,ctx__$1,bindings);
}
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"if","if",-458814265),condition,then,else$], null):null));
}

break;
default:
return sci.impl.analyzer.throw_error_with_location("Too many arguments to if",expr);

}
});
sci.impl.analyzer.analyze_case_STAR_ = (function sci$impl$analyzer$analyze_case_STAR_(ctx,expr){
var vec__39776 = expr;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39776,(0),null);
var ge = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39776,(1),null);
var _shift = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39776,(2),null);
var _mask = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39776,(3),null);
var default$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39776,(4),null);
var imap = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39776,(5),null);
var ctx_wo_rt = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var case_val = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx_wo_rt,ge) : sci.impl.analyzer.analyze.call(null,ctx_wo_rt,ge));
var case_default = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,default$) : sci.impl.analyzer.analyze.call(null,ctx,default$));
var case_map = cljs.core.reduce_kv((function (m,_k,p__39779){
var vec__39780 = p__39779;
var test = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39780,(0),null);
var result = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39780,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,test,(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,result) : sci.impl.analyzer.analyze.call(null,ctx,result)));
}),cljs.core.PersistentArrayMap.EMPTY,imap);
var tests = cljs.core.vec(cljs.core.keys(case_map));
var idx_map = cljs.core.zipmap(tests,cljs.core.range.cljs$core$IFn$_invoke$arity$0());
var branches = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(case_map,tests);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return sci.impl.evaluator.eval_case.cljs$core$IFn$_invoke$arity$5(ctx__$1,bindings,case_map,case_val,case_default);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"case","case",1143702196),case_val,idx_map,branches,case_default], null):null));
});
sci.impl.analyzer.analyze_try = (function sci$impl$analyzer$analyze_try(ctx,expr){
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$2(ctx,new cljs.core.Keyword(null,"try","try",1380742522));
var body = cljs.core.next(expr);
var stack = sci.impl.utils.make_stack.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),true);
var vec__39787 = (function (){var exprs = body;
var body_exprs = cljs.core.PersistentVector.EMPTY;
var catch_exprs = cljs.core.PersistentVector.EMPTY;
var finally_expr = null;
while(true){
if(exprs){
var expr__$1 = cljs.core.first(exprs);
var exprs__$1 = cljs.core.next(exprs);
if(((cljs.core.seq_QMARK_(expr__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"catch","catch",-1616370245,null),cljs.core.first(expr__$1))))){
var G__40725 = exprs__$1;
var G__40726 = body_exprs;
var G__40727 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(catch_exprs,expr__$1);
var G__40728 = finally_expr;
exprs = G__40725;
body_exprs = G__40726;
catch_exprs = G__40727;
finally_expr = G__40728;
continue;
} else {
if(((cljs.core.not(exprs__$1)) && (((cljs.core.seq_QMARK_(expr__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"finally","finally",-1065347064,null),cljs.core.first(expr__$1))))))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [body_exprs,catch_exprs,expr__$1], null);
} else {
var G__40729 = exprs__$1;
var G__40730 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(body_exprs,expr__$1);
var G__40731 = catch_exprs;
var G__40732 = finally_expr;
exprs = G__40729;
body_exprs = G__40730;
catch_exprs = G__40731;
finally_expr = G__40732;
continue;

}
}
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [body_exprs,catch_exprs,finally_expr], null);
}
break;
}
})();
var body_exprs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39787,(0),null);
var catches = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39787,(1),null);
var finally$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39787,(2),null);
var body__$1 = (function (){var G__39798 = ctx__$1;
var G__39799 = cljs.core.cons(new cljs.core.Symbol(null,"do","do",1686842252,null),body_exprs);
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39798,G__39799) : sci.impl.analyzer.analyze.call(null,G__39798,G__39799));
})();
var catches__$1 = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (c){
var vec__39800 = c;
var seq__39801 = cljs.core.seq(vec__39800);
var first__39802 = cljs.core.first(seq__39801);
var seq__39801__$1 = cljs.core.next(seq__39801);
var _ = first__39802;
var first__39802__$1 = cljs.core.first(seq__39801__$1);
var seq__39801__$2 = cljs.core.next(seq__39801__$1);
var ex = first__39802__$1;
var first__39802__$2 = cljs.core.first(seq__39801__$2);
var seq__39801__$3 = cljs.core.next(seq__39801__$2);
var binding = first__39802__$2;
var body__$2 = seq__39801__$3;
var temp__5823__auto__ = (function (){var G__39803 = ex;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol("js","Error","js/Error",-1692659266,null),G__39803)){
return Error;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol("js","Object","js/Object",61215323,null),G__39803)){
return Object;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"default","default",-1987822328),G__39803)){
return new cljs.core.Keyword(null,"default","default",-1987822328);
} else {
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$1,ex) : sci.impl.analyzer.analyze.call(null,ctx__$1,ex));

}
}
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var clazz = temp__5823__auto__;
var ex_iden = cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
var closure_bindings = new cljs.core.Keyword(null,"closure-bindings","closure-bindings",112932037).cljs$core$IFn$_invoke$arity$1(ctx__$1);
var ex_idx = sci.impl.analyzer.update_parents(ctx__$1,closure_bindings,ex_iden);
var ctx__$2 = cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(ctx__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"bindings","bindings",1271397192)], null),(function (bindings){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(bindings,binding),binding,ex_iden);
})),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),ex_iden], null),ex_idx);
var analyzed_body = (function (){var G__39804 = ctx__$2;
var G__39805 = cljs.core.cons(new cljs.core.Symbol(null,"do","do",1686842252,null),body__$2);
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39804,G__39805) : sci.impl.analyzer.analyze.call(null,G__39804,G__39805));
})();
var sci_error = (function (){var m = cljs.core.meta(ex);
if(cljs.core.truth_(new cljs.core.Keyword("sci","error","sci/error",-979082803).cljs$core$IFn$_invoke$arity$1(m))){
return new cljs.core.Keyword("sci","error","sci/error",-979082803);
} else {
if(cljs.core.truth_(new cljs.core.Keyword("sci","callstack","sci/callstack",307069119).cljs$core$IFn$_invoke$arity$1(m))){
return new cljs.core.Keyword("sci","error","sci/error",-979082803);
} else {
return null;
}
}
})();
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"class","class",-2030961996),clazz,new cljs.core.Keyword(null,"ex-idx","ex-idx",795118805),ex_idx,new cljs.core.Keyword(null,"body","body",-2049205669),analyzed_body,new cljs.core.Keyword(null,"ex","ex",-1413771341),ex,new cljs.core.Keyword(null,"sci-error","sci-error",1671934579),sci_error], null);
} else {
return sci.impl.analyzer.throw_error_with_location((""+"Unable to resolve classname: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ex)),ex);
}
}),catches);
var sci_error = cljs.core.some(new cljs.core.Keyword(null,"sci-error","sci-error",1671934579),catches__$1);
var in_try = (function (){var or__5162__auto__ = sci_error;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
if(cljs.core.seq(catches__$1)){
return true;
} else {
return null;
}
}
})();
var finally$__$1 = (cljs.core.truth_(finally$)?(function (){var G__39806 = ctx__$1;
var G__39807 = cljs.core.cons(new cljs.core.Symbol(null,"do","do",1686842252,null),cljs.core.rest(finally$));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39806,G__39807) : sci.impl.analyzer.analyze.call(null,G__39806,G__39807));
})():null);
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.evaluator.eval_try(ctx__$2,bindings,body__$1,catches__$1,finally$__$1,sci_error,in_try);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
if((new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx__$1) == null)){
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"try","try",1380742522),body__$1,catches__$1,finally$__$1,sci_error], null));
} else {
return n__32249__auto__;
}
} else {
return node;
}
});
sci.impl.analyzer.analyze_throw = (function sci$impl$analyzer$analyze_throw(ctx,p__39813){
var vec__39816 = p__39813;
var _throw = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39816,(0),null);
var ex = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39816,(1),null);
var expr = vec__39816;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((2),cljs.core.count(expr))){
} else {
sci.impl.analyzer.throw_error_with_location("Too many arguments to throw",expr);
}

var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var ana = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$1,ex) : sci.impl.analyzer.analyze.call(null,ctx__$1,ex));
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$3(cljs.core.meta(expr),null,true);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx__$2,bindings,sci.impl.types.eval(ana,ctx__$2,bindings),this$);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
});
sci.impl.analyzer.analyze_dot = (function sci$impl$analyzer$analyze_dot(ctx,p__39821){
var vec__39822 = p__39821;
var seq__39823 = cljs.core.seq(vec__39822);
var first__39824 = cljs.core.first(seq__39823);
var seq__39823__$1 = cljs.core.next(seq__39823);
var _dot = first__39824;
var first__39824__$1 = cljs.core.first(seq__39823__$1);
var seq__39823__$2 = cljs.core.next(seq__39823__$1);
var instance_expr = first__39824__$1;
var first__39824__$2 = cljs.core.first(seq__39823__$2);
var seq__39823__$3 = cljs.core.next(seq__39823__$2);
var method_expr = first__39824__$2;
var args = seq__39823__$3;
var expr = vec__39822;
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var vec__39825 = ((cljs.core.seq_QMARK_(method_expr))?method_expr:cljs.core.cons(method_expr,args));
var seq__39826 = cljs.core.seq(vec__39825);
var first__39827 = cljs.core.first(seq__39826);
var seq__39826__$1 = cljs.core.next(seq__39826);
var method_expr__$1 = first__39827;
var args__$1 = seq__39826__$1;
var instance_expr__$1 = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$1,instance_expr) : sci.impl.analyzer.analyze.call(null,ctx__$1,instance_expr));
var method_name = cljs.core.name(method_expr__$1);
var args__$2 = ((args__$1)?sci.impl.analyzer.analyze_children(ctx__$1,args__$1):null);
var res = (function (){var field_access = clojure.string.starts_with_QMARK_(method_name,"-");
var meth_name = ((field_access)?cljs.core.subs.cljs$core$IFn$_invoke$arity$2(method_name,(1)):method_name);
var meth_name_STAR_ = meth_name;
var meth_sym = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(meth_name_STAR_);
var meth_name__$1 = sci.impl.utils.munge_str(meth_name);
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),null);
var allowed_QMARK_ = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995).cljs$core$IFn$_invoke$arity$1(ctx__$1);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (method_expr__$1 === sci.impl.utils.allowed_append);
}
})();
var args__$3 = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(args__$2);
return cljs.core.with_meta((function (){var G__39832 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.boolean$(allowed_QMARK_),field_access], null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [true,true], null),G__39832)){
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.evaluator.allowed_instance_field_invocation(ctx__$2,bindings,instance_expr__$1,meth_name__$1);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"iget","iget",-1152500765),instance_expr__$1,meth_name__$1,stack], null):null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [true,false], null),G__39832)){
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.evaluator.allowed_instance_method_invocation(ctx__$2,bindings,instance_expr__$1,meth_name__$1,args__$3,null);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"imeth","imeth",2042736914),instance_expr__$1,meth_name__$1,cljs.core.vec(args__$3),stack], null):null));
} else {
var cache = cljs.core.volatile_BANG_(null);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.evaluator.eval_instance_method_invocation(ctx__$2,bindings,instance_expr__$1,meth_name__$1,meth_name_STAR_,meth_sym,field_access,args__$3,allowed_QMARK_,null,null,cache);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

}
}
})(),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("sci.impl.analyzer","instance-expr","sci.impl.analyzer/instance-expr",629338719),instance_expr__$1,new cljs.core.Keyword("sci.impl.analyzer","method-name","sci.impl.analyzer/method-name",-842600667),method_name], null));
})();
return res;
});
/**
 * Expands (. x method)
 */
sci.impl.analyzer.expand_dot_STAR__STAR_ = (function sci$impl$analyzer$expand_dot_STAR__STAR_(ctx,expr){
if((cljs.core.count(expr) < (3))){
throw (new Error("Malformed member expression, expecting (.member target ...)"));
} else {
}

return sci.impl.analyzer.analyze_dot(ctx,expr);
});
/**
 * Expands (.foo x)
 */
sci.impl.analyzer.expand_dot_STAR_ = (function sci$impl$analyzer$expand_dot_STAR_(ctx,p__39833){
var vec__39834 = p__39833;
var seq__39835 = cljs.core.seq(vec__39834);
var first__39836 = cljs.core.first(seq__39835);
var seq__39835__$1 = cljs.core.next(seq__39835);
var method_name = first__39836;
var first__39836__$1 = cljs.core.first(seq__39835__$1);
var seq__39835__$2 = cljs.core.next(seq__39835__$1);
var obj = first__39836__$1;
var args = seq__39835__$2;
var expr = vec__39834;
if((cljs.core.count(expr) < (2))){
throw (new Error("Malformed member expression, expecting (.member target ...)"));
} else {
}

return sci.impl.analyzer.analyze_dot(ctx,cljs.core.with_meta((new cljs.core.List(null,new cljs.core.Symbol(null,".",".",1975675962,null),(new cljs.core.List(null,obj,(new cljs.core.List(null,cljs.core.cons(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.subs.cljs$core$IFn$_invoke$arity$2(cljs.core.name(method_name),(1))),args),null,(1),null)),(2),null)),(3),null)),cljs.core.meta(expr)));
});
sci.impl.analyzer.analyze_new = (function sci$impl$analyzer$analyze_new(ctx,p__39845){
var vec__39846 = p__39845;
var seq__39847 = cljs.core.seq(vec__39846);
var first__39848 = cljs.core.first(seq__39847);
var seq__39847__$1 = cljs.core.next(seq__39847);
var _new = first__39848;
var first__39848__$1 = cljs.core.first(seq__39847__$1);
var seq__39847__$2 = cljs.core.next(seq__39847__$1);
var class_sym = first__39848__$1;
var args = seq__39847__$2;
var expr = vec__39846;
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
if((class_sym instanceof cljs.core.Symbol)){
var temp__5823__auto__ = (function (){var or__5162__auto__ = (function (){var temp__5825__auto__ = (function (){var temp__5825__auto__ = sci.impl.interop.resolve_class_opts(ctx__$1,class_sym);
if(cljs.core.truth_(temp__5825__auto__)){
var opts = temp__5825__auto__;
var or__5162__auto__ = new cljs.core.Keyword(null,"constructor","constructor",-1953928811).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(opts);
}
} else {
return null;
}
})();
if(cljs.core.truth_(temp__5825__auto__)){
var clazz = temp__5825__auto__;
return clazz;
} else {
return null;
}
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return sci.impl.resolve.resolve_symbol.cljs$core$IFn$_invoke$arity$3(ctx__$1,class_sym,false);
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var class$ = temp__5823__auto__;
var args__$1 = sci.impl.analyzer.analyze_children(ctx__$1,args);
var var_QMARK_ = sci.impl.utils.var_QMARK_(class$);
var maybe_var = ((var_QMARK_)?class$:null);
var maybe_record = ((var_QMARK_)?cljs.core.deref(maybe_var):(((class$ instanceof cljs.core.Symbol))?class$:(((class$ instanceof sci.lang.Type))?class$:null)));
var maybe_record_constructor = (cljs.core.truth_(maybe_record)?new cljs.core.Keyword("sci.impl","constructor","sci.impl/constructor",1320345666).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(maybe_record)):null);
if(cljs.core.truth_(maybe_record_constructor)){
var G__39849 = ctx__$1;
var G__39850 = expr;
var G__39851 = maybe_record_constructor;
var G__39852 = args__$1;
var G__39853 = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),null);
var G__39854 = null;
return (sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6 ? sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6(G__39849,G__39850,G__39851,G__39852,G__39853,G__39854) : sci.impl.analyzer.return_call.call(null,G__39849,G__39850,G__39851,G__39852,G__39853,G__39854));
} else {
if(var_QMARK_){
var args__$2 = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(args__$1);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.interop.invoke_js_constructor_STAR_(ctx__$2,bindings,cljs.core.deref(maybe_var),args__$2);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(sci.impl.types.eval_node_QMARK_(class$)){
var args__$2 = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(args__$1);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.interop.invoke_js_constructor_STAR_(ctx__$2,bindings,sci.impl.types.eval(class$,ctx__$2,bindings),args__$2);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
var children = args__$1;
var args__$2 = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(args__$1);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.interop.invoke_js_constructor_STAR_(ctx__$2,bindings,class$,args__$2);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?(cljs.core.truth_(new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995).cljs$core$IFn$_invoke$arity$1(ctx__$1))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"jsctor","jsctor",1354511287),class$,cljs.core.vec(children)], null):null):null));

}
}
}
} else {
var temp__5823__auto____$1 = sci.impl.records.resolve_record_class(ctx__$1,class_sym);
if(cljs.core.truth_(temp__5823__auto____$1)){
var record = temp__5823__auto____$1;
var args__$1 = sci.impl.analyzer.analyze_children(ctx__$1,args);
var G__39859 = ctx__$1;
var G__39860 = expr;
var G__39861 = new cljs.core.Keyword("sci.impl","constructor","sci.impl/constructor",1320345666).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(record));
var G__39862 = args__$1;
var G__39863 = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),null);
var G__39864 = null;
return (sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6 ? sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6(G__39859,G__39860,G__39861,G__39862,G__39863,G__39864) : sci.impl.analyzer.return_call.call(null,G__39859,G__39860,G__39861,G__39862,G__39863,G__39864));
} else {
return sci.impl.analyzer.throw_error_with_location((""+"Unable to resolve classname: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(class_sym)),class_sym);
}
}
} else {
var class$ = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$1,class_sym) : sci.impl.analyzer.analyze.call(null,ctx__$1,class_sym));
var args__$1 = sci.impl.analyzer.analyze_children(ctx__$1,args);
var args__$2 = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(args__$1);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.interop.invoke_js_constructor_STAR_(ctx__$2,bindings,sci.impl.types.eval(class$,ctx__$2,bindings),args__$2);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
});
sci.impl.analyzer.expand_constructor = (function sci$impl$analyzer$expand_constructor(ctx,p__39865){
var vec__39866 = p__39865;
var seq__39867 = cljs.core.seq(vec__39866);
var first__39868 = cljs.core.first(seq__39867);
var seq__39867__$1 = cljs.core.next(seq__39867);
var constructor_sym = first__39868;
var args = seq__39867__$1;
var constructor_name = cljs.core.name(constructor_sym);
var class_sym = cljs.core.with_meta(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace(constructor_sym),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(constructor_name,(0),(((constructor_name).length) - (1)))),cljs.core.meta(constructor_sym));
return sci.impl.analyzer.analyze_new(ctx,cljs.core.with_meta(cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$3(new cljs.core.Symbol(null,"new","new",-444906321,null),class_sym,args),cljs.core.meta(constructor_sym)));
});
sci.impl.analyzer.return_ns_op = (function sci$impl$analyzer$return_ns_op(_ctx,f,expr,analyzed_args){
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),null);
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(f,ctx,analyzed_args);
}catch (e39871){if((e39871 instanceof Error)){
var e = e39871;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e,this$);
} else {
throw e39871;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
});
sci.impl.analyzer.analyze_ns_form = (function sci$impl$analyzer$analyze_ns_form(ctx,p__39874){
var vec__39875 = p__39874;
var seq__39876 = cljs.core.seq(vec__39875);
var first__39877 = cljs.core.first(seq__39876);
var seq__39876__$1 = cljs.core.next(seq__39876);
var _ns = first__39877;
var first__39877__$1 = cljs.core.first(seq__39876__$1);
var seq__39876__$2 = cljs.core.next(seq__39876__$1);
var ns_name = first__39877__$1;
var exprs = seq__39876__$2;
var expr = vec__39875;
if((ns_name instanceof cljs.core.Symbol)){
} else {
throw (new Error((""+"Namespace name must be symbol, got: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ns_name], 0))))));
}

var vec__39878 = (function (){var fexpr = cljs.core.first(exprs);
if(typeof fexpr === 'string'){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [fexpr,cljs.core.next(exprs)], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,exprs], null);
}
})();
var docstring = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39878,(0),null);
var exprs__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39878,(1),null);
var vec__39881 = (function (){var m = cljs.core.first(exprs__$1);
if(cljs.core.map_QMARK_(m)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [m,cljs.core.next(exprs__$1)], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,exprs__$1], null);
}
})();
var attr_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39881,(0),null);
var exprs__$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39881,(1),null);
var attr_map__$1 = (cljs.core.truth_(docstring)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(attr_map,new cljs.core.Keyword(null,"doc","doc",1913296891),docstring):attr_map);
sci.impl.utils.set_namespace_BANG_(ctx,ns_name,attr_map__$1,true);

var exprs__$3 = exprs__$2;
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if(cljs.core.truth_(exprs__$3)){
var vec__39893 = cljs.core.first(exprs__$3);
var seq__39894 = cljs.core.seq(vec__39893);
var first__39895 = cljs.core.first(seq__39894);
var seq__39894__$1 = cljs.core.next(seq__39894);
var k = first__39895;
var args = seq__39894__$1;
var expr__$1 = vec__39893;
var G__39896 = k;
var G__39896__$1 = (((G__39896 instanceof cljs.core.Keyword))?G__39896.fqn:null);
switch (G__39896__$1) {
case "require":
case "require-macros":
case "use":
case "import":
case "refer-clojure":
case "refer-global":
case "require-global":
var G__40734 = cljs.core.next(exprs__$3);
var G__40735 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,sci.impl.analyzer.return_ns_op(ctx,(function (){var G__39897 = k;
var G__39897__$1 = (((G__39897 instanceof cljs.core.Keyword))?G__39897.fqn:null);
switch (G__39897__$1) {
case "require":
return sci.impl.load.eval_require;

break;
case "require-macros":
return sci.impl.load.eval_require_macros;

break;
case "refer-global":
return sci.impl.load.eval_refer_global;

break;
case "require-global":
return sci.impl.load.eval_require_global;

break;
case "use":
return sci.impl.load.eval_use;

break;
case "import":
return sci.impl.evaluator.eval_import;

break;
case "refer-clojure":
return ((function (exprs__$3,ret,G__39897,G__39897__$1,G__39896,G__39896__$1,vec__39893,seq__39894,first__39895,seq__39894__$1,k,args,expr__$1,vec__39878,docstring,exprs__$1,vec__39881,attr_map,exprs__$2,attr_map__$1,vec__39875,seq__39876,first__39877,seq__39876__$1,_ns,first__39877__$1,seq__39876__$2,ns_name,exprs,expr){
return (function() { 
var G__40737__delegate = function (ctx__$1,args__$1){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$4(sci.impl.load.eval_refer,ctx__$1,new cljs.core.Symbol(null,"clojure.core","clojure.core",-189332625,null),args__$1);
};
var G__40737 = function (ctx__$1,var_args){
var args__$1 = null;
if (arguments.length > 1) {
var G__40738__i = 0, G__40738__a = new Array(arguments.length -  1);
while (G__40738__i < G__40738__a.length) {G__40738__a[G__40738__i] = arguments[G__40738__i + 1]; ++G__40738__i;}
  args__$1 = new cljs.core.IndexedSeq(G__40738__a,0,null);
} 
return G__40737__delegate.call(this,ctx__$1,args__$1);};
G__40737.cljs$lang$maxFixedArity = 1;
G__40737.cljs$lang$applyTo = (function (arglist__40739){
var ctx__$1 = cljs.core.first(arglist__40739);
var args__$1 = cljs.core.rest(arglist__40739);
return G__40737__delegate(ctx__$1,args__$1);
});
G__40737.cljs$core$IFn$_invoke$arity$variadic = G__40737__delegate;
return G__40737;
})()
;
;})(exprs__$3,ret,G__39897,G__39897__$1,G__39896,G__39896__$1,vec__39893,seq__39894,first__39895,seq__39894__$1,k,args,expr__$1,vec__39878,docstring,exprs__$1,vec__39881,attr_map,exprs__$2,attr_map__$1,vec__39875,seq__39876,first__39877,seq__39876__$1,_ns,first__39877__$1,seq__39876__$2,ns_name,exprs,expr))

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39897__$1))));

}
})(),expr__$1,args));
exprs__$3 = G__40734;
ret = G__40735;
continue;

break;
case "gen-class":
var G__40740 = cljs.core.next(exprs__$3);
var G__40741 = ret;
exprs__$3 = G__40740;
ret = G__40741;
continue;

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39896__$1))));

}
} else {
return sci.impl.analyzer.return_do(ctx,expr,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,sci.impl.types.__GT_NodeR(((function (exprs__$3,ret,vec__39878,docstring,exprs__$1,vec__39881,attr_map,exprs__$2,attr_map__$1,vec__39875,seq__39876,first__39877,seq__39876__$1,_ns,first__39877__$1,seq__39876__$2,ns_name,exprs,expr){
return (function (this$,ctx__$1,bindings){
sci.impl.load.add_loaded_lib(cljs.core.deref(new cljs.core.Keyword(null,"env","env",-1815813235).cljs$core$IFn$_invoke$arity$1(ctx__$1)),ns_name);

return null;
});})(exprs__$3,ret,vec__39878,docstring,exprs__$1,vec__39881,attr_map,exprs__$2,attr_map__$1,vec__39875,seq__39876,first__39877,seq__39876__$1,_ns,first__39877__$1,seq__39876__$2,ns_name,exprs,expr))
,null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null))));
}
break;
}
});
sci.impl.analyzer.analyze_var = (function sci$impl$analyzer$analyze_var(ctx,p__39902){
var vec__39903 = p__39902;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39903,(0),null);
var var_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39903,(1),null);
var expr = vec__39903;
var or__5162__auto__ = cljs.core.second(sci.impl.resolve.lookup.cljs$core$IFn$_invoke$arity$5(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"bindings","bindings",1271397192),cljs.core.PersistentArrayMap.EMPTY),var_name,false,null,true));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return sci.impl.analyzer.throw_error_with_location((""+"Unable to resolve var: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(var_name)),expr);
}
});
sci.impl.analyzer.analyze_set_BANG_ = (function sci$impl$analyzer$analyze_set_BANG_(ctx,p__39906){
var vec__39907 = p__39906;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39907,(0),null);
var obj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39907,(1),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39907,(2),null);
var expr = vec__39907;
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((4),cljs.core.count(expr))) && (clojure.string.starts_with_QMARK_((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)),"-")))){
var obj__$1 = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,obj) : sci.impl.analyzer.analyze.call(null,ctx,obj));
var prop = sci.impl.utils.munge_str(cljs.core.subs.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)),(1)));
var v__$1 = (function (){var G__39910 = ctx;
var G__39911 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(expr,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39910,G__39911) : sci.impl.analyzer.analyze.call(null,G__39910,G__39911));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var obj__$2 = sci.impl.types.eval(obj__$1,ctx__$1,bindings);
var v__$2 = sci.impl.types.eval(v__$1,ctx__$1,bindings);
sci.impl.analyzer.goog$module$goog$object.set(obj__$2,prop,v__$2);

return v__$2;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?(cljs.core.truth_(new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995).cljs$core$IFn$_invoke$arity$1(ctx))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"iset","iset",1329907704),obj__$1,prop,v__$1], null):null):null));
} else {
if((obj instanceof cljs.core.Symbol)){
var sym = obj;
var obj__$1 = sci.impl.resolve.resolve_symbol.cljs$core$IFn$_invoke$arity$2(ctx,obj);
var v__$1 = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,v) : sci.impl.analyzer.analyze.call(null,ctx,v));
if(sci.impl.utils.var_QMARK_(obj__$1)){
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var v__$2 = sci.impl.types.eval(v__$1,ctx__$1,bindings);
return sci.impl.types.setVal(obj__$1,v__$2);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"mutable","mutable",875778266).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(obj__$1)))){
var instance = sci.impl.resolve.resolve_symbol.cljs$core$IFn$_invoke$arity$2(ctx,new cljs.core.Symbol(null,"__sci_this","__sci_this",-193704996,null));
var mutator = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"local->mutator","local->mutator",1004070878).cljs$core$IFn$_invoke$arity$1(ctx),sym);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var v__$2 = sci.impl.types.eval(v__$1,ctx__$1,bindings);
var instance__$1 = sci.impl.types.eval(instance,ctx__$1,bindings);
return (mutator.cljs$core$IFn$_invoke$arity$2 ? mutator.cljs$core$IFn$_invoke$arity$2(instance__$1,v__$2) : mutator.call(null,instance__$1,v__$2));
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.analyzer.throw_error_with_location("Invalid assignment target",expr);

}
}
} else {
if(cljs.core.seq_QMARK_(obj)){
var obj__$1 = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,obj) : sci.impl.analyzer.analyze.call(null,ctx,obj));
var v__$1 = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,v) : sci.impl.analyzer.analyze.call(null,ctx,v));
var info = cljs.core.meta(obj__$1);
var k = sci.impl.utils.munge_str(cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("sci.impl.analyzer","method-name","sci.impl.analyzer/method-name",-842600667).cljs$core$IFn$_invoke$arity$1(info),(1)));
var obj__$2 = new cljs.core.Keyword("sci.impl.analyzer","instance-expr","sci.impl.analyzer/instance-expr",629338719).cljs$core$IFn$_invoke$arity$1(info);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var obj__$3 = sci.impl.types.eval(obj__$2,ctx__$1,bindings);
var v__$2 = sci.impl.types.eval(v__$1,ctx__$1,bindings);
sci.impl.analyzer.goog$module$goog$object.set(obj__$3,k,v__$2);

return v__$2;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?(cljs.core.truth_(new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995).cljs$core$IFn$_invoke$arity$1(ctx))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"iset","iset",1329907704),obj__$2,k,v__$1], null):null):null));
} else {
return sci.impl.analyzer.throw_error_with_location("Invalid assignment target",expr);

}
}
}
});
sci.impl.analyzer.return_binding_call = (function sci$impl$analyzer$return_binding_call(ctx,expr,idx,f,analyzed_children,stack){
var idx__$1 = (idx | 0);
var node = (function (){var G__39914 = ctx;
var G__39915 = expr;
var G__39916 = f;
var G__39917 = analyzed_children;
var G__39918 = stack;
var G__39919 = (function (_ctx,bindings,_f){
return (bindings[idx__$1]);
});
return (sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6 ? sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6(G__39914,G__39915,G__39916,G__39917,G__39918,G__39919) : sci.impl.analyzer.return_call.call(null,G__39914,G__39915,G__39916,G__39917,G__39918,G__39919));
})();
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-bind","call-bind",111386844),idx__$1,analyzed_children,stack], null));
} else {
return n__32249__auto__;
}
});
sci.impl.analyzer.return_call = (function sci$impl$analyzer$return_call(_ctx,expr,f,analyzed_children,stack,wrap){
var node__38362__auto__ = (function (){var G__39925 = cljs.core.count(analyzed_children);
switch (G__39925) {
case (0):
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var fexpr__39929 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__39929.cljs$core$IFn$_invoke$arity$0 ? fexpr__39929.cljs$core$IFn$_invoke$arity$0() : fexpr__39929.call(null));
}catch (e39928){if((e39928 instanceof Error)){
var e__38361__auto__ = e39928;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39928;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (f.cljs$core$IFn$_invoke$arity$0 ? f.cljs$core$IFn$_invoke$arity$0() : f.call(null));
}catch (e39930){if((e39930 instanceof Error)){
var e__38361__auto__ = e39930;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39930;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (1):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__39933 = sci.impl.types.eval(arg0,ctx,bindings);
var fexpr__39932 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__39932.cljs$core$IFn$_invoke$arity$1 ? fexpr__39932.cljs$core$IFn$_invoke$arity$1(G__39933) : fexpr__39932.call(null,G__39933));
}catch (e39931){if((e39931 instanceof Error)){
var e__38361__auto__ = e39931;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39931;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if((arg0 instanceof sci.impl.types.BindingNode)){
var bidx0 = arg0.idx;
var pred__39934 = cljs.core.identical_QMARK_;
var expr__39935 = f;
if(cljs.core.truth_((pred__39934.cljs$core$IFn$_invoke$arity$2 ? pred__39934.cljs$core$IFn$_invoke$arity$2(cljs.core.pos_QMARK_,expr__39935) : pred__39934.call(null,cljs.core.pos_QMARK_,expr__39935)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) > (0));
}catch (e39937){if((e39937 instanceof Error)){
var e__38361__auto__ = e39937;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39937;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39934.cljs$core$IFn$_invoke$arity$2 ? pred__39934.cljs$core$IFn$_invoke$arity$2(cljs.core.dec,expr__39935) : pred__39934.call(null,cljs.core.dec,expr__39935)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) - (1));
}catch (e39938){if((e39938 instanceof Error)){
var e__38361__auto__ = e39938;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39938;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39934.cljs$core$IFn$_invoke$arity$2 ? pred__39934.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_dec,expr__39935) : pred__39934.call(null,cljs.core.unchecked_dec,expr__39935)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) - (1));
}catch (e39943){if((e39943 instanceof Error)){
var e__38361__auto__ = e39943;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39943;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39934.cljs$core$IFn$_invoke$arity$2 ? pred__39934.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_inc,expr__39935) : pred__39934.call(null,cljs.core.unchecked_inc,expr__39935)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) + (1));
}catch (e39944){if((e39944 instanceof Error)){
var e__38361__auto__ = e39944;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39944;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39934.cljs$core$IFn$_invoke$arity$2 ? pred__39934.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,expr__39935) : pred__39934.call(null,cljs.core.nil_QMARK_,expr__39935)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) == null);
}catch (e39945){if((e39945 instanceof Error)){
var e__38361__auto__ = e39945;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39945;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39934.cljs$core$IFn$_invoke$arity$2 ? pred__39934.cljs$core$IFn$_invoke$arity$2(cljs.core.zero_QMARK_,expr__39935) : pred__39934.call(null,cljs.core.zero_QMARK_,expr__39935)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) === (0));
}catch (e39950){if((e39950 instanceof Error)){
var e__38361__auto__ = e39950;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39950;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39934.cljs$core$IFn$_invoke$arity$2 ? pred__39934.cljs$core$IFn$_invoke$arity$2(cljs.core.not,expr__39935) : pred__39934.call(null,cljs.core.not,expr__39935)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.not((bindings[bidx0]));
}catch (e39951){if((e39951 instanceof Error)){
var e__38361__auto__ = e39951;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39951;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39934.cljs$core$IFn$_invoke$arity$2 ? pred__39934.cljs$core$IFn$_invoke$arity$2(cljs.core.neg_QMARK_,expr__39935) : pred__39934.call(null,cljs.core.neg_QMARK_,expr__39935)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) < (0));
}catch (e39952){if((e39952 instanceof Error)){
var e__38361__auto__ = e39952;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39952;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39934.cljs$core$IFn$_invoke$arity$2 ? pred__39934.cljs$core$IFn$_invoke$arity$2(cljs.core.inc,expr__39935) : pred__39934.call(null,cljs.core.inc,expr__39935)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) + (1));
}catch (e39953){if((e39953 instanceof Error)){
var e__38361__auto__ = e39953;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39953;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__39955 = (bindings[bidx0]);
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(G__39955) : f.call(null,G__39955));
}catch (e39954){if((e39954 instanceof Error)){
var e__38361__auto__ = e39954;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39954;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
}
}
}
}
}
}
}
}
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__39957 = sci.impl.types.eval(arg0,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(G__39957) : f.call(null,G__39957));
}catch (e39956){if((e39956 instanceof Error)){
var e__38361__auto__ = e39956;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39956;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
}

break;
case (2):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__39960 = sci.impl.types.eval(arg0,ctx,bindings);
var G__39961 = sci.impl.types.eval(arg1,ctx,bindings);
var fexpr__39959 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__39959.cljs$core$IFn$_invoke$arity$2 ? fexpr__39959.cljs$core$IFn$_invoke$arity$2(G__39960,G__39961) : fexpr__39959.call(null,G__39960,G__39961));
}catch (e39958){if((e39958 instanceof Error)){
var e__38361__auto__ = e39958;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39958;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if((((arg0 instanceof sci.impl.types.BindingNode)) && ((arg1 instanceof sci.impl.types.BindingNode)))){
var bidx0 = arg0.idx;
var bidx1 = arg1.idx;
var pred__39966 = cljs.core.identical_QMARK_;
var expr__39967 = f;
if(cljs.core.truth_((pred__39966.cljs$core$IFn$_invoke$arity$2 ? pred__39966.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ__EQ_,expr__39967) : pred__39966.call(null,cljs.core._EQ__EQ_,expr__39967)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) === (bindings[bidx1]));
}catch (e39969){if((e39969 instanceof Error)){
var e__38361__auto__ = e39969;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39969;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39966.cljs$core$IFn$_invoke$arity$2 ? pred__39966.cljs$core$IFn$_invoke$arity$2(cljs.core._LT_,expr__39967) : pred__39966.call(null,cljs.core._LT_,expr__39967)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) < (bindings[bidx1]));
}catch (e39970){if((e39970 instanceof Error)){
var e__38361__auto__ = e39970;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39970;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39966.cljs$core$IFn$_invoke$arity$2 ? pred__39966.cljs$core$IFn$_invoke$arity$2(cljs.core._GT_,expr__39967) : pred__39966.call(null,cljs.core._GT_,expr__39967)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) > (bindings[bidx1]));
}catch (e39971){if((e39971 instanceof Error)){
var e__38361__auto__ = e39971;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39971;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39966.cljs$core$IFn$_invoke$arity$2 ? pred__39966.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,expr__39967) : pred__39966.call(null,cljs.core._EQ_,expr__39967)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((bindings[bidx0]),(bindings[bidx1]));
}catch (e39972){if((e39972 instanceof Error)){
var e__38361__auto__ = e39972;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39972;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39966.cljs$core$IFn$_invoke$arity$2 ? pred__39966.cljs$core$IFn$_invoke$arity$2(cljs.core._,expr__39967) : pred__39966.call(null,cljs.core._,expr__39967)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) - (bindings[bidx1]));
}catch (e39973){if((e39973 instanceof Error)){
var e__38361__auto__ = e39973;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39973;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39966.cljs$core$IFn$_invoke$arity$2 ? pred__39966.cljs$core$IFn$_invoke$arity$2(cljs.core.get,expr__39967) : pred__39966.call(null,cljs.core.get,expr__39967)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.get.cljs$core$IFn$_invoke$arity$2((bindings[bidx0]),(bindings[bidx1]));
}catch (e39974){if((e39974 instanceof Error)){
var e__38361__auto__ = e39974;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39974;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39966.cljs$core$IFn$_invoke$arity$2 ? pred__39966.cljs$core$IFn$_invoke$arity$2(cljs.core._LT__EQ_,expr__39967) : pred__39966.call(null,cljs.core._LT__EQ_,expr__39967)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) <= (bindings[bidx1]));
}catch (e39975){if((e39975 instanceof Error)){
var e__38361__auto__ = e39975;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39975;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39966.cljs$core$IFn$_invoke$arity$2 ? pred__39966.cljs$core$IFn$_invoke$arity$2(cljs.core._STAR_,expr__39967) : pred__39966.call(null,cljs.core._STAR_,expr__39967)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) * (bindings[bidx1]));
}catch (e39981){if((e39981 instanceof Error)){
var e__38361__auto__ = e39981;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39981;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39966.cljs$core$IFn$_invoke$arity$2 ? pred__39966.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_multiply,expr__39967) : pred__39966.call(null,cljs.core.unchecked_multiply,expr__39967)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) * (bindings[bidx1]));
}catch (e39982){if((e39982 instanceof Error)){
var e__38361__auto__ = e39982;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39982;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39966.cljs$core$IFn$_invoke$arity$2 ? pred__39966.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_add,expr__39967) : pred__39966.call(null,cljs.core.unchecked_add,expr__39967)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) + (bindings[bidx1]));
}catch (e39983){if((e39983 instanceof Error)){
var e__38361__auto__ = e39983;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39983;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39966.cljs$core$IFn$_invoke$arity$2 ? pred__39966.cljs$core$IFn$_invoke$arity$2(cljs.core.rem,expr__39967) : pred__39966.call(null,cljs.core.rem,expr__39967)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.rem((bindings[bidx0]),(bindings[bidx1]));
}catch (e39984){if((e39984 instanceof Error)){
var e__38361__auto__ = e39984;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39984;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39966.cljs$core$IFn$_invoke$arity$2 ? pred__39966.cljs$core$IFn$_invoke$arity$2(cljs.core._GT__EQ_,expr__39967) : pred__39966.call(null,cljs.core._GT__EQ_,expr__39967)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) >= (bindings[bidx1]));
}catch (e39985){if((e39985 instanceof Error)){
var e__38361__auto__ = e39985;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39985;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39966.cljs$core$IFn$_invoke$arity$2 ? pred__39966.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,expr__39967) : pred__39966.call(null,cljs.core._PLUS_,expr__39967)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) + (bindings[bidx1]));
}catch (e39986){if((e39986 instanceof Error)){
var e__38361__auto__ = e39986;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39986;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39966.cljs$core$IFn$_invoke$arity$2 ? pred__39966.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_subtract,expr__39967) : pred__39966.call(null,cljs.core.unchecked_subtract,expr__39967)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) - (bindings[bidx1]));
}catch (e39990){if((e39990 instanceof Error)){
var e__38361__auto__ = e39990;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39990;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__39992 = (bindings[bidx0]);
var G__39993 = (bindings[bidx1]);
return (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(G__39992,G__39993) : f.call(null,G__39992,G__39993));
}catch (e39991){if((e39991 instanceof Error)){
var e__38361__auto__ = e39991;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e39991;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
}
}
}
}
}
}
}
}
}
}
}
}
}
} else {
if((((((arg0 instanceof sci.impl.types.BindingNode)) || ((!(sci.impl.types.eval_node_QMARK_(arg0)))))) && ((((arg1 instanceof sci.impl.types.BindingNode)) || ((!(sci.impl.types.eval_node_QMARK_(arg1)))))))){
var bnd0 = (arg0 instanceof sci.impl.types.BindingNode);
var rv0 = ((bnd0)?arg0.idx:arg0);
var bnd1 = (arg1 instanceof sci.impl.types.BindingNode);
var rv1 = ((bnd1)?arg1.idx:arg1);
var pred__39998 = cljs.core.identical_QMARK_;
var expr__39999 = f;
if(cljs.core.truth_((pred__39998.cljs$core$IFn$_invoke$arity$2 ? pred__39998.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ__EQ_,expr__39999) : pred__39998.call(null,cljs.core._EQ__EQ_,expr__39999)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) === ((bnd1)?(bindings[rv1]):rv1));
}catch (e40001){if((e40001 instanceof Error)){
var e__38361__auto__ = e40001;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40001;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39998.cljs$core$IFn$_invoke$arity$2 ? pred__39998.cljs$core$IFn$_invoke$arity$2(cljs.core._LT_,expr__39999) : pred__39998.call(null,cljs.core._LT_,expr__39999)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) < ((bnd1)?(bindings[rv1]):rv1));
}catch (e40011){if((e40011 instanceof Error)){
var e__38361__auto__ = e40011;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40011;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39998.cljs$core$IFn$_invoke$arity$2 ? pred__39998.cljs$core$IFn$_invoke$arity$2(cljs.core._GT_,expr__39999) : pred__39998.call(null,cljs.core._GT_,expr__39999)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) > ((bnd1)?(bindings[rv1]):rv1));
}catch (e40018){if((e40018 instanceof Error)){
var e__38361__auto__ = e40018;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40018;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39998.cljs$core$IFn$_invoke$arity$2 ? pred__39998.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,expr__39999) : pred__39998.call(null,cljs.core._EQ_,expr__39999)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(((bnd0)?(bindings[rv0]):rv0),((bnd1)?(bindings[rv1]):rv1));
}catch (e40019){if((e40019 instanceof Error)){
var e__38361__auto__ = e40019;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40019;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39998.cljs$core$IFn$_invoke$arity$2 ? pred__39998.cljs$core$IFn$_invoke$arity$2(cljs.core._,expr__39999) : pred__39998.call(null,cljs.core._,expr__39999)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) - ((bnd1)?(bindings[rv1]):rv1));
}catch (e40020){if((e40020 instanceof Error)){
var e__38361__auto__ = e40020;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40020;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39998.cljs$core$IFn$_invoke$arity$2 ? pred__39998.cljs$core$IFn$_invoke$arity$2(cljs.core.get,expr__39999) : pred__39998.call(null,cljs.core.get,expr__39999)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.get.cljs$core$IFn$_invoke$arity$2(((bnd0)?(bindings[rv0]):rv0),((bnd1)?(bindings[rv1]):rv1));
}catch (e40021){if((e40021 instanceof Error)){
var e__38361__auto__ = e40021;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40021;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39998.cljs$core$IFn$_invoke$arity$2 ? pred__39998.cljs$core$IFn$_invoke$arity$2(cljs.core._LT__EQ_,expr__39999) : pred__39998.call(null,cljs.core._LT__EQ_,expr__39999)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) <= ((bnd1)?(bindings[rv1]):rv1));
}catch (e40022){if((e40022 instanceof Error)){
var e__38361__auto__ = e40022;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40022;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39998.cljs$core$IFn$_invoke$arity$2 ? pred__39998.cljs$core$IFn$_invoke$arity$2(cljs.core._STAR_,expr__39999) : pred__39998.call(null,cljs.core._STAR_,expr__39999)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) * ((bnd1)?(bindings[rv1]):rv1));
}catch (e40023){if((e40023 instanceof Error)){
var e__38361__auto__ = e40023;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40023;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39998.cljs$core$IFn$_invoke$arity$2 ? pred__39998.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_multiply,expr__39999) : pred__39998.call(null,cljs.core.unchecked_multiply,expr__39999)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) * ((bnd1)?(bindings[rv1]):rv1));
}catch (e40025){if((e40025 instanceof Error)){
var e__38361__auto__ = e40025;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40025;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39998.cljs$core$IFn$_invoke$arity$2 ? pred__39998.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_add,expr__39999) : pred__39998.call(null,cljs.core.unchecked_add,expr__39999)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) + ((bnd1)?(bindings[rv1]):rv1));
}catch (e40026){if((e40026 instanceof Error)){
var e__38361__auto__ = e40026;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40026;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39998.cljs$core$IFn$_invoke$arity$2 ? pred__39998.cljs$core$IFn$_invoke$arity$2(cljs.core.rem,expr__39999) : pred__39998.call(null,cljs.core.rem,expr__39999)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.rem(((bnd0)?(bindings[rv0]):rv0),((bnd1)?(bindings[rv1]):rv1));
}catch (e40027){if((e40027 instanceof Error)){
var e__38361__auto__ = e40027;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40027;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39998.cljs$core$IFn$_invoke$arity$2 ? pred__39998.cljs$core$IFn$_invoke$arity$2(cljs.core._GT__EQ_,expr__39999) : pred__39998.call(null,cljs.core._GT__EQ_,expr__39999)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) >= ((bnd1)?(bindings[rv1]):rv1));
}catch (e40032){if((e40032 instanceof Error)){
var e__38361__auto__ = e40032;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40032;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39998.cljs$core$IFn$_invoke$arity$2 ? pred__39998.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,expr__39999) : pred__39998.call(null,cljs.core._PLUS_,expr__39999)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) + ((bnd1)?(bindings[rv1]):rv1));
}catch (e40033){if((e40033 instanceof Error)){
var e__38361__auto__ = e40033;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40033;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39998.cljs$core$IFn$_invoke$arity$2 ? pred__39998.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_subtract,expr__39999) : pred__39998.call(null,cljs.core.unchecked_subtract,expr__39999)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) - ((bnd1)?(bindings[rv1]):rv1));
}catch (e40034){if((e40034 instanceof Error)){
var e__38361__auto__ = e40034;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40034;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40043 = ((bnd0)?(bindings[rv0]):rv0);
var G__40044 = ((bnd1)?(bindings[rv1]):rv1);
return (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(G__40043,G__40044) : f.call(null,G__40043,G__40044));
}catch (e40036){if((e40036 instanceof Error)){
var e__38361__auto__ = e40036;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40036;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
}
}
}
}
}
}
}
}
}
}
}
}
}
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40046 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40047 = sci.impl.types.eval(arg1,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(G__40046,G__40047) : f.call(null,G__40046,G__40047));
}catch (e40045){if((e40045 instanceof Error)){
var e__38361__auto__ = e40045;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40045;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
}
}

break;
case (3):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40050 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40051 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40052 = sci.impl.types.eval(arg2,ctx,bindings);
var fexpr__40049 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40049.cljs$core$IFn$_invoke$arity$3 ? fexpr__40049.cljs$core$IFn$_invoke$arity$3(G__40050,G__40051,G__40052) : fexpr__40049.call(null,G__40050,G__40051,G__40052));
}catch (e40048){if((e40048 instanceof Error)){
var e__38361__auto__ = e40048;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40048;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40054 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40055 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40056 = sci.impl.types.eval(arg2,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$3 ? f.cljs$core$IFn$_invoke$arity$3(G__40054,G__40055,G__40056) : f.call(null,G__40054,G__40055,G__40056));
}catch (e40053){if((e40053 instanceof Error)){
var e__38361__auto__ = e40053;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40053;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (4):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40063 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40064 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40065 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40066 = sci.impl.types.eval(arg3,ctx,bindings);
var fexpr__40062 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40062.cljs$core$IFn$_invoke$arity$4 ? fexpr__40062.cljs$core$IFn$_invoke$arity$4(G__40063,G__40064,G__40065,G__40066) : fexpr__40062.call(null,G__40063,G__40064,G__40065,G__40066));
}catch (e40061){if((e40061 instanceof Error)){
var e__38361__auto__ = e40061;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40061;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40068 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40069 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40070 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40071 = sci.impl.types.eval(arg3,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$4 ? f.cljs$core$IFn$_invoke$arity$4(G__40068,G__40069,G__40070,G__40071) : f.call(null,G__40068,G__40069,G__40070,G__40071));
}catch (e40067){if((e40067 instanceof Error)){
var e__38361__auto__ = e40067;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40067;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (5):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40074 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40075 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40076 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40077 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40078 = sci.impl.types.eval(arg4,ctx,bindings);
var fexpr__40073 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40073.cljs$core$IFn$_invoke$arity$5 ? fexpr__40073.cljs$core$IFn$_invoke$arity$5(G__40074,G__40075,G__40076,G__40077,G__40078) : fexpr__40073.call(null,G__40074,G__40075,G__40076,G__40077,G__40078));
}catch (e40072){if((e40072 instanceof Error)){
var e__38361__auto__ = e40072;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40072;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40080 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40081 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40082 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40083 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40084 = sci.impl.types.eval(arg4,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$5 ? f.cljs$core$IFn$_invoke$arity$5(G__40080,G__40081,G__40082,G__40083,G__40084) : f.call(null,G__40080,G__40081,G__40082,G__40083,G__40084));
}catch (e40079){if((e40079 instanceof Error)){
var e__38361__auto__ = e40079;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40079;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (6):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40087 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40088 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40089 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40090 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40091 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40092 = sci.impl.types.eval(arg5,ctx,bindings);
var fexpr__40086 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40086.cljs$core$IFn$_invoke$arity$6 ? fexpr__40086.cljs$core$IFn$_invoke$arity$6(G__40087,G__40088,G__40089,G__40090,G__40091,G__40092) : fexpr__40086.call(null,G__40087,G__40088,G__40089,G__40090,G__40091,G__40092));
}catch (e40085){if((e40085 instanceof Error)){
var e__38361__auto__ = e40085;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40085;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40094 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40095 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40096 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40097 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40098 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40099 = sci.impl.types.eval(arg5,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$6 ? f.cljs$core$IFn$_invoke$arity$6(G__40094,G__40095,G__40096,G__40097,G__40098,G__40099) : f.call(null,G__40094,G__40095,G__40096,G__40097,G__40098,G__40099));
}catch (e40093){if((e40093 instanceof Error)){
var e__38361__auto__ = e40093;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40093;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (7):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40102 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40103 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40104 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40105 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40106 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40107 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40108 = sci.impl.types.eval(arg6,ctx,bindings);
var fexpr__40101 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40101.cljs$core$IFn$_invoke$arity$7 ? fexpr__40101.cljs$core$IFn$_invoke$arity$7(G__40102,G__40103,G__40104,G__40105,G__40106,G__40107,G__40108) : fexpr__40101.call(null,G__40102,G__40103,G__40104,G__40105,G__40106,G__40107,G__40108));
}catch (e40100){if((e40100 instanceof Error)){
var e__38361__auto__ = e40100;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40100;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40110 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40111 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40112 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40113 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40114 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40115 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40116 = sci.impl.types.eval(arg6,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$7 ? f.cljs$core$IFn$_invoke$arity$7(G__40110,G__40111,G__40112,G__40113,G__40114,G__40115,G__40116) : f.call(null,G__40110,G__40111,G__40112,G__40113,G__40114,G__40115,G__40116));
}catch (e40109){if((e40109 instanceof Error)){
var e__38361__auto__ = e40109;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40109;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (8):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40119 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40120 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40121 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40122 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40123 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40124 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40125 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40126 = sci.impl.types.eval(arg7,ctx,bindings);
var fexpr__40118 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40118.cljs$core$IFn$_invoke$arity$8 ? fexpr__40118.cljs$core$IFn$_invoke$arity$8(G__40119,G__40120,G__40121,G__40122,G__40123,G__40124,G__40125,G__40126) : fexpr__40118.call(null,G__40119,G__40120,G__40121,G__40122,G__40123,G__40124,G__40125,G__40126));
}catch (e40117){if((e40117 instanceof Error)){
var e__38361__auto__ = e40117;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40117;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40132 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40133 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40134 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40135 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40136 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40137 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40138 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40139 = sci.impl.types.eval(arg7,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$8 ? f.cljs$core$IFn$_invoke$arity$8(G__40132,G__40133,G__40134,G__40135,G__40136,G__40137,G__40138,G__40139) : f.call(null,G__40132,G__40133,G__40134,G__40135,G__40136,G__40137,G__40138,G__40139));
}catch (e40128){if((e40128 instanceof Error)){
var e__38361__auto__ = e40128;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40128;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (9):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40143 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40144 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40145 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40146 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40147 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40148 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40149 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40150 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40151 = sci.impl.types.eval(arg8,ctx,bindings);
var fexpr__40142 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40142.cljs$core$IFn$_invoke$arity$9 ? fexpr__40142.cljs$core$IFn$_invoke$arity$9(G__40143,G__40144,G__40145,G__40146,G__40147,G__40148,G__40149,G__40150,G__40151) : fexpr__40142.call(null,G__40143,G__40144,G__40145,G__40146,G__40147,G__40148,G__40149,G__40150,G__40151));
}catch (e40141){if((e40141 instanceof Error)){
var e__38361__auto__ = e40141;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40141;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40158 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40159 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40160 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40161 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40162 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40163 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40164 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40165 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40166 = sci.impl.types.eval(arg8,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$9 ? f.cljs$core$IFn$_invoke$arity$9(G__40158,G__40159,G__40160,G__40161,G__40162,G__40163,G__40164,G__40165,G__40166) : f.call(null,G__40158,G__40159,G__40160,G__40161,G__40162,G__40163,G__40164,G__40165,G__40166));
}catch (e40153){if((e40153 instanceof Error)){
var e__38361__auto__ = e40153;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40153;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (10):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40170 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40171 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40172 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40173 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40174 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40175 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40176 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40177 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40178 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40179 = sci.impl.types.eval(arg9,ctx,bindings);
var fexpr__40169 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40169.cljs$core$IFn$_invoke$arity$10 ? fexpr__40169.cljs$core$IFn$_invoke$arity$10(G__40170,G__40171,G__40172,G__40173,G__40174,G__40175,G__40176,G__40177,G__40178,G__40179) : fexpr__40169.call(null,G__40170,G__40171,G__40172,G__40173,G__40174,G__40175,G__40176,G__40177,G__40178,G__40179));
}catch (e40168){if((e40168 instanceof Error)){
var e__38361__auto__ = e40168;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40168;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40184 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40185 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40186 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40187 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40188 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40189 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40190 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40191 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40192 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40193 = sci.impl.types.eval(arg9,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$10 ? f.cljs$core$IFn$_invoke$arity$10(G__40184,G__40185,G__40186,G__40187,G__40188,G__40189,G__40190,G__40191,G__40192,G__40193) : f.call(null,G__40184,G__40185,G__40186,G__40187,G__40188,G__40189,G__40190,G__40191,G__40192,G__40193));
}catch (e40180){if((e40180 instanceof Error)){
var e__38361__auto__ = e40180;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40180;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (11):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40200 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40201 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40202 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40203 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40204 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40205 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40206 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40207 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40208 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40209 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40210 = sci.impl.types.eval(arg10,ctx,bindings);
var fexpr__40199 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40199.cljs$core$IFn$_invoke$arity$11 ? fexpr__40199.cljs$core$IFn$_invoke$arity$11(G__40200,G__40201,G__40202,G__40203,G__40204,G__40205,G__40206,G__40207,G__40208,G__40209,G__40210) : fexpr__40199.call(null,G__40200,G__40201,G__40202,G__40203,G__40204,G__40205,G__40206,G__40207,G__40208,G__40209,G__40210));
}catch (e40198){if((e40198 instanceof Error)){
var e__38361__auto__ = e40198;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40198;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40213 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40214 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40215 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40216 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40217 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40218 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40219 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40220 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40221 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40222 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40223 = sci.impl.types.eval(arg10,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$11 ? f.cljs$core$IFn$_invoke$arity$11(G__40213,G__40214,G__40215,G__40216,G__40217,G__40218,G__40219,G__40220,G__40221,G__40222,G__40223) : f.call(null,G__40213,G__40214,G__40215,G__40216,G__40217,G__40218,G__40219,G__40220,G__40221,G__40222,G__40223));
}catch (e40212){if((e40212 instanceof Error)){
var e__38361__auto__ = e40212;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40212;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (12):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40226 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40227 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40228 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40229 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40230 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40231 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40232 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40233 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40234 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40235 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40236 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40237 = sci.impl.types.eval(arg11,ctx,bindings);
var fexpr__40225 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40225.cljs$core$IFn$_invoke$arity$12 ? fexpr__40225.cljs$core$IFn$_invoke$arity$12(G__40226,G__40227,G__40228,G__40229,G__40230,G__40231,G__40232,G__40233,G__40234,G__40235,G__40236,G__40237) : fexpr__40225.call(null,G__40226,G__40227,G__40228,G__40229,G__40230,G__40231,G__40232,G__40233,G__40234,G__40235,G__40236,G__40237));
}catch (e40224){if((e40224 instanceof Error)){
var e__38361__auto__ = e40224;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40224;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40240 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40241 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40242 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40243 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40244 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40245 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40246 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40247 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40248 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40249 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40250 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40251 = sci.impl.types.eval(arg11,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$12 ? f.cljs$core$IFn$_invoke$arity$12(G__40240,G__40241,G__40242,G__40243,G__40244,G__40245,G__40246,G__40247,G__40248,G__40249,G__40250,G__40251) : f.call(null,G__40240,G__40241,G__40242,G__40243,G__40244,G__40245,G__40246,G__40247,G__40248,G__40249,G__40250,G__40251));
}catch (e40239){if((e40239 instanceof Error)){
var e__38361__auto__ = e40239;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40239;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (13):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40259 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40260 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40261 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40262 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40263 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40264 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40265 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40266 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40267 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40268 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40269 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40270 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40271 = sci.impl.types.eval(arg12,ctx,bindings);
var fexpr__40258 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40258.cljs$core$IFn$_invoke$arity$13 ? fexpr__40258.cljs$core$IFn$_invoke$arity$13(G__40259,G__40260,G__40261,G__40262,G__40263,G__40264,G__40265,G__40266,G__40267,G__40268,G__40269,G__40270,G__40271) : fexpr__40258.call(null,G__40259,G__40260,G__40261,G__40262,G__40263,G__40264,G__40265,G__40266,G__40267,G__40268,G__40269,G__40270,G__40271));
}catch (e40253){if((e40253 instanceof Error)){
var e__38361__auto__ = e40253;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40253;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40273 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40274 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40275 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40276 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40277 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40278 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40279 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40280 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40281 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40282 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40283 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40284 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40285 = sci.impl.types.eval(arg12,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$13 ? f.cljs$core$IFn$_invoke$arity$13(G__40273,G__40274,G__40275,G__40276,G__40277,G__40278,G__40279,G__40280,G__40281,G__40282,G__40283,G__40284,G__40285) : f.call(null,G__40273,G__40274,G__40275,G__40276,G__40277,G__40278,G__40279,G__40280,G__40281,G__40282,G__40283,G__40284,G__40285));
}catch (e40272){if((e40272 instanceof Error)){
var e__38361__auto__ = e40272;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40272;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (14):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40290 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40291 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40292 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40293 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40294 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40295 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40296 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40297 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40298 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40299 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40300 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40301 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40302 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40303 = sci.impl.types.eval(arg13,ctx,bindings);
var fexpr__40289 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40289.cljs$core$IFn$_invoke$arity$14 ? fexpr__40289.cljs$core$IFn$_invoke$arity$14(G__40290,G__40291,G__40292,G__40293,G__40294,G__40295,G__40296,G__40297,G__40298,G__40299,G__40300,G__40301,G__40302,G__40303) : fexpr__40289.call(null,G__40290,G__40291,G__40292,G__40293,G__40294,G__40295,G__40296,G__40297,G__40298,G__40299,G__40300,G__40301,G__40302,G__40303));
}catch (e40288){if((e40288 instanceof Error)){
var e__38361__auto__ = e40288;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40288;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40305 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40306 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40307 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40308 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40309 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40310 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40311 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40312 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40313 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40314 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40315 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40316 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40317 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40318 = sci.impl.types.eval(arg13,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$14 ? f.cljs$core$IFn$_invoke$arity$14(G__40305,G__40306,G__40307,G__40308,G__40309,G__40310,G__40311,G__40312,G__40313,G__40314,G__40315,G__40316,G__40317,G__40318) : f.call(null,G__40305,G__40306,G__40307,G__40308,G__40309,G__40310,G__40311,G__40312,G__40313,G__40314,G__40315,G__40316,G__40317,G__40318));
}catch (e40304){if((e40304 instanceof Error)){
var e__38361__auto__ = e40304;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40304;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (15):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40323 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40324 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40325 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40326 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40327 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40328 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40329 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40330 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40331 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40332 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40333 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40334 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40335 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40336 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40337 = sci.impl.types.eval(arg14,ctx,bindings);
var fexpr__40322 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40322.cljs$core$IFn$_invoke$arity$15 ? fexpr__40322.cljs$core$IFn$_invoke$arity$15(G__40323,G__40324,G__40325,G__40326,G__40327,G__40328,G__40329,G__40330,G__40331,G__40332,G__40333,G__40334,G__40335,G__40336,G__40337) : fexpr__40322.call(null,G__40323,G__40324,G__40325,G__40326,G__40327,G__40328,G__40329,G__40330,G__40331,G__40332,G__40333,G__40334,G__40335,G__40336,G__40337));
}catch (e40321){if((e40321 instanceof Error)){
var e__38361__auto__ = e40321;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40321;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40340 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40341 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40342 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40343 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40344 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40345 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40346 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40347 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40348 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40349 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40350 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40351 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40352 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40353 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40354 = sci.impl.types.eval(arg14,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$15 ? f.cljs$core$IFn$_invoke$arity$15(G__40340,G__40341,G__40342,G__40343,G__40344,G__40345,G__40346,G__40347,G__40348,G__40349,G__40350,G__40351,G__40352,G__40353,G__40354) : f.call(null,G__40340,G__40341,G__40342,G__40343,G__40344,G__40345,G__40346,G__40347,G__40348,G__40349,G__40350,G__40351,G__40352,G__40353,G__40354));
}catch (e40338){if((e40338 instanceof Error)){
var e__38361__auto__ = e40338;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40338;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (16):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var arg15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(15));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40358 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40359 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40360 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40361 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40362 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40363 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40364 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40365 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40366 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40367 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40368 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40369 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40370 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40371 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40372 = sci.impl.types.eval(arg14,ctx,bindings);
var G__40373 = sci.impl.types.eval(arg15,ctx,bindings);
var fexpr__40357 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40357.cljs$core$IFn$_invoke$arity$16 ? fexpr__40357.cljs$core$IFn$_invoke$arity$16(G__40358,G__40359,G__40360,G__40361,G__40362,G__40363,G__40364,G__40365,G__40366,G__40367,G__40368,G__40369,G__40370,G__40371,G__40372,G__40373) : fexpr__40357.call(null,G__40358,G__40359,G__40360,G__40361,G__40362,G__40363,G__40364,G__40365,G__40366,G__40367,G__40368,G__40369,G__40370,G__40371,G__40372,G__40373));
}catch (e40356){if((e40356 instanceof Error)){
var e__38361__auto__ = e40356;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40356;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40378 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40379 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40380 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40381 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40382 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40383 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40384 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40385 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40386 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40387 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40388 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40389 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40390 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40391 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40392 = sci.impl.types.eval(arg14,ctx,bindings);
var G__40393 = sci.impl.types.eval(arg15,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$16 ? f.cljs$core$IFn$_invoke$arity$16(G__40378,G__40379,G__40380,G__40381,G__40382,G__40383,G__40384,G__40385,G__40386,G__40387,G__40388,G__40389,G__40390,G__40391,G__40392,G__40393) : f.call(null,G__40378,G__40379,G__40380,G__40381,G__40382,G__40383,G__40384,G__40385,G__40386,G__40387,G__40388,G__40389,G__40390,G__40391,G__40392,G__40393));
}catch (e40377){if((e40377 instanceof Error)){
var e__38361__auto__ = e40377;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40377;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (17):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var arg15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(15));
var arg16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(16));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40399 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40400 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40401 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40402 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40403 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40404 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40405 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40406 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40407 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40408 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40409 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40410 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40411 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40412 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40413 = sci.impl.types.eval(arg14,ctx,bindings);
var G__40414 = sci.impl.types.eval(arg15,ctx,bindings);
var G__40415 = sci.impl.types.eval(arg16,ctx,bindings);
var fexpr__40398 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40398.cljs$core$IFn$_invoke$arity$17 ? fexpr__40398.cljs$core$IFn$_invoke$arity$17(G__40399,G__40400,G__40401,G__40402,G__40403,G__40404,G__40405,G__40406,G__40407,G__40408,G__40409,G__40410,G__40411,G__40412,G__40413,G__40414,G__40415) : fexpr__40398.call(null,G__40399,G__40400,G__40401,G__40402,G__40403,G__40404,G__40405,G__40406,G__40407,G__40408,G__40409,G__40410,G__40411,G__40412,G__40413,G__40414,G__40415));
}catch (e40397){if((e40397 instanceof Error)){
var e__38361__auto__ = e40397;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40397;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40417 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40418 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40419 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40420 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40421 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40422 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40423 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40424 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40425 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40426 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40427 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40428 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40429 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40430 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40431 = sci.impl.types.eval(arg14,ctx,bindings);
var G__40432 = sci.impl.types.eval(arg15,ctx,bindings);
var G__40433 = sci.impl.types.eval(arg16,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$17 ? f.cljs$core$IFn$_invoke$arity$17(G__40417,G__40418,G__40419,G__40420,G__40421,G__40422,G__40423,G__40424,G__40425,G__40426,G__40427,G__40428,G__40429,G__40430,G__40431,G__40432,G__40433) : f.call(null,G__40417,G__40418,G__40419,G__40420,G__40421,G__40422,G__40423,G__40424,G__40425,G__40426,G__40427,G__40428,G__40429,G__40430,G__40431,G__40432,G__40433));
}catch (e40416){if((e40416 instanceof Error)){
var e__38361__auto__ = e40416;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40416;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (18):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var arg15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(15));
var arg16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(16));
var arg17 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(17));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40447 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40448 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40449 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40450 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40451 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40452 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40453 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40454 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40455 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40456 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40457 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40458 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40459 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40460 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40461 = sci.impl.types.eval(arg14,ctx,bindings);
var G__40462 = sci.impl.types.eval(arg15,ctx,bindings);
var G__40463 = sci.impl.types.eval(arg16,ctx,bindings);
var G__40464 = sci.impl.types.eval(arg17,ctx,bindings);
var fexpr__40446 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40446.cljs$core$IFn$_invoke$arity$18 ? fexpr__40446.cljs$core$IFn$_invoke$arity$18(G__40447,G__40448,G__40449,G__40450,G__40451,G__40452,G__40453,G__40454,G__40455,G__40456,G__40457,G__40458,G__40459,G__40460,G__40461,G__40462,G__40463,G__40464) : fexpr__40446.call(null,G__40447,G__40448,G__40449,G__40450,G__40451,G__40452,G__40453,G__40454,G__40455,G__40456,G__40457,G__40458,G__40459,G__40460,G__40461,G__40462,G__40463,G__40464));
}catch (e40445){if((e40445 instanceof Error)){
var e__38361__auto__ = e40445;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40445;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40469 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40470 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40471 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40472 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40473 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40474 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40475 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40476 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40477 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40478 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40479 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40480 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40481 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40482 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40483 = sci.impl.types.eval(arg14,ctx,bindings);
var G__40484 = sci.impl.types.eval(arg15,ctx,bindings);
var G__40485 = sci.impl.types.eval(arg16,ctx,bindings);
var G__40486 = sci.impl.types.eval(arg17,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$18 ? f.cljs$core$IFn$_invoke$arity$18(G__40469,G__40470,G__40471,G__40472,G__40473,G__40474,G__40475,G__40476,G__40477,G__40478,G__40479,G__40480,G__40481,G__40482,G__40483,G__40484,G__40485,G__40486) : f.call(null,G__40469,G__40470,G__40471,G__40472,G__40473,G__40474,G__40475,G__40476,G__40477,G__40478,G__40479,G__40480,G__40481,G__40482,G__40483,G__40484,G__40485,G__40486));
}catch (e40467){if((e40467 instanceof Error)){
var e__38361__auto__ = e40467;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40467;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (19):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var arg15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(15));
var arg16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(16));
var arg17 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(17));
var arg18 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(18));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40492 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40493 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40494 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40495 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40496 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40497 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40498 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40499 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40500 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40501 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40502 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40503 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40504 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40505 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40506 = sci.impl.types.eval(arg14,ctx,bindings);
var G__40507 = sci.impl.types.eval(arg15,ctx,bindings);
var G__40508 = sci.impl.types.eval(arg16,ctx,bindings);
var G__40509 = sci.impl.types.eval(arg17,ctx,bindings);
var G__40510 = sci.impl.types.eval(arg18,ctx,bindings);
var fexpr__40491 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40491.cljs$core$IFn$_invoke$arity$19 ? fexpr__40491.cljs$core$IFn$_invoke$arity$19(G__40492,G__40493,G__40494,G__40495,G__40496,G__40497,G__40498,G__40499,G__40500,G__40501,G__40502,G__40503,G__40504,G__40505,G__40506,G__40507,G__40508,G__40509,G__40510) : fexpr__40491.call(null,G__40492,G__40493,G__40494,G__40495,G__40496,G__40497,G__40498,G__40499,G__40500,G__40501,G__40502,G__40503,G__40504,G__40505,G__40506,G__40507,G__40508,G__40509,G__40510));
}catch (e40490){if((e40490 instanceof Error)){
var e__38361__auto__ = e40490;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40490;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40512 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40513 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40514 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40515 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40516 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40517 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40518 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40519 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40520 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40521 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40522 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40523 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40524 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40525 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40526 = sci.impl.types.eval(arg14,ctx,bindings);
var G__40527 = sci.impl.types.eval(arg15,ctx,bindings);
var G__40528 = sci.impl.types.eval(arg16,ctx,bindings);
var G__40529 = sci.impl.types.eval(arg17,ctx,bindings);
var G__40530 = sci.impl.types.eval(arg18,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$19 ? f.cljs$core$IFn$_invoke$arity$19(G__40512,G__40513,G__40514,G__40515,G__40516,G__40517,G__40518,G__40519,G__40520,G__40521,G__40522,G__40523,G__40524,G__40525,G__40526,G__40527,G__40528,G__40529,G__40530) : f.call(null,G__40512,G__40513,G__40514,G__40515,G__40516,G__40517,G__40518,G__40519,G__40520,G__40521,G__40522,G__40523,G__40524,G__40525,G__40526,G__40527,G__40528,G__40529,G__40530));
}catch (e40511){if((e40511 instanceof Error)){
var e__38361__auto__ = e40511;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38361__auto__,this$);
} else {
throw e40511;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
default:
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
return sci.impl.evaluator.fn_call(ctx,bindings,(wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f)),analyzed_children);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
return sci.impl.evaluator.fn_call(ctx,bindings,f,analyzed_children);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

}
})();
var tag__38363__auto__ = new cljs.core.Keyword(null,"tag","tag",-1290361223).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(expr));
var G__40533 = node__38362__auto__;
if(cljs.core.truth_(tag__38363__auto__)){
return cljs.core.with_meta(G__40533,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),tag__38363__auto__], null));
} else {
return G__40533;
}
});
sci.impl.analyzer.analyze_quote = (function sci$impl$analyzer$analyze_quote(_ctx,expr){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((2),cljs.core.count(expr))){
} else {
sci.impl.analyzer.throw_error_with_location("Wrong number of args (0) passed to quote",expr);
}

var snd = cljs.core.second(expr);
return sci.impl.types.__GT_constant(snd);
});
sci.impl.analyzer.analyze_import = (function sci$impl$analyzer$analyze_import(_ctx,expr){
var args = cljs.core.rest(expr);
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),null);
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(sci.impl.evaluator.eval_import,ctx,args);
}catch (e40534){if((e40534 instanceof Error)){
var e = e40534;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e,this$);
} else {
throw e40534;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
});
sci.impl.analyzer.binding_macro_QMARK_ = (function sci$impl$analyzer$binding_macro_QMARK_(f){
var and__5160__auto__ = sci.impl.utils.var_QMARK_(f);
if(and__5160__auto__){
var m = cljs.core.meta(f);
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"binding","binding",-2114503176,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))) && ((sci.impl.utils.clojure_core_ns === new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m))));
} else {
return and__5160__auto__;
}
});
/**
 * Returns a node for a binding form, or nil if a name does not resolve to a dynamic var.
 */
sci.impl.analyzer.analyze_binding = (function sci$impl$analyzer$analyze_binding(ctx,expr){
var vec__40548 = expr;
var seq__40549 = cljs.core.seq(vec__40548);
var first__40550 = cljs.core.first(seq__40549);
var seq__40549__$1 = cljs.core.next(seq__40549);
var _ = first__40550;
var first__40550__$1 = cljs.core.first(seq__40549__$1);
var seq__40549__$2 = cljs.core.next(seq__40549__$1);
var bvec = first__40550__$1;
var body = seq__40549__$2;
if(((cljs.core.vector_QMARK_(bvec)) && (cljs.core.even_QMARK_(cljs.core.count(bvec))))){
var vars_STAR_ = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (sym){
if((sym instanceof cljs.core.Symbol)){
return cljs.core.second(sci.impl.resolve.lookup.cljs$core$IFn$_invoke$arity$5(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"bindings","bindings",1271397192),cljs.core.PersistentArrayMap.EMPTY),sym,false,null,true));
} else {
return null;
}
}),cljs.core.take_nth.cljs$core$IFn$_invoke$arity$2((2),bvec));
if(cljs.core.every_QMARK_((function (p1__40546_SHARP_){
var and__5160__auto__ = sci.impl.utils.var_QMARK_(p1__40546_SHARP_);
if(and__5160__auto__){
return sci.impl.vars.dynamic_QMARK_(p1__40546_SHARP_);
} else {
return and__5160__auto__;
}
}),vars_STAR_)){
cljs.core.run_BANG_((function (p1__40547_SHARP_){
return sci.impl.vars.setThreadBound(p1__40547_SHARP_,true);
}),vars_STAR_);

var vals = sci.impl.analyzer.analyze_children(sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx),cljs.core.take_nth.cljs$core$IFn$_invoke$arity$2((2),cljs.core.rest(bvec)));
var body__$1 = sci.impl.analyzer.return_do(sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$2(ctx,new cljs.core.Keyword(null,"try","try",1380742522)),expr,body);
var stack = sci.impl.utils.make_stack.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),true);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),cljs.core.count(vars_STAR_))){
var v0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(vars_STAR_,(0));
var e0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(vals,(0));
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
sci.impl.vars.push_thread_binding(v0,sci.impl.types.eval(e0,ctx__$1,bindings));

try{return sci.impl.types.eval(body__$1,ctx__$1,bindings);
}catch (e40555){var e = e40555;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx__$1,bindings,e,body__$1);
}finally {sci.impl.vars.pop_thread_bindings();
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
sci.impl.vars.push_thread_bindings((function (){var m = cljs.core.PersistentArrayMap.EMPTY;
var vs = cljs.core.seq(vars_STAR_);
var es = cljs.core.seq(vals);
while(true){
if(vs){
var G__40744 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,cljs.core.first(vs),sci.impl.types.eval(cljs.core.first(es),ctx__$1,bindings));
var G__40745 = cljs.core.next(vs);
var G__40746 = cljs.core.next(es);
m = G__40744;
vs = G__40745;
es = G__40746;
continue;
} else {
return m;
}
break;
}
})());

try{return sci.impl.types.eval(body__$1,ctx__$1,bindings);
}catch (e40556){var e = e40556;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx__$1,bindings,e,body__$1);
}finally {sci.impl.vars.pop_thread_bindings();
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
} else {
return null;
}
} else {
return null;
}
});
sci.impl.analyzer.dispatch_special = (function sci$impl$analyzer$dispatch_special(ctx,expr,f,top_level_QMARK_){
var G__40557 = f;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"deftype*","deftype*",962659890,null),G__40557)){
return sci.impl.deftype.analyze_deftype_STAR_(ctx,expr,top_level_QMARK_);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,".",".",1975675962,null),G__40557)){
return sci.impl.analyzer.expand_dot_STAR__STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"and","and",668631710,null),G__40557)){
return sci.impl.analyzer.return_and(ctx,expr,cljs.core.rest(expr));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"import","import",241030818,null),G__40557)){
return sci.impl.analyzer.analyze_import(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"fn*","fn*",-752876845,null),G__40557)){
return sci.impl.analyzer.analyze_fn_STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"if","if",1181717262,null),G__40557)){
return sci.impl.analyzer.return_if(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"loop*","loop*",615029416,null),G__40557)){
return sci.impl.analyzer.analyze_loop_STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"do","do",1686842252,null),G__40557)){
return sci.impl.analyzer.return_do(ctx,expr,cljs.core.rest(expr));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"expand-constructor","expand-constructor",-343741576,null),G__40557)){
return sci.impl.analyzer.expand_constructor(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"def","def",597100991,null),G__40557)){
return sci.impl.analyzer.analyze_def(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),G__40557)){
return sci.impl.analyzer.analyze_quote(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"let*","let*",1920721458,null),G__40557)){
return sci.impl.analyzer.analyze_let_STAR_(ctx,expr,cljs.core.second(expr),cljs.core.nnext(expr));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"expand-dot*","expand-dot*",-1946890561,null),G__40557)){
return sci.impl.analyzer.expand_dot_STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"ns","ns",2082130287,null),G__40557)){
return sci.impl.analyzer.analyze_ns_form(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol("clojure.core","import*","clojure.core/import*",-900668658,null),G__40557)){
return sci.impl.analyzer.analyze_import(ctx,cljs.core.with_meta(cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"import","import",241030818,null),cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.symbol,cljs.core.rest(expr))),cljs.core.meta(expr)));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"case*","case*",-1938255072,null),G__40557)){
return sci.impl.analyzer.analyze_case_STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"set!","set!",250714521,null),G__40557)){
return sci.impl.analyzer.analyze_set_BANG_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"recur","recur",1202958259,null),G__40557)){
var children = sci.impl.analyzer.analyze_children(sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx),cljs.core.rest(expr));
var node = sci.impl.analyzer.return_recur(ctx,expr,children);
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"recur","recur",-437573268),children], null));
} else {
return n__32249__auto__;
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"new","new",-444906321,null),G__40557)){
return sci.impl.analyzer.analyze_new(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"var","var",870848730,null),G__40557)){
return sci.impl.analyzer.analyze_var(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"lazy-seq","lazy-seq",489632906,null),G__40557)){
return sci.impl.analyzer.analyze_lazy_seq(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"throw","throw",595905694,null),G__40557)){
return sci.impl.analyzer.analyze_throw(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"try","try",-1273693247,null),G__40557)){
return sci.impl.analyzer.analyze_try(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"or","or",1876275696,null),G__40557)){
return sci.impl.analyzer.return_or(ctx,expr,cljs.core.rest(expr));
} else {
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__40557))));

}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
sci.impl.analyzer.analyze_call = (function sci$impl$analyzer$analyze_call(ctx,expr,m,top_level_QMARK_){
var m__38986__auto__ = m;
var loc__38987__auto__ = (cljs.core.truth_((function (){var and__5160__auto__ = top_level_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = m__38986__auto__;
if(cljs.core.truth_(and__5160__auto____$1)){
return new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(m__38986__auto__);
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"column","column",2078222095).cljs$core$IFn$_invoke$arity$1(m__38986__auto__),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(m__38986__auto__)], null):null);
if(cljs.core.truth_(loc__38987__auto__)){
(sci.impl.utils._STAR_top_level_location_STAR_ = loc__38987__auto__);
} else {
}

try{try{var f_STAR_ = cljs.core.first(expr);
if(cljs.core.truth_((function (){var or__5162__auto__ = (f_STAR_ instanceof cljs.core.Symbol);
if(or__5162__auto__){
return or__5162__auto__;
} else {
var and__5160__auto__ = sci.impl.utils.var_QMARK_(f_STAR_);
if(and__5160__auto__){
return sci.impl.utils.macro_QMARK_(f_STAR_);
} else {
return and__5160__auto__;
}
}
})())){
var fsym = f_STAR_;
var special_sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(sci.impl.utils.special_syms,f_STAR_);
var _ = (cljs.core.truth_((function (){var and__5160__auto__ = special_sym;
if(cljs.core.truth_(and__5160__auto__)){
return new cljs.core.Keyword(null,"check-permissions","check-permissions",669054317).cljs$core$IFn$_invoke$arity$1(ctx);
} else {
return and__5160__auto__;
}
})())?sci.impl.resolve.check_permission_BANG_(ctx,f_STAR_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [special_sym,null], null)):null);
var f = (cljs.core.truth_(special_sym)?special_sym:(((f_STAR_ instanceof cljs.core.Symbol))?sci.impl.resolve.resolve_symbol.cljs$core$IFn$_invoke$arity$3(ctx,f_STAR_,true):f_STAR_
));
var f_meta = cljs.core.meta(f);
var eval_QMARK_ = (function (){var and__5160__auto__ = f_meta;
if(cljs.core.truth_(and__5160__auto__)){
return new cljs.core.Keyword("sci.impl","op","sci.impl/op",950953978).cljs$core$IFn$_invoke$arity$1(f_meta);
} else {
return and__5160__auto__;
}
})();
var fast_path = new cljs.core.Keyword("sci.impl","fast-path","sci.impl/fast-path",1273254676).cljs$core$IFn$_invoke$arity$1(f_meta);
var f__$1 = (function (){var or__5162__auto__ = fast_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return f;
}
})();
if(cljs.core.truth_((function (){var and__5160__auto__ = f_meta;
if(cljs.core.truth_(and__5160__auto__)){
return new cljs.core.Keyword("sci.impl.analyzer","static-access","sci.impl.analyzer/static-access",-79014000).cljs$core$IFn$_invoke$arity$1(f_meta);
} else {
return and__5160__auto__;
}
})())){
var vec__40595 = f__$1;
var class$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__40595,(0),null);
var method_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__40595,(1),null);
var last_path = cljs.core.last(method_path);
var ctor_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("",last_path);
var method_len = cljs.core.count(method_path);
var subpath = method_path.slice((0),(method_len - (1)));
var lookup_fn = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),method_len))?cljs.core.constantly([class$,last_path]):(function (){
return [sci.impl.interop.get_static_fields(class$,subpath),last_path];
}));
var vec__40598 = (function (){try{return lookup_fn();
}catch (e40601){var ___$1 = e40601;
return null;
}})();
var class$__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__40598,(0),null);
var method_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__40598,(1),null);
var children = sci.impl.analyzer.analyze_children(ctx,cljs.core.rest(expr));
var children__$1 = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(children);
if(cljs.core.truth_(class$__$1)){
if(ctor_QMARK_){
var ctor = class$__$1;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return sci.impl.interop.invoke_js_constructor_STAR_(ctx__$1,bindings,ctor,children__$1);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?(cljs.core.truth_(new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995).cljs$core$IFn$_invoke$arity$1(ctx))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"jsctor","jsctor",1354511287),ctor,cljs.core.vec(children__$1)], null):null):null));
} else {
if(sci.impl.types.eval_node_QMARK_(class$__$1)){
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var class$__$2 = sci.impl.types.eval(class$__$1,ctx__$1,bindings);
var method = (class$__$2[method_name]);
return sci.impl.interop.invoke_static_method(ctx__$1,bindings,class$__$2,method,children__$1);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
var method = (class$__$1[method_name]);
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,f_meta);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
try{return sci.impl.interop.invoke_static_method(ctx__$1,bindings,class$__$1,method,children__$1);
}catch (e40602){var e = e40602;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$3(ctx__$1,e,this$);
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?(cljs.core.truth_(new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995).cljs$core$IFn$_invoke$arity$1(ctx))?new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"jsstatic","jsstatic",-3360433),method,class$__$1,cljs.core.vec(children__$1),stack], null):null):null));
}
}
} else {
if(ctor_QMARK_){
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var arr = lookup_fn();
var ctor = (arr[(0)]);
return sci.impl.interop.invoke_js_constructor_STAR_(ctx__$1,bindings,ctor,children__$1);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var arr = lookup_fn();
var class$__$2 = (arr[(0)]);
var method_name__$1 = (arr[(1)]);
var method = (class$__$2[method_name__$1]);
return sci.impl.interop.invoke_static_method(ctx__$1,bindings,class$__$2,method,children__$1);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
}
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.not(eval_QMARK_);
if(and__5160__auto__){
var and__5160__auto____$1 = (f__$1 instanceof cljs.core.Symbol);
if(and__5160__auto____$1){
var or__5162__auto__ = special_sym;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.contains_QMARK_(sci.impl.utils.ana_macros,f__$1);
}
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())){
return sci.impl.analyzer.dispatch_special(ctx,expr,f__$1,top_level_QMARK_);
} else {
try{if(cljs.core.truth_(sci.impl.utils.macro_QMARK_(f__$1))){
var or__5162__auto__ = ((sci.impl.analyzer.binding_macro_QMARK_(f__$1))?sci.impl.analyzer.analyze_binding(ctx,expr):null);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var f__$2 = ((sci.impl.utils.var_QMARK_(f__$1))?cljs.core.deref(f__$1):f__$1);
var f__$3 = (function (){var or__5162__auto____$1 = f__$2.afn;
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return f__$2;
}
})();
var v = (function (){var _STAR_ctx_STAR__orig_val__40604 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__40605 = ctx;
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__40605);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$4(f__$3,expr,new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx),cljs.core.rest(expr));
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__40604);
}})();
var v__$1 = ((cljs.core.seq_QMARK_(v))?cljs.core.with_meta(v,cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([m,cljs.core.meta(v)], 0))):v);
var expanded = (cljs.core.truth_(new cljs.core.Keyword("sci.impl","macroexpanding","sci.impl/macroexpanding",2113471825).cljs$core$IFn$_invoke$arity$1(ctx))?v__$1:(cljs.core.truth_((function (){var and__5160__auto__ = top_level_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
return ((cljs.core.seq_QMARK_(v__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"do","do",1686842252,null),cljs.core.first(v__$1))));
} else {
return and__5160__auto__;
}
})())?sci.impl.types.__GT_EvalForm(v__$1):(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$3(ctx,v__$1,top_level_QMARK_) : sci.impl.analyzer.analyze.call(null,ctx,v__$1,top_level_QMARK_))
));
return expanded;
}
} else {
var rest_forms = cljs.core.rest(expr);
var temp__5823__auto__ = new cljs.core.Keyword("sci.impl","inlined","sci.impl/inlined",-478453593).cljs$core$IFn$_invoke$arity$1(f_meta);
if(cljs.core.truth_(temp__5823__auto__)){
var f__$2 = temp__5823__auto__;
var children = sci.impl.analyzer.analyze_children(ctx,rest_forms);
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,f_meta);
var node = sci.impl.analyzer.return_call(ctx,expr,f__$2,children,stack,null);
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),f__$2,children,stack], null));
} else {
return n__32249__auto__;
}
} else {
var temp__5823__auto____$1 = new cljs.core.Keyword("sci.impl","op","sci.impl/op",950953978).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(f__$1));
if(cljs.core.truth_(temp__5823__auto____$1)){
var op = temp__5823__auto____$1;
var G__40613 = op;
var G__40613__$1 = (((G__40613 instanceof cljs.core.Keyword))?G__40613.fqn:null);
switch (G__40613__$1) {
case "resolve-sym":
return sci.impl.analyzer.return_binding_call(ctx,expr,new cljs.core.Keyword("sci.impl","idx","sci.impl/idx",700902278).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(f__$1)),f__$1,sci.impl.analyzer.analyze_children(ctx,rest_forms),sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,f_meta));

break;
default:
var children = sci.impl.analyzer.analyze_children(ctx,rest_forms);
return sci.impl.analyzer.return_call(ctx,expr,f__$1,children,sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,f_meta),null);

}
} else {
var self_ref_QMARK_ = new cljs.core.Keyword(null,"self-ref?","self-ref?",412808630).cljs$core$IFn$_invoke$arity$1(ctx);
if(cljs.core.truth_((function (){var and__5160__auto__ = self_ref_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
return (self_ref_QMARK_.cljs$core$IFn$_invoke$arity$1 ? self_ref_QMARK_.cljs$core$IFn$_invoke$arity$1(f__$1) : self_ref_QMARK_.call(null,f__$1));
} else {
return and__5160__auto__;
}
})())){
var children = sci.impl.analyzer.analyze_children(ctx,rest_forms);
return sci.impl.analyzer.return_call(ctx,expr,f__$1,children,sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,f_meta),(function (___$1,bindings,___$2){
return cljs.core.deref(bindings.get(fsym));
}));
} else {
var children = sci.impl.analyzer.analyze_children(ctx,rest_forms);
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,f_meta);
var node = sci.impl.analyzer.return_call(ctx,expr,f__$1,children,stack,((sci.impl.utils.var_QMARK_(f__$1))?(function (___$1,___$2,v){
return cljs.core.deref(v);
}):null));
if(sci.impl.utils.var_QMARK_(f__$1)){
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-var","call-var",-1567210009),f__$1,children,stack], null));
} else {
return n__32249__auto__;
}
} else {
if(cljs.core.fn_QMARK_(f__$1)){
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),f__$1,children,stack], null));
} else {
return n__32249__auto__;
}
} else {
return node;

}
}
}
}
}
}
}catch (e40603){if((e40603 instanceof Error)){
var e = e40603;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$3(ctx,e,(function (){var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,f_meta);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return null;
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
})());
} else {
throw e40603;

}
}
}
}
} else {
if((f_STAR_ instanceof cljs.core.Keyword)){
var children = sci.impl.analyzer.analyze_children(ctx,cljs.core.rest(expr));
var ccount = cljs.core.count(children);
var G__40614 = ccount;
switch (G__40614) {
case (1):
var arg = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(0));
var n__32249__auto__ = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return f_STAR_.cljs$core$IFn$_invoke$arity$1(sci.impl.types.eval(arg,ctx__$1,bindings));
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),cljs.core.get,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [arg,f_STAR_], null),null], null));
} else {
return n__32249__auto__;
}

break;
case (2):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(1));
var n__32249__auto__ = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return f_STAR_.cljs$core$IFn$_invoke$arity$2(sci.impl.types.eval(arg0,ctx__$1,bindings),sci.impl.types.eval(arg1,ctx__$1,bindings));
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),cljs.core.get,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [arg0,f_STAR_,arg1], null),null], null));
} else {
return n__32249__auto__;
}

break;
default:
return sci.impl.analyzer.throw_error_with_location((""+"Wrong number of args ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ccount)+") passed to: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(f_STAR_)),expr);

}
} else {
var f = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,f_STAR_) : sci.impl.analyzer.analyze.call(null,ctx,f_STAR_));
var children = sci.impl.analyzer.analyze_children(ctx,cljs.core.rest(expr));
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,null);
var node = sci.impl.analyzer.return_call(ctx,expr,f,children,stack,((sci.impl.utils.var_QMARK_(f))?(function (ctx__$1,bindings,f__$1){
return sci.impl.types.eval(cljs.core.deref(f__$1),ctx__$1,bindings);
}):(function (ctx__$1,bindings,f__$1){
return sci.impl.types.eval(f__$1,ctx__$1,bindings);
})));
if(sci.impl.utils.var_QMARK_(f)){
return node;
} else {
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-node","call-node",512605698),f,children,stack], null));
} else {
return n__32249__auto__;
}
}

}
}
}catch (e40594){var e = e40594;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$3(ctx,e,sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return null;
}),sci.impl.utils.make_stack.cljs$core$IFn$_invoke$arity$1(m),(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null)));
}}finally {if(cljs.core.truth_(loc__38987__auto__)){
(sci.impl.utils._STAR_top_level_location_STAR_ = null);
} else {
}
}});
sci.impl.analyzer.map_fn = (function sci$impl$analyzer$map_fn(children_count){
if((children_count <= (16))){
return (function() { 
var G__40749__delegate = function (rest__40620_SHARP_){
return cljs.core.PersistentArrayMap.createWithCheck(cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(rest__40620_SHARP_));
};
var G__40749 = function (var_args){
var rest__40620_SHARP_ = null;
if (arguments.length > 0) {
var G__40750__i = 0, G__40750__a = new Array(arguments.length -  0);
while (G__40750__i < G__40750__a.length) {G__40750__a[G__40750__i] = arguments[G__40750__i + 0]; ++G__40750__i;}
  rest__40620_SHARP_ = new cljs.core.IndexedSeq(G__40750__a,0,null);
} 
return G__40749__delegate.call(this,rest__40620_SHARP_);};
G__40749.cljs$lang$maxFixedArity = 0;
G__40749.cljs$lang$applyTo = (function (arglist__40751){
var rest__40620_SHARP_ = cljs.core.seq(arglist__40751);
return G__40749__delegate(rest__40620_SHARP_);
});
G__40749.cljs$core$IFn$_invoke$arity$variadic = G__40749__delegate;
return G__40749;
})()
;
} else {
return (function() { 
var G__40752__delegate = function (rest__40622_SHARP_){
return cljs.core.PersistentHashMap.createWithCheck(cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(rest__40622_SHARP_));
};
var G__40752 = function (var_args){
var rest__40622_SHARP_ = null;
if (arguments.length > 0) {
var G__40753__i = 0, G__40753__a = new Array(arguments.length -  0);
while (G__40753__i < G__40753__a.length) {G__40753__a[G__40753__i] = arguments[G__40753__i + 0]; ++G__40753__i;}
  rest__40622_SHARP_ = new cljs.core.IndexedSeq(G__40753__a,0,null);
} 
return G__40752__delegate.call(this,rest__40622_SHARP_);};
G__40752.cljs$lang$maxFixedArity = 0;
G__40752.cljs$lang$applyTo = (function (arglist__40754){
var rest__40622_SHARP_ = cljs.core.seq(arglist__40754);
return G__40752__delegate(rest__40622_SHARP_);
});
G__40752.cljs$core$IFn$_invoke$arity$variadic = G__40752__delegate;
return G__40752;
})()
;
}
});
sci.impl.analyzer.return_map = (function sci$impl$analyzer$return_map(ctx,the_map,analyzed_children){
var mf = sci.impl.analyzer.map_fn(cljs.core.count(analyzed_children));
var node = sci.impl.analyzer.return_call(ctx,the_map,mf,analyzed_children,null,null);
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),mf,analyzed_children,null], null));
} else {
return n__32249__auto__;
}
});
sci.impl.analyzer.constant_node_QMARK_ = (function sci$impl$analyzer$constant_node_QMARK_(x){
return (!(sci.impl.types.eval_node_QMARK_(x)));
});
sci.impl.analyzer.analyze_map = (function sci$impl$analyzer$analyze_map(ctx,expr,m){
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var children = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.cat,expr);
var analyzed_children = sci.impl.analyzer.analyze_children(ctx__$1,children);
var const_QMARK_ = cljs.core.every_QMARK_(sci.impl.analyzer.constant_node_QMARK_,analyzed_children);
var same_QMARK_ = ((const_QMARK_)?cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(children,analyzed_children):null);
var const_val = ((const_QMARK_)?(cljs.core.truth_(same_QMARK_)?expr:(function (){var mf = sci.impl.analyzer.map_fn(cljs.core.count(analyzed_children));
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(mf,analyzed_children);
})()):null);
var analyzed_map = ((const_QMARK_)?sci.impl.types.__GT_constant(const_val):sci.impl.analyzer.return_map(ctx__$1,expr,analyzed_children));
var analyzed_meta = (cljs.core.truth_(m)?(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$1,m) : sci.impl.analyzer.analyze.call(null,ctx__$1,m)):null);
var ret = (cljs.core.truth_(analyzed_meta)?sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
var coll = sci.impl.types.eval(analyzed_map,ctx__$2,bindings);
var md = sci.impl.types.eval(analyzed_meta,ctx__$2,bindings);
return cljs.core.with_meta(coll,md);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null)):analyzed_map);
return ret;
});
/**
 * Returns analyzed vector or set
 */
sci.impl.analyzer.analyze_vec_or_set = (function sci$impl$analyzer$analyze_vec_or_set(ctx,f1,f2,expr,m){
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var analyzed_meta = (cljs.core.truth_(m)?(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$1,m) : sci.impl.analyzer.analyze.call(null,ctx__$1,m)):null);
var analyzed_children = sci.impl.analyzer.analyze_children(ctx__$1,expr);
var const_QMARK_ = cljs.core.every_QMARK_(sci.impl.analyzer.constant_node_QMARK_,analyzed_children);
var set_expr_QMARK_ = cljs.core.set_QMARK_(expr);
var same_QMARK_ = ((const_QMARK_) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(((set_expr_QMARK_)?(function (){var or__5162__auto__ = cljs.core.seq(expr);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})():expr),analyzed_children)));
var const_val = ((const_QMARK_)?((same_QMARK_)?((cljs.core.empty_QMARK_(expr))?((set_expr_QMARK_)?cljs.core.PersistentHashSet.EMPTY:cljs.core.PersistentVector.EMPTY):expr):(f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(analyzed_children) : f1.call(null,analyzed_children))):null);
var analyzed_coll = ((const_QMARK_)?sci.impl.types.__GT_constant(const_val):(function (){var node = sci.impl.analyzer.return_call(ctx__$1,expr,f2,analyzed_children,null,null);
var n__32249__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32249__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),f2,analyzed_children,null], null));
} else {
return n__32249__auto__;
}
})());
var ret = (cljs.core.truth_(analyzed_meta)?sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
var coll = sci.impl.types.eval(analyzed_coll,ctx__$2,bindings);
var md = sci.impl.types.eval(analyzed_meta,ctx__$2,bindings);
return cljs.core.with_meta(coll,md);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null)):analyzed_coll);
return ret;
});
sci.impl.analyzer.analyze_js_obj = (function sci$impl$analyzer$analyze_js_obj(ctx,js_val){
var v = js_val.val;
if(cljs.core.map_QMARK_(v)){
var ks = cljs.core.keys(v);
var ks__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.name,ks);
var vs = cljs.core.vals(v);
var vs__$1 = sci.impl.analyzer.analyze_children(ctx,vs);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.js_obj,cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(ks__$1,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__40634_SHARP_){
return sci.impl.types.eval(p1__40634_SHARP_,ctx__$1,bindings);
}),vs__$1)));
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
var vs = sci.impl.analyzer.analyze_children(ctx,v);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var arr = [];
cljs.core.run_BANG_((function (p1__40635_SHARP_){
return arr.push(sci.impl.types.eval(p1__40635_SHARP_,ctx__$1,bindings));
}),vs);

return arr;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
});
sci.impl.analyzer.analyze = (function sci$impl$analyzer$analyze(var_args){
var G__40646 = arguments.length;
switch (G__40646) {
case 2:
return sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 = (function (ctx,expr){
return sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$3(ctx,expr,false);
}));

(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$3 = (function (ctx,expr,top_level_QMARK_){
var m = cljs.core.meta(expr);
if(sci.impl.utils.constant_QMARK_(expr)){
return sci.impl.types.__GT_constant(expr);
} else {
if((expr instanceof cljs.core.Symbol)){
var v = sci.impl.resolve.resolve_symbol.cljs$core$IFn$_invoke$arity$4(ctx,expr,false,m);
var mv = cljs.core.meta(v);
if(sci.impl.utils.constant_QMARK_(v)){
return sci.impl.types.__GT_constant(v);
} else {
if(sci.impl.utils.var_QMARK_(v)){
if(cljs.core.truth_(new cljs.core.Keyword(null,"const","const",1709929842).cljs$core$IFn$_invoke$arity$1(mv))){
return cljs.core.deref(v);
} else {
if(cljs.core.truth_(sci.impl.vars.isMacro(v))){
throw (new Error((""+"Can't take value of a macro: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)+"")));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return cljs.core._deref(v);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"vderef","vderef",1052920660),v], null):null));
}
}
} else {
return v;

}
}
} else {
if(cljs.core.record_QMARK_(expr)){
return expr;
} else {
if(cljs.core.map_QMARK_(expr)){
return sci.impl.analyzer.analyze_map(ctx,expr,m);
} else {
if((expr instanceof cljs.tagged_literals.JSValue)){
return sci.impl.analyzer.analyze_js_obj(ctx,expr);
} else {
if(cljs.core.vector_QMARK_(expr)){
return sci.impl.analyzer.analyze_vec_or_set(ctx,cljs.core.identity,cljs.core.vector,expr,m);
} else {
if(cljs.core.set_QMARK_(expr)){
return sci.impl.analyzer.analyze_vec_or_set(ctx,cljs.core.set,(function() { 
var G__40756__delegate = function (rest__40644_SHARP_){
return cljs.core.PersistentHashSet.createWithCheck(cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(rest__40644_SHARP_));
};
var G__40756 = function (var_args){
var rest__40644_SHARP_ = null;
if (arguments.length > 0) {
var G__40757__i = 0, G__40757__a = new Array(arguments.length -  0);
while (G__40757__i < G__40757__a.length) {G__40757__a[G__40757__i] = arguments[G__40757__i + 0]; ++G__40757__i;}
  rest__40644_SHARP_ = new cljs.core.IndexedSeq(G__40757__a,0,null);
} 
return G__40756__delegate.call(this,rest__40644_SHARP_);};
G__40756.cljs$lang$maxFixedArity = 0;
G__40756.cljs$lang$applyTo = (function (arglist__40758){
var rest__40644_SHARP_ = cljs.core.seq(arglist__40758);
return G__40756__delegate(rest__40644_SHARP_);
});
G__40756.cljs$core$IFn$_invoke$arity$variadic = G__40756__delegate;
return G__40756;
})()
,expr,m);
} else {
if(cljs.core.seq_QMARK_(expr)){
if(cljs.core.seq(expr)){
return sci.impl.analyzer.analyze_call(ctx,expr,m,top_level_QMARK_);
} else {
return expr;
}
} else {
return expr;

}
}
}
}
}
}
}
}
}));

(sci.impl.analyzer.analyze.cljs$lang$maxFixedArity = 3);

cljs.core.vreset_BANG_(sci.impl.utils.analyze,sci.impl.analyzer.analyze);

//# sourceMappingURL=sci.impl.analyzer.js.map
