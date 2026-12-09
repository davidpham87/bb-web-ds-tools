var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./datascript.db.js");
require("./datascript.storage.js");
require("./extend_clj.core.js");
require("./me.tonsky.persistent_sorted_set.js");
var cognitect=$CLJS.cognitect || ($CLJS.cognitect = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$language$json$monaco_contribution=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$language$json$monaco_contribution || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$language$json$monaco_contribution = {});
var borkdude=$CLJS.borkdude || ($CLJS.borkdude = {});
var re_frame=$CLJS.re_frame || ($CLJS.re_frame = {});
var module$shadow_js_shim_module$react=$CLJS.module$shadow_js_shim_module$react || ($CLJS.module$shadow_js_shim_module$react = {});
var reitit=$CLJS.reitit || ($CLJS.reitit = {});
var clojure=$CLJS.clojure || ($CLJS.clojure = {});
var bb_web_ds_tools=$CLJS.bb_web_ds_tools || ($CLJS.bb_web_ds_tools = {});
var sci=$CLJS.sci || ($CLJS.sci = {});
var cljs=$CLJS.cljs || ($CLJS.cljs = {});
var module$shadow_js_shim_module$papaparse=$CLJS.module$shadow_js_shim_module$papaparse || ($CLJS.module$shadow_js_shim_module$papaparse = {});
var shadow=$CLJS.shadow || ($CLJS.shadow = {});
var module$shadow_js_shim_module$react_dom=$CLJS.module$shadow_js_shim_module$react_dom || ($CLJS.module$shadow_js_shim_module$react_dom = {});
var meta_merge=$CLJS.meta_merge || ($CLJS.meta_merge = {});
var goog=$CLJS.goog || ($CLJS.goog = {});
var reagent=$CLJS.reagent || ($CLJS.reagent = {});
var camel_snake_kebab=$CLJS.camel_snake_kebab || ($CLJS.camel_snake_kebab = {});
var module$shadow_js_shim_module$js_yaml=$CLJS.module$shadow_js_shim_module$js_yaml || ($CLJS.module$shadow_js_shim_module$js_yaml = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$sql$sql_contribution=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$sql$sql_contribution || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$sql$sql_contribution = {});
var module$shadow_js_shim_module$lz_string=$CLJS.module$shadow_js_shim_module$lz_string || ($CLJS.module$shadow_js_shim_module$lz_string = {});
var portal=$CLJS.portal || ($CLJS.portal = {});
var edamame=$CLJS.edamame || ($CLJS.edamame = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$python$python_contribution=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$python$python_contribution || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$python$python_contribution = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$r$r_contribution=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$r$r_contribution || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$r$r_contribution = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$clojure$clojure_contribution=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$clojure$clojure_contribution || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$clojure$clojure_contribution = {});
var datascript=$CLJS.datascript || ($CLJS.datascript = {});
var module$shadow_js_shim_module$$bokuweb$zstd_wasm=$CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm || ($CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm = {});
var malli=$CLJS.malli || ($CLJS.malli = {});
var module$shadow_js_shim_module$$duckdb$duckdb_wasm=$CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm || ($CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm = {});
var me=$CLJS.me || ($CLJS.me = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api = {});
var extend_clj=$CLJS.extend_clj || ($CLJS.extend_clj = {});
var com=$CLJS.com || ($CLJS.com = {});

$CLJS.SHADOW_ENV.setLoaded("datascript.conn.js");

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
(datascript.conn.Conn.prototype.equiv = (function (other__50702__auto__){
var self__ = this;
var this__50701__auto__ = this;
return this__50701__auto__.cljs$core$IEquiv$_equiv$arity$2(null,other__50702__auto__);
}));

