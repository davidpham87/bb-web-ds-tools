import "./cljs_env.js";
import "./cljs.core.js";
import "./goog.string.string.js";
import "./sci.ctx_store.js";
import "./sci.impl.copy_vars.js";
import "./sci.impl.records.js";
import "./sci.impl.utils.js";
import "./sci.impl.vars.js";
goog.provide('sci.impl.io');
/**
 * create a dynamic var with clojure.core :ns meta
 */
sci.impl.io.core_dynamic_var = (function sci$impl$io$core_dynamic_var(var_args){
var G__39369 = arguments.length;
switch (G__39369) {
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

sci.impl.io.in$ = (function (){var _STAR_ctx_STAR__orig_val__39370 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__39371 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995),true], null);
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__39371);

try{var G__39372 = sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"*in*","*in*",1130010229,null));
sci.impl.vars.unbind(G__39372);

return G__39372;
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__39370);
}})();
sci.impl.io.out = (function (){var _STAR_ctx_STAR__orig_val__39373 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__39374 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995),true], null);
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__39374);

try{var G__39376 = sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"*out*","*out*",1277591796,null));
sci.impl.vars.unbind(G__39376);

return G__39376;
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__39373);
}})();
sci.impl.io.err = (function (){var _STAR_ctx_STAR__orig_val__39377 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__39378 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995),true], null);
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__39378);

try{var G__39379 = sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"*err*","*err*",2070937226,null));
sci.impl.vars.unbind(G__39379);

return G__39379;
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__39377);
}})();
sci.impl.io.print_fn = (function (){var _STAR_ctx_STAR__orig_val__39380 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__39381 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995),true], null);
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__39381);

try{var G__39382 = sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"*print-fn*","*print-fn*",138509853,null));
sci.impl.vars.unbind(G__39382);

return G__39382;
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__39380);
}})();
sci.impl.io.print_err_fn = (function (){var _STAR_ctx_STAR__orig_val__39383 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__39384 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995),true], null);
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__39384);

try{var G__39385 = sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"*print-err-fn*","*print-err-fn*",1241679298,null));
sci.impl.vars.unbind(G__39385);

return G__39385;
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__39383);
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
var _STAR_print_fn_STAR__orig_val__39397 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_fn_STAR__temp_val__39398 = cljs.core.deref(sci.impl.io.print_fn);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__39398);

try{return cljs.core.string_print(x);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__39397);
}});
sci.impl.io.pr = (function sci$impl$io$pr(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39608 = arguments.length;
var i__5898__auto___39609 = (0);
while(true){
if((i__5898__auto___39609 < len__5897__auto___39608)){
args__5903__auto__.push((arguments[i__5898__auto___39609]));

var G__39610 = (i__5898__auto___39609 + (1));
i__5898__auto___39609 = G__39610;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.pr.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.pr.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_fn_STAR__orig_val__39403 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_length_STAR__orig_val__39404 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__39405 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__39406 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__39407 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__39408 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__39409 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__39410 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_fn_STAR__temp_val__39411 = cljs.core.deref(sci.impl.io.print_fn);
var _STAR_print_length_STAR__temp_val__39412 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__39413 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__39414 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__39415 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__39416 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__39417 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__39418 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__39411);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__39412);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__39413);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__39414);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__39415);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__39416);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__39417);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__39418);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.pr,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__39410);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__39409);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__39408);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__39407);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__39406);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__39405);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__39404);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__39403);
}}));

(sci.impl.io.pr.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.pr.cljs$lang$applyTo = (function (seq39401){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq39401));
}));

sci.impl.io.flush = (function sci$impl$io$flush(){
return null;
});
sci.impl.io.newline = (function sci$impl$io$newline(){
var _STAR_print_fn_STAR__orig_val__39437 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_fn_STAR__temp_val__39438 = cljs.core.deref(sci.impl.io.print_fn);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__39438);

try{return cljs.core.newline.cljs$core$IFn$_invoke$arity$0();
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__39437);
}});
/**
 * pr to a string, returning it
 */
sci.impl.io.pr_str = (function sci$impl$io$pr_str(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39611 = arguments.length;
var i__5898__auto___39612 = (0);
while(true){
if((i__5898__auto___39612 < len__5897__auto___39611)){
args__5903__auto__.push((arguments[i__5898__auto___39612]));

var G__39613 = (i__5898__auto___39612 + (1));
i__5898__auto___39612 = G__39613;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.pr_str.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.pr_str.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_length_STAR__orig_val__39440 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__39441 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__39442 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__39443 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__39444 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__39445 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__39446 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_length_STAR__temp_val__39447 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__39448 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__39449 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__39450 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__39451 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__39452 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__39453 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__39447);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__39448);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__39449);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__39450);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__39451);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__39452);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__39453);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.pr_str,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__39446);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__39445);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__39444);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__39443);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__39442);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__39441);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__39440);
}}));

