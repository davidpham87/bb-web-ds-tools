import "./cljs_env.js";
import "./cljs.core.js";
import "./clojure.string.js";
goog.provide('shadow.test.diff');

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.test.diff.Mismatch = (function (expected,actual,__meta,__extmap,__hash){
this.expected = expected;
this.actual = actual;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.test.diff.Mismatch.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5469__auto__,k__5470__auto__){
var self__ = this;
var this__5469__auto____$1 = this;
return this__5469__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5470__auto__,null);
}));

(shadow.test.diff.Mismatch.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5471__auto__,k80590,else__5472__auto__){
var self__ = this;
var this__5471__auto____$1 = this;
var G__80595 = k80590;
var G__80595__$1 = (((G__80595 instanceof cljs.core.Keyword))?G__80595.fqn:null);
switch (G__80595__$1) {
case "expected":
return self__.expected;

break;
case "actual":
return self__.actual;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k80590,else__5472__auto__);

}
}));

(shadow.test.diff.Mismatch.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5489__auto__,f__5490__auto__,init__5491__auto__){
var self__ = this;
var this__5489__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5492__auto__,p__80597){
var vec__80598 = p__80597;
var k__5493__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80598,(0),null);
var v__5494__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80598,(1),null);
return (f__5490__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5490__auto__.cljs$core$IFn$_invoke$arity$3(ret__5492__auto__,k__5493__auto__,v__5494__auto__) : f__5490__auto__.call(null,ret__5492__auto__,k__5493__auto__,v__5494__auto__));
}),init__5491__auto__,this__5489__auto____$1);
}));

(shadow.test.diff.Mismatch.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5484__auto__,writer__5485__auto__,opts__5486__auto__){
var self__ = this;
var this__5484__auto____$1 = this;
var pr_pair__5487__auto__ = (function (keyval__5488__auto__){
return cljs.core.pr_sequential_writer(writer__5485__auto__,cljs.core.pr_writer,""," ","",opts__5486__auto__,keyval__5488__auto__);
});
return cljs.core.pr_sequential_writer(writer__5485__auto__,pr_pair__5487__auto__,"#shadow.test.diff.Mismatch{",", ","}",opts__5486__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"expected","expected",1583670997),self__.expected],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"actual","actual",107306363),self__.actual],null))], null),self__.__extmap));
}));

(shadow.test.diff.Mismatch.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__80589){
var self__ = this;
var G__80589__$1 = this;
return (new cljs.core.RecordIter((0),G__80589__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"actual","actual",107306363)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.test.diff.Mismatch.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5467__auto__){
var self__ = this;
var this__5467__auto____$1 = this;
return self__.__meta;
}));

(shadow.test.diff.Mismatch.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5464__auto__){
var self__ = this;
var this__5464__auto____$1 = this;
return (new shadow.test.diff.Mismatch(self__.expected,self__.actual,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.test.diff.Mismatch.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5473__auto__){
var self__ = this;
var this__5473__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.test.diff.Mismatch.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5465__auto__){
var self__ = this;
var this__5465__auto____$1 = this;
var h__5272__auto__ = self__.__hash;
if((!((h__5272__auto__ == null)))){
return h__5272__auto__;
} else {
var h__5272__auto____$1 = (function (coll__5466__auto__){
return (-1430636363 ^ cljs.core.hash_unordered_coll(coll__5466__auto__));
})(this__5465__auto____$1);
(self__.__hash = h__5272__auto____$1);

return h__5272__auto____$1;
}
}));

(shadow.test.diff.Mismatch.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this80591,other80592){
var self__ = this;
var this80591__$1 = this;
return (((!((other80592 == null)))) && ((((this80591__$1.constructor === other80592.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this80591__$1.expected,other80592.expected)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this80591__$1.actual,other80592.actual)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this80591__$1.__extmap,other80592.__extmap)))))))));
}));

(shadow.test.diff.Mismatch.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5479__auto__,k__5480__auto__){
var self__ = this;
var this__5479__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"expected","expected",1583670997),null,new cljs.core.Keyword(null,"actual","actual",107306363),null], null), null),k__5480__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5479__auto____$1),self__.__meta),k__5480__auto__);
} else {
return (new shadow.test.diff.Mismatch(self__.expected,self__.actual,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5480__auto__)),null));
}
}));

(shadow.test.diff.Mismatch.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5476__auto__,k80590){
var self__ = this;
var this__5476__auto____$1 = this;
var G__80627 = k80590;
var G__80627__$1 = (((G__80627 instanceof cljs.core.Keyword))?G__80627.fqn:null);
switch (G__80627__$1) {
case "expected":
case "actual":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k80590);

}
}));

(shadow.test.diff.Mismatch.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5477__auto__,k__5478__auto__,G__80589){
var self__ = this;
var this__5477__auto____$1 = this;
var pred__80629 = cljs.core.keyword_identical_QMARK_;
var expr__80630 = k__5478__auto__;
if(cljs.core.truth_((pred__80629.cljs$core$IFn$_invoke$arity$2 ? pred__80629.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expected","expected",1583670997),expr__80630) : pred__80629.call(null,new cljs.core.Keyword(null,"expected","expected",1583670997),expr__80630)))){
return (new shadow.test.diff.Mismatch(G__80589,self__.actual,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__80629.cljs$core$IFn$_invoke$arity$2 ? pred__80629.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"actual","actual",107306363),expr__80630) : pred__80629.call(null,new cljs.core.Keyword(null,"actual","actual",107306363),expr__80630)))){
return (new shadow.test.diff.Mismatch(self__.expected,G__80589,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.test.diff.Mismatch(self__.expected,self__.actual,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5478__auto__,G__80589),null));
}
}
}));

(shadow.test.diff.Mismatch.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5482__auto__){
var self__ = this;
var this__5482__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"expected","expected",1583670997),self__.expected,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"actual","actual",107306363),self__.actual,null))], null),self__.__extmap));
}));

(shadow.test.diff.Mismatch.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5468__auto__,G__80589){
var self__ = this;
var this__5468__auto____$1 = this;
return (new shadow.test.diff.Mismatch(self__.expected,self__.actual,G__80589,self__.__extmap,self__.__hash));
}));

(shadow.test.diff.Mismatch.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5474__auto__,entry__5475__auto__){
var self__ = this;
var this__5474__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5475__auto__)){
return this__5474__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5475__auto__,(0)),cljs.core._nth(entry__5475__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5474__auto____$1,entry__5475__auto__);
}
}));

(shadow.test.diff.Mismatch.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"expected","expected",-1070764772,null),new cljs.core.Symbol(null,"actual","actual",1747837890,null)], null);
}));

(shadow.test.diff.Mismatch.cljs$lang$type = true);

(shadow.test.diff.Mismatch.cljs$lang$ctorPrSeq = (function (this__5515__auto__){
return (new cljs.core.List(null,"shadow.test.diff/Mismatch",null,(1),null));
}));

(shadow.test.diff.Mismatch.cljs$lang$ctorPrWriter = (function (this__5515__auto__,writer__5516__auto__){
return cljs.core._write(writer__5516__auto__,"shadow.test.diff/Mismatch");
}));

/**
 * Positional factory function for shadow.test.diff/Mismatch.
 */
shadow.test.diff.__GT_Mismatch = (function shadow$test$diff$__GT_Mismatch(expected,actual){
return (new shadow.test.diff.Mismatch(expected,actual,null,null,null));
});

/**
 * Factory function for shadow.test.diff/Mismatch, taking a map of keywords to field values.
 */
