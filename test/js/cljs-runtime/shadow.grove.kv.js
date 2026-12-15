import "./cljs_env.js";
import "./cljs.core.js";
goog.provide('shadow.grove.kv');
shadow.grove.kv.NOT_FOUND = (new Object());

/**
 * @interface
 */
shadow.grove.kv.IObserved = function(){};

var shadow$grove$kv$IObserved$observed_keys$dyn_80392 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.kv.observed_keys[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (shadow.grove.kv.observed_keys["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IObserved.observed-keys",this$);
}
}
});
shadow.grove.kv.observed_keys = (function shadow$grove$kv$observed_keys(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$kv$IObserved$observed_keys$arity$1 == null)))))){
return this$.shadow$grove$kv$IObserved$observed_keys$arity$1(this$);
} else {
return shadow$grove$kv$IObserved$observed_keys$dyn_80392(this$);
}
});

shadow.grove.kv.is_nil_allowed_QMARK_ = (function shadow$grove$kv$is_nil_allowed_QMARK_(data){
return new cljs.core.Keyword(null,"allow-nil-key?","allow-nil-key?",767847168).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("shadow.grove.kv","config","shadow.grove.kv/config",-623442541).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(data)));
});

/**
* @constructor
 * @implements {shadow.grove.kv.IObserved}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.grove.kv.ObservedData = (function (seq_used,keys_used,data){
this.seq_used = seq_used;
this.keys_used = keys_used;
this.data = data;
this.cljs$lang$protocol_mask$partition0$ = 8521472;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.grove.kv.ObservedData.prototype.shadow$grove$kv$IObserved$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.grove.kv.ObservedData.prototype.shadow$grove$kv$IObserved$observed_keys$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [self__.seq_used,cljs.core.persistent_BANG_(self__.keys_used)], null);
}));

(shadow.grove.kv.ObservedData.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.data.cljs$core$IMeta$_meta$arity$1(null);
}));

(shadow.grove.kv.ObservedData.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (coll,k){
var self__ = this;
var coll__$1 = this;
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("observed data is read-only",cljs.core.PersistentArrayMap.EMPTY);
}));

(shadow.grove.kv.ObservedData.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (coll,k){
var self__ = this;
var coll__$1 = this;
return self__.data.cljs$core$IAssociative$_contains_key_QMARK_$arity$2(null,k);
}));

(shadow.grove.kv.ObservedData.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (coll,k,v){
var self__ = this;
var coll__$1 = this;
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("observed data is read-only, assoc not allowed",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"k","k",-2146297393),k,new cljs.core.Keyword(null,"v","v",21465059),v], null));
}));

(shadow.grove.kv.ObservedData.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
(self__.seq_used = true);

return self__.data.cljs$core$ISeqable$_seq$arity$1(null);
}));

(shadow.grove.kv.ObservedData.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (_,key){
var self__ = this;
var ___$1 = this;
if((key == null)){
if(cljs.core.truth_(shadow.grove.kv.is_nil_allowed_QMARK_(self__.data))){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("cannot read nil key",cljs.core.PersistentArrayMap.EMPTY);
}
} else {
}

(self__.keys_used = cljs.core.conj_BANG_.cljs$core$IFn$_invoke$arity$2(self__.keys_used,key));

return self__.data.cljs$core$ILookup$_lookup$arity$2(null,key);
}));

(shadow.grove.kv.ObservedData.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (_,key,default$){
var self__ = this;
var ___$1 = this;
if((key == null)){
if(cljs.core.truth_(shadow.grove.kv.is_nil_allowed_QMARK_(self__.data))){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("cannot read nil key",cljs.core.PersistentArrayMap.EMPTY);
}
} else {
}

(self__.keys_used = cljs.core.conj_BANG_.cljs$core$IFn$_invoke$arity$2(self__.keys_used,key));

return self__.data.cljs$core$ILookup$_lookup$arity$3(null,key,default$);
}));

(shadow.grove.kv.ObservedData.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.with_meta(new cljs.core.Symbol(null,"seq-used","seq-used",-983329363,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"keys-used","keys-used",-35184854,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"data","data",1407862150,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"not-native","not-native",-236392494,null)], null))], null);
}));

(shadow.grove.kv.ObservedData.cljs$lang$type = true);

(shadow.grove.kv.ObservedData.cljs$lang$ctorStr = "shadow.grove.kv/ObservedData");

(shadow.grove.kv.ObservedData.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.grove.kv/ObservedData");
}));

/**
 * Positional factory function for shadow.grove.kv/ObservedData.
 */
