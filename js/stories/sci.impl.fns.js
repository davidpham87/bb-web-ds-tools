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
var f = (cljs.core.truth_(vararg_idx)?(function (){var G__42382 = fixed_arity;
switch (G__42382) {
case (0):
var recur__41321__auto__ = sci.impl.utils.recur;
var interrupt_fn__41322__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_0__delegate = function (G__42383){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42383);

while(true){
if((interrupt_fn__41322__auto__ == null)){
} else {
(interrupt_fn__41322__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41322__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41322__auto__.call(null));
}

var ret__41323__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41321__auto__ === ret__41323__auto__)){
continue;
} else {
return ret__41323__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_0 = function (var_args){
var G__42383 = null;
if (arguments.length > 0) {
var G__42935__i = 0, G__42935__a = new Array(arguments.length -  0);
while (G__42935__i < G__42935__a.length) {G__42935__a[G__42935__i] = arguments[G__42935__i + 0]; ++G__42935__i;}
  G__42383 = new cljs.core.IndexedSeq(G__42935__a,0,null);
} 
return sci$impl$fns$fun_$_arity_0__delegate.call(this,G__42383);};
sci$impl$fns$fun_$_arity_0.cljs$lang$maxFixedArity = 0;
sci$impl$fns$fun_$_arity_0.cljs$lang$applyTo = (function (arglist__42936){
var G__42383 = cljs.core.seq(arglist__42936);
return sci$impl$fns$fun_$_arity_0__delegate(G__42383);
});
sci$impl$fns$fun_$_arity_0.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_0__delegate;
return sci$impl$fns$fun_$_arity_0;
})()
;

break;
case (1):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_1__delegate = function (G__42384,G__42385){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42384);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42385);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_1 = function (G__42384,var_args){
var G__42385 = null;
if (arguments.length > 1) {
var G__42937__i = 0, G__42937__a = new Array(arguments.length -  1);
while (G__42937__i < G__42937__a.length) {G__42937__a[G__42937__i] = arguments[G__42937__i + 1]; ++G__42937__i;}
  G__42385 = new cljs.core.IndexedSeq(G__42937__a,0,null);
} 
return sci$impl$fns$fun_$_arity_1__delegate.call(this,G__42384,G__42385);};
sci$impl$fns$fun_$_arity_1.cljs$lang$maxFixedArity = 1;
sci$impl$fns$fun_$_arity_1.cljs$lang$applyTo = (function (arglist__42938){
var G__42384 = cljs.core.first(arglist__42938);
var G__42385 = cljs.core.rest(arglist__42938);
return sci$impl$fns$fun_$_arity_1__delegate(G__42384,G__42385);
});
sci$impl$fns$fun_$_arity_1.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_1__delegate;
return sci$impl$fns$fun_$_arity_1;
})()
;

break;
case (2):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_2__delegate = function (G__42386,G__42387,G__42388){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42386);

(invoc_array[(1)] = G__42387);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42388);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_2 = function (G__42386,G__42387,var_args){
var G__42388 = null;
if (arguments.length > 2) {
var G__42939__i = 0, G__42939__a = new Array(arguments.length -  2);
while (G__42939__i < G__42939__a.length) {G__42939__a[G__42939__i] = arguments[G__42939__i + 2]; ++G__42939__i;}
  G__42388 = new cljs.core.IndexedSeq(G__42939__a,0,null);
} 
return sci$impl$fns$fun_$_arity_2__delegate.call(this,G__42386,G__42387,G__42388);};
sci$impl$fns$fun_$_arity_2.cljs$lang$maxFixedArity = 2;
sci$impl$fns$fun_$_arity_2.cljs$lang$applyTo = (function (arglist__42940){
var G__42386 = cljs.core.first(arglist__42940);
arglist__42940 = cljs.core.next(arglist__42940);
var G__42387 = cljs.core.first(arglist__42940);
var G__42388 = cljs.core.rest(arglist__42940);
return sci$impl$fns$fun_$_arity_2__delegate(G__42386,G__42387,G__42388);
});
sci$impl$fns$fun_$_arity_2.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_2__delegate;
return sci$impl$fns$fun_$_arity_2;
})()
;

break;
case (3):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_3__delegate = function (G__42389,G__42390,G__42391,G__42392){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42389);

(invoc_array[(1)] = G__42390);

(invoc_array[(2)] = G__42391);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42392);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_3 = function (G__42389,G__42390,G__42391,var_args){
var G__42392 = null;
if (arguments.length > 3) {
var G__42941__i = 0, G__42941__a = new Array(arguments.length -  3);
while (G__42941__i < G__42941__a.length) {G__42941__a[G__42941__i] = arguments[G__42941__i + 3]; ++G__42941__i;}
  G__42392 = new cljs.core.IndexedSeq(G__42941__a,0,null);
} 
return sci$impl$fns$fun_$_arity_3__delegate.call(this,G__42389,G__42390,G__42391,G__42392);};
sci$impl$fns$fun_$_arity_3.cljs$lang$maxFixedArity = 3;
sci$impl$fns$fun_$_arity_3.cljs$lang$applyTo = (function (arglist__42942){
var G__42389 = cljs.core.first(arglist__42942);
arglist__42942 = cljs.core.next(arglist__42942);
var G__42390 = cljs.core.first(arglist__42942);
arglist__42942 = cljs.core.next(arglist__42942);
var G__42391 = cljs.core.first(arglist__42942);
var G__42392 = cljs.core.rest(arglist__42942);
return sci$impl$fns$fun_$_arity_3__delegate(G__42389,G__42390,G__42391,G__42392);
});
sci$impl$fns$fun_$_arity_3.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_3__delegate;
return sci$impl$fns$fun_$_arity_3;
})()
;

break;
case (4):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_4__delegate = function (G__42393,G__42394,G__42395,G__42396,G__42397){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42393);

(invoc_array[(1)] = G__42394);

(invoc_array[(2)] = G__42395);

(invoc_array[(3)] = G__42396);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42397);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_4 = function (G__42393,G__42394,G__42395,G__42396,var_args){
var G__42397 = null;
if (arguments.length > 4) {
var G__42943__i = 0, G__42943__a = new Array(arguments.length -  4);
while (G__42943__i < G__42943__a.length) {G__42943__a[G__42943__i] = arguments[G__42943__i + 4]; ++G__42943__i;}
  G__42397 = new cljs.core.IndexedSeq(G__42943__a,0,null);
} 
return sci$impl$fns$fun_$_arity_4__delegate.call(this,G__42393,G__42394,G__42395,G__42396,G__42397);};
sci$impl$fns$fun_$_arity_4.cljs$lang$maxFixedArity = 4;
sci$impl$fns$fun_$_arity_4.cljs$lang$applyTo = (function (arglist__42944){
var G__42393 = cljs.core.first(arglist__42944);
arglist__42944 = cljs.core.next(arglist__42944);
var G__42394 = cljs.core.first(arglist__42944);
arglist__42944 = cljs.core.next(arglist__42944);
var G__42395 = cljs.core.first(arglist__42944);
arglist__42944 = cljs.core.next(arglist__42944);
var G__42396 = cljs.core.first(arglist__42944);
var G__42397 = cljs.core.rest(arglist__42944);
return sci$impl$fns$fun_$_arity_4__delegate(G__42393,G__42394,G__42395,G__42396,G__42397);
});
sci$impl$fns$fun_$_arity_4.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_4__delegate;
return sci$impl$fns$fun_$_arity_4;
})()
;

break;
case (5):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_5__delegate = function (G__42398,G__42400,G__42401,G__42402,G__42403,G__42404){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42398);

(invoc_array[(1)] = G__42400);

(invoc_array[(2)] = G__42401);

(invoc_array[(3)] = G__42402);

(invoc_array[(4)] = G__42403);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42404);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_5 = function (G__42398,G__42400,G__42401,G__42402,G__42403,var_args){
var G__42404 = null;
if (arguments.length > 5) {
var G__42945__i = 0, G__42945__a = new Array(arguments.length -  5);
while (G__42945__i < G__42945__a.length) {G__42945__a[G__42945__i] = arguments[G__42945__i + 5]; ++G__42945__i;}
  G__42404 = new cljs.core.IndexedSeq(G__42945__a,0,null);
} 
return sci$impl$fns$fun_$_arity_5__delegate.call(this,G__42398,G__42400,G__42401,G__42402,G__42403,G__42404);};
sci$impl$fns$fun_$_arity_5.cljs$lang$maxFixedArity = 5;
sci$impl$fns$fun_$_arity_5.cljs$lang$applyTo = (function (arglist__42946){
var G__42398 = cljs.core.first(arglist__42946);
arglist__42946 = cljs.core.next(arglist__42946);
var G__42400 = cljs.core.first(arglist__42946);
arglist__42946 = cljs.core.next(arglist__42946);
var G__42401 = cljs.core.first(arglist__42946);
arglist__42946 = cljs.core.next(arglist__42946);
var G__42402 = cljs.core.first(arglist__42946);
arglist__42946 = cljs.core.next(arglist__42946);
var G__42403 = cljs.core.first(arglist__42946);
var G__42404 = cljs.core.rest(arglist__42946);
return sci$impl$fns$fun_$_arity_5__delegate(G__42398,G__42400,G__42401,G__42402,G__42403,G__42404);
});
sci$impl$fns$fun_$_arity_5.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_5__delegate;
return sci$impl$fns$fun_$_arity_5;
})()
;

break;
case (6):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_6__delegate = function (G__42405,G__42406,G__42407,G__42408,G__42409,G__42410,G__42411){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42405);

(invoc_array[(1)] = G__42406);

(invoc_array[(2)] = G__42407);

(invoc_array[(3)] = G__42408);

(invoc_array[(4)] = G__42409);

