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
var G__39168 = arguments.length;
switch (G__39168) {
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
var G__40512 = nxt;
var G__40513 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(analyzed,(function (){var G__39183 = non_tail_ctx;
var G__39184 = cljs.core.first(children__$1);
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39183,G__39184) : sci.impl.analyzer.analyze.call(null,G__39183,G__39184));
})());
children__$1 = G__40512;
analyzed = G__40513;
continue;
} else {
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(analyzed,(function (){var G__39189 = ctx;
var G__39190 = cljs.core.first(children__$1);
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39189,G__39190) : sci.impl.analyzer.analyze.call(null,G__39189,G__39190));
})());
}
break;
}
});
sci.impl.analyzer.return_do = (function sci$impl$analyzer$return_do(ctx,expr,children){
var child_count = cljs.core.count(children);
if((child_count > (5))){
var node1 = (function (){var G__39192 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var G__39193 = expr;
var G__39194 = cljs.core.take.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_do.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_do.cljs$core$IFn$_invoke$arity$3(G__39192,G__39193,G__39194) : sci.impl.analyzer.return_do.call(null,G__39192,G__39193,G__39194));
})();
var node2 = (function (){var G__39195 = ctx;
var G__39196 = expr;
var G__39197 = cljs.core.drop.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_do.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_do.cljs$core$IFn$_invoke$arity$3(G__39195,G__39196,G__39197) : sci.impl.analyzer.return_do.call(null,G__39195,G__39196,G__39197));
})();
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
sci.impl.types.eval(node1,ctx__$1,bindings);

return sci.impl.types.eval(node2,ctx__$1,bindings);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"do","do",46310725),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node1,node2], null)], null));
} else {
return n__32207__auto__;
}
} else {
var analyzed_children = sci.impl.analyzer.analyze_children_tail(ctx,children);
var node = (function (){var G__39200 = child_count;
switch (G__39200) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39200))));

}
})();
if((child_count > (1))){
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"do","do",46310725),analyzed_children], null));
} else {
return n__32207__auto__;
}
} else {
return node;
}
}
});
sci.impl.analyzer.return_or = (function sci$impl$analyzer$return_or(ctx,expr,children){
var child_count_SHARP_ = cljs.core.count(children);
if((child_count_SHARP_ > (5))){
var a0_SHARP_ = (function (){var G__39220 = ctx;
var G__39221 = expr;
var G__39222 = cljs.core.take.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_or.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_or.cljs$core$IFn$_invoke$arity$3(G__39220,G__39221,G__39222) : sci.impl.analyzer.return_or.call(null,G__39220,G__39221,G__39222));
})();
var a1_SHARP_ = (function (){var G__39223 = ctx;
var G__39224 = expr;
var G__39225 = cljs.core.drop.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_or.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_or.cljs$core$IFn$_invoke$arity$3(G__39223,G__39224,G__39225) : sci.impl.analyzer.return_or.call(null,G__39223,G__39224,G__39225));
})();
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var or__5162__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"or","or",235744169),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [a0_SHARP_,a1_SHARP_], null)], null));
} else {
return n__32207__auto__;
}
} else {
var children__$1 = sci.impl.analyzer.analyze_children_tail(ctx,children);
var node = (function (){var G__39232 = child_count_SHARP_;
switch (G__39232) {
case (0):
return null;

break;
case (1):
var G__39236 = ctx;
var G__39237 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39236,G__39237) : sci.impl.analyzer.analyze.call(null,G__39236,G__39237));

break;
case (2):
var a0_SHARP_ = (function (){var G__39238 = ctx;
var G__39239 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39238,G__39239) : sci.impl.analyzer.analyze.call(null,G__39238,G__39239));
})();
var a1_SHARP_ = (function (){var G__39240 = ctx;
var G__39241 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39240,G__39241) : sci.impl.analyzer.analyze.call(null,G__39240,G__39241));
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
var a0_SHARP_ = (function (){var G__39243 = ctx;
var G__39244 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39243,G__39244) : sci.impl.analyzer.analyze.call(null,G__39243,G__39244));
})();
var a1_SHARP_ = (function (){var G__39245 = ctx;
var G__39247 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39245,G__39247) : sci.impl.analyzer.analyze.call(null,G__39245,G__39247));
})();
var a2_SHARP_ = (function (){var G__39250 = ctx;
var G__39251 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39250,G__39251) : sci.impl.analyzer.analyze.call(null,G__39250,G__39251));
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
var a0_SHARP_ = (function (){var G__39253 = ctx;
var G__39254 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39253,G__39254) : sci.impl.analyzer.analyze.call(null,G__39253,G__39254));
})();
var a1_SHARP_ = (function (){var G__39262 = ctx;
var G__39263 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39262,G__39263) : sci.impl.analyzer.analyze.call(null,G__39262,G__39263));
})();
var a2_SHARP_ = (function (){var G__39264 = ctx;
var G__39265 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39264,G__39265) : sci.impl.analyzer.analyze.call(null,G__39264,G__39265));
})();
var a3_SHARP_ = (function (){var G__39266 = ctx;
var G__39267 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39266,G__39267) : sci.impl.analyzer.analyze.call(null,G__39266,G__39267));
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
var a0_SHARP_ = (function (){var G__39268 = ctx;
var G__39269 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39268,G__39269) : sci.impl.analyzer.analyze.call(null,G__39268,G__39269));
})();
var a1_SHARP_ = (function (){var G__39270 = ctx;
var G__39271 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39270,G__39271) : sci.impl.analyzer.analyze.call(null,G__39270,G__39271));
})();
var a2_SHARP_ = (function (){var G__39272 = ctx;
var G__39273 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39272,G__39273) : sci.impl.analyzer.analyze.call(null,G__39272,G__39273));
})();
var a3_SHARP_ = (function (){var G__39274 = ctx;
var G__39275 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39274,G__39275) : sci.impl.analyzer.analyze.call(null,G__39274,G__39275));
})();
var a4_SHARP_ = (function (){var G__39276 = ctx;
var G__39277 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(4));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39276,G__39277) : sci.impl.analyzer.analyze.call(null,G__39276,G__39277));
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39232))));

}
})();
if((child_count_SHARP_ > (1))){
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"or","or",235744169),children__$1], null));
} else {
return n__32207__auto__;
}
} else {
return node;
}
}
});
sci.impl.analyzer.return_and = (function sci$impl$analyzer$return_and(ctx,expr,children){
var child_count_SHARP_ = cljs.core.count(children);
if((child_count_SHARP_ > (5))){
var a0_SHARP_ = (function (){var G__39279 = ctx;
var G__39280 = expr;
var G__39281 = cljs.core.take.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_and.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_and.cljs$core$IFn$_invoke$arity$3(G__39279,G__39280,G__39281) : sci.impl.analyzer.return_and.call(null,G__39279,G__39280,G__39281));
})();
var a1_SHARP_ = (function (){var G__39282 = ctx;
var G__39283 = expr;
var G__39284 = cljs.core.drop.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_and.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_and.cljs$core$IFn$_invoke$arity$3(G__39282,G__39283,G__39284) : sci.impl.analyzer.return_and.call(null,G__39282,G__39283,G__39284));
})();
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var and__5160__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto__)){
return sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
} else {
return and__5160__auto__;
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"and","and",-971899817),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [a0_SHARP_,a1_SHARP_], null)], null));
} else {
return n__32207__auto__;
}
} else {
var children__$1 = sci.impl.analyzer.analyze_children_tail(ctx,children);
var node = (function (){var G__39292 = child_count_SHARP_;
switch (G__39292) {
case (0):
return true;

break;
case (1):
var G__39293 = ctx;
var G__39294 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39293,G__39294) : sci.impl.analyzer.analyze.call(null,G__39293,G__39294));

break;
case (2):
var a0_SHARP_ = (function (){var G__39295 = ctx;
var G__39296 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39295,G__39296) : sci.impl.analyzer.analyze.call(null,G__39295,G__39296));
})();
var a1_SHARP_ = (function (){var G__39297 = ctx;
var G__39298 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39297,G__39298) : sci.impl.analyzer.analyze.call(null,G__39297,G__39298));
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
var a0_SHARP_ = (function (){var G__39299 = ctx;
var G__39300 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39299,G__39300) : sci.impl.analyzer.analyze.call(null,G__39299,G__39300));
})();
var a1_SHARP_ = (function (){var G__39301 = ctx;
var G__39302 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39301,G__39302) : sci.impl.analyzer.analyze.call(null,G__39301,G__39302));
})();
var a2_SHARP_ = (function (){var G__39303 = ctx;
var G__39304 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39303,G__39304) : sci.impl.analyzer.analyze.call(null,G__39303,G__39304));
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
var a0_SHARP_ = (function (){var G__39305 = ctx;
var G__39306 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39305,G__39306) : sci.impl.analyzer.analyze.call(null,G__39305,G__39306));
})();
var a1_SHARP_ = (function (){var G__39307 = ctx;
var G__39308 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39307,G__39308) : sci.impl.analyzer.analyze.call(null,G__39307,G__39308));
})();
var a2_SHARP_ = (function (){var G__39309 = ctx;
var G__39310 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39309,G__39310) : sci.impl.analyzer.analyze.call(null,G__39309,G__39310));
})();
var a3_SHARP_ = (function (){var G__39311 = ctx;
var G__39312 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39311,G__39312) : sci.impl.analyzer.analyze.call(null,G__39311,G__39312));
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
var a0_SHARP_ = (function (){var G__39314 = ctx;
var G__39315 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39314,G__39315) : sci.impl.analyzer.analyze.call(null,G__39314,G__39315));
})();
var a1_SHARP_ = (function (){var G__39316 = ctx;
var G__39317 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39316,G__39317) : sci.impl.analyzer.analyze.call(null,G__39316,G__39317));
})();
var a2_SHARP_ = (function (){var G__39318 = ctx;
var G__39319 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39318,G__39319) : sci.impl.analyzer.analyze.call(null,G__39318,G__39319));
})();
var a3_SHARP_ = (function (){var G__39321 = ctx;
var G__39322 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39321,G__39322) : sci.impl.analyzer.analyze.call(null,G__39321,G__39322));
})();
var a4_SHARP_ = (function (){var G__39323 = ctx;
var G__39324 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(4));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39323,G__39324) : sci.impl.analyzer.analyze.call(null,G__39323,G__39324));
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39292))));

}
})();
if((child_count_SHARP_ > (1))){
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"and","and",-971899817),children__$1], null));
} else {
return n__32207__auto__;
}
} else {
return node;
}
}
});
sci.impl.analyzer.return_recur = (function sci$impl$analyzer$return_recur(ctx,expr,analyzed_children){
if(cljs.core.truth_(sci.impl.analyzer.recur_target_QMARK_(ctx))){
} else {
sci.impl.analyzer.throw_error_with_location((function (){var G__39336 = new cljs.core.Keyword(null,"no-recur-reason","no-recur-reason",-1993064353).cljs$core$IFn$_invoke$arity$1(ctx);
var G__39336__$1 = (((G__39336 instanceof cljs.core.Keyword))?G__39336.fqn:null);
switch (G__39336__$1) {
case "try":
return "Cannot recur across try";

break;
default:
return "Can only recur from tail position";

}
})(),expr);
}

var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(ctx);
var expected_count39332 = cljs.core.count(params);
var arg_count39333 = cljs.core.count(analyzed_children);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(expected_count39332,arg_count39333)){
} else {
sci.impl.analyzer.throw_error_with_location((""+"Mismatched argument count to recur, expected: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(expected_count39332)+" args, got: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arg_count39333)),expr);
}

var G__39337 = arg_count39333;
switch (G__39337) {
case (0):
var recur__37703__auto__ = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return recur__37703__auto__;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (1):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var recur39331 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
(bindings[(0)] = eval_0);

return recur39331;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (2):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var recur39331 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

return recur39331;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (3):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var recur39331 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

return recur39331;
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
var recur39331 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

return recur39331;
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
var recur39331 = sci.impl.utils.recur;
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

return recur39331;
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
var recur39331 = sci.impl.utils.recur;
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

return recur39331;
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
var recur39331 = sci.impl.utils.recur;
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

return recur39331;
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
var recur39331 = sci.impl.utils.recur;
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

return recur39331;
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
var recur39331 = sci.impl.utils.recur;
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

return recur39331;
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
var recur39331 = sci.impl.utils.recur;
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

return recur39331;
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
var recur39331 = sci.impl.utils.recur;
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

return recur39331;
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
var recur39331 = sci.impl.utils.recur;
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

return recur39331;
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
var recur39331 = sci.impl.utils.recur;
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

return recur39331;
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
var recur39331 = sci.impl.utils.recur;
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

return recur39331;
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
var recur39331 = sci.impl.utils.recur;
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

return recur39331;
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
var recur39331 = sci.impl.utils.recur;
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

return recur39331;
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
var recur39331 = sci.impl.utils.recur;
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

return recur39331;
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
var recur39331 = sci.impl.utils.recur;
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

return recur39331;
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
var recur39331 = sci.impl.utils.recur;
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

return recur39331;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
default:
var recur__37704__auto__ = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var evaled__37705__auto__ = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (a__37706__auto__){
return sci.impl.types.eval(a__37706__auto__,ctx__$1,bindings);
}),analyzed_children);
var n__5762__auto___40575 = arg_count39333;
var i__37707__auto___40576 = (0);
while(true){
if((i__37707__auto___40576 < n__5762__auto___40575)){
(bindings[(i__37707__auto___40576 | 0)] = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(evaled__37705__auto__,i__37707__auto___40576));

var G__40577 = (i__37707__auto___40576 + (1));
i__37707__auto___40576 = G__40577;
continue;
} else {
}
break;
}

return recur__37704__auto__;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

}
});
sci.impl.analyzer.analyze_children = (function sci$impl$analyzer$analyze_children(ctx,children){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__39344_SHARP_){
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,p1__39344_SHARP_) : sci.impl.analyzer.analyze.call(null,ctx,p1__39344_SHARP_));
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

