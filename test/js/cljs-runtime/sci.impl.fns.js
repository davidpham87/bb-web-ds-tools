import "./cljs_env.js";
import "./cljs.core.js";
import "./sci.impl.macros.js";
import "./sci.impl.types.js";
import "./sci.impl.utils.js";
goog.provide('sci.impl.fns');
sci.impl.fns.this_as_sentinel = ({});
sci.impl.fns.fun = (function sci$impl$fns$fun(ctx,enclosed_array,_fn_body,fn_name,macro_QMARK_,fixed_arity,enclosed__GT_invocation,body,invoc_size,nsm,vararg_idx,this_as_idx){
var f = (cljs.core.truth_(vararg_idx)?(function (){var G__36287 = fixed_arity;
switch (G__36287) {
case (0):
var recur__35323__auto__ = sci.impl.utils.recur;
var interrupt_fn__35324__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_0__delegate = function (G__36288){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36288);

while(true){
if((interrupt_fn__35324__auto__ == null)){
} else {
(interrupt_fn__35324__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35324__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35324__auto__.call(null));
}

var ret__35325__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35323__auto__ === ret__35325__auto__)){
continue;
} else {
return ret__35325__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_0 = function (var_args){
var G__36288 = null;
if (arguments.length > 0) {
var G__37124__i = 0, G__37124__a = new Array(arguments.length -  0);
while (G__37124__i < G__37124__a.length) {G__37124__a[G__37124__i] = arguments[G__37124__i + 0]; ++G__37124__i;}
  G__36288 = new cljs.core.IndexedSeq(G__37124__a,0,null);
} 
return sci$impl$fns$fun_$_arity_0__delegate.call(this,G__36288);};
sci$impl$fns$fun_$_arity_0.cljs$lang$maxFixedArity = 0;
sci$impl$fns$fun_$_arity_0.cljs$lang$applyTo = (function (arglist__37125){
var G__36288 = cljs.core.seq(arglist__37125);
return sci$impl$fns$fun_$_arity_0__delegate(G__36288);
});
sci$impl$fns$fun_$_arity_0.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_0__delegate;
return sci$impl$fns$fun_$_arity_0;
})()
;

break;
case (1):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_1__delegate = function (G__36289,G__36290){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36289);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36290);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_1 = function (G__36289,var_args){
var G__36290 = null;
if (arguments.length > 1) {
var G__37129__i = 0, G__37129__a = new Array(arguments.length -  1);
while (G__37129__i < G__37129__a.length) {G__37129__a[G__37129__i] = arguments[G__37129__i + 1]; ++G__37129__i;}
  G__36290 = new cljs.core.IndexedSeq(G__37129__a,0,null);
} 
return sci$impl$fns$fun_$_arity_1__delegate.call(this,G__36289,G__36290);};
sci$impl$fns$fun_$_arity_1.cljs$lang$maxFixedArity = 1;
sci$impl$fns$fun_$_arity_1.cljs$lang$applyTo = (function (arglist__37130){
var G__36289 = cljs.core.first(arglist__37130);
var G__36290 = cljs.core.rest(arglist__37130);
return sci$impl$fns$fun_$_arity_1__delegate(G__36289,G__36290);
});
sci$impl$fns$fun_$_arity_1.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_1__delegate;
return sci$impl$fns$fun_$_arity_1;
})()
;

break;
case (2):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_2__delegate = function (G__36294,G__36295,G__36296){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36294);

(invoc_array[(1)] = G__36295);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36296);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_2 = function (G__36294,G__36295,var_args){
var G__36296 = null;
if (arguments.length > 2) {
var G__37134__i = 0, G__37134__a = new Array(arguments.length -  2);
while (G__37134__i < G__37134__a.length) {G__37134__a[G__37134__i] = arguments[G__37134__i + 2]; ++G__37134__i;}
  G__36296 = new cljs.core.IndexedSeq(G__37134__a,0,null);
} 
return sci$impl$fns$fun_$_arity_2__delegate.call(this,G__36294,G__36295,G__36296);};
sci$impl$fns$fun_$_arity_2.cljs$lang$maxFixedArity = 2;
sci$impl$fns$fun_$_arity_2.cljs$lang$applyTo = (function (arglist__37135){
var G__36294 = cljs.core.first(arglist__37135);
arglist__37135 = cljs.core.next(arglist__37135);
var G__36295 = cljs.core.first(arglist__37135);
var G__36296 = cljs.core.rest(arglist__37135);
return sci$impl$fns$fun_$_arity_2__delegate(G__36294,G__36295,G__36296);
});
sci$impl$fns$fun_$_arity_2.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_2__delegate;
return sci$impl$fns$fun_$_arity_2;
})()
;

break;
case (3):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_3__delegate = function (G__36297,G__36298,G__36299,G__36300){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36297);

(invoc_array[(1)] = G__36298);

(invoc_array[(2)] = G__36299);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36300);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_3 = function (G__36297,G__36298,G__36299,var_args){
var G__36300 = null;
if (arguments.length > 3) {
var G__37137__i = 0, G__37137__a = new Array(arguments.length -  3);
while (G__37137__i < G__37137__a.length) {G__37137__a[G__37137__i] = arguments[G__37137__i + 3]; ++G__37137__i;}
  G__36300 = new cljs.core.IndexedSeq(G__37137__a,0,null);
} 
return sci$impl$fns$fun_$_arity_3__delegate.call(this,G__36297,G__36298,G__36299,G__36300);};
sci$impl$fns$fun_$_arity_3.cljs$lang$maxFixedArity = 3;
sci$impl$fns$fun_$_arity_3.cljs$lang$applyTo = (function (arglist__37138){
var G__36297 = cljs.core.first(arglist__37138);
arglist__37138 = cljs.core.next(arglist__37138);
var G__36298 = cljs.core.first(arglist__37138);
arglist__37138 = cljs.core.next(arglist__37138);
var G__36299 = cljs.core.first(arglist__37138);
var G__36300 = cljs.core.rest(arglist__37138);
return sci$impl$fns$fun_$_arity_3__delegate(G__36297,G__36298,G__36299,G__36300);
});
sci$impl$fns$fun_$_arity_3.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_3__delegate;
return sci$impl$fns$fun_$_arity_3;
})()
;

break;
case (4):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_4__delegate = function (G__36301,G__36302,G__36303,G__36304,G__36305){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36301);

(invoc_array[(1)] = G__36302);

(invoc_array[(2)] = G__36303);

(invoc_array[(3)] = G__36304);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36305);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_4 = function (G__36301,G__36302,G__36303,G__36304,var_args){
var G__36305 = null;
if (arguments.length > 4) {
var G__37142__i = 0, G__37142__a = new Array(arguments.length -  4);
while (G__37142__i < G__37142__a.length) {G__37142__a[G__37142__i] = arguments[G__37142__i + 4]; ++G__37142__i;}
  G__36305 = new cljs.core.IndexedSeq(G__37142__a,0,null);
} 
return sci$impl$fns$fun_$_arity_4__delegate.call(this,G__36301,G__36302,G__36303,G__36304,G__36305);};
sci$impl$fns$fun_$_arity_4.cljs$lang$maxFixedArity = 4;
sci$impl$fns$fun_$_arity_4.cljs$lang$applyTo = (function (arglist__37143){
var G__36301 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36302 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36303 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36304 = cljs.core.first(arglist__37143);
var G__36305 = cljs.core.rest(arglist__37143);
return sci$impl$fns$fun_$_arity_4__delegate(G__36301,G__36302,G__36303,G__36304,G__36305);
});
sci$impl$fns$fun_$_arity_4.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_4__delegate;
return sci$impl$fns$fun_$_arity_4;
})()
;

break;
case (5):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_5__delegate = function (G__36312,G__36313,G__36314,G__36315,G__36316,G__36317){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36312);

(invoc_array[(1)] = G__36313);

(invoc_array[(2)] = G__36314);

(invoc_array[(3)] = G__36315);

(invoc_array[(4)] = G__36316);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36317);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_5 = function (G__36312,G__36313,G__36314,G__36315,G__36316,var_args){
var G__36317 = null;
if (arguments.length > 5) {
var G__37144__i = 0, G__37144__a = new Array(arguments.length -  5);
while (G__37144__i < G__37144__a.length) {G__37144__a[G__37144__i] = arguments[G__37144__i + 5]; ++G__37144__i;}
  G__36317 = new cljs.core.IndexedSeq(G__37144__a,0,null);
} 
return sci$impl$fns$fun_$_arity_5__delegate.call(this,G__36312,G__36313,G__36314,G__36315,G__36316,G__36317);};
sci$impl$fns$fun_$_arity_5.cljs$lang$maxFixedArity = 5;
sci$impl$fns$fun_$_arity_5.cljs$lang$applyTo = (function (arglist__37145){
var G__36312 = cljs.core.first(arglist__37145);
arglist__37145 = cljs.core.next(arglist__37145);
var G__36313 = cljs.core.first(arglist__37145);
arglist__37145 = cljs.core.next(arglist__37145);
var G__36314 = cljs.core.first(arglist__37145);
arglist__37145 = cljs.core.next(arglist__37145);
var G__36315 = cljs.core.first(arglist__37145);
arglist__37145 = cljs.core.next(arglist__37145);
var G__36316 = cljs.core.first(arglist__37145);
var G__36317 = cljs.core.rest(arglist__37145);
return sci$impl$fns$fun_$_arity_5__delegate(G__36312,G__36313,G__36314,G__36315,G__36316,G__36317);
});
sci$impl$fns$fun_$_arity_5.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_5__delegate;
return sci$impl$fns$fun_$_arity_5;
})()
;

break;
case (6):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_6__delegate = function (G__36318,G__36319,G__36320,G__36321,G__36322,G__36323,G__36324){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36318);

(invoc_array[(1)] = G__36319);

(invoc_array[(2)] = G__36320);

(invoc_array[(3)] = G__36321);