(invoc_array[(5)] = G__42410);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42411);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_6 = function (G__42405,G__42406,G__42407,G__42408,G__42409,G__42410,var_args){
var G__42411 = null;
if (arguments.length > 6) {
var G__42950__i = 0, G__42950__a = new Array(arguments.length -  6);
while (G__42950__i < G__42950__a.length) {G__42950__a[G__42950__i] = arguments[G__42950__i + 6]; ++G__42950__i;}
  G__42411 = new cljs.core.IndexedSeq(G__42950__a,0,null);
} 
return sci$impl$fns$fun_$_arity_6__delegate.call(this,G__42405,G__42406,G__42407,G__42408,G__42409,G__42410,G__42411);};
sci$impl$fns$fun_$_arity_6.cljs$lang$maxFixedArity = 6;
sci$impl$fns$fun_$_arity_6.cljs$lang$applyTo = (function (arglist__42951){
var G__42405 = cljs.core.first(arglist__42951);
arglist__42951 = cljs.core.next(arglist__42951);
var G__42406 = cljs.core.first(arglist__42951);
arglist__42951 = cljs.core.next(arglist__42951);
var G__42407 = cljs.core.first(arglist__42951);
arglist__42951 = cljs.core.next(arglist__42951);
var G__42408 = cljs.core.first(arglist__42951);
arglist__42951 = cljs.core.next(arglist__42951);
var G__42409 = cljs.core.first(arglist__42951);
arglist__42951 = cljs.core.next(arglist__42951);
var G__42410 = cljs.core.first(arglist__42951);
var G__42411 = cljs.core.rest(arglist__42951);
return sci$impl$fns$fun_$_arity_6__delegate(G__42405,G__42406,G__42407,G__42408,G__42409,G__42410,G__42411);
});
sci$impl$fns$fun_$_arity_6.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_6__delegate;
return sci$impl$fns$fun_$_arity_6;
})()
;

break;
case (7):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_7__delegate = function (G__42412,G__42413,G__42414,G__42415,G__42416,G__42417,G__42418,G__42419){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42412);

(invoc_array[(1)] = G__42413);

(invoc_array[(2)] = G__42414);

(invoc_array[(3)] = G__42415);

(invoc_array[(4)] = G__42416);

(invoc_array[(5)] = G__42417);

(invoc_array[(6)] = G__42418);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42419);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_7 = function (G__42412,G__42413,G__42414,G__42415,G__42416,G__42417,G__42418,var_args){
var G__42419 = null;
if (arguments.length > 7) {
var G__42955__i = 0, G__42955__a = new Array(arguments.length -  7);
while (G__42955__i < G__42955__a.length) {G__42955__a[G__42955__i] = arguments[G__42955__i + 7]; ++G__42955__i;}
  G__42419 = new cljs.core.IndexedSeq(G__42955__a,0,null);
} 
return sci$impl$fns$fun_$_arity_7__delegate.call(this,G__42412,G__42413,G__42414,G__42415,G__42416,G__42417,G__42418,G__42419);};
sci$impl$fns$fun_$_arity_7.cljs$lang$maxFixedArity = 7;
sci$impl$fns$fun_$_arity_7.cljs$lang$applyTo = (function (arglist__42956){
var G__42412 = cljs.core.first(arglist__42956);
arglist__42956 = cljs.core.next(arglist__42956);
var G__42413 = cljs.core.first(arglist__42956);
arglist__42956 = cljs.core.next(arglist__42956);
var G__42414 = cljs.core.first(arglist__42956);
arglist__42956 = cljs.core.next(arglist__42956);
var G__42415 = cljs.core.first(arglist__42956);
arglist__42956 = cljs.core.next(arglist__42956);
var G__42416 = cljs.core.first(arglist__42956);
arglist__42956 = cljs.core.next(arglist__42956);
var G__42417 = cljs.core.first(arglist__42956);
arglist__42956 = cljs.core.next(arglist__42956);
var G__42418 = cljs.core.first(arglist__42956);
var G__42419 = cljs.core.rest(arglist__42956);
return sci$impl$fns$fun_$_arity_7__delegate(G__42412,G__42413,G__42414,G__42415,G__42416,G__42417,G__42418,G__42419);
});
sci$impl$fns$fun_$_arity_7.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_7__delegate;
return sci$impl$fns$fun_$_arity_7;
})()
;

break;
case (8):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_8__delegate = function (G__42424,G__42425,G__42426,G__42427,G__42428,G__42429,G__42430,G__42431,G__42432){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42424);

(invoc_array[(1)] = G__42425);

(invoc_array[(2)] = G__42426);

(invoc_array[(3)] = G__42427);

(invoc_array[(4)] = G__42428);

(invoc_array[(5)] = G__42429);

(invoc_array[(6)] = G__42430);

(invoc_array[(7)] = G__42431);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42432);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_8 = function (G__42424,G__42425,G__42426,G__42427,G__42428,G__42429,G__42430,G__42431,var_args){
var G__42432 = null;
if (arguments.length > 8) {
var G__42957__i = 0, G__42957__a = new Array(arguments.length -  8);
while (G__42957__i < G__42957__a.length) {G__42957__a[G__42957__i] = arguments[G__42957__i + 8]; ++G__42957__i;}
  G__42432 = new cljs.core.IndexedSeq(G__42957__a,0,null);
} 
return sci$impl$fns$fun_$_arity_8__delegate.call(this,G__42424,G__42425,G__42426,G__42427,G__42428,G__42429,G__42430,G__42431,G__42432);};
sci$impl$fns$fun_$_arity_8.cljs$lang$maxFixedArity = 8;
sci$impl$fns$fun_$_arity_8.cljs$lang$applyTo = (function (arglist__42958){
var G__42424 = cljs.core.first(arglist__42958);
arglist__42958 = cljs.core.next(arglist__42958);
var G__42425 = cljs.core.first(arglist__42958);
arglist__42958 = cljs.core.next(arglist__42958);
var G__42426 = cljs.core.first(arglist__42958);
arglist__42958 = cljs.core.next(arglist__42958);
var G__42427 = cljs.core.first(arglist__42958);
arglist__42958 = cljs.core.next(arglist__42958);
var G__42428 = cljs.core.first(arglist__42958);
arglist__42958 = cljs.core.next(arglist__42958);
var G__42429 = cljs.core.first(arglist__42958);
arglist__42958 = cljs.core.next(arglist__42958);
var G__42430 = cljs.core.first(arglist__42958);
arglist__42958 = cljs.core.next(arglist__42958);
var G__42431 = cljs.core.first(arglist__42958);
var G__42432 = cljs.core.rest(arglist__42958);
return sci$impl$fns$fun_$_arity_8__delegate(G__42424,G__42425,G__42426,G__42427,G__42428,G__42429,G__42430,G__42431,G__42432);
});
sci$impl$fns$fun_$_arity_8.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_8__delegate;
return sci$impl$fns$fun_$_arity_8;
})()
;

break;
case (9):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_9__delegate = function (G__42433,G__42434,G__42435,G__42436,G__42437,G__42438,G__42439,G__42440,G__42441,G__42442){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42433);

(invoc_array[(1)] = G__42434);

(invoc_array[(2)] = G__42435);

(invoc_array[(3)] = G__42436);

(invoc_array[(4)] = G__42437);

(invoc_array[(5)] = G__42438);

(invoc_array[(6)] = G__42439);

(invoc_array[(7)] = G__42440);

(invoc_array[(8)] = G__42441);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42442);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_9 = function (G__42433,G__42434,G__42435,G__42436,G__42437,G__42438,G__42439,G__42440,G__42441,var_args){
var G__42442 = null;
if (arguments.length > 9) {
var G__42962__i = 0, G__42962__a = new Array(arguments.length -  9);
while (G__42962__i < G__42962__a.length) {G__42962__a[G__42962__i] = arguments[G__42962__i + 9]; ++G__42962__i;}
  G__42442 = new cljs.core.IndexedSeq(G__42962__a,0,null);
} 
return sci$impl$fns$fun_$_arity_9__delegate.call(this,G__42433,G__42434,G__42435,G__42436,G__42437,G__42438,G__42439,G__42440,G__42441,G__42442);};
sci$impl$fns$fun_$_arity_9.cljs$lang$maxFixedArity = 9;
sci$impl$fns$fun_$_arity_9.cljs$lang$applyTo = (function (arglist__42963){
var G__42433 = cljs.core.first(arglist__42963);
arglist__42963 = cljs.core.next(arglist__42963);
var G__42434 = cljs.core.first(arglist__42963);
arglist__42963 = cljs.core.next(arglist__42963);
var G__42435 = cljs.core.first(arglist__42963);
arglist__42963 = cljs.core.next(arglist__42963);
var G__42436 = cljs.core.first(arglist__42963);
arglist__42963 = cljs.core.next(arglist__42963);
var G__42437 = cljs.core.first(arglist__42963);
arglist__42963 = cljs.core.next(arglist__42963);
var G__42438 = cljs.core.first(arglist__42963);
arglist__42963 = cljs.core.next(arglist__42963);
var G__42439 = cljs.core.first(arglist__42963);
arglist__42963 = cljs.core.next(arglist__42963);
var G__42440 = cljs.core.first(arglist__42963);
arglist__42963 = cljs.core.next(arglist__42963);
var G__42441 = cljs.core.first(arglist__42963);
var G__42442 = cljs.core.rest(arglist__42963);
return sci$impl$fns$fun_$_arity_9__delegate(G__42433,G__42434,G__42435,G__42436,G__42437,G__42438,G__42439,G__42440,G__42441,G__42442);
});
sci$impl$fns$fun_$_arity_9.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_9__delegate;
return sci$impl$fns$fun_$_arity_9;
})()
;

