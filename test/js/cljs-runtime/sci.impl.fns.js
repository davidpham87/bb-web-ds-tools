import "./cljs_env.js";
import "./cljs.core.js";
import "./sci.impl.macros.js";
import "./sci.impl.types.js";
import "./sci.impl.utils.js";
goog.provide('sci.impl.fns');
sci.impl.fns.this_as_sentinel = ({});
sci.impl.fns.fun = (function sci$impl$fns$fun(ctx,enclosed_array,_fn_body,fn_name,macro_QMARK_,fixed_arity,enclosed__GT_invocation,body,invoc_size,nsm,vararg_idx,this_as_idx){
var f = (cljs.core.truth_(vararg_idx)?(function (){var G__36274 = fixed_arity;
switch (G__36274) {
case (0):
var recur__35263__auto__ = sci.impl.utils.recur;
var interrupt_fn__35264__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_0__delegate = function (G__36275){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36275);

while(true){
if((interrupt_fn__35264__auto__ == null)){
} else {
(interrupt_fn__35264__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35264__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35264__auto__.call(null));
}

var ret__35265__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35263__auto__ === ret__35265__auto__)){
continue;
} else {
return ret__35265__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_0 = function (var_args){
var G__36275 = null;
if (arguments.length > 0) {
var G__36998__i = 0, G__36998__a = new Array(arguments.length -  0);
while (G__36998__i < G__36998__a.length) {G__36998__a[G__36998__i] = arguments[G__36998__i + 0]; ++G__36998__i;}
  G__36275 = new cljs.core.IndexedSeq(G__36998__a,0,null);
} 
return sci$impl$fns$fun_$_arity_0__delegate.call(this,G__36275);};
sci$impl$fns$fun_$_arity_0.cljs$lang$maxFixedArity = 0;
sci$impl$fns$fun_$_arity_0.cljs$lang$applyTo = (function (arglist__36999){
var G__36275 = cljs.core.seq(arglist__36999);
return sci$impl$fns$fun_$_arity_0__delegate(G__36275);
});
sci$impl$fns$fun_$_arity_0.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_0__delegate;
return sci$impl$fns$fun_$_arity_0;
})()
;

break;
case (1):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_1__delegate = function (G__36276,G__36277){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36276);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36277);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_1 = function (G__36276,var_args){
var G__36277 = null;
if (arguments.length > 1) {
var G__37000__i = 0, G__37000__a = new Array(arguments.length -  1);
while (G__37000__i < G__37000__a.length) {G__37000__a[G__37000__i] = arguments[G__37000__i + 1]; ++G__37000__i;}
  G__36277 = new cljs.core.IndexedSeq(G__37000__a,0,null);
} 
return sci$impl$fns$fun_$_arity_1__delegate.call(this,G__36276,G__36277);};
sci$impl$fns$fun_$_arity_1.cljs$lang$maxFixedArity = 1;
sci$impl$fns$fun_$_arity_1.cljs$lang$applyTo = (function (arglist__37001){
var G__36276 = cljs.core.first(arglist__37001);
var G__36277 = cljs.core.rest(arglist__37001);
return sci$impl$fns$fun_$_arity_1__delegate(G__36276,G__36277);
});
sci$impl$fns$fun_$_arity_1.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_1__delegate;
return sci$impl$fns$fun_$_arity_1;
})()
;

break;
case (2):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_2__delegate = function (G__36278,G__36279,G__36280){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36278);

(invoc_array[(1)] = G__36279);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36280);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_2 = function (G__36278,G__36279,var_args){
var G__36280 = null;
if (arguments.length > 2) {
var G__37002__i = 0, G__37002__a = new Array(arguments.length -  2);
while (G__37002__i < G__37002__a.length) {G__37002__a[G__37002__i] = arguments[G__37002__i + 2]; ++G__37002__i;}
  G__36280 = new cljs.core.IndexedSeq(G__37002__a,0,null);
} 
return sci$impl$fns$fun_$_arity_2__delegate.call(this,G__36278,G__36279,G__36280);};
sci$impl$fns$fun_$_arity_2.cljs$lang$maxFixedArity = 2;
sci$impl$fns$fun_$_arity_2.cljs$lang$applyTo = (function (arglist__37003){
var G__36278 = cljs.core.first(arglist__37003);
arglist__37003 = cljs.core.next(arglist__37003);
var G__36279 = cljs.core.first(arglist__37003);
var G__36280 = cljs.core.rest(arglist__37003);
return sci$impl$fns$fun_$_arity_2__delegate(G__36278,G__36279,G__36280);
});
sci$impl$fns$fun_$_arity_2.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_2__delegate;
return sci$impl$fns$fun_$_arity_2;
})()
;

break;
case (3):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_3__delegate = function (G__36287,G__36288,G__36289,G__36290){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36287);

(invoc_array[(1)] = G__36288);

(invoc_array[(2)] = G__36289);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36290);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_3 = function (G__36287,G__36288,G__36289,var_args){
var G__36290 = null;
if (arguments.length > 3) {
var G__37008__i = 0, G__37008__a = new Array(arguments.length -  3);
while (G__37008__i < G__37008__a.length) {G__37008__a[G__37008__i] = arguments[G__37008__i + 3]; ++G__37008__i;}
  G__36290 = new cljs.core.IndexedSeq(G__37008__a,0,null);
} 
return sci$impl$fns$fun_$_arity_3__delegate.call(this,G__36287,G__36288,G__36289,G__36290);};
sci$impl$fns$fun_$_arity_3.cljs$lang$maxFixedArity = 3;
sci$impl$fns$fun_$_arity_3.cljs$lang$applyTo = (function (arglist__37009){
var G__36287 = cljs.core.first(arglist__37009);
arglist__37009 = cljs.core.next(arglist__37009);
var G__36288 = cljs.core.first(arglist__37009);
arglist__37009 = cljs.core.next(arglist__37009);
var G__36289 = cljs.core.first(arglist__37009);
var G__36290 = cljs.core.rest(arglist__37009);
return sci$impl$fns$fun_$_arity_3__delegate(G__36287,G__36288,G__36289,G__36290);
});
sci$impl$fns$fun_$_arity_3.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_3__delegate;
return sci$impl$fns$fun_$_arity_3;
})()
;

break;
case (4):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_4__delegate = function (G__36291,G__36292,G__36293,G__36294,G__36295){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36291);

(invoc_array[(1)] = G__36292);

(invoc_array[(2)] = G__36293);

(invoc_array[(3)] = G__36294);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36295);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_4 = function (G__36291,G__36292,G__36293,G__36294,var_args){
var G__36295 = null;
if (arguments.length > 4) {
var G__37010__i = 0, G__37010__a = new Array(arguments.length -  4);
while (G__37010__i < G__37010__a.length) {G__37010__a[G__37010__i] = arguments[G__37010__i + 4]; ++G__37010__i;}
  G__36295 = new cljs.core.IndexedSeq(G__37010__a,0,null);
} 
return sci$impl$fns$fun_$_arity_4__delegate.call(this,G__36291,G__36292,G__36293,G__36294,G__36295);};
sci$impl$fns$fun_$_arity_4.cljs$lang$maxFixedArity = 4;
sci$impl$fns$fun_$_arity_4.cljs$lang$applyTo = (function (arglist__37011){
var G__36291 = cljs.core.first(arglist__37011);
arglist__37011 = cljs.core.next(arglist__37011);
var G__36292 = cljs.core.first(arglist__37011);
arglist__37011 = cljs.core.next(arglist__37011);
var G__36293 = cljs.core.first(arglist__37011);
arglist__37011 = cljs.core.next(arglist__37011);
var G__36294 = cljs.core.first(arglist__37011);
var G__36295 = cljs.core.rest(arglist__37011);
return sci$impl$fns$fun_$_arity_4__delegate(G__36291,G__36292,G__36293,G__36294,G__36295);
});
sci$impl$fns$fun_$_arity_4.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_4__delegate;
return sci$impl$fns$fun_$_arity_4;
})()
;

break;
case (5):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_5__delegate = function (G__36296,G__36297,G__36298,G__36299,G__36300,G__36301){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36296);

(invoc_array[(1)] = G__36297);

(invoc_array[(2)] = G__36298);

(invoc_array[(3)] = G__36299);

(invoc_array[(4)] = G__36300);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36301);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_5 = function (G__36296,G__36297,G__36298,G__36299,G__36300,var_args){
var G__36301 = null;
if (arguments.length > 5) {
var G__37016__i = 0, G__37016__a = new Array(arguments.length -  5);
while (G__37016__i < G__37016__a.length) {G__37016__a[G__37016__i] = arguments[G__37016__i + 5]; ++G__37016__i;}
  G__36301 = new cljs.core.IndexedSeq(G__37016__a,0,null);
} 
return sci$impl$fns$fun_$_arity_5__delegate.call(this,G__36296,G__36297,G__36298,G__36299,G__36300,G__36301);};
sci$impl$fns$fun_$_arity_5.cljs$lang$maxFixedArity = 5;
sci$impl$fns$fun_$_arity_5.cljs$lang$applyTo = (function (arglist__37019){
var G__36296 = cljs.core.first(arglist__37019);
arglist__37019 = cljs.core.next(arglist__37019);
var G__36297 = cljs.core.first(arglist__37019);
arglist__37019 = cljs.core.next(arglist__37019);
var G__36298 = cljs.core.first(arglist__37019);
arglist__37019 = cljs.core.next(arglist__37019);
var G__36299 = cljs.core.first(arglist__37019);
arglist__37019 = cljs.core.next(arglist__37019);
var G__36300 = cljs.core.first(arglist__37019);
var G__36301 = cljs.core.rest(arglist__37019);
return sci$impl$fns$fun_$_arity_5__delegate(G__36296,G__36297,G__36298,G__36299,G__36300,G__36301);
});
sci$impl$fns$fun_$_arity_5.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_5__delegate;
return sci$impl$fns$fun_$_arity_5;
})()
;