(sci.impl.analyzer.FnBody.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5471__auto__,k39347,else__5472__auto__){
var self__ = this;
var this__5471__auto____$1 = this;
var G__39351 = k39347;
var G__39351__$1 = (((G__39351 instanceof cljs.core.Keyword))?G__39351.fqn:null);
switch (G__39351__$1) {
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
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k39347,else__5472__auto__);

}
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5489__auto__,f__5490__auto__,init__5491__auto__){
var self__ = this;
var this__5489__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5492__auto__,p__39352){
var vec__39353 = p__39352;
var k__5493__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39353,(0),null);
var v__5494__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39353,(1),null);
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

(sci.impl.analyzer.FnBody.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__39346){
var self__ = this;
var G__39346__$1 = this;
return (new cljs.core.RecordIter((0),G__39346__$1,6,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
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

(sci.impl.analyzer.FnBody.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this39348,other39349){
var self__ = this;
var this39348__$1 = this;
return (((!((other39349 == null)))) && ((((this39348__$1.constructor === other39349.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this39348__$1.params,other39349.params)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this39348__$1.body,other39349.body)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this39348__$1.fixed_arity,other39349.fixed_arity)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this39348__$1.var_arg_name,other39349.var_arg_name)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this39348__$1.self_ref_idx,other39349.self_ref_idx)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this39348__$1.iden__GT_invoke_idx,other39349.iden__GT_invoke_idx)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this39348__$1.__extmap,other39349.__extmap)))))))))))))))));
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

(sci.impl.analyzer.FnBody.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5476__auto__,k39347){
var self__ = this;
var this__5476__auto____$1 = this;
var G__39364 = k39347;
var G__39364__$1 = (((G__39364 instanceof cljs.core.Keyword))?G__39364.fqn:null);
switch (G__39364__$1) {
case "params":
case "body":
case "fixed-arity":
case "var-arg-name":
case "self-ref-idx":
case "iden->invoke-idx":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k39347);

}
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5477__auto__,k__5478__auto__,G__39346){
var self__ = this;
var this__5477__auto____$1 = this;
var pred__39365 = cljs.core.keyword_identical_QMARK_;
var expr__39366 = k__5478__auto__;
if(cljs.core.truth_((pred__39365.cljs$core$IFn$_invoke$arity$2 ? pred__39365.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),expr__39366) : pred__39365.call(null,new cljs.core.Keyword(null,"params","params",710516235),expr__39366)))){
return (new sci.impl.analyzer.FnBody(G__39346,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__39365.cljs$core$IFn$_invoke$arity$2 ? pred__39365.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"body","body",-2049205669),expr__39366) : pred__39365.call(null,new cljs.core.Keyword(null,"body","body",-2049205669),expr__39366)))){
return (new sci.impl.analyzer.FnBody(self__.params,G__39346,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__39365.cljs$core$IFn$_invoke$arity$2 ? pred__39365.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),expr__39366) : pred__39365.call(null,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),expr__39366)))){
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,G__39346,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__39365.cljs$core$IFn$_invoke$arity$2 ? pred__39365.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),expr__39366) : pred__39365.call(null,new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),expr__39366)))){
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,G__39346,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__39365.cljs$core$IFn$_invoke$arity$2 ? pred__39365.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),expr__39366) : pred__39365.call(null,new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),expr__39366)))){
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,G__39346,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__39365.cljs$core$IFn$_invoke$arity$2 ? pred__39365.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),expr__39366) : pred__39365.call(null,new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),expr__39366)))){
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,G__39346,self__.__meta,self__.__extmap,null));
} else {
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5478__auto__,G__39346),null));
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

(sci.impl.analyzer.FnBody.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5468__auto__,G__39346){
var self__ = this;
var this__5468__auto____$1 = this;
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,G__39346,self__.__extmap,self__.__hash));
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
sci.impl.analyzer.map__GT_FnBody = (function sci$impl$analyzer$map__GT_FnBody(G__39350){
var extmap__5511__auto__ = (function (){var G__39375 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__39350,new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026)], 0));
if(cljs.core.record_QMARK_(G__39350)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__39375);
} else {
return G__39375;
}
})();
return (new sci.impl.analyzer.FnBody(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(G__39350),new cljs.core.Keyword(null,"body","body",-2049205669).cljs$core$IFn$_invoke$arity$1(G__39350),new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869).cljs$core$IFn$_invoke$arity$1(G__39350),new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887).cljs$core$IFn$_invoke$arity$1(G__39350),new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812).cljs$core$IFn$_invoke$arity$1(G__39350),new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026).cljs$core$IFn$_invoke$arity$1(G__39350),null,cljs.core.not_empty(extmap__5511__auto__),null));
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
var G__40602 = (i + (1));
var G__40603 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(bindings__$1,param_name),param_name,iden);
var G__40604 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(iden__GT_invoke_idx,iden,i);
i = G__40602;
bindings__$1 = G__40603;
iden__GT_invoke_idx = G__40604;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bindings__$1,iden__GT_invoke_idx], null);
}
break;
}
});
sci.impl.analyzer.expand_fn_args_PLUS_body = (function sci$impl$analyzer$expand_fn_args_PLUS_body(p__39386,p__39387,_macro_QMARK_,fn_name,fn_id,async_QMARK_){
var map__39388 = p__39386;
var map__39388__$1 = cljs.core.__destructure_map(map__39388);
var ctx = map__39388__$1;
var fn_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39388__$1,new cljs.core.Keyword(null,"fn-expr","fn-expr",-933027985));
var vec__39389 = p__39387;
var seq__39390 = cljs.core.seq(vec__39389);
var first__39391 = cljs.core.first(seq__39390);
var seq__39390__$1 = cljs.core.next(seq__39390);
var binding_vector = first__39391;
var body_exprs = seq__39390__$1;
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
var G__40610 = (i + (1));
i = G__40610;
continue;
} else {
return i;
}
break;
}
})();
var var_arg_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(binding_vector,(fixed_arity + (1)));
var fixed_args = cljs.core.subvec.cljs$core$IFn$_invoke$arity$3(binding_vector,(0),fixed_arity);
var param_names = (function (){var G__39395 = fixed_args;
if(cljs.core.truth_(var_arg_name)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__39395,var_arg_name);
} else {
return G__39395;
}
})();
var ctx__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"params","params",710516235),param_names);
var vec__39392 = sci.impl.analyzer.bind_params(new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx__$1),param_names);
var bindings = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39392,(0),null);
var iden__GT_invoke_idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39392,(1),null);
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
var G__39396 = sci.impl.analyzer.__GT_FnBody(binding_vector,body,fixed_arity,var_arg_name,self_ref_idx,iden__GT_invoke_idx__$1);
var G__39396__$1 = (cljs.core.truth_(var_arg_name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__39396,new cljs.core.Keyword(null,"vararg-idx","vararg-idx",-590991228),cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx__$1,cljs.core.get.cljs$core$IFn$_invoke$arity$2(bindings,var_arg_name))):G__39396);
if(cljs.core.truth_(cljs.core.deref(this_as_vol))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__39396__$1,new cljs.core.Keyword(null,"this-as-idx","this-as-idx",-303187115),cljs.core.deref(this_as_vol));
} else {
return G__39396__$1;
}
});
sci.impl.analyzer.analyzed_fn_meta = (function sci$impl$analyzer$analyzed_fn_meta(ctx,m){
var meta_needs_eval_QMARK_ = (cljs.core.count(m) > (2));
var m__$1 = ((meta_needs_eval_QMARK_)?cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$4((function (){var G__39399 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"meta","meta",1499536964),true);
var G__39400 = m;
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39399,G__39400) : sci.impl.analyzer.analyze.call(null,G__39399,G__39400));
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
var f__$2 = (cljs.core.truth_(macro_QMARK_)?cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$2(f__$1,(function (p1__39402_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__39402_SHARP_,new cljs.core.Keyword("sci","macro","sci/macro",-868536151),macro_QMARK_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword("sci.impl","inner-fn","sci.impl/inner-fn",1663302998),f__$1], 0));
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
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"mkfn","mkfn",1271003421),(function (ctx,enclosed_array){
var f = (maker.cljs$core$IFn$_invoke$arity$2 ? maker.cljs$core$IFn$_invoke$arity$2(ctx,enclosed_array) : maker.call(null,ctx,enclosed_array));
if(cljs.core.truth_(self_ref_QMARK_)){
(enclosed_array[self_ref_in_enclosed_idx] = f);
} else {
}

return f;
}),capture_pairs,enclosed_array_cnt], null));
} else {
return n__32207__auto__;
}
}
});
sci.impl.analyzer.analyze_fn_STAR_ = (function sci$impl$analyzer$analyze_fn_STAR_(ctx,p__39455){
var vec__39456 = p__39455;
var seq__39457 = cljs.core.seq(vec__39456);
var first__39458 = cljs.core.first(seq__39457);
var seq__39457__$1 = cljs.core.next(seq__39457);
var fn_sym = first__39458;
var first__39458__$1 = cljs.core.first(seq__39457__$1);
var seq__39457__$2 = cljs.core.next(seq__39457__$1);
var name_QMARK_ = first__39458__$1;
var body = seq__39457__$2;
var fn_expr = vec__39456;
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
var analyzed_bodies = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__39471,body__$2){
var map__39472 = p__39471;
var map__39472__$1 = cljs.core.__destructure_map(map__39472);
var acc = map__39472__$1;
var max_fixed = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39472__$1,new cljs.core.Keyword(null,"max-fixed","max-fixed",166770124));
var min_varargs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39472__$1,new cljs.core.Keyword(null,"min-varargs","min-varargs",1999010596));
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
var vec__39459 = (((function (){var or__5162__auto__ = self_ref_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.seq(closed_over_iden__GT_binding_idx);
}
})())?(function (){var enclosed_array_cnt = (function (){var G__39489 = closed_over_cnt;
if(cljs.core.truth_(fn_name__$1)){
return (G__39489 + (1));
} else {
return G__39489;
}
})();
var binding__GT_enclosed = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (iden){
var temp__5825__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx,iden);
if(cljs.core.truth_(temp__5825__auto__)){
var binding_idx = temp__5825__auto__;
var enclosed_idx = cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_enclosed_idx__$1,iden);
var G__39491 = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1((2));
(G__39491[(0)] = binding_idx);

(G__39491[(1)] = enclosed_idx);

return G__39491;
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
var G__40619 = (idx + (1));
var G__40620 = (function (){var idxs = (binding__GT_enclosed[idx]);
var binding_idx = (idxs[(0)]);
var binding_val = (bindings__$1[binding_idx]);
var enclosed_idx = (idxs[(1)]);
(ret[enclosed_idx] = binding_val);

return ret;
})();
idx = G__40619;
ret = G__40620;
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
var bindings_fn = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39459,(0),null);
var enclosed_array_cnt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39459,(1),null);
var capture_pairs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39459,(2),null);
var bodies__$1 = new cljs.core.Keyword(null,"bodies","bodies",-1295887172).cljs$core$IFn$_invoke$arity$1(analyzed_bodies);
var bodies__$2 = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (body__$2){
var iden__GT_invocation_idx = new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026).cljs$core$IFn$_invoke$arity$1(body__$2);
var invocation_self_idx = new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812).cljs$core$IFn$_invoke$arity$1(body__$2);
var enclosed__GT_invocation = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (iden){
var temp__5825__auto__ = (iden__GT_invocation_idx.cljs$core$IFn$_invoke$arity$1 ? iden__GT_invocation_idx.cljs$core$IFn$_invoke$arity$1(iden) : iden__GT_invocation_idx.call(null,iden));
if(cljs.core.truth_(temp__5825__auto__)){
var invocation_idx = temp__5825__auto__;
var G__39507 = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1((2));
(G__39507[(0)] = (iden__GT_enclosed_idx__$1.cljs$core$IFn$_invoke$arity$1 ? iden__GT_enclosed_idx__$1.cljs$core$IFn$_invoke$arity$1(iden) : iden__GT_enclosed_idx__$1.call(null,iden)));

(G__39507[(1)] = invocation_idx);

return G__39507;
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
var G__40621 = (idx + (1));
var G__40622 = (function (){var idxs = (enclosed__GT_invocation[idx]);
var enclosed_idx = (idxs[(0)]);
var enclosed_val = (enclosed_array[enclosed_idx]);
var invoc_idx = (idxs[(1)]);
(ret[invoc_idx] = enclosed_val);

return ret;
})();
idx = G__40621;
ret = G__40622;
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
var self_ref_in_enclosed_idx = (function (){var G__39530 = enclosed_array_cnt;
if((G__39530 == null)){
return null;
} else {
return (G__39530 - (1));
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
var f__$2 = (cljs.core.truth_(macro_QMARK_)?cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$2(f__$1,(function (p1__39454_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__39454_SHARP_,new cljs.core.Keyword("sci","macro","sci/macro",-868536151),macro_QMARK_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword("sci.impl","inner-fn","sci.impl/inner-fn",1663302998),f__$1], 0));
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
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"mkfn","mkfn",1271003421),(function (ctx__$5,enclosed_array){
var f = mk(ctx__$5,enclosed_array);
if(cljs.core.truth_(self_ref_QMARK_)){
(enclosed_array[self_ref_in_enclosed_idx] = f);
} else {
}

return f;
}),capture_pairs,enclosed_array_cnt], null));
} else {
return n__32207__auto__;
}
}
})());
var tag = new cljs.core.Keyword(null,"tag","tag",-1290361223).cljs$core$IFn$_invoke$arity$1(fn_expr_m__$1);
var arglists = (cljs.core.truth_(defn_name)?new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(analyzed_bodies):null);
var G__39546 = ret_node;
if(cljs.core.truth_((function (){var or__5162__auto__ = tag;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return arglists;
}
})())){
return cljs.core.with_meta(G__39546,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"arglists","arglists",1661989754),arglists,new cljs.core.Keyword(null,"tag","tag",-1290361223),tag], null));
} else {
return G__39546;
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
var G__39566 = ctx;
var G__39567 = expr;
var G__39568 = cljs.core.take.cljs$core$IFn$_invoke$arity$2((10),destructured_let_bindings);
var G__39569 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.with_meta(cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$3(new cljs.core.Symbol(null,"let*","let*",1920721458,null),cljs.core.vec(cljs.core.drop.cljs$core$IFn$_invoke$arity$2((10),destructured_let_bindings)),exprs),cljs.core.meta(expr))], null);
return (sci.impl.analyzer.analyze_let_STAR_.cljs$core$IFn$_invoke$arity$4 ? sci.impl.analyzer.analyze_let_STAR_.cljs$core$IFn$_invoke$arity$4(G__39566,G__39567,G__39568,G__39569) : sci.impl.analyzer.analyze_let_STAR_.call(null,G__39566,G__39567,G__39568,G__39569));
} else {
var rt = sci.impl.analyzer.recur_target(ctx);
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var stack = sci.impl.utils.make_stack.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),true);
var vec__39584 = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__39587,p__39588){
var vec__39589 = p__39587;
var ctx__$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39589,(0),null);
var let_nodes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39589,(1),null);
var idens = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39589,(2),null);
var vec__39592 = p__39588;
var binding_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39592,(0),null);
var binding_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39592,(1),null);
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
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update.cljs$core$IFn$_invoke$arity$3(ctx__$3,new cljs.core.Keyword(null,"bindings","bindings",1271397192),(function (p1__39564_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__39564_SHARP_,binding_name__$1),binding_name__$1,new_iden);
})),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(let_nodes,v),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(idens,new_iden)], null);
}),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [ctx__$1,cljs.core.PersistentVector.EMPTY,cljs.core.PersistentVector.EMPTY], null),cljs.core.partition.cljs$core$IFn$_invoke$arity$2((2),destructured_let_bindings));
var ctx__$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39584,(0),null);
var let_nodes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39584,(1),null);
var idens = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39584,(2),null);
var body = sci.impl.analyzer.return_do(sci.impl.analyzer.with_recur_target(ctx__$2,rt),expr,exprs);
var iden__GT_invoke_idx = new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026).cljs$core$IFn$_invoke$arity$1(ctx__$2);
var idxs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx,idens);
var node = (function (){var G__39597 = cljs.core.count(idxs);
switch (G__39597) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39597))));

}
})();
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"let","let",-1282412701),idxs,let_nodes,body], null));
} else {
return n__32207__auto__;
}
}
});
sci.impl.analyzer.init_var_BANG_ = (function sci$impl$analyzer$init_var_BANG_(ctx,name,expr){
var cnn_40635 = sci.impl.utils.current_ns_name();
var env_40636 = new cljs.core.Keyword(null,"env","env",-1815813235).cljs$core$IFn$_invoke$arity$1(ctx);
var the_current_ns_40637 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(env_40636),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),cnn_40635], null),cljs.core.PersistentArrayMap.EMPTY);
var refers_40638 = new cljs.core.Keyword(null,"refers","refers",158076809).cljs$core$IFn$_invoke$arity$1(the_current_ns_40637);
var the_current_ns_40639__$1 = (function (){var temp__5823__auto__ = (function (){var and__5160__auto__ = refers_40638;
if(cljs.core.truth_(and__5160__auto__)){
return refers_40638.get(name);
} else {
return and__5160__auto__;
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var x = temp__5823__auto__;
return sci.impl.analyzer.throw_error_with_location((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+" already refers to "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)+" in namespace "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cnn_40635)),expr);
} else {
if(cljs.core.truth_(the_current_ns_40637.get(name))){
return the_current_ns_40637;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(the_current_ns_40637,name,(function (){var G__39604 = sci.lang.__GT_Var(null,name,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),name,new cljs.core.Keyword(null,"ns","ns",441598760),cljs.core.deref(sci.impl.utils.current_ns),new cljs.core.Keyword(null,"file","file",-1269645878),cljs.core.deref(sci.impl.utils.current_file)], null),false,false,null,cljs.core.deref(sci.impl.utils.current_ns));
G__39604.sci$impl$vars$IVar$unbind$arity$1(null);

return G__39604;
})());
}
}
})();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(env_40636,(function (env__$1){
return cljs.core.update.cljs$core$IFn$_invoke$arity$5(env__$1,new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),cljs.core.assoc,cnn_40635,the_current_ns_40639__$1);
}));