(invoc_array[(4)] = G__36322);

(invoc_array[(5)] = G__36323);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36324);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_6 = function (G__36318,G__36319,G__36320,G__36321,G__36322,G__36323,var_args){
var G__36324 = null;
if (arguments.length > 6) {
var G__37149__i = 0, G__37149__a = new Array(arguments.length -  6);
while (G__37149__i < G__37149__a.length) {G__37149__a[G__37149__i] = arguments[G__37149__i + 6]; ++G__37149__i;}
  G__36324 = new cljs.core.IndexedSeq(G__37149__a,0,null);
} 
return sci$impl$fns$fun_$_arity_6__delegate.call(this,G__36318,G__36319,G__36320,G__36321,G__36322,G__36323,G__36324);};
sci$impl$fns$fun_$_arity_6.cljs$lang$maxFixedArity = 6;
sci$impl$fns$fun_$_arity_6.cljs$lang$applyTo = (function (arglist__37150){
var G__36318 = cljs.core.first(arglist__37150);
arglist__37150 = cljs.core.next(arglist__37150);
var G__36319 = cljs.core.first(arglist__37150);
arglist__37150 = cljs.core.next(arglist__37150);
var G__36320 = cljs.core.first(arglist__37150);
arglist__37150 = cljs.core.next(arglist__37150);
var G__36321 = cljs.core.first(arglist__37150);
arglist__37150 = cljs.core.next(arglist__37150);
var G__36322 = cljs.core.first(arglist__37150);
arglist__37150 = cljs.core.next(arglist__37150);
var G__36323 = cljs.core.first(arglist__37150);
var G__36324 = cljs.core.rest(arglist__37150);
return sci$impl$fns$fun_$_arity_6__delegate(G__36318,G__36319,G__36320,G__36321,G__36322,G__36323,G__36324);
});
sci$impl$fns$fun_$_arity_6.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_6__delegate;
return sci$impl$fns$fun_$_arity_6;
})()
;

break;
case (7):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_7__delegate = function (G__36325,G__36326,G__36327,G__36328,G__36329,G__36330,G__36331,G__36332){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36325);

(invoc_array[(1)] = G__36326);

(invoc_array[(2)] = G__36327);

(invoc_array[(3)] = G__36328);

(invoc_array[(4)] = G__36329);

(invoc_array[(5)] = G__36330);

(invoc_array[(6)] = G__36331);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36332);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_7 = function (G__36325,G__36326,G__36327,G__36328,G__36329,G__36330,G__36331,var_args){
var G__36332 = null;
if (arguments.length > 7) {
var G__37152__i = 0, G__37152__a = new Array(arguments.length -  7);
while (G__37152__i < G__37152__a.length) {G__37152__a[G__37152__i] = arguments[G__37152__i + 7]; ++G__37152__i;}
  G__36332 = new cljs.core.IndexedSeq(G__37152__a,0,null);
} 
return sci$impl$fns$fun_$_arity_7__delegate.call(this,G__36325,G__36326,G__36327,G__36328,G__36329,G__36330,G__36331,G__36332);};
sci$impl$fns$fun_$_arity_7.cljs$lang$maxFixedArity = 7;
sci$impl$fns$fun_$_arity_7.cljs$lang$applyTo = (function (arglist__37153){
var G__36325 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36326 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36327 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36328 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36329 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36330 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36331 = cljs.core.first(arglist__37153);
var G__36332 = cljs.core.rest(arglist__37153);
return sci$impl$fns$fun_$_arity_7__delegate(G__36325,G__36326,G__36327,G__36328,G__36329,G__36330,G__36331,G__36332);
});
sci$impl$fns$fun_$_arity_7.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_7__delegate;
return sci$impl$fns$fun_$_arity_7;
})()
;

break;
case (8):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_8__delegate = function (G__36335,G__36336,G__36337,G__36338,G__36339,G__36340,G__36341,G__36342,G__36343){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36335);

(invoc_array[(1)] = G__36336);

(invoc_array[(2)] = G__36337);

(invoc_array[(3)] = G__36338);

(invoc_array[(4)] = G__36339);

(invoc_array[(5)] = G__36340);

(invoc_array[(6)] = G__36341);

(invoc_array[(7)] = G__36342);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36343);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_8 = function (G__36335,G__36336,G__36337,G__36338,G__36339,G__36340,G__36341,G__36342,var_args){
var G__36343 = null;
if (arguments.length > 8) {
var G__37154__i = 0, G__37154__a = new Array(arguments.length -  8);
while (G__37154__i < G__37154__a.length) {G__37154__a[G__37154__i] = arguments[G__37154__i + 8]; ++G__37154__i;}
  G__36343 = new cljs.core.IndexedSeq(G__37154__a,0,null);
} 
return sci$impl$fns$fun_$_arity_8__delegate.call(this,G__36335,G__36336,G__36337,G__36338,G__36339,G__36340,G__36341,G__36342,G__36343);};
sci$impl$fns$fun_$_arity_8.cljs$lang$maxFixedArity = 8;
sci$impl$fns$fun_$_arity_8.cljs$lang$applyTo = (function (arglist__37155){
var G__36335 = cljs.core.first(arglist__37155);
arglist__37155 = cljs.core.next(arglist__37155);
var G__36336 = cljs.core.first(arglist__37155);
arglist__37155 = cljs.core.next(arglist__37155);
var G__36337 = cljs.core.first(arglist__37155);
arglist__37155 = cljs.core.next(arglist__37155);
var G__36338 = cljs.core.first(arglist__37155);
arglist__37155 = cljs.core.next(arglist__37155);
var G__36339 = cljs.core.first(arglist__37155);
arglist__37155 = cljs.core.next(arglist__37155);
var G__36340 = cljs.core.first(arglist__37155);
arglist__37155 = cljs.core.next(arglist__37155);
var G__36341 = cljs.core.first(arglist__37155);
arglist__37155 = cljs.core.next(arglist__37155);
var G__36342 = cljs.core.first(arglist__37155);
var G__36343 = cljs.core.rest(arglist__37155);
return sci$impl$fns$fun_$_arity_8__delegate(G__36335,G__36336,G__36337,G__36338,G__36339,G__36340,G__36341,G__36342,G__36343);
});
sci$impl$fns$fun_$_arity_8.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_8__delegate;
return sci$impl$fns$fun_$_arity_8;
})()
;

break;
case (9):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_9__delegate = function (G__36344,G__36345,G__36346,G__36347,G__36348,G__36349,G__36350,G__36351,G__36352,G__36353){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36344);

(invoc_array[(1)] = G__36345);

(invoc_array[(2)] = G__36346);

(invoc_array[(3)] = G__36347);

(invoc_array[(4)] = G__36348);

(invoc_array[(5)] = G__36349);

(invoc_array[(6)] = G__36350);

(invoc_array[(7)] = G__36351);

(invoc_array[(8)] = G__36352);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36353);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_9 = function (G__36344,G__36345,G__36346,G__36347,G__36348,G__36349,G__36350,G__36351,G__36352,var_args){
var G__36353 = null;
if (arguments.length > 9) {
var G__37159__i = 0, G__37159__a = new Array(arguments.length -  9);
while (G__37159__i < G__37159__a.length) {G__37159__a[G__37159__i] = arguments[G__37159__i + 9]; ++G__37159__i;}
  G__36353 = new cljs.core.IndexedSeq(G__37159__a,0,null);
} 
return sci$impl$fns$fun_$_arity_9__delegate.call(this,G__36344,G__36345,G__36346,G__36347,G__36348,G__36349,G__36350,G__36351,G__36352,G__36353);};
sci$impl$fns$fun_$_arity_9.cljs$lang$maxFixedArity = 9;
sci$impl$fns$fun_$_arity_9.cljs$lang$applyTo = (function (arglist__37160){
var G__36344 = cljs.core.first(arglist__37160);
arglist__37160 = cljs.core.next(arglist__37160);
var G__36345 = cljs.core.first(arglist__37160);
arglist__37160 = cljs.core.next(arglist__37160);
var G__36346 = cljs.core.first(arglist__37160);
arglist__37160 = cljs.core.next(arglist__37160);
var G__36347 = cljs.core.first(arglist__37160);
arglist__37160 = cljs.core.next(arglist__37160);
var G__36348 = cljs.core.first(arglist__37160);
arglist__37160 = cljs.core.next(arglist__37160);
var G__36349 = cljs.core.first(arglist__37160);
arglist__37160 = cljs.core.next(arglist__37160);
var G__36350 = cljs.core.first(arglist__37160);
arglist__37160 = cljs.core.next(arglist__37160);
var G__36351 = cljs.core.first(arglist__37160);
arglist__37160 = cljs.core.next(arglist__37160);
var G__36352 = cljs.core.first(arglist__37160);
var G__36353 = cljs.core.rest(arglist__37160);
return sci$impl$fns$fun_$_arity_9__delegate(G__36344,G__36345,G__36346,G__36347,G__36348,G__36349,G__36350,G__36351,G__36352,G__36353);
});
sci$impl$fns$fun_$_arity_9.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_9__delegate;
return sci$impl$fns$fun_$_arity_9;
})()
;

break;
case (10):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_10__delegate = function (G__36362,G__36363,G__36364,G__36365,G__36366,G__36367,G__36368,G__36369,G__36370,G__36371,G__36372){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36362);

(invoc_array[(1)] = G__36363);

(invoc_array[(2)] = G__36364);

(invoc_array[(3)] = G__36365);

(invoc_array[(4)] = G__36366);

(invoc_array[(5)] = G__36367);

(invoc_array[(6)] = G__36368);

(invoc_array[(7)] = G__36369);

(invoc_array[(8)] = G__36370);

