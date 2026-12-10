import "./cljs_env.js";
import "./cljs.core.js";
import "./shadow.grove.kv.js";
import "./shadow.grove.protocols.js";
import "./shadow.grove.runtime.js";
import "./shadow.grove.components.js";
goog.provide('shadow.grove.impl');
if((typeof shadow !== 'undefined') && (typeof shadow.grove !== 'undefined') && (typeof shadow.grove.impl !== 'undefined') && (typeof shadow.grove.impl.active_queries_ref !== 'undefined')){
} else {
shadow.grove.impl.active_queries_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}

/**
* @constructor
*/
shadow.grove.impl.KeyMap = (function (prims,kws,kw_keys,others){
this.prims = prims;
this.kws = kws;
this.kw_keys = kw_keys;
this.others = others;
});

(shadow.grove.impl.KeyMap.getBasis = (function (){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.with_meta(new cljs.core.Symbol(null,"prims","prims",772547842,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"js","js",-886355190,null)], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"kws","kws",-569541668,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"js","js",-886355190,null)], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"kw-keys","kw-keys",-78593533,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"js","js",-886355190,null)], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"others","others",-569561186,null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"not-native","not-native",-236392494,null),new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null))], null);
}));

(shadow.grove.impl.KeyMap.cljs$lang$type = true);

(shadow.grove.impl.KeyMap.cljs$lang$ctorStr = "shadow.grove.impl/KeyMap");

(shadow.grove.impl.KeyMap.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.grove.impl/KeyMap");
}));

/**
 * Positional factory function for shadow.grove.impl/KeyMap.
 */
shadow.grove.impl.__GT_KeyMap = (function shadow$grove$impl$__GT_KeyMap(prims,kws,kw_keys,others){
return (new shadow.grove.impl.KeyMap(prims,kws,kw_keys,others));
});

shadow.grove.impl.key_map = (function shadow$grove$impl$key_map(){
return (new shadow.grove.impl.KeyMap((new Map()),(new Map()),(new Map()),cljs.core.PersistentArrayMap.EMPTY));
});
shadow.grove.impl.km_get = (function shadow$grove$impl$km_get(m,key){
if(((typeof key === 'number') || (typeof key === 'string'))){
return m.prims.get(key);
} else {
if((key instanceof cljs.core.Keyword)){
return m.kws.get(key.fqn);
} else {
return cljs.core._lookup(m.others,key);

}
}
});
shadow.grove.impl.km_set_BANG_ = (function shadow$grove$impl$km_set_BANG_(m,key,val){
if(((typeof key === 'number') || (typeof key === 'string'))){
m.prims.set(key,val);
} else {
if((key instanceof cljs.core.Keyword)){
var fqn_80729 = key.fqn;
if(cljs.core.truth_(m.kws.has(fqn_80729))){
} else {
m.kw_keys.set(fqn_80729,key);
}

m.kws.set(fqn_80729,val);
} else {
(m.others = cljs.core._assoc(m.others,key,val));

}
}

return undefined;
});
shadow.grove.impl.km_delete_BANG_ = (function shadow$grove$impl$km_delete_BANG_(m,key){
if(((typeof key === 'number') || (typeof key === 'string'))){
m.prims.delete(key);
} else {
if((key instanceof cljs.core.Keyword)){
var fqn_80731 = key.fqn;
m.kws.delete(fqn_80731);

m.kw_keys.delete(fqn_80731);
} else {
(m.others = cljs.core._dissoc(m.others,key));

}
}

return undefined;
});
shadow.grove.impl.km_count = (function shadow$grove$impl$km_count(m){
return ((m.prims.size + m.kws.size) + cljs.core._count(m.others));
});
/**
 * (f key val) for every entry
 */
shadow.grove.impl.km_each = (function shadow$grove$impl$km_each(m,f){
m.prims.forEach((function (val,key){
return (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(key,val) : f.call(null,key,val));
}));

var kw_keys_80736 = m.kw_keys;
m.kws.forEach((function (val,fqn){
var G__80640 = kw_keys_80736.get(fqn);
var G__80641 = val;
return (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(G__80640,G__80641) : f.call(null,G__80640,G__80641));
}));

cljs.core._kv_reduce(m.others,(function (_,key,val){
(f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(key,val) : f.call(null,key,val));

return null;
}),null);

return undefined;
});
/**
 * (f acc key val) for every entry
 */
shadow.grove.impl.km_reduce = (function shadow$grove$impl$km_reduce(m,f,init){
var acc = cljs.core.volatile_BANG_(init);
shadow.grove.impl.km_each(m,(function (key,val){
return cljs.core.vreset_BANG_(acc,(function (){var G__80642 = cljs.core.deref(acc);
var G__80643 = key;
var G__80644 = val;
return (f.cljs$core$IFn$_invoke$arity$3 ? f.cljs$core$IFn$_invoke$arity$3(G__80642,G__80643,G__80644) : f.call(null,G__80642,G__80643,G__80644));
})());
}));

return cljs.core.deref(acc);
});
shadow.grove.impl.notify_sub = (function shadow$grove$impl$notify_sub(sub){
return shadow.grove.protocols.invalidate_BANG_(sub);
});
shadow.grove.impl.subs_add = (function shadow$grove$impl$subs_add(subs,sub){
if((subs == null)){
return sub;
} else {
if((subs instanceof Set)){
subs.add(sub);

return subs;
} else {
if((subs === sub)){
return subs;
} else {
var G__80646 = (new Set());
G__80646.add(subs);

G__80646.add(sub);

return G__80646;

}
}
}
});
shadow.grove.impl.subs_del = (function shadow$grove$impl$subs_del(subs,sub){
if((subs == null)){
return null;
} else {
if((subs === sub)){
return null;
} else {
if((subs instanceof Set)){
subs.delete(sub);

if((subs.size === (0))){
return null;
} else {
return subs;
}
} else {
return subs;

}
}
}
});
shadow.grove.impl.subs_notify = (function shadow$grove$impl$subs_notify(subs){
if((subs == null)){
} else {
if((subs instanceof Set)){
subs.forEach(shadow.grove.impl.notify_sub);
} else {
shadow.grove.protocols.invalidate_BANG_(subs);

}
}

return undefined;
});

