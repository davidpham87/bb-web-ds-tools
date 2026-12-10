import "./cljs_env.js";
import "./cljs.core.js";
import "./sci.impl.evaluator.js";
import "./sci.impl.protocols.js";
import "./sci.impl.types.js";
import "./sci.impl.utils.js";
import "./sci.impl.vars.js";
goog.provide('sci.impl.jit');
sci.impl.jit.enabled = cljs.core.volatile_BANG_(null);
/**
 * Debug: when true, compiled template sources accumulate in last-srcs.
 *   Never enable in production - unbounded growth.
 */
sci.impl.jit.collect_srcs_QMARK_ = cljs.core.volatile_BANG_(false);
/**
 * Debug: JS sources of compiled templates, only when collect-srcs? is on.
 */
sci.impl.jit.last_srcs = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
/**
 * When true, compile-template rethrows an emitter exception instead of
 *   falling back to the interpreter. Off in production (a compile failure
 *   must never break evaluation); ON in tests, so an emitter bug surfaces as
 *   a failure instead of hiding behind a silent, still-correct fallback.
 */
sci.impl.jit.strict_compile_QMARK_ = cljs.core.volatile_BANG_(false);
sci.impl.jit.enable_BANG_ = (function sci$impl$jit$enable_BANG_(){
cljs.core.vreset_BANG_(sci.impl.jit.enabled,sci.impl.types.js_eval_available);

return cljs.core.deref(sci.impl.jit.enabled);
});
sci.impl.jit.disable_BANG_ = (function sci$impl$jit$disable_BANG_(){
return cljs.core.vreset_BANG_(sci.impl.jit.enabled,false);
});
sci.impl.jit.enabled_QMARK_ = (function sci$impl$jit$enabled_QMARK_(){
var and__5160__auto__ = cljs.core.deref(sci.impl.types.jit_enabled);
if(and__5160__auto__){
var temp__5827__auto__ = cljs.core.deref(sci.impl.jit.enabled);
if((temp__5827__auto__ == null)){
return cljs.core.vreset_BANG_(sci.impl.jit.enabled,sci.impl.types.js_eval_available);
} else {
var e = temp__5827__auto__;
return e;
}
} else {
return and__5160__auto__;
}
});
sci.impl.jit.helpers = (function (){var obj36292 = ({"d":cljs.core.deref,"s":sci.impl.utils.recur,"tw":(function (ctx,e,stack){
if((stack == null)){
return e;
} else {
try{return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$3(ctx,e,sci.impl.types.__GT_NodeR(null,stack,null));
}catch (e36293){var e2 = e36293;
return e2;
}}
}),"sit":(function (v){
return (sci.impl.utils._STAR_in_try_STAR_ = v);
}),"ev":(function (node,ctx,b){
return sci.impl.types.eval(node,ctx,b);
}),"git":(function (){
return sci.impl.utils._STAR_in_try_STAR_;
}),"g":sci.impl.vars.var_epoch,"cs":(function (idx_map,v){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(idx_map,v,(-1));
}),"tc":(function (ctx,b,body,catches,sci_error,e){
return sci.impl.evaluator.eval_catches(ctx,b,body,catches,sci_error,e);
}),"re":(function (ctx,e,stack){
if((stack == null)){
throw e;
} else {
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$3(ctx,e,sci.impl.types.__GT_NodeR(null,stack,null));
}
})});
return obj36292;
})();
sci.impl.jit.interpret = "H.ev";
sci.impl.jit.deref_var = "H.d";
sci.impl.jit.recur_sentinel = "H.s";
sci.impl.jit.mutation_epoch = "H.g";
sci.impl.jit.case_branch_index = "H.cs";
sci.impl.jit.rethrow_located = "H.re";
sci.impl.jit.read_in_try = "H.git";
sci.impl.jit.write_in_try = "H.sit";
sci.impl.jit.catch_dispatch = "H.tc";
sci.impl.jit.wrap_at_site = "H.tw";
sci.impl.jit.max_call_arity = (8);
sci.impl.jit.call_ast_QMARK_ = (function sci$impl$jit$call_ast_QMARK_(op){
var G__36306 = op;
var G__36306__$1 = (((G__36306 instanceof cljs.core.Keyword))?G__36306.fqn:null);
switch (G__36306__$1) {
case "call-direct":
case "call-var":
case "call-bind":
case "call-node":
return true;

break;
default:
return false;

}
});
/**
 * Resolve a child (node or constant) to a walkable AST vector.
 */
sci.impl.jit.__GT_ast = (function sci$impl$jit$__GT_ast(x){
if((x instanceof sci.impl.types.BindingNode)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"binding","binding",539932593),x.idx], null);
} else {
if((x instanceof sci.impl.types.NodeR)){
var a = x.ast;
if(cljs.core.truth_((function (){var and__5160__auto__ = a;
if(cljs.core.truth_(and__5160__auto__)){
if(cljs.core.truth_(sci.impl.jit.call_ast_QMARK_(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0))))){
return (cljs.core.count(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(2))) <= sci.impl.jit.max_call_arity);
} else {
return true;
}
} else {
return and__5160__auto__;
}
})())){
return a;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"escape","escape",-991601952),x], null);
}
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"const","const",1709929842),x], null);

}
}
});
/**
 * True when compiling x needs no B array: every subtree compiles (no
 *   interpreter escape) and none of it hands bindings to the runtime.
 */
sci.impl.jit.escape_free_QMARK_ = (function sci$impl$jit$escape_free_QMARK_(x){
var vec__36307 = sci.impl.jit.__GT_ast(x);
var op = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36307,(0),null);
var x1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36307,(1),null);
var x2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36307,(2),null);
var x3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36307,(3),null);
var x4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36307,(4),null);
var G__36310 = op;
var G__36310__$1 = (((G__36310 instanceof cljs.core.Keyword))?G__36310.fqn:null);
switch (G__36310__$1) {
case "const":
case "binding":
return true;

break;
case "escape":
return false;

break;
case "if":
var and__5160__auto__ = (sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1 ? sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1(x1) : sci.impl.jit.escape_free_QMARK_.call(null,x1));
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = (sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1 ? sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1(x2) : sci.impl.jit.escape_free_QMARK_.call(null,x2));
if(cljs.core.truth_(and__5160__auto____$1)){
return (sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1 ? sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1(x3) : sci.impl.jit.escape_free_QMARK_.call(null,x3));
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}

break;
case "do":
return cljs.core.every_QMARK_(sci.impl.jit.escape_free_QMARK_,x1);

break;
case "let":
var and__5160__auto__ = cljs.core.every_QMARK_(sci.impl.jit.escape_free_QMARK_,x2);
if(and__5160__auto__){
return (sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1 ? sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1(x3) : sci.impl.jit.escape_free_QMARK_.call(null,x3));
} else {
return and__5160__auto__;
}

break;
case "recur":
return cljs.core.every_QMARK_(sci.impl.jit.escape_free_QMARK_,x1);

break;
case "or":
case "and":
return cljs.core.every_QMARK_(sci.impl.jit.escape_free_QMARK_,x1);

break;
case "call-direct":
case "call-var":
case "call-bind":
return cljs.core.every_QMARK_(sci.impl.jit.escape_free_QMARK_,x2);

break;
case "call-node":
var and__5160__auto__ = (sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1 ? sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1(x1) : sci.impl.jit.escape_free_QMARK_.call(null,x1));
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.every_QMARK_(sci.impl.jit.escape_free_QMARK_,x2);
} else {
return and__5160__auto__;
}

break;
case "iget":
return (sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1 ? sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1(x1) : sci.impl.jit.escape_free_QMARK_.call(null,x1));

break;
case "iset":
var and__5160__auto__ = (sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1 ? sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1(x1) : sci.impl.jit.escape_free_QMARK_.call(null,x1));
if(cljs.core.truth_(and__5160__auto__)){
return (sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1 ? sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1(x3) : sci.impl.jit.escape_free_QMARK_.call(null,x3));
} else {
return and__5160__auto__;
}

break;
case "imeth":
var and__5160__auto__ = (sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1 ? sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1(x1) : sci.impl.jit.escape_free_QMARK_.call(null,x1));
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.every_QMARK_(sci.impl.jit.escape_free_QMARK_,x3);
} else {
return and__5160__auto__;
}