return null;
});
sci.impl.analyzer.analyze_def = (function sci$impl$analyzer$analyze_def(ctx,expr){
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var vec__39605 = expr;
var _def = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39605,(0),null);
var var_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39605,(1),null);
var _QMARK_docstring = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39605,(2),null);
var _QMARK_init = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39605,(3),null);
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
var G__39617 = cljs.core.count(children);
switch (G__39617) {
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
var vec__39627 = expr;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39627,(0),null);
var ge = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39627,(1),null);
var _shift = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39627,(2),null);
var _mask = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39627,(3),null);
var default$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39627,(4),null);
var imap = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39627,(5),null);
var ctx_wo_rt = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var case_val = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx_wo_rt,ge) : sci.impl.analyzer.analyze.call(null,ctx_wo_rt,ge));
var case_default = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,default$) : sci.impl.analyzer.analyze.call(null,ctx,default$));
var case_map = cljs.core.reduce_kv((function (m,_k,p__39630){
var vec__39631 = p__39630;
var test = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39631,(0),null);
var result = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39631,(1),null);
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
var vec__39641 = (function (){var exprs = body;
var body_exprs = cljs.core.PersistentVector.EMPTY;
var catch_exprs = cljs.core.PersistentVector.EMPTY;
var finally_expr = null;
while(true){
if(exprs){
var expr__$1 = cljs.core.first(exprs);
var exprs__$1 = cljs.core.next(exprs);
if(((cljs.core.seq_QMARK_(expr__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"catch","catch",-1616370245,null),cljs.core.first(expr__$1))))){
var G__40652 = exprs__$1;
var G__40653 = body_exprs;
var G__40654 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(catch_exprs,expr__$1);
var G__40655 = finally_expr;
exprs = G__40652;
body_exprs = G__40653;
catch_exprs = G__40654;
finally_expr = G__40655;
continue;
} else {
if(((cljs.core.not(exprs__$1)) && (((cljs.core.seq_QMARK_(expr__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"finally","finally",-1065347064,null),cljs.core.first(expr__$1))))))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [body_exprs,catch_exprs,expr__$1], null);
} else {
var G__40658 = exprs__$1;
var G__40659 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(body_exprs,expr__$1);
var G__40660 = catch_exprs;
var G__40661 = finally_expr;
exprs = G__40658;
body_exprs = G__40659;
catch_exprs = G__40660;
finally_expr = G__40661;
continue;

}
}
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [body_exprs,catch_exprs,finally_expr], null);
}
break;
}
})();
var body_exprs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39641,(0),null);
var catches = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39641,(1),null);
var finally$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39641,(2),null);
var body__$1 = (function (){var G__39648 = ctx__$1;
var G__39649 = cljs.core.cons(new cljs.core.Symbol(null,"do","do",1686842252,null),body_exprs);
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39648,G__39649) : sci.impl.analyzer.analyze.call(null,G__39648,G__39649));
})();
var catches__$1 = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (c){
var vec__39650 = c;
var seq__39651 = cljs.core.seq(vec__39650);
var first__39652 = cljs.core.first(seq__39651);
var seq__39651__$1 = cljs.core.next(seq__39651);
var _ = first__39652;
var first__39652__$1 = cljs.core.first(seq__39651__$1);
var seq__39651__$2 = cljs.core.next(seq__39651__$1);
var ex = first__39652__$1;
var first__39652__$2 = cljs.core.first(seq__39651__$2);
var seq__39651__$3 = cljs.core.next(seq__39651__$2);
var binding = first__39652__$2;
var body__$2 = seq__39651__$3;
var temp__5823__auto__ = (function (){var G__39656 = ex;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol("js","Error","js/Error",-1692659266,null),G__39656)){
return Error;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol("js","Object","js/Object",61215323,null),G__39656)){
return Object;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"default","default",-1987822328),G__39656)){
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
var analyzed_body = (function (){var G__39657 = ctx__$2;
var G__39658 = cljs.core.cons(new cljs.core.Symbol(null,"do","do",1686842252,null),body__$2);
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39657,G__39658) : sci.impl.analyzer.analyze.call(null,G__39657,G__39658));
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
var finally$__$1 = (cljs.core.truth_(finally$)?(function (){var G__39659 = ctx__$1;
var G__39660 = cljs.core.cons(new cljs.core.Symbol(null,"do","do",1686842252,null),cljs.core.rest(finally$));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39659,G__39660) : sci.impl.analyzer.analyze.call(null,G__39659,G__39660));
})():null);
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.evaluator.eval_try(ctx__$2,bindings,body__$1,catches__$1,finally$__$1,sci_error,in_try);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
if((new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx__$1) == null)){
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"try","try",1380742522),body__$1,catches__$1,finally$__$1,sci_error], null));
} else {
return n__32207__auto__;
}
} else {
return node;
}
});
sci.impl.analyzer.analyze_throw = (function sci$impl$analyzer$analyze_throw(ctx,p__39661){
var vec__39662 = p__39661;
var _throw = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39662,(0),null);
var ex = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39662,(1),null);
var expr = vec__39662;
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
sci.impl.analyzer.analyze_dot = (function sci$impl$analyzer$analyze_dot(ctx,p__39668){
var vec__39669 = p__39668;
var seq__39670 = cljs.core.seq(vec__39669);
var first__39671 = cljs.core.first(seq__39670);
var seq__39670__$1 = cljs.core.next(seq__39670);
var _dot = first__39671;
var first__39671__$1 = cljs.core.first(seq__39670__$1);
var seq__39670__$2 = cljs.core.next(seq__39670__$1);
var instance_expr = first__39671__$1;
var first__39671__$2 = cljs.core.first(seq__39670__$2);
var seq__39670__$3 = cljs.core.next(seq__39670__$2);
var method_expr = first__39671__$2;
var args = seq__39670__$3;
var expr = vec__39669;
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var vec__39672 = ((cljs.core.seq_QMARK_(method_expr))?method_expr:cljs.core.cons(method_expr,args));
var seq__39673 = cljs.core.seq(vec__39672);
var first__39674 = cljs.core.first(seq__39673);
var seq__39673__$1 = cljs.core.next(seq__39673);
var method_expr__$1 = first__39674;
var args__$1 = seq__39673__$1;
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
return cljs.core.with_meta((function (){var G__39675 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.boolean$(allowed_QMARK_),field_access], null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [true,true], null),G__39675)){
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.evaluator.allowed_instance_field_invocation(ctx__$2,bindings,instance_expr__$1,meth_name__$1);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"iget","iget",-1152500765),instance_expr__$1,meth_name__$1,stack], null):null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [true,false], null),G__39675)){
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
sci.impl.analyzer.expand_dot_STAR_ = (function sci$impl$analyzer$expand_dot_STAR_(ctx,p__39676){
var vec__39677 = p__39676;
var seq__39678 = cljs.core.seq(vec__39677);
var first__39679 = cljs.core.first(seq__39678);
var seq__39678__$1 = cljs.core.next(seq__39678);
var method_name = first__39679;
var first__39679__$1 = cljs.core.first(seq__39678__$1);
var seq__39678__$2 = cljs.core.next(seq__39678__$1);
var obj = first__39679__$1;
var args = seq__39678__$2;
var expr = vec__39677;
if((cljs.core.count(expr) < (2))){
throw (new Error("Malformed member expression, expecting (.member target ...)"));
} else {
}

return sci.impl.analyzer.analyze_dot(ctx,cljs.core.with_meta((new cljs.core.List(null,new cljs.core.Symbol(null,".",".",1975675962,null),(new cljs.core.List(null,obj,(new cljs.core.List(null,cljs.core.cons(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.subs.cljs$core$IFn$_invoke$arity$2(cljs.core.name(method_name),(1))),args),null,(1),null)),(2),null)),(3),null)),cljs.core.meta(expr)));
});
sci.impl.analyzer.analyze_new = (function sci$impl$analyzer$analyze_new(ctx,p__39680){
var vec__39681 = p__39680;
var seq__39682 = cljs.core.seq(vec__39681);
var first__39683 = cljs.core.first(seq__39682);
var seq__39682__$1 = cljs.core.next(seq__39682);
var _new = first__39683;
var first__39683__$1 = cljs.core.first(seq__39682__$1);
var seq__39682__$2 = cljs.core.next(seq__39682__$1);
var class_sym = first__39683__$1;
var args = seq__39682__$2;
var expr = vec__39681;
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
var G__39684 = ctx__$1;
var G__39685 = expr;
var G__39686 = maybe_record_constructor;
var G__39687 = args__$1;
var G__39688 = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),null);
var G__39689 = null;
return (sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6 ? sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6(G__39684,G__39685,G__39686,G__39687,G__39688,G__39689) : sci.impl.analyzer.return_call.call(null,G__39684,G__39685,G__39686,G__39687,G__39688,G__39689));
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
var G__39690 = ctx__$1;
var G__39691 = expr;
var G__39692 = new cljs.core.Keyword("sci.impl","constructor","sci.impl/constructor",1320345666).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(record));
var G__39693 = args__$1;
var G__39694 = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),null);
var G__39695 = null;
return (sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6 ? sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6(G__39690,G__39691,G__39692,G__39693,G__39694,G__39695) : sci.impl.analyzer.return_call.call(null,G__39690,G__39691,G__39692,G__39693,G__39694,G__39695));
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
sci.impl.analyzer.expand_constructor = (function sci$impl$analyzer$expand_constructor(ctx,p__39696){
var vec__39697 = p__39696;
var seq__39698 = cljs.core.seq(vec__39697);
var first__39699 = cljs.core.first(seq__39698);
var seq__39698__$1 = cljs.core.next(seq__39698);
var constructor_sym = first__39699;
var args = seq__39698__$1;
var constructor_name = cljs.core.name(constructor_sym);
var class_sym = cljs.core.with_meta(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace(constructor_sym),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(constructor_name,(0),(((constructor_name).length) - (1)))),cljs.core.meta(constructor_sym));
return sci.impl.analyzer.analyze_new(ctx,cljs.core.with_meta(cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$3(new cljs.core.Symbol(null,"new","new",-444906321,null),class_sym,args),cljs.core.meta(constructor_sym)));
});
sci.impl.analyzer.return_ns_op = (function sci$impl$analyzer$return_ns_op(_ctx,f,expr,analyzed_args){
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),null);
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(f,ctx,analyzed_args);
}catch (e39700){if((e39700 instanceof Error)){
var e = e39700;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e,this$);
} else {
throw e39700;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
});
sci.impl.analyzer.analyze_ns_form = (function sci$impl$analyzer$analyze_ns_form(ctx,p__39701){
var vec__39702 = p__39701;
var seq__39703 = cljs.core.seq(vec__39702);
var first__39704 = cljs.core.first(seq__39703);
var seq__39703__$1 = cljs.core.next(seq__39703);
var _ns = first__39704;
var first__39704__$1 = cljs.core.first(seq__39703__$1);
var seq__39703__$2 = cljs.core.next(seq__39703__$1);
var ns_name = first__39704__$1;
var exprs = seq__39703__$2;
var expr = vec__39702;
if((ns_name instanceof cljs.core.Symbol)){
} else {
throw (new Error((""+"Namespace name must be symbol, got: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ns_name], 0))))));
}

var vec__39705 = (function (){var fexpr = cljs.core.first(exprs);
if(typeof fexpr === 'string'){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [fexpr,cljs.core.next(exprs)], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,exprs], null);
}
})();
var docstring = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39705,(0),null);
var exprs__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39705,(1),null);
var vec__39708 = (function (){var m = cljs.core.first(exprs__$1);
if(cljs.core.map_QMARK_(m)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [m,cljs.core.next(exprs__$1)], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,exprs__$1], null);
}
})();
var attr_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39708,(0),null);
var exprs__$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39708,(1),null);
var attr_map__$1 = (cljs.core.truth_(docstring)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(attr_map,new cljs.core.Keyword(null,"doc","doc",1913296891),docstring):attr_map);
sci.impl.utils.set_namespace_BANG_(ctx,ns_name,attr_map__$1,true);