/**
* @constructor
*/
shadow.grove.impl.TableIndex = (function (kv_table,all,keys){
this.kv_table = kv_table;
this.all = all;
this.keys = keys;
});

(shadow.grove.impl.TableIndex.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"kv-table","kv-table",-1608816534,null),cljs.core.with_meta(new cljs.core.Symbol(null,"all","all",-1762306027,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"keys","keys",-1586012071,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"KeyMap","KeyMap",53256269,null)], null))], null);
}));

(shadow.grove.impl.TableIndex.cljs$lang$type = true);

(shadow.grove.impl.TableIndex.cljs$lang$ctorStr = "shadow.grove.impl/TableIndex");

(shadow.grove.impl.TableIndex.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.grove.impl/TableIndex");
}));

/**
 * Positional factory function for shadow.grove.impl/TableIndex.
 */
shadow.grove.impl.__GT_TableIndex = (function shadow$grove$impl$__GT_TableIndex(kv_table,all,keys){
return (new shadow.grove.impl.TableIndex(kv_table,all,keys));
});

if((typeof shadow !== 'undefined') && (typeof shadow.grove !== 'undefined') && (typeof shadow.grove.impl !== 'undefined') && (typeof shadow.grove.impl.read_index !== 'undefined')){
} else {
shadow.grove.impl.read_index = shadow.grove.impl.key_map();
}
shadow.grove.impl.get_table_index = (function shadow$grove$impl$get_table_index(kv_table){
var ti = shadow.grove.impl.km_get(shadow.grove.impl.read_index,kv_table);
if((!((ti == null)))){
return ti;
} else {
var ti__$1 = (new shadow.grove.impl.TableIndex(kv_table,null,shadow.grove.impl.key_map()));
shadow.grove.impl.km_set_BANG_(shadow.grove.impl.read_index,kv_table,ti__$1);

return ti__$1;
}
});
shadow.grove.impl.keys_add_BANG_ = (function shadow$grove$impl$keys_add_BANG_(keys,key,sub){
var subs = shadow.grove.impl.km_get(keys,key);
var next = shadow.grove.impl.subs_add(subs,sub);
if((subs === next)){
return null;
} else {
return shadow.grove.impl.km_set_BANG_(keys,key,next);
}
});
shadow.grove.impl.keys_del_BANG_ = (function shadow$grove$impl$keys_del_BANG_(keys,key,sub){
var subs = shadow.grove.impl.km_get(keys,key);
if((subs == null)){
return null;
} else {
if((shadow.grove.impl.subs_del(subs,sub) == null)){
return shadow.grove.impl.km_delete_BANG_(keys,key);
} else {
return null;
}
}
});
shadow.grove.impl.index_key_add_BANG_ = (function shadow$grove$impl$index_key_add_BANG_(kv_table,key,sub){
return shadow.grove.impl.keys_add_BANG_(shadow.grove.impl.get_table_index(kv_table).keys,key,sub);
});
shadow.grove.impl.index_key_del_BANG_ = (function shadow$grove$impl$index_key_del_BANG_(kv_table,key,sub){
var temp__5829__auto__ = shadow.grove.impl.km_get(shadow.grove.impl.read_index,kv_table);
if((temp__5829__auto__ == null)){
return null;
} else {
var ti = temp__5829__auto__;
return shadow.grove.impl.keys_del_BANG_(ti.keys,key,sub);
}
});
shadow.grove.impl.index_table_add_BANG_ = (function shadow$grove$impl$index_table_add_BANG_(kv_table,sub){
var ti = shadow.grove.impl.get_table_index(kv_table);
return (ti.all = shadow.grove.impl.subs_add(ti.all,sub));
});
shadow.grove.impl.index_table_del_BANG_ = (function shadow$grove$impl$index_table_del_BANG_(kv_table,sub){
var temp__5829__auto__ = shadow.grove.impl.km_get(shadow.grove.impl.read_index,kv_table);
if((temp__5829__auto__ == null)){
return null;
} else {
var ti = temp__5829__auto__;
return (ti.all = shadow.grove.impl.subs_del(ti.all,sub));
}
});
/**
 * calls (f acc kv-table key) for every key the mounted UI currently reads,
 * through sg/kv-lookup or in a sg/query. see read-tables for reads of whole tables
 */
shadow.grove.impl.reduce_read_keys = (function shadow$grove$impl$reduce_read_keys(f,init){
return shadow.grove.impl.km_reduce(shadow.grove.impl.read_index,(function (acc,kv_table,ti){
return shadow.grove.impl.km_reduce(ti.keys,(function (acc__$1,key,_){
return (f.cljs$core$IFn$_invoke$arity$3 ? f.cljs$core$IFn$_invoke$arity$3(acc__$1,kv_table,key) : f.call(null,acc__$1,kv_table,key));
}),acc);
}),init);
});
/**
 * vector of [kv-table key] tuples the mounted UI currently reads
 */
shadow.grove.impl.read_keys = (function shadow$grove$impl$read_keys(){
return cljs.core.persistent_BANG_(shadow.grove.impl.reduce_read_keys((function (acc,kv_table,key){
return cljs.core.conj_BANG_.cljs$core$IFn$_invoke$arity$2(acc,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [kv_table,key], null));
}),cljs.core.transient$(cljs.core.PersistentVector.EMPTY)));
});
/**
 * vector of the kv-tables the mounted UI currently reads as a whole,
 * so it depends on every key of them
 */