break;
case (10):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_10__delegate = function (G__42443,G__42444,G__42445,G__42446,G__42447,G__42448,G__42449,G__42450,G__42451,G__42452,G__42453){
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

(invoc_array[(6)] = G__42449);

(invoc_array[(7)] = G__42450);

(invoc_array[(8)] = G__42451);

(invoc_array[(9)] = G__42452);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42453);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_10 = function (G__42443,G__42444,G__42445,G__42446,G__42447,G__42448,G__42449,G__42450,G__42451,G__42452,var_args){
var G__42453 = null;
if (arguments.length > 10) {
var G__42965__i = 0, G__42965__a = new Array(arguments.length -  10);
while (G__42965__i < G__42965__a.length) {G__42965__a[G__42965__i] = arguments[G__42965__i + 10]; ++G__42965__i;}
  G__42453 = new cljs.core.IndexedSeq(G__42965__a,0,null);
} 
return sci$impl$fns$fun_$_arity_10__delegate.call(this,G__42443,G__42444,G__42445,G__42446,G__42447,G__42448,G__42449,G__42450,G__42451,G__42452,G__42453);};
sci$impl$fns$fun_$_arity_10.cljs$lang$maxFixedArity = 10;
sci$impl$fns$fun_$_arity_10.cljs$lang$applyTo = (function (arglist__42966){
var G__42443 = cljs.core.first(arglist__42966);
arglist__42966 = cljs.core.next(arglist__42966);
var G__42444 = cljs.core.first(arglist__42966);
arglist__42966 = cljs.core.next(arglist__42966);
var G__42445 = cljs.core.first(arglist__42966);
arglist__42966 = cljs.core.next(arglist__42966);
var G__42446 = cljs.core.first(arglist__42966);
arglist__42966 = cljs.core.next(arglist__42966);
var G__42447 = cljs.core.first(arglist__42966);
arglist__42966 = cljs.core.next(arglist__42966);
var G__42448 = cljs.core.first(arglist__42966);
arglist__42966 = cljs.core.next(arglist__42966);
var G__42449 = cljs.core.first(arglist__42966);
arglist__42966 = cljs.core.next(arglist__42966);
var G__42450 = cljs.core.first(arglist__42966);
arglist__42966 = cljs.core.next(arglist__42966);
var G__42451 = cljs.core.first(arglist__42966);
arglist__42966 = cljs.core.next(arglist__42966);
var G__42452 = cljs.core.first(arglist__42966);
var G__42453 = cljs.core.rest(arglist__42966);
return sci$impl$fns$fun_$_arity_10__delegate(G__42443,G__42444,G__42445,G__42446,G__42447,G__42448,G__42449,G__42450,G__42451,G__42452,G__42453);
});
sci$impl$fns$fun_$_arity_10.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_10__delegate;
return sci$impl$fns$fun_$_arity_10;
})()
;

break;
case (11):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_11__delegate = function (G__42454,G__42455,G__42456,G__42457,G__42458,G__42459,G__42460,G__42461,G__42462,G__42463,G__42464,G__42465){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42454);

(invoc_array[(1)] = G__42455);

(invoc_array[(2)] = G__42456);

(invoc_array[(3)] = G__42457);

(invoc_array[(4)] = G__42458);

(invoc_array[(5)] = G__42459);

(invoc_array[(6)] = G__42460);

(invoc_array[(7)] = G__42461);

(invoc_array[(8)] = G__42462);

(invoc_array[(9)] = G__42463);

(invoc_array[(10)] = G__42464);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42465);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_11 = function (G__42454,G__42455,G__42456,G__42457,G__42458,G__42459,G__42460,G__42461,G__42462,G__42463,G__42464,var_args){
var G__42465 = null;
if (arguments.length > 11) {
var G__42967__i = 0, G__42967__a = new Array(arguments.length -  11);
while (G__42967__i < G__42967__a.length) {G__42967__a[G__42967__i] = arguments[G__42967__i + 11]; ++G__42967__i;}
  G__42465 = new cljs.core.IndexedSeq(G__42967__a,0,null);
} 
return sci$impl$fns$fun_$_arity_11__delegate.call(this,G__42454,G__42455,G__42456,G__42457,G__42458,G__42459,G__42460,G__42461,G__42462,G__42463,G__42464,G__42465);};
sci$impl$fns$fun_$_arity_11.cljs$lang$maxFixedArity = 11;
sci$impl$fns$fun_$_arity_11.cljs$lang$applyTo = (function (arglist__42968){
var G__42454 = cljs.core.first(arglist__42968);
arglist__42968 = cljs.core.next(arglist__42968);
var G__42455 = cljs.core.first(arglist__42968);
arglist__42968 = cljs.core.next(arglist__42968);
var G__42456 = cljs.core.first(arglist__42968);
arglist__42968 = cljs.core.next(arglist__42968);
var G__42457 = cljs.core.first(arglist__42968);
arglist__42968 = cljs.core.next(arglist__42968);
var G__42458 = cljs.core.first(arglist__42968);
arglist__42968 = cljs.core.next(arglist__42968);
var G__42459 = cljs.core.first(arglist__42968);
arglist__42968 = cljs.core.next(arglist__42968);
var G__42460 = cljs.core.first(arglist__42968);
arglist__42968 = cljs.core.next(arglist__42968);
var G__42461 = cljs.core.first(arglist__42968);
arglist__42968 = cljs.core.next(arglist__42968);
var G__42462 = cljs.core.first(arglist__42968);
arglist__42968 = cljs.core.next(arglist__42968);
var G__42463 = cljs.core.first(arglist__42968);
arglist__42968 = cljs.core.next(arglist__42968);
var G__42464 = cljs.core.first(arglist__42968);
var G__42465 = cljs.core.rest(arglist__42968);
return sci$impl$fns$fun_$_arity_11__delegate(G__42454,G__42455,G__42456,G__42457,G__42458,G__42459,G__42460,G__42461,G__42462,G__42463,G__42464,G__42465);
});
sci$impl$fns$fun_$_arity_11.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_11__delegate;
return sci$impl$fns$fun_$_arity_11;
})()
;

break;
case (12):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_12__delegate = function (G__42466,G__42467,G__42468,G__42469,G__42470,G__42471,G__42472,G__42473,G__42474,G__42475,G__42476,G__42477,G__42478){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42466);

(invoc_array[(1)] = G__42467);

(invoc_array[(2)] = G__42468);

(invoc_array[(3)] = G__42469);

(invoc_array[(4)] = G__42470);

(invoc_array[(5)] = G__42471);

(invoc_array[(6)] = G__42472);

(invoc_array[(7)] = G__42473);

(invoc_array[(8)] = G__42474);

(invoc_array[(9)] = G__42475);

(invoc_array[(10)] = G__42476);

(invoc_array[(11)] = G__42477);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42478);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_12 = function (G__42466,G__42467,G__42468,G__42469,G__42470,G__42471,G__42472,G__42473,G__42474,G__42475,G__42476,G__42477,var_args){
var G__42478 = null;
if (arguments.length > 12) {
var G__42970__i = 0, G__42970__a = new Array(arguments.length -  12);
while (G__42970__i < G__42970__a.length) {G__42970__a[G__42970__i] = arguments[G__42970__i + 12]; ++G__42970__i;}
  G__42478 = new cljs.core.IndexedSeq(G__42970__a,0,null);
} 
return sci$impl$fns$fun_$_arity_12__delegate.call(this,G__42466,G__42467,G__42468,G__42469,G__42470,G__42471,G__42472,G__42473,G__42474,G__42475,G__42476,G__42477,G__42478);};
sci$impl$fns$fun_$_arity_12.cljs$lang$maxFixedArity = 12;
sci$impl$fns$fun_$_arity_12.cljs$lang$applyTo = (function (arglist__42971){
var G__42466 = cljs.core.first(arglist__42971);
arglist__42971 = cljs.core.next(arglist__42971);
var G__42467 = cljs.core.first(arglist__42971);
arglist__42971 = cljs.core.next(arglist__42971);
var G__42468 = cljs.core.first(arglist__42971);
arglist__42971 = cljs.core.next(arglist__42971);
var G__42469 = cljs.core.first(arglist__42971);
arglist__42971 = cljs.core.next(arglist__42971);
var G__42470 = cljs.core.first(arglist__42971);
arglist__42971 = cljs.core.next(arglist__42971);
var G__42471 = cljs.core.first(arglist__42971);
arglist__42971 = cljs.core.next(arglist__42971);
var G__42472 = cljs.core.first(arglist__42971);
arglist__42971 = cljs.core.next(arglist__42971);
var G__42473 = cljs.core.first(arglist__42971);
arglist__42971 = cljs.core.next(arglist__42971);
var G__42474 = cljs.core.first(arglist__42971);
arglist__42971 = cljs.core.next(arglist__42971);
var G__42475 = cljs.core.first(arglist__42971);
arglist__42971 = cljs.core.next(arglist__42971);
var G__42476 = cljs.core.first(arglist__42971);
arglist__42971 = cljs.core.next(arglist__42971);
var G__42477 = cljs.core.first(arglist__42971);
var G__42478 = cljs.core.rest(arglist__42971);
return sci$impl$fns$fun_$_arity_12__delegate(G__42466,G__42467,G__42468,G__42469,G__42470,G__42471,G__42472,G__42473,G__42474,G__42475,G__42476,G__42477,G__42478);
});
sci$impl$fns$fun_$_arity_12.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_12__delegate;
return sci$impl$fns$fun_$_arity_12;
})()
;

break;
case (13):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_13__delegate = function (G__42479,G__42480,G__42481,G__42482,G__42483,G__42484,G__42485,G__42486,G__42487,G__42488,G__42489,G__42490,G__42491,G__42492){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42479);

(invoc_array[(1)] = G__42480);

(invoc_array[(2)] = G__42481);

(invoc_array[(3)] = G__42482);

(invoc_array[(4)] = G__42483);

(invoc_array[(5)] = G__42484);

(invoc_array[(6)] = G__42485);

(invoc_array[(7)] = G__42486);

(invoc_array[(8)] = G__42487);

(invoc_array[(9)] = G__42488);

(invoc_array[(10)] = G__42489);

(invoc_array[(11)] = G__42490);

