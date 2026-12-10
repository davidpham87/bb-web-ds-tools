import "./cljs_env.js";
import "./cljs.core.js";
import "./shadow.arborist.protocols.js";
import "./shadow.arborist.common.js";
goog.provide('shadow.arborist.collections');

/**
* @constructor
*/
shadow.arborist.collections.SimpleItem = (function (data,managed){
this.data = data;
this.managed = managed;
});

(shadow.arborist.collections.SimpleItem.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"data","data",1407862150,null),new cljs.core.Symbol(null,"managed","managed",-1698536450,null)], null);
}));

(shadow.arborist.collections.SimpleItem.cljs$lang$type = true);

(shadow.arborist.collections.SimpleItem.cljs$lang$ctorStr = "shadow.arborist.collections/SimpleItem");

(shadow.arborist.collections.SimpleItem.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.arborist.collections/SimpleItem");
}));

/**
 * Positional factory function for shadow.arborist.collections/SimpleItem.
 */
shadow.arborist.collections.__GT_SimpleItem = (function shadow$arborist$collections$__GT_SimpleItem(data,managed){
return (new shadow.arborist.collections.SimpleItem(data,managed));
});


/**
* @constructor
 * @implements {shadow.arborist.protocols.IManaged}
*/
shadow.arborist.collections.SimpleCollection = (function (env,coll,render_fn,items,marker_before,marker_after,dom_entered_QMARK_){
this.env = env;
this.coll = coll;
this.render_fn = render_fn;
this.items = items;
this.marker_before = marker_before;
this.marker_after = marker_after;
this.dom_entered_QMARK_ = dom_entered_QMARK_;
});
(shadow.arborist.collections.SimpleCollection.prototype.shadow$arborist$protocols$IManaged$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.arborist.collections.SimpleCollection.prototype.shadow$arborist$protocols$IManaged$dom_first$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.marker_before;
}));

(shadow.arborist.collections.SimpleCollection.prototype.shadow$arborist$protocols$IManaged$dom_insert$arity$3 = (function (this$,parent,anchor){
var self__ = this;
var this$__$1 = this;
parent.insertBefore(self__.marker_before,anchor);

self__.items.forEach((function (item){
return item.managed.shadow$arborist$protocols$IManaged$dom_insert$arity$3(null,parent,anchor);
}));

return parent.insertBefore(self__.marker_after,anchor);
}));

(shadow.arborist.collections.SimpleCollection.prototype.shadow$arborist$protocols$IManaged$dom_entered_BANG_$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
(self__.dom_entered_QMARK_ = true);

return self__.items.forEach((function (item){
return item.managed.shadow$arborist$protocols$IManaged$dom_entered_BANG_$arity$1(null);
}));
}));

(shadow.arborist.collections.SimpleCollection.prototype.shadow$arborist$protocols$IManaged$supports_QMARK_$arity$2 = (function (this$,next){
var self__ = this;
var this$__$1 = this;
return (next instanceof shadow.arborist.collections.SimpleCollectionInit);
}));

(shadow.arborist.collections.SimpleCollection.prototype.shadow$arborist$protocols$IManaged$dom_sync_BANG_$arity$2 = (function (this$,next){
var self__ = this;
var this$__$1 = this;
var rfn_identical_QMARK__79807 = (self__.render_fn === next.render_fn);
var old_coll_79808 = self__.coll;
var new_coll_79809 = next.coll;
if(((rfn_identical_QMARK__79807) && ((old_coll_79808 === new_coll_79809)))){
} else {
var dom_parent_79810 = self__.marker_after.parentNode;
var oc_79811 = old_coll_79808.cljs$core$ICounted$_count$arity$1(null);
var nc_79812 = new_coll_79809.cljs$core$ICounted$_count$arity$1(null);
var max_idx_79813 = Math.min(oc_79811,nc_79812);
if(cljs.core.truth_(dom_parent_79810)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("sync while not in dom?",cljs.core.PersistentArrayMap.EMPTY);
}

(self__.coll = new_coll_79809);

(self__.render_fn = next.render_fn);

var rfn_79818 = shadow.arborist.common.ifn2_wrap(self__.render_fn);
var n__5762__auto___79819 = max_idx_79813;
var idx_79820 = (0);
while(true){
if((idx_79820 < n__5762__auto___79819)){
var item_79821 = (self__.items[idx_79820]);
var managed_79822 = item_79821.managed;
var new_data_79823 = new_coll_79809.cljs$core$IIndexed$_nth$arity$2(null,idx_79820);
if(((rfn_identical_QMARK__79807) && ((new_data_79823 === item_79821.data)))){
} else {
var new_rendered_79824 = rfn_79818(new_data_79823,idx_79820);
(item_79821.data = new_data_79823);

if(managed_79822.shadow$arborist$protocols$IManaged$supports_QMARK_$arity$2(null,new_rendered_79824)){
managed_79822.shadow$arborist$protocols$IManaged$dom_sync_BANG_$arity$2(null,new_rendered_79824);
} else {
var new_managed_79826 = shadow.arborist.common.replace_managed(self__.env,managed_79822,new_rendered_79824);
if(self__.dom_entered_QMARK_){
shadow.arborist.protocols.dom_entered_BANG_(new_managed_79826);
} else {
}

(item_79821.managed = new_managed_79826);
}
}

var G__79827 = (idx_79820 + (1));
idx_79820 = G__79827;
continue;
} else {
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(oc_79811,nc_79812)){
} else {
if((oc_79811 > nc_79812)){
var n__5762__auto___79830 = (oc_79811 - nc_79812);
var idx_79831 = (0);
while(true){
if((idx_79831 < n__5762__auto___79830)){
var idx_79835__$1 = (max_idx_79813 + idx_79831);
var item_79836 = (self__.items[idx_79835__$1]);
item_79836.managed.shadow$arborist$protocols$IManaged$destroy_BANG_$arity$2(null,true);

var G__79837 = (idx_79831 + (1));
idx_79831 = G__79837;
continue;
} else {
}
break;
}

(self__.items.length = max_idx_79813);
} else {
if((oc_79811 < nc_79812)){
var n__5762__auto___79838 = (nc_79812 - oc_79811);
var idx_79839 = (0);
while(true){
if((idx_79839 < n__5762__auto___79838)){
var idx_79840__$1 = (max_idx_79813 + idx_79839);
var data_79841 = new_coll_79809.cljs$core$IIndexed$_nth$arity$2(null,idx_79840__$1);
var rendered_79842 = rfn_79818(data_79841,idx_79840__$1);
var managed_79843 = shadow.arborist.protocols.as_managed(rendered_79842,self__.env);
self__.items.push((new shadow.arborist.collections.SimpleItem(data_79841,managed_79843)));

shadow.arborist.protocols.dom_insert(managed_79843,dom_parent_79810,self__.marker_after);

if(self__.dom_entered_QMARK_){
shadow.arborist.protocols.dom_entered_BANG_(managed_79843);
} else {
}

var G__79845 = (idx_79839 + (1));
idx_79839 = G__79845;
continue;
} else {
}
break;
}
} else {
}
}
}
}

return new cljs.core.Keyword(null,"synced","synced",-1518561120);
}));

(shadow.arborist.collections.SimpleCollection.prototype.shadow$arborist$protocols$IManaged$destroy_BANG_$arity$2 = (function (this$,dom_remove_QMARK_){
var self__ = this;
var this$__$1 = this;
if(dom_remove_QMARK_){
var G__79609_79847 = document.createRange();
G__79609_79847.setStartBefore(self__.marker_before);

G__79609_79847.setEndAfter(self__.marker_after);

G__79609_79847.deleteContents();

} else {
}

return self__.items.forEach((function (item){
return item.managed.shadow$arborist$protocols$IManaged$destroy_BANG_$arity$2(null,false);
}));
}));

(shadow.arborist.collections.SimpleCollection.getBasis = (function (){
return new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"env","env",-175281708,null),cljs.core.with_meta(new cljs.core.Symbol(null,"coll","coll",-1006698606,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"render-fn","render-fn",2039328045,null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"function","function",-486723946,null),new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"items","items",-1622480831,null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"array","array",-440182315,null),new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),new cljs.core.Symbol(null,"marker-before","marker-before",-198173470,null),new cljs.core.Symbol(null,"marker-after","marker-after",-602144151,null),cljs.core.with_meta(new cljs.core.Symbol(null,"dom-entered?","dom-entered?",962657078,null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true,new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"boolean","boolean",-278886877,null)], null))], null);
}));