shadow.grove.impl.read_tables = (function shadow$grove$impl$read_tables(){
return cljs.core.persistent_BANG_(shadow.grove.impl.km_reduce(shadow.grove.impl.read_index,(function (acc,kv_table,ti){
if((ti.all == null)){
return acc;
} else {
return cljs.core.conj_BANG_.cljs$core$IFn$_invoke$arity$2(acc,kv_table);
}
}),cljs.core.transient$(cljs.core.PersistentVector.EMPTY)));
});
if((typeof shadow !== 'undefined') && (typeof shadow.grove !== 'undefined') && (typeof shadow.grove.impl !== 'undefined') && (typeof shadow.grove.impl.invalidation_id !== 'undefined')){
} else {
shadow.grove.impl.invalidation_id = (0);
}
shadow.grove.impl.invalidate_kv_BANG_ = (function shadow$grove$impl$invalidate_kv_BANG_(tx_info){
(shadow.grove.impl.invalidation_id = (shadow.grove.impl.invalidation_id + (1)));

tx_info.cljs$core$IKVReduce$_kv_reduce$arity$3(null,(function (_,kv_table,table_info){
var temp__5829__auto___80748 = shadow.grove.impl.km_get(shadow.grove.impl.read_index,kv_table);
if((temp__5829__auto___80748 == null)){
} else {
var ti_80749 = temp__5829__auto___80748;
var keys_new_80750 = new cljs.core.Keyword(null,"keys-new","keys-new",546185618).cljs$core$IFn$_invoke$arity$1(table_info);
var keys_updated_80751 = new cljs.core.Keyword(null,"keys-updated","keys-updated",1209111301).cljs$core$IFn$_invoke$arity$1(table_info);
var keys_removed_80752 = new cljs.core.Keyword(null,"keys-removed","keys-removed",-110314827).cljs$core$IFn$_invoke$arity$1(table_info);
if((((cljs.core.count(keys_new_80750) > (0))) || ((((cljs.core.count(keys_updated_80751) > (0))) || ((cljs.core.count(keys_removed_80752) > (0))))))){
shadow.grove.impl.subs_notify(ti_80749.all);

var keys_80753 = ti_80749.keys;
var read_count_80754 = shadow.grove.impl.km_count(keys_80753);
var n_new_80755 = cljs.core.count(keys_new_80750);
var n_updated_80756 = cljs.core.count(keys_updated_80751);
var n_removed_80757 = cljs.core.count(keys_removed_80752);
if((read_count_80754 === (0))){
} else {
if((read_count_80754 <= ((n_new_80755 + n_updated_80756) + n_removed_80757))){
shadow.grove.impl.km_each(keys_80753,(function (key,subs){
if((((((n_updated_80756 > (0))) && (cljs.core.contains_QMARK_(keys_updated_80751,key)))) || ((((((n_removed_80757 > (0))) && (cljs.core.contains_QMARK_(keys_removed_80752,key)))) || ((((n_new_80755 > (0))) && (cljs.core.contains_QMARK_(keys_new_80750,key)))))))){
return shadow.grove.impl.subs_notify(subs);
} else {
return null;
}
}));
} else {
var notify_80758 = (function (___$1,key){
shadow.grove.impl.subs_notify(shadow.grove.impl.km_get(keys_80753,key));

return null;
});
cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(notify_80758,null,keys_new_80750);

cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(notify_80758,null,keys_updated_80751);

cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(notify_80758,null,keys_removed_80752);

}
}
} else {
}
}

return null;
}),null);

return undefined;
});
shadow.grove.impl.merge_result = (function shadow$grove$impl$merge_result(tx_env,ev,result){
if((result == null)){
return tx_env;
} else {
if((!(cljs.core.map_QMARK_(result)))){
throw (new Error((""+"tx handler returned invalid result for event "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"e","e",1381269198).cljs$core$IFn$_invoke$arity$1(ev)))));
} else {
if((new cljs.core.Keyword("shadow.grove.impl","tx-guard","shadow.grove.impl/tx-guard",1063602673).cljs$core$IFn$_invoke$arity$1(tx_env) === new cljs.core.Keyword("shadow.grove.impl","tx-guard","shadow.grove.impl/tx-guard",1063602673).cljs$core$IFn$_invoke$arity$1(result))){
return result;
} else {
throw (new Error((""+"tx handler returned invalid result for event"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"e","e",1381269198).cljs$core$IFn$_invoke$arity$1(ev))+", expected a modified env")));

}
}
}
});
shadow.grove.impl.unhandled_event_ex_BANG_ = (function shadow$grove$impl$unhandled_event_ex_BANG_(ev_id,tx,origin){
if(cljs.core.truth_((function (){var and__5160__auto__ = goog.DEBUG;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.map_QMARK_(origin);
} else {
return and__5160__auto__;
}
})())){
var comp = shadow.grove.components.get_component(origin);
var err_msg = (""+"Unhandled Event "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev_id)+"\n    Component Trace:");
while(true){
if(cljs.core.not(comp)){
console.error(err_msg);

throw (new Error((""+"Unhandled Event "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev_id))));
} else {
var G__80764 = shadow.grove.components.get_parent(comp);
var G__80765 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err_msg)+"\n    "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(shadow.grove.components.get_component_name(comp)));
comp = G__80764;
err_msg = G__80765;
continue;
}
break;
}
} else {
console.error("Unhandled event",ev_id,tx,origin);

throw (new Error((""+"Unhandled Event "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev_id))));
}
});
shadow.grove.impl.call_interceptors = (function shadow$grove$impl$call_interceptors(interceptors,tx_env){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (tx_env__$1,handler){
if((handler == null)){
return tx_env__$1;
} else {
var result = handler(tx_env__$1);
if((new cljs.core.Keyword("shadow.grove.impl","tx-guard","shadow.grove.impl/tx-guard",1063602673).cljs$core$IFn$_invoke$arity$1(result) === new cljs.core.Keyword("shadow.grove.impl","tx-guard","shadow.grove.impl/tx-guard",1063602673).cljs$core$IFn$_invoke$arity$1(tx_env__$1))){
} else {
throw (new Error("interceptor didn't return tx-env"));
}

return result;
}
}),tx_env,interceptors);
});
shadow.grove.impl.tx_reporter = null;
shadow.grove.impl.do_tx_report = (function shadow$grove$impl$do_tx_report(tx_env){
if((shadow.grove.impl.tx_reporter == null)){
return null;
} else {
return shadow.grove.runtime.next_tick((function (){
return shadow.grove.impl.tx_reporter(tx_env);
}));
}
});
shadow.grove.impl.kv_interceptor = (function shadow$grove$impl$kv_interceptor(tx_env){
var rt_ref = new cljs.core.Keyword("shadow.grove","runtime-ref","shadow.grove/runtime-ref",555646968).cljs$core$IFn$_invoke$arity$1(tx_env);
var before = new cljs.core.Keyword("shadow.grove","kv","shadow.grove/kv",556503171).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(rt_ref));
var tx_before = before.cljs$core$IKVReduce$_kv_reduce$arity$3(null,(function (tx_env__$1,kv_table,kv){
return tx_env__$1.cljs$core$IAssociative$_assoc$arity$3(null,kv_table,shadow.grove.kv.transacted(kv));
}),tx_env);
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(tx_before,new cljs.core.Keyword("shadow.grove","tx-after","shadow.grove/tx-after",412311980),cljs.core.conj,(function shadow$grove$impl$kv_interceptor_$_kv_interceptor_after(tx_env__$1){
if((new cljs.core.Keyword("shadow.grove","kv","shadow.grove/kv",556503171).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(rt_ref)) === before)){
} else {
throw (new Error("someone messed with kv state while in tx"));
}

var tx_info = before.cljs$core$IKVReduce$_kv_reduce$arity$3(null,(function (tx_info,kv_table,_){
var kv = tx_env__$1.cljs$core$ILookup$_lookup$arity$2(null,kv_table);
var kv__$1 = (((kv instanceof shadow.grove.kv.TransactedData))?kv:(((kv == null))?(function (){var kv_actual = cljs.core._lookup(tx_before,kv_table);
return cljs.core._kv_reduce(kv_actual,(function (kv__$1,k,v){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(kv__$1,k);
}),kv_actual);
})():((cljs.core.map_QMARK_(kv))?shadow.grove.kv.transacted_replace(cljs.core._lookup(tx_before,kv_table),kv):(function (){throw (new Error((""+"during transaction the "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(kv_table)+" was replaced with an invalid return value: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.type(kv)))))})()
)));
var commit = kv__$1.shadow$grove$kv$ITxCommit$tx_commit_BANG_$arity$1(null);
if((new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(commit) === new cljs.core.Keyword(null,"data-before","data-before",528494321).cljs$core$IFn$_invoke$arity$1(commit))){
return tx_info;
} else {
return tx_info.cljs$core$IAssociative$_assoc$arity$3(null,kv_table,commit);
}
}),cljs.core.PersistentArrayMap.EMPTY);
var kv_after = cljs.core._kv_reduce(tx_info,(function (m,kv_table,tx_info__$1){
return m.cljs$core$IAssociative$_assoc$arity$3(null,kv_table,new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(tx_info__$1));
}),before);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(rt_ref,cljs.core.assoc,new cljs.core.Keyword("shadow.grove","kv","shadow.grove/kv",556503171),kv_after);

shadow.grove.impl.invalidate_kv_BANG_(tx_info);

return before.cljs$core$IKVReduce$_kv_reduce$arity$3(null,(function (tx_env__$2,kv_table,_){
return tx_env__$2.cljs$core$IMap$_dissoc$arity$2(null,kv_table);
}),tx_env__$1.cljs$core$IAssociative$_assoc$arity$3(null,new cljs.core.Keyword("shadow.grove","tx-info","shadow.grove/tx-info",536926930),tx_info));
}));
});
shadow.grove.impl.process_event = (function shadow$grove$impl$process_event(rt_ref,ev,dom_ev,origin){
if(cljs.core.map_QMARK_(ev)){
} else {
throw (new Error("Assert failed: (map? ev)"));
}

var map__80687 = cljs.core.deref(rt_ref);
var map__80687__$1 = cljs.core.__destructure_map(map__80687);
var env = map__80687__$1;
var event_config = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80687__$1,new cljs.core.Keyword("shadow.grove","event-config","shadow.grove/event-config",1344327341));
var event_interceptors = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80687__$1,new cljs.core.Keyword("shadow.grove","event-interceptors","shadow.grove/event-interceptors",1389832382));
var fx_config = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80687__$1,new cljs.core.Keyword("shadow.grove","fx-config","shadow.grove/fx-config",1659378758));
var ev_id = new cljs.core.Keyword(null,"e","e",1381269198).cljs$core$IFn$_invoke$arity$1(ev);
var handler = (function (){var or__5162__auto__ = new cljs.core.Keyword("shadow.grove","tx","shadow.grove/tx",-1105384755).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(ev));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(event_config,ev_id);
}
})();
if(cljs.core.not(handler)){
return shadow.grove.impl.unhandled_event_ex_BANG_(ev_id,ev,origin);
} else {
try{var tx_guard = (new Object());
var tx_done_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
var tx_env = new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword("shadow.grove.impl","tx-guard","shadow.grove.impl/tx-guard",1063602673),tx_guard,new cljs.core.Keyword("shadow.grove","runtime-ref","shadow.grove/runtime-ref",555646968),rt_ref,new cljs.core.Keyword("shadow.grove","tx-after","shadow.grove/tx-after",412311980),cljs.core.List.EMPTY,new cljs.core.Keyword("shadow.grove","fx","shadow.grove/fx",-1712376559),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword("shadow.grove","origin","shadow.grove/origin",470160883),origin,new cljs.core.Keyword("shadow.grove","dom-event","shadow.grove/dom-event",719017637),dom_ev,new cljs.core.Keyword("shadow.grove","event","shadow.grove/event",984518123),ev], null);
var tx_env__$1 = shadow.grove.impl.call_interceptors(event_interceptors,tx_env);
var handler_result = (handler.cljs$core$IFn$_invoke$arity$3 ? handler.cljs$core$IFn$_invoke$arity$3(tx_env__$1,ev,dom_ev) : handler.call(null,tx_env__$1,ev,dom_ev));
var result = shadow.grove.impl.merge_result(tx_env__$1,ev,handler_result);
var result__$1 = shadow.grove.impl.call_interceptors(new cljs.core.Keyword("shadow.grove","tx-after","shadow.grove/tx-after",412311980).cljs$core$IFn$_invoke$arity$1(result),result);
shadow.grove.runtime.next_tick((function (){
var seq__80693 = cljs.core.seq(new cljs.core.Keyword("shadow.grove","fx","shadow.grove/fx",-1712376559).cljs$core$IFn$_invoke$arity$1(result__$1));
var chunk__80694 = null;
var count__80695 = (0);
var i__80696 = (0);
while(true){
if((i__80696 < count__80695)){
var vec__80706 = chunk__80694.cljs$core$IIndexed$_nth$arity$2(null,i__80696);
var fx_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80706,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80706,(1),null);
var fx_fn_80797 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fx_config,fx_key);
var fx_env_80798 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(result__$1,new cljs.core.Keyword(null,"transact!","transact!",-822725810),((function (seq__80693,chunk__80694,count__80695,i__80696,fx_fn_80797,vec__80706,fx_key,value,tx_guard,tx_done_ref,tx_env,tx_env__$1,handler_result,result,result__$1,map__80687,map__80687__$1,env,event_config,event_interceptors,fx_config,ev_id,handler){
return (function (fx_tx){
if(cljs.core.truth_(cljs.core.deref(tx_done_ref))){
} else {
throw (new Error("cannot start another tx yet, current one is still running. transact! is meant for async events",cljs.core.PersistentArrayMap.EMPTY));
}

return (shadow.grove.impl.process_event.cljs$core$IFn$_invoke$arity$4 ? shadow.grove.impl.process_event.cljs$core$IFn$_invoke$arity$4(rt_ref,fx_tx,null,origin) : shadow.grove.impl.process_event.call(null,rt_ref,fx_tx,null,origin));
});})(seq__80693,chunk__80694,count__80695,i__80696,fx_fn_80797,vec__80706,fx_key,value,tx_guard,tx_done_ref,tx_env,tx_env__$1,handler_result,result,result__$1,map__80687,map__80687__$1,env,event_config,event_interceptors,fx_config,ev_id,handler))
);
if(cljs.core.not(fx_fn_80797)){
throw (new Error((""+"unknown fx "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fx_key))));
} else {
(fx_fn_80797.cljs$core$IFn$_invoke$arity$2 ? fx_fn_80797.cljs$core$IFn$_invoke$arity$2(fx_env_80798,value) : fx_fn_80797.call(null,fx_env_80798,value));
}


var G__80807 = seq__80693;
var G__80808 = chunk__80694;
var G__80809 = count__80695;
var G__80810 = (i__80696 + (1));
seq__80693 = G__80807;
chunk__80694 = G__80808;
count__80695 = G__80809;
i__80696 = G__80810;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__80693);
if(temp__5825__auto__){
var seq__80693__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__80693__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__80693__$1);
var G__80811 = cljs.core.chunk_rest(seq__80693__$1);
var G__80812 = c__5694__auto__;
var G__80813 = cljs.core.count(c__5694__auto__);
var G__80814 = (0);
seq__80693 = G__80811;
chunk__80694 = G__80812;
count__80695 = G__80813;
i__80696 = G__80814;
continue;
} else {
var vec__80709 = cljs.core.first(seq__80693__$1);
var fx_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80709,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80709,(1),null);
var fx_fn_80816 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fx_config,fx_key);
var fx_env_80817 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(result__$1,new cljs.core.Keyword(null,"transact!","transact!",-822725810),((function (seq__80693,chunk__80694,count__80695,i__80696,fx_fn_80816,vec__80709,fx_key,value,seq__80693__$1,temp__5825__auto__,tx_guard,tx_done_ref,tx_env,tx_env__$1,handler_result,result,result__$1,map__80687,map__80687__$1,env,event_config,event_interceptors,fx_config,ev_id,handler){
return (function (fx_tx){
if(cljs.core.truth_(cljs.core.deref(tx_done_ref))){
} else {
throw (new Error("cannot start another tx yet, current one is still running. transact! is meant for async events",cljs.core.PersistentArrayMap.EMPTY));
}

return (shadow.grove.impl.process_event.cljs$core$IFn$_invoke$arity$4 ? shadow.grove.impl.process_event.cljs$core$IFn$_invoke$arity$4(rt_ref,fx_tx,null,origin) : shadow.grove.impl.process_event.call(null,rt_ref,fx_tx,null,origin));
});})(seq__80693,chunk__80694,count__80695,i__80696,fx_fn_80816,vec__80709,fx_key,value,seq__80693__$1,temp__5825__auto__,tx_guard,tx_done_ref,tx_env,tx_env__$1,handler_result,result,result__$1,map__80687,map__80687__$1,env,event_config,event_interceptors,fx_config,ev_id,handler))
);
if(cljs.core.not(fx_fn_80816)){
throw (new Error((""+"unknown fx "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fx_key))));
} else {
(fx_fn_80816.cljs$core$IFn$_invoke$arity$2 ? fx_fn_80816.cljs$core$IFn$_invoke$arity$2(fx_env_80817,value) : fx_fn_80816.call(null,fx_env_80817,value));
}