(invoc_array[(9)] = G__36371);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36372);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_10 = function (G__36362,G__36363,G__36364,G__36365,G__36366,G__36367,G__36368,G__36369,G__36370,G__36371,var_args){
var G__36372 = null;
if (arguments.length > 10) {
var G__37161__i = 0, G__37161__a = new Array(arguments.length -  10);
while (G__37161__i < G__37161__a.length) {G__37161__a[G__37161__i] = arguments[G__37161__i + 10]; ++G__37161__i;}
  G__36372 = new cljs.core.IndexedSeq(G__37161__a,0,null);
} 
return sci$impl$fns$fun_$_arity_10__delegate.call(this,G__36362,G__36363,G__36364,G__36365,G__36366,G__36367,G__36368,G__36369,G__36370,G__36371,G__36372);};
sci$impl$fns$fun_$_arity_10.cljs$lang$maxFixedArity = 10;
sci$impl$fns$fun_$_arity_10.cljs$lang$applyTo = (function (arglist__37162){
var G__36362 = cljs.core.first(arglist__37162);
arglist__37162 = cljs.core.next(arglist__37162);
var G__36363 = cljs.core.first(arglist__37162);
arglist__37162 = cljs.core.next(arglist__37162);
var G__36364 = cljs.core.first(arglist__37162);
arglist__37162 = cljs.core.next(arglist__37162);
var G__36365 = cljs.core.first(arglist__37162);
arglist__37162 = cljs.core.next(arglist__37162);
var G__36366 = cljs.core.first(arglist__37162);
arglist__37162 = cljs.core.next(arglist__37162);
var G__36367 = cljs.core.first(arglist__37162);
arglist__37162 = cljs.core.next(arglist__37162);
var G__36368 = cljs.core.first(arglist__37162);
arglist__37162 = cljs.core.next(arglist__37162);
var G__36369 = cljs.core.first(arglist__37162);
arglist__37162 = cljs.core.next(arglist__37162);
var G__36370 = cljs.core.first(arglist__37162);
arglist__37162 = cljs.core.next(arglist__37162);
var G__36371 = cljs.core.first(arglist__37162);
var G__36372 = cljs.core.rest(arglist__37162);
return sci$impl$fns$fun_$_arity_10__delegate(G__36362,G__36363,G__36364,G__36365,G__36366,G__36367,G__36368,G__36369,G__36370,G__36371,G__36372);
});
sci$impl$fns$fun_$_arity_10.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_10__delegate;
return sci$impl$fns$fun_$_arity_10;
})()
;

break;
case (11):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_11__delegate = function (G__36373,G__36374,G__36375,G__36376,G__36377,G__36378,G__36379,G__36380,G__36381,G__36382,G__36383,G__36384){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36373);

(invoc_array[(1)] = G__36374);

(invoc_array[(2)] = G__36375);

(invoc_array[(3)] = G__36376);

(invoc_array[(4)] = G__36377);

(invoc_array[(5)] = G__36378);

(invoc_array[(6)] = G__36379);

(invoc_array[(7)] = G__36380);

(invoc_array[(8)] = G__36381);

(invoc_array[(9)] = G__36382);

(invoc_array[(10)] = G__36383);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36384);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_11 = function (G__36373,G__36374,G__36375,G__36376,G__36377,G__36378,G__36379,G__36380,G__36381,G__36382,G__36383,var_args){
var G__36384 = null;
if (arguments.length > 11) {
var G__37163__i = 0, G__37163__a = new Array(arguments.length -  11);
while (G__37163__i < G__37163__a.length) {G__37163__a[G__37163__i] = arguments[G__37163__i + 11]; ++G__37163__i;}
  G__36384 = new cljs.core.IndexedSeq(G__37163__a,0,null);
} 
return sci$impl$fns$fun_$_arity_11__delegate.call(this,G__36373,G__36374,G__36375,G__36376,G__36377,G__36378,G__36379,G__36380,G__36381,G__36382,G__36383,G__36384);};
sci$impl$fns$fun_$_arity_11.cljs$lang$maxFixedArity = 11;
sci$impl$fns$fun_$_arity_11.cljs$lang$applyTo = (function (arglist__37164){
var G__36373 = cljs.core.first(arglist__37164);
arglist__37164 = cljs.core.next(arglist__37164);
var G__36374 = cljs.core.first(arglist__37164);
arglist__37164 = cljs.core.next(arglist__37164);
var G__36375 = cljs.core.first(arglist__37164);
arglist__37164 = cljs.core.next(arglist__37164);
var G__36376 = cljs.core.first(arglist__37164);
arglist__37164 = cljs.core.next(arglist__37164);
var G__36377 = cljs.core.first(arglist__37164);
arglist__37164 = cljs.core.next(arglist__37164);
var G__36378 = cljs.core.first(arglist__37164);
arglist__37164 = cljs.core.next(arglist__37164);
var G__36379 = cljs.core.first(arglist__37164);
arglist__37164 = cljs.core.next(arglist__37164);
var G__36380 = cljs.core.first(arglist__37164);
arglist__37164 = cljs.core.next(arglist__37164);
var G__36381 = cljs.core.first(arglist__37164);
arglist__37164 = cljs.core.next(arglist__37164);
var G__36382 = cljs.core.first(arglist__37164);
arglist__37164 = cljs.core.next(arglist__37164);
var G__36383 = cljs.core.first(arglist__37164);
var G__36384 = cljs.core.rest(arglist__37164);
return sci$impl$fns$fun_$_arity_11__delegate(G__36373,G__36374,G__36375,G__36376,G__36377,G__36378,G__36379,G__36380,G__36381,G__36382,G__36383,G__36384);
});
sci$impl$fns$fun_$_arity_11.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_11__delegate;
return sci$impl$fns$fun_$_arity_11;
})()
;

break;
case (12):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_12__delegate = function (G__36386,G__36387,G__36388,G__36389,G__36390,G__36391,G__36392,G__36393,G__36394,G__36395,G__36396,G__36397,G__36398){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36386);

(invoc_array[(1)] = G__36387);

(invoc_array[(2)] = G__36388);

(invoc_array[(3)] = G__36389);

(invoc_array[(4)] = G__36390);

(invoc_array[(5)] = G__36391);

(invoc_array[(6)] = G__36392);

(invoc_array[(7)] = G__36393);

(invoc_array[(8)] = G__36394);

(invoc_array[(9)] = G__36395);

(invoc_array[(10)] = G__36396);

(invoc_array[(11)] = G__36397);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36398);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_12 = function (G__36386,G__36387,G__36388,G__36389,G__36390,G__36391,G__36392,G__36393,G__36394,G__36395,G__36396,G__36397,var_args){
var G__36398 = null;
if (arguments.length > 12) {
var G__37171__i = 0, G__37171__a = new Array(arguments.length -  12);
while (G__37171__i < G__37171__a.length) {G__37171__a[G__37171__i] = arguments[G__37171__i + 12]; ++G__37171__i;}
  G__36398 = new cljs.core.IndexedSeq(G__37171__a,0,null);
} 
return sci$impl$fns$fun_$_arity_12__delegate.call(this,G__36386,G__36387,G__36388,G__36389,G__36390,G__36391,G__36392,G__36393,G__36394,G__36395,G__36396,G__36397,G__36398);};
sci$impl$fns$fun_$_arity_12.cljs$lang$maxFixedArity = 12;
sci$impl$fns$fun_$_arity_12.cljs$lang$applyTo = (function (arglist__37172){
var G__36386 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36387 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36388 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36389 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36390 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36391 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36392 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36393 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36394 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36395 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36396 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36397 = cljs.core.first(arglist__37172);
var G__36398 = cljs.core.rest(arglist__37172);
return sci$impl$fns$fun_$_arity_12__delegate(G__36386,G__36387,G__36388,G__36389,G__36390,G__36391,G__36392,G__36393,G__36394,G__36395,G__36396,G__36397,G__36398);
});
sci$impl$fns$fun_$_arity_12.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_12__delegate;
return sci$impl$fns$fun_$_arity_12;
})()
;

break;
case (13):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_13__delegate = function (G__36399,G__36400,G__36401,G__36402,G__36403,G__36404,G__36405,G__36406,G__36407,G__36408,G__36409,G__36410,G__36411,G__36412){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36399);

(invoc_array[(1)] = G__36400);

(invoc_array[(2)] = G__36401);

(invoc_array[(3)] = G__36402);

(invoc_array[(4)] = G__36403);

(invoc_array[(5)] = G__36404);

(invoc_array[(6)] = G__36405);

(invoc_array[(7)] = G__36406);

(invoc_array[(8)] = G__36407);

(invoc_array[(9)] = G__36408);

(invoc_array[(10)] = G__36409);

(invoc_array[(11)] = G__36410);

