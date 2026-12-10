var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./sci.impl.macros.js");
require("./sci.impl.types.js");
require("./sci.impl.utils.js");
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

$CLJS.SHADOW_ENV.setLoaded("sci.impl.fns.js");

goog.provide('sci.impl.fns');
sci.impl.fns.this_as_sentinel = ({});
sci.impl.fns.fun = (function sci$impl$fns$fun(ctx,enclosed_array,_fn_body,fn_name,macro_QMARK_,fixed_arity,enclosed__GT_invocation,body,invoc_size,nsm,vararg_idx,this_as_idx){
var f = (cljs.core.truth_(vararg_idx)?(function (){var G__42414 = fixed_arity;
switch (G__42414) {
case (0):
var recur__41403__auto__ = sci.impl.utils.recur;
var interrupt_fn__41404__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_0__delegate = function (G__42415){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42415);

while(true){
if((interrupt_fn__41404__auto__ == null)){
} else {
(interrupt_fn__41404__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41404__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41404__auto__.call(null));
}

var ret__41405__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41403__auto__ === ret__41405__auto__)){
continue;
} else {
return ret__41405__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_0 = function (var_args){
var G__42415 = null;
if (arguments.length > 0) {
var G__43395__i = 0, G__43395__a = new Array(arguments.length -  0);
while (G__43395__i < G__43395__a.length) {G__43395__a[G__43395__i] = arguments[G__43395__i + 0]; ++G__43395__i;}
  G__42415 = new cljs.core.IndexedSeq(G__43395__a,0,null);
} 
return sci$impl$fns$fun_$_arity_0__delegate.call(this,G__42415);};
sci$impl$fns$fun_$_arity_0.cljs$lang$maxFixedArity = 0;
sci$impl$fns$fun_$_arity_0.cljs$lang$applyTo = (function (arglist__43396){
var G__42415 = cljs.core.seq(arglist__43396);
return sci$impl$fns$fun_$_arity_0__delegate(G__42415);
});
sci$impl$fns$fun_$_arity_0.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_0__delegate;
return sci$impl$fns$fun_$_arity_0;
})()
;

break;
case (1):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_1__delegate = function (G__42416,G__42417){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42416);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42417);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_1 = function (G__42416,var_args){
var G__42417 = null;
if (arguments.length > 1) {
var G__43397__i = 0, G__43397__a = new Array(arguments.length -  1);
while (G__43397__i < G__43397__a.length) {G__43397__a[G__43397__i] = arguments[G__43397__i + 1]; ++G__43397__i;}
  G__42417 = new cljs.core.IndexedSeq(G__43397__a,0,null);
} 
return sci$impl$fns$fun_$_arity_1__delegate.call(this,G__42416,G__42417);};
sci$impl$fns$fun_$_arity_1.cljs$lang$maxFixedArity = 1;
sci$impl$fns$fun_$_arity_1.cljs$lang$applyTo = (function (arglist__43398){
var G__42416 = cljs.core.first(arglist__43398);
var G__42417 = cljs.core.rest(arglist__43398);
return sci$impl$fns$fun_$_arity_1__delegate(G__42416,G__42417);
});
sci$impl$fns$fun_$_arity_1.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_1__delegate;
return sci$impl$fns$fun_$_arity_1;
})()
;

break;
case (2):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_2__delegate = function (G__42418,G__42419,G__42420){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42418);

(invoc_array[(1)] = G__42419);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42420);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_2 = function (G__42418,G__42419,var_args){
var G__42420 = null;
if (arguments.length > 2) {
var G__43399__i = 0, G__43399__a = new Array(arguments.length -  2);
while (G__43399__i < G__43399__a.length) {G__43399__a[G__43399__i] = arguments[G__43399__i + 2]; ++G__43399__i;}
  G__42420 = new cljs.core.IndexedSeq(G__43399__a,0,null);
} 
return sci$impl$fns$fun_$_arity_2__delegate.call(this,G__42418,G__42419,G__42420);};
sci$impl$fns$fun_$_arity_2.cljs$lang$maxFixedArity = 2;
sci$impl$fns$fun_$_arity_2.cljs$lang$applyTo = (function (arglist__43400){
var G__42418 = cljs.core.first(arglist__43400);
arglist__43400 = cljs.core.next(arglist__43400);
var G__42419 = cljs.core.first(arglist__43400);
var G__42420 = cljs.core.rest(arglist__43400);
return sci$impl$fns$fun_$_arity_2__delegate(G__42418,G__42419,G__42420);
});
sci$impl$fns$fun_$_arity_2.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_2__delegate;
return sci$impl$fns$fun_$_arity_2;
})()
;

break;
case (3):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_3__delegate = function (G__42423,G__42424,G__42425,G__42426){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42423);

(invoc_array[(1)] = G__42424);

(invoc_array[(2)] = G__42425);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42426);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_3 = function (G__42423,G__42424,G__42425,var_args){
var G__42426 = null;
if (arguments.length > 3) {
var G__43401__i = 0, G__43401__a = new Array(arguments.length -  3);
while (G__43401__i < G__43401__a.length) {G__43401__a[G__43401__i] = arguments[G__43401__i + 3]; ++G__43401__i;}
  G__42426 = new cljs.core.IndexedSeq(G__43401__a,0,null);
} 
return sci$impl$fns$fun_$_arity_3__delegate.call(this,G__42423,G__42424,G__42425,G__42426);};
sci$impl$fns$fun_$_arity_3.cljs$lang$maxFixedArity = 3;
sci$impl$fns$fun_$_arity_3.cljs$lang$applyTo = (function (arglist__43402){
var G__42423 = cljs.core.first(arglist__43402);
arglist__43402 = cljs.core.next(arglist__43402);
var G__42424 = cljs.core.first(arglist__43402);
arglist__43402 = cljs.core.next(arglist__43402);
var G__42425 = cljs.core.first(arglist__43402);
var G__42426 = cljs.core.rest(arglist__43402);
return sci$impl$fns$fun_$_arity_3__delegate(G__42423,G__42424,G__42425,G__42426);
});
sci$impl$fns$fun_$_arity_3.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_3__delegate;
return sci$impl$fns$fun_$_arity_3;
})()
;

break;
case (4):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_4__delegate = function (G__42427,G__42428,G__42429,G__42430,G__42431){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42427);

(invoc_array[(1)] = G__42428);

(invoc_array[(2)] = G__42429);

(invoc_array[(3)] = G__42430);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42431);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_4 = function (G__42427,G__42428,G__42429,G__42430,var_args){
var G__42431 = null;
if (arguments.length > 4) {
var G__43407__i = 0, G__43407__a = new Array(arguments.length -  4);
while (G__43407__i < G__43407__a.length) {G__43407__a[G__43407__i] = arguments[G__43407__i + 4]; ++G__43407__i;}
  G__42431 = new cljs.core.IndexedSeq(G__43407__a,0,null);
} 
return sci$impl$fns$fun_$_arity_4__delegate.call(this,G__42427,G__42428,G__42429,G__42430,G__42431);};
sci$impl$fns$fun_$_arity_4.cljs$lang$maxFixedArity = 4;
sci$impl$fns$fun_$_arity_4.cljs$lang$applyTo = (function (arglist__43408){
var G__42427 = cljs.core.first(arglist__43408);
arglist__43408 = cljs.core.next(arglist__43408);
var G__42428 = cljs.core.first(arglist__43408);
arglist__43408 = cljs.core.next(arglist__43408);
var G__42429 = cljs.core.first(arglist__43408);
arglist__43408 = cljs.core.next(arglist__43408);
var G__42430 = cljs.core.first(arglist__43408);
var G__42431 = cljs.core.rest(arglist__43408);
return sci$impl$fns$fun_$_arity_4__delegate(G__42427,G__42428,G__42429,G__42430,G__42431);
});
sci$impl$fns$fun_$_arity_4.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_4__delegate;
return sci$impl$fns$fun_$_arity_4;
})()
;

break;
case (5):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_5__delegate = function (G__42432,G__42433,G__42434,G__42435,G__42436,G__42437){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42432);

(invoc_array[(1)] = G__42433);

(invoc_array[(2)] = G__42434);

(invoc_array[(3)] = G__42435);

(invoc_array[(4)] = G__42436);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42437);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_5 = function (G__42432,G__42433,G__42434,G__42435,G__42436,var_args){
var G__42437 = null;
if (arguments.length > 5) {
var G__43412__i = 0, G__43412__a = new Array(arguments.length -  5);
while (G__43412__i < G__43412__a.length) {G__43412__a[G__43412__i] = arguments[G__43412__i + 5]; ++G__43412__i;}
  G__42437 = new cljs.core.IndexedSeq(G__43412__a,0,null);
} 
return sci$impl$fns$fun_$_arity_5__delegate.call(this,G__42432,G__42433,G__42434,G__42435,G__42436,G__42437);};
sci$impl$fns$fun_$_arity_5.cljs$lang$maxFixedArity = 5;
sci$impl$fns$fun_$_arity_5.cljs$lang$applyTo = (function (arglist__43413){
var G__42432 = cljs.core.first(arglist__43413);
arglist__43413 = cljs.core.next(arglist__43413);
var G__42433 = cljs.core.first(arglist__43413);
arglist__43413 = cljs.core.next(arglist__43413);
var G__42434 = cljs.core.first(arglist__43413);
arglist__43413 = cljs.core.next(arglist__43413);
var G__42435 = cljs.core.first(arglist__43413);
arglist__43413 = cljs.core.next(arglist__43413);
var G__42436 = cljs.core.first(arglist__43413);
var G__42437 = cljs.core.rest(arglist__43413);
return sci$impl$fns$fun_$_arity_5__delegate(G__42432,G__42433,G__42434,G__42435,G__42436,G__42437);
});
sci$impl$fns$fun_$_arity_5.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_5__delegate;
return sci$impl$fns$fun_$_arity_5;
})()
;

break;
case (6):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_6__delegate = function (G__42443,G__42444,G__42445,G__42446,G__42447,G__42448,G__42449){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42443);

(invoc_array[(1)] = G__42444);

(invoc_array[(2)] = G__42445);

(invoc_array[(3)] = G__42446);

(invoc_array[(4)] = G__42447);

(invoc_array[(5)] = G__42448);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42449);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_6 = function (G__42443,G__42444,G__42445,G__42446,G__42447,G__42448,var_args){
var G__42449 = null;
if (arguments.length > 6) {
var G__43415__i = 0, G__43415__a = new Array(arguments.length -  6);
while (G__43415__i < G__43415__a.length) {G__43415__a[G__43415__i] = arguments[G__43415__i + 6]; ++G__43415__i;}
  G__42449 = new cljs.core.IndexedSeq(G__43415__a,0,null);
} 
return sci$impl$fns$fun_$_arity_6__delegate.call(this,G__42443,G__42444,G__42445,G__42446,G__42447,G__42448,G__42449);};
sci$impl$fns$fun_$_arity_6.cljs$lang$maxFixedArity = 6;
sci$impl$fns$fun_$_arity_6.cljs$lang$applyTo = (function (arglist__43416){
var G__42443 = cljs.core.first(arglist__43416);
arglist__43416 = cljs.core.next(arglist__43416);
var G__42444 = cljs.core.first(arglist__43416);
arglist__43416 = cljs.core.next(arglist__43416);
var G__42445 = cljs.core.first(arglist__43416);
arglist__43416 = cljs.core.next(arglist__43416);
var G__42446 = cljs.core.first(arglist__43416);
arglist__43416 = cljs.core.next(arglist__43416);
var G__42447 = cljs.core.first(arglist__43416);
arglist__43416 = cljs.core.next(arglist__43416);
var G__42448 = cljs.core.first(arglist__43416);
var G__42449 = cljs.core.rest(arglist__43416);
return sci$impl$fns$fun_$_arity_6__delegate(G__42443,G__42444,G__42445,G__42446,G__42447,G__42448,G__42449);
});
sci$impl$fns$fun_$_arity_6.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_6__delegate;
return sci$impl$fns$fun_$_arity_6;
})()
;

break;
case (7):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_7__delegate = function (G__42451,G__42452,G__42453,G__42454,G__42455,G__42456,G__42457,G__42458){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42451);