var G__80822 = cljs.core.next(seq__80693__$1);
var G__80823 = null;
var G__80824 = (0);
var G__80825 = (0);
seq__80693 = G__80822;
chunk__80694 = G__80823;
count__80695 = G__80824;
i__80696 = G__80825;
continue;
}
} else {
return null;
}
}
break;
}
}));

shadow.grove.impl.do_tx_report(result__$1);

cljs.core.reset_BANG_(tx_done_ref,true);

return new cljs.core.Keyword(null,"return","return",-1891502105).cljs$core$IFn$_invoke$arity$1(result__$1);
}catch (e80689){var e = e80689;
var event_error_handler = new cljs.core.Keyword("shadow.grove","event-error-handler","shadow.grove/event-error-handler",1371547629).cljs$core$IFn$_invoke$arity$1(env);
return (event_error_handler.cljs$core$IFn$_invoke$arity$4 ? event_error_handler.cljs$core$IFn$_invoke$arity$4(env,ev,origin,e) : event_error_handler.call(null,env,ev,origin,e));
}}
});
shadow.grove.impl.lazy_seq_QMARK_ = (function shadow$grove$impl$lazy_seq_QMARK_(thing){
return (((thing instanceof cljs.core.LazySeq)) && ((!(cljs.core.realized_QMARK_(thing)))));
});
shadow.grove.impl.diff_reads_BANG_ = (function shadow$grove$impl$diff_reads_BANG_(reads,other_reads,f,sub){
return reads.cljs$core$IKVReduce$_kv_reduce$arity$3(null,(function (_,kv_table,table_keys){
var other_keys_80827 = other_reads.cljs$core$ILookup$_lookup$arity$2(null,kv_table);
if((table_keys === other_keys_80827)){
} else {
var keys_80828 = shadow.grove.impl.get_table_index(kv_table).keys;
if((other_keys_80827 == null)){
cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (___$1,key){
(f.cljs$core$IFn$_invoke$arity$3 ? f.cljs$core$IFn$_invoke$arity$3(keys_80828,key,sub) : f.call(null,keys_80828,key,sub));

return null;
}),null,table_keys);
} else {
cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (___$1,key){
if(cljs.core.contains_QMARK_(other_keys_80827,key)){
} else {
(f.cljs$core$IFn$_invoke$arity$3 ? f.cljs$core$IFn$_invoke$arity$3(keys_80828,key,sub) : f.call(null,keys_80828,key,sub));
}

return null;
}),null,table_keys);
}
}

return null;
}),null);
});
shadow.grove.impl.table_in_QMARK_ = (function shadow$grove$impl$table_in_QMARK_(tables,kv_table){
var i = (0);
while(true){
if((i >= tables.length)){
return false;
} else {
if(cljs.core.keyword_identical_QMARK_(kv_table,(tables[i]))){
return true;
} else {
var G__80833 = (i + (1));
i = G__80833;
continue;

}
}
break;
}
});
shadow.grove.impl.diff_tables_BANG_ = (function shadow$grove$impl$diff_tables_BANG_(tables,other_tables,f,sub){
var n__5762__auto__ = tables.length;
var i = (0);
while(true){
if((i < n__5762__auto__)){
var kv_table_80834 = (tables[i]);
if(shadow.grove.impl.table_in_QMARK_(other_tables,kv_table_80834)){
} else {
(f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(kv_table_80834,sub) : f.call(null,kv_table_80834,sub));
}

var G__80836 = (i + (1));
i = G__80836;
continue;
} else {
return null;
}
break;
}
});
shadow.grove.impl.no_tables = [];