(invoc_array[(12)] = G__42491);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42492);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_13 = function (G__42479,G__42480,G__42481,G__42482,G__42483,G__42484,G__42485,G__42486,G__42487,G__42488,G__42489,G__42490,G__42491,var_args){
var G__42492 = null;
if (arguments.length > 13) {
var G__42997__i = 0, G__42997__a = new Array(arguments.length -  13);
while (G__42997__i < G__42997__a.length) {G__42997__a[G__42997__i] = arguments[G__42997__i + 13]; ++G__42997__i;}
  G__42492 = new cljs.core.IndexedSeq(G__42997__a,0,null);
} 
return sci$impl$fns$fun_$_arity_13__delegate.call(this,G__42479,G__42480,G__42481,G__42482,G__42483,G__42484,G__42485,G__42486,G__42487,G__42488,G__42489,G__42490,G__42491,G__42492);};
sci$impl$fns$fun_$_arity_13.cljs$lang$maxFixedArity = 13;
sci$impl$fns$fun_$_arity_13.cljs$lang$applyTo = (function (arglist__42998){
var G__42479 = cljs.core.first(arglist__42998);
arglist__42998 = cljs.core.next(arglist__42998);
var G__42480 = cljs.core.first(arglist__42998);
arglist__42998 = cljs.core.next(arglist__42998);
var G__42481 = cljs.core.first(arglist__42998);
arglist__42998 = cljs.core.next(arglist__42998);
var G__42482 = cljs.core.first(arglist__42998);
arglist__42998 = cljs.core.next(arglist__42998);
var G__42483 = cljs.core.first(arglist__42998);
arglist__42998 = cljs.core.next(arglist__42998);
var G__42484 = cljs.core.first(arglist__42998);
arglist__42998 = cljs.core.next(arglist__42998);
var G__42485 = cljs.core.first(arglist__42998);
arglist__42998 = cljs.core.next(arglist__42998);
var G__42486 = cljs.core.first(arglist__42998);
arglist__42998 = cljs.core.next(arglist__42998);
var G__42487 = cljs.core.first(arglist__42998);
arglist__42998 = cljs.core.next(arglist__42998);
var G__42488 = cljs.core.first(arglist__42998);
arglist__42998 = cljs.core.next(arglist__42998);
var G__42489 = cljs.core.first(arglist__42998);
arglist__42998 = cljs.core.next(arglist__42998);
var G__42490 = cljs.core.first(arglist__42998);
arglist__42998 = cljs.core.next(arglist__42998);
var G__42491 = cljs.core.first(arglist__42998);
var G__42492 = cljs.core.rest(arglist__42998);
return sci$impl$fns$fun_$_arity_13__delegate(G__42479,G__42480,G__42481,G__42482,G__42483,G__42484,G__42485,G__42486,G__42487,G__42488,G__42489,G__42490,G__42491,G__42492);
});
sci$impl$fns$fun_$_arity_13.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_13__delegate;
return sci$impl$fns$fun_$_arity_13;
})()
;

break;
case (14):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_14__delegate = function (G__42493,G__42494,G__42495,G__42496,G__42497,G__42498,G__42499,G__42500,G__42501,G__42502,G__42503,G__42504,G__42505,G__42506,G__42507){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42493);

(invoc_array[(1)] = G__42494);

(invoc_array[(2)] = G__42495);

(invoc_array[(3)] = G__42496);

(invoc_array[(4)] = G__42497);

(invoc_array[(5)] = G__42498);

(invoc_array[(6)] = G__42499);

(invoc_array[(7)] = G__42500);

(invoc_array[(8)] = G__42501);

(invoc_array[(9)] = G__42502);

(invoc_array[(10)] = G__42503);

(invoc_array[(11)] = G__42504);

(invoc_array[(12)] = G__42505);

(invoc_array[(13)] = G__42506);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42507);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_14 = function (G__42493,G__42494,G__42495,G__42496,G__42497,G__42498,G__42499,G__42500,G__42501,G__42502,G__42503,G__42504,G__42505,G__42506,var_args){
var G__42507 = null;
if (arguments.length > 14) {
var G__43008__i = 0, G__43008__a = new Array(arguments.length -  14);
while (G__43008__i < G__43008__a.length) {G__43008__a[G__43008__i] = arguments[G__43008__i + 14]; ++G__43008__i;}
  G__42507 = new cljs.core.IndexedSeq(G__43008__a,0,null);
} 
return sci$impl$fns$fun_$_arity_14__delegate.call(this,G__42493,G__42494,G__42495,G__42496,G__42497,G__42498,G__42499,G__42500,G__42501,G__42502,G__42503,G__42504,G__42505,G__42506,G__42507);};
sci$impl$fns$fun_$_arity_14.cljs$lang$maxFixedArity = 14;
sci$impl$fns$fun_$_arity_14.cljs$lang$applyTo = (function (arglist__43012){
var G__42493 = cljs.core.first(arglist__43012);
arglist__43012 = cljs.core.next(arglist__43012);
var G__42494 = cljs.core.first(arglist__43012);
arglist__43012 = cljs.core.next(arglist__43012);
var G__42495 = cljs.core.first(arglist__43012);
arglist__43012 = cljs.core.next(arglist__43012);
var G__42496 = cljs.core.first(arglist__43012);
arglist__43012 = cljs.core.next(arglist__43012);
var G__42497 = cljs.core.first(arglist__43012);
arglist__43012 = cljs.core.next(arglist__43012);
var G__42498 = cljs.core.first(arglist__43012);
arglist__43012 = cljs.core.next(arglist__43012);
var G__42499 = cljs.core.first(arglist__43012);
arglist__43012 = cljs.core.next(arglist__43012);
var G__42500 = cljs.core.first(arglist__43012);
arglist__43012 = cljs.core.next(arglist__43012);
var G__42501 = cljs.core.first(arglist__43012);
arglist__43012 = cljs.core.next(arglist__43012);
var G__42502 = cljs.core.first(arglist__43012);
arglist__43012 = cljs.core.next(arglist__43012);
var G__42503 = cljs.core.first(arglist__43012);
arglist__43012 = cljs.core.next(arglist__43012);
var G__42504 = cljs.core.first(arglist__43012);
arglist__43012 = cljs.core.next(arglist__43012);
var G__42505 = cljs.core.first(arglist__43012);
arglist__43012 = cljs.core.next(arglist__43012);
var G__42506 = cljs.core.first(arglist__43012);
var G__42507 = cljs.core.rest(arglist__43012);
return sci$impl$fns$fun_$_arity_14__delegate(G__42493,G__42494,G__42495,G__42496,G__42497,G__42498,G__42499,G__42500,G__42501,G__42502,G__42503,G__42504,G__42505,G__42506,G__42507);
});
sci$impl$fns$fun_$_arity_14.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_14__delegate;
return sci$impl$fns$fun_$_arity_14;
})()
;

break;
case (15):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_15__delegate = function (G__42510,G__42511,G__42512,G__42513,G__42514,G__42515,G__42516,G__42517,G__42518,G__42519,G__42520,G__42521,G__42522,G__42523,G__42524,G__42525){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42510);

(invoc_array[(1)] = G__42511);

(invoc_array[(2)] = G__42512);

(invoc_array[(3)] = G__42513);

(invoc_array[(4)] = G__42514);

(invoc_array[(5)] = G__42515);

(invoc_array[(6)] = G__42516);

(invoc_array[(7)] = G__42517);

(invoc_array[(8)] = G__42518);

(invoc_array[(9)] = G__42519);

(invoc_array[(10)] = G__42520);

(invoc_array[(11)] = G__42521);

(invoc_array[(12)] = G__42522);

(invoc_array[(13)] = G__42523);

(invoc_array[(14)] = G__42524);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42525);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_15 = function (G__42510,G__42511,G__42512,G__42513,G__42514,G__42515,G__42516,G__42517,G__42518,G__42519,G__42520,G__42521,G__42522,G__42523,G__42524,var_args){
var G__42525 = null;
if (arguments.length > 15) {
var G__43020__i = 0, G__43020__a = new Array(arguments.length -  15);
while (G__43020__i < G__43020__a.length) {G__43020__a[G__43020__i] = arguments[G__43020__i + 15]; ++G__43020__i;}
  G__42525 = new cljs.core.IndexedSeq(G__43020__a,0,null);
} 
return sci$impl$fns$fun_$_arity_15__delegate.call(this,G__42510,G__42511,G__42512,G__42513,G__42514,G__42515,G__42516,G__42517,G__42518,G__42519,G__42520,G__42521,G__42522,G__42523,G__42524,G__42525);};
sci$impl$fns$fun_$_arity_15.cljs$lang$maxFixedArity = 15;
sci$impl$fns$fun_$_arity_15.cljs$lang$applyTo = (function (arglist__43021){
var G__42510 = cljs.core.first(arglist__43021);
arglist__43021 = cljs.core.next(arglist__43021);
var G__42511 = cljs.core.first(arglist__43021);
arglist__43021 = cljs.core.next(arglist__43021);
var G__42512 = cljs.core.first(arglist__43021);
arglist__43021 = cljs.core.next(arglist__43021);
var G__42513 = cljs.core.first(arglist__43021);
arglist__43021 = cljs.core.next(arglist__43021);
var G__42514 = cljs.core.first(arglist__43021);
arglist__43021 = cljs.core.next(arglist__43021);
var G__42515 = cljs.core.first(arglist__43021);
arglist__43021 = cljs.core.next(arglist__43021);
var G__42516 = cljs.core.first(arglist__43021);
arglist__43021 = cljs.core.next(arglist__43021);
var G__42517 = cljs.core.first(arglist__43021);
arglist__43021 = cljs.core.next(arglist__43021);
var G__42518 = cljs.core.first(arglist__43021);
arglist__43021 = cljs.core.next(arglist__43021);
var G__42519 = cljs.core.first(arglist__43021);
arglist__43021 = cljs.core.next(arglist__43021);
var G__42520 = cljs.core.first(arglist__43021);
arglist__43021 = cljs.core.next(arglist__43021);
var G__42521 = cljs.core.first(arglist__43021);
arglist__43021 = cljs.core.next(arglist__43021);
var G__42522 = cljs.core.first(arglist__43021);
arglist__43021 = cljs.core.next(arglist__43021);
var G__42523 = cljs.core.first(arglist__43021);
arglist__43021 = cljs.core.next(arglist__43021);
var G__42524 = cljs.core.first(arglist__43021);
var G__42525 = cljs.core.rest(arglist__43021);
return sci$impl$fns$fun_$_arity_15__delegate(G__42510,G__42511,G__42512,G__42513,G__42514,G__42515,G__42516,G__42517,G__42518,G__42519,G__42520,G__42521,G__42522,G__42523,G__42524,G__42525);
});
sci$impl$fns$fun_$_arity_15.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_15__delegate;
return sci$impl$fns$fun_$_arity_15;
})()
;