(shadow.arborist.collections.SimpleCollection.cljs$lang$type = true);

(shadow.arborist.collections.SimpleCollection.cljs$lang$ctorStr = "shadow.arborist.collections/SimpleCollection");

(shadow.arborist.collections.SimpleCollection.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.arborist.collections/SimpleCollection");
}));

/**
 * Positional factory function for shadow.arborist.collections/SimpleCollection.
 */
shadow.arborist.collections.__GT_SimpleCollection = (function shadow$arborist$collections$__GT_SimpleCollection(env,coll,render_fn,items,marker_before,marker_after,dom_entered_QMARK_){
return (new shadow.arborist.collections.SimpleCollection(env,coll,render_fn,items,marker_before,marker_after,dom_entered_QMARK_));
});

shadow.arborist.collections.construct_simple_seq = (function shadow$arborist$collections$construct_simple_seq(env,coll,render_fn){
var marker_before = shadow.arborist.common.dom_marker.cljs$core$IFn$_invoke$arity$2(env,"simple-seq-start");
var marker_after = shadow.arborist.common.dom_marker.cljs$core$IFn$_invoke$arity$2(env,"simple-seq-end");
var arr = (new Array(cljs.core.count(coll)));
var rfn = shadow.arborist.common.ifn2_wrap(render_fn);
cljs.core.reduce_kv((function (_,idx,data){
return (arr[idx] = (new shadow.arborist.collections.SimpleItem(data,shadow.arborist.protocols.as_managed((rfn.cljs$core$IFn$_invoke$arity$2 ? rfn.cljs$core$IFn$_invoke$arity$2(data,idx) : rfn.call(null,data,idx)),env))));
}),null,coll);

return (new shadow.arborist.collections.SimpleCollection(env,coll,render_fn,arr,marker_before,marker_after,false));
});

/**
* @constructor
 * @implements {cljs.core.IEquiv}
 * @implements {shadow.arborist.protocols.IConstruct}
*/
shadow.arborist.collections.SimpleCollectionInit = (function (coll,render_fn){
this.coll = coll;
this.render_fn = render_fn;
this.cljs$lang$protocol_mask$partition0$ = 2097152;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.arborist.collections.SimpleCollectionInit.prototype.shadow$arborist$protocols$IConstruct$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.arborist.collections.SimpleCollectionInit.prototype.shadow$arborist$protocols$IConstruct$as_managed$arity$2 = (function (this$,env){
var self__ = this;
var this$__$1 = this;
return shadow.arborist.collections.construct_simple_seq(env,self__.coll,self__.render_fn);
}));

(shadow.arborist.collections.SimpleCollectionInit.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this$,other){
var self__ = this;
var this$__$1 = this;
return (((other instanceof shadow.arborist.collections.SimpleCollectionInit)) && ((((self__.render_fn === other.render_fn)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(self__.coll,other.coll)))));
}));

(shadow.arborist.collections.SimpleCollectionInit.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"coll","coll",-1006698606,null),new cljs.core.Symbol(null,"render-fn","render-fn",2039328045,null)], null);
}));

(shadow.arborist.collections.SimpleCollectionInit.cljs$lang$type = true);

(shadow.arborist.collections.SimpleCollectionInit.cljs$lang$ctorStr = "shadow.arborist.collections/SimpleCollectionInit");

(shadow.arborist.collections.SimpleCollectionInit.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.arborist.collections/SimpleCollectionInit");
}));

/**
 * Positional factory function for shadow.arborist.collections/SimpleCollectionInit.
 */
shadow.arborist.collections.__GT_SimpleCollectionInit = (function shadow$arborist$collections$__GT_SimpleCollectionInit(coll,render_fn){
return (new shadow.arborist.collections.SimpleCollectionInit(coll,render_fn));
});

shadow.arborist.collections.simple_seq = (function shadow$arborist$collections$simple_seq(coll,render_fn){
if((((coll == null)) || (cljs.core.sequential_QMARK_(coll)))){
} else {
throw (new Error("Assert failed: (or (nil? coll) (sequential? coll))"));
}

if(cljs.core.ifn_QMARK_(render_fn)){
} else {
throw (new Error("Assert failed: (ifn? render-fn)"));
}

if(cljs.core.empty_QMARK_(coll)){
return null;
} else {
return (new shadow.arborist.collections.SimpleCollectionInit(cljs.core.vec(coll),render_fn));
}
});