var exprs__$3 = exprs__$2;
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if(cljs.core.truth_(exprs__$3)){
var vec__39717 = cljs.core.first(exprs__$3);
var seq__39718 = cljs.core.seq(vec__39717);
var first__39719 = cljs.core.first(seq__39718);
var seq__39718__$1 = cljs.core.next(seq__39718);
var k = first__39719;
var args = seq__39718__$1;
var expr__$1 = vec__39717;
var G__39720 = k;
var G__39720__$1 = (((G__39720 instanceof cljs.core.Keyword))?G__39720.fqn:null);
switch (G__39720__$1) {
case "require":
case "require-macros":
case "use":
case "import":
case "refer-clojure":
case "refer-global":
case "require-global":
var G__40694 = cljs.core.next(exprs__$3);
var G__40695 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,sci.impl.analyzer.return_ns_op(ctx,(function (){var G__39721 = k;
var G__39721__$1 = (((G__39721 instanceof cljs.core.Keyword))?G__39721.fqn:null);
switch (G__39721__$1) {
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
return ((function (exprs__$3,ret,G__39721,G__39721__$1,G__39720,G__39720__$1,vec__39717,seq__39718,first__39719,seq__39718__$1,k,args,expr__$1,vec__39705,docstring,exprs__$1,vec__39708,attr_map,exprs__$2,attr_map__$1,vec__39702,seq__39703,first__39704,seq__39703__$1,_ns,first__39704__$1,seq__39703__$2,ns_name,exprs,expr){
return (function() { 
var G__40697__delegate = function (ctx__$1,args__$1){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$4(sci.impl.load.eval_refer,ctx__$1,new cljs.core.Symbol(null,"clojure.core","clojure.core",-189332625,null),args__$1);
};
var G__40697 = function (ctx__$1,var_args){
var args__$1 = null;
if (arguments.length > 1) {
var G__40698__i = 0, G__40698__a = new Array(arguments.length -  1);
while (G__40698__i < G__40698__a.length) {G__40698__a[G__40698__i] = arguments[G__40698__i + 1]; ++G__40698__i;}
  args__$1 = new cljs.core.IndexedSeq(G__40698__a,0,null);
} 
return G__40697__delegate.call(this,ctx__$1,args__$1);};
G__40697.cljs$lang$maxFixedArity = 1;
G__40697.cljs$lang$applyTo = (function (arglist__40699){
var ctx__$1 = cljs.core.first(arglist__40699);
var args__$1 = cljs.core.rest(arglist__40699);
return G__40697__delegate(ctx__$1,args__$1);
});
G__40697.cljs$core$IFn$_invoke$arity$variadic = G__40697__delegate;
return G__40697;
})()
;
;})(exprs__$3,ret,G__39721,G__39721__$1,G__39720,G__39720__$1,vec__39717,seq__39718,first__39719,seq__39718__$1,k,args,expr__$1,vec__39705,docstring,exprs__$1,vec__39708,attr_map,exprs__$2,attr_map__$1,vec__39702,seq__39703,first__39704,seq__39703__$1,_ns,first__39704__$1,seq__39703__$2,ns_name,exprs,expr))

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39721__$1))));

}
})(),expr__$1,args));
exprs__$3 = G__40694;
ret = G__40695;
continue;

