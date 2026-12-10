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
(datascript.conn.Conn.prototype.equiv = (function (other__50743__auto__){
var self__ = this;
var this__50742__auto__ = this;
return this__50742__auto__.cljs$core$IEquiv$_equiv$arity$2(null,other__50743__auto__);
}));

(datascript.conn.Conn.prototype.cljs$core$IWatchable$_notify_watches$arity$3 = (function (this__50742__auto__,oldv__50750__auto__,newv__50745__auto__){
var self__ = this;
var this__50742__auto____$1 = this;
var seq__52791 = cljs.core.seq(self__.watches);
var chunk__52792 = null;
var count__52793 = (0);
var i__52794 = (0);
while(true){
if((i__52794 < count__52793)){
var vec__52813 = chunk__52792.cljs$core$IIndexed$_nth$arity$2(null,i__52794);
var k__50751__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52813,(0),null);
var f__50746__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52813,(1),null);
(f__50746__auto__.cljs$core$IFn$_invoke$arity$4 ? f__50746__auto__.cljs$core$IFn$_invoke$arity$4(k__50751__auto__,this__50742__auto____$1,oldv__50750__auto__,newv__50745__auto__) : f__50746__auto__.call(null,k__50751__auto__,this__50742__auto____$1,oldv__50750__auto__,newv__50745__auto__));


var G__53091 = seq__52791;
var G__53092 = chunk__52792;
var G__53093 = count__52793;
var G__53094 = (i__52794 + (1));
seq__52791 = G__53091;
chunk__52792 = G__53092;
count__52793 = G__53093;
i__52794 = G__53094;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__52791);
if(temp__5825__auto__){
var seq__52791__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__52791__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__52791__$1);
var G__53095 = cljs.core.chunk_rest(seq__52791__$1);
var G__53096 = c__5694__auto__;
var G__53097 = cljs.core.count(c__5694__auto__);
var G__53098 = (0);
seq__52791 = G__53095;
chunk__52792 = G__53096;
count__52793 = G__53097;
i__52794 = G__53098;
continue;
} else {
var vec__52816 = cljs.core.first(seq__52791__$1);
var k__50751__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52816,(0),null);
var f__50746__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52816,(1),null);
(f__50746__auto__.cljs$core$IFn$_invoke$arity$4 ? f__50746__auto__.cljs$core$IFn$_invoke$arity$4(k__50751__auto__,this__50742__auto____$1,oldv__50750__auto__,newv__50745__auto__) : f__50746__auto__.call(null,k__50751__auto__,this__50742__auto____$1,oldv__50750__auto__,newv__50745__auto__));


var G__53099 = cljs.core.next(seq__52791__$1);
var G__53100 = null;
var G__53101 = (0);
var G__53102 = (0);
seq__52791 = G__53099;
chunk__52792 = G__53100;
count__52793 = G__53101;
i__52794 = G__53102;
continue;
}
} else {
return null;
}
}
break;
}
}));

(datascript.conn.Conn.prototype.cljs$core$IWatchable$_add_watch$arity$3 = (function (this__50742__auto__,key__50752__auto__,f__50746__auto__){
var self__ = this;
var this__50742__auto____$1 = this;
(this__50742__auto____$1.watches = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.watches,key__50752__auto__,f__50746__auto__));

return this__50742__auto____$1;
}));

(datascript.conn.Conn.prototype.cljs$core$IWatchable$_remove_watch$arity$2 = (function (this__50742__auto__,key__50752__auto__){
var self__ = this;
var this__50742__auto____$1 = this;
return (this__50742__auto____$1.watches = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.watches,key__50752__auto__));
}));

(datascript.conn.Conn.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (o__50744__auto__,other__50743__auto__){
var self__ = this;
var o__50744__auto____$1 = this;
return (o__50744__auto____$1 === other__50743__auto__);
}));

(datascript.conn.Conn.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__50742__auto__){
var self__ = this;
var this__50742__auto____$1 = this;
return goog.getUid(this__50742__auto____$1);
}));

