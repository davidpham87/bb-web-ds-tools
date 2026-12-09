import "./cljs_env.js";
import "./cljs.core.js";
import "./datascript.db.js";
import "./datascript.storage.js";
import "./extend_clj.core.js";
import "./me.tonsky.persistent_sorted_set.js";
goog.provide('datascript.conn');

/**
* @constructor
 * @implements {cljs.core.IWatchable}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.IReset}
 * @implements {cljs.core.ISwap}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IDeref}
 * @implements {extend_clj.core.IAtom3}
 * @implements {cljs.core.ILookup}
*/
datascript.conn.Conn = (function (atom,validator,watches,meta){
this.atom = atom;
this.validator = validator;
this.watches = watches;
this.meta = meta;
this.cljs$lang$protocol_mask$partition1$ = 98306;
this.cljs$lang$protocol_mask$partition0$ = 6455552;
});
(datascript.conn.Conn.prototype.equiv = (function (other__55007__auto__){
var self__ = this;
var this__55006__auto__ = this;
return this__55006__auto__.cljs$core$IEquiv$_equiv$arity$2(null,other__55007__auto__);
}));

(datascript.conn.Conn.prototype.cljs$core$IWatchable$_notify_watches$arity$3 = (function (this__55006__auto__,oldv__55014__auto__,newv__55009__auto__){
var self__ = this;
var this__55006__auto____$1 = this;
var seq__55463 = cljs.core.seq(self__.watches);
var chunk__55464 = null;
var count__55465 = (0);
var i__55466 = (0);
while(true){
if((i__55466 < count__55465)){
var vec__55486 = chunk__55464.cljs$core$IIndexed$_nth$arity$2(null,i__55466);
var k__55015__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55486,(0),null);
var f__55010__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55486,(1),null);
(f__55010__auto__.cljs$core$IFn$_invoke$arity$4 ? f__55010__auto__.cljs$core$IFn$_invoke$arity$4(k__55015__auto__,this__55006__auto____$1,oldv__55014__auto__,newv__55009__auto__) : f__55010__auto__.call(null,k__55015__auto__,this__55006__auto____$1,oldv__55014__auto__,newv__55009__auto__));


var G__55638 = seq__55463;
var G__55639 = chunk__55464;
var G__55640 = count__55465;
var G__55641 = (i__55466 + (1));
seq__55463 = G__55638;
chunk__55464 = G__55639;
count__55465 = G__55640;
i__55466 = G__55641;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__55463);
if(temp__5825__auto__){
var seq__55463__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__55463__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__55463__$1);
var G__55642 = cljs.core.chunk_rest(seq__55463__$1);
var G__55643 = c__5694__auto__;
var G__55644 = cljs.core.count(c__5694__auto__);
var G__55645 = (0);
seq__55463 = G__55642;
chunk__55464 = G__55643;
count__55465 = G__55644;
i__55466 = G__55645;
continue;
} else {
var vec__55489 = cljs.core.first(seq__55463__$1);
var k__55015__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55489,(0),null);
var f__55010__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55489,(1),null);
(f__55010__auto__.cljs$core$IFn$_invoke$arity$4 ? f__55010__auto__.cljs$core$IFn$_invoke$arity$4(k__55015__auto__,this__55006__auto____$1,oldv__55014__auto__,newv__55009__auto__) : f__55010__auto__.call(null,k__55015__auto__,this__55006__auto____$1,oldv__55014__auto__,newv__55009__auto__));


var G__55646 = cljs.core.next(seq__55463__$1);
var G__55647 = null;
var G__55648 = (0);
var G__55649 = (0);
seq__55463 = G__55646;
chunk__55464 = G__55647;
count__55465 = G__55648;
i__55466 = G__55649;
continue;
}
} else {
return null;
}
}
break;
}
}));

(datascript.conn.Conn.prototype.cljs$core$IWatchable$_add_watch$arity$3 = (function (this__55006__auto__,key__55016__auto__,f__55010__auto__){
var self__ = this;
var this__55006__auto____$1 = this;
(this__55006__auto____$1.watches = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.watches,key__55016__auto__,f__55010__auto__));

return this__55006__auto____$1;
}));