break;
case "gen-class":
var G__40700 = cljs.core.next(exprs__$3);
var G__40701 = ret;
exprs__$3 = G__40700;
ret = G__40701;
continue;

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39720__$1))));

}
} else {
return sci.impl.analyzer.return_do(ctx,expr,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,sci.impl.types.__GT_NodeR(((function (exprs__$3,ret,vec__39705,docstring,exprs__$1,vec__39708,attr_map,exprs__$2,attr_map__$1,vec__39702,seq__39703,first__39704,seq__39703__$1,_ns,first__39704__$1,seq__39703__$2,ns_name,exprs,expr){
return (function (this$,ctx__$1,bindings){
sci.impl.load.add_loaded_lib(cljs.core.deref(new cljs.core.Keyword(null,"env","env",-1815813235).cljs$core$IFn$_invoke$arity$1(ctx__$1)),ns_name);

return null;
});})(exprs__$3,ret,vec__39705,docstring,exprs__$1,vec__39708,attr_map,exprs__$2,attr_map__$1,vec__39702,seq__39703,first__39704,seq__39703__$1,_ns,first__39704__$1,seq__39703__$2,ns_name,exprs,expr))
,null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null))));
}
break;
}
});
sci.impl.analyzer.analyze_var = (function sci$impl$analyzer$analyze_var(ctx,p__39722){
var vec__39723 = p__39722;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39723,(0),null);
var var_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39723,(1),null);
var expr = vec__39723;
var or__5162__auto__ = cljs.core.second(sci.impl.resolve.lookup.cljs$core$IFn$_invoke$arity$5(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"bindings","bindings",1271397192),cljs.core.PersistentArrayMap.EMPTY),var_name,false,null,true));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return sci.impl.analyzer.throw_error_with_location((""+"Unable to resolve var: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(var_name)),expr);
}
});
sci.impl.analyzer.analyze_set_BANG_ = (function sci$impl$analyzer$analyze_set_BANG_(ctx,p__39726){
var vec__39727 = p__39726;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39727,(0),null);
var obj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39727,(1),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39727,(2),null);
var expr = vec__39727;
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((4),cljs.core.count(expr))) && (clojure.string.starts_with_QMARK_((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)),"-")))){
var obj__$1 = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,obj) : sci.impl.analyzer.analyze.call(null,ctx,obj));
var prop = sci.impl.utils.munge_str(cljs.core.subs.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)),(1)));
var v__$1 = (function (){var G__39733 = ctx;
var G__39734 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(expr,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__39733,G__39734) : sci.impl.analyzer.analyze.call(null,G__39733,G__39734));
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
var node = (function (){var G__39744 = ctx;
var G__39745 = expr;
var G__39746 = f;
var G__39747 = analyzed_children;
var G__39748 = stack;
var G__39749 = (function (_ctx,bindings,_f){
return (bindings[idx__$1]);
});
return (sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6 ? sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6(G__39744,G__39745,G__39746,G__39747,G__39748,G__39749) : sci.impl.analyzer.return_call.call(null,G__39744,G__39745,G__39746,G__39747,G__39748,G__39749));
})();
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-bind","call-bind",111386844),idx__$1,analyzed_children,stack], null));
} else {
return n__32207__auto__;
}
});
sci.impl.analyzer.return_call = (function sci$impl$analyzer$return_call(_ctx,expr,f,analyzed_children,stack,wrap){
var node__38346__auto__ = (function (){var G__39775 = cljs.core.count(analyzed_children);
switch (G__39775) {
case (0):
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var fexpr__39777 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__39777.cljs$core$IFn$_invoke$arity$0 ? fexpr__39777.cljs$core$IFn$_invoke$arity$0() : fexpr__39777.call(null));
}catch (e39776){if((e39776 instanceof Error)){
var e__38345__auto__ = e39776;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39776;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (f.cljs$core$IFn$_invoke$arity$0 ? f.cljs$core$IFn$_invoke$arity$0() : f.call(null));
}catch (e39778){if((e39778 instanceof Error)){
var e__38345__auto__ = e39778;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39778;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (1):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__39781 = sci.impl.types.eval(arg0,ctx,bindings);
var fexpr__39780 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__39780.cljs$core$IFn$_invoke$arity$1 ? fexpr__39780.cljs$core$IFn$_invoke$arity$1(G__39781) : fexpr__39780.call(null,G__39781));
}catch (e39779){if((e39779 instanceof Error)){
var e__38345__auto__ = e39779;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39779;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if((arg0 instanceof sci.impl.types.BindingNode)){
var bidx0 = arg0.idx;
var pred__39782 = cljs.core.identical_QMARK_;
var expr__39783 = f;
if(cljs.core.truth_((pred__39782.cljs$core$IFn$_invoke$arity$2 ? pred__39782.cljs$core$IFn$_invoke$arity$2(cljs.core.pos_QMARK_,expr__39783) : pred__39782.call(null,cljs.core.pos_QMARK_,expr__39783)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) > (0));
}catch (e39785){if((e39785 instanceof Error)){
var e__38345__auto__ = e39785;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39785;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39782.cljs$core$IFn$_invoke$arity$2 ? pred__39782.cljs$core$IFn$_invoke$arity$2(cljs.core.dec,expr__39783) : pred__39782.call(null,cljs.core.dec,expr__39783)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) - (1));
}catch (e39788){if((e39788 instanceof Error)){
var e__38345__auto__ = e39788;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39788;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39782.cljs$core$IFn$_invoke$arity$2 ? pred__39782.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_dec,expr__39783) : pred__39782.call(null,cljs.core.unchecked_dec,expr__39783)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) - (1));
}catch (e39793){if((e39793 instanceof Error)){
var e__38345__auto__ = e39793;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39793;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39782.cljs$core$IFn$_invoke$arity$2 ? pred__39782.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_inc,expr__39783) : pred__39782.call(null,cljs.core.unchecked_inc,expr__39783)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) + (1));
}catch (e39794){if((e39794 instanceof Error)){
var e__38345__auto__ = e39794;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39794;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39782.cljs$core$IFn$_invoke$arity$2 ? pred__39782.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,expr__39783) : pred__39782.call(null,cljs.core.nil_QMARK_,expr__39783)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) == null);
}catch (e39795){if((e39795 instanceof Error)){
var e__38345__auto__ = e39795;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39795;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39782.cljs$core$IFn$_invoke$arity$2 ? pred__39782.cljs$core$IFn$_invoke$arity$2(cljs.core.zero_QMARK_,expr__39783) : pred__39782.call(null,cljs.core.zero_QMARK_,expr__39783)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) === (0));
}catch (e39796){if((e39796 instanceof Error)){
var e__38345__auto__ = e39796;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39796;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39782.cljs$core$IFn$_invoke$arity$2 ? pred__39782.cljs$core$IFn$_invoke$arity$2(cljs.core.not,expr__39783) : pred__39782.call(null,cljs.core.not,expr__39783)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.not((bindings[bidx0]));
}catch (e39797){if((e39797 instanceof Error)){
var e__38345__auto__ = e39797;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39797;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39782.cljs$core$IFn$_invoke$arity$2 ? pred__39782.cljs$core$IFn$_invoke$arity$2(cljs.core.neg_QMARK_,expr__39783) : pred__39782.call(null,cljs.core.neg_QMARK_,expr__39783)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) < (0));
}catch (e39815){if((e39815 instanceof Error)){
var e__38345__auto__ = e39815;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39815;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39782.cljs$core$IFn$_invoke$arity$2 ? pred__39782.cljs$core$IFn$_invoke$arity$2(cljs.core.inc,expr__39783) : pred__39782.call(null,cljs.core.inc,expr__39783)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) + (1));
}catch (e39816){if((e39816 instanceof Error)){
var e__38345__auto__ = e39816;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39816;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__39822 = (bindings[bidx0]);
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(G__39822) : f.call(null,G__39822));
}catch (e39817){if((e39817 instanceof Error)){
var e__38345__auto__ = e39817;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39817;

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
try{var G__39824 = sci.impl.types.eval(arg0,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(G__39824) : f.call(null,G__39824));
}catch (e39823){if((e39823 instanceof Error)){
var e__38345__auto__ = e39823;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39823;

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
try{var G__39827 = sci.impl.types.eval(arg0,ctx,bindings);
var G__39828 = sci.impl.types.eval(arg1,ctx,bindings);
var fexpr__39826 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__39826.cljs$core$IFn$_invoke$arity$2 ? fexpr__39826.cljs$core$IFn$_invoke$arity$2(G__39827,G__39828) : fexpr__39826.call(null,G__39827,G__39828));
}catch (e39825){if((e39825 instanceof Error)){
var e__38345__auto__ = e39825;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39825;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if((((arg0 instanceof sci.impl.types.BindingNode)) && ((arg1 instanceof sci.impl.types.BindingNode)))){
var bidx0 = arg0.idx;
var bidx1 = arg1.idx;
var pred__39829 = cljs.core.identical_QMARK_;
var expr__39830 = f;
if(cljs.core.truth_((pred__39829.cljs$core$IFn$_invoke$arity$2 ? pred__39829.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ__EQ_,expr__39830) : pred__39829.call(null,cljs.core._EQ__EQ_,expr__39830)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) === (bindings[bidx1]));
}catch (e39832){if((e39832 instanceof Error)){
var e__38345__auto__ = e39832;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39832;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39829.cljs$core$IFn$_invoke$arity$2 ? pred__39829.cljs$core$IFn$_invoke$arity$2(cljs.core._LT_,expr__39830) : pred__39829.call(null,cljs.core._LT_,expr__39830)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) < (bindings[bidx1]));
}catch (e39833){if((e39833 instanceof Error)){
var e__38345__auto__ = e39833;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39833;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39829.cljs$core$IFn$_invoke$arity$2 ? pred__39829.cljs$core$IFn$_invoke$arity$2(cljs.core._GT_,expr__39830) : pred__39829.call(null,cljs.core._GT_,expr__39830)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) > (bindings[bidx1]));
}catch (e39834){if((e39834 instanceof Error)){
var e__38345__auto__ = e39834;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39834;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39829.cljs$core$IFn$_invoke$arity$2 ? pred__39829.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,expr__39830) : pred__39829.call(null,cljs.core._EQ_,expr__39830)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((bindings[bidx0]),(bindings[bidx1]));
}catch (e39835){if((e39835 instanceof Error)){
var e__38345__auto__ = e39835;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39835;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39829.cljs$core$IFn$_invoke$arity$2 ? pred__39829.cljs$core$IFn$_invoke$arity$2(cljs.core._,expr__39830) : pred__39829.call(null,cljs.core._,expr__39830)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) - (bindings[bidx1]));
}catch (e39841){if((e39841 instanceof Error)){
var e__38345__auto__ = e39841;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39841;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39829.cljs$core$IFn$_invoke$arity$2 ? pred__39829.cljs$core$IFn$_invoke$arity$2(cljs.core.get,expr__39830) : pred__39829.call(null,cljs.core.get,expr__39830)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.get.cljs$core$IFn$_invoke$arity$2((bindings[bidx0]),(bindings[bidx1]));
}catch (e39842){if((e39842 instanceof Error)){
var e__38345__auto__ = e39842;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39842;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39829.cljs$core$IFn$_invoke$arity$2 ? pred__39829.cljs$core$IFn$_invoke$arity$2(cljs.core._LT__EQ_,expr__39830) : pred__39829.call(null,cljs.core._LT__EQ_,expr__39830)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) <= (bindings[bidx1]));
}catch (e39843){if((e39843 instanceof Error)){
var e__38345__auto__ = e39843;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39843;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39829.cljs$core$IFn$_invoke$arity$2 ? pred__39829.cljs$core$IFn$_invoke$arity$2(cljs.core._STAR_,expr__39830) : pred__39829.call(null,cljs.core._STAR_,expr__39830)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) * (bindings[bidx1]));
}catch (e39844){if((e39844 instanceof Error)){
var e__38345__auto__ = e39844;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39844;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39829.cljs$core$IFn$_invoke$arity$2 ? pred__39829.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_multiply,expr__39830) : pred__39829.call(null,cljs.core.unchecked_multiply,expr__39830)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) * (bindings[bidx1]));
}catch (e39849){if((e39849 instanceof Error)){
var e__38345__auto__ = e39849;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39849;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39829.cljs$core$IFn$_invoke$arity$2 ? pred__39829.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_add,expr__39830) : pred__39829.call(null,cljs.core.unchecked_add,expr__39830)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) + (bindings[bidx1]));
}catch (e39850){if((e39850 instanceof Error)){
var e__38345__auto__ = e39850;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39850;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39829.cljs$core$IFn$_invoke$arity$2 ? pred__39829.cljs$core$IFn$_invoke$arity$2(cljs.core.rem,expr__39830) : pred__39829.call(null,cljs.core.rem,expr__39830)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.rem((bindings[bidx0]),(bindings[bidx1]));
}catch (e39851){if((e39851 instanceof Error)){
var e__38345__auto__ = e39851;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39851;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39829.cljs$core$IFn$_invoke$arity$2 ? pred__39829.cljs$core$IFn$_invoke$arity$2(cljs.core._GT__EQ_,expr__39830) : pred__39829.call(null,cljs.core._GT__EQ_,expr__39830)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) >= (bindings[bidx1]));
}catch (e39852){if((e39852 instanceof Error)){
var e__38345__auto__ = e39852;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39852;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39829.cljs$core$IFn$_invoke$arity$2 ? pred__39829.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,expr__39830) : pred__39829.call(null,cljs.core._PLUS_,expr__39830)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) + (bindings[bidx1]));
}catch (e39853){if((e39853 instanceof Error)){
var e__38345__auto__ = e39853;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39853;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39829.cljs$core$IFn$_invoke$arity$2 ? pred__39829.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_subtract,expr__39830) : pred__39829.call(null,cljs.core.unchecked_subtract,expr__39830)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) - (bindings[bidx1]));
}catch (e39854){if((e39854 instanceof Error)){
var e__38345__auto__ = e39854;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39854;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__39856 = (bindings[bidx0]);
var G__39857 = (bindings[bidx1]);
return (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(G__39856,G__39857) : f.call(null,G__39856,G__39857));
}catch (e39855){if((e39855 instanceof Error)){
var e__38345__auto__ = e39855;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39855;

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
var pred__39858 = cljs.core.identical_QMARK_;
var expr__39859 = f;
if(cljs.core.truth_((pred__39858.cljs$core$IFn$_invoke$arity$2 ? pred__39858.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ__EQ_,expr__39859) : pred__39858.call(null,cljs.core._EQ__EQ_,expr__39859)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) === ((bnd1)?(bindings[rv1]):rv1));
}catch (e39861){if((e39861 instanceof Error)){
var e__38345__auto__ = e39861;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39861;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39858.cljs$core$IFn$_invoke$arity$2 ? pred__39858.cljs$core$IFn$_invoke$arity$2(cljs.core._LT_,expr__39859) : pred__39858.call(null,cljs.core._LT_,expr__39859)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) < ((bnd1)?(bindings[rv1]):rv1));
}catch (e39862){if((e39862 instanceof Error)){
var e__38345__auto__ = e39862;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39862;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39858.cljs$core$IFn$_invoke$arity$2 ? pred__39858.cljs$core$IFn$_invoke$arity$2(cljs.core._GT_,expr__39859) : pred__39858.call(null,cljs.core._GT_,expr__39859)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) > ((bnd1)?(bindings[rv1]):rv1));
}catch (e39867){if((e39867 instanceof Error)){
var e__38345__auto__ = e39867;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39867;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39858.cljs$core$IFn$_invoke$arity$2 ? pred__39858.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,expr__39859) : pred__39858.call(null,cljs.core._EQ_,expr__39859)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(((bnd0)?(bindings[rv0]):rv0),((bnd1)?(bindings[rv1]):rv1));
}catch (e39868){if((e39868 instanceof Error)){
var e__38345__auto__ = e39868;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39868;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39858.cljs$core$IFn$_invoke$arity$2 ? pred__39858.cljs$core$IFn$_invoke$arity$2(cljs.core._,expr__39859) : pred__39858.call(null,cljs.core._,expr__39859)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) - ((bnd1)?(bindings[rv1]):rv1));
}catch (e39869){if((e39869 instanceof Error)){
var e__38345__auto__ = e39869;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39869;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39858.cljs$core$IFn$_invoke$arity$2 ? pred__39858.cljs$core$IFn$_invoke$arity$2(cljs.core.get,expr__39859) : pred__39858.call(null,cljs.core.get,expr__39859)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.get.cljs$core$IFn$_invoke$arity$2(((bnd0)?(bindings[rv0]):rv0),((bnd1)?(bindings[rv1]):rv1));
}catch (e39870){if((e39870 instanceof Error)){
var e__38345__auto__ = e39870;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39870;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39858.cljs$core$IFn$_invoke$arity$2 ? pred__39858.cljs$core$IFn$_invoke$arity$2(cljs.core._LT__EQ_,expr__39859) : pred__39858.call(null,cljs.core._LT__EQ_,expr__39859)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) <= ((bnd1)?(bindings[rv1]):rv1));
}catch (e39871){if((e39871 instanceof Error)){
var e__38345__auto__ = e39871;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39871;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39858.cljs$core$IFn$_invoke$arity$2 ? pred__39858.cljs$core$IFn$_invoke$arity$2(cljs.core._STAR_,expr__39859) : pred__39858.call(null,cljs.core._STAR_,expr__39859)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) * ((bnd1)?(bindings[rv1]):rv1));
}catch (e39872){if((e39872 instanceof Error)){
var e__38345__auto__ = e39872;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39872;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39858.cljs$core$IFn$_invoke$arity$2 ? pred__39858.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_multiply,expr__39859) : pred__39858.call(null,cljs.core.unchecked_multiply,expr__39859)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) * ((bnd1)?(bindings[rv1]):rv1));
}catch (e39878){if((e39878 instanceof Error)){
var e__38345__auto__ = e39878;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39878;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39858.cljs$core$IFn$_invoke$arity$2 ? pred__39858.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_add,expr__39859) : pred__39858.call(null,cljs.core.unchecked_add,expr__39859)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) + ((bnd1)?(bindings[rv1]):rv1));
}catch (e39882){if((e39882 instanceof Error)){
var e__38345__auto__ = e39882;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39882;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39858.cljs$core$IFn$_invoke$arity$2 ? pred__39858.cljs$core$IFn$_invoke$arity$2(cljs.core.rem,expr__39859) : pred__39858.call(null,cljs.core.rem,expr__39859)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.rem(((bnd0)?(bindings[rv0]):rv0),((bnd1)?(bindings[rv1]):rv1));
}catch (e39883){if((e39883 instanceof Error)){
var e__38345__auto__ = e39883;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39883;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39858.cljs$core$IFn$_invoke$arity$2 ? pred__39858.cljs$core$IFn$_invoke$arity$2(cljs.core._GT__EQ_,expr__39859) : pred__39858.call(null,cljs.core._GT__EQ_,expr__39859)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) >= ((bnd1)?(bindings[rv1]):rv1));
}catch (e39884){if((e39884 instanceof Error)){
var e__38345__auto__ = e39884;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39884;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39858.cljs$core$IFn$_invoke$arity$2 ? pred__39858.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,expr__39859) : pred__39858.call(null,cljs.core._PLUS_,expr__39859)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) + ((bnd1)?(bindings[rv1]):rv1));
}catch (e39890){if((e39890 instanceof Error)){
var e__38345__auto__ = e39890;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39890;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__39858.cljs$core$IFn$_invoke$arity$2 ? pred__39858.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_subtract,expr__39859) : pred__39858.call(null,cljs.core.unchecked_subtract,expr__39859)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) - ((bnd1)?(bindings[rv1]):rv1));
}catch (e39891){if((e39891 instanceof Error)){
var e__38345__auto__ = e39891;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39891;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__39893 = ((bnd0)?(bindings[rv0]):rv0);
var G__39894 = ((bnd1)?(bindings[rv1]):rv1);
return (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(G__39893,G__39894) : f.call(null,G__39893,G__39894));
}catch (e39892){if((e39892 instanceof Error)){
var e__38345__auto__ = e39892;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39892;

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
try{var G__39896 = sci.impl.types.eval(arg0,ctx,bindings);
var G__39897 = sci.impl.types.eval(arg1,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(G__39896,G__39897) : f.call(null,G__39896,G__39897));
}catch (e39895){if((e39895 instanceof Error)){
var e__38345__auto__ = e39895;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39895;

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
try{var G__39900 = sci.impl.types.eval(arg0,ctx,bindings);
var G__39901 = sci.impl.types.eval(arg1,ctx,bindings);
var G__39902 = sci.impl.types.eval(arg2,ctx,bindings);
var fexpr__39899 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__39899.cljs$core$IFn$_invoke$arity$3 ? fexpr__39899.cljs$core$IFn$_invoke$arity$3(G__39900,G__39901,G__39902) : fexpr__39899.call(null,G__39900,G__39901,G__39902));
}catch (e39898){if((e39898 instanceof Error)){
var e__38345__auto__ = e39898;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39898;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__39904 = sci.impl.types.eval(arg0,ctx,bindings);
var G__39905 = sci.impl.types.eval(arg1,ctx,bindings);
var G__39906 = sci.impl.types.eval(arg2,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$3 ? f.cljs$core$IFn$_invoke$arity$3(G__39904,G__39905,G__39906) : f.call(null,G__39904,G__39905,G__39906));
}catch (e39903){if((e39903 instanceof Error)){
var e__38345__auto__ = e39903;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39903;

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
try{var G__39909 = sci.impl.types.eval(arg0,ctx,bindings);
var G__39910 = sci.impl.types.eval(arg1,ctx,bindings);
var G__39911 = sci.impl.types.eval(arg2,ctx,bindings);
var G__39912 = sci.impl.types.eval(arg3,ctx,bindings);
var fexpr__39908 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__39908.cljs$core$IFn$_invoke$arity$4 ? fexpr__39908.cljs$core$IFn$_invoke$arity$4(G__39909,G__39910,G__39911,G__39912) : fexpr__39908.call(null,G__39909,G__39910,G__39911,G__39912));
}catch (e39907){if((e39907 instanceof Error)){
var e__38345__auto__ = e39907;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39907;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__39914 = sci.impl.types.eval(arg0,ctx,bindings);
var G__39915 = sci.impl.types.eval(arg1,ctx,bindings);
var G__39916 = sci.impl.types.eval(arg2,ctx,bindings);
var G__39917 = sci.impl.types.eval(arg3,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$4 ? f.cljs$core$IFn$_invoke$arity$4(G__39914,G__39915,G__39916,G__39917) : f.call(null,G__39914,G__39915,G__39916,G__39917));
}catch (e39913){if((e39913 instanceof Error)){
var e__38345__auto__ = e39913;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39913;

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
try{var G__39922 = sci.impl.types.eval(arg0,ctx,bindings);
var G__39923 = sci.impl.types.eval(arg1,ctx,bindings);
var G__39924 = sci.impl.types.eval(arg2,ctx,bindings);
var G__39925 = sci.impl.types.eval(arg3,ctx,bindings);
var G__39926 = sci.impl.types.eval(arg4,ctx,bindings);
var fexpr__39921 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__39921.cljs$core$IFn$_invoke$arity$5 ? fexpr__39921.cljs$core$IFn$_invoke$arity$5(G__39922,G__39923,G__39924,G__39925,G__39926) : fexpr__39921.call(null,G__39922,G__39923,G__39924,G__39925,G__39926));
}catch (e39920){if((e39920 instanceof Error)){
var e__38345__auto__ = e39920;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39920;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__39928 = sci.impl.types.eval(arg0,ctx,bindings);
var G__39929 = sci.impl.types.eval(arg1,ctx,bindings);
var G__39930 = sci.impl.types.eval(arg2,ctx,bindings);
var G__39931 = sci.impl.types.eval(arg3,ctx,bindings);
var G__39932 = sci.impl.types.eval(arg4,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$5 ? f.cljs$core$IFn$_invoke$arity$5(G__39928,G__39929,G__39930,G__39931,G__39932) : f.call(null,G__39928,G__39929,G__39930,G__39931,G__39932));
}catch (e39927){if((e39927 instanceof Error)){
var e__38345__auto__ = e39927;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39927;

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
try{var G__39939 = sci.impl.types.eval(arg0,ctx,bindings);
var G__39940 = sci.impl.types.eval(arg1,ctx,bindings);
var G__39941 = sci.impl.types.eval(arg2,ctx,bindings);
var G__39942 = sci.impl.types.eval(arg3,ctx,bindings);
var G__39943 = sci.impl.types.eval(arg4,ctx,bindings);
var G__39944 = sci.impl.types.eval(arg5,ctx,bindings);
var fexpr__39938 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__39938.cljs$core$IFn$_invoke$arity$6 ? fexpr__39938.cljs$core$IFn$_invoke$arity$6(G__39939,G__39940,G__39941,G__39942,G__39943,G__39944) : fexpr__39938.call(null,G__39939,G__39940,G__39941,G__39942,G__39943,G__39944));
}catch (e39937){if((e39937 instanceof Error)){
var e__38345__auto__ = e39937;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39937;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__39946 = sci.impl.types.eval(arg0,ctx,bindings);
var G__39947 = sci.impl.types.eval(arg1,ctx,bindings);
var G__39948 = sci.impl.types.eval(arg2,ctx,bindings);
var G__39949 = sci.impl.types.eval(arg3,ctx,bindings);
var G__39950 = sci.impl.types.eval(arg4,ctx,bindings);
var G__39951 = sci.impl.types.eval(arg5,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$6 ? f.cljs$core$IFn$_invoke$arity$6(G__39946,G__39947,G__39948,G__39949,G__39950,G__39951) : f.call(null,G__39946,G__39947,G__39948,G__39949,G__39950,G__39951));
}catch (e39945){if((e39945 instanceof Error)){
var e__38345__auto__ = e39945;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39945;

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
try{var G__39958 = sci.impl.types.eval(arg0,ctx,bindings);
var G__39959 = sci.impl.types.eval(arg1,ctx,bindings);
var G__39960 = sci.impl.types.eval(arg2,ctx,bindings);
var G__39961 = sci.impl.types.eval(arg3,ctx,bindings);
var G__39962 = sci.impl.types.eval(arg4,ctx,bindings);
var G__39963 = sci.impl.types.eval(arg5,ctx,bindings);
var G__39964 = sci.impl.types.eval(arg6,ctx,bindings);
var fexpr__39957 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__39957.cljs$core$IFn$_invoke$arity$7 ? fexpr__39957.cljs$core$IFn$_invoke$arity$7(G__39958,G__39959,G__39960,G__39961,G__39962,G__39963,G__39964) : fexpr__39957.call(null,G__39958,G__39959,G__39960,G__39961,G__39962,G__39963,G__39964));
}catch (e39956){if((e39956 instanceof Error)){
var e__38345__auto__ = e39956;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39956;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__39966 = sci.impl.types.eval(arg0,ctx,bindings);
var G__39967 = sci.impl.types.eval(arg1,ctx,bindings);
var G__39968 = sci.impl.types.eval(arg2,ctx,bindings);
var G__39969 = sci.impl.types.eval(arg3,ctx,bindings);
var G__39970 = sci.impl.types.eval(arg4,ctx,bindings);
var G__39971 = sci.impl.types.eval(arg5,ctx,bindings);
var G__39972 = sci.impl.types.eval(arg6,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$7 ? f.cljs$core$IFn$_invoke$arity$7(G__39966,G__39967,G__39968,G__39969,G__39970,G__39971,G__39972) : f.call(null,G__39966,G__39967,G__39968,G__39969,G__39970,G__39971,G__39972));
}catch (e39965){if((e39965 instanceof Error)){
var e__38345__auto__ = e39965;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39965;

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
try{var G__39979 = sci.impl.types.eval(arg0,ctx,bindings);
var G__39980 = sci.impl.types.eval(arg1,ctx,bindings);
var G__39981 = sci.impl.types.eval(arg2,ctx,bindings);
var G__39982 = sci.impl.types.eval(arg3,ctx,bindings);
var G__39983 = sci.impl.types.eval(arg4,ctx,bindings);
var G__39984 = sci.impl.types.eval(arg5,ctx,bindings);
var G__39985 = sci.impl.types.eval(arg6,ctx,bindings);
var G__39986 = sci.impl.types.eval(arg7,ctx,bindings);
var fexpr__39978 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__39978.cljs$core$IFn$_invoke$arity$8 ? fexpr__39978.cljs$core$IFn$_invoke$arity$8(G__39979,G__39980,G__39981,G__39982,G__39983,G__39984,G__39985,G__39986) : fexpr__39978.call(null,G__39979,G__39980,G__39981,G__39982,G__39983,G__39984,G__39985,G__39986));
}catch (e39977){if((e39977 instanceof Error)){
var e__38345__auto__ = e39977;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39977;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__39988 = sci.impl.types.eval(arg0,ctx,bindings);
var G__39989 = sci.impl.types.eval(arg1,ctx,bindings);
var G__39990 = sci.impl.types.eval(arg2,ctx,bindings);
var G__39991 = sci.impl.types.eval(arg3,ctx,bindings);
var G__39992 = sci.impl.types.eval(arg4,ctx,bindings);
var G__39993 = sci.impl.types.eval(arg5,ctx,bindings);
var G__39994 = sci.impl.types.eval(arg6,ctx,bindings);
var G__39995 = sci.impl.types.eval(arg7,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$8 ? f.cljs$core$IFn$_invoke$arity$8(G__39988,G__39989,G__39990,G__39991,G__39992,G__39993,G__39994,G__39995) : f.call(null,G__39988,G__39989,G__39990,G__39991,G__39992,G__39993,G__39994,G__39995));
}catch (e39987){if((e39987 instanceof Error)){
var e__38345__auto__ = e39987;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39987;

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
try{var G__39998 = sci.impl.types.eval(arg0,ctx,bindings);
var G__39999 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40000 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40001 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40002 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40003 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40004 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40005 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40006 = sci.impl.types.eval(arg8,ctx,bindings);
var fexpr__39997 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__39997.cljs$core$IFn$_invoke$arity$9 ? fexpr__39997.cljs$core$IFn$_invoke$arity$9(G__39998,G__39999,G__40000,G__40001,G__40002,G__40003,G__40004,G__40005,G__40006) : fexpr__39997.call(null,G__39998,G__39999,G__40000,G__40001,G__40002,G__40003,G__40004,G__40005,G__40006));
}catch (e39996){if((e39996 instanceof Error)){
var e__38345__auto__ = e39996;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e39996;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40011 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40012 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40013 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40014 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40015 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40016 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40017 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40018 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40019 = sci.impl.types.eval(arg8,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$9 ? f.cljs$core$IFn$_invoke$arity$9(G__40011,G__40012,G__40013,G__40014,G__40015,G__40016,G__40017,G__40018,G__40019) : f.call(null,G__40011,G__40012,G__40013,G__40014,G__40015,G__40016,G__40017,G__40018,G__40019));
}catch (e40010){if((e40010 instanceof Error)){
var e__38345__auto__ = e40010;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40010;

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
try{var G__40022 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40023 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40024 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40025 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40026 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40027 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40028 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40029 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40030 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40031 = sci.impl.types.eval(arg9,ctx,bindings);
var fexpr__40021 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40021.cljs$core$IFn$_invoke$arity$10 ? fexpr__40021.cljs$core$IFn$_invoke$arity$10(G__40022,G__40023,G__40024,G__40025,G__40026,G__40027,G__40028,G__40029,G__40030,G__40031) : fexpr__40021.call(null,G__40022,G__40023,G__40024,G__40025,G__40026,G__40027,G__40028,G__40029,G__40030,G__40031));
}catch (e40020){if((e40020 instanceof Error)){
var e__38345__auto__ = e40020;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40020;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40037 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40038 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40039 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40040 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40041 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40042 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40043 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40044 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40045 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40046 = sci.impl.types.eval(arg9,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$10 ? f.cljs$core$IFn$_invoke$arity$10(G__40037,G__40038,G__40039,G__40040,G__40041,G__40042,G__40043,G__40044,G__40045,G__40046) : f.call(null,G__40037,G__40038,G__40039,G__40040,G__40041,G__40042,G__40043,G__40044,G__40045,G__40046));
}catch (e40036){if((e40036 instanceof Error)){
var e__38345__auto__ = e40036;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40036;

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
try{var G__40053 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40054 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40055 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40056 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40057 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40058 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40059 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40060 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40061 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40062 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40063 = sci.impl.types.eval(arg10,ctx,bindings);
var fexpr__40052 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40052.cljs$core$IFn$_invoke$arity$11 ? fexpr__40052.cljs$core$IFn$_invoke$arity$11(G__40053,G__40054,G__40055,G__40056,G__40057,G__40058,G__40059,G__40060,G__40061,G__40062,G__40063) : fexpr__40052.call(null,G__40053,G__40054,G__40055,G__40056,G__40057,G__40058,G__40059,G__40060,G__40061,G__40062,G__40063));
}catch (e40051){if((e40051 instanceof Error)){
var e__38345__auto__ = e40051;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40051;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40065 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40066 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40067 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40068 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40069 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40070 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40071 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40072 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40073 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40074 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40075 = sci.impl.types.eval(arg10,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$11 ? f.cljs$core$IFn$_invoke$arity$11(G__40065,G__40066,G__40067,G__40068,G__40069,G__40070,G__40071,G__40072,G__40073,G__40074,G__40075) : f.call(null,G__40065,G__40066,G__40067,G__40068,G__40069,G__40070,G__40071,G__40072,G__40073,G__40074,G__40075));
}catch (e40064){if((e40064 instanceof Error)){
var e__38345__auto__ = e40064;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40064;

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
try{var G__40082 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40083 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40084 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40085 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40086 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40087 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40088 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40089 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40090 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40091 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40092 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40093 = sci.impl.types.eval(arg11,ctx,bindings);
var fexpr__40081 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40081.cljs$core$IFn$_invoke$arity$12 ? fexpr__40081.cljs$core$IFn$_invoke$arity$12(G__40082,G__40083,G__40084,G__40085,G__40086,G__40087,G__40088,G__40089,G__40090,G__40091,G__40092,G__40093) : fexpr__40081.call(null,G__40082,G__40083,G__40084,G__40085,G__40086,G__40087,G__40088,G__40089,G__40090,G__40091,G__40092,G__40093));
}catch (e40080){if((e40080 instanceof Error)){
var e__38345__auto__ = e40080;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40080;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40099 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40100 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40101 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40102 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40103 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40104 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40105 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40106 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40107 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40108 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40109 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40110 = sci.impl.types.eval(arg11,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$12 ? f.cljs$core$IFn$_invoke$arity$12(G__40099,G__40100,G__40101,G__40102,G__40103,G__40104,G__40105,G__40106,G__40107,G__40108,G__40109,G__40110) : f.call(null,G__40099,G__40100,G__40101,G__40102,G__40103,G__40104,G__40105,G__40106,G__40107,G__40108,G__40109,G__40110));
}catch (e40098){if((e40098 instanceof Error)){
var e__38345__auto__ = e40098;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40098;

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
try{var G__40113 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40114 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40115 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40116 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40117 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40118 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40119 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40120 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40121 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40122 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40123 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40124 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40125 = sci.impl.types.eval(arg12,ctx,bindings);
var fexpr__40112 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40112.cljs$core$IFn$_invoke$arity$13 ? fexpr__40112.cljs$core$IFn$_invoke$arity$13(G__40113,G__40114,G__40115,G__40116,G__40117,G__40118,G__40119,G__40120,G__40121,G__40122,G__40123,G__40124,G__40125) : fexpr__40112.call(null,G__40113,G__40114,G__40115,G__40116,G__40117,G__40118,G__40119,G__40120,G__40121,G__40122,G__40123,G__40124,G__40125));
}catch (e40111){if((e40111 instanceof Error)){
var e__38345__auto__ = e40111;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40111;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40135 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40136 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40137 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40138 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40139 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40140 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40141 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40142 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40143 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40144 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40145 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40146 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40147 = sci.impl.types.eval(arg12,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$13 ? f.cljs$core$IFn$_invoke$arity$13(G__40135,G__40136,G__40137,G__40138,G__40139,G__40140,G__40141,G__40142,G__40143,G__40144,G__40145,G__40146,G__40147) : f.call(null,G__40135,G__40136,G__40137,G__40138,G__40139,G__40140,G__40141,G__40142,G__40143,G__40144,G__40145,G__40146,G__40147));
}catch (e40134){if((e40134 instanceof Error)){
var e__38345__auto__ = e40134;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40134;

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
try{var G__40150 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40151 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40152 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40153 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40154 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40155 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40156 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40157 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40158 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40159 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40160 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40161 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40162 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40163 = sci.impl.types.eval(arg13,ctx,bindings);
var fexpr__40149 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40149.cljs$core$IFn$_invoke$arity$14 ? fexpr__40149.cljs$core$IFn$_invoke$arity$14(G__40150,G__40151,G__40152,G__40153,G__40154,G__40155,G__40156,G__40157,G__40158,G__40159,G__40160,G__40161,G__40162,G__40163) : fexpr__40149.call(null,G__40150,G__40151,G__40152,G__40153,G__40154,G__40155,G__40156,G__40157,G__40158,G__40159,G__40160,G__40161,G__40162,G__40163));
}catch (e40148){if((e40148 instanceof Error)){
var e__38345__auto__ = e40148;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40148;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40173 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40174 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40175 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40176 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40177 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40178 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40179 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40180 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40181 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40182 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40183 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40184 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40185 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40186 = sci.impl.types.eval(arg13,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$14 ? f.cljs$core$IFn$_invoke$arity$14(G__40173,G__40174,G__40175,G__40176,G__40177,G__40178,G__40179,G__40180,G__40181,G__40182,G__40183,G__40184,G__40185,G__40186) : f.call(null,G__40173,G__40174,G__40175,G__40176,G__40177,G__40178,G__40179,G__40180,G__40181,G__40182,G__40183,G__40184,G__40185,G__40186));
}catch (e40172){if((e40172 instanceof Error)){
var e__38345__auto__ = e40172;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40172;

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
try{var G__40189 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40190 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40191 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40192 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40193 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40194 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40195 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40196 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40197 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40198 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40199 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40200 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40201 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40202 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40203 = sci.impl.types.eval(arg14,ctx,bindings);
var fexpr__40188 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40188.cljs$core$IFn$_invoke$arity$15 ? fexpr__40188.cljs$core$IFn$_invoke$arity$15(G__40189,G__40190,G__40191,G__40192,G__40193,G__40194,G__40195,G__40196,G__40197,G__40198,G__40199,G__40200,G__40201,G__40202,G__40203) : fexpr__40188.call(null,G__40189,G__40190,G__40191,G__40192,G__40193,G__40194,G__40195,G__40196,G__40197,G__40198,G__40199,G__40200,G__40201,G__40202,G__40203));
}catch (e40187){if((e40187 instanceof Error)){
var e__38345__auto__ = e40187;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40187;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40205 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40206 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40207 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40208 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40209 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40210 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40211 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40212 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40213 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40214 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40215 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40216 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40217 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40218 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40219 = sci.impl.types.eval(arg14,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$15 ? f.cljs$core$IFn$_invoke$arity$15(G__40205,G__40206,G__40207,G__40208,G__40209,G__40210,G__40211,G__40212,G__40213,G__40214,G__40215,G__40216,G__40217,G__40218,G__40219) : f.call(null,G__40205,G__40206,G__40207,G__40208,G__40209,G__40210,G__40211,G__40212,G__40213,G__40214,G__40215,G__40216,G__40217,G__40218,G__40219));
}catch (e40204){if((e40204 instanceof Error)){
var e__38345__auto__ = e40204;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40204;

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
var G__40238 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40239 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40240 = sci.impl.types.eval(arg14,ctx,bindings);
var G__40241 = sci.impl.types.eval(arg15,ctx,bindings);
var fexpr__40225 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40225.cljs$core$IFn$_invoke$arity$16 ? fexpr__40225.cljs$core$IFn$_invoke$arity$16(G__40226,G__40227,G__40228,G__40229,G__40230,G__40231,G__40232,G__40233,G__40234,G__40235,G__40236,G__40237,G__40238,G__40239,G__40240,G__40241) : fexpr__40225.call(null,G__40226,G__40227,G__40228,G__40229,G__40230,G__40231,G__40232,G__40233,G__40234,G__40235,G__40236,G__40237,G__40238,G__40239,G__40240,G__40241));
}catch (e40224){if((e40224 instanceof Error)){
var e__38345__auto__ = e40224;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40224;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40243 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40244 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40245 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40246 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40247 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40248 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40249 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40250 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40251 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40252 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40253 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40254 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40255 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40256 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40257 = sci.impl.types.eval(arg14,ctx,bindings);
var G__40258 = sci.impl.types.eval(arg15,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$16 ? f.cljs$core$IFn$_invoke$arity$16(G__40243,G__40244,G__40245,G__40246,G__40247,G__40248,G__40249,G__40250,G__40251,G__40252,G__40253,G__40254,G__40255,G__40256,G__40257,G__40258) : f.call(null,G__40243,G__40244,G__40245,G__40246,G__40247,G__40248,G__40249,G__40250,G__40251,G__40252,G__40253,G__40254,G__40255,G__40256,G__40257,G__40258));
}catch (e40242){if((e40242 instanceof Error)){
var e__38345__auto__ = e40242;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40242;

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
try{var G__40269 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40270 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40271 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40272 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40273 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40274 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40275 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40276 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40277 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40278 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40279 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40280 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40281 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40282 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40283 = sci.impl.types.eval(arg14,ctx,bindings);
var G__40284 = sci.impl.types.eval(arg15,ctx,bindings);
var G__40285 = sci.impl.types.eval(arg16,ctx,bindings);
var fexpr__40268 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40268.cljs$core$IFn$_invoke$arity$17 ? fexpr__40268.cljs$core$IFn$_invoke$arity$17(G__40269,G__40270,G__40271,G__40272,G__40273,G__40274,G__40275,G__40276,G__40277,G__40278,G__40279,G__40280,G__40281,G__40282,G__40283,G__40284,G__40285) : fexpr__40268.call(null,G__40269,G__40270,G__40271,G__40272,G__40273,G__40274,G__40275,G__40276,G__40277,G__40278,G__40279,G__40280,G__40281,G__40282,G__40283,G__40284,G__40285));
}catch (e40267){if((e40267 instanceof Error)){
var e__38345__auto__ = e40267;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40267;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40287 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40288 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40289 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40290 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40291 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40292 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40293 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40294 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40295 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40296 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40297 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40298 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40299 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40300 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40301 = sci.impl.types.eval(arg14,ctx,bindings);
var G__40302 = sci.impl.types.eval(arg15,ctx,bindings);
var G__40303 = sci.impl.types.eval(arg16,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$17 ? f.cljs$core$IFn$_invoke$arity$17(G__40287,G__40288,G__40289,G__40290,G__40291,G__40292,G__40293,G__40294,G__40295,G__40296,G__40297,G__40298,G__40299,G__40300,G__40301,G__40302,G__40303) : f.call(null,G__40287,G__40288,G__40289,G__40290,G__40291,G__40292,G__40293,G__40294,G__40295,G__40296,G__40297,G__40298,G__40299,G__40300,G__40301,G__40302,G__40303));
}catch (e40286){if((e40286 instanceof Error)){
var e__38345__auto__ = e40286;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40286;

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
try{var G__40310 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40311 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40312 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40313 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40314 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40315 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40316 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40317 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40318 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40319 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40320 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40321 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40322 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40323 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40324 = sci.impl.types.eval(arg14,ctx,bindings);
var G__40325 = sci.impl.types.eval(arg15,ctx,bindings);
var G__40326 = sci.impl.types.eval(arg16,ctx,bindings);
var G__40327 = sci.impl.types.eval(arg17,ctx,bindings);
var fexpr__40309 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40309.cljs$core$IFn$_invoke$arity$18 ? fexpr__40309.cljs$core$IFn$_invoke$arity$18(G__40310,G__40311,G__40312,G__40313,G__40314,G__40315,G__40316,G__40317,G__40318,G__40319,G__40320,G__40321,G__40322,G__40323,G__40324,G__40325,G__40326,G__40327) : fexpr__40309.call(null,G__40310,G__40311,G__40312,G__40313,G__40314,G__40315,G__40316,G__40317,G__40318,G__40319,G__40320,G__40321,G__40322,G__40323,G__40324,G__40325,G__40326,G__40327));
}catch (e40308){if((e40308 instanceof Error)){
var e__38345__auto__ = e40308;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40308;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40333 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40334 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40335 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40336 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40337 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40338 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40339 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40340 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40341 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40342 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40343 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40344 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40345 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40346 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40347 = sci.impl.types.eval(arg14,ctx,bindings);
var G__40348 = sci.impl.types.eval(arg15,ctx,bindings);
var G__40349 = sci.impl.types.eval(arg16,ctx,bindings);
var G__40350 = sci.impl.types.eval(arg17,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$18 ? f.cljs$core$IFn$_invoke$arity$18(G__40333,G__40334,G__40335,G__40336,G__40337,G__40338,G__40339,G__40340,G__40341,G__40342,G__40343,G__40344,G__40345,G__40346,G__40347,G__40348,G__40349,G__40350) : f.call(null,G__40333,G__40334,G__40335,G__40336,G__40337,G__40338,G__40339,G__40340,G__40341,G__40342,G__40343,G__40344,G__40345,G__40346,G__40347,G__40348,G__40349,G__40350));
}catch (e40328){if((e40328 instanceof Error)){
var e__38345__auto__ = e40328;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40328;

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
try{var G__40353 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40354 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40355 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40356 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40357 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40358 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40359 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40360 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40361 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40362 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40363 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40364 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40365 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40366 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40367 = sci.impl.types.eval(arg14,ctx,bindings);
var G__40368 = sci.impl.types.eval(arg15,ctx,bindings);
var G__40369 = sci.impl.types.eval(arg16,ctx,bindings);
var G__40370 = sci.impl.types.eval(arg17,ctx,bindings);
var G__40371 = sci.impl.types.eval(arg18,ctx,bindings);
var fexpr__40352 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__40352.cljs$core$IFn$_invoke$arity$19 ? fexpr__40352.cljs$core$IFn$_invoke$arity$19(G__40353,G__40354,G__40355,G__40356,G__40357,G__40358,G__40359,G__40360,G__40361,G__40362,G__40363,G__40364,G__40365,G__40366,G__40367,G__40368,G__40369,G__40370,G__40371) : fexpr__40352.call(null,G__40353,G__40354,G__40355,G__40356,G__40357,G__40358,G__40359,G__40360,G__40361,G__40362,G__40363,G__40364,G__40365,G__40366,G__40367,G__40368,G__40369,G__40370,G__40371));
}catch (e40351){if((e40351 instanceof Error)){
var e__38345__auto__ = e40351;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40351;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__40377 = sci.impl.types.eval(arg0,ctx,bindings);
var G__40378 = sci.impl.types.eval(arg1,ctx,bindings);
var G__40379 = sci.impl.types.eval(arg2,ctx,bindings);
var G__40380 = sci.impl.types.eval(arg3,ctx,bindings);
var G__40381 = sci.impl.types.eval(arg4,ctx,bindings);
var G__40382 = sci.impl.types.eval(arg5,ctx,bindings);
var G__40383 = sci.impl.types.eval(arg6,ctx,bindings);
var G__40384 = sci.impl.types.eval(arg7,ctx,bindings);
var G__40385 = sci.impl.types.eval(arg8,ctx,bindings);
var G__40386 = sci.impl.types.eval(arg9,ctx,bindings);
var G__40387 = sci.impl.types.eval(arg10,ctx,bindings);
var G__40388 = sci.impl.types.eval(arg11,ctx,bindings);
var G__40389 = sci.impl.types.eval(arg12,ctx,bindings);
var G__40390 = sci.impl.types.eval(arg13,ctx,bindings);
var G__40391 = sci.impl.types.eval(arg14,ctx,bindings);
var G__40392 = sci.impl.types.eval(arg15,ctx,bindings);
var G__40393 = sci.impl.types.eval(arg16,ctx,bindings);
var G__40394 = sci.impl.types.eval(arg17,ctx,bindings);
var G__40395 = sci.impl.types.eval(arg18,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$19 ? f.cljs$core$IFn$_invoke$arity$19(G__40377,G__40378,G__40379,G__40380,G__40381,G__40382,G__40383,G__40384,G__40385,G__40386,G__40387,G__40388,G__40389,G__40390,G__40391,G__40392,G__40393,G__40394,G__40395) : f.call(null,G__40377,G__40378,G__40379,G__40380,G__40381,G__40382,G__40383,G__40384,G__40385,G__40386,G__40387,G__40388,G__40389,G__40390,G__40391,G__40392,G__40393,G__40394,G__40395));
}catch (e40376){if((e40376 instanceof Error)){
var e__38345__auto__ = e40376;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__38345__auto__,this$);
} else {
throw e40376;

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
var tag__38347__auto__ = new cljs.core.Keyword(null,"tag","tag",-1290361223).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(expr));
var G__40396 = node__38346__auto__;
if(cljs.core.truth_(tag__38347__auto__)){
return cljs.core.with_meta(G__40396,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),tag__38347__auto__], null));
} else {
return G__40396;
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
}catch (e40401){if((e40401 instanceof Error)){
var e = e40401;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e,this$);
} else {
throw e40401;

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
var vec__40408 = expr;
var seq__40409 = cljs.core.seq(vec__40408);
var first__40410 = cljs.core.first(seq__40409);
var seq__40409__$1 = cljs.core.next(seq__40409);
var _ = first__40410;
var first__40410__$1 = cljs.core.first(seq__40409__$1);
var seq__40409__$2 = cljs.core.next(seq__40409__$1);
var bvec = first__40410__$1;
var body = seq__40409__$2;
if(((cljs.core.vector_QMARK_(bvec)) && (cljs.core.even_QMARK_(cljs.core.count(bvec))))){
var vars_STAR_ = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (sym){
if((sym instanceof cljs.core.Symbol)){
return cljs.core.second(sci.impl.resolve.lookup.cljs$core$IFn$_invoke$arity$5(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"bindings","bindings",1271397192),cljs.core.PersistentArrayMap.EMPTY),sym,false,null,true));
} else {
return null;
}
}),cljs.core.take_nth.cljs$core$IFn$_invoke$arity$2((2),bvec));
if(cljs.core.every_QMARK_((function (p1__40406_SHARP_){
var and__5160__auto__ = sci.impl.utils.var_QMARK_(p1__40406_SHARP_);
if(and__5160__auto__){
return sci.impl.vars.dynamic_QMARK_(p1__40406_SHARP_);
} else {
return and__5160__auto__;
}
}),vars_STAR_)){
cljs.core.run_BANG_((function (p1__40407_SHARP_){
return sci.impl.vars.setThreadBound(p1__40407_SHARP_,true);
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
}catch (e40413){var e = e40413;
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
var G__40727 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,cljs.core.first(vs),sci.impl.types.eval(cljs.core.first(es),ctx__$1,bindings));
var G__40728 = cljs.core.next(vs);
var G__40729 = cljs.core.next(es);
m = G__40727;
vs = G__40728;
es = G__40729;
continue;
} else {
return m;
}
break;
}
})());

try{return sci.impl.types.eval(body__$1,ctx__$1,bindings);
}catch (e40414){var e = e40414;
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
var G__40415 = f;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"deftype*","deftype*",962659890,null),G__40415)){
return sci.impl.deftype.analyze_deftype_STAR_(ctx,expr,top_level_QMARK_);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,".",".",1975675962,null),G__40415)){
return sci.impl.analyzer.expand_dot_STAR__STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"and","and",668631710,null),G__40415)){
return sci.impl.analyzer.return_and(ctx,expr,cljs.core.rest(expr));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"import","import",241030818,null),G__40415)){
return sci.impl.analyzer.analyze_import(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"fn*","fn*",-752876845,null),G__40415)){
return sci.impl.analyzer.analyze_fn_STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"if","if",1181717262,null),G__40415)){
return sci.impl.analyzer.return_if(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"loop*","loop*",615029416,null),G__40415)){
return sci.impl.analyzer.analyze_loop_STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"do","do",1686842252,null),G__40415)){
return sci.impl.analyzer.return_do(ctx,expr,cljs.core.rest(expr));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"expand-constructor","expand-constructor",-343741576,null),G__40415)){
return sci.impl.analyzer.expand_constructor(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"def","def",597100991,null),G__40415)){
return sci.impl.analyzer.analyze_def(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),G__40415)){
return sci.impl.analyzer.analyze_quote(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"let*","let*",1920721458,null),G__40415)){
return sci.impl.analyzer.analyze_let_STAR_(ctx,expr,cljs.core.second(expr),cljs.core.nnext(expr));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"expand-dot*","expand-dot*",-1946890561,null),G__40415)){
return sci.impl.analyzer.expand_dot_STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"ns","ns",2082130287,null),G__40415)){
return sci.impl.analyzer.analyze_ns_form(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol("clojure.core","import*","clojure.core/import*",-900668658,null),G__40415)){
return sci.impl.analyzer.analyze_import(ctx,cljs.core.with_meta(cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"import","import",241030818,null),cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.symbol,cljs.core.rest(expr))),cljs.core.meta(expr)));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"case*","case*",-1938255072,null),G__40415)){
return sci.impl.analyzer.analyze_case_STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"set!","set!",250714521,null),G__40415)){
return sci.impl.analyzer.analyze_set_BANG_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"recur","recur",1202958259,null),G__40415)){
var children = sci.impl.analyzer.analyze_children(sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx),cljs.core.rest(expr));
var node = sci.impl.analyzer.return_recur(ctx,expr,children);
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"recur","recur",-437573268),children], null));
} else {
return n__32207__auto__;
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"new","new",-444906321,null),G__40415)){
return sci.impl.analyzer.analyze_new(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"var","var",870848730,null),G__40415)){
return sci.impl.analyzer.analyze_var(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"lazy-seq","lazy-seq",489632906,null),G__40415)){
return sci.impl.analyzer.analyze_lazy_seq(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"throw","throw",595905694,null),G__40415)){
return sci.impl.analyzer.analyze_throw(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"try","try",-1273693247,null),G__40415)){
return sci.impl.analyzer.analyze_try(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"or","or",1876275696,null),G__40415)){
return sci.impl.analyzer.return_or(ctx,expr,cljs.core.rest(expr));
} else {
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__40415))));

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
var m__38970__auto__ = m;
var loc__38971__auto__ = (cljs.core.truth_((function (){var and__5160__auto__ = top_level_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = m__38970__auto__;
if(cljs.core.truth_(and__5160__auto____$1)){
return new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(m__38970__auto__);
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"column","column",2078222095).cljs$core$IFn$_invoke$arity$1(m__38970__auto__),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(m__38970__auto__)], null):null);
if(cljs.core.truth_(loc__38971__auto__)){
(sci.impl.utils._STAR_top_level_location_STAR_ = loc__38971__auto__);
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
var vec__40430 = f__$1;
var class$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__40430,(0),null);
var method_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__40430,(1),null);
var last_path = cljs.core.last(method_path);
var ctor_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("",last_path);
var method_len = cljs.core.count(method_path);
var subpath = method_path.slice((0),(method_len - (1)));
var lookup_fn = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),method_len))?cljs.core.constantly([class$,last_path]):(function (){
return [sci.impl.interop.get_static_fields(class$,subpath),last_path];
}));
var vec__40433 = (function (){try{return lookup_fn();
}catch (e40436){var ___$1 = e40436;
return null;
}})();
var class$__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__40433,(0),null);
var method_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__40433,(1),null);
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
}catch (e40437){var e = e40437;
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
var v = (function (){var _STAR_ctx_STAR__orig_val__40443 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__40444 = ctx;
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__40444);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$4(f__$3,expr,new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx),cljs.core.rest(expr));
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__40443);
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
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),f__$2,children,stack], null));
} else {
return n__32207__auto__;
}
} else {
var temp__5823__auto____$1 = new cljs.core.Keyword("sci.impl","op","sci.impl/op",950953978).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(f__$1));
if(cljs.core.truth_(temp__5823__auto____$1)){
var op = temp__5823__auto____$1;
var G__40450 = op;
var G__40450__$1 = (((G__40450 instanceof cljs.core.Keyword))?G__40450.fqn:null);
switch (G__40450__$1) {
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
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-var","call-var",-1567210009),f__$1,children,stack], null));
} else {
return n__32207__auto__;
}
} else {
if(cljs.core.fn_QMARK_(f__$1)){
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),f__$1,children,stack], null));
} else {
return n__32207__auto__;
}
} else {
return node;

}
}
}
}
}
}
}catch (e40442){if((e40442 instanceof Error)){
var e = e40442;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$3(ctx,e,(function (){var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,f_meta);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return null;
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
})());
} else {
throw e40442;

}
}
}
}
} else {
if((f_STAR_ instanceof cljs.core.Keyword)){
var children = sci.impl.analyzer.analyze_children(ctx,cljs.core.rest(expr));
var ccount = cljs.core.count(children);
var G__40452 = ccount;
switch (G__40452) {
case (1):
var arg = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(0));
var n__32207__auto__ = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return f_STAR_.cljs$core$IFn$_invoke$arity$1(sci.impl.types.eval(arg,ctx__$1,bindings));
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),cljs.core.get,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [arg,f_STAR_], null),null], null));
} else {
return n__32207__auto__;
}