shadow.grove.kv.__GT_ObservedData = (function shadow$grove$kv$__GT_ObservedData(seq_used,keys_used,data){
return (new shadow.grove.kv.ObservedData(seq_used,keys_used,data));
});

shadow.grove.kv.observed = (function shadow$grove$kv$observed(data){
return (new shadow.grove.kv.ObservedData(false,cljs.core.transient$(cljs.core.PersistentHashSet.EMPTY),data));
});

/**
 * @interface
 */
shadow.grove.kv.ITxCommit = function(){};

var shadow$grove$kv$ITxCommit$tx_snapshot$dyn_80393 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.kv.tx_snapshot[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (shadow.grove.kv.tx_snapshot["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("ITxCommit.tx-snapshot",this$);
}
}
});
shadow.grove.kv.tx_snapshot = (function shadow$grove$kv$tx_snapshot(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$kv$ITxCommit$tx_snapshot$arity$1 == null)))))){
return this$.shadow$grove$kv$ITxCommit$tx_snapshot$arity$1(this$);
} else {
return shadow$grove$kv$ITxCommit$tx_snapshot$dyn_80393(this$);
}
});

var shadow$grove$kv$ITxCommit$tx_commit_BANG_$dyn_80394 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.grove.kv.tx_commit_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (shadow.grove.kv.tx_commit_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("ITxCommit.tx-commit!",this$);
}
}
});
shadow.grove.kv.tx_commit_BANG_ = (function shadow$grove$kv$tx_commit_BANG_(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$grove$kv$ITxCommit$tx_commit_BANG_$arity$1 == null)))))){
return this$.shadow$grove$kv$ITxCommit$tx_commit_BANG_$arity$1(this$);
} else {
return shadow$grove$kv$ITxCommit$tx_commit_BANG_$dyn_80394(this$);
}
});


