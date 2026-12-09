var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./sci.impl.evaluator.js");
require("./sci.impl.protocols.js");
require("./sci.impl.types.js");
require("./sci.impl.utils.js");
require("./sci.impl.vars.js");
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

$CLJS.SHADOW_ENV.setLoaded("sci.impl.jit.js");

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
sci.impl.jit.helpers = (function (){var obj42380 = ({"d":cljs.core.deref,"s":sci.impl.utils.recur,"tw":(function (ctx,e,stack){
if((stack == null)){
return e;
} else {
try{return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$3(ctx,e,sci.impl.types.__GT_NodeR(null,stack,null));
}catch (e42381){var e2 = e42381;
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
return obj42380;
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
var G__42399 = op;
var G__42399__$1 = (((G__42399 instanceof cljs.core.Keyword))?G__42399.fqn:null);
switch (G__42399__$1) {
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
var vec__42420 = sci.impl.jit.__GT_ast(x);
var op = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42420,(0),null);
var x1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42420,(1),null);
var x2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42420,(2),null);
var x3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42420,(3),null);
var x4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42420,(4),null);
var G__42423 = op;
var G__42423__$1 = (((G__42423 instanceof cljs.core.Keyword))?G__42423.fqn:null);
switch (G__42423__$1) {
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
var len__5897__auto___43139 = arguments.length;
var i__5898__auto___43140 = (0);
while(true){
if((i__5898__auto___43140 < len__5897__auto___43139)){
args__5903__auto__.push((arguments[i__5898__auto___43140]));

var G__43141 = (i__5898__auto___43140 + (1));
i__5898__auto___43140 = G__43141;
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
(sci.impl.jit.stmt_BANG_.cljs$lang$applyTo = (function (seq42508){
var G__42509 = cljs.core.first(seq42508);
var seq42508__$1 = cljs.core.next(seq42508);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__42509,seq42508__$1);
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
var len__5897__auto___43144 = arguments.length;
var i__5898__auto___43145 = (0);
while(true){
if((i__5898__auto___43145 < len__5897__auto___43144)){
args__5903__auto__.push((arguments[i__5898__auto___43145]));

var G__43146 = (i__5898__auto___43145 + (1));
i__5898__auto___43145 = G__43146;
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
(sci.impl.jit.js_call.cljs$lang$applyTo = (function (seq42650){
var G__42651 = cljs.core.first(seq42650);
var seq42650__$1 = cljs.core.next(seq42650);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__42651,seq42650__$1);
}));

/**
 * Arity-specific invoke fn of a multi-arity CLJS fn, when present.
 *   Property access in CLJS source, so it survives advanced renaming.
 */
sci.impl.jit.arity_impl = (function sci$impl$jit$arity_impl(f,n){
var G__42669 = n;
switch (G__42669) {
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
sci.impl.jit.op_gens_1 = (function (){var G__42670 = (new Map());
G__42670.set(cljs.core.inc,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"+1)");
}));

G__42670.set(cljs.core.dec,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"-1)");
}));

G__42670.set(cljs.core.unchecked_inc,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"+1)");
}));

G__42670.set(cljs.core.unchecked_dec,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"-1)");
}));

G__42670.set(cljs.core.zero_QMARK_,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"===0)");
}));

G__42670.set(cljs.core.pos_QMARK_,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+">0)");
}));

G__42670.set(cljs.core.neg_QMARK_,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"<0)");
}));

G__42670.set(cljs.core.nil_QMARK_,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"==null)");
}));

G__42670.set(cljs.core.not,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"==null||"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"===false)");
}));