(sci.impl.io.pr_str.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.pr_str.cljs$lang$applyTo = (function (seq39439){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq39439));
}));

sci.impl.io.prn = (function sci$impl$io$prn(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39614 = arguments.length;
var i__5898__auto___39615 = (0);
while(true){
if((i__5898__auto___39615 < len__5897__auto___39614)){
args__5903__auto__.push((arguments[i__5898__auto___39615]));

var G__39616 = (i__5898__auto___39615 + (1));
i__5898__auto___39615 = G__39616;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.prn.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.prn.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_fn_STAR__orig_val__39473 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_length_STAR__orig_val__39474 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__39475 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__39476 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__39477 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__39478 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__39479 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__39480 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_fn_STAR__temp_val__39481 = cljs.core.deref(sci.impl.io.print_fn);
var _STAR_print_length_STAR__temp_val__39482 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__39483 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__39484 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__39485 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__39486 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__39487 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__39488 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__39481);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__39482);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__39483);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__39484);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__39485);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__39486);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__39487);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__39488);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.prn,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__39480);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__39479);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__39478);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__39477);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__39476);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__39475);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__39474);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__39473);
}}));

(sci.impl.io.prn.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.prn.cljs$lang$applyTo = (function (seq39470){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq39470));
}));

/**
 * prn to a string, returning it
 */
sci.impl.io.prn_str = (function sci$impl$io$prn_str(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39620 = arguments.length;
var i__5898__auto___39621 = (0);
while(true){
if((i__5898__auto___39621 < len__5897__auto___39620)){
args__5903__auto__.push((arguments[i__5898__auto___39621]));

var G__39622 = (i__5898__auto___39621 + (1));
i__5898__auto___39621 = G__39622;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.prn_str.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.prn_str.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_length_STAR__orig_val__39492 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__39493 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__39494 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__39495 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__39496 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__39497 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__39498 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_length_STAR__temp_val__39499 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__39500 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__39501 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__39502 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__39503 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__39504 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__39505 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__39499);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__39500);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__39501);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__39502);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__39503);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__39504);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__39505);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.prn_str,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__39498);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__39497);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__39496);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__39495);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__39494);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__39493);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__39492);
}}));

(sci.impl.io.prn_str.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.prn_str.cljs$lang$applyTo = (function (seq39490){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq39490));
}));

sci.impl.io.print = (function sci$impl$io$print(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39624 = arguments.length;
var i__5898__auto___39625 = (0);
while(true){
if((i__5898__auto___39625 < len__5897__auto___39624)){
args__5903__auto__.push((arguments[i__5898__auto___39625]));

var G__39626 = (i__5898__auto___39625 + (1));
i__5898__auto___39625 = G__39626;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.print.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.print.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_fn_STAR__orig_val__39516 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_length_STAR__orig_val__39517 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__39518 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__39519 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__39520 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__39521 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__39522 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_fn_STAR__temp_val__39523 = cljs.core.deref(sci.impl.io.print_fn);
var _STAR_print_length_STAR__temp_val__39524 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__39525 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_namespace_maps_STAR__temp_val__39526 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__39527 = null;
var _STAR_print_newline_STAR__temp_val__39528 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__39529 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__39523);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__39524);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__39525);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__39526);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__39527);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__39528);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__39529);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.print,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__39522);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__39521);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__39520);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__39519);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__39518);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__39517);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__39516);
}}));

(sci.impl.io.print.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.print.cljs$lang$applyTo = (function (seq39506){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq39506));
}));

/**
 * print to a string, returning it
 */
sci.impl.io.print_str = (function sci$impl$io$print_str(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39635 = arguments.length;
var i__5898__auto___39636 = (0);
while(true){
if((i__5898__auto___39636 < len__5897__auto___39635)){
args__5903__auto__.push((arguments[i__5898__auto___39636]));

var G__39638 = (i__5898__auto___39636 + (1));
i__5898__auto___39636 = G__39638;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.print_str.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.print_str.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_length_STAR__orig_val__39532 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__39533 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__39534 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__39535 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__39536 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__39537 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__39538 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_length_STAR__temp_val__39539 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__39540 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__39541 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__39542 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__39543 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__39544 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__39545 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__39539);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__39540);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__39541);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__39542);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__39543);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__39544);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__39545);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.print_str,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__39538);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__39537);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__39536);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__39535);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__39534);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__39533);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__39532);
}}));