/**
* @constructor
 * @implements {shadow.grove.protocols.IInvalidateSlot}
*/
shadow.grove.impl.Query = (function (query_key,rt_ref,subs,invalidated,invalidation,read_keys,read_tables,result){
this.query_key = query_key;
this.rt_ref = rt_ref;
this.subs = subs;
this.invalidated = invalidated;
this.invalidation = invalidation;
this.read_keys = read_keys;
this.read_tables = read_tables;
this.result = result;
});
(shadow.grove.impl.Query.prototype.shadow$grove$protocols$IInvalidateSlot$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.grove.impl.Query.prototype.shadow$grove$protocols$IInvalidateSlot$invalidate_BANG_$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
(self__.invalidated = true);

if((self__.invalidation === shadow.grove.impl.invalidation_id)){
return null;
} else {
(self__.invalidation = shadow.grove.impl.invalidation_id);

return self__.subs.forEach(shadow.grove.impl.notify_sub);
}
}));

(shadow.grove.impl.Query.prototype.add_sub = (function (ref){
var self__ = this;
var this$ = this;
return self__.subs.add(ref);
}));

(shadow.grove.impl.Query.prototype.del_sub = (function (ref){
var self__ = this;
var this$ = this;
self__.subs.delete(ref);

if((self__.subs.size === (0))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(shadow.grove.impl.active_queries_ref,cljs.core.dissoc,self__.query_key);

shadow.grove.impl.diff_reads_BANG_(self__.read_keys,cljs.core.PersistentArrayMap.EMPTY,shadow.grove.impl.keys_del_BANG_,this$);

shadow.grove.impl.diff_tables_BANG_(self__.read_tables,shadow.grove.impl.no_tables,shadow.grove.impl.index_table_del_BANG_,this$);

(self__.read_keys = cljs.core.PersistentArrayMap.EMPTY);

return (self__.read_tables = shadow.grove.impl.no_tables);
} else {
return null;
}
}));