(invoc_array[(1)] = G__42452);

(invoc_array[(2)] = G__42453);

(invoc_array[(3)] = G__42454);

(invoc_array[(4)] = G__42455);

(invoc_array[(5)] = G__42456);

(invoc_array[(6)] = G__42457);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42458);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_7 = function (G__42451,G__42452,G__42453,G__42454,G__42455,G__42456,G__42457,var_args){
var G__42458 = null;
if (arguments.length > 7) {
var G__43419__i = 0, G__43419__a = new Array(arguments.length -  7);
while (G__43419__i < G__43419__a.length) {G__43419__a[G__43419__i] = arguments[G__43419__i + 7]; ++G__43419__i;}
  G__42458 = new cljs.core.IndexedSeq(G__43419__a,0,null);
} 
return sci$impl$fns$fun_$_arity_7__delegate.call(this,G__42451,G__42452,G__42453,G__42454,G__42455,G__42456,G__42457,G__42458);};
sci$impl$fns$fun_$_arity_7.cljs$lang$maxFixedArity = 7;
sci$impl$fns$fun_$_arity_7.cljs$lang$applyTo = (function (arglist__43420){
var G__42451 = cljs.core.first(arglist__43420);
arglist__43420 = cljs.core.next(arglist__43420);
var G__42452 = cljs.core.first(arglist__43420);
arglist__43420 = cljs.core.next(arglist__43420);
var G__42453 = cljs.core.first(arglist__43420);
arglist__43420 = cljs.core.next(arglist__43420);
var G__42454 = cljs.core.first(arglist__43420);
arglist__43420 = cljs.core.next(arglist__43420);
var G__42455 = cljs.core.first(arglist__43420);
arglist__43420 = cljs.core.next(arglist__43420);
var G__42456 = cljs.core.first(arglist__43420);
arglist__43420 = cljs.core.next(arglist__43420);
var G__42457 = cljs.core.first(arglist__43420);
var G__42458 = cljs.core.rest(arglist__43420);
return sci$impl$fns$fun_$_arity_7__delegate(G__42451,G__42452,G__42453,G__42454,G__42455,G__42456,G__42457,G__42458);
});
sci$impl$fns$fun_$_arity_7.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_7__delegate;
return sci$impl$fns$fun_$_arity_7;
})()
;

break;
case (8):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_8__delegate = function (G__42459,G__42460,G__42461,G__42462,G__42463,G__42464,G__42465,G__42466,G__42467){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42459);

(invoc_array[(1)] = G__42460);

(invoc_array[(2)] = G__42461);

(invoc_array[(3)] = G__42462);

(invoc_array[(4)] = G__42463);

(invoc_array[(5)] = G__42464);

(invoc_array[(6)] = G__42465);

(invoc_array[(7)] = G__42466);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42467);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_8 = function (G__42459,G__42460,G__42461,G__42462,G__42463,G__42464,G__42465,G__42466,var_args){
var G__42467 = null;
if (arguments.length > 8) {
var G__43427__i = 0, G__43427__a = new Array(arguments.length -  8);
while (G__43427__i < G__43427__a.length) {G__43427__a[G__43427__i] = arguments[G__43427__i + 8]; ++G__43427__i;}
  G__42467 = new cljs.core.IndexedSeq(G__43427__a,0,null);
} 
return sci$impl$fns$fun_$_arity_8__delegate.call(this,G__42459,G__42460,G__42461,G__42462,G__42463,G__42464,G__42465,G__42466,G__42467);};
sci$impl$fns$fun_$_arity_8.cljs$lang$maxFixedArity = 8;
sci$impl$fns$fun_$_arity_8.cljs$lang$applyTo = (function (arglist__43428){
var G__42459 = cljs.core.first(arglist__43428);
arglist__43428 = cljs.core.next(arglist__43428);
var G__42460 = cljs.core.first(arglist__43428);
arglist__43428 = cljs.core.next(arglist__43428);
var G__42461 = cljs.core.first(arglist__43428);
arglist__43428 = cljs.core.next(arglist__43428);
var G__42462 = cljs.core.first(arglist__43428);
arglist__43428 = cljs.core.next(arglist__43428);
var G__42463 = cljs.core.first(arglist__43428);
arglist__43428 = cljs.core.next(arglist__43428);
var G__42464 = cljs.core.first(arglist__43428);
arglist__43428 = cljs.core.next(arglist__43428);
var G__42465 = cljs.core.first(arglist__43428);
arglist__43428 = cljs.core.next(arglist__43428);
var G__42466 = cljs.core.first(arglist__43428);
var G__42467 = cljs.core.rest(arglist__43428);
return sci$impl$fns$fun_$_arity_8__delegate(G__42459,G__42460,G__42461,G__42462,G__42463,G__42464,G__42465,G__42466,G__42467);
});
sci$impl$fns$fun_$_arity_8.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_8__delegate;
return sci$impl$fns$fun_$_arity_8;
})()
;

break;
case (9):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_9__delegate = function (G__42477,G__42478,G__42479,G__42480,G__42481,G__42482,G__42483,G__42484,G__42485,G__42486){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42477);

(invoc_array[(1)] = G__42478);

(invoc_array[(2)] = G__42479);

(invoc_array[(3)] = G__42480);

(invoc_array[(4)] = G__42481);

(invoc_array[(5)] = G__42482);

(invoc_array[(6)] = G__42483);

(invoc_array[(7)] = G__42484);

(invoc_array[(8)] = G__42485);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42486);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_9 = function (G__42477,G__42478,G__42479,G__42480,G__42481,G__42482,G__42483,G__42484,G__42485,var_args){
var G__42486 = null;
if (arguments.length > 9) {
var G__43429__i = 0, G__43429__a = new Array(arguments.length -  9);
while (G__43429__i < G__43429__a.length) {G__43429__a[G__43429__i] = arguments[G__43429__i + 9]; ++G__43429__i;}
  G__42486 = new cljs.core.IndexedSeq(G__43429__a,0,null);
} 
return sci$impl$fns$fun_$_arity_9__delegate.call(this,G__42477,G__42478,G__42479,G__42480,G__42481,G__42482,G__42483,G__42484,G__42485,G__42486);};
sci$impl$fns$fun_$_arity_9.cljs$lang$maxFixedArity = 9;
sci$impl$fns$fun_$_arity_9.cljs$lang$applyTo = (function (arglist__43430){
var G__42477 = cljs.core.first(arglist__43430);
arglist__43430 = cljs.core.next(arglist__43430);
var G__42478 = cljs.core.first(arglist__43430);
arglist__43430 = cljs.core.next(arglist__43430);
var G__42479 = cljs.core.first(arglist__43430);
arglist__43430 = cljs.core.next(arglist__43430);
var G__42480 = cljs.core.first(arglist__43430);
arglist__43430 = cljs.core.next(arglist__43430);
var G__42481 = cljs.core.first(arglist__43430);
arglist__43430 = cljs.core.next(arglist__43430);
var G__42482 = cljs.core.first(arglist__43430);
arglist__43430 = cljs.core.next(arglist__43430);
var G__42483 = cljs.core.first(arglist__43430);
arglist__43430 = cljs.core.next(arglist__43430);
var G__42484 = cljs.core.first(arglist__43430);
arglist__43430 = cljs.core.next(arglist__43430);
var G__42485 = cljs.core.first(arglist__43430);
var G__42486 = cljs.core.rest(arglist__43430);
return sci$impl$fns$fun_$_arity_9__delegate(G__42477,G__42478,G__42479,G__42480,G__42481,G__42482,G__42483,G__42484,G__42485,G__42486);
});
sci$impl$fns$fun_$_arity_9.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_9__delegate;
return sci$impl$fns$fun_$_arity_9;
})()
;

break;
case (10):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_10__delegate = function (G__42487,G__42488,G__42489,G__42490,G__42491,G__42492,G__42493,G__42494,G__42495,G__42496,G__42497){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42487);

(invoc_array[(1)] = G__42488);

(invoc_array[(2)] = G__42489);

(invoc_array[(3)] = G__42490);

(invoc_array[(4)] = G__42491);

(invoc_array[(5)] = G__42492);

(invoc_array[(6)] = G__42493);

(invoc_array[(7)] = G__42494);

(invoc_array[(8)] = G__42495);

(invoc_array[(9)] = G__42496);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42497);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_10 = function (G__42487,G__42488,G__42489,G__42490,G__42491,G__42492,G__42493,G__42494,G__42495,G__42496,var_args){
var G__42497 = null;
if (arguments.length > 10) {
var G__43435__i = 0, G__43435__a = new Array(arguments.length -  10);
while (G__43435__i < G__43435__a.length) {G__43435__a[G__43435__i] = arguments[G__43435__i + 10]; ++G__43435__i;}
  G__42497 = new cljs.core.IndexedSeq(G__43435__a,0,null);
} 
return sci$impl$fns$fun_$_arity_10__delegate.call(this,G__42487,G__42488,G__42489,G__42490,G__42491,G__42492,G__42493,G__42494,G__42495,G__42496,G__42497);};
sci$impl$fns$fun_$_arity_10.cljs$lang$maxFixedArity = 10;
sci$impl$fns$fun_$_arity_10.cljs$lang$applyTo = (function (arglist__43436){
var G__42487 = cljs.core.first(arglist__43436);
arglist__43436 = cljs.core.next(arglist__43436);
var G__42488 = cljs.core.first(arglist__43436);
arglist__43436 = cljs.core.next(arglist__43436);
var G__42489 = cljs.core.first(arglist__43436);
arglist__43436 = cljs.core.next(arglist__43436);
var G__42490 = cljs.core.first(arglist__43436);
arglist__43436 = cljs.core.next(arglist__43436);
var G__42491 = cljs.core.first(arglist__43436);
arglist__43436 = cljs.core.next(arglist__43436);
var G__42492 = cljs.core.first(arglist__43436);
arglist__43436 = cljs.core.next(arglist__43436);
var G__42493 = cljs.core.first(arglist__43436);
arglist__43436 = cljs.core.next(arglist__43436);
var G__42494 = cljs.core.first(arglist__43436);
arglist__43436 = cljs.core.next(arglist__43436);
var G__42495 = cljs.core.first(arglist__43436);
arglist__43436 = cljs.core.next(arglist__43436);
var G__42496 = cljs.core.first(arglist__43436);
var G__42497 = cljs.core.rest(arglist__43436);
return sci$impl$fns$fun_$_arity_10__delegate(G__42487,G__42488,G__42489,G__42490,G__42491,G__42492,G__42493,G__42494,G__42495,G__42496,G__42497);
});
sci$impl$fns$fun_$_arity_10.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_10__delegate;
return sci$impl$fns$fun_$_arity_10;
})()
;

break;
case (11):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_11__delegate = function (G__42500,G__42501,G__42502,G__42503,G__42504,G__42505,G__42506,G__42507,G__42508,G__42509,G__42510,G__42511){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42500);

(invoc_array[(1)] = G__42501);

(invoc_array[(2)] = G__42502);

(invoc_array[(3)] = G__42503);

(invoc_array[(4)] = G__42504);

(invoc_array[(5)] = G__42505);

(invoc_array[(6)] = G__42506);

(invoc_array[(7)] = G__42507);

(invoc_array[(8)] = G__42508);

(invoc_array[(9)] = G__42509);

