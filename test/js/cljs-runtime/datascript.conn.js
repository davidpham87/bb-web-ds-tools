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
(datascript.conn.Conn.prototype.equiv = (function (other__55058__auto__){
var self__ = this;
var this__55057__auto__ = this;
return this__55057__auto__.cljs$core$IEquiv$_equiv$arity$2(null,other__55058__auto__);
}));

(datascript.conn.Conn.prototype.cljs$core$IWatchable$_notify_watches$arity$3 = (function (this__55057__auto__,oldv__55065__auto__,newv__55060__auto__){
var self__ = this;
var this__55057__auto____$1 = this;
var seq__55531 = cljs.core.seq(self__.watches);
var chunk__55535 = null;
var count__55536 = (0);
var i__55537 = (0);
while(true){
if((i__55537 < count__55536)){
var vec__55547 = chunk__55535.cljs$core$IIndexed$_nth$arity$2(null,i__55537);
var k__55066__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55547,(0),null);
var f__55061__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55547,(1),null);
(f__55061__auto__.cljs$core$IFn$_invoke$arity$4 ? f__55061__auto__.cljs$core$IFn$_invoke$arity$4(k__55066__auto__,this__55057__auto____$1,oldv__55065__auto__,newv__55060__auto__) : f__55061__auto__.call(null,k__55066__auto__,this__55057__auto____$1,oldv__55065__auto__,newv__55060__auto__));


var G__55838 = seq__55531;
var G__55839 = chunk__55535;
var G__55840 = count__55536;
var G__55841 = (i__55537 + (1));
seq__55531 = G__55838;
chunk__55535 = G__55839;
count__55536 = G__55840;
i__55537 = G__55841;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__55531);
if(temp__5825__auto__){
var seq__55531__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__55531__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__55531__$1);
var G__55842 = cljs.core.chunk_rest(seq__55531__$1);
var G__55843 = c__5694__auto__;
var G__55844 = cljs.core.count(c__5694__auto__);
var G__55845 = (0);
seq__55531 = G__55842;
chunk__55535 = G__55843;
count__55536 = G__55844;
i__55537 = G__55845;
continue;
} else {
var vec__55565 = cljs.core.first(seq__55531__$1);
var k__55066__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55565,(0),null);
var f__55061__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55565,(1),null);
(f__55061__auto__.cljs$core$IFn$_invoke$arity$4 ? f__55061__auto__.cljs$core$IFn$_invoke$arity$4(k__55066__auto__,this__55057__auto____$1,oldv__55065__auto__,newv__55060__auto__) : f__55061__auto__.call(null,k__55066__auto__,this__55057__auto____$1,oldv__55065__auto__,newv__55060__auto__));


var G__55846 = cljs.core.next(seq__55531__$1);
var G__55847 = null;
var G__55848 = (0);
var G__55849 = (0);
seq__55531 = G__55846;
chunk__55535 = G__55847;
count__55536 = G__55848;
i__55537 = G__55849;
continue;
}
} else {
return null;
}
}
break;
}
}));

(datascript.conn.Conn.prototype.cljs$core$IWatchable$_add_watch$arity$3 = (function (this__55057__auto__,key__55067__auto__,f__55061__auto__){
var self__ = this;
var this__55057__auto____$1 = this;
(this__55057__auto____$1.watches = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.watches,key__55067__auto__,f__55061__auto__));

return this__55057__auto____$1;
}));

(datascript.conn.Conn.prototype.cljs$core$IWatchable$_remove_watch$arity$2 = (function (this__55057__auto__,key__55067__auto__){
var self__ = this;
var this__55057__auto____$1 = this;
return (this__55057__auto____$1.watches = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.watches,key__55067__auto__));
}));

(datascript.conn.Conn.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (o__55059__auto__,other__55058__auto__){
var self__ = this;
var o__55059__auto____$1 = this;
return (o__55059__auto____$1 === other__55058__auto__);
}));

(datascript.conn.Conn.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__55057__auto__){
var self__ = this;
var this__55057__auto____$1 = this;
return goog.getUid(this__55057__auto____$1);
}));

