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
sci.impl.jit.helpers = (function (){var obj42412 = ({"d":cljs.core.deref,"s":sci.impl.utils.recur,"tw":(function (ctx,e,stack){
if((stack == null)){
return e;
} else {
try{return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$3(ctx,e,sci.impl.types.__GT_NodeR(null,stack,null));
}catch (e42413){var e2 = e42413;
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
return obj42412;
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
var G__42421 = op;
var G__42421__$1 = (((G__42421 instanceof cljs.core.Keyword))?G__42421.fqn:null);
switch (G__42421__$1) {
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
var vec__42438 = sci.impl.jit.__GT_ast(x);
var op = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42438,(0),null);
var x1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42438,(1),null);
var x2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42438,(2),null);
var x3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42438,(3),null);
var x4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42438,(4),null);
var G__42441 = op;
var G__42441__$1 = (((G__42441 instanceof cljs.core.Keyword))?G__42441.fqn:null);
switch (G__42441__$1) {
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
var len__5897__auto___43104 = arguments.length;
var i__5898__auto___43105 = (0);
while(true){
if((i__5898__auto___43105 < len__5897__auto___43104)){
args__5903__auto__.push((arguments[i__5898__auto___43105]));

var G__43106 = (i__5898__auto___43105 + (1));
i__5898__auto___43105 = G__43106;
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
(sci.impl.jit.stmt_BANG_.cljs$lang$applyTo = (function (seq42468){
var G__42469 = cljs.core.first(seq42468);
var seq42468__$1 = cljs.core.next(seq42468);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__42469,seq42468__$1);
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
var len__5897__auto___43114 = arguments.length;
var i__5898__auto___43115 = (0);
while(true){
if((i__5898__auto___43115 < len__5897__auto___43114)){
args__5903__auto__.push((arguments[i__5898__auto___43115]));

var G__43116 = (i__5898__auto___43115 + (1));
i__5898__auto___43115 = G__43116;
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
(sci.impl.jit.js_call.cljs$lang$applyTo = (function (seq42525){
var G__42526 = cljs.core.first(seq42525);
var seq42525__$1 = cljs.core.next(seq42525);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__42526,seq42525__$1);
}));

/**
 * Arity-specific invoke fn of a multi-arity CLJS fn, when present.
 *   Property access in CLJS source, so it survives advanced renaming.
 */
sci.impl.jit.arity_impl = (function sci$impl$jit$arity_impl(f,n){
var G__42572 = n;
switch (G__42572) {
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
sci.impl.jit.op_gens_1 = (function (){var G__42573 = (new Map());
G__42573.set(cljs.core.inc,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"+1)");
}));

G__42573.set(cljs.core.dec,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"-1)");
}));

G__42573.set(cljs.core.unchecked_inc,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"+1)");
}));

G__42573.set(cljs.core.unchecked_dec,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"-1)");
}));

G__42573.set(cljs.core.zero_QMARK_,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"===0)");
}));

G__42573.set(cljs.core.pos_QMARK_,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+">0)");
}));

G__42573.set(cljs.core.neg_QMARK_,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"<0)");
}));

G__42573.set(cljs.core.nil_QMARK_,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"==null)");
}));

G__42573.set(cljs.core.not,(function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"==null||"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+"===false)");
}));