(datascript.conn.Conn.prototype.cljs$core$IReset$_reset_BANG_$arity$2 = (function (this__50742__auto__,newv__50745__auto__){
var self__ = this;
var this__50742__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__50742__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,cljs.core.constantly(newv__50745__auto__),cljs.core.List.EMPTY),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$ISwap$_swap_BANG_$arity$2 = (function (this__50742__auto__,f__50746__auto__){
var self__ = this;
var this__50742__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__50742__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,f__50746__auto__,cljs.core.List.EMPTY),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$ISwap$_swap_BANG_$arity$3 = (function (this__50742__auto__,f__50746__auto__,a__50747__auto__){
var self__ = this;
var this__50742__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__50742__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,f__50746__auto__,(new cljs.core.List(null,a__50747__auto__,null,(1),null))),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$ISwap$_swap_BANG_$arity$4 = (function (this__50742__auto__,f__50746__auto__,a__50747__auto__,b__50748__auto__){
var self__ = this;
var this__50742__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__50742__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,f__50746__auto__,(new cljs.core.List(null,a__50747__auto__,(new cljs.core.List(null,b__50748__auto__,null,(1),null)),(2),null))),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$ISwap$_swap_BANG_$arity$5 = (function (this__50742__auto__,f__50746__auto__,a__50747__auto__,b__50748__auto__,xs__50749__auto__){
var self__ = this;
var this__50742__auto____$1 = this;
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(this__50742__auto____$1.extend_clj$core$IAtom3$swap_STAR_$arity$3(null,f__50746__auto__,cljs.core.cons(a__50747__auto__,cljs.core.cons(b__50748__auto__,xs__50749__auto__))),(1));
}));

(datascript.conn.Conn.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__50742__auto__){
var self__ = this;
var this__50742__auto____$1 = this;
return self__.meta;
}));

(datascript.conn.Conn.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this__50742__auto__){
var self__ = this;
var this__50742__auto____$1 = this;
return this__50742__auto____$1.extend_clj$core$IAtom3$deref_impl$arity$1(null);
}));

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$ = cljs.core.PROTOCOL_SENTINEL);

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$validate$arity$3 = (function (this__50742__auto__,validator__50754__auto__,value__50755__auto__){
var self__ = this;
var this__50742__auto____$1 = this;
if((!((validator__50754__auto__ == null)))){
if(cljs.core.truth_((validator__50754__auto__.cljs$core$IFn$_invoke$arity$1 ? validator__50754__auto__.cljs$core$IFn$_invoke$arity$1(value__50755__auto__) : validator__50754__auto__.call(null,value__50755__auto__)))){
return null;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("Invalid reference state",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),value__50755__auto__], null));
}
} else {
return null;
}
}));

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$notify_watches$arity$3 = (function (this__50742__auto__,oldv__50750__auto__,newv__50745__auto__){
var self__ = this;
var this__50742__auto____$1 = this;
var seq__52869 = cljs.core.seq(self__.watches);
var chunk__52870 = null;
var count__52871 = (0);
var i__52872 = (0);
while(true){
if((i__52872 < count__52871)){
var vec__52884 = chunk__52870.cljs$core$IIndexed$_nth$arity$2(null,i__52872);
var k__50751__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52884,(0),null);
var w__50756__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52884,(1),null);
(w__50756__auto__.cljs$core$IFn$_invoke$arity$4 ? w__50756__auto__.cljs$core$IFn$_invoke$arity$4(k__50751__auto__,this__50742__auto____$1,oldv__50750__auto__,newv__50745__auto__) : w__50756__auto__.call(null,k__50751__auto__,this__50742__auto____$1,oldv__50750__auto__,newv__50745__auto__));


var G__53104 = seq__52869;
var G__53105 = chunk__52870;
var G__53106 = count__52871;
var G__53107 = (i__52872 + (1));
seq__52869 = G__53104;
chunk__52870 = G__53105;
count__52871 = G__53106;
i__52872 = G__53107;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__52869);
if(temp__5825__auto__){
var seq__52869__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__52869__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__52869__$1);
var G__53114 = cljs.core.chunk_rest(seq__52869__$1);
var G__53115 = c__5694__auto__;
var G__53116 = cljs.core.count(c__5694__auto__);
var G__53117 = (0);
seq__52869 = G__53114;
chunk__52870 = G__53115;
count__52871 = G__53116;
i__52872 = G__53117;
continue;
} else {
var vec__52887 = cljs.core.first(seq__52869__$1);
var k__50751__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52887,(0),null);
var w__50756__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52887,(1),null);
(w__50756__auto__.cljs$core$IFn$_invoke$arity$4 ? w__50756__auto__.cljs$core$IFn$_invoke$arity$4(k__50751__auto__,this__50742__auto____$1,oldv__50750__auto__,newv__50745__auto__) : w__50756__auto__.call(null,k__50751__auto__,this__50742__auto____$1,oldv__50750__auto__,newv__50745__auto__));