(datascript.conn.Conn.prototype.cljs$core$IWatchable$_notify_watches$arity$3 = (function (this__50701__auto__,oldv__50709__auto__,newv__50704__auto__){
var self__ = this;
var this__50701__auto____$1 = this;
var seq__52748 = cljs.core.seq(self__.watches);
var chunk__52749 = null;
var count__52750 = (0);
var i__52751 = (0);
while(true){
if((i__52751 < count__52750)){
var vec__52765 = chunk__52749.cljs$core$IIndexed$_nth$arity$2(null,i__52751);
var k__50710__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52765,(0),null);
var f__50705__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52765,(1),null);
(f__50705__auto__.cljs$core$IFn$_invoke$arity$4 ? f__50705__auto__.cljs$core$IFn$_invoke$arity$4(k__50710__auto__,this__50701__auto____$1,oldv__50709__auto__,newv__50704__auto__) : f__50705__auto__.call(null,k__50710__auto__,this__50701__auto____$1,oldv__50709__auto__,newv__50704__auto__));


var G__53048 = seq__52748;
var G__53049 = chunk__52749;
var G__53050 = count__52750;
var G__53051 = (i__52751 + (1));
seq__52748 = G__53048;
chunk__52749 = G__53049;
count__52750 = G__53050;
i__52751 = G__53051;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__52748);
if(temp__5825__auto__){
var seq__52748__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__52748__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__52748__$1);
var G__53052 = cljs.core.chunk_rest(seq__52748__$1);
var G__53053 = c__5694__auto__;
var G__53054 = cljs.core.count(c__5694__auto__);
var G__53055 = (0);
seq__52748 = G__53052;
chunk__52749 = G__53053;
count__52750 = G__53054;
i__52751 = G__53055;
continue;
} else {
var vec__52768 = cljs.core.first(seq__52748__$1);
var k__50710__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52768,(0),null);
var f__50705__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52768,(1),null);
(f__50705__auto__.cljs$core$IFn$_invoke$arity$4 ? f__50705__auto__.cljs$core$IFn$_invoke$arity$4(k__50710__auto__,this__50701__auto____$1,oldv__50709__auto__,newv__50704__auto__) : f__50705__auto__.call(null,k__50710__auto__,this__50701__auto____$1,oldv__50709__auto__,newv__50704__auto__));


var G__53056 = cljs.core.next(seq__52748__$1);
var G__53057 = null;
var G__53058 = (0);
var G__53059 = (0);
seq__52748 = G__53056;
chunk__52749 = G__53057;
count__52750 = G__53058;
i__52751 = G__53059;
continue;
}
} else {
return null;
}
}
break;
}
}));

(datascript.conn.Conn.prototype.cljs$core$IWatchable$_add_watch$arity$3 = (function (this__50701__auto__,key__50711__auto__,f__50705__auto__){
var self__ = this;
var this__50701__auto____$1 = this;
(this__50701__auto____$1.watches = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.watches,key__50711__auto__,f__50705__auto__));

return this__50701__auto____$1;
}));

(datascript.conn.Conn.prototype.cljs$core$IWatchable$_remove_watch$arity$2 = (function (this__50701__auto__,key__50711__auto__){
var self__ = this;
var this__50701__auto____$1 = this;
return (this__50701__auto____$1.watches = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.watches,key__50711__auto__));
}));

(datascript.conn.Conn.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (o__50703__auto__,other__50702__auto__){
var self__ = this;
var o__50703__auto____$1 = this;
return (o__50703__auto____$1 === other__50702__auto__);
}));

(datascript.conn.Conn.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__50701__auto__){
var self__ = this;
var this__50701__auto____$1 = this;
return goog.getUid(this__50701__auto____$1);
}));