(datascript.conn.Conn.prototype.cljs$core$IWatchable$_remove_watch$arity$2 = (function (this__55006__auto__,key__55016__auto__){
var self__ = this;
var this__55006__auto____$1 = this;
return (this__55006__auto____$1.watches = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.watches,key__55016__auto__));
}));

(datascript.conn.Conn.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (o__55008__auto__,other__55007__auto__){
var self__ = this;
var o__55008__auto____$1 = this;
return (o__55008__auto____$1 === other__55007__auto__);
}));

(datascript.conn.Conn.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__55006__auto__){
var self__ = this;
var this__55006__auto____$1 = this;
return goog.getUid(this__55006__auto____$1);
}));

(datascript.conn.Conn.prototype.cljs$core$IReset$_reset_BANG_$arity$2 = (function (this__55006__auto__,newv__55009__auto__){
var self__ = this;
var this__55006__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__55006__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,cljs.core.constantly(newv__55009__auto__),cljs.core.List.EMPTY),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$ISwap$_swap_BANG_$arity$2 = (function (this__55006__auto__,f__55010__auto__){
var self__ = this;
var this__55006__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__55006__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,f__55010__auto__,cljs.core.List.EMPTY),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$ISwap$_swap_BANG_$arity$3 = (function (this__55006__auto__,f__55010__auto__,a__55011__auto__){
var self__ = this;
var this__55006__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__55006__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,f__55010__auto__,(new cljs.core.List(null,a__55011__auto__,null,(1),null))),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$ISwap$_swap_BANG_$arity$4 = (function (this__55006__auto__,f__55010__auto__,a__55011__auto__,b__55012__auto__){
var self__ = this;
var this__55006__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__55006__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,f__55010__auto__,(new cljs.core.List(null,a__55011__auto__,(new cljs.core.List(null,b__55012__auto__,null,(1),null)),(2),null))),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$ISwap$_swap_BANG_$arity$5 = (function (this__55006__auto__,f__55010__auto__,a__55011__auto__,b__55012__auto__,xs__55013__auto__){
var self__ = this;
var this__55006__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__55006__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,f__55010__auto__,cljs.core.cons(a__55011__auto__,cljs.core.cons(b__55012__auto__,xs__55013__auto__))),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__55006__auto__){
var self__ = this;
var this__55006__auto____$1 = this;
return self__.meta;
}));

(datascript.conn.Conn.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this__55006__auto__){
var self__ = this;
var this__55006__auto____$1 = this;
return this__55006__auto____$1.extend_clj$core$IAtom3$deref_impl$arity$1(null);
}));

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$ = cljs.core.PROTOCOL_SENTINEL);

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$validate$arity$3 = (function (this__55006__auto__,validator__55018__auto__,value__55019__auto__){
var self__ = this;
var this__55006__auto____$1 = this;
if((!((validator__55018__auto__ == null)))){
if(cljs.core.truth_((validator__55018__auto__.cljs$core$IFn$_invoke$arity$1 ? validator__55018__auto__.cljs$core$IFn$_invoke$arity$1(value__55019__auto__) : validator__55018__auto__.call(null,value__55019__auto__)))){
return null;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("Invalid reference state",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),value__55019__auto__], null));
}
} else {
return null;
}
}));

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$notify_watches$arity$3 = (function (this__55006__auto__,oldv__55014__auto__,newv__55009__auto__){
var self__ = this;
var this__55006__auto____$1 = this;
var seq__55494 = cljs.core.seq(self__.watches);
var chunk__55495 = null;
var count__55496 = (0);
var i__55497 = (0);
while(true){
if((i__55497 < count__55496)){
var vec__55504 = chunk__55495.cljs$core$IIndexed$_nth$arity$2(null,i__55497);
var k__55015__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55504,(0),null);
var w__55020__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55504,(1),null);
(w__55020__auto__.cljs$core$IFn$_invoke$arity$4 ? w__55020__auto__.cljs$core$IFn$_invoke$arity$4(k__55015__auto__,this__55006__auto____$1,oldv__55014__auto__,newv__55009__auto__) : w__55020__auto__.call(null,k__55015__auto__,this__55006__auto____$1,oldv__55014__auto__,newv__55009__auto__));


var G__55652 = seq__55494;
var G__55653 = chunk__55495;
var G__55654 = count__55496;
var G__55655 = (i__55497 + (1));
seq__55494 = G__55652;
chunk__55495 = G__55653;
count__55496 = G__55654;
i__55497 = G__55655;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__55494);
if(temp__5825__auto__){
var seq__55494__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__55494__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__55494__$1);
var G__55656 = cljs.core.chunk_rest(seq__55494__$1);
var G__55657 = c__5694__auto__;
var G__55658 = cljs.core.count(c__5694__auto__);
var G__55659 = (0);
seq__55494 = G__55656;
chunk__55495 = G__55657;
count__55496 = G__55658;
i__55497 = G__55659;
continue;
} else {
var vec__55511 = cljs.core.first(seq__55494__$1);
var k__55015__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55511,(0),null);
var w__55020__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55511,(1),null);
(w__55020__auto__.cljs$core$IFn$_invoke$arity$4 ? w__55020__auto__.cljs$core$IFn$_invoke$arity$4(k__55015__auto__,this__55006__auto____$1,oldv__55014__auto__,newv__55009__auto__) : w__55020__auto__.call(null,k__55015__auto__,this__55006__auto____$1,oldv__55014__auto__,newv__55009__auto__));