break;
case "case":
var and__5160__auto__ = (sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1 ? sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1(x1) : sci.impl.jit.escape_free_QMARK_.call(null,x1));
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = cljs.core.every_QMARK_(sci.impl.jit.escape_free_QMARK_,x3);
if(and__5160__auto____$1){
return (sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1 ? sci.impl.jit.escape_free_QMARK_.cljs$core$IFn$_invoke$arity$1(x4) : sci.impl.jit.escape_free_QMARK_.call(null,x4));
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}

break;
case "jsctor":
return cljs.core.every_QMARK_(sci.impl.jit.escape_free_QMARK_,x2);

break;
case "jsstatic":
return cljs.core.every_QMARK_(sci.impl.jit.escape_free_QMARK_,x3);

break;
case "mkfn":
return true;

break;
case "vderef":
return true;

break;
default:
return false;

}
});

/**
* @constructor
*/
sci.impl.jit.EmitterState = (function (lines,consts,stacks,tmp,stack_idx,locals,tbl_ref,const_idx){
this.lines = lines;
this.consts = consts;
this.stacks = stacks;
this.tmp = tmp;
this.stack_idx = stack_idx;
this.locals = locals;
this.tbl_ref = tbl_ref;
this.const_idx = const_idx;
});

(sci.impl.jit.EmitterState.getBasis = (function (){
return new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"lines","lines",940365746,null),new cljs.core.Symbol(null,"consts","consts",-1969032349,null),new cljs.core.Symbol(null,"stacks","stacks",1183898117,null),cljs.core.with_meta(new cljs.core.Symbol(null,"tmp","tmp",808616423,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"stack-idx","stack-idx",-1911980903,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),new cljs.core.Symbol(null,"locals","locals",-2119139986,null),cljs.core.with_meta(new cljs.core.Symbol(null,"tbl-ref","tbl-ref",-506017929,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),new cljs.core.Symbol(null,"const-idx","const-idx",-287841309,null)], null);
}));

(sci.impl.jit.EmitterState.cljs$lang$type = true);

(sci.impl.jit.EmitterState.cljs$lang$ctorStr = "sci.impl.jit/EmitterState");

(sci.impl.jit.EmitterState.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"sci.impl.jit/EmitterState");
}));

/**
 * Positional factory function for sci.impl.jit/EmitterState.
 */
sci.impl.jit.__GT_EmitterState = (function sci$impl$jit$__GT_EmitterState(lines,consts,stacks,tmp,stack_idx,locals,tbl_ref,const_idx){
return (new sci.impl.jit.EmitterState(lines,consts,stacks,tmp,stack_idx,locals,tbl_ref,const_idx));
});

sci.impl.jit.line_BANG_ = (function sci$impl$jit$line_BANG_(st,s){
st.lines.push(s);

return null;
});
/**
 * Emit one JS statement from string fragments.
 */
sci.impl.jit.stmt_BANG_ = (function sci$impl$jit$stmt_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___37194 = arguments.length;
var i__5898__auto___37195 = (0);
while(true){
if((i__5898__auto___37195 < len__5897__auto___37194)){
args__5903__auto__.push((arguments[i__5898__auto___37195]));

var G__37197 = (i__5898__auto___37195 + (1));
i__5898__auto___37195 = G__37197;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (st,parts){
return sci.impl.jit.line_BANG_(st,cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,parts));
}));

(sci.impl.jit.stmt_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(sci.impl.jit.stmt_BANG_.cljs$lang$applyTo = (function (seq36333){
var G__36334 = cljs.core.first(seq36333);
var seq36333__$1 = cljs.core.next(seq36333);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__36334,seq36333__$1);
}));

sci.impl.jit.tmp_BANG_ = (function sci$impl$jit$tmp_BANG_(st){
var n = st.tmp;
(st.tmp = (n + (1)));

return (""+"t"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(n));
});
sci.impl.jit.const_BANG_ = (function sci$impl$jit$const_BANG_(st,v){
var m = st.const_idx;
var hit = m.get(v);
if((!((hit == null)))){
return (""+"c"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(hit));
} else {
var c = st.consts;
var idx = c.length;
c.push(v);

m.set(v,idx);

return (""+"c"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(idx));
}
});
sci.impl.jit.slot = (function sci$impl$jit$slot(st,idx){
if(st.locals){
return (""+"b"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(idx));
} else {
return (""+"B["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(idx)+"]");
}
});
/**
 * Intern a call's stack map into the template's stack table, returning
 *   its index. Only stacks that are guaranteed to WRAP are interned (line
 *   and column present): rethrow-with-location-of-node passes through
 *   otherwise, and the interpreter's next enclosing catch wraps instead —
 *   which in the flat one-catch-per-template model is the ambient site, so
 *   a passthrough stack returns the ambient index rather than shadowing it.
 *   With this invariant the flat model reproduces the interpreter's catch
 *   nesting exactly: the innermost open SITED call is always the one whose
 *   location wins.
 */
sci.impl.jit.intern_stack_BANG_ = (function sci$impl$jit$intern_stack_BANG_(st,stack,amb){
if(cljs.core.truth_((function (){var and__5160__auto__ = (!((stack == null)));
if(and__5160__auto__){
var and__5160__auto____$1 = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(stack);
if(cljs.core.truth_(and__5160__auto____$1)){
return new cljs.core.Keyword(null,"column","column",2078222095).cljs$core$IFn$_invoke$arity$1(stack);
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())){
var stacks = st.stacks;
stacks.push(stack);

return (stacks.length - (1));
} else {
return amb;
}
});
sci.impl.jit.assert_stack_BANG_ = (function sci$impl$jit$assert_stack_BANG_(st,idx){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(idx,st.stack_idx)){
return null;
} else {
(st.stack_idx = idx);

return sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["s=",idx,";"], 0));
}
});
sci.impl.jit.invalidate_stack_BANG_ = (function sci$impl$jit$invalidate_stack_BANG_(st){
return (st.stack_idx = null);
});
sci.impl.jit.truthy = (function sci$impl$jit$truthy(e){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e)+"!=null&&"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e)+"!==false)");
});

/**
 * Capture e in a temp unless it is immutable (const ref, temp, literal).
 *   Used where evaluation order relative to later statements matters.
 */
sci.impl.jit.spill = (function sci$impl$jit$spill(st,e){
if(cljs.core.truth_(cljs.core.re_matches(/c\d+|t\d+|null|true|false|\(-?[0-9.e+-]+\)/,e))){
return e;
} else {
var t = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",t,"=",e,";"], 0));

return t;
}
});
/**
 * Emit into a spill under ambient stack index amb, restoring s afterwards
 *   (a nested call moves it; its try closes when the spill statement ends).
 */
sci.impl.jit.emit_arg = (function sci$impl$jit$emit_arg(st,amb,x){
var e = sci.impl.jit.spill(st,(sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(st,amb,x) : sci.impl.jit.emit_expr.call(null,st,amb,x)));
sci.impl.jit.assert_stack_BANG_(st,amb);

return e;
});
sci.impl.jit.join_args = (function sci$impl$jit$join_args(args){
return cljs.core.to_array(args).join(",");
});
/**
 * A JS call expression f(arg1,arg2,...); f and args are JS fragments.
 */
sci.impl.jit.js_call = (function sci$impl$jit$js_call(var_args){
var args__5903__auto__ = [];
var len__5897__auto___37203 = arguments.length;
var i__5898__auto___37204 = (0);
while(true){
if((i__5898__auto___37204 < len__5897__auto___37203)){
args__5903__auto__.push((arguments[i__5898__auto___37204]));

var G__37205 = (i__5898__auto___37204 + (1));
i__5898__auto___37204 = G__37205;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return sci.impl.jit.js_call.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(sci.impl.jit.js_call.cljs$core$IFn$_invoke$arity$variadic = (function (f,args){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(f)+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(args))+")");
}));

(sci.impl.jit.js_call.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(sci.impl.jit.js_call.cljs$lang$applyTo = (function (seq36430){
var G__36431 = cljs.core.first(seq36430);
var seq36430__$1 = cljs.core.next(seq36430);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__36431,seq36430__$1);
}));

/**
 * Arity-specific invoke fn of a multi-arity CLJS fn, when present.
 *   Property access in CLJS source, so it survives advanced renaming.
 */
sci.impl.jit.arity_impl = (function sci$impl$jit$arity_impl(f,n){
var G__36465 = n;
switch (G__36465) {
case (0):
return f.cljs$core$IFn$_invoke$arity$0;

break;
case (1):
return f.cljs$core$IFn$_invoke$arity$1;

break;
case (2):
return f.cljs$core$IFn$_invoke$arity$2;

break;
case (3):
return f.cljs$core$IFn$_invoke$arity$3;

break;
case (4):
return f.cljs$core$IFn$_invoke$arity$4;

break;
case (5):
return f.cljs$core$IFn$_invoke$arity$5;

break;
case (6):
return f.cljs$core$IFn$_invoke$arity$6;

break;
case (7):
return f.cljs$core$IFn$_invoke$arity$7;

break;
case (8):
return f.cljs$core$IFn$_invoke$arity$8;

break;
default:
return null;

}
});
sci.impl.jit.op_gens_1 = (function (){var G__36466 = (new Map());
G__36466.set(cljs.core.inc,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"+1)");
}));

G__36466.set(cljs.core.dec,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"-1)");
}));