shadow.test.diff.map__GT_Mismatch = (function shadow$test$diff$map__GT_Mismatch(G__80593){
var extmap__5511__auto__ = (function (){var G__80632 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__80593,new cljs.core.Keyword(null,"expected","expected",1583670997),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"actual","actual",107306363)], 0));
if(cljs.core.record_QMARK_(G__80593)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__80632);
} else {
return G__80632;
}
})();
return (new shadow.test.diff.Mismatch(new cljs.core.Keyword(null,"expected","expected",1583670997).cljs$core$IFn$_invoke$arity$1(G__80593),new cljs.core.Keyword(null,"actual","actual",107306363).cljs$core$IFn$_invoke$arity$1(G__80593),null,cljs.core.not_empty(extmap__5511__auto__),null));
});


/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.test.diff.Missing = (function (expected,__meta,__extmap,__hash){
this.expected = expected;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.test.diff.Missing.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5469__auto__,k__5470__auto__){
var self__ = this;
var this__5469__auto____$1 = this;
return this__5469__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5470__auto__,null);
}));

(shadow.test.diff.Missing.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5471__auto__,k80634,else__5472__auto__){
var self__ = this;
var this__5471__auto____$1 = this;
var G__80662 = k80634;
var G__80662__$1 = (((G__80662 instanceof cljs.core.Keyword))?G__80662.fqn:null);
switch (G__80662__$1) {
case "expected":
return self__.expected;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k80634,else__5472__auto__);

}
}));

(shadow.test.diff.Missing.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5489__auto__,f__5490__auto__,init__5491__auto__){
var self__ = this;
var this__5489__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5492__auto__,p__80663){
var vec__80664 = p__80663;
var k__5493__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80664,(0),null);
var v__5494__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80664,(1),null);
return (f__5490__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5490__auto__.cljs$core$IFn$_invoke$arity$3(ret__5492__auto__,k__5493__auto__,v__5494__auto__) : f__5490__auto__.call(null,ret__5492__auto__,k__5493__auto__,v__5494__auto__));
}),init__5491__auto__,this__5489__auto____$1);
}));

(shadow.test.diff.Missing.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5484__auto__,writer__5485__auto__,opts__5486__auto__){
var self__ = this;
var this__5484__auto____$1 = this;
var pr_pair__5487__auto__ = (function (keyval__5488__auto__){
return cljs.core.pr_sequential_writer(writer__5485__auto__,cljs.core.pr_writer,""," ","",opts__5486__auto__,keyval__5488__auto__);
});
return cljs.core.pr_sequential_writer(writer__5485__auto__,pr_pair__5487__auto__,"#shadow.test.diff.Missing{",", ","}",opts__5486__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"expected","expected",1583670997),self__.expected],null))], null),self__.__extmap));
}));

(shadow.test.diff.Missing.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__80633){
var self__ = this;
var G__80633__$1 = this;
return (new cljs.core.RecordIter((0),G__80633__$1,1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"expected","expected",1583670997)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.test.diff.Missing.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5467__auto__){
var self__ = this;
var this__5467__auto____$1 = this;
return self__.__meta;
}));

(shadow.test.diff.Missing.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5464__auto__){
var self__ = this;
var this__5464__auto____$1 = this;
return (new shadow.test.diff.Missing(self__.expected,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.test.diff.Missing.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5473__auto__){
var self__ = this;
var this__5473__auto____$1 = this;
return (1 + cljs.core.count(self__.__extmap));
}));

(shadow.test.diff.Missing.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5465__auto__){
var self__ = this;
var this__5465__auto____$1 = this;
var h__5272__auto__ = self__.__hash;
if((!((h__5272__auto__ == null)))){
return h__5272__auto__;
} else {
var h__5272__auto____$1 = (function (coll__5466__auto__){
return (-1567889673 ^ cljs.core.hash_unordered_coll(coll__5466__auto__));
})(this__5465__auto____$1);
(self__.__hash = h__5272__auto____$1);

return h__5272__auto____$1;
}
}));

(shadow.test.diff.Missing.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this80635,other80636){
var self__ = this;
var this80635__$1 = this;
return (((!((other80636 == null)))) && ((((this80635__$1.constructor === other80636.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this80635__$1.expected,other80636.expected)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this80635__$1.__extmap,other80636.__extmap)))))));
}));

(shadow.test.diff.Missing.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5479__auto__,k__5480__auto__){
var self__ = this;
var this__5479__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"expected","expected",1583670997),null], null), null),k__5480__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5479__auto____$1),self__.__meta),k__5480__auto__);
} else {
return (new shadow.test.diff.Missing(self__.expected,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5480__auto__)),null));
}
}));

(shadow.test.diff.Missing.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5476__auto__,k80634){
var self__ = this;
var this__5476__auto____$1 = this;
var G__80718 = k80634;
var G__80718__$1 = (((G__80718 instanceof cljs.core.Keyword))?G__80718.fqn:null);
switch (G__80718__$1) {
case "expected":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k80634);

}
}));

(shadow.test.diff.Missing.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5477__auto__,k__5478__auto__,G__80633){
var self__ = this;
var this__5477__auto____$1 = this;
var pred__80719 = cljs.core.keyword_identical_QMARK_;
var expr__80720 = k__5478__auto__;
if(cljs.core.truth_((pred__80719.cljs$core$IFn$_invoke$arity$2 ? pred__80719.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expected","expected",1583670997),expr__80720) : pred__80719.call(null,new cljs.core.Keyword(null,"expected","expected",1583670997),expr__80720)))){
return (new shadow.test.diff.Missing(G__80633,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.test.diff.Missing(self__.expected,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5478__auto__,G__80633),null));
}
}));

(shadow.test.diff.Missing.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5482__auto__){
var self__ = this;
var this__5482__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"expected","expected",1583670997),self__.expected,null))], null),self__.__extmap));
}));

(shadow.test.diff.Missing.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5468__auto__,G__80633){
var self__ = this;
var this__5468__auto____$1 = this;
return (new shadow.test.diff.Missing(self__.expected,G__80633,self__.__extmap,self__.__hash));
}));

(shadow.test.diff.Missing.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5474__auto__,entry__5475__auto__){
var self__ = this;
var this__5474__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5475__auto__)){
return this__5474__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5475__auto__,(0)),cljs.core._nth(entry__5475__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5474__auto____$1,entry__5475__auto__);
}
}));

(shadow.test.diff.Missing.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"expected","expected",-1070764772,null)], null);
}));

(shadow.test.diff.Missing.cljs$lang$type = true);

(shadow.test.diff.Missing.cljs$lang$ctorPrSeq = (function (this__5515__auto__){
return (new cljs.core.List(null,"shadow.test.diff/Missing",null,(1),null));
}));

(shadow.test.diff.Missing.cljs$lang$ctorPrWriter = (function (this__5515__auto__,writer__5516__auto__){
return cljs.core._write(writer__5516__auto__,"shadow.test.diff/Missing");
}));

/**
 * Positional factory function for shadow.test.diff/Missing.
 */
shadow.test.diff.__GT_Missing = (function shadow$test$diff$__GT_Missing(expected){
return (new shadow.test.diff.Missing(expected,null,null,null));
});

/**
 * Factory function for shadow.test.diff/Missing, taking a map of keywords to field values.
 */
shadow.test.diff.map__GT_Missing = (function shadow$test$diff$map__GT_Missing(G__80637){
var extmap__5511__auto__ = (function (){var G__80723 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__80637,new cljs.core.Keyword(null,"expected","expected",1583670997));
if(cljs.core.record_QMARK_(G__80637)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__80723);
} else {
return G__80723;
}
})();
return (new shadow.test.diff.Missing(new cljs.core.Keyword(null,"expected","expected",1583670997).cljs$core$IFn$_invoke$arity$1(G__80637),null,cljs.core.not_empty(extmap__5511__auto__),null));
});


/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.test.diff.Unexpected = (function (actual,__meta,__extmap,__hash){
this.actual = actual;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.test.diff.Unexpected.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5469__auto__,k__5470__auto__){
var self__ = this;
var this__5469__auto____$1 = this;
return this__5469__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5470__auto__,null);
}));