break;
case (16):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_16__delegate = function (G__42526,G__42527,G__42528,G__42529,G__42530,G__42531,G__42532,G__42533,G__42534,G__42535,G__42536,G__42537,G__42538,G__42539,G__42540,G__42541,G__42542){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42526);

(invoc_array[(1)] = G__42527);

(invoc_array[(2)] = G__42528);

(invoc_array[(3)] = G__42529);

(invoc_array[(4)] = G__42530);

(invoc_array[(5)] = G__42531);

(invoc_array[(6)] = G__42532);

(invoc_array[(7)] = G__42533);

(invoc_array[(8)] = G__42534);

(invoc_array[(9)] = G__42535);

(invoc_array[(10)] = G__42536);

(invoc_array[(11)] = G__42537);

(invoc_array[(12)] = G__42538);

(invoc_array[(13)] = G__42539);

(invoc_array[(14)] = G__42540);

(invoc_array[(15)] = G__42541);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42542);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_16 = function (G__42526,G__42527,G__42528,G__42529,G__42530,G__42531,G__42532,G__42533,G__42534,G__42535,G__42536,G__42537,G__42538,G__42539,G__42540,G__42541,var_args){
var G__42542 = null;
if (arguments.length > 16) {
var G__43022__i = 0, G__43022__a = new Array(arguments.length -  16);
while (G__43022__i < G__43022__a.length) {G__43022__a[G__43022__i] = arguments[G__43022__i + 16]; ++G__43022__i;}
  G__42542 = new cljs.core.IndexedSeq(G__43022__a,0,null);
} 
return sci$impl$fns$fun_$_arity_16__delegate.call(this,G__42526,G__42527,G__42528,G__42529,G__42530,G__42531,G__42532,G__42533,G__42534,G__42535,G__42536,G__42537,G__42538,G__42539,G__42540,G__42541,G__42542);};
sci$impl$fns$fun_$_arity_16.cljs$lang$maxFixedArity = 16;
sci$impl$fns$fun_$_arity_16.cljs$lang$applyTo = (function (arglist__43023){
var G__42526 = cljs.core.first(arglist__43023);
arglist__43023 = cljs.core.next(arglist__43023);
var G__42527 = cljs.core.first(arglist__43023);
arglist__43023 = cljs.core.next(arglist__43023);
var G__42528 = cljs.core.first(arglist__43023);
arglist__43023 = cljs.core.next(arglist__43023);
var G__42529 = cljs.core.first(arglist__43023);
arglist__43023 = cljs.core.next(arglist__43023);
var G__42530 = cljs.core.first(arglist__43023);
arglist__43023 = cljs.core.next(arglist__43023);
var G__42531 = cljs.core.first(arglist__43023);
arglist__43023 = cljs.core.next(arglist__43023);
var G__42532 = cljs.core.first(arglist__43023);
arglist__43023 = cljs.core.next(arglist__43023);
var G__42533 = cljs.core.first(arglist__43023);
arglist__43023 = cljs.core.next(arglist__43023);
var G__42534 = cljs.core.first(arglist__43023);
arglist__43023 = cljs.core.next(arglist__43023);
var G__42535 = cljs.core.first(arglist__43023);
arglist__43023 = cljs.core.next(arglist__43023);
var G__42536 = cljs.core.first(arglist__43023);
arglist__43023 = cljs.core.next(arglist__43023);
var G__42537 = cljs.core.first(arglist__43023);
arglist__43023 = cljs.core.next(arglist__43023);
var G__42538 = cljs.core.first(arglist__43023);
arglist__43023 = cljs.core.next(arglist__43023);
var G__42539 = cljs.core.first(arglist__43023);
arglist__43023 = cljs.core.next(arglist__43023);
var G__42540 = cljs.core.first(arglist__43023);
arglist__43023 = cljs.core.next(arglist__43023);
var G__42541 = cljs.core.first(arglist__43023);
var G__42542 = cljs.core.rest(arglist__43023);
return sci$impl$fns$fun_$_arity_16__delegate(G__42526,G__42527,G__42528,G__42529,G__42530,G__42531,G__42532,G__42533,G__42534,G__42535,G__42536,G__42537,G__42538,G__42539,G__42540,G__42541,G__42542);
});
sci$impl$fns$fun_$_arity_16.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_16__delegate;
return sci$impl$fns$fun_$_arity_16;
})()
;

break;
case (17):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_17__delegate = function (G__42543,G__42544,G__42545,G__42546,G__42547,G__42548,G__42549,G__42550,G__42551,G__42552,G__42553,G__42554,G__42555,G__42556,G__42557,G__42558,G__42559,G__42560){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42543);

(invoc_array[(1)] = G__42544);

(invoc_array[(2)] = G__42545);

(invoc_array[(3)] = G__42546);

(invoc_array[(4)] = G__42547);

(invoc_array[(5)] = G__42548);

(invoc_array[(6)] = G__42549);

(invoc_array[(7)] = G__42550);

(invoc_array[(8)] = G__42551);

(invoc_array[(9)] = G__42552);

(invoc_array[(10)] = G__42553);

(invoc_array[(11)] = G__42554);

(invoc_array[(12)] = G__42555);

(invoc_array[(13)] = G__42556);

(invoc_array[(14)] = G__42557);

(invoc_array[(15)] = G__42558);

(invoc_array[(16)] = G__42559);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42560);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_17 = function (G__42543,G__42544,G__42545,G__42546,G__42547,G__42548,G__42549,G__42550,G__42551,G__42552,G__42553,G__42554,G__42555,G__42556,G__42557,G__42558,G__42559,var_args){
var G__42560 = null;
if (arguments.length > 17) {
var G__43048__i = 0, G__43048__a = new Array(arguments.length -  17);
while (G__43048__i < G__43048__a.length) {G__43048__a[G__43048__i] = arguments[G__43048__i + 17]; ++G__43048__i;}
  G__42560 = new cljs.core.IndexedSeq(G__43048__a,0,null);
} 
return sci$impl$fns$fun_$_arity_17__delegate.call(this,G__42543,G__42544,G__42545,G__42546,G__42547,G__42548,G__42549,G__42550,G__42551,G__42552,G__42553,G__42554,G__42555,G__42556,G__42557,G__42558,G__42559,G__42560);};
sci$impl$fns$fun_$_arity_17.cljs$lang$maxFixedArity = 17;
sci$impl$fns$fun_$_arity_17.cljs$lang$applyTo = (function (arglist__43049){
var G__42543 = cljs.core.first(arglist__43049);
arglist__43049 = cljs.core.next(arglist__43049);
var G__42544 = cljs.core.first(arglist__43049);
arglist__43049 = cljs.core.next(arglist__43049);
var G__42545 = cljs.core.first(arglist__43049);
arglist__43049 = cljs.core.next(arglist__43049);
var G__42546 = cljs.core.first(arglist__43049);
arglist__43049 = cljs.core.next(arglist__43049);
var G__42547 = cljs.core.first(arglist__43049);
arglist__43049 = cljs.core.next(arglist__43049);
var G__42548 = cljs.core.first(arglist__43049);
arglist__43049 = cljs.core.next(arglist__43049);
var G__42549 = cljs.core.first(arglist__43049);
arglist__43049 = cljs.core.next(arglist__43049);
var G__42550 = cljs.core.first(arglist__43049);
arglist__43049 = cljs.core.next(arglist__43049);
var G__42551 = cljs.core.first(arglist__43049);
arglist__43049 = cljs.core.next(arglist__43049);
var G__42552 = cljs.core.first(arglist__43049);
arglist__43049 = cljs.core.next(arglist__43049);
var G__42553 = cljs.core.first(arglist__43049);
arglist__43049 = cljs.core.next(arglist__43049);
var G__42554 = cljs.core.first(arglist__43049);
arglist__43049 = cljs.core.next(arglist__43049);
var G__42555 = cljs.core.first(arglist__43049);
arglist__43049 = cljs.core.next(arglist__43049);
var G__42556 = cljs.core.first(arglist__43049);
arglist__43049 = cljs.core.next(arglist__43049);
var G__42557 = cljs.core.first(arglist__43049);
arglist__43049 = cljs.core.next(arglist__43049);
var G__42558 = cljs.core.first(arglist__43049);
arglist__43049 = cljs.core.next(arglist__43049);
var G__42559 = cljs.core.first(arglist__43049);
var G__42560 = cljs.core.rest(arglist__43049);
return sci$impl$fns$fun_$_arity_17__delegate(G__42543,G__42544,G__42545,G__42546,G__42547,G__42548,G__42549,G__42550,G__42551,G__42552,G__42553,G__42554,G__42555,G__42556,G__42557,G__42558,G__42559,G__42560);
});
sci$impl$fns$fun_$_arity_17.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_17__delegate;
return sci$impl$fns$fun_$_arity_17;
})()
;

break;
case (18):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_18__delegate = function (G__42561,G__42562,G__42563,G__42564,G__42565,G__42566,G__42567,G__42568,G__42569,G__42570,G__42571,G__42572,G__42573,G__42574,G__42575,G__42576,G__42577,G__42578,G__42579){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42561);

(invoc_array[(1)] = G__42562);

(invoc_array[(2)] = G__42563);

(invoc_array[(3)] = G__42564);

(invoc_array[(4)] = G__42565);

(invoc_array[(5)] = G__42566);

(invoc_array[(6)] = G__42567);

(invoc_array[(7)] = G__42568);

(invoc_array[(8)] = G__42569);

(invoc_array[(9)] = G__42570);

(invoc_array[(10)] = G__42571);

(invoc_array[(11)] = G__42572);

(invoc_array[(12)] = G__42573);

(invoc_array[(13)] = G__42574);

(invoc_array[(14)] = G__42575);

(invoc_array[(15)] = G__42576);