(invoc_array[(10)] = G__42510);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42511);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_11 = function (G__42500,G__42501,G__42502,G__42503,G__42504,G__42505,G__42506,G__42507,G__42508,G__42509,G__42510,var_args){
var G__42511 = null;
if (arguments.length > 11) {
var G__43441__i = 0, G__43441__a = new Array(arguments.length -  11);
while (G__43441__i < G__43441__a.length) {G__43441__a[G__43441__i] = arguments[G__43441__i + 11]; ++G__43441__i;}
  G__42511 = new cljs.core.IndexedSeq(G__43441__a,0,null);
} 
return sci$impl$fns$fun_$_arity_11__delegate.call(this,G__42500,G__42501,G__42502,G__42503,G__42504,G__42505,G__42506,G__42507,G__42508,G__42509,G__42510,G__42511);};
sci$impl$fns$fun_$_arity_11.cljs$lang$maxFixedArity = 11;
sci$impl$fns$fun_$_arity_11.cljs$lang$applyTo = (function (arglist__43442){
var G__42500 = cljs.core.first(arglist__43442);
arglist__43442 = cljs.core.next(arglist__43442);
var G__42501 = cljs.core.first(arglist__43442);
arglist__43442 = cljs.core.next(arglist__43442);
var G__42502 = cljs.core.first(arglist__43442);
arglist__43442 = cljs.core.next(arglist__43442);
var G__42503 = cljs.core.first(arglist__43442);
arglist__43442 = cljs.core.next(arglist__43442);
var G__42504 = cljs.core.first(arglist__43442);
arglist__43442 = cljs.core.next(arglist__43442);
var G__42505 = cljs.core.first(arglist__43442);
arglist__43442 = cljs.core.next(arglist__43442);
var G__42506 = cljs.core.first(arglist__43442);
arglist__43442 = cljs.core.next(arglist__43442);
var G__42507 = cljs.core.first(arglist__43442);
arglist__43442 = cljs.core.next(arglist__43442);
var G__42508 = cljs.core.first(arglist__43442);
arglist__43442 = cljs.core.next(arglist__43442);
var G__42509 = cljs.core.first(arglist__43442);
arglist__43442 = cljs.core.next(arglist__43442);
var G__42510 = cljs.core.first(arglist__43442);
var G__42511 = cljs.core.rest(arglist__43442);
return sci$impl$fns$fun_$_arity_11__delegate(G__42500,G__42501,G__42502,G__42503,G__42504,G__42505,G__42506,G__42507,G__42508,G__42509,G__42510,G__42511);
});
sci$impl$fns$fun_$_arity_11.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_11__delegate;
return sci$impl$fns$fun_$_arity_11;
})()
;

break;
case (12):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_12__delegate = function (G__42512,G__42513,G__42514,G__42515,G__42516,G__42517,G__42518,G__42519,G__42520,G__42521,G__42522,G__42523,G__42524){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42512);

(invoc_array[(1)] = G__42513);

(invoc_array[(2)] = G__42514);

(invoc_array[(3)] = G__42515);

(invoc_array[(4)] = G__42516);

(invoc_array[(5)] = G__42517);

(invoc_array[(6)] = G__42518);

(invoc_array[(7)] = G__42519);

(invoc_array[(8)] = G__42520);

(invoc_array[(9)] = G__42521);

(invoc_array[(10)] = G__42522);

(invoc_array[(11)] = G__42523);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42524);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_12 = function (G__42512,G__42513,G__42514,G__42515,G__42516,G__42517,G__42518,G__42519,G__42520,G__42521,G__42522,G__42523,var_args){
var G__42524 = null;
if (arguments.length > 12) {
var G__43443__i = 0, G__43443__a = new Array(arguments.length -  12);
while (G__43443__i < G__43443__a.length) {G__43443__a[G__43443__i] = arguments[G__43443__i + 12]; ++G__43443__i;}
  G__42524 = new cljs.core.IndexedSeq(G__43443__a,0,null);
} 
return sci$impl$fns$fun_$_arity_12__delegate.call(this,G__42512,G__42513,G__42514,G__42515,G__42516,G__42517,G__42518,G__42519,G__42520,G__42521,G__42522,G__42523,G__42524);};
sci$impl$fns$fun_$_arity_12.cljs$lang$maxFixedArity = 12;
sci$impl$fns$fun_$_arity_12.cljs$lang$applyTo = (function (arglist__43453){
var G__42512 = cljs.core.first(arglist__43453);
arglist__43453 = cljs.core.next(arglist__43453);
var G__42513 = cljs.core.first(arglist__43453);
arglist__43453 = cljs.core.next(arglist__43453);
var G__42514 = cljs.core.first(arglist__43453);
arglist__43453 = cljs.core.next(arglist__43453);
var G__42515 = cljs.core.first(arglist__43453);
arglist__43453 = cljs.core.next(arglist__43453);
var G__42516 = cljs.core.first(arglist__43453);
arglist__43453 = cljs.core.next(arglist__43453);
var G__42517 = cljs.core.first(arglist__43453);
arglist__43453 = cljs.core.next(arglist__43453);
var G__42518 = cljs.core.first(arglist__43453);
arglist__43453 = cljs.core.next(arglist__43453);
var G__42519 = cljs.core.first(arglist__43453);
arglist__43453 = cljs.core.next(arglist__43453);
var G__42520 = cljs.core.first(arglist__43453);
arglist__43453 = cljs.core.next(arglist__43453);
var G__42521 = cljs.core.first(arglist__43453);
arglist__43453 = cljs.core.next(arglist__43453);
var G__42522 = cljs.core.first(arglist__43453);
arglist__43453 = cljs.core.next(arglist__43453);
var G__42523 = cljs.core.first(arglist__43453);
var G__42524 = cljs.core.rest(arglist__43453);
return sci$impl$fns$fun_$_arity_12__delegate(G__42512,G__42513,G__42514,G__42515,G__42516,G__42517,G__42518,G__42519,G__42520,G__42521,G__42522,G__42523,G__42524);
});
sci$impl$fns$fun_$_arity_12.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_12__delegate;
return sci$impl$fns$fun_$_arity_12;
})()
;

break;
case (13):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_13__delegate = function (G__42527,G__42528,G__42529,G__42530,G__42531,G__42532,G__42533,G__42534,G__42535,G__42536,G__42537,G__42538,G__42539,G__42540){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42527);

(invoc_array[(1)] = G__42528);

(invoc_array[(2)] = G__42529);

(invoc_array[(3)] = G__42530);

(invoc_array[(4)] = G__42531);

(invoc_array[(5)] = G__42532);

(invoc_array[(6)] = G__42533);

(invoc_array[(7)] = G__42534);

(invoc_array[(8)] = G__42535);

(invoc_array[(9)] = G__42536);

(invoc_array[(10)] = G__42537);

(invoc_array[(11)] = G__42538);

(invoc_array[(12)] = G__42539);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42540);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_13 = function (G__42527,G__42528,G__42529,G__42530,G__42531,G__42532,G__42533,G__42534,G__42535,G__42536,G__42537,G__42538,G__42539,var_args){
var G__42540 = null;
if (arguments.length > 13) {
var G__43454__i = 0, G__43454__a = new Array(arguments.length -  13);
while (G__43454__i < G__43454__a.length) {G__43454__a[G__43454__i] = arguments[G__43454__i + 13]; ++G__43454__i;}
  G__42540 = new cljs.core.IndexedSeq(G__43454__a,0,null);
} 
return sci$impl$fns$fun_$_arity_13__delegate.call(this,G__42527,G__42528,G__42529,G__42530,G__42531,G__42532,G__42533,G__42534,G__42535,G__42536,G__42537,G__42538,G__42539,G__42540);};
sci$impl$fns$fun_$_arity_13.cljs$lang$maxFixedArity = 13;
sci$impl$fns$fun_$_arity_13.cljs$lang$applyTo = (function (arglist__43455){
var G__42527 = cljs.core.first(arglist__43455);
arglist__43455 = cljs.core.next(arglist__43455);
var G__42528 = cljs.core.first(arglist__43455);
arglist__43455 = cljs.core.next(arglist__43455);
var G__42529 = cljs.core.first(arglist__43455);
arglist__43455 = cljs.core.next(arglist__43455);
var G__42530 = cljs.core.first(arglist__43455);
arglist__43455 = cljs.core.next(arglist__43455);
var G__42531 = cljs.core.first(arglist__43455);
arglist__43455 = cljs.core.next(arglist__43455);
var G__42532 = cljs.core.first(arglist__43455);
arglist__43455 = cljs.core.next(arglist__43455);
var G__42533 = cljs.core.first(arglist__43455);
arglist__43455 = cljs.core.next(arglist__43455);
var G__42534 = cljs.core.first(arglist__43455);
arglist__43455 = cljs.core.next(arglist__43455);
var G__42535 = cljs.core.first(arglist__43455);
arglist__43455 = cljs.core.next(arglist__43455);
var G__42536 = cljs.core.first(arglist__43455);
arglist__43455 = cljs.core.next(arglist__43455);
var G__42537 = cljs.core.first(arglist__43455);
arglist__43455 = cljs.core.next(arglist__43455);
var G__42538 = cljs.core.first(arglist__43455);
arglist__43455 = cljs.core.next(arglist__43455);
var G__42539 = cljs.core.first(arglist__43455);
var G__42540 = cljs.core.rest(arglist__43455);
return sci$impl$fns$fun_$_arity_13__delegate(G__42527,G__42528,G__42529,G__42530,G__42531,G__42532,G__42533,G__42534,G__42535,G__42536,G__42537,G__42538,G__42539,G__42540);
});
sci$impl$fns$fun_$_arity_13.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_13__delegate;
return sci$impl$fns$fun_$_arity_13;
})()
;

break;
case (14):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_14__delegate = function (G__42541,G__42542,G__42543,G__42544,G__42545,G__42546,G__42547,G__42548,G__42549,G__42550,G__42551,G__42552,G__42553,G__42554,G__42555){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42541);

(invoc_array[(1)] = G__42542);

(invoc_array[(2)] = G__42543);

(invoc_array[(3)] = G__42544);

(invoc_array[(4)] = G__42545);

(invoc_array[(5)] = G__42546);

(invoc_array[(6)] = G__42547);

(invoc_array[(7)] = G__42548);

(invoc_array[(8)] = G__42549);

(invoc_array[(9)] = G__42550);

(invoc_array[(10)] = G__42551);

(invoc_array[(11)] = G__42552);

(invoc_array[(12)] = G__42553);

(invoc_array[(13)] = G__42554);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42555);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_14 = function (G__42541,G__42542,G__42543,G__42544,G__42545,G__42546,G__42547,G__42548,G__42549,G__42550,G__42551,G__42552,G__42553,G__42554,var_args){
var G__42555 = null;
if (arguments.length > 14) {
var G__43456__i = 0, G__43456__a = new Array(arguments.length -  14);
while (G__43456__i < G__43456__a.length) {G__43456__a[G__43456__i] = arguments[G__43456__i + 14]; ++G__43456__i;}
  G__42555 = new cljs.core.IndexedSeq(G__43456__a,0,null);
} 
return sci$impl$fns$fun_$_arity_14__delegate.call(this,G__42541,G__42542,G__42543,G__42544,G__42545,G__42546,G__42547,G__42548,G__42549,G__42550,G__42551,G__42552,G__42553,G__42554,G__42555);};
sci$impl$fns$fun_$_arity_14.cljs$lang$maxFixedArity = 14;
sci$impl$fns$fun_$_arity_14.cljs$lang$applyTo = (function (arglist__43457){
var G__42541 = cljs.core.first(arglist__43457);
arglist__43457 = cljs.core.next(arglist__43457);
var G__42542 = cljs.core.first(arglist__43457);
arglist__43457 = cljs.core.next(arglist__43457);
var G__42543 = cljs.core.first(arglist__43457);
arglist__43457 = cljs.core.next(arglist__43457);
var G__42544 = cljs.core.first(arglist__43457);
arglist__43457 = cljs.core.next(arglist__43457);
var G__42545 = cljs.core.first(arglist__43457);
arglist__43457 = cljs.core.next(arglist__43457);
var G__42546 = cljs.core.first(arglist__43457);
arglist__43457 = cljs.core.next(arglist__43457);
var G__42547 = cljs.core.first(arglist__43457);
arglist__43457 = cljs.core.next(arglist__43457);
var G__42548 = cljs.core.first(arglist__43457);
arglist__43457 = cljs.core.next(arglist__43457);
var G__42549 = cljs.core.first(arglist__43457);
arglist__43457 = cljs.core.next(arglist__43457);
var G__42550 = cljs.core.first(arglist__43457);
arglist__43457 = cljs.core.next(arglist__43457);
var G__42551 = cljs.core.first(arglist__43457);
arglist__43457 = cljs.core.next(arglist__43457);
var G__42552 = cljs.core.first(arglist__43457);
arglist__43457 = cljs.core.next(arglist__43457);
var G__42553 = cljs.core.first(arglist__43457);
arglist__43457 = cljs.core.next(arglist__43457);
var G__42554 = cljs.core.first(arglist__43457);
var G__42555 = cljs.core.rest(arglist__43457);
return sci$impl$fns$fun_$_arity_14__delegate(G__42541,G__42542,G__42543,G__42544,G__42545,G__42546,G__42547,G__42548,G__42549,G__42550,G__42551,G__42552,G__42553,G__42554,G__42555);
});
sci$impl$fns$fun_$_arity_14.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_14__delegate;
return sci$impl$fns$fun_$_arity_14;
})()
;

