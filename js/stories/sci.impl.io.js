var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./sci.ctx_store.js");
require("./sci.impl.copy_vars.js");
require("./sci.impl.records.js");
require("./sci.impl.utils.js");
require("./sci.impl.vars.js");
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

$CLJS.SHADOW_ENV.setLoaded("sci.impl.io.js");

goog.provide('sci.impl.io');
/**
 * create a dynamic var with clojure.core :ns meta
 */
sci.impl.io.core_dynamic_var = (function sci$impl$io$core_dynamic_var(var_args){
var G__45529 = arguments.length;
switch (G__45529) {
case 1:
return sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1 = (function (name){
return sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$2(name,null);
}));

(sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$2 = (function (name,init_val){
return sci.impl.utils.dynamic_var.cljs$core$IFn$_invoke$arity$3(name,init_val,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ns","ns",441598760),sci.impl.utils.clojure_core_ns,new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),true], null));
}));

(sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$3 = (function (name,init_val,extra_meta){
return sci.impl.utils.dynamic_var.cljs$core$IFn$_invoke$arity$3(name,init_val,cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(extra_meta,new cljs.core.Keyword(null,"ns","ns",441598760),sci.impl.utils.clojure_core_ns,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),true], 0)));
}));

(sci.impl.io.core_dynamic_var.cljs$lang$maxFixedArity = 3);

sci.impl.io.in$ = (function (){var _STAR_ctx_STAR__orig_val__45530 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__45531 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995),true], null);
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__45531);

try{var G__45532 = sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"*in*","*in*",1130010229,null));
sci.impl.vars.unbind(G__45532);

return G__45532;
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__45530);
}})();
sci.impl.io.out = (function (){var _STAR_ctx_STAR__orig_val__45533 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__45534 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995),true], null);
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__45534);

try{var G__45535 = sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"*out*","*out*",1277591796,null));
sci.impl.vars.unbind(G__45535);

return G__45535;
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__45533);
}})();
sci.impl.io.err = (function (){var _STAR_ctx_STAR__orig_val__45536 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__45537 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995),true], null);
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__45537);

try{var G__45538 = sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"*err*","*err*",2070937226,null));
sci.impl.vars.unbind(G__45538);

return G__45538;
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__45536);
}})();
sci.impl.io.print_fn = (function (){var _STAR_ctx_STAR__orig_val__45539 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__45540 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995),true], null);
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__45540);

try{var G__45541 = sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"*print-fn*","*print-fn*",138509853,null));
sci.impl.vars.unbind(G__45541);

return G__45541;
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__45539);
}})();
sci.impl.io.print_err_fn = (function (){var _STAR_ctx_STAR__orig_val__45542 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__45543 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995),true], null);
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__45543);

try{var G__45544 = sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"*print-err-fn*","*print-err-fn*",1241679298,null));
sci.impl.vars.unbind(G__45544);