(invoc_array[(12)] = G__36411);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36412);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_13 = function (G__36399,G__36400,G__36401,G__36402,G__36403,G__36404,G__36405,G__36406,G__36407,G__36408,G__36409,G__36410,G__36411,var_args){
var G__36412 = null;
if (arguments.length > 13) {
var G__37173__i = 0, G__37173__a = new Array(arguments.length -  13);
while (G__37173__i < G__37173__a.length) {G__37173__a[G__37173__i] = arguments[G__37173__i + 13]; ++G__37173__i;}
  G__36412 = new cljs.core.IndexedSeq(G__37173__a,0,null);
} 
return sci$impl$fns$fun_$_arity_13__delegate.call(this,G__36399,G__36400,G__36401,G__36402,G__36403,G__36404,G__36405,G__36406,G__36407,G__36408,G__36409,G__36410,G__36411,G__36412);};
sci$impl$fns$fun_$_arity_13.cljs$lang$maxFixedArity = 13;
sci$impl$fns$fun_$_arity_13.cljs$lang$applyTo = (function (arglist__37174){
var G__36399 = cljs.core.first(arglist__37174);
arglist__37174 = cljs.core.next(arglist__37174);
var G__36400 = cljs.core.first(arglist__37174);
arglist__37174 = cljs.core.next(arglist__37174);
var G__36401 = cljs.core.first(arglist__37174);
arglist__37174 = cljs.core.next(arglist__37174);
var G__36402 = cljs.core.first(arglist__37174);
arglist__37174 = cljs.core.next(arglist__37174);
var G__36403 = cljs.core.first(arglist__37174);
arglist__37174 = cljs.core.next(arglist__37174);
var G__36404 = cljs.core.first(arglist__37174);
arglist__37174 = cljs.core.next(arglist__37174);
var G__36405 = cljs.core.first(arglist__37174);
arglist__37174 = cljs.core.next(arglist__37174);
var G__36406 = cljs.core.first(arglist__37174);
arglist__37174 = cljs.core.next(arglist__37174);
var G__36407 = cljs.core.first(arglist__37174);
arglist__37174 = cljs.core.next(arglist__37174);
var G__36408 = cljs.core.first(arglist__37174);
arglist__37174 = cljs.core.next(arglist__37174);
var G__36409 = cljs.core.first(arglist__37174);
arglist__37174 = cljs.core.next(arglist__37174);
var G__36410 = cljs.core.first(arglist__37174);
arglist__37174 = cljs.core.next(arglist__37174);
var G__36411 = cljs.core.first(arglist__37174);
var G__36412 = cljs.core.rest(arglist__37174);
return sci$impl$fns$fun_$_arity_13__delegate(G__36399,G__36400,G__36401,G__36402,G__36403,G__36404,G__36405,G__36406,G__36407,G__36408,G__36409,G__36410,G__36411,G__36412);
});
sci$impl$fns$fun_$_arity_13.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_13__delegate;
return sci$impl$fns$fun_$_arity_13;
})()
;

break;
case (14):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_14__delegate = function (G__36415,G__36416,G__36417,G__36418,G__36419,G__36420,G__36421,G__36422,G__36423,G__36424,G__36425,G__36426,G__36427,G__36428,G__36429){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36415);

(invoc_array[(1)] = G__36416);

(invoc_array[(2)] = G__36417);

(invoc_array[(3)] = G__36418);

(invoc_array[(4)] = G__36419);

(invoc_array[(5)] = G__36420);

(invoc_array[(6)] = G__36421);

(invoc_array[(7)] = G__36422);

(invoc_array[(8)] = G__36423);

(invoc_array[(9)] = G__36424);

(invoc_array[(10)] = G__36425);

(invoc_array[(11)] = G__36426);

(invoc_array[(12)] = G__36427);

(invoc_array[(13)] = G__36428);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36429);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_14 = function (G__36415,G__36416,G__36417,G__36418,G__36419,G__36420,G__36421,G__36422,G__36423,G__36424,G__36425,G__36426,G__36427,G__36428,var_args){
var G__36429 = null;
if (arguments.length > 14) {
var G__37175__i = 0, G__37175__a = new Array(arguments.length -  14);
while (G__37175__i < G__37175__a.length) {G__37175__a[G__37175__i] = arguments[G__37175__i + 14]; ++G__37175__i;}
  G__36429 = new cljs.core.IndexedSeq(G__37175__a,0,null);
} 
return sci$impl$fns$fun_$_arity_14__delegate.call(this,G__36415,G__36416,G__36417,G__36418,G__36419,G__36420,G__36421,G__36422,G__36423,G__36424,G__36425,G__36426,G__36427,G__36428,G__36429);};
sci$impl$fns$fun_$_arity_14.cljs$lang$maxFixedArity = 14;
sci$impl$fns$fun_$_arity_14.cljs$lang$applyTo = (function (arglist__37176){
var G__36415 = cljs.core.first(arglist__37176);
arglist__37176 = cljs.core.next(arglist__37176);
var G__36416 = cljs.core.first(arglist__37176);
arglist__37176 = cljs.core.next(arglist__37176);
var G__36417 = cljs.core.first(arglist__37176);
arglist__37176 = cljs.core.next(arglist__37176);
var G__36418 = cljs.core.first(arglist__37176);
arglist__37176 = cljs.core.next(arglist__37176);
var G__36419 = cljs.core.first(arglist__37176);
arglist__37176 = cljs.core.next(arglist__37176);
var G__36420 = cljs.core.first(arglist__37176);
arglist__37176 = cljs.core.next(arglist__37176);
var G__36421 = cljs.core.first(arglist__37176);
arglist__37176 = cljs.core.next(arglist__37176);
var G__36422 = cljs.core.first(arglist__37176);
arglist__37176 = cljs.core.next(arglist__37176);
var G__36423 = cljs.core.first(arglist__37176);
arglist__37176 = cljs.core.next(arglist__37176);
var G__36424 = cljs.core.first(arglist__37176);
arglist__37176 = cljs.core.next(arglist__37176);
var G__36425 = cljs.core.first(arglist__37176);
arglist__37176 = cljs.core.next(arglist__37176);
var G__36426 = cljs.core.first(arglist__37176);
arglist__37176 = cljs.core.next(arglist__37176);
var G__36427 = cljs.core.first(arglist__37176);
arglist__37176 = cljs.core.next(arglist__37176);
var G__36428 = cljs.core.first(arglist__37176);
var G__36429 = cljs.core.rest(arglist__37176);
return sci$impl$fns$fun_$_arity_14__delegate(G__36415,G__36416,G__36417,G__36418,G__36419,G__36420,G__36421,G__36422,G__36423,G__36424,G__36425,G__36426,G__36427,G__36428,G__36429);
});
sci$impl$fns$fun_$_arity_14.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_14__delegate;
return sci$impl$fns$fun_$_arity_14;
})()
;

break;
case (15):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_15__delegate = function (G__36432,G__36433,G__36434,G__36435,G__36436,G__36437,G__36438,G__36439,G__36440,G__36441,G__36442,G__36443,G__36444,G__36445,G__36446,G__36447){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36432);

(invoc_array[(1)] = G__36433);

(invoc_array[(2)] = G__36434);

(invoc_array[(3)] = G__36435);

(invoc_array[(4)] = G__36436);

(invoc_array[(5)] = G__36437);

(invoc_array[(6)] = G__36438);

(invoc_array[(7)] = G__36439);

(invoc_array[(8)] = G__36440);

(invoc_array[(9)] = G__36441);

(invoc_array[(10)] = G__36442);

(invoc_array[(11)] = G__36443);

(invoc_array[(12)] = G__36444);

(invoc_array[(13)] = G__36445);

(invoc_array[(14)] = G__36446);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36447);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_15 = function (G__36432,G__36433,G__36434,G__36435,G__36436,G__36437,G__36438,G__36439,G__36440,G__36441,G__36442,G__36443,G__36444,G__36445,G__36446,var_args){
var G__36447 = null;
if (arguments.length > 15) {
var G__37177__i = 0, G__37177__a = new Array(arguments.length -  15);
while (G__37177__i < G__37177__a.length) {G__37177__a[G__37177__i] = arguments[G__37177__i + 15]; ++G__37177__i;}
  G__36447 = new cljs.core.IndexedSeq(G__37177__a,0,null);
} 
return sci$impl$fns$fun_$_arity_15__delegate.call(this,G__36432,G__36433,G__36434,G__36435,G__36436,G__36437,G__36438,G__36439,G__36440,G__36441,G__36442,G__36443,G__36444,G__36445,G__36446,G__36447);};
sci$impl$fns$fun_$_arity_15.cljs$lang$maxFixedArity = 15;
sci$impl$fns$fun_$_arity_15.cljs$lang$applyTo = (function (arglist__37178){
var G__36432 = cljs.core.first(arglist__37178);
arglist__37178 = cljs.core.next(arglist__37178);
var G__36433 = cljs.core.first(arglist__37178);
arglist__37178 = cljs.core.next(arglist__37178);
var G__36434 = cljs.core.first(arglist__37178);
arglist__37178 = cljs.core.next(arglist__37178);
var G__36435 = cljs.core.first(arglist__37178);
arglist__37178 = cljs.core.next(arglist__37178);
var G__36436 = cljs.core.first(arglist__37178);
arglist__37178 = cljs.core.next(arglist__37178);
var G__36437 = cljs.core.first(arglist__37178);
arglist__37178 = cljs.core.next(arglist__37178);
var G__36438 = cljs.core.first(arglist__37178);
arglist__37178 = cljs.core.next(arglist__37178);
var G__36439 = cljs.core.first(arglist__37178);
arglist__37178 = cljs.core.next(arglist__37178);
var G__36440 = cljs.core.first(arglist__37178);
arglist__37178 = cljs.core.next(arglist__37178);
var G__36441 = cljs.core.first(arglist__37178);
arglist__37178 = cljs.core.next(arglist__37178);
var G__36442 = cljs.core.first(arglist__37178);
arglist__37178 = cljs.core.next(arglist__37178);
var G__36443 = cljs.core.first(arglist__37178);
arglist__37178 = cljs.core.next(arglist__37178);
var G__36444 = cljs.core.first(arglist__37178);
arglist__37178 = cljs.core.next(arglist__37178);
var G__36445 = cljs.core.first(arglist__37178);
arglist__37178 = cljs.core.next(arglist__37178);
var G__36446 = cljs.core.first(arglist__37178);
var G__36447 = cljs.core.rest(arglist__37178);
return sci$impl$fns$fun_$_arity_15__delegate(G__36432,G__36433,G__36434,G__36435,G__36436,G__36437,G__36438,G__36439,G__36440,G__36441,G__36442,G__36443,G__36444,G__36445,G__36446,G__36447);
});
sci$impl$fns$fun_$_arity_15.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_15__delegate;
return sci$impl$fns$fun_$_arity_15;
})()
;

break;
case (16):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_16__delegate = function (G__36448,G__36449,G__36450,G__36451,G__36452,G__36453,G__36454,G__36455,G__36456,G__36457,G__36458,G__36459,G__36460,G__36461,G__36462,G__36463,G__36464){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36448);

(invoc_array[(1)] = G__36449);

(invoc_array[(2)] = G__36450);