break;
case (6):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_6__delegate = function (G__36302,G__36303,G__36304,G__36305,G__36306,G__36307,G__36308){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36302);

(invoc_array[(1)] = G__36303);

(invoc_array[(2)] = G__36304);

(invoc_array[(3)] = G__36305);

(invoc_array[(4)] = G__36306);

(invoc_array[(5)] = G__36307);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36308);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_6 = function (G__36302,G__36303,G__36304,G__36305,G__36306,G__36307,var_args){
var G__36308 = null;
if (arguments.length > 6) {
var G__37022__i = 0, G__37022__a = new Array(arguments.length -  6);
while (G__37022__i < G__37022__a.length) {G__37022__a[G__37022__i] = arguments[G__37022__i + 6]; ++G__37022__i;}
  G__36308 = new cljs.core.IndexedSeq(G__37022__a,0,null);
} 
return sci$impl$fns$fun_$_arity_6__delegate.call(this,G__36302,G__36303,G__36304,G__36305,G__36306,G__36307,G__36308);};
sci$impl$fns$fun_$_arity_6.cljs$lang$maxFixedArity = 6;
sci$impl$fns$fun_$_arity_6.cljs$lang$applyTo = (function (arglist__37023){
var G__36302 = cljs.core.first(arglist__37023);
arglist__37023 = cljs.core.next(arglist__37023);
var G__36303 = cljs.core.first(arglist__37023);
arglist__37023 = cljs.core.next(arglist__37023);
var G__36304 = cljs.core.first(arglist__37023);
arglist__37023 = cljs.core.next(arglist__37023);
var G__36305 = cljs.core.first(arglist__37023);
arglist__37023 = cljs.core.next(arglist__37023);
var G__36306 = cljs.core.first(arglist__37023);
arglist__37023 = cljs.core.next(arglist__37023);
var G__36307 = cljs.core.first(arglist__37023);
var G__36308 = cljs.core.rest(arglist__37023);
return sci$impl$fns$fun_$_arity_6__delegate(G__36302,G__36303,G__36304,G__36305,G__36306,G__36307,G__36308);
});
sci$impl$fns$fun_$_arity_6.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_6__delegate;
return sci$impl$fns$fun_$_arity_6;
})()
;

break;
case (7):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_7__delegate = function (G__36309,G__36310,G__36311,G__36312,G__36313,G__36314,G__36315,G__36316){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36309);

(invoc_array[(1)] = G__36310);

(invoc_array[(2)] = G__36311);

(invoc_array[(3)] = G__36312);

(invoc_array[(4)] = G__36313);

(invoc_array[(5)] = G__36314);

(invoc_array[(6)] = G__36315);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36316);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_7 = function (G__36309,G__36310,G__36311,G__36312,G__36313,G__36314,G__36315,var_args){
var G__36316 = null;
if (arguments.length > 7) {
var G__37027__i = 0, G__37027__a = new Array(arguments.length -  7);
while (G__37027__i < G__37027__a.length) {G__37027__a[G__37027__i] = arguments[G__37027__i + 7]; ++G__37027__i;}
  G__36316 = new cljs.core.IndexedSeq(G__37027__a,0,null);
} 
return sci$impl$fns$fun_$_arity_7__delegate.call(this,G__36309,G__36310,G__36311,G__36312,G__36313,G__36314,G__36315,G__36316);};
sci$impl$fns$fun_$_arity_7.cljs$lang$maxFixedArity = 7;
sci$impl$fns$fun_$_arity_7.cljs$lang$applyTo = (function (arglist__37028){
var G__36309 = cljs.core.first(arglist__37028);
arglist__37028 = cljs.core.next(arglist__37028);
var G__36310 = cljs.core.first(arglist__37028);
arglist__37028 = cljs.core.next(arglist__37028);
var G__36311 = cljs.core.first(arglist__37028);
arglist__37028 = cljs.core.next(arglist__37028);
var G__36312 = cljs.core.first(arglist__37028);
arglist__37028 = cljs.core.next(arglist__37028);
var G__36313 = cljs.core.first(arglist__37028);
arglist__37028 = cljs.core.next(arglist__37028);
var G__36314 = cljs.core.first(arglist__37028);
arglist__37028 = cljs.core.next(arglist__37028);
var G__36315 = cljs.core.first(arglist__37028);
var G__36316 = cljs.core.rest(arglist__37028);
return sci$impl$fns$fun_$_arity_7__delegate(G__36309,G__36310,G__36311,G__36312,G__36313,G__36314,G__36315,G__36316);
});
sci$impl$fns$fun_$_arity_7.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_7__delegate;
return sci$impl$fns$fun_$_arity_7;
})()
;

break;
case (8):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_8__delegate = function (G__36323,G__36324,G__36325,G__36326,G__36327,G__36328,G__36329,G__36330,G__36331){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36323);

(invoc_array[(1)] = G__36324);

(invoc_array[(2)] = G__36325);

(invoc_array[(3)] = G__36326);

(invoc_array[(4)] = G__36327);

(invoc_array[(5)] = G__36328);

(invoc_array[(6)] = G__36329);

(invoc_array[(7)] = G__36330);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36331);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_8 = function (G__36323,G__36324,G__36325,G__36326,G__36327,G__36328,G__36329,G__36330,var_args){
var G__36331 = null;
if (arguments.length > 8) {
var G__37036__i = 0, G__37036__a = new Array(arguments.length -  8);
while (G__37036__i < G__37036__a.length) {G__37036__a[G__37036__i] = arguments[G__37036__i + 8]; ++G__37036__i;}
  G__36331 = new cljs.core.IndexedSeq(G__37036__a,0,null);
} 
return sci$impl$fns$fun_$_arity_8__delegate.call(this,G__36323,G__36324,G__36325,G__36326,G__36327,G__36328,G__36329,G__36330,G__36331);};
sci$impl$fns$fun_$_arity_8.cljs$lang$maxFixedArity = 8;
sci$impl$fns$fun_$_arity_8.cljs$lang$applyTo = (function (arglist__37037){
var G__36323 = cljs.core.first(arglist__37037);
arglist__37037 = cljs.core.next(arglist__37037);
var G__36324 = cljs.core.first(arglist__37037);
arglist__37037 = cljs.core.next(arglist__37037);
var G__36325 = cljs.core.first(arglist__37037);
arglist__37037 = cljs.core.next(arglist__37037);
var G__36326 = cljs.core.first(arglist__37037);
arglist__37037 = cljs.core.next(arglist__37037);
var G__36327 = cljs.core.first(arglist__37037);
arglist__37037 = cljs.core.next(arglist__37037);
var G__36328 = cljs.core.first(arglist__37037);
arglist__37037 = cljs.core.next(arglist__37037);
var G__36329 = cljs.core.first(arglist__37037);
arglist__37037 = cljs.core.next(arglist__37037);
var G__36330 = cljs.core.first(arglist__37037);
var G__36331 = cljs.core.rest(arglist__37037);
return sci$impl$fns$fun_$_arity_8__delegate(G__36323,G__36324,G__36325,G__36326,G__36327,G__36328,G__36329,G__36330,G__36331);
});
sci$impl$fns$fun_$_arity_8.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_8__delegate;
return sci$impl$fns$fun_$_arity_8;
})()
;

break;
case (9):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_9__delegate = function (G__36332,G__36333,G__36334,G__36335,G__36336,G__36337,G__36338,G__36339,G__36340,G__36341){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36332);

(invoc_array[(1)] = G__36333);

(invoc_array[(2)] = G__36334);

(invoc_array[(3)] = G__36335);

(invoc_array[(4)] = G__36336);

(invoc_array[(5)] = G__36337);

(invoc_array[(6)] = G__36338);

(invoc_array[(7)] = G__36339);

(invoc_array[(8)] = G__36340);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36341);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_9 = function (G__36332,G__36333,G__36334,G__36335,G__36336,G__36337,G__36338,G__36339,G__36340,var_args){
var G__36341 = null;
if (arguments.length > 9) {
var G__37044__i = 0, G__37044__a = new Array(arguments.length -  9);
while (G__37044__i < G__37044__a.length) {G__37044__a[G__37044__i] = arguments[G__37044__i + 9]; ++G__37044__i;}
  G__36341 = new cljs.core.IndexedSeq(G__37044__a,0,null);
} 
return sci$impl$fns$fun_$_arity_9__delegate.call(this,G__36332,G__36333,G__36334,G__36335,G__36336,G__36337,G__36338,G__36339,G__36340,G__36341);};
sci$impl$fns$fun_$_arity_9.cljs$lang$maxFixedArity = 9;
sci$impl$fns$fun_$_arity_9.cljs$lang$applyTo = (function (arglist__37045){
var G__36332 = cljs.core.first(arglist__37045);
arglist__37045 = cljs.core.next(arglist__37045);
var G__36333 = cljs.core.first(arglist__37045);
arglist__37045 = cljs.core.next(arglist__37045);
var G__36334 = cljs.core.first(arglist__37045);
arglist__37045 = cljs.core.next(arglist__37045);
var G__36335 = cljs.core.first(arglist__37045);
arglist__37045 = cljs.core.next(arglist__37045);
var G__36336 = cljs.core.first(arglist__37045);
arglist__37045 = cljs.core.next(arglist__37045);
var G__36337 = cljs.core.first(arglist__37045);
arglist__37045 = cljs.core.next(arglist__37045);
var G__36338 = cljs.core.first(arglist__37045);
arglist__37045 = cljs.core.next(arglist__37045);
var G__36339 = cljs.core.first(arglist__37045);
arglist__37045 = cljs.core.next(arglist__37045);
var G__36340 = cljs.core.first(arglist__37045);
var G__36341 = cljs.core.rest(arglist__37045);
return sci$impl$fns$fun_$_arity_9__delegate(G__36332,G__36333,G__36334,G__36335,G__36336,G__36337,G__36338,G__36339,G__36340,G__36341);
});
sci$impl$fns$fun_$_arity_9.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_9__delegate;
return sci$impl$fns$fun_$_arity_9;
})()
;