(shadow.test.diff.Unexpected.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5471__auto__,k80737,else__5472__auto__){
var self__ = this;
var this__5471__auto____$1 = this;
var G__80760 = k80737;
var G__80760__$1 = (((G__80760 instanceof cljs.core.Keyword))?G__80760.fqn:null);
switch (G__80760__$1) {
case "actual":
return self__.actual;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k80737,else__5472__auto__);

}
}));

(shadow.test.diff.Unexpected.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5489__auto__,f__5490__auto__,init__5491__auto__){
var self__ = this;
var this__5489__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5492__auto__,p__80761){
var vec__80762 = p__80761;
var k__5493__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80762,(0),null);
var v__5494__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80762,(1),null);
return (f__5490__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5490__auto__.cljs$core$IFn$_invoke$arity$3(ret__5492__auto__,k__5493__auto__,v__5494__auto__) : f__5490__auto__.call(null,ret__5492__auto__,k__5493__auto__,v__5494__auto__));
}),init__5491__auto__,this__5489__auto____$1);
}));

(shadow.test.diff.Unexpected.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5484__auto__,writer__5485__auto__,opts__5486__auto__){
var self__ = this;
var this__5484__auto____$1 = this;
var pr_pair__5487__auto__ = (function (keyval__5488__auto__){
return cljs.core.pr_sequential_writer(writer__5485__auto__,cljs.core.pr_writer,""," ","",opts__5486__auto__,keyval__5488__auto__);
});
return cljs.core.pr_sequential_writer(writer__5485__auto__,pr_pair__5487__auto__,"#shadow.test.diff.Unexpected{",", ","}",opts__5486__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"actual","actual",107306363),self__.actual],null))], null),self__.__extmap));
}));

(shadow.test.diff.Unexpected.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__80736){
var self__ = this;
var G__80736__$1 = this;
return (new cljs.core.RecordIter((0),G__80736__$1,1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"actual","actual",107306363)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.test.diff.Unexpected.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5467__auto__){
var self__ = this;
var this__5467__auto____$1 = this;
return self__.__meta;
}));

(shadow.test.diff.Unexpected.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5464__auto__){
var self__ = this;
var this__5464__auto____$1 = this;
return (new shadow.test.diff.Unexpected(self__.actual,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.test.diff.Unexpected.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5473__auto__){
var self__ = this;
var this__5473__auto____$1 = this;
return (1 + cljs.core.count(self__.__extmap));
}));

(shadow.test.diff.Unexpected.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5465__auto__){
var self__ = this;
var this__5465__auto____$1 = this;
var h__5272__auto__ = self__.__hash;
if((!((h__5272__auto__ == null)))){
return h__5272__auto__;
} else {
var h__5272__auto____$1 = (function (coll__5466__auto__){
return (1684203106 ^ cljs.core.hash_unordered_coll(coll__5466__auto__));
})(this__5465__auto____$1);
(self__.__hash = h__5272__auto____$1);

return h__5272__auto____$1;
}
}));

(shadow.test.diff.Unexpected.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this80738,other80739){
var self__ = this;
var this80738__$1 = this;
return (((!((other80739 == null)))) && ((((this80738__$1.constructor === other80739.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this80738__$1.actual,other80739.actual)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this80738__$1.__extmap,other80739.__extmap)))))));
}));

(shadow.test.diff.Unexpected.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5479__auto__,k__5480__auto__){
var self__ = this;
var this__5479__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"actual","actual",107306363),null], null), null),k__5480__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5479__auto____$1),self__.__meta),k__5480__auto__);
} else {
return (new shadow.test.diff.Unexpected(self__.actual,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5480__auto__)),null));
}
}));

(shadow.test.diff.Unexpected.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5476__auto__,k80737){
var self__ = this;
var this__5476__auto____$1 = this;
var G__80815 = k80737;
var G__80815__$1 = (((G__80815 instanceof cljs.core.Keyword))?G__80815.fqn:null);
switch (G__80815__$1) {
case "actual":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k80737);

}
}));

(shadow.test.diff.Unexpected.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5477__auto__,k__5478__auto__,G__80736){
var self__ = this;
var this__5477__auto____$1 = this;
var pred__80819 = cljs.core.keyword_identical_QMARK_;
var expr__80820 = k__5478__auto__;
if(cljs.core.truth_((pred__80819.cljs$core$IFn$_invoke$arity$2 ? pred__80819.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"actual","actual",107306363),expr__80820) : pred__80819.call(null,new cljs.core.Keyword(null,"actual","actual",107306363),expr__80820)))){
return (new shadow.test.diff.Unexpected(G__80736,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.test.diff.Unexpected(self__.actual,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5478__auto__,G__80736),null));
}
}));

(shadow.test.diff.Unexpected.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5482__auto__){
var self__ = this;
var this__5482__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"actual","actual",107306363),self__.actual,null))], null),self__.__extmap));
}));

(shadow.test.diff.Unexpected.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5468__auto__,G__80736){
var self__ = this;
var this__5468__auto____$1 = this;
return (new shadow.test.diff.Unexpected(self__.actual,G__80736,self__.__extmap,self__.__hash));
}));

(shadow.test.diff.Unexpected.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5474__auto__,entry__5475__auto__){
var self__ = this;
var this__5474__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5475__auto__)){
return this__5474__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5475__auto__,(0)),cljs.core._nth(entry__5475__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5474__auto____$1,entry__5475__auto__);
}
}));

(shadow.test.diff.Unexpected.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"actual","actual",1747837890,null)], null);
}));

(shadow.test.diff.Unexpected.cljs$lang$type = true);

(shadow.test.diff.Unexpected.cljs$lang$ctorPrSeq = (function (this__5515__auto__){
return (new cljs.core.List(null,"shadow.test.diff/Unexpected",null,(1),null));
}));

(shadow.test.diff.Unexpected.cljs$lang$ctorPrWriter = (function (this__5515__auto__,writer__5516__auto__){
return cljs.core._write(writer__5516__auto__,"shadow.test.diff/Unexpected");
}));

/**
 * Positional factory function for shadow.test.diff/Unexpected.
 */
shadow.test.diff.__GT_Unexpected = (function shadow$test$diff$__GT_Unexpected(actual){
return (new shadow.test.diff.Unexpected(actual,null,null,null));
});

/**
 * Factory function for shadow.test.diff/Unexpected, taking a map of keywords to field values.
 */
shadow.test.diff.map__GT_Unexpected = (function shadow$test$diff$map__GT_Unexpected(G__80741){
var extmap__5511__auto__ = (function (){var G__80825 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__80741,new cljs.core.Keyword(null,"actual","actual",107306363));
if(cljs.core.record_QMARK_(G__80741)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__80825);
} else {
return G__80825;
}
})();
return (new shadow.test.diff.Unexpected(new cljs.core.Keyword(null,"actual","actual",107306363).cljs$core$IFn$_invoke$arity$1(G__80741),null,cljs.core.not_empty(extmap__5511__auto__),null));
});

/**
 * returns actual with every difference to expected replaced by Mismatch/Missing/Unexpected
 */
