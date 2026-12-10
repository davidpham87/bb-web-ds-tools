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
var len__5897__auto___49247 = arguments.length;
var i__5898__auto___49248 = (0);
while(true){
if((i__5898__auto___49248 < len__5897__auto___49247)){
args__5903__auto__.push((arguments[i__5898__auto___49248]));

var G__49249 = (i__5898__auto___49248 + (1));
i__5898__auto___49248 = G__49249;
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
(camel_snake_kebab.core.convert_case.cljs$lang$applyTo = (function (seq49143){
var G__49144 = cljs.core.first(seq49143);
var seq49143__$1 = cljs.core.next(seq49143);
var G__49145 = cljs.core.first(seq49143__$1);
var seq49143__$2 = cljs.core.next(seq49143__$1);
var G__49146 = cljs.core.first(seq49143__$2);
var seq49143__$3 = cljs.core.next(seq49143__$2);
var G__49147 = cljs.core.first(seq49143__$3);
var seq49143__$4 = cljs.core.next(seq49143__$3);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49144,G__49145,G__49146,G__49147,seq49143__$4);
}));

camel_snake_kebab.core.__GT_PascalCase = (function camel_snake_kebab$core$__GT_PascalCase(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49250 = arguments.length;
var i__5898__auto___49251 = (0);
while(true){
if((i__5898__auto___49251 < len__5897__auto___49250)){
args__5903__auto__.push((arguments[i__5898__auto___49251]));

var G__49252 = (i__5898__auto___49251 + (1));
i__5898__auto___49251 = G__49252;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_PascalCase.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_PascalCase.cljs$core$IFn$_invoke$arity$variadic = (function (s__49108__auto__,rest__49109__auto__){
var convert_case__49110__auto__ = (function (p1__49107__49111__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"",p1__49107__49111__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49109__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__49108__auto__,convert_case__49110__auto__);
}));

(camel_snake_kebab.core.__GT_PascalCase.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_PascalCase.cljs$lang$applyTo = (function (seq49151){
var G__49152 = cljs.core.first(seq49151);
var seq49151__$1 = cljs.core.next(seq49151);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49152,seq49151__$1);
}));


camel_snake_kebab.core.__GT_PascalCaseString = (function camel_snake_kebab$core$__GT_PascalCaseString(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49255 = arguments.length;
var i__5898__auto___49256 = (0);
while(true){
if((i__5898__auto___49256 < len__5897__auto___49255)){
args__5903__auto__.push((arguments[i__5898__auto___49256]));

var G__49258 = (i__5898__auto___49256 + (1));
i__5898__auto___49256 = G__49258;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_PascalCaseString.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_PascalCaseString.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_PascalCaseString.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_PascalCaseString.cljs$lang$applyTo = (function (seq49155){
var G__49156 = cljs.core.first(seq49155);
var seq49155__$1 = cljs.core.next(seq49155);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49156,seq49155__$1);
}));


camel_snake_kebab.core.__GT_PascalCaseSymbol = (function camel_snake_kebab$core$__GT_PascalCaseSymbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49259 = arguments.length;
var i__5898__auto___49260 = (0);
while(true){
if((i__5898__auto___49260 < len__5897__auto___49259)){
args__5903__auto__.push((arguments[i__5898__auto___49260]));

var G__49261 = (i__5898__auto___49260 + (1));
i__5898__auto___49260 = G__49261;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_PascalCaseSymbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_PascalCaseSymbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_PascalCaseSymbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_PascalCaseSymbol.cljs$lang$applyTo = (function (seq49162){
var G__49163 = cljs.core.first(seq49162);
var seq49162__$1 = cljs.core.next(seq49162);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49163,seq49162__$1);
}));


camel_snake_kebab.core.__GT_PascalCaseKeyword = (function camel_snake_kebab$core$__GT_PascalCaseKeyword(var_args){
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
return camel_snake_kebab.core.__GT_PascalCaseKeyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_PascalCaseKeyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_PascalCaseKeyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_PascalCaseKeyword.cljs$lang$applyTo = (function (seq49166){
var G__49167 = cljs.core.first(seq49166);
var seq49166__$1 = cljs.core.next(seq49166);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49167,seq49166__$1);
}));

camel_snake_kebab.core.__GT_Camel_Snake_Case = (function camel_snake_kebab$core$__GT_Camel_Snake_Case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49265 = arguments.length;
var i__5898__auto___49266 = (0);
while(true){
if((i__5898__auto___49266 < len__5897__auto___49265)){
args__5903__auto__.push((arguments[i__5898__auto___49266]));

var G__49267 = (i__5898__auto___49266 + (1));
i__5898__auto___49266 = G__49267;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_Camel_Snake_Case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_Camel_Snake_Case.cljs$core$IFn$_invoke$arity$variadic = (function (s__49108__auto__,rest__49109__auto__){
var convert_case__49110__auto__ = (function (p1__49107__49111__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"_",p1__49107__49111__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49109__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__49108__auto__,convert_case__49110__auto__);
}));

(camel_snake_kebab.core.__GT_Camel_Snake_Case.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_Camel_Snake_Case.cljs$lang$applyTo = (function (seq49175){
var G__49176 = cljs.core.first(seq49175);
var seq49175__$1 = cljs.core.next(seq49175);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49176,seq49175__$1);
}));


camel_snake_kebab.core.__GT_Camel_Snake_Case_String = (function camel_snake_kebab$core$__GT_Camel_Snake_Case_String(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49268 = arguments.length;
var i__5898__auto___49269 = (0);
while(true){
if((i__5898__auto___49269 < len__5897__auto___49268)){
args__5903__auto__.push((arguments[i__5898__auto___49269]));

var G__49270 = (i__5898__auto___49269 + (1));
i__5898__auto___49269 = G__49270;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_Camel_Snake_Case_String.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_Camel_Snake_Case_String.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"_",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_Camel_Snake_Case_String.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_Camel_Snake_Case_String.cljs$lang$applyTo = (function (seq49183){
var G__49184 = cljs.core.first(seq49183);
var seq49183__$1 = cljs.core.next(seq49183);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49184,seq49183__$1);
}));


camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol = (function camel_snake_kebab$core$__GT_Camel_Snake_Case_Symbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49271 = arguments.length;
var i__5898__auto___49272 = (0);
while(true){
if((i__5898__auto___49272 < len__5897__auto___49271)){
args__5903__auto__.push((arguments[i__5898__auto___49272]));

var G__49273 = (i__5898__auto___49272 + (1));
i__5898__auto___49272 = G__49273;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"_",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_Camel_Snake_Case_Symbol.cljs$lang$applyTo = (function (seq49185){
var G__49186 = cljs.core.first(seq49185);
var seq49185__$1 = cljs.core.next(seq49185);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49186,seq49185__$1);
}));


camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword = (function camel_snake_kebab$core$__GT_Camel_Snake_Case_Keyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49275 = arguments.length;
var i__5898__auto___49276 = (0);
while(true){
if((i__5898__auto___49276 < len__5897__auto___49275)){
args__5903__auto__.push((arguments[i__5898__auto___49276]));

var G__49277 = (i__5898__auto___49276 + (1));
i__5898__auto___49276 = G__49277;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.capitalize,clojure.string.capitalize,"_",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_Camel_Snake_Case_Keyword.cljs$lang$applyTo = (function (seq49187){
var G__49188 = cljs.core.first(seq49187);
var seq49187__$1 = cljs.core.next(seq49187);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49188,seq49187__$1);
}));

camel_snake_kebab.core.__GT_camelCase = (function camel_snake_kebab$core$__GT_camelCase(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49278 = arguments.length;
var i__5898__auto___49279 = (0);
while(true){
if((i__5898__auto___49279 < len__5897__auto___49278)){
args__5903__auto__.push((arguments[i__5898__auto___49279]));

var G__49280 = (i__5898__auto___49279 + (1));
i__5898__auto___49279 = G__49280;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_camelCase.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_camelCase.cljs$core$IFn$_invoke$arity$variadic = (function (s__49108__auto__,rest__49109__auto__){
var convert_case__49110__auto__ = (function (p1__49107__49111__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.capitalize,"",p1__49107__49111__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49109__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__49108__auto__,convert_case__49110__auto__);
}));

(camel_snake_kebab.core.__GT_camelCase.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_camelCase.cljs$lang$applyTo = (function (seq49189){
var G__49190 = cljs.core.first(seq49189);
var seq49189__$1 = cljs.core.next(seq49189);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49190,seq49189__$1);
}));


camel_snake_kebab.core.__GT_camelCaseString = (function camel_snake_kebab$core$__GT_camelCaseString(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49281 = arguments.length;
var i__5898__auto___49282 = (0);
while(true){
if((i__5898__auto___49282 < len__5897__auto___49281)){
args__5903__auto__.push((arguments[i__5898__auto___49282]));

var G__49283 = (i__5898__auto___49282 + (1));
i__5898__auto___49282 = G__49283;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_camelCaseString.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_camelCaseString.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.capitalize,"",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_camelCaseString.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_camelCaseString.cljs$lang$applyTo = (function (seq49191){
var G__49192 = cljs.core.first(seq49191);
var seq49191__$1 = cljs.core.next(seq49191);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49192,seq49191__$1);
}));


camel_snake_kebab.core.__GT_camelCaseSymbol = (function camel_snake_kebab$core$__GT_camelCaseSymbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49285 = arguments.length;
var i__5898__auto___49286 = (0);
while(true){
if((i__5898__auto___49286 < len__5897__auto___49285)){
args__5903__auto__.push((arguments[i__5898__auto___49286]));

var G__49287 = (i__5898__auto___49286 + (1));
i__5898__auto___49286 = G__49287;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_camelCaseSymbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_camelCaseSymbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.capitalize,"",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_camelCaseSymbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_camelCaseSymbol.cljs$lang$applyTo = (function (seq49197){
var G__49198 = cljs.core.first(seq49197);
var seq49197__$1 = cljs.core.next(seq49197);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49198,seq49197__$1);
}));


camel_snake_kebab.core.__GT_camelCaseKeyword = (function camel_snake_kebab$core$__GT_camelCaseKeyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49288 = arguments.length;
var i__5898__auto___49289 = (0);
while(true){
if((i__5898__auto___49289 < len__5897__auto___49288)){
args__5903__auto__.push((arguments[i__5898__auto___49289]));

var G__49290 = (i__5898__auto___49289 + (1));
i__5898__auto___49289 = G__49290;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_camelCaseKeyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_camelCaseKeyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.capitalize,"",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_camelCaseKeyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_camelCaseKeyword.cljs$lang$applyTo = (function (seq49199){
var G__49200 = cljs.core.first(seq49199);
var seq49199__$1 = cljs.core.next(seq49199);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49200,seq49199__$1);
}));

camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE = (function camel_snake_kebab$core$__GT_SCREAMING_SNAKE_CASE(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49291 = arguments.length;
var i__5898__auto___49292 = (0);
while(true){
if((i__5898__auto___49292 < len__5897__auto___49291)){
args__5903__auto__.push((arguments[i__5898__auto___49292]));

var G__49293 = (i__5898__auto___49292 + (1));
i__5898__auto___49292 = G__49293;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE.cljs$core$IFn$_invoke$arity$variadic = (function (s__49108__auto__,rest__49109__auto__){
var convert_case__49110__auto__ = (function (p1__49107__49111__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.upper_case,clojure.string.upper_case,"_",p1__49107__49111__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49109__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__49108__auto__,convert_case__49110__auto__);
}));

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE.cljs$lang$applyTo = (function (seq49201){
var G__49202 = cljs.core.first(seq49201);
var seq49201__$1 = cljs.core.next(seq49201);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49202,seq49201__$1);
}));


camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING = (function camel_snake_kebab$core$__GT_SCREAMING_SNAKE_CASE_STRING(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49294 = arguments.length;
var i__5898__auto___49295 = (0);
while(true){
if((i__5898__auto___49295 < len__5897__auto___49294)){
args__5903__auto__.push((arguments[i__5898__auto___49295]));

var G__49296 = (i__5898__auto___49295 + (1));
i__5898__auto___49295 = G__49296;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.upper_case,clojure.string.upper_case,"_",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_STRING.cljs$lang$applyTo = (function (seq49203){
var G__49204 = cljs.core.first(seq49203);
var seq49203__$1 = cljs.core.next(seq49203);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49204,seq49203__$1);
}));


camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL = (function camel_snake_kebab$core$__GT_SCREAMING_SNAKE_CASE_SYMBOL(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49297 = arguments.length;
var i__5898__auto___49298 = (0);
while(true){
if((i__5898__auto___49298 < len__5897__auto___49297)){
args__5903__auto__.push((arguments[i__5898__auto___49298]));

var G__49299 = (i__5898__auto___49298 + (1));
i__5898__auto___49298 = G__49299;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.upper_case,clojure.string.upper_case,"_",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_SYMBOL.cljs$lang$applyTo = (function (seq49205){
var G__49206 = cljs.core.first(seq49205);
var seq49205__$1 = cljs.core.next(seq49205);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49206,seq49205__$1);
}));


camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD = (function camel_snake_kebab$core$__GT_SCREAMING_SNAKE_CASE_KEYWORD(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49301 = arguments.length;
var i__5898__auto___49302 = (0);
while(true){
if((i__5898__auto___49302 < len__5897__auto___49301)){
args__5903__auto__.push((arguments[i__5898__auto___49302]));

var G__49304 = (i__5898__auto___49302 + (1));
i__5898__auto___49302 = G__49304;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.upper_case,clojure.string.upper_case,"_",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_SCREAMING_SNAKE_CASE_KEYWORD.cljs$lang$applyTo = (function (seq49207){
var G__49208 = cljs.core.first(seq49207);
var seq49207__$1 = cljs.core.next(seq49207);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49208,seq49207__$1);
}));

camel_snake_kebab.core.__GT_snake_case = (function camel_snake_kebab$core$__GT_snake_case(var_args){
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
return camel_snake_kebab.core.__GT_snake_case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_snake_case.cljs$core$IFn$_invoke$arity$variadic = (function (s__49108__auto__,rest__49109__auto__){
var convert_case__49110__auto__ = (function (p1__49107__49111__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"_",p1__49107__49111__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49109__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__49108__auto__,convert_case__49110__auto__);
}));

(camel_snake_kebab.core.__GT_snake_case.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_snake_case.cljs$lang$applyTo = (function (seq49209){
var G__49210 = cljs.core.first(seq49209);
var seq49209__$1 = cljs.core.next(seq49209);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49210,seq49209__$1);
}));


camel_snake_kebab.core.__GT_snake_case_string = (function camel_snake_kebab$core$__GT_snake_case_string(var_args){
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
return camel_snake_kebab.core.__GT_snake_case_string.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_snake_case_string.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"_",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_snake_case_string.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_snake_case_string.cljs$lang$applyTo = (function (seq49213){
var G__49214 = cljs.core.first(seq49213);
var seq49213__$1 = cljs.core.next(seq49213);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49214,seq49213__$1);
}));


camel_snake_kebab.core.__GT_snake_case_symbol = (function camel_snake_kebab$core$__GT_snake_case_symbol(var_args){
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
return camel_snake_kebab.core.__GT_snake_case_symbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_snake_case_symbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"_",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_snake_case_symbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_snake_case_symbol.cljs$lang$applyTo = (function (seq49215){
var G__49216 = cljs.core.first(seq49215);
var seq49215__$1 = cljs.core.next(seq49215);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49216,seq49215__$1);
}));


camel_snake_kebab.core.__GT_snake_case_keyword = (function camel_snake_kebab$core$__GT_snake_case_keyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49317 = arguments.length;
var i__5898__auto___49318 = (0);
while(true){
if((i__5898__auto___49318 < len__5897__auto___49317)){
args__5903__auto__.push((arguments[i__5898__auto___49318]));

var G__49319 = (i__5898__auto___49318 + (1));
i__5898__auto___49318 = G__49319;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_snake_case_keyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_snake_case_keyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"_",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_snake_case_keyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_snake_case_keyword.cljs$lang$applyTo = (function (seq49217){
var G__49218 = cljs.core.first(seq49217);
var seq49217__$1 = cljs.core.next(seq49217);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49218,seq49217__$1);
}));

camel_snake_kebab.core.__GT_kebab_case = (function camel_snake_kebab$core$__GT_kebab_case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49322 = arguments.length;
var i__5898__auto___49324 = (0);
while(true){
if((i__5898__auto___49324 < len__5897__auto___49322)){
args__5903__auto__.push((arguments[i__5898__auto___49324]));

var G__49325 = (i__5898__auto___49324 + (1));
i__5898__auto___49324 = G__49325;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_kebab_case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_kebab_case.cljs$core$IFn$_invoke$arity$variadic = (function (s__49108__auto__,rest__49109__auto__){
var convert_case__49110__auto__ = (function (p1__49107__49111__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"-",p1__49107__49111__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49109__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__49108__auto__,convert_case__49110__auto__);
}));

(camel_snake_kebab.core.__GT_kebab_case.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_kebab_case.cljs$lang$applyTo = (function (seq49219){
var G__49220 = cljs.core.first(seq49219);
var seq49219__$1 = cljs.core.next(seq49219);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49220,seq49219__$1);
}));


camel_snake_kebab.core.__GT_kebab_case_string = (function camel_snake_kebab$core$__GT_kebab_case_string(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49326 = arguments.length;
var i__5898__auto___49327 = (0);
while(true){
if((i__5898__auto___49327 < len__5897__auto___49326)){
args__5903__auto__.push((arguments[i__5898__auto___49327]));

var G__49328 = (i__5898__auto___49327 + (1));
i__5898__auto___49327 = G__49328;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_kebab_case_string.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_kebab_case_string.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"-",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_kebab_case_string.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_kebab_case_string.cljs$lang$applyTo = (function (seq49225){
var G__49226 = cljs.core.first(seq49225);
var seq49225__$1 = cljs.core.next(seq49225);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49226,seq49225__$1);
}));


camel_snake_kebab.core.__GT_kebab_case_symbol = (function camel_snake_kebab$core$__GT_kebab_case_symbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49329 = arguments.length;
var i__5898__auto___49330 = (0);
while(true){
if((i__5898__auto___49330 < len__5897__auto___49329)){
args__5903__auto__.push((arguments[i__5898__auto___49330]));

var G__49331 = (i__5898__auto___49330 + (1));
i__5898__auto___49330 = G__49331;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_kebab_case_symbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_kebab_case_symbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"-",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_kebab_case_symbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_kebab_case_symbol.cljs$lang$applyTo = (function (seq49227){
var G__49228 = cljs.core.first(seq49227);
var seq49227__$1 = cljs.core.next(seq49227);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49228,seq49227__$1);
}));


camel_snake_kebab.core.__GT_kebab_case_keyword = (function camel_snake_kebab$core$__GT_kebab_case_keyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49332 = arguments.length;
var i__5898__auto___49333 = (0);
while(true){
if((i__5898__auto___49333 < len__5897__auto___49332)){
args__5903__auto__.push((arguments[i__5898__auto___49333]));

var G__49334 = (i__5898__auto___49333 + (1));
i__5898__auto___49333 = G__49334;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_kebab_case_keyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_kebab_case_keyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,clojure.string.lower_case,clojure.string.lower_case,"-",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_kebab_case_keyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_kebab_case_keyword.cljs$lang$applyTo = (function (seq49229){
var G__49230 = cljs.core.first(seq49229);
var seq49229__$1 = cljs.core.next(seq49229);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49230,seq49229__$1);
}));

camel_snake_kebab.core.__GT_HTTP_Header_Case = (function camel_snake_kebab$core$__GT_HTTP_Header_Case(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49336 = arguments.length;
var i__5898__auto___49337 = (0);
while(true){
if((i__5898__auto___49337 < len__5897__auto___49336)){
args__5903__auto__.push((arguments[i__5898__auto___49337]));

var G__49338 = (i__5898__auto___49337 + (1));
i__5898__auto___49337 = G__49338;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_HTTP_Header_Case.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_HTTP_Header_Case.cljs$core$IFn$_invoke$arity$variadic = (function (s__49108__auto__,rest__49109__auto__){
var convert_case__49110__auto__ = (function (p1__49107__49111__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,camel_snake_kebab.internals.misc.capitalize_http_header,camel_snake_kebab.internals.misc.capitalize_http_header,"-",p1__49107__49111__auto__,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49109__auto__], 0));
});
return camel_snake_kebab.internals.alter_name.alter_name(s__49108__auto__,convert_case__49110__auto__);
}));

(camel_snake_kebab.core.__GT_HTTP_Header_Case.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_HTTP_Header_Case.cljs$lang$applyTo = (function (seq49235){
var G__49236 = cljs.core.first(seq49235);
var seq49235__$1 = cljs.core.next(seq49235);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49236,seq49235__$1);
}));


camel_snake_kebab.core.__GT_HTTP_Header_Case_String = (function camel_snake_kebab$core$__GT_HTTP_Header_Case_String(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49339 = arguments.length;
var i__5898__auto___49340 = (0);
while(true){
if((i__5898__auto___49340 < len__5897__auto___49339)){
args__5903__auto__.push((arguments[i__5898__auto___49340]));

var G__49341 = (i__5898__auto___49340 + (1));
i__5898__auto___49340 = G__49341;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_HTTP_Header_Case_String.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_HTTP_Header_Case_String.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.identity(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,camel_snake_kebab.internals.misc.capitalize_http_header,camel_snake_kebab.internals.misc.capitalize_http_header,"-",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_HTTP_Header_Case_String.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_HTTP_Header_Case_String.cljs$lang$applyTo = (function (seq49237){
var G__49238 = cljs.core.first(seq49237);
var seq49237__$1 = cljs.core.next(seq49237);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49238,seq49237__$1);
}));


camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol = (function camel_snake_kebab$core$__GT_HTTP_Header_Case_Symbol(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49342 = arguments.length;
var i__5898__auto___49343 = (0);
while(true){
if((i__5898__auto___49343 < len__5897__auto___49342)){
args__5903__auto__.push((arguments[i__5898__auto___49343]));

var G__49344 = (i__5898__auto___49343 + (1));
i__5898__auto___49343 = G__49344;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,camel_snake_kebab.internals.misc.capitalize_http_header,camel_snake_kebab.internals.misc.capitalize_http_header,"-",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_HTTP_Header_Case_Symbol.cljs$lang$applyTo = (function (seq49239){
var G__49240 = cljs.core.first(seq49239);
var seq49239__$1 = cljs.core.next(seq49239);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49240,seq49239__$1);
}));


camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword = (function camel_snake_kebab$core$__GT_HTTP_Header_Case_Keyword(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49346 = arguments.length;
var i__5898__auto___49347 = (0);
while(true){
if((i__5898__auto___49347 < len__5897__auto___49346)){
args__5903__auto__.push((arguments[i__5898__auto___49347]));

var G__49349 = (i__5898__auto___49347 + (1));
i__5898__auto___49347 = G__49349;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword.cljs$core$IFn$_invoke$arity$variadic = (function (s__49113__auto__,rest__49114__auto__){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(camel_snake_kebab.internals.misc.convert_case,camel_snake_kebab.internals.misc.capitalize_http_header,camel_snake_kebab.internals.misc.capitalize_http_header,"-",cljs.core.name(s__49113__auto__),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rest__49114__auto__], 0)));
}));

(camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(camel_snake_kebab.core.__GT_HTTP_Header_Case_Keyword.cljs$lang$applyTo = (function (seq49241){
var G__49242 = cljs.core.first(seq49241);
var seq49241__$1 = cljs.core.next(seq49241);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49242,seq49241__$1);
}));


//# sourceMappingURL=camel_snake_kebab.core.js.map
