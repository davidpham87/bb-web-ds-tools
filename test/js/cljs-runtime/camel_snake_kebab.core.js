import "./cljs_env.js";
import "./cljs.core.js";
import "./clojure.string.js";
import "./camel_snake_kebab.internals.misc.js";
import "./camel_snake_kebab.internals.alter_name.js";
goog.provide('camel_snake_kebab.core');



























/**
 * Converts the case of a string according to the rule for the first
 *   word, remaining words, and the separator.
 */
camel_snake_kebab.core.convert_case = (function camel_snake_kebab$core$convert_case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43169 = arguments.length;
var i__5898__auto___43170 = (0);
while(true){
if((i__5898__auto___43170 < len__5897__auto___43169)){
args__5903__auto__.push((arguments[i__5898__auto___43170]));

var G__43176 = (i__5898__auto___43170 + (1));
i__5898__auto___43170 = G__43176;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((4) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((4)),(0),null)):null);
return camel_snake_kebab.core.convert_case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.convert_case.cljs$core$IFn$_invoke$arity$variadic = (function (first_fn,rest_fn,sep,s,rest){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,first_fn,rest_fn,sep,s,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest], 0));
}));

(camel_snake_kebab.core.convert_case.cljs$lang$maxFixedArity = (4));

/** @this {Function} */
(camel_snake_kebab.core.convert_case.cljs$lang$applyTo = (function (seq43025){
var G__43026 = cljs.core.first(seq43025);
var seq43025__$1 = cljs.core.next(seq43025);
var G__43027 = cljs.core.first(seq43025__$1);
var seq43025__$2 = cljs.core.next(seq43025__$1);
var G__43028 = cljs.core.first(seq43025__$2);
var seq43025__$3 = cljs.core.next(seq43025__$2);
var G__43029 = cljs.core.first(seq43025__$3);
var seq43025__$4 = cljs.core.next(seq43025__$3);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43026,G__43027,G__43028,G__43029,seq43025__$4);
}));