break;
case (10):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_10__delegate = function (G__36342,G__36343,G__36344,G__36345,G__36346,G__36347,G__36348,G__36349,G__36350,G__36351,G__36352){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36342);

(invoc_array[(1)] = G__36343);

(invoc_array[(2)] = G__36344);

(invoc_array[(3)] = G__36345);

(invoc_array[(4)] = G__36346);

(invoc_array[(5)] = G__36347);

(invoc_array[(6)] = G__36348);

(invoc_array[(7)] = G__36349);

(invoc_array[(8)] = G__36350);

(invoc_array[(9)] = G__36351);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36352);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_10 = function (G__36342,G__36343,G__36344,G__36345,G__36346,G__36347,G__36348,G__36349,G__36350,G__36351,var_args){
var G__36352 = null;
if (arguments.length > 10) {
var G__37048__i = 0, G__37048__a = new Array(arguments.length -  10);
while (G__37048__i < G__37048__a.length) {G__37048__a[G__37048__i] = arguments[G__37048__i + 10]; ++G__37048__i;}
  G__36352 = new cljs.core.IndexedSeq(G__37048__a,0,null);
} 
return sci$impl$fns$fun_$_arity_10__delegate.call(this,G__36342,G__36343,G__36344,G__36345,G__36346,G__36347,G__36348,G__36349,G__36350,G__36351,G__36352);};
sci$impl$fns$fun_$_arity_10.cljs$lang$maxFixedArity = 10;
sci$impl$fns$fun_$_arity_10.cljs$lang$applyTo = (function (arglist__37049){
var G__36342 = cljs.core.first(arglist__37049);
arglist__37049 = cljs.core.next(arglist__37049);
var G__36343 = cljs.core.first(arglist__37049);
arglist__37049 = cljs.core.next(arglist__37049);
var G__36344 = cljs.core.first(arglist__37049);
arglist__37049 = cljs.core.next(arglist__37049);
var G__36345 = cljs.core.first(arglist__37049);
arglist__37049 = cljs.core.next(arglist__37049);
var G__36346 = cljs.core.first(arglist__37049);
arglist__37049 = cljs.core.next(arglist__37049);
var G__36347 = cljs.core.first(arglist__37049);
arglist__37049 = cljs.core.next(arglist__37049);
var G__36348 = cljs.core.first(arglist__37049);
arglist__37049 = cljs.core.next(arglist__37049);
var G__36349 = cljs.core.first(arglist__37049);
arglist__37049 = cljs.core.next(arglist__37049);
var G__36350 = cljs.core.first(arglist__37049);
arglist__37049 = cljs.core.next(arglist__37049);
var G__36351 = cljs.core.first(arglist__37049);
var G__36352 = cljs.core.rest(arglist__37049);
return sci$impl$fns$fun_$_arity_10__delegate(G__36342,G__36343,G__36344,G__36345,G__36346,G__36347,G__36348,G__36349,G__36350,G__36351,G__36352);
});
sci$impl$fns$fun_$_arity_10.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_10__delegate;
return sci$impl$fns$fun_$_arity_10;
})()
;

break;
case (11):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_11__delegate = function (G__36358,G__36359,G__36360,G__36361,G__36362,G__36363,G__36364,G__36365,G__36366,G__36367,G__36368,G__36369){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36358);

(invoc_array[(1)] = G__36359);

(invoc_array[(2)] = G__36360);

(invoc_array[(3)] = G__36361);

(invoc_array[(4)] = G__36362);

(invoc_array[(5)] = G__36363);

(invoc_array[(6)] = G__36364);

(invoc_array[(7)] = G__36365);

(invoc_array[(8)] = G__36366);

(invoc_array[(9)] = G__36367);

(invoc_array[(10)] = G__36368);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36369);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_11 = function (G__36358,G__36359,G__36360,G__36361,G__36362,G__36363,G__36364,G__36365,G__36366,G__36367,G__36368,var_args){
var G__36369 = null;
if (arguments.length > 11) {
var G__37053__i = 0, G__37053__a = new Array(arguments.length -  11);
while (G__37053__i < G__37053__a.length) {G__37053__a[G__37053__i] = arguments[G__37053__i + 11]; ++G__37053__i;}
  G__36369 = new cljs.core.IndexedSeq(G__37053__a,0,null);
} 
return sci$impl$fns$fun_$_arity_11__delegate.call(this,G__36358,G__36359,G__36360,G__36361,G__36362,G__36363,G__36364,G__36365,G__36366,G__36367,G__36368,G__36369);};
sci$impl$fns$fun_$_arity_11.cljs$lang$maxFixedArity = 11;
sci$impl$fns$fun_$_arity_11.cljs$lang$applyTo = (function (arglist__37054){
var G__36358 = cljs.core.first(arglist__37054);
arglist__37054 = cljs.core.next(arglist__37054);
var G__36359 = cljs.core.first(arglist__37054);
arglist__37054 = cljs.core.next(arglist__37054);
var G__36360 = cljs.core.first(arglist__37054);
arglist__37054 = cljs.core.next(arglist__37054);
var G__36361 = cljs.core.first(arglist__37054);
arglist__37054 = cljs.core.next(arglist__37054);
var G__36362 = cljs.core.first(arglist__37054);
arglist__37054 = cljs.core.next(arglist__37054);
var G__36363 = cljs.core.first(arglist__37054);
arglist__37054 = cljs.core.next(arglist__37054);
var G__36364 = cljs.core.first(arglist__37054);
arglist__37054 = cljs.core.next(arglist__37054);
var G__36365 = cljs.core.first(arglist__37054);
arglist__37054 = cljs.core.next(arglist__37054);
var G__36366 = cljs.core.first(arglist__37054);
arglist__37054 = cljs.core.next(arglist__37054);
var G__36367 = cljs.core.first(arglist__37054);
arglist__37054 = cljs.core.next(arglist__37054);
var G__36368 = cljs.core.first(arglist__37054);
var G__36369 = cljs.core.rest(arglist__37054);
return sci$impl$fns$fun_$_arity_11__delegate(G__36358,G__36359,G__36360,G__36361,G__36362,G__36363,G__36364,G__36365,G__36366,G__36367,G__36368,G__36369);
});
sci$impl$fns$fun_$_arity_11.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_11__delegate;
return sci$impl$fns$fun_$_arity_11;
})()
;

break;
case (12):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_12__delegate = function (G__36370,G__36371,G__36372,G__36373,G__36374,G__36375,G__36376,G__36377,G__36378,G__36379,G__36380,G__36381,G__36382){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36370);

(invoc_array[(1)] = G__36371);

(invoc_array[(2)] = G__36372);

(invoc_array[(3)] = G__36373);

(invoc_array[(4)] = G__36374);

(invoc_array[(5)] = G__36375);

(invoc_array[(6)] = G__36376);

(invoc_array[(7)] = G__36377);

(invoc_array[(8)] = G__36378);

(invoc_array[(9)] = G__36379);

(invoc_array[(10)] = G__36380);

(invoc_array[(11)] = G__36381);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36382);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_12 = function (G__36370,G__36371,G__36372,G__36373,G__36374,G__36375,G__36376,G__36377,G__36378,G__36379,G__36380,G__36381,var_args){
var G__36382 = null;
if (arguments.length > 12) {
var G__37057__i = 0, G__37057__a = new Array(arguments.length -  12);
while (G__37057__i < G__37057__a.length) {G__37057__a[G__37057__i] = arguments[G__37057__i + 12]; ++G__37057__i;}
  G__36382 = new cljs.core.IndexedSeq(G__37057__a,0,null);
} 
return sci$impl$fns$fun_$_arity_12__delegate.call(this,G__36370,G__36371,G__36372,G__36373,G__36374,G__36375,G__36376,G__36377,G__36378,G__36379,G__36380,G__36381,G__36382);};
sci$impl$fns$fun_$_arity_12.cljs$lang$maxFixedArity = 12;
sci$impl$fns$fun_$_arity_12.cljs$lang$applyTo = (function (arglist__37058){
var G__36370 = cljs.core.first(arglist__37058);
arglist__37058 = cljs.core.next(arglist__37058);
var G__36371 = cljs.core.first(arglist__37058);
arglist__37058 = cljs.core.next(arglist__37058);
var G__36372 = cljs.core.first(arglist__37058);
arglist__37058 = cljs.core.next(arglist__37058);
var G__36373 = cljs.core.first(arglist__37058);
arglist__37058 = cljs.core.next(arglist__37058);
var G__36374 = cljs.core.first(arglist__37058);
arglist__37058 = cljs.core.next(arglist__37058);
var G__36375 = cljs.core.first(arglist__37058);
arglist__37058 = cljs.core.next(arglist__37058);
var G__36376 = cljs.core.first(arglist__37058);
arglist__37058 = cljs.core.next(arglist__37058);
var G__36377 = cljs.core.first(arglist__37058);
arglist__37058 = cljs.core.next(arglist__37058);
var G__36378 = cljs.core.first(arglist__37058);
arglist__37058 = cljs.core.next(arglist__37058);
var G__36379 = cljs.core.first(arglist__37058);
arglist__37058 = cljs.core.next(arglist__37058);
var G__36380 = cljs.core.first(arglist__37058);
arglist__37058 = cljs.core.next(arglist__37058);
var G__36381 = cljs.core.first(arglist__37058);
var G__36382 = cljs.core.rest(arglist__37058);
return sci$impl$fns$fun_$_arity_12__delegate(G__36370,G__36371,G__36372,G__36373,G__36374,G__36375,G__36376,G__36377,G__36378,G__36379,G__36380,G__36381,G__36382);
});
sci$impl$fns$fun_$_arity_12.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_12__delegate;
return sci$impl$fns$fun_$_arity_12;
})()
;