/**
* @constructor
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IDeref}
 * @implements {cljs.core.IWithMeta}
 * @implements {shadow.grove.kv.ITxCommit}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.grove.kv.TransactedData = (function (data_before,data,keys_new,keys_updated,keys_removed,completed_ref){
this.data_before = data_before;
this.data = data;
this.keys_new = keys_new;
this.keys_updated = keys_updated;
this.keys_removed = keys_removed;
this.completed_ref = completed_ref;
this.cljs$lang$protocol_mask$partition0$ = 8816394;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.grove.kv.TransactedData.prototype.check_completed_BANG_ = (function (){
var self__ = this;
var this$ = this;
if(cljs.core.truth_(cljs.core.deref(self__.completed_ref))){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("transaction concluded, don't hold on to db while in tx",cljs.core.PersistentArrayMap.EMPTY);
} else {
return null;
}
}));

(shadow.grove.kv.TransactedData.prototype.dissoc_all = (function (){
var self__ = this;
var this$ = this;
this$.check_completed_BANG_();

if((self__.data.cljs$core$ICounted$_count$arity$1(null) === (0))){
return this$;
} else {
var none_new_QMARK_ = (cljs.core.count(self__.keys_new) === (0));
var removed = cljs.core.reduce_kv((function (removed,key,_){
if(((none_new_QMARK_) || ((!(cljs.core.contains_QMARK_(self__.keys_new,key)))))){
return cljs.core.conj_BANG_.cljs$core$IFn$_invoke$arity$2(removed,key);
} else {
return removed;
}
}),self__.keys_removed,self__.data);
return (new shadow.grove.kv.TransactedData(self__.data_before,cljs.core.empty(self__.data),cljs.core.transient$(cljs.core.PersistentHashSet.EMPTY),cljs.core.transient$(cljs.core.PersistentHashSet.EMPTY),removed,self__.completed_ref));
}
}));

(shadow.grove.kv.TransactedData.prototype.replace_all = (function (next){
var self__ = this;
var this$ = this;
this$.check_completed_BANG_();

var before = self__.data_before;
var config = new cljs.core.Keyword("shadow.grove.kv","config","shadow.grove.kv/config",-623442541).cljs$core$IFn$_invoke$arity$1(before.cljs$core$IMeta$_meta$arity$1(null));
var validate_fn = new cljs.core.Keyword(null,"validate-fn","validate-fn",1430169944).cljs$core$IFn$_invoke$arity$1(config);
var nil_allowed_QMARK_ = new cljs.core.Keyword(null,"allow-nil-key?","allow-nil-key?",767847168).cljs$core$IFn$_invoke$arity$1(config);
var new$ = cljs.core.transient$(cljs.core.PersistentHashSet.EMPTY);
var updated = cljs.core.transient$(cljs.core.PersistentHashSet.EMPTY);
var removed = cljs.core.transient$(cljs.core.PersistentHashSet.EMPTY);
next.cljs$core$IKVReduce$_kv_reduce$arity$3(null,(function (_,key,value){
var prev_80395 = before.cljs$core$ILookup$_lookup$arity$3(null,key,shadow.grove.kv.NOT_FOUND);
if((prev_80395 === value)){
} else {
if((((key == null)) && (cljs.core.not(nil_allowed_QMARK_)))){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("nil key not allowed",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),value], null));
} else {
}

if((validate_fn == null)){
} else {
(validate_fn.cljs$core$IFn$_invoke$arity$3 ? validate_fn.cljs$core$IFn$_invoke$arity$3(before,key,value) : validate_fn.call(null,before,key,value));
}

if((shadow.grove.kv.NOT_FOUND === prev_80395)){
cljs.core.conj_BANG_.cljs$core$IFn$_invoke$arity$2(new$,key);
} else {
cljs.core.conj_BANG_.cljs$core$IFn$_invoke$arity$2(updated,key);
}
}

return null;
}),null);

if((before.cljs$core$ICounted$_count$arity$1(null) === (next.cljs$core$ICounted$_count$arity$1(null) - cljs.core.count(new$)))){
} else {
before.cljs$core$IKVReduce$_kv_reduce$arity$3(null,(function (_,key,___$1){
if(next.cljs$core$IAssociative$_contains_key_QMARK_$arity$2(null,key)){
} else {
cljs.core.conj_BANG_.cljs$core$IFn$_invoke$arity$2(removed,key);
}

return null;
}),null);
}

return (new shadow.grove.kv.TransactedData(before,(((((cljs.core.count(new$) === (0))) && ((((cljs.core.count(updated) === (0))) && ((cljs.core.count(removed) === (0)))))))?before:next.cljs$core$IWithMeta$_with_meta$arity$2(null,before.cljs$core$IMeta$_meta$arity$1(null))),new$,updated,removed,self__.completed_ref));
}));

(shadow.grove.kv.TransactedData.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this$,key){
var self__ = this;
var this$__$1 = this;
this$__$1.check_completed_BANG_();

return self__.data.cljs$core$ILookup$_lookup$arity$2(null,key);
}));

(shadow.grove.kv.TransactedData.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this$,key,default$){
var self__ = this;
var this$__$1 = this;
this$__$1.check_completed_BANG_();

return self__.data.cljs$core$ILookup$_lookup$arity$3(null,key,default$);
}));

(shadow.grove.kv.TransactedData.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.data.cljs$core$IMeta$_meta$arity$1(null);
}));

(shadow.grove.kv.TransactedData.prototype.cljs$core$ICounted$_count$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
this$__$1.check_completed_BANG_();

return self__.data.cljs$core$ICounted$_count$arity$1(null);
}));

(shadow.grove.kv.TransactedData.prototype.shadow$grove$kv$ITxCommit$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.grove.kv.TransactedData.prototype.shadow$grove$kv$ITxCommit$tx_snapshot$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
var new$ = cljs.core.persistent_BANG_(self__.keys_new);
var updated = cljs.core.persistent_BANG_(self__.keys_updated);
var removed = cljs.core.persistent_BANG_(self__.keys_removed);
(self__.keys_new = cljs.core.transient$(new$));

(self__.keys_updated = cljs.core.transient$(updated));

(self__.keys_removed = cljs.core.transient$(removed));

return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"data-before","data-before",528494321),self__.data_before,new cljs.core.Keyword(null,"data","data",-232669377),self__.data,new cljs.core.Keyword(null,"keys-new","keys-new",546185618),new$,new cljs.core.Keyword(null,"keys-updated","keys-updated",1209111301),updated,new cljs.core.Keyword(null,"keys-removed","keys-removed",-110314827),removed], null);
}));

(shadow.grove.kv.TransactedData.prototype.shadow$grove$kv$ITxCommit$tx_commit_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.vreset_BANG_(self__.completed_ref,true);

return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"data-before","data-before",528494321),self__.data_before,new cljs.core.Keyword(null,"data","data",-232669377),self__.data,new cljs.core.Keyword(null,"keys-new","keys-new",546185618),cljs.core.persistent_BANG_(self__.keys_new),new cljs.core.Keyword(null,"keys-updated","keys-updated",1209111301),cljs.core.persistent_BANG_(self__.keys_updated),new cljs.core.Keyword(null,"keys-removed","keys-removed",-110314827),cljs.core.persistent_BANG_(self__.keys_removed)], null);
}));

(shadow.grove.kv.TransactedData.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this$,key){
var self__ = this;
var this$__$1 = this;
this$__$1.check_completed_BANG_();

var was_added_in_tx_QMARK_ = cljs.core.contains_QMARK_(self__.keys_new,key);
return (new shadow.grove.kv.TransactedData(self__.data_before,self__.data.cljs$core$IMap$_dissoc$arity$2(null,key),self__.keys_new.cljs$core$ITransientSet$_disjoin_BANG_$arity$2(null,key),self__.keys_updated.cljs$core$ITransientSet$_disjoin_BANG_$arity$2(null,key),((was_added_in_tx_QMARK_)?self__.keys_removed:self__.keys_removed.cljs$core$ITransientCollection$_conj_BANG_$arity$2(null,key)),self__.completed_ref));
}));

(shadow.grove.kv.TransactedData.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (coll,k){
var self__ = this;
var coll__$1 = this;
return self__.data.cljs$core$IAssociative$_contains_key_QMARK_$arity$2(null,k);
}));

(shadow.grove.kv.TransactedData.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this$,key,value){
var self__ = this;
var this$__$1 = this;
this$__$1.check_completed_BANG_();

if((key == null)){
if(cljs.core.truth_(shadow.grove.kv.is_nil_allowed_QMARK_(self__.data))){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("nil key not allowed",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),value], null));
}
} else {
}

var config_80397 = new cljs.core.Keyword("shadow.grove.kv","config","shadow.grove.kv/config",-623442541).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(self__.data));
var temp__5829__auto___80398 = new cljs.core.Keyword(null,"validate-fn","validate-fn",1430169944).cljs$core$IFn$_invoke$arity$1(config_80397);
if((temp__5829__auto___80398 == null)){
} else {
var validate_fn_80399 = temp__5829__auto___80398;
(validate_fn_80399.cljs$core$IFn$_invoke$arity$3 ? validate_fn_80399.cljs$core$IFn$_invoke$arity$3(self__.data,key,value) : validate_fn_80399.call(null,self__.data,key,value));
}

var prev_val = self__.data.cljs$core$ILookup$_lookup$arity$3(null,key,shadow.grove.kv.NOT_FOUND);
if((prev_val === value)){
return this$__$1;
} else {
var data_next = self__.data.cljs$core$IAssociative$_assoc$arity$3(null,key,value);
var new_QMARK_ = (shadow.grove.kv.NOT_FOUND === prev_val);
var removed_in_tx_QMARK_ = cljs.core.contains_QMARK_(self__.keys_removed,key);
if(((new_QMARK_) && (removed_in_tx_QMARK_))){
return (new shadow.grove.kv.TransactedData(self__.data_before,data_next,self__.keys_new,cljs.core.conj_BANG_.cljs$core$IFn$_invoke$arity$2(self__.keys_updated,key),cljs.core.disj_BANG_.cljs$core$IFn$_invoke$arity$2(self__.keys_removed,key),self__.completed_ref));
} else {
if(new_QMARK_){
return (new shadow.grove.kv.TransactedData(self__.data_before,data_next,cljs.core.conj_BANG_.cljs$core$IFn$_invoke$arity$2(self__.keys_new,key),self__.keys_updated,self__.keys_removed,self__.completed_ref));
} else {
if((!(removed_in_tx_QMARK_))){
} else {
throw (new Error((""+"Assert failed: "+"updating a removed key?"+"\n"+"(not removed-in-tx?)")));
}

return (new shadow.grove.kv.TransactedData(self__.data_before,data_next,self__.keys_new,((cljs.core.contains_QMARK_(self__.keys_new,key))?self__.keys_updated:cljs.core.conj_BANG_.cljs$core$IFn$_invoke$arity$2(self__.keys_updated,key)),self__.keys_removed,self__.completed_ref));

}
}
}
}));

(shadow.grove.kv.TransactedData.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.data.cljs$core$ISeqable$_seq$arity$1(null);
}));

(shadow.grove.kv.TransactedData.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this$,meta){
var self__ = this;
var this$__$1 = this;
this$__$1.check_completed_BANG_();

return (new shadow.grove.kv.TransactedData(self__.data_before,self__.data.cljs$core$IWithMeta$_with_meta$arity$2(null,meta),self__.keys_new,self__.keys_updated,self__.keys_removed,self__.completed_ref));
}));

(shadow.grove.kv.TransactedData.prototype.cljs$core$ICollection$_conj$arity$2 = (function (coll,entry){
var self__ = this;
var coll__$1 = this;
if(cljs.core.vector_QMARK_(entry)){
return coll__$1.cljs$core$IAssociative$_assoc$arity$3(null,entry.cljs$core$IIndexed$_nth$arity$2(null,(0)),entry.cljs$core$IIndexed$_nth$arity$2(null,(1)));
} else {
var ret = coll__$1;
var es = cljs.core.seq(entry);
while(true){
if((es == null)){
return ret;
} else {
var e = cljs.core.first(es);
if(cljs.core.vector_QMARK_(e)){
var G__80401 = cljs.core._assoc(ret,e.cljs$core$IIndexed$_nth$arity$2(null,(0)),e.cljs$core$IIndexed$_nth$arity$2(null,(1)));
var G__80402 = cljs.core.next(es);
ret = G__80401;
es = G__80402;
continue;
} else {
throw (new Error("conj on a map takes map entries or seqables of map entries"));
}
}
break;
}
}
}));

(shadow.grove.kv.TransactedData.prototype.cljs$core$IDeref$_deref$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.data;
}));

(shadow.grove.kv.TransactedData.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"data-before","data-before",-2125941448,null),cljs.core.with_meta(new cljs.core.Symbol(null,"data","data",1407862150,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"not-native","not-native",-236392494,null)], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"keys-new","keys-new",-2108250151,null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"not-native","not-native",-236392494,null),new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"keys-updated","keys-updated",-1445324468,null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"not-native","not-native",-236392494,null),new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"keys-removed","keys-removed",1530216700,null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"not-native","not-native",-236392494,null),new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),new cljs.core.Symbol(null,"completed-ref","completed-ref",-1986860423,null)], null);
}));

(shadow.grove.kv.TransactedData.cljs$lang$type = true);

(shadow.grove.kv.TransactedData.cljs$lang$ctorStr = "shadow.grove.kv/TransactedData");

(shadow.grove.kv.TransactedData.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.grove.kv/TransactedData");
}));

/**
 * Positional factory function for shadow.grove.kv/TransactedData.
 */