camel_snake_kebab.core.__GT_PascalCase = (function camel_snake_kebab$core$__GT_PascalCase(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43198 = arguments.length;
var i__5898__auto___43199 = (0);
while(true){
if((i__5898__auto___43199 < len__5897__auto___43198)){
args__5903__auto__.push((arguments[i__5898__auto___43199]));

var G__43200 = (i__5898__auto___43199 + (1));
i__5898__auto___43199 = G__43200;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_PascalCase.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_PascalCase.cljs$core$IFn$_invoke$arity$variadic = (function (s__42990__auto__,rest__42991__auto__){
var convert_case__42992__auto__ = (function (p1__42989__42993__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"",p1__42989__42993__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42991__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__42990__auto__,convert_case__42992__auto__);
}));

(camel_snake_kebab.core.__GT_PascalCase.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_PascalCase.cljs$lang$applyTo = (function (seq43030){
var G__43031 = cljs.core.first(seq43030);
var seq43030__$1 = cljs.core.next(seq43030);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43031,seq43030__$1);
}));


camel_snake_kebab.core.__GT_PascalCaseString = (function camel_snake_kebab$core$__GT_PascalCaseString(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43207 = arguments.length;
var i__5898__auto___43208 = (0);
while(true){
if((i__5898__auto___43208 < len__5897__auto___43207)){
args__5903__auto__.push((arguments[i__5898__auto___43208]));

var G__43209 = (i__5898__auto___43208 + (1));
i__5898__auto___43208 = G__43209;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_PascalCaseString.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_PascalCaseString.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_PascalCaseString.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_PascalCaseString.cljs$lang$applyTo = (function (seq43032){
var G__43033 = cljs.core.first(seq43032);
var seq43032__$1 = cljs.core.next(seq43032);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43033,seq43032__$1);
}));


camel_snake_kebab.core.__GT_PascalCaseSymbol = (function camel_snake_kebab$core$__GT_PascalCaseSymbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43215 = arguments.length;
var i__5898__auto___43216 = (0);
while(true){
if((i__5898__auto___43216 < len__5897__auto___43215)){
args__5903__auto__.push((arguments[i__5898__auto___43216]));

var G__43217 = (i__5898__auto___43216 + (1));
i__5898__auto___43216 = G__43217;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_PascalCaseSymbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_PascalCaseSymbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_PascalCaseSymbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_PascalCaseSymbol.cljs$lang$applyTo = (function (seq43034){
var G__43035 = cljs.core.first(seq43034);
var seq43034__$1 = cljs.core.next(seq43034);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43035,seq43034__$1);
}));


camel_snake_kebab.core.__GT_PascalCaseKeyword = (function camel_snake_kebab$core$__GT_PascalCaseKeyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43255 = arguments.length;
var i__5898__auto___43256 = (0);
while(true){
if((i__5898__auto___43256 < len__5897__auto___43255)){
args__5903__auto__.push((arguments[i__5898__auto___43256]));

var G__43257 = (i__5898__auto___43256 + (1));
i__5898__auto___43256 = G__43257;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_PascalCaseKeyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_PascalCaseKeyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_PascalCaseKeyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_PascalCaseKeyword.cljs$lang$applyTo = (function (seq43036){
var G__43037 = cljs.core.first(seq43036);
var seq43036__$1 = cljs.core.next(seq43036);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43037,seq43036__$1);
}));

camel_snake_kebab.core.__GT_Camel_Snake_Case = (function camel_snake_kebab$core$__GT_Camel_Snake_Case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43259 = arguments.length;
var i__5898__auto___43261 = (0);
while(true){
if((i__5898__auto___43261 < len__5897__auto___43259)){
args__5903__auto__.push((arguments[i__5898__auto___43261]));

var G__43262 = (i__5898__auto___43261 + (1));
i__5898__auto___43261 = G__43262;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_Camel_Snake_Case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_Camel_Snake_Case.cljs$core$IFn$_invoke$arity$variadic = (function (s__42990__auto__,rest__42991__auto__){
var convert_case__42992__auto__ = (function (p1__42989__42993__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"_",p1__42989__42993__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42991__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__42990__auto__,convert_case__42992__auto__);
}));

(camel_snake_kebab.core.__GT_Camel_Snake_Case.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_Camel_Snake_Case.cljs$lang$applyTo = (function (seq43041){
var G__43042 = cljs.core.first(seq43041);
var seq43041__$1 = cljs.core.next(seq43041);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43042,seq43041__$1);
}));


camel_snake_kebab.core.__GT_Camel_Snake_Case_String = (function camel_snake_kebab$core$__GT_Camel_Snake_Case_String(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43266 = arguments.length;
var i__5898__auto___43267 = (0);
while(true){
if((i__5898__auto___43267 < len__5897__auto___43266)){
args__5903__auto__.push((arguments[i__5898__auto___43267]));

var G__43268 = (i__5898__auto___43267 + (1));
i__5898__auto___43267 = G__43268;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_Camel_Snake_Case_String.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_Camel_Snake_Case_String.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"_",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_Camel_Snake_Case_String.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_Camel_Snake_Case_String.cljs$lang$applyTo = (function (seq43045){
var G__43046 = cljs.core.first(seq43045);
var seq43045__$1 = cljs.core.next(seq43045);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43046,seq43045__$1);
}));


camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol = (function camel_snake_kebab$core$__GT_Camel_Snake_Case_Symbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43272 = arguments.length;
var i__5898__auto___43273 = (0);
while(true){
if((i__5898__auto___43273 < len__5897__auto___43272)){
args__5903__auto__.push((arguments[i__5898__auto___43273]));

var G__43274 = (i__5898__auto___43273 + (1));
i__5898__auto___43273 = G__43274;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"_",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol.cljs$lang$applyTo = (function (seq43047){
var G__43048 = cljs.core.first(seq43047);
var seq43047__$1 = cljs.core.next(seq43047);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43048,seq43047__$1);
}));


camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword = (function camel_snake_kebab$core$__GT_Camel_Snake_Case_Keyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43282 = arguments.length;
var i__5898__auto___43283 = (0);
while(true){
if((i__5898__auto___43283 < len__5897__auto___43282)){
args__5903__auto__.push((arguments[i__5898__auto___43283]));

var G__43284 = (i__5898__auto___43283 + (1));
i__5898__auto___43283 = G__43284;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"_",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword.cljs$lang$applyTo = (function (seq43052){
var G__43053 = cljs.core.first(seq43052);
var seq43052__$1 = cljs.core.next(seq43052);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43053,seq43052__$1);
}));

camel_snake_kebab.core.__GT_camelCase = (function camel_snake_kebab$core$__GT_camelCase(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43291 = arguments.length;
var i__5898__auto___43292 = (0);
while(true){
if((i__5898__auto___43292 < len__5897__auto___43291)){
args__5903__auto__.push((arguments[i__5898__auto___43292]));

var G__43293 = (i__5898__auto___43292 + (1));
i__5898__auto___43292 = G__43293;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_camelCase.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_camelCase.cljs$core$IFn$_invoke$arity$variadic = (function (s__42990__auto__,rest__42991__auto__){
var convert_case__42992__auto__ = (function (p1__42989__42993__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.capitalize,"",p1__42989__42993__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42991__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__42990__auto__,convert_case__42992__auto__);
}));

(camel_snake_kebab.core.__GT_camelCase.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_camelCase.cljs$lang$applyTo = (function (seq43056){
var G__43057 = cljs.core.first(seq43056);
var seq43056__$1 = cljs.core.next(seq43056);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43057,seq43056__$1);
}));


camel_snake_kebab.core.__GT_camelCaseString = (function camel_snake_kebab$core$__GT_camelCaseString(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43296 = arguments.length;
var i__5898__auto___43297 = (0);
while(true){
if((i__5898__auto___43297 < len__5897__auto___43296)){
args__5903__auto__.push((arguments[i__5898__auto___43297]));

var G__43298 = (i__5898__auto___43297 + (1));
i__5898__auto___43297 = G__43298;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_camelCaseString.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_camelCaseString.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.capitalize,"",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_camelCaseString.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_camelCaseString.cljs$lang$applyTo = (function (seq43066){
var G__43067 = cljs.core.first(seq43066);
var seq43066__$1 = cljs.core.next(seq43066);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43067,seq43066__$1);
}));


camel_snake_kebab.core.__GT_camelCaseSymbol = (function camel_snake_kebab$core$__GT_camelCaseSymbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43299 = arguments.length;
var i__5898__auto___43300 = (0);
while(true){
if((i__5898__auto___43300 < len__5897__auto___43299)){
args__5903__auto__.push((arguments[i__5898__auto___43300]));

var G__43301 = (i__5898__auto___43300 + (1));
i__5898__auto___43300 = G__43301;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_camelCaseSymbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_camelCaseSymbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.capitalize,"",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_camelCaseSymbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_camelCaseSymbol.cljs$lang$applyTo = (function (seq43071){
var G__43072 = cljs.core.first(seq43071);
var seq43071__$1 = cljs.core.next(seq43071);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43072,seq43071__$1);
}));


camel_snake_kebab.core.__GT_camelCaseKeyword = (function camel_snake_kebab$core$__GT_camelCaseKeyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43341 = arguments.length;
var i__5898__auto___43342 = (0);
while(true){
if((i__5898__auto___43342 < len__5897__auto___43341)){
args__5903__auto__.push((arguments[i__5898__auto___43342]));

var G__43343 = (i__5898__auto___43342 + (1));
i__5898__auto___43342 = G__43343;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_camelCaseKeyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_camelCaseKeyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.capitalize,"",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_camelCaseKeyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_camelCaseKeyword.cljs$lang$applyTo = (function (seq43073){
var G__43074 = cljs.core.first(seq43073);
var seq43073__$1 = cljs.core.next(seq43073);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43074,seq43073__$1);
}));

camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE = (function camel_snake_kebab$core$__GT_SCREAMING_SNAKE_CASE(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43348 = arguments.length;
var i__5898__auto___43349 = (0);
while(true){
if((i__5898__auto___43349 < len__5897__auto___43348)){
args__5903__auto__.push((arguments[i__5898__auto___43349]));

var G__43350 = (i__5898__auto___43349 + (1));
i__5898__auto___43349 = G__43350;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE.cljs$core$IFn$_invoke$arity$variadic = (function (s__42990__auto__,rest__42991__auto__){
var convert_case__42992__auto__ = (function (p1__42989__42993__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.upper_case,clojure.string.upper_case,"_",p1__42989__42993__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42991__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__42990__auto__,convert_case__42992__auto__);
}));

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE.cljs$lang$applyTo = (function (seq43077){
var G__43078 = cljs.core.first(seq43077);
var seq43077__$1 = cljs.core.next(seq43077);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43078,seq43077__$1);
}));


camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING = (function camel_snake_kebab$core$__GT_SCREAMING_SNAKE_CASE_STRING(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43353 = arguments.length;
var i__5898__auto___43354 = (0);
while(true){
if((i__5898__auto___43354 < len__5897__auto___43353)){
args__5903__auto__.push((arguments[i__5898__auto___43354]));

var G__43355 = (i__5898__auto___43354 + (1));
i__5898__auto___43354 = G__43355;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.upper_case,clojure.string.upper_case,"_",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING.cljs$lang$applyTo = (function (seq43079){
var G__43080 = cljs.core.first(seq43079);
var seq43079__$1 = cljs.core.next(seq43079);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43080,seq43079__$1);
}));


camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL = (function camel_snake_kebab$core$__GT_SCREAMING_SNAKE_CASE_SYMBOL(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43372 = arguments.length;
var i__5898__auto___43373 = (0);
while(true){
if((i__5898__auto___43373 < len__5897__auto___43372)){
args__5903__auto__.push((arguments[i__5898__auto___43373]));

var G__43374 = (i__5898__auto___43373 + (1));
i__5898__auto___43373 = G__43374;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.upper_case,clojure.string.upper_case,"_",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL.cljs$lang$applyTo = (function (seq43083){
var G__43084 = cljs.core.first(seq43083);
var seq43083__$1 = cljs.core.next(seq43083);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43084,seq43083__$1);
}));


camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD = (function camel_snake_kebab$core$__GT_SCREAMING_SNAKE_CASE_KEYWORD(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43375 = arguments.length;
var i__5898__auto___43376 = (0);
while(true){
if((i__5898__auto___43376 < len__5897__auto___43375)){
args__5903__auto__.push((arguments[i__5898__auto___43376]));

var G__43377 = (i__5898__auto___43376 + (1));
i__5898__auto___43376 = G__43377;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.upper_case,clojure.string.upper_case,"_",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD.cljs$lang$applyTo = (function (seq43085){
var G__43086 = cljs.core.first(seq43085);
var seq43085__$1 = cljs.core.next(seq43085);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43086,seq43085__$1);
}));

camel_snake_kebab.core.__GT_snake_case = (function camel_snake_kebab$core$__GT_snake_case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43385 = arguments.length;
var i__5898__auto___43386 = (0);
while(true){
if((i__5898__auto___43386 < len__5897__auto___43385)){
args__5903__auto__.push((arguments[i__5898__auto___43386]));

var G__43387 = (i__5898__auto___43386 + (1));
i__5898__auto___43386 = G__43387;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_snake_case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_snake_case.cljs$core$IFn$_invoke$arity$variadic = (function (s__42990__auto__,rest__42991__auto__){
var convert_case__42992__auto__ = (function (p1__42989__42993__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"_",p1__42989__42993__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42991__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__42990__auto__,convert_case__42992__auto__);
}));

(camel_snake_kebab.core.__GT_snake_case.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_snake_case.cljs$lang$applyTo = (function (seq43090){
var G__43091 = cljs.core.first(seq43090);
var seq43090__$1 = cljs.core.next(seq43090);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43091,seq43090__$1);
}));


camel_snake_kebab.core.__GT_snake_case_string = (function camel_snake_kebab$core$__GT_snake_case_string(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43388 = arguments.length;
var i__5898__auto___43389 = (0);
while(true){
if((i__5898__auto___43389 < len__5897__auto___43388)){
args__5903__auto__.push((arguments[i__5898__auto___43389]));

var G__43390 = (i__5898__auto___43389 + (1));
i__5898__auto___43389 = G__43390;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_snake_case_string.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_snake_case_string.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"_",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_snake_case_string.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_snake_case_string.cljs$lang$applyTo = (function (seq43094){
var G__43095 = cljs.core.first(seq43094);
var seq43094__$1 = cljs.core.next(seq43094);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43095,seq43094__$1);
}));


camel_snake_kebab.core.__GT_snake_case_symbol = (function camel_snake_kebab$core$__GT_snake_case_symbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43427 = arguments.length;
var i__5898__auto___43428 = (0);
while(true){
if((i__5898__auto___43428 < len__5897__auto___43427)){
args__5903__auto__.push((arguments[i__5898__auto___43428]));

var G__43429 = (i__5898__auto___43428 + (1));
i__5898__auto___43428 = G__43429;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_snake_case_symbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_snake_case_symbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"_",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_snake_case_symbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_snake_case_symbol.cljs$lang$applyTo = (function (seq43096){
var G__43097 = cljs.core.first(seq43096);
var seq43096__$1 = cljs.core.next(seq43096);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43097,seq43096__$1);
}));


camel_snake_kebab.core.__GT_snake_case_keyword = (function camel_snake_kebab$core$__GT_snake_case_keyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43430 = arguments.length;
var i__5898__auto___43431 = (0);
while(true){
if((i__5898__auto___43431 < len__5897__auto___43430)){
args__5903__auto__.push((arguments[i__5898__auto___43431]));

var G__43432 = (i__5898__auto___43431 + (1));
i__5898__auto___43431 = G__43432;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_snake_case_keyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_snake_case_keyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"_",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_snake_case_keyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_snake_case_keyword.cljs$lang$applyTo = (function (seq43098){
var G__43099 = cljs.core.first(seq43098);
var seq43098__$1 = cljs.core.next(seq43098);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43099,seq43098__$1);
}));

camel_snake_kebab.core.__GT_kebab_case = (function camel_snake_kebab$core$__GT_kebab_case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43438 = arguments.length;
var i__5898__auto___43439 = (0);
while(true){
if((i__5898__auto___43439 < len__5897__auto___43438)){
args__5903__auto__.push((arguments[i__5898__auto___43439]));

var G__43440 = (i__5898__auto___43439 + (1));
i__5898__auto___43439 = G__43440;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_kebab_case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_kebab_case.cljs$core$IFn$_invoke$arity$variadic = (function (s__42990__auto__,rest__42991__auto__){
var convert_case__42992__auto__ = (function (p1__42989__42993__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"-",p1__42989__42993__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42991__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__42990__auto__,convert_case__42992__auto__);
}));

(camel_snake_kebab.core.__GT_kebab_case.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_kebab_case.cljs$lang$applyTo = (function (seq43102){
var G__43103 = cljs.core.first(seq43102);
var seq43102__$1 = cljs.core.next(seq43102);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43103,seq43102__$1);
}));


camel_snake_kebab.core.__GT_kebab_case_string = (function camel_snake_kebab$core$__GT_kebab_case_string(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43442 = arguments.length;
var i__5898__auto___43443 = (0);
while(true){
if((i__5898__auto___43443 < len__5897__auto___43442)){
args__5903__auto__.push((arguments[i__5898__auto___43443]));

var G__43444 = (i__5898__auto___43443 + (1));
i__5898__auto___43443 = G__43444;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_kebab_case_string.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_kebab_case_string.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"-",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_kebab_case_string.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_kebab_case_string.cljs$lang$applyTo = (function (seq43107){
var G__43108 = cljs.core.first(seq43107);
var seq43107__$1 = cljs.core.next(seq43107);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43108,seq43107__$1);
}));


camel_snake_kebab.core.__GT_kebab_case_symbol = (function camel_snake_kebab$core$__GT_kebab_case_symbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43450 = arguments.length;
var i__5898__auto___43451 = (0);
while(true){
if((i__5898__auto___43451 < len__5897__auto___43450)){
args__5903__auto__.push((arguments[i__5898__auto___43451]));

var G__43452 = (i__5898__auto___43451 + (1));
i__5898__auto___43451 = G__43452;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_kebab_case_symbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_kebab_case_symbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"-",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_kebab_case_symbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_kebab_case_symbol.cljs$lang$applyTo = (function (seq43114){
var G__43115 = cljs.core.first(seq43114);
var seq43114__$1 = cljs.core.next(seq43114);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43115,seq43114__$1);
}));


camel_snake_kebab.core.__GT_kebab_case_keyword = (function camel_snake_kebab$core$__GT_kebab_case_keyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43486 = arguments.length;
var i__5898__auto___43487 = (0);
while(true){
if((i__5898__auto___43487 < len__5897__auto___43486)){
args__5903__auto__.push((arguments[i__5898__auto___43487]));

var G__43488 = (i__5898__auto___43487 + (1));
i__5898__auto___43487 = G__43488;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_kebab_case_keyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_kebab_case_keyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"-",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_kebab_case_keyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_kebab_case_keyword.cljs$lang$applyTo = (function (seq43122){
var G__43123 = cljs.core.first(seq43122);
var seq43122__$1 = cljs.core.next(seq43122);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43123,seq43122__$1);
}));

camel_snake_kebab.core.__GT_HTTP_Header_Case = (function camel_snake_kebab$core$__GT_HTTP_Header_Case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43489 = arguments.length;
var i__5898__auto___43490 = (0);
while(true){
if((i__5898__auto___43490 < len__5897__auto___43489)){
args__5903__auto__.push((arguments[i__5898__auto___43490]));

var G__43491 = (i__5898__auto___43490 + (1));
i__5898__auto___43490 = G__43491;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_HTTP_Header_Case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_HTTP_Header_Case.cljs$core$IFn$_invoke$arity$variadic = (function (s__42990__auto__,rest__42991__auto__){
var convert_case__42992__auto__ = (function (p1__42989__42993__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,camel_snake_kebab.internals.misc.capitalize_http_header,camel_snake_kebab.internals.misc.capitalize_http_header,"-",p1__42989__42993__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42991__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__42990__auto__,convert_case__42992__auto__);
}));

(camel_snake_kebab.core.__GT_HTTP_Header_Case.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_HTTP_Header_Case.cljs$lang$applyTo = (function (seq43132){
var G__43133 = cljs.core.first(seq43132);
var seq43132__$1 = cljs.core.next(seq43132);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43133,seq43132__$1);
}));


camel_snake_kebab.core.__GT_HTTP_Header_Case_String = (function camel_snake_kebab$core$__GT_HTTP_Header_Case_String(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43498 = arguments.length;
var i__5898__auto___43499 = (0);
while(true){
if((i__5898__auto___43499 < len__5897__auto___43498)){
args__5903__auto__.push((arguments[i__5898__auto___43499]));

var G__43500 = (i__5898__auto___43499 + (1));
i__5898__auto___43499 = G__43500;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_HTTP_Header_Case_String.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_HTTP_Header_Case_String.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,camel_snake_kebab.internals.misc.capitalize_http_header,camel_snake_kebab.internals.misc.capitalize_http_header,"-",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_HTTP_Header_Case_String.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_HTTP_Header_Case_String.cljs$lang$applyTo = (function (seq43135){
var G__43136 = cljs.core.first(seq43135);
var seq43135__$1 = cljs.core.next(seq43135);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43136,seq43135__$1);
}));


camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol = (function camel_snake_kebab$core$__GT_HTTP_Header_Case_Symbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43501 = arguments.length;
var i__5898__auto___43502 = (0);
while(true){
if((i__5898__auto___43502 < len__5897__auto___43501)){
args__5903__auto__.push((arguments[i__5898__auto___43502]));

var G__43503 = (i__5898__auto___43502 + (1));
i__5898__auto___43502 = G__43503;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,camel_snake_kebab.internals.misc.capitalize_http_header,camel_snake_kebab.internals.misc.capitalize_http_header,"-",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol.cljs$lang$applyTo = (function (seq43139){
var G__43140 = cljs.core.first(seq43139);
var seq43139__$1 = cljs.core.next(seq43139);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43140,seq43139__$1);
}));


camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword = (function camel_snake_kebab$core$__GT_HTTP_Header_Case_Keyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43532 = arguments.length;
var i__5898__auto___43533 = (0);
while(true){
if((i__5898__auto___43533 < len__5897__auto___43532)){
args__5903__auto__.push((arguments[i__5898__auto___43533]));

var G__43534 = (i__5898__auto___43533 + (1));
i__5898__auto___43533 = G__43534;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__42995__auto__,rest__42996__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,camel_snake_kebab.internals.misc.capitalize_http_header,camel_snake_kebab.internals.misc.capitalize_http_header,"-",cljs.core.name(s__42995__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42996__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword.cljs$lang$applyTo = (function (seq43153){
var G__43154 = cljs.core.first(seq43153);
var seq43153__$1 = cljs.core.next(seq43153);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43154,seq43153__$1);
}));


//# sourceMappingURL=camel_snake_kebab.core.js.map