return G__42670;
})();
sci.impl.jit.bin_op = (function sci$impl$jit$bin_op(op){
return (function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(op)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(1)))+")");
});
});
sci.impl.jit.op_gens_2 = (function (){var G__42762 = (new Map());
G__42762.set(cljs.core._PLUS_,sci.impl.jit.bin_op("+"));

G__42762.set(cljs.core._,sci.impl.jit.bin_op("-"));

G__42762.set(cljs.core._STAR_,sci.impl.jit.bin_op("*"));

G__42762.set(cljs.core.unchecked_add,sci.impl.jit.bin_op("+"));

G__42762.set(cljs.core.unchecked_subtract,sci.impl.jit.bin_op("-"));

G__42762.set(cljs.core.unchecked_multiply,sci.impl.jit.bin_op("*"));

G__42762.set(cljs.core._LT_,sci.impl.jit.bin_op("<"));

G__42762.set(cljs.core._GT_,sci.impl.jit.bin_op(">"));

G__42762.set(cljs.core._LT__EQ_,sci.impl.jit.bin_op("<="));

G__42762.set(cljs.core._GT__EQ_,sci.impl.jit.bin_op(">="));

return G__42762;
})();
sci.impl.jit.eq_eq = cljs.core._EQ__EQ_;
sci.impl.jit.eq_eq_gen = sci.impl.jit.bin_op("===");
sci.impl.jit.n_op = (function sci$impl$jit$n_op(op){
return (function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.to_array(a).join(op))+")");
});
});
sci.impl.jit.op_gens_n = (function (){var G__42780 = (new Map());
G__42780.set(cljs.core._PLUS_,sci.impl.jit.n_op("+"));

G__42780.set(cljs.core._,sci.impl.jit.n_op("-"));

G__42780.set(cljs.core._STAR_,sci.impl.jit.n_op("*"));

G__42780.set(cljs.core.unchecked_add,sci.impl.jit.n_op("+"));

G__42780.set(cljs.core.unchecked_subtract,sci.impl.jit.n_op("-"));

G__42780.set(cljs.core.unchecked_multiply,sci.impl.jit.n_op("*"));

return G__42780;
})();
sci.impl.jit.op_gen = (function sci$impl$jit$op_gen(f,n){
var G__42781 = n;
switch (G__42781) {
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
sci.impl.jit.emit_call = (function sci$impl$jit$emit_call(st,amb,p__42842){
var vec__42843 = p__42842;
var op = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42843,(0),null);
var callee = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42843,(1),null);
var children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42843,(2),null);
var stack = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42843,(3),null);
var n = cljs.core.count(children);
var idx = sci.impl.jit.intern_stack_BANG_(st,stack,amb);
sci.impl.jit.assert_stack_BANG_(st,idx);

var G__42846 = op;
var G__42846__$1 = (((G__42846 instanceof cljs.core.Keyword))?G__42846.fqn:null);
switch (G__42846__$1) {
case "call-direct":
var gen = (((callee === sci.impl.jit.eq_eq))?((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((2),n)) && (cljs.core.every_QMARK_((function (p1__42839_SHARP_){
var G__42847 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(sci.impl.jit.__GT_ast(p1__42839_SHARP_),(0));
var G__42847__$1 = (((G__42847 instanceof cljs.core.Keyword))?G__42847.fqn:null);
switch (G__42847__$1) {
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
var args = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__42840_SHARP_){
return sci.impl.jit.emit_arg(st,idx,p1__42840_SHARP_);
}),children);
if(cljs.core.truth_(gen)){
return (gen.cljs$core$IFn$_invoke$arity$1 ? gen.cljs$core$IFn$_invoke$arity$1(args) : gen.call(null,args));
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(head)+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(args))+")");
}

break;
default:
var head = (function (){var G__42848 = op;
var G__42848__$1 = (((G__42848 instanceof cljs.core.Keyword))?G__42848.fqn:null);
switch (G__42848__$1) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__42848__$1))));

}
})();
var args = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__42841_SHARP_){
return sci.impl.jit.emit_arg(st,idx,p1__42841_SHARP_);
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
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([t,"=",(function (){var G__42856 = st;
var G__42857 = amb;
var G__42858 = cljs.core.first(children);
return (sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(G__42856,G__42857,G__42858) : sci.impl.jit.emit_expr.call(null,G__42856,G__42857,G__42858));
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
sci.impl.jit.emit_let_bindings = (function sci$impl$jit$emit_let_bindings(st,amb,p__42862){
var vec__42863 = p__42862;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42863,(0),null);
var idxs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42863,(1),null);
var inits = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42863,(2),null);
var _body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42863,(3),null);
var n__5762__auto__ = cljs.core.count(idxs);
var i = (0);
while(true){
if((i < n__5762__auto__)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.slot(st,cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,i)),"=",(function (){var G__42866 = st;
var G__42867 = amb;
var G__42868 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(inits,i);
return (sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(G__42866,G__42867,G__42868) : sci.impl.jit.emit_expr.call(null,G__42866,G__42867,G__42868));
})(),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);

var G__43168 = (i + (1));
i = G__43168;
continue;
} else {
return null;
}
break;
}
});
sci.impl.jit.emit_expr = (function sci$impl$jit$emit_expr(st,amb,x){
var vec__42872 = sci.impl.jit.__GT_ast(x);
var op = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42872,(0),null);
var a = vec__42872;
var G__42888 = op;
var G__42888__$1 = (((G__42888 instanceof cljs.core.Keyword))?G__42888.fqn:null);
switch (G__42888__$1) {
case "const":
var vec__42889 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42889,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42889,(1),null);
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
var vec__42892 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42892,(0),null);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42892,(1),null);
return sci.impl.jit.slot(st,idx);