(invoc_array[(3)] = G__36451);

(invoc_array[(4)] = G__36452);

(invoc_array[(5)] = G__36453);

(invoc_array[(6)] = G__36454);

(invoc_array[(7)] = G__36455);

(invoc_array[(8)] = G__36456);

(invoc_array[(9)] = G__36457);

(invoc_array[(10)] = G__36458);

(invoc_array[(11)] = G__36459);

(invoc_array[(12)] = G__36460);

(invoc_array[(13)] = G__36461);

(invoc_array[(14)] = G__36462);

(invoc_array[(15)] = G__36463);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36464);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_16 = function (G__36448,G__36449,G__36450,G__36451,G__36452,G__36453,G__36454,G__36455,G__36456,G__36457,G__36458,G__36459,G__36460,G__36461,G__36462,G__36463,var_args){
var G__36464 = null;
if (arguments.length > 16) {
var G__37179__i = 0, G__37179__a = new Array(arguments.length -  16);
while (G__37179__i < G__37179__a.length) {G__37179__a[G__37179__i] = arguments[G__37179__i + 16]; ++G__37179__i;}
  G__36464 = new cljs.core.IndexedSeq(G__37179__a,0,null);
} 
return sci$impl$fns$fun_$_arity_16__delegate.call(this,G__36448,G__36449,G__36450,G__36451,G__36452,G__36453,G__36454,G__36455,G__36456,G__36457,G__36458,G__36459,G__36460,G__36461,G__36462,G__36463,G__36464);};
sci$impl$fns$fun_$_arity_16.cljs$lang$maxFixedArity = 16;
sci$impl$fns$fun_$_arity_16.cljs$lang$applyTo = (function (arglist__37180){
var G__36448 = cljs.core.first(arglist__37180);
arglist__37180 = cljs.core.next(arglist__37180);
var G__36449 = cljs.core.first(arglist__37180);
arglist__37180 = cljs.core.next(arglist__37180);
var G__36450 = cljs.core.first(arglist__37180);
arglist__37180 = cljs.core.next(arglist__37180);
var G__36451 = cljs.core.first(arglist__37180);
arglist__37180 = cljs.core.next(arglist__37180);
var G__36452 = cljs.core.first(arglist__37180);
arglist__37180 = cljs.core.next(arglist__37180);
var G__36453 = cljs.core.first(arglist__37180);
arglist__37180 = cljs.core.next(arglist__37180);
var G__36454 = cljs.core.first(arglist__37180);
arglist__37180 = cljs.core.next(arglist__37180);
var G__36455 = cljs.core.first(arglist__37180);
arglist__37180 = cljs.core.next(arglist__37180);
var G__36456 = cljs.core.first(arglist__37180);
arglist__37180 = cljs.core.next(arglist__37180);
var G__36457 = cljs.core.first(arglist__37180);
arglist__37180 = cljs.core.next(arglist__37180);
var G__36458 = cljs.core.first(arglist__37180);
arglist__37180 = cljs.core.next(arglist__37180);
var G__36459 = cljs.core.first(arglist__37180);
arglist__37180 = cljs.core.next(arglist__37180);
var G__36460 = cljs.core.first(arglist__37180);
arglist__37180 = cljs.core.next(arglist__37180);
var G__36461 = cljs.core.first(arglist__37180);
arglist__37180 = cljs.core.next(arglist__37180);
var G__36462 = cljs.core.first(arglist__37180);
arglist__37180 = cljs.core.next(arglist__37180);
var G__36463 = cljs.core.first(arglist__37180);
var G__36464 = cljs.core.rest(arglist__37180);
return sci$impl$fns$fun_$_arity_16__delegate(G__36448,G__36449,G__36450,G__36451,G__36452,G__36453,G__36454,G__36455,G__36456,G__36457,G__36458,G__36459,G__36460,G__36461,G__36462,G__36463,G__36464);
});
sci$impl$fns$fun_$_arity_16.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_16__delegate;
return sci$impl$fns$fun_$_arity_16;
})()
;

break;
case (17):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_17__delegate = function (G__36469,G__36470,G__36471,G__36472,G__36473,G__36474,G__36475,G__36476,G__36477,G__36478,G__36479,G__36480,G__36481,G__36482,G__36483,G__36484,G__36485,G__36486){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36469);

(invoc_array[(1)] = G__36470);

(invoc_array[(2)] = G__36471);

(invoc_array[(3)] = G__36472);

(invoc_array[(4)] = G__36473);

(invoc_array[(5)] = G__36474);

(invoc_array[(6)] = G__36475);

(invoc_array[(7)] = G__36476);

(invoc_array[(8)] = G__36477);

(invoc_array[(9)] = G__36478);

(invoc_array[(10)] = G__36479);

(invoc_array[(11)] = G__36480);

(invoc_array[(12)] = G__36481);

(invoc_array[(13)] = G__36482);

(invoc_array[(14)] = G__36483);

(invoc_array[(15)] = G__36484);

(invoc_array[(16)] = G__36485);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36486);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_17 = function (G__36469,G__36470,G__36471,G__36472,G__36473,G__36474,G__36475,G__36476,G__36477,G__36478,G__36479,G__36480,G__36481,G__36482,G__36483,G__36484,G__36485,var_args){
var G__36486 = null;
if (arguments.length > 17) {
var G__37182__i = 0, G__37182__a = new Array(arguments.length -  17);
while (G__37182__i < G__37182__a.length) {G__37182__a[G__37182__i] = arguments[G__37182__i + 17]; ++G__37182__i;}
  G__36486 = new cljs.core.IndexedSeq(G__37182__a,0,null);
} 
return sci$impl$fns$fun_$_arity_17__delegate.call(this,G__36469,G__36470,G__36471,G__36472,G__36473,G__36474,G__36475,G__36476,G__36477,G__36478,G__36479,G__36480,G__36481,G__36482,G__36483,G__36484,G__36485,G__36486);};
sci$impl$fns$fun_$_arity_17.cljs$lang$maxFixedArity = 17;
sci$impl$fns$fun_$_arity_17.cljs$lang$applyTo = (function (arglist__37183){
var G__36469 = cljs.core.first(arglist__37183);
arglist__37183 = cljs.core.next(arglist__37183);
var G__36470 = cljs.core.first(arglist__37183);
arglist__37183 = cljs.core.next(arglist__37183);
var G__36471 = cljs.core.first(arglist__37183);
arglist__37183 = cljs.core.next(arglist__37183);
var G__36472 = cljs.core.first(arglist__37183);
arglist__37183 = cljs.core.next(arglist__37183);
var G__36473 = cljs.core.first(arglist__37183);
arglist__37183 = cljs.core.next(arglist__37183);
var G__36474 = cljs.core.first(arglist__37183);
arglist__37183 = cljs.core.next(arglist__37183);
var G__36475 = cljs.core.first(arglist__37183);
arglist__37183 = cljs.core.next(arglist__37183);
var G__36476 = cljs.core.first(arglist__37183);
arglist__37183 = cljs.core.next(arglist__37183);
var G__36477 = cljs.core.first(arglist__37183);
arglist__37183 = cljs.core.next(arglist__37183);
var G__36478 = cljs.core.first(arglist__37183);
arglist__37183 = cljs.core.next(arglist__37183);
var G__36479 = cljs.core.first(arglist__37183);
arglist__37183 = cljs.core.next(arglist__37183);
var G__36480 = cljs.core.first(arglist__37183);
arglist__37183 = cljs.core.next(arglist__37183);
var G__36481 = cljs.core.first(arglist__37183);
arglist__37183 = cljs.core.next(arglist__37183);
var G__36482 = cljs.core.first(arglist__37183);
arglist__37183 = cljs.core.next(arglist__37183);
var G__36483 = cljs.core.first(arglist__37183);
arglist__37183 = cljs.core.next(arglist__37183);
var G__36484 = cljs.core.first(arglist__37183);
arglist__37183 = cljs.core.next(arglist__37183);
var G__36485 = cljs.core.first(arglist__37183);
var G__36486 = cljs.core.rest(arglist__37183);
return sci$impl$fns$fun_$_arity_17__delegate(G__36469,G__36470,G__36471,G__36472,G__36473,G__36474,G__36475,G__36476,G__36477,G__36478,G__36479,G__36480,G__36481,G__36482,G__36483,G__36484,G__36485,G__36486);
});
sci$impl$fns$fun_$_arity_17.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_17__delegate;
return sci$impl$fns$fun_$_arity_17;
})()
;

break;
case (18):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_18__delegate = function (G__36488,G__36489,G__36490,G__36491,G__36492,G__36493,G__36494,G__36495,G__36496,G__36497,G__36498,G__36499,G__36500,G__36501,G__36502,G__36503,G__36504,G__36505,G__36506){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36488);

(invoc_array[(1)] = G__36489);

(invoc_array[(2)] = G__36490);

(invoc_array[(3)] = G__36491);

(invoc_array[(4)] = G__36492);

(invoc_array[(5)] = G__36493);

(invoc_array[(6)] = G__36494);

(invoc_array[(7)] = G__36495);

(invoc_array[(8)] = G__36496);

(invoc_array[(9)] = G__36497);

(invoc_array[(10)] = G__36498);

(invoc_array[(11)] = G__36499);

(invoc_array[(12)] = G__36500);

(invoc_array[(13)] = G__36501);

(invoc_array[(14)] = G__36502);

(invoc_array[(15)] = G__36503);

(invoc_array[(16)] = G__36504);