shadow.grove.kv.__GT_TransactedData = (function shadow$grove$kv$__GT_TransactedData(data_before,data,keys_new,keys_updated,keys_removed,completed_ref){
return (new shadow.grove.kv.TransactedData(data_before,data,keys_new,keys_updated,keys_removed,completed_ref));
});

shadow.grove.kv.transacted = (function shadow$grove$kv$transacted(data){
if(cljs.core.map_QMARK_(data)){
} else {
throw (new Error("Assert failed: (map? data)"));
}

return (new shadow.grove.kv.TransactedData(data,data,cljs.core.transient$(cljs.core.PersistentHashSet.EMPTY),cljs.core.transient$(cljs.core.PersistentHashSet.EMPTY),cljs.core.transient$(cljs.core.PersistentHashSet.EMPTY),cljs.core.volatile_BANG_(false)));
});
/**
 * tx-table is a table from the tx, new-table the plain map a handler put in its place.
 * returns the table as if new-table had been written entry by entry
 */
shadow.grove.kv.transacted_replace = (function shadow$grove$kv$transacted_replace(tx_table,new_table){
if((tx_table instanceof shadow.grove.kv.TransactedData)){
} else {
throw (new Error("Assert failed: (instance? TransactedData tx-table)"));
}

if(cljs.core.map_QMARK_(new_table)){
} else {
throw (new Error("Assert failed: (map? new-table)"));
}

return tx_table.replace_all(new_table);
});
shadow.grove.kv.get_kv_BANG_ = (function shadow$grove$kv$get_kv_BANG_(env,kv_table){
var kv = cljs.core.get.cljs$core$IFn$_invoke$arity$2(env,kv_table);
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(kv);
if(and__5160__auto__){
return new cljs.core.Keyword("shadow.grove.kv","config","shadow.grove.kv/config",-623442541).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(kv));
} else {
return and__5160__auto__;
}
})())){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("can only work with grove-kv",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"kv-table","kv-table",1045619235),kv_table,new cljs.core.Keyword(null,"not-kv","not-kv",-1657579785),kv], null));
}