(datascript.conn.Conn.prototype.cljs$core$IReset$_reset_BANG_$arity$2 = (function (this__55057__auto__,newv__55060__auto__){
var self__ = this;
var this__55057__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__55057__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,cljs.core.constantly(newv__55060__auto__),cljs.core.List.EMPTY),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$ISwap$_swap_BANG_$arity$2 = (function (this__55057__auto__,f__55061__auto__){
var self__ = this;
var this__55057__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__55057__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,f__55061__auto__,cljs.core.List.EMPTY),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$ISwap$_swap_BANG_$arity$3 = (function (this__55057__auto__,f__55061__auto__,a__55062__auto__){
var self__ = this;
var this__55057__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__55057__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,f__55061__auto__,(new cljs.core.List(null,a__55062__auto__,null,(1),null))),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$ISwap$_swap_BANG_$arity$4 = (function (this__55057__auto__,f__55061__auto__,a__55062__auto__,b__55063__auto__){
var self__ = this;
var this__55057__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__55057__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,f__55061__auto__,(new cljs.core.List(null,a__55062__auto__,(new cljs.core.List(null,b__55063__auto__,null,(1),null)),(2),null))),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$ISwap$_swap_BANG_$arity$5 = (function (this__55057__auto__,f__55061__auto__,a__55062__auto__,b__55063__auto__,xs__55064__auto__){
var self__ = this;
var this__55057__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__55057__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,f__55061__auto__,cljs.core.cons(a__55062__auto__,cljs.core.cons(b__55063__auto__,xs__55064__auto__))),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__55057__auto__){
var self__ = this;
var this__55057__auto____$1 = this;
return self__.meta;
}));

(datascript.conn.Conn.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this__55057__auto__){
var self__ = this;
var this__55057__auto____$1 = this;
return this__55057__auto____$1.extend_clj$core$IAtom3$deref_impl$arity$1(null);
}));

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$ = cljs.core.PROTOCOL_SENTINEL);

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$validate$arity$3 = (function (this__55057__auto__,validator__55069__auto__,value__55070__auto__){
var self__ = this;
var this__55057__auto____$1 = this;
if((!((validator__55069__auto__ == null)))){
if(cljs.core.truth_((validator__55069__auto__.cljs$core$IFn$_invoke$arity$1 ? validator__55069__auto__.cljs$core$IFn$_invoke$arity$1(value__55070__auto__) : validator__55069__auto__.call(null,value__55070__auto__)))){
return null;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("Invalid reference state",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),value__55070__auto__], null));
}
} else {
return null;
}
}));

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$notify_watches$arity$3 = (function (this__55057__auto__,oldv__55065__auto__,newv__55060__auto__){
var self__ = this;
var this__55057__auto____$1 = this;
var seq__55585 = cljs.core.seq(self__.watches);
var chunk__55586 = null;
var count__55587 = (0);
var i__55588 = (0);
while(true){
if((i__55588 < count__55587)){
var vec__55603 = chunk__55586.cljs$core$IIndexed$_nth$arity$2(null,i__55588);
var k__55066__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55603,(0),null);
var w__55071__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55603,(1),null);
(w__55071__auto__.cljs$core$IFn$_invoke$arity$4 ? w__55071__auto__.cljs$core$IFn$_invoke$arity$4(k__55066__auto__,this__55057__auto____$1,oldv__55065__auto__,newv__55060__auto__) : w__55071__auto__.call(null,k__55066__auto__,this__55057__auto____$1,oldv__55065__auto__,newv__55060__auto__));


var G__55857 = seq__55585;
var G__55858 = chunk__55586;
var G__55859 = count__55587;
var G__55860 = (i__55588 + (1));
seq__55585 = G__55857;
chunk__55586 = G__55858;
count__55587 = G__55859;
i__55588 = G__55860;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__55585);
if(temp__5825__auto__){
var seq__55585__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__55585__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__55585__$1);
var G__55861 = cljs.core.chunk_rest(seq__55585__$1);
var G__55862 = c__5694__auto__;
var G__55863 = cljs.core.count(c__5694__auto__);
var G__55864 = (0);
seq__55585 = G__55861;
chunk__55586 = G__55862;
count__55587 = G__55863;
i__55588 = G__55864;
continue;
} else {
var vec__55611 = cljs.core.first(seq__55585__$1);
var k__55066__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55611,(0),null);
var w__55071__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55611,(1),null);
(w__55071__auto__.cljs$core$IFn$_invoke$arity$4 ? w__55071__auto__.cljs$core$IFn$_invoke$arity$4(k__55066__auto__,this__55057__auto____$1,oldv__55065__auto__,newv__55060__auto__) : w__55071__auto__.call(null,k__55066__auto__,this__55057__auto____$1,oldv__55065__auto__,newv__55060__auto__));