return G__45544;
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__45542);
}})();
sci.impl.io.print_meta = sci.lang.__GT_Var(cljs.core._STAR_print_meta_STAR_,new cljs.core.Symbol(null,"*print-meta*","*print-meta*",-919406644,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"doc","doc",1913296891)],[sci.impl.utils.clojure_core_ns,new cljs.core.Symbol(null,"*print-meta*","*print-meta*",-919406644,null),"cljs/core.cljs",3,true,true,134,new cljs.core.Symbol(null,"any","any",-948528346,null),"If set to logical true, when printing an object, its metadata will also\n  be printed in a form that can be read back by the reader.\n\n  Defaults to false."]),false,null,null,sci.impl.utils.clojure_core_ns);
sci.impl.io.print_length = sci.lang.__GT_Var(cljs.core._STAR_print_length_STAR_,new cljs.core.Symbol(null,"*print-length*","*print-length*",-687693654,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"doc","doc",1913296891)],[sci.impl.utils.clojure_core_ns,new cljs.core.Symbol(null,"*print-length*","*print-length*",-687693654,null),"cljs/core.cljs",3,true,true,162,new cljs.core.Symbol(null,"any","any",-948528346,null),"*print-length* controls how many items of each collection the\n  printer will print. If it is bound to logical false, there is no\n  limit. Otherwise, it must be bound to an integer indicating the maximum\n  number of items of each collection to print. If a collection contains\n  more items, the printer will print items up to the limit followed by\n  '...' to represent the remaining items. The root binding is nil\n  indicating no limit."]),false,null,null,sci.impl.utils.clojure_core_ns);
sci.impl.io.print_level = sci.lang.__GT_Var(cljs.core._STAR_print_level_STAR_,new cljs.core.Symbol(null,"*print-level*","*print-level*",-634488505,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"doc","doc",1913296891)],[sci.impl.utils.clojure_core_ns,new cljs.core.Symbol(null,"*print-level*","*print-level*",-634488505,null),"cljs/core.cljs",3,true,true,175,new cljs.core.Symbol(null,"any","any",-948528346,null),"*print-level* controls how many levels deep the printer will\n  print nested objects. If it is bound to logical false, there is no\n  limit. Otherwise, it must be bound to an integer indicating the maximum\n  level to print. Each argument to print is at level 0; if an argument is a\n  collection, its items are at level 1; and so on. If an object is a\n  collection and is at a level greater than or equal to the value bound to\n  *print-level*, the printer prints '#' to represent it. The root binding\n  is nil indicating no limit."]),false,null,null,sci.impl.utils.clojure_core_ns);
sci.impl.io.print_namespace_maps = sci.lang.__GT_Var(true,new cljs.core.Symbol(null,"*print-namespace-maps*","*print-namespace-maps*",-1759108415,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"doc","doc",1913296891)],[sci.impl.utils.clojure_core_ns,new cljs.core.Symbol(null,"*print-namespace-maps*","*print-namespace-maps*",-1759108415,null),"cljs/core.cljs",3,true,true,150,new cljs.core.Symbol(null,"any","any",-948528346,null),"*print-namespace-maps* controls whether the printer will print\n  namespace map literal syntax.\n\n  Defaults to false, but the REPL binds it to true."]),false,null,null,sci.impl.utils.clojure_core_ns);
sci.impl.io.flush_on_newline = sci.lang.__GT_Var(cljs.core._STAR_flush_on_newline_STAR_,new cljs.core.Symbol(null,"*flush-on-newline*","*flush-on-newline*",-737526501,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"doc","doc",1913296891)],[sci.impl.utils.clojure_core_ns,new cljs.core.Symbol(null,"*flush-on-newline*","*flush-on-newline*",-737526501,null),"cljs/core.cljs",3,true,true,111,new cljs.core.Symbol(null,"any","any",-948528346,null),"When set to true, output will be flushed whenever a newline is printed.\n\n  Defaults to true."]),false,null,null,sci.impl.utils.clojure_core_ns);
sci.impl.io.print_readably = sci.lang.__GT_Var(cljs.core._STAR_print_readably_STAR_,new cljs.core.Symbol(null,"*print-readably*","*print-readably*",-761361221,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"doc","doc",1913296891)],[sci.impl.utils.clojure_core_ns,new cljs.core.Symbol(null,"*print-readably*","*print-readably*",-761361221,null),"cljs/core.cljs",3,true,true,126,new cljs.core.Symbol(null,"any","any",-948528346,null),"When set to logical false, strings and characters will be printed with\n  non-alphanumeric characters converted to the appropriate escape sequences.\n\n  Defaults to true"]),false,null,null,sci.impl.utils.clojure_core_ns);
sci.impl.io.print_dup_var = sci.lang.__GT_Var(cljs.core._STAR_print_dup_STAR_,new cljs.core.Symbol(null,"*print-dup*","*print-dup*",103854877,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"doc","doc",1913296891)],[sci.impl.utils.clojure_core_ns,new cljs.core.Symbol(null,"*print-dup*","*print-dup*",103854877,null),"cljs/core.cljs",3,true,true,142,new cljs.core.Symbol(null,"any","any",-948528346,null),"When set to logical true, objects will be printed in a way that preserves\n  their type when read in later.\n\n  Defaults to false."]),false,null,null,sci.impl.utils.clojure_core_ns);
sci.impl.io.print_newline = sci.lang.__GT_Var(cljs.core._STAR_print_newline_STAR_,new cljs.core.Symbol(null,"*print-newline*","*print-newline*",1478078956,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"doc","doc",1913296891)],[sci.impl.utils.clojure_core_ns,new cljs.core.Symbol(null,"*print-newline*","*print-newline*",1478078956,null),"cljs/core.cljs",3,true,true,118,new cljs.core.Symbol(null,"any","any",-948528346,null),"When set to logical false will drop newlines from printing calls.\n  This is to work around the implicit newlines emitted by standard JavaScript\n  console objects."]),false,null,null,sci.impl.utils.clojure_core_ns);
sci.impl.io.string_print = (function sci$impl$io$string_print(x){
var _STAR_print_fn_STAR__orig_val__45558 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_fn_STAR__temp_val__45559 = cljs.core.deref(sci.impl.io.print_fn);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__45559);

try{return cljs.core.string_print(x);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__45558);
}});
sci.impl.io.pr = (function sci$impl$io$pr(var_args){
var args__5903__auto__ = [];
var len__5897__auto___45800 = arguments.length;
var i__5898__auto___45801 = (0);
while(true){
if((i__5898__auto___45801 < len__5897__auto___45800)){
args__5903__auto__.push((arguments[i__5898__auto___45801]));

var G__45802 = (i__5898__auto___45801 + (1));
i__5898__auto___45801 = G__45802;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.pr.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.pr.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_fn_STAR__orig_val__45573 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_length_STAR__orig_val__45574 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__45575 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__45576 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__45577 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__45578 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__45579 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__45580 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_fn_STAR__temp_val__45581 = cljs.core.deref(sci.impl.io.print_fn);
var _STAR_print_length_STAR__temp_val__45582 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__45583 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__45584 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__45585 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__45586 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__45587 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__45588 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__45581);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__45582);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__45583);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__45584);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__45585);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__45586);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__45587);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__45588);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.pr,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__45580);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__45579);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__45578);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__45577);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__45576);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__45575);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__45574);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__45573);
}}));

