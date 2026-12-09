var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./cljs.tagged_literals.js");
require("./sci.impl.types.js");
require("./sci.impl.jit.js");
require("./clojure.string.js");
require("./sci.ctx_store.js");
require("./sci.impl.async_macro.js");
require("./sci.impl.deftype.js");
require("./sci.impl.evaluator.js");
require("./sci.impl.faster.js");
require("./sci.impl.fns.js");
require("./sci.impl.interop.js");
require("./sci.impl.load.js");
require("./sci.impl.macros.js");
require("./sci.impl.records.js");
require("./sci.impl.resolve.js");
require("./sci.impl.utils.js");
require("./sci.impl.vars.js");
require("./sci.lang.js");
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

$CLJS.SHADOW_ENV.setLoaded("sci.impl.analyzer.js");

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
var G__45276 = arguments.length;
switch (G__45276) {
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
var G__46598 = nxt;
var G__46599 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(analyzed,(function (){var G__45295 = non_tail_ctx;
var G__45296 = cljs.core.first(children__$1);
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45295,G__45296) : sci.impl.analyzer.analyze.call(null,G__45295,G__45296));
})());
children__$1 = G__46598;
analyzed = G__46599;
continue;
} else {
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(analyzed,(function (){var G__45297 = ctx;
var G__45298 = cljs.core.first(children__$1);
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45297,G__45298) : sci.impl.analyzer.analyze.call(null,G__45297,G__45298));
})());
}
break;
}
});
sci.impl.analyzer.return_do = (function sci$impl$analyzer$return_do(ctx,expr,children){
var child_count = cljs.core.count(children);
if((child_count > (5))){
var node1 = (function (){var G__45299 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var G__45300 = expr;
var G__45301 = cljs.core.take.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_do.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_do.cljs$core$IFn$_invoke$arity$3(G__45299,G__45300,G__45301) : sci.impl.analyzer.return_do.call(null,G__45299,G__45300,G__45301));
})();
var node2 = (function (){var G__45302 = ctx;
var G__45303 = expr;
var G__45304 = cljs.core.drop.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_do.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_do.cljs$core$IFn$_invoke$arity$3(G__45302,G__45303,G__45304) : sci.impl.analyzer.return_do.call(null,G__45302,G__45303,G__45304));
})();
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
sci.impl.types.eval(node1,ctx__$1,bindings);

return sci.impl.types.eval(node2,ctx__$1,bindings);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"do","do",46310725),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node1,node2], null)], null));
} else {
return n__38306__auto__;
}
} else {
var analyzed_children = sci.impl.analyzer.analyze_children_tail(ctx,children);
var node = (function (){var G__45305 = child_count;
switch (G__45305) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__45305))));

}
})();
if((child_count > (1))){
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"do","do",46310725),analyzed_children], null));
} else {
return n__38306__auto__;
}
} else {
return node;
}
}
});
sci.impl.analyzer.return_or = (function sci$impl$analyzer$return_or(ctx,expr,children){
var child_count_SHARP_ = cljs.core.count(children);
if((child_count_SHARP_ > (5))){
var a0_SHARP_ = (function (){var G__45319 = ctx;
var G__45320 = expr;
var G__45321 = cljs.core.take.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_or.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_or.cljs$core$IFn$_invoke$arity$3(G__45319,G__45320,G__45321) : sci.impl.analyzer.return_or.call(null,G__45319,G__45320,G__45321));
})();
var a1_SHARP_ = (function (){var G__45322 = ctx;
var G__45323 = expr;
var G__45324 = cljs.core.drop.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_or.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_or.cljs$core$IFn$_invoke$arity$3(G__45322,G__45323,G__45324) : sci.impl.analyzer.return_or.call(null,G__45322,G__45323,G__45324));
})();
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var or__5162__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"or","or",235744169),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [a0_SHARP_,a1_SHARP_], null)], null));
} else {
return n__38306__auto__;
}
} else {
var children__$1 = sci.impl.analyzer.analyze_children_tail(ctx,children);
var node = (function (){var G__45325 = child_count_SHARP_;
switch (G__45325) {
case (0):
return null;

break;
case (1):
var G__45326 = ctx;
var G__45327 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45326,G__45327) : sci.impl.analyzer.analyze.call(null,G__45326,G__45327));

break;
case (2):
var a0_SHARP_ = (function (){var G__45328 = ctx;
var G__45329 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45328,G__45329) : sci.impl.analyzer.analyze.call(null,G__45328,G__45329));
})();
var a1_SHARP_ = (function (){var G__45330 = ctx;
var G__45331 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45330,G__45331) : sci.impl.analyzer.analyze.call(null,G__45330,G__45331));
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
var a0_SHARP_ = (function (){var G__45332 = ctx;
var G__45333 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45332,G__45333) : sci.impl.analyzer.analyze.call(null,G__45332,G__45333));
})();
var a1_SHARP_ = (function (){var G__45334 = ctx;
var G__45335 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45334,G__45335) : sci.impl.analyzer.analyze.call(null,G__45334,G__45335));
})();
var a2_SHARP_ = (function (){var G__45336 = ctx;
var G__45337 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45336,G__45337) : sci.impl.analyzer.analyze.call(null,G__45336,G__45337));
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
var a0_SHARP_ = (function (){var G__45338 = ctx;
var G__45339 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45338,G__45339) : sci.impl.analyzer.analyze.call(null,G__45338,G__45339));
})();
var a1_SHARP_ = (function (){var G__45340 = ctx;
var G__45341 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45340,G__45341) : sci.impl.analyzer.analyze.call(null,G__45340,G__45341));
})();
var a2_SHARP_ = (function (){var G__45342 = ctx;
var G__45343 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45342,G__45343) : sci.impl.analyzer.analyze.call(null,G__45342,G__45343));
})();
var a3_SHARP_ = (function (){var G__45344 = ctx;
var G__45345 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45344,G__45345) : sci.impl.analyzer.analyze.call(null,G__45344,G__45345));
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
var a0_SHARP_ = (function (){var G__45352 = ctx;
var G__45353 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45352,G__45353) : sci.impl.analyzer.analyze.call(null,G__45352,G__45353));
})();
var a1_SHARP_ = (function (){var G__45354 = ctx;
var G__45355 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45354,G__45355) : sci.impl.analyzer.analyze.call(null,G__45354,G__45355));
})();
var a2_SHARP_ = (function (){var G__45357 = ctx;
var G__45358 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45357,G__45358) : sci.impl.analyzer.analyze.call(null,G__45357,G__45358));
})();
var a3_SHARP_ = (function (){var G__45359 = ctx;
var G__45360 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45359,G__45360) : sci.impl.analyzer.analyze.call(null,G__45359,G__45360));
})();
var a4_SHARP_ = (function (){var G__45361 = ctx;
var G__45362 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(4));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45361,G__45362) : sci.impl.analyzer.analyze.call(null,G__45361,G__45362));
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__45325))));

}
})();
if((child_count_SHARP_ > (1))){
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"or","or",235744169),children__$1], null));
} else {
return n__38306__auto__;
}
} else {
return node;
}
}
});
sci.impl.analyzer.return_and = (function sci$impl$analyzer$return_and(ctx,expr,children){
var child_count_SHARP_ = cljs.core.count(children);
if((child_count_SHARP_ > (5))){
var a0_SHARP_ = (function (){var G__45378 = ctx;
var G__45379 = expr;
var G__45380 = cljs.core.take.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_and.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_and.cljs$core$IFn$_invoke$arity$3(G__45378,G__45379,G__45380) : sci.impl.analyzer.return_and.call(null,G__45378,G__45379,G__45380));
})();
var a1_SHARP_ = (function (){var G__45381 = ctx;
var G__45382 = expr;
var G__45383 = cljs.core.drop.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_and.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_and.cljs$core$IFn$_invoke$arity$3(G__45381,G__45382,G__45383) : sci.impl.analyzer.return_and.call(null,G__45381,G__45382,G__45383));
})();
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var and__5160__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto__)){
return sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
} else {
return and__5160__auto__;
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"and","and",-971899817),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [a0_SHARP_,a1_SHARP_], null)], null));
} else {
return n__38306__auto__;
}
} else {
var children__$1 = sci.impl.analyzer.analyze_children_tail(ctx,children);
var node = (function (){var G__45391 = child_count_SHARP_;
switch (G__45391) {
case (0):
return true;

break;
case (1):
var G__45392 = ctx;
var G__45393 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45392,G__45393) : sci.impl.analyzer.analyze.call(null,G__45392,G__45393));

break;
case (2):
var a0_SHARP_ = (function (){var G__45394 = ctx;
var G__45395 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45394,G__45395) : sci.impl.analyzer.analyze.call(null,G__45394,G__45395));
})();
var a1_SHARP_ = (function (){var G__45396 = ctx;
var G__45397 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45396,G__45397) : sci.impl.analyzer.analyze.call(null,G__45396,G__45397));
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
var a0_SHARP_ = (function (){var G__45398 = ctx;
var G__45399 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45398,G__45399) : sci.impl.analyzer.analyze.call(null,G__45398,G__45399));
})();
var a1_SHARP_ = (function (){var G__45400 = ctx;
var G__45401 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45400,G__45401) : sci.impl.analyzer.analyze.call(null,G__45400,G__45401));
})();
var a2_SHARP_ = (function (){var G__45402 = ctx;
var G__45403 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45402,G__45403) : sci.impl.analyzer.analyze.call(null,G__45402,G__45403));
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
var a0_SHARP_ = (function (){var G__45404 = ctx;
var G__45405 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45404,G__45405) : sci.impl.analyzer.analyze.call(null,G__45404,G__45405));
})();
var a1_SHARP_ = (function (){var G__45406 = ctx;
var G__45407 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45406,G__45407) : sci.impl.analyzer.analyze.call(null,G__45406,G__45407));
})();
var a2_SHARP_ = (function (){var G__45408 = ctx;
var G__45409 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45408,G__45409) : sci.impl.analyzer.analyze.call(null,G__45408,G__45409));
})();
var a3_SHARP_ = (function (){var G__45410 = ctx;
var G__45411 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45410,G__45411) : sci.impl.analyzer.analyze.call(null,G__45410,G__45411));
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
var a0_SHARP_ = (function (){var G__45413 = ctx;
var G__45414 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45413,G__45414) : sci.impl.analyzer.analyze.call(null,G__45413,G__45414));
})();
var a1_SHARP_ = (function (){var G__45415 = ctx;
var G__45416 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45415,G__45416) : sci.impl.analyzer.analyze.call(null,G__45415,G__45416));
})();
var a2_SHARP_ = (function (){var G__45418 = ctx;
var G__45419 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45418,G__45419) : sci.impl.analyzer.analyze.call(null,G__45418,G__45419));
})();
var a3_SHARP_ = (function (){var G__45420 = ctx;
var G__45421 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45420,G__45421) : sci.impl.analyzer.analyze.call(null,G__45420,G__45421));
})();
var a4_SHARP_ = (function (){var G__45422 = ctx;
var G__45423 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(4));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45422,G__45423) : sci.impl.analyzer.analyze.call(null,G__45422,G__45423));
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__45391))));

}
})();
if((child_count_SHARP_ > (1))){
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"and","and",-971899817),children__$1], null));
} else {
return n__38306__auto__;
}
} else {
return node;
}
}
});
sci.impl.analyzer.return_recur = (function sci$impl$analyzer$return_recur(ctx,expr,analyzed_children){
if(cljs.core.truth_(sci.impl.analyzer.recur_target_QMARK_(ctx))){
} else {
sci.impl.analyzer.throw_error_with_location((function (){var G__45432 = new cljs.core.Keyword(null,"no-recur-reason","no-recur-reason",-1993064353).cljs$core$IFn$_invoke$arity$1(ctx);
var G__45432__$1 = (((G__45432 instanceof cljs.core.Keyword))?G__45432.fqn:null);
switch (G__45432__$1) {
case "try":
return "Cannot recur across try";

break;
default:
return "Can only recur from tail position";

}
})(),expr);
}

var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(ctx);
var expected_count45430 = cljs.core.count(params);
var arg_count45431 = cljs.core.count(analyzed_children);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(expected_count45430,arg_count45431)){
} else {
sci.impl.analyzer.throw_error_with_location((""+"Mismatched argument count to recur, expected: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(expected_count45430)+" args, got: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arg_count45431)),expr);
}

var G__45433 = arg_count45431;
switch (G__45433) {
case (0):
var recur__43811__auto__ = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return recur__43811__auto__;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (1):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var recur45429 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
(bindings[(0)] = eval_0);

return recur45429;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (2):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var recur45429 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

return recur45429;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (3):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var recur45429 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

return recur45429;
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
var recur45429 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

return recur45429;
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
var recur45429 = sci.impl.utils.recur;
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

return recur45429;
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
var recur45429 = sci.impl.utils.recur;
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

return recur45429;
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
var recur45429 = sci.impl.utils.recur;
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

return recur45429;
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
var recur45429 = sci.impl.utils.recur;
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

return recur45429;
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
var recur45429 = sci.impl.utils.recur;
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

return recur45429;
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
var recur45429 = sci.impl.utils.recur;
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

return recur45429;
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
var recur45429 = sci.impl.utils.recur;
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

return recur45429;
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
var recur45429 = sci.impl.utils.recur;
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

return recur45429;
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
var recur45429 = sci.impl.utils.recur;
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

return recur45429;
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
var recur45429 = sci.impl.utils.recur;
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

return recur45429;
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
var recur45429 = sci.impl.utils.recur;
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

return recur45429;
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
var recur45429 = sci.impl.utils.recur;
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

return recur45429;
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
var recur45429 = sci.impl.utils.recur;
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

return recur45429;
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
var recur45429 = sci.impl.utils.recur;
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

return recur45429;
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
var recur45429 = sci.impl.utils.recur;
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

return recur45429;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
default:
var recur__43812__auto__ = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var evaled__43813__auto__ = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (a__43814__auto__){
return sci.impl.types.eval(a__43814__auto__,ctx__$1,bindings);
}),analyzed_children);
var n__5762__auto___46659 = arg_count45431;
var i__43815__auto___46660 = (0);
while(true){
if((i__43815__auto___46660 < n__5762__auto___46659)){
(bindings[(i__43815__auto___46660 | 0)] = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(evaled__43813__auto__,i__43815__auto___46660));

var G__46661 = (i__43815__auto___46660 + (1));
i__43815__auto___46660 = G__46661;
continue;
} else {
}
break;
}