/**
* @constructor
*/
shadow.arborist.collections.DiffItem = (function (key,data,managed){
this.key = key;
this.data = data;
this.managed = managed;
});

(shadow.arborist.collections.DiffItem.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.with_meta(new cljs.core.Symbol(null,"key","key",124488940,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"data","data",1407862150,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"managed","managed",-1698536450,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null))], null);
}));

(shadow.arborist.collections.DiffItem.cljs$lang$type = true);

(shadow.arborist.collections.DiffItem.cljs$lang$ctorStr = "shadow.arborist.collections/DiffItem");

(shadow.arborist.collections.DiffItem.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.arborist.collections/DiffItem");
}));

/**
 * Positional factory function for shadow.arborist.collections/DiffItem.
 */
shadow.arborist.collections.__GT_DiffItem = (function shadow$arborist$collections$__GT_DiffItem(key,data,managed){
return (new shadow.arborist.collections.DiffItem(key,data,managed));
});

/**
 * JS Map key. identity mode uses the key itself. = modes use strings/numbers
 * directly and hash everything else, collisions are resolved by checking =
 */
shadow.arborist.collections.diff_lookup_key = (function shadow$arborist$collections$diff_lookup_key(equiv_QMARK_,k){
if(((equiv_QMARK_) && ((((!(typeof k === 'string'))) && ((!(typeof k === 'number'))))))){
return cljs.core.hash(k);
} else {
return k;
}
});
/**
 * key of new item n. new-keys is nil when unkeyed (key is the item),
 * otherwise a cache of computed (kfn item), filled lazily
 */
shadow.arborist.collections.diff_new_key = (function shadow$arborist$collections$diff_new_key(kfn,new_keys,new_coll,n){
if((new_keys == null)){
return new_coll.cljs$core$IIndexed$_nth$arity$2(null,n);
} else {
var k = (new_keys[n]);
if((void 0 === k)){
var k__$1 = kfn(new_coll.cljs$core$IIndexed$_nth$arity$2(null,n));
(new_keys[n] = k__$1);

return k__$1;
} else {
return k;
}
}
});
shadow.arborist.collections.diff_match_QMARK_ = (function shadow$arborist$collections$diff_match_QMARK_(equiv_QMARK_,kfn,new_keys,item,new_coll,n){
return (((item.data === cljs.core._nth(new_coll,n))) || (((equiv_QMARK_) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(item.key,shadow.arborist.collections.diff_new_key(kfn,new_keys,new_coll,n))))));
});
shadow.arborist.collections.diff_render = (function shadow$arborist$collections$diff_render(rfn,keyed_QMARK_,data,idx,key){
if(keyed_QMARK_){
return rfn(data,idx,key);
} else {
return rfn(data,idx);
}
});
/**
 * renders item at idx, unless unchanged? (render-fn and data match what it
 * last rendered) and old-idx is the idx it last rendered with
 */
shadow.arborist.collections.diff_item_sync_BANG_ = (function shadow$arborist$collections$diff_item_sync_BANG_(env,item,key,data,old_idx,idx,rfn,keyed_QMARK_,unchanged_QMARK_,dom_entered_QMARK_){
if(((unchanged_QMARK_) && ((old_idx === idx)))){
} else {
var managed_79864 = item.managed;
var rendered_79865 = shadow.arborist.collections.diff_render(rfn,keyed_QMARK_,data,idx,key);
if(managed_79864.shadow$arborist$protocols$IManaged$supports_QMARK_$arity$2(null,rendered_79865)){
managed_79864.shadow$arborist$protocols$IManaged$dom_sync_BANG_$arity$2(null,rendered_79865);
} else {
var new_managed_79866 = shadow.arborist.common.replace_managed(env,managed_79864,rendered_79865);
if(dom_entered_QMARK_){
shadow.arborist.protocols.dom_entered_BANG_(new_managed_79866);
} else {
}

(item.managed = new_managed_79866);
}
}

(item.key = key);

return (item.data = data);
});
/**
 * DOM anchor for inserting at new idx ne. everything after ne is final.
 */
shadow.arborist.collections.diff_anchor = (function shadow$arborist$collections$diff_anchor(new_items,ne,marker_after){
var n = (ne + (1));
if((n < new_items.length)){
return (new_items[n]).managed.shadow$arborist$protocols$IManaged$dom_first$arity$1(null);
} else {
return marker_after;
}
});
/**
 * positions in arr (ascending) forming a longest strictly increasing
 * subsequence, ignoring negative entries
 */
shadow.arborist.collections.diff_lis = (function shadow$arborist$collections$diff_lis(arr){
var n = arr.length;
var prev = (new Int32Array(n));
var tails = (new Int32Array(n));
var i = (0);
var len = (0);
while(true){
if((i < n)){
var v = (arr[i]);
if((v < (0))){
var G__79869 = (i + (1));
var G__79870 = len;
i = G__79869;
len = G__79870;
continue;
} else {
if((((len === (0))) || ((v > (arr[(tails[(len - (1))])]))))){
(prev[i] = (((len === (0)))?(-1):(tails[(len - (1))])));

(tails[len] = i);

var G__79872 = (i + (1));
var G__79873 = (len + (1));
i = G__79872;
len = G__79873;
continue;
} else {
var x = (function (){var lo = (0);
var hi = (len - (1));
while(true){
if((lo < hi)){
var mid = ((lo + hi) >>> (1));
if(((arr[(tails[mid])]) < v)){
var G__79877 = (mid + (1));
var G__79878 = hi;
lo = G__79877;
hi = G__79878;
continue;
} else {
var G__79880 = lo;
var G__79881 = mid;
lo = G__79880;
hi = G__79881;
continue;
}
} else {
return lo;
}
break;
}
})();
(prev[i] = (((x > (0)))?(tails[(x - (1))]):(-1)));

(tails[x] = i);

var G__79882 = (i + (1));
var G__79883 = len;
i = G__79882;
len = G__79883;
continue;

}
}
} else {
var out = (new Int32Array(len));
var k_79884 = (len - (1));
var j_79885 = (((len > (0)))?(tails[(len - (1))]):(-1));
while(true){
if((k_79884 >= (0))){
(out[k_79884] = j_79885);

var G__79886 = (k_79884 - (1));
var G__79887 = (prev[j_79885]);
k_79884 = G__79886;
j_79885 = G__79887;
continue;
} else {
}
break;
}

return out;
}
break;
}
});
/**
 * general case for old-items[os..oe] -> new-coll[ns..ne], inclusive, both non-empty.
 * in the DOM the remaining old items sit between the final head and the final tail.
 */