(datascript.conn.Conn.prototype.cljs$core$IReset$_reset_BANG_$arity$2 = (function (this__50701__auto__,newv__50704__auto__){
var self__ = this;
var this__50701__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__50701__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,cljs.core.constantly(newv__50704__auto__),cljs.core.List.EMPTY),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$ISwap$_swap_BANG_$arity$2 = (function (this__50701__auto__,f__50705__auto__){
var self__ = this;
var this__50701__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__50701__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,f__50705__auto__,cljs.core.List.EMPTY),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$ISwap$_swap_BANG_$arity$3 = (function (this__50701__auto__,f__50705__auto__,a__50706__auto__){
var self__ = this;
var this__50701__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__50701__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,f__50705__auto__,(new cljs.core.List(null,a__50706__auto__,null,(1),null))),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$ISwap$_swap_BANG_$arity$4 = (function (this__50701__auto__,f__50705__auto__,a__50706__auto__,b__50707__auto__){
var self__ = this;
var this__50701__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__50701__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,f__50705__auto__,(new cljs.core.List(null,a__50706__auto__,(new cljs.core.List(null,b__50707__auto__,null,(1),null)),(2),null))),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$ISwap$_swap_BANG_$arity$5 = (function (this__50701__auto__,f__50705__auto__,a__50706__auto__,b__50707__auto__,xs__50708__auto__){
var self__ = this;
var this__50701__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__50701__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,f__50705__auto__,cljs.core.cons(a__50706__auto__,cljs.core.cons(b__50707__auto__,xs__50708__auto__))),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__50701__auto__){
var self__ = this;
var this__50701__auto____$1 = this;
return self__.meta;
}));

(datascript.conn.Conn.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this__50701__auto__){
var self__ = this;
var this__50701__auto____$1 = this;
return this__50701__auto____$1.extend_clj$core$IAtom3$deref_impl$arity$1(null);
}));

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$ = cljs.core.PROTOCOL_SENTINEL);

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$validate$arity$3 = (function (this__50701__auto__,validator__50713__auto__,value__50714__auto__){
var self__ = this;
var this__50701__auto____$1 = this;
if((!((validator__50713__auto__ == null)))){
if(cljs.core.truth_((validator__50713__auto__.cljs$core$IFn$_invoke$arity$1 ? validator__50713__auto__.cljs$core$IFn$_invoke$arity$1(value__50714__auto__) : validator__50713__auto__.call(null,value__50714__auto__)))){
return null;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("Invalid reference state",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),value__50714__auto__], null));
}
} else {
return null;
}
}));

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$notify_watches$arity$3 = (function (this__50701__auto__,oldv__50709__auto__,newv__50704__auto__){
var self__ = this;
var this__50701__auto____$1 = this;
var seq__52802 = cljs.core.seq(self__.watches);
var chunk__52803 = null;
var count__52804 = (0);
var i__52805 = (0);
while(true){
if((i__52805 < count__52804)){
var vec__52812 = chunk__52803.cljs$core$IIndexed$_nth$arity$2(null,i__52805);
var k__50710__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52812,(0),null);
var w__50715__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52812,(1),null);
(w__50715__auto__.cljs$core$IFn$_invoke$arity$4 ? w__50715__auto__.cljs$core$IFn$_invoke$arity$4(k__50710__auto__,this__50701__auto____$1,oldv__50709__auto__,newv__50704__auto__) : w__50715__auto__.call(null,k__50710__auto__,this__50701__auto____$1,oldv__50709__auto__,newv__50704__auto__));


var G__53061 = seq__52802;
var G__53062 = chunk__52803;
var G__53063 = count__52804;
var G__53064 = (i__52805 + (1));
seq__52802 = G__53061;
chunk__52803 = G__53062;
count__52804 = G__53063;
i__52805 = G__53064;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__52802);
if(temp__5825__auto__){
var seq__52802__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__52802__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__52802__$1);
var G__53065 = cljs.core.chunk_rest(seq__52802__$1);
var G__53066 = c__5694__auto__;
var G__53067 = cljs.core.count(c__5694__auto__);
var G__53068 = (0);
seq__52802 = G__53065;
chunk__52803 = G__53066;
count__52804 = G__53067;
i__52805 = G__53068;
continue;
} else {
var vec__52816 = cljs.core.first(seq__52802__$1);
var k__50710__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52816,(0),null);
var w__50715__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52816,(1),null);
(w__50715__auto__.cljs$core$IFn$_invoke$arity$4 ? w__50715__auto__.cljs$core$IFn$_invoke$arity$4(k__50710__auto__,this__50701__auto____$1,oldv__50709__auto__,newv__50704__auto__) : w__50715__auto__.call(null,k__50710__auto__,this__50701__auto____$1,oldv__50709__auto__,newv__50704__auto__));