return G__42573;
})();
sci.impl.jit.bin_op = (function sci$impl$jit$bin_op(op){
return (function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(0)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(op)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(1)))+")");
});
});
sci.impl.jit.op_gens_2 = (function (){var G__42628 = (new Map());
G__42628.set(cljs.core._PLUS_,sci.impl.jit.bin_op("+"));

G__42628.set(cljs.core._,sci.impl.jit.bin_op("-"));

G__42628.set(cljs.core._STAR_,sci.impl.jit.bin_op("*"));

G__42628.set(cljs.core.unchecked_add,sci.impl.jit.bin_op("+"));

G__42628.set(cljs.core.unchecked_subtract,sci.impl.jit.bin_op("-"));

G__42628.set(cljs.core.unchecked_multiply,sci.impl.jit.bin_op("*"));

G__42628.set(cljs.core._LT_,sci.impl.jit.bin_op("<"));

G__42628.set(cljs.core._GT_,sci.impl.jit.bin_op(">"));

G__42628.set(cljs.core._LT__EQ_,sci.impl.jit.bin_op("<="));

G__42628.set(cljs.core._GT__EQ_,sci.impl.jit.bin_op(">="));

return G__42628;
})();
sci.impl.jit.eq_eq = cljs.core._EQ__EQ_;
sci.impl.jit.eq_eq_gen = sci.impl.jit.bin_op("===");
sci.impl.jit.n_op = (function sci$impl$jit$n_op(op){
return (function (a){
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.to_array(a).join(op))+")");
});
});
sci.impl.jit.op_gens_n = (function (){var G__42650 = (new Map());
G__42650.set(cljs.core._PLUS_,sci.impl.jit.n_op("+"));

G__42650.set(cljs.core._,sci.impl.jit.n_op("-"));

G__42650.set(cljs.core._STAR_,sci.impl.jit.n_op("*"));

G__42650.set(cljs.core.unchecked_add,sci.impl.jit.n_op("+"));

G__42650.set(cljs.core.unchecked_subtract,sci.impl.jit.n_op("-"));

G__42650.set(cljs.core.unchecked_multiply,sci.impl.jit.n_op("*"));

return G__42650;
})();
sci.impl.jit.op_gen = (function sci$impl$jit$op_gen(f,n){
var G__42651 = n;
switch (G__42651) {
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
sci.impl.jit.emit_call = (function sci$impl$jit$emit_call(st,amb,p__42655){
var vec__42656 = p__42655;
var op = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42656,(0),null);
var callee = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42656,(1),null);
var children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42656,(2),null);
var stack = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42656,(3),null);
var n = cljs.core.count(children);
var idx = sci.impl.jit.intern_stack_BANG_(st,stack,amb);
sci.impl.jit.assert_stack_BANG_(st,idx);

var G__42659 = op;
var G__42659__$1 = (((G__42659 instanceof cljs.core.Keyword))?G__42659.fqn:null);
switch (G__42659__$1) {
case "call-direct":
var gen = (((callee === sci.impl.jit.eq_eq))?((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((2),n)) && (cljs.core.every_QMARK_((function (p1__42652_SHARP_){
var G__42660 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(sci.impl.jit.__GT_ast(p1__42652_SHARP_),(0));
var G__42660__$1 = (((G__42660 instanceof cljs.core.Keyword))?G__42660.fqn:null);
switch (G__42660__$1) {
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
var args = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__42653_SHARP_){
return sci.impl.jit.emit_arg(st,idx,p1__42653_SHARP_);
}),children);
if(cljs.core.truth_(gen)){
return (gen.cljs$core$IFn$_invoke$arity$1 ? gen.cljs$core$IFn$_invoke$arity$1(args) : gen.call(null,args));
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(head)+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(args))+")");
}

break;
default:
var head = (function (){var G__42682 = op;
var G__42682__$1 = (((G__42682 instanceof cljs.core.Keyword))?G__42682.fqn:null);
switch (G__42682__$1) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__42682__$1))));

}
})();
var args = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__42654_SHARP_){
return sci.impl.jit.emit_arg(st,idx,p1__42654_SHARP_);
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
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([t,"=",(function (){var G__42683 = st;
var G__42684 = amb;
var G__42685 = cljs.core.first(children);
return (sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(G__42683,G__42684,G__42685) : sci.impl.jit.emit_expr.call(null,G__42683,G__42684,G__42685));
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
sci.impl.jit.emit_let_bindings = (function sci$impl$jit$emit_let_bindings(st,amb,p__42686){
var vec__42687 = p__42686;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42687,(0),null);
var idxs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42687,(1),null);
var inits = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42687,(2),null);
var _body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42687,(3),null);
var n__5762__auto__ = cljs.core.count(idxs);
var i = (0);
while(true){
if((i < n__5762__auto__)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.slot(st,cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,i)),"=",(function (){var G__42690 = st;
var G__42691 = amb;
var G__42692 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(inits,i);
return (sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(G__42690,G__42691,G__42692) : sci.impl.jit.emit_expr.call(null,G__42690,G__42691,G__42692));
})(),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);

var G__43140 = (i + (1));
i = G__43140;
continue;
} else {
return null;
}
break;
}
});
sci.impl.jit.emit_expr = (function sci$impl$jit$emit_expr(st,amb,x){
var vec__42698 = sci.impl.jit.__GT_ast(x);
var op = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42698,(0),null);
var a = vec__42698;
var G__42701 = op;
var G__42701__$1 = (((G__42701 instanceof cljs.core.Keyword))?G__42701.fqn:null);
switch (G__42701__$1) {
case "const":
var vec__42704 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42704,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42704,(1),null);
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
var vec__42707 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42707,(0),null);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42707,(1),null);
return sci.impl.jit.slot(st,idx);