break;
case "escape":
var vec__42895 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42895,(0),null);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42895,(1),null);
return sci.impl.jit.js_call.cljs$core$IFn$_invoke$arity$variadic(sci.impl.jit.interpret,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.const_BANG_(st,node),"CTX","B"], 0));

break;
case "if":
var vec__42898 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42898,(0),null);
var test = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42898,(1),null);
var then = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42898,(2),null);
var else$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42898,(3),null);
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
var vec__42902 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42902,(0),null);
var children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42902,(1),null);
if(cljs.core.empty_QMARK_(children)){
return "null";
} else {
var seq__42905_43172 = cljs.core.seq(cljs.core.butlast(children));
var chunk__42906_43173 = null;
var count__42907_43174 = (0);
var i__42908_43175 = (0);
while(true){
if((i__42908_43175 < count__42907_43174)){
var child_43176 = chunk__42906_43173.cljs$core$IIndexed$_nth$arity$2(null,i__42908_43175);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(st,amb,child_43176) : sci.impl.jit.emit_expr.call(null,st,amb,child_43176)),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);


var G__43177 = seq__42905_43172;
var G__43178 = chunk__42906_43173;
var G__43179 = count__42907_43174;
var G__43180 = (i__42908_43175 + (1));
seq__42905_43172 = G__43177;
chunk__42906_43173 = G__43178;
count__42907_43174 = G__43179;
i__42908_43175 = G__43180;
continue;
} else {
var temp__5825__auto___43181 = cljs.core.seq(seq__42905_43172);
if(temp__5825__auto___43181){
var seq__42905_43182__$1 = temp__5825__auto___43181;
if(cljs.core.chunked_seq_QMARK_(seq__42905_43182__$1)){
var c__5694__auto___43183 = cljs.core.chunk_first(seq__42905_43182__$1);
var G__43184 = cljs.core.chunk_rest(seq__42905_43182__$1);
var G__43185 = c__5694__auto___43183;
var G__43186 = cljs.core.count(c__5694__auto___43183);
var G__43187 = (0);
seq__42905_43172 = G__43184;
chunk__42906_43173 = G__43185;
count__42907_43174 = G__43186;
i__42908_43175 = G__43187;
continue;
} else {
var child_43188 = cljs.core.first(seq__42905_43182__$1);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(st,amb,child_43188) : sci.impl.jit.emit_expr.call(null,st,amb,child_43188)),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);


var G__43190 = cljs.core.next(seq__42905_43182__$1);
var G__43191 = null;
var G__43192 = (0);
var G__43193 = (0);
seq__42905_43172 = G__43190;
chunk__42906_43173 = G__43191;
count__42907_43174 = G__43192;
i__42908_43175 = G__43193;
continue;
}
} else {
}
}
break;
}

var G__42913 = st;
var G__42914 = amb;
var G__42915 = cljs.core.last(children);
return (sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(G__42913,G__42914,G__42915) : sci.impl.jit.emit_expr.call(null,G__42913,G__42914,G__42915));
}

break;
case "let":
var vec__42916 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42916,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42916,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42916,(2),null);
var body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42916,(3),null);
sci.impl.jit.emit_let_bindings(st,amb,a);

return (sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(st,amb,body) : sci.impl.jit.emit_expr.call(null,st,amb,body));

break;
case "or":
case "and":
var vec__42919 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42919,(0),null);
var children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42919,(1),null);
var res = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",res,";"], 0));

sci.impl.jit.emit_chain(st,amb,res,children,cljs.core.keyword_identical_QMARK_(new cljs.core.Keyword(null,"and","and",-971899817),op));

return res;

break;
case "iget":
var vec__42922 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42922,(0),null);
var obj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42922,(1),null);
var field_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42922,(2),null);
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.emit_arg(st,amb,obj))+"["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(JSON.stringify(field_name))+"]");

break;
case "iset":
var vec__42925 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42925,(0),null);
var obj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42925,(1),null);
var field_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42925,(2),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42925,(3),null);
var obj_expr = sci.impl.jit.emit_arg(st,amb,obj);
var val_expr = sci.impl.jit.emit_arg(st,amb,val);
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(obj_expr)+"["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(JSON.stringify(field_name))+"]="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(val_expr)+")");