shadow.arborist.collections.diff_sync_range_BANG_ = (function shadow$arborist$collections$diff_sync_range_BANG_(env,dom_parent,marker_after,old_items,new_coll,new_items,os,oe,ns,ne,rfn,kfn,new_keys,equiv_QMARK_,keyed_QMARK_,skip_equiv_QMARK_,rfn_identical_QMARK_,dom_entered_QMARK_){
var om = ((oe - os) + (1));
var nm = ((ne - ns) + (1));
var anchor_after = shadow.arborist.collections.diff_anchor(new_items,ne,marker_after);
var lookup = (new Map());
var next_same = (new Int32Array(om));
var sources = (new Int32Array(nm)).fill((-1));
var matched = (new Uint8Array(nm));
var used = (new Uint8Array(om));
var k_79888 = (om - (1));
while(true){
if((k_79888 >= (0))){
var lkey_79889 = shadow.arborist.collections.diff_lookup_key(equiv_QMARK_,(old_items[(os + k_79888)]).key);
var head_79890 = lookup.get(lkey_79889);
(next_same[k_79888] = (((void 0 === head_79890))?(-1):head_79890));

lookup.set(lkey_79889,k_79888);

var G__79891 = (k_79888 - (1));
k_79888 = G__79891;
continue;
} else {
}
break;
}

var n__5762__auto___79892 = nm;
var j_79893 = (0);
while(true){
if((j_79893 < n__5762__auto___79892)){
var key_79894 = shadow.arborist.collections.diff_new_key(kfn,new_keys,new_coll,(ns + j_79893));
var lkey_79895 = shadow.arborist.collections.diff_lookup_key(equiv_QMARK_,key_79894);
var head_79896 = lookup.get(lkey_79895);
if((void 0 === head_79896)){
} else {
var k_79898 = (((!(equiv_QMARK_)))?(function (){var nxt = (next_same[head_79896]);
if((nxt < (0))){
lookup.delete(lkey_79895);
} else {
lookup.set(lkey_79895,nxt);
}

return head_79896;
})():(function (){var prev = (-1);
var k_79898 = head_79896;
while(true){
if((k_79898 < (0))){
return (-1);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(key_79894,(old_items[(os + k_79898)]).key)){
var nxt = (next_same[k_79898]);
if((!((prev < (0))))){
(next_same[prev] = nxt);
} else {
if((nxt < (0))){
lookup.delete(lkey_79895);
} else {
lookup.set(lkey_79895,nxt);

}
}

return k_79898;
} else {
var G__79901 = k_79898;
var G__79902 = (next_same[k_79898]);
prev = G__79901;
k_79898 = G__79902;
continue;

}
}
break;
}
})());
if((k_79898 < (0))){
} else {
(sources[j_79893] = k_79898);

(matched[j_79893] = (1));

(used[k_79898] = (1));
}
}

var G__79903 = (j_79893 + (1));
j_79893 = G__79903;
continue;
} else {
}
break;
}

if(keyed_QMARK_){
} else {
var j_79905 = (0);
var k_79906 = (0);
while(true){
if((((j_79905 < nm)) && ((k_79906 < om)))){
if((!(((sources[j_79905]) < (0))))){
var G__79907 = (j_79905 + (1));
var G__79908 = k_79906;
j_79905 = G__79907;
k_79906 = G__79908;
continue;
} else {
if(((1) === (used[k_79906]))){
var G__79911 = j_79905;
var G__79912 = (k_79906 + (1));
j_79905 = G__79911;
k_79906 = G__79912;
continue;
} else {
(sources[j_79905] = k_79906);

(used[k_79906] = (1));

var G__79913 = (j_79905 + (1));
var G__79914 = (k_79906 + (1));
j_79905 = G__79913;
k_79906 = G__79914;
continue;

}
}
} else {
}
break;
}
}

var n__5762__auto___79915 = om;
var k_79916 = (0);
while(true){
if((k_79916 < n__5762__auto___79915)){
if(((used[k_79916]) === (0))){
(old_items[(os + k_79916)]).managed.shadow$arborist$protocols$IManaged$destroy_BANG_$arity$2(null,true);
} else {
}

var G__79917 = (k_79916 + (1));
k_79916 = G__79917;
continue;
} else {
}
break;
}

var moved_QMARK_ = (function (){var j = (0);
var max_k = (-1);
while(true){
if((j < nm)){
var k = (sources[j]);
if((k < (0))){
var G__79918 = (j + (1));
var G__79919 = max_k;
j = G__79918;
max_k = G__79919;
continue;
} else {
if((k < max_k)){
return true;
} else {
var G__79920 = (j + (1));
var G__79921 = k;
j = G__79920;
max_k = G__79921;
continue;

}
}
} else {
return false;
}
break;
}
})();
var stay = ((moved_QMARK_)?shadow.arborist.collections.diff_lis(sources):(new Int32Array((0))));
var j = (nm - (1));
var anchor = anchor_after;
var stay_pos = (stay.length - (1));
while(true){
if((j >= (0))){
var idx = (ns + j);
var data = new_coll.cljs$core$IIndexed$_nth$arity$2(null,idx);
var key = shadow.arborist.collections.diff_new_key(kfn,new_keys,new_coll,idx);
var k = (sources[j]);
if((k < (0))){
var managed = shadow.arborist.protocols.as_managed(shadow.arborist.collections.diff_render(rfn,keyed_QMARK_,data,idx,key),env);
managed.shadow$arborist$protocols$IManaged$dom_insert$arity$3(null,dom_parent,anchor);

if(dom_entered_QMARK_){
managed.shadow$arborist$protocols$IManaged$dom_entered_BANG_$arity$1(null);
} else {
}

(new_items[idx] = (new shadow.arborist.collections.DiffItem(key,data,managed)));

var G__79926 = (j - (1));
var G__79927 = managed.shadow$arborist$protocols$IManaged$dom_first$arity$1(null);
var G__79928 = stay_pos;
j = G__79926;
anchor = G__79927;
stay_pos = G__79928;
continue;
} else {
var item = (old_items[(os + k)]);
var stays_QMARK_ = (((stay_pos >= (0))) && ((j === (stay[stay_pos]))));
shadow.arborist.collections.diff_item_sync_BANG_(env,item,key,data,(os + k),idx,rfn,keyed_QMARK_,((rfn_identical_QMARK_) && (((((1) === (matched[j]))) && (((skip_equiv_QMARK_) || ((data === item.data))))))),dom_entered_QMARK_);

var managed = item.managed;
if(((moved_QMARK_) && ((!(stays_QMARK_))))){
managed.shadow$arborist$protocols$IManaged$dom_insert$arity$3(null,dom_parent,anchor);
} else {
}

(new_items[idx] = item);

var G__79932 = (j - (1));
var G__79933 = managed.shadow$arborist$protocols$IManaged$dom_first$arity$1(null);
var G__79934 = ((stays_QMARK_)?(stay_pos - (1)):stay_pos);
j = G__79932;
anchor = G__79933;
stay_pos = G__79934;
continue;
}
} else {
return null;
}
break;
}
});