(invoc_array[(17)] = G__36505);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36506);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_18 = function (G__36488,G__36489,G__36490,G__36491,G__36492,G__36493,G__36494,G__36495,G__36496,G__36497,G__36498,G__36499,G__36500,G__36501,G__36502,G__36503,G__36504,G__36505,var_args){
var G__36506 = null;
if (arguments.length > 18) {
var G__37184__i = 0, G__37184__a = new Array(arguments.length -  18);
while (G__37184__i < G__37184__a.length) {G__37184__a[G__37184__i] = arguments[G__37184__i + 18]; ++G__37184__i;}
  G__36506 = new cljs.core.IndexedSeq(G__37184__a,0,null);
} 
return sci$impl$fns$fun_$_arity_18__delegate.call(this,G__36488,G__36489,G__36490,G__36491,G__36492,G__36493,G__36494,G__36495,G__36496,G__36497,G__36498,G__36499,G__36500,G__36501,G__36502,G__36503,G__36504,G__36505,G__36506);};
sci$impl$fns$fun_$_arity_18.cljs$lang$maxFixedArity = 18;
sci$impl$fns$fun_$_arity_18.cljs$lang$applyTo = (function (arglist__37185){
var G__36488 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36489 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36490 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36491 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36492 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36493 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36494 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36495 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36496 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36497 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36498 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36499 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36500 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36501 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36502 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36503 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36504 = cljs.core.first(arglist__37185);
arglist__37185 = cljs.core.next(arglist__37185);
var G__36505 = cljs.core.first(arglist__37185);
var G__36506 = cljs.core.rest(arglist__37185);
return sci$impl$fns$fun_$_arity_18__delegate(G__36488,G__36489,G__36490,G__36491,G__36492,G__36493,G__36494,G__36495,G__36496,G__36497,G__36498,G__36499,G__36500,G__36501,G__36502,G__36503,G__36504,G__36505,G__36506);
});
sci$impl$fns$fun_$_arity_18.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_18__delegate;
return sci$impl$fns$fun_$_arity_18;
})()
;

break;
case (19):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_19__delegate = function (G__36507,G__36508,G__36509,G__36510,G__36511,G__36512,G__36513,G__36514,G__36515,G__36516,G__36517,G__36518,G__36519,G__36520,G__36521,G__36522,G__36523,G__36524,G__36525,G__36526){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36507);

(invoc_array[(1)] = G__36508);

(invoc_array[(2)] = G__36509);

(invoc_array[(3)] = G__36510);

(invoc_array[(4)] = G__36511);

(invoc_array[(5)] = G__36512);

(invoc_array[(6)] = G__36513);

(invoc_array[(7)] = G__36514);

(invoc_array[(8)] = G__36515);

(invoc_array[(9)] = G__36516);

(invoc_array[(10)] = G__36517);

(invoc_array[(11)] = G__36518);

(invoc_array[(12)] = G__36519);

(invoc_array[(13)] = G__36520);

(invoc_array[(14)] = G__36521);

(invoc_array[(15)] = G__36522);

(invoc_array[(16)] = G__36523);

(invoc_array[(17)] = G__36524);

(invoc_array[(18)] = G__36525);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36526);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_19 = function (G__36507,G__36508,G__36509,G__36510,G__36511,G__36512,G__36513,G__36514,G__36515,G__36516,G__36517,G__36518,G__36519,G__36520,G__36521,G__36522,G__36523,G__36524,G__36525,var_args){
var G__36526 = null;
if (arguments.length > 19) {
var G__37186__i = 0, G__37186__a = new Array(arguments.length -  19);
while (G__37186__i < G__37186__a.length) {G__37186__a[G__37186__i] = arguments[G__37186__i + 19]; ++G__37186__i;}
  G__36526 = new cljs.core.IndexedSeq(G__37186__a,0,null);
} 
return sci$impl$fns$fun_$_arity_19__delegate.call(this,G__36507,G__36508,G__36509,G__36510,G__36511,G__36512,G__36513,G__36514,G__36515,G__36516,G__36517,G__36518,G__36519,G__36520,G__36521,G__36522,G__36523,G__36524,G__36525,G__36526);};
sci$impl$fns$fun_$_arity_19.cljs$lang$maxFixedArity = 19;
sci$impl$fns$fun_$_arity_19.cljs$lang$applyTo = (function (arglist__37187){
var G__36507 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36508 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36509 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36510 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36511 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36512 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36513 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36514 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36515 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36516 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36517 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36518 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36519 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36520 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36521 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36522 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36523 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36524 = cljs.core.first(arglist__37187);
arglist__37187 = cljs.core.next(arglist__37187);
var G__36525 = cljs.core.first(arglist__37187);
var G__36526 = cljs.core.rest(arglist__37187);
return sci$impl$fns$fun_$_arity_19__delegate(G__36507,G__36508,G__36509,G__36510,G__36511,G__36512,G__36513,G__36514,G__36515,G__36516,G__36517,G__36518,G__36519,G__36520,G__36521,G__36522,G__36523,G__36524,G__36525,G__36526);
});
sci$impl$fns$fun_$_arity_19.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_19__delegate;
return sci$impl$fns$fun_$_arity_19;
})()
;

break;
case (20):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_20__delegate = function (G__36536,G__36537,G__36538,G__36539,G__36540,G__36541,G__36542,G__36543,G__36544,G__36545,G__36546,G__36547,G__36548,G__36549,G__36550,G__36551,G__36552,G__36553,G__36554,G__36555,G__36556){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36536);

(invoc_array[(1)] = G__36537);

(invoc_array[(2)] = G__36538);

(invoc_array[(3)] = G__36539);

(invoc_array[(4)] = G__36540);

(invoc_array[(5)] = G__36541);

(invoc_array[(6)] = G__36542);

(invoc_array[(7)] = G__36543);

(invoc_array[(8)] = G__36544);

(invoc_array[(9)] = G__36545);

(invoc_array[(10)] = G__36546);

(invoc_array[(11)] = G__36547);

(invoc_array[(12)] = G__36548);

(invoc_array[(13)] = G__36549);

(invoc_array[(14)] = G__36550);

(invoc_array[(15)] = G__36551);

(invoc_array[(16)] = G__36552);

(invoc_array[(17)] = G__36553);

(invoc_array[(18)] = G__36554);

(invoc_array[(19)] = G__36555);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36556);

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_20 = function (G__36536,G__36537,G__36538,G__36539,G__36540,G__36541,G__36542,G__36543,G__36544,G__36545,G__36546,G__36547,G__36548,G__36549,G__36550,G__36551,G__36552,G__36553,G__36554,G__36555,var_args){
var G__36556 = null;
if (arguments.length > 20) {
var G__37193__i = 0, G__37193__a = new Array(arguments.length -  20);
while (G__37193__i < G__37193__a.length) {G__37193__a[G__37193__i] = arguments[G__37193__i + 20]; ++G__37193__i;}
  G__36556 = new cljs.core.IndexedSeq(G__37193__a,0,null);
} 
return sci$impl$fns$fun_$_arity_20__delegate.call(this,G__36536,G__36537,G__36538,G__36539,G__36540,G__36541,G__36542,G__36543,G__36544,G__36545,G__36546,G__36547,G__36548,G__36549,G__36550,G__36551,G__36552,G__36553,G__36554,G__36555,G__36556);};
sci$impl$fns$fun_$_arity_20.cljs$lang$maxFixedArity = 20;
sci$impl$fns$fun_$_arity_20.cljs$lang$applyTo = (function (arglist__37196){
var G__36536 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36537 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36538 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36539 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36540 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36541 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36542 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36543 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36544 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36545 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36546 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36547 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36548 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36549 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36550 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36551 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36552 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36553 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36554 = cljs.core.first(arglist__37196);
arglist__37196 = cljs.core.next(arglist__37196);
var G__36555 = cljs.core.first(arglist__37196);
var G__36556 = cljs.core.rest(arglist__37196);
return sci$impl$fns$fun_$_arity_20__delegate(G__36536,G__36537,G__36538,G__36539,G__36540,G__36541,G__36542,G__36543,G__36544,G__36545,G__36546,G__36547,G__36548,G__36549,G__36550,G__36551,G__36552,G__36553,G__36554,G__36555,G__36556);
});
sci$impl$fns$fun_$_arity_20.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_20__delegate;
return sci$impl$fns$fun_$_arity_20;
})()
;

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__36287))));

}
})():(function (){var G__36564 = fixed_arity;
switch (G__36564) {
case (0):
var recur__35323__auto__ = sci.impl.utils.recur;
var interrupt_fn__35324__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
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
if((interrupt_fn__35324__auto__ == null)){
} else {
(interrupt_fn__35324__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35324__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35324__auto__.call(null));
}

var ret__35325__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35323__auto__ === ret__35325__auto__)){
continue;
} else {
return ret__35325__auto__;
}
break;
}
});

break;
case (1):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_1(G__36565){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36565);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (2):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_2(G__36566,G__36567){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36566);

(invoc_array[(1)] = G__36567);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (3):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_3(G__36576,G__36577,G__36578){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36576);

(invoc_array[(1)] = G__36577);

(invoc_array[(2)] = G__36578);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (4):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_4(G__36579,G__36580,G__36581,G__36582){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36579);

(invoc_array[(1)] = G__36580);

(invoc_array[(2)] = G__36581);

(invoc_array[(3)] = G__36582);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (5):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_5(G__36583,G__36584,G__36585,G__36586,G__36587){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36583);

(invoc_array[(1)] = G__36584);

(invoc_array[(2)] = G__36585);

(invoc_array[(3)] = G__36586);

(invoc_array[(4)] = G__36587);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (6):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_6(G__36602,G__36603,G__36604,G__36605,G__36606,G__36607){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36602);

(invoc_array[(1)] = G__36603);

(invoc_array[(2)] = G__36604);

(invoc_array[(3)] = G__36605);

(invoc_array[(4)] = G__36606);

(invoc_array[(5)] = G__36607);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (7):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_7(G__36609,G__36610,G__36611,G__36612,G__36613,G__36614,G__36615){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36609);

(invoc_array[(1)] = G__36610);

(invoc_array[(2)] = G__36611);

(invoc_array[(3)] = G__36612);

(invoc_array[(4)] = G__36613);

(invoc_array[(5)] = G__36614);