var G__55660 = cljs.core.next(seq__55494__$1);
var G__55661 = null;
var G__55662 = (0);
var G__55663 = (0);
seq__55494 = G__55660;
chunk__55495 = G__55661;
count__55496 = G__55662;
i__55497 = G__55663;
continue;
}
} else {
return null;
}
}
break;
}
}));

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$swap_STAR_$arity$3 = (function (this__55006__auto__,f__55010__auto__,args__55021__auto__){
var self__ = this;
var this__55006__auto____$1 = this;
var oldv__55014__auto__ = cljs.core.deref(this__55006__auto____$1);
var newv__55009__auto__ = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(f__55010__auto__,oldv__55014__auto__,args__55021__auto__);
this__55006__auto____$1.extend_clj$core$IAtom3$validate$arity$3(null,self__.validator,newv__55009__auto__);

this__55006__auto____$1.extend_clj$core$IAtom3$compare_and_set_impl$arity$3(null,oldv__55014__auto__,newv__55009__auto__);

this__55006__auto____$1.extend_clj$core$IAtom3$notify_watches$arity$3(null,oldv__55014__auto__,newv__55009__auto__);

return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [oldv__55014__auto__,newv__55009__auto__], null);
}));

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$deref_impl$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(self__.atom));
}));

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$compare_and_set_impl$arity$3 = (function (this$,oldv,newv){
var self__ = this;
var this$__$1 = this;
return cljs.core.compare_and_set_BANG_(self__.atom,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(self__.atom),new cljs.core.Keyword(null,"db","db",993250759),oldv),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(self__.atom),new cljs.core.Keyword(null,"db","db",993250759),newv));
}));

(datascript.conn.Conn.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__55006__auto__,k__55015__auto__){
var self__ = this;
var this__55006__auto____$1 = this;
return this__55006__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__55015__auto__,null);
}));

(datascript.conn.Conn.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__55006__auto__,k__55015__auto__,not_found__55017__auto__){
var self__ = this;
var this__55006__auto____$1 = this;
var G__55517 = k__55015__auto__;
var G__55517__$1 = (((G__55517 instanceof cljs.core.Keyword))?G__55517.fqn:null);
switch (G__55517__$1) {
case "atom":
return self__.atom;

break;
default:
return not_found__55017__auto__;

}
}));