/**
* @constructor
 * @implements {shadow.arborist.protocols.IManaged}
*/
shadow.arborist.collections.DiffCollection = (function (env,coll,render_fn,key_fn,items,marker_before,marker_after,dom_entered_QMARK_){
this.env = env;
this.coll = coll;
this.render_fn = render_fn;
this.key_fn = key_fn;
this.items = items;
this.marker_before = marker_before;
this.marker_after = marker_after;
this.dom_entered_QMARK_ = dom_entered_QMARK_;
});
(shadow.arborist.collections.DiffCollection.prototype.shadow$arborist$protocols$IManaged$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.arborist.collections.DiffCollection.prototype.shadow$arborist$protocols$IManaged$dom_first$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.marker_before;
}));

(shadow.arborist.collections.DiffCollection.prototype.shadow$arborist$protocols$IManaged$dom_insert$arity$3 = (function (this$,parent,anchor){
var self__ = this;
var this$__$1 = this;
parent.insertBefore(self__.marker_before,anchor);

self__.items.forEach((function (item){
return item.managed.shadow$arborist$protocols$IManaged$dom_insert$arity$3(null,parent,anchor);
}));

return parent.insertBefore(self__.marker_after,anchor);
}));

(shadow.arborist.collections.DiffCollection.prototype.shadow$arborist$protocols$IManaged$dom_entered_BANG_$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
(self__.dom_entered_QMARK_ = true);

return self__.items.forEach((function (item){
return item.managed.shadow$arborist$protocols$IManaged$dom_entered_BANG_$arity$1(null);
}));
}));

(shadow.arborist.collections.DiffCollection.prototype.shadow$arborist$protocols$IManaged$supports_QMARK_$arity$2 = (function (this$,next){
var self__ = this;
var this$__$1 = this;
return (((next instanceof shadow.arborist.collections.DiffCollectionInit)) && (((self__.key_fn == null) === (next.key_fn == null))));
}));