break;
case (13):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_13__delegate = function (G__36383,G__36384,G__36385,G__36386,G__36387,G__36388,G__36389,G__36390,G__36391,G__36392,G__36393,G__36394,G__36395,G__36396){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36383);

(invoc_array[(1)] = G__36384);

(invoc_array[(2)] = G__36385);

(invoc_array[(3)] = G__36386);

(invoc_array[(4)] = G__36387);

(invoc_array[(5)] = G__36388);

(invoc_array[(6)] = G__36389);

(invoc_array[(7)] = G__36390);

(invoc_array[(8)] = G__36391);

(invoc_array[(9)] = G__36392);

(invoc_array[(10)] = G__36393);

(invoc_array[(11)] = G__36394);

(invoc_array[(12)] = G__36395);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36396);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_13 = function (G__36383,G__36384,G__36385,G__36386,G__36387,G__36388,G__36389,G__36390,G__36391,G__36392,G__36393,G__36394,G__36395,var_args){
var G__36396 = null;
if (arguments.length > 13) {
var G__37089__i = 0, G__37089__a = new Array(arguments.length -  13);
while (G__37089__i < G__37089__a.length) {G__37089__a[G__37089__i] = arguments[G__37089__i + 13]; ++G__37089__i;}
  G__36396 = new cljs.core.IndexedSeq(G__37089__a,0,null);
} 
return sci$impl$fns$fun_$_arity_13__delegate.call(this,G__36383,G__36384,G__36385,G__36386,G__36387,G__36388,G__36389,G__36390,G__36391,G__36392,G__36393,G__36394,G__36395,G__36396);};
sci$impl$fns$fun_$_arity_13.cljs$lang$maxFixedArity = 13;
sci$impl$fns$fun_$_arity_13.cljs$lang$applyTo = (function (arglist__37094){
var G__36383 = cljs.core.first(arglist__37094);
arglist__37094 = cljs.core.next(arglist__37094);
var G__36384 = cljs.core.first(arglist__37094);
arglist__37094 = cljs.core.next(arglist__37094);
var G__36385 = cljs.core.first(arglist__37094);
arglist__37094 = cljs.core.next(arglist__37094);
var G__36386 = cljs.core.first(arglist__37094);
arglist__37094 = cljs.core.next(arglist__37094);
var G__36387 = cljs.core.first(arglist__37094);
arglist__37094 = cljs.core.next(arglist__37094);
var G__36388 = cljs.core.first(arglist__37094);
arglist__37094 = cljs.core.next(arglist__37094);
var G__36389 = cljs.core.first(arglist__37094);
arglist__37094 = cljs.core.next(arglist__37094);
var G__36390 = cljs.core.first(arglist__37094);
arglist__37094 = cljs.core.next(arglist__37094);
var G__36391 = cljs.core.first(arglist__37094);
arglist__37094 = cljs.core.next(arglist__37094);
var G__36392 = cljs.core.first(arglist__37094);
arglist__37094 = cljs.core.next(arglist__37094);
var G__36393 = cljs.core.first(arglist__37094);
arglist__37094 = cljs.core.next(arglist__37094);
var G__36394 = cljs.core.first(arglist__37094);
arglist__37094 = cljs.core.next(arglist__37094);
var G__36395 = cljs.core.first(arglist__37094);
var G__36396 = cljs.core.rest(arglist__37094);
return sci$impl$fns$fun_$_arity_13__delegate(G__36383,G__36384,G__36385,G__36386,G__36387,G__36388,G__36389,G__36390,G__36391,G__36392,G__36393,G__36394,G__36395,G__36396);
});
sci$impl$fns$fun_$_arity_13.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_13__delegate;
return sci$impl$fns$fun_$_arity_13;
})()
;

break;
case (14):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_14__delegate = function (G__36399,G__36400,G__36401,G__36402,G__36403,G__36404,G__36405,G__36406,G__36407,G__36408,G__36409,G__36410,G__36411,G__36412,G__36413){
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

(invoc_array[(13)] = G__36412);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36413);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_14 = function (G__36399,G__36400,G__36401,G__36402,G__36403,G__36404,G__36405,G__36406,G__36407,G__36408,G__36409,G__36410,G__36411,G__36412,var_args){
var G__36413 = null;
if (arguments.length > 14) {
var G__37134__i = 0, G__37134__a = new Array(arguments.length -  14);
while (G__37134__i < G__37134__a.length) {G__37134__a[G__37134__i] = arguments[G__37134__i + 14]; ++G__37134__i;}
  G__36413 = new cljs.core.IndexedSeq(G__37134__a,0,null);
} 
return sci$impl$fns$fun_$_arity_14__delegate.call(this,G__36399,G__36400,G__36401,G__36402,G__36403,G__36404,G__36405,G__36406,G__36407,G__36408,G__36409,G__36410,G__36411,G__36412,G__36413);};
sci$impl$fns$fun_$_arity_14.cljs$lang$maxFixedArity = 14;
sci$impl$fns$fun_$_arity_14.cljs$lang$applyTo = (function (arglist__37135){
var G__36399 = cljs.core.first(arglist__37135);
arglist__37135 = cljs.core.next(arglist__37135);
var G__36400 = cljs.core.first(arglist__37135);
arglist__37135 = cljs.core.next(arglist__37135);
var G__36401 = cljs.core.first(arglist__37135);
arglist__37135 = cljs.core.next(arglist__37135);
var G__36402 = cljs.core.first(arglist__37135);
arglist__37135 = cljs.core.next(arglist__37135);
var G__36403 = cljs.core.first(arglist__37135);
arglist__37135 = cljs.core.next(arglist__37135);
var G__36404 = cljs.core.first(arglist__37135);
arglist__37135 = cljs.core.next(arglist__37135);
var G__36405 = cljs.core.first(arglist__37135);
arglist__37135 = cljs.core.next(arglist__37135);
var G__36406 = cljs.core.first(arglist__37135);
arglist__37135 = cljs.core.next(arglist__37135);
var G__36407 = cljs.core.first(arglist__37135);
arglist__37135 = cljs.core.next(arglist__37135);
var G__36408 = cljs.core.first(arglist__37135);
arglist__37135 = cljs.core.next(arglist__37135);
var G__36409 = cljs.core.first(arglist__37135);
arglist__37135 = cljs.core.next(arglist__37135);
var G__36410 = cljs.core.first(arglist__37135);
arglist__37135 = cljs.core.next(arglist__37135);
var G__36411 = cljs.core.first(arglist__37135);
arglist__37135 = cljs.core.next(arglist__37135);
var G__36412 = cljs.core.first(arglist__37135);
var G__36413 = cljs.core.rest(arglist__37135);
return sci$impl$fns$fun_$_arity_14__delegate(G__36399,G__36400,G__36401,G__36402,G__36403,G__36404,G__36405,G__36406,G__36407,G__36408,G__36409,G__36410,G__36411,G__36412,G__36413);
});
sci$impl$fns$fun_$_arity_14.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_14__delegate;
return sci$impl$fns$fun_$_arity_14;
})()
;

break;
case (15):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_15__delegate = function (G__36414,G__36415,G__36416,G__36417,G__36418,G__36419,G__36420,G__36421,G__36422,G__36423,G__36424,G__36425,G__36426,G__36427,G__36428,G__36429){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36414);

(invoc_array[(1)] = G__36415);

(invoc_array[(2)] = G__36416);

(invoc_array[(3)] = G__36417);

(invoc_array[(4)] = G__36418);

(invoc_array[(5)] = G__36419);

(invoc_array[(6)] = G__36420);

(invoc_array[(7)] = G__36421);

(invoc_array[(8)] = G__36422);

(invoc_array[(9)] = G__36423);

(invoc_array[(10)] = G__36424);

(invoc_array[(11)] = G__36425);

(invoc_array[(12)] = G__36426);

(invoc_array[(13)] = G__36427);

(invoc_array[(14)] = G__36428);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36429);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_15 = function (G__36414,G__36415,G__36416,G__36417,G__36418,G__36419,G__36420,G__36421,G__36422,G__36423,G__36424,G__36425,G__36426,G__36427,G__36428,var_args){
var G__36429 = null;
if (arguments.length > 15) {
var G__37142__i = 0, G__37142__a = new Array(arguments.length -  15);
while (G__37142__i < G__37142__a.length) {G__37142__a[G__37142__i] = arguments[G__37142__i + 15]; ++G__37142__i;}
  G__36429 = new cljs.core.IndexedSeq(G__37142__a,0,null);
} 
return sci$impl$fns$fun_$_arity_15__delegate.call(this,G__36414,G__36415,G__36416,G__36417,G__36418,G__36419,G__36420,G__36421,G__36422,G__36423,G__36424,G__36425,G__36426,G__36427,G__36428,G__36429);};
sci$impl$fns$fun_$_arity_15.cljs$lang$maxFixedArity = 15;
sci$impl$fns$fun_$_arity_15.cljs$lang$applyTo = (function (arglist__37143){
var G__36414 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36415 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36416 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36417 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36418 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36419 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36420 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36421 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36422 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36423 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36424 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36425 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36426 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36427 = cljs.core.first(arglist__37143);
arglist__37143 = cljs.core.next(arglist__37143);
var G__36428 = cljs.core.first(arglist__37143);
var G__36429 = cljs.core.rest(arglist__37143);
return sci$impl$fns$fun_$_arity_15__delegate(G__36414,G__36415,G__36416,G__36417,G__36418,G__36419,G__36420,G__36421,G__36422,G__36423,G__36424,G__36425,G__36426,G__36427,G__36428,G__36429);
});
sci$impl$fns$fun_$_arity_15.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_15__delegate;
return sci$impl$fns$fun_$_arity_15;
})()
;