(datascript.conn.Conn.getBasis = (function (){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"atom","atom",1243487874,null),new cljs.core.Symbol(null,"validator","validator",-325659154,null),new cljs.core.Symbol(null,"watches","watches",1367433992,null),new cljs.core.Symbol(null,"meta","meta",-1154898805,null)], null);
}));

(datascript.conn.Conn.cljs$lang$type = true);

(datascript.conn.Conn.cljs$lang$ctorStr = "datascript.conn/Conn");

(datascript.conn.Conn.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"datascript.conn/Conn");
}));

/**
 * Positional factory function for datascript.conn/Conn.
 */
datascript.conn.__GT_Conn = (function datascript$conn$__GT_Conn(atom,validator,watches,meta){
return (new datascript.conn.Conn(atom,validator,watches,meta));
});


datascript.conn.__GT_Conn = (function datascript$conn$__GT_Conn(var_args){
var G__55521 = arguments.length;
switch (G__55521) {
case 1:
return datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
var args_arr__5922__auto__ = [];
var len__5897__auto___55668 = arguments.length;
var i__5898__auto___55669 = (0);
while(true){
if((i__5898__auto___55669 < len__5897__auto___55668)){
args_arr__5922__auto__.push((arguments[i__5898__auto___55669]));

var G__55670 = (i__5898__auto___55669 + (1));
i__5898__auto___55669 = G__55670;
continue;
} else {
}
break;
}

var argseq__5923__auto__ = ((((1) < args_arr__5922__auto__.length))?(new cljs.core.IndexedSeq(args_arr__5922__auto__.slice((1)),(0),null)):null);
return datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5923__auto__);

}
});

(datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$1 = (function (atom){
return (new datascript.conn.Conn(atom,null,cljs.core.PersistentArrayMap.EMPTY,cljs.core.PersistentArrayMap.EMPTY));
}));

(datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$variadic = (function (atom,rest__55022__auto__){
var opts__55023__auto__ = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.array_map,rest__55022__auto__);
var ref__55024__auto__ = (new datascript.conn.Conn(atom,null,cljs.core.PersistentArrayMap.EMPTY,cljs.core.PersistentArrayMap.EMPTY));
var temp__5829__auto___55671 = new cljs.core.Keyword(null,"validator","validator",-1966190681).cljs$core$IFn$_invoke$arity$1(opts__55023__auto__);
if((temp__5829__auto___55671 == null)){
} else {
var validator__55018__auto___55672 = temp__5829__auto___55671;
ref__55024__auto__.extend_clj$core$IAtom3$validate$arity$3(null,validator__55018__auto___55672,cljs.core.deref(ref__55024__auto__));

(ref__55024__auto__.validator = validator__55018__auto___55672);
}

var temp__5829__auto___55673 = new cljs.core.Keyword(null,"meta","meta",1499536964).cljs$core$IFn$_invoke$arity$1(opts__55023__auto__);
if((temp__5829__auto___55673 == null)){
} else {
var meta__55025__auto___55674 = temp__5829__auto___55673;
cljs.core.reset_meta_BANG_(ref__55024__auto__,meta__55025__auto___55674);
}

return ref__55024__auto__;
}));

/** @this {Function} */
(datascript.conn.__GT_Conn.cljs$lang$applyTo = (function (seq55519){
var G__55520 = cljs.core.first(seq55519);
var seq55519__$1 = cljs.core.next(seq55519);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__55520,seq55519__$1);
}));

(datascript.conn.__GT_Conn.cljs$lang$maxFixedArity = (1));


