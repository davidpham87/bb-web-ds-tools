import "./cljs_env.js";
import "./cljs.core.js";
import "./sci.impl.deftype.js";
import "./sci.impl.types.js";
goog.provide('sci.impl.reify');
sci.impl.reify.reify = (function sci$impl$reify$reify(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39771 = arguments.length;
var i__5898__auto___39772 = (0);
while(true){
if((i__5898__auto___39772 < len__5897__auto___39771)){
args__5903__auto__.push((arguments[i__5898__auto___39772]));

var G__39786 = (i__5898__auto___39772 + (1));
i__5898__auto___39772 = G__39786;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return sci.impl.reify.reify.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(sci.impl.reify.reify.cljs$core$IFn$_invoke$arity$variadic = (function (form,_,args){
var map__39735 = cljs.core.group_by(cljs.core.symbol_QMARK_,args);
var map__39735__$1 = cljs.core.__destructure_map(map__39735);
var classes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39735__$1,true);
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39735__$1,false);
var methods_by_name = cljs.core.group_by(cljs.core.first,methods$);
var simple_meth = (function (p1__39716_SHARP_){
if(cljs.core.simple_symbol_QMARK_(p1__39716_SHARP_)){
return p1__39716_SHARP_;
} else {
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(p1__39716_SHARP_));
}
});
var arities = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__39736){
var vec__39737 = p__39736;
var meth = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39737,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39737,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [simple_meth(meth),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.count,cljs.core.second)),bodies)], null);
})),methods_by_name);
var methods$__$1 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__39740){
var vec__39741 = p__39740;
var meth = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39741,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39741,(1),null);
return cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,simple_meth(meth),null,(1),null))))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.rest,bodies)))),null,(1),null))))));
}),methods_by_name));
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","reify*","cljs.core/reify*",1256833160,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,cljs.core.meta(form),null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.vec(classes),null,(1),null)),(new cljs.core.List(null,methods$__$1,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,arities,null,(1),null))))),null,(1),null))], 0))));
}));

(sci.impl.reify.reify.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(sci.impl.reify.reify.cljs$lang$applyTo = (function (seq39730){
var G__39731 = cljs.core.first(seq39730);
var seq39730__$1 = cljs.core.next(seq39730);
var G__39732 = cljs.core.first(seq39730__$1);
var seq39730__$2 = cljs.core.next(seq39730__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__39731,G__39732,seq39730__$2);
}));

sci.impl.reify.reify_STAR_ = (function sci$impl$reify$reify_STAR_(_form_meta,classes,methods$,arities){
var obj = sci.impl.types.__GT_Reified(classes,methods$,cljs.core.set(classes));
var seq__39750_39798 = cljs.core.seq(classes);
var chunk__39751_39799 = null;
var count__39752_39800 = (0);
var i__39753_39801 = (0);
while(true){
if((i__39753_39801 < count__39752_39800)){
var c_39802 = chunk__39751_39799.cljs$core$IIndexed$_nth$arity$2(null,i__39753_39801);
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(c_39802);
if(and__5160__auto__){
return new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(c_39802);
} else {
return and__5160__auto__;
}
})())){
sci.impl.deftype._install_native_protocol_on_BANG_(obj,c_39802,cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$1(((function (seq__39750_39798,chunk__39751_39799,count__39752_39800,i__39753_39801,c_39802,obj){
return (function (p__39763){
var vec__39764 = p__39763;
var msym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39764,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39764,(1),null);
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
});})(seq__39750_39798,chunk__39751_39799,count__39752_39800,i__39753_39801,c_39802,obj))
),new cljs.core.Keyword(null,"native-methods","native-methods",-280481425).cljs$core$IFn$_invoke$arity$1(c_39802)));
} else {
}


var G__39803 = seq__39750_39798;
var G__39804 = chunk__39751_39799;
var G__39805 = count__39752_39800;
var G__39806 = (i__39753_39801 + (1));
seq__39750_39798 = G__39803;
chunk__39751_39799 = G__39804;
count__39752_39800 = G__39805;
i__39753_39801 = G__39806;
continue;
} else {
var temp__5825__auto___39807 = cljs.core.seq(seq__39750_39798);
if(temp__5825__auto___39807){
var seq__39750_39808__$1 = temp__5825__auto___39807;
if(cljs.core.chunked_seq_QMARK_(seq__39750_39808__$1)){
var c__5694__auto___39809 = cljs.core.chunk_first(seq__39750_39808__$1);
var G__39810 = cljs.core.chunk_rest(seq__39750_39808__$1);
var G__39811 = c__5694__auto___39809;
var G__39812 = cljs.core.count(c__5694__auto___39809);
var G__39813 = (0);
seq__39750_39798 = G__39810;
chunk__39751_39799 = G__39811;
count__39752_39800 = G__39812;
i__39753_39801 = G__39813;
continue;
} else {
var c_39814 = cljs.core.first(seq__39750_39808__$1);
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(c_39814);
if(and__5160__auto__){
return new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(c_39814);
} else {
return and__5160__auto__;
}
})())){
sci.impl.deftype._install_native_protocol_on_BANG_(obj,c_39814,cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$1(((function (seq__39750_39798,chunk__39751_39799,count__39752_39800,i__39753_39801,c_39814,seq__39750_39808__$1,temp__5825__auto___39807,obj){
return (function (p__39767){
var vec__39768 = p__39767;
var msym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39768,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39768,(1),null);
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
});})(seq__39750_39798,chunk__39751_39799,count__39752_39800,i__39753_39801,c_39814,seq__39750_39808__$1,temp__5825__auto___39807,obj))
),new cljs.core.Keyword(null,"native-methods","native-methods",-280481425).cljs$core$IFn$_invoke$arity$1(c_39814)));
} else {
}


var G__39818 = cljs.core.next(seq__39750_39808__$1);
var G__39819 = null;
var G__39820 = (0);
var G__39821 = (0);
seq__39750_39798 = G__39818;
chunk__39751_39799 = G__39819;
count__39752_39800 = G__39820;
i__39753_39801 = G__39821;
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