break;
case (16):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_16__delegate = function (G__36430,G__36431,G__36432,G__36433,G__36434,G__36435,G__36436,G__36437,G__36438,G__36439,G__36440,G__36441,G__36442,G__36443,G__36444,G__36445,G__36446){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36430);

(invoc_array[(1)] = G__36431);

(invoc_array[(2)] = G__36432);

(invoc_array[(3)] = G__36433);

(invoc_array[(4)] = G__36434);

(invoc_array[(5)] = G__36435);

(invoc_array[(6)] = G__36436);

(invoc_array[(7)] = G__36437);

(invoc_array[(8)] = G__36438);

(invoc_array[(9)] = G__36439);

(invoc_array[(10)] = G__36440);

(invoc_array[(11)] = G__36441);

(invoc_array[(12)] = G__36442);

(invoc_array[(13)] = G__36443);

(invoc_array[(14)] = G__36444);

(invoc_array[(15)] = G__36445);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36446);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_16 = function (G__36430,G__36431,G__36432,G__36433,G__36434,G__36435,G__36436,G__36437,G__36438,G__36439,G__36440,G__36441,G__36442,G__36443,G__36444,G__36445,var_args){
var G__36446 = null;
if (arguments.length > 16) {
var G__37147__i = 0, G__37147__a = new Array(arguments.length -  16);
while (G__37147__i < G__37147__a.length) {G__37147__a[G__37147__i] = arguments[G__37147__i + 16]; ++G__37147__i;}
  G__36446 = new cljs.core.IndexedSeq(G__37147__a,0,null);
} 
return sci$impl$fns$fun_$_arity_16__delegate.call(this,G__36430,G__36431,G__36432,G__36433,G__36434,G__36435,G__36436,G__36437,G__36438,G__36439,G__36440,G__36441,G__36442,G__36443,G__36444,G__36445,G__36446);};
sci$impl$fns$fun_$_arity_16.cljs$lang$maxFixedArity = 16;
sci$impl$fns$fun_$_arity_16.cljs$lang$applyTo = (function (arglist__37148){
var G__36430 = cljs.core.first(arglist__37148);
arglist__37148 = cljs.core.next(arglist__37148);
var G__36431 = cljs.core.first(arglist__37148);
arglist__37148 = cljs.core.next(arglist__37148);
var G__36432 = cljs.core.first(arglist__37148);
arglist__37148 = cljs.core.next(arglist__37148);
var G__36433 = cljs.core.first(arglist__37148);
arglist__37148 = cljs.core.next(arglist__37148);
var G__36434 = cljs.core.first(arglist__37148);
arglist__37148 = cljs.core.next(arglist__37148);
var G__36435 = cljs.core.first(arglist__37148);
arglist__37148 = cljs.core.next(arglist__37148);
var G__36436 = cljs.core.first(arglist__37148);
arglist__37148 = cljs.core.next(arglist__37148);
var G__36437 = cljs.core.first(arglist__37148);
arglist__37148 = cljs.core.next(arglist__37148);
var G__36438 = cljs.core.first(arglist__37148);
arglist__37148 = cljs.core.next(arglist__37148);
var G__36439 = cljs.core.first(arglist__37148);
arglist__37148 = cljs.core.next(arglist__37148);
var G__36440 = cljs.core.first(arglist__37148);
arglist__37148 = cljs.core.next(arglist__37148);
var G__36441 = cljs.core.first(arglist__37148);
arglist__37148 = cljs.core.next(arglist__37148);
var G__36442 = cljs.core.first(arglist__37148);
arglist__37148 = cljs.core.next(arglist__37148);
var G__36443 = cljs.core.first(arglist__37148);
arglist__37148 = cljs.core.next(arglist__37148);
var G__36444 = cljs.core.first(arglist__37148);
arglist__37148 = cljs.core.next(arglist__37148);
var G__36445 = cljs.core.first(arglist__37148);
var G__36446 = cljs.core.rest(arglist__37148);
return sci$impl$fns$fun_$_arity_16__delegate(G__36430,G__36431,G__36432,G__36433,G__36434,G__36435,G__36436,G__36437,G__36438,G__36439,G__36440,G__36441,G__36442,G__36443,G__36444,G__36445,G__36446);
});
sci$impl$fns$fun_$_arity_16.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_16__delegate;
return sci$impl$fns$fun_$_arity_16;
})()
;

break;
case (17):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_17__delegate = function (G__36449,G__36450,G__36451,G__36452,G__36453,G__36454,G__36455,G__36456,G__36457,G__36458,G__36459,G__36460,G__36461,G__36462,G__36463,G__36464,G__36465,G__36466){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36449);

(invoc_array[(1)] = G__36450);

(invoc_array[(2)] = G__36451);

(invoc_array[(3)] = G__36452);

(invoc_array[(4)] = G__36453);

(invoc_array[(5)] = G__36454);

(invoc_array[(6)] = G__36455);

(invoc_array[(7)] = G__36456);

(invoc_array[(8)] = G__36457);

(invoc_array[(9)] = G__36458);

(invoc_array[(10)] = G__36459);

(invoc_array[(11)] = G__36460);

(invoc_array[(12)] = G__36461);

(invoc_array[(13)] = G__36462);

(invoc_array[(14)] = G__36463);

(invoc_array[(15)] = G__36464);

(invoc_array[(16)] = G__36465);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36466);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_17 = function (G__36449,G__36450,G__36451,G__36452,G__36453,G__36454,G__36455,G__36456,G__36457,G__36458,G__36459,G__36460,G__36461,G__36462,G__36463,G__36464,G__36465,var_args){
var G__36466 = null;
if (arguments.length > 17) {
var G__37152__i = 0, G__37152__a = new Array(arguments.length -  17);
while (G__37152__i < G__37152__a.length) {G__37152__a[G__37152__i] = arguments[G__37152__i + 17]; ++G__37152__i;}
  G__36466 = new cljs.core.IndexedSeq(G__37152__a,0,null);
} 
return sci$impl$fns$fun_$_arity_17__delegate.call(this,G__36449,G__36450,G__36451,G__36452,G__36453,G__36454,G__36455,G__36456,G__36457,G__36458,G__36459,G__36460,G__36461,G__36462,G__36463,G__36464,G__36465,G__36466);};
sci$impl$fns$fun_$_arity_17.cljs$lang$maxFixedArity = 17;
sci$impl$fns$fun_$_arity_17.cljs$lang$applyTo = (function (arglist__37153){
var G__36449 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36450 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36451 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36452 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36453 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36454 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36455 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36456 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36457 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36458 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36459 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36460 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36461 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36462 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36463 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36464 = cljs.core.first(arglist__37153);
arglist__37153 = cljs.core.next(arglist__37153);
var G__36465 = cljs.core.first(arglist__37153);
var G__36466 = cljs.core.rest(arglist__37153);
return sci$impl$fns$fun_$_arity_17__delegate(G__36449,G__36450,G__36451,G__36452,G__36453,G__36454,G__36455,G__36456,G__36457,G__36458,G__36459,G__36460,G__36461,G__36462,G__36463,G__36464,G__36465,G__36466);
});
sci$impl$fns$fun_$_arity_17.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_17__delegate;
return sci$impl$fns$fun_$_arity_17;
})()
;

break;
case (18):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_18__delegate = function (G__36467,G__36468,G__36469,G__36470,G__36471,G__36472,G__36473,G__36474,G__36475,G__36476,G__36477,G__36478,G__36479,G__36480,G__36481,G__36482,G__36483,G__36484,G__36485){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36467);

(invoc_array[(1)] = G__36468);

(invoc_array[(2)] = G__36469);

(invoc_array[(3)] = G__36470);

(invoc_array[(4)] = G__36471);

(invoc_array[(5)] = G__36472);

(invoc_array[(6)] = G__36473);

(invoc_array[(7)] = G__36474);

(invoc_array[(8)] = G__36475);

(invoc_array[(9)] = G__36476);

(invoc_array[(10)] = G__36477);

(invoc_array[(11)] = G__36478);

(invoc_array[(12)] = G__36479);

(invoc_array[(13)] = G__36480);

(invoc_array[(14)] = G__36481);

(invoc_array[(15)] = G__36482);

(invoc_array[(16)] = G__36483);