(invoc_array[(6)] = G__36615);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (8):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_8(G__36634,G__36635,G__36636,G__36637,G__36638,G__36639,G__36640,G__36641){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36634);

(invoc_array[(1)] = G__36635);

(invoc_array[(2)] = G__36636);

(invoc_array[(3)] = G__36637);

(invoc_array[(4)] = G__36638);

(invoc_array[(5)] = G__36639);

(invoc_array[(6)] = G__36640);

(invoc_array[(7)] = G__36641);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (9):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_9(G__36645,G__36646,G__36647,G__36648,G__36649,G__36650,G__36651,G__36652,G__36653){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36645);

(invoc_array[(1)] = G__36646);

(invoc_array[(2)] = G__36647);

(invoc_array[(3)] = G__36648);

(invoc_array[(4)] = G__36649);

(invoc_array[(5)] = G__36650);

(invoc_array[(6)] = G__36651);

(invoc_array[(7)] = G__36652);

(invoc_array[(8)] = G__36653);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (10):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_10(G__36655,G__36656,G__36657,G__36658,G__36659,G__36660,G__36661,G__36662,G__36663,G__36664){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36655);

(invoc_array[(1)] = G__36656);

(invoc_array[(2)] = G__36657);

(invoc_array[(3)] = G__36658);

(invoc_array[(4)] = G__36659);

(invoc_array[(5)] = G__36660);

(invoc_array[(6)] = G__36661);

(invoc_array[(7)] = G__36662);

(invoc_array[(8)] = G__36663);

(invoc_array[(9)] = G__36664);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (11):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_11(G__36672,G__36673,G__36674,G__36675,G__36676,G__36677,G__36678,G__36679,G__36680,G__36681,G__36682){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36672);

(invoc_array[(1)] = G__36673);

(invoc_array[(2)] = G__36674);

(invoc_array[(3)] = G__36675);

(invoc_array[(4)] = G__36676);

(invoc_array[(5)] = G__36677);

(invoc_array[(6)] = G__36678);

(invoc_array[(7)] = G__36679);

(invoc_array[(8)] = G__36680);

(invoc_array[(9)] = G__36681);

(invoc_array[(10)] = G__36682);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (12):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_12(G__36686,G__36687,G__36688,G__36689,G__36690,G__36691,G__36692,G__36693,G__36694,G__36695,G__36696,G__36697){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36686);

(invoc_array[(1)] = G__36687);

(invoc_array[(2)] = G__36688);

(invoc_array[(3)] = G__36689);

(invoc_array[(4)] = G__36690);

(invoc_array[(5)] = G__36691);

(invoc_array[(6)] = G__36692);

(invoc_array[(7)] = G__36693);

(invoc_array[(8)] = G__36694);

(invoc_array[(9)] = G__36695);

(invoc_array[(10)] = G__36696);

(invoc_array[(11)] = G__36697);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (13):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_13(G__36717,G__36718,G__36719,G__36720,G__36721,G__36722,G__36723,G__36724,G__36725,G__36726,G__36727,G__36728,G__36729){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36717);

(invoc_array[(1)] = G__36718);

(invoc_array[(2)] = G__36719);

(invoc_array[(3)] = G__36720);

(invoc_array[(4)] = G__36721);

(invoc_array[(5)] = G__36722);

(invoc_array[(6)] = G__36723);

(invoc_array[(7)] = G__36724);

(invoc_array[(8)] = G__36725);

(invoc_array[(9)] = G__36726);

(invoc_array[(10)] = G__36727);

(invoc_array[(11)] = G__36728);

(invoc_array[(12)] = G__36729);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (14):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_14(G__36730,G__36731,G__36732,G__36733,G__36734,G__36735,G__36736,G__36737,G__36738,G__36739,G__36740,G__36741,G__36742,G__36743){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36730);

(invoc_array[(1)] = G__36731);

(invoc_array[(2)] = G__36732);

(invoc_array[(3)] = G__36733);

(invoc_array[(4)] = G__36734);

(invoc_array[(5)] = G__36735);

(invoc_array[(6)] = G__36736);

(invoc_array[(7)] = G__36737);

(invoc_array[(8)] = G__36738);

(invoc_array[(9)] = G__36739);

(invoc_array[(10)] = G__36740);

(invoc_array[(11)] = G__36741);

(invoc_array[(12)] = G__36742);

(invoc_array[(13)] = G__36743);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (15):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_15(G__36767,G__36768,G__36769,G__36770,G__36771,G__36772,G__36773,G__36774,G__36775,G__36776,G__36777,G__36778,G__36779,G__36780,G__36781){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36767);

(invoc_array[(1)] = G__36768);

(invoc_array[(2)] = G__36769);

(invoc_array[(3)] = G__36770);

(invoc_array[(4)] = G__36771);

(invoc_array[(5)] = G__36772);

(invoc_array[(6)] = G__36773);

(invoc_array[(7)] = G__36774);

(invoc_array[(8)] = G__36775);

(invoc_array[(9)] = G__36776);

(invoc_array[(10)] = G__36777);

(invoc_array[(11)] = G__36778);

(invoc_array[(12)] = G__36779);

(invoc_array[(13)] = G__36780);

(invoc_array[(14)] = G__36781);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (16):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_16(G__36785,G__36786,G__36787,G__36788,G__36789,G__36790,G__36791,G__36792,G__36793,G__36794,G__36795,G__36796,G__36797,G__36798,G__36799,G__36800){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36785);

(invoc_array[(1)] = G__36786);

(invoc_array[(2)] = G__36787);

(invoc_array[(3)] = G__36788);

(invoc_array[(4)] = G__36789);

(invoc_array[(5)] = G__36790);

(invoc_array[(6)] = G__36791);

(invoc_array[(7)] = G__36792);

(invoc_array[(8)] = G__36793);

(invoc_array[(9)] = G__36794);

(invoc_array[(10)] = G__36795);

(invoc_array[(11)] = G__36796);

(invoc_array[(12)] = G__36797);

(invoc_array[(13)] = G__36798);

(invoc_array[(14)] = G__36799);

(invoc_array[(15)] = G__36800);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (17):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_17(G__36821,G__36822,G__36823,G__36824,G__36825,G__36826,G__36827,G__36828,G__36829,G__36830,G__36831,G__36832,G__36833,G__36834,G__36835,G__36836,G__36837){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36821);

(invoc_array[(1)] = G__36822);

(invoc_array[(2)] = G__36823);

(invoc_array[(3)] = G__36824);

(invoc_array[(4)] = G__36825);

(invoc_array[(5)] = G__36826);

(invoc_array[(6)] = G__36827);

(invoc_array[(7)] = G__36828);

(invoc_array[(8)] = G__36829);

(invoc_array[(9)] = G__36830);

(invoc_array[(10)] = G__36831);

(invoc_array[(11)] = G__36832);

(invoc_array[(12)] = G__36833);

(invoc_array[(13)] = G__36834);

(invoc_array[(14)] = G__36835);

(invoc_array[(15)] = G__36836);

(invoc_array[(16)] = G__36837);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (18):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_18(G__36838,G__36839,G__36840,G__36841,G__36842,G__36843,G__36844,G__36845,G__36846,G__36847,G__36848,G__36849,G__36850,G__36851,G__36852,G__36853,G__36854,G__36855){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36838);

(invoc_array[(1)] = G__36839);

(invoc_array[(2)] = G__36840);

(invoc_array[(3)] = G__36841);

(invoc_array[(4)] = G__36842);

(invoc_array[(5)] = G__36843);

(invoc_array[(6)] = G__36844);

(invoc_array[(7)] = G__36845);

(invoc_array[(8)] = G__36846);

(invoc_array[(9)] = G__36847);

(invoc_array[(10)] = G__36848);

(invoc_array[(11)] = G__36849);

(invoc_array[(12)] = G__36850);

(invoc_array[(13)] = G__36851);

(invoc_array[(14)] = G__36852);

(invoc_array[(15)] = G__36853);

(invoc_array[(16)] = G__36854);

(invoc_array[(17)] = G__36855);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (19):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_19(G__36881,G__36882,G__36883,G__36884,G__36885,G__36886,G__36887,G__36888,G__36889,G__36890,G__36891,G__36892,G__36893,G__36894,G__36895,G__36896,G__36897,G__36898,G__36899){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36881);

(invoc_array[(1)] = G__36882);

(invoc_array[(2)] = G__36883);

(invoc_array[(3)] = G__36884);

(invoc_array[(4)] = G__36885);

(invoc_array[(5)] = G__36886);

(invoc_array[(6)] = G__36887);

(invoc_array[(7)] = G__36888);

(invoc_array[(8)] = G__36889);

(invoc_array[(9)] = G__36890);

(invoc_array[(10)] = G__36891);

(invoc_array[(11)] = G__36892);

(invoc_array[(12)] = G__36893);

(invoc_array[(13)] = G__36894);

(invoc_array[(14)] = G__36895);

(invoc_array[(15)] = G__36896);

(invoc_array[(16)] = G__36897);

(invoc_array[(17)] = G__36898);

(invoc_array[(18)] = G__36899);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
}
break;
}
});

break;
case (20):
var recur__35329__auto__ = sci.impl.utils.recur;
var interrupt_fn__35330__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_20(G__36905,G__36906,G__36907,G__36908,G__36909,G__36910,G__36911,G__36912,G__36913,G__36914,G__36915,G__36916,G__36917,G__36918,G__36919,G__36920,G__36921,G__36922,G__36923,G__36924){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36905);

(invoc_array[(1)] = G__36906);

(invoc_array[(2)] = G__36907);

(invoc_array[(3)] = G__36908);

(invoc_array[(4)] = G__36909);

(invoc_array[(5)] = G__36910);

(invoc_array[(6)] = G__36911);

(invoc_array[(7)] = G__36912);

(invoc_array[(8)] = G__36913);

(invoc_array[(9)] = G__36914);

(invoc_array[(10)] = G__36915);