return recur__43812__auto__;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

}
});
sci.impl.analyzer.analyze_children = (function sci$impl$analyzer$analyze_children(ctx,children){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__45446_SHARP_){
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,p1__45446_SHARP_) : sci.impl.analyzer.analyze.call(null,ctx,p1__45446_SHARP_));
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

(sci.impl.analyzer.FnBody.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5471__auto__,k45448,else__5472__auto__){
var self__ = this;
var this__5471__auto____$1 = this;
var G__45452 = k45448;
var G__45452__$1 = (((G__45452 instanceof cljs.core.Keyword))?G__45452.fqn:null);
switch (G__45452__$1) {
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
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k45448,else__5472__auto__);

}
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5489__auto__,f__5490__auto__,init__5491__auto__){
var self__ = this;
var this__5489__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5492__auto__,p__45453){
var vec__45454 = p__45453;
var k__5493__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45454,(0),null);
var v__5494__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45454,(1),null);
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

(sci.impl.analyzer.FnBody.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__45447){
var self__ = this;
var G__45447__$1 = this;
return (new cljs.core.RecordIter((0),G__45447__$1,6,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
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

(sci.impl.analyzer.FnBody.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this45449,other45450){
var self__ = this;
var this45449__$1 = this;
return (((!((other45450 == null)))) && ((((this45449__$1.constructor === other45450.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this45449__$1.params,other45450.params)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this45449__$1.body,other45450.body)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this45449__$1.fixed_arity,other45450.fixed_arity)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this45449__$1.var_arg_name,other45450.var_arg_name)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this45449__$1.self_ref_idx,other45450.self_ref_idx)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this45449__$1.iden__GT_invoke_idx,other45450.iden__GT_invoke_idx)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this45449__$1.__extmap,other45450.__extmap)))))))))))))))));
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

(sci.impl.analyzer.FnBody.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5476__auto__,k45448){
var self__ = this;
var this__5476__auto____$1 = this;
var G__45461 = k45448;
var G__45461__$1 = (((G__45461 instanceof cljs.core.Keyword))?G__45461.fqn:null);
switch (G__45461__$1) {
case "params":
case "body":
case "fixed-arity":
case "var-arg-name":
case "self-ref-idx":
case "iden->invoke-idx":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k45448);

}
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5477__auto__,k__5478__auto__,G__45447){
var self__ = this;
var this__5477__auto____$1 = this;
var pred__45462 = cljs.core.keyword_identical_QMARK_;
var expr__45463 = k__5478__auto__;
if(cljs.core.truth_((pred__45462.cljs$core$IFn$_invoke$arity$2 ? pred__45462.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),expr__45463) : pred__45462.call(null,new cljs.core.Keyword(null,"params","params",710516235),expr__45463)))){
return (new sci.impl.analyzer.FnBody(G__45447,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__45462.cljs$core$IFn$_invoke$arity$2 ? pred__45462.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"body","body",-2049205669),expr__45463) : pred__45462.call(null,new cljs.core.Keyword(null,"body","body",-2049205669),expr__45463)))){
return (new sci.impl.analyzer.FnBody(self__.params,G__45447,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__45462.cljs$core$IFn$_invoke$arity$2 ? pred__45462.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),expr__45463) : pred__45462.call(null,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),expr__45463)))){
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,G__45447,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__45462.cljs$core$IFn$_invoke$arity$2 ? pred__45462.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),expr__45463) : pred__45462.call(null,new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),expr__45463)))){
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,G__45447,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__45462.cljs$core$IFn$_invoke$arity$2 ? pred__45462.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),expr__45463) : pred__45462.call(null,new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),expr__45463)))){
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,G__45447,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__45462.cljs$core$IFn$_invoke$arity$2 ? pred__45462.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),expr__45463) : pred__45462.call(null,new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),expr__45463)))){
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,G__45447,self__.__meta,self__.__extmap,null));
} else {
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5478__auto__,G__45447),null));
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

(sci.impl.analyzer.FnBody.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5468__auto__,G__45447){
var self__ = this;
var this__5468__auto____$1 = this;
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,G__45447,self__.__extmap,self__.__hash));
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
sci.impl.analyzer.map__GT_FnBody = (function sci$impl$analyzer$map__GT_FnBody(G__45451){
var extmap__5511__auto__ = (function (){var G__45465 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__45451,new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026)], 0));
if(cljs.core.record_QMARK_(G__45451)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__45465);
} else {
return G__45465;
}
})();
return (new sci.impl.analyzer.FnBody(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(G__45451),new cljs.core.Keyword(null,"body","body",-2049205669).cljs$core$IFn$_invoke$arity$1(G__45451),new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869).cljs$core$IFn$_invoke$arity$1(G__45451),new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887).cljs$core$IFn$_invoke$arity$1(G__45451),new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812).cljs$core$IFn$_invoke$arity$1(G__45451),new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026).cljs$core$IFn$_invoke$arity$1(G__45451),null,cljs.core.not_empty(extmap__5511__auto__),null));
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
var G__46677 = (i + (1));
var G__46678 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(bindings__$1,param_name),param_name,iden);
var G__46679 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(iden__GT_invoke_idx,iden,i);
i = G__46677;
bindings__$1 = G__46678;
iden__GT_invoke_idx = G__46679;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bindings__$1,iden__GT_invoke_idx], null);
}
break;
}
});
sci.impl.analyzer.expand_fn_args_PLUS_body = (function sci$impl$analyzer$expand_fn_args_PLUS_body(p__45466,p__45467,_macro_QMARK_,fn_name,fn_id,async_QMARK_){
var map__45468 = p__45466;
var map__45468__$1 = cljs.core.__destructure_map(map__45468);
var ctx = map__45468__$1;
var fn_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45468__$1,new cljs.core.Keyword(null,"fn-expr","fn-expr",-933027985));
var vec__45469 = p__45467;
var seq__45470 = cljs.core.seq(vec__45469);
var first__45471 = cljs.core.first(seq__45470);
var seq__45470__$1 = cljs.core.next(seq__45470);
var binding_vector = first__45471;
var body_exprs = seq__45470__$1;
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
var G__46680 = (i + (1));
i = G__46680;
continue;
} else {
return i;
}
break;
}
})();
var var_arg_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(binding_vector,(fixed_arity + (1)));
var fixed_args = cljs.core.subvec.cljs$core$IFn$_invoke$arity$3(binding_vector,(0),fixed_arity);
var param_names = (function (){var G__45475 = fixed_args;
if(cljs.core.truth_(var_arg_name)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__45475,var_arg_name);
} else {
return G__45475;
}
})();
var ctx__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"params","params",710516235),param_names);
var vec__45472 = sci.impl.analyzer.bind_params(new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx__$1),param_names);
var bindings = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45472,(0),null);
var iden__GT_invoke_idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45472,(1),null);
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
var G__45476 = sci.impl.analyzer.__GT_FnBody(binding_vector,body,fixed_arity,var_arg_name,self_ref_idx,iden__GT_invoke_idx__$1);
var G__45476__$1 = (cljs.core.truth_(var_arg_name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__45476,new cljs.core.Keyword(null,"vararg-idx","vararg-idx",-590991228),cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx__$1,cljs.core.get.cljs$core$IFn$_invoke$arity$2(bindings,var_arg_name))):G__45476);
if(cljs.core.truth_(cljs.core.deref(this_as_vol))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__45476__$1,new cljs.core.Keyword(null,"this-as-idx","this-as-idx",-303187115),cljs.core.deref(this_as_vol));
} else {
return G__45476__$1;
}
});
sci.impl.analyzer.analyzed_fn_meta = (function sci$impl$analyzer$analyzed_fn_meta(ctx,m){
var meta_needs_eval_QMARK_ = (cljs.core.count(m) > (2));
var m__$1 = ((meta_needs_eval_QMARK_)?cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$4((function (){var G__45477 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"meta","meta",1499536964),true);
var G__45478 = m;
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45477,G__45478) : sci.impl.analyzer.analyze.call(null,G__45477,G__45478));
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
var f__$2 = (cljs.core.truth_(macro_QMARK_)?cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$2(f__$1,(function (p1__45479_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__45479_SHARP_,new cljs.core.Keyword("sci","macro","sci/macro",-868536151),macro_QMARK_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword("sci.impl","inner-fn","sci.impl/inner-fn",1663302998),f__$1], 0));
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
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"mkfn","mkfn",1271003421),(function (ctx,enclosed_array){
var f = (maker.cljs$core$IFn$_invoke$arity$2 ? maker.cljs$core$IFn$_invoke$arity$2(ctx,enclosed_array) : maker.call(null,ctx,enclosed_array));
if(cljs.core.truth_(self_ref_QMARK_)){
(enclosed_array[self_ref_in_enclosed_idx] = f);
} else {
}

return f;
}),capture_pairs,enclosed_array_cnt], null));
} else {
return n__38306__auto__;
}
}
});
sci.impl.analyzer.analyze_fn_STAR_ = (function sci$impl$analyzer$analyze_fn_STAR_(ctx,p__45481){
var vec__45482 = p__45481;
var seq__45483 = cljs.core.seq(vec__45482);
var first__45484 = cljs.core.first(seq__45483);
var seq__45483__$1 = cljs.core.next(seq__45483);
var fn_sym = first__45484;
var first__45484__$1 = cljs.core.first(seq__45483__$1);
var seq__45483__$2 = cljs.core.next(seq__45483__$1);
var name_QMARK_ = first__45484__$1;
var body = seq__45483__$2;
var fn_expr = vec__45482;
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
var analyzed_bodies = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__45489,body__$2){
var map__45490 = p__45489;
var map__45490__$1 = cljs.core.__destructure_map(map__45490);
var acc = map__45490__$1;
var max_fixed = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45490__$1,new cljs.core.Keyword(null,"max-fixed","max-fixed",166770124));
var min_varargs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45490__$1,new cljs.core.Keyword(null,"min-varargs","min-varargs",1999010596));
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
var vec__45486 = (((function (){var or__5162__auto__ = self_ref_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.seq(closed_over_iden__GT_binding_idx);
}
})())?(function (){var enclosed_array_cnt = (function (){var G__45491 = closed_over_cnt;
if(cljs.core.truth_(fn_name__$1)){
return (G__45491 + (1));
} else {
return G__45491;
}
})();
var binding__GT_enclosed = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (iden){
var temp__5825__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx,iden);
if(cljs.core.truth_(temp__5825__auto__)){
var binding_idx = temp__5825__auto__;
var enclosed_idx = cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_enclosed_idx__$1,iden);
var G__45492 = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1((2));
(G__45492[(0)] = binding_idx);

(G__45492[(1)] = enclosed_idx);

return G__45492;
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
var G__46695 = (idx + (1));
var G__46696 = (function (){var idxs = (binding__GT_enclosed[idx]);
var binding_idx = (idxs[(0)]);
var binding_val = (bindings__$1[binding_idx]);
var enclosed_idx = (idxs[(1)]);
(ret[enclosed_idx] = binding_val);

return ret;
})();
idx = G__46695;
ret = G__46696;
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
var bindings_fn = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45486,(0),null);
var enclosed_array_cnt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45486,(1),null);
var capture_pairs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45486,(2),null);
var bodies__$1 = new cljs.core.Keyword(null,"bodies","bodies",-1295887172).cljs$core$IFn$_invoke$arity$1(analyzed_bodies);
var bodies__$2 = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (body__$2){
var iden__GT_invocation_idx = new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026).cljs$core$IFn$_invoke$arity$1(body__$2);
var invocation_self_idx = new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812).cljs$core$IFn$_invoke$arity$1(body__$2);
var enclosed__GT_invocation = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (iden){
var temp__5825__auto__ = (iden__GT_invocation_idx.cljs$core$IFn$_invoke$arity$1 ? iden__GT_invocation_idx.cljs$core$IFn$_invoke$arity$1(iden) : iden__GT_invocation_idx.call(null,iden));
if(cljs.core.truth_(temp__5825__auto__)){
var invocation_idx = temp__5825__auto__;
var G__45495 = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1((2));
(G__45495[(0)] = (iden__GT_enclosed_idx__$1.cljs$core$IFn$_invoke$arity$1 ? iden__GT_enclosed_idx__$1.cljs$core$IFn$_invoke$arity$1(iden) : iden__GT_enclosed_idx__$1.call(null,iden)));

(G__45495[(1)] = invocation_idx);

return G__45495;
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
var G__46699 = (idx + (1));
var G__46700 = (function (){var idxs = (enclosed__GT_invocation[idx]);
var enclosed_idx = (idxs[(0)]);
var enclosed_val = (enclosed_array[enclosed_idx]);
var invoc_idx = (idxs[(1)]);
(ret[invoc_idx] = enclosed_val);

return ret;
})();
idx = G__46699;
ret = G__46700;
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
var self_ref_in_enclosed_idx = (function (){var G__45496 = enclosed_array_cnt;
if((G__45496 == null)){
return null;
} else {
return (G__45496 - (1));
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
var f__$2 = (cljs.core.truth_(macro_QMARK_)?cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$2(f__$1,(function (p1__45480_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__45480_SHARP_,new cljs.core.Keyword("sci","macro","sci/macro",-868536151),macro_QMARK_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword("sci.impl","inner-fn","sci.impl/inner-fn",1663302998),f__$1], 0));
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
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"mkfn","mkfn",1271003421),(function (ctx__$5,enclosed_array){
var f = mk(ctx__$5,enclosed_array);
if(cljs.core.truth_(self_ref_QMARK_)){
(enclosed_array[self_ref_in_enclosed_idx] = f);
} else {
}

return f;
}),capture_pairs,enclosed_array_cnt], null));
} else {
return n__38306__auto__;
}
}
})());
var tag = new cljs.core.Keyword(null,"tag","tag",-1290361223).cljs$core$IFn$_invoke$arity$1(fn_expr_m__$1);
var arglists = (cljs.core.truth_(defn_name)?new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(analyzed_bodies):null);
var G__45501 = ret_node;
if(cljs.core.truth_((function (){var or__5162__auto__ = tag;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return arglists;
}
})())){
return cljs.core.with_meta(G__45501,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"arglists","arglists",1661989754),arglists,new cljs.core.Keyword(null,"tag","tag",-1290361223),tag], null));
} else {
return G__45501;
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
var G__45514 = ctx;
var G__45515 = expr;
var G__45516 = cljs.core.take.cljs$core$IFn$_invoke$arity$2((10),destructured_let_bindings);
var G__45517 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.with_meta(cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$3(new cljs.core.Symbol(null,"let*","let*",1920721458,null),cljs.core.vec(cljs.core.drop.cljs$core$IFn$_invoke$arity$2((10),destructured_let_bindings)),exprs),cljs.core.meta(expr))], null);
return (sci.impl.analyzer.analyze_let_STAR_.cljs$core$IFn$_invoke$arity$4 ? sci.impl.analyzer.analyze_let_STAR_.cljs$core$IFn$_invoke$arity$4(G__45514,G__45515,G__45516,G__45517) : sci.impl.analyzer.analyze_let_STAR_.call(null,G__45514,G__45515,G__45516,G__45517));
} else {
var rt = sci.impl.analyzer.recur_target(ctx);
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var stack = sci.impl.utils.make_stack.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),true);
var vec__45518 = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__45521,p__45522){
var vec__45523 = p__45521;
var ctx__$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45523,(0),null);
var let_nodes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45523,(1),null);
var idens = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45523,(2),null);
var vec__45526 = p__45522;
var binding_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45526,(0),null);
var binding_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45526,(1),null);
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
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update.cljs$core$IFn$_invoke$arity$3(ctx__$3,new cljs.core.Keyword(null,"bindings","bindings",1271397192),(function (p1__45508_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__45508_SHARP_,binding_name__$1),binding_name__$1,new_iden);
})),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(let_nodes,v),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(idens,new_iden)], null);
}),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [ctx__$1,cljs.core.PersistentVector.EMPTY,cljs.core.PersistentVector.EMPTY], null),cljs.core.partition.cljs$core$IFn$_invoke$arity$2((2),destructured_let_bindings));
var ctx__$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45518,(0),null);
var let_nodes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45518,(1),null);
var idens = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45518,(2),null);
var body = sci.impl.analyzer.return_do(sci.impl.analyzer.with_recur_target(ctx__$2,rt),expr,exprs);
var iden__GT_invoke_idx = new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026).cljs$core$IFn$_invoke$arity$1(ctx__$2);
var idxs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx,idens);
var node = (function (){var G__45529 = cljs.core.count(idxs);
switch (G__45529) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__45529))));

}
})();
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"let","let",-1282412701),idxs,let_nodes,body], null));
} else {
return n__38306__auto__;
}
}
});
sci.impl.analyzer.init_var_BANG_ = (function sci$impl$analyzer$init_var_BANG_(ctx,name,expr){
var cnn_46732 = sci.impl.utils.current_ns_name();
var env_46733 = new cljs.core.Keyword(null,"env","env",-1815813235).cljs$core$IFn$_invoke$arity$1(ctx);
var the_current_ns_46734 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(env_46733),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),cnn_46732], null),cljs.core.PersistentArrayMap.EMPTY);
var refers_46735 = new cljs.core.Keyword(null,"refers","refers",158076809).cljs$core$IFn$_invoke$arity$1(the_current_ns_46734);
var the_current_ns_46736__$1 = (function (){var temp__5823__auto__ = (function (){var and__5160__auto__ = refers_46735;
if(cljs.core.truth_(and__5160__auto__)){
return refers_46735.get(name);
} else {
return and__5160__auto__;
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var x = temp__5823__auto__;
return sci.impl.analyzer.throw_error_with_location((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+" already refers to "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)+" in namespace "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cnn_46732)),expr);
} else {
if(cljs.core.truth_(the_current_ns_46734.get(name))){
return the_current_ns_46734;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(the_current_ns_46734,name,(function (){var G__45567 = sci.lang.__GT_Var(null,name,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),name,new cljs.core.Keyword(null,"ns","ns",441598760),cljs.core.deref(sci.impl.utils.current_ns),new cljs.core.Keyword(null,"file","file",-1269645878),cljs.core.deref(sci.impl.utils.current_file)], null),false,false,null,cljs.core.deref(sci.impl.utils.current_ns));
G__45567.sci$impl$vars$IVar$unbind$arity$1(null);

return G__45567;
})());
}
}
})();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(env_46733,(function (env__$1){
return cljs.core.update.cljs$core$IFn$_invoke$arity$5(env__$1,new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),cljs.core.assoc,cnn_46732,the_current_ns_46736__$1);
}));