(invoc_array[(17)] = G__36484);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36485);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_18 = function (G__36467,G__36468,G__36469,G__36470,G__36471,G__36472,G__36473,G__36474,G__36475,G__36476,G__36477,G__36478,G__36479,G__36480,G__36481,G__36482,G__36483,G__36484,var_args){
var G__36485 = null;
if (arguments.length > 18) {
var G__37157__i = 0, G__37157__a = new Array(arguments.length -  18);
while (G__37157__i < G__37157__a.length) {G__37157__a[G__37157__i] = arguments[G__37157__i + 18]; ++G__37157__i;}
  G__36485 = new cljs.core.IndexedSeq(G__37157__a,0,null);
} 
return sci$impl$fns$fun_$_arity_18__delegate.call(this,G__36467,G__36468,G__36469,G__36470,G__36471,G__36472,G__36473,G__36474,G__36475,G__36476,G__36477,G__36478,G__36479,G__36480,G__36481,G__36482,G__36483,G__36484,G__36485);};
sci$impl$fns$fun_$_arity_18.cljs$lang$maxFixedArity = 18;
sci$impl$fns$fun_$_arity_18.cljs$lang$applyTo = (function (arglist__37158){
var G__36467 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36468 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36469 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36470 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36471 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36472 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36473 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36474 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36475 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36476 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36477 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36478 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36479 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36480 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36481 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36482 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36483 = cljs.core.first(arglist__37158);
arglist__37158 = cljs.core.next(arglist__37158);
var G__36484 = cljs.core.first(arglist__37158);
var G__36485 = cljs.core.rest(arglist__37158);
return sci$impl$fns$fun_$_arity_18__delegate(G__36467,G__36468,G__36469,G__36470,G__36471,G__36472,G__36473,G__36474,G__36475,G__36476,G__36477,G__36478,G__36479,G__36480,G__36481,G__36482,G__36483,G__36484,G__36485);
});
sci$impl$fns$fun_$_arity_18.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_18__delegate;
return sci$impl$fns$fun_$_arity_18;
})()
;

break;
case (19):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_19__delegate = function (G__36489,G__36490,G__36491,G__36492,G__36493,G__36494,G__36495,G__36496,G__36497,G__36498,G__36499,G__36500,G__36501,G__36502,G__36503,G__36504,G__36505,G__36506,G__36507,G__36508){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36489);

(invoc_array[(1)] = G__36490);

(invoc_array[(2)] = G__36491);

(invoc_array[(3)] = G__36492);

(invoc_array[(4)] = G__36493);

(invoc_array[(5)] = G__36494);

(invoc_array[(6)] = G__36495);

(invoc_array[(7)] = G__36496);

(invoc_array[(8)] = G__36497);

(invoc_array[(9)] = G__36498);

(invoc_array[(10)] = G__36499);

(invoc_array[(11)] = G__36500);

(invoc_array[(12)] = G__36501);

(invoc_array[(13)] = G__36502);

(invoc_array[(14)] = G__36503);

(invoc_array[(15)] = G__36504);

(invoc_array[(16)] = G__36505);

(invoc_array[(17)] = G__36506);

(invoc_array[(18)] = G__36507);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36508);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_19 = function (G__36489,G__36490,G__36491,G__36492,G__36493,G__36494,G__36495,G__36496,G__36497,G__36498,G__36499,G__36500,G__36501,G__36502,G__36503,G__36504,G__36505,G__36506,G__36507,var_args){
var G__36508 = null;
if (arguments.length > 19) {
var G__37166__i = 0, G__37166__a = new Array(arguments.length -  19);
while (G__37166__i < G__37166__a.length) {G__37166__a[G__37166__i] = arguments[G__37166__i + 19]; ++G__37166__i;}
  G__36508 = new cljs.core.IndexedSeq(G__37166__a,0,null);
} 
return sci$impl$fns$fun_$_arity_19__delegate.call(this,G__36489,G__36490,G__36491,G__36492,G__36493,G__36494,G__36495,G__36496,G__36497,G__36498,G__36499,G__36500,G__36501,G__36502,G__36503,G__36504,G__36505,G__36506,G__36507,G__36508);};
sci$impl$fns$fun_$_arity_19.cljs$lang$maxFixedArity = 19;
sci$impl$fns$fun_$_arity_19.cljs$lang$applyTo = (function (arglist__37167){
var G__36489 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36490 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36491 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36492 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36493 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36494 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36495 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36496 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36497 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36498 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36499 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36500 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36501 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36502 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36503 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36504 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36505 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36506 = cljs.core.first(arglist__37167);
arglist__37167 = cljs.core.next(arglist__37167);
var G__36507 = cljs.core.first(arglist__37167);
var G__36508 = cljs.core.rest(arglist__37167);
return sci$impl$fns$fun_$_arity_19__delegate(G__36489,G__36490,G__36491,G__36492,G__36493,G__36494,G__36495,G__36496,G__36497,G__36498,G__36499,G__36500,G__36501,G__36502,G__36503,G__36504,G__36505,G__36506,G__36507,G__36508);
});
sci$impl$fns$fun_$_arity_19.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_19__delegate;
return sci$impl$fns$fun_$_arity_19;
})()
;

break;
case (20):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_20__delegate = function (G__36509,G__36510,G__36511,G__36512,G__36513,G__36514,G__36515,G__36516,G__36517,G__36518,G__36519,G__36520,G__36521,G__36522,G__36523,G__36524,G__36525,G__36526,G__36527,G__36528,G__36529){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36509);

(invoc_array[(1)] = G__36510);

(invoc_array[(2)] = G__36511);

(invoc_array[(3)] = G__36512);

(invoc_array[(4)] = G__36513);

(invoc_array[(5)] = G__36514);

(invoc_array[(6)] = G__36515);

(invoc_array[(7)] = G__36516);

(invoc_array[(8)] = G__36517);

(invoc_array[(9)] = G__36518);

(invoc_array[(10)] = G__36519);

(invoc_array[(11)] = G__36520);

(invoc_array[(12)] = G__36521);

(invoc_array[(13)] = G__36522);

(invoc_array[(14)] = G__36523);

(invoc_array[(15)] = G__36524);

(invoc_array[(16)] = G__36525);

(invoc_array[(17)] = G__36526);

(invoc_array[(18)] = G__36527);

(invoc_array[(19)] = G__36528);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__36529);

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_20 = function (G__36509,G__36510,G__36511,G__36512,G__36513,G__36514,G__36515,G__36516,G__36517,G__36518,G__36519,G__36520,G__36521,G__36522,G__36523,G__36524,G__36525,G__36526,G__36527,G__36528,var_args){
var G__36529 = null;
if (arguments.length > 20) {
var G__37171__i = 0, G__37171__a = new Array(arguments.length -  20);
while (G__37171__i < G__37171__a.length) {G__37171__a[G__37171__i] = arguments[G__37171__i + 20]; ++G__37171__i;}
  G__36529 = new cljs.core.IndexedSeq(G__37171__a,0,null);
} 
return sci$impl$fns$fun_$_arity_20__delegate.call(this,G__36509,G__36510,G__36511,G__36512,G__36513,G__36514,G__36515,G__36516,G__36517,G__36518,G__36519,G__36520,G__36521,G__36522,G__36523,G__36524,G__36525,G__36526,G__36527,G__36528,G__36529);};
sci$impl$fns$fun_$_arity_20.cljs$lang$maxFixedArity = 20;
sci$impl$fns$fun_$_arity_20.cljs$lang$applyTo = (function (arglist__37172){
var G__36509 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36510 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36511 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36512 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36513 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36514 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36515 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36516 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36517 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36518 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36519 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36520 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36521 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36522 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36523 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36524 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36525 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36526 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36527 = cljs.core.first(arglist__37172);
arglist__37172 = cljs.core.next(arglist__37172);
var G__36528 = cljs.core.first(arglist__37172);
var G__36529 = cljs.core.rest(arglist__37172);
return sci$impl$fns$fun_$_arity_20__delegate(G__36509,G__36510,G__36511,G__36512,G__36513,G__36514,G__36515,G__36516,G__36517,G__36518,G__36519,G__36520,G__36521,G__36522,G__36523,G__36524,G__36525,G__36526,G__36527,G__36528,G__36529);
});
sci$impl$fns$fun_$_arity_20.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_20__delegate;
return sci$impl$fns$fun_$_arity_20;
})()
;

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__36274))));

}
})():(function (){var G__36530 = fixed_arity;
switch (G__36530) {
case (0):
var recur__35263__auto__ = sci.impl.utils.recur;
var interrupt_fn__35264__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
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
if((interrupt_fn__35264__auto__ == null)){
} else {
(interrupt_fn__35264__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35264__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35264__auto__.call(null));
}

var ret__35265__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35263__auto__ === ret__35265__auto__)){
continue;
} else {
return ret__35265__auto__;
}
break;
}
});

break;
case (1):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_1(G__36534){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36534);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (2):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_2(G__36535,G__36536){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36535);

(invoc_array[(1)] = G__36536);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (3):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_3(G__36541,G__36542,G__36543){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36541);

(invoc_array[(1)] = G__36542);

(invoc_array[(2)] = G__36543);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (4):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_4(G__36544,G__36545,G__36546,G__36547){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36544);

(invoc_array[(1)] = G__36545);

(invoc_array[(2)] = G__36546);

(invoc_array[(3)] = G__36547);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (5):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_5(G__36564,G__36565,G__36566,G__36567,G__36568){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36564);

(invoc_array[(1)] = G__36565);

(invoc_array[(2)] = G__36566);

(invoc_array[(3)] = G__36567);

(invoc_array[(4)] = G__36568);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (6):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_6(G__36569,G__36570,G__36571,G__36572,G__36573,G__36574){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36569);

(invoc_array[(1)] = G__36570);

(invoc_array[(2)] = G__36571);

(invoc_array[(3)] = G__36572);

(invoc_array[(4)] = G__36573);

(invoc_array[(5)] = G__36574);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (7):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_7(G__36575,G__36576,G__36577,G__36578,G__36579,G__36580,G__36581){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36575);

(invoc_array[(1)] = G__36576);

(invoc_array[(2)] = G__36577);

(invoc_array[(3)] = G__36578);

(invoc_array[(4)] = G__36579);

(invoc_array[(5)] = G__36580);

(invoc_array[(6)] = G__36581);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (8):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_8(G__36585,G__36586,G__36587,G__36588,G__36589,G__36590,G__36591,G__36592){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36585);

(invoc_array[(1)] = G__36586);

(invoc_array[(2)] = G__36587);

(invoc_array[(3)] = G__36588);

(invoc_array[(4)] = G__36589);

(invoc_array[(5)] = G__36590);