datascript.conn.make_conn = (function datascript$conn$make_conn(opts){
var G__55526 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(opts);
return (datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$1 ? datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$1(G__55526) : datascript.conn.__GT_Conn.call(null,G__55526));
});
datascript.conn.with$ = (function datascript$conn$with(var_args){
var G__55528 = arguments.length;
switch (G__55528) {
case 2:
return datascript.conn.with$.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return datascript.conn.with$.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(datascript.conn.with$.cljs$core$IFn$_invoke$arity$2 = (function (db,tx_data){
return datascript.conn.with$.cljs$core$IFn$_invoke$arity$3(db,tx_data,null);
}));

(datascript.conn.with$.cljs$core$IFn$_invoke$arity$3 = (function (db,tx_data,tx_meta){
if(datascript.db.db_QMARK_(db)){
} else {
throw (new Error("Assert failed: (db/db? db)"));
}

if((db instanceof datascript.db.FilteredDB)){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("Filtered DB cannot be modified",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword("transaction","filtered","transaction/filtered",1699706605)], null));
} else {
return datascript.db.transact_tx_data(datascript.db.__GT_TxReport(db,db,cljs.core.PersistentVector.EMPTY,cljs.core.PersistentArrayMap.EMPTY,tx_meta),tx_data);
}
}));

(datascript.conn.with$.cljs$lang$maxFixedArity = 3);

/**
 * Applies transaction to an immutable db value, returning new immutable db value. Same as `(:db-after (with db tx-data))`.
 */
datascript.conn.db_with = (function datascript$conn$db_with(db,tx_data){
if(datascript.db.db_QMARK_(db)){
} else {
throw (new Error("Assert failed: (db/db? db)"));
}

return new cljs.core.Keyword(null,"db-after","db-after",-571884666).cljs$core$IFn$_invoke$arity$1(datascript.conn.with$.cljs$core$IFn$_invoke$arity$2(db,tx_data));
});
datascript.conn.conn_QMARK_ = (function datascript$conn$conn_QMARK_(conn){
var and__5160__auto__ = (((!((conn == null))))?(((((conn.cljs$lang$protocol_mask$partition0$ & (32768))) || ((cljs.core.PROTOCOL_SENTINEL === conn.cljs$core$IDeref$))))?true:(((!conn.cljs$lang$protocol_mask$partition0$))?cljs.core.native_satisfies_QMARK_(cljs.core.IDeref,conn):false)):cljs.core.native_satisfies_QMARK_(cljs.core.IDeref,conn));
if(and__5160__auto__){
var temp__5827__auto__ = cljs.core.deref(conn);
if((temp__5827__auto__ == null)){
return true;
} else {
var db = temp__5827__auto__;
return datascript.db.db_QMARK_(db);
}
} else {
return and__5160__auto__;
}
});
datascript.conn.conn_from_db = (function datascript$conn$conn_from_db(db){
if(datascript.db.db_QMARK_(db)){
} else {
throw (new Error("Assert failed: (db/db? db)"));
}

var temp__5827__auto__ = datascript.storage.storage(db);
if((temp__5827__auto__ == null)){
return datascript.conn.make_conn(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),db], null));
} else {
var storage = temp__5827__auto__;
datascript.storage.store.cljs$core$IFn$_invoke$arity$1(db);

return datascript.conn.make_conn(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),db,new cljs.core.Keyword(null,"tx-tail","tx-tail",1116487556),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"db-last-stored","db-last-stored",-2068760702),db], null));
}
});
datascript.conn.conn_from_datoms = (function datascript$conn$conn_from_datoms(var_args){
var G__55538 = arguments.length;
switch (G__55538) {
case 1:
return datascript.conn.conn_from_datoms.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return datascript.conn.conn_from_datoms.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return datascript.conn.conn_from_datoms.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(datascript.conn.conn_from_datoms.cljs$core$IFn$_invoke$arity$1 = (function (datoms){
return datascript.conn.conn_from_db(datascript.db.init_db(datoms,null,cljs.core.PersistentArrayMap.EMPTY));
}));

(datascript.conn.conn_from_datoms.cljs$core$IFn$_invoke$arity$2 = (function (datoms,schema){
return datascript.conn.conn_from_db(datascript.db.init_db(datoms,schema,cljs.core.PersistentArrayMap.EMPTY));
}));

(datascript.conn.conn_from_datoms.cljs$core$IFn$_invoke$arity$3 = (function (datoms,schema,opts){
return datascript.conn.conn_from_db(datascript.db.init_db(datoms,schema,datascript.storage.maybe_adapt_storage(opts)));
}));

(datascript.conn.conn_from_datoms.cljs$lang$maxFixedArity = 3);

datascript.conn.create_conn = (function datascript$conn$create_conn(var_args){
var G__55541 = arguments.length;
switch (G__55541) {
case 0:
return datascript.conn.create_conn.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return datascript.conn.create_conn.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return datascript.conn.create_conn.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(datascript.conn.create_conn.cljs$core$IFn$_invoke$arity$0 = (function (){
return datascript.conn.conn_from_db(datascript.db.empty_db(null,cljs.core.PersistentArrayMap.EMPTY));
}));

(datascript.conn.create_conn.cljs$core$IFn$_invoke$arity$1 = (function (schema){
return datascript.conn.conn_from_db(datascript.db.empty_db(schema,cljs.core.PersistentArrayMap.EMPTY));
}));

(datascript.conn.create_conn.cljs$core$IFn$_invoke$arity$2 = (function (schema,opts){
return datascript.conn.conn_from_db(datascript.db.empty_db(schema,datascript.storage.maybe_adapt_storage(opts)));
}));

(datascript.conn.create_conn.cljs$lang$maxFixedArity = 2);

datascript.conn._transact_BANG_ = (function datascript$conn$_transact_BANG_(conn,tx_data,tx_meta){
if(datascript.conn.conn_QMARK_(conn)){
} else {
throw (new Error("Assert failed: (conn? conn)"));
}

var _STAR_report = cljs.core.volatile_BANG_(null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(conn,(function (db){
var r = datascript.conn.with$.cljs$core$IFn$_invoke$arity$3(db,tx_data,tx_meta);
cljs.core.vreset_BANG_(_STAR_report,r);

return new cljs.core.Keyword(null,"db-after","db-after",-571884666).cljs$core$IFn$_invoke$arity$1(r);
}));

return cljs.core.deref(_STAR_report);
});
datascript.conn.transact_BANG_ = (function datascript$conn$transact_BANG_(var_args){
var G__55556 = arguments.length;
switch (G__55556) {
case 2:
return datascript.conn.transact_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return datascript.conn.transact_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(datascript.conn.transact_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (conn,tx_data){
return datascript.conn.transact_BANG_.cljs$core$IFn$_invoke$arity$3(conn,tx_data,null);
}));

(datascript.conn.transact_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (conn,tx_data,tx_meta){
if(datascript.conn.conn_QMARK_(conn)){
} else {
throw (new Error("Assert failed: (conn? conn)"));
}

var report = datascript.conn._transact_BANG_(conn,tx_data,tx_meta);
var seq__55567_55682 = cljs.core.seq(new cljs.core.Keyword(null,"listeners","listeners",394544445).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"atom","atom",-397043653).cljs$core$IFn$_invoke$arity$1(conn))));
var chunk__55568_55683 = null;
var count__55569_55684 = (0);
var i__55570_55685 = (0);
while(true){
if((i__55570_55685 < count__55569_55684)){
var vec__55581_55686 = chunk__55568_55683.cljs$core$IIndexed$_nth$arity$2(null,i__55570_55685);
var __55687 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55581_55686,(0),null);
var callback_55688 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55581_55686,(1),null);
(callback_55688.cljs$core$IFn$_invoke$arity$1 ? callback_55688.cljs$core$IFn$_invoke$arity$1(report) : callback_55688.call(null,report));


var G__55689 = seq__55567_55682;
var G__55690 = chunk__55568_55683;
var G__55691 = count__55569_55684;
var G__55692 = (i__55570_55685 + (1));
seq__55567_55682 = G__55689;
chunk__55568_55683 = G__55690;
count__55569_55684 = G__55691;
i__55570_55685 = G__55692;
continue;
} else {
var temp__5825__auto___55693 = cljs.core.seq(seq__55567_55682);
if(temp__5825__auto___55693){
var seq__55567_55694__$1 = temp__5825__auto___55693;
if(cljs.core.chunked_seq_QMARK_(seq__55567_55694__$1)){
var c__5694__auto___55696 = cljs.core.chunk_first(seq__55567_55694__$1);
var G__55697 = cljs.core.chunk_rest(seq__55567_55694__$1);
var G__55698 = c__5694__auto___55696;
var G__55699 = cljs.core.count(c__5694__auto___55696);
var G__55700 = (0);
seq__55567_55682 = G__55697;
chunk__55568_55683 = G__55698;
count__55569_55684 = G__55699;
i__55570_55685 = G__55700;
continue;
} else {
var vec__55584_55701 = cljs.core.first(seq__55567_55694__$1);
var __55702 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55584_55701,(0),null);
var callback_55703 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55584_55701,(1),null);
(callback_55703.cljs$core$IFn$_invoke$arity$1 ? callback_55703.cljs$core$IFn$_invoke$arity$1(report) : callback_55703.call(null,report));


var G__55704 = cljs.core.next(seq__55567_55694__$1);
var G__55705 = null;
var G__55706 = (0);
var G__55707 = (0);
seq__55567_55682 = G__55704;
chunk__55568_55683 = G__55705;
count__55569_55684 = G__55706;
i__55570_55685 = G__55707;
continue;
}
} else {
}
}
break;
}

return report;
}));

(datascript.conn.transact_BANG_.cljs$lang$maxFixedArity = 3);

datascript.conn.reset_conn_BANG_ = (function datascript$conn$reset_conn_BANG_(var_args){
var G__55589 = arguments.length;
switch (G__55589) {
case 2:
return datascript.conn.reset_conn_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return datascript.conn.reset_conn_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(datascript.conn.reset_conn_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (conn,db){
return datascript.conn.reset_conn_BANG_.cljs$core$IFn$_invoke$arity$3(conn,db,null);
}));

(datascript.conn.reset_conn_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (conn,db,tx_meta){
if(datascript.conn.conn_QMARK_(conn)){
} else {
throw (new Error("Assert failed: (conn? conn)"));
}

if(datascript.db.db_QMARK_(db)){
} else {
throw (new Error("Assert failed: (db/db? db)"));
}

var db_before = cljs.core.deref(conn);
var report = datascript.db.map__GT_TxReport(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"db-before","db-before",-553691536),db_before,new cljs.core.Keyword(null,"db-after","db-after",-571884666),db,new cljs.core.Keyword(null,"tx-data","tx-data",934159761),cljs.core.concat.cljs$core$IFn$_invoke$arity$2((cljs.core.truth_(db_before)?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__55587_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__55587_SHARP_,new cljs.core.Keyword(null,"added","added",2057651688),false);
}),datascript.db._datoms(db_before,new cljs.core.Keyword(null,"eavt","eavt",-666437073),null,null,null,null)):null),datascript.db._datoms(db,new cljs.core.Keyword(null,"eavt","eavt",-666437073),null,null,null,null)),new cljs.core.Keyword(null,"tx-meta","tx-meta",1159283194),tx_meta], null));
if(cljs.core.truth_(datascript.storage.storage(db_before))){
datascript.storage.store.cljs$core$IFn$_invoke$arity$1(db);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"atom","atom",-397043653).cljs$core$IFn$_invoke$arity$1(conn),cljs.core.assoc,new cljs.core.Keyword(null,"db","db",993250759),db,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tx-tail","tx-tail",1116487556),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"db-last-stored","db-last-stored",-2068760702),db], 0));
} else {
cljs.core.reset_BANG_(conn,db);
}