break;
case (15):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_15__delegate = function (G__42556,G__42557,G__42558,G__42559,G__42560,G__42561,G__42562,G__42563,G__42564,G__42565,G__42566,G__42567,G__42568,G__42569,G__42570,G__42571){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42556);

(invoc_array[(1)] = G__42557);

(invoc_array[(2)] = G__42558);

(invoc_array[(3)] = G__42559);

(invoc_array[(4)] = G__42560);

(invoc_array[(5)] = G__42561);

(invoc_array[(6)] = G__42562);

(invoc_array[(7)] = G__42563);

(invoc_array[(8)] = G__42564);

(invoc_array[(9)] = G__42565);

(invoc_array[(10)] = G__42566);

(invoc_array[(11)] = G__42567);

(invoc_array[(12)] = G__42568);

(invoc_array[(13)] = G__42569);

(invoc_array[(14)] = G__42570);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42571);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_15 = function (G__42556,G__42557,G__42558,G__42559,G__42560,G__42561,G__42562,G__42563,G__42564,G__42565,G__42566,G__42567,G__42568,G__42569,G__42570,var_args){
var G__42571 = null;
if (arguments.length > 15) {
var G__43458__i = 0, G__43458__a = new Array(arguments.length -  15);
while (G__43458__i < G__43458__a.length) {G__43458__a[G__43458__i] = arguments[G__43458__i + 15]; ++G__43458__i;}
  G__42571 = new cljs.core.IndexedSeq(G__43458__a,0,null);
} 
return sci$impl$fns$fun_$_arity_15__delegate.call(this,G__42556,G__42557,G__42558,G__42559,G__42560,G__42561,G__42562,G__42563,G__42564,G__42565,G__42566,G__42567,G__42568,G__42569,G__42570,G__42571);};
sci$impl$fns$fun_$_arity_15.cljs$lang$maxFixedArity = 15;
sci$impl$fns$fun_$_arity_15.cljs$lang$applyTo = (function (arglist__43459){
var G__42556 = cljs.core.first(arglist__43459);
arglist__43459 = cljs.core.next(arglist__43459);
var G__42557 = cljs.core.first(arglist__43459);
arglist__43459 = cljs.core.next(arglist__43459);
var G__42558 = cljs.core.first(arglist__43459);
arglist__43459 = cljs.core.next(arglist__43459);
var G__42559 = cljs.core.first(arglist__43459);
arglist__43459 = cljs.core.next(arglist__43459);
var G__42560 = cljs.core.first(arglist__43459);
arglist__43459 = cljs.core.next(arglist__43459);
var G__42561 = cljs.core.first(arglist__43459);
arglist__43459 = cljs.core.next(arglist__43459);
var G__42562 = cljs.core.first(arglist__43459);
arglist__43459 = cljs.core.next(arglist__43459);
var G__42563 = cljs.core.first(arglist__43459);
arglist__43459 = cljs.core.next(arglist__43459);
var G__42564 = cljs.core.first(arglist__43459);
arglist__43459 = cljs.core.next(arglist__43459);
var G__42565 = cljs.core.first(arglist__43459);
arglist__43459 = cljs.core.next(arglist__43459);
var G__42566 = cljs.core.first(arglist__43459);
arglist__43459 = cljs.core.next(arglist__43459);
var G__42567 = cljs.core.first(arglist__43459);
arglist__43459 = cljs.core.next(arglist__43459);
var G__42568 = cljs.core.first(arglist__43459);
arglist__43459 = cljs.core.next(arglist__43459);
var G__42569 = cljs.core.first(arglist__43459);
arglist__43459 = cljs.core.next(arglist__43459);
var G__42570 = cljs.core.first(arglist__43459);
var G__42571 = cljs.core.rest(arglist__43459);
return sci$impl$fns$fun_$_arity_15__delegate(G__42556,G__42557,G__42558,G__42559,G__42560,G__42561,G__42562,G__42563,G__42564,G__42565,G__42566,G__42567,G__42568,G__42569,G__42570,G__42571);
});
sci$impl$fns$fun_$_arity_15.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_15__delegate;
return sci$impl$fns$fun_$_arity_15;
})()
;

break;
case (16):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_16__delegate = function (G__42574,G__42575,G__42576,G__42577,G__42578,G__42579,G__42580,G__42581,G__42582,G__42583,G__42584,G__42585,G__42586,G__42587,G__42588,G__42589,G__42590){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42574);

(invoc_array[(1)] = G__42575);

(invoc_array[(2)] = G__42576);

(invoc_array[(3)] = G__42577);

(invoc_array[(4)] = G__42578);

(invoc_array[(5)] = G__42579);

(invoc_array[(6)] = G__42580);

(invoc_array[(7)] = G__42581);

(invoc_array[(8)] = G__42582);

(invoc_array[(9)] = G__42583);

(invoc_array[(10)] = G__42584);

(invoc_array[(11)] = G__42585);

(invoc_array[(12)] = G__42586);

(invoc_array[(13)] = G__42587);

(invoc_array[(14)] = G__42588);

(invoc_array[(15)] = G__42589);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42590);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_16 = function (G__42574,G__42575,G__42576,G__42577,G__42578,G__42579,G__42580,G__42581,G__42582,G__42583,G__42584,G__42585,G__42586,G__42587,G__42588,G__42589,var_args){
var G__42590 = null;
if (arguments.length > 16) {
var G__43461__i = 0, G__43461__a = new Array(arguments.length -  16);
while (G__43461__i < G__43461__a.length) {G__43461__a[G__43461__i] = arguments[G__43461__i + 16]; ++G__43461__i;}
  G__42590 = new cljs.core.IndexedSeq(G__43461__a,0,null);
} 
return sci$impl$fns$fun_$_arity_16__delegate.call(this,G__42574,G__42575,G__42576,G__42577,G__42578,G__42579,G__42580,G__42581,G__42582,G__42583,G__42584,G__42585,G__42586,G__42587,G__42588,G__42589,G__42590);};
sci$impl$fns$fun_$_arity_16.cljs$lang$maxFixedArity = 16;
sci$impl$fns$fun_$_arity_16.cljs$lang$applyTo = (function (arglist__43462){
var G__42574 = cljs.core.first(arglist__43462);
arglist__43462 = cljs.core.next(arglist__43462);
var G__42575 = cljs.core.first(arglist__43462);
arglist__43462 = cljs.core.next(arglist__43462);
var G__42576 = cljs.core.first(arglist__43462);
arglist__43462 = cljs.core.next(arglist__43462);
var G__42577 = cljs.core.first(arglist__43462);
arglist__43462 = cljs.core.next(arglist__43462);
var G__42578 = cljs.core.first(arglist__43462);
arglist__43462 = cljs.core.next(arglist__43462);
var G__42579 = cljs.core.first(arglist__43462);
arglist__43462 = cljs.core.next(arglist__43462);
var G__42580 = cljs.core.first(arglist__43462);
arglist__43462 = cljs.core.next(arglist__43462);
var G__42581 = cljs.core.first(arglist__43462);
arglist__43462 = cljs.core.next(arglist__43462);
var G__42582 = cljs.core.first(arglist__43462);
arglist__43462 = cljs.core.next(arglist__43462);
var G__42583 = cljs.core.first(arglist__43462);
arglist__43462 = cljs.core.next(arglist__43462);
var G__42584 = cljs.core.first(arglist__43462);
arglist__43462 = cljs.core.next(arglist__43462);
var G__42585 = cljs.core.first(arglist__43462);
arglist__43462 = cljs.core.next(arglist__43462);
var G__42586 = cljs.core.first(arglist__43462);
arglist__43462 = cljs.core.next(arglist__43462);
var G__42587 = cljs.core.first(arglist__43462);
arglist__43462 = cljs.core.next(arglist__43462);
var G__42588 = cljs.core.first(arglist__43462);
arglist__43462 = cljs.core.next(arglist__43462);
var G__42589 = cljs.core.first(arglist__43462);
var G__42590 = cljs.core.rest(arglist__43462);
return sci$impl$fns$fun_$_arity_16__delegate(G__42574,G__42575,G__42576,G__42577,G__42578,G__42579,G__42580,G__42581,G__42582,G__42583,G__42584,G__42585,G__42586,G__42587,G__42588,G__42589,G__42590);
});
sci$impl$fns$fun_$_arity_16.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_16__delegate;
return sci$impl$fns$fun_$_arity_16;
})()
;

break;
case (17):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_17__delegate = function (G__42591,G__42592,G__42593,G__42594,G__42595,G__42596,G__42597,G__42598,G__42599,G__42600,G__42601,G__42602,G__42603,G__42604,G__42605,G__42606,G__42607,G__42608){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42591);

(invoc_array[(1)] = G__42592);

(invoc_array[(2)] = G__42593);

(invoc_array[(3)] = G__42594);

(invoc_array[(4)] = G__42595);

(invoc_array[(5)] = G__42596);

(invoc_array[(6)] = G__42597);

(invoc_array[(7)] = G__42598);

(invoc_array[(8)] = G__42599);

(invoc_array[(9)] = G__42600);

(invoc_array[(10)] = G__42601);

(invoc_array[(11)] = G__42602);

(invoc_array[(12)] = G__42603);

(invoc_array[(13)] = G__42604);

(invoc_array[(14)] = G__42605);

(invoc_array[(15)] = G__42606);

(invoc_array[(16)] = G__42607);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42608);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_17 = function (G__42591,G__42592,G__42593,G__42594,G__42595,G__42596,G__42597,G__42598,G__42599,G__42600,G__42601,G__42602,G__42603,G__42604,G__42605,G__42606,G__42607,var_args){
var G__42608 = null;
if (arguments.length > 17) {
var G__43465__i = 0, G__43465__a = new Array(arguments.length -  17);
while (G__43465__i < G__43465__a.length) {G__43465__a[G__43465__i] = arguments[G__43465__i + 17]; ++G__43465__i;}
  G__42608 = new cljs.core.IndexedSeq(G__43465__a,0,null);
} 
return sci$impl$fns$fun_$_arity_17__delegate.call(this,G__42591,G__42592,G__42593,G__42594,G__42595,G__42596,G__42597,G__42598,G__42599,G__42600,G__42601,G__42602,G__42603,G__42604,G__42605,G__42606,G__42607,G__42608);};
sci$impl$fns$fun_$_arity_17.cljs$lang$maxFixedArity = 17;
sci$impl$fns$fun_$_arity_17.cljs$lang$applyTo = (function (arglist__43466){
var G__42591 = cljs.core.first(arglist__43466);
arglist__43466 = cljs.core.next(arglist__43466);
var G__42592 = cljs.core.first(arglist__43466);
arglist__43466 = cljs.core.next(arglist__43466);
var G__42593 = cljs.core.first(arglist__43466);
arglist__43466 = cljs.core.next(arglist__43466);
var G__42594 = cljs.core.first(arglist__43466);
arglist__43466 = cljs.core.next(arglist__43466);
var G__42595 = cljs.core.first(arglist__43466);
arglist__43466 = cljs.core.next(arglist__43466);
var G__42596 = cljs.core.first(arglist__43466);
arglist__43466 = cljs.core.next(arglist__43466);
var G__42597 = cljs.core.first(arglist__43466);
arglist__43466 = cljs.core.next(arglist__43466);
var G__42598 = cljs.core.first(arglist__43466);
arglist__43466 = cljs.core.next(arglist__43466);
var G__42599 = cljs.core.first(arglist__43466);
arglist__43466 = cljs.core.next(arglist__43466);
var G__42600 = cljs.core.first(arglist__43466);
arglist__43466 = cljs.core.next(arglist__43466);
var G__42601 = cljs.core.first(arglist__43466);
arglist__43466 = cljs.core.next(arglist__43466);
var G__42602 = cljs.core.first(arglist__43466);
arglist__43466 = cljs.core.next(arglist__43466);
var G__42603 = cljs.core.first(arglist__43466);
arglist__43466 = cljs.core.next(arglist__43466);
var G__42604 = cljs.core.first(arglist__43466);
arglist__43466 = cljs.core.next(arglist__43466);
var G__42605 = cljs.core.first(arglist__43466);
arglist__43466 = cljs.core.next(arglist__43466);
var G__42606 = cljs.core.first(arglist__43466);
arglist__43466 = cljs.core.next(arglist__43466);
var G__42607 = cljs.core.first(arglist__43466);
var G__42608 = cljs.core.rest(arglist__43466);
return sci$impl$fns$fun_$_arity_17__delegate(G__42591,G__42592,G__42593,G__42594,G__42595,G__42596,G__42597,G__42598,G__42599,G__42600,G__42601,G__42602,G__42603,G__42604,G__42605,G__42606,G__42607,G__42608);
});
sci$impl$fns$fun_$_arity_17.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_17__delegate;
return sci$impl$fns$fun_$_arity_17;
})()
;