return kv;
});
shadow.grove.kv.make_primary_key_fn = (function shadow$grove$kv$make_primary_key_fn(x){
if((x instanceof cljs.core.Keyword)){
return x;
} else {
if(((cljs.core.vector_QMARK_(x)) && (((cljs.core.every_QMARK_(cljs.core.keyword_QMARK_,x)) && (cljs.core.seq(x)))))){
return (function (val){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__80371_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(val,p1__80371_SHARP_);
}),x);
});
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid :primary-key value",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"x","x",2099068185),x], null));

}
}
});
shadow.grove.kv.init = (function shadow$grove$kv$init(kv_table,p__80372,init_data){
var map__80373 = p__80372;
var map__80373__$1 = cljs.core.__destructure_map(map__80373);
var config = map__80373__$1;
var primary_key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80373__$1,new cljs.core.Keyword(null,"primary-key","primary-key",1422512605));
var config__$1 = (function (){var G__80374 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(config,new cljs.core.Keyword(null,"kv-table","kv-table",1045619235),kv_table);
if(cljs.core.truth_(primary_key)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__80374,new cljs.core.Keyword(null,"primary-key-fn","primary-key-fn",-1006009999),shadow.grove.kv.make_primary_key_fn(primary_key));
} else {
return G__80374;
}
})();
return cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$4(init_data,cljs.core.assoc,new cljs.core.Keyword("shadow.grove.kv","config","shadow.grove.kv/config",-623442541),config__$1);
});
shadow.grove.kv.set = (function shadow$grove$kv$set(env,kv_table,key,val){
var kv = shadow.grove.kv.get_kv_BANG_(env,kv_table);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(env,kv_table,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(kv,key,val));
});
shadow.grove.kv.update_val = (function shadow$grove$kv$update_val(var_args){
var args__5903__auto__ = [];
var len__5897__auto___80410 = arguments.length;
var i__5898__auto___80411 = (0);
while(true){
if((i__5898__auto___80411 < len__5897__auto___80410)){
args__5903__auto__.push((arguments[i__5898__auto___80411]));

var G__80412 = (i__5898__auto___80411 + (1));
i__5898__auto___80411 = G__80412;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((4) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((4)),(0),null)):null);
return shadow.grove.kv.update_val.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),argseq__5904__auto__);
});