(sci.impl.io.pr.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.pr.cljs$lang$applyTo = (function (seq45560){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq45560));
}));

sci.impl.io.flush = (function sci$impl$io$flush(){
return null;
});
sci.impl.io.newline = (function sci$impl$io$newline(){
var _STAR_print_fn_STAR__orig_val__45611 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_fn_STAR__temp_val__45612 = cljs.core.deref(sci.impl.io.print_fn);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__45612);

try{return cljs.core.newline.cljs$core$IFn$_invoke$arity$0();
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__45611);
}});
/**
 * pr to a string, returning it
 */
sci.impl.io.pr_str = (function sci$impl$io$pr_str(var_args){
var args__5903__auto__ = [];
var len__5897__auto___45803 = arguments.length;
var i__5898__auto___45804 = (0);
while(true){
if((i__5898__auto___45804 < len__5897__auto___45803)){
args__5903__auto__.push((arguments[i__5898__auto___45804]));

var G__45806 = (i__5898__auto___45804 + (1));
i__5898__auto___45804 = G__45806;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.pr_str.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.pr_str.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_length_STAR__orig_val__45639 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__45640 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__45641 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__45642 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__45643 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__45644 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__45645 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_length_STAR__temp_val__45646 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__45647 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__45648 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__45649 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__45650 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__45651 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__45652 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__45646);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__45647);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__45648);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__45649);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__45650);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__45651);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__45652);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.pr_str,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__45645);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__45644);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__45643);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__45642);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__45641);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__45640);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__45639);
}}));

(sci.impl.io.pr_str.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.pr_str.cljs$lang$applyTo = (function (seq45634){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq45634));
}));

sci.impl.io.prn = (function sci$impl$io$prn(var_args){
var args__5903__auto__ = [];
var len__5897__auto___45807 = arguments.length;
var i__5898__auto___45808 = (0);
while(true){
if((i__5898__auto___45808 < len__5897__auto___45807)){
args__5903__auto__.push((arguments[i__5898__auto___45808]));

var G__45809 = (i__5898__auto___45808 + (1));
i__5898__auto___45808 = G__45809;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.prn.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.prn.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_fn_STAR__orig_val__45665 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_length_STAR__orig_val__45666 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__45667 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__45668 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__45669 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__45670 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__45671 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__45672 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_fn_STAR__temp_val__45673 = cljs.core.deref(sci.impl.io.print_fn);
var _STAR_print_length_STAR__temp_val__45674 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__45675 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__45676 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__45677 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__45678 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__45679 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__45680 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__45673);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__45674);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__45675);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__45676);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__45677);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__45678);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__45679);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__45680);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.prn,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__45672);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__45671);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__45670);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__45669);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__45668);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__45667);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__45666);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__45665);
}}));