var G__55865 = cljs.core.next(seq__55585__$1);
var G__55866 = null;
var G__55867 = (0);
var G__55868 = (0);
seq__55585 = G__55865;
chunk__55586 = G__55866;
count__55587 = G__55867;
i__55588 = G__55868;
continue;
}
} else {
return null;
}
}
break;
}
}));

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$swap_STAR_$arity$3 = (function (this__55057__auto__,f__55061__auto__,args__55072__auto__){
var self__ = this;
var this__55057__auto____$1 = this;
var oldv__55065__auto__ = cljs.core.deref(this__55057__auto____$1);
var newv__55060__auto__ = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(f__55061__auto__,oldv__55065__auto__,args__55072__auto__);
this__55057__auto____$1.extend_clj$core$IAtom3$validate$arity$3(null,self__.validator,newv__55060__auto__);

this__55057__auto____$1.extend_clj$core$IAtom3$compare_and_set_impl$arity$3(null,oldv__55065__auto__,newv__55060__auto__);

this__55057__auto____$1.extend_clj$core$IAtom3$notify_watches$arity$3(null,oldv__55065__auto__,newv__55060__auto__);

return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [oldv__55065__auto__,newv__55060__auto__], null);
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

(datascript.conn.Conn.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__55057__auto__,k__55066__auto__){
var self__ = this;
var this__55057__auto____$1 = this;
return this__55057__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__55066__auto__,null);
}));