G__36466.set(cljs.core.unchecked_inc,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"+1)");
}));

G__36466.set(cljs.core.unchecked_dec,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"-1)");
}));

G__36466.set(cljs.core.zero_QMARK_,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"===0)");
}));

G__36466.set(cljs.core.pos_QMARK_,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+">0)");
}));

G__36466.set(cljs.core.neg_QMARK_,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"<0)");
}));

G__36466.set(cljs.core.nil_QMARK_,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"==null)");
}));

G__36466.set(cljs.core.not,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"==null||"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"===false)");
}));

return G__36466;
})();
sci.impl.jit.bin_op = (function sci$impl$jit$bin_op(op){
return (function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(op)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(1)))+")");
});
});
sci.impl.jit.op_gens_2 = (function (){var G__36487 = (new Map());
G__36487.set(cljs.core._PLUS_,sci.impl.jit.bin_op("+"));

G__36487.set(cljs.core._,sci.impl.jit.bin_op("-"));

G__36487.set(cljs.core._STAR_,sci.impl.jit.bin_op("*"));

G__36487.set(cljs.core.unchecked_add,sci.impl.jit.bin_op("+"));

G__36487.set(cljs.core.unchecked_subtract,sci.impl.jit.bin_op("-"));

G__36487.set(cljs.core.unchecked_multiply,sci.impl.jit.bin_op("*"));

G__36487.set(cljs.core._LT_,sci.impl.jit.bin_op("<"));

G__36487.set(cljs.core._GT_,sci.impl.jit.bin_op(">"));

G__36487.set(cljs.core._LT__EQ_,sci.impl.jit.bin_op("<="));

G__36487.set(cljs.core._GT__EQ_,sci.impl.jit.bin_op(">="));

return G__36487;
})();
sci.impl.jit.eq_eq = cljs.core._EQ__EQ_;
sci.impl.jit.eq_eq_gen = sci.impl.jit.bin_op("===");
sci.impl.jit.n_op = (function sci$impl$jit$n_op(op){
return (function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.to_array(a).join(op))+")");
});
});
sci.impl.jit.op_gens_n = (function (){var G__36531 = (new Map());
G__36531.set(cljs.core._PLUS_,sci.impl.jit.n_op("+"));

G__36531.set(cljs.core._,sci.impl.jit.n_op("-"));

G__36531.set(cljs.core._STAR_,sci.impl.jit.n_op("*"));

G__36531.set(cljs.core.unchecked_add,sci.impl.jit.n_op("+"));

G__36531.set(cljs.core.unchecked_subtract,sci.impl.jit.n_op("-"));

G__36531.set(cljs.core.unchecked_multiply,sci.impl.jit.n_op("*"));

return G__36531;
})();
sci.impl.jit.op_gen = (function sci$impl$jit$op_gen(f,n){
var G__36532 = n;
switch (G__36532) {
case (1):
return sci.impl.jit.op_gens_1.get(f);

break;
case (2):
return sci.impl.jit.op_gens_2.get(f);

break;
default:
if((n > (2))){
return sci.impl.jit.op_gens_n.get(f);
} else {
return null;
}

}
});
sci.impl.jit.emit_call = (function sci$impl$jit$emit_call(st,amb,p__36557){
var vec__36558 = p__36557;
var op = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36558,(0),null);
var callee = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36558,(1),null);
var children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36558,(2),null);
var stack = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36558,(3),null);
var n = cljs.core.count(children);
var idx = sci.impl.jit.intern_stack_BANG_(st,stack,amb);
sci.impl.jit.assert_stack_BANG_(st,idx);

var G__36561 = op;
var G__36561__$1 = (((G__36561 instanceof cljs.core.Keyword))?G__36561.fqn:null);
switch (G__36561__$1) {
case "call-direct":
var gen = (((callee === sci.impl.jit.eq_eq))?((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((2),n)) && (cljs.core.every_QMARK_((function (p1__36533_SHARP_){
var G__36562 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(sci.impl.jit.__GT_ast(p1__36533_SHARP_),(0));
var G__36562__$1 = (((G__36562 instanceof cljs.core.Keyword))?G__36562.fqn:null);
switch (G__36562__$1) {
case "binding":
case "const":
return true;

break;
default:
return false;

}
}),children))))?sci.impl.jit.eq_eq_gen:null):sci.impl.jit.op_gen(callee,n));
var head = (cljs.core.truth_(gen)?null:sci.impl.jit.const_BANG_(st,(function (){var or__5162__auto__ = sci.impl.jit.arity_impl(callee,n);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return callee;
}
})()));
var args = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__36534_SHARP_){
return sci.impl.jit.emit_arg(st,idx,p1__36534_SHARP_);
}),children);
if(cljs.core.truth_(gen)){
return (gen.cljs$core$IFn$_invoke$arity$1 ? gen.cljs$core$IFn$_invoke$arity$1(args) : gen.call(null,args));
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(head)+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(args))+")");
}

break;
default:
var head = (function (){var G__36563 = op;
var G__36563__$1 = (((G__36563 instanceof cljs.core.Keyword))?G__36563.fqn:null);
switch (G__36563__$1) {
case "call-var":
var cache = sci.impl.jit.const_BANG_(st,[null,(-1)]);
var var_ref = sci.impl.jit.const_BANG_(st,callee);
var deref_tmp = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",deref_tmp,";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["if(",cache,"[1]===",sci.impl.jit.mutation_epoch,"[0]){",deref_tmp,"=",cache,"[0];}else{",deref_tmp,"=",sci.impl.jit.deref_var,"(",var_ref,");",cache,"[0]=",deref_tmp,";",cache,"[1]=",sci.impl.jit.mutation_epoch,"[0];}"], 0));

return deref_tmp;

break;
case "call-bind":
return sci.impl.jit.spill(st,sci.impl.jit.slot(st,callee));

break;
case "call-node":
return sci.impl.jit.emit_arg(st,idx,callee);

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__36563__$1))));

}
})();
var args = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__36535_SHARP_){
return sci.impl.jit.emit_arg(st,idx,p1__36535_SHARP_);
}),children);
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((2),n)) && (((cljs.core.keyword_identical_QMARK_(op,new cljs.core.Keyword(null,"call-var","call-var",-1567210009))) && ((cljs.core.deref(callee) === sci.impl.protocols.instance_impl)))))){
var impl = sci.impl.jit.const_BANG_(st,sci.impl.protocols.instance_impl);
var clazz = sci.impl.jit.spill(st,cljs.core.nth.cljs$core$IFn$_invoke$arity$2(args,(0)));
var x = sci.impl.jit.spill(st,cljs.core.nth.cljs$core$IFn$_invoke$arity$2(args,(1)));
return (""+"(("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(head)+"==="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(impl)+"&&typeof "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clazz)+"===\"function\")?("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)+" instanceof "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clazz)+"):"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(head)+".call(null,"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clazz)+","+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)+"))");
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(head)+".call("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(cljs.core.cons("null",args)))+")");
}

}
});
/**
 * Short-circuit chain for or/and into temp t via nested ifs.
 */