return null;
});
sci.impl.analyzer.analyze_def = (function sci$impl$analyzer$analyze_def(ctx,expr){
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var vec__45575 = expr;
var _def = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45575,(0),null);
var var_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45575,(1),null);
var _QMARK_docstring = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45575,(2),null);
var _QMARK_init = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45575,(3),null);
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
var G__45598 = cljs.core.count(children);
switch (G__45598) {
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
var vec__45599 = expr;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45599,(0),null);
var ge = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45599,(1),null);
var _shift = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45599,(2),null);
var _mask = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45599,(3),null);
var default$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45599,(4),null);
var imap = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45599,(5),null);
var ctx_wo_rt = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var case_val = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx_wo_rt,ge) : sci.impl.analyzer.analyze.call(null,ctx_wo_rt,ge));
var case_default = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,default$) : sci.impl.analyzer.analyze.call(null,ctx,default$));
var case_map = cljs.core.reduce_kv((function (m,_k,p__45602){
var vec__45603 = p__45602;
var test = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45603,(0),null);
var result = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45603,(1),null);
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
var vec__45606 = (function (){var exprs = body;
var body_exprs = cljs.core.PersistentVector.EMPTY;
var catch_exprs = cljs.core.PersistentVector.EMPTY;
var finally_expr = null;
while(true){
if(exprs){
var expr__$1 = cljs.core.first(exprs);
var exprs__$1 = cljs.core.next(exprs);
if(((cljs.core.seq_QMARK_(expr__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"catch","catch",-1616370245,null),cljs.core.first(expr__$1))))){
var G__46745 = exprs__$1;
var G__46746 = body_exprs;
var G__46747 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(catch_exprs,expr__$1);
var G__46748 = finally_expr;
exprs = G__46745;
body_exprs = G__46746;
catch_exprs = G__46747;
finally_expr = G__46748;
continue;
} else {
if(((cljs.core.not(exprs__$1)) && (((cljs.core.seq_QMARK_(expr__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"finally","finally",-1065347064,null),cljs.core.first(expr__$1))))))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [body_exprs,catch_exprs,expr__$1], null);
} else {
var G__46749 = exprs__$1;
var G__46750 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(body_exprs,expr__$1);
var G__46751 = catch_exprs;
var G__46752 = finally_expr;
exprs = G__46749;
body_exprs = G__46750;
catch_exprs = G__46751;
finally_expr = G__46752;
continue;

}
}
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [body_exprs,catch_exprs,finally_expr], null);
}
break;
}
})();
var body_exprs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45606,(0),null);
var catches = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45606,(1),null);
var finally$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45606,(2),null);
var body__$1 = (function (){var G__45626 = ctx__$1;
var G__45627 = cljs.core.cons(new cljs.core.Symbol(null,"do","do",1686842252,null),body_exprs);
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45626,G__45627) : sci.impl.analyzer.analyze.call(null,G__45626,G__45627));
})();
var catches__$1 = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (c){
var vec__45628 = c;
var seq__45629 = cljs.core.seq(vec__45628);
var first__45630 = cljs.core.first(seq__45629);
var seq__45629__$1 = cljs.core.next(seq__45629);
var _ = first__45630;
var first__45630__$1 = cljs.core.first(seq__45629__$1);
var seq__45629__$2 = cljs.core.next(seq__45629__$1);
var ex = first__45630__$1;
var first__45630__$2 = cljs.core.first(seq__45629__$2);
var seq__45629__$3 = cljs.core.next(seq__45629__$2);
var binding = first__45630__$2;
var body__$2 = seq__45629__$3;
var temp__5823__auto__ = (function (){var G__45631 = ex;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol("js","Error","js/Error",-1692659266,null),G__45631)){
return Error;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol("js","Object","js/Object",61215323,null),G__45631)){
return Object;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"default","default",-1987822328),G__45631)){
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
var analyzed_body = (function (){var G__45632 = ctx__$2;
var G__45633 = cljs.core.cons(new cljs.core.Symbol(null,"do","do",1686842252,null),body__$2);
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45632,G__45633) : sci.impl.analyzer.analyze.call(null,G__45632,G__45633));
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
var finally$__$1 = (cljs.core.truth_(finally$)?(function (){var G__45634 = ctx__$1;
var G__45635 = cljs.core.cons(new cljs.core.Symbol(null,"do","do",1686842252,null),cljs.core.rest(finally$));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45634,G__45635) : sci.impl.analyzer.analyze.call(null,G__45634,G__45635));
})():null);
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.evaluator.eval_try(ctx__$2,bindings,body__$1,catches__$1,finally$__$1,sci_error,in_try);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
if((new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx__$1) == null)){
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"try","try",1380742522),body__$1,catches__$1,finally$__$1,sci_error], null));
} else {
return n__38306__auto__;
}
} else {
return node;
}
});
sci.impl.analyzer.analyze_throw = (function sci$impl$analyzer$analyze_throw(ctx,p__45636){
var vec__45637 = p__45636;
var _throw = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45637,(0),null);
var ex = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45637,(1),null);
var expr = vec__45637;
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
sci.impl.analyzer.analyze_dot = (function sci$impl$analyzer$analyze_dot(ctx,p__45659){
var vec__45660 = p__45659;
var seq__45661 = cljs.core.seq(vec__45660);
var first__45662 = cljs.core.first(seq__45661);
var seq__45661__$1 = cljs.core.next(seq__45661);
var _dot = first__45662;
var first__45662__$1 = cljs.core.first(seq__45661__$1);
var seq__45661__$2 = cljs.core.next(seq__45661__$1);
var instance_expr = first__45662__$1;
var first__45662__$2 = cljs.core.first(seq__45661__$2);
var seq__45661__$3 = cljs.core.next(seq__45661__$2);
var method_expr = first__45662__$2;
var args = seq__45661__$3;
var expr = vec__45660;
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var vec__45663 = ((cljs.core.seq_QMARK_(method_expr))?method_expr:cljs.core.cons(method_expr,args));
var seq__45664 = cljs.core.seq(vec__45663);
var first__45665 = cljs.core.first(seq__45664);
var seq__45664__$1 = cljs.core.next(seq__45664);
var method_expr__$1 = first__45665;
var args__$1 = seq__45664__$1;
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
return cljs.core.with_meta((function (){var G__45666 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.boolean$(allowed_QMARK_),field_access], null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [true,true], null),G__45666)){
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.evaluator.allowed_instance_field_invocation(ctx__$2,bindings,instance_expr__$1,meth_name__$1);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"iget","iget",-1152500765),instance_expr__$1,meth_name__$1,stack], null):null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [true,false], null),G__45666)){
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
sci.impl.analyzer.expand_dot_STAR_ = (function sci$impl$analyzer$expand_dot_STAR_(ctx,p__45685){
var vec__45686 = p__45685;
var seq__45687 = cljs.core.seq(vec__45686);
var first__45688 = cljs.core.first(seq__45687);
var seq__45687__$1 = cljs.core.next(seq__45687);
var method_name = first__45688;
var first__45688__$1 = cljs.core.first(seq__45687__$1);
var seq__45687__$2 = cljs.core.next(seq__45687__$1);
var obj = first__45688__$1;
var args = seq__45687__$2;
var expr = vec__45686;
if((cljs.core.count(expr) < (2))){
throw (new Error("Malformed member expression, expecting (.member target ...)"));
} else {
}

return sci.impl.analyzer.analyze_dot(ctx,cljs.core.with_meta((new cljs.core.List(null,new cljs.core.Symbol(null,".",".",1975675962,null),(new cljs.core.List(null,obj,(new cljs.core.List(null,cljs.core.cons(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.subs.cljs$core$IFn$_invoke$arity$2(cljs.core.name(method_name),(1))),args),null,(1),null)),(2),null)),(3),null)),cljs.core.meta(expr)));
});
sci.impl.analyzer.analyze_new = (function sci$impl$analyzer$analyze_new(ctx,p__45717){
var vec__45718 = p__45717;
var seq__45719 = cljs.core.seq(vec__45718);
var first__45720 = cljs.core.first(seq__45719);
var seq__45719__$1 = cljs.core.next(seq__45719);
var _new = first__45720;
var first__45720__$1 = cljs.core.first(seq__45719__$1);
var seq__45719__$2 = cljs.core.next(seq__45719__$1);
var class_sym = first__45720__$1;
var args = seq__45719__$2;
var expr = vec__45718;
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
var G__45729 = ctx__$1;
var G__45730 = expr;
var G__45731 = maybe_record_constructor;
var G__45732 = args__$1;
var G__45733 = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),null);
var G__45734 = null;
return (sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6 ? sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6(G__45729,G__45730,G__45731,G__45732,G__45733,G__45734) : sci.impl.analyzer.return_call.call(null,G__45729,G__45730,G__45731,G__45732,G__45733,G__45734));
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
var G__45754 = ctx__$1;
var G__45755 = expr;
var G__45756 = new cljs.core.Keyword("sci.impl","constructor","sci.impl/constructor",1320345666).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(record));
var G__45757 = args__$1;
var G__45758 = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),null);
var G__45759 = null;
return (sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6 ? sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6(G__45754,G__45755,G__45756,G__45757,G__45758,G__45759) : sci.impl.analyzer.return_call.call(null,G__45754,G__45755,G__45756,G__45757,G__45758,G__45759));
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
sci.impl.analyzer.expand_constructor = (function sci$impl$analyzer$expand_constructor(ctx,p__45765){
var vec__45766 = p__45765;
var seq__45767 = cljs.core.seq(vec__45766);
var first__45768 = cljs.core.first(seq__45767);
var seq__45767__$1 = cljs.core.next(seq__45767);
var constructor_sym = first__45768;
var args = seq__45767__$1;
var constructor_name = cljs.core.name(constructor_sym);
var class_sym = cljs.core.with_meta(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace(constructor_sym),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(constructor_name,(0),(((constructor_name).length) - (1)))),cljs.core.meta(constructor_sym));
return sci.impl.analyzer.analyze_new(ctx,cljs.core.with_meta(cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$3(new cljs.core.Symbol(null,"new","new",-444906321,null),class_sym,args),cljs.core.meta(constructor_sym)));
});
sci.impl.analyzer.return_ns_op = (function sci$impl$analyzer$return_ns_op(_ctx,f,expr,analyzed_args){
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),null);
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(f,ctx,analyzed_args);
}catch (e45788){if((e45788 instanceof Error)){
var e = e45788;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e,this$);
} else {
throw e45788;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
});
sci.impl.analyzer.analyze_ns_form = (function sci$impl$analyzer$analyze_ns_form(ctx,p__45789){
var vec__45790 = p__45789;
var seq__45791 = cljs.core.seq(vec__45790);
var first__45792 = cljs.core.first(seq__45791);
var seq__45791__$1 = cljs.core.next(seq__45791);
var _ns = first__45792;
var first__45792__$1 = cljs.core.first(seq__45791__$1);
var seq__45791__$2 = cljs.core.next(seq__45791__$1);
var ns_name = first__45792__$1;
var exprs = seq__45791__$2;
var expr = vec__45790;
if((ns_name instanceof cljs.core.Symbol)){
} else {
throw (new Error((""+"Namespace name must be symbol, got: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ns_name], 0))))));
}

var vec__45797 = (function (){var fexpr = cljs.core.first(exprs);
if(typeof fexpr === 'string'){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [fexpr,cljs.core.next(exprs)], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,exprs], null);
}
})();
var docstring = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45797,(0),null);
var exprs__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45797,(1),null);
var vec__45800 = (function (){var m = cljs.core.first(exprs__$1);
if(cljs.core.map_QMARK_(m)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [m,cljs.core.next(exprs__$1)], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,exprs__$1], null);
}
})();
var attr_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45800,(0),null);
var exprs__$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45800,(1),null);
var attr_map__$1 = (cljs.core.truth_(docstring)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(attr_map,new cljs.core.Keyword(null,"doc","doc",1913296891),docstring):attr_map);
sci.impl.utils.set_namespace_BANG_(ctx,ns_name,attr_map__$1,true);