var seq__55590_55710 = cljs.core.seq(new cljs.core.Keyword(null,"listeners","listeners",394544445).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"atom","atom",-397043653).cljs$core$IFn$_invoke$arity$1(conn))));
var chunk__55591_55711 = null;
var count__55592_55712 = (0);
var i__55593_55713 = (0);
while(true){
if((i__55593_55713 < count__55592_55712)){
var vec__55606_55714 = chunk__55591_55711.cljs$core$IIndexed$_nth$arity$2(null,i__55593_55713);
var __55715 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55606_55714,(0),null);
var callback_55716 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55606_55714,(1),null);
(callback_55716.cljs$core$IFn$_invoke$arity$1 ? callback_55716.cljs$core$IFn$_invoke$arity$1(report) : callback_55716.call(null,report));


var G__55717 = seq__55590_55710;
var G__55718 = chunk__55591_55711;
var G__55719 = count__55592_55712;
var G__55720 = (i__55593_55713 + (1));
seq__55590_55710 = G__55717;
chunk__55591_55711 = G__55718;
count__55592_55712 = G__55719;
i__55593_55713 = G__55720;
continue;
} else {
var temp__5825__auto___55721 = cljs.core.seq(seq__55590_55710);
if(temp__5825__auto___55721){
var seq__55590_55722__$1 = temp__5825__auto___55721;
if(cljs.core.chunked_seq_QMARK_(seq__55590_55722__$1)){
var c__5694__auto___55723 = cljs.core.chunk_first(seq__55590_55722__$1);
var G__55724 = cljs.core.chunk_rest(seq__55590_55722__$1);
var G__55725 = c__5694__auto___55723;
var G__55726 = cljs.core.count(c__5694__auto___55723);
var G__55727 = (0);
seq__55590_55710 = G__55724;
chunk__55591_55711 = G__55725;
count__55592_55712 = G__55726;
i__55593_55713 = G__55727;
continue;
} else {
var vec__55612_55728 = cljs.core.first(seq__55590_55722__$1);
var __55729 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55612_55728,(0),null);
var callback_55730 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55612_55728,(1),null);
(callback_55730.cljs$core$IFn$_invoke$arity$1 ? callback_55730.cljs$core$IFn$_invoke$arity$1(report) : callback_55730.call(null,report));


var G__55731 = cljs.core.next(seq__55590_55722__$1);
var G__55732 = null;
var G__55733 = (0);
var G__55734 = (0);
seq__55590_55710 = G__55731;
chunk__55591_55711 = G__55732;
count__55592_55712 = G__55733;
i__55593_55713 = G__55734;
continue;
}
} else {
}
}
break;
}

