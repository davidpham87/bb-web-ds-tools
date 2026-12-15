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
var rfn_identical_QMARK__79862 = (self__.render_fn === next.render_fn);
var old_coll_79863 = self__.coll;
var new_coll_79864 = next.coll;
if(((rfn_identical_QMARK__79862) && ((old_coll_79863 === new_coll_79864)))){
} else {
var dom_parent_79865 = self__.marker_after.parentNode;
var oc_79866 = old_coll_79863.cljs$core$ICounted$_count$arity$1(null);
var nc_79867 = new_coll_79864.cljs$core$ICounted$_count$arity$1(null);
var max_idx_79868 = Math.min(oc_79866,nc_79867);
if(cljs.core.truth_(dom_parent_79865)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("sync while not in dom?",cljs.core.PersistentArrayMap.EMPTY);
}

(self__.coll = new_coll_79864);

(self__.render_fn = next.render_fn);

var rfn_79870 = shadow.arborist.common.ifn2_wrap(self__.render_fn);
var n__5762__auto___79871 = max_idx_79868;
var idx_79872 = (0);
while(true){
if((idx_79872 < n__5762__auto___79871)){
var item_79873 = (self__.items[idx_79872]);
var managed_79874 = item_79873.managed;
var new_data_79875 = new_coll_79864.cljs$core$IIndexed$_nth$arity$2(null,idx_79872);
if(((rfn_identical_QMARK__79862) && ((new_data_79875 === item_79873.data)))){
} else {
var new_rendered_79890 = rfn_79870(new_data_79875,idx_79872);
(item_79873.data = new_data_79875);

if(managed_79874.shadow$arborist$protocols$IManaged$supports_QMARK_$arity$2(null,new_rendered_79890)){
managed_79874.shadow$arborist$protocols$IManaged$dom_sync_BANG_$arity$2(null,new_rendered_79890);
} else {
var new_managed_79891 = shadow.arborist.common.replace_managed(self__.env,managed_79874,new_rendered_79890);
if(self__.dom_entered_QMARK_){
shadow.arborist.protocols.dom_entered_BANG_(new_managed_79891);
} else {
}

(item_79873.managed = new_managed_79891);
}
}

var G__79893 = (idx_79872 + (1));
idx_79872 = G__79893;
continue;
} else {
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(oc_79866,nc_79867)){
} else {
if((oc_79866 > nc_79867)){
var n__5762__auto___79894 = (oc_79866 - nc_79867);
var idx_79895 = (0);
while(true){
if((idx_79895 < n__5762__auto___79894)){
var idx_79896__$1 = (max_idx_79868 + idx_79895);
var item_79897 = (self__.items[idx_79896__$1]);
item_79897.managed.shadow$arborist$protocols$IManaged$destroy_BANG_$arity$2(null,true);

var G__79898 = (idx_79895 + (1));
idx_79895 = G__79898;
continue;
} else {
}
break;
}

(self__.items.length = max_idx_79868);
} else {
if((oc_79866 < nc_79867)){
var n__5762__auto___79899 = (nc_79867 - oc_79866);
var idx_79900 = (0);
while(true){
if((idx_79900 < n__5762__auto___79899)){
var idx_79901__$1 = (max_idx_79868 + idx_79900);
var data_79902 = new_coll_79864.cljs$core$IIndexed$_nth$arity$2(null,idx_79901__$1);
var rendered_79903 = rfn_79870(data_79902,idx_79901__$1);
var managed_79904 = shadow.arborist.protocols.as_managed(rendered_79903,self__.env);
self__.items.push((new shadow.arborist.collections.SimpleItem(data_79902,managed_79904)));

shadow.arborist.protocols.dom_insert(managed_79904,dom_parent_79865,self__.marker_after);

if(self__.dom_entered_QMARK_){
shadow.arborist.protocols.dom_entered_BANG_(managed_79904);
} else {
}

var G__79906 = (idx_79900 + (1));
idx_79900 = G__79906;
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
var G__79846_79907 = document.createRange();
G__79846_79907.setStartBefore(self__.marker_before);

G__79846_79907.setEndAfter(self__.marker_after);

G__79846_79907.deleteContents();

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
var managed_79918 = item.managed;
var rendered_79919 = shadow.arborist.collections.diff_render(rfn,keyed_QMARK_,data,idx,key);
if(managed_79918.shadow$arborist$protocols$IManaged$supports_QMARK_$arity$2(null,rendered_79919)){
managed_79918.shadow$arborist$protocols$IManaged$dom_sync_BANG_$arity$2(null,rendered_79919);
} else {
var new_managed_79920 = shadow.arborist.common.replace_managed(env,managed_79918,rendered_79919);
if(dom_entered_QMARK_){
shadow.arborist.protocols.dom_entered_BANG_(new_managed_79920);
} else {
}

(item.managed = new_managed_79920);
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
var G__79921 = (i + (1));
var G__79922 = len;
i = G__79921;
len = G__79922;
continue;
} else {
if((((len === (0))) || ((v > (arr[(tails[(len - (1))])]))))){
(prev[i] = (((len === (0)))?(-1):(tails[(len - (1))])));

(tails[len] = i);

var G__79923 = (i + (1));
var G__79924 = (len + (1));
i = G__79923;
len = G__79924;
continue;
} else {
var x = (function (){var lo = (0);
var hi = (len - (1));
while(true){
if((lo < hi)){
var mid = ((lo + hi) >>> (1));
if(((arr[(tails[mid])]) < v)){
var G__79927 = (mid + (1));
var G__79928 = hi;
lo = G__79927;
hi = G__79928;
continue;
} else {
var G__79929 = lo;
var G__79930 = mid;
lo = G__79929;
hi = G__79930;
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

var G__79933 = (i + (1));
var G__79934 = len;
i = G__79933;
len = G__79934;
continue;

}
}
} else {
var out = (new Int32Array(len));
var k_79935 = (len - (1));
var j_79936 = (((len > (0)))?(tails[(len - (1))]):(-1));
while(true){
if((k_79935 >= (0))){
(out[k_79935] = j_79936);

var G__79937 = (k_79935 - (1));
var G__79938 = (prev[j_79936]);
k_79935 = G__79937;
j_79936 = G__79938;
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
var k_79940 = (om - (1));
while(true){
if((k_79940 >= (0))){
var lkey_79941 = shadow.arborist.collections.diff_lookup_key(equiv_QMARK_,(old_items[(os + k_79940)]).key);
var head_79942 = lookup.get(lkey_79941);
(next_same[k_79940] = (((void 0 === head_79942))?(-1):head_79942));

lookup.set(lkey_79941,k_79940);

var G__79945 = (k_79940 - (1));
k_79940 = G__79945;
continue;
} else {
}
break;
}

var n__5762__auto___79946 = nm;
var j_79947 = (0);
while(true){
if((j_79947 < n__5762__auto___79946)){
var key_79948 = shadow.arborist.collections.diff_new_key(kfn,new_keys,new_coll,(ns + j_79947));
var lkey_79949 = shadow.arborist.collections.diff_lookup_key(equiv_QMARK_,key_79948);
var head_79950 = lookup.get(lkey_79949);
if((void 0 === head_79950)){
} else {
var k_79953 = (((!(equiv_QMARK_)))?(function (){var nxt = (next_same[head_79950]);
if((nxt < (0))){
lookup.delete(lkey_79949);
} else {
lookup.set(lkey_79949,nxt);
}

return head_79950;
})():(function (){var prev = (-1);
var k_79953 = head_79950;
while(true){
if((k_79953 < (0))){
return (-1);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(key_79948,(old_items[(os + k_79953)]).key)){
var nxt = (next_same[k_79953]);
if((!((prev < (0))))){
(next_same[prev] = nxt);
} else {
if((nxt < (0))){
lookup.delete(lkey_79949);
} else {
lookup.set(lkey_79949,nxt);

}
}

return k_79953;
} else {
var G__79955 = k_79953;
var G__79956 = (next_same[k_79953]);
prev = G__79955;
k_79953 = G__79956;
continue;

}
}
break;
}
})());
if((k_79953 < (0))){
} else {
(sources[j_79947] = k_79953);

(matched[j_79947] = (1));

(used[k_79953] = (1));
}
}

var G__79957 = (j_79947 + (1));
j_79947 = G__79957;
continue;
} else {
}
break;
}

if(keyed_QMARK_){
} else {
var j_79958 = (0);
var k_79959 = (0);
while(true){
if((((j_79958 < nm)) && ((k_79959 < om)))){
if((!(((sources[j_79958]) < (0))))){
var G__79962 = (j_79958 + (1));
var G__79963 = k_79959;
j_79958 = G__79962;
k_79959 = G__79963;
continue;
} else {
if(((1) === (used[k_79959]))){
var G__79964 = j_79958;
var G__79965 = (k_79959 + (1));
j_79958 = G__79964;
k_79959 = G__79965;
continue;
} else {
(sources[j_79958] = k_79959);

(used[k_79959] = (1));

var G__79966 = (j_79958 + (1));
var G__79967 = (k_79959 + (1));
j_79958 = G__79966;
k_79959 = G__79967;
continue;

}
}
} else {
}
break;
}
}

var n__5762__auto___79969 = om;
var k_79971 = (0);
while(true){
if((k_79971 < n__5762__auto___79969)){
if(((used[k_79971]) === (0))){
(old_items[(os + k_79971)]).managed.shadow$arborist$protocols$IManaged$destroy_BANG_$arity$2(null,true);
} else {
}

var G__79972 = (k_79971 + (1));
k_79971 = G__79972;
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
var G__79973 = (j + (1));
var G__79974 = max_k;
j = G__79973;
max_k = G__79974;
continue;
} else {
if((k < max_k)){
return true;
} else {
var G__79975 = (j + (1));
var G__79976 = k;
j = G__79975;
max_k = G__79976;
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

var G__79980 = (j - (1));
var G__79981 = managed.shadow$arborist$protocols$IManaged$dom_first$arity$1(null);
var G__79982 = stay_pos;
j = G__79980;
anchor = G__79981;
stay_pos = G__79982;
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

var G__79985 = (j - (1));
var G__79986 = managed.shadow$arborist$protocols$IManaged$dom_first$arity$1(null);
var G__79987 = ((stays_QMARK_)?(stay_pos - (1)):stay_pos);
j = G__79985;
anchor = G__79986;
stay_pos = G__79987;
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
var rfn_identical_QMARK__79988 = (self__.render_fn === next.render_fn);
var old_coll_79989 = self__.coll;
var new_coll_79990 = next.coll;
if(((rfn_identical_QMARK__79988) && ((old_coll_79989 === new_coll_79990)))){
} else {
var dom_parent_79991 = self__.marker_after.parentNode;
if(cljs.core.truth_(dom_parent_79991)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("sync while not in dom?",cljs.core.PersistentArrayMap.EMPTY);
}

(self__.coll = new_coll_79990);

(self__.render_fn = next.render_fn);

(self__.key_fn = next.key_fn);

var keyed_QMARK__79992 = (!((self__.key_fn == null)));
var by_value_QMARK__79993 = next.by_value_QMARK_;
var equiv_QMARK__79994 = (function (){var or__5162__auto__ = keyed_QMARK__79992;
if(or__5162__auto__){
return or__5162__auto__;
} else {
return by_value_QMARK__79993;
}
})();
var skip_equiv_QMARK__79995 = (function (){var and__5160__auto__ = by_value_QMARK__79993;
if(cljs.core.truth_(and__5160__auto__)){
return (!(keyed_QMARK__79992));
} else {
return and__5160__auto__;
}
})();
var rfn_79996 = ((keyed_QMARK__79992)?shadow.arborist.common.ifn3_wrap(self__.render_fn):shadow.arborist.common.ifn2_wrap(self__.render_fn));
var kfn_79997 = ((keyed_QMARK__79992)?shadow.arborist.common.ifn1_wrap(self__.key_fn):null);
var old_items_79998 = self__.items;
var nc_79999 = new_coll_79990.cljs$core$ICounted$_count$arity$1(null);
var new_items_80000 = (new Array(nc_79999));
var new_keys_80001 = ((keyed_QMARK__79992)?(new Array(nc_79999)):null);
var os_80002 = (0);
var oe_80003 = (old_items_79998.length - (1));
var ns_80004 = (0);
var ne_80005 = (nc_79999 - (1));
while(true){
var h_80006 = (function (){var h_80006 = (0);
while(true){
var o = (os_80002 + h_80006);
var n = (ns_80004 + h_80006);
if((((o <= oe_80003)) && ((n <= ne_80005)))){
var item = (old_items_79998[o]);
var data = new_coll_79990.cljs$core$IIndexed$_nth$arity$2(null,n);
if((item.data === data)){
if(((rfn_identical_QMARK__79988) && ((o === n)))){
} else {
shadow.arborist.collections.diff_item_sync_BANG_(self__.env,item,item.key,data,o,n,rfn_79996,keyed_QMARK__79992,false,self__.dom_entered_QMARK_);
}

(new_items_80000[n] = item);

var G__80012 = (h_80006 + (1));
h_80006 = G__80012;
continue;
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = equiv_QMARK__79994;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(item.key,((keyed_QMARK__79992)?shadow.arborist.collections.diff_new_key(kfn_79997,new_keys_80001,new_coll_79990,n):data));
} else {
return and__5160__auto__;
}
})())){
shadow.arborist.collections.diff_item_sync_BANG_(self__.env,item,((keyed_QMARK__79992)?shadow.arborist.collections.diff_new_key(kfn_79997,new_keys_80001,new_coll_79990,n):data),data,o,n,rfn_79996,keyed_QMARK__79992,(function (){var and__5160__auto__ = rfn_identical_QMARK__79988;
if(and__5160__auto__){
return skip_equiv_QMARK__79995;
} else {
return and__5160__auto__;
}
})(),self__.dom_entered_QMARK_);

(new_items_80000[n] = item);

var G__80013 = (h_80006 + (1));
h_80006 = G__80013;
continue;
} else {
return h_80006;

}
}
} else {
return h_80006;
}
break;
}
})();
var os_80007__$1 = (os_80002 + h_80006);
var ns_80008__$1 = (ns_80004 + h_80006);
var t_80009 = (function (){var t_80009 = (0);
while(true){
var o = (oe_80003 - t_80009);
var n = (ne_80005 - t_80009);
if((((o >= os_80007__$1)) && ((n >= ns_80008__$1)))){
var item = (old_items_79998[o]);
var data = new_coll_79990.cljs$core$IIndexed$_nth$arity$2(null,n);
if((item.data === data)){
if(((rfn_identical_QMARK__79988) && ((o === n)))){
} else {
shadow.arborist.collections.diff_item_sync_BANG_(self__.env,item,item.key,data,o,n,rfn_79996,keyed_QMARK__79992,false,self__.dom_entered_QMARK_);
}

(new_items_80000[n] = item);

var G__80014 = (t_80009 + (1));
t_80009 = G__80014;
continue;
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = equiv_QMARK__79994;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(item.key,((keyed_QMARK__79992)?shadow.arborist.collections.diff_new_key(kfn_79997,new_keys_80001,new_coll_79990,n):data));
} else {
return and__5160__auto__;
}
})())){
shadow.arborist.collections.diff_item_sync_BANG_(self__.env,item,((keyed_QMARK__79992)?shadow.arborist.collections.diff_new_key(kfn_79997,new_keys_80001,new_coll_79990,n):data),data,o,n,rfn_79996,keyed_QMARK__79992,(function (){var and__5160__auto__ = rfn_identical_QMARK__79988;
if(and__5160__auto__){
return skip_equiv_QMARK__79995;
} else {
return and__5160__auto__;
}
})(),self__.dom_entered_QMARK_);

(new_items_80000[n] = item);

var G__80015 = (t_80009 + (1));
t_80009 = G__80015;
continue;
} else {
return t_80009;

}
}
} else {
return t_80009;
}
break;
}
})();
var oe_80010__$1 = (oe_80003 - t_80009);
var ne_80011__$1 = (ne_80005 - t_80009);
if((os_80007__$1 > oe_80010__$1)){
var anchor_80016 = shadow.arborist.collections.diff_anchor(new_items_80000,ne_80011__$1,self__.marker_after);
var idx_80017 = ns_80008__$1;
while(true){
if((idx_80017 <= ne_80011__$1)){
var data_80018 = new_coll_79990.cljs$core$IIndexed$_nth$arity$2(null,idx_80017);
var key_80019 = shadow.arborist.collections.diff_new_key(kfn_79997,new_keys_80001,new_coll_79990,idx_80017);
var managed_80020 = shadow.arborist.protocols.as_managed(shadow.arborist.collections.diff_render(rfn_79996,keyed_QMARK__79992,data_80018,idx_80017,key_80019),self__.env);
managed_80020.shadow$arborist$protocols$IManaged$dom_insert$arity$3(null,dom_parent_79991,anchor_80016);

if(self__.dom_entered_QMARK_){
managed_80020.shadow$arborist$protocols$IManaged$dom_entered_BANG_$arity$1(null);
} else {
}

(new_items_80000[idx_80017] = (new shadow.arborist.collections.DiffItem(key_80019,data_80018,managed_80020)));

var G__80021 = (idx_80017 + (1));
idx_80017 = G__80021;
continue;
} else {
}
break;
}
} else {
if((ns_80008__$1 > ne_80011__$1)){
var idx_80022 = os_80007__$1;
while(true){
if((idx_80022 <= oe_80010__$1)){
(old_items_79998[idx_80022]).managed.shadow$arborist$protocols$IManaged$destroy_BANG_$arity$2(null,true);

var G__80023 = (idx_80022 + (1));
idx_80022 = G__80023;
continue;
} else {
}
break;
}
} else {
var os_item_80024 = (old_items_79998[os_80007__$1]);
var oe_item_80025 = (old_items_79998[oe_80010__$1]);
if(shadow.arborist.collections.diff_match_QMARK_(equiv_QMARK__79994,kfn_79997,new_keys_80001,os_item_80024,new_coll_79990,ne_80011__$1)){
var data_80026 = new_coll_79990.cljs$core$IIndexed$_nth$arity$2(null,ne_80011__$1);
shadow.arborist.collections.diff_item_sync_BANG_(self__.env,os_item_80024,shadow.arborist.collections.diff_new_key(kfn_79997,new_keys_80001,new_coll_79990,ne_80011__$1),data_80026,os_80007__$1,ne_80011__$1,rfn_79996,keyed_QMARK__79992,(function (){var and__5160__auto__ = rfn_identical_QMARK__79988;
if(and__5160__auto__){
var or__5162__auto__ = skip_equiv_QMARK__79995;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (data_80026 === os_item_80024.data);
}
} else {
return and__5160__auto__;
}
})(),self__.dom_entered_QMARK_);

os_item_80024.managed.shadow$arborist$protocols$IManaged$dom_insert$arity$3(null,dom_parent_79991,shadow.arborist.collections.diff_anchor(new_items_80000,ne_80011__$1,self__.marker_after));

(new_items_80000[ne_80011__$1] = os_item_80024);

var G__80027 = (os_80007__$1 + (1));
var G__80028 = oe_80010__$1;
var G__80029 = ns_80008__$1;
var G__80030 = (ne_80011__$1 - (1));
os_80002 = G__80027;
oe_80003 = G__80028;
ns_80004 = G__80029;
ne_80005 = G__80030;
continue;
} else {
if(shadow.arborist.collections.diff_match_QMARK_(equiv_QMARK__79994,kfn_79997,new_keys_80001,oe_item_80025,new_coll_79990,ns_80008__$1)){
var data_80031 = new_coll_79990.cljs$core$IIndexed$_nth$arity$2(null,ns_80008__$1);
shadow.arborist.collections.diff_item_sync_BANG_(self__.env,oe_item_80025,shadow.arborist.collections.diff_new_key(kfn_79997,new_keys_80001,new_coll_79990,ns_80008__$1),data_80031,oe_80010__$1,ns_80008__$1,rfn_79996,keyed_QMARK__79992,(function (){var and__5160__auto__ = rfn_identical_QMARK__79988;
if(and__5160__auto__){
var or__5162__auto__ = skip_equiv_QMARK__79995;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (data_80031 === oe_item_80025.data);
}
} else {
return and__5160__auto__;
}
})(),self__.dom_entered_QMARK_);

oe_item_80025.managed.shadow$arborist$protocols$IManaged$dom_insert$arity$3(null,dom_parent_79991,os_item_80024.managed.shadow$arborist$protocols$IManaged$dom_first$arity$1(null));

(new_items_80000[ns_80008__$1] = oe_item_80025);

var G__80032 = os_80007__$1;
var G__80033 = (oe_80010__$1 - (1));
var G__80034 = (ns_80008__$1 + (1));
var G__80035 = ne_80011__$1;
os_80002 = G__80032;
oe_80003 = G__80033;
ns_80004 = G__80034;
ne_80005 = G__80035;
continue;
} else {
if((((!(keyed_QMARK__79992))) && ((((((os_80007__$1 === oe_80010__$1)) && ((ns_80008__$1 === ne_80011__$1)))) || ((((os_80007__$1 < oe_80010__$1)) && ((((ns_80008__$1 < ne_80011__$1)) && (shadow.arborist.collections.diff_match_QMARK_(equiv_QMARK__79994,kfn_79997,new_keys_80001,(old_items_79998[(os_80007__$1 + (1))]),new_coll_79990,(ns_80008__$1 + (1)))))))))))){
var data_80036 = new_coll_79990.cljs$core$IIndexed$_nth$arity$2(null,ns_80008__$1);
shadow.arborist.collections.diff_item_sync_BANG_(self__.env,os_item_80024,data_80036,data_80036,os_80007__$1,ns_80008__$1,rfn_79996,false,false,self__.dom_entered_QMARK_);

(new_items_80000[ns_80008__$1] = os_item_80024);

var G__80037 = (os_80007__$1 + (1));
var G__80038 = oe_80010__$1;
var G__80039 = (ns_80008__$1 + (1));
var G__80040 = ne_80011__$1;
os_80002 = G__80037;
oe_80003 = G__80038;
ns_80004 = G__80039;
ne_80005 = G__80040;
continue;
} else {
if((((!(keyed_QMARK__79992))) && ((((os_80007__$1 < oe_80010__$1)) && ((((ns_80008__$1 < ne_80011__$1)) && (shadow.arborist.collections.diff_match_QMARK_(equiv_QMARK__79994,kfn_79997,new_keys_80001,(old_items_79998[(oe_80010__$1 - (1))]),new_coll_79990,(ne_80011__$1 - (1)))))))))){
var data_80042 = new_coll_79990.cljs$core$IIndexed$_nth$arity$2(null,ne_80011__$1);
shadow.arborist.collections.diff_item_sync_BANG_(self__.env,oe_item_80025,data_80042,data_80042,oe_80010__$1,ne_80011__$1,rfn_79996,false,false,self__.dom_entered_QMARK_);

(new_items_80000[ne_80011__$1] = oe_item_80025);

var G__80044 = os_80007__$1;
var G__80045 = (oe_80010__$1 - (1));
var G__80046 = ns_80008__$1;
var G__80047 = (ne_80011__$1 - (1));
os_80002 = G__80044;
oe_80003 = G__80045;
ns_80004 = G__80046;
ne_80005 = G__80047;
continue;
} else {
shadow.arborist.collections.diff_sync_range_BANG_(self__.env,dom_parent_79991,self__.marker_after,old_items_79998,new_coll_79990,new_items_80000,os_80007__$1,oe_80010__$1,ns_80008__$1,ne_80011__$1,rfn_79996,kfn_79997,new_keys_80001,equiv_QMARK__79994,keyed_QMARK__79992,skip_equiv_QMARK__79995,rfn_identical_QMARK__79988,self__.dom_entered_QMARK_);

}
}
}
}

}
}
break;
}

(self__.items = new_items_80000);
}

return new cljs.core.Keyword(null,"synced","synced",-1518561120);
}));

(shadow.arborist.collections.DiffCollection.prototype.shadow$arborist$protocols$IManaged$destroy_BANG_$arity$2 = (function (this$,dom_remove_QMARK_){
var self__ = this;
var this$__$1 = this;
if(dom_remove_QMARK_){
var G__79857_80048 = document.createRange();
G__79857_80048.setStartBefore(self__.marker_before);

G__79857_80048.setEndAfter(self__.marker_after);

G__79857_80048.deleteContents();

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