var exprs__$3 = exprs__$2;
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if(cljs.core.truth_(exprs__$3)){
var vec__45825 = cljs.core.first(exprs__$3);
var seq__45826 = cljs.core.seq(vec__45825);
var first__45827 = cljs.core.first(seq__45826);
var seq__45826__$1 = cljs.core.next(seq__45826);
var k = first__45827;
var args = seq__45826__$1;
var expr__$1 = vec__45825;
var G__45828 = k;
var G__45828__$1 = (((G__45828 instanceof cljs.core.Keyword))?G__45828.fqn:null);
switch (G__45828__$1) {
case "require":
case "require-macros":
case "use":
case "import":
case "refer-clojure":
case "refer-global":
case "require-global":
var G__46807 = cljs.core.next(exprs__$3);
var G__46808 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,sci.impl.analyzer.return_ns_op(ctx,(function (){var G__45829 = k;
var G__45829__$1 = (((G__45829 instanceof cljs.core.Keyword))?G__45829.fqn:null);
switch (G__45829__$1) {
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
return ((function (exprs__$3,ret,G__45829,G__45829__$1,G__45828,G__45828__$1,vec__45825,seq__45826,first__45827,seq__45826__$1,k,args,expr__$1,vec__45797,docstring,exprs__$1,vec__45800,attr_map,exprs__$2,attr_map__$1,vec__45790,seq__45791,first__45792,seq__45791__$1,_ns,first__45792__$1,seq__45791__$2,ns_name,exprs,expr){
return (function() { 
var G__46810__delegate = function (ctx__$1,args__$1){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$4(sci.impl.load.eval_refer,ctx__$1,new cljs.core.Symbol(null,"clojure.core","clojure.core",-189332625,null),args__$1);
};
var G__46810 = function (ctx__$1,var_args){
var args__$1 = null;
if (arguments.length > 1) {
var G__46813__i = 0, G__46813__a = new Array(arguments.length -  1);
while (G__46813__i < G__46813__a.length) {G__46813__a[G__46813__i] = arguments[G__46813__i + 1]; ++G__46813__i;}
  args__$1 = new cljs.core.IndexedSeq(G__46813__a,0,null);
} 
return G__46810__delegate.call(this,ctx__$1,args__$1);};
G__46810.cljs$lang$maxFixedArity = 1;
G__46810.cljs$lang$applyTo = (function (arglist__46814){
var ctx__$1 = cljs.core.first(arglist__46814);
var args__$1 = cljs.core.rest(arglist__46814);
return G__46810__delegate(ctx__$1,args__$1);
});
G__46810.cljs$core$IFn$_invoke$arity$variadic = G__46810__delegate;
return G__46810;
})()
;
;})(exprs__$3,ret,G__45829,G__45829__$1,G__45828,G__45828__$1,vec__45825,seq__45826,first__45827,seq__45826__$1,k,args,expr__$1,vec__45797,docstring,exprs__$1,vec__45800,attr_map,exprs__$2,attr_map__$1,vec__45790,seq__45791,first__45792,seq__45791__$1,_ns,first__45792__$1,seq__45791__$2,ns_name,exprs,expr))

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__45829__$1))));

}
})(),expr__$1,args));
exprs__$3 = G__46807;
ret = G__46808;
continue;