(shadow.arborist.collections.DiffCollection.prototype.shadow$arborist$protocols$IManaged$dom_sync_BANG_$arity$2 = (function (this$,next){
var self__ = this;
var this$__$1 = this;
var rfn_identical_QMARK__79935 = (self__.render_fn === next.render_fn);
var old_coll_79936 = self__.coll;
var new_coll_79937 = next.coll;
if(((rfn_identical_QMARK__79935) && ((old_coll_79936 === new_coll_79937)))){
} else {
var dom_parent_79939 = self__.marker_after.parentNode;
if(cljs.core.truth_(dom_parent_79939)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("sync while not in dom?",cljs.core.PersistentArrayMap.EMPTY);
}

(self__.coll = new_coll_79937);

(self__.render_fn = next.render_fn);

(self__.key_fn = next.key_fn);

var keyed_QMARK__79941 = (!((self__.key_fn == null)));
var by_value_QMARK__79942 = next.by_value_QMARK_;
var equiv_QMARK__79943 = (function (){var or__5162__auto__ = keyed_QMARK__79941;
if(or__5162__auto__){
return or__5162__auto__;
} else {
return by_value_QMARK__79942;
}
})();
var skip_equiv_QMARK__79944 = (function (){var and__5160__auto__ = by_value_QMARK__79942;
if(cljs.core.truth_(and__5160__auto__)){
return (!(keyed_QMARK__79941));
} else {
return and__5160__auto__;
}
})();
var rfn_79945 = ((keyed_QMARK__79941)?shadow.arborist.common.ifn3_wrap(self__.render_fn):shadow.arborist.common.ifn2_wrap(self__.render_fn));
var kfn_79946 = ((keyed_QMARK__79941)?shadow.arborist.common.ifn1_wrap(self__.key_fn):null);
var old_items_79947 = self__.items;
var nc_79948 = new_coll_79937.cljs$core$ICounted$_count$arity$1(null);
var new_items_79949 = (new Array(nc_79948));
var new_keys_79950 = ((keyed_QMARK__79941)?(new Array(nc_79948)):null);
var os_79951 = (0);
var oe_79952 = (old_items_79947.length - (1));
var ns_79953 = (0);
var ne_79954 = (nc_79948 - (1));
while(true){
var h_79955 = (function (){var h_79955 = (0);
while(true){
var o = (os_79951 + h_79955);
var n = (ns_79953 + h_79955);
if((((o <= oe_79952)) && ((n <= ne_79954)))){
var item = (old_items_79947[o]);
var data = new_coll_79937.cljs$core$IIndexed$_nth$arity$2(null,n);
if((item.data === data)){
if(((rfn_identical_QMARK__79935) && ((o === n)))){
} else {
shadow.arborist.collections.diff_item_sync_BANG_(self__.env,item,item.key,data,o,n,rfn_79945,keyed_QMARK__79941,false,self__.dom_entered_QMARK_);
}

(new_items_79949[n] = item);

var G__79961 = (h_79955 + (1));
h_79955 = G__79961;
continue;
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = equiv_QMARK__79943;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(item.key,((keyed_QMARK__79941)?shadow.arborist.collections.diff_new_key(kfn_79946,new_keys_79950,new_coll_79937,n):data));
} else {
return and__5160__auto__;
}
})())){
shadow.arborist.collections.diff_item_sync_BANG_(self__.env,item,((keyed_QMARK__79941)?shadow.arborist.collections.diff_new_key(kfn_79946,new_keys_79950,new_coll_79937,n):data),data,o,n,rfn_79945,keyed_QMARK__79941,(function (){var and__5160__auto__ = rfn_identical_QMARK__79935;
if(and__5160__auto__){
return skip_equiv_QMARK__79944;
} else {
return and__5160__auto__;
}
})(),self__.dom_entered_QMARK_);

(new_items_79949[n] = item);

var G__79963 = (h_79955 + (1));
h_79955 = G__79963;
continue;
} else {
return h_79955;

}
}
} else {
return h_79955;
}
break;
}
})();
var os_79956__$1 = (os_79951 + h_79955);
var ns_79957__$1 = (ns_79953 + h_79955);
var t_79958 = (function (){var t_79958 = (0);
while(true){
var o = (oe_79952 - t_79958);
var n = (ne_79954 - t_79958);
if((((o >= os_79956__$1)) && ((n >= ns_79957__$1)))){
var item = (old_items_79947[o]);
var data = new_coll_79937.cljs$core$IIndexed$_nth$arity$2(null,n);
if((item.data === data)){
if(((rfn_identical_QMARK__79935) && ((o === n)))){
} else {
shadow.arborist.collections.diff_item_sync_BANG_(self__.env,item,item.key,data,o,n,rfn_79945,keyed_QMARK__79941,false,self__.dom_entered_QMARK_);
}

(new_items_79949[n] = item);

var G__79964 = (t_79958 + (1));
t_79958 = G__79964;
continue;
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = equiv_QMARK__79943;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(item.key,((keyed_QMARK__79941)?shadow.arborist.collections.diff_new_key(kfn_79946,new_keys_79950,new_coll_79937,n):data));
} else {
return and__5160__auto__;
}
})())){
shadow.arborist.collections.diff_item_sync_BANG_(self__.env,item,((keyed_QMARK__79941)?shadow.arborist.collections.diff_new_key(kfn_79946,new_keys_79950,new_coll_79937,n):data),data,o,n,rfn_79945,keyed_QMARK__79941,(function (){var and__5160__auto__ = rfn_identical_QMARK__79935;
if(and__5160__auto__){
return skip_equiv_QMARK__79944;
} else {
return and__5160__auto__;
}
})(),self__.dom_entered_QMARK_);

(new_items_79949[n] = item);

var G__79966 = (t_79958 + (1));
t_79958 = G__79966;
continue;
} else {
return t_79958;

}
}
} else {
return t_79958;
}
break;
}
})();
var oe_79959__$1 = (oe_79952 - t_79958);
var ne_79960__$1 = (ne_79954 - t_79958);
if((os_79956__$1 > oe_79959__$1)){
var anchor_79967 = shadow.arborist.collections.diff_anchor(new_items_79949,ne_79960__$1,self__.marker_after);
var idx_79968 = ns_79957__$1;
while(true){
if((idx_79968 <= ne_79960__$1)){
var data_79971 = new_coll_79937.cljs$core$IIndexed$_nth$arity$2(null,idx_79968);
var key_79972 = shadow.arborist.collections.diff_new_key(kfn_79946,new_keys_79950,new_coll_79937,idx_79968);
var managed_79973 = shadow.arborist.protocols.as_managed(shadow.arborist.collections.diff_render(rfn_79945,keyed_QMARK__79941,data_79971,idx_79968,key_79972),self__.env);
managed_79973.shadow$arborist$protocols$IManaged$dom_insert$arity$3(null,dom_parent_79939,anchor_79967);

if(self__.dom_entered_QMARK_){
managed_79973.shadow$arborist$protocols$IManaged$dom_entered_BANG_$arity$1(null);
} else {
}

(new_items_79949[idx_79968] = (new shadow.arborist.collections.DiffItem(key_79972,data_79971,managed_79973)));

var G__79974 = (idx_79968 + (1));
idx_79968 = G__79974;
continue;
} else {
}
break;
}
} else {
if((ns_79957__$1 > ne_79960__$1)){
var idx_79975 = os_79956__$1;
while(true){
if((idx_79975 <= oe_79959__$1)){
(old_items_79947[idx_79975]).managed.shadow$arborist$protocols$IManaged$destroy_BANG_$arity$2(null,true);

var G__79976 = (idx_79975 + (1));
idx_79975 = G__79976;
continue;
} else {
}
break;
}
} else {
var os_item_79977 = (old_items_79947[os_79956__$1]);
var oe_item_79978 = (old_items_79947[oe_79959__$1]);
if(shadow.arborist.collections.diff_match_QMARK_(equiv_QMARK__79943,kfn_79946,new_keys_79950,os_item_79977,new_coll_79937,ne_79960__$1)){
var data_79980 = new_coll_79937.cljs$core$IIndexed$_nth$arity$2(null,ne_79960__$1);
shadow.arborist.collections.diff_item_sync_BANG_(self__.env,os_item_79977,shadow.arborist.collections.diff_new_key(kfn_79946,new_keys_79950,new_coll_79937,ne_79960__$1),data_79980,os_79956__$1,ne_79960__$1,rfn_79945,keyed_QMARK__79941,(function (){var and__5160__auto__ = rfn_identical_QMARK__79935;
if(and__5160__auto__){
var or__5162__auto__ = skip_equiv_QMARK__79944;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (data_79980 === os_item_79977.data);
}
} else {
return and__5160__auto__;
}
})(),self__.dom_entered_QMARK_);

os_item_79977.managed.shadow$arborist$protocols$IManaged$dom_insert$arity$3(null,dom_parent_79939,shadow.arborist.collections.diff_anchor(new_items_79949,ne_79960__$1,self__.marker_after));

(new_items_79949[ne_79960__$1] = os_item_79977);

var G__79983 = (os_79956__$1 + (1));
var G__79984 = oe_79959__$1;
var G__79985 = ns_79957__$1;
var G__79986 = (ne_79960__$1 - (1));
os_79951 = G__79983;
oe_79952 = G__79984;
ns_79953 = G__79985;
ne_79954 = G__79986;
continue;
} else {
if(shadow.arborist.collections.diff_match_QMARK_(equiv_QMARK__79943,kfn_79946,new_keys_79950,oe_item_79978,new_coll_79937,ns_79957__$1)){
var data_79987 = new_coll_79937.cljs$core$IIndexed$_nth$arity$2(null,ns_79957__$1);
shadow.arborist.collections.diff_item_sync_BANG_(self__.env,oe_item_79978,shadow.arborist.collections.diff_new_key(kfn_79946,new_keys_79950,new_coll_79937,ns_79957__$1),data_79987,oe_79959__$1,ns_79957__$1,rfn_79945,keyed_QMARK__79941,(function (){var and__5160__auto__ = rfn_identical_QMARK__79935;
if(and__5160__auto__){
var or__5162__auto__ = skip_equiv_QMARK__79944;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (data_79987 === oe_item_79978.data);
}
} else {
return and__5160__auto__;
}
})(),self__.dom_entered_QMARK_);

oe_item_79978.managed.shadow$arborist$protocols$IManaged$dom_insert$arity$3(null,dom_parent_79939,os_item_79977.managed.shadow$arborist$protocols$IManaged$dom_first$arity$1(null));

(new_items_79949[ns_79957__$1] = oe_item_79978);

var G__79991 = os_79956__$1;
var G__79992 = (oe_79959__$1 - (1));
var G__79993 = (ns_79957__$1 + (1));
var G__79994 = ne_79960__$1;
os_79951 = G__79991;
oe_79952 = G__79992;
ns_79953 = G__79993;
ne_79954 = G__79994;
continue;
} else {
if((((!(keyed_QMARK__79941))) && ((((((os_79956__$1 === oe_79959__$1)) && ((ns_79957__$1 === ne_79960__$1)))) || ((((os_79956__$1 < oe_79959__$1)) && ((((ns_79957__$1 < ne_79960__$1)) && (shadow.arborist.collections.diff_match_QMARK_(equiv_QMARK__79943,kfn_79946,new_keys_79950,(old_items_79947[(os_79956__$1 + (1))]),new_coll_79937,(ns_79957__$1 + (1)))))))))))){
var data_79995 = new_coll_79937.cljs$core$IIndexed$_nth$arity$2(null,ns_79957__$1);
shadow.arborist.collections.diff_item_sync_BANG_(self__.env,os_item_79977,data_79995,data_79995,os_79956__$1,ns_79957__$1,rfn_79945,false,false,self__.dom_entered_QMARK_);

(new_items_79949[ns_79957__$1] = os_item_79977);

var G__79996 = (os_79956__$1 + (1));
var G__79997 = oe_79959__$1;
var G__79998 = (ns_79957__$1 + (1));
var G__79999 = ne_79960__$1;
os_79951 = G__79996;
oe_79952 = G__79997;
ns_79953 = G__79998;
ne_79954 = G__79999;
continue;
} else {
if((((!(keyed_QMARK__79941))) && ((((os_79956__$1 < oe_79959__$1)) && ((((ns_79957__$1 < ne_79960__$1)) && (shadow.arborist.collections.diff_match_QMARK_(equiv_QMARK__79943,kfn_79946,new_keys_79950,(old_items_79947[(oe_79959__$1 - (1))]),new_coll_79937,(ne_79960__$1 - (1)))))))))){
var data_80001 = new_coll_79937.cljs$core$IIndexed$_nth$arity$2(null,ne_79960__$1);
shadow.arborist.collections.diff_item_sync_BANG_(self__.env,oe_item_79978,data_80001,data_80001,oe_79959__$1,ne_79960__$1,rfn_79945,false,false,self__.dom_entered_QMARK_);

(new_items_79949[ne_79960__$1] = oe_item_79978);

var G__80002 = os_79956__$1;
var G__80003 = (oe_79959__$1 - (1));
var G__80004 = ns_79957__$1;
var G__80005 = (ne_79960__$1 - (1));
os_79951 = G__80002;
oe_79952 = G__80003;
ns_79953 = G__80004;
ne_79954 = G__80005;
continue;
} else {
shadow.arborist.collections.diff_sync_range_BANG_(self__.env,dom_parent_79939,self__.marker_after,old_items_79947,new_coll_79937,new_items_79949,os_79956__$1,oe_79959__$1,ns_79957__$1,ne_79960__$1,rfn_79945,kfn_79946,new_keys_79950,equiv_QMARK__79943,keyed_QMARK__79941,skip_equiv_QMARK__79944,rfn_identical_QMARK__79935,self__.dom_entered_QMARK_);

}
}
}
}

}
}
break;
}