break;
case (18):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_18__delegate = function (G__42609,G__42610,G__42611,G__42612,G__42613,G__42614,G__42615,G__42616,G__42617,G__42618,G__42619,G__42620,G__42621,G__42622,G__42623,G__42624,G__42625,G__42626,G__42627){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42609);

(invoc_array[(1)] = G__42610);

(invoc_array[(2)] = G__42611);

(invoc_array[(3)] = G__42612);

(invoc_array[(4)] = G__42613);

(invoc_array[(5)] = G__42614);

(invoc_array[(6)] = G__42615);

(invoc_array[(7)] = G__42616);

(invoc_array[(8)] = G__42617);

(invoc_array[(9)] = G__42618);

(invoc_array[(10)] = G__42619);

(invoc_array[(11)] = G__42620);

(invoc_array[(12)] = G__42621);

(invoc_array[(13)] = G__42622);

(invoc_array[(14)] = G__42623);

(invoc_array[(15)] = G__42624);

(invoc_array[(16)] = G__42625);

(invoc_array[(17)] = G__42626);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42627);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_18 = function (G__42609,G__42610,G__42611,G__42612,G__42613,G__42614,G__42615,G__42616,G__42617,G__42618,G__42619,G__42620,G__42621,G__42622,G__42623,G__42624,G__42625,G__42626,var_args){
var G__42627 = null;
if (arguments.length > 18) {
var G__43470__i = 0, G__43470__a = new Array(arguments.length -  18);
while (G__43470__i < G__43470__a.length) {G__43470__a[G__43470__i] = arguments[G__43470__i + 18]; ++G__43470__i;}
  G__42627 = new cljs.core.IndexedSeq(G__43470__a,0,null);
} 
return sci$impl$fns$fun_$_arity_18__delegate.call(this,G__42609,G__42610,G__42611,G__42612,G__42613,G__42614,G__42615,G__42616,G__42617,G__42618,G__42619,G__42620,G__42621,G__42622,G__42623,G__42624,G__42625,G__42626,G__42627);};
sci$impl$fns$fun_$_arity_18.cljs$lang$maxFixedArity = 18;
sci$impl$fns$fun_$_arity_18.cljs$lang$applyTo = (function (arglist__43471){
var G__42609 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42610 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42611 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42612 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42613 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42614 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42615 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42616 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42617 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42618 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42619 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42620 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42621 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42622 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42623 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42624 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42625 = cljs.core.first(arglist__43471);
arglist__43471 = cljs.core.next(arglist__43471);
var G__42626 = cljs.core.first(arglist__43471);
var G__42627 = cljs.core.rest(arglist__43471);
return sci$impl$fns$fun_$_arity_18__delegate(G__42609,G__42610,G__42611,G__42612,G__42613,G__42614,G__42615,G__42616,G__42617,G__42618,G__42619,G__42620,G__42621,G__42622,G__42623,G__42624,G__42625,G__42626,G__42627);
});
sci$impl$fns$fun_$_arity_18.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_18__delegate;
return sci$impl$fns$fun_$_arity_18;
})()
;

break;
case (19):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_19__delegate = function (G__42630,G__42631,G__42632,G__42633,G__42634,G__42635,G__42636,G__42637,G__42638,G__42639,G__42640,G__42641,G__42642,G__42643,G__42644,G__42645,G__42646,G__42647,G__42648,G__42649){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42630);

(invoc_array[(1)] = G__42631);

(invoc_array[(2)] = G__42632);

(invoc_array[(3)] = G__42633);

(invoc_array[(4)] = G__42634);

(invoc_array[(5)] = G__42635);

(invoc_array[(6)] = G__42636);

(invoc_array[(7)] = G__42637);

(invoc_array[(8)] = G__42638);

(invoc_array[(9)] = G__42639);

(invoc_array[(10)] = G__42640);

(invoc_array[(11)] = G__42641);

(invoc_array[(12)] = G__42642);

(invoc_array[(13)] = G__42643);

(invoc_array[(14)] = G__42644);

(invoc_array[(15)] = G__42645);

(invoc_array[(16)] = G__42646);

(invoc_array[(17)] = G__42647);

(invoc_array[(18)] = G__42648);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42649);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_19 = function (G__42630,G__42631,G__42632,G__42633,G__42634,G__42635,G__42636,G__42637,G__42638,G__42639,G__42640,G__42641,G__42642,G__42643,G__42644,G__42645,G__42646,G__42647,G__42648,var_args){
var G__42649 = null;
if (arguments.length > 19) {
var G__43473__i = 0, G__43473__a = new Array(arguments.length -  19);
while (G__43473__i < G__43473__a.length) {G__43473__a[G__43473__i] = arguments[G__43473__i + 19]; ++G__43473__i;}
  G__42649 = new cljs.core.IndexedSeq(G__43473__a,0,null);
} 
return sci$impl$fns$fun_$_arity_19__delegate.call(this,G__42630,G__42631,G__42632,G__42633,G__42634,G__42635,G__42636,G__42637,G__42638,G__42639,G__42640,G__42641,G__42642,G__42643,G__42644,G__42645,G__42646,G__42647,G__42648,G__42649);};
sci$impl$fns$fun_$_arity_19.cljs$lang$maxFixedArity = 19;
sci$impl$fns$fun_$_arity_19.cljs$lang$applyTo = (function (arglist__43474){
var G__42630 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42631 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42632 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42633 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42634 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42635 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42636 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42637 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42638 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42639 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42640 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42641 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42642 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42643 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42644 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42645 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42646 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42647 = cljs.core.first(arglist__43474);
arglist__43474 = cljs.core.next(arglist__43474);
var G__42648 = cljs.core.first(arglist__43474);
var G__42649 = cljs.core.rest(arglist__43474);
return sci$impl$fns$fun_$_arity_19__delegate(G__42630,G__42631,G__42632,G__42633,G__42634,G__42635,G__42636,G__42637,G__42638,G__42639,G__42640,G__42641,G__42642,G__42643,G__42644,G__42645,G__42646,G__42647,G__42648,G__42649);
});
sci$impl$fns$fun_$_arity_19.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_19__delegate;
return sci$impl$fns$fun_$_arity_19;
})()
;

break;
case (20):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_20__delegate = function (G__42661,G__42662,G__42663,G__42664,G__42665,G__42666,G__42667,G__42668,G__42669,G__42670,G__42671,G__42672,G__42673,G__42674,G__42675,G__42676,G__42677,G__42678,G__42679,G__42680,G__42681){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42661);

(invoc_array[(1)] = G__42662);

(invoc_array[(2)] = G__42663);

(invoc_array[(3)] = G__42664);

(invoc_array[(4)] = G__42665);

(invoc_array[(5)] = G__42666);

(invoc_array[(6)] = G__42667);

(invoc_array[(7)] = G__42668);

(invoc_array[(8)] = G__42669);

(invoc_array[(9)] = G__42670);

(invoc_array[(10)] = G__42671);

(invoc_array[(11)] = G__42672);

(invoc_array[(12)] = G__42673);

(invoc_array[(13)] = G__42674);

(invoc_array[(14)] = G__42675);

(invoc_array[(15)] = G__42676);

(invoc_array[(16)] = G__42677);

(invoc_array[(17)] = G__42678);

(invoc_array[(18)] = G__42679);

(invoc_array[(19)] = G__42680);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42681);

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_20 = function (G__42661,G__42662,G__42663,G__42664,G__42665,G__42666,G__42667,G__42668,G__42669,G__42670,G__42671,G__42672,G__42673,G__42674,G__42675,G__42676,G__42677,G__42678,G__42679,G__42680,var_args){
var G__42681 = null;
if (arguments.length > 20) {
var G__43476__i = 0, G__43476__a = new Array(arguments.length -  20);
while (G__43476__i < G__43476__a.length) {G__43476__a[G__43476__i] = arguments[G__43476__i + 20]; ++G__43476__i;}
  G__42681 = new cljs.core.IndexedSeq(G__43476__a,0,null);
} 
return sci$impl$fns$fun_$_arity_20__delegate.call(this,G__42661,G__42662,G__42663,G__42664,G__42665,G__42666,G__42667,G__42668,G__42669,G__42670,G__42671,G__42672,G__42673,G__42674,G__42675,G__42676,G__42677,G__42678,G__42679,G__42680,G__42681);};
sci$impl$fns$fun_$_arity_20.cljs$lang$maxFixedArity = 20;
sci$impl$fns$fun_$_arity_20.cljs$lang$applyTo = (function (arglist__43477){
var G__42661 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42662 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42663 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42664 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42665 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42666 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42667 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42668 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42669 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42670 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42671 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42672 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42673 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42674 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42675 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42676 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42677 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42678 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42679 = cljs.core.first(arglist__43477);
arglist__43477 = cljs.core.next(arglist__43477);
var G__42680 = cljs.core.first(arglist__43477);
var G__42681 = cljs.core.rest(arglist__43477);
return sci$impl$fns$fun_$_arity_20__delegate(G__42661,G__42662,G__42663,G__42664,G__42665,G__42666,G__42667,G__42668,G__42669,G__42670,G__42671,G__42672,G__42673,G__42674,G__42675,G__42676,G__42677,G__42678,G__42679,G__42680,G__42681);
});
sci$impl$fns$fun_$_arity_20.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_20__delegate;
return sci$impl$fns$fun_$_arity_20;
})()
;

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__42414))));

}
})():(function (){var G__42693 = fixed_arity;
switch (G__42693) {
case (0):
var recur__41403__auto__ = sci.impl.utils.recur;
var interrupt_fn__41404__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_0(){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41404__auto__ == null)){
} else {
(interrupt_fn__41404__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41404__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41404__auto__.call(null));
}

var ret__41405__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41403__auto__ === ret__41405__auto__)){
continue;
} else {
return ret__41405__auto__;
}
break;
}
});

break;
case (1):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_1(G__42695){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42695);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (2):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_2(G__42702,G__42703){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42702);

(invoc_array[(1)] = G__42703);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (3):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_3(G__42723,G__42724,G__42725){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42723);

(invoc_array[(1)] = G__42724);

(invoc_array[(2)] = G__42725);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (4):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_4(G__42732,G__42733,G__42734,G__42735){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42732);

(invoc_array[(1)] = G__42733);

(invoc_array[(2)] = G__42734);

(invoc_array[(3)] = G__42735);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (5):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_5(G__42742,G__42743,G__42744,G__42745,G__42746){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42742);

(invoc_array[(1)] = G__42743);

(invoc_array[(2)] = G__42744);

(invoc_array[(3)] = G__42745);

(invoc_array[(4)] = G__42746);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (6):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_6(G__42762,G__42763,G__42764,G__42765,G__42766,G__42767){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42762);

(invoc_array[(1)] = G__42763);