break;
case "gen-class":
var G__46815 = cljs.core.next(exprs__$3);
var G__46816 = ret;
exprs__$3 = G__46815;
ret = G__46816;
continue;

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__45828__$1))));

}
} else {
return sci.impl.analyzer.return_do(ctx,expr,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,sci.impl.types.__GT_NodeR(((function (exprs__$3,ret,vec__45797,docstring,exprs__$1,vec__45800,attr_map,exprs__$2,attr_map__$1,vec__45790,seq__45791,first__45792,seq__45791__$1,_ns,first__45792__$1,seq__45791__$2,ns_name,exprs,expr){
return (function (this$,ctx__$1,bindings){
sci.impl.load.add_loaded_lib(cljs.core.deref(new cljs.core.Keyword(null,"env","env",-1815813235).cljs$core$IFn$_invoke$arity$1(ctx__$1)),ns_name);

return null;
});})(exprs__$3,ret,vec__45797,docstring,exprs__$1,vec__45800,attr_map,exprs__$2,attr_map__$1,vec__45790,seq__45791,first__45792,seq__45791__$1,_ns,first__45792__$1,seq__45791__$2,ns_name,exprs,expr))
,null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null))));
}
break;
}
});
sci.impl.analyzer.analyze_var = (function sci$impl$analyzer$analyze_var(ctx,p__45831){
var vec__45832 = p__45831;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45832,(0),null);
var var_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45832,(1),null);
var expr = vec__45832;
var or__5162__auto__ = cljs.core.second(sci.impl.resolve.lookup.cljs$core$IFn$_invoke$arity$5(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"bindings","bindings",1271397192),cljs.core.PersistentArrayMap.EMPTY),var_name,false,null,true));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return sci.impl.analyzer.throw_error_with_location((""+"Unable to resolve var: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(var_name)),expr);
}
});
sci.impl.analyzer.analyze_set_BANG_ = (function sci$impl$analyzer$analyze_set_BANG_(ctx,p__45849){
var vec__45850 = p__45849;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45850,(0),null);
var obj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45850,(1),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45850,(2),null);
var expr = vec__45850;
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((4),cljs.core.count(expr))) && (clojure.string.starts_with_QMARK_((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)),"-")))){
var obj__$1 = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,obj) : sci.impl.analyzer.analyze.call(null,ctx,obj));
var prop = sci.impl.utils.munge_str(cljs.core.subs.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)),(1)));
var v__$1 = (function (){var G__45853 = ctx;
var G__45854 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(expr,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__45853,G__45854) : sci.impl.analyzer.analyze.call(null,G__45853,G__45854));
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
var node = (function (){var G__45860 = ctx;
var G__45861 = expr;
var G__45862 = f;
var G__45863 = analyzed_children;
var G__45864 = stack;
var G__45865 = (function (_ctx,bindings,_f){
return (bindings[idx__$1]);
});
return (sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6 ? sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6(G__45860,G__45861,G__45862,G__45863,G__45864,G__45865) : sci.impl.analyzer.return_call.call(null,G__45860,G__45861,G__45862,G__45863,G__45864,G__45865));
})();
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-bind","call-bind",111386844),idx__$1,analyzed_children,stack], null));
} else {
return n__38306__auto__;
}
});
sci.impl.analyzer.return_call = (function sci$impl$analyzer$return_call(_ctx,expr,f,analyzed_children,stack,wrap){
var node__44454__auto__ = (function (){var G__45871 = cljs.core.count(analyzed_children);
switch (G__45871) {
case (0):
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var fexpr__45873 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__45873.cljs$core$IFn$_invoke$arity$0 ? fexpr__45873.cljs$core$IFn$_invoke$arity$0() : fexpr__45873.call(null));
}catch (e45872){if((e45872 instanceof Error)){
var e__44453__auto__ = e45872;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45872;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (f.cljs$core$IFn$_invoke$arity$0 ? f.cljs$core$IFn$_invoke$arity$0() : f.call(null));
}catch (e45874){if((e45874 instanceof Error)){
var e__44453__auto__ = e45874;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45874;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (1):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__45877 = sci.impl.types.eval(arg0,ctx,bindings);
var fexpr__45876 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__45876.cljs$core$IFn$_invoke$arity$1 ? fexpr__45876.cljs$core$IFn$_invoke$arity$1(G__45877) : fexpr__45876.call(null,G__45877));
}catch (e45875){if((e45875 instanceof Error)){
var e__44453__auto__ = e45875;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45875;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if((arg0 instanceof sci.impl.types.BindingNode)){
var bidx0 = arg0.idx;
var pred__45878 = cljs.core.identical_QMARK_;
var expr__45879 = f;
if(cljs.core.truth_((pred__45878.cljs$core$IFn$_invoke$arity$2 ? pred__45878.cljs$core$IFn$_invoke$arity$2(cljs.core.pos_QMARK_,expr__45879) : pred__45878.call(null,cljs.core.pos_QMARK_,expr__45879)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) > (0));
}catch (e45881){if((e45881 instanceof Error)){
var e__44453__auto__ = e45881;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45881;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45878.cljs$core$IFn$_invoke$arity$2 ? pred__45878.cljs$core$IFn$_invoke$arity$2(cljs.core.dec,expr__45879) : pred__45878.call(null,cljs.core.dec,expr__45879)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) - (1));
}catch (e45882){if((e45882 instanceof Error)){
var e__44453__auto__ = e45882;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45882;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45878.cljs$core$IFn$_invoke$arity$2 ? pred__45878.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_dec,expr__45879) : pred__45878.call(null,cljs.core.unchecked_dec,expr__45879)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) - (1));
}catch (e45883){if((e45883 instanceof Error)){
var e__44453__auto__ = e45883;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45883;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45878.cljs$core$IFn$_invoke$arity$2 ? pred__45878.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_inc,expr__45879) : pred__45878.call(null,cljs.core.unchecked_inc,expr__45879)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) + (1));
}catch (e45884){if((e45884 instanceof Error)){
var e__44453__auto__ = e45884;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45884;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45878.cljs$core$IFn$_invoke$arity$2 ? pred__45878.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,expr__45879) : pred__45878.call(null,cljs.core.nil_QMARK_,expr__45879)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) == null);
}catch (e45885){if((e45885 instanceof Error)){
var e__44453__auto__ = e45885;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45885;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45878.cljs$core$IFn$_invoke$arity$2 ? pred__45878.cljs$core$IFn$_invoke$arity$2(cljs.core.zero_QMARK_,expr__45879) : pred__45878.call(null,cljs.core.zero_QMARK_,expr__45879)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) === (0));
}catch (e45886){if((e45886 instanceof Error)){
var e__44453__auto__ = e45886;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45886;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45878.cljs$core$IFn$_invoke$arity$2 ? pred__45878.cljs$core$IFn$_invoke$arity$2(cljs.core.not,expr__45879) : pred__45878.call(null,cljs.core.not,expr__45879)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.not((bindings[bidx0]));
}catch (e45888){if((e45888 instanceof Error)){
var e__44453__auto__ = e45888;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45888;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45878.cljs$core$IFn$_invoke$arity$2 ? pred__45878.cljs$core$IFn$_invoke$arity$2(cljs.core.neg_QMARK_,expr__45879) : pred__45878.call(null,cljs.core.neg_QMARK_,expr__45879)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) < (0));
}catch (e45891){if((e45891 instanceof Error)){
var e__44453__auto__ = e45891;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45891;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45878.cljs$core$IFn$_invoke$arity$2 ? pred__45878.cljs$core$IFn$_invoke$arity$2(cljs.core.inc,expr__45879) : pred__45878.call(null,cljs.core.inc,expr__45879)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) + (1));
}catch (e45892){if((e45892 instanceof Error)){
var e__44453__auto__ = e45892;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45892;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__45896 = (bindings[bidx0]);
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(G__45896) : f.call(null,G__45896));
}catch (e45894){if((e45894 instanceof Error)){
var e__44453__auto__ = e45894;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45894;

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
try{var G__45898 = sci.impl.types.eval(arg0,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(G__45898) : f.call(null,G__45898));
}catch (e45897){if((e45897 instanceof Error)){
var e__44453__auto__ = e45897;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45897;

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
try{var G__45902 = sci.impl.types.eval(arg0,ctx,bindings);
var G__45903 = sci.impl.types.eval(arg1,ctx,bindings);
var fexpr__45901 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__45901.cljs$core$IFn$_invoke$arity$2 ? fexpr__45901.cljs$core$IFn$_invoke$arity$2(G__45902,G__45903) : fexpr__45901.call(null,G__45902,G__45903));
}catch (e45899){if((e45899 instanceof Error)){
var e__44453__auto__ = e45899;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45899;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if((((arg0 instanceof sci.impl.types.BindingNode)) && ((arg1 instanceof sci.impl.types.BindingNode)))){
var bidx0 = arg0.idx;
var bidx1 = arg1.idx;
var pred__45904 = cljs.core.identical_QMARK_;
var expr__45905 = f;
if(cljs.core.truth_((pred__45904.cljs$core$IFn$_invoke$arity$2 ? pred__45904.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ__EQ_,expr__45905) : pred__45904.call(null,cljs.core._EQ__EQ_,expr__45905)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) === (bindings[bidx1]));
}catch (e45907){if((e45907 instanceof Error)){
var e__44453__auto__ = e45907;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45907;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45904.cljs$core$IFn$_invoke$arity$2 ? pred__45904.cljs$core$IFn$_invoke$arity$2(cljs.core._LT_,expr__45905) : pred__45904.call(null,cljs.core._LT_,expr__45905)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) < (bindings[bidx1]));
}catch (e45910){if((e45910 instanceof Error)){
var e__44453__auto__ = e45910;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45910;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45904.cljs$core$IFn$_invoke$arity$2 ? pred__45904.cljs$core$IFn$_invoke$arity$2(cljs.core._GT_,expr__45905) : pred__45904.call(null,cljs.core._GT_,expr__45905)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) > (bindings[bidx1]));
}catch (e45911){if((e45911 instanceof Error)){
var e__44453__auto__ = e45911;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45911;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45904.cljs$core$IFn$_invoke$arity$2 ? pred__45904.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,expr__45905) : pred__45904.call(null,cljs.core._EQ_,expr__45905)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((bindings[bidx0]),(bindings[bidx1]));
}catch (e45912){if((e45912 instanceof Error)){
var e__44453__auto__ = e45912;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45912;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45904.cljs$core$IFn$_invoke$arity$2 ? pred__45904.cljs$core$IFn$_invoke$arity$2(cljs.core._,expr__45905) : pred__45904.call(null,cljs.core._,expr__45905)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) - (bindings[bidx1]));
}catch (e45913){if((e45913 instanceof Error)){
var e__44453__auto__ = e45913;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45913;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45904.cljs$core$IFn$_invoke$arity$2 ? pred__45904.cljs$core$IFn$_invoke$arity$2(cljs.core.get,expr__45905) : pred__45904.call(null,cljs.core.get,expr__45905)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.get.cljs$core$IFn$_invoke$arity$2((bindings[bidx0]),(bindings[bidx1]));
}catch (e45917){if((e45917 instanceof Error)){
var e__44453__auto__ = e45917;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45917;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45904.cljs$core$IFn$_invoke$arity$2 ? pred__45904.cljs$core$IFn$_invoke$arity$2(cljs.core._LT__EQ_,expr__45905) : pred__45904.call(null,cljs.core._LT__EQ_,expr__45905)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) <= (bindings[bidx1]));
}catch (e45918){if((e45918 instanceof Error)){
var e__44453__auto__ = e45918;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45918;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45904.cljs$core$IFn$_invoke$arity$2 ? pred__45904.cljs$core$IFn$_invoke$arity$2(cljs.core._STAR_,expr__45905) : pred__45904.call(null,cljs.core._STAR_,expr__45905)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) * (bindings[bidx1]));
}catch (e45922){if((e45922 instanceof Error)){
var e__44453__auto__ = e45922;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45922;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45904.cljs$core$IFn$_invoke$arity$2 ? pred__45904.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_multiply,expr__45905) : pred__45904.call(null,cljs.core.unchecked_multiply,expr__45905)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) * (bindings[bidx1]));
}catch (e45923){if((e45923 instanceof Error)){
var e__44453__auto__ = e45923;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45923;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45904.cljs$core$IFn$_invoke$arity$2 ? pred__45904.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_add,expr__45905) : pred__45904.call(null,cljs.core.unchecked_add,expr__45905)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) + (bindings[bidx1]));
}catch (e45927){if((e45927 instanceof Error)){
var e__44453__auto__ = e45927;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45927;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45904.cljs$core$IFn$_invoke$arity$2 ? pred__45904.cljs$core$IFn$_invoke$arity$2(cljs.core.rem,expr__45905) : pred__45904.call(null,cljs.core.rem,expr__45905)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.rem((bindings[bidx0]),(bindings[bidx1]));
}catch (e45928){if((e45928 instanceof Error)){
var e__44453__auto__ = e45928;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45928;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45904.cljs$core$IFn$_invoke$arity$2 ? pred__45904.cljs$core$IFn$_invoke$arity$2(cljs.core._GT__EQ_,expr__45905) : pred__45904.call(null,cljs.core._GT__EQ_,expr__45905)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) >= (bindings[bidx1]));
}catch (e45929){if((e45929 instanceof Error)){
var e__44453__auto__ = e45929;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45929;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45904.cljs$core$IFn$_invoke$arity$2 ? pred__45904.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,expr__45905) : pred__45904.call(null,cljs.core._PLUS_,expr__45905)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) + (bindings[bidx1]));
}catch (e45930){if((e45930 instanceof Error)){
var e__44453__auto__ = e45930;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45930;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45904.cljs$core$IFn$_invoke$arity$2 ? pred__45904.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_subtract,expr__45905) : pred__45904.call(null,cljs.core.unchecked_subtract,expr__45905)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) - (bindings[bidx1]));
}catch (e45931){if((e45931 instanceof Error)){
var e__44453__auto__ = e45931;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45931;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__45934 = (bindings[bidx0]);
var G__45935 = (bindings[bidx1]);
return (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(G__45934,G__45935) : f.call(null,G__45934,G__45935));
}catch (e45933){if((e45933 instanceof Error)){
var e__44453__auto__ = e45933;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45933;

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
var pred__45937 = cljs.core.identical_QMARK_;
var expr__45938 = f;
if(cljs.core.truth_((pred__45937.cljs$core$IFn$_invoke$arity$2 ? pred__45937.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ__EQ_,expr__45938) : pred__45937.call(null,cljs.core._EQ__EQ_,expr__45938)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) === ((bnd1)?(bindings[rv1]):rv1));
}catch (e45946){if((e45946 instanceof Error)){
var e__44453__auto__ = e45946;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45946;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45937.cljs$core$IFn$_invoke$arity$2 ? pred__45937.cljs$core$IFn$_invoke$arity$2(cljs.core._LT_,expr__45938) : pred__45937.call(null,cljs.core._LT_,expr__45938)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) < ((bnd1)?(bindings[rv1]):rv1));
}catch (e45947){if((e45947 instanceof Error)){
var e__44453__auto__ = e45947;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45947;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45937.cljs$core$IFn$_invoke$arity$2 ? pred__45937.cljs$core$IFn$_invoke$arity$2(cljs.core._GT_,expr__45938) : pred__45937.call(null,cljs.core._GT_,expr__45938)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) > ((bnd1)?(bindings[rv1]):rv1));
}catch (e45948){if((e45948 instanceof Error)){
var e__44453__auto__ = e45948;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45948;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45937.cljs$core$IFn$_invoke$arity$2 ? pred__45937.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,expr__45938) : pred__45937.call(null,cljs.core._EQ_,expr__45938)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(((bnd0)?(bindings[rv0]):rv0),((bnd1)?(bindings[rv1]):rv1));
}catch (e45949){if((e45949 instanceof Error)){
var e__44453__auto__ = e45949;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45949;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45937.cljs$core$IFn$_invoke$arity$2 ? pred__45937.cljs$core$IFn$_invoke$arity$2(cljs.core._,expr__45938) : pred__45937.call(null,cljs.core._,expr__45938)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) - ((bnd1)?(bindings[rv1]):rv1));
}catch (e45950){if((e45950 instanceof Error)){
var e__44453__auto__ = e45950;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45950;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45937.cljs$core$IFn$_invoke$arity$2 ? pred__45937.cljs$core$IFn$_invoke$arity$2(cljs.core.get,expr__45938) : pred__45937.call(null,cljs.core.get,expr__45938)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.get.cljs$core$IFn$_invoke$arity$2(((bnd0)?(bindings[rv0]):rv0),((bnd1)?(bindings[rv1]):rv1));
}catch (e45951){if((e45951 instanceof Error)){
var e__44453__auto__ = e45951;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45951;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45937.cljs$core$IFn$_invoke$arity$2 ? pred__45937.cljs$core$IFn$_invoke$arity$2(cljs.core._LT__EQ_,expr__45938) : pred__45937.call(null,cljs.core._LT__EQ_,expr__45938)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) <= ((bnd1)?(bindings[rv1]):rv1));
}catch (e45952){if((e45952 instanceof Error)){
var e__44453__auto__ = e45952;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45952;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45937.cljs$core$IFn$_invoke$arity$2 ? pred__45937.cljs$core$IFn$_invoke$arity$2(cljs.core._STAR_,expr__45938) : pred__45937.call(null,cljs.core._STAR_,expr__45938)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) * ((bnd1)?(bindings[rv1]):rv1));
}catch (e45956){if((e45956 instanceof Error)){
var e__44453__auto__ = e45956;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45956;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45937.cljs$core$IFn$_invoke$arity$2 ? pred__45937.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_multiply,expr__45938) : pred__45937.call(null,cljs.core.unchecked_multiply,expr__45938)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) * ((bnd1)?(bindings[rv1]):rv1));
}catch (e45957){if((e45957 instanceof Error)){
var e__44453__auto__ = e45957;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45957;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45937.cljs$core$IFn$_invoke$arity$2 ? pred__45937.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_add,expr__45938) : pred__45937.call(null,cljs.core.unchecked_add,expr__45938)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) + ((bnd1)?(bindings[rv1]):rv1));
}catch (e45961){if((e45961 instanceof Error)){
var e__44453__auto__ = e45961;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45961;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45937.cljs$core$IFn$_invoke$arity$2 ? pred__45937.cljs$core$IFn$_invoke$arity$2(cljs.core.rem,expr__45938) : pred__45937.call(null,cljs.core.rem,expr__45938)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.rem(((bnd0)?(bindings[rv0]):rv0),((bnd1)?(bindings[rv1]):rv1));
}catch (e45962){if((e45962 instanceof Error)){
var e__44453__auto__ = e45962;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45962;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45937.cljs$core$IFn$_invoke$arity$2 ? pred__45937.cljs$core$IFn$_invoke$arity$2(cljs.core._GT__EQ_,expr__45938) : pred__45937.call(null,cljs.core._GT__EQ_,expr__45938)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) >= ((bnd1)?(bindings[rv1]):rv1));
}catch (e45966){if((e45966 instanceof Error)){
var e__44453__auto__ = e45966;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45966;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45937.cljs$core$IFn$_invoke$arity$2 ? pred__45937.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,expr__45938) : pred__45937.call(null,cljs.core._PLUS_,expr__45938)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) + ((bnd1)?(bindings[rv1]):rv1));
}catch (e45972){if((e45972 instanceof Error)){
var e__44453__auto__ = e45972;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45972;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__45937.cljs$core$IFn$_invoke$arity$2 ? pred__45937.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_subtract,expr__45938) : pred__45937.call(null,cljs.core.unchecked_subtract,expr__45938)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) - ((bnd1)?(bindings[rv1]):rv1));
}catch (e45973){if((e45973 instanceof Error)){
var e__44453__auto__ = e45973;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45973;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__45975 = ((bnd0)?(bindings[rv0]):rv0);
var G__45976 = ((bnd1)?(bindings[rv1]):rv1);
return (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(G__45975,G__45976) : f.call(null,G__45975,G__45976));
}catch (e45974){if((e45974 instanceof Error)){
var e__44453__auto__ = e45974;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45974;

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
try{var G__45978 = sci.impl.types.eval(arg0,ctx,bindings);
var G__45979 = sci.impl.types.eval(arg1,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(G__45978,G__45979) : f.call(null,G__45978,G__45979));
}catch (e45977){if((e45977 instanceof Error)){
var e__44453__auto__ = e45977;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45977;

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
try{var G__45987 = sci.impl.types.eval(arg0,ctx,bindings);
var G__45988 = sci.impl.types.eval(arg1,ctx,bindings);
var G__45989 = sci.impl.types.eval(arg2,ctx,bindings);
var fexpr__45986 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__45986.cljs$core$IFn$_invoke$arity$3 ? fexpr__45986.cljs$core$IFn$_invoke$arity$3(G__45987,G__45988,G__45989) : fexpr__45986.call(null,G__45987,G__45988,G__45989));
}catch (e45981){if((e45981 instanceof Error)){
var e__44453__auto__ = e45981;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45981;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__45991 = sci.impl.types.eval(arg0,ctx,bindings);
var G__45992 = sci.impl.types.eval(arg1,ctx,bindings);
var G__45993 = sci.impl.types.eval(arg2,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$3 ? f.cljs$core$IFn$_invoke$arity$3(G__45991,G__45992,G__45993) : f.call(null,G__45991,G__45992,G__45993));
}catch (e45990){if((e45990 instanceof Error)){
var e__44453__auto__ = e45990;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45990;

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
try{var G__45996 = sci.impl.types.eval(arg0,ctx,bindings);
var G__45997 = sci.impl.types.eval(arg1,ctx,bindings);
var G__45998 = sci.impl.types.eval(arg2,ctx,bindings);
var G__45999 = sci.impl.types.eval(arg3,ctx,bindings);
var fexpr__45995 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__45995.cljs$core$IFn$_invoke$arity$4 ? fexpr__45995.cljs$core$IFn$_invoke$arity$4(G__45996,G__45997,G__45998,G__45999) : fexpr__45995.call(null,G__45996,G__45997,G__45998,G__45999));
}catch (e45994){if((e45994 instanceof Error)){
var e__44453__auto__ = e45994;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e45994;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__46001 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46002 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46003 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46004 = sci.impl.types.eval(arg3,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$4 ? f.cljs$core$IFn$_invoke$arity$4(G__46001,G__46002,G__46003,G__46004) : f.call(null,G__46001,G__46002,G__46003,G__46004));
}catch (e46000){if((e46000 instanceof Error)){
var e__44453__auto__ = e46000;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46000;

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
try{var G__46007 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46008 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46009 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46010 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46011 = sci.impl.types.eval(arg4,ctx,bindings);
var fexpr__46006 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__46006.cljs$core$IFn$_invoke$arity$5 ? fexpr__46006.cljs$core$IFn$_invoke$arity$5(G__46007,G__46008,G__46009,G__46010,G__46011) : fexpr__46006.call(null,G__46007,G__46008,G__46009,G__46010,G__46011));
}catch (e46005){if((e46005 instanceof Error)){
var e__44453__auto__ = e46005;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46005;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__46013 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46014 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46015 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46016 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46017 = sci.impl.types.eval(arg4,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$5 ? f.cljs$core$IFn$_invoke$arity$5(G__46013,G__46014,G__46015,G__46016,G__46017) : f.call(null,G__46013,G__46014,G__46015,G__46016,G__46017));
}catch (e46012){if((e46012 instanceof Error)){
var e__44453__auto__ = e46012;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46012;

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
try{var G__46020 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46021 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46022 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46023 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46024 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46025 = sci.impl.types.eval(arg5,ctx,bindings);
var fexpr__46019 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__46019.cljs$core$IFn$_invoke$arity$6 ? fexpr__46019.cljs$core$IFn$_invoke$arity$6(G__46020,G__46021,G__46022,G__46023,G__46024,G__46025) : fexpr__46019.call(null,G__46020,G__46021,G__46022,G__46023,G__46024,G__46025));
}catch (e46018){if((e46018 instanceof Error)){
var e__44453__auto__ = e46018;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46018;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__46027 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46028 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46029 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46030 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46031 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46032 = sci.impl.types.eval(arg5,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$6 ? f.cljs$core$IFn$_invoke$arity$6(G__46027,G__46028,G__46029,G__46030,G__46031,G__46032) : f.call(null,G__46027,G__46028,G__46029,G__46030,G__46031,G__46032));
}catch (e46026){if((e46026 instanceof Error)){
var e__44453__auto__ = e46026;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46026;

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
try{var G__46039 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46040 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46041 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46042 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46043 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46044 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46045 = sci.impl.types.eval(arg6,ctx,bindings);
var fexpr__46038 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__46038.cljs$core$IFn$_invoke$arity$7 ? fexpr__46038.cljs$core$IFn$_invoke$arity$7(G__46039,G__46040,G__46041,G__46042,G__46043,G__46044,G__46045) : fexpr__46038.call(null,G__46039,G__46040,G__46041,G__46042,G__46043,G__46044,G__46045));
}catch (e46033){if((e46033 instanceof Error)){
var e__44453__auto__ = e46033;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46033;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__46047 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46048 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46049 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46050 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46051 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46052 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46053 = sci.impl.types.eval(arg6,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$7 ? f.cljs$core$IFn$_invoke$arity$7(G__46047,G__46048,G__46049,G__46050,G__46051,G__46052,G__46053) : f.call(null,G__46047,G__46048,G__46049,G__46050,G__46051,G__46052,G__46053));
}catch (e46046){if((e46046 instanceof Error)){
var e__44453__auto__ = e46046;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46046;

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
try{var G__46056 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46057 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46058 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46059 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46060 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46061 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46062 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46063 = sci.impl.types.eval(arg7,ctx,bindings);
var fexpr__46055 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__46055.cljs$core$IFn$_invoke$arity$8 ? fexpr__46055.cljs$core$IFn$_invoke$arity$8(G__46056,G__46057,G__46058,G__46059,G__46060,G__46061,G__46062,G__46063) : fexpr__46055.call(null,G__46056,G__46057,G__46058,G__46059,G__46060,G__46061,G__46062,G__46063));
}catch (e46054){if((e46054 instanceof Error)){
var e__44453__auto__ = e46054;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46054;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__46069 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46070 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46071 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46072 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46073 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46074 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46075 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46076 = sci.impl.types.eval(arg7,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$8 ? f.cljs$core$IFn$_invoke$arity$8(G__46069,G__46070,G__46071,G__46072,G__46073,G__46074,G__46075,G__46076) : f.call(null,G__46069,G__46070,G__46071,G__46072,G__46073,G__46074,G__46075,G__46076));
}catch (e46068){if((e46068 instanceof Error)){
var e__44453__auto__ = e46068;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46068;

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
try{var G__46079 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46080 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46081 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46082 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46083 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46084 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46085 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46086 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46087 = sci.impl.types.eval(arg8,ctx,bindings);
var fexpr__46078 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__46078.cljs$core$IFn$_invoke$arity$9 ? fexpr__46078.cljs$core$IFn$_invoke$arity$9(G__46079,G__46080,G__46081,G__46082,G__46083,G__46084,G__46085,G__46086,G__46087) : fexpr__46078.call(null,G__46079,G__46080,G__46081,G__46082,G__46083,G__46084,G__46085,G__46086,G__46087));
}catch (e46077){if((e46077 instanceof Error)){
var e__44453__auto__ = e46077;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46077;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__46089 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46090 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46091 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46092 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46093 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46094 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46095 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46096 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46097 = sci.impl.types.eval(arg8,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$9 ? f.cljs$core$IFn$_invoke$arity$9(G__46089,G__46090,G__46091,G__46092,G__46093,G__46094,G__46095,G__46096,G__46097) : f.call(null,G__46089,G__46090,G__46091,G__46092,G__46093,G__46094,G__46095,G__46096,G__46097));
}catch (e46088){if((e46088 instanceof Error)){
var e__44453__auto__ = e46088;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46088;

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
try{var G__46100 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46101 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46102 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46103 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46104 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46105 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46106 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46107 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46108 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46109 = sci.impl.types.eval(arg9,ctx,bindings);
var fexpr__46099 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__46099.cljs$core$IFn$_invoke$arity$10 ? fexpr__46099.cljs$core$IFn$_invoke$arity$10(G__46100,G__46101,G__46102,G__46103,G__46104,G__46105,G__46106,G__46107,G__46108,G__46109) : fexpr__46099.call(null,G__46100,G__46101,G__46102,G__46103,G__46104,G__46105,G__46106,G__46107,G__46108,G__46109));
}catch (e46098){if((e46098 instanceof Error)){
var e__44453__auto__ = e46098;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46098;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__46111 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46112 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46113 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46114 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46115 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46116 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46117 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46118 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46119 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46120 = sci.impl.types.eval(arg9,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$10 ? f.cljs$core$IFn$_invoke$arity$10(G__46111,G__46112,G__46113,G__46114,G__46115,G__46116,G__46117,G__46118,G__46119,G__46120) : f.call(null,G__46111,G__46112,G__46113,G__46114,G__46115,G__46116,G__46117,G__46118,G__46119,G__46120));
}catch (e46110){if((e46110 instanceof Error)){
var e__44453__auto__ = e46110;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46110;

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
try{var G__46128 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46129 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46130 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46131 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46132 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46133 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46134 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46135 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46136 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46137 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46138 = sci.impl.types.eval(arg10,ctx,bindings);
var fexpr__46127 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__46127.cljs$core$IFn$_invoke$arity$11 ? fexpr__46127.cljs$core$IFn$_invoke$arity$11(G__46128,G__46129,G__46130,G__46131,G__46132,G__46133,G__46134,G__46135,G__46136,G__46137,G__46138) : fexpr__46127.call(null,G__46128,G__46129,G__46130,G__46131,G__46132,G__46133,G__46134,G__46135,G__46136,G__46137,G__46138));
}catch (e46126){if((e46126 instanceof Error)){
var e__44453__auto__ = e46126;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46126;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__46140 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46141 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46142 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46143 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46144 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46145 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46146 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46147 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46148 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46149 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46150 = sci.impl.types.eval(arg10,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$11 ? f.cljs$core$IFn$_invoke$arity$11(G__46140,G__46141,G__46142,G__46143,G__46144,G__46145,G__46146,G__46147,G__46148,G__46149,G__46150) : f.call(null,G__46140,G__46141,G__46142,G__46143,G__46144,G__46145,G__46146,G__46147,G__46148,G__46149,G__46150));
}catch (e46139){if((e46139 instanceof Error)){
var e__44453__auto__ = e46139;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46139;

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
try{var G__46153 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46154 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46155 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46156 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46157 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46158 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46159 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46160 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46161 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46162 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46163 = sci.impl.types.eval(arg10,ctx,bindings);
var G__46164 = sci.impl.types.eval(arg11,ctx,bindings);
var fexpr__46152 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__46152.cljs$core$IFn$_invoke$arity$12 ? fexpr__46152.cljs$core$IFn$_invoke$arity$12(G__46153,G__46154,G__46155,G__46156,G__46157,G__46158,G__46159,G__46160,G__46161,G__46162,G__46163,G__46164) : fexpr__46152.call(null,G__46153,G__46154,G__46155,G__46156,G__46157,G__46158,G__46159,G__46160,G__46161,G__46162,G__46163,G__46164));
}catch (e46151){if((e46151 instanceof Error)){
var e__44453__auto__ = e46151;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46151;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__46166 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46167 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46168 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46169 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46170 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46171 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46172 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46173 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46174 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46175 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46176 = sci.impl.types.eval(arg10,ctx,bindings);
var G__46177 = sci.impl.types.eval(arg11,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$12 ? f.cljs$core$IFn$_invoke$arity$12(G__46166,G__46167,G__46168,G__46169,G__46170,G__46171,G__46172,G__46173,G__46174,G__46175,G__46176,G__46177) : f.call(null,G__46166,G__46167,G__46168,G__46169,G__46170,G__46171,G__46172,G__46173,G__46174,G__46175,G__46176,G__46177));
}catch (e46165){if((e46165 instanceof Error)){
var e__44453__auto__ = e46165;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46165;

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
try{var G__46183 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46184 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46185 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46186 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46187 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46188 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46189 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46190 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46191 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46192 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46193 = sci.impl.types.eval(arg10,ctx,bindings);
var G__46194 = sci.impl.types.eval(arg11,ctx,bindings);
var G__46195 = sci.impl.types.eval(arg12,ctx,bindings);
var fexpr__46182 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__46182.cljs$core$IFn$_invoke$arity$13 ? fexpr__46182.cljs$core$IFn$_invoke$arity$13(G__46183,G__46184,G__46185,G__46186,G__46187,G__46188,G__46189,G__46190,G__46191,G__46192,G__46193,G__46194,G__46195) : fexpr__46182.call(null,G__46183,G__46184,G__46185,G__46186,G__46187,G__46188,G__46189,G__46190,G__46191,G__46192,G__46193,G__46194,G__46195));
}catch (e46181){if((e46181 instanceof Error)){
var e__44453__auto__ = e46181;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46181;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__46197 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46198 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46199 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46200 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46201 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46202 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46203 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46204 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46205 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46206 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46207 = sci.impl.types.eval(arg10,ctx,bindings);
var G__46208 = sci.impl.types.eval(arg11,ctx,bindings);
var G__46209 = sci.impl.types.eval(arg12,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$13 ? f.cljs$core$IFn$_invoke$arity$13(G__46197,G__46198,G__46199,G__46200,G__46201,G__46202,G__46203,G__46204,G__46205,G__46206,G__46207,G__46208,G__46209) : f.call(null,G__46197,G__46198,G__46199,G__46200,G__46201,G__46202,G__46203,G__46204,G__46205,G__46206,G__46207,G__46208,G__46209));
}catch (e46196){if((e46196 instanceof Error)){
var e__44453__auto__ = e46196;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46196;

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
try{var G__46217 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46218 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46219 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46220 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46221 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46222 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46223 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46224 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46225 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46226 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46227 = sci.impl.types.eval(arg10,ctx,bindings);
var G__46228 = sci.impl.types.eval(arg11,ctx,bindings);
var G__46229 = sci.impl.types.eval(arg12,ctx,bindings);
var G__46230 = sci.impl.types.eval(arg13,ctx,bindings);
var fexpr__46216 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__46216.cljs$core$IFn$_invoke$arity$14 ? fexpr__46216.cljs$core$IFn$_invoke$arity$14(G__46217,G__46218,G__46219,G__46220,G__46221,G__46222,G__46223,G__46224,G__46225,G__46226,G__46227,G__46228,G__46229,G__46230) : fexpr__46216.call(null,G__46217,G__46218,G__46219,G__46220,G__46221,G__46222,G__46223,G__46224,G__46225,G__46226,G__46227,G__46228,G__46229,G__46230));
}catch (e46215){if((e46215 instanceof Error)){
var e__44453__auto__ = e46215;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46215;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__46232 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46233 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46234 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46235 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46236 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46237 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46238 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46239 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46240 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46241 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46242 = sci.impl.types.eval(arg10,ctx,bindings);
var G__46243 = sci.impl.types.eval(arg11,ctx,bindings);
var G__46244 = sci.impl.types.eval(arg12,ctx,bindings);
var G__46245 = sci.impl.types.eval(arg13,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$14 ? f.cljs$core$IFn$_invoke$arity$14(G__46232,G__46233,G__46234,G__46235,G__46236,G__46237,G__46238,G__46239,G__46240,G__46241,G__46242,G__46243,G__46244,G__46245) : f.call(null,G__46232,G__46233,G__46234,G__46235,G__46236,G__46237,G__46238,G__46239,G__46240,G__46241,G__46242,G__46243,G__46244,G__46245));
}catch (e46231){if((e46231 instanceof Error)){
var e__44453__auto__ = e46231;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46231;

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
try{var G__46248 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46249 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46250 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46251 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46252 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46253 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46254 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46255 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46256 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46257 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46258 = sci.impl.types.eval(arg10,ctx,bindings);
var G__46259 = sci.impl.types.eval(arg11,ctx,bindings);
var G__46260 = sci.impl.types.eval(arg12,ctx,bindings);
var G__46261 = sci.impl.types.eval(arg13,ctx,bindings);
var G__46262 = sci.impl.types.eval(arg14,ctx,bindings);
var fexpr__46247 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__46247.cljs$core$IFn$_invoke$arity$15 ? fexpr__46247.cljs$core$IFn$_invoke$arity$15(G__46248,G__46249,G__46250,G__46251,G__46252,G__46253,G__46254,G__46255,G__46256,G__46257,G__46258,G__46259,G__46260,G__46261,G__46262) : fexpr__46247.call(null,G__46248,G__46249,G__46250,G__46251,G__46252,G__46253,G__46254,G__46255,G__46256,G__46257,G__46258,G__46259,G__46260,G__46261,G__46262));
}catch (e46246){if((e46246 instanceof Error)){
var e__44453__auto__ = e46246;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46246;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__46264 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46265 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46266 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46267 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46268 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46269 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46270 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46271 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46272 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46273 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46274 = sci.impl.types.eval(arg10,ctx,bindings);
var G__46275 = sci.impl.types.eval(arg11,ctx,bindings);
var G__46276 = sci.impl.types.eval(arg12,ctx,bindings);
var G__46277 = sci.impl.types.eval(arg13,ctx,bindings);
var G__46278 = sci.impl.types.eval(arg14,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$15 ? f.cljs$core$IFn$_invoke$arity$15(G__46264,G__46265,G__46266,G__46267,G__46268,G__46269,G__46270,G__46271,G__46272,G__46273,G__46274,G__46275,G__46276,G__46277,G__46278) : f.call(null,G__46264,G__46265,G__46266,G__46267,G__46268,G__46269,G__46270,G__46271,G__46272,G__46273,G__46274,G__46275,G__46276,G__46277,G__46278));
}catch (e46263){if((e46263 instanceof Error)){
var e__44453__auto__ = e46263;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46263;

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
try{var G__46283 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46284 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46285 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46286 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46287 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46288 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46289 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46290 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46291 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46292 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46293 = sci.impl.types.eval(arg10,ctx,bindings);
var G__46294 = sci.impl.types.eval(arg11,ctx,bindings);
var G__46295 = sci.impl.types.eval(arg12,ctx,bindings);
var G__46296 = sci.impl.types.eval(arg13,ctx,bindings);
var G__46297 = sci.impl.types.eval(arg14,ctx,bindings);
var G__46298 = sci.impl.types.eval(arg15,ctx,bindings);
var fexpr__46282 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__46282.cljs$core$IFn$_invoke$arity$16 ? fexpr__46282.cljs$core$IFn$_invoke$arity$16(G__46283,G__46284,G__46285,G__46286,G__46287,G__46288,G__46289,G__46290,G__46291,G__46292,G__46293,G__46294,G__46295,G__46296,G__46297,G__46298) : fexpr__46282.call(null,G__46283,G__46284,G__46285,G__46286,G__46287,G__46288,G__46289,G__46290,G__46291,G__46292,G__46293,G__46294,G__46295,G__46296,G__46297,G__46298));
}catch (e46281){if((e46281 instanceof Error)){
var e__44453__auto__ = e46281;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46281;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__46304 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46305 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46306 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46307 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46308 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46309 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46310 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46311 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46312 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46313 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46314 = sci.impl.types.eval(arg10,ctx,bindings);
var G__46315 = sci.impl.types.eval(arg11,ctx,bindings);
var G__46316 = sci.impl.types.eval(arg12,ctx,bindings);
var G__46317 = sci.impl.types.eval(arg13,ctx,bindings);
var G__46318 = sci.impl.types.eval(arg14,ctx,bindings);
var G__46319 = sci.impl.types.eval(arg15,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$16 ? f.cljs$core$IFn$_invoke$arity$16(G__46304,G__46305,G__46306,G__46307,G__46308,G__46309,G__46310,G__46311,G__46312,G__46313,G__46314,G__46315,G__46316,G__46317,G__46318,G__46319) : f.call(null,G__46304,G__46305,G__46306,G__46307,G__46308,G__46309,G__46310,G__46311,G__46312,G__46313,G__46314,G__46315,G__46316,G__46317,G__46318,G__46319));
}catch (e46303){if((e46303 instanceof Error)){
var e__44453__auto__ = e46303;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46303;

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
try{var G__46326 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46327 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46328 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46329 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46330 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46331 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46332 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46333 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46334 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46335 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46336 = sci.impl.types.eval(arg10,ctx,bindings);
var G__46337 = sci.impl.types.eval(arg11,ctx,bindings);
var G__46338 = sci.impl.types.eval(arg12,ctx,bindings);
var G__46339 = sci.impl.types.eval(arg13,ctx,bindings);
var G__46340 = sci.impl.types.eval(arg14,ctx,bindings);
var G__46341 = sci.impl.types.eval(arg15,ctx,bindings);
var G__46342 = sci.impl.types.eval(arg16,ctx,bindings);
var fexpr__46325 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__46325.cljs$core$IFn$_invoke$arity$17 ? fexpr__46325.cljs$core$IFn$_invoke$arity$17(G__46326,G__46327,G__46328,G__46329,G__46330,G__46331,G__46332,G__46333,G__46334,G__46335,G__46336,G__46337,G__46338,G__46339,G__46340,G__46341,G__46342) : fexpr__46325.call(null,G__46326,G__46327,G__46328,G__46329,G__46330,G__46331,G__46332,G__46333,G__46334,G__46335,G__46336,G__46337,G__46338,G__46339,G__46340,G__46341,G__46342));
}catch (e46324){if((e46324 instanceof Error)){
var e__44453__auto__ = e46324;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46324;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__46348 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46349 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46350 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46351 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46352 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46353 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46354 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46355 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46356 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46357 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46358 = sci.impl.types.eval(arg10,ctx,bindings);
var G__46359 = sci.impl.types.eval(arg11,ctx,bindings);
var G__46360 = sci.impl.types.eval(arg12,ctx,bindings);
var G__46361 = sci.impl.types.eval(arg13,ctx,bindings);
var G__46362 = sci.impl.types.eval(arg14,ctx,bindings);
var G__46363 = sci.impl.types.eval(arg15,ctx,bindings);
var G__46364 = sci.impl.types.eval(arg16,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$17 ? f.cljs$core$IFn$_invoke$arity$17(G__46348,G__46349,G__46350,G__46351,G__46352,G__46353,G__46354,G__46355,G__46356,G__46357,G__46358,G__46359,G__46360,G__46361,G__46362,G__46363,G__46364) : f.call(null,G__46348,G__46349,G__46350,G__46351,G__46352,G__46353,G__46354,G__46355,G__46356,G__46357,G__46358,G__46359,G__46360,G__46361,G__46362,G__46363,G__46364));
}catch (e46343){if((e46343 instanceof Error)){
var e__44453__auto__ = e46343;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46343;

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
try{var G__46367 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46368 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46369 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46370 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46371 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46372 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46373 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46374 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46375 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46376 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46377 = sci.impl.types.eval(arg10,ctx,bindings);
var G__46378 = sci.impl.types.eval(arg11,ctx,bindings);
var G__46379 = sci.impl.types.eval(arg12,ctx,bindings);
var G__46380 = sci.impl.types.eval(arg13,ctx,bindings);
var G__46381 = sci.impl.types.eval(arg14,ctx,bindings);
var G__46382 = sci.impl.types.eval(arg15,ctx,bindings);
var G__46383 = sci.impl.types.eval(arg16,ctx,bindings);
var G__46384 = sci.impl.types.eval(arg17,ctx,bindings);
var fexpr__46366 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__46366.cljs$core$IFn$_invoke$arity$18 ? fexpr__46366.cljs$core$IFn$_invoke$arity$18(G__46367,G__46368,G__46369,G__46370,G__46371,G__46372,G__46373,G__46374,G__46375,G__46376,G__46377,G__46378,G__46379,G__46380,G__46381,G__46382,G__46383,G__46384) : fexpr__46366.call(null,G__46367,G__46368,G__46369,G__46370,G__46371,G__46372,G__46373,G__46374,G__46375,G__46376,G__46377,G__46378,G__46379,G__46380,G__46381,G__46382,G__46383,G__46384));
}catch (e46365){if((e46365 instanceof Error)){
var e__44453__auto__ = e46365;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46365;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__46389 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46390 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46391 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46392 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46393 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46394 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46395 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46396 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46397 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46398 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46399 = sci.impl.types.eval(arg10,ctx,bindings);
var G__46400 = sci.impl.types.eval(arg11,ctx,bindings);
var G__46401 = sci.impl.types.eval(arg12,ctx,bindings);
var G__46402 = sci.impl.types.eval(arg13,ctx,bindings);
var G__46403 = sci.impl.types.eval(arg14,ctx,bindings);
var G__46404 = sci.impl.types.eval(arg15,ctx,bindings);
var G__46405 = sci.impl.types.eval(arg16,ctx,bindings);
var G__46406 = sci.impl.types.eval(arg17,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$18 ? f.cljs$core$IFn$_invoke$arity$18(G__46389,G__46390,G__46391,G__46392,G__46393,G__46394,G__46395,G__46396,G__46397,G__46398,G__46399,G__46400,G__46401,G__46402,G__46403,G__46404,G__46405,G__46406) : f.call(null,G__46389,G__46390,G__46391,G__46392,G__46393,G__46394,G__46395,G__46396,G__46397,G__46398,G__46399,G__46400,G__46401,G__46402,G__46403,G__46404,G__46405,G__46406));
}catch (e46385){if((e46385 instanceof Error)){
var e__44453__auto__ = e46385;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46385;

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
try{var G__46409 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46410 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46411 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46412 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46413 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46414 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46415 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46417 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46418 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46419 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46420 = sci.impl.types.eval(arg10,ctx,bindings);
var G__46421 = sci.impl.types.eval(arg11,ctx,bindings);
var G__46422 = sci.impl.types.eval(arg12,ctx,bindings);
var G__46423 = sci.impl.types.eval(arg13,ctx,bindings);
var G__46424 = sci.impl.types.eval(arg14,ctx,bindings);
var G__46425 = sci.impl.types.eval(arg15,ctx,bindings);
var G__46426 = sci.impl.types.eval(arg16,ctx,bindings);
var G__46427 = sci.impl.types.eval(arg17,ctx,bindings);
var G__46428 = sci.impl.types.eval(arg18,ctx,bindings);
var fexpr__46408 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__46408.cljs$core$IFn$_invoke$arity$19 ? fexpr__46408.cljs$core$IFn$_invoke$arity$19(G__46409,G__46410,G__46411,G__46412,G__46413,G__46414,G__46415,G__46417,G__46418,G__46419,G__46420,G__46421,G__46422,G__46423,G__46424,G__46425,G__46426,G__46427,G__46428) : fexpr__46408.call(null,G__46409,G__46410,G__46411,G__46412,G__46413,G__46414,G__46415,G__46417,G__46418,G__46419,G__46420,G__46421,G__46422,G__46423,G__46424,G__46425,G__46426,G__46427,G__46428));
}catch (e46407){if((e46407 instanceof Error)){
var e__44453__auto__ = e46407;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46407;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__46437 = sci.impl.types.eval(arg0,ctx,bindings);
var G__46438 = sci.impl.types.eval(arg1,ctx,bindings);
var G__46439 = sci.impl.types.eval(arg2,ctx,bindings);
var G__46440 = sci.impl.types.eval(arg3,ctx,bindings);
var G__46441 = sci.impl.types.eval(arg4,ctx,bindings);
var G__46442 = sci.impl.types.eval(arg5,ctx,bindings);
var G__46443 = sci.impl.types.eval(arg6,ctx,bindings);
var G__46444 = sci.impl.types.eval(arg7,ctx,bindings);
var G__46445 = sci.impl.types.eval(arg8,ctx,bindings);
var G__46446 = sci.impl.types.eval(arg9,ctx,bindings);
var G__46447 = sci.impl.types.eval(arg10,ctx,bindings);
var G__46448 = sci.impl.types.eval(arg11,ctx,bindings);
var G__46449 = sci.impl.types.eval(arg12,ctx,bindings);
var G__46450 = sci.impl.types.eval(arg13,ctx,bindings);
var G__46451 = sci.impl.types.eval(arg14,ctx,bindings);
var G__46452 = sci.impl.types.eval(arg15,ctx,bindings);
var G__46453 = sci.impl.types.eval(arg16,ctx,bindings);
var G__46454 = sci.impl.types.eval(arg17,ctx,bindings);
var G__46455 = sci.impl.types.eval(arg18,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$19 ? f.cljs$core$IFn$_invoke$arity$19(G__46437,G__46438,G__46439,G__46440,G__46441,G__46442,G__46443,G__46444,G__46445,G__46446,G__46447,G__46448,G__46449,G__46450,G__46451,G__46452,G__46453,G__46454,G__46455) : f.call(null,G__46437,G__46438,G__46439,G__46440,G__46441,G__46442,G__46443,G__46444,G__46445,G__46446,G__46447,G__46448,G__46449,G__46450,G__46451,G__46452,G__46453,G__46454,G__46455));
}catch (e46432){if((e46432 instanceof Error)){
var e__44453__auto__ = e46432;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__44453__auto__,this$);
} else {
throw e46432;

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
var tag__44455__auto__ = new cljs.core.Keyword(null,"tag","tag",-1290361223).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(expr));
var G__46456 = node__44454__auto__;
if(cljs.core.truth_(tag__44455__auto__)){
return cljs.core.with_meta(G__46456,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),tag__44455__auto__], null));
} else {
return G__46456;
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
}catch (e46465){if((e46465 instanceof Error)){
var e = e46465;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e,this$);
} else {
throw e46465;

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
var vec__46480 = expr;
var seq__46481 = cljs.core.seq(vec__46480);
var first__46482 = cljs.core.first(seq__46481);
var seq__46481__$1 = cljs.core.next(seq__46481);
var _ = first__46482;
var first__46482__$1 = cljs.core.first(seq__46481__$1);
var seq__46481__$2 = cljs.core.next(seq__46481__$1);
var bvec = first__46482__$1;
var body = seq__46481__$2;
if(((cljs.core.vector_QMARK_(bvec)) && (cljs.core.even_QMARK_(cljs.core.count(bvec))))){
var vars_STAR_ = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (sym){
if((sym instanceof cljs.core.Symbol)){
return cljs.core.second(sci.impl.resolve.lookup.cljs$core$IFn$_invoke$arity$5(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"bindings","bindings",1271397192),cljs.core.PersistentArrayMap.EMPTY),sym,false,null,true));
} else {
return null;
}
}),cljs.core.take_nth.cljs$core$IFn$_invoke$arity$2((2),bvec));
if(cljs.core.every_QMARK_((function (p1__46478_SHARP_){
var and__5160__auto__ = sci.impl.utils.var_QMARK_(p1__46478_SHARP_);
if(and__5160__auto__){
return sci.impl.vars.dynamic_QMARK_(p1__46478_SHARP_);
} else {
return and__5160__auto__;
}
}),vars_STAR_)){
cljs.core.run_BANG_((function (p1__46479_SHARP_){
return sci.impl.vars.setThreadBound(p1__46479_SHARP_,true);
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
}catch (e46491){var e = e46491;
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
var G__46835 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,cljs.core.first(vs),sci.impl.types.eval(cljs.core.first(es),ctx__$1,bindings));
var G__46836 = cljs.core.next(vs);
var G__46837 = cljs.core.next(es);
m = G__46835;
vs = G__46836;
es = G__46837;
continue;
} else {
return m;
}
break;
}
})());

try{return sci.impl.types.eval(body__$1,ctx__$1,bindings);
}catch (e46492){var e = e46492;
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
var G__46493 = f;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"deftype*","deftype*",962659890,null),G__46493)){
return sci.impl.deftype.analyze_deftype_STAR_(ctx,expr,top_level_QMARK_);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,".",".",1975675962,null),G__46493)){
return sci.impl.analyzer.expand_dot_STAR__STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"and","and",668631710,null),G__46493)){
return sci.impl.analyzer.return_and(ctx,expr,cljs.core.rest(expr));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"import","import",241030818,null),G__46493)){
return sci.impl.analyzer.analyze_import(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"fn*","fn*",-752876845,null),G__46493)){
return sci.impl.analyzer.analyze_fn_STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"if","if",1181717262,null),G__46493)){
return sci.impl.analyzer.return_if(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"loop*","loop*",615029416,null),G__46493)){
return sci.impl.analyzer.analyze_loop_STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"do","do",1686842252,null),G__46493)){
return sci.impl.analyzer.return_do(ctx,expr,cljs.core.rest(expr));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"expand-constructor","expand-constructor",-343741576,null),G__46493)){
return sci.impl.analyzer.expand_constructor(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"def","def",597100991,null),G__46493)){
return sci.impl.analyzer.analyze_def(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),G__46493)){
return sci.impl.analyzer.analyze_quote(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"let*","let*",1920721458,null),G__46493)){
return sci.impl.analyzer.analyze_let_STAR_(ctx,expr,cljs.core.second(expr),cljs.core.nnext(expr));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"expand-dot*","expand-dot*",-1946890561,null),G__46493)){
return sci.impl.analyzer.expand_dot_STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"ns","ns",2082130287,null),G__46493)){
return sci.impl.analyzer.analyze_ns_form(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol("clojure.core","import*","clojure.core/import*",-900668658,null),G__46493)){
return sci.impl.analyzer.analyze_import(ctx,cljs.core.with_meta(cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"import","import",241030818,null),cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.symbol,cljs.core.rest(expr))),cljs.core.meta(expr)));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"case*","case*",-1938255072,null),G__46493)){
return sci.impl.analyzer.analyze_case_STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"set!","set!",250714521,null),G__46493)){
return sci.impl.analyzer.analyze_set_BANG_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"recur","recur",1202958259,null),G__46493)){
var children = sci.impl.analyzer.analyze_children(sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx),cljs.core.rest(expr));
var node = sci.impl.analyzer.return_recur(ctx,expr,children);
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"recur","recur",-437573268),children], null));
} else {
return n__38306__auto__;
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"new","new",-444906321,null),G__46493)){
return sci.impl.analyzer.analyze_new(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"var","var",870848730,null),G__46493)){
return sci.impl.analyzer.analyze_var(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"lazy-seq","lazy-seq",489632906,null),G__46493)){
return sci.impl.analyzer.analyze_lazy_seq(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"throw","throw",595905694,null),G__46493)){
return sci.impl.analyzer.analyze_throw(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"try","try",-1273693247,null),G__46493)){
return sci.impl.analyzer.analyze_try(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"or","or",1876275696,null),G__46493)){
return sci.impl.analyzer.return_or(ctx,expr,cljs.core.rest(expr));
} else {
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__46493))));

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
var m__45078__auto__ = m;
var loc__45079__auto__ = (cljs.core.truth_((function (){var and__5160__auto__ = top_level_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = m__45078__auto__;
if(cljs.core.truth_(and__5160__auto____$1)){
return new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(m__45078__auto__);
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"column","column",2078222095).cljs$core$IFn$_invoke$arity$1(m__45078__auto__),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(m__45078__auto__)], null):null);
if(cljs.core.truth_(loc__45079__auto__)){
(sci.impl.utils._STAR_top_level_location_STAR_ = loc__45079__auto__);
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
var vec__46520 = f__$1;
var class$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46520,(0),null);
var method_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46520,(1),null);
var last_path = cljs.core.last(method_path);
var ctor_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("",last_path);
var method_len = cljs.core.count(method_path);
var subpath = method_path.slice((0),(method_len - (1)));
var lookup_fn = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),method_len))?cljs.core.constantly([class$,last_path]):(function (){
return [sci.impl.interop.get_static_fields(class$,subpath),last_path];
}));
var vec__46523 = (function (){try{return lookup_fn();
}catch (e46530){var ___$1 = e46530;
return null;
}})();
var class$__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46523,(0),null);
var method_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46523,(1),null);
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
}catch (e46531){var e = e46531;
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
var v = (function (){var _STAR_ctx_STAR__orig_val__46535 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__46536 = ctx;
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__46536);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$4(f__$3,expr,new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx),cljs.core.rest(expr));
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__46535);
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
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),f__$2,children,stack], null));
} else {
return n__38306__auto__;
}
} else {
var temp__5823__auto____$1 = new cljs.core.Keyword("sci.impl","op","sci.impl/op",950953978).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(f__$1));
if(cljs.core.truth_(temp__5823__auto____$1)){
var op = temp__5823__auto____$1;
var G__46537 = op;
var G__46537__$1 = (((G__46537 instanceof cljs.core.Keyword))?G__46537.fqn:null);
switch (G__46537__$1) {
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
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-var","call-var",-1567210009),f__$1,children,stack], null));
} else {
return n__38306__auto__;
}
} else {
if(cljs.core.fn_QMARK_(f__$1)){
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),f__$1,children,stack], null));
} else {
return n__38306__auto__;
}
} else {
return node;

}
}
}
}
}
}
}catch (e46532){if((e46532 instanceof Error)){
var e = e46532;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$3(ctx,e,(function (){var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,f_meta);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return null;
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
})());
} else {
throw e46532;

}
}
}
}
} else {
if((f_STAR_ instanceof cljs.core.Keyword)){
var children = sci.impl.analyzer.analyze_children(ctx,cljs.core.rest(expr));
var ccount = cljs.core.count(children);
var G__46540 = ccount;
switch (G__46540) {
case (1):
var arg = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(0));
var n__38306__auto__ = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return f_STAR_.cljs$core$IFn$_invoke$arity$1(sci.impl.types.eval(arg,ctx__$1,bindings));
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),cljs.core.get,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [arg,f_STAR_], null),null], null));
} else {
return n__38306__auto__;
}