sci.impl.jit.emit_chain = (function sci$impl$jit$emit_chain(st,amb,t,children,and_QMARK_){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([t,"=",(function (){var G__36573 = st;
var G__36574 = amb;
var G__36575 = cljs.core.first(children);
return (sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(G__36573,G__36574,G__36575) : sci.impl.jit.emit_expr.call(null,G__36573,G__36574,G__36575));
})(),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);

var temp__5825__auto__ = cljs.core.next(children);
if(temp__5825__auto__){
var more = temp__5825__auto__;
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["if(",(cljs.core.truth_(and_QMARK_)?null:"!"),sci.impl.jit.truthy(t),"){"], 0));

(sci.impl.jit.emit_chain.cljs$core$IFn$_invoke$arity$5 ? sci.impl.jit.emit_chain.cljs$core$IFn$_invoke$arity$5(st,amb,t,more,and_QMARK_) : sci.impl.jit.emit_chain.call(null,st,amb,t,more,and_QMARK_));

sci.impl.jit.line_BANG_(st,"}");

sci.impl.jit.invalidate_stack_BANG_(st);

return sci.impl.jit.assert_stack_BANG_(st,amb);
} else {
return null;
}
});
sci.impl.jit.emit_let_bindings = (function sci$impl$jit$emit_let_bindings(st,amb,p__36588){
var vec__36589 = p__36588;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36589,(0),null);
var idxs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36589,(1),null);
var inits = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36589,(2),null);
var _body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36589,(3),null);
var n__5762__auto__ = cljs.core.count(idxs);
var i = (0);
while(true){
if((i < n__5762__auto__)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.slot(st,cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,i)),"=",(function (){var G__36595 = st;
var G__36596 = amb;
var G__36597 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(inits,i);
return (sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(G__36595,G__36596,G__36597) : sci.impl.jit.emit_expr.call(null,G__36595,G__36596,G__36597));
})(),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);

var G__37249 = (i + (1));
i = G__37249;
continue;
} else {
return null;
}
break;
}
});
sci.impl.jit.emit_expr = (function sci$impl$jit$emit_expr(st,amb,x){
var vec__36618 = sci.impl.jit.__GT_ast(x);
var op = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36618,(0),null);
var a = vec__36618;
var G__36621 = op;
var G__36621__$1 = (((G__36621 instanceof cljs.core.Keyword))?G__36621.fqn:null);
switch (G__36621__$1) {
case "const":
var vec__36622 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36622,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36622,(1),null);
if((v == null)){
return "null";
} else {
if(v === true){
return "true";
} else {
if(v === false){
return "false";
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = typeof v === 'number';
if(and__5160__auto__){
return isFinite(v);
} else {
return and__5160__auto__;
}
})())){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)+")");
} else {
return sci.impl.jit.const_BANG_(st,v);

}
}
}
}

break;
case "binding":
var vec__36625 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36625,(0),null);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36625,(1),null);
return sci.impl.jit.slot(st,idx);

break;
case "escape":
var vec__36628 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36628,(0),null);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36628,(1),null);
return sci.impl.jit.js_call.cljs$core$IFn$_invoke$arity$variadic(sci.impl.jit.interpret,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.const_BANG_(st,node),"CTX","B"], 0));

break;
case "if":
var vec__36631 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36631,(0),null);
var test = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36631,(1),null);
var then = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36631,(2),null);
var else$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36631,(3),null);
var test_expr = sci.impl.jit.emit_arg(st,amb,test);
var res = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",res,";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["if",sci.impl.jit.truthy(test_expr),"{"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([res,"=",(sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(st,amb,then) : sci.impl.jit.emit_expr.call(null,st,amb,then)),";"], 0));

sci.impl.jit.line_BANG_(st,"}else{");

sci.impl.jit.invalidate_stack_BANG_(st);

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([res,"=",(sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(st,amb,else$) : sci.impl.jit.emit_expr.call(null,st,amb,else$)),";"], 0));

sci.impl.jit.line_BANG_(st,"}");

sci.impl.jit.invalidate_stack_BANG_(st);

sci.impl.jit.assert_stack_BANG_(st,amb);

return res;

break;
case "do":
var vec__36665 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36665,(0),null);
var children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36665,(1),null);
if(cljs.core.empty_QMARK_(children)){
return "null";
} else {
var seq__36668_37257 = cljs.core.seq(cljs.core.butlast(children));
var chunk__36669_37258 = null;
var count__36670_37259 = (0);
var i__36671_37260 = (0);
while(true){
if((i__36671_37260 < count__36670_37259)){
var child_37261 = chunk__36669_37258.cljs$core$IIndexed$_nth$arity$2(null,i__36671_37260);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(st,amb,child_37261) : sci.impl.jit.emit_expr.call(null,st,amb,child_37261)),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);


var G__37262 = seq__36668_37257;
var G__37263 = chunk__36669_37258;
var G__37264 = count__36670_37259;
var G__37265 = (i__36671_37260 + (1));
seq__36668_37257 = G__37262;
chunk__36669_37258 = G__37263;
count__36670_37259 = G__37264;
i__36671_37260 = G__37265;
continue;
} else {
var temp__5825__auto___37266 = cljs.core.seq(seq__36668_37257);
if(temp__5825__auto___37266){
var seq__36668_37267__$1 = temp__5825__auto___37266;
if(cljs.core.chunked_seq_QMARK_(seq__36668_37267__$1)){
var c__5694__auto___37268 = cljs.core.chunk_first(seq__36668_37267__$1);
var G__37269 = cljs.core.chunk_rest(seq__36668_37267__$1);
var G__37270 = c__5694__auto___37268;
var G__37271 = cljs.core.count(c__5694__auto___37268);
var G__37272 = (0);
seq__36668_37257 = G__37269;
chunk__36669_37258 = G__37270;
count__36670_37259 = G__37271;
i__36671_37260 = G__37272;
continue;
} else {
var child_37273 = cljs.core.first(seq__36668_37267__$1);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(st,amb,child_37273) : sci.impl.jit.emit_expr.call(null,st,amb,child_37273)),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);


var G__37274 = cljs.core.next(seq__36668_37267__$1);
var G__37275 = null;
var G__37276 = (0);
var G__37277 = (0);
seq__36668_37257 = G__37274;
chunk__36669_37258 = G__37275;
count__36670_37259 = G__37276;
i__36671_37260 = G__37277;
continue;
}
} else {
}
}
break;
}

var G__36698 = st;
var G__36699 = amb;
var G__36700 = cljs.core.last(children);
return (sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(G__36698,G__36699,G__36700) : sci.impl.jit.emit_expr.call(null,G__36698,G__36699,G__36700));
}

break;
case "let":
var vec__36701 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36701,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36701,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36701,(2),null);
var body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36701,(3),null);
sci.impl.jit.emit_let_bindings(st,amb,a);

return (sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(st,amb,body) : sci.impl.jit.emit_expr.call(null,st,amb,body));

break;
case "or":
case "and":
var vec__36704 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36704,(0),null);
var children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36704,(1),null);
var res = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",res,";"], 0));

sci.impl.jit.emit_chain(st,amb,res,children,cljs.core.keyword_identical_QMARK_(new cljs.core.Keyword(null,"and","and",-971899817),op));

return res;

break;
case "iget":
var vec__36707 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36707,(0),null);
var obj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36707,(1),null);
var field_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36707,(2),null);
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.emit_arg(st,amb,obj))+"["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(JSON.stringify(field_name))+"]");

break;
case "iset":
var vec__36710 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36710,(0),null);
var obj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36710,(1),null);
var field_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36710,(2),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36710,(3),null);
var obj_expr = sci.impl.jit.emit_arg(st,amb,obj);
var val_expr = sci.impl.jit.emit_arg(st,amb,val);
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(obj_expr)+"["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(JSON.stringify(field_name))+"]="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(val_expr)+")");

break;
case "imeth":
var vec__36744 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36744,(0),null);
var obj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36744,(1),null);
var meth_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36744,(2),null);
var arg_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36744,(3),null);
var obj_expr = sci.impl.jit.emit_arg(st,amb,obj);
var meth = sci.impl.jit.tmp_BANG_(st);
var key_lit = (""+"["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(JSON.stringify(meth_name))+"]");
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",meth,"=",obj_expr,key_lit,";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["if(",meth,"==null)throw new Error(",JSON.stringify((""+"Could not find instance method: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(meth_name))),");"], 0));

var args = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__36598_SHARP_){
return sci.impl.jit.emit_arg(st,amb,p1__36598_SHARP_);
}),arg_children);
return (""+"Reflect.apply("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(meth)+","+cljs.core.str.cljs$core$IFn$_invoke$arity$1(obj_expr)+",["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(args))+"])");