(invoc_array[(2)] = G__42764);

(invoc_array[(3)] = G__42765);

(invoc_array[(4)] = G__42766);

(invoc_array[(5)] = G__42767);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (7):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_7(G__42769,G__42770,G__42771,G__42772,G__42773,G__42774,G__42775){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42769);

(invoc_array[(1)] = G__42770);

(invoc_array[(2)] = G__42771);

(invoc_array[(3)] = G__42772);

(invoc_array[(4)] = G__42773);

(invoc_array[(5)] = G__42774);

(invoc_array[(6)] = G__42775);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (8):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_8(G__42780,G__42783,G__42784,G__42785,G__42786,G__42787,G__42788,G__42789){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42780);

(invoc_array[(1)] = G__42783);

(invoc_array[(2)] = G__42784);

(invoc_array[(3)] = G__42785);

(invoc_array[(4)] = G__42786);

(invoc_array[(5)] = G__42787);

(invoc_array[(6)] = G__42788);

(invoc_array[(7)] = G__42789);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (9):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_9(G__42816,G__42817,G__42818,G__42819,G__42820,G__42821,G__42822,G__42823,G__42824){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42816);

(invoc_array[(1)] = G__42817);

(invoc_array[(2)] = G__42818);

(invoc_array[(3)] = G__42819);

(invoc_array[(4)] = G__42820);

(invoc_array[(5)] = G__42821);

(invoc_array[(6)] = G__42822);

(invoc_array[(7)] = G__42823);

(invoc_array[(8)] = G__42824);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (10):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_10(G__42830,G__42831,G__42832,G__42833,G__42834,G__42835,G__42836,G__42837,G__42838,G__42839){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42830);

(invoc_array[(1)] = G__42831);

(invoc_array[(2)] = G__42832);

(invoc_array[(3)] = G__42833);

(invoc_array[(4)] = G__42834);

(invoc_array[(5)] = G__42835);

(invoc_array[(6)] = G__42836);

(invoc_array[(7)] = G__42837);

(invoc_array[(8)] = G__42838);

(invoc_array[(9)] = G__42839);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (11):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_11(G__42868,G__42869,G__42870,G__42871,G__42872,G__42873,G__42874,G__42875,G__42876,G__42877,G__42878){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42868);

(invoc_array[(1)] = G__42869);

(invoc_array[(2)] = G__42870);

(invoc_array[(3)] = G__42871);

(invoc_array[(4)] = G__42872);

(invoc_array[(5)] = G__42873);

(invoc_array[(6)] = G__42874);

(invoc_array[(7)] = G__42875);

(invoc_array[(8)] = G__42876);

(invoc_array[(9)] = G__42877);

(invoc_array[(10)] = G__42878);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (12):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_12(G__42882,G__42883,G__42884,G__42885,G__42886,G__42887,G__42888,G__42889,G__42890,G__42891,G__42892,G__42893){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42882);

(invoc_array[(1)] = G__42883);

(invoc_array[(2)] = G__42884);

(invoc_array[(3)] = G__42885);

(invoc_array[(4)] = G__42886);

(invoc_array[(5)] = G__42887);

(invoc_array[(6)] = G__42888);

(invoc_array[(7)] = G__42889);

(invoc_array[(8)] = G__42890);

(invoc_array[(9)] = G__42891);

(invoc_array[(10)] = G__42892);

(invoc_array[(11)] = G__42893);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (13):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_13(G__42896,G__42897,G__42898,G__42899,G__42900,G__42901,G__42902,G__42903,G__42904,G__42905,G__42906,G__42907,G__42908){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42896);

(invoc_array[(1)] = G__42897);

(invoc_array[(2)] = G__42898);

(invoc_array[(3)] = G__42899);

(invoc_array[(4)] = G__42900);

(invoc_array[(5)] = G__42901);

(invoc_array[(6)] = G__42902);

(invoc_array[(7)] = G__42903);

(invoc_array[(8)] = G__42904);

(invoc_array[(9)] = G__42905);

(invoc_array[(10)] = G__42906);

(invoc_array[(11)] = G__42907);

(invoc_array[(12)] = G__42908);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (14):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_14(G__42930,G__42931,G__42932,G__42933,G__42934,G__42935,G__42936,G__42937,G__42938,G__42939,G__42940,G__42941,G__42942,G__42943){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42930);

(invoc_array[(1)] = G__42931);

(invoc_array[(2)] = G__42932);

(invoc_array[(3)] = G__42933);

(invoc_array[(4)] = G__42934);

(invoc_array[(5)] = G__42935);

(invoc_array[(6)] = G__42936);

(invoc_array[(7)] = G__42937);

(invoc_array[(8)] = G__42938);

(invoc_array[(9)] = G__42939);

(invoc_array[(10)] = G__42940);

(invoc_array[(11)] = G__42941);

(invoc_array[(12)] = G__42942);

(invoc_array[(13)] = G__42943);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (15):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_15(G__42949,G__42950,G__42951,G__42952,G__42953,G__42954,G__42955,G__42956,G__42957,G__42958,G__42959,G__42960,G__42961,G__42962,G__42963){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42949);

(invoc_array[(1)] = G__42950);

(invoc_array[(2)] = G__42951);

(invoc_array[(3)] = G__42952);

(invoc_array[(4)] = G__42953);

(invoc_array[(5)] = G__42954);

(invoc_array[(6)] = G__42955);

(invoc_array[(7)] = G__42956);

(invoc_array[(8)] = G__42957);

(invoc_array[(9)] = G__42958);

(invoc_array[(10)] = G__42959);

(invoc_array[(11)] = G__42960);

(invoc_array[(12)] = G__42961);

(invoc_array[(13)] = G__42962);

(invoc_array[(14)] = G__42963);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (16):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_16(G__42980,G__42981,G__42982,G__42983,G__42984,G__42985,G__42986,G__42987,G__42988,G__42989,G__42990,G__42991,G__42992,G__42993,G__42994,G__42995){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42980);

(invoc_array[(1)] = G__42981);

(invoc_array[(2)] = G__42982);

(invoc_array[(3)] = G__42983);

(invoc_array[(4)] = G__42984);

(invoc_array[(5)] = G__42985);

(invoc_array[(6)] = G__42986);

(invoc_array[(7)] = G__42987);

(invoc_array[(8)] = G__42988);

(invoc_array[(9)] = G__42989);

(invoc_array[(10)] = G__42990);

(invoc_array[(11)] = G__42991);

(invoc_array[(12)] = G__42992);

(invoc_array[(13)] = G__42993);

(invoc_array[(14)] = G__42994);

(invoc_array[(15)] = G__42995);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (17):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_17(G__42997,G__42998,G__42999,G__43000,G__43001,G__43002,G__43003,G__43004,G__43005,G__43006,G__43007,G__43008,G__43009,G__43010,G__43011,G__43012,G__43013){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42997);

(invoc_array[(1)] = G__42998);

(invoc_array[(2)] = G__42999);

(invoc_array[(3)] = G__43000);

(invoc_array[(4)] = G__43001);

(invoc_array[(5)] = G__43002);

(invoc_array[(6)] = G__43003);

(invoc_array[(7)] = G__43004);

(invoc_array[(8)] = G__43005);

(invoc_array[(9)] = G__43006);

(invoc_array[(10)] = G__43007);

(invoc_array[(11)] = G__43008);

(invoc_array[(12)] = G__43009);

(invoc_array[(13)] = G__43010);

(invoc_array[(14)] = G__43011);

(invoc_array[(15)] = G__43012);

(invoc_array[(16)] = G__43013);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (18):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_18(G__43031,G__43032,G__43033,G__43034,G__43035,G__43036,G__43037,G__43038,G__43039,G__43040,G__43041,G__43042,G__43043,G__43044,G__43045,G__43046,G__43047,G__43048){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__43031);

(invoc_array[(1)] = G__43032);

(invoc_array[(2)] = G__43033);

(invoc_array[(3)] = G__43034);

(invoc_array[(4)] = G__43035);

(invoc_array[(5)] = G__43036);

(invoc_array[(6)] = G__43037);

(invoc_array[(7)] = G__43038);

(invoc_array[(8)] = G__43039);

(invoc_array[(9)] = G__43040);

(invoc_array[(10)] = G__43041);

(invoc_array[(11)] = G__43042);

(invoc_array[(12)] = G__43043);

(invoc_array[(13)] = G__43044);

(invoc_array[(14)] = G__43045);

(invoc_array[(15)] = G__43046);

(invoc_array[(16)] = G__43047);

(invoc_array[(17)] = G__43048);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (19):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_19(G__43049,G__43050,G__43051,G__43052,G__43053,G__43054,G__43055,G__43056,G__43057,G__43058,G__43059,G__43060,G__43061,G__43062,G__43063,G__43064,G__43065,G__43066,G__43067){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__43049);

(invoc_array[(1)] = G__43050);

(invoc_array[(2)] = G__43051);

(invoc_array[(3)] = G__43052);

(invoc_array[(4)] = G__43053);

(invoc_array[(5)] = G__43054);

(invoc_array[(6)] = G__43055);

(invoc_array[(7)] = G__43056);

(invoc_array[(8)] = G__43057);

(invoc_array[(9)] = G__43058);

(invoc_array[(10)] = G__43059);

(invoc_array[(11)] = G__43060);

(invoc_array[(12)] = G__43061);

(invoc_array[(13)] = G__43062);

(invoc_array[(14)] = G__43063);

(invoc_array[(15)] = G__43064);

(invoc_array[(16)] = G__43065);

(invoc_array[(17)] = G__43066);

(invoc_array[(18)] = G__43067);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
case (20):
var recur__41406__auto__ = sci.impl.utils.recur;
var interrupt_fn__41407__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_20(G__43084,G__43085,G__43086,G__43087,G__43088,G__43089,G__43090,G__43091,G__43092,G__43093,G__43094,G__43095,G__43096,G__43097,G__43098,G__43099,G__43100,G__43101,G__43102,G__43103){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__43084);

(invoc_array[(1)] = G__43085);

(invoc_array[(2)] = G__43086);

(invoc_array[(3)] = G__43087);

(invoc_array[(4)] = G__43088);

(invoc_array[(5)] = G__43089);

(invoc_array[(6)] = G__43090);

(invoc_array[(7)] = G__43091);

(invoc_array[(8)] = G__43092);

(invoc_array[(9)] = G__43093);

(invoc_array[(10)] = G__43094);

(invoc_array[(11)] = G__43095);

(invoc_array[(12)] = G__43096);

(invoc_array[(13)] = G__43097);

(invoc_array[(14)] = G__43098);

(invoc_array[(15)] = G__43099);

(invoc_array[(16)] = G__43100);

(invoc_array[(17)] = G__43101);

(invoc_array[(18)] = G__43102);

(invoc_array[(19)] = G__43103);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41407__auto__ == null)){
} else {
(interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41407__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41407__auto__.call(null));
}

var ret__41408__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41406__auto__ === ret__41408__auto__)){
continue;
} else {
return ret__41408__auto__;
}
break;
}
});

break;
default:
var recur_SHARP_ = sci.impl.utils.recur;
var interrupt_fn_SHARP_ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_many__delegate = function (args){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

var args_43512__$1 = args;
var i_43513 = (0);
while(true){
if((i_43513 < fixed_arity)){
(invoc_array[i_43513] = cljs.core.first(args_43512__$1));

var G__43514 = cljs.core.next(args_43512__$1);
var G__43515 = (i_43513 + (1));
args_43512__$1 = G__43514;
i_43513 = G__43515;
continue;
} else {
}
break;
}

while(true){
if((interrupt_fn_SHARP_ == null)){
} else {
(interrupt_fn_SHARP_.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn_SHARP_.cljs$core$IFn$_invoke$arity$0() : interrupt_fn_SHARP_.call(null));
}

var ret = sci.impl.types.eval(body,ctx,invoc_array);
if((recur_SHARP_ === ret)){
continue;
} else {
return ret;
}
break;
}
};
var sci$impl$fns$fun_$_arity_many = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__43516__i = 0, G__43516__a = new Array(arguments.length -  0);
while (G__43516__i < G__43516__a.length) {G__43516__a[G__43516__i] = arguments[G__43516__i + 0]; ++G__43516__i;}
  args = new cljs.core.IndexedSeq(G__43516__a,0,null);
} 
return sci$impl$fns$fun_$_arity_many__delegate.call(this,args);};
sci$impl$fns$fun_$_arity_many.cljs$lang$maxFixedArity = 0;
sci$impl$fns$fun_$_arity_many.cljs$lang$applyTo = (function (arglist__43517){
var args = cljs.core.seq(arglist__43517);
return sci$impl$fns$fun_$_arity_many__delegate(args);
});
sci$impl$fns$fun_$_arity_many.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_many__delegate;
return sci$impl$fns$fun_$_arity_many;
})()
;

}
})());
return f;
});
/**
 * Returns the fn for a multi-arity fn*. fixed-fns is an array of the fixed
 *   arity fns indexed by arg count, with nil for an arity that does not exist.
 *   variadic-fn takes every arg count from variadic-min up.
 */