var G__53119 = cljs.core.next(seq__52869__$1);
var G__53120 = null;
var G__53121 = (0);
var G__53122 = (0);
seq__52869 = G__53119;
chunk__52870 = G__53120;
count__52871 = G__53121;
i__52872 = G__53122;
continue;
}
} else {
return null;
}
}
break;
}
}));

(datascript.conn.Conn.prototype.extend_clj$core$IAtom3$swap_STAR_$arity$3 = (function (this__50742__auto__,f__50746__auto__,args__50757__auto__){
var self__ = this;
var this__50742__auto____$1 = this;
var oldv__50750__auto__ = cljs.core.deref(this__50742__auto____$1);
var newv__50745__auto__ = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(f__50746__auto__,oldv__50750__auto__,args__50757__auto__);
this__50742__auto____$1.extend_clj$core$IAtom3$validate$arity$3(null,self__.validator,newv__50745__auto__);

this__50742__auto____$1.extend_clj$core$IAtom3$compare_and_set_impl$arity$3(null,oldv__50750__auto__,newv__50745__auto__);

this__50742__auto____$1.extend_clj$core$IAtom3$notify_watches$arity$3(null,oldv__50750__auto__,newv__50745__auto__);

return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [oldv__50750__auto__,newv__50745__auto__], null);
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

(datascript.conn.Conn.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__50742__auto__,k__50751__auto__){
var self__ = this;
var this__50742__auto____$1 = this;
return this__50742__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__50751__auto__,null);
}));

