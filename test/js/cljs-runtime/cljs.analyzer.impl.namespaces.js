import "./cljs_env.js";
import "./cljs.core.js";
goog.provide('cljs.analyzer.impl.namespaces');
/**
 * Given a libspec return a map of :as-alias alias, if was present. Return the
 * libspec with :as-alias elided. If the libspec was *only* :as-alias do not
 * return it.
 */
cljs.analyzer.impl.namespaces.check_and_remove_as_alias = (function cljs$analyzer$impl$namespaces$check_and_remove_as_alias(libspec){
if((((libspec instanceof cljs.core.Symbol)) || ((libspec instanceof cljs.core.Keyword)))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec], null);
} else {
var vec__66605 = libspec;
var seq__66606 = cljs.core.seq(vec__66605);
var first__66607 = cljs.core.first(seq__66606);
var seq__66606__$1 = cljs.core.next(seq__66606);
var lib = first__66607;
var spec = seq__66606__$1;
var libspec__$1 = vec__66605;
var vec__66608 = cljs.core.split_with(cljs.core.complement(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),null], null), null)),spec);
var pre_spec = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66608,(0),null);
var vec__66611 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66608,(1),null);
var seq__66612 = cljs.core.seq(vec__66611);
var first__66613 = cljs.core.first(seq__66612);
var seq__66612__$1 = cljs.core.next(seq__66612);
var _ = first__66613;
var first__66613__$1 = cljs.core.first(seq__66612__$1);
var seq__66612__$2 = cljs.core.next(seq__66612__$1);
var alias = first__66613__$1;
var post_spec = seq__66612__$2;
var post = vec__66611;
if(cljs.core.seq(post)){
var libspec_SINGLEQUOTE_ = cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [lib], null),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(pre_spec,post_spec));
if((alias instanceof cljs.core.Symbol)){
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+":as-alias must be followed by a symbol, got: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(alias)))+"\n"+"(symbol? alias)")));
}

var G__66615 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),cljs.core.PersistentArrayMap.createAsIfByAssoc([alias,lib])], null);
if((cljs.core.count(libspec_SINGLEQUOTE_) > (1))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__66615,new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec_SINGLEQUOTE_);
} else {
return G__66615;
}
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec__$1], null);
}
}
});
cljs.analyzer.impl.namespaces.check_as_alias_duplicates = (function cljs$analyzer$impl$namespaces$check_as_alias_duplicates(as_aliases,new_as_aliases){
var seq__66617 = cljs.core.seq(new_as_aliases);
var chunk__66618 = null;
var count__66619 = (0);
var i__66620 = (0);
while(true){
if((i__66620 < count__66619)){
var vec__66640 = chunk__66618.cljs$core$IIndexed$_nth$arity$2(null,i__66620);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66640,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66640,(1),null);
if((!(cljs.core.contains_QMARK_(as_aliases,alias)))){
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+"Duplicate :as-alias "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(alias)+", already in use for lib "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(as_aliases,alias))))+"\n"+"(not (contains? as-aliases alias))")));
}


var G__66705 = seq__66617;
var G__66706 = chunk__66618;
var G__66707 = count__66619;
var G__66708 = (i__66620 + (1));
seq__66617 = G__66705;
chunk__66618 = G__66706;
count__66619 = G__66707;
i__66620 = G__66708;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__66617);
if(temp__5825__auto__){
var seq__66617__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__66617__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__66617__$1);
var G__66709 = cljs.core.chunk_rest(seq__66617__$1);
var G__66710 = c__5694__auto__;
var G__66711 = cljs.core.count(c__5694__auto__);
var G__66712 = (0);
seq__66617 = G__66709;
chunk__66618 = G__66710;
count__66619 = G__66711;
i__66620 = G__66712;
continue;
} else {
var vec__66646 = cljs.core.first(seq__66617__$1);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66646,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66646,(1),null);
if((!(cljs.core.contains_QMARK_(as_aliases,alias)))){
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+"Duplicate :as-alias "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(alias)+", already in use for lib "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(as_aliases,alias))))+"\n"+"(not (contains? as-aliases alias))")));
}


var G__66713 = cljs.core.next(seq__66617__$1);
var G__66714 = null;
var G__66715 = (0);
var G__66716 = (0);
seq__66617 = G__66713;
chunk__66618 = G__66714;
count__66619 = G__66715;
i__66620 = G__66716;
continue;
}
} else {
return null;
}
}
break;
}
});
/**
 * Given libspecs, elide all :as-alias. Return a map of :libspecs (filtered)
 * and :as-aliases.
 */
cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs = (function cljs$analyzer$impl$namespaces$elide_aliases_from_libspecs(var_args){
var G__66650 = arguments.length;
switch (G__66650) {
case 1:
return cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$1 = (function (libspecs){
return cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2(libspecs,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2 = (function (libspecs,as_aliases){
var ret = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),as_aliases,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.PersistentVector.EMPTY], null);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__$1,libspec){
var map__66651 = cljs.analyzer.impl.namespaces.check_and_remove_as_alias(libspec);
var map__66651__$1 = cljs.core.__destructure_map(map__66651);
var as_alias = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66651__$1,new cljs.core.Keyword(null,"as-alias","as-alias",82482467));
var libspec__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66651__$1,new cljs.core.Keyword(null,"libspec","libspec",1228503756));
cljs.analyzer.impl.namespaces.check_as_alias_duplicates(new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798).cljs$core$IFn$_invoke$arity$1(ret__$1),as_alias);

var G__66652 = ret__$1;
var G__66652__$1 = (cljs.core.truth_(libspec__$1)?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__66652,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,libspec__$1):G__66652);
if(cljs.core.truth_(as_alias)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__66652__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_alias);
} else {
return G__66652__$1;
}
}),ret,libspecs);
}));

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$lang$maxFixedArity = 2);

cljs.analyzer.impl.namespaces.elide_aliases_from_ns_specs = (function cljs$analyzer$impl$namespaces$elide_aliases_from_ns_specs(ns_specs){

var ret = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.PersistentVector.EMPTY], null);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__66672,p__66673){
var map__66674 = p__66672;
var map__66674__$1 = cljs.core.__destructure_map(map__66674);
var ret__$1 = map__66674__$1;
var as_aliases = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66674__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var vec__66675 = p__66673;
var seq__66676 = cljs.core.seq(vec__66675);
var first__66677 = cljs.core.first(seq__66676);
var seq__66676__$1 = cljs.core.next(seq__66676);
var spec_key = first__66677;
var libspecs = seq__66676__$1;
if((!(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"refer-clojure","refer-clojure",813784440),spec_key)))){
var map__66699 = cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2(libspecs,as_aliases);
var map__66699__$1 = cljs.core.__destructure_map(map__66699);
var as_aliases__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66699__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var libspecs__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66699__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195));
var G__66700 = ret__$1;
var G__66700__$1 = (((!(cljs.core.empty_QMARK_(as_aliases__$1))))?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__66700,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_aliases__$1):G__66700);
if((!(cljs.core.empty_QMARK_(libspecs__$1)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__66700__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs__$1));
} else {
return G__66700__$1;
}
} else {
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(ret__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs));
}
}),ret,ns_specs);
});

//# sourceMappingURL=cljs.analyzer.impl.namespaces.js.map
