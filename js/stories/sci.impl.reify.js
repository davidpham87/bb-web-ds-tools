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
var len__5897__auto___45603 = arguments.length;
var i__5898__auto___45604 = (0);
while(true){
if((i__5898__auto___45604 < len__5897__auto___45603)){
args__5903__auto__.push((arguments[i__5898__auto___45604]));

var G__45605 = (i__5898__auto___45604 + (1));
i__5898__auto___45604 = G__45605;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return sci.impl.reify.reify.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(sci.impl.reify.reify.cljs$core$IFn$_invoke$arity$variadic = (function (form,_,args){
var map__45549 = cljs.core.group_by(cljs.core.symbol_QMARK_,args);
var map__45549__$1 = cljs.core.__destructure_map(map__45549);
var classes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45549__$1,true);
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45549__$1,false);
var methods_by_name = cljs.core.group_by(cljs.core.first,methods$);
var simple_meth = (function (p1__45545_SHARP_){
if(cljs.core.simple_symbol_QMARK_(p1__45545_SHARP_)){
return p1__45545_SHARP_;
} else {
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(p1__45545_SHARP_));
}
});
var arities = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__45550){
var vec__45551 = p__45550;
var meth = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45551,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45551,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [simple_meth(meth),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.count,cljs.core.second)),bodies)], null);
})),methods_by_name);
var methods$__$1 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__45554){
var vec__45555 = p__45554;
var meth = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45555,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45555,(1),null);
return cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,simple_meth(meth),null,(1),null))))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.rest,bodies)))),null,(1),null))))));
}),methods_by_name));
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","reify*","cljs.core/reify*",1256833160,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,cljs.core.meta(form),null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.vec(classes),null,(1),null)),(new cljs.core.List(null,methods$__$1,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,arities,null,(1),null))))),null,(1),null))], 0))));
}));

(sci.impl.reify.reify.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(sci.impl.reify.reify.cljs$lang$applyTo = (function (seq45546){
var G__45547 = cljs.core.first(seq45546);
var seq45546__$1 = cljs.core.next(seq45546);
var G__45548 = cljs.core.first(seq45546__$1);
var seq45546__$2 = cljs.core.next(seq45546__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__45547,G__45548,seq45546__$2);
}));

sci.impl.reify.reify_STAR_ = (function sci$impl$reify$reify_STAR_(_form_meta,classes,methods$,arities){
var obj = sci.impl.types.__GT_Reified(classes,methods$,cljs.core.set(classes));
var seq__45561_45613 = cljs.core.seq(classes);
var chunk__45562_45614 = null;
var count__45563_45615 = (0);
var i__45564_45616 = (0);
while(true){
if((i__45564_45616 < count__45563_45615)){
var c_45617 = chunk__45562_45614.cljs$core$IIndexed$_nth$arity$2(null,i__45564_45616);
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(c_45617);
if(and__5160__auto__){
return new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(c_45617);
} else {
return and__5160__auto__;
}
})())){
sci.impl.deftype._install_native_protocol_on_BANG_(obj,c_45617,cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$1(((function (seq__45561_45613,chunk__45562_45614,count__45563_45615,i__45564_45616,c_45617,obj){
return (function (p__45589){
var vec__45590 = p__45589;
var msym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45590,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45590,(1),null);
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
});})(seq__45561_45613,chunk__45562_45614,count__45563_45615,i__45564_45616,c_45617,obj))
),new cljs.core.Keyword(null,"native-methods","native-methods",-280481425).cljs$core$IFn$_invoke$arity$1(c_45617)));
} else {
}


var G__45618 = seq__45561_45613;
var G__45619 = chunk__45562_45614;
var G__45620 = count__45563_45615;
var G__45621 = (i__45564_45616 + (1));
seq__45561_45613 = G__45618;
chunk__45562_45614 = G__45619;
count__45563_45615 = G__45620;
i__45564_45616 = G__45621;
continue;
} else {
var temp__5825__auto___45622 = cljs.core.seq(seq__45561_45613);
if(temp__5825__auto___45622){
var seq__45561_45623__$1 = temp__5825__auto___45622;
if(cljs.core.chunked_seq_QMARK_(seq__45561_45623__$1)){
var c__5694__auto___45624 = cljs.core.chunk_first(seq__45561_45623__$1);
var G__45625 = cljs.core.chunk_rest(seq__45561_45623__$1);
var G__45626 = c__5694__auto___45624;
var G__45627 = cljs.core.count(c__5694__auto___45624);
var G__45628 = (0);
seq__45561_45613 = G__45625;
chunk__45562_45614 = G__45626;
count__45563_45615 = G__45627;
i__45564_45616 = G__45628;
continue;
} else {
var c_45629 = cljs.core.first(seq__45561_45623__$1);
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(c_45629);
if(and__5160__auto__){
return new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(c_45629);
} else {
return and__5160__auto__;
}
})())){
sci.impl.deftype._install_native_protocol_on_BANG_(obj,c_45629,cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$1(((function (seq__45561_45613,chunk__45562_45614,count__45563_45615,i__45564_45616,c_45629,seq__45561_45623__$1,temp__5825__auto___45622,obj){
return (function (p__45594){
var vec__45595 = p__45594;
var msym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45595,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45595,(1),null);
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
});})(seq__45561_45613,chunk__45562_45614,count__45563_45615,i__45564_45616,c_45629,seq__45561_45623__$1,temp__5825__auto___45622,obj))
),new cljs.core.Keyword(null,"native-methods","native-methods",-280481425).cljs$core$IFn$_invoke$arity$1(c_45629)));
} else {
}


var G__45630 = cljs.core.next(seq__45561_45623__$1);
var G__45631 = null;
var G__45632 = (0);
var G__45633 = (0);
seq__45561_45613 = G__45630;
chunk__45562_45614 = G__45631;
count__45563_45615 = G__45632;
i__45564_45616 = G__45633;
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