break;
case "case":
var vec__36747 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36747,(0),null);
var dispatch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36747,(1),null);
var idx_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36747,(2),null);
var branches = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36747,(3),null);
var default$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36747,(4),null);
var dispatch_expr = sci.impl.jit.emit_arg(st,amb,dispatch);
var idx_map_ref = sci.impl.jit.const_BANG_(st,idx_map);
var branch_idx = sci.impl.jit.tmp_BANG_(st);
var res = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",res,";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",branch_idx,"=",sci.impl.jit.js_call.cljs$core$IFn$_invoke$arity$variadic(sci.impl.jit.case_branch_index,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([idx_map_ref,dispatch_expr], 0)),";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["switch(",branch_idx,"){"], 0));

var n__5762__auto___37297 = cljs.core.count(branches);
var i_37298 = (0);
while(true){
if((i_37298 < n__5762__auto___37297)){
sci.impl.jit.invalidate_stack_BANG_(st);

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["case ",i_37298,":"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([res,"=",(function (){var G__36761 = st;
var G__36762 = amb;
var G__36763 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(branches,i_37298);
return (sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(G__36761,G__36762,G__36763) : sci.impl.jit.emit_expr.call(null,G__36761,G__36762,G__36763));
})(),";"], 0));

sci.impl.jit.line_BANG_(st,"break;");

var G__37302 = (i_37298 + (1));
i_37298 = G__37302;
continue;
} else {
}
break;
}

sci.impl.jit.invalidate_stack_BANG_(st);

sci.impl.jit.line_BANG_(st,"default:");

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([res,"=",(sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(st,amb,default$) : sci.impl.jit.emit_expr.call(null,st,amb,default$)),";"], 0));

sci.impl.jit.line_BANG_(st,"}");

sci.impl.jit.invalidate_stack_BANG_(st);

sci.impl.jit.assert_stack_BANG_(st,amb);

return res;

break;
case "try":
var vec__36764 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36764,(0),null);
var body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36764,(1),null);
var catches = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36764,(2),null);
var fin = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36764,(3),null);
var sci_error = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36764,(4),null);
var in_try_val = (cljs.core.truth_(sci_error)?sci.impl.jit.const_BANG_(st,sci_error):((cljs.core.seq(catches))?"true":null
));
var res = sci.impl.jit.tmp_BANG_(st);
var old_in_try = (cljs.core.truth_(in_try_val)?sci.impl.jit.tmp_BANG_(st):null);
var err = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",res,";"], 0));

if(cljs.core.truth_(in_try_val)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",old_in_try,"=",sci.impl.jit.read_in_try,"();",sci.impl.jit.write_in_try,"(",in_try_val,");"], 0));
} else {
}

sci.impl.jit.line_BANG_(st,"try{");

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([res,"=",(sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(st,amb,body) : sci.impl.jit.emit_expr.call(null,st,amb,body)),";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["}catch(",err,"){"], 0));

sci.impl.jit.invalidate_stack_BANG_(st);

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["if(s!==",amb,"){",err,"=",sci.impl.jit.wrap_at_site,"(CTX,",err,",",st.tbl_ref,"[s]);}"], 0));

if(cljs.core.truth_(in_try_val)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.write_in_try,"(",old_in_try,");"], 0));
} else {
}

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["s=",amb,";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([res,"=",sci.impl.jit.catch_dispatch,"(CTX,B,",sci.impl.jit.const_BANG_(st,body),",",sci.impl.jit.const_BANG_(st,catches),",",(cljs.core.truth_(sci_error)?sci.impl.jit.const_BANG_(st,sci_error):"false"),",",err,");"], 0));

sci.impl.jit.line_BANG_(st,"}finally{");

sci.impl.jit.invalidate_stack_BANG_(st);

if(cljs.core.truth_(in_try_val)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.write_in_try,"(",old_in_try,");"], 0));
} else {
}

if(cljs.core.truth_(fin)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(st,amb,fin) : sci.impl.jit.emit_expr.call(null,st,amb,fin)),";"], 0));
} else {
}

sci.impl.jit.assert_stack_BANG_(st,amb);

sci.impl.jit.line_BANG_(st,"}");

(st.stack_idx = amb);

return res;

break;
case "jsstatic":
var vec__36805 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36805,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36805,(1),null);
var class$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36805,(2),null);
var arg_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36805,(3),null);
var stack = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36805,(4),null);
var idx = sci.impl.jit.intern_stack_BANG_(st,stack,amb);
sci.impl.jit.assert_stack_BANG_(st,idx);

var args = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__36599_SHARP_){
return sci.impl.jit.emit_arg(st,idx,p1__36599_SHARP_);
}),arg_children);
if(cljs.core.fn_QMARK_(method)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.const_BANG_(st,method.bind(class$)))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(args))+")");
} else {
return (""+"Reflect.apply("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.const_BANG_(st,method))+","+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.const_BANG_(st,class$))+",["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(args))+"])");
}

break;
case "vderef":
var vec__36815 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36815,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36815,(1),null);
return sci.impl.jit.js_call.cljs$core$IFn$_invoke$arity$variadic(sci.impl.jit.deref_var,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.const_BANG_(st,v)], 0));

break;
case "mkfn":
var vec__36818 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36818,(0),null);
var mk = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36818,(1),null);
var capture_pairs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36818,(2),null);
var enclosed_cnt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36818,(3),null);
var mk_ref = sci.impl.jit.const_BANG_(st,mk);
if((enclosed_cnt == null)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mk_ref)+"(CTX,null)");
} else {
var enclosed = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",enclosed,"=new Array(",enclosed_cnt,");"], 0));

var seq__36863_37307 = cljs.core.seq(capture_pairs);
var chunk__36864_37308 = null;
var count__36865_37309 = (0);
var i__36866_37310 = (0);
while(true){
if((i__36866_37310 < count__36865_37309)){
var vec__36873_37311 = chunk__36864_37308.cljs$core$IIndexed$_nth$arity$2(null,i__36866_37310);
var binding_idx_37312 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36873_37311,(0),null);
var enclosed_idx_37313 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36873_37311,(1),null);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([enclosed,"[",enclosed_idx_37313,"]=",sci.impl.jit.slot(st,binding_idx_37312),";"], 0));


var G__37314 = seq__36863_37307;
var G__37315 = chunk__36864_37308;
var G__37316 = count__36865_37309;
var G__37317 = (i__36866_37310 + (1));
seq__36863_37307 = G__37314;
chunk__36864_37308 = G__37315;
count__36865_37309 = G__37316;
i__36866_37310 = G__37317;
continue;
} else {
var temp__5825__auto___37318 = cljs.core.seq(seq__36863_37307);
if(temp__5825__auto___37318){
var seq__36863_37319__$1 = temp__5825__auto___37318;
if(cljs.core.chunked_seq_QMARK_(seq__36863_37319__$1)){
var c__5694__auto___37320 = cljs.core.chunk_first(seq__36863_37319__$1);
var G__37321 = cljs.core.chunk_rest(seq__36863_37319__$1);
var G__37322 = c__5694__auto___37320;
var G__37323 = cljs.core.count(c__5694__auto___37320);
var G__37324 = (0);
seq__36863_37307 = G__37321;
chunk__36864_37308 = G__37322;
count__36865_37309 = G__37323;
i__36866_37310 = G__37324;
continue;
} else {
var vec__36878_37325 = cljs.core.first(seq__36863_37319__$1);
var binding_idx_37326 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36878_37325,(0),null);
var enclosed_idx_37327 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36878_37325,(1),null);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([enclosed,"[",enclosed_idx_37327,"]=",sci.impl.jit.slot(st,binding_idx_37326),";"], 0));


var G__37328 = cljs.core.next(seq__36863_37319__$1);
var G__37329 = null;
var G__37330 = (0);
var G__37331 = (0);
seq__36863_37307 = G__37328;
chunk__36864_37308 = G__37329;
count__36865_37309 = G__37330;
i__36866_37310 = G__37331;
continue;
}
} else {
}
}
break;
}

return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mk_ref)+"(CTX,"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(enclosed)+")");
}

