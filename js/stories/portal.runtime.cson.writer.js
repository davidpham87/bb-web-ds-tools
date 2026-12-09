var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./portal.runtime.cson.base64.js");
require("./portal.runtime.cson.buffer.js");
require("./portal.runtime.cson.core.js");
require("./portal.runtime.macros.js");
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

$CLJS.SHADOW_ENV.setLoaded("portal.runtime.cson.writer.js");

goog.provide('portal.runtime.cson.writer');
goog.scope(function(){
  portal.runtime.cson.writer.goog$module$goog$math$Long = goog.module.get('goog.math.Long');
});

/**
 * @interface
 */
portal.runtime.cson.writer.ToJson = function(){};

var portal$runtime$cson$writer$ToJson$to_json_STAR_$dyn_49997 = (function (value,buffer){
var x__5519__auto__ = (((value == null))?null:value);
var m__5520__auto__ = (portal.runtime.cson.writer.to_json_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(value,buffer) : m__5520__auto__.call(null,value,buffer));
} else {
var m__5518__auto__ = (portal.runtime.cson.writer.to_json_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(value,buffer) : m__5518__auto__.call(null,value,buffer));
} else {
throw cljs.core.missing_protocol("ToJson.to-json*",value);
}
}
});
portal.runtime.cson.writer.to_json_STAR_ = (function portal$runtime$cson$writer$to_json_STAR_(value,buffer){
if((((!((value == null)))) && ((!((value.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 == null)))))){
return value.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2(value,buffer);
} else {
return portal$runtime$cson$writer$ToJson$to_json_STAR_$dyn_49997(value,buffer);
}
});

portal.runtime.cson.writer.to_json = (function portal$runtime$cson$writer$to_json(buffer,value){
return portal.runtime.cson.writer.to_json_STAR_(portal.runtime.cson.core.transform(value),buffer);
});
portal.runtime.cson.writer.tag = (function portal$runtime$cson$writer$tag(buffer,tag,value){
if(cljs.core.truth_(tag)){
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.string_QMARK_)+"\n"+"tag")));
}

return portal.runtime.cson.writer.to_json(portal.runtime.cson.buffer.push_string(buffer,tag),value);
});
portal.runtime.cson.writer.box_long = (function portal$runtime$cson$writer$box_long(buffer,value){
return portal.runtime.cson.buffer.push_string(portal.runtime.cson.buffer.push_string(buffer,"long"),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)));
});
(portal.runtime.cson.writer.goog$module$goog$math$Long.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(portal.runtime.cson.writer.goog$module$goog$math$Long.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.box_long(buffer,value__$1);
}));
portal.runtime.cson.writer.push_double = (function portal$runtime$cson$writer$push_double(buffer,value){
if(cljs.core.truth_(portal.runtime.cson.core.is_finite_QMARK_(value))){
return portal.runtime.cson.buffer.push_double(buffer,value);
} else {
if(cljs.core.truth_(portal.runtime.cson.core.nan_QMARK_(value))){
return portal.runtime.cson.buffer.push_string(buffer,"nan");
} else {
if(portal.runtime.cson.core.inf_QMARK_(value)){
return portal.runtime.cson.buffer.push_string(buffer,"inf");
} else {
if(portal.runtime.cson.core._inf_QMARK_(value)){
return portal.runtime.cson.buffer.push_string(buffer,"-inf");
} else {
return null;
}
}
}
}
});
(portal.runtime.cson.writer.ToJson["number"] = true);

(portal.runtime.cson.writer.to_json_STAR_["number"] = (function (value,buffer){
return portal.runtime.cson.writer.push_double(buffer,value);
}));
(portal.runtime.cson.core.Ratio.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(portal.runtime.cson.core.Ratio.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (this$,buffer){
var this$__$1 = this;
return portal.runtime.cson.buffer.push_long(portal.runtime.cson.buffer.push_long(portal.runtime.cson.buffer.push_string(buffer,"R"),this$__$1.numerator),this$__$1.denominator);
}));
portal.runtime.cson.writer.push_string = (function portal$runtime$cson$writer$push_string(buffer,value){
return portal.runtime.cson.buffer.push_string(portal.runtime.cson.buffer.push_string(buffer,"s"),value);
});
(portal.runtime.cson.writer.ToJson["string"] = true);

