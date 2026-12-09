var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./sci.impl.deftype.js");
require("./sci.impl.types.js");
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

$CLJS.SHADOW_ENV.setLoaded("sci.impl.reify.js");

goog.provide('sci.impl.reify');
sci.impl.reify.reify = (function sci$impl$reify$reify(var_args){
var args__5903__auto__ = [];
var len__5897__auto___45769 = arguments.length;
var i__5898__auto___45770 = (0);
while(true){
if((i__5898__auto___45770 < len__5897__auto___45769)){
args__5903__auto__.push((arguments[i__5898__auto___45770]));

var G__45771 = (i__5898__auto___45770 + (1));
i__5898__auto___45770 = G__45771;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return sci.impl.reify.reify.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(sci.impl.reify.reify.cljs$core$IFn$_invoke$arity$variadic = (function (form,_,args){
var map__45689 = cljs.core.group_by(cljs.core.symbol_QMARK_,args);
var map__45689__$1 = cljs.core.__destructure_map(map__45689);
var classes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45689__$1,true);
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45689__$1,false);
var methods_by_name = cljs.core.group_by(cljs.core.first,methods$);
var simple_meth = (function (p1__45667_SHARP_){
if(cljs.core.simple_symbol_QMARK_(p1__45667_SHARP_)){
return p1__45667_SHARP_;
} else {
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(p1__45667_SHARP_));
}
});
var arities = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__45691){
var vec__45692 = p__45691;
var meth = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45692,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45692,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [simple_meth(meth),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.count,cljs.core.second)),bodies)], null);
})),methods_by_name);
var methods$__$1 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__45695){
var vec__45696 = p__45695;
var meth = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45696,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45696,(1),null);
return cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,simple_meth(meth),null,(1),null))))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.rest,bodies)))),null,(1),null))))));
}),methods_by_name));
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","reify*","cljs.core/reify*",1256833160,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,cljs.core.meta(form),null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.vec(classes),null,(1),null)),(new cljs.core.List(null,methods$__$1,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,arities,null,(1),null))))),null,(1),null))], 0))));
}));

(sci.impl.reify.reify.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(sci.impl.reify.reify.cljs$lang$applyTo = (function (seq45682){
var G__45683 = cljs.core.first(seq45682);
var seq45682__$1 = cljs.core.next(seq45682);
var G__45684 = cljs.core.first(seq45682__$1);
var seq45682__$2 = cljs.core.next(seq45682__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__45683,G__45684,seq45682__$2);
}));

sci.impl.reify.reify_STAR_ = (function sci$impl$reify$reify_STAR_(_form_meta,classes,methods$,arities){
var obj = sci.impl.types.__GT_Reified(classes,methods$,cljs.core.set(classes));
var seq__45713_45793 = cljs.core.seq(classes);
var chunk__45714_45794 = null;
var count__45715_45795 = (0);
var i__45716_45796 = (0);
while(true){
if((i__45716_45796 < count__45715_45795)){
var c_45803 = chunk__45714_45794.cljs$core$IIndexed$_nth$arity$2(null,i__45716_45796);
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(c_45803);
if(and__5160__auto__){
return new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(c_45803);
} else {
return and__5160__auto__;
}
})())){
sci.impl.deftype._install_native_protocol_on_BANG_(obj,c_45803,cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$1(((function (seq__45713_45793,chunk__45714_45794,count__45715_45795,i__45716_45796,c_45803,obj){
return (function (p__45736){
var vec__45737 = p__45736;
var msym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45737,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45737,(1),null);
var temp__5825__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(methods$,msym);
if(cljs.core.truth_(temp__5825__auto__)){
var f = temp__5825__auto__;
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [msym,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"arities","arities",-1781122917),(function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(arities,msym);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.set(cljs.core.keys(new cljs.core.Keyword(null,"setters","setters",1079616252).cljs$core$IFn$_invoke$arity$1(m)));
}
})(),new cljs.core.Keyword(null,"impl","impl",1677848700),f], null)], null);
} else {
return null;
}
});})(seq__45713_45793,chunk__45714_45794,count__45715_45795,i__45716_45796,c_45803,obj))
),new cljs.core.Keyword(null,"native-methods","native-methods",-280481425).cljs$core$IFn$_invoke$arity$1(c_45803)));
} else {
}


var G__45808 = seq__45713_45793;
var G__45809 = chunk__45714_45794;
var G__45810 = count__45715_45795;
var G__45811 = (i__45716_45796 + (1));
seq__45713_45793 = G__45808;
chunk__45714_45794 = G__45809;
count__45715_45795 = G__45810;
i__45716_45796 = G__45811;
continue;
} else {
var temp__5825__auto___45812 = cljs.core.seq(seq__45713_45793);
if(temp__5825__auto___45812){
var seq__45713_45813__$1 = temp__5825__auto___45812;
if(cljs.core.chunked_seq_QMARK_(seq__45713_45813__$1)){
var c__5694__auto___45814 = cljs.core.chunk_first(seq__45713_45813__$1);
var G__45815 = cljs.core.chunk_rest(seq__45713_45813__$1);
var G__45816 = c__5694__auto___45814;
var G__45817 = cljs.core.count(c__5694__auto___45814);
var G__45818 = (0);
seq__45713_45793 = G__45815;
chunk__45714_45794 = G__45816;
count__45715_45795 = G__45817;
i__45716_45796 = G__45818;
continue;
} else {
var c_45820 = cljs.core.first(seq__45713_45813__$1);
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(c_45820);
if(and__5160__auto__){
return new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(c_45820);
} else {
return and__5160__auto__;
}
})())){
sci.impl.deftype._install_native_protocol_on_BANG_(obj,c_45820,cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$1(((function (seq__45713_45793,chunk__45714_45794,count__45715_45795,i__45716_45796,c_45820,seq__45713_45813__$1,temp__5825__auto___45812,obj){
return (function (p__45760){
var vec__45761 = p__45760;
var msym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45761,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45761,(1),null);
var temp__5825__auto____$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(methods$,msym);
if(cljs.core.truth_(temp__5825__auto____$1)){
var f = temp__5825__auto____$1;
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [msym,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"arities","arities",-1781122917),(function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(arities,msym);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.set(cljs.core.keys(new cljs.core.Keyword(null,"setters","setters",1079616252).cljs$core$IFn$_invoke$arity$1(m)));
}
})(),new cljs.core.Keyword(null,"impl","impl",1677848700),f], null)], null);
} else {
return null;
}
});})(seq__45713_45793,chunk__45714_45794,count__45715_45795,i__45716_45796,c_45820,seq__45713_45813__$1,temp__5825__auto___45812,obj))
),new cljs.core.Keyword(null,"native-methods","native-methods",-280481425).cljs$core$IFn$_invoke$arity$1(c_45820)));
} else {
}


var G__45821 = cljs.core.next(seq__45713_45813__$1);
var G__45822 = null;
var G__45823 = (0);
var G__45824 = (0);
seq__45713_45793 = G__45821;
chunk__45714_45794 = G__45822;
count__45715_45795 = G__45823;
i__45716_45796 = G__45824;
continue;
}
} else {
}
}
break;
}

return obj;
});

//# sourceMappingURL=sci.impl.reify.js.map