var G__53075 = cljs.core.next(seq__52802__$1);
var G__53076 = null;
var G__53077 = (0);
var G__53078 = (0);
seq__52802 = G__53075;
chunk__52803 = G__53076;
count__52804 = G__53077;
i__52805 = G__53078;
continue;
}
} else {
return null;
}
}
break;
}
}));

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$swap_STAR_$arity$3 = (function (this__50701__auto__,f__50705__auto__,args__50716__auto__){
var self__ = this;
var this__50701__auto____$1 = this;
var oldv__50709__auto__ = cljs.core.deref(this__50701__auto____$1);
var newv__50704__auto__ = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(f__50705__auto__,oldv__50709__auto__,args__50716__auto__);
this__50701__auto____$1.extend_clj$core$IAtom3$validate$arity$3(null,self__.validator,newv__50704__auto__);

this__50701__auto____$1.extend_clj$core$IAtom3$compare_and_set_impl$arity$3(null,oldv__50709__auto__,newv__50704__auto__);

this__50701__auto____$1.extend_clj$core$IAtom3$notify_watches$arity$3(null,oldv__50709__auto__,newv__50704__auto__);

return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [oldv__50709__auto__,newv__50704__auto__], null);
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

(datascript.conn.Conn.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__50701__auto__,k__50710__auto__){
var self__ = this;
var this__50701__auto____$1 = this;
return this__50701__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__50710__auto__,null);
}));