(portal.runtime.cson.writer.to_json_STAR_["string"] = (function (value,buffer){
return portal.runtime.cson.writer.push_string(buffer,value);
}));
(portal.runtime.cson.writer.ToJson["boolean"] = true);

(portal.runtime.cson.writer.to_json_STAR_["boolean"] = (function (value,buffer){
return portal.runtime.cson.buffer.push_bool(buffer,value);
}));
(portal.runtime.cson.writer.ToJson["null"] = true);

(portal.runtime.cson.writer.to_json_STAR_["null"] = (function (_value,buffer){
return portal.runtime.cson.buffer.push_null(buffer);
}));
portal.runtime.cson.writer.push_meta = (function portal$runtime$cson$writer$push_meta(buffer,m){
if(cljs.core.map_QMARK_(m)){
return portal.runtime.cson.writer.to_json(portal.runtime.cson.buffer.push_string(buffer,"^"),m);
} else {
return buffer;
}
});
portal.runtime.cson.writer.tagged_meta = (function portal$runtime$cson$writer$tagged_meta(buffer,value){
return portal.runtime.cson.writer.push_meta(buffer,cljs.core.meta(value));
});
/**
 * Remove bb type tag for records which cause an infinite loop.
 */
portal.runtime.cson.writer.bb_fix = (function portal$runtime$cson$writer$bb_fix(tagged){
return tagged;
});
portal.runtime.cson.writer.push_tagged = (function portal$runtime$cson$writer$push_tagged(buffer,value){
return portal.runtime.cson.writer.to_json(portal.runtime.cson.buffer.push_string(portal.runtime.cson.writer.tagged_meta(buffer,portal.runtime.cson.writer.bb_fix(value)),new cljs.core.Keyword(null,"tag","tag",-1290361223).cljs$core$IFn$_invoke$arity$1(value)),new cljs.core.Keyword(null,"rep","rep",-1226820564).cljs$core$IFn$_invoke$arity$1(value));
});
(portal.runtime.cson.core.Tagged.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(portal.runtime.cson.core.Tagged.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (this$,buffer){
var this$__$1 = this;
return portal.runtime.cson.writer.push_tagged(buffer,this$__$1);
}));
(Uint8Array.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(Uint8Array.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.buffer.push_string(portal.runtime.cson.buffer.push_string(buffer,"bin"),portal.runtime.cson.base64.encode(value__$1));
}));
portal.runtime.cson.writer.push_bigint = (function portal$runtime$cson$writer$push_bigint(buffer,value){
return portal.runtime.cson.buffer.push_string(portal.runtime.cson.buffer.push_string(buffer,"N"),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)));
});
(portal.runtime.cson.writer.ToJson["bigint"] = true);