(datascript.conn.Conn.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__55057__auto__,k__55066__auto__,not_found__55068__auto__){
var self__ = this;
var this__55057__auto____$1 = this;
var G__55615 = k__55066__auto__;
var G__55615__$1 = (((G__55615 instanceof cljs.core.Keyword))?G__55615.fqn:null);
switch (G__55615__$1) {
case "atom":
return self__.atom;

break;
default:
return not_found__55068__auto__;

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
var G__55643 = arguments.length;
switch (G__55643) {
case 1:
return datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
var args_arr__5922__auto__ = [];
var len__5897__auto___55871 = arguments.length;
var i__5898__auto___55872 = (0);
while(true){
if((i__5898__auto___55872 < len__5897__auto___55871)){
args_arr__5922__auto__.push((arguments[i__5898__auto___55872]));

var G__55873 = (i__5898__auto___55872 + (1));
i__5898__auto___55872 = G__55873;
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

(datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$variadic = (function (atom,rest__55073__auto__){
var opts__55074__auto__ = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.array_map,rest__55073__auto__);
var ref__55075__auto__ = (new datascript.conn.Conn(atom,null,cljs.core.PersistentArrayMap.EMPTY,cljs.core.PersistentArrayMap.EMPTY));
var temp__5829__auto___55879 = new cljs.core.Keyword(null,"validator","validator",-1966190681).cljs$core$IFn$_invoke$arity$1(opts__55074__auto__);
if((temp__5829__auto___55879 == null)){
} else {
var validator__55069__auto___55880 = temp__5829__auto___55879;
ref__55075__auto__.extend_clj$core$IAtom3$validate$arity$3(null,validator__55069__auto___55880,cljs.core.deref(ref__55075__auto__));

(ref__55075__auto__.validator = validator__55069__auto___55880);
}

var temp__5829__auto___55881 = new cljs.core.Keyword(null,"meta","meta",1499536964).cljs$core$IFn$_invoke$arity$1(opts__55074__auto__);
if((temp__5829__auto___55881 == null)){
} else {
var meta__55076__auto___55882 = temp__5829__auto___55881;
cljs.core.reset_meta_BANG_(ref__55075__auto__,meta__55076__auto___55882);
}

return ref__55075__auto__;
}));

/** @this {Function} */
(datascript.conn.__GT_Conn.cljs$lang$applyTo = (function (seq55640){
var G__55641 = cljs.core.first(seq55640);
var seq55640__$1 = cljs.core.next(seq55640);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__55641,seq55640__$1);
}));

(datascript.conn.__GT_Conn.cljs$lang$maxFixedArity = (1));


datascript.conn.make_conn = (function datascript$conn$make_conn(opts){
var G__55652 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(opts);
return (datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$1 ? datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$1(G__55652) : datascript.conn.__GT_Conn.call(null,G__55652));
});
datascript.conn.with$ = (function datascript$conn$with(var_args){
var G__55655 = arguments.length;
switch (G__55655) {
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
var G__55665 = arguments.length;
switch (G__55665) {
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
var G__55667 = arguments.length;
switch (G__55667) {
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
var G__55687 = arguments.length;
switch (G__55687) {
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
var seq__55705_55893 = cljs.core.seq(new cljs.core.Keyword(null,"listeners","listeners",394544445).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"atom","atom",-397043653).cljs$core$IFn$_invoke$arity$1(conn))));
var chunk__55706_55894 = null;
var count__55707_55895 = (0);
var i__55708_55896 = (0);
while(true){
if((i__55708_55896 < count__55707_55895)){
var vec__55715_55897 = chunk__55706_55894.cljs$core$IIndexed$_nth$arity$2(null,i__55708_55896);
var __55898 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55715_55897,(0),null);
var callback_55899 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55715_55897,(1),null);
(callback_55899.cljs$core$IFn$_invoke$arity$1 ? callback_55899.cljs$core$IFn$_invoke$arity$1(report) : callback_55899.call(null,report));


var G__55900 = seq__55705_55893;
var G__55901 = chunk__55706_55894;
var G__55902 = count__55707_55895;
var G__55903 = (i__55708_55896 + (1));
seq__55705_55893 = G__55900;
chunk__55706_55894 = G__55901;
count__55707_55895 = G__55902;
i__55708_55896 = G__55903;
continue;
} else {
var temp__5825__auto___55904 = cljs.core.seq(seq__55705_55893);
if(temp__5825__auto___55904){
var seq__55705_55905__$1 = temp__5825__auto___55904;
if(cljs.core.chunked_seq_QMARK_(seq__55705_55905__$1)){
var c__5694__auto___55906 = cljs.core.chunk_first(seq__55705_55905__$1);
var G__55907 = cljs.core.chunk_rest(seq__55705_55905__$1);
var G__55908 = c__5694__auto___55906;
var G__55909 = cljs.core.count(c__5694__auto___55906);
var G__55910 = (0);
seq__55705_55893 = G__55907;
chunk__55706_55894 = G__55908;
count__55707_55895 = G__55909;
i__55708_55896 = G__55910;
continue;
} else {
var vec__55719_55911 = cljs.core.first(seq__55705_55905__$1);
var __55912 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55719_55911,(0),null);
var callback_55913 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55719_55911,(1),null);
(callback_55913.cljs$core$IFn$_invoke$arity$1 ? callback_55913.cljs$core$IFn$_invoke$arity$1(report) : callback_55913.call(null,report));


var G__55914 = cljs.core.next(seq__55705_55905__$1);
var G__55915 = null;
var G__55916 = (0);
var G__55917 = (0);
seq__55705_55893 = G__55914;
chunk__55706_55894 = G__55915;
count__55707_55895 = G__55916;
i__55708_55896 = G__55917;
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
var G__55725 = arguments.length;
switch (G__55725) {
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
var report = datascript.db.map__GT_TxReport(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"db-before","db-before",-553691536),db_before,new cljs.core.Keyword(null,"db-after","db-after",-571884666),db,new cljs.core.Keyword(null,"tx-data","tx-data",934159761),cljs.core.concat.cljs$core$IFn$_invoke$arity$2((cljs.core.truth_(db_before)?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__55722_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__55722_SHARP_,new cljs.core.Keyword(null,"added","added",2057651688),false);
}),datascript.db._datoms(db_before,new cljs.core.Keyword(null,"eavt","eavt",-666437073),null,null,null,null)):null),datascript.db._datoms(db,new cljs.core.Keyword(null,"eavt","eavt",-666437073),null,null,null,null)),new cljs.core.Keyword(null,"tx-meta","tx-meta",1159283194),tx_meta], null));
if(cljs.core.truth_(datascript.storage.storage(db_before))){
datascript.storage.store.cljs$core$IFn$_invoke$arity$1(db);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"atom","atom",-397043653).cljs$core$IFn$_invoke$arity$1(conn),cljs.core.assoc,new cljs.core.Keyword(null,"db","db",993250759),db,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tx-tail","tx-tail",1116487556),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"db-last-stored","db-last-stored",-2068760702),db], 0));
} else {
cljs.core.reset_BANG_(conn,db);
}