(invoc_array[(11)] = G__36916);

(invoc_array[(12)] = G__36917);

(invoc_array[(13)] = G__36918);

(invoc_array[(14)] = G__36919);

(invoc_array[(15)] = G__36920);

(invoc_array[(16)] = G__36921);

(invoc_array[(17)] = G__36922);

(invoc_array[(18)] = G__36923);

(invoc_array[(19)] = G__36924);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35330__auto__ == null)){
} else {
(interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35330__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35330__auto__.call(null));
}

var ret__35331__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35329__auto__ === ret__35331__auto__)){
continue;
} else {
return ret__35331__auto__;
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

var args_37218__$1 = args;
var i_37219 = (0);
while(true){
if((i_37219 < fixed_arity)){
(invoc_array[i_37219] = cljs.core.first(args_37218__$1));

var G__37220 = cljs.core.next(args_37218__$1);
var G__37221 = (i_37219 + (1));
args_37218__$1 = G__37220;
i_37219 = G__37221;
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
var G__37223__i = 0, G__37223__a = new Array(arguments.length -  0);
while (G__37223__i < G__37223__a.length) {G__37223__a[G__37223__i] = arguments[G__37223__i + 0]; ++G__37223__i;}
  args = new cljs.core.IndexedSeq(G__37223__a,0,null);
} 
return sci$impl$fns$fun_$_arity_many__delegate.call(this,args);};
sci$impl$fns$fun_$_arity_many.cljs$lang$maxFixedArity = 0;
sci$impl$fns$fun_$_arity_many.cljs$lang$applyTo = (function (arglist__37224){
var args = cljs.core.seq(arglist__37224);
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
var G__37225__delegate = function (args){
throw (new Error((function (){var arg_count = cljs.core.count(args);
var actual_count = (cljs.core.truth_(macro_QMARK_)?(arg_count - (2)):arg_count);
return (""+"Cannot call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_name)+" with "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(actual_count)+" arguments");
})()));
};
var G__37225 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__37226__i = 0, G__37226__a = new Array(arguments.length -  0);
while (G__37226__i < G__37226__a.length) {G__37226__a[G__37226__i] = arguments[G__37226__i + 0]; ++G__37226__i;}
  args = new cljs.core.IndexedSeq(G__37226__a,0,null);
} 
return G__37225__delegate.call(this,args);};
G__37225.cljs$lang$maxFixedArity = 0;
G__37225.cljs$lang$applyTo = (function (arglist__37227){
var args = cljs.core.seq(arglist__37227);
return G__37225__delegate(args);
});
G__37225.cljs$core$IFn$_invoke$arity$variadic = G__37225__delegate;
return G__37225;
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
var G__37230__delegate = function (a,b,c,d,more){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic((function (){var or__5162__auto__ = find_fn(((4) + cljs.core.count(more)));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return no_arity;
}
})(),a,b,c,d,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more], 0));
};
var G__37230 = function (a,b,c,d,var_args){
var more = null;
if (arguments.length > 4) {
var G__37231__i = 0, G__37231__a = new Array(arguments.length -  4);
while (G__37231__i < G__37231__a.length) {G__37231__a[G__37231__i] = arguments[G__37231__i + 4]; ++G__37231__i;}
  more = new cljs.core.IndexedSeq(G__37231__a,0,null);
} 
return G__37230__delegate.call(this,a,b,c,d,more);};
G__37230.cljs$lang$maxFixedArity = 4;
G__37230.cljs$lang$applyTo = (function (arglist__37232){
var a = cljs.core.first(arglist__37232);
arglist__37232 = cljs.core.next(arglist__37232);
var b = cljs.core.first(arglist__37232);
arglist__37232 = cljs.core.next(arglist__37232);
var c = cljs.core.first(arglist__37232);
arglist__37232 = cljs.core.next(arglist__37232);
var d = cljs.core.first(arglist__37232);
var more = cljs.core.rest(arglist__37232);
return G__37230__delegate(a,b,c,d,more);
});
G__37230.cljs$core$IFn$_invoke$arity$variadic = G__37230__delegate;
return G__37230;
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
var G__37233 = null;
if (arguments.length > 4) {
var G__37234__i = 0, G__37234__a = new Array(arguments.length -  4);
while (G__37234__i < G__37234__a.length) {G__37234__a[G__37234__i] = arguments[G__37234__i + 4]; ++G__37234__i;}
G__37233 = new cljs.core.IndexedSeq(G__37234__a,0,null);
}
return sci$impl$fns$multi_arity_dispatch_$_multi_arity__5.cljs$core$IFn$_invoke$arity$variadic(a,b,c,d, G__37233);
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
var G__37235 = cljs.core.next(params__$1);
var G__37236 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new_params,cljs.core.first(params__$1));
var G__37237 = lets;
params__$1 = G__37235;
new_params = G__37236;
lets = G__37237;
continue;
} else {
var gparam = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("p__");
var G__37238 = cljs.core.next(params__$1);
var G__37239 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new_params,gparam);
var G__37240 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(lets,cljs.core.first(params__$1)),gparam);
params__$1 = G__37238;
new_params = G__37239;
lets = G__37240;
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
var len__5897__auto___37243 = arguments.length;
var i__5898__auto___37244 = (0);
while(true){
if((i__5898__auto___37244 < len__5897__auto___37243)){
args__5903__auto__.push((arguments[i__5898__auto___37244]));

var G__37245 = (i__5898__auto___37244 + (1));
i__5898__auto___37244 = G__37245;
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
var fn_STAR__sym = (function (){var G__36982 = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"fn*","fn*",-752876845,null));
if(cljs.core.truth_(fn_sym_meta)){
return cljs.core.with_meta(G__36982,fn_sym_meta);
} else {
return G__36982;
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

var vec__36983 = sig;
var seq__36984 = cljs.core.seq(vec__36983);
var first__36985 = cljs.core.first(seq__36984);
var seq__36984__$1 = cljs.core.next(seq__36984);
var params = first__36985;
var body = seq__36984__$1;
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
(sci.impl.fns.fn_STAR__STAR_.cljs$lang$applyTo = (function (seq36968){
var G__36969 = cljs.core.first(seq36968);
var seq36968__$1 = cljs.core.next(seq36968);
var G__36970 = cljs.core.first(seq36968__$1);
var seq36968__$2 = cljs.core.next(seq36968__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__36969,G__36970,seq36968__$2);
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
var G__37252 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,cljs.core.identity(asig(cljs.core.first(fdecls))));
var G__37253 = cljs.core.next(fdecls);
ret = G__37252;
fdecls = G__37253;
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
var len__5897__auto___37254 = arguments.length;
var i__5898__auto___37255 = (0);
while(true){
if((i__5898__auto___37255 < len__5897__auto___37254)){
args__5903__auto__.push((arguments[i__5898__auto___37255]));

var G__37256 = (i__5898__auto___37255 + (1));
i__5898__auto___37255 = G__37256;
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
})())?cljs.core.with_meta(expr,(function (){var G__37012 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("sci.impl","fn","sci.impl/fn",1695180073),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"macro","macro",-867863404),macro_QMARK_,new cljs.core.Keyword(null,"fn-name","fn-name",-766594004),name], null)], null);
if(cljs.core.truth_(async_QMARK_)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__37012,new cljs.core.Keyword(null,"async","async",1050769601),true);
} else {
return G__37012;
}
})()):expr),null,(1),null)),(2),null)),(3),null));
return expr__$1;
}));

(sci.impl.fns.defn_STAR_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(sci.impl.fns.defn_STAR_.cljs$lang$applyTo = (function (seq36995){
var G__36996 = cljs.core.first(seq36995);
var seq36995__$1 = cljs.core.next(seq36995);
var G__36997 = cljs.core.first(seq36995__$1);
var seq36995__$2 = cljs.core.next(seq36995__$1);
var G__36998 = cljs.core.first(seq36995__$2);
var seq36995__$3 = cljs.core.next(seq36995__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__36996,G__36997,G__36998,seq36995__$3);
}));

sci.impl.fns.defmacro_STAR_ = (function sci$impl$fns$defmacro_STAR_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___37278 = arguments.length;
var i__5898__auto___37279 = (0);
while(true){
if((i__5898__auto___37279 < len__5897__auto___37278)){
args__5903__auto__.push((arguments[i__5898__auto___37279]));

var G__37280 = (i__5898__auto___37279 + (1));
i__5898__auto___37279 = G__37280;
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
var G__37281 = cljs.core.cons(f,p);
var G__37282 = cljs.core.next(args__$1);
p = G__37281;
args__$1 = G__37282;
continue;
} else {
if(cljs.core.map_QMARK_(f)){
var G__37285 = cljs.core.cons(f,p);
var G__37286 = cljs.core.next(args__$1);
p = G__37285;
args__$1 = G__37286;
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
var G__37287 = cljs.core.next(fd);
fd = G__37287;
continue;
} else {
if(cljs.core.map_QMARK_(cljs.core.first(fd))){
var G__37288 = cljs.core.next(fd);
fd = G__37288;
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
var G__37289 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,add_implicit_args(d));
var G__37290 = cljs.core.next(ds);
acc = G__37289;
ds = G__37290;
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
var G__37291 = cljs.core.next(p);
var G__37292 = cljs.core.cons(cljs.core.first(p),d);
p = G__37291;
d = G__37292;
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
(sci.impl.fns.defmacro_STAR_.cljs$lang$applyTo = (function (seq37020){
var G__37021 = cljs.core.first(seq37020);
var seq37020__$1 = cljs.core.next(seq37020);
var G__37022 = cljs.core.first(seq37020__$1);
var seq37020__$2 = cljs.core.next(seq37020__$1);
var G__37023 = cljs.core.first(seq37020__$2);
var seq37020__$3 = cljs.core.next(seq37020__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__37021,G__37022,G__37023,seq37020__$3);
}));


//# sourceMappingURL=sci.impl.fns.js.map