(portal.runtime.cson.writer.to_json_STAR_["bigint"] = (function (value,buffer){
return portal.runtime.cson.writer.push_bigint(buffer,value);
}));
portal.runtime.cson.writer.push_char = (function portal$runtime$cson$writer$push_char(buffer,value){
return portal.runtime.cson.writer.tag(buffer,"C",value.code);
});
(portal.runtime.cson.core.Character.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(portal.runtime.cson.core.Character.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (this$,buffer){
var this$__$1 = this;
return portal.runtime.cson.writer.push_char(buffer,this$__$1);
}));
portal.runtime.cson.writer.push_inst = (function portal$runtime$cson$writer$push_inst(buffer,value){
return portal.runtime.cson.buffer.push_long(portal.runtime.cson.buffer.push_string(buffer,"inst"),cljs.core.inst_ms(value));
});
(Date.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(Date.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.push_inst(buffer,value__$1);
}));
portal.runtime.cson.writer.push_uuid = (function portal$runtime$cson$writer$push_uuid(buffer,value){
return portal.runtime.cson.buffer.push_string(portal.runtime.cson.buffer.push_string(buffer,"uuid"),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)));
});
(cljs.core.UUID.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.UUID.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.push_uuid(buffer,value__$1);
}));
(URL.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(URL.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.buffer.push_string(portal.runtime.cson.buffer.push_string(buffer,"url"),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(value__$1)));
}));
portal.runtime.cson.writer.push_keyword = (function portal$runtime$cson$writer$push_keyword(buffer,value){
var temp__5823__auto__ = cljs.core.namespace(value);
if(cljs.core.truth_(temp__5823__auto__)){
var ns = temp__5823__auto__;
return portal.runtime.cson.buffer.push_string(portal.runtime.cson.buffer.push_string(portal.runtime.cson.buffer.push_string(buffer,";"),ns),cljs.core.name(value));
} else {
return portal.runtime.cson.buffer.push_string(portal.runtime.cson.buffer.push_string(buffer,":"),cljs.core.name(value));
}
});
(cljs.core.Keyword.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.Keyword.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.push_keyword(buffer,value__$1);
}));
portal.runtime.cson.writer.push_symbol = (function portal$runtime$cson$writer$push_symbol(buffer,value){
var temp__5823__auto__ = cljs.core.namespace(value);
if(cljs.core.truth_(temp__5823__auto__)){
var ns = temp__5823__auto__;
return portal.runtime.cson.buffer.push_string(portal.runtime.cson.buffer.push_string(portal.runtime.cson.buffer.push_string(portal.runtime.cson.writer.tagged_meta(buffer,value),"%"),ns),cljs.core.name(value));
} else {
return portal.runtime.cson.buffer.push_string(portal.runtime.cson.buffer.push_string(portal.runtime.cson.writer.tagged_meta(buffer,value),"$"),cljs.core.name(value));
}
});
(cljs.core.Symbol.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.Symbol.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.push_symbol(buffer,value__$1);
}));
portal.runtime.cson.writer.tagged_coll = (function portal$runtime$cson$writer$tagged_coll(var_args){
var G__49944 = arguments.length;
switch (G__49944) {
case 3:
return portal.runtime.cson.writer.tagged_coll.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return portal.runtime.cson.writer.tagged_coll.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(portal.runtime.cson.writer.tagged_coll.cljs$core$IFn$_invoke$arity$3 = (function (buffer,tag,value){
return portal.runtime.cson.writer.tagged_coll.cljs$core$IFn$_invoke$arity$4(buffer,tag,cljs.core.meta(value),value);
}));

(portal.runtime.cson.writer.tagged_coll.cljs$core$IFn$_invoke$arity$4 = (function (buffer,tag,meta_map,value){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(portal.runtime.cson.writer.to_json,portal.runtime.cson.buffer.push_long(portal.runtime.cson.buffer.push_string(portal.runtime.cson.writer.push_meta(buffer,meta_map),tag),cljs.core.count(value)),value);
}));

(portal.runtime.cson.writer.tagged_coll.cljs$lang$maxFixedArity = 4);

portal.runtime.cson.writer.coll_types = new cljs.core.PersistentVector(null, 18, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.Cons,cljs.core.EmptyList,cljs.core.LazySeq,cljs.core.IndexedSeq,cljs.core.KeySeq,cljs.core.ValSeq,cljs.core.Repeat,cljs.core.Range,cljs.core.List,cljs.core.ChunkedCons,cljs.core.ChunkedSeq,cljs.core.RSeq,cljs.core.PersistentQueue,cljs.core.PersistentQueueSeq,cljs.core.PersistentArrayMapSeq,cljs.core.PersistentTreeMapSeq,cljs.core.NodeSeq,cljs.core.ArrayNodeSeq], null);
var seq__49954_50036 = cljs.core.seq(portal.runtime.cson.writer.coll_types);
var chunk__49955_50037 = null;
var count__49956_50038 = (0);
var i__49957_50039 = (0);
while(true){
if((i__49957_50039 < count__49956_50038)){
var coll_type_50040 = chunk__49955_50037.cljs$core$IIndexed$_nth$arity$2(null,i__49957_50039);
(coll_type_50040.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(coll_type_50040.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = ((function (seq__49954_50036,chunk__49955_50037,count__49956_50038,i__49957_50039,coll_type_50040){
return (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.tagged_coll.cljs$core$IFn$_invoke$arity$3(buffer,"(",value__$1);
});})(seq__49954_50036,chunk__49955_50037,count__49956_50038,i__49957_50039,coll_type_50040))
);


var G__50041 = seq__49954_50036;
var G__50042 = chunk__49955_50037;
var G__50043 = count__49956_50038;
var G__50044 = (i__49957_50039 + (1));
seq__49954_50036 = G__50041;
chunk__49955_50037 = G__50042;
count__49956_50038 = G__50043;
i__49957_50039 = G__50044;
continue;
} else {
var temp__5825__auto___50045 = cljs.core.seq(seq__49954_50036);
if(temp__5825__auto___50045){
var seq__49954_50046__$1 = temp__5825__auto___50045;
if(cljs.core.chunked_seq_QMARK_(seq__49954_50046__$1)){
var c__5694__auto___50047 = cljs.core.chunk_first(seq__49954_50046__$1);
var G__50048 = cljs.core.chunk_rest(seq__49954_50046__$1);
var G__50049 = c__5694__auto___50047;
var G__50050 = cljs.core.count(c__5694__auto___50047);
var G__50051 = (0);
seq__49954_50036 = G__50048;
chunk__49955_50037 = G__50049;
count__49956_50038 = G__50050;
i__49957_50039 = G__50051;
continue;
} else {
var coll_type_50052 = cljs.core.first(seq__49954_50046__$1);
(coll_type_50052.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(coll_type_50052.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = ((function (seq__49954_50036,chunk__49955_50037,count__49956_50038,i__49957_50039,coll_type_50052,seq__49954_50046__$1,temp__5825__auto___50045){
return (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.tagged_coll.cljs$core$IFn$_invoke$arity$3(buffer,"(",value__$1);
});})(seq__49954_50036,chunk__49955_50037,count__49956_50038,i__49957_50039,coll_type_50052,seq__49954_50046__$1,temp__5825__auto___50045))
);


var G__50053 = cljs.core.next(seq__49954_50046__$1);
var G__50054 = null;
var G__50055 = (0);
var G__50056 = (0);
seq__49954_50036 = G__50053;
chunk__49955_50037 = G__50054;
count__49956_50038 = G__50055;
i__49957_50039 = G__50056;
continue;
}
} else {
}
}
break;
}
(cljs.core.IntegerRange.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.IntegerRange.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.tagged_coll.cljs$core$IFn$_invoke$arity$3(buffer,"(",value__$1);
}));
portal.runtime.cson.writer.vector_types = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.PersistentVector,cljs.core.Subvec,cljs.core.MapEntry], null);
var seq__49962_50059 = cljs.core.seq(portal.runtime.cson.writer.vector_types);
var chunk__49963_50060 = null;
var count__49964_50061 = (0);
var i__49965_50062 = (0);
while(true){
if((i__49965_50062 < count__49964_50061)){
var vector_type_50063 = chunk__49963_50060.cljs$core$IIndexed$_nth$arity$2(null,i__49965_50062);
(vector_type_50063.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(vector_type_50063.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = ((function (seq__49962_50059,chunk__49963_50060,count__49964_50061,i__49965_50062,vector_type_50063){
return (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.tagged_coll.cljs$core$IFn$_invoke$arity$3(buffer,"[",value__$1);
});})(seq__49962_50059,chunk__49963_50060,count__49964_50061,i__49965_50062,vector_type_50063))
);


var G__50068 = seq__49962_50059;
var G__50069 = chunk__49963_50060;
var G__50070 = count__49964_50061;
var G__50071 = (i__49965_50062 + (1));
seq__49962_50059 = G__50068;
chunk__49963_50060 = G__50069;
count__49964_50061 = G__50070;
i__49965_50062 = G__50071;
continue;
} else {
var temp__5825__auto___50072 = cljs.core.seq(seq__49962_50059);
if(temp__5825__auto___50072){
var seq__49962_50073__$1 = temp__5825__auto___50072;
if(cljs.core.chunked_seq_QMARK_(seq__49962_50073__$1)){
var c__5694__auto___50074 = cljs.core.chunk_first(seq__49962_50073__$1);
var G__50075 = cljs.core.chunk_rest(seq__49962_50073__$1);
var G__50076 = c__5694__auto___50074;
var G__50077 = cljs.core.count(c__5694__auto___50074);
var G__50078 = (0);
seq__49962_50059 = G__50075;
chunk__49963_50060 = G__50076;
count__49964_50061 = G__50077;
i__49965_50062 = G__50078;
continue;
} else {
var vector_type_50079 = cljs.core.first(seq__49962_50073__$1);
(vector_type_50079.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(vector_type_50079.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = ((function (seq__49962_50059,chunk__49963_50060,count__49964_50061,i__49965_50062,vector_type_50079,seq__49962_50073__$1,temp__5825__auto___50072){
return (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.tagged_coll.cljs$core$IFn$_invoke$arity$3(buffer,"[",value__$1);
});})(seq__49962_50059,chunk__49963_50060,count__49964_50061,i__49965_50062,vector_type_50079,seq__49962_50073__$1,temp__5825__auto___50072))
);


var G__50082 = cljs.core.next(seq__49962_50073__$1);
var G__50083 = null;
var G__50084 = (0);
var G__50085 = (0);
seq__49962_50059 = G__50082;
chunk__49963_50060 = G__50083;
count__49964_50061 = G__50084;
i__49965_50062 = G__50085;
continue;
}
} else {
}
}
break;
}
(cljs.core.PersistentHashSet.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentHashSet.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.tagged_coll.cljs$core$IFn$_invoke$arity$3(buffer,"#",value__$1);
}));
(cljs.core.PersistentTreeSet.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentTreeSet.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.tagged_coll.cljs$core$IFn$_invoke$arity$3(buffer,"sset",value__$1);
}));
portal.runtime.cson.writer.tagged_map = (function portal$runtime$cson$writer$tagged_map(var_args){
var G__49967 = arguments.length;
switch (G__49967) {
case 2:
return portal.runtime.cson.writer.tagged_map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return portal.runtime.cson.writer.tagged_map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return portal.runtime.cson.writer.tagged_map.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(portal.runtime.cson.writer.tagged_map.cljs$core$IFn$_invoke$arity$2 = (function (buffer,value){
return portal.runtime.cson.writer.tagged_map.cljs$core$IFn$_invoke$arity$3(buffer,"{",value);
}));

(portal.runtime.cson.writer.tagged_map.cljs$core$IFn$_invoke$arity$3 = (function (buffer,tag,value){
return portal.runtime.cson.writer.tagged_map.cljs$core$IFn$_invoke$arity$4(buffer,tag,cljs.core.meta(value),value);
}));

(portal.runtime.cson.writer.tagged_map.cljs$core$IFn$_invoke$arity$4 = (function (buffer,tag,meta_map,value){
return cljs.core.reduce_kv((function (buffer__$1,k,v){
return portal.runtime.cson.writer.to_json(portal.runtime.cson.writer.to_json(buffer__$1,k),v);
}),portal.runtime.cson.buffer.push_long(portal.runtime.cson.buffer.push_string(portal.runtime.cson.writer.push_meta(buffer,meta_map),tag),cljs.core.count(value)),value);
}));

(portal.runtime.cson.writer.tagged_map.cljs$lang$maxFixedArity = 4);

(cljs.core.PersistentHashMap.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentHashMap.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.tagged_map.cljs$core$IFn$_invoke$arity$2(buffer,value__$1);
}));
(cljs.core.PersistentTreeMap.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentTreeMap.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.tagged_map.cljs$core$IFn$_invoke$arity$3(buffer,"smap",value__$1);
}));
(cljs.core.PersistentArrayMap.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentArrayMap.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.tagged_map.cljs$core$IFn$_invoke$arity$2(buffer,value__$1);
}));
(cljs.core.IRecord.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.IRecord.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.tagged_map.cljs$core$IFn$_invoke$arity$2(buffer,value__$1);
}));
portal.runtime.cson.writer.push_tagged_literal = (function portal$runtime$cson$writer$push_tagged_literal(buffer,p__49974){
var map__49975 = p__49974;
var map__49975__$1 = cljs.core.__destructure_map(map__49975);
var tag = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49975__$1,new cljs.core.Keyword(null,"tag","tag",-1290361223));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49975__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
return portal.runtime.cson.writer.to_json(portal.runtime.cson.buffer.push_string(portal.runtime.cson.buffer.push_string(buffer,"tag"),(function (){var temp__5823__auto__ = cljs.core.namespace(tag);
if(cljs.core.truth_(temp__5823__auto__)){
var ns = temp__5823__auto__;
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)+"/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(tag)));
} else {
return cljs.core.name(tag);
}
})()),form);
});
(cljs.core.TaggedLiteral.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.TaggedLiteral.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.push_tagged_literal(buffer,value__$1);
}));
(portal.runtime.cson.writer.ToJson["_"] = true);