break;
case "imeth":
var vec__42928 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42928,(0),null);
var obj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42928,(1),null);
var meth_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42928,(2),null);
var arg_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42928,(3),null);
var obj_expr = sci.impl.jit.emit_arg(st,amb,obj);
var meth = sci.impl.jit.tmp_BANG_(st);
var key_lit = (""+"["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(JSON.stringify(meth_name))+"]");
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",meth,"=",obj_expr,key_lit,";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["if(",meth,"==null)throw new Error(",JSON.stringify((""+"Could not find instance method: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(meth_name))),");"], 0));

var args = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__42869_SHARP_){
return sci.impl.jit.emit_arg(st,amb,p1__42869_SHARP_);
}),arg_children);
return (""+"Reflect.apply("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(meth)+","+cljs.core.str.cljs$core$IFn$_invoke$arity$1(obj_expr)+",["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(args))+"])");

break;
case "case":
var vec__42931 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42931,(0),null);
var dispatch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42931,(1),null);
var idx_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42931,(2),null);
var branches = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42931,(3),null);
var default$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42931,(4),null);
var dispatch_expr = sci.impl.jit.emit_arg(st,amb,dispatch);
var idx_map_ref = sci.impl.jit.const_BANG_(st,idx_map);
var branch_idx = sci.impl.jit.tmp_BANG_(st);
var res = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",res,";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",branch_idx,"=",sci.impl.jit.js_call.cljs$core$IFn$_invoke$arity$variadic(sci.impl.jit.case_branch_index,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([idx_map_ref,dispatch_expr], 0)),";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["switch(",branch_idx,"){"], 0));

var n__5762__auto___43199 = cljs.core.count(branches);
var i_43200 = (0);
while(true){
if((i_43200 < n__5762__auto___43199)){
sci.impl.jit.invalidate_stack_BANG_(st);

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["case ",i_43200,":"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([res,"=",(function (){var G__42947 = st;
var G__42948 = amb;
var G__42949 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(branches,i_43200);
return (sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(G__42947,G__42948,G__42949) : sci.impl.jit.emit_expr.call(null,G__42947,G__42948,G__42949));
})(),";"], 0));

sci.impl.jit.line_BANG_(st,"break;");

var G__43205 = (i_43200 + (1));
i_43200 = G__43205;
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
var vec__42952 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42952,(0),null);
var body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42952,(1),null);
var catches = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42952,(2),null);
var fin = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42952,(3),null);
var sci_error = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42952,(4),null);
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
var vec__42959 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42959,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42959,(1),null);
var class$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42959,(2),null);
var arg_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42959,(3),null);
var stack = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42959,(4),null);
var idx = sci.impl.jit.intern_stack_BANG_(st,stack,amb);
sci.impl.jit.assert_stack_BANG_(st,idx);

var args = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__42870_SHARP_){
return sci.impl.jit.emit_arg(st,idx,p1__42870_SHARP_);
}),arg_children);
if(cljs.core.fn_QMARK_(method)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.const_BANG_(st,method.bind(class$)))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(args))+")");
} else {
return (""+"Reflect.apply("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.const_BANG_(st,method))+","+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.const_BANG_(st,class$))+",["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(args))+"])");
}

break;
case "vderef":
var vec__42972 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42972,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42972,(1),null);
return sci.impl.jit.js_call.cljs$core$IFn$_invoke$arity$variadic(sci.impl.jit.deref_var,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.const_BANG_(st,v)], 0));

break;
case "mkfn":
var vec__42975 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42975,(0),null);
var mk = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42975,(1),null);
var capture_pairs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42975,(2),null);
var enclosed_cnt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42975,(3),null);
var mk_ref = sci.impl.jit.const_BANG_(st,mk);
if((enclosed_cnt == null)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mk_ref)+"(CTX,null)");
} else {
var enclosed = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",enclosed,"=new Array(",enclosed_cnt,");"], 0));

var seq__42978_43206 = cljs.core.seq(capture_pairs);
var chunk__42979_43207 = null;
var count__42980_43208 = (0);
var i__42981_43209 = (0);
while(true){
if((i__42981_43209 < count__42980_43208)){
var vec__42988_43210 = chunk__42979_43207.cljs$core$IIndexed$_nth$arity$2(null,i__42981_43209);
var binding_idx_43211 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42988_43210,(0),null);
var enclosed_idx_43212 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42988_43210,(1),null);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([enclosed,"[",enclosed_idx_43212,"]=",sci.impl.jit.slot(st,binding_idx_43211),";"], 0));