(invoc_array[(16)] = G__42577);

(invoc_array[(17)] = G__42578);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42579);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_18 = function (G__42561,G__42562,G__42563,G__42564,G__42565,G__42566,G__42567,G__42568,G__42569,G__42570,G__42571,G__42572,G__42573,G__42574,G__42575,G__42576,G__42577,G__42578,var_args){
var G__42579 = null;
if (arguments.length > 18) {
var G__43055__i = 0, G__43055__a = new Array(arguments.length -  18);
while (G__43055__i < G__43055__a.length) {G__43055__a[G__43055__i] = arguments[G__43055__i + 18]; ++G__43055__i;}
  G__42579 = new cljs.core.IndexedSeq(G__43055__a,0,null);
} 
return sci$impl$fns$fun_$_arity_18__delegate.call(this,G__42561,G__42562,G__42563,G__42564,G__42565,G__42566,G__42567,G__42568,G__42569,G__42570,G__42571,G__42572,G__42573,G__42574,G__42575,G__42576,G__42577,G__42578,G__42579);};
sci$impl$fns$fun_$_arity_18.cljs$lang$maxFixedArity = 18;
sci$impl$fns$fun_$_arity_18.cljs$lang$applyTo = (function (arglist__43061){
var G__42561 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42562 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42563 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42564 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42565 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42566 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42567 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42568 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42569 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42570 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42571 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42572 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42573 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42574 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42575 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42576 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42577 = cljs.core.first(arglist__43061);
arglist__43061 = cljs.core.next(arglist__43061);
var G__42578 = cljs.core.first(arglist__43061);
var G__42579 = cljs.core.rest(arglist__43061);
return sci$impl$fns$fun_$_arity_18__delegate(G__42561,G__42562,G__42563,G__42564,G__42565,G__42566,G__42567,G__42568,G__42569,G__42570,G__42571,G__42572,G__42573,G__42574,G__42575,G__42576,G__42577,G__42578,G__42579);
});
sci$impl$fns$fun_$_arity_18.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_18__delegate;
return sci$impl$fns$fun_$_arity_18;
})()
;

break;
case (19):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_19__delegate = function (G__42580,G__42581,G__42582,G__42583,G__42584,G__42585,G__42586,G__42587,G__42588,G__42589,G__42590,G__42591,G__42592,G__42593,G__42594,G__42595,G__42596,G__42597,G__42598,G__42599){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42580);

(invoc_array[(1)] = G__42581);

(invoc_array[(2)] = G__42582);

(invoc_array[(3)] = G__42583);

(invoc_array[(4)] = G__42584);

(invoc_array[(5)] = G__42585);

(invoc_array[(6)] = G__42586);

(invoc_array[(7)] = G__42587);

(invoc_array[(8)] = G__42588);

(invoc_array[(9)] = G__42589);

(invoc_array[(10)] = G__42590);

(invoc_array[(11)] = G__42591);

(invoc_array[(12)] = G__42592);

(invoc_array[(13)] = G__42593);

(invoc_array[(14)] = G__42594);

(invoc_array[(15)] = G__42595);

(invoc_array[(16)] = G__42596);

(invoc_array[(17)] = G__42597);

(invoc_array[(18)] = G__42598);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42599);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_19 = function (G__42580,G__42581,G__42582,G__42583,G__42584,G__42585,G__42586,G__42587,G__42588,G__42589,G__42590,G__42591,G__42592,G__42593,G__42594,G__42595,G__42596,G__42597,G__42598,var_args){
var G__42599 = null;
if (arguments.length > 19) {
var G__43071__i = 0, G__43071__a = new Array(arguments.length -  19);
while (G__43071__i < G__43071__a.length) {G__43071__a[G__43071__i] = arguments[G__43071__i + 19]; ++G__43071__i;}
  G__42599 = new cljs.core.IndexedSeq(G__43071__a,0,null);
} 
return sci$impl$fns$fun_$_arity_19__delegate.call(this,G__42580,G__42581,G__42582,G__42583,G__42584,G__42585,G__42586,G__42587,G__42588,G__42589,G__42590,G__42591,G__42592,G__42593,G__42594,G__42595,G__42596,G__42597,G__42598,G__42599);};
sci$impl$fns$fun_$_arity_19.cljs$lang$maxFixedArity = 19;
sci$impl$fns$fun_$_arity_19.cljs$lang$applyTo = (function (arglist__43073){
var G__42580 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42581 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42582 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42583 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42584 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42585 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42586 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42587 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42588 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42589 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42590 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42591 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42592 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42593 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42594 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42595 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42596 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42597 = cljs.core.first(arglist__43073);
arglist__43073 = cljs.core.next(arglist__43073);
var G__42598 = cljs.core.first(arglist__43073);
var G__42599 = cljs.core.rest(arglist__43073);
return sci$impl$fns$fun_$_arity_19__delegate(G__42580,G__42581,G__42582,G__42583,G__42584,G__42585,G__42586,G__42587,G__42588,G__42589,G__42590,G__42591,G__42592,G__42593,G__42594,G__42595,G__42596,G__42597,G__42598,G__42599);
});
sci$impl$fns$fun_$_arity_19.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_19__delegate;
return sci$impl$fns$fun_$_arity_19;
})()
;

break;
case (20):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_20__delegate = function (G__42600,G__42601,G__42602,G__42603,G__42604,G__42605,G__42606,G__42607,G__42608,G__42609,G__42610,G__42611,G__42612,G__42613,G__42614,G__42615,G__42616,G__42617,G__42618,G__42619,G__42620){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42600);

(invoc_array[(1)] = G__42601);

(invoc_array[(2)] = G__42602);

(invoc_array[(3)] = G__42603);

(invoc_array[(4)] = G__42604);

(invoc_array[(5)] = G__42605);

(invoc_array[(6)] = G__42606);

(invoc_array[(7)] = G__42607);

(invoc_array[(8)] = G__42608);

(invoc_array[(9)] = G__42609);

(invoc_array[(10)] = G__42610);

(invoc_array[(11)] = G__42611);

(invoc_array[(12)] = G__42612);

(invoc_array[(13)] = G__42613);

(invoc_array[(14)] = G__42614);

(invoc_array[(15)] = G__42615);

(invoc_array[(16)] = G__42616);

(invoc_array[(17)] = G__42617);

(invoc_array[(18)] = G__42618);

(invoc_array[(19)] = G__42619);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__42620);

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_20 = function (G__42600,G__42601,G__42602,G__42603,G__42604,G__42605,G__42606,G__42607,G__42608,G__42609,G__42610,G__42611,G__42612,G__42613,G__42614,G__42615,G__42616,G__42617,G__42618,G__42619,var_args){
var G__42620 = null;
if (arguments.length > 20) {
var G__43085__i = 0, G__43085__a = new Array(arguments.length -  20);
while (G__43085__i < G__43085__a.length) {G__43085__a[G__43085__i] = arguments[G__43085__i + 20]; ++G__43085__i;}
  G__42620 = new cljs.core.IndexedSeq(G__43085__a,0,null);
} 
return sci$impl$fns$fun_$_arity_20__delegate.call(this,G__42600,G__42601,G__42602,G__42603,G__42604,G__42605,G__42606,G__42607,G__42608,G__42609,G__42610,G__42611,G__42612,G__42613,G__42614,G__42615,G__42616,G__42617,G__42618,G__42619,G__42620);};
sci$impl$fns$fun_$_arity_20.cljs$lang$maxFixedArity = 20;
sci$impl$fns$fun_$_arity_20.cljs$lang$applyTo = (function (arglist__43087){
var G__42600 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42601 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42602 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42603 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42604 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42605 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42606 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42607 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42608 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42609 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42610 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42611 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42612 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42613 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42614 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42615 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42616 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42617 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42618 = cljs.core.first(arglist__43087);
arglist__43087 = cljs.core.next(arglist__43087);
var G__42619 = cljs.core.first(arglist__43087);
var G__42620 = cljs.core.rest(arglist__43087);
return sci$impl$fns$fun_$_arity_20__delegate(G__42600,G__42601,G__42602,G__42603,G__42604,G__42605,G__42606,G__42607,G__42608,G__42609,G__42610,G__42611,G__42612,G__42613,G__42614,G__42615,G__42616,G__42617,G__42618,G__42619,G__42620);
});
sci$impl$fns$fun_$_arity_20.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_20__delegate;
return sci$impl$fns$fun_$_arity_20;
})()
;

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__42382))));

}
})():(function (){var G__42621 = fixed_arity;
switch (G__42621) {
case (0):
var recur__41321__auto__ = sci.impl.utils.recur;
var interrupt_fn__41322__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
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
if((interrupt_fn__41322__auto__ == null)){
} else {
(interrupt_fn__41322__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41322__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41322__auto__.call(null));
}

var ret__41323__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41321__auto__ === ret__41323__auto__)){
continue;
} else {
return ret__41323__auto__;
}
break;
}
});

break;
case (1):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_1(G__42622){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42622);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (2):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_2(G__42623,G__42624){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42623);

(invoc_array[(1)] = G__42624);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (3):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_3(G__42625,G__42626,G__42627){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42625);

(invoc_array[(1)] = G__42626);

(invoc_array[(2)] = G__42627);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (4):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_4(G__42628,G__42629,G__42630,G__42631){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42628);

(invoc_array[(1)] = G__42629);

(invoc_array[(2)] = G__42630);

(invoc_array[(3)] = G__42631);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (5):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_5(G__42632,G__42633,G__42634,G__42635,G__42636){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42632);

(invoc_array[(1)] = G__42633);

(invoc_array[(2)] = G__42634);

(invoc_array[(3)] = G__42635);

(invoc_array[(4)] = G__42636);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (6):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_6(G__42637,G__42638,G__42639,G__42640,G__42641,G__42642){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42637);

(invoc_array[(1)] = G__42638);

(invoc_array[(2)] = G__42639);

(invoc_array[(3)] = G__42640);

(invoc_array[(4)] = G__42641);

(invoc_array[(5)] = G__42642);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (7):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_7(G__42643,G__42644,G__42645,G__42646,G__42647,G__42648,G__42649){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42643);