(portal.runtime.cson.writer.to_json_STAR_["_"] = (function (value,buffer){
var temp__5823__auto__ = new cljs.core.Keyword(null,"default-handler","default-handler",-1028159207).cljs$core$IFn$_invoke$arity$1(portal.runtime.cson.core._STAR_options_STAR_);
if(cljs.core.truth_(temp__5823__auto__)){
var handler = temp__5823__auto__;
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(buffer,value) : handler.call(null,buffer,value));
} else {
return portal.runtime.cson.writer.to_json_STAR_(cljs.core.with_meta(portal.runtime.cson.core.tagged_value("remote",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([value], 0))),cljs.core.meta(value)),buffer);
}
}));
portal.runtime.cson.writer.write = (function portal$runtime$cson$writer$write(var_args){
var G__49988 = arguments.length;
switch (G__49988) {
case 1:
return portal.runtime.cson.writer.write.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return portal.runtime.cson.writer.write.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(portal.runtime.cson.writer.write.cljs$core$IFn$_invoke$arity$1 = (function (value){
return portal.runtime.cson.writer.write.cljs$core$IFn$_invoke$arity$2(value,null);
}));

(portal.runtime.cson.writer.write.cljs$core$IFn$_invoke$arity$2 = (function (value,options){
var _STAR_options_STAR__orig_val__49991 = portal.runtime.cson.core._STAR_options_STAR_;
var _STAR_options_STAR__temp_val__49992 = options;
(portal.runtime.cson.core._STAR_options_STAR_ = _STAR_options_STAR__temp_val__49992);

try{return portal.runtime.cson.buffer.with_buffer(portal.runtime.cson.writer.to_json,value);
}finally {(portal.runtime.cson.core._STAR_options_STAR_ = _STAR_options_STAR__orig_val__49991);
}}));

(portal.runtime.cson.writer.write.cljs$lang$maxFixedArity = 2);


//# sourceMappingURL=portal.runtime.cson.writer.js.map