break;
case "escape":
var vec__42710 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42710,(0),null);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42710,(1),null);
return sci.impl.jit.js_call.cljs$core$IFn$_invoke$arity$variadic(sci.impl.jit.interpret,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.const_BANG_(st,node),"CTX","B"], 0));

break;
case "if":
var vec__42713 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42713,(0),null);
var test = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42713,(1),null);
var then = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42713,(2),null);
var else$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42713,(3),null);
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
var vec__42716 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42716,(0),null);
var children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42716,(1),null);
if(cljs.core.empty_QMARK_(children)){
return "null";
} else {
var seq__42719_43144 = cljs.core.seq(cljs.core.butlast(children));
var chunk__42720_43145 = null;
var count__42721_43146 = (0);
var i__42722_43147 = (0);
while(true){
if((i__42722_43147 < count__42721_43146)){
var child_43148 = chunk__42720_43145.cljs$core$IIndexed$_nth$arity$2(null,i__42722_43147);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(st,amb,child_43148) : sci.impl.jit.emit_expr.call(null,st,amb,child_43148)),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);


var G__43150 = seq__42719_43144;
var G__43151 = chunk__42720_43145;
var G__43152 = count__42721_43146;
var G__43153 = (i__42722_43147 + (1));
seq__42719_43144 = G__43150;
chunk__42720_43145 = G__43151;
count__42721_43146 = G__43152;
i__42722_43147 = G__43153;
continue;
} else {
var temp__5825__auto___43154 = cljs.core.seq(seq__42719_43144);
if(temp__5825__auto___43154){
var seq__42719_43156__$1 = temp__5825__auto___43154;
if(cljs.core.chunked_seq_QMARK_(seq__42719_43156__$1)){
var c__5694__auto___43157 = cljs.core.chunk_first(seq__42719_43156__$1);
var G__43158 = cljs.core.chunk_rest(seq__42719_43156__$1);
var G__43159 = c__5694__auto___43157;
var G__43160 = cljs.core.count(c__5694__auto___43157);
var G__43161 = (0);
seq__42719_43144 = G__43158;
chunk__42720_43145 = G__43159;
count__42721_43146 = G__43160;
i__42722_43147 = G__43161;
continue;
} else {
var child_43162 = cljs.core.first(seq__42719_43156__$1);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(st,amb,child_43162) : sci.impl.jit.emit_expr.call(null,st,amb,child_43162)),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);


var G__43163 = cljs.core.next(seq__42719_43156__$1);
var G__43164 = null;
var G__43165 = (0);
var G__43166 = (0);
seq__42719_43144 = G__43163;
chunk__42720_43145 = G__43164;
count__42721_43146 = G__43165;
i__42722_43147 = G__43166;
continue;
}
} else {
}
}
break;
}

var G__42726 = st;
var G__42727 = amb;
var G__42728 = cljs.core.last(children);
return (sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(G__42726,G__42727,G__42728) : sci.impl.jit.emit_expr.call(null,G__42726,G__42727,G__42728));
}

break;
case "let":
var vec__42729 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42729,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42729,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42729,(2),null);
var body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42729,(3),null);
sci.impl.jit.emit_let_bindings(st,amb,a);

return (sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(st,amb,body) : sci.impl.jit.emit_expr.call(null,st,amb,body));

break;
case "or":
case "and":
var vec__42736 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42736,(0),null);
var children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42736,(1),null);
var res = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",res,";"], 0));

sci.impl.jit.emit_chain(st,amb,res,children,cljs.core.keyword_identical_QMARK_(new cljs.core.Keyword(null,"and","and",-971899817),op));

return res;

break;
case "iget":
var vec__42739 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42739,(0),null);
var obj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42739,(1),null);
var field_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42739,(2),null);
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.emit_arg(st,amb,obj))+"["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(JSON.stringify(field_name))+"]");

break;
case "iset":
var vec__42747 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42747,(0),null);
var obj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42747,(1),null);
var field_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42747,(2),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42747,(3),null);
var obj_expr = sci.impl.jit.emit_arg(st,amb,obj);
var val_expr = sci.impl.jit.emit_arg(st,amb,val);
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(obj_expr)+"["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(JSON.stringify(field_name))+"]="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(val_expr)+")");

break;
case "imeth":
var vec__42750 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42750,(0),null);
var obj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42750,(1),null);
var meth_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42750,(2),null);
var arg_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42750,(3),null);
var obj_expr = sci.impl.jit.emit_arg(st,amb,obj);
var meth = sci.impl.jit.tmp_BANG_(st);
var key_lit = (""+"["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(JSON.stringify(meth_name))+"]");
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",meth,"=",obj_expr,key_lit,";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["if(",meth,"==null)throw new Error(",JSON.stringify((""+"Could not find instance method: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(meth_name))),");"], 0));

var args = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__42694_SHARP_){
return sci.impl.jit.emit_arg(st,amb,p1__42694_SHARP_);
}),arg_children);
return (""+"Reflect.apply("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(meth)+","+cljs.core.str.cljs$core$IFn$_invoke$arity$1(obj_expr)+",["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(args))+"])");