(shadow.grove.kv.update_val.cljs$core$IFn$_invoke$arity$variadic = (function (env,kv_table,key,update_fn,args){
var kv = shadow.grove.kv.get_kv_BANG_(env,kv_table);
var val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(kv,key);
var next_val = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(update_fn,val,args);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(env,kv_table,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(kv,key,next_val));
}));

(shadow.grove.kv.update_val.cljs$lang$maxFixedArity = (4));

/** @this {Function} */
(shadow.grove.kv.update_val.cljs$lang$applyTo = (function (seq80375){
var G__80376 = cljs.core.first(seq80375);
var seq80375__$1 = cljs.core.next(seq80375);
var G__80377 = cljs.core.first(seq80375__$1);
var seq80375__$2 = cljs.core.next(seq80375__$1);
var G__80378 = cljs.core.first(seq80375__$2);
var seq80375__$3 = cljs.core.next(seq80375__$2);
var G__80379 = cljs.core.first(seq80375__$3);
var seq80375__$4 = cljs.core.next(seq80375__$3);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__80376,G__80377,G__80378,G__80379,seq80375__$4);
}));

shadow.grove.kv.remove_all = (function shadow$grove$kv$remove_all(env,kv_table){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(env,kv_table,(function (kv){
if((kv instanceof shadow.grove.kv.TransactedData)){
return kv.dissoc_all();
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc,kv,cljs.core.keys(kv));
}
}));
});
shadow.grove.kv.normalize_STAR_ = (function shadow$grove$kv$normalize_STAR_(imports_ref,env,kv_table,item){
var kv = shadow.grove.kv.get_kv_BANG_(env,kv_table);
var map__80381 = new cljs.core.Keyword("shadow.grove.kv","config","shadow.grove.kv/config",-623442541).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(kv));
var map__80381__$1 = cljs.core.__destructure_map(map__80381);
var primary_key_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80381__$1,new cljs.core.Keyword(null,"primary-key-fn","primary-key-fn",-1006009999));
var joins = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80381__$1,new cljs.core.Keyword(null,"joins","joins",1033962699));
var _ = (cljs.core.truth_(primary_key_fn)?null:(function (){throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("no primary-key defined for table",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"kv-table","kv-table",1045619235),kv_table], null))})());
var pkey = (primary_key_fn.cljs$core$IFn$_invoke$arity$1 ? primary_key_fn.cljs$core$IFn$_invoke$arity$1(item) : primary_key_fn.call(null,item));
var ___$1 = (cljs.core.truth_(pkey)?null:(function (){throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("item with invalid primary key",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"kv-table","kv-table",1045619235),kv_table,new cljs.core.Keyword(null,"item","item",249373802),item,new cljs.core.Keyword(null,"pkey","pkey",25004288),pkey], null))})());
var item__$1 = cljs.core.reduce_kv((function (item__$1,key,join_kv){
var curr_val = cljs.core.get.cljs$core$IFn$_invoke$arity$3(item__$1,key,shadow.grove.kv.NOT_FOUND);
var norm_val = ((cljs.core.map_QMARK_(curr_val))?(shadow.grove.kv.normalize_STAR_.cljs$core$IFn$_invoke$arity$4 ? shadow.grove.kv.normalize_STAR_.cljs$core$IFn$_invoke$arity$4(imports_ref,env,join_kv,curr_val) : shadow.grove.kv.normalize_STAR_.call(null,imports_ref,env,join_kv,curr_val)):((cljs.core.vector_QMARK_(curr_val))?cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__80380_SHARP_){
return (shadow.grove.kv.normalize_STAR_.cljs$core$IFn$_invoke$arity$4 ? shadow.grove.kv.normalize_STAR_.cljs$core$IFn$_invoke$arity$4(imports_ref,env,join_kv,p1__80380_SHARP_) : shadow.grove.kv.normalize_STAR_.call(null,imports_ref,env,join_kv,p1__80380_SHARP_));
}),curr_val):curr_val
));
if((curr_val === norm_val)){
return item__$1;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(item__$1,key,norm_val);
}
}),item,joins);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(imports_ref,cljs.core.conj,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [kv_table,pkey,item__$1], null));