var G__43213 = seq__42978_43206;
var G__43214 = chunk__42979_43207;
var G__43215 = count__42980_43208;
var G__43216 = (i__42981_43209 + (1));
seq__42978_43206 = G__43213;
chunk__42979_43207 = G__43214;
count__42980_43208 = G__43215;
i__42981_43209 = G__43216;
continue;
} else {
var temp__5825__auto___43217 = cljs.core.seq(seq__42978_43206);
if(temp__5825__auto___43217){
var seq__42978_43218__$1 = temp__5825__auto___43217;
if(cljs.core.chunked_seq_QMARK_(seq__42978_43218__$1)){
var c__5694__auto___43219 = cljs.core.chunk_first(seq__42978_43218__$1);
var G__43220 = cljs.core.chunk_rest(seq__42978_43218__$1);
var G__43221 = c__5694__auto___43219;
var G__43222 = cljs.core.count(c__5694__auto___43219);
var G__43223 = (0);
seq__42978_43206 = G__43220;
chunk__42979_43207 = G__43221;
count__42980_43208 = G__43222;
i__42981_43209 = G__43223;
continue;
} else {
var vec__42991_43227 = cljs.core.first(seq__42978_43218__$1);
var binding_idx_43228 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42991_43227,(0),null);
var enclosed_idx_43229 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42991_43227,(1),null);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([enclosed,"[",enclosed_idx_43229,"]=",sci.impl.jit.slot(st,binding_idx_43228),";"], 0));


var G__43230 = cljs.core.next(seq__42978_43218__$1);
var G__43231 = null;
var G__43232 = (0);
var G__43233 = (0);
seq__42978_43206 = G__43230;
chunk__42979_43207 = G__43231;
count__42980_43208 = G__43232;
i__42981_43209 = G__43233;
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
var vec__42994 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42994,(0),null);
var ctor = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42994,(1),null);
var arg_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42994,(2),null);
var args = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__42871_SHARP_){
return sci.impl.jit.emit_arg(st,amb,p1__42871_SHARP_);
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__42888__$1))));

}
});
sci.impl.jit.emit_tail = (function sci$impl$jit$emit_tail(st,amb,x){
var vec__43004 = sci.impl.jit.__GT_ast(x);
var op = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43004,(0),null);
var a = vec__43004;
var G__43007 = op;
var G__43007__$1 = (((G__43007 instanceof cljs.core.Keyword))?G__43007.fqn:null);
switch (G__43007__$1) {
case "if":
var vec__43009 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43009,(0),null);
var test = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43009,(1),null);
var then = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43009,(2),null);
var else$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43009,(3),null);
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
var vec__43013 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43013,(0),null);
var children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43013,(1),null);
if(cljs.core.empty_QMARK_(children)){
return sci.impl.jit.line_BANG_(st,"return null;");
} else {
var seq__43016_43235 = cljs.core.seq(cljs.core.butlast(children));
var chunk__43017_43236 = null;
var count__43018_43237 = (0);
var i__43019_43238 = (0);
while(true){
if((i__43019_43238 < count__43018_43237)){
var child_43239 = chunk__43017_43236.cljs$core$IIndexed$_nth$arity$2(null,i__43019_43238);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.emit_expr(st,amb,child_43239),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);


var G__43240 = seq__43016_43235;
var G__43241 = chunk__43017_43236;
var G__43242 = count__43018_43237;
var G__43243 = (i__43019_43238 + (1));
seq__43016_43235 = G__43240;
chunk__43017_43236 = G__43241;
count__43018_43237 = G__43242;
i__43019_43238 = G__43243;
continue;
} else {
var temp__5825__auto___43244 = cljs.core.seq(seq__43016_43235);
if(temp__5825__auto___43244){
var seq__43016_43245__$1 = temp__5825__auto___43244;
if(cljs.core.chunked_seq_QMARK_(seq__43016_43245__$1)){
var c__5694__auto___43246 = cljs.core.chunk_first(seq__43016_43245__$1);
var G__43247 = cljs.core.chunk_rest(seq__43016_43245__$1);
var G__43248 = c__5694__auto___43246;
var G__43249 = cljs.core.count(c__5694__auto___43246);
var G__43250 = (0);
seq__43016_43235 = G__43247;
chunk__43017_43236 = G__43248;
count__43018_43237 = G__43249;
i__43019_43238 = G__43250;
continue;
} else {
var child_43251 = cljs.core.first(seq__43016_43245__$1);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.emit_expr(st,amb,child_43251),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);


var G__43252 = cljs.core.next(seq__43016_43245__$1);
var G__43253 = null;
var G__43254 = (0);
var G__43255 = (0);
seq__43016_43235 = G__43252;
chunk__43017_43236 = G__43253;
count__43018_43237 = G__43254;
i__43019_43238 = G__43255;
continue;
}
} else {
}
}
break;
}