(sci.impl.io.print_str.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.print_str.cljs$lang$applyTo = (function (seq39531){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq39531));
}));

sci.impl.io.println = (function sci$impl$io$println(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39639 = arguments.length;
var i__5898__auto___39640 = (0);
while(true){
if((i__5898__auto___39640 < len__5897__auto___39639)){
args__5903__auto__.push((arguments[i__5898__auto___39640]));

var G__39644 = (i__5898__auto___39640 + (1));
i__5898__auto___39640 = G__39644;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.println.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.println.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_fn_STAR__orig_val__39548 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_length_STAR__orig_val__39549 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__39550 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__39551 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__39552 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__39553 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__39554 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__39555 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_fn_STAR__temp_val__39556 = cljs.core.deref(sci.impl.io.print_fn);
var _STAR_print_length_STAR__temp_val__39557 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__39558 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__39559 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__39560 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__39561 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__39562 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__39563 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__39556);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__39557);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__39558);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__39559);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__39560);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__39561);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__39562);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__39563);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.println,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__39555);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__39554);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__39553);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__39552);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__39551);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__39550);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__39549);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__39548);
}}));

(sci.impl.io.println.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.println.cljs$lang$applyTo = (function (seq39547){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq39547));
}));

/**
 * println to a string, returning it
 */
sci.impl.io.println_str = (function sci$impl$io$println_str(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39645 = arguments.length;
var i__5898__auto___39646 = (0);
while(true){
if((i__5898__auto___39646 < len__5897__auto___39645)){
args__5903__auto__.push((arguments[i__5898__auto___39646]));

var G__39647 = (i__5898__auto___39646 + (1));
i__5898__auto___39646 = G__39647;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.println_str.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.println_str.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_length_STAR__orig_val__39570 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__39571 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__39572 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__39573 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__39574 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__39575 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__39576 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_length_STAR__temp_val__39577 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__39578 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__39579 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__39580 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__39581 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__39582 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__39583 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__39577);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__39578);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__39579);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__39580);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__39581);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__39582);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__39583);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.println_str,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__39576);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__39575);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__39574);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__39573);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__39572);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__39571);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__39570);
}}));

(sci.impl.io.println_str.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.println_str.cljs$lang$applyTo = (function (seq39565){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq39565));
}));

sci.impl.io.with_out_str = (function sci$impl$io$with_out_str(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39653 = arguments.length;
var i__5898__auto___39654 = (0);
while(true){
if((i__5898__auto___39654 < len__5897__auto___39653)){
args__5903__auto__.push((arguments[i__5898__auto___39654]));

var G__39655 = (i__5898__auto___39654 + (1));
i__5898__auto___39654 = G__39655;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return sci.impl.io.with_out_str.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(sci.impl.io.with_out_str.cljs$core$IFn$_invoke$arity$variadic = (function (_,___$1,body){
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","let","cljs.core/let",-308701135,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"s__39596__auto__","s__39596__auto__",-376412452,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"new","new",-444906321,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"goog.string.StringBuffer","goog.string.StringBuffer",-1220229842,null),null,(1),null))))),null,(1),null)))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","binding","cljs.core/binding",2050379843,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","*print-newline*","cljs.core/*print-newline*",6231625,null),null,(1),null)),(new cljs.core.List(null,true,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,new cljs.core.Symbol("cljs.core","*print-fn*","cljs.core/*print-fn*",1342365176,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$1((new cljs.core.List(null,new cljs.core.Symbol(null,"x__39598__auto__","x__39598__auto__",1759865296,null),null,(1),null)))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,".",".",1975675962,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"s__39596__auto__","s__39596__auto__",-376412452,null),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,sci.impl.utils.allowed_append,null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"x__39598__auto__","x__39598__auto__",1759865296,null),null,(1),null))], 0)))),null,(1),null))], 0)))),null,(1),null))], 0))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([body,(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","str","cljs.core/str",-1971828991,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"s__39596__auto__","s__39596__auto__",-376412452,null),null,(1),null))))),null,(1),null))], 0)))),null,(1),null))], 0))));
}));

(sci.impl.io.with_out_str.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(sci.impl.io.with_out_str.cljs$lang$applyTo = (function (seq39599){
var G__39600 = cljs.core.first(seq39599);
var seq39599__$1 = cljs.core.next(seq39599);
var G__39601 = cljs.core.first(seq39599__$1);
var seq39599__$2 = cljs.core.next(seq39599__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__39600,G__39601,seq39599__$2);
}));


//# sourceMappingURL=sci.impl.io.js.map