break;
case "case":
var vec__42753 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42753,(0),null);
var dispatch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42753,(1),null);
var idx_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42753,(2),null);
var branches = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42753,(3),null);
var default$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42753,(4),null);
var dispatch_expr = sci.impl.jit.emit_arg(st,amb,dispatch);
var idx_map_ref = sci.impl.jit.const_BANG_(st,idx_map);
var branch_idx = sci.impl.jit.tmp_BANG_(st);
var res = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",res,";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",branch_idx,"=",sci.impl.jit.js_call.cljs$core$IFn$_invoke$arity$variadic(sci.impl.jit.case_branch_index,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([idx_map_ref,dispatch_expr], 0)),";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["switch(",branch_idx,"){"], 0));

var n__5762__auto___43175 = cljs.core.count(branches);
var i_43176 = (0);
while(true){
if((i_43176 < n__5762__auto___43175)){
sci.impl.jit.invalidate_stack_BANG_(st);

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["case ",i_43176,":"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([res,"=",(function (){var G__42756 = st;
var G__42757 = amb;
var G__42758 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(branches,i_43176);
return (sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_expr.cljs$core$IFn$_invoke$arity$3(G__42756,G__42757,G__42758) : sci.impl.jit.emit_expr.call(null,G__42756,G__42757,G__42758));
})(),";"], 0));

sci.impl.jit.line_BANG_(st,"break;");

var G__43177 = (i_43176 + (1));
i_43176 = G__43177;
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
var vec__42759 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42759,(0),null);
var body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42759,(1),null);
var catches = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42759,(2),null);
var fin = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42759,(3),null);
var sci_error = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42759,(4),null);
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
var vec__42776 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42776,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42776,(1),null);
var class$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42776,(2),null);
var arg_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42776,(3),null);
var stack = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42776,(4),null);
var idx = sci.impl.jit.intern_stack_BANG_(st,stack,amb);
sci.impl.jit.assert_stack_BANG_(st,idx);

var args = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__42696_SHARP_){
return sci.impl.jit.emit_arg(st,idx,p1__42696_SHARP_);
}),arg_children);
if(cljs.core.fn_QMARK_(method)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.const_BANG_(st,method.bind(class$)))+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(args))+")");
} else {
return (""+"Reflect.apply("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.const_BANG_(st,method))+","+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.const_BANG_(st,class$))+",["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.jit.join_args(args))+"])");
}

break;
case "vderef":
var vec__42779 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42779,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42779,(1),null);
return sci.impl.jit.js_call.cljs$core$IFn$_invoke$arity$variadic(sci.impl.jit.deref_var,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.const_BANG_(st,v)], 0));

break;
case "mkfn":
var vec__42790 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42790,(0),null);
var mk = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42790,(1),null);
var capture_pairs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42790,(2),null);
var enclosed_cnt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42790,(3),null);
var mk_ref = sci.impl.jit.const_BANG_(st,mk);
if((enclosed_cnt == null)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mk_ref)+"(CTX,null)");
} else {
var enclosed = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",enclosed,"=new Array(",enclosed_cnt,");"], 0));

var seq__42793_43184 = cljs.core.seq(capture_pairs);
var chunk__42794_43185 = null;
var count__42795_43186 = (0);
var i__42796_43187 = (0);
while(true){
if((i__42796_43187 < count__42795_43186)){
var vec__42803_43188 = chunk__42794_43185.cljs$core$IIndexed$_nth$arity$2(null,i__42796_43187);
var binding_idx_43189 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42803_43188,(0),null);
var enclosed_idx_43190 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42803_43188,(1),null);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([enclosed,"[",enclosed_idx_43190,"]=",sci.impl.jit.slot(st,binding_idx_43189),";"], 0));