return db;
}));

(datascript.conn.reset_conn_BANG_.cljs$lang$maxFixedArity = 3);

datascript.conn.reset_schema_BANG_ = (function datascript$conn$reset_schema_BANG_(conn,schema){
if(datascript.conn.conn_QMARK_(conn)){
} else {
throw (new Error("Assert failed: (conn? conn)"));
}

var db = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(conn,datascript.db.with_schema,schema);
return db;
});
datascript.conn.listen_BANG_ = (function datascript$conn$listen_BANG_(var_args){
var G__55617 = arguments.length;
switch (G__55617) {
case 2:
return datascript.conn.listen_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return datascript.conn.listen_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(datascript.conn.listen_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (conn,callback){
return datascript.conn.listen_BANG_.cljs$core$IFn$_invoke$arity$3(conn,cljs.core.rand.cljs$core$IFn$_invoke$arity$0(),callback);
}));

(datascript.conn.listen_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (conn,key,callback){
if(datascript.conn.conn_QMARK_(conn)){
} else {
throw (new Error("Assert failed: (conn? conn)"));
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"atom","atom",-397043653).cljs$core$IFn$_invoke$arity$1(conn),cljs.core.update,new cljs.core.Keyword(null,"listeners","listeners",394544445),cljs.core.assoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([key,callback], 0));

return key;
}));

(datascript.conn.listen_BANG_.cljs$lang$maxFixedArity = 3);

datascript.conn.unlisten_BANG_ = (function datascript$conn$unlisten_BANG_(conn,key){
if(datascript.conn.conn_QMARK_(conn)){
} else {
throw (new Error("Assert failed: (conn? conn)"));
}

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"atom","atom",-397043653).cljs$core$IFn$_invoke$arity$1(conn),cljs.core.update,new cljs.core.Keyword(null,"listeners","listeners",394544445),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([key], 0));
});

//# sourceMappingURL=datascript.conn.js.map