var G__43024 = st;
var G__43025 = amb;
var G__43026 = cljs.core.last(children);
return (sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3(G__43024,G__43025,G__43026) : sci.impl.jit.emit_tail.call(null,G__43024,G__43025,G__43026));
}

break;
case "let":
var vec__43027 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43027,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43027,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43027,(2),null);
var body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43027,(3),null);
sci.impl.jit.emit_let_bindings(st,amb,a);

return (sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3(st,amb,body) : sci.impl.jit.emit_tail.call(null,st,amb,body));

break;
case "or":
case "and":
var vec__43030 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43030,(0),null);
var children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43030,(1),null);
var and_QMARK_ = cljs.core.keyword_identical_QMARK_(new cljs.core.Keyword(null,"and","and",-971899817),op);
var res = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",res,";"], 0));

var seq__43033_43256 = cljs.core.seq(cljs.core.butlast(children));
var chunk__43034_43257 = null;
var count__43035_43258 = (0);
var i__43036_43259 = (0);
while(true){
if((i__43036_43259 < count__43035_43258)){
var child_43260 = chunk__43034_43257.cljs$core$IIndexed$_nth$arity$2(null,i__43036_43259);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([res,"=",sci.impl.jit.emit_expr(st,amb,child_43260),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["if(",((and_QMARK_)?"!":null),sci.impl.jit.truthy(res),")return ",res,";"], 0));


var G__43262 = seq__43033_43256;
var G__43263 = chunk__43034_43257;
var G__43264 = count__43035_43258;
var G__43265 = (i__43036_43259 + (1));
seq__43033_43256 = G__43262;
chunk__43034_43257 = G__43263;
count__43035_43258 = G__43264;
i__43036_43259 = G__43265;
continue;
} else {
var temp__5825__auto___43266 = cljs.core.seq(seq__43033_43256);
if(temp__5825__auto___43266){
var seq__43033_43267__$1 = temp__5825__auto___43266;
if(cljs.core.chunked_seq_QMARK_(seq__43033_43267__$1)){
var c__5694__auto___43268 = cljs.core.chunk_first(seq__43033_43267__$1);
var G__43269 = cljs.core.chunk_rest(seq__43033_43267__$1);
var G__43270 = c__5694__auto___43268;
var G__43271 = cljs.core.count(c__5694__auto___43268);
var G__43272 = (0);
seq__43033_43256 = G__43269;
chunk__43034_43257 = G__43270;
count__43035_43258 = G__43271;
i__43036_43259 = G__43272;
continue;
} else {
var child_43273 = cljs.core.first(seq__43033_43267__$1);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([res,"=",sci.impl.jit.emit_expr(st,amb,child_43273),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["if(",((and_QMARK_)?"!":null),sci.impl.jit.truthy(res),")return ",res,";"], 0));


var G__43274 = cljs.core.next(seq__43033_43267__$1);
var G__43275 = null;
var G__43276 = (0);
var G__43277 = (0);
seq__43033_43256 = G__43274;
chunk__43034_43257 = G__43275;
count__43035_43258 = G__43276;
i__43036_43259 = G__43277;
continue;
}
} else {
}
}
break;
}

var G__43042 = st;
var G__43043 = amb;
var G__43044 = cljs.core.last(children);
return (sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3(G__43042,G__43043,G__43044) : sci.impl.jit.emit_tail.call(null,G__43042,G__43043,G__43044));

break;
case "recur":
var vec__43045 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43045,(0),null);
var args = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43045,(1),null);
var spilled = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__43003_SHARP_){
return sci.impl.jit.emit_arg(st,amb,p1__43003_SHARP_);
}),args);
var n__5762__auto___43282 = cljs.core.count(spilled);
var i_43284 = (0);
while(true){
if((i_43284 < n__5762__auto___43282)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.slot(st,i_43284),"=",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(spilled,i_43284),";"], 0));

var G__43286 = (i_43284 + (1));
i_43284 = G__43286;
continue;
} else {
}
break;
}

return sci.impl.jit.line_BANG_(st,"continue r;");

break;
case "case":
var vec__43058 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43058,(0),null);
var dispatch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43058,(1),null);
var idx_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43058,(2),null);
var branches = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43058,(3),null);
var default$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43058,(4),null);
var dispatch_expr = sci.impl.jit.emit_arg(st,amb,dispatch);
var idx_map_ref = sci.impl.jit.const_BANG_(st,idx_map);
var branch_idx = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",branch_idx,"=",sci.impl.jit.js_call.cljs$core$IFn$_invoke$arity$variadic(sci.impl.jit.case_branch_index,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([idx_map_ref,dispatch_expr], 0)),";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["switch(",branch_idx,"){"], 0));