break;
case "jsctor":
var vec__36902 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36902,(0),null);
var ctor = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36902,(1),null);
var arg_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36902,(2),null);
var args = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__36600_SHARP_){
return sci.impl.jit.emit_arg(st,amb,p1__36600_SHARP_);
}),arg_children);
if(cljs.core.fn_QMARK_(ctor)){
return (""+"new "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.const_BANG_(st,ctor))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(args))+")");
} else {
return (""+"Reflect.construct("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.const_BANG_(st,ctor))+",["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(args))+"])");
}

break;
case "call-direct":
case "call-var":
case "call-bind":
case "call-node":
return sci.impl.jit.emit_call(st,amb,a);

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__36621__$1))));

}
});
sci.impl.jit.emit_tail = (function sci$impl$jit$emit_tail(st,amb,x){
var vec__36933 = sci.impl.jit.__GT_ast(x);
var op = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36933,(0),null);
var a = vec__36933;
var G__36936 = op;
var G__36936__$1 = (((G__36936 instanceof cljs.core.Keyword))?G__36936.fqn:null);
switch (G__36936__$1) {
case "if":
var vec__36937 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36937,(0),null);
var test = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36937,(1),null);
var then = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36937,(2),null);
var else$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36937,(3),null);
var test_expr = sci.impl.jit.emit_arg(st,amb,test);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["if",sci.impl.jit.truthy(test_expr),"{"], 0));

(sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3(st,amb,then) : sci.impl.jit.emit_tail.call(null,st,amb,then));

sci.impl.jit.line_BANG_(st,"}else{");

sci.impl.jit.invalidate_stack_BANG_(st);

(sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3(st,amb,else$) : sci.impl.jit.emit_tail.call(null,st,amb,else$));

sci.impl.jit.line_BANG_(st,"}");

return sci.impl.jit.invalidate_stack_BANG_(st);

break;
case "do":
var vec__36946 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36946,(0),null);
var children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36946,(1),null);
if(cljs.core.empty_QMARK_(children)){
return sci.impl.jit.line_BANG_(st,"return null;");
} else {
var seq__36950_37341 = cljs.core.seq(cljs.core.butlast(children));
var chunk__36951_37342 = null;
var count__36952_37343 = (0);
var i__36953_37344 = (0);
while(true){
if((i__36953_37344 < count__36952_37343)){
var child_37345 = chunk__36951_37342.cljs$core$IIndexed$_nth$arity$2(null,i__36953_37344);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.emit_expr(st,amb,child_37345),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);


var G__37346 = seq__36950_37341;
var G__37347 = chunk__36951_37342;
var G__37348 = count__36952_37343;
var G__37349 = (i__36953_37344 + (1));
seq__36950_37341 = G__37346;
chunk__36951_37342 = G__37347;
count__36952_37343 = G__37348;
i__36953_37344 = G__37349;
continue;
} else {
var temp__5825__auto___37351 = cljs.core.seq(seq__36950_37341);
if(temp__5825__auto___37351){
var seq__36950_37352__$1 = temp__5825__auto___37351;
if(cljs.core.chunked_seq_QMARK_(seq__36950_37352__$1)){
var c__5694__auto___37353 = cljs.core.chunk_first(seq__36950_37352__$1);
var G__37354 = cljs.core.chunk_rest(seq__36950_37352__$1);
var G__37355 = c__5694__auto___37353;
var G__37356 = cljs.core.count(c__5694__auto___37353);
var G__37357 = (0);
seq__36950_37341 = G__37354;
chunk__36951_37342 = G__37355;
count__36952_37343 = G__37356;
i__36953_37344 = G__37357;
continue;
} else {
var child_37358 = cljs.core.first(seq__36950_37352__$1);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.emit_expr(st,amb,child_37358),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);


var G__37360 = cljs.core.next(seq__36950_37352__$1);
var G__37361 = null;
var G__37362 = (0);
var G__37363 = (0);
seq__36950_37341 = G__37360;
chunk__36951_37342 = G__37361;
count__36952_37343 = G__37362;
i__36953_37344 = G__37363;
continue;
}
} else {
}
}
break;
}

var G__36962 = st;
var G__36963 = amb;
var G__36964 = cljs.core.last(children);
return (sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3(G__36962,G__36963,G__36964) : sci.impl.jit.emit_tail.call(null,G__36962,G__36963,G__36964));
}

break;
case "let":
var vec__36965 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36965,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36965,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36965,(2),null);
var body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36965,(3),null);
sci.impl.jit.emit_let_bindings(st,amb,a);

return (sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3(st,amb,body) : sci.impl.jit.emit_tail.call(null,st,amb,body));

break;
case "or":
case "and":
var vec__36971 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36971,(0),null);
var children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36971,(1),null);
var and_QMARK_ = cljs.core.keyword_identical_QMARK_(new cljs.core.Keyword(null,"and","and",-971899817),op);
var res = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",res,";"], 0));

var seq__36974_37370 = cljs.core.seq(cljs.core.butlast(children));
var chunk__36975_37371 = null;
var count__36976_37372 = (0);
var i__36977_37373 = (0);
while(true){
if((i__36977_37373 < count__36976_37372)){
var child_37374 = chunk__36975_37371.cljs$core$IIndexed$_nth$arity$2(null,i__36977_37373);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([res,"=",sci.impl.jit.emit_expr(st,amb,child_37374),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["if(",((and_QMARK_)?"!":null),sci.impl.jit.truthy(res),")return ",res,";"], 0));


var G__37376 = seq__36974_37370;
var G__37377 = chunk__36975_37371;
var G__37378 = count__36976_37372;
var G__37379 = (i__36977_37373 + (1));
seq__36974_37370 = G__37376;
chunk__36975_37371 = G__37377;
count__36976_37372 = G__37378;
i__36977_37373 = G__37379;
continue;
} else {
var temp__5825__auto___37380 = cljs.core.seq(seq__36974_37370);
if(temp__5825__auto___37380){
var seq__36974_37381__$1 = temp__5825__auto___37380;
if(cljs.core.chunked_seq_QMARK_(seq__36974_37381__$1)){
var c__5694__auto___37382 = cljs.core.chunk_first(seq__36974_37381__$1);
var G__37383 = cljs.core.chunk_rest(seq__36974_37381__$1);
var G__37384 = c__5694__auto___37382;
var G__37385 = cljs.core.count(c__5694__auto___37382);
var G__37386 = (0);
seq__36974_37370 = G__37383;
chunk__36975_37371 = G__37384;
count__36976_37372 = G__37385;
i__36977_37373 = G__37386;
continue;
} else {
var child_37387 = cljs.core.first(seq__36974_37381__$1);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([res,"=",sci.impl.jit.emit_expr(st,amb,child_37387),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["if(",((and_QMARK_)?"!":null),sci.impl.jit.truthy(res),")return ",res,";"], 0));


var G__37389 = cljs.core.next(seq__36974_37381__$1);
var G__37390 = null;
var G__37391 = (0);
var G__37392 = (0);
seq__36974_37370 = G__37389;
chunk__36975_37371 = G__37390;
count__36976_37372 = G__37391;
i__36977_37373 = G__37392;
continue;
}
} else {
}
}
break;
}

var G__36989 = st;
var G__36990 = amb;
var G__36991 = cljs.core.last(children);
return (sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3(G__36989,G__36990,G__36991) : sci.impl.jit.emit_tail.call(null,G__36989,G__36990,G__36991));

break;
case "recur":
var vec__36992 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36992,(0),null);
var args = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36992,(1),null);
var spilled = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__36930_SHARP_){
return sci.impl.jit.emit_arg(st,amb,p1__36930_SHARP_);
}),args);
var n__5762__auto___37406 = cljs.core.count(spilled);
var i_37407 = (0);
while(true){
if((i_37407 < n__5762__auto___37406)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.slot(st,i_37407),"=",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(spilled,i_37407),";"], 0));

var G__37408 = (i_37407 + (1));
i_37407 = G__37408;
continue;
} else {
}
break;
}

return sci.impl.jit.line_BANG_(st,"continue r;");

break;
case "case":
var vec__37000 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37000,(0),null);
var dispatch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37000,(1),null);
var idx_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37000,(2),null);
var branches = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37000,(3),null);
var default$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37000,(4),null);
var dispatch_expr = sci.impl.jit.emit_arg(st,amb,dispatch);
var idx_map_ref = sci.impl.jit.const_BANG_(st,idx_map);
var branch_idx = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",branch_idx,"=",sci.impl.jit.js_call.cljs$core$IFn$_invoke$arity$variadic(sci.impl.jit.case_branch_index,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([idx_map_ref,dispatch_expr], 0)),";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["switch(",branch_idx,"){"], 0));