return pkey;
});
/**
 * returns a seq of [[ident item] ...] tuples
 */
shadow.grove.kv.normalize = (function shadow$grove$kv$normalize(env,kv_table,vals){
var imports_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY);
if(cljs.core.map_QMARK_(vals)){
shadow.grove.kv.normalize_STAR_(imports_ref,env,kv_table,vals);
} else {
if(cljs.core.sequential_QMARK_(vals)){
var seq__80383_80415 = cljs.core.seq(vals);
var chunk__80384_80416 = null;
var count__80385_80417 = (0);
var i__80386_80418 = (0);
while(true){
if((i__80386_80418 < count__80385_80417)){
var item_80419 = chunk__80384_80416.cljs$core$IIndexed$_nth$arity$2(null,i__80386_80418);
shadow.grove.kv.normalize_STAR_(imports_ref,env,kv_table,item_80419);


var G__80420 = seq__80383_80415;
var G__80421 = chunk__80384_80416;
var G__80422 = count__80385_80417;
var G__80423 = (i__80386_80418 + (1));
seq__80383_80415 = G__80420;
chunk__80384_80416 = G__80421;
count__80385_80417 = G__80422;
i__80386_80418 = G__80423;
continue;
} else {
var temp__5825__auto___80424 = cljs.core.seq(seq__80383_80415);
if(temp__5825__auto___80424){
var seq__80383_80425__$1 = temp__5825__auto___80424;
if(cljs.core.chunked_seq_QMARK_(seq__80383_80425__$1)){
var c__5694__auto___80426 = cljs.core.chunk_first(seq__80383_80425__$1);
var G__80427 = cljs.core.chunk_rest(seq__80383_80425__$1);
var G__80428 = c__5694__auto___80426;
var G__80429 = cljs.core.count(c__5694__auto___80426);
var G__80430 = (0);
seq__80383_80415 = G__80427;
chunk__80384_80416 = G__80428;
count__80385_80417 = G__80429;
i__80386_80418 = G__80430;
continue;
} else {
var item_80431 = cljs.core.first(seq__80383_80425__$1);
shadow.grove.kv.normalize_STAR_(imports_ref,env,kv_table,item_80431);


var G__80432 = cljs.core.next(seq__80383_80425__$1);
var G__80433 = null;
var G__80434 = (0);
var G__80435 = (0);
seq__80383_80415 = G__80432;
chunk__80384_80416 = G__80433;
count__80385_80417 = G__80434;
i__80386_80418 = G__80435;
continue;
}
} else {
}
}
break;
}
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("cannot import",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"kv-table","kv-table",1045619235),kv_table,new cljs.core.Keyword(null,"vals","vals",768058733),vals], null));

}
}