var n__5762__auto___43290 = cljs.core.count(branches);
var i_43291 = (0);
while(true){
if((i_43291 < n__5762__auto___43290)){
sci.impl.jit.invalidate_stack_BANG_(st);

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["case ",i_43291,":"], 0));

var G__43062_43292 = st;
var G__43063_43293 = amb;
var G__43064_43294 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(branches,i_43291);
(sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3(G__43062_43292,G__43063_43293,G__43064_43294) : sci.impl.jit.emit_tail.call(null,G__43062_43292,G__43063_43293,G__43064_43294));

var G__43295 = (i_43291 + (1));
i_43291 = G__43295;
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
var vec__43065 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43065,(0),null);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43065,(1),null);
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
var G__43074 = arity;
switch (G__43074) {
case (0):
return (function (){
var i = (state[(0)]);
if((i == null)){
var fexpr__43075 = ensure_BANG_();
return (fexpr__43075.cljs$core$IFn$_invoke$arity$0 ? fexpr__43075.cljs$core$IFn$_invoke$arity$0() : fexpr__43075.call(null));
} else {
return (i.cljs$core$IFn$_invoke$arity$0 ? i.cljs$core$IFn$_invoke$arity$0() : i.call(null));
}
});

break;
case (1):
return (function (a){
var i = (state[(0)]);
if((i == null)){
var fexpr__43076 = ensure_BANG_();
return (fexpr__43076.cljs$core$IFn$_invoke$arity$1 ? fexpr__43076.cljs$core$IFn$_invoke$arity$1(a) : fexpr__43076.call(null,a));
} else {
return (i.cljs$core$IFn$_invoke$arity$1 ? i.cljs$core$IFn$_invoke$arity$1(a) : i.call(null,a));
}
});

break;
case (2):
return (function (a,b){
var i = (state[(0)]);
if((i == null)){
var fexpr__43077 = ensure_BANG_();
return (fexpr__43077.cljs$core$IFn$_invoke$arity$2 ? fexpr__43077.cljs$core$IFn$_invoke$arity$2(a,b) : fexpr__43077.call(null,a,b));
} else {
return (i.cljs$core$IFn$_invoke$arity$2 ? i.cljs$core$IFn$_invoke$arity$2(a,b) : i.call(null,a,b));
}
});

break;
case (3):
return (function (a,b,c){
var i = (state[(0)]);
if((i == null)){
var fexpr__43079 = ensure_BANG_();
return (fexpr__43079.cljs$core$IFn$_invoke$arity$3 ? fexpr__43079.cljs$core$IFn$_invoke$arity$3(a,b,c) : fexpr__43079.call(null,a,b,c));
} else {
return (i.cljs$core$IFn$_invoke$arity$3 ? i.cljs$core$IFn$_invoke$arity$3(a,b,c) : i.call(null,a,b,c));
}
});

break;
case (4):
return (function (a,b,c,d__$1){
var i = (state[(0)]);
if((i == null)){
var fexpr__43081 = ensure_BANG_();
return (fexpr__43081.cljs$core$IFn$_invoke$arity$4 ? fexpr__43081.cljs$core$IFn$_invoke$arity$4(a,b,c,d__$1) : fexpr__43081.call(null,a,b,c,d__$1));
} else {
return (i.cljs$core$IFn$_invoke$arity$4 ? i.cljs$core$IFn$_invoke$arity$4(a,b,c,d__$1) : i.call(null,a,b,c,d__$1));
}
});

break;
case (5):
return (function (a,b,c,d__$1,e){
var i = (state[(0)]);
if((i == null)){
var fexpr__43082 = ensure_BANG_();
return (fexpr__43082.cljs$core$IFn$_invoke$arity$5 ? fexpr__43082.cljs$core$IFn$_invoke$arity$5(a,b,c,d__$1,e) : fexpr__43082.call(null,a,b,c,d__$1,e));
} else {
return (i.cljs$core$IFn$_invoke$arity$5 ? i.cljs$core$IFn$_invoke$arity$5(a,b,c,d__$1,e) : i.call(null,a,b,c,d__$1,e));
}
});

break;
case (6):
return (function (a,b,c,d__$1,e,f){
var i = (state[(0)]);
if((i == null)){
var fexpr__43084 = ensure_BANG_();
return (fexpr__43084.cljs$core$IFn$_invoke$arity$6 ? fexpr__43084.cljs$core$IFn$_invoke$arity$6(a,b,c,d__$1,e,f) : fexpr__43084.call(null,a,b,c,d__$1,e,f));
} else {
return (i.cljs$core$IFn$_invoke$arity$6 ? i.cljs$core$IFn$_invoke$arity$6(a,b,c,d__$1,e,f) : i.call(null,a,b,c,d__$1,e,f));
}
});

break;
case (7):
return (function (a,b,c,d__$1,e,f,g){
var i = (state[(0)]);
if((i == null)){
var fexpr__43086 = ensure_BANG_();
return (fexpr__43086.cljs$core$IFn$_invoke$arity$7 ? fexpr__43086.cljs$core$IFn$_invoke$arity$7(a,b,c,d__$1,e,f,g) : fexpr__43086.call(null,a,b,c,d__$1,e,f,g));
} else {
return (i.cljs$core$IFn$_invoke$arity$7 ? i.cljs$core$IFn$_invoke$arity$7(a,b,c,d__$1,e,f,g) : i.call(null,a,b,c,d__$1,e,f,g));
}
});

break;
case (8):
return (function (a,b,c,d__$1,e,f,g,h){
var i = (state[(0)]);
if((i == null)){
var fexpr__43088 = ensure_BANG_();
return (fexpr__43088.cljs$core$IFn$_invoke$arity$8 ? fexpr__43088.cljs$core$IFn$_invoke$arity$8(a,b,c,d__$1,e,f,g,h) : fexpr__43088.call(null,a,b,c,d__$1,e,f,g,h));
} else {
return (i.cljs$core$IFn$_invoke$arity$8 ? i.cljs$core$IFn$_invoke$arity$8(a,b,c,d__$1,e,f,g,h) : i.call(null,a,b,c,d__$1,e,f,g,h));
}
});

break;
case (9):
return (function (a,b,c,d__$1,e,f,g,h,i_STAR_){
var i = (state[(0)]);
if((i == null)){
var fexpr__43089 = ensure_BANG_();
return (fexpr__43089.cljs$core$IFn$_invoke$arity$9 ? fexpr__43089.cljs$core$IFn$_invoke$arity$9(a,b,c,d__$1,e,f,g,h,i_STAR_) : fexpr__43089.call(null,a,b,c,d__$1,e,f,g,h,i_STAR_));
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
var params = (cljs.core.truth_(locals_QMARK_)?cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__43091_SHARP_){
return (""+"b"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__43091_SHARP_));
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(arity)):cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__43092_SHARP_){
return (""+"p"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__43092_SHARP_));
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(arity)));
if(cljs.core.truth_(locals_QMARK_)){
if((invoc_size > arity)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",sci.impl.jit.join_args(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__43093_SHARP_){
return (""+"b"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__43093_SHARP_));
}),cljs.core.range.cljs$core$IFn$_invoke$arity$2(arity,invoc_size))),";"], 0));
} else {
}