var G__43191 = seq__42793_43184;
var G__43192 = chunk__42794_43185;
var G__43193 = count__42795_43186;
var G__43194 = (i__42796_43187 + (1));
seq__42793_43184 = G__43191;
chunk__42794_43185 = G__43192;
count__42795_43186 = G__43193;
i__42796_43187 = G__43194;
continue;
} else {
var temp__5825__auto___43195 = cljs.core.seq(seq__42793_43184);
if(temp__5825__auto___43195){
var seq__42793_43196__$1 = temp__5825__auto___43195;
if(cljs.core.chunked_seq_QMARK_(seq__42793_43196__$1)){
var c__5694__auto___43197 = cljs.core.chunk_first(seq__42793_43196__$1);
var G__43198 = cljs.core.chunk_rest(seq__42793_43196__$1);
var G__43199 = c__5694__auto___43197;
var G__43200 = cljs.core.count(c__5694__auto___43197);
var G__43201 = (0);
seq__42793_43184 = G__43198;
chunk__42794_43185 = G__43199;
count__42795_43186 = G__43200;
i__42796_43187 = G__43201;
continue;
} else {
var vec__42810_43202 = cljs.core.first(seq__42793_43196__$1);
var binding_idx_43203 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42810_43202,(0),null);
var enclosed_idx_43204 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42810_43202,(1),null);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([enclosed,"[",enclosed_idx_43204,"]=",sci.impl.jit.slot(st,binding_idx_43203),";"], 0));


var G__43205 = cljs.core.next(seq__42793_43196__$1);
var G__43206 = null;
var G__43207 = (0);
var G__43208 = (0);
seq__42793_43184 = G__43205;
chunk__42794_43185 = G__43206;
count__42795_43186 = G__43207;
i__42796_43187 = G__43208;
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
var vec__42813 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42813,(0),null);
var ctor = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42813,(1),null);
var arg_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42813,(2),null);
var args = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__42697_SHARP_){
return sci.impl.jit.emit_arg(st,amb,p1__42697_SHARP_);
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__42701__$1))));

}
});
sci.impl.jit.emit_tail = (function sci$impl$jit$emit_tail(st,amb,x){
var vec__42826 = sci.impl.jit.__GT_ast(x);
var op = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42826,(0),null);
var a = vec__42826;
var G__42829 = op;
var G__42829__$1 = (((G__42829 instanceof cljs.core.Keyword))?G__42829.fqn:null);
switch (G__42829__$1) {
case "if":
var vec__42840 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42840,(0),null);
var test = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42840,(1),null);
var then = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42840,(2),null);
var else$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42840,(3),null);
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
var vec__42843 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42843,(0),null);
var children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42843,(1),null);
if(cljs.core.empty_QMARK_(children)){
return sci.impl.jit.line_BANG_(st,"return null;");
} else {
var seq__42846_43211 = cljs.core.seq(cljs.core.butlast(children));
var chunk__42847_43212 = null;
var count__42848_43213 = (0);
var i__42849_43214 = (0);
while(true){
if((i__42849_43214 < count__42848_43213)){
var child_43215 = chunk__42847_43212.cljs$core$IIndexed$_nth$arity$2(null,i__42849_43214);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.emit_expr(st,amb,child_43215),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);


var G__43216 = seq__42846_43211;
var G__43217 = chunk__42847_43212;
var G__43218 = count__42848_43213;
var G__43219 = (i__42849_43214 + (1));
seq__42846_43211 = G__43216;
chunk__42847_43212 = G__43217;
count__42848_43213 = G__43218;
i__42849_43214 = G__43219;
continue;
} else {
var temp__5825__auto___43220 = cljs.core.seq(seq__42846_43211);
if(temp__5825__auto___43220){
var seq__42846_43221__$1 = temp__5825__auto___43220;
if(cljs.core.chunked_seq_QMARK_(seq__42846_43221__$1)){
var c__5694__auto___43222 = cljs.core.chunk_first(seq__42846_43221__$1);
var G__43223 = cljs.core.chunk_rest(seq__42846_43221__$1);
var G__43224 = c__5694__auto___43222;
var G__43225 = cljs.core.count(c__5694__auto___43222);
var G__43226 = (0);
seq__42846_43211 = G__43223;
chunk__42847_43212 = G__43224;
count__42848_43213 = G__43225;
i__42849_43214 = G__43226;
continue;
} else {
var child_43228 = cljs.core.first(seq__42846_43221__$1);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.emit_expr(st,amb,child_43228),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);


var G__43232 = cljs.core.next(seq__42846_43221__$1);
var G__43233 = null;
var G__43234 = (0);
var G__43235 = (0);
seq__42846_43211 = G__43232;
chunk__42847_43212 = G__43233;
count__42848_43213 = G__43234;
i__42849_43214 = G__43235;
continue;
}
} else {
}
}
break;
}

var G__42855 = st;
var G__42856 = amb;
var G__42857 = cljs.core.last(children);
return (sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3(G__42855,G__42856,G__42857) : sci.impl.jit.emit_tail.call(null,G__42855,G__42856,G__42857));
}