return cljs.core.deref(imports_ref);
});
shadow.grove.kv.merge_item = (function shadow$grove$kv$merge_item(prev,item){
if((prev == null)){
return item;
} else {
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([prev,item], 0));
}
});
shadow.grove.kv.merge_imports = (function shadow$grove$kv$merge_imports(env,imports){
var n = imports.cljs$core$ICounted$_count$arity$1(null);
var env__$1 = env;
var i = (0);
var cur_table = null;
var cur_kv = null;
while(true){
if((i >= n)){
if((cur_kv == null)){
return env__$1;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(env__$1,cur_table,cur_kv);
}
} else {
var imp = imports.cljs$core$IIndexed$_nth$arity$2(null,i);
var kv_table = imp.cljs$core$IIndexed$_nth$arity$2(null,(0));
var pkey = imp.cljs$core$IIndexed$_nth$arity$2(null,(1));
var item = imp.cljs$core$IIndexed$_nth$arity$2(null,(2));
if((((!((cur_kv == null)))) && (cljs.core.keyword_identical_QMARK_(kv_table,cur_table)))){
var G__80436 = env__$1;
var G__80437 = (i + (1));
var G__80438 = cur_table;
var G__80439 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cur_kv,pkey,shadow.grove.kv.merge_item(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cur_kv,pkey),item));
env__$1 = G__80436;
i = G__80437;
cur_table = G__80438;
cur_kv = G__80439;
continue;
} else {
var env__$2 = (((cur_kv == null))?env__$1:cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(env__$1,cur_table,cur_kv));
var kv = cljs.core.get.cljs$core$IFn$_invoke$arity$2(env__$2,kv_table);
var G__80441 = env__$2;
var G__80442 = (i + (1));
var G__80443 = kv_table;
var G__80444 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(kv,pkey,shadow.grove.kv.merge_item(cljs.core.get.cljs$core$IFn$_invoke$arity$2(kv,pkey),item));
env__$1 = G__80441;
i = G__80442;
cur_table = G__80443;
cur_kv = G__80444;
continue;
}
}
break;
}
});
shadow.grove.kv.merge_seq = (function shadow$grove$kv$merge_seq(var_args){
var G__80388 = arguments.length;
switch (G__80388) {
case 3:
return shadow.grove.kv.merge_seq.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.grove.kv.merge_seq.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.grove.kv.merge_seq.cljs$core$IFn$_invoke$arity$3 = (function (env,kv_table,coll){
return shadow.grove.kv.merge_seq.cljs$core$IFn$_invoke$arity$4(env,kv_table,coll,(function (env__$1,items){
return env__$1;
}));
}));

(shadow.grove.kv.merge_seq.cljs$core$IFn$_invoke$arity$4 = (function (env,kv_table,coll,target_path_or_fn){
if(cljs.core.map_QMARK_(env)){
} else {
throw (new Error("Assert failed: (map? env)"));
}

if((kv_table instanceof cljs.core.Keyword)){
} else {
throw (new Error("Assert failed: (keyword? kv-table)"));
}

if(cljs.core.sequential_QMARK_(coll)){
} else {
throw (new Error("Assert failed: (sequential? coll)"));
}

if(((cljs.core.fn_QMARK_(target_path_or_fn)) || (cljs.core.vector_QMARK_(target_path_or_fn)))){
} else {
throw (new Error("Assert failed: (or (fn? target-path-or-fn) (vector? target-path-or-fn))"));
}

var kv = shadow.grove.kv.get_kv_BANG_(env,kv_table);
var map__80390 = new cljs.core.Keyword("shadow.grove.kv","config","shadow.grove.kv/config",-623442541).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(kv));
var map__80390__$1 = cljs.core.__destructure_map(map__80390);
var config = map__80390__$1;
var primary_key_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80390__$1,new cljs.core.Keyword(null,"primary-key-fn","primary-key-fn",-1006009999));
var _ = (cljs.core.truth_(primary_key_fn)?null:(function (){throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("no primary key defined for table",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"kv-table","kv-table",1045619235),kv_table], null))})());
var coll_keys = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(primary_key_fn,coll);
var imports = shadow.grove.kv.normalize(env,kv_table,coll);
var G__80391 = shadow.grove.kv.merge_imports(env,imports);
var G__80391__$1 = ((cljs.core.fn_QMARK_(target_path_or_fn))?(target_path_or_fn.cljs$core$IFn$_invoke$arity$2 ? target_path_or_fn.cljs$core$IFn$_invoke$arity$2(G__80391,coll_keys) : target_path_or_fn.call(null,G__80391,coll_keys)):G__80391);
if(cljs.core.vector_QMARK_(target_path_or_fn)){
return cljs.core.assoc_in(G__80391__$1,target_path_or_fn,coll_keys);
} else {
return G__80391__$1;
}
}));

(shadow.grove.kv.merge_seq.cljs$lang$maxFixedArity = 4);

shadow.grove.kv.add = (function shadow$grove$kv$add(env,kv_table,val){
var imports = shadow.grove.kv.normalize(env,kv_table,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [val], null));
return shadow.grove.kv.merge_imports(env,imports);
});

//# sourceMappingURL=shadow.grove.kv.js.map