(invoc_array[(1)] = G__42644);

(invoc_array[(2)] = G__42645);

(invoc_array[(3)] = G__42646);

(invoc_array[(4)] = G__42647);

(invoc_array[(5)] = G__42648);

(invoc_array[(6)] = G__42649);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (8):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_8(G__42652,G__42653,G__42654,G__42655,G__42656,G__42657,G__42658,G__42659){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42652);

(invoc_array[(1)] = G__42653);

(invoc_array[(2)] = G__42654);

(invoc_array[(3)] = G__42655);

(invoc_array[(4)] = G__42656);

(invoc_array[(5)] = G__42657);

(invoc_array[(6)] = G__42658);

(invoc_array[(7)] = G__42659);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (9):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_9(G__42660,G__42661,G__42662,G__42663,G__42664,G__42665,G__42666,G__42667,G__42668){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42660);

(invoc_array[(1)] = G__42661);

(invoc_array[(2)] = G__42662);

(invoc_array[(3)] = G__42663);

(invoc_array[(4)] = G__42664);

(invoc_array[(5)] = G__42665);

(invoc_array[(6)] = G__42666);

(invoc_array[(7)] = G__42667);

(invoc_array[(8)] = G__42668);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (10):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_10(G__42671,G__42672,G__42673,G__42674,G__42675,G__42676,G__42677,G__42678,G__42679,G__42680){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42671);

(invoc_array[(1)] = G__42672);

(invoc_array[(2)] = G__42673);

(invoc_array[(3)] = G__42674);

(invoc_array[(4)] = G__42675);

(invoc_array[(5)] = G__42676);

(invoc_array[(6)] = G__42677);

(invoc_array[(7)] = G__42678);

(invoc_array[(8)] = G__42679);

(invoc_array[(9)] = G__42680);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (11):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_11(G__42681,G__42682,G__42683,G__42684,G__42685,G__42686,G__42687,G__42688,G__42689,G__42690,G__42691){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42681);

(invoc_array[(1)] = G__42682);

(invoc_array[(2)] = G__42683);

(invoc_array[(3)] = G__42684);

(invoc_array[(4)] = G__42685);

(invoc_array[(5)] = G__42686);

(invoc_array[(6)] = G__42687);

(invoc_array[(7)] = G__42688);

(invoc_array[(8)] = G__42689);

(invoc_array[(9)] = G__42690);

(invoc_array[(10)] = G__42691);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (12):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_12(G__42692,G__42693,G__42694,G__42695,G__42696,G__42697,G__42698,G__42699,G__42700,G__42701,G__42702,G__42703){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42692);

(invoc_array[(1)] = G__42693);

(invoc_array[(2)] = G__42694);

(invoc_array[(3)] = G__42695);

(invoc_array[(4)] = G__42696);

(invoc_array[(5)] = G__42697);

(invoc_array[(6)] = G__42698);

(invoc_array[(7)] = G__42699);

(invoc_array[(8)] = G__42700);

(invoc_array[(9)] = G__42701);

(invoc_array[(10)] = G__42702);

(invoc_array[(11)] = G__42703);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (13):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_13(G__42704,G__42705,G__42706,G__42707,G__42708,G__42709,G__42710,G__42711,G__42712,G__42713,G__42714,G__42715,G__42716){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42704);

(invoc_array[(1)] = G__42705);

(invoc_array[(2)] = G__42706);

(invoc_array[(3)] = G__42707);

(invoc_array[(4)] = G__42708);

(invoc_array[(5)] = G__42709);

(invoc_array[(6)] = G__42710);

(invoc_array[(7)] = G__42711);

(invoc_array[(8)] = G__42712);

(invoc_array[(9)] = G__42713);

(invoc_array[(10)] = G__42714);

(invoc_array[(11)] = G__42715);

(invoc_array[(12)] = G__42716);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (14):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_14(G__42717,G__42718,G__42719,G__42720,G__42721,G__42722,G__42723,G__42724,G__42725,G__42726,G__42727,G__42728,G__42729,G__42730){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42717);

(invoc_array[(1)] = G__42718);

(invoc_array[(2)] = G__42719);

(invoc_array[(3)] = G__42720);

(invoc_array[(4)] = G__42721);

(invoc_array[(5)] = G__42722);

(invoc_array[(6)] = G__42723);

(invoc_array[(7)] = G__42724);

(invoc_array[(8)] = G__42725);

(invoc_array[(9)] = G__42726);

(invoc_array[(10)] = G__42727);

(invoc_array[(11)] = G__42728);

(invoc_array[(12)] = G__42729);

(invoc_array[(13)] = G__42730);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (15):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_15(G__42731,G__42732,G__42733,G__42734,G__42735,G__42736,G__42737,G__42738,G__42739,G__42740,G__42741,G__42742,G__42743,G__42744,G__42745){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42731);

(invoc_array[(1)] = G__42732);

(invoc_array[(2)] = G__42733);

(invoc_array[(3)] = G__42734);

(invoc_array[(4)] = G__42735);

(invoc_array[(5)] = G__42736);

(invoc_array[(6)] = G__42737);

(invoc_array[(7)] = G__42738);

(invoc_array[(8)] = G__42739);

(invoc_array[(9)] = G__42740);

(invoc_array[(10)] = G__42741);

(invoc_array[(11)] = G__42742);

(invoc_array[(12)] = G__42743);

(invoc_array[(13)] = G__42744);

(invoc_array[(14)] = G__42745);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (16):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_16(G__42746,G__42747,G__42748,G__42749,G__42750,G__42751,G__42752,G__42753,G__42754,G__42755,G__42756,G__42757,G__42758,G__42759,G__42760,G__42761){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42746);

(invoc_array[(1)] = G__42747);

(invoc_array[(2)] = G__42748);

(invoc_array[(3)] = G__42749);

(invoc_array[(4)] = G__42750);

(invoc_array[(5)] = G__42751);

(invoc_array[(6)] = G__42752);

(invoc_array[(7)] = G__42753);

(invoc_array[(8)] = G__42754);

(invoc_array[(9)] = G__42755);

(invoc_array[(10)] = G__42756);

(invoc_array[(11)] = G__42757);

(invoc_array[(12)] = G__42758);

(invoc_array[(13)] = G__42759);

(invoc_array[(14)] = G__42760);

(invoc_array[(15)] = G__42761);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (17):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_17(G__42763,G__42764,G__42765,G__42766,G__42767,G__42768,G__42769,G__42770,G__42771,G__42772,G__42773,G__42774,G__42775,G__42776,G__42777,G__42778,G__42779){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42763);

(invoc_array[(1)] = G__42764);

(invoc_array[(2)] = G__42765);

(invoc_array[(3)] = G__42766);

(invoc_array[(4)] = G__42767);

(invoc_array[(5)] = G__42768);

(invoc_array[(6)] = G__42769);

(invoc_array[(7)] = G__42770);

(invoc_array[(8)] = G__42771);

(invoc_array[(9)] = G__42772);

(invoc_array[(10)] = G__42773);

(invoc_array[(11)] = G__42774);

(invoc_array[(12)] = G__42775);

(invoc_array[(13)] = G__42776);

(invoc_array[(14)] = G__42777);

(invoc_array[(15)] = G__42778);

(invoc_array[(16)] = G__42779);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (18):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_18(G__42782,G__42783,G__42784,G__42785,G__42786,G__42787,G__42788,G__42789,G__42790,G__42791,G__42792,G__42793,G__42794,G__42795,G__42796,G__42797,G__42798,G__42799){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42782);

(invoc_array[(1)] = G__42783);

(invoc_array[(2)] = G__42784);

(invoc_array[(3)] = G__42785);

(invoc_array[(4)] = G__42786);

(invoc_array[(5)] = G__42787);

(invoc_array[(6)] = G__42788);

(invoc_array[(7)] = G__42789);

(invoc_array[(8)] = G__42790);

(invoc_array[(9)] = G__42791);

(invoc_array[(10)] = G__42792);

(invoc_array[(11)] = G__42793);

(invoc_array[(12)] = G__42794);

(invoc_array[(13)] = G__42795);

(invoc_array[(14)] = G__42796);

(invoc_array[(15)] = G__42797);

(invoc_array[(16)] = G__42798);

(invoc_array[(17)] = G__42799);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (19):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_19(G__42800,G__42801,G__42802,G__42803,G__42804,G__42805,G__42806,G__42807,G__42808,G__42809,G__42810,G__42811,G__42812,G__42813,G__42814,G__42815,G__42816,G__42817,G__42818){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42800);

(invoc_array[(1)] = G__42801);

(invoc_array[(2)] = G__42802);

(invoc_array[(3)] = G__42803);

(invoc_array[(4)] = G__42804);

(invoc_array[(5)] = G__42805);

(invoc_array[(6)] = G__42806);

(invoc_array[(7)] = G__42807);

(invoc_array[(8)] = G__42808);

(invoc_array[(9)] = G__42809);

(invoc_array[(10)] = G__42810);

(invoc_array[(11)] = G__42811);

(invoc_array[(12)] = G__42812);

(invoc_array[(13)] = G__42813);

(invoc_array[(14)] = G__42814);

(invoc_array[(15)] = G__42815);

(invoc_array[(16)] = G__42816);

(invoc_array[(17)] = G__42817);

(invoc_array[(18)] = G__42818);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
}
break;
}
});

break;
case (20):
var recur__41324__auto__ = sci.impl.utils.recur;
var interrupt_fn__41325__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_20(G__42819,G__42820,G__42821,G__42822,G__42823,G__42824,G__42825,G__42826,G__42827,G__42828,G__42829,G__42830,G__42831,G__42832,G__42833,G__42834,G__42835,G__42836,G__42837,G__42838){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__42819);

(invoc_array[(1)] = G__42820);

(invoc_array[(2)] = G__42821);

(invoc_array[(3)] = G__42822);

(invoc_array[(4)] = G__42823);

(invoc_array[(5)] = G__42824);

(invoc_array[(6)] = G__42825);

(invoc_array[(7)] = G__42826);

