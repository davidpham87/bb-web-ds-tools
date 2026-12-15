import "./cljs_env.js";
import "./cljs.core.js";
import "./camel_snake_kebab.internals.string_separator.js";
import "./clojure.string.js";
goog.provide('camel_snake_kebab.internals.misc');
camel_snake_kebab.internals.misc.convert_case = (function camel_snake_kebab$internals$misc$convert_case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___42775 = arguments.length;
var i__5898__auto___42776 = (0);
while(true){
if((i__5898__auto___42776 < len__5897__auto___42775)){
args__5903__auto__.push((arguments[i__5898__auto___42776]));

var G__42777 = (i__5898__auto___42776 + (1));
i__5898__auto___42776 = G__42777;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((4) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((4)),(0),null)):null);
return camel_snake_kebab.internals.misc.convert_case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),argseq__5904__auto__);
});

(camel_snake_kebab.internals.misc.convert_case.cljs$core$IFn$_invoke$arity$variadic = (function (first_fn,rest_fn,sep,s,p__42760){
var map__42761 = p__42760;
var map__42761__$1 = cljs.core.__destructure_map(map__42761);
var separator = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__42761__$1,new cljs.core.Keyword(null,"separator","separator",-1628749125),camel_snake_kebab.internals.string_separator.generic_separator);
var temp__5823__auto__ = cljs.core.seq(camel_snake_kebab.internals.string_separator.split(separator,s));
if(temp__5823__auto__){
var vec__42762 = temp__5823__auto__;
var seq__42763 = cljs.core.seq(vec__42762);
var first__42764 = cljs.core.first(seq__42763);
var seq__42763__$1 = cljs.core.next(seq__42763);
var first = first__42764;
var rest = seq__42763__$1;
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(sep,cljs.core.cons((first_fn.cljs$core$IFn$_invoke$arity$1 ? first_fn.cljs$core$IFn$_invoke$arity$1(first) : first_fn.call(null,first)),cljs.core.map.cljs$core$IFn$_invoke$arity$2(rest_fn,rest)));
} else {
return "";
}
}));

(camel_snake_kebab.internals.misc.convert_case.cljs$lang$maxFixedArity = (4));

/** @this {Function} */
(camel_snake_kebab.internals.misc.convert_case.cljs$lang$applyTo = (function (seq42755){
var G__42756 = cljs.core.first(seq42755);
var seq42755__$1 = cljs.core.next(seq42755);
var G__42757 = cljs.core.first(seq42755__$1);
var seq42755__$2 = cljs.core.next(seq42755__$1);
var G__42758 = cljs.core.first(seq42755__$2);
var seq42755__$3 = cljs.core.next(seq42755__$2);
var G__42759 = cljs.core.first(seq42755__$3);
var seq42755__$4 = cljs.core.next(seq42755__$3);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__42756,G__42757,G__42758,G__42759,seq42755__$4);
}));

camel_snake_kebab.internals.misc.upper_case_http_headers = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 13, ["WWW",null,"TE",null,"CSP",null,"CPU",null,"IP",null,"WAP",null,"HTTP",null,"DNT",null,"UA",null,"ATT",null,"SSL",null,"MD5",null,"XSS",null], null), null);
camel_snake_kebab.internals.misc.capitalize_http_header = (function camel_snake_kebab$internals$misc$capitalize_http_header(s){
var or__5162__auto__ = (function (){var G__42768 = clojure.string.upper_case(s);
return (camel_snake_kebab.internals.misc.upper_case_http_headers.cljs$core$IFn$_invoke$arity$1 ? camel_snake_kebab.internals.misc.upper_case_http_headers.cljs$core$IFn$_invoke$arity$1(G__42768) : camel_snake_kebab.internals.misc.upper_case_http_headers.call(null,G__42768));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return clojure.string.capitalize(s);
}
});

//# sourceMappingURL=camel_snake_kebab.internals.misc.js.map