shadow.test.diff.diff = (function shadow$test$diff$diff(expected,actual){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(expected,actual)){
return actual;
} else {
if((function (){var and__5160__auto__ = cljs.core.map_QMARK_(expected);
if(and__5160__auto__){
var and__5160__auto____$1 = cljs.core.map_QMARK_(actual);
if(and__5160__auto____$1){
if(cljs.core.record_QMARK_(expected)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.type(expected),cljs.core.type(actual));
} else {
return (!(cljs.core.record_QMARK_(actual)));
}
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})()){
var all_keys = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.keys(actual)),cljs.core.remove.cljs$core$IFn$_invoke$arity$1((function (p1__80829_SHARP_){
return cljs.core.contains_QMARK_(actual,p1__80829_SHARP_);
})),cljs.core.keys(expected));
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,k){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,k,(((!(cljs.core.contains_QMARK_(actual,k))))?shadow.test.diff.__GT_Missing(cljs.core.get.cljs$core$IFn$_invoke$arity$2(expected,k)):(((!(cljs.core.contains_QMARK_(expected,k))))?shadow.test.diff.__GT_Unexpected(cljs.core.get.cljs$core$IFn$_invoke$arity$2(actual,k)):(function (){var G__80835 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(expected,k);
var G__80836 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(actual,k);
return (shadow.test.diff.diff.cljs$core$IFn$_invoke$arity$2 ? shadow.test.diff.diff.cljs$core$IFn$_invoke$arity$2(G__80835,G__80836) : shadow.test.diff.diff.call(null,G__80835,G__80836));
})()
)));
}),((cljs.core.record_QMARK_(actual))?actual:cljs.core.PersistentArrayMap.EMPTY),all_keys);
} else {
if(((cljs.core.sequential_QMARK_(expected)) && (cljs.core.sequential_QMARK_(actual)))){
var items = (function (){var e = cljs.core.seq(expected);
var a = cljs.core.seq(actual);
var out = cljs.core.PersistentVector.EMPTY;
while(true){
if(((e) && (a))){
var G__81008 = cljs.core.next(e);
var G__81009 = cljs.core.next(a);
var G__81010 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(out,(function (){var G__80840 = cljs.core.first(e);
var G__80841 = cljs.core.first(a);
return (shadow.test.diff.diff.cljs$core$IFn$_invoke$arity$2 ? shadow.test.diff.diff.cljs$core$IFn$_invoke$arity$2(G__80840,G__80841) : shadow.test.diff.diff.call(null,G__80840,G__80841));
})());
e = G__81008;
a = G__81009;
out = G__81010;
continue;
} else {
if(e){
var G__81011 = cljs.core.next(e);
var G__81012 = null;
var G__81013 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(out,shadow.test.diff.__GT_Missing(cljs.core.first(e)));
e = G__81011;
a = G__81012;
out = G__81013;
continue;
} else {
if(a){
var G__81014 = null;
var G__81015 = cljs.core.next(a);
var G__81016 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(out,shadow.test.diff.__GT_Unexpected(cljs.core.first(a)));
e = G__81014;
a = G__81015;
out = G__81016;
continue;
} else {
return out;

}
}
}
break;
}
})();
if(cljs.core.vector_QMARK_(actual)){
return items;
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.list,items);
}
} else {
if(((cljs.core.set_QMARK_(expected)) && (cljs.core.set_QMARK_(actual)))){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.filter.cljs$core$IFn$_invoke$arity$1((function (p1__80830_SHARP_){
return cljs.core.contains_QMARK_(expected,p1__80830_SHARP_);
})),actual),cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.remove.cljs$core$IFn$_invoke$arity$1((function (p1__80831_SHARP_){
return cljs.core.contains_QMARK_(actual,p1__80831_SHARP_);
})),cljs.core.map.cljs$core$IFn$_invoke$arity$1(shadow.test.diff.__GT_Missing)),expected),cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.remove.cljs$core$IFn$_invoke$arity$1((function (p1__80832_SHARP_){
return cljs.core.contains_QMARK_(expected,p1__80832_SHARP_);
})),cljs.core.map.cljs$core$IFn$_invoke$arity$1(shadow.test.diff.__GT_Unexpected)),actual);
} else {
return shadow.test.diff.__GT_Mismatch(expected,actual);

}
}
}
}
});
/**
 * name of a record, eg. "matcher-combinators.model.Mismatch"
 * 
 * (pr-str (type x)) doesn't work in :advanced builds, but the printer of a record
 * contains its name as a string, so that is used instead. never prints more than the name.
 */
shadow.test.diff.record_name = (function shadow$test$diff$record_name(x){
var s = (function (){var _STAR_print_length_STAR__orig_val__80842 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__80843 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_length_STAR__temp_val__80844 = (0);
var _STAR_print_level_STAR__temp_val__80845 = null;
(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__80844);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__80845);

try{return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([x], 0));
}finally {(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__80843);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__80842);
}})();
var idx = clojure.string.index_of.cljs$core$IFn$_invoke$arity$2(s,"{");
if(cljs.core.truth_((function (){var and__5160__auto__ = clojure.string.starts_with_QMARK_(s,"#");
if(and__5160__auto__){
return idx;
} else {
return and__5160__auto__;
}
})())){
return cljs.core.subs.cljs$core$IFn$_invoke$arity$3(s,(1),idx);
} else {
return null;
}
});
/**
 * readable type name, the same in dev and release builds
 */
shadow.test.diff.describe_type = (function shadow$test$diff$describe_type(x){
if((x == null)){
return null;
} else {
if(cljs.core.record_QMARK_(x)){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(shadow.test.diff.record_name(x));
} else {
if(cljs.core.map_QMARK_(x)){
return new cljs.core.Symbol(null,"map","map",-1282745308,null);
} else {
if(cljs.core.vector_QMARK_(x)){
return new cljs.core.Symbol(null,"vector","vector",-751469611,null);
} else {
if(cljs.core.set_QMARK_(x)){
return new cljs.core.Symbol(null,"set","set",1945134081,null);
} else {
if(cljs.core.seq_QMARK_(x)){
return new cljs.core.Symbol(null,"seq","seq",-177272256,null);
} else {
if(typeof x === 'string'){
return new cljs.core.Symbol(null,"string","string",-349010059,null);
} else {
if(typeof x === 'number'){
return new cljs.core.Symbol(null,"number","number",-1084057331,null);
} else {
if((x instanceof cljs.core.Keyword)){
return new cljs.core.Symbol(null,"keyword","keyword",-1843046022,null);
} else {
if((x instanceof cljs.core.Symbol)){
return new cljs.core.Symbol(null,"symbol","symbol",601958831,null);
} else {
if(cljs.core.boolean_QMARK_(x)){
return new cljs.core.Symbol(null,"boolean","boolean",-278886877,null);
} else {
if(cljs.core.fn_QMARK_(x)){
return new cljs.core.Symbol(null,"function","function",-486723946,null);
} else {
if(cljs.core.truth_(cljs.core.array_QMARK_(x))){
return new cljs.core.Symbol(null,"array","array",-440182315,null);
} else {
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.type(x)], 0)));

}
}
}
}
}
}
}
}
}
}
}
}
}
});
/**
 * returns [expected actual] if the report is for a failed (is (= expected actual))
 */
shadow.test.diff.equality_args = (function shadow$test$diff$equality_args(p__80850){
var map__80851 = p__80850;
var map__80851__$1 = cljs.core.__destructure_map(map__80851);
var report = map__80851__$1;
var actual = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80851__$1,new cljs.core.Keyword(null,"actual","actual",107306363));
if(((cljs.core.seq_QMARK_(actual)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"not","not",1044554643,null),cljs.core.first(actual))))){
var form = cljs.core.second(actual);
if(((cljs.core.seq_QMARK_(form)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"=","=",-1501502141,null),cljs.core.first(form))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((3),cljs.core.count(form))))))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.nth.cljs$core$IFn$_invoke$arity$2(form,(1)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(form,(2))], null);
} else {
return null;
}
} else {
return null;
}
});
/**
 * returns the diff for a :fail report if possible, nil otherwise
 */
shadow.test.diff.report_diff = (function shadow$test$diff$report_diff(report){
if(cljs.core.contains_QMARK_(report,new cljs.core.Keyword(null,"markup","markup",2143234544))){
return new cljs.core.Keyword(null,"markup","markup",2143234544).cljs$core$IFn$_invoke$arity$1(report);
} else {
var temp__5829__auto__ = shadow.test.diff.equality_args(report);
if((temp__5829__auto__ == null)){
return null;
} else {
var vec__80855 = temp__5829__auto__;
var expected = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80855,(0),null);
var actual = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80855,(1),null);
return shadow.test.diff.diff(expected,actual);
}

}
});
shadow.test.diff._STAR_width_STAR_ = (100);
shadow.test.diff._STAR_max_items_STAR_ = (250);