(shadow.grove.impl.Query.prototype.run_BANG_ = (function (){
var self__ = this;
var this$ = this;
var kv_80844 = new cljs.core.Keyword("shadow.grove","kv","shadow.grove/kv",556503171).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(self__.rt_ref));
var query_env_80845 = cljs.core._kv_reduce(kv_80844,(function (query_env_80845,kv_table,kv__$1){
return cljs.core._assoc(query_env_80845,kv_table,shadow.grove.kv.observed(kv__$1));
}),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("shadow.grove","runtime-ref","shadow.grove/runtime-ref",555646968),self__.rt_ref,new cljs.core.Keyword("shadow.grove","previous-result","shadow.grove/previous-result",844599257),self__.result], null));
var next_result_80846 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(self__.query_key.cljs$core$IIndexed$_nth$arity$2(null,(0)),query_env_80845,self__.query_key.cljs$core$IIndexed$_nth$arity$2(null,(1)));
var __80847 = ((shadow.grove.impl.lazy_seq_QMARK_(next_result_80846))?(function (){throw (new Error("query functions are not allowed to return lazy sequences!"))})():null);
var next_tables_80848 = [];
var next_keys_80849 = cljs.core._kv_reduce(kv_80844,(function (reads,kv_table,___$1){
var observed = query_env_80845.cljs$core$ILookup$_lookup$arity$2(null,kv_table);
var res = observed.shadow$grove$kv$IObserved$observed_keys$arity$1(null);
var kv_keys = res.cljs$core$IIndexed$_nth$arity$2(null,(1));
if(cljs.core.truth_(res.cljs$core$IIndexed$_nth$arity$2(null,(0)))){
next_tables_80848.push(kv_table);
} else {
}

if((kv_keys.cljs$core$ICounted$_count$arity$1(null) === (0))){
return reads;
} else {
return reads.cljs$core$IAssociative$_assoc$arity$3(null,kv_table,kv_keys);
}
}),cljs.core.PersistentArrayMap.EMPTY);
shadow.grove.impl.diff_reads_BANG_(next_keys_80849,self__.read_keys,shadow.grove.impl.keys_add_BANG_,this$);

