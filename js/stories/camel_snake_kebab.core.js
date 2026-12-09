var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./clojure.string.js");
require("./camel_snake_kebab.internals.misc.js");
require("./camel_snake_kebab.internals.alter_name.js");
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

$CLJS.SHADOW_ENV.setLoaded("camel_snake_kebab.core.js");

goog.provide('camel_snake_kebab.core');



























/**
 * Converts the case of a string according to the rule for the first
 *   word, remaining words, and the separator.
 */
camel_snake_kebab.core.convert_case = (function camel_snake_kebab$core$convert_case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49207 = arguments.length;
var i__5898__auto___49208 = (0);
while(true){
if((i__5898__auto___49208 < len__5897__auto___49207)){
args__5903__auto__.push((arguments[i__5898__auto___49208]));

var G__49209 = (i__5898__auto___49208 + (1));
i__5898__auto___49208 = G__49209;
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
(camel_snake_kebab.core.convert_case.cljs$lang$applyTo = (function (seq49114){
var G__49115 = cljs.core.first(seq49114);
var seq49114__$1 = cljs.core.next(seq49114);
var G__49116 = cljs.core.first(seq49114__$1);
var seq49114__$2 = cljs.core.next(seq49114__$1);
var G__49117 = cljs.core.first(seq49114__$2);
var seq49114__$3 = cljs.core.next(seq49114__$2);
var G__49118 = cljs.core.first(seq49114__$3);
var seq49114__$4 = cljs.core.next(seq49114__$3);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49115,G__49116,G__49117,G__49118,seq49114__$4);
}));

camel_snake_kebab.core.__GT_PascalCase = (function camel_snake_kebab$core$__GT_PascalCase(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49210 = arguments.length;
var i__5898__auto___49211 = (0);
while(true){
if((i__5898__auto___49211 < len__5897__auto___49210)){
args__5903__auto__.push((arguments[i__5898__auto___49211]));

var G__49212 = (i__5898__auto___49211 + (1));
i__5898__auto___49211 = G__49212;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_PascalCase.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_PascalCase.cljs$core$IFn$_invoke$arity$variadic = (function (s__49076__auto__,rest__49077__auto__){
var convert_case__49078__auto__ = (function (p1__49075__49079__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"",p1__49075__49079__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49077__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__49076__auto__,convert_case__49078__auto__);
}));

(camel_snake_kebab.core.__GT_PascalCase.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_PascalCase.cljs$lang$applyTo = (function (seq49123){
var G__49124 = cljs.core.first(seq49123);
var seq49123__$1 = cljs.core.next(seq49123);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49124,seq49123__$1);
}));


camel_snake_kebab.core.__GT_PascalCaseString = (function camel_snake_kebab$core$__GT_PascalCaseString(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49217 = arguments.length;
var i__5898__auto___49218 = (0);
while(true){
if((i__5898__auto___49218 < len__5897__auto___49217)){
args__5903__auto__.push((arguments[i__5898__auto___49218]));

var G__49219 = (i__5898__auto___49218 + (1));
i__5898__auto___49218 = G__49219;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_PascalCaseString.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_PascalCaseString.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_PascalCaseString.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_PascalCaseString.cljs$lang$applyTo = (function (seq49131){
var G__49132 = cljs.core.first(seq49131);
var seq49131__$1 = cljs.core.next(seq49131);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49132,seq49131__$1);
}));


camel_snake_kebab.core.__GT_PascalCaseSymbol = (function camel_snake_kebab$core$__GT_PascalCaseSymbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49220 = arguments.length;
var i__5898__auto___49221 = (0);
while(true){
if((i__5898__auto___49221 < len__5897__auto___49220)){
args__5903__auto__.push((arguments[i__5898__auto___49221]));

var G__49222 = (i__5898__auto___49221 + (1));
i__5898__auto___49221 = G__49222;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_PascalCaseSymbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_PascalCaseSymbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_PascalCaseSymbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_PascalCaseSymbol.cljs$lang$applyTo = (function (seq49133){
var G__49134 = cljs.core.first(seq49133);
var seq49133__$1 = cljs.core.next(seq49133);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49134,seq49133__$1);
}));


camel_snake_kebab.core.__GT_PascalCaseKeyword = (function camel_snake_kebab$core$__GT_PascalCaseKeyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49223 = arguments.length;
var i__5898__auto___49224 = (0);
while(true){
if((i__5898__auto___49224 < len__5897__auto___49223)){
args__5903__auto__.push((arguments[i__5898__auto___49224]));

var G__49225 = (i__5898__auto___49224 + (1));
i__5898__auto___49224 = G__49225;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_PascalCaseKeyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_PascalCaseKeyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_PascalCaseKeyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_PascalCaseKeyword.cljs$lang$applyTo = (function (seq49141){
var G__49143 = cljs.core.first(seq49141);
var seq49141__$1 = cljs.core.next(seq49141);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49143,seq49141__$1);
}));

camel_snake_kebab.core.__GT_Camel_Snake_Case = (function camel_snake_kebab$core$__GT_Camel_Snake_Case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49226 = arguments.length;
var i__5898__auto___49227 = (0);
while(true){
if((i__5898__auto___49227 < len__5897__auto___49226)){
args__5903__auto__.push((arguments[i__5898__auto___49227]));

var G__49228 = (i__5898__auto___49227 + (1));
i__5898__auto___49227 = G__49228;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_Camel_Snake_Case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_Camel_Snake_Case.cljs$core$IFn$_invoke$arity$variadic = (function (s__49076__auto__,rest__49077__auto__){
var convert_case__49078__auto__ = (function (p1__49075__49079__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"_",p1__49075__49079__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49077__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__49076__auto__,convert_case__49078__auto__);
}));

(camel_snake_kebab.core.__GT_Camel_Snake_Case.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_Camel_Snake_Case.cljs$lang$applyTo = (function (seq49149){
var G__49150 = cljs.core.first(seq49149);
var seq49149__$1 = cljs.core.next(seq49149);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49150,seq49149__$1);
}));


camel_snake_kebab.core.__GT_Camel_Snake_Case_String = (function camel_snake_kebab$core$__GT_Camel_Snake_Case_String(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49229 = arguments.length;
var i__5898__auto___49230 = (0);
while(true){
if((i__5898__auto___49230 < len__5897__auto___49229)){
args__5903__auto__.push((arguments[i__5898__auto___49230]));

var G__49233 = (i__5898__auto___49230 + (1));
i__5898__auto___49230 = G__49233;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_Camel_Snake_Case_String.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_Camel_Snake_Case_String.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"_",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_Camel_Snake_Case_String.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_Camel_Snake_Case_String.cljs$lang$applyTo = (function (seq49151){
var G__49152 = cljs.core.first(seq49151);
var seq49151__$1 = cljs.core.next(seq49151);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49152,seq49151__$1);
}));


camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol = (function camel_snake_kebab$core$__GT_Camel_Snake_Case_Symbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49235 = arguments.length;
var i__5898__auto___49236 = (0);
while(true){
if((i__5898__auto___49236 < len__5897__auto___49235)){
args__5903__auto__.push((arguments[i__5898__auto___49236]));

var G__49237 = (i__5898__auto___49236 + (1));
i__5898__auto___49236 = G__49237;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"_",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol.cljs$lang$applyTo = (function (seq49153){
var G__49154 = cljs.core.first(seq49153);
var seq49153__$1 = cljs.core.next(seq49153);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49154,seq49153__$1);
}));


camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword = (function camel_snake_kebab$core$__GT_Camel_Snake_Case_Keyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49239 = arguments.length;
var i__5898__auto___49240 = (0);
while(true){
if((i__5898__auto___49240 < len__5897__auto___49239)){
args__5903__auto__.push((arguments[i__5898__auto___49240]));

var G__49241 = (i__5898__auto___49240 + (1));
i__5898__auto___49240 = G__49241;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"_",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword.cljs$lang$applyTo = (function (seq49155){
var G__49156 = cljs.core.first(seq49155);
var seq49155__$1 = cljs.core.next(seq49155);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49156,seq49155__$1);
}));

camel_snake_kebab.core.__GT_camelCase = (function camel_snake_kebab$core$__GT_camelCase(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49242 = arguments.length;
var i__5898__auto___49243 = (0);
while(true){
if((i__5898__auto___49243 < len__5897__auto___49242)){
args__5903__auto__.push((arguments[i__5898__auto___49243]));

var G__49244 = (i__5898__auto___49243 + (1));
i__5898__auto___49243 = G__49244;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_camelCase.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_camelCase.cljs$core$IFn$_invoke$arity$variadic = (function (s__49076__auto__,rest__49077__auto__){
var convert_case__49078__auto__ = (function (p1__49075__49079__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.capitalize,"",p1__49075__49079__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49077__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__49076__auto__,convert_case__49078__auto__);
}));

(camel_snake_kebab.core.__GT_camelCase.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_camelCase.cljs$lang$applyTo = (function (seq49157){
var G__49158 = cljs.core.first(seq49157);
var seq49157__$1 = cljs.core.next(seq49157);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49158,seq49157__$1);
}));


camel_snake_kebab.core.__GT_camelCaseString = (function camel_snake_kebab$core$__GT_camelCaseString(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49245 = arguments.length;
var i__5898__auto___49246 = (0);
while(true){
if((i__5898__auto___49246 < len__5897__auto___49245)){
args__5903__auto__.push((arguments[i__5898__auto___49246]));

var G__49247 = (i__5898__auto___49246 + (1));
i__5898__auto___49246 = G__49247;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_camelCaseString.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_camelCaseString.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.capitalize,"",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_camelCaseString.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_camelCaseString.cljs$lang$applyTo = (function (seq49159){
var G__49160 = cljs.core.first(seq49159);
var seq49159__$1 = cljs.core.next(seq49159);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49160,seq49159__$1);
}));


camel_snake_kebab.core.__GT_camelCaseSymbol = (function camel_snake_kebab$core$__GT_camelCaseSymbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49248 = arguments.length;
var i__5898__auto___49249 = (0);
while(true){
if((i__5898__auto___49249 < len__5897__auto___49248)){
args__5903__auto__.push((arguments[i__5898__auto___49249]));

var G__49254 = (i__5898__auto___49249 + (1));
i__5898__auto___49249 = G__49254;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_camelCaseSymbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_camelCaseSymbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.capitalize,"",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_camelCaseSymbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_camelCaseSymbol.cljs$lang$applyTo = (function (seq49161){
var G__49162 = cljs.core.first(seq49161);
var seq49161__$1 = cljs.core.next(seq49161);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49162,seq49161__$1);
}));


camel_snake_kebab.core.__GT_camelCaseKeyword = (function camel_snake_kebab$core$__GT_camelCaseKeyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49255 = arguments.length;
var i__5898__auto___49256 = (0);
while(true){
if((i__5898__auto___49256 < len__5897__auto___49255)){
args__5903__auto__.push((arguments[i__5898__auto___49256]));

var G__49257 = (i__5898__auto___49256 + (1));
i__5898__auto___49256 = G__49257;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_camelCaseKeyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_camelCaseKeyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.capitalize,"",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_camelCaseKeyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_camelCaseKeyword.cljs$lang$applyTo = (function (seq49163){
var G__49164 = cljs.core.first(seq49163);
var seq49163__$1 = cljs.core.next(seq49163);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49164,seq49163__$1);
}));

camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE = (function camel_snake_kebab$core$__GT_SCREAMING_SNAKE_CASE(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49258 = arguments.length;
var i__5898__auto___49259 = (0);
while(true){
if((i__5898__auto___49259 < len__5897__auto___49258)){
args__5903__auto__.push((arguments[i__5898__auto___49259]));

var G__49260 = (i__5898__auto___49259 + (1));
i__5898__auto___49259 = G__49260;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE.cljs$core$IFn$_invoke$arity$variadic = (function (s__49076__auto__,rest__49077__auto__){
var convert_case__49078__auto__ = (function (p1__49075__49079__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.upper_case,clojure.string.upper_case,"_",p1__49075__49079__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49077__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__49076__auto__,convert_case__49078__auto__);
}));

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE.cljs$lang$applyTo = (function (seq49165){
var G__49166 = cljs.core.first(seq49165);
var seq49165__$1 = cljs.core.next(seq49165);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49166,seq49165__$1);
}));


camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING = (function camel_snake_kebab$core$__GT_SCREAMING_SNAKE_CASE_STRING(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49262 = arguments.length;
var i__5898__auto___49263 = (0);
while(true){
if((i__5898__auto___49263 < len__5897__auto___49262)){
args__5903__auto__.push((arguments[i__5898__auto___49263]));

var G__49264 = (i__5898__auto___49263 + (1));
i__5898__auto___49263 = G__49264;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.upper_case,clojure.string.upper_case,"_",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING.cljs$lang$applyTo = (function (seq49167){
var G__49168 = cljs.core.first(seq49167);
var seq49167__$1 = cljs.core.next(seq49167);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49168,seq49167__$1);
}));


camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL = (function camel_snake_kebab$core$__GT_SCREAMING_SNAKE_CASE_SYMBOL(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49266 = arguments.length;
var i__5898__auto___49267 = (0);
while(true){
if((i__5898__auto___49267 < len__5897__auto___49266)){
args__5903__auto__.push((arguments[i__5898__auto___49267]));

var G__49268 = (i__5898__auto___49267 + (1));
i__5898__auto___49267 = G__49268;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.upper_case,clojure.string.upper_case,"_",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL.cljs$lang$applyTo = (function (seq49169){
var G__49170 = cljs.core.first(seq49169);
var seq49169__$1 = cljs.core.next(seq49169);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49170,seq49169__$1);
}));


camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD = (function camel_snake_kebab$core$__GT_SCREAMING_SNAKE_CASE_KEYWORD(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49270 = arguments.length;
var i__5898__auto___49271 = (0);
while(true){
if((i__5898__auto___49271 < len__5897__auto___49270)){
args__5903__auto__.push((arguments[i__5898__auto___49271]));

var G__49272 = (i__5898__auto___49271 + (1));
i__5898__auto___49271 = G__49272;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.upper_case,clojure.string.upper_case,"_",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD.cljs$lang$applyTo = (function (seq49171){
var G__49172 = cljs.core.first(seq49171);
var seq49171__$1 = cljs.core.next(seq49171);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49172,seq49171__$1);
}));

camel_snake_kebab.core.__GT_snake_case = (function camel_snake_kebab$core$__GT_snake_case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49274 = arguments.length;
var i__5898__auto___49275 = (0);
while(true){
if((i__5898__auto___49275 < len__5897__auto___49274)){
args__5903__auto__.push((arguments[i__5898__auto___49275]));

var G__49276 = (i__5898__auto___49275 + (1));
i__5898__auto___49275 = G__49276;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_snake_case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_snake_case.cljs$core$IFn$_invoke$arity$variadic = (function (s__49076__auto__,rest__49077__auto__){
var convert_case__49078__auto__ = (function (p1__49075__49079__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"_",p1__49075__49079__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49077__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__49076__auto__,convert_case__49078__auto__);
}));

(camel_snake_kebab.core.__GT_snake_case.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_snake_case.cljs$lang$applyTo = (function (seq49173){
var G__49174 = cljs.core.first(seq49173);
var seq49173__$1 = cljs.core.next(seq49173);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49174,seq49173__$1);
}));


camel_snake_kebab.core.__GT_snake_case_string = (function camel_snake_kebab$core$__GT_snake_case_string(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49277 = arguments.length;
var i__5898__auto___49278 = (0);
while(true){
if((i__5898__auto___49278 < len__5897__auto___49277)){
args__5903__auto__.push((arguments[i__5898__auto___49278]));

var G__49279 = (i__5898__auto___49278 + (1));
i__5898__auto___49278 = G__49279;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_snake_case_string.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_snake_case_string.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"_",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_snake_case_string.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_snake_case_string.cljs$lang$applyTo = (function (seq49175){
var G__49176 = cljs.core.first(seq49175);
var seq49175__$1 = cljs.core.next(seq49175);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49176,seq49175__$1);
}));


camel_snake_kebab.core.__GT_snake_case_symbol = (function camel_snake_kebab$core$__GT_snake_case_symbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49280 = arguments.length;
var i__5898__auto___49281 = (0);
while(true){
if((i__5898__auto___49281 < len__5897__auto___49280)){
args__5903__auto__.push((arguments[i__5898__auto___49281]));

var G__49282 = (i__5898__auto___49281 + (1));
i__5898__auto___49281 = G__49282;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_snake_case_symbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_snake_case_symbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"_",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_snake_case_symbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_snake_case_symbol.cljs$lang$applyTo = (function (seq49181){
var G__49182 = cljs.core.first(seq49181);
var seq49181__$1 = cljs.core.next(seq49181);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49182,seq49181__$1);
}));


camel_snake_kebab.core.__GT_snake_case_keyword = (function camel_snake_kebab$core$__GT_snake_case_keyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49283 = arguments.length;
var i__5898__auto___49284 = (0);
while(true){
if((i__5898__auto___49284 < len__5897__auto___49283)){
args__5903__auto__.push((arguments[i__5898__auto___49284]));

var G__49285 = (i__5898__auto___49284 + (1));
i__5898__auto___49284 = G__49285;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_snake_case_keyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_snake_case_keyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"_",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_snake_case_keyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_snake_case_keyword.cljs$lang$applyTo = (function (seq49183){
var G__49184 = cljs.core.first(seq49183);
var seq49183__$1 = cljs.core.next(seq49183);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49184,seq49183__$1);
}));

camel_snake_kebab.core.__GT_kebab_case = (function camel_snake_kebab$core$__GT_kebab_case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49286 = arguments.length;
var i__5898__auto___49287 = (0);
while(true){
if((i__5898__auto___49287 < len__5897__auto___49286)){
args__5903__auto__.push((arguments[i__5898__auto___49287]));

var G__49288 = (i__5898__auto___49287 + (1));
i__5898__auto___49287 = G__49288;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_kebab_case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_kebab_case.cljs$core$IFn$_invoke$arity$variadic = (function (s__49076__auto__,rest__49077__auto__){
var convert_case__49078__auto__ = (function (p1__49075__49079__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"-",p1__49075__49079__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49077__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__49076__auto__,convert_case__49078__auto__);
}));

(camel_snake_kebab.core.__GT_kebab_case.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_kebab_case.cljs$lang$applyTo = (function (seq49185){
var G__49186 = cljs.core.first(seq49185);
var seq49185__$1 = cljs.core.next(seq49185);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49186,seq49185__$1);
}));


camel_snake_kebab.core.__GT_kebab_case_string = (function camel_snake_kebab$core$__GT_kebab_case_string(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49289 = arguments.length;
var i__5898__auto___49290 = (0);
while(true){
if((i__5898__auto___49290 < len__5897__auto___49289)){
args__5903__auto__.push((arguments[i__5898__auto___49290]));

var G__49291 = (i__5898__auto___49290 + (1));
i__5898__auto___49290 = G__49291;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_kebab_case_string.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_kebab_case_string.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"-",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_kebab_case_string.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_kebab_case_string.cljs$lang$applyTo = (function (seq49187){
var G__49188 = cljs.core.first(seq49187);
var seq49187__$1 = cljs.core.next(seq49187);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49188,seq49187__$1);
}));


camel_snake_kebab.core.__GT_kebab_case_symbol = (function camel_snake_kebab$core$__GT_kebab_case_symbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49292 = arguments.length;
var i__5898__auto___49293 = (0);
while(true){
if((i__5898__auto___49293 < len__5897__auto___49292)){
args__5903__auto__.push((arguments[i__5898__auto___49293]));

var G__49295 = (i__5898__auto___49293 + (1));
i__5898__auto___49293 = G__49295;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_kebab_case_symbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_kebab_case_symbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"-",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_kebab_case_symbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_kebab_case_symbol.cljs$lang$applyTo = (function (seq49191){
var G__49192 = cljs.core.first(seq49191);
var seq49191__$1 = cljs.core.next(seq49191);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49192,seq49191__$1);
}));


camel_snake_kebab.core.__GT_kebab_case_keyword = (function camel_snake_kebab$core$__GT_kebab_case_keyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49296 = arguments.length;
var i__5898__auto___49297 = (0);
while(true){
if((i__5898__auto___49297 < len__5897__auto___49296)){
args__5903__auto__.push((arguments[i__5898__auto___49297]));

var G__49298 = (i__5898__auto___49297 + (1));
i__5898__auto___49297 = G__49298;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_kebab_case_keyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_kebab_case_keyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"-",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_kebab_case_keyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_kebab_case_keyword.cljs$lang$applyTo = (function (seq49193){
var G__49194 = cljs.core.first(seq49193);
var seq49193__$1 = cljs.core.next(seq49193);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49194,seq49193__$1);
}));

camel_snake_kebab.core.__GT_HTTP_Header_Case = (function camel_snake_kebab$core$__GT_HTTP_Header_Case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49302 = arguments.length;
var i__5898__auto___49303 = (0);
while(true){
if((i__5898__auto___49303 < len__5897__auto___49302)){
args__5903__auto__.push((arguments[i__5898__auto___49303]));

var G__49304 = (i__5898__auto___49303 + (1));
i__5898__auto___49303 = G__49304;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_HTTP_Header_Case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_HTTP_Header_Case.cljs$core$IFn$_invoke$arity$variadic = (function (s__49076__auto__,rest__49077__auto__){
var convert_case__49078__auto__ = (function (p1__49075__49079__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,camel_snake_kebab.internals.misc.capitalize_http_header,camel_snake_kebab.internals.misc.capitalize_http_header,"-",p1__49075__49079__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49077__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__49076__auto__,convert_case__49078__auto__);
}));

(camel_snake_kebab.core.__GT_HTTP_Header_Case.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_HTTP_Header_Case.cljs$lang$applyTo = (function (seq49195){
var G__49196 = cljs.core.first(seq49195);
var seq49195__$1 = cljs.core.next(seq49195);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49196,seq49195__$1);
}));


camel_snake_kebab.core.__GT_HTTP_Header_Case_String = (function camel_snake_kebab$core$__GT_HTTP_Header_Case_String(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49306 = arguments.length;
var i__5898__auto___49307 = (0);
while(true){
if((i__5898__auto___49307 < len__5897__auto___49306)){
args__5903__auto__.push((arguments[i__5898__auto___49307]));

var G__49308 = (i__5898__auto___49307 + (1));
i__5898__auto___49307 = G__49308;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_HTTP_Header_Case_String.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_HTTP_Header_Case_String.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,camel_snake_kebab.internals.misc.capitalize_http_header,camel_snake_kebab.internals.misc.capitalize_http_header,"-",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_HTTP_Header_Case_String.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_HTTP_Header_Case_String.cljs$lang$applyTo = (function (seq49197){
var G__49198 = cljs.core.first(seq49197);
var seq49197__$1 = cljs.core.next(seq49197);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49198,seq49197__$1);
}));


camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol = (function camel_snake_kebab$core$__GT_HTTP_Header_Case_Symbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49310 = arguments.length;
var i__5898__auto___49311 = (0);
while(true){
if((i__5898__auto___49311 < len__5897__auto___49310)){
args__5903__auto__.push((arguments[i__5898__auto___49311]));

var G__49312 = (i__5898__auto___49311 + (1));
i__5898__auto___49311 = G__49312;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,camel_snake_kebab.internals.misc.capitalize_http_header,camel_snake_kebab.internals.misc.capitalize_http_header,"-",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol.cljs$lang$applyTo = (function (seq49199){
var G__49200 = cljs.core.first(seq49199);
var seq49199__$1 = cljs.core.next(seq49199);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49200,seq49199__$1);
}));


camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword = (function camel_snake_kebab$core$__GT_HTTP_Header_Case_Keyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49313 = arguments.length;
var i__5898__auto___49314 = (0);
while(true){
if((i__5898__auto___49314 < len__5897__auto___49313)){
args__5903__auto__.push((arguments[i__5898__auto___49314]));

var G__49315 = (i__5898__auto___49314 + (1));
i__5898__auto___49314 = G__49315;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__49081__auto__,rest__49082__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,camel_snake_kebab.internals.misc.capitalize_http_header,camel_snake_kebab.internals.misc.capitalize_http_header,"-",cljs.core.name(s__49081__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49082__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword.cljs$lang$applyTo = (function (seq49201){
var G__49202 = cljs.core.first(seq49201);
var seq49201__$1 = cljs.core.next(seq49201);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49202,seq49201__$1);
}));


//# sourceMappingURL=camel_snake_kebab.core.js.map