(self__.items = new_items_79949);
}

return new cljs.core.Keyword(null,"synced","synced",-1518561120);
}));

(shadow.arborist.collections.DiffCollection.prototype.shadow$arborist$protocols$IManaged$destroy_BANG_$arity$2 = (function (this$,dom_remove_QMARK_){
var self__ = this;
var this$__$1 = this;
if(dom_remove_QMARK_){
var G__79741_80006 = document.createRange();
G__79741_80006.setStartBefore(self__.marker_before);

G__79741_80006.setEndAfter(self__.marker_after);

G__79741_80006.deleteContents();

} else {
}

return self__.items.forEach((function (item){
return item.managed.shadow$arborist$protocols$IManaged$destroy_BANG_$arity$2(null,false);
}));
}));

(shadow.arborist.collections.DiffCollection.getBasis = (function (){
return new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"env","env",-175281708,null),cljs.core.with_meta(new cljs.core.Symbol(null,"coll","coll",-1006698606,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"render-fn","render-fn",2039328045,null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"function","function",-486723946,null),new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"key-fn","key-fn",1004377048,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"items","items",-1622480831,null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"array","array",-440182315,null),new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),new cljs.core.Symbol(null,"marker-before","marker-before",-198173470,null),new cljs.core.Symbol(null,"marker-after","marker-after",-602144151,null),cljs.core.with_meta(new cljs.core.Symbol(null,"dom-entered?","dom-entered?",962657078,null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true,new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"boolean","boolean",-278886877,null)], null))], null);
}));

(shadow.arborist.collections.DiffCollection.cljs$lang$type = true);

(shadow.arborist.collections.DiffCollection.cljs$lang$ctorStr = "shadow.arborist.collections/DiffCollection");

(shadow.arborist.collections.DiffCollection.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.arborist.collections/DiffCollection");
}));

/**
 * Positional factory function for shadow.arborist.collections/DiffCollection.
 */
shadow.arborist.collections.__GT_DiffCollection = (function shadow$arborist$collections$__GT_DiffCollection(env,coll,render_fn,key_fn,items,marker_before,marker_after,dom_entered_QMARK_){
return (new shadow.arborist.collections.DiffCollection(env,coll,render_fn,key_fn,items,marker_before,marker_after,dom_entered_QMARK_));
});