var seq__55736_55923 = cljs.core.seq(new cljs.core.Keyword(null,"listeners","listeners",394544445).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"atom","atom",-397043653).cljs$core$IFn$_invoke$arity$1(conn))));
var chunk__55737_55924 = null;
var count__55738_55925 = (0);
var i__55739_55926 = (0);
while(true){
if((i__55739_55926 < count__55738_55925)){
var vec__55767_55927 = chunk__55737_55924.cljs$core$IIndexed$_nth$arity$2(null,i__55739_55926);
var __55930 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55767_55927,(0),null);
var callback_55931 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55767_55927,(1),null);
(callback_55931.cljs$core$IFn$_invoke$arity$1 ? callback_55931.cljs$core$IFn$_invoke$arity$1(report) : callback_55931.call(null,report));


var G__55934 = seq__55736_55923;
var G__55935 = chunk__55737_55924;
var G__55936 = count__55738_55925;
var G__55937 = (i__55739_55926 + (1));
seq__55736_55923 = G__55934;
chunk__55737_55924 = G__55935;
count__55738_55925 = G__55936;
i__55739_55926 = G__55937;
continue;
} else {
var temp__5825__auto___55938 = cljs.core.seq(seq__55736_55923);
if(temp__5825__auto___55938){
var seq__55736_55939__$1 = temp__5825__auto___55938;
if(cljs.core.chunked_seq_QMARK_(seq__55736_55939__$1)){
var c__5694__auto___55943 = cljs.core.chunk_first(seq__55736_55939__$1);
var G__55944 = cljs.core.chunk_rest(seq__55736_55939__$1);
var G__55945 = c__5694__auto___55943;
var G__55946 = cljs.core.count(c__5694__auto___55943);
var G__55947 = (0);
seq__55736_55923 = G__55944;
chunk__55737_55924 = G__55945;
count__55738_55925 = G__55946;
i__55739_55926 = G__55947;
continue;
} else {
var vec__55773_55951 = cljs.core.first(seq__55736_55939__$1);
var __55952 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55773_55951,(0),null);
var callback_55953 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55773_55951,(1),null);
(callback_55953.cljs$core$IFn$_invoke$arity$1 ? callback_55953.cljs$core$IFn$_invoke$arity$1(report) : callback_55953.call(null,report));


var G__55957 = cljs.core.next(seq__55736_55939__$1);
var G__55958 = null;
var G__55959 = (0);
var G__55960 = (0);
seq__55736_55923 = G__55957;
chunk__55737_55924 = G__55958;
count__55738_55925 = G__55959;
i__55739_55926 = G__55960;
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
var G__55829 = arguments.length;
switch (G__55829) {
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