(datascript.conn.Conn.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__50701__auto__,k__50710__auto__,not_found__50712__auto__){
var self__ = this;
var this__50701__auto____$1 = this;
var G__52836 = k__50710__auto__;
var G__52836__$1 = (((G__52836 instanceof cljs.core.Keyword))?G__52836.fqn:null);
switch (G__52836__$1) {
case "atom":
return self__.atom;

break;
default:
return not_found__50712__auto__;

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
var G__52852 = arguments.length;
switch (G__52852) {
case 1:
return datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
var args_arr__5922__auto__ = [];
var len__5897__auto___53087 = arguments.length;
var i__5898__auto___53088 = (0);
while(true){
if((i__5898__auto___53088 < len__5897__auto___53087)){
args_arr__5922__auto__.push((arguments[i__5898__auto___53088]));

var G__53089 = (i__5898__auto___53088 + (1));
i__5898__auto___53088 = G__53089;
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

(datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$variadic = (function (atom,rest__50717__auto__){
var opts__50718__auto__ = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.array_map,rest__50717__auto__);
var ref__50719__auto__ = (new datascript.conn.Conn(atom,null,cljs.core.PersistentArrayMap.EMPTY,cljs.core.PersistentArrayMap.EMPTY));
var temp__5829__auto___53090 = new cljs.core.Keyword(null,"validator","validator",-1966190681).cljs$core$IFn$_invoke$arity$1(opts__50718__auto__);
if((temp__5829__auto___53090 == null)){
} else {
var validator__50713__auto___53091 = temp__5829__auto___53090;
ref__50719__auto__.extend_clj$core$IAtom3$validate$arity$3(null,validator__50713__auto___53091,cljs.core.deref(ref__50719__auto__));

(ref__50719__auto__.validator = validator__50713__auto___53091);
}

var temp__5829__auto___53092 = new cljs.core.Keyword(null,"meta","meta",1499536964).cljs$core$IFn$_invoke$arity$1(opts__50718__auto__);
if((temp__5829__auto___53092 == null)){
} else {
var meta__50720__auto___53093 = temp__5829__auto___53092;
cljs.core.reset_meta_BANG_(ref__50719__auto__,meta__50720__auto___53093);
}

return ref__50719__auto__;
}));

/** @this {Function} */
(datascript.conn.__GT_Conn.cljs$lang$applyTo = (function (seq52847){
var G__52848 = cljs.core.first(seq52847);
var seq52847__$1 = cljs.core.next(seq52847);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__52848,seq52847__$1);
}));

(datascript.conn.__GT_Conn.cljs$lang$maxFixedArity = (1));


datascript.conn.make_conn = (function datascript$conn$make_conn(opts){
var G__52861 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(opts);
return (datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$1 ? datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$1(G__52861) : datascript.conn.__GT_Conn.call(null,G__52861));
});
datascript.conn.with$ = (function datascript$conn$with(var_args){
var G__52863 = arguments.length;
switch (G__52863) {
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
var G__52873 = arguments.length;
switch (G__52873) {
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
var G__52907 = arguments.length;
switch (G__52907) {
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
var G__52917 = arguments.length;
switch (G__52917) {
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
var seq__52931_53109 = cljs.core.seq(new cljs.core.Keyword(null,"listeners","listeners",394544445).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"atom","atom",-397043653).cljs$core$IFn$_invoke$arity$1(conn))));
var chunk__52951_53110 = null;
var count__52952_53111 = (0);
var i__52953_53112 = (0);
while(true){
if((i__52953_53112 < count__52952_53111)){
var vec__52996_53113 = chunk__52951_53110.cljs$core$IIndexed$_nth$arity$2(null,i__52953_53112);
var __53114 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52996_53113,(0),null);
var callback_53115 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52996_53113,(1),null);
(callback_53115.cljs$core$IFn$_invoke$arity$1 ? callback_53115.cljs$core$IFn$_invoke$arity$1(report) : callback_53115.call(null,report));


var G__53116 = seq__52931_53109;
var G__53117 = chunk__52951_53110;
var G__53118 = count__52952_53111;
var G__53119 = (i__52953_53112 + (1));
seq__52931_53109 = G__53116;
chunk__52951_53110 = G__53117;
count__52952_53111 = G__53118;
i__52953_53112 = G__53119;
continue;
} else {
var temp__5825__auto___53120 = cljs.core.seq(seq__52931_53109);
if(temp__5825__auto___53120){
var seq__52931_53121__$1 = temp__5825__auto___53120;
if(cljs.core.chunked_seq_QMARK_(seq__52931_53121__$1)){
var c__5694__auto___53122 = cljs.core.chunk_first(seq__52931_53121__$1);
var G__53123 = cljs.core.chunk_rest(seq__52931_53121__$1);
var G__53124 = c__5694__auto___53122;
var G__53125 = cljs.core.count(c__5694__auto___53122);
var G__53126 = (0);
seq__52931_53109 = G__53123;
chunk__52951_53110 = G__53124;
count__52952_53111 = G__53125;
i__52953_53112 = G__53126;
continue;
} else {
var vec__53001_53127 = cljs.core.first(seq__52931_53121__$1);
var __53128 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__53001_53127,(0),null);
var callback_53129 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__53001_53127,(1),null);
(callback_53129.cljs$core$IFn$_invoke$arity$1 ? callback_53129.cljs$core$IFn$_invoke$arity$1(report) : callback_53129.call(null,report));


var G__53130 = cljs.core.next(seq__52931_53121__$1);
var G__53131 = null;
var G__53132 = (0);
var G__53133 = (0);
seq__52931_53109 = G__53130;
chunk__52951_53110 = G__53131;
count__52952_53111 = G__53132;
i__52953_53112 = G__53133;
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
var G__53007 = arguments.length;
switch (G__53007) {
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
var report = datascript.db.map__GT_TxReport(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"db-before","db-before",-553691536),db_before,new cljs.core.Keyword(null,"db-after","db-after",-571884666),db,new cljs.core.Keyword(null,"tx-data","tx-data",934159761),cljs.core.concat.cljs$core$IFn$_invoke$arity$2((cljs.core.truth_(db_before)?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__53004_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__53004_SHARP_,new cljs.core.Keyword(null,"added","added",2057651688),false);
}),datascript.db._datoms(db_before,new cljs.core.Keyword(null,"eavt","eavt",-666437073),null,null,null,null)):null),datascript.db._datoms(db,new cljs.core.Keyword(null,"eavt","eavt",-666437073),null,null,null,null)),new cljs.core.Keyword(null,"tx-meta","tx-meta",1159283194),tx_meta], null));
if(cljs.core.truth_(datascript.storage.storage(db_before))){
datascript.storage.store.cljs$core$IFn$_invoke$arity$1(db);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"atom","atom",-397043653).cljs$core$IFn$_invoke$arity$1(conn),cljs.core.assoc,new cljs.core.Keyword(null,"db","db",993250759),db,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tx-tail","tx-tail",1116487556),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"db-last-stored","db-last-stored",-2068760702),db], 0));
} else {
cljs.core.reset_BANG_(conn,db);
}