break;
case "let":
var vec__42858 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42858,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42858,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42858,(2),null);
var body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42858,(3),null);
sci.impl.jit.emit_let_bindings(st,amb,a);

return (sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3(st,amb,body) : sci.impl.jit.emit_tail.call(null,st,amb,body));

break;
case "or":
case "and":
var vec__42861 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42861,(0),null);
var children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42861,(1),null);
var and_QMARK_ = cljs.core.keyword_identical_QMARK_(new cljs.core.Keyword(null,"and","and",-971899817),op);
var res = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",res,";"], 0));

var seq__42864_43236 = cljs.core.seq(cljs.core.butlast(children));
var chunk__42865_43237 = null;
var count__42866_43238 = (0);
var i__42867_43239 = (0);
while(true){
if((i__42867_43239 < count__42866_43238)){
var child_43240 = chunk__42865_43237.cljs$core$IIndexed$_nth$arity$2(null,i__42867_43239);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([res,"=",sci.impl.jit.emit_expr(st,amb,child_43240),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["if(",((and_QMARK_)?"!":null),sci.impl.jit.truthy(res),")return ",res,";"], 0));


var G__43241 = seq__42864_43236;
var G__43242 = chunk__42865_43237;
var G__43243 = count__42866_43238;
var G__43244 = (i__42867_43239 + (1));
seq__42864_43236 = G__43241;
chunk__42865_43237 = G__43242;
count__42866_43238 = G__43243;
i__42867_43239 = G__43244;
continue;
} else {
var temp__5825__auto___43245 = cljs.core.seq(seq__42864_43236);
if(temp__5825__auto___43245){
var seq__42864_43246__$1 = temp__5825__auto___43245;
if(cljs.core.chunked_seq_QMARK_(seq__42864_43246__$1)){
var c__5694__auto___43247 = cljs.core.chunk_first(seq__42864_43246__$1);
var G__43248 = cljs.core.chunk_rest(seq__42864_43246__$1);
var G__43249 = c__5694__auto___43247;
var G__43250 = cljs.core.count(c__5694__auto___43247);
var G__43251 = (0);
seq__42864_43236 = G__43248;
chunk__42865_43237 = G__43249;
count__42866_43238 = G__43250;
i__42867_43239 = G__43251;
continue;
} else {
var child_43252 = cljs.core.first(seq__42864_43246__$1);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([res,"=",sci.impl.jit.emit_expr(st,amb,child_43252),";"], 0));

sci.impl.jit.assert_stack_BANG_(st,amb);

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["if(",((and_QMARK_)?"!":null),sci.impl.jit.truthy(res),")return ",res,";"], 0));


var G__43253 = cljs.core.next(seq__42864_43246__$1);
var G__43254 = null;
var G__43255 = (0);
var G__43256 = (0);
seq__42864_43236 = G__43253;
chunk__42865_43237 = G__43254;
count__42866_43238 = G__43255;
i__42867_43239 = G__43256;
continue;
}
} else {
}
}
break;
}

var G__42909 = st;
var G__42910 = amb;
var G__42911 = cljs.core.last(children);
return (sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3(G__42909,G__42910,G__42911) : sci.impl.jit.emit_tail.call(null,G__42909,G__42910,G__42911));

break;
case "recur":
var vec__42912 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42912,(0),null);
var args = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42912,(1),null);
var spilled = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__42825_SHARP_){
return sci.impl.jit.emit_arg(st,amb,p1__42825_SHARP_);
}),args);
var n__5762__auto___43257 = cljs.core.count(spilled);
var i_43258 = (0);
while(true){
if((i_43258 < n__5762__auto___43257)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.jit.slot(st,i_43258),"=",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(spilled,i_43258),";"], 0));

var G__43259 = (i_43258 + (1));
i_43258 = G__43259;
continue;
} else {
}
break;
}

return sci.impl.jit.line_BANG_(st,"continue r;");

break;
case "case":
var vec__42917 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42917,(0),null);
var dispatch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42917,(1),null);
var idx_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42917,(2),null);
var branches = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42917,(3),null);
var default$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42917,(4),null);
var dispatch_expr = sci.impl.jit.emit_arg(st,amb,dispatch);
var idx_map_ref = sci.impl.jit.const_BANG_(st,idx_map);
var branch_idx = sci.impl.jit.tmp_BANG_(st);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",branch_idx,"=",sci.impl.jit.js_call.cljs$core$IFn$_invoke$arity$variadic(sci.impl.jit.case_branch_index,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([idx_map_ref,dispatch_expr], 0)),";"], 0));

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["switch(",branch_idx,"){"], 0));