/**
* @constructor
*/
shadow.test.diff.Marked = (function (kind,value){
this.kind = kind;
this.value = value;
});

(shadow.test.diff.Marked.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"kind","kind",923265724,null),new cljs.core.Symbol(null,"value","value",1946509744,null)], null);
}));

(shadow.test.diff.Marked.cljs$lang$type = true);

(shadow.test.diff.Marked.cljs$lang$ctorStr = "shadow.test.diff/Marked");

(shadow.test.diff.Marked.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.test.diff/Marked");
}));

/**
 * Positional factory function for shadow.test.diff/Marked.
 */
shadow.test.diff.__GT_Marked = (function shadow$test$diff$__GT_Marked(kind,value){
return (new shadow.test.diff.Marked(kind,value));
});


/**
* @constructor
*/
shadow.test.diff.Ellipsis = (function (){
});

(shadow.test.diff.Ellipsis.getBasis = (function (){
return cljs.core.PersistentVector.EMPTY;
}));

(shadow.test.diff.Ellipsis.cljs$lang$type = true);

(shadow.test.diff.Ellipsis.cljs$lang$ctorStr = "shadow.test.diff/Ellipsis");

(shadow.test.diff.Ellipsis.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.test.diff/Ellipsis");
}));

/**
 * Positional factory function for shadow.test.diff/Ellipsis.
 */
shadow.test.diff.__GT_Ellipsis = (function shadow$test$diff$__GT_Ellipsis(){
return (new shadow.test.diff.Ellipsis());
});

shadow.test.diff.ellipsis = (new shadow.test.diff.Ellipsis());
shadow.test.diff.mark = (function shadow$test$diff$mark(kind,value){
return (new shadow.test.diff.Marked(kind,value));
});
shadow.test.diff.mismatch_form = (function shadow$test$diff$mismatch_form(expected,actual){
return (new cljs.core.List(null,new cljs.core.Symbol(null,"mismatch","mismatch",1743845144,null),(new cljs.core.List(null,(new cljs.core.List(null,new cljs.core.Symbol(null,"expected","expected",-1070764772,null),(new cljs.core.List(null,shadow.test.diff.mark(new cljs.core.Keyword(null,"expected","expected",1583670997),expected),null,(1),null)),(2),null)),(new cljs.core.List(null,(new cljs.core.List(null,new cljs.core.Symbol(null,"actual","actual",1747837890,null),(new cljs.core.List(null,shadow.test.diff.mark(new cljs.core.Keyword(null,"actual","actual",107306363),actual),null,(1),null)),(2),null)),null,(1),null)),(2),null)),(3),null));
});
/**
 * converts mismatch records into forms that print like they would in matcher-combinators
 */
shadow.test.diff.node__GT_form = (function shadow$test$diff$node__GT_form(x){
if((!(cljs.core.record_QMARK_(x)))){
return null;
} else {
if((x instanceof shadow.test.diff.Mismatch)){
return shadow.test.diff.mismatch_form(x.expected,x.actual);
} else {
if((x instanceof shadow.test.diff.Missing)){
return (new cljs.core.List(null,new cljs.core.Symbol(null,"missing","missing",2003039296,null),(new cljs.core.List(null,shadow.test.diff.mark(new cljs.core.Keyword(null,"missing","missing",362507769),x.expected),null,(1),null)),(2),null));
} else {
if((x instanceof shadow.test.diff.Unexpected)){
return (new cljs.core.List(null,new cljs.core.Symbol(null,"unexpected","unexpected",502779103,null),(new cljs.core.List(null,shadow.test.diff.mark(new cljs.core.Keyword(null,"unexpected","unexpected",-1137752424),x.actual),null,(1),null)),(2),null));
} else {
var G__80861 = shadow.test.diff.record_name(x);
switch (G__80861) {
case "matcher-combinators.model.Mismatch":
return shadow.test.diff.mismatch_form(new cljs.core.Keyword(null,"expected","expected",1583670997).cljs$core$IFn$_invoke$arity$1(x),new cljs.core.Keyword(null,"actual","actual",107306363).cljs$core$IFn$_invoke$arity$1(x));

break;
case "matcher-combinators.model.ExpectedMismatch":
return (new cljs.core.List(null,new cljs.core.Symbol(null,"mismatch","mismatch",1743845144,null),(new cljs.core.List(null,shadow.test.diff.mark(new cljs.core.Keyword(null,"expected","expected",1583670997),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1("expected mismatch from:")),(new cljs.core.List(null,shadow.test.diff.mark(new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"expected","expected",1583670997).cljs$core$IFn$_invoke$arity$1(x)),(new cljs.core.List(null,(new cljs.core.List(null,new cljs.core.Symbol(null,"actual","actual",1747837890,null),(new cljs.core.List(null,shadow.test.diff.mark(new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"actual","actual",107306363).cljs$core$IFn$_invoke$arity$1(x)),null,(1),null)),(2),null)),null,(1),null)),(2),null)),(3),null)),(4),null));

break;
case "matcher-combinators.model.Missing":
return (new cljs.core.List(null,new cljs.core.Symbol(null,"missing","missing",2003039296,null),(new cljs.core.List(null,shadow.test.diff.mark(new cljs.core.Keyword(null,"missing","missing",362507769),new cljs.core.Keyword(null,"expected","expected",1583670997).cljs$core$IFn$_invoke$arity$1(x)),null,(1),null)),(2),null));

break;
case "matcher-combinators.model.Unexpected":
return (new cljs.core.List(null,new cljs.core.Symbol(null,"unexpected","unexpected",502779103,null),(new cljs.core.List(null,shadow.test.diff.mark(new cljs.core.Keyword(null,"unexpected","unexpected",-1137752424),new cljs.core.Keyword(null,"actual","actual",107306363).cljs$core$IFn$_invoke$arity$1(x)),null,(1),null)),(2),null));

break;
case "matcher-combinators.model.TypeMismatch":
return (new cljs.core.List(null,new cljs.core.Symbol(null,"mismatch","mismatch",1743845144,null),(new cljs.core.List(null,(new cljs.core.List(null,new cljs.core.Symbol(null,"expected","expected",-1070764772,null),(new cljs.core.List(null,shadow.test.diff.mark(new cljs.core.Keyword(null,"expected","expected",1583670997),shadow.test.diff.describe_type(new cljs.core.Keyword(null,"expected","expected",1583670997).cljs$core$IFn$_invoke$arity$1(x))),null,(1),null)),(2),null)),(new cljs.core.List(null,(new cljs.core.List(null,new cljs.core.Symbol(null,"actual","actual",1747837890,null),(new cljs.core.List(null,shadow.test.diff.mark(new cljs.core.Keyword(null,"actual","actual",107306363),shadow.test.diff.describe_type(new cljs.core.Keyword(null,"actual","actual",107306363).cljs$core$IFn$_invoke$arity$1(x))),null,(1),null)),(2),null)),null,(1),null)),(2),null)),(3),null));

break;
case "matcher-combinators.model.InvalidMatcherType":
return (new cljs.core.List(null,new cljs.core.Symbol(null,"invalid-matcher-input","invalid-matcher-input",-1293906063,null),(new cljs.core.List(null,shadow.test.diff.mark(new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"expected-type-msg","expected-type-msg",-1708159764).cljs$core$IFn$_invoke$arity$1(x)),(new cljs.core.List(null,shadow.test.diff.mark(new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"provided","provided",-1493091365).cljs$core$IFn$_invoke$arity$1(x)),null,(1),null)),(2),null)),(3),null));

break;
case "matcher-combinators.model.InvalidMatcherContext":
return (new cljs.core.List(null,new cljs.core.Symbol(null,"invalid-matcher-context","invalid-matcher-context",-874287958,null),(new cljs.core.List(null,shadow.test.diff.mark(new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002).cljs$core$IFn$_invoke$arity$1(x)),null,(1),null)),(2),null));

break;
case "matcher-combinators.printer.EllisionMarker":
return new cljs.core.Symbol(null,"...","...",-1926939749,null);

break;
case "matcher-combinators.printer.EmptyMarker":
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1("");

break;
default:
return null;

}

}
}
}
}
});
shadow.test.diff.contains_diff_QMARK_ = (function shadow$test$diff$contains_diff_QMARK_(x){
if((x instanceof shadow.test.diff.Marked)){
return false;
} else {
if((!((shadow.test.diff.node__GT_form(x) == null)))){
return true;
} else {
if(cljs.core.map_QMARK_(x)){
return cljs.core.some((function (p__80866){
var vec__80867 = p__80866;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80867,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80867,(1),null);
var or__5162__auto__ = (shadow.test.diff.contains_diff_QMARK_.cljs$core$IFn$_invoke$arity$1 ? shadow.test.diff.contains_diff_QMARK_.cljs$core$IFn$_invoke$arity$1(k) : shadow.test.diff.contains_diff_QMARK_.call(null,k));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (shadow.test.diff.contains_diff_QMARK_.cljs$core$IFn$_invoke$arity$1 ? shadow.test.diff.contains_diff_QMARK_.cljs$core$IFn$_invoke$arity$1(v) : shadow.test.diff.contains_diff_QMARK_.call(null,v));
}
}),x);
} else {
if(cljs.core.coll_QMARK_(x)){
return cljs.core.some(shadow.test.diff.contains_diff_QMARK_,cljs.core.take.cljs$core$IFn$_invoke$arity$2((10000),x));
} else {
return false;

}
}
}
}
});
/**
 * truncates long collections, unless that would hide a mismatch
 */