sci.impl.fns.multi_arity_dispatch = (function sci$impl$fns$multi_arity_dispatch(fixed_fns,variadic_fn,variadic_min,fn_name,macro_QMARK_){
var fixed_cnt = fixed_fns.length;
var find_fn = (function (arg_count){
var f = (((arg_count < fixed_cnt))?(fixed_fns[arg_count]):null);
if((f == null)){
if((((!((variadic_fn == null)))) && ((arg_count >= variadic_min)))){
return variadic_fn;
} else {
return null;
}
} else {
return f;
}
});
var no_arity = (function() { 
var G__43519__delegate = function (args){
throw (new Error((function (){var arg_count = cljs.core.count(args);
var actual_count = (cljs.core.truth_(macro_QMARK_)?(arg_count - (2)):arg_count);
return (""+"Cannot call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_name)+" with "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(actual_count)+" arguments");
})()));
};
var G__43519 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__43520__i = 0, G__43520__a = new Array(arguments.length -  0);
while (G__43520__i < G__43520__a.length) {G__43520__a[G__43520__i] = arguments[G__43520__i + 0]; ++G__43520__i;}
  args = new cljs.core.IndexedSeq(G__43520__a,0,null);
} 
return G__43519__delegate.call(this,args);};
G__43519.cljs$lang$maxFixedArity = 0;
G__43519.cljs$lang$applyTo = (function (arglist__43521){
var args = cljs.core.seq(arglist__43521);
return G__43519__delegate(args);
});
G__43519.cljs$core$IFn$_invoke$arity$variadic = G__43519__delegate;
return G__43519;
})()
;
var arity_fn = (function (arg_count){
var or__5162__auto__ = find_fn(arg_count);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return no_arity;
}
});
var f0 = arity_fn((0));
var f1 = arity_fn((1));
var f2 = arity_fn((2));
var f3 = arity_fn((3));
var f4 = arity_fn((4));
return (function() {
var sci$impl$fns$multi_arity_dispatch_$_multi_arity = null;
var sci$impl$fns$multi_arity_dispatch_$_multi_arity__0 = (function (){
return (f0.cljs$core$IFn$_invoke$arity$0 ? f0.cljs$core$IFn$_invoke$arity$0() : f0.call(null));
});
var sci$impl$fns$multi_arity_dispatch_$_multi_arity__1 = (function (a){
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(a) : f1.call(null,a));
});
var sci$impl$fns$multi_arity_dispatch_$_multi_arity__2 = (function (a,b){
return (f2.cljs$core$IFn$_invoke$arity$2 ? f2.cljs$core$IFn$_invoke$arity$2(a,b) : f2.call(null,a,b));
});
var sci$impl$fns$multi_arity_dispatch_$_multi_arity__3 = (function (a,b,c){
return (f3.cljs$core$IFn$_invoke$arity$3 ? f3.cljs$core$IFn$_invoke$arity$3(a,b,c) : f3.call(null,a,b,c));
});
var sci$impl$fns$multi_arity_dispatch_$_multi_arity__4 = (function (a,b,c,d){
return (f4.cljs$core$IFn$_invoke$arity$4 ? f4.cljs$core$IFn$_invoke$arity$4(a,b,c,d) : f4.call(null,a,b,c,d));
});
var sci$impl$fns$multi_arity_dispatch_$_multi_arity__5 = (function() { 
var G__43524__delegate = function (a,b,c,d,more){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic((function (){var or__5162__auto__ = find_fn(((4) + cljs.core.count(more)));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return no_arity;
}
})(),a,b,c,d,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more], 0));
};
var G__43524 = function (a,b,c,d,var_args){
var more = null;
if (arguments.length > 4) {
var G__43525__i = 0, G__43525__a = new Array(arguments.length -  4);
while (G__43525__i < G__43525__a.length) {G__43525__a[G__43525__i] = arguments[G__43525__i + 4]; ++G__43525__i;}
  more = new cljs.core.IndexedSeq(G__43525__a,0,null);
} 
return G__43524__delegate.call(this,a,b,c,d,more);};
G__43524.cljs$lang$maxFixedArity = 4;
G__43524.cljs$lang$applyTo = (function (arglist__43526){
var a = cljs.core.first(arglist__43526);
arglist__43526 = cljs.core.next(arglist__43526);
var b = cljs.core.first(arglist__43526);
arglist__43526 = cljs.core.next(arglist__43526);
var c = cljs.core.first(arglist__43526);
arglist__43526 = cljs.core.next(arglist__43526);
var d = cljs.core.first(arglist__43526);
var more = cljs.core.rest(arglist__43526);
return G__43524__delegate(a,b,c,d,more);
});
G__43524.cljs$core$IFn$_invoke$arity$variadic = G__43524__delegate;
return G__43524;
})()
;
sci$impl$fns$multi_arity_dispatch_$_multi_arity = function(a,b,c,d,var_args){
var more = var_args;
switch(arguments.length){
case 0:
return sci$impl$fns$multi_arity_dispatch_$_multi_arity__0.call(this);
case 1:
return sci$impl$fns$multi_arity_dispatch_$_multi_arity__1.call(this,a);
case 2:
return sci$impl$fns$multi_arity_dispatch_$_multi_arity__2.call(this,a,b);
case 3:
return sci$impl$fns$multi_arity_dispatch_$_multi_arity__3.call(this,a,b,c);
case 4:
return sci$impl$fns$multi_arity_dispatch_$_multi_arity__4.call(this,a,b,c,d);
default:
var G__43529 = null;
if (arguments.length > 4) {
var G__43530__i = 0, G__43530__a = new Array(arguments.length -  4);
while (G__43530__i < G__43530__a.length) {G__43530__a[G__43530__i] = arguments[G__43530__i + 4]; ++G__43530__i;}
G__43529 = new cljs.core.IndexedSeq(G__43530__a,0,null);
}
return sci$impl$fns$multi_arity_dispatch_$_multi_arity__5.cljs$core$IFn$_invoke$arity$variadic(a,b,c,d, G__43529);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
sci$impl$fns$multi_arity_dispatch_$_multi_arity.cljs$lang$maxFixedArity = 4;
sci$impl$fns$multi_arity_dispatch_$_multi_arity.cljs$lang$applyTo = sci$impl$fns$multi_arity_dispatch_$_multi_arity__5.cljs$lang$applyTo;
sci$impl$fns$multi_arity_dispatch_$_multi_arity.cljs$core$IFn$_invoke$arity$0 = sci$impl$fns$multi_arity_dispatch_$_multi_arity__0;
sci$impl$fns$multi_arity_dispatch_$_multi_arity.cljs$core$IFn$_invoke$arity$1 = sci$impl$fns$multi_arity_dispatch_$_multi_arity__1;
sci$impl$fns$multi_arity_dispatch_$_multi_arity.cljs$core$IFn$_invoke$arity$2 = sci$impl$fns$multi_arity_dispatch_$_multi_arity__2;
sci$impl$fns$multi_arity_dispatch_$_multi_arity.cljs$core$IFn$_invoke$arity$3 = sci$impl$fns$multi_arity_dispatch_$_multi_arity__3;
sci$impl$fns$multi_arity_dispatch_$_multi_arity.cljs$core$IFn$_invoke$arity$4 = sci$impl$fns$multi_arity_dispatch_$_multi_arity__4;
sci$impl$fns$multi_arity_dispatch_$_multi_arity.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$multi_arity_dispatch_$_multi_arity__5.cljs$core$IFn$_invoke$arity$variadic;
return sci$impl$fns$multi_arity_dispatch_$_multi_arity;
})()
});
sci.impl.fns.maybe_destructured = (function sci$impl$fns$maybe_destructured(params,body,loc){
if(cljs.core.every_QMARK_(cljs.core.symbol_QMARK_,params)){
return cljs.core.cons(params,body);
} else {
var params__$1 = params;
var new_params = cljs.core.with_meta(cljs.core.PersistentVector.EMPTY,cljs.core.meta(params__$1));
var lets = cljs.core.PersistentVector.EMPTY;
while(true){
if(cljs.core.truth_(params__$1)){
if((cljs.core.first(params__$1) instanceof cljs.core.Symbol)){
var G__43533 = cljs.core.next(params__$1);
var G__43534 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new_params,cljs.core.first(params__$1));
var G__43535 = lets;
params__$1 = G__43533;
new_params = G__43534;
lets = G__43535;
continue;
} else {
var gparam = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("p__");
var G__43536 = cljs.core.next(params__$1);
var G__43537 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new_params,gparam);
var G__43538 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(lets,cljs.core.first(params__$1)),gparam);
params__$1 = G__43536;
new_params = G__43537;
lets = G__43538;
continue;
}
} else {
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new_params,null,(1),null)),(new cljs.core.List(null,cljs.core.with_meta(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","let","cljs.core/let",-308701135,null),null,(1),null)),(new cljs.core.List(null,lets,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([body], 0)))),loc),null,(1),null)))));
}
break;
}
}
});
sci.impl.fns.fn_STAR__STAR_ = (function sci$impl$fns$fn_STAR__STAR_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43543 = arguments.length;
var i__5898__auto___43544 = (0);
while(true){
if((i__5898__auto___43544 < len__5897__auto___43543)){
args__5903__auto__.push((arguments[i__5898__auto___43544]));

var G__43545 = (i__5898__auto___43544 + (1));
i__5898__auto___43544 = G__43545;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return sci.impl.fns.fn_STAR__STAR_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(sci.impl.fns.fn_STAR__STAR_.cljs$core$IFn$_invoke$arity$variadic = (function (form,_env,sigs){
var fn_sym = cljs.core.first(form);
var fn_sym_meta = cljs.core.meta(fn_sym);
var fn_STAR__sym = (function (){var G__43210 = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"fn*","fn*",-752876845,null));
if(cljs.core.truth_(fn_sym_meta)){
return cljs.core.with_meta(G__43210,fn_sym_meta);
} else {
return G__43210;
}
})();
var name = (((cljs.core.first(sigs) instanceof cljs.core.Symbol))?cljs.core.first(sigs):null);
var sigs__$1 = (cljs.core.truth_(name)?cljs.core.next(sigs):sigs);
var sigs__$2 = ((cljs.core.vector_QMARK_(cljs.core.first(sigs__$1)))?(new cljs.core.List(null,sigs__$1,null,(1),null)):((cljs.core.seq_QMARK_(cljs.core.first(sigs__$1)))?sigs__$1:sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$2(((cljs.core.seq(sigs__$1))?(""+"Parameter declaration "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.first(sigs__$1))+" should be a vector"):"Parameter declaration missing"),form)));
var psig = (function (sig){
if((!(cljs.core.seq_QMARK_(sig)))){
throw sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$2((""+"Invalid signature "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sig)+" should be a list"),form);
} else {
}

var vec__43229 = sig;
var seq__43230 = cljs.core.seq(vec__43229);
var first__43231 = cljs.core.first(seq__43230);
var seq__43230__$1 = cljs.core.next(seq__43230);
var params = first__43231;
var body = seq__43230__$1;
var _ = (((!(cljs.core.vector_QMARK_(params))))?sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$2(((cljs.core.seq_QMARK_(cljs.core.first(sigs__$2)))?(""+"Parameter declaration "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(params)+" should be a vector"):(""+"Invalid signature "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sig)+" should be a list")),form):null);
var conds = ((((cljs.core.next(body)) && (cljs.core.map_QMARK_(cljs.core.first(body)))))?cljs.core.first(body):null);
var body__$1 = (cljs.core.truth_(conds)?cljs.core.next(body):body);
var conds__$1 = (function (){var or__5162__auto__ = conds;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.meta(params);
}
})();
var pre = new cljs.core.Keyword(null,"pre","pre",2118456869).cljs$core$IFn$_invoke$arity$1(conds__$1);
var post = new cljs.core.Keyword(null,"post","post",269697687).cljs$core$IFn$_invoke$arity$1(conds__$1);
var body__$2 = (cljs.core.truth_(post)?cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$1((new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","let","cljs.core/let",-308701135,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"%","%",-950237169,null),null,(1),null)),(new cljs.core.List(null,((((1) < cljs.core.count(body__$1)))?cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"do","do",1686842252,null),null,(1),null)),body__$1))):cljs.core.first(body__$1)),null,(1),null)))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (c){
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","assert","cljs.core/assert",1075777968,null),null,(1),null)),(new cljs.core.List(null,c,null,(1),null)))));
}),post),(new cljs.core.List(null,new cljs.core.Symbol(null,"%","%",-950237169,null),null,(1),null))], 0)))),null,(1),null))))):body__$1);
var body__$3 = (cljs.core.truth_(pre)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (c){
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","assert","cljs.core/assert",1075777968,null),null,(1),null)),(new cljs.core.List(null,c,null,(1),null)))));
}),pre),body__$2):body__$2);
return sci.impl.fns.maybe_destructured(params,body__$3,cljs.core.meta(form));
});
var new_sigs = cljs.core.map.cljs$core$IFn$_invoke$arity$2(psig,sigs__$2);
var expr = cljs.core.with_meta((cljs.core.truth_(name)?cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$3(fn_STAR__sym,name,new_sigs):cljs.core.cons(fn_STAR__sym,new_sigs)),cljs.core.meta(form));
return expr;
}));