var n__5762__auto___43260 = cljs.core.count(branches);
var i_43261 = (0);
while(true){
if((i_43261 < n__5762__auto___43260)){
sci.impl.jit.invalidate_stack_BANG_(st);

sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["case ",i_43261,":"], 0));

var G__42920_43262 = st;
var G__42921_43263 = amb;
var G__42922_43264 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(branches,i_43261);
(sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3 ? sci.impl.jit.emit_tail.cljs$core$IFn$_invoke$arity$3(G__42920_43262,G__42921_43263,G__42922_43264) : sci.impl.jit.emit_tail.call(null,G__42920_43262,G__42921_43263,G__42922_43264));

var G__43265 = (i_43261 + (1));
i_43261 = G__43265;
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
var vec__42926 = a;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42926,(0),null);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42926,(1),null);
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
var G__42944 = arity;
switch (G__42944) {
case (0):
return (function (){
var i = (state[(0)]);
if((i == null)){
var fexpr__42945 = ensure_BANG_();
return (fexpr__42945.cljs$core$IFn$_invoke$arity$0 ? fexpr__42945.cljs$core$IFn$_invoke$arity$0() : fexpr__42945.call(null));
} else {
return (i.cljs$core$IFn$_invoke$arity$0 ? i.cljs$core$IFn$_invoke$arity$0() : i.call(null));
}
});

break;
case (1):
return (function (a){
var i = (state[(0)]);
if((i == null)){
var fexpr__42946 = ensure_BANG_();
return (fexpr__42946.cljs$core$IFn$_invoke$arity$1 ? fexpr__42946.cljs$core$IFn$_invoke$arity$1(a) : fexpr__42946.call(null,a));
} else {
return (i.cljs$core$IFn$_invoke$arity$1 ? i.cljs$core$IFn$_invoke$arity$1(a) : i.call(null,a));
}
});

break;
case (2):
return (function (a,b){
var i = (state[(0)]);
if((i == null)){
var fexpr__42948 = ensure_BANG_();
return (fexpr__42948.cljs$core$IFn$_invoke$arity$2 ? fexpr__42948.cljs$core$IFn$_invoke$arity$2(a,b) : fexpr__42948.call(null,a,b));
} else {
return (i.cljs$core$IFn$_invoke$arity$2 ? i.cljs$core$IFn$_invoke$arity$2(a,b) : i.call(null,a,b));
}
});

break;
case (3):
return (function (a,b,c){
var i = (state[(0)]);
if((i == null)){
var fexpr__42965 = ensure_BANG_();
return (fexpr__42965.cljs$core$IFn$_invoke$arity$3 ? fexpr__42965.cljs$core$IFn$_invoke$arity$3(a,b,c) : fexpr__42965.call(null,a,b,c));
} else {
return (i.cljs$core$IFn$_invoke$arity$3 ? i.cljs$core$IFn$_invoke$arity$3(a,b,c) : i.call(null,a,b,c));
}
});

break;
case (4):
return (function (a,b,c,d__$1){
var i = (state[(0)]);
if((i == null)){
var fexpr__42966 = ensure_BANG_();
return (fexpr__42966.cljs$core$IFn$_invoke$arity$4 ? fexpr__42966.cljs$core$IFn$_invoke$arity$4(a,b,c,d__$1) : fexpr__42966.call(null,a,b,c,d__$1));
} else {
return (i.cljs$core$IFn$_invoke$arity$4 ? i.cljs$core$IFn$_invoke$arity$4(a,b,c,d__$1) : i.call(null,a,b,c,d__$1));
}
});

break;
case (5):
return (function (a,b,c,d__$1,e){
var i = (state[(0)]);
if((i == null)){
var fexpr__42967 = ensure_BANG_();
return (fexpr__42967.cljs$core$IFn$_invoke$arity$5 ? fexpr__42967.cljs$core$IFn$_invoke$arity$5(a,b,c,d__$1,e) : fexpr__42967.call(null,a,b,c,d__$1,e));
} else {
return (i.cljs$core$IFn$_invoke$arity$5 ? i.cljs$core$IFn$_invoke$arity$5(a,b,c,d__$1,e) : i.call(null,a,b,c,d__$1,e));
}
});

break;
case (6):
return (function (a,b,c,d__$1,e,f){
var i = (state[(0)]);
if((i == null)){
var fexpr__42969 = ensure_BANG_();
return (fexpr__42969.cljs$core$IFn$_invoke$arity$6 ? fexpr__42969.cljs$core$IFn$_invoke$arity$6(a,b,c,d__$1,e,f) : fexpr__42969.call(null,a,b,c,d__$1,e,f));
} else {
return (i.cljs$core$IFn$_invoke$arity$6 ? i.cljs$core$IFn$_invoke$arity$6(a,b,c,d__$1,e,f) : i.call(null,a,b,c,d__$1,e,f));
}
});

break;
case (7):
return (function (a,b,c,d__$1,e,f,g){
var i = (state[(0)]);
if((i == null)){
var fexpr__42970 = ensure_BANG_();
return (fexpr__42970.cljs$core$IFn$_invoke$arity$7 ? fexpr__42970.cljs$core$IFn$_invoke$arity$7(a,b,c,d__$1,e,f,g) : fexpr__42970.call(null,a,b,c,d__$1,e,f,g));
} else {
return (i.cljs$core$IFn$_invoke$arity$7 ? i.cljs$core$IFn$_invoke$arity$7(a,b,c,d__$1,e,f,g) : i.call(null,a,b,c,d__$1,e,f,g));
}
});

break;
case (8):
return (function (a,b,c,d__$1,e,f,g,h){
var i = (state[(0)]);
if((i == null)){
var fexpr__42971 = ensure_BANG_();
return (fexpr__42971.cljs$core$IFn$_invoke$arity$8 ? fexpr__42971.cljs$core$IFn$_invoke$arity$8(a,b,c,d__$1,e,f,g,h) : fexpr__42971.call(null,a,b,c,d__$1,e,f,g,h));
} else {
return (i.cljs$core$IFn$_invoke$arity$8 ? i.cljs$core$IFn$_invoke$arity$8(a,b,c,d__$1,e,f,g,h) : i.call(null,a,b,c,d__$1,e,f,g,h));
}
});

break;
case (9):
return (function (a,b,c,d__$1,e,f,g,h,i_STAR_){
var i = (state[(0)]);
if((i == null)){
var fexpr__42972 = ensure_BANG_();
return (fexpr__42972.cljs$core$IFn$_invoke$arity$9 ? fexpr__42972.cljs$core$IFn$_invoke$arity$9(a,b,c,d__$1,e,f,g,h,i_STAR_) : fexpr__42972.call(null,a,b,c,d__$1,e,f,g,h,i_STAR_));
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
var params = (cljs.core.truth_(locals_QMARK_)?cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__42977_SHARP_){
return (""+"b"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__42977_SHARP_));
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(arity)):cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__42978_SHARP_){
return (""+"p"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__42978_SHARP_));
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(arity)));
if(cljs.core.truth_(locals_QMARK_)){
if((invoc_size > arity)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["var ",sci.impl.jit.join_args(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__42979_SHARP_){
return (""+"b"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__42979_SHARP_));
}),cljs.core.range.cljs$core$IFn$_invoke$arity$2(arity,invoc_size))),";"], 0));
} else {
}