shadow.test.diff.limit = (function shadow$test$diff$limit(items){
var tail = cljs.core.drop.cljs$core$IFn$_invoke$arity$2(shadow.test.diff._STAR_max_items_STAR_,items);
if(cljs.core.truth_((function (){var or__5162__auto__ = cljs.core.empty_QMARK_(tail);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return cljs.core.some(shadow.test.diff.contains_diff_QMARK_,cljs.core.take.cljs$core$IFn$_invoke$arity$2((10000),tail));
}
})())){
return items;
} else {
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.take.cljs$core$IFn$_invoke$arity$2(shadow.test.diff._STAR_max_items_STAR_,items),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [shadow.test.diff.ellipsis], null));
}
});
/**
 * hash maps have no meaningful order, sorting makes larger maps easier to scan
 */
shadow.test.diff.sorted_entries = (function shadow$test$diff$sorted_entries(m){
if((((cljs.core.count(m) <= (8))) || (cljs.core.sorted_QMARK_(m)))){
return m;
} else {
var ks = cljs.core.keys(m);
if(((cljs.core.every_QMARK_(cljs.core.keyword_QMARK_,ks)) || (((cljs.core.every_QMARK_(cljs.core.string_QMARK_,ks)) || (((cljs.core.every_QMARK_(cljs.core.number_QMARK_,ks)) || (cljs.core.every_QMARK_(cljs.core.symbol_QMARK_,ks)))))))){
return cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.key,m);
} else {
return m;
}
}
});
shadow.test.diff.coll_parts = (function shadow$test$diff$coll_parts(x){
if(cljs.core.record_QMARK_(x)){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"open","open",-1763596448),(""+"#"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(shadow.test.diff.record_name(x))+"{"),new cljs.core.Keyword(null,"close","close",1835149582),"}",new cljs.core.Keyword(null,"entries","entries",-86943161),shadow.test.diff.limit(x)], null);
} else {
if(cljs.core.map_QMARK_(x)){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"open","open",-1763596448),"{",new cljs.core.Keyword(null,"close","close",1835149582),"}",new cljs.core.Keyword(null,"entries","entries",-86943161),shadow.test.diff.limit(shadow.test.diff.sorted_entries(x))], null);
} else {
if(cljs.core.vector_QMARK_(x)){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"open","open",-1763596448),"[",new cljs.core.Keyword(null,"close","close",1835149582),"]",new cljs.core.Keyword(null,"items","items",1031954938),shadow.test.diff.limit(x)], null);
} else {
if(cljs.core.set_QMARK_(x)){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"open","open",-1763596448),"#{",new cljs.core.Keyword(null,"close","close",1835149582),"}",new cljs.core.Keyword(null,"items","items",1031954938),shadow.test.diff.limit(x)], null);
} else {
if(cljs.core.seq_QMARK_(x)){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"open","open",-1763596448),"(",new cljs.core.Keyword(null,"close","close",1835149582),")",new cljs.core.Keyword(null,"items","items",1031954938),shadow.test.diff.limit(x)], null);
} else {
return null;

}
}
}
}
}
});
shadow.test.diff.push_BANG_ = (function shadow$test$diff$push_BANG_(segs,kind,s){
return segs.push((cljs.core.truth_(kind)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [kind,s], null):s));
});
shadow.test.diff.leaf_str = (function shadow$test$diff$leaf_str(x){
if((x === shadow.test.diff.ellipsis)){
return "...";
} else {
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([x], 0));
}
});
/**
 * renders x on a single line, returns the remaining budget, negative if it didn't fit
 */
