import "./cljs_env.js";
import "./cljs.core.js";
import "./camel_snake_kebab.internals.string_separator.js";
import "./clojure.string.js";
goog.provide('camel_snake_kebab.internals.misc');
camel_snake_kebab.internals.misc.convert_case = (function camel_snake_kebab$internals$misc$convert_case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___42790 = arguments.length;
var i__5898__auto___42791 = (0);
while(true){
if((i__5898__auto___42791 < len__5897__auto___42790)){
args__5903__auto__.push((arguments[i__5898__auto___42791]));

var G__42792 = (i__5898__auto___42791 + (1));
i__5898__auto___42791 = G__42792;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((4) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((4)),(0),null)):null);
return camel_snake_kebab.internals.misc.convert_case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),argseq__5904__auto__);
});

(camel_snake_kebab.internals.misc.convert_case.cljs$core$IFn$_invoke$arity$variadic = (function (first_fn,rest_fn,sep,s,p__42773){
var map__42774 = p__42773;
var map__42774__$1 = cljs.core.__destructure_map(map__42774);
var separator = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__42774__$1,new cljs.core.Keyword(null,"separator","separator",-1628749125),camel_snake_kebab.internals.string_separator.generic_separator);
var temp__5823__auto__ = cljs.core.seq(camel_snake_kebab.internals.string_separator.split(separator,s));
if(temp__5823__auto__){
var vec__42782 = temp__5823__auto__;
var seq__42783 = cljs.core.seq(vec__42782);
var first__42784 = cljs.core.first(seq__42783);
var seq__42783__$1 = cljs.core.next(seq__42783);
var first = first__42784;
var rest = seq__42783__$1;
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(sep,cljs.core.cons((first_fn.cljs$core$IFn$_invoke$arity$1 ? first_fn.cljs$core$IFn$_invoke$arity$1(first) : first_fn.call(null,first)),cljs.core.map.cljs$core$IFn$_invoke$arity$2(rest_fn,rest)));
} else {
return "";
}
}));

(camel_snake_kebab.internals.misc.convert_case.cljs$lang$maxFixedArity = (4));

/** @this {Function} */
(camel_snake_kebab.internals.misc.convert_case.cljs$lang$applyTo = (function (seq42768){
var G__42769 = cljs.core.first(seq42768);
var seq42768__$1 = cljs.core.next(seq42768);
var G__42770 = cljs.core.first(seq42768__$1);
var seq42768__$2 = cljs.core.next(seq42768__$1);
var G__42771 = cljs.core.first(seq42768__$2);
var seq42768__$3 = cljs.core.next(seq42768__$2);
var G__42772 = cljs.core.first(seq42768__$3);
var seq42768__$4 = cljs.core.next(seq42768__$3);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__42769,G__42770,G__42771,G__42772,seq42768__$4);
}));

camel_snake_kebab.internals.misc.upper_case_http_headers = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 13, ["WWW",null,"TE",null,"CSP",null,"CPU",null,"IP",null,"WAP",null,"HTTP",null,"DNT",null,"UA",null,"ATT",null,"SSL",null,"MD5",null,"XSS",null], null), null);
camel_snake_kebab.internals.misc.capitalize_http_header = (function camel_snake_kebab$internals$misc$capitalize_http_header(s){
var or__5162__auto__ = (function (){var G__42787 = clojure.string.upper_case(s);
return (camel_snake_kebab.internals.misc.upper_case_http_headers.cljs$core$IFn$_invoke$arity$1 ? camel_snake_kebab.internals.misc.upper_case_http_headers.cljs$core$IFn$_invoke$arity$1(G__42787) : camel_snake_kebab.internals.misc.upper_case_http_headers.call(null,G__42787));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return clojure.string.capitalize(s);
}
});

//# sourceMappingURL=camel_snake_kebab.internals.misc.js.map