var n__5762__auto___37418 = cljs.core.count(branches);
var i_37419 = (0);
while(true){
if((i_37419 < n__5762__auto___37418)){
sci.impl.jit.invalidate_stack_BANG_(st);

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["case ",i_37419,":"], 0));

var G__37003_37421 = st;
var G__37004_37422 = amb;
var G__37005_37423 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(branches,i_37419);
(sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3(G__37003_37421,G__37004_37422,G__37005_37423) : sci.impl.jit.emit_tail.call(null,G__37003_37421,G__37004_37422,G__37005_37423));

var G__37425 = (i_37419 + (1));
i_37419 = G__37425;
continue;
} else {
}
break;
}

sci.impl.jit.invalidate_stack_BANG_(st);

sci.impl.jit.line_BANG_(st,"default:");

(sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3(st,amb,default$) : sci.impl.jit.emit_tail.call(null,st,amb,default$));

sci.impl.jit.line_BANG_(st,"}");

return sci.impl.jit.invalidate_stack_BANG_(st);

break;
case "escape":
var vec__37006 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37006,(0),null);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37006,(1),null);
var res = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.assert_stack_BANG_(st,amb);

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",res,"=",sci.impl.jit.js_call.cljs$core$IFn$_invoke$arity$variadic(sci.impl.jit.interpret,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.const_BANG_(st,node),"CTX","B"], 0)),";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["if(",res,"===",sci.impl.jit.recur_sentinel,")continue r;"], 0));

return sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["return ",res,";"], 0));

break;
default:
return sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["return ",sci.impl.jit.emit_expr(st,amb,x),";"], 0));

}
});
/**
 * Per-arity stub that compiles the template at FIRST INVOCATION rather
 *   than closure creation, so loaded-but-never-called fns cost nothing.
 *   The stub stays the closure's identity forever: one array read and nil
 *   check per call after the first (V8 inlines through it once impl is
 *   monomorphic).
 */
sci.impl.jit.make_stub = (function sci$impl$jit$make_stub(d,ctx,enclosed_array,fallback,arity){
var state = [null];
var ensure_BANG_ = (function (){
var or__5162__auto__ = (state[(0)]);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (state[(0)] = (function (){var temp__5823__auto__ = cljs.core.deref(d);
if(cljs.core.truth_(temp__5823__auto__)){
var tpl = temp__5823__auto__;
return (tpl.cljs$core$IFn$_invoke$arity$2 ? tpl.cljs$core$IFn$_invoke$arity$2(ctx,enclosed_array) : tpl.call(null,ctx,enclosed_array));
} else {
return (fallback.cljs$core$IFn$_invoke$arity$2 ? fallback.cljs$core$IFn$_invoke$arity$2(ctx,enclosed_array) : fallback.call(null,ctx,enclosed_array));
}
})());
}
});
var G__37013 = arity;
switch (G__37013) {
case (0):
return (function (){
var i = (state[(0)]);
if((i == null)){
var fexpr__37014 = ensure_BANG_();
return (fexpr__37014.cljs$core$IFn$_invoke$arity$0 ? fexpr__37014.cljs$core$IFn$_invoke$arity$0() : fexpr__37014.call(null));
} else {
return (i.cljs$core$IFn$_invoke$arity$0 ? i.cljs$core$IFn$_invoke$arity$0() : i.call(null));
}
});

break;
case (1):
return (function (a){
var i = (state[(0)]);
if((i == null)){
var fexpr__37016 = ensure_BANG_();
return (fexpr__37016.cljs$core$IFn$_invoke$arity$1 ? fexpr__37016.cljs$core$IFn$_invoke$arity$1(a) : fexpr__37016.call(null,a));
} else {
return (i.cljs$core$IFn$_invoke$arity$1 ? i.cljs$core$IFn$_invoke$arity$1(a) : i.call(null,a));
}
});

break;
case (2):
return (function (a,b){
var i = (state[(0)]);
if((i == null)){
var fexpr__37019 = ensure_BANG_();
return (fexpr__37019.cljs$core$IFn$_invoke$arity$2 ? fexpr__37019.cljs$core$IFn$_invoke$arity$2(a,b) : fexpr__37019.call(null,a,b));
} else {
return (i.cljs$core$IFn$_invoke$arity$2 ? i.cljs$core$IFn$_invoke$arity$2(a,b) : i.call(null,a,b));
}
});

break;
case (3):
return (function (a,b,c){
var i = (state[(0)]);
if((i == null)){
var fexpr__37024 = ensure_BANG_();
return (fexpr__37024.cljs$core$IFn$_invoke$arity$3 ? fexpr__37024.cljs$core$IFn$_invoke$arity$3(a,b,c) : fexpr__37024.call(null,a,b,c));
} else {
return (i.cljs$core$IFn$_invoke$arity$3 ? i.cljs$core$IFn$_invoke$arity$3(a,b,c) : i.call(null,a,b,c));
}
});

break;
case (4):
return (function (a,b,c,d__$1){
var i = (state[(0)]);
if((i == null)){
var fexpr__37035 = ensure_BANG_();
return (fexpr__37035.cljs$core$IFn$_invoke$arity$4 ? fexpr__37035.cljs$core$IFn$_invoke$arity$4(a,b,c,d__$1) : fexpr__37035.call(null,a,b,c,d__$1));
} else {
return (i.cljs$core$IFn$_invoke$arity$4 ? i.cljs$core$IFn$_invoke$arity$4(a,b,c,d__$1) : i.call(null,a,b,c,d__$1));
}
});

break;
case (5):
return (function (a,b,c,d__$1,e){
var i = (state[(0)]);
if((i == null)){
var fexpr__37037 = ensure_BANG_();
return (fexpr__37037.cljs$core$IFn$_invoke$arity$5 ? fexpr__37037.cljs$core$IFn$_invoke$arity$5(a,b,c,d__$1,e) : fexpr__37037.call(null,a,b,c,d__$1,e));
} else {
return (i.cljs$core$IFn$_invoke$arity$5 ? i.cljs$core$IFn$_invoke$arity$5(a,b,c,d__$1,e) : i.call(null,a,b,c,d__$1,e));
}
});

break;
case (6):
return (function (a,b,c,d__$1,e,f){
var i = (state[(0)]);
if((i == null)){
var fexpr__37042 = ensure_BANG_();
return (fexpr__37042.cljs$core$IFn$_invoke$arity$6 ? fexpr__37042.cljs$core$IFn$_invoke$arity$6(a,b,c,d__$1,e,f) : fexpr__37042.call(null,a,b,c,d__$1,e,f));
} else {
return (i.cljs$core$IFn$_invoke$arity$6 ? i.cljs$core$IFn$_invoke$arity$6(a,b,c,d__$1,e,f) : i.call(null,a,b,c,d__$1,e,f));
}
});

break;
case (7):
return (function (a,b,c,d__$1,e,f,g){
var i = (state[(0)]);
if((i == null)){
var fexpr__37043 = ensure_BANG_();
return (fexpr__37043.cljs$core$IFn$_invoke$arity$7 ? fexpr__37043.cljs$core$IFn$_invoke$arity$7(a,b,c,d__$1,e,f,g) : fexpr__37043.call(null,a,b,c,d__$1,e,f,g));
} else {
return (i.cljs$core$IFn$_invoke$arity$7 ? i.cljs$core$IFn$_invoke$arity$7(a,b,c,d__$1,e,f,g) : i.call(null,a,b,c,d__$1,e,f,g));
}
});

break;
case (8):
return (function (a,b,c,d__$1,e,f,g,h){
var i = (state[(0)]);
if((i == null)){
var fexpr__37046 = ensure_BANG_();
return (fexpr__37046.cljs$core$IFn$_invoke$arity$8 ? fexpr__37046.cljs$core$IFn$_invoke$arity$8(a,b,c,d__$1,e,f,g,h) : fexpr__37046.call(null,a,b,c,d__$1,e,f,g,h));
} else {
return (i.cljs$core$IFn$_invoke$arity$8 ? i.cljs$core$IFn$_invoke$arity$8(a,b,c,d__$1,e,f,g,h) : i.call(null,a,b,c,d__$1,e,f,g,h));
}
});

break;
case (9):
return (function (a,b,c,d__$1,e,f,g,h,i_STAR_){
var i = (state[(0)]);
if((i == null)){
var fexpr__37047 = ensure_BANG_();
return (fexpr__37047.cljs$core$IFn$_invoke$arity$9 ? fexpr__37047.cljs$core$IFn$_invoke$arity$9(a,b,c,d__$1,e,f,g,h,i_STAR_) : fexpr__37047.call(null,a,b,c,d__$1,e,f,g,h,i_STAR_));
} else {
return (i.cljs$core$IFn$_invoke$arity$9 ? i.cljs$core$IFn$_invoke$arity$9(a,b,c,d__$1,e,f,g,h,i_STAR_) : i.call(null,a,b,c,d__$1,e,f,g,h,i_STAR_));
}
});

break;
default:
return ensure_BANG_();

}
});
/**
 * Returns (fn [ctx enclosed-array]) that makes the closure for fn-body: a
 *   realized template instance, a lazy stub, or the interpreter fallback
 *   (varargs/this-as bodies, jit off). fallback takes ctx and enclosed-array.
 *   Reads fn-body once, so closure creation does no map lookups.
 */