shadow.test.diff.flat_BANG_ = (function shadow$test$diff$flat_BANG_(segs,x,budget,kind){
if((budget < (0))){
return budget;
} else {
if((x instanceof shadow.test.diff.Marked)){
var G__80876 = segs;
var G__80877 = x.value;
var G__80878 = budget;
var G__80879 = x.kind;
return (shadow.test.diff.flat_BANG_.cljs$core$IFn$_invoke$arity$4 ? shadow.test.diff.flat_BANG_.cljs$core$IFn$_invoke$arity$4(G__80876,G__80877,G__80878,G__80879) : shadow.test.diff.flat_BANG_.call(null,G__80876,G__80877,G__80878,G__80879));
} else {
var temp__5827__auto__ = shadow.test.diff.node__GT_form(x);
if((temp__5827__auto__ == null)){
var temp__5827__auto____$1 = shadow.test.diff.coll_parts(x);
if((temp__5827__auto____$1 == null)){
var s = shadow.test.diff.leaf_str(x);
shadow.test.diff.push_BANG_(segs,kind,s);

return (budget - ((s).length));
} else {
var map__80885 = temp__5827__auto____$1;
var map__80885__$1 = cljs.core.__destructure_map(map__80885);
var open = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80885__$1,new cljs.core.Keyword(null,"open","open",-1763596448));
var close = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80885__$1,new cljs.core.Keyword(null,"close","close",1835149582));
var entries = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80885__$1,new cljs.core.Keyword(null,"entries","entries",-86943161));
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80885__$1,new cljs.core.Keyword(null,"items","items",1031954938));
shadow.test.diff.push_BANG_(segs,kind,open);

var budget__$1 = (budget - cljs.core.count(open));
var todo = cljs.core.seq((function (){var or__5162__auto__ = entries;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return items;
}
})());
var first_QMARK_ = true;
while(true){
if((budget__$1 < (0))){
return budget__$1;
} else {
if((todo == null)){
shadow.test.diff.push_BANG_(segs,kind,close);

return (budget__$1 - cljs.core.count(close));
} else {
var sep = (cljs.core.truth_(entries)?", ":" ");
var budget__$2 = ((first_QMARK_)?budget__$1:(function (){
shadow.test.diff.push_BANG_(segs,kind,sep);

return (budget__$1 - ((sep).length));
})()
);
var item = cljs.core.first(todo);
var budget__$3 = (cljs.core.truth_((function (){var and__5160__auto__ = entries;
if(cljs.core.truth_(and__5160__auto__)){
return (!((item === shadow.test.diff.ellipsis)));
} else {
return and__5160__auto__;
}
})())?(function (){var budget__$3 = (function (){var G__80897 = segs;
var G__80898 = cljs.core.key(item);
var G__80899 = budget__$2;
var G__80900 = kind;
return (shadow.test.diff.flat_BANG_.cljs$core$IFn$_invoke$arity$4 ? shadow.test.diff.flat_BANG_.cljs$core$IFn$_invoke$arity$4(G__80897,G__80898,G__80899,G__80900) : shadow.test.diff.flat_BANG_.call(null,G__80897,G__80898,G__80899,G__80900));
})();
shadow.test.diff.push_BANG_(segs,kind," ");

var G__80901 = segs;
var G__80902 = cljs.core.val(item);
var G__80903 = (budget__$3 - (1));
var G__80904 = kind;
return (shadow.test.diff.flat_BANG_.cljs$core$IFn$_invoke$arity$4 ? shadow.test.diff.flat_BANG_.cljs$core$IFn$_invoke$arity$4(G__80901,G__80902,G__80903,G__80904) : shadow.test.diff.flat_BANG_.call(null,G__80901,G__80902,G__80903,G__80904));
})():(shadow.test.diff.flat_BANG_.cljs$core$IFn$_invoke$arity$4 ? shadow.test.diff.flat_BANG_.cljs$core$IFn$_invoke$arity$4(segs,item,budget__$2,kind) : shadow.test.diff.flat_BANG_.call(null,segs,item,budget__$2,kind)));
var G__81047 = budget__$3;
var G__81048 = cljs.core.next(todo);
var G__81049 = false;
budget__$1 = G__81047;
todo = G__81048;
first_QMARK_ = G__81049;
continue;

}
}
break;
}
}
} else {
var form = temp__5827__auto__;
return (shadow.test.diff.flat_BANG_.cljs$core$IFn$_invoke$arity$4 ? shadow.test.diff.flat_BANG_.cljs$core$IFn$_invoke$arity$4(segs,form,budget,kind) : shadow.test.diff.flat_BANG_.call(null,segs,form,budget,kind));
}

}
}
});
shadow.test.diff.newline_BANG_ = (function shadow$test$diff$newline_BANG_(segs,col){
return segs.push((""+"\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(" ".repeat(col))));
});
shadow.test.diff.short_width = (40);
/**
 * [segments length] if x fits on a line in short-width chars, nil otherwise
 */
shadow.test.diff.short_item = (function shadow$test$diff$short_item(x,kind){
var segs = [];
var remaining = shadow.test.diff.flat_BANG_(segs,x,shadow.test.diff.short_width,kind);
if((remaining < (0))){
return null;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [segs,(shadow.test.diff.short_width - remaining)], null);
}
});
/**
 * renders x over multiple lines starting at col, returns the col after the last char
 */
shadow.test.diff.pp_broken_BANG_ = (function shadow$test$diff$pp_broken_BANG_(segs,x,col,kind){
if((x instanceof shadow.test.diff.Marked)){
var G__80915 = segs;
var G__80916 = x.value;
var G__80917 = col;
var G__80918 = x.kind;
return (shadow.test.diff.pp_BANG_.cljs$core$IFn$_invoke$arity$4 ? shadow.test.diff.pp_BANG_.cljs$core$IFn$_invoke$arity$4(G__80915,G__80916,G__80917,G__80918) : shadow.test.diff.pp_BANG_.call(null,G__80915,G__80916,G__80917,G__80918));
} else {
var temp__5827__auto__ = shadow.test.diff.node__GT_form(x);
if((temp__5827__auto__ == null)){
var temp__5827__auto____$1 = shadow.test.diff.coll_parts(x);
if((temp__5827__auto____$1 == null)){
var s = shadow.test.diff.leaf_str(x);
shadow.test.diff.push_BANG_(segs,kind,s);

return (col + ((s).length));
} else {
var map__80921 = temp__5827__auto____$1;
var map__80921__$1 = cljs.core.__destructure_map(map__80921);
var open = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80921__$1,new cljs.core.Keyword(null,"open","open",-1763596448));
var close = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80921__$1,new cljs.core.Keyword(null,"close","close",1835149582));
var entries = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80921__$1,new cljs.core.Keyword(null,"entries","entries",-86943161));
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80921__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var inner = (col + cljs.core.count(open));
shadow.test.diff.push_BANG_(segs,kind,open);

var end = (cljs.core.truth_(entries)?(function (){var todo = cljs.core.seq(entries);
var first_QMARK_ = true;
var end = inner;
while(true){
if(cljs.core.not(todo)){
return end;
} else {
var item = cljs.core.first(todo);
if(first_QMARK_){
} else {
shadow.test.diff.push_BANG_(segs,kind,",");

shadow.test.diff.newline_BANG_(segs,inner);
}

if((item === shadow.test.diff.ellipsis)){
shadow.test.diff.push_BANG_(segs,kind,"...");

var G__81051 = cljs.core.next(todo);
var G__81052 = false;
var G__81053 = (inner + (3));
todo = G__81051;
first_QMARK_ = G__81052;
end = G__81053;
continue;
} else {
var key_end = (function (){var G__80937 = segs;
var G__80938 = cljs.core.key(item);
var G__80939 = inner;
var G__80940 = kind;
return (shadow.test.diff.pp_BANG_.cljs$core$IFn$_invoke$arity$4 ? shadow.test.diff.pp_BANG_.cljs$core$IFn$_invoke$arity$4(G__80937,G__80938,G__80939,G__80940) : shadow.test.diff.pp_BANG_.call(null,G__80937,G__80938,G__80939,G__80940));
})();
var end__$1 = ((((key_end + (1)) > (shadow.test.diff._STAR_width_STAR_ - (20))))?(function (){
shadow.test.diff.newline_BANG_(segs,(inner + (2)));

var G__80941 = segs;
var G__80942 = cljs.core.val(item);
var G__80943 = (inner + (2));
var G__80944 = kind;
return (shadow.test.diff.pp_BANG_.cljs$core$IFn$_invoke$arity$4 ? shadow.test.diff.pp_BANG_.cljs$core$IFn$_invoke$arity$4(G__80941,G__80942,G__80943,G__80944) : shadow.test.diff.pp_BANG_.call(null,G__80941,G__80942,G__80943,G__80944));
})()
:(function (){
shadow.test.diff.push_BANG_(segs,kind," ");

var G__80946 = segs;
var G__80947 = cljs.core.val(item);
var G__80948 = (key_end + (1));
var G__80949 = kind;
return (shadow.test.diff.pp_BANG_.cljs$core$IFn$_invoke$arity$4 ? shadow.test.diff.pp_BANG_.cljs$core$IFn$_invoke$arity$4(G__80946,G__80947,G__80948,G__80949) : shadow.test.diff.pp_BANG_.call(null,G__80946,G__80947,G__80948,G__80949));
})()
);
var G__81058 = cljs.core.next(todo);
var G__81059 = false;
var G__81060 = end__$1;
todo = G__81058;
first_QMARK_ = G__81059;
end = G__81060;
continue;
}
}
break;
}
})():((((cljs.core.seq_QMARK_(x)) && ((((cljs.core.first(items) instanceof cljs.core.Symbol)) && (cljs.core.next(items))))))?(function (){var head = shadow.test.diff.leaf_str(cljs.core.first(items));
var align = ((inner + ((head).length)) + (1));
var arg_col = (((align > (shadow.test.diff._STAR_width_STAR_ - (40))))?(col + (2)):align);
shadow.test.diff.push_BANG_(segs,kind,head);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(arg_col,align)){
shadow.test.diff.push_BANG_(segs,kind," ");
} else {
shadow.test.diff.newline_BANG_(segs,arg_col);
}

var todo = cljs.core.next(items);
var first_QMARK_ = true;
var end = arg_col;
while(true){
if(cljs.core.not(todo)){
return end;
} else {
if(first_QMARK_){
} else {
shadow.test.diff.newline_BANG_(segs,arg_col);
}

var G__81063 = cljs.core.next(todo);
var G__81064 = false;
var G__81065 = (function (){var G__80957 = segs;
var G__80958 = cljs.core.first(todo);
var G__80959 = arg_col;
var G__80960 = kind;
return (shadow.test.diff.pp_BANG_.cljs$core$IFn$_invoke$arity$4 ? shadow.test.diff.pp_BANG_.cljs$core$IFn$_invoke$arity$4(G__80957,G__80958,G__80959,G__80960) : shadow.test.diff.pp_BANG_.call(null,G__80957,G__80958,G__80959,G__80960));
})();
todo = G__81063;
first_QMARK_ = G__81064;
end = G__81065;
continue;
}
break;
}
})():((cljs.core.every_QMARK_((function (p1__80912_SHARP_){
return shadow.test.diff.short_item(p1__80912_SHARP_,kind);
}),items))?(function (){var todo = cljs.core.seq(items);
var first_QMARK_ = true;
var col__$1 = inner;
while(true){
if(cljs.core.not(todo)){
return col__$1;
} else {
var vec__80961 = shadow.test.diff.short_item(cljs.core.first(todo),kind);
var item_segs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80961,(0),null);
var len = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80961,(1),null);
var col__$2 = ((first_QMARK_)?col__$1:(((((col__$1 + (1)) + len) > shadow.test.diff._STAR_width_STAR_))?(function (){
shadow.test.diff.newline_BANG_(segs,inner);

return inner;
})()
:(function (){
shadow.test.diff.push_BANG_(segs,kind," ");

return (col__$1 + (1));
})()

));
var n__5762__auto___81068 = item_segs.length;
var i_81069 = (0);
while(true){
if((i_81069 < n__5762__auto___81068)){
segs.push((item_segs[i_81069]));

var G__81070 = (i_81069 + (1));
i_81069 = G__81070;
continue;
} else {
}
break;
}

var G__81071 = cljs.core.next(todo);
var G__81072 = false;
var G__81073 = (col__$2 + len);
todo = G__81071;
first_QMARK_ = G__81072;
col__$1 = G__81073;
continue;
}
break;
}
})():(function (){var todo = cljs.core.seq(items);
var first_QMARK_ = true;
var end = inner;
while(true){
if(cljs.core.not(todo)){
return end;
} else {
if(first_QMARK_){
} else {
shadow.test.diff.newline_BANG_(segs,inner);
}

var G__81074 = cljs.core.next(todo);
var G__81075 = false;
var G__81076 = (function (){var G__80970 = segs;
var G__80971 = cljs.core.first(todo);
var G__80972 = inner;
var G__80973 = kind;
return (shadow.test.diff.pp_BANG_.cljs$core$IFn$_invoke$arity$4 ? shadow.test.diff.pp_BANG_.cljs$core$IFn$_invoke$arity$4(G__80970,G__80971,G__80972,G__80973) : shadow.test.diff.pp_BANG_.call(null,G__80970,G__80971,G__80972,G__80973));
})();
todo = G__81074;
first_QMARK_ = G__81075;
end = G__81076;
continue;
}
break;
}
})()
)));
shadow.test.diff.push_BANG_(segs,kind,close);