shadow.arborist.collections.construct_diff_seq = (function shadow$arborist$collections$construct_diff_seq(env,coll,render_fn,key_fn){
var keyed_QMARK_ = (!((key_fn == null)));
var marker_before = shadow.arborist.common.dom_marker.cljs$core$IFn$_invoke$arity$2(env,((keyed_QMARK_)?"keyed-seq-start":"diff-seq-start"));
var marker_after = shadow.arborist.common.dom_marker.cljs$core$IFn$_invoke$arity$2(env,((keyed_QMARK_)?"keyed-seq-end":"diff-seq-end"));
var arr = (new Array(cljs.core.count(coll)));
var rfn = ((keyed_QMARK_)?shadow.arborist.common.ifn3_wrap(render_fn):shadow.arborist.common.ifn2_wrap(render_fn));
var kfn = ((keyed_QMARK_)?shadow.arborist.common.ifn1_wrap(key_fn):null);
cljs.core.reduce_kv((function (_,idx,data){
var key = ((keyed_QMARK_)?(kfn.cljs$core$IFn$_invoke$arity$1 ? kfn.cljs$core$IFn$_invoke$arity$1(data) : kfn.call(null,data)):data);
return (arr[idx] = (new shadow.arborist.collections.DiffItem(key,data,shadow.arborist.protocols.as_managed(shadow.arborist.collections.diff_render(rfn,keyed_QMARK_,data,idx,key),env))));
}),null,coll);

return (new shadow.arborist.collections.DiffCollection(env,coll,render_fn,key_fn,arr,marker_before,marker_after,false));
});

/**
* @constructor
 * @implements {cljs.core.IEquiv}
 * @implements {shadow.arborist.protocols.IConstruct}
*/
shadow.arborist.collections.DiffCollectionInit = (function (coll,render_fn,by_value_QMARK_,key_fn){
this.coll = coll;
this.render_fn = render_fn;
this.by_value_QMARK_ = by_value_QMARK_;
this.key_fn = key_fn;
this.cljs$lang$protocol_mask$partition0$ = 2097152;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.arborist.collections.DiffCollectionInit.prototype.shadow$arborist$protocols$IConstruct$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.arborist.collections.DiffCollectionInit.prototype.shadow$arborist$protocols$IConstruct$as_managed$arity$2 = (function (this$,env){
var self__ = this;
var this$__$1 = this;
return shadow.arborist.collections.construct_diff_seq(env,self__.coll,self__.render_fn,self__.key_fn);
}));

(shadow.arborist.collections.DiffCollectionInit.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this$,other){
var self__ = this;
var this$__$1 = this;
return (((other instanceof shadow.arborist.collections.DiffCollectionInit)) && ((((self__.render_fn === other.render_fn)) && ((((self__.by_value_QMARK_ === other.by_value_QMARK_)) && (((cljs.core.keyword_identical_QMARK_(self__.key_fn,other.key_fn)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(self__.coll,other.coll)))))))));
}));

(shadow.arborist.collections.DiffCollectionInit.getBasis = (function (){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"coll","coll",-1006698606,null),new cljs.core.Symbol(null,"render-fn","render-fn",2039328045,null),cljs.core.with_meta(new cljs.core.Symbol(null,"by-value?","by-value?",677257118,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"boolean","boolean",-278886877,null)], null)),new cljs.core.Symbol(null,"key-fn","key-fn",1004377048,null)], null);
}));

(shadow.arborist.collections.DiffCollectionInit.cljs$lang$type = true);

(shadow.arborist.collections.DiffCollectionInit.cljs$lang$ctorStr = "shadow.arborist.collections/DiffCollectionInit");

(shadow.arborist.collections.DiffCollectionInit.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.arborist.collections/DiffCollectionInit");
}));

/**
 * Positional factory function for shadow.arborist.collections/DiffCollectionInit.
 */
shadow.arborist.collections.__GT_DiffCollectionInit = (function shadow$arborist$collections$__GT_DiffCollectionInit(coll,render_fn,by_value_QMARK_,key_fn){
return (new shadow.arborist.collections.DiffCollectionInit(coll,render_fn,by_value_QMARK_,key_fn));
});

/**
 * like simple-seq, but tracks items by identical? so inserts, removes and
 * reorders move existing DOM instead of rendering over it
 */
shadow.arborist.collections.diff_seq = (function shadow$arborist$collections$diff_seq(coll,render_fn){
if((((coll == null)) || (cljs.core.sequential_QMARK_(coll)))){
} else {
throw (new Error("Assert failed: (or (nil? coll) (sequential? coll))"));
}

if(cljs.core.ifn_QMARK_(render_fn)){
} else {
throw (new Error("Assert failed: (ifn? render-fn)"));
}

if(cljs.core.empty_QMARK_(coll)){
return null;
} else {
return (new shadow.arborist.collections.DiffCollectionInit(cljs.core.vec(coll),render_fn,false,null));
}
});
/**
 * like diff-seq, but items match by =
 */
shadow.arborist.collections.diff_seq_by_value = (function shadow$arborist$collections$diff_seq_by_value(coll,render_fn){
if((((coll == null)) || (cljs.core.sequential_QMARK_(coll)))){
} else {
throw (new Error("Assert failed: (or (nil? coll) (sequential? coll))"));
}

if(cljs.core.ifn_QMARK_(render_fn)){
} else {
throw (new Error("Assert failed: (ifn? render-fn)"));
}

if(cljs.core.empty_QMARK_(coll)){
return null;
} else {
return (new shadow.arborist.collections.DiffCollectionInit(cljs.core.vec(coll),render_fn,true,null));
}
});
/**
 * renders (render-fn item idx key) per item, key is (key-fn item).
 * DOM for a key is only ever updated for that same key, moved or destroyed.
 * keys must be unique, duplicates only throw in dev builds.
 */
shadow.arborist.collections.keyed_seq = (function shadow$arborist$collections$keyed_seq(coll,key_fn,render_fn){
if((((coll == null)) || (cljs.core.sequential_QMARK_(coll)))){
} else {
throw (new Error("Assert failed: (or (nil? coll) (sequential? coll))"));
}

if(cljs.core.ifn_QMARK_(key_fn)){
} else {
throw (new Error("Assert failed: (ifn? key-fn)"));
}

if(cljs.core.ifn_QMARK_(render_fn)){
} else {
throw (new Error("Assert failed: (ifn? render-fn)"));
}

if(cljs.core.empty_QMARK_(coll)){
return null;
} else {
var coll__$1 = cljs.core.vec(coll);
if(goog.DEBUG){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(coll__$1),cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(key_fn),coll__$1)))){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("collection contains duplicated keys",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"coll","coll",1647737163),coll__$1], null));
} else {
}
} else {
}

return (new shadow.arborist.collections.DiffCollectionInit(coll__$1,render_fn,false,key_fn));
}
});

//# sourceMappingURL=shadow.arborist.collections.js.map