(datascript.conn.Conn.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__50742__auto__,k__50751__auto__,not_found__50753__auto__){
var self__ = this;
var this__50742__auto____$1 = this;
var G__52894 = k__50751__auto__;
var G__52894__$1 = (((G__52894 instanceof cljs.core.Keyword))?G__52894.fqn:null);
switch (G__52894__$1) {
case "atom":
return self__.atom;

break;
default:
return not_found__50753__auto__;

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
var G__52898 = arguments.length;
switch (G__52898) {
case 1:
return datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
var args_arr__5922__auto__ = [];
var len__5897__auto___53129 = arguments.length;
var i__5898__auto___53130 = (0);
while(true){
if((i__5898__auto___53130 < len__5897__auto___53129)){
args_arr__5922__auto__.push((arguments[i__5898__auto___53130]));

var G__53131 = (i__5898__auto___53130 + (1));
i__5898__auto___53130 = G__53131;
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

(datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$variadic = (function (atom,rest__50758__auto__){
var opts__50759__auto__ = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.array_map,rest__50758__auto__);
var ref__50760__auto__ = (new datascript.conn.Conn(atom,null,cljs.core.PersistentArrayMap.EMPTY,cljs.core.PersistentArrayMap.EMPTY));
var temp__5829__auto___53132 = new cljs.core.Keyword(null,"validator","validator",-1966190681).cljs$core$IFn$_invoke$arity$1(opts__50759__auto__);
if((temp__5829__auto___53132 == null)){
} else {
var validator__50754__auto___53133 = temp__5829__auto___53132;
ref__50760__auto__.extend_clj$core$IAtom3$validate$arity$3(null,validator__50754__auto___53133,cljs.core.deref(ref__50760__auto__));

(ref__50760__auto__.validator = validator__50754__auto___53133);
}

var temp__5829__auto___53134 = new cljs.core.Keyword(null,"meta","meta",1499536964).cljs$core$IFn$_invoke$arity$1(opts__50759__auto__);
if((temp__5829__auto___53134 == null)){
} else {
var meta__50761__auto___53135 = temp__5829__auto___53134;
cljs.core.reset_meta_BANG_(ref__50760__auto__,meta__50761__auto___53135);
}

return ref__50760__auto__;
}));

/** @this {Function} */
(datascript.conn.__GT_Conn.cljs$lang$applyTo = (function (seq52896){
var G__52897 = cljs.core.first(seq52896);
var seq52896__$1 = cljs.core.next(seq52896);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__52897,seq52896__$1);
}));

(datascript.conn.__GT_Conn.cljs$lang$maxFixedArity = (1));


datascript.conn.make_conn = (function datascript$conn$make_conn(opts){
var G__52929 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(opts);
return (datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$1 ? datascript.conn.__GT_Conn.cljs$core$IFn$_invoke$arity$1(G__52929) : datascript.conn.__GT_Conn.call(null,G__52929));
});
datascript.conn.with$ = (function datascript$conn$with(var_args){
var G__52932 = arguments.length;
switch (G__52932) {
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
var G__52986 = arguments.length;
switch (G__52986) {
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
var G__52989 = arguments.length;
switch (G__52989) {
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
var G__52992 = arguments.length;
switch (G__52992) {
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
var seq__52994_53143 = cljs.core.seq(new cljs.core.Keyword(null,"listeners","listeners",394544445).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"atom","atom",-397043653).cljs$core$IFn$_invoke$arity$1(conn))));
var chunk__52995_53144 = null;
var count__52998_53145 = (0);
var i__52999_53146 = (0);
while(true){
if((i__52999_53146 < count__52998_53145)){
var vec__53034_53147 = chunk__52995_53144.cljs$core$IIndexed$_nth$arity$2(null,i__52999_53146);
var __53148 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__53034_53147,(0),null);
var callback_53149 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__53034_53147,(1),null);
(callback_53149.cljs$core$IFn$_invoke$arity$1 ? callback_53149.cljs$core$IFn$_invoke$arity$1(report) : callback_53149.call(null,report));


var G__53150 = seq__52994_53143;
var G__53151 = chunk__52995_53144;
var G__53152 = count__52998_53145;
var G__53153 = (i__52999_53146 + (1));
seq__52994_53143 = G__53150;
chunk__52995_53144 = G__53151;
count__52998_53145 = G__53152;
i__52999_53146 = G__53153;
continue;
} else {
var temp__5825__auto___53154 = cljs.core.seq(seq__52994_53143);
if(temp__5825__auto___53154){
var seq__52994_53155__$1 = temp__5825__auto___53154;
if(cljs.core.chunked_seq_QMARK_(seq__52994_53155__$1)){
var c__5694__auto___53156 = cljs.core.chunk_first(seq__52994_53155__$1);
var G__53157 = cljs.core.chunk_rest(seq__52994_53155__$1);
var G__53158 = c__5694__auto___53156;
var G__53159 = cljs.core.count(c__5694__auto___53156);
var G__53160 = (0);
seq__52994_53143 = G__53157;
chunk__52995_53144 = G__53158;
count__52998_53145 = G__53159;
i__52999_53146 = G__53160;
continue;
} else {
var vec__53038_53161 = cljs.core.first(seq__52994_53155__$1);
var __53162 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__53038_53161,(0),null);
var callback_53163 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__53038_53161,(1),null);
(callback_53163.cljs$core$IFn$_invoke$arity$1 ? callback_53163.cljs$core$IFn$_invoke$arity$1(report) : callback_53163.call(null,report));


var G__53164 = cljs.core.next(seq__52994_53155__$1);
var G__53165 = null;
var G__53166 = (0);
var G__53167 = (0);
seq__52994_53143 = G__53164;
chunk__52995_53144 = G__53165;
count__52998_53145 = G__53166;
i__52999_53146 = G__53167;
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
var G__53044 = arguments.length;
switch (G__53044) {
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
var report = datascript.db.map__GT_TxReport(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"db-before","db-before",-553691536),db_before,new cljs.core.Keyword(null,"db-after","db-after",-571884666),db,new cljs.core.Keyword(null,"tx-data","tx-data",934159761),cljs.core.concat.cljs$core$IFn$_invoke$arity$2((cljs.core.truth_(db_before)?cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__53042_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__53042_SHARP_,new cljs.core.Keyword(null,"added","added",2057651688),false);
}),datascript.db._datoms(db_before,new cljs.core.Keyword(null,"eavt","eavt",-666437073),null,null,null,null)):null),datascript.db._datoms(db,new cljs.core.Keyword(null,"eavt","eavt",-666437073),null,null,null,null)),new cljs.core.Keyword(null,"tx-meta","tx-meta",1159283194),tx_meta], null));
if(cljs.core.truth_(datascript.storage.storage(db_before))){
datascript.storage.store.cljs$core$IFn$_invoke$arity$1(db);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"atom","atom",-397043653).cljs$core$IFn$_invoke$arity$1(conn),cljs.core.assoc,new cljs.core.Keyword(null,"db","db",993250759),db,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tx-tail","tx-tail",1116487556),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"db-last-stored","db-last-stored",-2068760702),db], 0));
} else {
cljs.core.reset_BANG_(conn,db);
}