(sci.impl.io.prn.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.prn.cljs$lang$applyTo = (function (seq45653){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq45653));
}));

/**
 * prn to a string, returning it
 */
sci.impl.io.prn_str = (function sci$impl$io$prn_str(var_args){
var args__5903__auto__ = [];
var len__5897__auto___45810 = arguments.length;
var i__5898__auto___45812 = (0);
while(true){
if((i__5898__auto___45812 < len__5897__auto___45810)){
args__5903__auto__.push((arguments[i__5898__auto___45812]));

var G__45813 = (i__5898__auto___45812 + (1));
i__5898__auto___45812 = G__45813;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.prn_str.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.prn_str.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_length_STAR__orig_val__45685 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__45686 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__45687 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__45688 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__45689 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__45690 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__45691 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_length_STAR__temp_val__45692 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__45693 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__45694 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__45695 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__45696 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__45697 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__45698 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__45692);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__45693);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__45694);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__45695);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__45696);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__45697);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__45698);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.prn_str,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__45691);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__45690);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__45689);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__45688);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__45687);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__45686);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__45685);
}}));

(sci.impl.io.prn_str.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.prn_str.cljs$lang$applyTo = (function (seq45684){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq45684));
}));

sci.impl.io.print = (function sci$impl$io$print(var_args){
var args__5903__auto__ = [];
var len__5897__auto___45815 = arguments.length;
var i__5898__auto___45816 = (0);
while(true){
if((i__5898__auto___45816 < len__5897__auto___45815)){
args__5903__auto__.push((arguments[i__5898__auto___45816]));

var G__45817 = (i__5898__auto___45816 + (1));
i__5898__auto___45816 = G__45817;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.print.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.print.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_fn_STAR__orig_val__45701 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_length_STAR__orig_val__45702 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__45703 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__45704 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__45705 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__45706 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__45707 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_fn_STAR__temp_val__45708 = cljs.core.deref(sci.impl.io.print_fn);
var _STAR_print_length_STAR__temp_val__45709 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__45710 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_namespace_maps_STAR__temp_val__45711 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__45712 = null;
var _STAR_print_newline_STAR__temp_val__45713 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__45714 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__45708);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__45709);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__45710);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__45711);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__45712);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__45713);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__45714);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.print,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__45707);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__45706);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__45705);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__45704);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__45703);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__45702);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__45701);
}}));

(sci.impl.io.print.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.print.cljs$lang$applyTo = (function (seq45700){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq45700));
}));

/**
 * print to a string, returning it
 */
sci.impl.io.print_str = (function sci$impl$io$print_str(var_args){
var args__5903__auto__ = [];
var len__5897__auto___45819 = arguments.length;
var i__5898__auto___45820 = (0);
while(true){
if((i__5898__auto___45820 < len__5897__auto___45819)){
args__5903__auto__.push((arguments[i__5898__auto___45820]));

var G__45821 = (i__5898__auto___45820 + (1));
i__5898__auto___45820 = G__45821;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.print_str.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.print_str.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_length_STAR__orig_val__45724 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__45725 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__45726 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__45727 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__45728 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__45729 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__45730 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_length_STAR__temp_val__45731 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__45732 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__45733 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__45734 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__45735 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__45736 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__45737 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__45731);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__45732);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__45733);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__45734);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__45735);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__45736);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__45737);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.print_str,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__45730);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__45729);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__45728);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__45727);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__45726);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__45725);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__45724);
}}));

(sci.impl.io.print_str.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.print_str.cljs$lang$applyTo = (function (seq45720){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq45720));
}));