if(cljs.core.truth_(e2i_idxs)){
var n__5762__auto___43314 = e2i_idxs.length;
var i_43315 = (0);
while(true){
if((i_43315 < n__5762__auto___43314)){
var pair_43316 = (e2i_idxs[i_43315]);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["b",(pair_43316[(1)]),"=E[",(pair_43316[(0)]),"];"], 0));

var G__43317 = (i_43315 + (1));
i_43315 = G__43317;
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

var n__5762__auto___43318 = arity;
var i_43319 = (0);
while(true){
if((i_43319 < n__5762__auto___43318)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["B[",i_43319,"]=p",i_43319,";"], 0));

var G__43320 = (i_43319 + (1));
i_43319 = G__43320;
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
var factory = (function (){var G__43104 = st.consts;
var G__43105 = sci.impl.jit.helpers;
var fexpr__43103 = (new Function("C","H",src));
return (fexpr__43103.cljs$core$IFn$_invoke$arity$2 ? fexpr__43103.cljs$core$IFn$_invoke$arity$2(G__43104,G__43105) : fexpr__43103.call(null,G__43104,G__43105));
})();
return (function (ctx,enclosed_array){
var G__43106 = ctx;
var G__43107 = enclosed_array;
var G__43108 = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (factory.cljs$core$IFn$_invoke$arity$3 ? factory.cljs$core$IFn$_invoke$arity$3(G__43106,G__43107,G__43108) : factory.call(null,G__43106,G__43107,G__43108));
});
}catch (e43098){var e = e43098;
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