var seq__53060_53172 = cljs.core.seq(new cljs.core.Keyword(null,"listeners","listeners",394544445).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"atom","atom",-397043653).cljs$core$IFn$_invoke$arity$1(conn))));
var chunk__53061_53173 = null;
var count__53062_53174 = (0);
var i__53063_53175 = (0);
while(true){
if((i__53063_53175 < count__53062_53174)){
var vec__53072_53176 = chunk__53061_53173.cljs$core$IIndexed$_nth$arity$2(null,i__53063_53175);
var __53177 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__53072_53176,(0),null);
var callback_53178 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__53072_53176,(1),null);
(callback_53178.cljs$core$IFn$_invoke$arity$1 ? callback_53178.cljs$core$IFn$_invoke$arity$1(report) : callback_53178.call(null,report));


var G__53179 = seq__53060_53172;
var G__53180 = chunk__53061_53173;
var G__53181 = count__53062_53174;
var G__53182 = (i__53063_53175 + (1));
seq__53060_53172 = G__53179;
chunk__53061_53173 = G__53180;
count__53062_53174 = G__53181;
i__53063_53175 = G__53182;
continue;
} else {
var temp__5825__auto___53183 = cljs.core.seq(seq__53060_53172);
if(temp__5825__auto___53183){
var seq__53060_53184__$1 = temp__5825__auto___53183;
if(cljs.core.chunked_seq_QMARK_(seq__53060_53184__$1)){
var c__5694__auto___53185 = cljs.core.chunk_first(seq__53060_53184__$1);
var G__53186 = cljs.core.chunk_rest(seq__53060_53184__$1);
var G__53187 = c__5694__auto___53185;
var G__53188 = cljs.core.count(c__5694__auto___53185);
var G__53189 = (0);
seq__53060_53172 = G__53186;
chunk__53061_53173 = G__53187;
count__53062_53174 = G__53188;
i__53063_53175 = G__53189;
continue;
} else {
var vec__53075_53190 = cljs.core.first(seq__53060_53184__$1);
var __53191 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__53075_53190,(0),null);
var callback_53192 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__53075_53190,(1),null);
(callback_53192.cljs$core$IFn$_invoke$arity$1 ? callback_53192.cljs$core$IFn$_invoke$arity$1(report) : callback_53192.call(null,report));


var G__53193 = cljs.core.next(seq__53060_53184__$1);
var G__53194 = null;
var G__53195 = (0);
var G__53196 = (0);
seq__53060_53172 = G__53193;
chunk__53061_53173 = G__53194;
count__53062_53174 = G__53195;
i__53063_53175 = G__53196;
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
var G__53084 = arguments.length;
switch (G__53084) {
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