(sci.impl.fns.fn_STAR__STAR_.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(sci.impl.fns.fn_STAR__STAR_.cljs$lang$applyTo = (function (seq43178){
var G__43179 = cljs.core.first(seq43178);
var seq43178__$1 = cljs.core.next(seq43178);
var G__43180 = cljs.core.first(seq43178__$1);
var seq43178__$2 = cljs.core.next(seq43178__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43179,G__43180,seq43178__$2);
}));

sci.impl.fns.sigs = (function sci$impl$fns$sigs(fdecl){
var asig = (function (fdecl__$1){
var arglist = cljs.core.first(fdecl__$1);
var arglist__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"&form","&form",1482799337,null),cljs.core.first(arglist)))?cljs.core.subvec.cljs$core$IFn$_invoke$arity$3(arglist,(2),cljs.core.count(arglist)):arglist);
var body = cljs.core.next(fdecl__$1);
if(cljs.core.map_QMARK_(cljs.core.first(body))){
if(cljs.core.next(body)){
return cljs.core.with_meta(arglist__$1,cljs.core.conj.cljs$core$IFn$_invoke$arity$2((cljs.core.truth_(cljs.core.meta(arglist__$1))?cljs.core.meta(arglist__$1):cljs.core.PersistentArrayMap.EMPTY),cljs.core.first(body)));
} else {
return arglist__$1;
}
} else {
return arglist__$1;
}
});
if(cljs.core.seq_QMARK_(cljs.core.first(fdecl))){
var ret = cljs.core.PersistentVector.EMPTY;
var fdecls = fdecl;
while(true){
if(cljs.core.truth_(fdecls)){
var G__43561 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,cljs.core.identity(asig(cljs.core.first(fdecls))));
var G__43562 = cljs.core.next(fdecls);
ret = G__43561;
fdecls = G__43562;
continue;
} else {
return cljs.core.seq(ret);
}
break;
}
} else {
return (new cljs.core.List(null,cljs.core.identity(asig(fdecl)),null,(1),null));
}
});
sci.impl.fns.defn_STAR_ = (function sci$impl$fns$defn_STAR_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43563 = arguments.length;
var i__5898__auto___43565 = (0);
while(true){
if((i__5898__auto___43565 < len__5897__auto___43563)){
args__5903__auto__.push((arguments[i__5898__auto___43565]));

var G__43566 = (i__5898__auto___43565 + (1));
i__5898__auto___43565 = G__43566;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return sci.impl.fns.defn_STAR_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(sci.impl.fns.defn_STAR_.cljs$core$IFn$_invoke$arity$variadic = (function (form,_,name,fdecl){
if((name instanceof cljs.core.Symbol)){
} else {
sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$2("First argument to defn must be a symbol",form);
}

var m = ((typeof cljs.core.first(fdecl) === 'string')?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"doc","doc",1913296891),cljs.core.first(fdecl)], null):cljs.core.PersistentArrayMap.EMPTY);
var fdecl__$1 = ((typeof cljs.core.first(fdecl) === 'string')?cljs.core.next(fdecl):fdecl);
var m__$1 = ((cljs.core.map_QMARK_(cljs.core.first(fdecl__$1)))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(m,cljs.core.first(fdecl__$1)):m);
var fdecl__$2 = ((cljs.core.map_QMARK_(cljs.core.first(fdecl__$1)))?cljs.core.next(fdecl__$1):fdecl__$1);
var fdecl__$3 = ((cljs.core.vector_QMARK_(cljs.core.first(fdecl__$2)))?(new cljs.core.List(null,fdecl__$2,null,(1),null)):fdecl__$2);
var m__$2 = ((cljs.core.map_QMARK_(cljs.core.last(fdecl__$3)))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(m__$1,cljs.core.last(fdecl__$3)):m__$1);
var fdecl__$4 = ((cljs.core.map_QMARK_(cljs.core.last(fdecl__$3)))?cljs.core.butlast(fdecl__$3):fdecl__$3);
var m__$3 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"arglists","arglists",1661989754),(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,sci.impl.fns.sigs(fdecl__$4),null,(1),null)),(2),null))], null),m__$2);
var name_m = cljs.core.meta(name);
var m__$4 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2((cljs.core.truth_(name_m)?name_m:cljs.core.PersistentArrayMap.EMPTY),m__$3);
var macro_QMARK_ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(name_m);
var async_QMARK_ = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(m__$4);
var expr = cljs.core.cons(new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),fdecl__$4);
var expr__$1 = (new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),(new cljs.core.List(null,cljs.core.with_meta(name,m__$4),(new cljs.core.List(null,(cljs.core.truth_((function (){var or__5162__auto__ = macro_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return name;
}
})())?cljs.core.with_meta(expr,(function (){var G__43386 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("sci.impl","fn","sci.impl/fn",1695180073),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"macro","macro",-867863404),macro_QMARK_,new cljs.core.Keyword(null,"fn-name","fn-name",-766594004),name], null)], null);
if(cljs.core.truth_(async_QMARK_)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__43386,new cljs.core.Keyword(null,"async","async",1050769601),true);
} else {
return G__43386;
}
})()):expr),null,(1),null)),(2),null)),(3),null));
return expr__$1;
}));

(sci.impl.fns.defn_STAR_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(sci.impl.fns.defn_STAR_.cljs$lang$applyTo = (function (seq43369){
var G__43370 = cljs.core.first(seq43369);
var seq43369__$1 = cljs.core.next(seq43369);
var G__43371 = cljs.core.first(seq43369__$1);
var seq43369__$2 = cljs.core.next(seq43369__$1);
var G__43372 = cljs.core.first(seq43369__$2);
var seq43369__$3 = cljs.core.next(seq43369__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43370,G__43371,G__43372,seq43369__$3);
}));

sci.impl.fns.defmacro_STAR_ = (function sci$impl$fns$defmacro_STAR_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43573 = arguments.length;
var i__5898__auto___43574 = (0);
while(true){
if((i__5898__auto___43574 < len__5897__auto___43573)){
args__5903__auto__.push((arguments[i__5898__auto___43574]));

var G__43575 = (i__5898__auto___43574 + (1));
i__5898__auto___43574 = G__43575;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return sci.impl.fns.defmacro_STAR_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(sci.impl.fns.defmacro_STAR_.cljs$core$IFn$_invoke$arity$variadic = (function (__AMPERSAND_form,__AMPERSAND_env,name,args){
var name__$1 = cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$4(name,cljs.core.assoc,new cljs.core.Keyword(null,"macro","macro",-867863404),true);
var prefix = (function (){var p = (new cljs.core.List(null,name__$1,null,(1),null));
var args__$1 = args;
while(true){
var f = cljs.core.first(args__$1);
if(typeof f === 'string'){
var G__43576 = cljs.core.cons(f,p);
var G__43577 = cljs.core.next(args__$1);
p = G__43576;
args__$1 = G__43577;
continue;
} else {
if(cljs.core.map_QMARK_(f)){
var G__43579 = cljs.core.cons(f,p);
var G__43580 = cljs.core.next(args__$1);
p = G__43579;
args__$1 = G__43580;
continue;
} else {
return p;
}
}
break;
}
})();
var fdecl = (function (){var fd = args;
while(true){
if(typeof cljs.core.first(fd) === 'string'){
var G__43581 = cljs.core.next(fd);
fd = G__43581;
continue;
} else {
if(cljs.core.map_QMARK_(cljs.core.first(fd))){
var G__43582 = cljs.core.next(fd);
fd = G__43582;
continue;
} else {
return fd;
}
}
break;
}
})();
var fdecl__$1 = ((cljs.core.vector_QMARK_(cljs.core.first(fdecl)))?(new cljs.core.List(null,fdecl,null,(1),null)):fdecl);
var add_implicit_args = (function (fd){
var args__$1 = cljs.core.first(fd);
return cljs.core.cons(cljs.core.vec(cljs.core.cons(new cljs.core.Symbol(null,"&form","&form",1482799337,null),cljs.core.cons(new cljs.core.Symbol(null,"&env","&env",-919163083,null),args__$1))),cljs.core.next(fd));
});
var add_args = (function (acc,ds){
while(true){
if((ds == null)){
return acc;
} else {
var d = cljs.core.first(ds);
if(cljs.core.map_QMARK_(d)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,d);
} else {
var G__43583 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,add_implicit_args(d));
var G__43584 = cljs.core.next(ds);
acc = G__43583;
ds = G__43584;
continue;
}
}
break;
}
});
var fdecl__$2 = cljs.core.seq(add_args(cljs.core.PersistentVector.EMPTY,fdecl__$1));
var decl = (function (){var p = prefix;
var d = fdecl__$2;
while(true){
if(cljs.core.truth_(p)){
var G__43586 = cljs.core.next(p);
var G__43587 = cljs.core.cons(cljs.core.first(p),d);
p = G__43586;
d = G__43587;
continue;
} else {
return d;
}
break;
}
})();
return (new cljs.core.List(null,new cljs.core.Symbol(null,"do","do",1686842252,null),(new cljs.core.List(null,cljs.core.cons(new cljs.core.Symbol("cljs.core","defn","cljs.core/defn",-1606493717,null),decl),(new cljs.core.List(null,(new cljs.core.List(null,new cljs.core.Symbol(null,"var","var",870848730,null),(new cljs.core.List(null,name__$1,null,(1),null)),(2),null)),null,(1),null)),(2),null)),(3),null));
}));

(sci.impl.fns.defmacro_STAR_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(sci.impl.fns.defmacro_STAR_.cljs$lang$applyTo = (function (seq43390){
var G__43391 = cljs.core.first(seq43390);
var seq43390__$1 = cljs.core.next(seq43390);
var G__43392 = cljs.core.first(seq43390__$1);
var seq43390__$2 = cljs.core.next(seq43390__$1);
var G__43393 = cljs.core.first(seq43390__$2);
var seq43390__$3 = cljs.core.next(seq43390__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43391,G__43392,G__43393,seq43390__$3);
}));


//# sourceMappingURL=sci.impl.fns.js.map