(invoc_array[(6)] = G__36591);

(invoc_array[(7)] = G__36592);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (9):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_9(G__36605,G__36606,G__36607,G__36608,G__36609,G__36610,G__36611,G__36612,G__36613){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36605);

(invoc_array[(1)] = G__36606);

(invoc_array[(2)] = G__36607);

(invoc_array[(3)] = G__36608);

(invoc_array[(4)] = G__36609);

(invoc_array[(5)] = G__36610);

(invoc_array[(6)] = G__36611);

(invoc_array[(7)] = G__36612);

(invoc_array[(8)] = G__36613);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (10):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_10(G__36614,G__36615,G__36616,G__36617,G__36618,G__36619,G__36620,G__36621,G__36622,G__36623){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36614);

(invoc_array[(1)] = G__36615);

(invoc_array[(2)] = G__36616);

(invoc_array[(3)] = G__36617);

(invoc_array[(4)] = G__36618);

(invoc_array[(5)] = G__36619);

(invoc_array[(6)] = G__36620);

(invoc_array[(7)] = G__36621);

(invoc_array[(8)] = G__36622);

(invoc_array[(9)] = G__36623);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (11):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_11(G__36627,G__36628,G__36629,G__36630,G__36631,G__36632,G__36633,G__36634,G__36635,G__36636,G__36637){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36627);

(invoc_array[(1)] = G__36628);

(invoc_array[(2)] = G__36629);

(invoc_array[(3)] = G__36630);

(invoc_array[(4)] = G__36631);

(invoc_array[(5)] = G__36632);

(invoc_array[(6)] = G__36633);

(invoc_array[(7)] = G__36634);

(invoc_array[(8)] = G__36635);

(invoc_array[(9)] = G__36636);

(invoc_array[(10)] = G__36637);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (12):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_12(G__36642,G__36643,G__36644,G__36645,G__36646,G__36647,G__36648,G__36649,G__36650,G__36651,G__36652,G__36653){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36642);

(invoc_array[(1)] = G__36643);

(invoc_array[(2)] = G__36644);

(invoc_array[(3)] = G__36645);

(invoc_array[(4)] = G__36646);

(invoc_array[(5)] = G__36647);

(invoc_array[(6)] = G__36648);

(invoc_array[(7)] = G__36649);

(invoc_array[(8)] = G__36650);

(invoc_array[(9)] = G__36651);

(invoc_array[(10)] = G__36652);

(invoc_array[(11)] = G__36653);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (13):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_13(G__36673,G__36674,G__36675,G__36676,G__36677,G__36678,G__36679,G__36680,G__36681,G__36682,G__36683,G__36684,G__36685){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36673);

(invoc_array[(1)] = G__36674);

(invoc_array[(2)] = G__36675);

(invoc_array[(3)] = G__36676);

(invoc_array[(4)] = G__36677);

(invoc_array[(5)] = G__36678);

(invoc_array[(6)] = G__36679);

(invoc_array[(7)] = G__36680);

(invoc_array[(8)] = G__36681);

(invoc_array[(9)] = G__36682);

(invoc_array[(10)] = G__36683);

(invoc_array[(11)] = G__36684);

(invoc_array[(12)] = G__36685);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (14):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_14(G__36688,G__36689,G__36690,G__36691,G__36692,G__36693,G__36694,G__36695,G__36696,G__36697,G__36698,G__36699,G__36700,G__36701){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36688);

(invoc_array[(1)] = G__36689);

(invoc_array[(2)] = G__36690);

(invoc_array[(3)] = G__36691);

(invoc_array[(4)] = G__36692);

(invoc_array[(5)] = G__36693);

(invoc_array[(6)] = G__36694);

(invoc_array[(7)] = G__36695);

(invoc_array[(8)] = G__36696);

(invoc_array[(9)] = G__36697);

(invoc_array[(10)] = G__36698);

(invoc_array[(11)] = G__36699);

(invoc_array[(12)] = G__36700);

(invoc_array[(13)] = G__36701);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (15):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_15(G__36705,G__36706,G__36707,G__36708,G__36709,G__36710,G__36711,G__36712,G__36713,G__36714,G__36715,G__36716,G__36717,G__36718,G__36719){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36705);

(invoc_array[(1)] = G__36706);

(invoc_array[(2)] = G__36707);

(invoc_array[(3)] = G__36708);

(invoc_array[(4)] = G__36709);

(invoc_array[(5)] = G__36710);

(invoc_array[(6)] = G__36711);

(invoc_array[(7)] = G__36712);

(invoc_array[(8)] = G__36713);

(invoc_array[(9)] = G__36714);

(invoc_array[(10)] = G__36715);

(invoc_array[(11)] = G__36716);

(invoc_array[(12)] = G__36717);

(invoc_array[(13)] = G__36718);

(invoc_array[(14)] = G__36719);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (16):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_16(G__36721,G__36722,G__36723,G__36724,G__36725,G__36726,G__36727,G__36728,G__36729,G__36730,G__36731,G__36732,G__36733,G__36734,G__36735,G__36736){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36721);

(invoc_array[(1)] = G__36722);

(invoc_array[(2)] = G__36723);

(invoc_array[(3)] = G__36724);

(invoc_array[(4)] = G__36725);

(invoc_array[(5)] = G__36726);

(invoc_array[(6)] = G__36727);

(invoc_array[(7)] = G__36728);

(invoc_array[(8)] = G__36729);

(invoc_array[(9)] = G__36730);

(invoc_array[(10)] = G__36731);

(invoc_array[(11)] = G__36732);

(invoc_array[(12)] = G__36733);

(invoc_array[(13)] = G__36734);

(invoc_array[(14)] = G__36735);

(invoc_array[(15)] = G__36736);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (17):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_17(G__36739,G__36740,G__36741,G__36742,G__36743,G__36744,G__36745,G__36746,G__36747,G__36748,G__36749,G__36750,G__36751,G__36752,G__36753,G__36754,G__36755){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36739);

(invoc_array[(1)] = G__36740);

(invoc_array[(2)] = G__36741);

(invoc_array[(3)] = G__36742);

(invoc_array[(4)] = G__36743);

(invoc_array[(5)] = G__36744);

(invoc_array[(6)] = G__36745);

(invoc_array[(7)] = G__36746);

(invoc_array[(8)] = G__36747);

(invoc_array[(9)] = G__36748);

(invoc_array[(10)] = G__36749);

(invoc_array[(11)] = G__36750);

(invoc_array[(12)] = G__36751);

(invoc_array[(13)] = G__36752);

(invoc_array[(14)] = G__36753);

(invoc_array[(15)] = G__36754);

(invoc_array[(16)] = G__36755);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (18):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_18(G__36763,G__36764,G__36765,G__36766,G__36767,G__36768,G__36769,G__36770,G__36771,G__36772,G__36773,G__36774,G__36775,G__36776,G__36777,G__36778,G__36779,G__36780){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36763);

(invoc_array[(1)] = G__36764);

(invoc_array[(2)] = G__36765);

(invoc_array[(3)] = G__36766);

(invoc_array[(4)] = G__36767);

(invoc_array[(5)] = G__36768);

(invoc_array[(6)] = G__36769);

(invoc_array[(7)] = G__36770);

(invoc_array[(8)] = G__36771);

(invoc_array[(9)] = G__36772);

(invoc_array[(10)] = G__36773);

(invoc_array[(11)] = G__36774);

(invoc_array[(12)] = G__36775);

(invoc_array[(13)] = G__36776);

(invoc_array[(14)] = G__36777);

(invoc_array[(15)] = G__36778);

(invoc_array[(16)] = G__36779);

(invoc_array[(17)] = G__36780);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (19):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_19(G__36793,G__36794,G__36795,G__36796,G__36797,G__36798,G__36799,G__36800,G__36801,G__36802,G__36803,G__36804,G__36805,G__36806,G__36807,G__36808,G__36809,G__36810,G__36811){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36793);

(invoc_array[(1)] = G__36794);

(invoc_array[(2)] = G__36795);

(invoc_array[(3)] = G__36796);

(invoc_array[(4)] = G__36797);

(invoc_array[(5)] = G__36798);

(invoc_array[(6)] = G__36799);

(invoc_array[(7)] = G__36800);

(invoc_array[(8)] = G__36801);

(invoc_array[(9)] = G__36802);

(invoc_array[(10)] = G__36803);

(invoc_array[(11)] = G__36804);

(invoc_array[(12)] = G__36805);

(invoc_array[(13)] = G__36806);

(invoc_array[(14)] = G__36807);

(invoc_array[(15)] = G__36808);

(invoc_array[(16)] = G__36809);

(invoc_array[(17)] = G__36810);

(invoc_array[(18)] = G__36811);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
}
break;
}
});

break;
case (20):
var recur__35266__auto__ = sci.impl.utils.recur;
var interrupt_fn__35267__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_20(G__36815,G__36816,G__36817,G__36818,G__36819,G__36820,G__36821,G__36822,G__36823,G__36824,G__36825,G__36826,G__36827,G__36828,G__36829,G__36830,G__36831,G__36832,G__36833,G__36834){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__36815);

(invoc_array[(1)] = G__36816);

(invoc_array[(2)] = G__36817);

(invoc_array[(3)] = G__36818);

(invoc_array[(4)] = G__36819);

(invoc_array[(5)] = G__36820);

(invoc_array[(6)] = G__36821);

(invoc_array[(7)] = G__36822);

(invoc_array[(8)] = G__36823);

(invoc_array[(9)] = G__36824);

(invoc_array[(10)] = G__36825);

(invoc_array[(11)] = G__36826);

(invoc_array[(12)] = G__36827);

(invoc_array[(13)] = G__36828);

(invoc_array[(14)] = G__36829);