shadow.grove.impl.diff_reads_BANG_(self__.read_keys,next_keys_80849,shadow.grove.impl.keys_del_BANG_,this$);

shadow.grove.impl.diff_tables_BANG_(next_tables_80848,self__.read_tables,shadow.grove.impl.index_table_add_BANG_,this$);

shadow.grove.impl.diff_tables_BANG_(self__.read_tables,next_tables_80848,shadow.grove.impl.index_table_del_BANG_,this$);

(self__.read_keys = next_keys_80849);

(self__.read_tables = next_tables_80848);

(self__.invalidated = false);

(self__.result = next_result_80846);

return undefined;
}));

(shadow.grove.impl.Query.prototype.get_result = (function (){
var self__ = this;
var this$ = this;
if(cljs.core.truth_(self__.invalidated)){
this$.run_BANG_();
} else {
}

return self__.result;
}));

(shadow.grove.impl.Query.getBasis = (function (){
return new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.with_meta(new cljs.core.Symbol(null,"query-key","query-key",-1881063798,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"not-native","not-native",-236392494,null)], null)),new cljs.core.Symbol(null,"rt-ref","rt-ref",-878707630,null),new cljs.core.Symbol(null,"subs","subs",1453849536,null),cljs.core.with_meta(new cljs.core.Symbol(null,"invalidated","invalidated",1469865442,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"invalidation","invalidation",-1347784091,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"read-keys","read-keys",1110378906,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"read-tables","read-tables",1209689529,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"result","result",-1239343558,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null))], null);
}));

(shadow.grove.impl.Query.cljs$lang$type = true);

(shadow.grove.impl.Query.cljs$lang$ctorStr = "shadow.grove.impl/Query");

(shadow.grove.impl.Query.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.grove.impl/Query");
}));

/**
 * Positional factory function for shadow.grove.impl/Query.
 */
shadow.grove.impl.__GT_Query = (function shadow$grove$impl$__GT_Query(query_key,rt_ref,subs,invalidated,invalidation,read_keys,read_tables,result){
return (new shadow.grove.impl.Query(query_key,rt_ref,subs,invalidated,invalidation,read_keys,read_tables,result));
});

shadow.grove.impl.setup_query = (function shadow$grove$impl$setup_query(rt_ref,query_key){
var q = (new shadow.grove.impl.Query(query_key,rt_ref,(new Set()),true,(0),cljs.core.PersistentArrayMap.EMPTY,shadow.grove.impl.no_tables,null));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(shadow.grove.impl.active_queries_ref,cljs.core.assoc,query_key,q);

return q;
});
shadow.grove.impl.get_query = (function shadow$grove$impl$get_query(rt_ref,read_fn,args){
var query_key = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [read_fn,args], null);
var or__5162__auto__ = cljs.core._lookup(cljs.core.deref(shadow.grove.impl.active_queries_ref),query_key);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return shadow.grove.impl.setup_query(rt_ref,query_key);
}
});
shadow.grove.impl.slot_query = (function shadow$grove$impl$slot_query(args,read_fn){
var ref = shadow.grove.runtime.claim_slot_BANG_(new cljs.core.Keyword("shadow.grove.impl","slot-query","shadow.grove.impl/slot-query",-882075727));
var rt_ref = new cljs.core.Keyword("shadow.grove","runtime-ref","shadow.grove/runtime-ref",555646968).cljs$core$IFn$_invoke$arity$1(shadow.grove.runtime._STAR_env_STAR_);
var query = shadow.grove.impl.get_query(rt_ref,read_fn,args);
if((cljs.core.deref(ref) == null)){
shadow.grove.components.set_cleanup_BANG_(ref,(function (query__$1){
return query__$1.del_sub(ref);
}));
} else {
}

if((query === cljs.core.deref(ref))){
} else {
var temp__5829__auto___80866 = cljs.core.deref(ref);
if((temp__5829__auto___80866 == null)){
} else {
var prev_query_80867 = temp__5829__auto___80866;
prev_query_80867.del_sub(ref);
}

query.add_sub(ref);

cljs.core.reset_BANG_(ref,query);
}

return query.get_result();
});

/**
* @constructor
*/
shadow.grove.impl.KvRead = (function (ref,kv_table,key){
this.ref = ref;
this.kv_table = kv_table;
this.key = key;
});

