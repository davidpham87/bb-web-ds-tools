import "./cljs_env.js";
import "./cljs.core.js";
goog.provide('bb_web_ds_tools.impl.datasets');
/**
 * Returns an ordered vector of all distinct column keys across all row maps,
 * preserving first-seen order without dropping sparse/accreted keys.
 */
bb_web_ds_tools.impl.datasets.all_columns = (function bb_web_ds_tools$impl$datasets$all_columns(rows){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.mapcat.cljs$core$IFn$_invoke$arity$1(cljs.core.keys),cljs.core.distinct.cljs$core$IFn$_invoke$arity$0()),rows);
});
/**
 * Detects the structure of the input data.
 * 
 *   Args:
 *  data: The data to inspect.
 * 
 *   Returns:
 *  keyword: :row-maps, :columnar, :rows, or :unknown.
 */
bb_web_ds_tools.impl.datasets.detect_structure = (function bb_web_ds_tools$impl$datasets$detect_structure(data){
if(((cljs.core.sequential_QMARK_(data)) && (cljs.core.map_QMARK_(cljs.core.first(data))))){
return new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284);
} else {
if(cljs.core.map_QMARK_(data)){
return new cljs.core.Keyword(null,"columnar","columnar",-1122999701);
} else {
if(((cljs.core.sequential_QMARK_(data)) && (cljs.core.sequential_QMARK_(cljs.core.first(data))))){
return new cljs.core.Keyword(null,"rows","rows",850049680);
} else {
return new cljs.core.Keyword(null,"unknown","unknown",-935977881);

}
}
}
});
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.impl !== 'undefined') && (typeof bb_web_ds_tools.impl.datasets !== 'undefined') && (typeof bb_web_ds_tools.impl.datasets.transform !== 'undefined')){
} else {
/**
 * Transforms data between different structures (:row-maps, :columnar, :rows).
 * 
 *   Args:
 *  data: The input data.
 *  input-struct: The structure of the input data (keyword).
 *  output-struct: The desired output structure (keyword).
 * 
 *   Returns:
 *  The transformed data.
 */
bb_web_ds_tools.impl.datasets.transform = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__46660 = cljs.core.get_global_hierarchy;
return (fexpr__46660.cljs$core$IFn$_invoke$arity$0 ? fexpr__46660.cljs$core$IFn$_invoke$arity$0() : fexpr__46660.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("bb-web-ds-tools.impl.datasets","transform"),(function (data,input_struct,output_struct){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var or__5162__auto__ = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(input_struct);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.impl.datasets.detect_structure(data);
}
})(),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(output_struct)], null);
}),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
}
bb_web_ds_tools.impl.datasets.transform.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"default","default",-1987822328),(function (data,_,___$1){
return data;
}));
bb_web_ds_tools.impl.datasets.transform.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284),new cljs.core.Keyword(null,"columnar","columnar",-1122999701)], null),(function (data,_,___$1){
if(cljs.core.empty_QMARK_(data)){
return cljs.core.PersistentArrayMap.EMPTY;
} else {
var cols = bb_web_ds_tools.impl.datasets.all_columns(data);
var init = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,col){
return cljs.core.assoc_BANG_.cljs$core$IFn$_invoke$arity$3(m,col,cljs.core.transient$(cljs.core.PersistentVector.EMPTY));
}),cljs.core.transient$(cljs.core.PersistentArrayMap.EMPTY),cols);
var filled = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,row){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (a,col){
return cljs.core.assoc_BANG_.cljs$core$IFn$_invoke$arity$3(a,col,cljs.core.conj_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,col),cljs.core.get.cljs$core$IFn$_invoke$arity$2(row,col)));
}),acc,cols);
}),init,data);
return cljs.core.persistent_BANG_(cljs.core.reduce_kv((function (m,k,v){
return cljs.core.assoc_BANG_.cljs$core$IFn$_invoke$arity$3(m,k,cljs.core.persistent_BANG_(v));
}),cljs.core.transient$(cljs.core.PersistentArrayMap.EMPTY),cljs.core.persistent_BANG_(filled)));
}
}));
bb_web_ds_tools.impl.datasets.transform.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284),new cljs.core.Keyword(null,"rows","rows",850049680)], null),(function (data,_,___$1){
if(cljs.core.empty_QMARK_(data)){
return cljs.core.PersistentVector.EMPTY;
} else {
var header = bb_web_ds_tools.impl.datasets.all_columns(data);
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [header], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (row){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__46675_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(row,p1__46675_SHARP_);
}),header);
})),data);
}
}));
bb_web_ds_tools.impl.datasets.transform.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"columnar","columnar",-1122999701),new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284)], null),(function (data,_,___$1){
var cols = cljs.core.vec(cljs.core.keys(data));
var col_vecs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__46680_SHARP_){
if(cljs.core.vector_QMARK_(p1__46680_SHARP_)){
return p1__46680_SHARP_;
} else {
return cljs.core.vec(p1__46680_SHARP_);
}
}),cljs.core.vals(data));
var cnt = cljs.core.transduce.cljs$core$IFn$_invoke$arity$4(cljs.core.map.cljs$core$IFn$_invoke$arity$1(cljs.core.count),cljs.core.max,(0),col_vecs);
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return cljs.core.reduce_kv((function (m,idx,col){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,col,cljs.core.nth.cljs$core$IFn$_invoke$arity$3(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(col_vecs,idx),i,null));
}),cljs.core.PersistentArrayMap.EMPTY,cols);
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
}));
bb_web_ds_tools.impl.datasets.transform.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"columnar","columnar",-1122999701),new cljs.core.Keyword(null,"rows","rows",850049680)], null),(function (data,_,___$1){
if(cljs.core.empty_QMARK_(data)){
return cljs.core.PersistentVector.EMPTY;
} else {
var header = cljs.core.vec(cljs.core.keys(data));
var col_vecs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__46694_SHARP_){
if(cljs.core.vector_QMARK_(p1__46694_SHARP_)){
return p1__46694_SHARP_;
} else {
return cljs.core.vec(p1__46694_SHARP_);
}
}),cljs.core.vals(data));
var cnt = cljs.core.transduce.cljs$core$IFn$_invoke$arity$4(cljs.core.map.cljs$core$IFn$_invoke$arity$1(cljs.core.count),cljs.core.max,(0),col_vecs);
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [header], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (i){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__46695_SHARP_){
return cljs.core.nth.cljs$core$IFn$_invoke$arity$3(p1__46695_SHARP_,i,null);
}),col_vecs);
})),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
}
}));
bb_web_ds_tools.impl.datasets.transform.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rows","rows",850049680),new cljs.core.Keyword(null,"row-maps","row-maps",-2115135284)], null),(function (data,_,___$1){
var header = cljs.core.vec(cljs.core.first(data));
var rows = cljs.core.rest(data);
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__46707_SHARP_){
return cljs.core.zipmap(header,p1__46707_SHARP_);
}),rows);
}));
bb_web_ds_tools.impl.datasets.transform.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rows","rows",850049680),new cljs.core.Keyword(null,"columnar","columnar",-1122999701)], null),(function (data,_,___$1){
var header = cljs.core.vec(cljs.core.first(data));
var row_vecs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.vec,cljs.core.rest(data));
if(cljs.core.empty_QMARK_(row_vecs)){
return cljs.core.zipmap(header,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY));
} else {
return cljs.core.reduce_kv((function (acc,i,col_name){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,col_name,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__46711_SHARP_){
return cljs.core.nth.cljs$core$IFn$_invoke$arity$3(p1__46711_SHARP_,i,null);
}),row_vecs));
}),cljs.core.PersistentArrayMap.EMPTY,header);
}
}));

//# sourceMappingURL=bb_web_ds_tools.impl.datasets.js.map