(invoc_array[(8)] = G__42827);

(invoc_array[(9)] = G__42828);

(invoc_array[(10)] = G__42829);

(invoc_array[(11)] = G__42830);

(invoc_array[(12)] = G__42831);

(invoc_array[(13)] = G__42832);

(invoc_array[(14)] = G__42833);

(invoc_array[(15)] = G__42834);

(invoc_array[(16)] = G__42835);

(invoc_array[(17)] = G__42836);

(invoc_array[(18)] = G__42837);

(invoc_array[(19)] = G__42838);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__41325__auto__ == null)){
} else {
(interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__41325__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__41325__auto__.call(null));
}

var ret__41326__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__41324__auto__ === ret__41326__auto__)){
continue;
} else {
return ret__41326__auto__;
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

var args_43278__$1 = args;
var i_43279 = (0);
while(true){
if((i_43279 < fixed_arity)){
(invoc_array[i_43279] = cljs.core.first(args_43278__$1));

var G__43280 = cljs.core.next(args_43278__$1);
var G__43281 = (i_43279 + (1));
args_43278__$1 = G__43280;
i_43279 = G__43281;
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
var G__43283__i = 0, G__43283__a = new Array(arguments.length -  0);
while (G__43283__i < G__43283__a.length) {G__43283__a[G__43283__i] = arguments[G__43283__i + 0]; ++G__43283__i;}
  args = new cljs.core.IndexedSeq(G__43283__a,0,null);
} 
return sci$impl$fns$fun_$_arity_many__delegate.call(this,args);};
sci$impl$fns$fun_$_arity_many.cljs$lang$maxFixedArity = 0;
sci$impl$fns$fun_$_arity_many.cljs$lang$applyTo = (function (arglist__43285){
var args = cljs.core.seq(arglist__43285);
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
var G__43287__delegate = function (args){
throw (new Error((function (){var arg_count = cljs.core.count(args);
var actual_count = (cljs.core.truth_(macro_QMARK_)?(arg_count - (2)):arg_count);
return (""+"Cannot call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_name)+" with "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(actual_count)+" arguments");
})()));
};
var G__43287 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__43288__i = 0, G__43288__a = new Array(arguments.length -  0);
while (G__43288__i < G__43288__a.length) {G__43288__a[G__43288__i] = arguments[G__43288__i + 0]; ++G__43288__i;}
  args = new cljs.core.IndexedSeq(G__43288__a,0,null);
} 
return G__43287__delegate.call(this,args);};
G__43287.cljs$lang$maxFixedArity = 0;
G__43287.cljs$lang$applyTo = (function (arglist__43289){
var args = cljs.core.seq(arglist__43289);
return G__43287__delegate(args);
});
G__43287.cljs$core$IFn$_invoke$arity$variadic = G__43287__delegate;
return G__43287;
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
var G__43300__delegate = function (a,b,c,d,more){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic((function (){var or__5162__auto__ = find_fn(((4) + cljs.core.count(more)));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return no_arity;
}
})(),a,b,c,d,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more], 0));
};
var G__43300 = function (a,b,c,d,var_args){
var more = null;
if (arguments.length > 4) {
var G__43301__i = 0, G__43301__a = new Array(arguments.length -  4);
while (G__43301__i < G__43301__a.length) {G__43301__a[G__43301__i] = arguments[G__43301__i + 4]; ++G__43301__i;}
  more = new cljs.core.IndexedSeq(G__43301__a,0,null);
} 
return G__43300__delegate.call(this,a,b,c,d,more);};
G__43300.cljs$lang$maxFixedArity = 4;
G__43300.cljs$lang$applyTo = (function (arglist__43302){
var a = cljs.core.first(arglist__43302);
arglist__43302 = cljs.core.next(arglist__43302);
var b = cljs.core.first(arglist__43302);
arglist__43302 = cljs.core.next(arglist__43302);
var c = cljs.core.first(arglist__43302);
arglist__43302 = cljs.core.next(arglist__43302);
var d = cljs.core.first(arglist__43302);
var more = cljs.core.rest(arglist__43302);
return G__43300__delegate(a,b,c,d,more);
});
G__43300.cljs$core$IFn$_invoke$arity$variadic = G__43300__delegate;
return G__43300;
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
var G__43303 = null;
if (arguments.length > 4) {
var G__43304__i = 0, G__43304__a = new Array(arguments.length -  4);
while (G__43304__i < G__43304__a.length) {G__43304__a[G__43304__i] = arguments[G__43304__i + 4]; ++G__43304__i;}
G__43303 = new cljs.core.IndexedSeq(G__43304__a,0,null);
}
return sci$impl$fns$multi_arity_dispatch_$_multi_arity__5.cljs$core$IFn$_invoke$arity$variadic(a,b,c,d, G__43303);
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
var G__43305 = cljs.core.next(params__$1);
var G__43306 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new_params,cljs.core.first(params__$1));
var G__43307 = lets;
params__$1 = G__43305;
new_params = G__43306;
lets = G__43307;
continue;
} else {
var gparam = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("p__");
var G__43308 = cljs.core.next(params__$1);
var G__43309 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new_params,gparam);
var G__43310 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(lets,cljs.core.first(params__$1)),gparam);
params__$1 = G__43308;
new_params = G__43309;
lets = G__43310;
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
var len__5897__auto___43311 = arguments.length;
var i__5898__auto___43312 = (0);
while(true){
if((i__5898__auto___43312 < len__5897__auto___43311)){
args__5903__auto__.push((arguments[i__5898__auto___43312]));

var G__43313 = (i__5898__auto___43312 + (1));
i__5898__auto___43312 = G__43313;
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
var fn_STAR__sym = (function (){var G__42855 = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"fn*","fn*",-752876845,null));
if(cljs.core.truth_(fn_sym_meta)){
return cljs.core.with_meta(G__42855,fn_sym_meta);
} else {
return G__42855;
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

var vec__42859 = sig;
var seq__42860 = cljs.core.seq(vec__42859);
var first__42861 = cljs.core.first(seq__42860);
var seq__42860__$1 = cljs.core.next(seq__42860);
var params = first__42861;
var body = seq__42860__$1;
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
(sci.impl.fns.fn_STAR__STAR_.cljs$lang$applyTo = (function (seq42850){
var G__42851 = cljs.core.first(seq42850);
var seq42850__$1 = cljs.core.next(seq42850);
var G__42852 = cljs.core.first(seq42850__$1);
var seq42850__$2 = cljs.core.next(seq42850__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__42851,G__42852,seq42850__$2);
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
var G__43338 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,cljs.core.identity(asig(cljs.core.first(fdecls))));
var G__43339 = cljs.core.next(fdecls);
ret = G__43338;
fdecls = G__43339;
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
var len__5897__auto___43349 = arguments.length;
var i__5898__auto___43350 = (0);
while(true){
if((i__5898__auto___43350 < len__5897__auto___43349)){
args__5903__auto__.push((arguments[i__5898__auto___43350]));

var G__43351 = (i__5898__auto___43350 + (1));
i__5898__auto___43350 = G__43351;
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
})())?cljs.core.with_meta(expr,(function (){var G__42901 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("sci.impl","fn","sci.impl/fn",1695180073),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"macro","macro",-867863404),macro_QMARK_,new cljs.core.Keyword(null,"fn-name","fn-name",-766594004),name], null)], null);
if(cljs.core.truth_(async_QMARK_)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__42901,new cljs.core.Keyword(null,"async","async",1050769601),true);
} else {
return G__42901;
}
})()):expr),null,(1),null)),(2),null)),(3),null));
return expr__$1;
}));

(sci.impl.fns.defn_STAR_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(sci.impl.fns.defn_STAR_.cljs$lang$applyTo = (function (seq42882){
var G__42883 = cljs.core.first(seq42882);
var seq42882__$1 = cljs.core.next(seq42882);
var G__42884 = cljs.core.first(seq42882__$1);
var seq42882__$2 = cljs.core.next(seq42882__$1);
var G__42885 = cljs.core.first(seq42882__$2);
var seq42882__$3 = cljs.core.next(seq42882__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__42883,G__42884,G__42885,seq42882__$3);
}));

sci.impl.fns.defmacro_STAR_ = (function sci$impl$fns$defmacro_STAR_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43432 = arguments.length;
var i__5898__auto___43433 = (0);
while(true){
if((i__5898__auto___43433 < len__5897__auto___43432)){
args__5903__auto__.push((arguments[i__5898__auto___43433]));

var G__43434 = (i__5898__auto___43433 + (1));
i__5898__auto___43433 = G__43434;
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
var G__43435 = cljs.core.cons(f,p);
var G__43436 = cljs.core.next(args__$1);
p = G__43435;
args__$1 = G__43436;
continue;
} else {
if(cljs.core.map_QMARK_(f)){
var G__43437 = cljs.core.cons(f,p);
var G__43438 = cljs.core.next(args__$1);
p = G__43437;
args__$1 = G__43438;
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
var G__43439 = cljs.core.next(fd);
fd = G__43439;
continue;
} else {
if(cljs.core.map_QMARK_(cljs.core.first(fd))){
var G__43440 = cljs.core.next(fd);
fd = G__43440;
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
var G__43441 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,add_implicit_args(d));
var G__43442 = cljs.core.next(ds);
acc = G__43441;
ds = G__43442;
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
var G__43443 = cljs.core.next(p);
var G__43444 = cljs.core.cons(cljs.core.first(p),d);
p = G__43443;
d = G__43444;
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
(sci.impl.fns.defmacro_STAR_.cljs$lang$applyTo = (function (seq42909){
var G__42910 = cljs.core.first(seq42909);
var seq42909__$1 = cljs.core.next(seq42909);
var G__42911 = cljs.core.first(seq42909__$1);
var seq42909__$2 = cljs.core.next(seq42909__$1);
var G__42912 = cljs.core.first(seq42909__$2);
var seq42909__$3 = cljs.core.next(seq42909__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__42910,G__42911,G__42912,seq42909__$3);
}));


//# sourceMappingURL=sci.impl.fns.js.map
