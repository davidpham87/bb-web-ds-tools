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
var len__5897__auto___43115 = arguments.length;
var i__5898__auto___43116 = (0);
while(true){
if((i__5898__auto___43116 < len__5897__auto___43115)){
args__5903__auto__.push((arguments[i__5898__auto___43116]));

var G__43117 = (i__5898__auto___43116 + (1));
i__5898__auto___43116 = G__43117;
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
(camel_snake_kebab.core.convert_case.cljs$lang$applyTo = (function (seq43009){
var G__43010 = cljs.core.first(seq43009);
var seq43009__$1 = cljs.core.next(seq43009);
var G__43011 = cljs.core.first(seq43009__$1);
var seq43009__$2 = cljs.core.next(seq43009__$1);
var G__43012 = cljs.core.first(seq43009__$2);
var seq43009__$3 = cljs.core.next(seq43009__$2);
var G__43013 = cljs.core.first(seq43009__$3);
var seq43009__$4 = cljs.core.next(seq43009__$3);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43010,G__43011,G__43012,G__43013,seq43009__$4);
}));

camel_snake_kebab.core.__GT_PascalCase = (function camel_snake_kebab$core$__GT_PascalCase(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43119 = arguments.length;
var i__5898__auto___43120 = (0);
while(true){
if((i__5898__auto___43120 < len__5897__auto___43119)){
args__5903__auto__.push((arguments[i__5898__auto___43120]));

var G__43121 = (i__5898__auto___43120 + (1));
i__5898__auto___43120 = G__43121;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_PascalCase.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_PascalCase.cljs$core$IFn$_invoke$arity$variadic = (function (s__42974__auto__,rest__42975__auto__){
var convert_case__42976__auto__ = (function (p1__42973__42977__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"",p1__42973__42977__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42975__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__42974__auto__,convert_case__42976__auto__);
}));

(camel_snake_kebab.core.__GT_PascalCase.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_PascalCase.cljs$lang$applyTo = (function (seq43014){
var G__43015 = cljs.core.first(seq43014);
var seq43014__$1 = cljs.core.next(seq43014);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43015,seq43014__$1);
}));


camel_snake_kebab.core.__GT_PascalCaseString = (function camel_snake_kebab$core$__GT_PascalCaseString(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43124 = arguments.length;
var i__5898__auto___43125 = (0);
while(true){
if((i__5898__auto___43125 < len__5897__auto___43124)){
args__5903__auto__.push((arguments[i__5898__auto___43125]));

var G__43126 = (i__5898__auto___43125 + (1));
i__5898__auto___43125 = G__43126;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_PascalCaseString.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_PascalCaseString.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_PascalCaseString.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_PascalCaseString.cljs$lang$applyTo = (function (seq43018){
var G__43019 = cljs.core.first(seq43018);
var seq43018__$1 = cljs.core.next(seq43018);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43019,seq43018__$1);
}));


camel_snake_kebab.core.__GT_PascalCaseSymbol = (function camel_snake_kebab$core$__GT_PascalCaseSymbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43133 = arguments.length;
var i__5898__auto___43134 = (0);
while(true){
if((i__5898__auto___43134 < len__5897__auto___43133)){
args__5903__auto__.push((arguments[i__5898__auto___43134]));

var G__43135 = (i__5898__auto___43134 + (1));
i__5898__auto___43134 = G__43135;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_PascalCaseSymbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_PascalCaseSymbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_PascalCaseSymbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_PascalCaseSymbol.cljs$lang$applyTo = (function (seq43022){
var G__43023 = cljs.core.first(seq43022);
var seq43022__$1 = cljs.core.next(seq43022);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43023,seq43022__$1);
}));


camel_snake_kebab.core.__GT_PascalCaseKeyword = (function camel_snake_kebab$core$__GT_PascalCaseKeyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43138 = arguments.length;
var i__5898__auto___43139 = (0);
while(true){
if((i__5898__auto___43139 < len__5897__auto___43138)){
args__5903__auto__.push((arguments[i__5898__auto___43139]));

var G__43140 = (i__5898__auto___43139 + (1));
i__5898__auto___43139 = G__43140;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_PascalCaseKeyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_PascalCaseKeyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_PascalCaseKeyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_PascalCaseKeyword.cljs$lang$applyTo = (function (seq43025){
var G__43026 = cljs.core.first(seq43025);
var seq43025__$1 = cljs.core.next(seq43025);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43026,seq43025__$1);
}));

camel_snake_kebab.core.__GT_Camel_Snake_Case = (function camel_snake_kebab$core$__GT_Camel_Snake_Case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43147 = arguments.length;
var i__5898__auto___43148 = (0);
while(true){
if((i__5898__auto___43148 < len__5897__auto___43147)){
args__5903__auto__.push((arguments[i__5898__auto___43148]));

var G__43149 = (i__5898__auto___43148 + (1));
i__5898__auto___43148 = G__43149;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_Camel_Snake_Case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_Camel_Snake_Case.cljs$core$IFn$_invoke$arity$variadic = (function (s__42974__auto__,rest__42975__auto__){
var convert_case__42976__auto__ = (function (p1__42973__42977__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"_",p1__42973__42977__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42975__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__42974__auto__,convert_case__42976__auto__);
}));

(camel_snake_kebab.core.__GT_Camel_Snake_Case.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_Camel_Snake_Case.cljs$lang$applyTo = (function (seq43027){
var G__43028 = cljs.core.first(seq43027);
var seq43027__$1 = cljs.core.next(seq43027);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43028,seq43027__$1);
}));


camel_snake_kebab.core.__GT_Camel_Snake_Case_String = (function camel_snake_kebab$core$__GT_Camel_Snake_Case_String(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43153 = arguments.length;
var i__5898__auto___43154 = (0);
while(true){
if((i__5898__auto___43154 < len__5897__auto___43153)){
args__5903__auto__.push((arguments[i__5898__auto___43154]));

var G__43155 = (i__5898__auto___43154 + (1));
i__5898__auto___43154 = G__43155;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_Camel_Snake_Case_String.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_Camel_Snake_Case_String.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"_",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_Camel_Snake_Case_String.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_Camel_Snake_Case_String.cljs$lang$applyTo = (function (seq43029){
var G__43030 = cljs.core.first(seq43029);
var seq43029__$1 = cljs.core.next(seq43029);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43030,seq43029__$1);
}));


camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol = (function camel_snake_kebab$core$__GT_Camel_Snake_Case_Symbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43157 = arguments.length;
var i__5898__auto___43158 = (0);
while(true){
if((i__5898__auto___43158 < len__5897__auto___43157)){
args__5903__auto__.push((arguments[i__5898__auto___43158]));

var G__43160 = (i__5898__auto___43158 + (1));
i__5898__auto___43158 = G__43160;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"_",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol.cljs$lang$applyTo = (function (seq43031){
var G__43032 = cljs.core.first(seq43031);
var seq43031__$1 = cljs.core.next(seq43031);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43032,seq43031__$1);
}));


camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword = (function camel_snake_kebab$core$__GT_Camel_Snake_Case_Keyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43161 = arguments.length;
var i__5898__auto___43162 = (0);
while(true){
if((i__5898__auto___43162 < len__5897__auto___43161)){
args__5903__auto__.push((arguments[i__5898__auto___43162]));

var G__43163 = (i__5898__auto___43162 + (1));
i__5898__auto___43162 = G__43163;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"_",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword.cljs$lang$applyTo = (function (seq43033){
var G__43034 = cljs.core.first(seq43033);
var seq43033__$1 = cljs.core.next(seq43033);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43034,seq43033__$1);
}));

camel_snake_kebab.core.__GT_camelCase = (function camel_snake_kebab$core$__GT_camelCase(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43164 = arguments.length;
var i__5898__auto___43165 = (0);
while(true){
if((i__5898__auto___43165 < len__5897__auto___43164)){
args__5903__auto__.push((arguments[i__5898__auto___43165]));

var G__43167 = (i__5898__auto___43165 + (1));
i__5898__auto___43165 = G__43167;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_camelCase.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_camelCase.cljs$core$IFn$_invoke$arity$variadic = (function (s__42974__auto__,rest__42975__auto__){
var convert_case__42976__auto__ = (function (p1__42973__42977__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.capitalize,"",p1__42973__42977__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42975__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__42974__auto__,convert_case__42976__auto__);
}));

(camel_snake_kebab.core.__GT_camelCase.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_camelCase.cljs$lang$applyTo = (function (seq43036){
var G__43038 = cljs.core.first(seq43036);
var seq43036__$1 = cljs.core.next(seq43036);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43038,seq43036__$1);
}));


camel_snake_kebab.core.__GT_camelCaseString = (function camel_snake_kebab$core$__GT_camelCaseString(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43170 = arguments.length;
var i__5898__auto___43171 = (0);
while(true){
if((i__5898__auto___43171 < len__5897__auto___43170)){
args__5903__auto__.push((arguments[i__5898__auto___43171]));

var G__43172 = (i__5898__auto___43171 + (1));
i__5898__auto___43171 = G__43172;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_camelCaseString.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_camelCaseString.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.capitalize,"",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_camelCaseString.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_camelCaseString.cljs$lang$applyTo = (function (seq43040){
var G__43041 = cljs.core.first(seq43040);
var seq43040__$1 = cljs.core.next(seq43040);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43041,seq43040__$1);
}));


camel_snake_kebab.core.__GT_camelCaseSymbol = (function camel_snake_kebab$core$__GT_camelCaseSymbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43173 = arguments.length;
var i__5898__auto___43174 = (0);
while(true){
if((i__5898__auto___43174 < len__5897__auto___43173)){
args__5903__auto__.push((arguments[i__5898__auto___43174]));

var G__43175 = (i__5898__auto___43174 + (1));
i__5898__auto___43174 = G__43175;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_camelCaseSymbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_camelCaseSymbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.capitalize,"",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_camelCaseSymbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_camelCaseSymbol.cljs$lang$applyTo = (function (seq43044){
var G__43045 = cljs.core.first(seq43044);
var seq43044__$1 = cljs.core.next(seq43044);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43045,seq43044__$1);
}));


camel_snake_kebab.core.__GT_camelCaseKeyword = (function camel_snake_kebab$core$__GT_camelCaseKeyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43182 = arguments.length;
var i__5898__auto___43183 = (0);
while(true){
if((i__5898__auto___43183 < len__5897__auto___43182)){
args__5903__auto__.push((arguments[i__5898__auto___43183]));

var G__43184 = (i__5898__auto___43183 + (1));
i__5898__auto___43183 = G__43184;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_camelCaseKeyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_camelCaseKeyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.capitalize,"",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_camelCaseKeyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_camelCaseKeyword.cljs$lang$applyTo = (function (seq43048){
var G__43049 = cljs.core.first(seq43048);
var seq43048__$1 = cljs.core.next(seq43048);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43049,seq43048__$1);
}));

camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE = (function camel_snake_kebab$core$__GT_SCREAMING_SNAKE_CASE(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43185 = arguments.length;
var i__5898__auto___43186 = (0);
while(true){
if((i__5898__auto___43186 < len__5897__auto___43185)){
args__5903__auto__.push((arguments[i__5898__auto___43186]));

var G__43187 = (i__5898__auto___43186 + (1));
i__5898__auto___43186 = G__43187;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE.cljs$core$IFn$_invoke$arity$variadic = (function (s__42974__auto__,rest__42975__auto__){
var convert_case__42976__auto__ = (function (p1__42973__42977__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.upper_case,clojure.string.upper_case,"_",p1__42973__42977__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42975__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__42974__auto__,convert_case__42976__auto__);
}));

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE.cljs$lang$applyTo = (function (seq43051){
var G__43052 = cljs.core.first(seq43051);
var seq43051__$1 = cljs.core.next(seq43051);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43052,seq43051__$1);
}));


camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING = (function camel_snake_kebab$core$__GT_SCREAMING_SNAKE_CASE_STRING(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43188 = arguments.length;
var i__5898__auto___43189 = (0);
while(true){
if((i__5898__auto___43189 < len__5897__auto___43188)){
args__5903__auto__.push((arguments[i__5898__auto___43189]));

var G__43190 = (i__5898__auto___43189 + (1));
i__5898__auto___43189 = G__43190;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.upper_case,clojure.string.upper_case,"_",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING.cljs$lang$applyTo = (function (seq43055){
var G__43056 = cljs.core.first(seq43055);
var seq43055__$1 = cljs.core.next(seq43055);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43056,seq43055__$1);
}));


camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL = (function camel_snake_kebab$core$__GT_SCREAMING_SNAKE_CASE_SYMBOL(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43191 = arguments.length;
var i__5898__auto___43192 = (0);
while(true){
if((i__5898__auto___43192 < len__5897__auto___43191)){
args__5903__auto__.push((arguments[i__5898__auto___43192]));

var G__43193 = (i__5898__auto___43192 + (1));
i__5898__auto___43192 = G__43193;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.upper_case,clojure.string.upper_case,"_",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL.cljs$lang$applyTo = (function (seq43058){
var G__43059 = cljs.core.first(seq43058);
var seq43058__$1 = cljs.core.next(seq43058);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43059,seq43058__$1);
}));


camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD = (function camel_snake_kebab$core$__GT_SCREAMING_SNAKE_CASE_KEYWORD(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43196 = arguments.length;
var i__5898__auto___43197 = (0);
while(true){
if((i__5898__auto___43197 < len__5897__auto___43196)){
args__5903__auto__.push((arguments[i__5898__auto___43197]));

var G__43198 = (i__5898__auto___43197 + (1));
i__5898__auto___43197 = G__43198;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.upper_case,clojure.string.upper_case,"_",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD.cljs$lang$applyTo = (function (seq43062){
var G__43063 = cljs.core.first(seq43062);
var seq43062__$1 = cljs.core.next(seq43062);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43063,seq43062__$1);
}));

camel_snake_kebab.core.__GT_snake_case = (function camel_snake_kebab$core$__GT_snake_case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43199 = arguments.length;
var i__5898__auto___43200 = (0);
while(true){
if((i__5898__auto___43200 < len__5897__auto___43199)){
args__5903__auto__.push((arguments[i__5898__auto___43200]));

var G__43201 = (i__5898__auto___43200 + (1));
i__5898__auto___43200 = G__43201;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_snake_case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_snake_case.cljs$core$IFn$_invoke$arity$variadic = (function (s__42974__auto__,rest__42975__auto__){
var convert_case__42976__auto__ = (function (p1__42973__42977__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"_",p1__42973__42977__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42975__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__42974__auto__,convert_case__42976__auto__);
}));

(camel_snake_kebab.core.__GT_snake_case.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_snake_case.cljs$lang$applyTo = (function (seq43066){
var G__43067 = cljs.core.first(seq43066);
var seq43066__$1 = cljs.core.next(seq43066);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43067,seq43066__$1);
}));


camel_snake_kebab.core.__GT_snake_case_string = (function camel_snake_kebab$core$__GT_snake_case_string(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43211 = arguments.length;
var i__5898__auto___43212 = (0);
while(true){
if((i__5898__auto___43212 < len__5897__auto___43211)){
args__5903__auto__.push((arguments[i__5898__auto___43212]));

var G__43213 = (i__5898__auto___43212 + (1));
i__5898__auto___43212 = G__43213;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_snake_case_string.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_snake_case_string.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"_",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_snake_case_string.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_snake_case_string.cljs$lang$applyTo = (function (seq43070){
var G__43071 = cljs.core.first(seq43070);
var seq43070__$1 = cljs.core.next(seq43070);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43071,seq43070__$1);
}));


camel_snake_kebab.core.__GT_snake_case_symbol = (function camel_snake_kebab$core$__GT_snake_case_symbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43214 = arguments.length;
var i__5898__auto___43215 = (0);
while(true){
if((i__5898__auto___43215 < len__5897__auto___43214)){
args__5903__auto__.push((arguments[i__5898__auto___43215]));

var G__43216 = (i__5898__auto___43215 + (1));
i__5898__auto___43215 = G__43216;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_snake_case_symbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_snake_case_symbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"_",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_snake_case_symbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_snake_case_symbol.cljs$lang$applyTo = (function (seq43072){
var G__43073 = cljs.core.first(seq43072);
var seq43072__$1 = cljs.core.next(seq43072);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43073,seq43072__$1);
}));


camel_snake_kebab.core.__GT_snake_case_keyword = (function camel_snake_kebab$core$__GT_snake_case_keyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43217 = arguments.length;
var i__5898__auto___43218 = (0);
while(true){
if((i__5898__auto___43218 < len__5897__auto___43217)){
args__5903__auto__.push((arguments[i__5898__auto___43218]));

var G__43219 = (i__5898__auto___43218 + (1));
i__5898__auto___43218 = G__43219;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_snake_case_keyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_snake_case_keyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"_",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_snake_case_keyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_snake_case_keyword.cljs$lang$applyTo = (function (seq43076){
var G__43077 = cljs.core.first(seq43076);
var seq43076__$1 = cljs.core.next(seq43076);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43077,seq43076__$1);
}));

camel_snake_kebab.core.__GT_kebab_case = (function camel_snake_kebab$core$__GT_kebab_case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43220 = arguments.length;
var i__5898__auto___43221 = (0);
while(true){
if((i__5898__auto___43221 < len__5897__auto___43220)){
args__5903__auto__.push((arguments[i__5898__auto___43221]));

var G__43222 = (i__5898__auto___43221 + (1));
i__5898__auto___43221 = G__43222;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_kebab_case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_kebab_case.cljs$core$IFn$_invoke$arity$variadic = (function (s__42974__auto__,rest__42975__auto__){
var convert_case__42976__auto__ = (function (p1__42973__42977__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"-",p1__42973__42977__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42975__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__42974__auto__,convert_case__42976__auto__);
}));

(camel_snake_kebab.core.__GT_kebab_case.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_kebab_case.cljs$lang$applyTo = (function (seq43084){
var G__43085 = cljs.core.first(seq43084);
var seq43084__$1 = cljs.core.next(seq43084);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43085,seq43084__$1);
}));


camel_snake_kebab.core.__GT_kebab_case_string = (function camel_snake_kebab$core$__GT_kebab_case_string(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43223 = arguments.length;
var i__5898__auto___43224 = (0);
while(true){
if((i__5898__auto___43224 < len__5897__auto___43223)){
args__5903__auto__.push((arguments[i__5898__auto___43224]));

var G__43225 = (i__5898__auto___43224 + (1));
i__5898__auto___43224 = G__43225;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_kebab_case_string.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_kebab_case_string.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"-",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_kebab_case_string.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_kebab_case_string.cljs$lang$applyTo = (function (seq43088){
var G__43089 = cljs.core.first(seq43088);
var seq43088__$1 = cljs.core.next(seq43088);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43089,seq43088__$1);
}));


camel_snake_kebab.core.__GT_kebab_case_symbol = (function camel_snake_kebab$core$__GT_kebab_case_symbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43226 = arguments.length;
var i__5898__auto___43227 = (0);
while(true){
if((i__5898__auto___43227 < len__5897__auto___43226)){
args__5903__auto__.push((arguments[i__5898__auto___43227]));

var G__43228 = (i__5898__auto___43227 + (1));
i__5898__auto___43227 = G__43228;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_kebab_case_symbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_kebab_case_symbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"-",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_kebab_case_symbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_kebab_case_symbol.cljs$lang$applyTo = (function (seq43090){
var G__43091 = cljs.core.first(seq43090);
var seq43090__$1 = cljs.core.next(seq43090);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43091,seq43090__$1);
}));


camel_snake_kebab.core.__GT_kebab_case_keyword = (function camel_snake_kebab$core$__GT_kebab_case_keyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43231 = arguments.length;
var i__5898__auto___43232 = (0);
while(true){
if((i__5898__auto___43232 < len__5897__auto___43231)){
args__5903__auto__.push((arguments[i__5898__auto___43232]));

var G__43233 = (i__5898__auto___43232 + (1));
i__5898__auto___43232 = G__43233;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_kebab_case_keyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_kebab_case_keyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"-",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_kebab_case_keyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_kebab_case_keyword.cljs$lang$applyTo = (function (seq43093){
var G__43094 = cljs.core.first(seq43093);
var seq43093__$1 = cljs.core.next(seq43093);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43094,seq43093__$1);
}));

camel_snake_kebab.core.__GT_HTTP_Header_Case = (function camel_snake_kebab$core$__GT_HTTP_Header_Case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43241 = arguments.length;
var i__5898__auto___43242 = (0);
while(true){
if((i__5898__auto___43242 < len__5897__auto___43241)){
args__5903__auto__.push((arguments[i__5898__auto___43242]));

var G__43243 = (i__5898__auto___43242 + (1));
i__5898__auto___43242 = G__43243;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_HTTP_Header_Case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_HTTP_Header_Case.cljs$core$IFn$_invoke$arity$variadic = (function (s__42974__auto__,rest__42975__auto__){
var convert_case__42976__auto__ = (function (p1__42973__42977__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,camel_snake_kebab.internals.misc.capitalize_http_header,camel_snake_kebab.internals.misc.capitalize_http_header,"-",p1__42973__42977__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42975__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__42974__auto__,convert_case__42976__auto__);
}));

(camel_snake_kebab.core.__GT_HTTP_Header_Case.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_HTTP_Header_Case.cljs$lang$applyTo = (function (seq43098){
var G__43099 = cljs.core.first(seq43098);
var seq43098__$1 = cljs.core.next(seq43098);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43099,seq43098__$1);
}));


camel_snake_kebab.core.__GT_HTTP_Header_Case_String = (function camel_snake_kebab$core$__GT_HTTP_Header_Case_String(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43244 = arguments.length;
var i__5898__auto___43245 = (0);
while(true){
if((i__5898__auto___43245 < len__5897__auto___43244)){
args__5903__auto__.push((arguments[i__5898__auto___43245]));

var G__43247 = (i__5898__auto___43245 + (1));
i__5898__auto___43245 = G__43247;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_HTTP_Header_Case_String.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_HTTP_Header_Case_String.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,camel_snake_kebab.internals.misc.capitalize_http_header,camel_snake_kebab.internals.misc.capitalize_http_header,"-",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_HTTP_Header_Case_String.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_HTTP_Header_Case_String.cljs$lang$applyTo = (function (seq43101){
var G__43102 = cljs.core.first(seq43101);
var seq43101__$1 = cljs.core.next(seq43101);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43102,seq43101__$1);
}));


camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol = (function camel_snake_kebab$core$__GT_HTTP_Header_Case_Symbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43248 = arguments.length;
var i__5898__auto___43249 = (0);
while(true){
if((i__5898__auto___43249 < len__5897__auto___43248)){
args__5903__auto__.push((arguments[i__5898__auto___43249]));

var G__43250 = (i__5898__auto___43249 + (1));
i__5898__auto___43249 = G__43250;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,camel_snake_kebab.internals.misc.capitalize_http_header,camel_snake_kebab.internals.misc.capitalize_http_header,"-",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol.cljs$lang$applyTo = (function (seq43105){
var G__43106 = cljs.core.first(seq43105);
var seq43105__$1 = cljs.core.next(seq43105);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43106,seq43105__$1);
}));


camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword = (function camel_snake_kebab$core$__GT_HTTP_Header_Case_Keyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43252 = arguments.length;
var i__5898__auto___43253 = (0);
while(true){
if((i__5898__auto___43253 < len__5897__auto___43252)){
args__5903__auto__.push((arguments[i__5898__auto___43253]));

var G__43254 = (i__5898__auto___43253 + (1));
i__5898__auto___43253 = G__43254;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__42979__auto__,rest__42980__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,camel_snake_kebab.internals.misc.capitalize_http_header,camel_snake_kebab.internals.misc.capitalize_http_header,"-",cljs.core.name(s__42979__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__42980__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword.cljs$lang$applyTo = (function (seq43110){
var G__43111 = cljs.core.first(seq43110);
var seq43110__$1 = cljs.core.next(seq43110);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43111,seq43110__$1);
}));


//# sourceMappingURL=camel_snake_kebab.core.js.map