(invoc_array[(15)] = G__36830);

(invoc_array[(16)] = G__36831);

(invoc_array[(17)] = G__36832);

(invoc_array[(18)] = G__36833);

(invoc_array[(19)] = G__36834);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__35267__auto__ == null)){
} else {
(interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__35267__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__35267__auto__.call(null));
}

var ret__35268__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__35266__auto__ === ret__35268__auto__)){
continue;
} else {
return ret__35268__auto__;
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

var args_37183__$1 = args;
var i_37184 = (0);
while(true){
if((i_37184 < fixed_arity)){
(invoc_array[i_37184] = cljs.core.first(args_37183__$1));

var G__37186 = cljs.core.next(args_37183__$1);
var G__37187 = (i_37184 + (1));
args_37183__$1 = G__37186;
i_37184 = G__37187;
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
var G__37189__i = 0, G__37189__a = new Array(arguments.length -  0);
while (G__37189__i < G__37189__a.length) {G__37189__a[G__37189__i] = arguments[G__37189__i + 0]; ++G__37189__i;}
  args = new cljs.core.IndexedSeq(G__37189__a,0,null);
} 
return sci$impl$fns$fun_$_arity_many__delegate.call(this,args);};
sci$impl$fns$fun_$_arity_many.cljs$lang$maxFixedArity = 0;
sci$impl$fns$fun_$_arity_many.cljs$lang$applyTo = (function (arglist__37190){
var args = cljs.core.seq(arglist__37190);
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
var G__37192__delegate = function (args){
throw (new Error((function (){var arg_count = cljs.core.count(args);
var actual_count = (cljs.core.truth_(macro_QMARK_)?(arg_count - (2)):arg_count);
return (""+"Cannot call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_name)+" with "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(actual_count)+" arguments");
})()));
};
var G__37192 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__37194__i = 0, G__37194__a = new Array(arguments.length -  0);
while (G__37194__i < G__37194__a.length) {G__37194__a[G__37194__i] = arguments[G__37194__i + 0]; ++G__37194__i;}
  args = new cljs.core.IndexedSeq(G__37194__a,0,null);
} 
return G__37192__delegate.call(this,args);};
G__37192.cljs$lang$maxFixedArity = 0;
G__37192.cljs$lang$applyTo = (function (arglist__37195){
var args = cljs.core.seq(arglist__37195);
return G__37192__delegate(args);
});
G__37192.cljs$core$IFn$_invoke$arity$variadic = G__37192__delegate;
return G__37192;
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
var G__37199__delegate = function (a,b,c,d,more){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic((function (){var or__5162__auto__ = find_fn(((4) + cljs.core.count(more)));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return no_arity;
}
})(),a,b,c,d,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more], 0));
};
var G__37199 = function (a,b,c,d,var_args){
var more = null;
if (arguments.length > 4) {
var G__37201__i = 0, G__37201__a = new Array(arguments.length -  4);
while (G__37201__i < G__37201__a.length) {G__37201__a[G__37201__i] = arguments[G__37201__i + 4]; ++G__37201__i;}
  more = new cljs.core.IndexedSeq(G__37201__a,0,null);
} 
return G__37199__delegate.call(this,a,b,c,d,more);};
G__37199.cljs$lang$maxFixedArity = 4;
G__37199.cljs$lang$applyTo = (function (arglist__37202){
var a = cljs.core.first(arglist__37202);
arglist__37202 = cljs.core.next(arglist__37202);
var b = cljs.core.first(arglist__37202);
arglist__37202 = cljs.core.next(arglist__37202);
var c = cljs.core.first(arglist__37202);
arglist__37202 = cljs.core.next(arglist__37202);
var d = cljs.core.first(arglist__37202);
var more = cljs.core.rest(arglist__37202);
return G__37199__delegate(a,b,c,d,more);
});
G__37199.cljs$core$IFn$_invoke$arity$variadic = G__37199__delegate;
return G__37199;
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
var G__37203 = null;
if (arguments.length > 4) {
var G__37204__i = 0, G__37204__a = new Array(arguments.length -  4);
while (G__37204__i < G__37204__a.length) {G__37204__a[G__37204__i] = arguments[G__37204__i + 4]; ++G__37204__i;}
G__37203 = new cljs.core.IndexedSeq(G__37204__a,0,null);
}
return sci$impl$fns$multi_arity_dispatch_$_multi_arity__5.cljs$core$IFn$_invoke$arity$variadic(a,b,c,d, G__37203);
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
var G__37205 = cljs.core.next(params__$1);
var G__37206 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new_params,cljs.core.first(params__$1));
var G__37207 = lets;
params__$1 = G__37205;
new_params = G__37206;
lets = G__37207;
continue;
} else {
var gparam = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("p__");
var G__37208 = cljs.core.next(params__$1);
var G__37209 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new_params,gparam);
var G__37210 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(lets,cljs.core.first(params__$1)),gparam);
params__$1 = G__37208;
new_params = G__37209;
lets = G__37210;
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
var len__5897__auto___37211 = arguments.length;
var i__5898__auto___37212 = (0);
while(true){
if((i__5898__auto___37212 < len__5897__auto___37211)){
args__5903__auto__.push((arguments[i__5898__auto___37212]));

var G__37213 = (i__5898__auto___37212 + (1));
i__5898__auto___37212 = G__37213;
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
var fn_STAR__sym = (function (){var G__36868 = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"fn*","fn*",-752876845,null));
if(cljs.core.truth_(fn_sym_meta)){
return cljs.core.with_meta(G__36868,fn_sym_meta);
} else {
return G__36868;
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

var vec__36873 = sig;
var seq__36874 = cljs.core.seq(vec__36873);
var first__36875 = cljs.core.first(seq__36874);
var seq__36874__$1 = cljs.core.next(seq__36874);
var params = first__36875;
var body = seq__36874__$1;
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
(sci.impl.fns.fn_STAR__STAR_.cljs$lang$applyTo = (function (seq36858){
var G__36859 = cljs.core.first(seq36858);
var seq36858__$1 = cljs.core.next(seq36858);
var G__36860 = cljs.core.first(seq36858__$1);
var seq36858__$2 = cljs.core.next(seq36858__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__36859,G__36860,seq36858__$2);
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
var G__37219 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,cljs.core.identity(asig(cljs.core.first(fdecls))));
var G__37220 = cljs.core.next(fdecls);
ret = G__37219;
fdecls = G__37220;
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
var len__5897__auto___37223 = arguments.length;
var i__5898__auto___37224 = (0);
while(true){
if((i__5898__auto___37224 < len__5897__auto___37223)){
args__5903__auto__.push((arguments[i__5898__auto___37224]));

var G__37225 = (i__5898__auto___37224 + (1));
i__5898__auto___37224 = G__37225;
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
})())?cljs.core.with_meta(expr,(function (){var G__36919 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("sci.impl","fn","sci.impl/fn",1695180073),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"macro","macro",-867863404),macro_QMARK_,new cljs.core.Keyword(null,"fn-name","fn-name",-766594004),name], null)], null);
if(cljs.core.truth_(async_QMARK_)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36919,new cljs.core.Keyword(null,"async","async",1050769601),true);
} else {
return G__36919;
}
})()):expr),null,(1),null)),(2),null)),(3),null));
return expr__$1;
}));

(sci.impl.fns.defn_STAR_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(sci.impl.fns.defn_STAR_.cljs$lang$applyTo = (function (seq36905){
var G__36906 = cljs.core.first(seq36905);
var seq36905__$1 = cljs.core.next(seq36905);
var G__36907 = cljs.core.first(seq36905__$1);
var seq36905__$2 = cljs.core.next(seq36905__$1);
var G__36908 = cljs.core.first(seq36905__$2);
var seq36905__$3 = cljs.core.next(seq36905__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__36906,G__36907,G__36908,seq36905__$3);
}));

sci.impl.fns.defmacro_STAR_ = (function sci$impl$fns$defmacro_STAR_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___37231 = arguments.length;
var i__5898__auto___37232 = (0);
while(true){
if((i__5898__auto___37232 < len__5897__auto___37231)){
args__5903__auto__.push((arguments[i__5898__auto___37232]));

var G__37233 = (i__5898__auto___37232 + (1));
i__5898__auto___37232 = G__37233;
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
var G__37234 = cljs.core.cons(f,p);
var G__37235 = cljs.core.next(args__$1);
p = G__37234;
args__$1 = G__37235;
continue;
} else {
if(cljs.core.map_QMARK_(f)){
var G__37236 = cljs.core.cons(f,p);
var G__37237 = cljs.core.next(args__$1);
p = G__37236;
args__$1 = G__37237;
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
var G__37238 = cljs.core.next(fd);
fd = G__37238;
continue;
} else {
if(cljs.core.map_QMARK_(cljs.core.first(fd))){
var G__37239 = cljs.core.next(fd);
fd = G__37239;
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
var G__37241 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,add_implicit_args(d));
var G__37242 = cljs.core.next(ds);
acc = G__37241;
ds = G__37242;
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
var G__37244 = cljs.core.next(p);
var G__37245 = cljs.core.cons(cljs.core.first(p),d);
p = G__37244;
d = G__37245;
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
(sci.impl.fns.defmacro_STAR_.cljs$lang$applyTo = (function (seq36932){
var G__36933 = cljs.core.first(seq36932);
var seq36932__$1 = cljs.core.next(seq36932);
var G__36934 = cljs.core.first(seq36932__$1);
var seq36932__$2 = cljs.core.next(seq36932__$1);
var G__36935 = cljs.core.first(seq36932__$2);
var seq36932__$3 = cljs.core.next(seq36932__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__36933,G__36934,G__36935,seq36932__$3);
}));


//# sourceMappingURL=sci.impl.fns.js.map