break;
case (2):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(1));
var n__38306__auto__ = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return f_STAR_.cljs$core$IFn$_invoke$arity$2(sci.impl.types.eval(arg0,ctx__$1,bindings),sci.impl.types.eval(arg1,ctx__$1,bindings));
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),cljs.core.get,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [arg0,f_STAR_,arg1], null),null], null));
} else {
return n__38306__auto__;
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
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-node","call-node",512605698),f,children,stack], null));
} else {
return n__38306__auto__;
}
}

}
}
}catch (e46519){var e = e46519;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$3(ctx,e,sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return null;
}),sci.impl.utils.make_stack.cljs$core$IFn$_invoke$arity$1(m),(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null)));
}}finally {if(cljs.core.truth_(loc__45079__auto__)){
(sci.impl.utils._STAR_top_level_location_STAR_ = null);
} else {
}
}});
sci.impl.analyzer.map_fn = (function sci$impl$analyzer$map_fn(children_count){
if((children_count <= (16))){
return (function() { 
var G__46840__delegate = function (rest__46544_SHARP_){
return cljs.core.PersistentArrayMap.createWithCheck(cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(rest__46544_SHARP_));
};
var G__46840 = function (var_args){
var rest__46544_SHARP_ = null;
if (arguments.length > 0) {
var G__46841__i = 0, G__46841__a = new Array(arguments.length -  0);
while (G__46841__i < G__46841__a.length) {G__46841__a[G__46841__i] = arguments[G__46841__i + 0]; ++G__46841__i;}
  rest__46544_SHARP_ = new cljs.core.IndexedSeq(G__46841__a,0,null);
} 
return G__46840__delegate.call(this,rest__46544_SHARP_);};
G__46840.cljs$lang$maxFixedArity = 0;
G__46840.cljs$lang$applyTo = (function (arglist__46842){
var rest__46544_SHARP_ = cljs.core.seq(arglist__46842);
return G__46840__delegate(rest__46544_SHARP_);
});
G__46840.cljs$core$IFn$_invoke$arity$variadic = G__46840__delegate;
return G__46840;
})()
;
} else {
return (function() { 
var G__46843__delegate = function (rest__46546_SHARP_){
return cljs.core.PersistentHashMap.createWithCheck(cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(rest__46546_SHARP_));
};
var G__46843 = function (var_args){
var rest__46546_SHARP_ = null;
if (arguments.length > 0) {
var G__46844__i = 0, G__46844__a = new Array(arguments.length -  0);
while (G__46844__i < G__46844__a.length) {G__46844__a[G__46844__i] = arguments[G__46844__i + 0]; ++G__46844__i;}
  rest__46546_SHARP_ = new cljs.core.IndexedSeq(G__46844__a,0,null);
} 
return G__46843__delegate.call(this,rest__46546_SHARP_);};
G__46843.cljs$lang$maxFixedArity = 0;
G__46843.cljs$lang$applyTo = (function (arglist__46845){
var rest__46546_SHARP_ = cljs.core.seq(arglist__46845);
return G__46843__delegate(rest__46546_SHARP_);
});
G__46843.cljs$core$IFn$_invoke$arity$variadic = G__46843__delegate;
return G__46843;
})()
;
}
});
sci.impl.analyzer.return_map = (function sci$impl$analyzer$return_map(ctx,the_map,analyzed_children){
var mf = sci.impl.analyzer.map_fn(cljs.core.count(analyzed_children));
var node = sci.impl.analyzer.return_call(ctx,the_map,mf,analyzed_children,null,null);
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),mf,analyzed_children,null], null));
} else {
return n__38306__auto__;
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
var n__38306__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__38306__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),f2,analyzed_children,null], null));
} else {
return n__38306__auto__;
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
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.js_obj,cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(ks__$1,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__46555_SHARP_){
return sci.impl.types.eval(p1__46555_SHARP_,ctx__$1,bindings);
}),vs__$1)));
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
var vs = sci.impl.analyzer.analyze_children(ctx,v);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var arr = [];
cljs.core.run_BANG_((function (p1__46556_SHARP_){
return arr.push(sci.impl.types.eval(p1__46556_SHARP_,ctx__$1,bindings));
}),vs);

return arr;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
});
sci.impl.analyzer.analyze = (function sci$impl$analyzer$analyze(var_args){
var G__46560 = arguments.length;
switch (G__46560) {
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
var G__46848__delegate = function (rest__46558_SHARP_){
return cljs.core.PersistentHashSet.createWithCheck(cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(rest__46558_SHARP_));
};
var G__46848 = function (var_args){
var rest__46558_SHARP_ = null;
if (arguments.length > 0) {
var G__46849__i = 0, G__46849__a = new Array(arguments.length -  0);
while (G__46849__i < G__46849__a.length) {G__46849__a[G__46849__i] = arguments[G__46849__i + 0]; ++G__46849__i;}
  rest__46558_SHARP_ = new cljs.core.IndexedSeq(G__46849__a,0,null);
} 
return G__46848__delegate.call(this,rest__46558_SHARP_);};
G__46848.cljs$lang$maxFixedArity = 0;
G__46848.cljs$lang$applyTo = (function (arglist__46850){
var rest__46558_SHARP_ = cljs.core.seq(arglist__46850);
return G__46848__delegate(rest__46558_SHARP_);
});
G__46848.cljs$core$IFn$_invoke$arity$variadic = G__46848__delegate;
return G__46848;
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