sci.impl.jit.fn_maker = (function sci$impl$jit$fn_maker(fn_body,fallback){
var d = new cljs.core.Keyword(null,"jit-template","jit-template",-137079397).cljs$core$IFn$_invoke$arity$1(fn_body);
var arity = new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869).cljs$core$IFn$_invoke$arity$1(fn_body);
if((((d == null)) || ((((!((new cljs.core.Keyword(null,"vararg-idx","vararg-idx",-590991228).cljs$core$IFn$_invoke$arity$1(fn_body) == null)))) || ((!((new cljs.core.Keyword(null,"this-as-idx","this-as-idx",-303187115).cljs$core$IFn$_invoke$arity$1(fn_body) == null)))))))){
return fallback;
} else {
return (function (ctx,enclosed_array){
if(cljs.core.realized_QMARK_(d)){
var temp__5823__auto__ = cljs.core.deref(d);
if(cljs.core.truth_(temp__5823__auto__)){
var tpl = temp__5823__auto__;
return (tpl.cljs$core$IFn$_invoke$arity$2 ? tpl.cljs$core$IFn$_invoke$arity$2(ctx,enclosed_array) : tpl.call(null,ctx,enclosed_array));
} else {
return (fallback.cljs$core$IFn$_invoke$arity$2 ? fallback.cljs$core$IFn$_invoke$arity$2(ctx,enclosed_array) : fallback.call(null,ctx,enclosed_array));
}
} else {
return sci.impl.jit.make_stub(d,ctx,enclosed_array,fallback,arity);
}
});
}
});
/**
 * Compile a fn body to a template (fn [ctx enclosed-array] -> JS fn),
 *   or nil when the body can't/shouldn't be compiled.
 */
sci.impl.jit.compile_template = (function sci$impl$jit$compile_template(fn_body){
if(cljs.core.truth_((function (){var and__5160__auto__ = sci.impl.jit.enabled_QMARK_();
if(cljs.core.truth_(and__5160__auto__)){
return (((new cljs.core.Keyword(null,"vararg-idx","vararg-idx",-590991228).cljs$core$IFn$_invoke$arity$1(fn_body) == null)) && ((new cljs.core.Keyword(null,"this-as-idx","this-as-idx",-303187115).cljs$core$IFn$_invoke$arity$1(fn_body) == null)));
} else {
return and__5160__auto__;
}
})())){
try{var arity = new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869).cljs$core$IFn$_invoke$arity$1(fn_body);
var body = new cljs.core.Keyword(null,"body","body",-2049205669).cljs$core$IFn$_invoke$arity$1(fn_body);
var invoc_size = new cljs.core.Keyword(null,"invoc-size","invoc-size",2053298058).cljs$core$IFn$_invoke$arity$1(fn_body);
var e2i = new cljs.core.Keyword(null,"copy-enclosed->invocation","copy-enclosed->invocation",-1322388729).cljs$core$IFn$_invoke$arity$1(fn_body);
var e2i_idxs = new cljs.core.Keyword(null,"enclosed->invocation-idxs","enclosed->invocation-idxs",1969813322).cljs$core$IFn$_invoke$arity$1(fn_body);
var locals_QMARK_ = sci.impl.jit.escape_free_QMARK_(body);
var st = (new sci.impl.jit.EmitterState([],[],[],(0),(-1),locals_QMARK_,null,(new Map())));
var _ = (st.tbl_ref = sci.impl.jit.const_BANG_(st,st.stacks));
var params = (cljs.core.truth_(locals_QMARK_)?cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__37126_SHARP_){
return (""+"b"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__37126_SHARP_));
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(arity)):cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__37127_SHARP_){
return (""+"p"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__37127_SHARP_));
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(arity)));
if(cljs.core.truth_(locals_QMARK_)){
if((invoc_size > arity)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",sci.impl.jit.join_args(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__37128_SHARP_){
return (""+"b"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__37128_SHARP_));
}),cljs.core.range.cljs$core$IFn$_invoke$arity$2(arity,invoc_size))),";"], 0));
} else {
}

if(cljs.core.truth_(e2i_idxs)){
var n__5762__auto___37469 = e2i_idxs.length;
var i_37470 = (0);
while(true){
if((i_37470 < n__5762__auto___37469)){
var pair_37471 = (e2i_idxs[i_37470]);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["b",(pair_37471[(1)]),"=E[",(pair_37471[(0)]),"];"], 0));

var G__37472 = (i_37470 + (1));
i_37470 = G__37472;
continue;
} else {
}
break;
}
} else {
}
} else {
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var B=new Array(",invoc_size,");"], 0));

if(cljs.core.truth_(e2i)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.const_BANG_(st,e2i),"(E,B);"], 0));
} else {
}

var n__5762__auto___37473 = arity;
var i_37474 = (0);
while(true){
if((i_37474 < n__5762__auto___37473)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["B[",i_37474,"]=p",i_37474,";"], 0));

var G__37475 = (i_37474 + (1));
i_37474 = G__37475;
continue;
} else {
}
break;
}
}

sci.impl.jit.line_BANG_(st,"var s=-1;");

sci.impl.jit.line_BANG_(st,"try{");

sci.impl.jit.line_BANG_(st,"r: for(;;){");

sci.impl.jit.line_BANG_(st,"if(INT!==null)INT();");

sci.impl.jit.emit_tail(st,(-1),body);

sci.impl.jit.line_BANG_(st,"}");

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["}catch(e){",sci.impl.jit.rethrow_located,"(CTX,e,",st.tbl_ref,"[s]);throw e;}"], 0));

var n_consts = st.consts.length;
var hoist = (((n_consts === (0)))?"":(""+"const "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(Array.from((new Array(n_consts))).map((function (___$1,i){
return (""+"c"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(i)+"=C["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(i)+"]");
})).join(","))+";"));
var src = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(hoist)+"return function(CTX,E,INT){return function("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(params))+"){"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(st.lines.join("\n"))+"}}");
var ___$1 = (cljs.core.truth_(cljs.core.deref(sci.impl.jit.collect_srcs_QMARK_))?sci.impl.jit.last_srcs.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(sci.impl.jit.last_srcs.cljs$core$IDeref$_deref$arity$1(null),src)):null);
var factory = (function (){var G__37166 = st.consts;
var G__37167 = sci.impl.jit.helpers;
var fexpr__37165 = (new Function("C","H",src));
return (fexpr__37165.cljs$core$IFn$_invoke$arity$2 ? fexpr__37165.cljs$core$IFn$_invoke$arity$2(G__37166,G__37167) : fexpr__37165.call(null,G__37166,G__37167));
})();
return (function (ctx,enclosed_array){
var G__37168 = ctx;
var G__37169 = enclosed_array;
var G__37170 = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (factory.cljs$core$IFn$_invoke$arity$3 ? factory.cljs$core$IFn$_invoke$arity$3(G__37168,G__37169,G__37170) : factory.call(null,G__37168,G__37169,G__37170));
});
}catch (e37136){var e = e37136;
if(cljs.core.truth_(cljs.core.deref(sci.impl.jit.strict_compile_QMARK_))){
throw e;
} else {
}

return null;
}} else {
return null;
}
});

//# sourceMappingURL=sci.impl.jit.js.map