sci.impl.io.println = (function sci$impl$io$println(var_args){
var args__5903__auto__ = [];
var len__5897__auto___45822 = arguments.length;
var i__5898__auto___45823 = (0);
while(true){
if((i__5898__auto___45823 < len__5897__auto___45822)){
args__5903__auto__.push((arguments[i__5898__auto___45823]));

var G__45824 = (i__5898__auto___45823 + (1));
i__5898__auto___45823 = G__45824;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.println.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.println.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_fn_STAR__orig_val__45741 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_length_STAR__orig_val__45742 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__45743 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__45744 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__45745 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__45746 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__45747 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__45748 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_fn_STAR__temp_val__45749 = cljs.core.deref(sci.impl.io.print_fn);
var _STAR_print_length_STAR__temp_val__45750 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__45751 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__45752 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__45753 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__45754 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__45755 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__45756 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__45749);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__45750);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__45751);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__45752);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__45753);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__45754);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__45755);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__45756);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.println,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__45748);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__45747);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__45746);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__45745);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__45744);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__45743);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__45742);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__45741);
}}));

(sci.impl.io.println.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.println.cljs$lang$applyTo = (function (seq45740){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq45740));
}));

/**
 * println to a string, returning it
 */
sci.impl.io.println_str = (function sci$impl$io$println_str(var_args){
var args__5903__auto__ = [];
var len__5897__auto___45825 = arguments.length;
var i__5898__auto___45826 = (0);
while(true){
if((i__5898__auto___45826 < len__5897__auto___45825)){
args__5903__auto__.push((arguments[i__5898__auto___45826]));

var G__45827 = (i__5898__auto___45826 + (1));
i__5898__auto___45826 = G__45827;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.println_str.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.println_str.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_length_STAR__orig_val__45760 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__45761 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__45762 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__45763 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__45764 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__45765 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__45766 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_length_STAR__temp_val__45767 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__45768 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__45769 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__45770 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__45771 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__45772 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__45773 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__45767);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__45768);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__45769);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__45770);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__45771);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__45772);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__45773);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.println_str,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__45766);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__45765);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__45764);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__45763);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__45762);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__45761);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__45760);
}}));

(sci.impl.io.println_str.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.println_str.cljs$lang$applyTo = (function (seq45759){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq45759));
}));

sci.impl.io.with_out_str = (function sci$impl$io$with_out_str(var_args){
var args__5903__auto__ = [];
var len__5897__auto___45830 = arguments.length;
var i__5898__auto___45831 = (0);
while(true){
if((i__5898__auto___45831 < len__5897__auto___45830)){
args__5903__auto__.push((arguments[i__5898__auto___45831]));

var G__45832 = (i__5898__auto___45831 + (1));
i__5898__auto___45831 = G__45832;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return sci.impl.io.with_out_str.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(sci.impl.io.with_out_str.cljs$core$IFn$_invoke$arity$variadic = (function (_,___$1,body){
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","let","cljs.core/let",-308701135,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"s__45775__auto__","s__45775__auto__",1563777340,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"new","new",-444906321,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"goog.string.StringBuffer","goog.string.StringBuffer",-1220229842,null),null,(1),null))))),null,(1),null)))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","binding","cljs.core/binding",2050379843,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","*print-newline*","cljs.core/*print-newline*",6231625,null),null,(1),null)),(new cljs.core.List(null,true,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,new cljs.core.Symbol("cljs.core","*print-fn*","cljs.core/*print-fn*",1342365176,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$1((new cljs.core.List(null,new cljs.core.Symbol(null,"x__45776__auto__","x__45776__auto__",-1532555428,null),null,(1),null)))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,".",".",1975675962,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"s__45775__auto__","s__45775__auto__",1563777340,null),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,sci.impl.utils.allowed_append,null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"x__45776__auto__","x__45776__auto__",-1532555428,null),null,(1),null))], 0)))),null,(1),null))], 0)))),null,(1),null))], 0))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([body,(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","str","cljs.core/str",-1971828991,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"s__45775__auto__","s__45775__auto__",1563777340,null),null,(1),null))))),null,(1),null))], 0)))),null,(1),null))], 0))));
}));

(sci.impl.io.with_out_str.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(sci.impl.io.with_out_str.cljs$lang$applyTo = (function (seq45778){
var G__45779 = cljs.core.first(seq45778);
var seq45778__$1 = cljs.core.next(seq45778);
var G__45780 = cljs.core.first(seq45778__$1);
var seq45778__$2 = cljs.core.next(seq45778__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__45779,G__45780,seq45778__$2);
}));


//# sourceMappingURL=sci.impl.io.js.map