var seq__53017_53137 = cljs.core.seq(new cljs.core.Keyword(null,"listeners","listeners",394544445).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"atom","atom",-397043653).cljs$core$IFn$_invoke$arity$1(conn))));
var chunk__53018_53138 = null;
var count__53019_53139 = (0);
var i__53020_53140 = (0);
while(true){
if((i__53020_53140 < count__53019_53139)){
var vec__53027_53141 = chunk__53018_53138.cljs$core$IIndexed$_nth$arity$2(null,i__53020_53140);
var __53142 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__53027_53141,(0),null);
var callback_53143 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__53027_53141,(1),null);
(callback_53143.cljs$core$IFn$_invoke$arity$1 ? callback_53143.cljs$core$IFn$_invoke$arity$1(report) : callback_53143.call(null,report));


var G__53144 = seq__53017_53137;
var G__53145 = chunk__53018_53138;
var G__53146 = count__53019_53139;
var G__53147 = (i__53020_53140 + (1));
seq__53017_53137 = G__53144;
chunk__53018_53138 = G__53145;
count__53019_53139 = G__53146;
i__53020_53140 = G__53147;
continue;
} else {
var temp__5825__auto___53148 = cljs.core.seq(seq__53017_53137);
if(temp__5825__auto___53148){
var seq__53017_53149__$1 = temp__5825__auto___53148;
if(cljs.core.chunked_seq_QMARK_(seq__53017_53149__$1)){
var c__5694__auto___53150 = cljs.core.chunk_first(seq__53017_53149__$1);
var G__53151 = cljs.core.chunk_rest(seq__53017_53149__$1);
var G__53152 = c__5694__auto___53150;
var G__53153 = cljs.core.count(c__5694__auto___53150);
var G__53154 = (0);
seq__53017_53137 = G__53151;
chunk__53018_53138 = G__53152;
count__53019_53139 = G__53153;
i__53020_53140 = G__53154;
continue;
} else {
var vec__53030_53155 = cljs.core.first(seq__53017_53149__$1);
var __53156 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__53030_53155,(0),null);
var callback_53157 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__53030_53155,(1),null);
(callback_53157.cljs$core$IFn$_invoke$arity$1 ? callback_53157.cljs$core$IFn$_invoke$arity$1(report) : callback_53157.call(null,report));


var G__53158 = cljs.core.next(seq__53017_53149__$1);
var G__53159 = null;
var G__53160 = (0);
var G__53161 = (0);
seq__53017_53137 = G__53158;
chunk__53018_53138 = G__53159;
count__53019_53139 = G__53160;
i__53020_53140 = G__53161;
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
var G__53045 = arguments.length;
switch (G__53045) {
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
