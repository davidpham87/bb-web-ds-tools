import "./cljs_env.js";
import "./cljs.core.js";
import "./clojure.string.js";
goog.provide('sci.impl.destructure');
sci.impl.destructure.destructure_error = (function sci$impl$destructure$destructure_error(msg){
throw (new Error(msg));
});
sci.impl.destructure.req_BANG__sym = new cljs.core.Symbol("clojure.core","req!","clojure.core/req!",-1707126999,null);
sci.impl.destructure.some_vals_sym = new cljs.core.Symbol("clojure.core","some-vals","clojure.core/some-vals",-1142973829,null);
sci.impl.destructure.merge_sym = new cljs.core.Symbol("clojure.core","merge","clojure.core/merge",-1005031633,null);
sci.impl.destructure.select_keys_sym = new cljs.core.Symbol("clojure.core","select-keys","clojure.core/select-keys",1005188170,null);
sci.impl.destructure.when_let_sym = new cljs.core.Symbol("clojure.core","when-let","clojure.core/when-let",-1610626431,null);
sci.impl.destructure.new_object_form = cljs.core.list(new cljs.core.Symbol("clojure.core","js-obj","clojure.core/js-obj",638533177,null));
sci.impl.destructure.destvec_STAR_ = (function sci$impl$destructure$destvec_STAR_(pb,bvec,b,val,loc){
var gvec = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("vec__");
var gseq = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("seq__");
var gfirst = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("first__");
var has_rest = cljs.core.some(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Symbol(null,"&","&",-2144855648,null),null], null), null),b);
var ret = (function (){var ret = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(bvec,gvec,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([val], 0));
if(cljs.core.truth_(has_rest)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret,gseq,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.seq,(new cljs.core.List(null,gvec,null,(1),null)),(2),null))], 0));
} else {
return ret;
}
})();
var n = (0);
var bs = b;
var seen_rest_QMARK_ = false;
while(true){
if(cljs.core.seq(bs)){
var firstb = cljs.core.first(bs);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(firstb,new cljs.core.Symbol(null,"&","&",-2144855648,null))){
var G__39356 = (function (){var G__39226 = ret;
var G__39227 = cljs.core.second(bs);
var G__39228 = gseq;
return (pb.cljs$core$IFn$_invoke$arity$3 ? pb.cljs$core$IFn$_invoke$arity$3(G__39226,G__39227,G__39228) : pb.call(null,G__39226,G__39227,G__39228));
})();
var G__39357 = n;
var G__39358 = cljs.core.nnext(bs);
var G__39359 = true;
ret = G__39356;
n = G__39357;
bs = G__39358;
seen_rest_QMARK_ = G__39359;
continue;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(firstb,new cljs.core.Keyword(null,"as","as",1148689641))){
var G__39229 = ret;
var G__39230 = cljs.core.second(bs);
var G__39231 = gvec;
return (pb.cljs$core$IFn$_invoke$arity$3 ? pb.cljs$core$IFn$_invoke$arity$3(G__39229,G__39230,G__39231) : pb.call(null,G__39229,G__39230,G__39231));
} else {
if(cljs.core.truth_(seen_rest_QMARK_)){
return sci.impl.destructure.destructure_error("Unsupported binding form, only :as can follow & parameter");
} else {
var G__39360 = (function (){var G__39233 = (cljs.core.truth_(has_rest)?cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret,gfirst,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.first,null,(1),null)),(new cljs.core.List(null,gseq,null,(1),null))))),gseq,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.next,null,(1),null)),(new cljs.core.List(null,gseq,null,(1),null)))))], 0)):ret);
var G__39234 = firstb;
var G__39235 = (cljs.core.truth_(has_rest)?gfirst:(function (){var G__39242 = (new cljs.core.List(null,cljs.core.nth,(new cljs.core.List(null,gvec,(new cljs.core.List(null,n,(new cljs.core.List(null,null,null,(1),null)),(2),null)),(3),null)),(4),null));
if(cljs.core.truth_(loc)){
return cljs.core.with_meta(G__39242,loc);
} else {
return G__39242;
}
})());
return (pb.cljs$core$IFn$_invoke$arity$3 ? pb.cljs$core$IFn$_invoke$arity$3(G__39233,G__39234,G__39235) : pb.call(null,G__39233,G__39234,G__39235));
})();
var G__39361 = (n + (1));
var G__39362 = cljs.core.next(bs);
var G__39363 = seen_rest_QMARK_;
ret = G__39360;
n = G__39361;
bs = G__39362;
seen_rest_QMARK_ = G__39363;
continue;
}

}
}
} else {
return ret;
}
break;
}
});
sci.impl.destructure.destmap_STAR_ = (function sci$impl$destructure$destmap_STAR_(pb,bvec,b,v){
var gmap = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("map__");
var gtemp = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("temp__");
var defaults = new cljs.core.Keyword(null,"or","or",235744169).cljs$core$IFn$_invoke$arity$1(b);
var b__$1 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(b,new cljs.core.Keyword(null,"defaults","defaults",976027214));
var select = new cljs.core.Keyword(null,"select","select",1147833503).cljs$core$IFn$_invoke$arity$1(b__$1);
var all = new cljs.core.Keyword(null,"all","all",892129742).cljs$core$IFn$_invoke$arity$1(b__$1);
var excess = new cljs.core.Keyword(null,"excess","excess",1945968332).cljs$core$IFn$_invoke$arity$1(b__$1);
var missing = new cljs.core.Keyword(null,"missing","missing",362507769).cljs$core$IFn$_invoke$arity$1(b__$1);
var gnotfound = (cljs.core.truth_(missing)?cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("notfound__"):null);
var gnotfound_QMARK_ = (cljs.core.truth_(missing)?cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("notfound?__"):null);
var new_or_code = (function (){var and__5160__auto__ = defaults;
if(cljs.core.truth_(and__5160__auto__)){
var or__5162__auto__ = select;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return all;
}
} else {
return and__5160__auto__;
}
})();
var gdefaults = (cljs.core.truth_(new_or_code)?cljs.core.zipmap(cljs.core.keys(defaults),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1((function (){
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("default__");
}))):null);
var defexpr = (function (k){
if(cljs.core.truth_(gdefaults)){
return (gdefaults.cljs$core$IFn$_invoke$arity$1 ? gdefaults.cljs$core$IFn$_invoke$arity$1(k) : gdefaults.call(null,k));
} else {
return (defaults.cljs$core$IFn$_invoke$arity$1 ? defaults.cljs$core$IFn$_invoke$arity$1(k) : defaults.call(null,k));
}
});
var xf = (function (mk){
var mkns = cljs.core.namespace(mk);
var mkn = cljs.core.name(mk);
if(clojure.string.starts_with_QMARK_(mkn,"keys")){
return (function (p1__39246_SHARP_){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$2((function (){var or__5162__auto__ = cljs.core.namespace(p1__39246_SHARP_);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return mkns;
}
})(),cljs.core.name(p1__39246_SHARP_));
});
} else {
if(clojure.string.starts_with_QMARK_(mkn,"syms")){
return (function (p1__39248_SHARP_){
return (new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$2((function (){var or__5162__auto__ = cljs.core.namespace(p1__39248_SHARP_);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return mkns;
}
})(),cljs.core.name(p1__39248_SHARP_)),null,(1),null)),(2),null));
});
} else {
if(clojure.string.starts_with_QMARK_(mkn,"strs")){
return cljs.core.str;
} else {
return sci.impl.destructure.destructure_error((""+"Unsupported map directive: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mk)));

}
}
}
});
var xfk = (function (mk){
var mkns = cljs.core.namespace(mk);
var mkn = cljs.core.name(mk);
if(cljs.core.truth_((function (){var and__5160__auto__ = clojure.string.starts_with_QMARK_(mkn,"keys");
if(and__5160__auto__){
return mkns;
} else {
return and__5160__auto__;
}
})())){
return (function (p1__39249_SHARP_){
if((p1__39249_SHARP_ instanceof cljs.core.Keyword)){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$2((function (){var or__5162__auto__ = cljs.core.namespace(p1__39249_SHARP_);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return mkns;
}
})(),cljs.core.name(p1__39249_SHARP_));
} else {
return p1__39249_SHARP_;
}
});
} else {
return cljs.core.identity;
}
});
var ret = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret,e){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret,cljs.core.val(e),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var G__39313 = cljs.core.key(e);
return (defaults.cljs$core$IFn$_invoke$arity$1 ? defaults.cljs$core$IFn$_invoke$arity$1(G__39313) : defaults.call(null,G__39313));
})()], 0));
}),bvec,gdefaults);
var ret__$1 = (function (ret__$1){
if(cljs.core.truth_(new cljs.core.Keyword(null,"as","as",1148689641).cljs$core$IFn$_invoke$arity$1(b__$1))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret__$1,new cljs.core.Keyword(null,"as","as",1148689641).cljs$core$IFn$_invoke$arity$1(b__$1),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([gmap], 0));
} else {
return ret__$1;
}
})(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,gmap),v),gmap),(new cljs.core.List(null,new cljs.core.Symbol(null,"if","if",1181717262,null),(new cljs.core.List(null,(new cljs.core.List(null,cljs.core.seq_QMARK_,(new cljs.core.List(null,gmap,null,(1),null)),(2),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","seq-to-map-for-destructuring","cljs.core/seq-to-map-for-destructuring",240595294,null),null,(1),null)),(new cljs.core.List(null,gmap,null,(1),null))))),(new cljs.core.List(null,gmap,null,(1),null)),(2),null)),(3),null)),(4),null))));
var ret__$2 = (cljs.core.truth_(missing)?cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret__$1,missing,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([null,gnotfound,sci.impl.destructure.new_object_form], 0)):ret__$1);
var bes = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(b__$1,new cljs.core.Keyword(null,"as","as",1148689641),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"or","or",235744169),new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.Keyword(null,"all","all",892129742),new cljs.core.Keyword(null,"excess","excess",1945968332),new cljs.core.Keyword(null,"missing","missing",362507769)], 0));
var localize = (function (bb){
if((((!((bb == null))))?(((((bb.cljs$lang$protocol_mask$partition1$ & (4096))) || ((cljs.core.PROTOCOL_SENTINEL === bb.cljs$core$INamed$))))?true:false):false)){
return cljs.core.with_meta(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(null,cljs.core.name(bb)),cljs.core.meta(bb));
} else {
return bb;
}
});
var push1 = (function (ret__$3,bb,bk,req_QMARK_){
var local = localize(bb);
var local_default_QMARK_ = cljs.core.contains_QMARK_(defaults,local);
var key_default_QMARK_ = cljs.core.contains_QMARK_(defaults,bk);
var bv = ((((local_default_QMARK_) || (key_default_QMARK_)))?((((local_default_QMARK_) && (key_default_QMARK_)))?sci.impl.destructure.destructure_error((""+"Multiple :or defaults for same key: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bk)+" '"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(local)+"'")):(cljs.core.truth_(req_QMARK_)?sci.impl.destructure.destructure_error((""+"Can't supply default value for required key: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bk))):(new cljs.core.List(null,new cljs.core.Symbol("cljs.core","get","cljs.core/get",-296075407,null),(new cljs.core.List(null,gmap,(new cljs.core.List(null,bk,(new cljs.core.List(null,defexpr(((local_default_QMARK_)?local:bk)),null,(1),null)),(2),null)),(3),null)),(4),null)))):(cljs.core.truth_(req_QMARK_)?(cljs.core.truth_(missing)?(new cljs.core.List(null,new cljs.core.Symbol("cljs.core","get","cljs.core/get",-296075407,null),(new cljs.core.List(null,gmap,(new cljs.core.List(null,bk,(new cljs.core.List(null,gnotfound,null,(1),null)),(2),null)),(3),null)),(4),null)):(new cljs.core.List(null,sci.impl.destructure.req_BANG__sym,(new cljs.core.List(null,gmap,(new cljs.core.List(null,bk,null,(1),null)),(2),null)),(3),null))):(new cljs.core.List(null,new cljs.core.Symbol("cljs.core","get","cljs.core/get",-296075407,null),(new cljs.core.List(null,gmap,(new cljs.core.List(null,bk,null,(1),null)),(2),null)),(3),null))));
var ident_QMARK_ = (((bb instanceof cljs.core.Keyword)) || ((bb instanceof cljs.core.Symbol)));
if(cljs.core.truth_((function (){var and__5160__auto__ = req_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
return missing;
} else {
return and__5160__auto__;
}
})())){
var ret__$4 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret__$3,gtemp,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bv,gnotfound_QMARK_,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","identical?","cljs.core/identical?",608476750,null),null,(1),null)),(new cljs.core.List(null,gtemp,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,gnotfound,null,(1),null))], 0)))),missing,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"if","if",1181717262,null),null,(1),null)),(new cljs.core.List(null,gnotfound_QMARK_,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","assoc","cljs.core/assoc",322326297,null),null,(1),null)),(new cljs.core.List(null,missing,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,bk,null,(1),null)),(new cljs.core.List(null,null,null,(1),null))], 0)))),null,(1),null)),(new cljs.core.List(null,missing,null,(1),null))], 0)))),((ident_QMARK_)?local:gtemp),cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","when-not","cljs.core/when-not",-556141047,null),null,(1),null)),(new cljs.core.List(null,gnotfound_QMARK_,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,gtemp,null,(1),null))], 0))))], 0));
if(ident_QMARK_){
return ret__$4;
} else {
return (pb.cljs$core$IFn$_invoke$arity$3 ? pb.cljs$core$IFn$_invoke$arity$3(ret__$4,bb,gtemp) : pb.call(null,ret__$4,bb,gtemp));
}
} else {
if(ident_QMARK_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret__$3,local,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bv], 0));
} else {
return (pb.cljs$core$IFn$_invoke$arity$3 ? pb.cljs$core$IFn$_invoke$arity$3(ret__$3,bb,bv) : pb.call(null,ret__$3,bb,bv));
}
}
});
var retsel = (function (){var ret__$3 = ret__$2;
var sel = cljs.core.PersistentHashSet.EMPTY;
var bes__$1 = cljs.core.seq(bes);
var b__GT_k = cljs.core.PersistentArrayMap.EMPTY;
var subs = null;
var suba = null;
var subexcess = null;
var submissing = null;
while(true){
if(cljs.core.seq(bes__$1)){
var be = cljs.core.first(bes__$1);
var bb = cljs.core.key(be);
var bk = cljs.core.val(be);
if((bb instanceof cljs.core.Keyword)){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"req!","req!",1179870523),bb)){
var bes__$2 = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core.conj,cljs.core.next(bes__$1),cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (ret__$3,sel,bes__$1,b__GT_k,subs,suba,subexcess,submissing,be,bb,bk,gmap,gtemp,defaults,b__$1,select,all,excess,missing,gnotfound,gnotfound_QMARK_,new_or_code,gdefaults,defexpr,xf,xfk,ret,ret__$1,ret__$2,bes,localize,push1){
return (function (p1__39258_SHARP_){
return cljs.core.first(cljs.core.PersistentArrayMap.createAsIfByAssoc([cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$4(cljs.core.key(p1__39258_SHARP_),cljs.core.assoc,new cljs.core.Keyword("sci.impl.destructure","impl-detail-42","sci.impl.destructure/impl-detail-42",1859999340),true),cljs.core.val(p1__39258_SHARP_)]));
});})(ret__$3,sel,bes__$1,b__GT_k,subs,suba,subexcess,submissing,be,bb,bk,gmap,gtemp,defaults,b__$1,select,all,excess,missing,gnotfound,gnotfound_QMARK_,new_or_code,gdefaults,defexpr,xf,xfk,ret,ret__$1,ret__$2,bes,localize,push1))
,bk));
var G__39419 = ret__$3;
var G__39420 = sel;
var G__39421 = bes__$2;
var G__39422 = b__GT_k;
var G__39423 = subs;
var G__39424 = suba;
var G__39425 = subexcess;
var G__39426 = submissing;
ret__$3 = G__39419;
sel = G__39420;
bes__$1 = G__39421;
b__GT_k = G__39422;
subs = G__39423;
suba = G__39424;
subexcess = G__39425;
submissing = G__39426;
continue;
} else {
var dir = bb;
var tr = xf(bb);
var trk = xfk(bb);
var req_QMARK_ = clojure.string.ends_with_QMARK_(cljs.core.name(bb),"!");
var retsel = (function (){var ret__$4 = ret__$3;
var sel__$1 = sel;
var bbs = cljs.core.seq(bk);
var preamp_QMARK_ = true;
var b__GT_k__$1 = b__GT_k;
while(true){
if(cljs.core.seq(bbs)){
var bb__$1 = cljs.core.first(bbs);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(bb__$1,new cljs.core.Symbol(null,"&","&",-2144855648,null))){
if(cljs.core.truth_(preamp_QMARK_)){
var G__39427 = ret__$4;
var G__39428 = sel__$1;
var G__39429 = cljs.core.next(bbs);
var G__39430 = false;
var G__39431 = b__GT_k__$1;
ret__$4 = G__39427;
sel__$1 = G__39428;
bbs = G__39429;
preamp_QMARK_ = G__39430;
b__GT_k__$1 = G__39431;
continue;
} else {
return sci.impl.destructure.destructure_error((""+"& can only appear once in "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(dir)));
}
} else {
var _ = ((((cljs.core.not(preamp_QMARK_)) && ((bb__$1 instanceof cljs.core.Symbol))))?sci.impl.destructure.destructure_error((""+"'"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb__$1)+"' - binding symbols can only appear before '&', use keys after")):null);
var bk__$1 = (cljs.core.truth_(preamp_QMARK_)?(tr.cljs$core$IFn$_invoke$arity$1 ? tr.cljs$core$IFn$_invoke$arity$1(bb__$1) : tr.call(null,bb__$1)):(trk.cljs$core$IFn$_invoke$arity$1 ? trk.cljs$core$IFn$_invoke$arity$1(bb__$1) : trk.call(null,bb__$1)));
var G__39432 = (cljs.core.truth_((function (){var or__5162__auto__ = preamp_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return req_QMARK_;
}
})())?push1(ret__$4,(cljs.core.truth_(preamp_QMARK_)?bb__$1:gtemp),bk__$1,req_QMARK_):ret__$4);
var G__39433 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(sel__$1,bk__$1);
var G__39434 = cljs.core.next(bbs);
var G__39435 = preamp_QMARK_;
var G__39436 = (cljs.core.truth_(preamp_QMARK_)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(b__GT_k__$1,localize(bb__$1),bk__$1):b__GT_k__$1);
ret__$4 = G__39432;
sel__$1 = G__39433;
bbs = G__39434;
preamp_QMARK_ = G__39435;
b__GT_k__$1 = G__39436;
continue;
}
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ret","ret",-468222814),ret__$4,new cljs.core.Keyword(null,"sel","sel",-1686154807),sel__$1,new cljs.core.Keyword(null,"b->k","b->k",2051426081),b__GT_k__$1], null);
}
break;
}
})();
var G__39462 = new cljs.core.Keyword(null,"ret","ret",-468222814).cljs$core$IFn$_invoke$arity$1(retsel);
var G__39463 = new cljs.core.Keyword(null,"sel","sel",-1686154807).cljs$core$IFn$_invoke$arity$1(retsel);
var G__39464 = cljs.core.next(bes__$1);
var G__39465 = new cljs.core.Keyword(null,"b->k","b->k",2051426081).cljs$core$IFn$_invoke$arity$1(retsel);
var G__39466 = subs;
var G__39467 = suba;
var G__39468 = subexcess;
var G__39469 = submissing;
ret__$3 = G__39462;
sel = G__39463;
bes__$1 = G__39464;
b__GT_k = G__39465;
subs = G__39466;
suba = G__39467;
subexcess = G__39468;
submissing = G__39469;
continue;
}
} else {
var req_QMARK_ = new cljs.core.Keyword("sci.impl.destructure","impl-detail-42","sci.impl.destructure/impl-detail-42",1859999340).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(bb));
var subsel_QMARK_ = (function (){var and__5160__auto__ = select;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.map_QMARK_(bb);
} else {
return and__5160__auto__;
}
})();
var bb__$1 = (cljs.core.truth_((function (){var or__5162__auto__ = cljs.core.not(subsel_QMARK_);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"select","select",1147833503).cljs$core$IFn$_invoke$arity$1(bb);
}
})())?bb:cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(bb,new cljs.core.Keyword(null,"select","select",1147833503),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("select__")));
var subs__$1 = (cljs.core.truth_(subsel_QMARK_)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(subs,bk,new cljs.core.Keyword(null,"select","select",1147833503).cljs$core$IFn$_invoke$arity$1(bb__$1)):subs);
var suball_QMARK_ = (function (){var and__5160__auto__ = all;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.map_QMARK_(bb__$1);
} else {
return and__5160__auto__;
}
})();
var bb__$2 = (cljs.core.truth_((function (){var or__5162__auto__ = cljs.core.not(suball_QMARK_);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"all","all",892129742).cljs$core$IFn$_invoke$arity$1(bb__$1);
}
})())?bb__$1:cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(bb__$1,new cljs.core.Keyword(null,"all","all",892129742),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("all__")));
var suba__$1 = (cljs.core.truth_(suball_QMARK_)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(suba,bk,new cljs.core.Keyword(null,"all","all",892129742).cljs$core$IFn$_invoke$arity$1(bb__$2)):suba);
var subexcess_QMARK_ = (function (){var and__5160__auto__ = excess;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.map_QMARK_(bb__$2);
} else {
return and__5160__auto__;
}
})();
var bb__$3 = (cljs.core.truth_((function (){var or__5162__auto__ = cljs.core.not(subexcess_QMARK_);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"excess","excess",1945968332).cljs$core$IFn$_invoke$arity$1(bb__$2);
}
})())?bb__$2:cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(bb__$2,new cljs.core.Keyword(null,"excess","excess",1945968332),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("excess__")));
var subexcess__$1 = (cljs.core.truth_(subexcess_QMARK_)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(subexcess,bk,new cljs.core.Keyword(null,"excess","excess",1945968332).cljs$core$IFn$_invoke$arity$1(bb__$3)):subexcess);
var submissing_QMARK_ = (function (){var and__5160__auto__ = missing;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.map_QMARK_(bb__$3);
} else {
return and__5160__auto__;
}
})();
var bb__$4 = (cljs.core.truth_((function (){var or__5162__auto__ = cljs.core.not(submissing_QMARK_);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"missing","missing",362507769).cljs$core$IFn$_invoke$arity$1(bb__$3);
}
})())?bb__$3:cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(bb__$3,new cljs.core.Keyword(null,"missing","missing",362507769),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("missing__")));
var submissing__$1 = (cljs.core.truth_(submissing_QMARK_)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(submissing,bk,new cljs.core.Keyword(null,"missing","missing",362507769).cljs$core$IFn$_invoke$arity$1(bb__$4)):submissing);
var b__GT_k__$1 = (((bb__$4 instanceof cljs.core.Symbol))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(b__GT_k,bb__$4,bk):b__GT_k);
var G__39508 = push1(ret__$3,bb__$4,bk,req_QMARK_);
var G__39509 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(sel,bk);
var G__39510 = cljs.core.next(bes__$1);
var G__39511 = b__GT_k__$1;
var G__39512 = subs__$1;
var G__39513 = suba__$1;
var G__39514 = subexcess__$1;
var G__39515 = submissing__$1;
ret__$3 = G__39508;
sel = G__39509;
bes__$1 = G__39510;
b__GT_k = G__39511;
subs = G__39512;
suba = G__39513;
subexcess = G__39514;
submissing = G__39515;
continue;
}
} else {
return new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"ret","ret",-468222814),ret__$3,new cljs.core.Keyword(null,"sel","sel",-1686154807),sel,new cljs.core.Keyword(null,"b->k","b->k",2051426081),b__GT_k,new cljs.core.Keyword(null,"subs","subs",-186681991),subs,new cljs.core.Keyword(null,"suba","suba",1055604790),suba,new cljs.core.Keyword(null,"subexcess","subexcess",1383318572),subexcess,new cljs.core.Keyword(null,"submissing","submissing",-154724094),submissing], null);
}
break;
}
})();
var ret__$3 = new cljs.core.Keyword(null,"ret","ret",-468222814).cljs$core$IFn$_invoke$arity$1(retsel);
var sel = cljs.core.vec(new cljs.core.Keyword(null,"sel","sel",-1686154807).cljs$core$IFn$_invoke$arity$1(retsel));
var b__GT_k = new cljs.core.Keyword(null,"b->k","b->k",2051426081).cljs$core$IFn$_invoke$arity$1(retsel);
var bk = (function (p1__39278_SHARP_){
if((p1__39278_SHARP_ instanceof cljs.core.Symbol)){
var bk = (b__GT_k.cljs$core$IFn$_invoke$arity$1 ? b__GT_k.cljs$core$IFn$_invoke$arity$1(p1__39278_SHARP_) : b__GT_k.call(null,p1__39278_SHARP_));
if(cljs.core.truth_((function (){var and__5160__auto__ = new_or_code;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not(bk);
} else {
return and__5160__auto__;
}
})())){
sci.impl.destructure.destructure_error((""+"symbol "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__39278_SHARP_)+" in :or does not refer to a binding"));
} else {
}

return bk;
} else {
return p1__39278_SHARP_;
}
});
var dm = (cljs.core.truth_(defaults)?cljs.core.zipmap(cljs.core.map.cljs$core$IFn$_invoke$arity$2(bk,cljs.core.keys(gdefaults)),cljs.core.vals(gdefaults)):null);
var _ = (function (){var and__5160__auto__ = new_or_code;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.select_keys(dm,sel)),cljs.core.count(defaults));
if(and__5160__auto____$1){
return sci.impl.destructure.destructure_error((""+"keys "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.disj,cljs.core.set(cljs.core.keys(dm)),sel))+" appear only in :or"));
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})();
var dm__$1 = ((cljs.core.empty_QMARK_(dm))?null:dm);
var merged = (function (subs){
return (new cljs.core.List(null,sci.impl.destructure.merge_sym,(new cljs.core.List(null,dm__$1,(new cljs.core.List(null,gmap,(new cljs.core.List(null,(new cljs.core.List(null,sci.impl.destructure.some_vals_sym,(new cljs.core.List(null,subs,null,(1),null)),(2),null)),null,(1),null)),(2),null)),(3),null)),(4),null));
});
var ret__$4 = (cljs.core.truth_(select)?(function (){var mm = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("mm__");
return cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret__$3,select,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,sci.impl.destructure.when_let_sym,(new cljs.core.List(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [mm,merged(new cljs.core.Keyword(null,"subs","subs",-186681991).cljs$core$IFn$_invoke$arity$1(retsel))], null),(new cljs.core.List(null,(new cljs.core.List(null,sci.impl.destructure.select_keys_sym,(new cljs.core.List(null,mm,(new cljs.core.List(null,sel,null,(1),null)),(2),null)),(3),null)),null,(1),null)),(2),null)),(3),null))], 0));
})():ret__$3);
var ret__$5 = (cljs.core.truth_(all)?cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret__$4,all,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([merged(new cljs.core.Keyword(null,"suba","suba",1055604790).cljs$core$IFn$_invoke$arity$1(retsel))], 0)):ret__$4);
var ret__$6 = (cljs.core.truth_(excess)?cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret__$5,excess,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,sci.impl.destructure.merge_sym,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","not-empty","cljs.core/not-empty",540057011,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","apply","cljs.core/apply",1757277831,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol("cljs.core","dissoc","cljs.core/dissoc",-432349815,null),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,gmap,null,(1),null)),(new cljs.core.List(null,sel,null,(1),null))], 0)))),null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,sci.impl.destructure.some_vals_sym,null,(1),null)),(new cljs.core.List(null,new cljs.core.Keyword(null,"subexcess","subexcess",1383318572).cljs$core$IFn$_invoke$arity$1(retsel),null,(1),null))))),null,(1),null))], 0))))], 0)):ret__$5);
var ret__$7 = (cljs.core.truth_(missing)?cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret__$6,missing,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,sci.impl.destructure.merge_sym,(new cljs.core.List(null,missing,(new cljs.core.List(null,(new cljs.core.List(null,sci.impl.destructure.some_vals_sym,(new cljs.core.List(null,new cljs.core.Keyword(null,"submissing","submissing",-154724094).cljs$core$IFn$_invoke$arity$1(retsel),null,(1),null)),(2),null)),null,(1),null)),(2),null)),(3),null))], 0)):ret__$6);
return ret__$7;
});
sci.impl.destructure.destructure_STAR_ = (function sci$impl$destructure$destructure_STAR_(bindings,loc){
var bents = cljs.core.partition.cljs$core$IFn$_invoke$arity$2((2),bindings);
var pb = (function sci$impl$destructure$destructure_STAR__$_pb(bvec,b,v){
if((b instanceof cljs.core.Symbol)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(bvec,(cljs.core.truth_(cljs.core.namespace(b))?cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(b)):b)),v);
} else {
if((b instanceof cljs.core.Keyword)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(bvec,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(b))),v);
} else {
if(cljs.core.vector_QMARK_(b)){
return sci.impl.destructure.destvec_STAR_(sci$impl$destructure$destructure_STAR__$_pb,bvec,b,v,loc);
} else {
if(cljs.core.map_QMARK_(b)){
return sci.impl.destructure.destmap_STAR_(sci$impl$destructure$destructure_STAR__$_pb,bvec,b,v);
} else {
return sci.impl.destructure.destructure_error((""+"Unsupported binding form: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(b)));

}
}
}
}
});
var process_entry = (function (bvec,b){
return pb(bvec,cljs.core.first(b),cljs.core.second(b));
});
if(cljs.core.every_QMARK_(cljs.core.symbol_QMARK_,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.first,bents))){
return bindings;
} else {
var temp__5823__auto__ = cljs.core.seq(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__39342_SHARP_){
return (cljs.core.first(p1__39342_SHARP_) instanceof cljs.core.Keyword);
}),bents));
if(temp__5823__auto__){
var kwbs = temp__5823__auto__;
return sci.impl.destructure.destructure_error((""+"Unsupported binding key: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ffirst(kwbs))));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(process_entry,cljs.core.PersistentVector.EMPTY,bents);
}
}
});
sci.impl.destructure.destructure = (function sci$impl$destructure$destructure(var_args){
var G__39345 = arguments.length;
switch (G__39345) {
case 1:
return sci.impl.destructure.destructure.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sci.impl.destructure.destructure.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sci.impl.destructure.destructure.cljs$core$IFn$_invoke$arity$1 = (function (b){
return sci.impl.destructure.destructure.cljs$core$IFn$_invoke$arity$2(b,null);
}));

(sci.impl.destructure.destructure.cljs$core$IFn$_invoke$arity$2 = (function (b,loc){
return sci.impl.destructure.destructure_STAR_(b,loc);
}));

(sci.impl.destructure.destructure.cljs$lang$maxFixedArity = 2);


//# sourceMappingURL=sci.impl.destructure.js.map