return (end + cljs.core.count(close));
}
} else {
var form = temp__5827__auto__;
return (shadow.test.diff.pp_BANG_.cljs$core$IFn$_invoke$arity$4 ? shadow.test.diff.pp_BANG_.cljs$core$IFn$_invoke$arity$4(segs,form,col,kind) : shadow.test.diff.pp_BANG_.call(null,segs,form,col,kind));
}

}
});
shadow.test.diff.pp_BANG_ = (function shadow$test$diff$pp_BANG_(segs,x,col,kind){
var budget = (shadow.test.diff._STAR_width_STAR_ - col);
var tmp = [];
var remaining = shadow.test.diff.flat_BANG_(tmp,x,budget,kind);
if((remaining < (0))){
return shadow.test.diff.pp_broken_BANG_(segs,x,col,kind);
} else {
var n__5762__auto___81077 = tmp.length;
var i_81078 = (0);
while(true){
if((i_81078 < n__5762__auto___81077)){
segs.push((tmp[i_81078]));

var G__81079 = (i_81078 + (1));
i_81078 = G__81079;
continue;
} else {
}
break;
}

return (col + (budget - remaining));
}
});
/**
 * joins adjacent segments of the same kind, fewer DOM nodes
 */
shadow.test.diff.merge_segments = (function shadow$test$diff$merge_segments(segs){
return cljs.core.persistent_BANG_(cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (out,seg){
var n = cljs.core.count(out);
var prev = (((n > (0)))?cljs.core.nth.cljs$core$IFn$_invoke$arity$2(out,(n - (1))):null);
if(((typeof seg === 'string') && (typeof prev === 'string'))){
return cljs.core.assoc_BANG_.cljs$core$IFn$_invoke$arity$3(out,(n - (1)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(prev)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(seg)));
} else {
if(((cljs.core.vector_QMARK_(seg)) && (((cljs.core.vector_QMARK_(prev)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.first(seg),cljs.core.first(prev))))))){
return cljs.core.assoc_BANG_.cljs$core$IFn$_invoke$arity$3(out,(n - (1)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.first(seg),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.second(prev))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.second(seg)))], null));
} else {
return cljs.core.conj_BANG_.cljs$core$IFn$_invoke$arity$2(out,seg);

}
}
}),cljs.core.transient$(cljs.core.PersistentVector.EMPTY),segs));
});
/**
 * pretty prints x into a vector of segments, either string or [kind string]
 * kind is one of :expected :actual :missing :unexpected
 */
shadow.test.diff.layout = (function shadow$test$diff$layout(var_args){
var G__80975 = arguments.length;
switch (G__80975) {
case 1:
return shadow.test.diff.layout.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.test.diff.layout.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.test.diff.layout.cljs$core$IFn$_invoke$arity$1 = (function (x){
return shadow.test.diff.layout.cljs$core$IFn$_invoke$arity$2(x,(0));
}));

(shadow.test.diff.layout.cljs$core$IFn$_invoke$arity$2 = (function (x,start_col){
var segs = [];
shadow.test.diff.pp_BANG_(segs,x,start_col,null);

return shadow.test.diff.merge_segments(segs);
}));

(shadow.test.diff.layout.cljs$lang$maxFixedArity = 2);

shadow.test.diff.segments__GT_text = (function shadow$test$diff$segments__GT_text(segs){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__80978_SHARP_){
if(typeof p1__80978_SHARP_ === 'string'){
return p1__80978_SHARP_;
} else {
return cljs.core.second(p1__80978_SHARP_);
}
}),segs));
});
/**
 * pretty print x as text. continuation lines are indented by start-col
 */
shadow.test.diff.pp_str = (function shadow$test$diff$pp_str(var_args){
var G__80980 = arguments.length;
switch (G__80980) {
case 1:
return shadow.test.diff.pp_str.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.test.diff.pp_str.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.test.diff.pp_str.cljs$core$IFn$_invoke$arity$1 = (function (x){
return shadow.test.diff.pp_str.cljs$core$IFn$_invoke$arity$2(x,(0));
}));

(shadow.test.diff.pp_str.cljs$core$IFn$_invoke$arity$2 = (function (x,start_col){
return shadow.test.diff.segments__GT_text(shadow.test.diff.layout.cljs$core$IFn$_invoke$arity$2(x,start_col));
}));

(shadow.test.diff.pp_str.cljs$lang$maxFixedArity = 2);


//# sourceMappingURL=shadow.test.diff.js.map