(shadow.grove.impl.KvRead.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ref","ref",-1364538802,null),cljs.core.with_meta(new cljs.core.Symbol(null,"kv-table","kv-table",-1608816534,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"key","key",124488940,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null))], null);
}));

(shadow.grove.impl.KvRead.cljs$lang$type = true);

(shadow.grove.impl.KvRead.cljs$lang$ctorStr = "shadow.grove.impl/KvRead");

(shadow.grove.impl.KvRead.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.grove.impl/KvRead");
}));

/**
 * Positional factory function for shadow.grove.impl/KvRead.
 */
shadow.grove.impl.__GT_KvRead = (function shadow$grove$impl$__GT_KvRead(ref,kv_table,key){
return (new shadow.grove.impl.KvRead(ref,kv_table,key));
});

shadow.grove.impl.kv_read_table_cleanup = (function shadow$grove$impl$kv_read_table_cleanup(read){
return shadow.grove.impl.index_table_del_BANG_(read.kv_table,read.ref);
});
shadow.grove.impl.kv_read_key_cleanup = (function shadow$grove$impl$kv_read_key_cleanup(read){
return shadow.grove.impl.index_key_del_BANG_(read.kv_table,read.key,read.ref);
});
shadow.grove.impl.slot_kv_get = (function shadow$grove$impl$slot_kv_get(kv_table){
var ref = shadow.grove.runtime.claim_slot_BANG_(new cljs.core.Keyword("shadow.grove.impl","slot-kv-get","shadow.grove.impl/slot-kv-get",1540761511));
var rt_ref = new cljs.core.Keyword("shadow.grove","runtime-ref","shadow.grove/runtime-ref",555646968).cljs$core$IFn$_invoke$arity$1(shadow.grove.runtime._STAR_env_STAR_);
var kv = shadow.grove.kv.get_kv_BANG_(new cljs.core.Keyword("shadow.grove","kv","shadow.grove/kv",556503171).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(rt_ref)),kv_table);
var read = cljs.core.deref(ref);
if((read == null)){
shadow.grove.impl.index_table_add_BANG_(kv_table,ref);

ref.cljs$core$IReset$_reset_BANG_$arity$2(null,(new shadow.grove.impl.KvRead(ref,kv_table,null)));

shadow.grove.components.set_cleanup_BANG_(ref,shadow.grove.impl.kv_read_table_cleanup);
} else {
if((!(cljs.core.keyword_identical_QMARK_(kv_table,read.kv_table)))){
shadow.grove.impl.index_table_del_BANG_(read.kv_table,ref);

shadow.grove.impl.index_table_add_BANG_(kv_table,ref);

(read.kv_table = kv_table);
} else {
}
}

return kv;
});
shadow.grove.impl.slot_kv_lookup = (function shadow$grove$impl$slot_kv_lookup(kv_table,key){
var ref = shadow.grove.runtime.claim_slot_BANG_(new cljs.core.Keyword("shadow.grove.impl","slot-kv-lookup","shadow.grove.impl/slot-kv-lookup",-1981061890));
var rt_ref = new cljs.core.Keyword("shadow.grove","runtime-ref","shadow.grove/runtime-ref",555646968).cljs$core$IFn$_invoke$arity$1(shadow.grove.runtime._STAR_env_STAR_);
var kv = shadow.grove.kv.get_kv_BANG_(new cljs.core.Keyword("shadow.grove","kv","shadow.grove/kv",556503171).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(rt_ref)),kv_table);
var read = cljs.core.deref(ref);
if((read == null)){
shadow.grove.impl.index_key_add_BANG_(kv_table,key,ref);

ref.cljs$core$IReset$_reset_BANG_$arity$2(null,(new shadow.grove.impl.KvRead(ref,kv_table,key)));

shadow.grove.components.set_cleanup_BANG_(ref,shadow.grove.impl.kv_read_key_cleanup);
} else {
if((!(((cljs.core.keyword_identical_QMARK_(kv_table,read.kv_table)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(key,read.key)))))){
shadow.grove.impl.index_key_del_BANG_(read.kv_table,read.key,ref);

shadow.grove.impl.index_key_add_BANG_(kv_table,key,ref);

(read.kv_table = kv_table);

(read.key = key);
} else {
}
}

return kv.cljs$core$ILookup$_lookup$arity$2(null,key);
});
shadow.grove.impl.slot_state = (function shadow$grove$impl$slot_state(init_state,merge_fn){
var ref = shadow.grove.runtime.claim_slot_BANG_(new cljs.core.Keyword("shadow.grove.impl","slot-state","shadow.grove.impl/slot-state",800114715));
var state = cljs.core.deref(ref);
if((state == null)){
ref.cljs$core$IReset$_reset_BANG_$arity$2(null,cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$6(init_state,cljs.core.assoc,new cljs.core.Keyword("shadow.grove.impl","ref","shadow.grove.impl/ref",-1691369936),ref,new cljs.core.Keyword("shadow.grove.impl","init-state","shadow.grove.impl/init-state",-196548527),init_state));
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = merge_fn;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(init_state,new cljs.core.Keyword("shadow.grove.impl","init-state","shadow.grove.impl/init-state",-196548527).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(state)));
} else {
return and__5160__auto__;
}
})())){
ref.cljs$core$ISwap$_swap_BANG_$arity$2(null,(function (state__$1){
return cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$6((merge_fn.cljs$core$IFn$_invoke$arity$2 ? merge_fn.cljs$core$IFn$_invoke$arity$2(state__$1,init_state) : merge_fn.call(null,state__$1,init_state)),cljs.core.assoc,new cljs.core.Keyword("shadow.grove.impl","ref","shadow.grove.impl/ref",-1691369936),ref,new cljs.core.Keyword("shadow.grove.impl","init-state","shadow.grove.impl/init-state",-196548527),init_state);
}));
} else {
}
}

return cljs.core.deref(ref);
});

//# sourceMappingURL=shadow.grove.impl.js.map