if(cljs.core.truth_(e2i_idxs)){
var n__5762__auto___43288 = e2i_idxs.length;
var i_43289 = (0);
while(true){
if((i_43289 < n__5762__auto___43288)){
var pair_43290 = (e2i_idxs[i_43289]);
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["b",(pair_43290[(1)]),"=E[",(pair_43290[(0)]),"];"], 0));

var G__43291 = (i_43289 + (1));
i_43289 = G__43291;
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

var n__5762__auto___43292 = arity;
var i_43293 = (0);
while(true){
if((i_43293 < n__5762__auto___43292)){
sci.impl.jit.stmt_BANG_.cljs$core$IFn$_invoke$arity$variadic(st,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["B[",i_43293,"]=p",i_43293,";"], 0));

var G__43294 = (i_43293 + (1));
i_43293 = G__43294;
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
var factory = (function (){var G__43019 = st.consts;
var G__43020 = sci.impl.jit.helpers;
var fexpr__43018 = (new Function("C","H",src));
return (fexpr__43018.cljs$core$IFn$_invoke$arity$2 ? fexpr__43018.cljs$core$IFn$_invoke$arity$2(G__43019,G__43020) : fexpr__43018.call(null,G__43019,G__43020));
})();
return (function (ctx,enclosed_array){
var G__43024 = ctx;
var G__43025 = enclosed_array;
var G__43026 = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (factory.cljs$core$IFn$_invoke$arity$3 ? factory.cljs$core$IFn$_invoke$arity$3(G__43024,G__43025,G__43026) : factory.call(null,G__43024,G__43025,G__43026));
});
}catch (e42996){var e = e42996;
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
