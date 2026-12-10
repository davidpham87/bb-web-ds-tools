import "./cljs_env.js";
import "./cljs.core.js";
import "./portal.runtime.cson.base64.js";
import "./portal.runtime.cson.buffer.js";
import "./portal.runtime.cson.core.js";
import "./portal.runtime.macros.js";
import "./goog.math.long.js";
goog.provide('portal.runtime.cson.writer');
goog.scope(function(){
  portal.runtime.cson.writer.goog$module$goog$math$Long = goog.module.get('goog.math.Long');
});

/**
 * @interface
 */
portal.runtime.cson.writer.ToJson = function(){};

var portal$runtime$cson$writer$ToJson$to_json_STAR_$dyn_30152 = (function (value,buffer){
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
return portal$runtime$cson$writer$ToJson$to_json_STAR_$dyn_30152(value,buffer);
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
var G__30052 = arguments.length;
switch (G__30052) {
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
var seq__30078_30154 = cljs.core.seq(portal.runtime.cson.writer.coll_types);
var chunk__30079_30155 = null;
var count__30080_30156 = (0);
var i__30081_30157 = (0);
while(true){
if((i__30081_30157 < count__30080_30156)){
var coll_type_30158 = chunk__30079_30155.cljs$core$IIndexed$_nth$arity$2(null,i__30081_30157);
(coll_type_30158.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(coll_type_30158.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = ((function (seq__30078_30154,chunk__30079_30155,count__30080_30156,i__30081_30157,coll_type_30158){
return (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.tagged_coll.cljs$core$IFn$_invoke$arity$3(buffer,"(",value__$1);
});})(seq__30078_30154,chunk__30079_30155,count__30080_30156,i__30081_30157,coll_type_30158))
);


var G__30159 = seq__30078_30154;
var G__30160 = chunk__30079_30155;
var G__30161 = count__30080_30156;
var G__30162 = (i__30081_30157 + (1));
seq__30078_30154 = G__30159;
chunk__30079_30155 = G__30160;
count__30080_30156 = G__30161;
i__30081_30157 = G__30162;
continue;
} else {
var temp__5825__auto___30163 = cljs.core.seq(seq__30078_30154);
if(temp__5825__auto___30163){
var seq__30078_30164__$1 = temp__5825__auto___30163;
if(cljs.core.chunked_seq_QMARK_(seq__30078_30164__$1)){
var c__5694__auto___30165 = cljs.core.chunk_first(seq__30078_30164__$1);
var G__30166 = cljs.core.chunk_rest(seq__30078_30164__$1);
var G__30167 = c__5694__auto___30165;
var G__30168 = cljs.core.count(c__5694__auto___30165);
var G__30169 = (0);
seq__30078_30154 = G__30166;
chunk__30079_30155 = G__30167;
count__30080_30156 = G__30168;
i__30081_30157 = G__30169;
continue;
} else {
var coll_type_30170 = cljs.core.first(seq__30078_30164__$1);
(coll_type_30170.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(coll_type_30170.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = ((function (seq__30078_30154,chunk__30079_30155,count__30080_30156,i__30081_30157,coll_type_30170,seq__30078_30164__$1,temp__5825__auto___30163){
return (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.tagged_coll.cljs$core$IFn$_invoke$arity$3(buffer,"(",value__$1);
});})(seq__30078_30154,chunk__30079_30155,count__30080_30156,i__30081_30157,coll_type_30170,seq__30078_30164__$1,temp__5825__auto___30163))
);


var G__30171 = cljs.core.next(seq__30078_30164__$1);
var G__30172 = null;
var G__30173 = (0);
var G__30174 = (0);
seq__30078_30154 = G__30171;
chunk__30079_30155 = G__30172;
count__30080_30156 = G__30173;
i__30081_30157 = G__30174;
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
var seq__30106_30175 = cljs.core.seq(portal.runtime.cson.writer.vector_types);
var chunk__30107_30176 = null;
var count__30108_30177 = (0);
var i__30109_30178 = (0);
while(true){
if((i__30109_30178 < count__30108_30177)){
var vector_type_30179 = chunk__30107_30176.cljs$core$IIndexed$_nth$arity$2(null,i__30109_30178);
(vector_type_30179.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(vector_type_30179.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = ((function (seq__30106_30175,chunk__30107_30176,count__30108_30177,i__30109_30178,vector_type_30179){
return (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.tagged_coll.cljs$core$IFn$_invoke$arity$3(buffer,"[",value__$1);
});})(seq__30106_30175,chunk__30107_30176,count__30108_30177,i__30109_30178,vector_type_30179))
);


var G__30180 = seq__30106_30175;
var G__30181 = chunk__30107_30176;
var G__30182 = count__30108_30177;
var G__30183 = (i__30109_30178 + (1));
seq__30106_30175 = G__30180;
chunk__30107_30176 = G__30181;
count__30108_30177 = G__30182;
i__30109_30178 = G__30183;
continue;
} else {
var temp__5825__auto___30184 = cljs.core.seq(seq__30106_30175);
if(temp__5825__auto___30184){
var seq__30106_30185__$1 = temp__5825__auto___30184;
if(cljs.core.chunked_seq_QMARK_(seq__30106_30185__$1)){
var c__5694__auto___30186 = cljs.core.chunk_first(seq__30106_30185__$1);
var G__30187 = cljs.core.chunk_rest(seq__30106_30185__$1);
var G__30188 = c__5694__auto___30186;
var G__30189 = cljs.core.count(c__5694__auto___30186);
var G__30190 = (0);
seq__30106_30175 = G__30187;
chunk__30107_30176 = G__30188;
count__30108_30177 = G__30189;
i__30109_30178 = G__30190;
continue;
} else {
var vector_type_30191 = cljs.core.first(seq__30106_30185__$1);
(vector_type_30191.prototype.portal$runtime$cson$writer$ToJson$ = cljs.core.PROTOCOL_SENTINEL);

(vector_type_30191.prototype.portal$runtime$cson$writer$ToJson$to_json_STAR_$arity$2 = ((function (seq__30106_30175,chunk__30107_30176,count__30108_30177,i__30109_30178,vector_type_30191,seq__30106_30185__$1,temp__5825__auto___30184){
return (function (value,buffer){
var value__$1 = this;
return portal.runtime.cson.writer.tagged_coll.cljs$core$IFn$_invoke$arity$3(buffer,"[",value__$1);
});})(seq__30106_30175,chunk__30107_30176,count__30108_30177,i__30109_30178,vector_type_30191,seq__30106_30185__$1,temp__5825__auto___30184))
);


var G__30192 = cljs.core.next(seq__30106_30185__$1);
var G__30193 = null;
var G__30194 = (0);
var G__30195 = (0);
seq__30106_30175 = G__30192;
chunk__30107_30176 = G__30193;
count__30108_30177 = G__30194;
i__30109_30178 = G__30195;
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
var G__30145 = arguments.length;
switch (G__30145) {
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
portal.runtime.cson.writer.push_tagged_literal = (function portal$runtime$cson$writer$push_tagged_literal(buffer,p__30146){
var map__30147 = p__30146;
var map__30147__$1 = cljs.core.__destructure_map(map__30147);
var tag = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30147__$1,new cljs.core.Keyword(null,"tag","tag",-1290361223));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30147__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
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
var G__30149 = arguments.length;
switch (G__30149) {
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
var _STAR_options_STAR__orig_val__30150 = portal.runtime.cson.core._STAR_options_STAR_;
var _STAR_options_STAR__temp_val__30151 = options;
(portal.runtime.cson.core._STAR_options_STAR_ = _STAR_options_STAR__temp_val__30151);

try{return portal.runtime.cson.buffer.with_buffer(portal.runtime.cson.writer.to_json,value);
}finally {(portal.runtime.cson.core._STAR_options_STAR_ = _STAR_options_STAR__orig_val__30150);
}}));

(portal.runtime.cson.writer.write.cljs$lang$maxFixedArity = 2);


//# sourceMappingURL=portal.runtime.cson.writer.js.map