break;
case (2):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(1));
var n__32207__auto__ = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return f_STAR_.cljs$core$IFn$_invoke$arity$2(sci.impl.types.eval(arg0,ctx__$1,bindings),sci.impl.types.eval(arg1,ctx__$1,bindings));
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),cljs.core.get,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [arg0,f_STAR_,arg1], null),null], null));
} else {
return n__32207__auto__;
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
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-node","call-node",512605698),f,children,stack], null));
} else {
return n__32207__auto__;
}
}

}
}
}catch (e40425){var e = e40425;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$3(ctx,e,sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return null;
}),sci.impl.utils.make_stack.cljs$core$IFn$_invoke$arity$1(m),(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null)));
}}finally {if(cljs.core.truth_(loc__38971__auto__)){
(sci.impl.utils._STAR_top_level_location_STAR_ = null);
} else {
}
}});
sci.impl.analyzer.map_fn = (function sci$impl$analyzer$map_fn(children_count){
if((children_count <= (16))){
return (function() { 
var G__40732__delegate = function (rest__40460_SHARP_){
return cljs.core.PersistentArrayMap.createWithCheck(cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(rest__40460_SHARP_));
};
var G__40732 = function (var_args){
var rest__40460_SHARP_ = null;
if (arguments.length > 0) {
var G__40733__i = 0, G__40733__a = new Array(arguments.length -  0);
while (G__40733__i < G__40733__a.length) {G__40733__a[G__40733__i] = arguments[G__40733__i + 0]; ++G__40733__i;}
  rest__40460_SHARP_ = new cljs.core.IndexedSeq(G__40733__a,0,null);
} 
return G__40732__delegate.call(this,rest__40460_SHARP_);};
G__40732.cljs$lang$maxFixedArity = 0;
G__40732.cljs$lang$applyTo = (function (arglist__40734){
var rest__40460_SHARP_ = cljs.core.seq(arglist__40734);
return G__40732__delegate(rest__40460_SHARP_);
});
G__40732.cljs$core$IFn$_invoke$arity$variadic = G__40732__delegate;
return G__40732;
})()
;
} else {
return (function() { 
var G__40735__delegate = function (rest__40462_SHARP_){
return cljs.core.PersistentHashMap.createWithCheck(cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(rest__40462_SHARP_));
};
var G__40735 = function (var_args){
var rest__40462_SHARP_ = null;
if (arguments.length > 0) {
var G__40736__i = 0, G__40736__a = new Array(arguments.length -  0);
while (G__40736__i < G__40736__a.length) {G__40736__a[G__40736__i] = arguments[G__40736__i + 0]; ++G__40736__i;}
  rest__40462_SHARP_ = new cljs.core.IndexedSeq(G__40736__a,0,null);
} 
return G__40735__delegate.call(this,rest__40462_SHARP_);};
G__40735.cljs$lang$maxFixedArity = 0;
G__40735.cljs$lang$applyTo = (function (arglist__40737){
var rest__40462_SHARP_ = cljs.core.seq(arglist__40737);
return G__40735__delegate(rest__40462_SHARP_);
});
G__40735.cljs$core$IFn$_invoke$arity$variadic = G__40735__delegate;
return G__40735;
})()
;
}
});
sci.impl.analyzer.return_map = (function sci$impl$analyzer$return_map(ctx,the_map,analyzed_children){
var mf = sci.impl.analyzer.map_fn(cljs.core.count(analyzed_children));
var node = sci.impl.analyzer.return_call(ctx,the_map,mf,analyzed_children,null,null);
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),mf,analyzed_children,null], null));
} else {
return n__32207__auto__;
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
var n__32207__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__32207__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),f2,analyzed_children,null], null));
} else {
return n__32207__auto__;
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
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.js_obj,cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(ks__$1,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__40478_SHARP_){
return sci.impl.types.eval(p1__40478_SHARP_,ctx__$1,bindings);
}),vs__$1)));
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
var vs = sci.impl.analyzer.analyze_children(ctx,v);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var arr = [];
cljs.core.run_BANG_((function (p1__40479_SHARP_){
return arr.push(sci.impl.types.eval(p1__40479_SHARP_,ctx__$1,bindings));
}),vs);

return arr;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
});
sci.impl.analyzer.analyze = (function sci$impl$analyzer$analyze(var_args){
var G__40488 = arguments.length;
switch (G__40488) {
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
var G__40739__delegate = function (rest__40482_SHARP_){
return cljs.core.PersistentHashSet.createWithCheck(cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(rest__40482_SHARP_));
};
var G__40739 = function (var_args){
var rest__40482_SHARP_ = null;
if (arguments.length > 0) {
var G__40740__i = 0, G__40740__a = new Array(arguments.length -  0);
while (G__40740__i < G__40740__a.length) {G__40740__a[G__40740__i] = arguments[G__40740__i + 0]; ++G__40740__i;}
  rest__40482_SHARP_ = new cljs.core.IndexedSeq(G__40740__a,0,null);
} 
return G__40739__delegate.call(this,rest__40482_SHARP_);};
G__40739.cljs$lang$maxFixedArity = 0;
G__40739.cljs$lang$applyTo = (function (arglist__40741){
var rest__40482_SHARP_ = cljs.core.seq(arglist__40741);
return G__40739__delegate(rest__40482_SHARP_);
});
G__40739.cljs$core$IFn$_invoke$arity$variadic = G__40739__delegate;
return G__40739;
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
