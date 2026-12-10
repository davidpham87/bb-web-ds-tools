import "./cljs_env.js";
import "./cljs.core.js";
import "./sci.impl.deftype.js";
import "./sci.impl.types.js";
goog.provide('sci.impl.reify');
sci.impl.reify.reify = (function sci$impl$reify$reify(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39655 = arguments.length;
var i__5898__auto___39656 = (0);
while(true){
if((i__5898__auto___39656 < len__5897__auto___39655)){
args__5903__auto__.push((arguments[i__5898__auto___39656]));

var G__39657 = (i__5898__auto___39656 + (1));
i__5898__auto___39656 = G__39657;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return sci.impl.reify.reify.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(sci.impl.reify.reify.cljs$core$IFn$_invoke$arity$variadic = (function (form,_,args){
var map__39625 = cljs.core.group_by(cljs.core.symbol_QMARK_,args);
var map__39625__$1 = cljs.core.__destructure_map(map__39625);
var classes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39625__$1,true);
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39625__$1,false);
var methods_by_name = cljs.core.group_by(cljs.core.first,methods$);
var simple_meth = (function (p1__39621_SHARP_){
if(cljs.core.simple_symbol_QMARK_(p1__39621_SHARP_)){
return p1__39621_SHARP_;
} else {
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(p1__39621_SHARP_));
}
});
var arities = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__39626){
var vec__39627 = p__39626;
var meth = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39627,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39627,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [simple_meth(meth),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.count,cljs.core.second)),bodies)], null);
})),methods_by_name);
var methods$__$1 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__39631){
var vec__39632 = p__39631;
var meth = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39632,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39632,(1),null);
return cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,simple_meth(meth),null,(1),null))))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.rest,bodies)))),null,(1),null))))));
}),methods_by_name));
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","reify*","cljs.core/reify*",1256833160,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,cljs.core.meta(form),null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.vec(classes),null,(1),null)),(new cljs.core.List(null,methods$__$1,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,arities,null,(1),null))))),null,(1),null))], 0))));
}));

(sci.impl.reify.reify.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(sci.impl.reify.reify.cljs$lang$applyTo = (function (seq39622){
var G__39623 = cljs.core.first(seq39622);
var seq39622__$1 = cljs.core.next(seq39622);
var G__39624 = cljs.core.first(seq39622__$1);
var seq39622__$2 = cljs.core.next(seq39622__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__39623,G__39624,seq39622__$2);
}));

sci.impl.reify.reify_STAR_ = (function sci$impl$reify$reify_STAR_(_form_meta,classes,methods$,arities){
var obj = sci.impl.types.__GT_Reified(classes,methods$,cljs.core.set(classes));
var seq__39635_39658 = cljs.core.seq(classes);
var chunk__39636_39659 = null;
var count__39637_39660 = (0);
var i__39638_39661 = (0);
while(true){
if((i__39638_39661 < count__39637_39660)){
var c_39662 = chunk__39636_39659.cljs$core$IIndexed$_nth$arity$2(null,i__39638_39661);
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(c_39662);
if(and__5160__auto__){
return new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(c_39662);
} else {
return and__5160__auto__;
}
})())){
sci.impl.deftype._install_native_protocol_on_BANG_(obj,c_39662,cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$1(((function (seq__39635_39658,chunk__39636_39659,count__39637_39660,i__39638_39661,c_39662,obj){
return (function (p__39647){
var vec__39648 = p__39647;
var msym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39648,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39648,(1),null);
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
});})(seq__39635_39658,chunk__39636_39659,count__39637_39660,i__39638_39661,c_39662,obj))
),new cljs.core.Keyword(null,"native-methods","native-methods",-280481425).cljs$core$IFn$_invoke$arity$1(c_39662)));
} else {
}


var G__39663 = seq__39635_39658;
var G__39664 = chunk__39636_39659;
var G__39665 = count__39637_39660;
var G__39666 = (i__39638_39661 + (1));
seq__39635_39658 = G__39663;
chunk__39636_39659 = G__39664;
count__39637_39660 = G__39665;
i__39638_39661 = G__39666;
continue;
} else {
var temp__5825__auto___39668 = cljs.core.seq(seq__39635_39658);
if(temp__5825__auto___39668){
var seq__39635_39669__$1 = temp__5825__auto___39668;
if(cljs.core.chunked_seq_QMARK_(seq__39635_39669__$1)){
var c__5694__auto___39670 = cljs.core.chunk_first(seq__39635_39669__$1);
var G__39671 = cljs.core.chunk_rest(seq__39635_39669__$1);
var G__39672 = c__5694__auto___39670;
var G__39673 = cljs.core.count(c__5694__auto___39670);
var G__39674 = (0);
seq__39635_39658 = G__39671;
chunk__39636_39659 = G__39672;
count__39637_39660 = G__39673;
i__39638_39661 = G__39674;
continue;
} else {
var c_39675 = cljs.core.first(seq__39635_39669__$1);
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(c_39675);
if(and__5160__auto__){
return new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(c_39675);
} else {
return and__5160__auto__;
}
})())){
sci.impl.deftype._install_native_protocol_on_BANG_(obj,c_39675,cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$1(((function (seq__39635_39658,chunk__39636_39659,count__39637_39660,i__39638_39661,c_39675,seq__39635_39669__$1,temp__5825__auto___39668,obj){
return (function (p__39651){
var vec__39652 = p__39651;
var msym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39652,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39652,(1),null);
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
});})(seq__39635_39658,chunk__39636_39659,count__39637_39660,i__39638_39661,c_39675,seq__39635_39669__$1,temp__5825__auto___39668,obj))
),new cljs.core.Keyword(null,"native-methods","native-methods",-280481425).cljs$core$IFn$_invoke$arity$1(c_39675)));
} else {
}


var G__39683 = cljs.core.next(seq__39635_39669__$1);
var G__39684 = null;
var G__39685 = (0);
var G__39686 = (0);
seq__39635_39658 = G__39683;
chunk__39636_39659 = G__39684;
count__39637_39660 = G__39685;
i__39638_39661 = G__39686;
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
