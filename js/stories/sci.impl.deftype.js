var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./sci.ctx_store.js");
require("./sci.impl.types.js");
require("./sci.impl.utils.js");
require("./sci.impl.vars.js");
require("./sci.lang.js");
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

$CLJS.SHADOW_ENV.setLoaded("sci.impl.deftype.js");

goog.provide('sci.impl.deftype');
/**
 * Returns protocol-impls with each method impl moved to the first protocol in the same namespace with a method of that name.
 */
sci.impl.deftype.merge_shared_methods = (function sci$impl$deftype$merge_shared_methods(ctx,protocol_impls){
var protocol_ns = (function (protocol_name){
var p = (function (){var G__39243 = ctx;
var G__39244 = new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx);
var G__39245 = protocol_name;
var fexpr__39242 = cljs.core.deref(sci.impl.utils.eval_resolve_state);
return (fexpr__39242.cljs$core$IFn$_invoke$arity$3 ? fexpr__39242.cljs$core$IFn$_invoke$arity$3(G__39243,G__39244,G__39245) : fexpr__39242.call(null,G__39243,G__39244,G__39245));
})();
var p__$1 = ((sci.impl.utils.var_QMARK_(p))?cljs.core.deref(p):p);
if(((cljs.core.map_QMARK_(p__$1)) && (cljs.core.not(new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(p__$1))))){
return new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(p__$1);
} else {
return null;
}
});
return new cljs.core.Keyword(null,"groups","groups",-136896102).cljs$core$IFn$_invoke$arity$1(cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__39246,p__39247){
var map__39248 = p__39246;
var map__39248__$1 = cljs.core.__destructure_map(map__39248);
var groups = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39248__$1,new cljs.core.Keyword(null,"groups","groups",-136896102));
var owner = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39248__$1,new cljs.core.Keyword(null,"owner","owner",-392611939));
var vec__39249 = p__39247;
var seq__39250 = cljs.core.seq(vec__39249);
var first__39251 = cljs.core.first(seq__39250);
var seq__39250__$1 = cljs.core.next(seq__39250);
var protocol_name = first__39251;
var impls = seq__39250__$1;
var pns = protocol_ns(protocol_name);
var idx = cljs.core.count(groups);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,impl){
var k = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [pns,cljs.core.first(impl)], null);
var target = (cljs.core.truth_(pns)?cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"owner","owner",-392611939).cljs$core$IFn$_invoke$arity$1(acc),k):null);
if(cljs.core.truth_(target)){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(acc,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"groups","groups",-136896102),target], null),cljs.core.conj,impl);
} else {
var G__39263 = cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(acc,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"groups","groups",-136896102),idx], null),cljs.core.conj,impl);
if(cljs.core.truth_(pns)){
return cljs.core.assoc_in(G__39263,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"owner","owner",-392611939),k], null),idx);
} else {
return G__39263;
}
}
}),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"groups","groups",-136896102),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(groups,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [protocol_name], null)),new cljs.core.Keyword(null,"owner","owner",-392611939),owner], null),impls);
}),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"groups","groups",-136896102),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"owner","owner",-392611939),cljs.core.PersistentArrayMap.EMPTY], null),protocol_impls));
});
sci.impl.deftype.hex_hash = (function sci$impl$deftype$hex_hash(this$){
return cljs.core.hash(this$).toString((16));
});
if((typeof sci !== 'undefined') && (typeof sci.impl !== 'undefined') && (typeof sci.impl.deftype !== 'undefined') && (typeof sci.impl.deftype.to_string !== 'undefined')){
} else {
sci.impl.deftype.to_string = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__39273 = cljs.core.get_global_hierarchy;
return (fexpr__39273.cljs$core$IFn$_invoke$arity$0 ? fexpr__39273.cljs$core$IFn$_invoke$arity$0() : fexpr__39273.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("sci.impl.deftype","to-string"),sci.impl.types.type_impl,new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
}

sci.impl.deftype.to_string.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"default","default",-1987822328),(function (this$){
var t = sci.impl.types.type_impl(this$);
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(t)+"@"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.deftype.hex_hash(this$)));
}));
sci.impl.deftype.clojure_str = (function sci$impl$deftype$clojure_str(v){
var n = sci.impl.types.type_impl(v);
return (""+"#object["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)+" 0x"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.deftype.hex_hash(v))+" \""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.deftype.to_string.cljs$core$IFn$_invoke$arity$1(v))+"\"]");
});

/**
 * @interface
 */
sci.impl.deftype.SciPrintMethod = function(){};

var sci$impl$deftype$SciPrintMethod$_sci_print_method$dyn_39641 = (function (x,w){
var x__5519__auto__ = (((x == null))?null:x);
var m__5520__auto__ = (sci.impl.deftype._sci_print_method[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(x,w) : m__5520__auto__.call(null,x,w));
} else {
var m__5518__auto__ = (sci.impl.deftype._sci_print_method["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(x,w) : m__5518__auto__.call(null,x,w));
} else {
throw cljs.core.missing_protocol("SciPrintMethod.-sci-print-method",x);
}
}
});
sci.impl.deftype._sci_print_method = (function sci$impl$deftype$_sci_print_method(x,w){
if((((!((x == null)))) && ((!((x.sci$impl$deftype$SciPrintMethod$_sci_print_method$arity$2 == null)))))){
return x.sci$impl$deftype$SciPrintMethod$_sci_print_method$arity$2(x,w);
} else {
return sci$impl$deftype$SciPrintMethod$_sci_print_method$dyn_39641(x,w);
}
});


/**
* @constructor
 * @implements {cljs.core.IFn}
 * @implements {sci.impl.types.ICustomType}
 * @implements {sci.impl.types.SciTypeInstance}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {sci.impl.types.IBox}
*/
sci.impl.deftype.SciType = (function (rec_name,type,type_meta,ext_map){
this.rec_name = rec_name;
this.type = type;
this.type_meta = type_meta;
this.ext_map = ext_map;
this.cljs$lang$protocol_mask$partition0$ = 2147483649;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(sci.impl.deftype.SciType.prototype.toString = (function (){
var self__ = this;
var this$ = this;
return sci.impl.deftype.to_string.cljs$core$IFn$_invoke$arity$1(this$);
}));

(sci.impl.deftype.SciType.prototype.sci$impl$types$SciTypeInstance$ = cljs.core.PROTOCOL_SENTINEL);

(sci.impl.deftype.SciType.prototype.sci$impl$types$SciTypeInstance$_get_type$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.type;
}));

(sci.impl.deftype.SciType.prototype.sci$impl$types$SciTypeInstance$_mutate$arity$3 = (function (_,k,v){
var self__ = this;
var ___$1 = this;
(self__.ext_map = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.ext_map,k,v));

return v;
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this$,w,opts){
var self__ = this;
var this$__$1 = this;
return sci.impl.types.sci_pr_writer.cljs$core$IFn$_invoke$arity$3(this$__$1,w,opts);
}));

(sci.impl.deftype.SciType.prototype.call = (function (unused__2830__auto__){
var self__ = this;
var self__ = this;
var G__39308 = (arguments.length - (1));
switch (G__39308) {
case (0):
return self__.cljs$core$IFn$_invoke$arity$0();

break;
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
case (2):
return self__.cljs$core$IFn$_invoke$arity$2((arguments[(1)]),(arguments[(2)]));

break;
case (3):
return self__.cljs$core$IFn$_invoke$arity$3((arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case (4):
return self__.cljs$core$IFn$_invoke$arity$4((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case (5):
return self__.cljs$core$IFn$_invoke$arity$5((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
case (6):
return self__.cljs$core$IFn$_invoke$arity$6((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]));

break;
case (7):
return self__.cljs$core$IFn$_invoke$arity$7((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]));

break;
case (8):
return self__.cljs$core$IFn$_invoke$arity$8((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]));

break;
case (9):
return self__.cljs$core$IFn$_invoke$arity$9((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]));

break;
case (10):
return self__.cljs$core$IFn$_invoke$arity$10((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]));

break;
case (11):
return self__.cljs$core$IFn$_invoke$arity$11((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]));

break;
case (12):
return self__.cljs$core$IFn$_invoke$arity$12((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]));

break;
case (13):
return self__.cljs$core$IFn$_invoke$arity$13((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]));

break;
case (14):
return self__.cljs$core$IFn$_invoke$arity$14((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]));

break;
case (15):
return self__.cljs$core$IFn$_invoke$arity$15((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]));

break;
case (16):
return self__.cljs$core$IFn$_invoke$arity$16((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]),(arguments[(16)]));

break;
case (17):
return self__.cljs$core$IFn$_invoke$arity$17((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]),(arguments[(16)]),(arguments[(17)]));

break;
case (18):
return self__.cljs$core$IFn$_invoke$arity$18((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]),(arguments[(16)]),(arguments[(17)]),(arguments[(18)]));

break;
case (19):
return self__.cljs$core$IFn$_invoke$arity$19((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]),(arguments[(16)]),(arguments[(17)]),(arguments[(18)]),(arguments[(19)]));

break;
case (20):
return self__.cljs$core$IFn$_invoke$arity$20((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]),(arguments[(16)]),(arguments[(17)]),(arguments[(18)]),(arguments[(19)]),(arguments[(20)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(sci.impl.deftype.SciType.prototype.apply = (function (self__,args39291){
var self__ = this;
var self____$1 = this;
var args__2831__auto__ = cljs.core.aclone(args39291);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__2831__auto__.length > (20)))?(function (){var G__39320 = args__2831__auto__.slice((0),(20));
G__39320.push(args__2831__auto__.slice((20)));

return G__39320;
})():args__2831__auto__)));
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$0 = (function (){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$1(this$);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$1 = (function (a){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$2(this$,a);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$2 = (function (a,b){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$3(this$,a,b);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$3 = (function (a,b,c){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$4(this$,a,b,c);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$4 = (function (a,b,c,d){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$5(this$,a,b,c,d);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$5 = (function (a,b,c,d,e){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$6(this$,a,b,c,d,e);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$6 = (function (a,b,c,d,e,f){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$7(this$,a,b,c,d,e,f);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$7 = (function (a,b,c,d,e,f,g){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$8(this$,a,b,c,d,e,f,g);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$8 = (function (a,b,c,d,e,f,g,h){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$9(this$,a,b,c,d,e,f,g,h);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$9 = (function (a,b,c,d,e,f,g,h,i){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$10(this$,a,b,c,d,e,f,g,h,i);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$10 = (function (a,b,c,d,e,f,g,h,i,j){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$11(this$,a,b,c,d,e,f,g,h,i,j);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$11 = (function (a,b,c,d,e,f,g,h,i,j,k){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$12(this$,a,b,c,d,e,f,g,h,i,j,k);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$12 = (function (a,b,c,d,e,f,g,h,i,j,k,l){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$13(this$,a,b,c,d,e,f,g,h,i,j,k,l);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$13 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$14(this$,a,b,c,d,e,f,g,h,i,j,k,l,m);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$14 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$15(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$15 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$16(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$16 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$17(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$17 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$18(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$18 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$19(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$19 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$20(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$20 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$21(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s, new cljs.core.IndexedSeq([t],0,null));
}));

(sci.impl.deftype.SciType.prototype.sci$impl$types$IBox$ = cljs.core.PROTOCOL_SENTINEL);

(sci.impl.deftype.SciType.prototype.sci$impl$types$IBox$getVal$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ext_map;
}));

(sci.impl.deftype.SciType.prototype.sci$impl$types$ICustomType$ = cljs.core.PROTOCOL_SENTINEL);

(sci.impl.deftype.SciType.prototype.sci$impl$types$ICustomType$getMethods$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return null;
}));

(sci.impl.deftype.SciType.prototype.sci$impl$types$ICustomType$getInterfaces$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return null;
}));

(sci.impl.deftype.SciType.prototype.sci$impl$types$ICustomType$getProtocols$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return null;
}));

(sci.impl.deftype.SciType.prototype.sci$impl$types$ICustomType$getFields$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ext_map;
}));

(sci.impl.deftype.SciType.getBasis = (function (){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"rec-name","rec-name",407587896,null),new cljs.core.Symbol(null,"type","type",-1480165421,null),new cljs.core.Symbol(null,"type-meta","type-meta",73475445,null),cljs.core.with_meta(new cljs.core.Symbol(null,"ext-map","ext-map",-1560591553,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null))], null);
}));

(sci.impl.deftype.SciType.cljs$lang$type = true);

(sci.impl.deftype.SciType.cljs$lang$ctorStr = "sci.impl.deftype/SciType");

(sci.impl.deftype.SciType.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"sci.impl.deftype/SciType");
}));

/**
 * Positional factory function for sci.impl.deftype/SciType.
 */
sci.impl.deftype.__GT_SciType = (function sci$impl$deftype$__GT_SciType(rec_name,type,type_meta,ext_map){
return (new sci.impl.deftype.SciType(rec_name,type,type_meta,ext_map));
});

/**
 * Fresh prototype chaining to base-class's (SciType or SciRecord), so
 *   native protocol methods can be installed per sci type without affecting
 *   other sci types.
 */
sci.impl.deftype.new_js_prototype = (function sci$impl$deftype$new_js_prototype(var_args){
var G__39330 = arguments.length;
switch (G__39330) {
case 0:
return sci.impl.deftype.new_js_prototype.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return sci.impl.deftype.new_js_prototype.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sci.impl.deftype.new_js_prototype.cljs$core$IFn$_invoke$arity$0 = (function (){
return sci.impl.deftype.new_js_prototype.cljs$core$IFn$_invoke$arity$1(sci.impl.deftype.SciType);
}));

(sci.impl.deftype.new_js_prototype.cljs$core$IFn$_invoke$arity$1 = (function (base_class){
return Object.create(base_class.prototype);
}));

(sci.impl.deftype.new_js_prototype.cljs$lang$maxFixedArity = 1);

/**
 * Installs a JS accessor on the type's prototype for each field, so
 *   host-style interop on instances resolves fields like compiled CLJS:
 *   (.-field x) reads the field and, on deftypes, (set! (.-field x) v)
 *   mutates it. A field shadows inherited members like toString when it
 *   shares the name. One-time cost per type definition; instance
 *   construction and host-object interop are unaffected.
 */
sci.impl.deftype._install_field_accessors_BANG_ = (function sci$impl$deftype$_install_field_accessors_BANG_(proto,fields,record_QMARK_){
var seq__39331 = cljs.core.seq(fields);
var chunk__39332 = null;
var count__39333 = (0);
var i__39334 = (0);
while(true){
if((i__39334 < count__39333)){
var field = chunk__39332.cljs$core$IIndexed$_nth$arity$2(null,i__39334);
Object.defineProperty(proto,sci.impl.utils.munge_str((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(field))),(cljs.core.truth_(record_QMARK_)?(function (){var k = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(field);
return ({"get": ((function (seq__39331,chunk__39332,count__39333,i__39334,k,field){
return (function (){
var self = this;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(self,k);
});})(seq__39331,chunk__39332,count__39333,i__39334,k,field))
, "configurable": true});
})():({"get": ((function (seq__39331,chunk__39332,count__39333,i__39334,field){
return (function (){
var self = this;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(sci.impl.types.getVal(self),field);
});})(seq__39331,chunk__39332,count__39333,i__39334,field))
, "set": ((function (seq__39331,chunk__39332,count__39333,i__39334,field){
return (function (v){
var self = this;
return sci.impl.types._mutate(self,field,v);
});})(seq__39331,chunk__39332,count__39333,i__39334,field))
, "configurable": true})));


var G__39685 = seq__39331;
var G__39686 = chunk__39332;
var G__39687 = count__39333;
var G__39688 = (i__39334 + (1));
seq__39331 = G__39685;
chunk__39332 = G__39686;
count__39333 = G__39687;
i__39334 = G__39688;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__39331);
if(temp__5825__auto__){
var seq__39331__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__39331__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__39331__$1);
var G__39689 = cljs.core.chunk_rest(seq__39331__$1);
var G__39690 = c__5694__auto__;
var G__39691 = cljs.core.count(c__5694__auto__);
var G__39692 = (0);
seq__39331 = G__39689;
chunk__39332 = G__39690;
count__39333 = G__39691;
i__39334 = G__39692;
continue;
} else {
var field = cljs.core.first(seq__39331__$1);
Object.defineProperty(proto,sci.impl.utils.munge_str((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(field))),(cljs.core.truth_(record_QMARK_)?(function (){var k = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(field);
return ({"get": ((function (seq__39331,chunk__39332,count__39333,i__39334,k,field,seq__39331__$1,temp__5825__auto__){
return (function (){
var self = this;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(self,k);
});})(seq__39331,chunk__39332,count__39333,i__39334,k,field,seq__39331__$1,temp__5825__auto__))
, "configurable": true});
})():({"get": ((function (seq__39331,chunk__39332,count__39333,i__39334,field,seq__39331__$1,temp__5825__auto__){
return (function (){
var self = this;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(sci.impl.types.getVal(self),field);
});})(seq__39331,chunk__39332,count__39333,i__39334,field,seq__39331__$1,temp__5825__auto__))
, "set": ((function (seq__39331,chunk__39332,count__39333,i__39334,field,seq__39331__$1,temp__5825__auto__){
return (function (v){
var self = this;
return sci.impl.types._mutate(self,field,v);
});})(seq__39331,chunk__39332,count__39333,i__39334,field,seq__39331__$1,temp__5825__auto__))
, "configurable": true})));


var G__39697 = cljs.core.next(seq__39331__$1);
var G__39698 = null;
var G__39699 = (0);
var G__39700 = (0);
seq__39331 = G__39697;
chunk__39332 = G__39698;
count__39333 = G__39699;
i__39334 = G__39700;
continue;
}
} else {
return null;
}
}
break;
}
});
sci.impl.deftype.ensure_js_prototype = (function sci$impl$deftype$ensure_js_prototype(t){
var data = sci.impl.types.getVal(t);
var or__5162__auto__ = new cljs.core.Keyword("sci.impl","js-prototype","sci.impl/js-prototype",-1642231402).cljs$core$IFn$_invoke$arity$1(data);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var proto = sci.impl.deftype.new_js_prototype.cljs$core$IFn$_invoke$arity$0();
sci.impl.types.setVal(t,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(data,new cljs.core.Keyword("sci.impl","js-prototype","sci.impl/js-prototype",-1642231402),proto));

return proto;
}
});
/**
 * Adapts a sci fn to the CLJS protocol slot calling convention: the
 *   receiver comes in as JS `this` while the first positional argument may be
 *   null (`o.slot(null, k)` for ^not-native invokes).
 */
sci.impl.deftype.with_js_this = (function sci$impl$deftype$with_js_this(arity,impl){
var G__39357 = arity;
switch (G__39357) {
case (1):
return (function (_){
var self = this;
return (impl.cljs$core$IFn$_invoke$arity$1 ? impl.cljs$core$IFn$_invoke$arity$1(self) : impl.call(null,self));
});

break;
case (2):
return (function (_,a){
var self = this;
return (impl.cljs$core$IFn$_invoke$arity$2 ? impl.cljs$core$IFn$_invoke$arity$2(self,a) : impl.call(null,self,a));
});

break;
case (3):
return (function (_,a,b){
var self = this;
return (impl.cljs$core$IFn$_invoke$arity$3 ? impl.cljs$core$IFn$_invoke$arity$3(self,a,b) : impl.call(null,self,a,b));
});

break;
case (4):
return (function (_,a,b,c){
var self = this;
return (impl.cljs$core$IFn$_invoke$arity$4 ? impl.cljs$core$IFn$_invoke$arity$4(self,a,b,c) : impl.call(null,self,a,b,c));
});

break;
case (5):
return (function (_,a,b,c,d){
var self = this;
return (impl.cljs$core$IFn$_invoke$arity$5 ? impl.cljs$core$IFn$_invoke$arity$5(self,a,b,c,d) : impl.call(null,self,a,b,c,d));
});

break;
default:
return (function() { 
var G__39704__delegate = function (args){
var self = this;
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(impl,self,cljs.core.rest(args));
};
var G__39704 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__39705__i = 0, G__39705__a = new Array(arguments.length -  0);
while (G__39705__i < G__39705__a.length) {G__39705__a[G__39705__i] = arguments[G__39705__i + 0]; ++G__39705__i;}
  args = new cljs.core.IndexedSeq(G__39705__a,0,null);
} 
return G__39704__delegate.call(this,args);};
G__39704.cljs$lang$maxFixedArity = 0;
G__39704.cljs$lang$applyTo = (function (arglist__39706){
var args = cljs.core.seq(arglist__39706);
return G__39704__delegate(args);
});
G__39704.cljs$core$IFn$_invoke$arity$variadic = G__39704__delegate;
return G__39704;
})()
;

}
});
/**
 * Installs method impls for a native CLJS protocol (entry created with
 *   sci.core/copy-var on a protocol) on JS object `obj`: a per-type prototype
 *   for deftype, a single instance for reify.
 */
sci.impl.deftype._install_native_protocol_on_BANG_ = (function sci$impl$deftype$_install_native_protocol_on_BANG_(obj,proto_map,impls){
var native_methods = new cljs.core.Keyword(null,"native-methods","native-methods",-280481425).cljs$core$IFn$_invoke$arity$1(proto_map);
var fexpr__39358_39707 = new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(proto_map);
(fexpr__39358_39707.cljs$core$IFn$_invoke$arity$1 ? fexpr__39358_39707.cljs$core$IFn$_invoke$arity$1(obj) : fexpr__39358_39707.call(null,obj));

var seq__39359_39708 = cljs.core.seq(impls);
var chunk__39360_39709 = null;
var count__39361_39710 = (0);
var i__39362_39711 = (0);
while(true){
if((i__39362_39711 < count__39361_39710)){
var vec__39405_39712 = chunk__39360_39709.cljs$core$IIndexed$_nth$arity$2(null,i__39362_39711);
var msym_39713 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39405_39712,(0),null);
var map__39408_39714 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39405_39712,(1),null);
var map__39408_39715__$1 = cljs.core.__destructure_map(map__39408_39714);
var arities_39716 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39408_39715__$1,new cljs.core.Keyword(null,"arities","arities",-1781122917));
var impl_39717 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39408_39715__$1,new cljs.core.Keyword(null,"impl","impl",1677848700));
var m_39718 = (function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(native_methods,msym_39713);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
throw (new Error((""+"Method "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msym_39713)+" not found on protocol "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(proto_map)))));
}
})();
var seq__39409_39721 = cljs.core.seq(arities_39716);
var chunk__39410_39722 = null;
var count__39411_39723 = (0);
var i__39412_39724 = (0);
while(true){
if((i__39412_39724 < count__39411_39723)){
var arity_39725 = chunk__39410_39722.cljs$core$IIndexed$_nth$arity$2(null,i__39412_39724);
var setter_39726 = (function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"setters","setters",1079616252).cljs$core$IFn$_invoke$arity$1(m_39718),arity_39725);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
throw (new Error((""+"Invalid arity "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity_39725)+" for method "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msym_39713)+" of protocol "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(proto_map)))));
}
})();
var G__39417_39729 = obj;
var G__39418_39730 = sci.impl.deftype.with_js_this(arity_39725,impl_39717);
(setter_39726.cljs$core$IFn$_invoke$arity$2 ? setter_39726.cljs$core$IFn$_invoke$arity$2(G__39417_39729,G__39418_39730) : setter_39726.call(null,G__39417_39729,G__39418_39730));


var G__39731 = seq__39409_39721;
var G__39732 = chunk__39410_39722;
var G__39733 = count__39411_39723;
var G__39734 = (i__39412_39724 + (1));
seq__39409_39721 = G__39731;
chunk__39410_39722 = G__39732;
count__39411_39723 = G__39733;
i__39412_39724 = G__39734;
continue;
} else {
var temp__5825__auto___39735 = cljs.core.seq(seq__39409_39721);
if(temp__5825__auto___39735){
var seq__39409_39736__$1 = temp__5825__auto___39735;
if(cljs.core.chunked_seq_QMARK_(seq__39409_39736__$1)){
var c__5694__auto___39737 = cljs.core.chunk_first(seq__39409_39736__$1);
var G__39738 = cljs.core.chunk_rest(seq__39409_39736__$1);
var G__39739 = c__5694__auto___39737;
var G__39740 = cljs.core.count(c__5694__auto___39737);
var G__39741 = (0);
seq__39409_39721 = G__39738;
chunk__39410_39722 = G__39739;
count__39411_39723 = G__39740;
i__39412_39724 = G__39741;
continue;
} else {
var arity_39743 = cljs.core.first(seq__39409_39736__$1);
var setter_39744 = (function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"setters","setters",1079616252).cljs$core$IFn$_invoke$arity$1(m_39718),arity_39743);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
throw (new Error((""+"Invalid arity "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity_39743)+" for method "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msym_39713)+" of protocol "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(proto_map)))));
}
})();
var G__39419_39746 = obj;
var G__39420_39747 = sci.impl.deftype.with_js_this(arity_39743,impl_39717);
(setter_39744.cljs$core$IFn$_invoke$arity$2 ? setter_39744.cljs$core$IFn$_invoke$arity$2(G__39419_39746,G__39420_39747) : setter_39744.call(null,G__39419_39746,G__39420_39747));


var G__39749 = cljs.core.next(seq__39409_39736__$1);
var G__39750 = null;
var G__39751 = (0);
var G__39752 = (0);
seq__39409_39721 = G__39749;
chunk__39410_39722 = G__39750;
count__39411_39723 = G__39751;
i__39412_39724 = G__39752;
continue;
}
} else {
}
}
break;
}


var G__39753 = seq__39359_39708;
var G__39754 = chunk__39360_39709;
var G__39755 = count__39361_39710;
var G__39756 = (i__39362_39711 + (1));
seq__39359_39708 = G__39753;
chunk__39360_39709 = G__39754;
count__39361_39710 = G__39755;
i__39362_39711 = G__39756;
continue;
} else {
var temp__5825__auto___39757 = cljs.core.seq(seq__39359_39708);
if(temp__5825__auto___39757){
var seq__39359_39758__$1 = temp__5825__auto___39757;
if(cljs.core.chunked_seq_QMARK_(seq__39359_39758__$1)){
var c__5694__auto___39759 = cljs.core.chunk_first(seq__39359_39758__$1);
var G__39760 = cljs.core.chunk_rest(seq__39359_39758__$1);
var G__39761 = c__5694__auto___39759;
var G__39762 = cljs.core.count(c__5694__auto___39759);
var G__39763 = (0);
seq__39359_39708 = G__39760;
chunk__39360_39709 = G__39761;
count__39361_39710 = G__39762;
i__39362_39711 = G__39763;
continue;
} else {
var vec__39423_39765 = cljs.core.first(seq__39359_39758__$1);
var msym_39766 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39423_39765,(0),null);
var map__39426_39767 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39423_39765,(1),null);
var map__39426_39768__$1 = cljs.core.__destructure_map(map__39426_39767);
var arities_39769 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39426_39768__$1,new cljs.core.Keyword(null,"arities","arities",-1781122917));
var impl_39770 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39426_39768__$1,new cljs.core.Keyword(null,"impl","impl",1677848700));
var m_39771 = (function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(native_methods,msym_39766);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
throw (new Error((""+"Method "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msym_39766)+" not found on protocol "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(proto_map)))));
}
})();
var seq__39428_39772 = cljs.core.seq(arities_39769);
var chunk__39429_39773 = null;
var count__39430_39774 = (0);
var i__39431_39775 = (0);
while(true){
if((i__39431_39775 < count__39430_39774)){
var arity_39776 = chunk__39429_39773.cljs$core$IIndexed$_nth$arity$2(null,i__39431_39775);
var setter_39777 = (function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"setters","setters",1079616252).cljs$core$IFn$_invoke$arity$1(m_39771),arity_39776);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
throw (new Error((""+"Invalid arity "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity_39776)+" for method "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msym_39766)+" of protocol "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(proto_map)))));
}
})();
var G__39447_39778 = obj;
var G__39448_39779 = sci.impl.deftype.with_js_this(arity_39776,impl_39770);
(setter_39777.cljs$core$IFn$_invoke$arity$2 ? setter_39777.cljs$core$IFn$_invoke$arity$2(G__39447_39778,G__39448_39779) : setter_39777.call(null,G__39447_39778,G__39448_39779));


var G__39780 = seq__39428_39772;
var G__39781 = chunk__39429_39773;
var G__39782 = count__39430_39774;
var G__39783 = (i__39431_39775 + (1));
seq__39428_39772 = G__39780;
chunk__39429_39773 = G__39781;
count__39430_39774 = G__39782;
i__39431_39775 = G__39783;
continue;
} else {
var temp__5825__auto___39784__$1 = cljs.core.seq(seq__39428_39772);
if(temp__5825__auto___39784__$1){
var seq__39428_39785__$1 = temp__5825__auto___39784__$1;
if(cljs.core.chunked_seq_QMARK_(seq__39428_39785__$1)){
var c__5694__auto___39786 = cljs.core.chunk_first(seq__39428_39785__$1);
var G__39787 = cljs.core.chunk_rest(seq__39428_39785__$1);
var G__39788 = c__5694__auto___39786;
var G__39789 = cljs.core.count(c__5694__auto___39786);
var G__39790 = (0);
seq__39428_39772 = G__39787;
chunk__39429_39773 = G__39788;
count__39430_39774 = G__39789;
i__39431_39775 = G__39790;
continue;
} else {
var arity_39791 = cljs.core.first(seq__39428_39785__$1);
var setter_39792 = (function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"setters","setters",1079616252).cljs$core$IFn$_invoke$arity$1(m_39771),arity_39791);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
throw (new Error((""+"Invalid arity "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity_39791)+" for method "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msym_39766)+" of protocol "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(proto_map)))));
}
})();
var G__39449_39793 = obj;
var G__39450_39794 = sci.impl.deftype.with_js_this(arity_39791,impl_39770);
(setter_39792.cljs$core$IFn$_invoke$arity$2 ? setter_39792.cljs$core$IFn$_invoke$arity$2(G__39449_39793,G__39450_39794) : setter_39792.call(null,G__39449_39793,G__39450_39794));


var G__39795 = cljs.core.next(seq__39428_39785__$1);
var G__39796 = null;
var G__39797 = (0);
var G__39798 = (0);
seq__39428_39772 = G__39795;
chunk__39429_39773 = G__39796;
count__39430_39774 = G__39797;
i__39431_39775 = G__39798;
continue;
}
} else {
}
}
break;
}


var G__39799 = cljs.core.next(seq__39359_39758__$1);
var G__39800 = null;
var G__39801 = (0);
var G__39802 = (0);
seq__39359_39708 = G__39799;
chunk__39360_39709 = G__39800;
count__39361_39710 = G__39801;
i__39362_39711 = G__39802;
continue;
}
} else {
}
}
break;
}

return null;
});
/**
 * Installs method impls for a native CLJS protocol on the JS prototype of
 *   sci type `t`.
 */
sci.impl.deftype._install_native_protocol_BANG_ = (function sci$impl$deftype$_install_native_protocol_BANG_(t,proto_map,impls){
return sci.impl.deftype._install_native_protocol_on_BANG_(sci.impl.deftype.ensure_js_prototype(t),proto_map,impls);
});
sci.impl.deftype.__GT_type_impl = (function sci$impl$deftype$__GT_type_impl(rec_name,type,type_meta,m){
var temp__5823__auto__ = (((type instanceof sci.lang.Type))?new cljs.core.Keyword("sci.impl","js-prototype","sci.impl/js-prototype",-1642231402).cljs$core$IFn$_invoke$arity$1(type.sci$impl$types$IBox$getVal$arity$1(null)):null);
if(cljs.core.truth_(temp__5823__auto__)){
var proto = temp__5823__auto__;
var obj = Object.create(proto);
sci.impl.deftype.SciType.call(obj,rec_name,type,type_meta,m);

return obj;
} else {
return (new sci.impl.deftype.SciType(rec_name,type,type_meta,m));
}
});
sci.impl.types.sci_pr_writer.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"default","default",-1987822328),(function (this$,w,opts){
if((((!((this$ == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === this$.sci$impl$types$SciTypeInstance$))))?true:false):false)){
if((((!((this$ == null))))?(((((this$.cljs$lang$protocol_mask$partition0$ & (67108864))) || ((cljs.core.PROTOCOL_SENTINEL === this$.cljs$core$IRecord$))))?true:false):false)){
return cljs.core.write_all.cljs$core$IFn$_invoke$arity$variadic(w,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+"#"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.types.type_impl(this$))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this$)))], 0));
} else {
return cljs.core.write_all.cljs$core$IFn$_invoke$arity$variadic(w,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.deftype.clojure_str(this$)], 0));
}
} else {
return cljs.core._pr_writer(this$,w,opts);
}
}));
/**
 * Generate the common deftype boilerplate: declare, def type, defn factory, protocol-impls.
 */
sci.impl.deftype.emit_deftype = (function sci$impl$deftype$emit_deftype(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39807 = arguments.length;
var i__5898__auto___39808 = (0);
while(true){
if((i__5898__auto___39808 < len__5897__auto___39807)){
args__5903__auto__.push((arguments[i__5898__auto___39808]));

var G__39809 = (i__5898__auto___39808 + (1));
i__5898__auto___39808 = G__39809;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((5) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((5)),(0),null)):null);
return sci.impl.deftype.emit_deftype.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),argseq__5904__auto__);
});

(sci.impl.deftype.emit_deftype.cljs$core$IFn$_invoke$arity$variadic = (function (rec_type,record_name,factory_fn_sym,fields,factory_fn_body,p__39475){
var vec__39476 = p__39475;
var protocol_impls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39476,(0),null);
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"do","do",1686842252,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","declare","cljs.core/declare",1312638100,null),null,(1),null)),(new cljs.core.List(null,factory_fn_sym,null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("sci.impl.deftype","-create-type","sci.impl.deftype/-create-type",-1020101113,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword("sci.impl","type-name","sci.impl/type-name",-1528979388),(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,rec_type,null,(1),null)),(2),null)),new cljs.core.Keyword("sci.impl","constructor","sci.impl/constructor",1320345666),(new cljs.core.List(null,new cljs.core.Symbol(null,"var","var",870848730,null),(new cljs.core.List(null,factory_fn_sym,null,(1),null)),(2),null)),new cljs.core.Keyword("sci.impl","fields","sci.impl/fields",-1615298507),(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,fields,null,(1),null)),(2),null))], null),null,(1),null))))),null,(1),null)),(new cljs.core.List(null,factory_fn_body,null,(1),null)),protocol_impls,(new cljs.core.List(null,record_name,null,(1),null))], 0))));
}));

(sci.impl.deftype.emit_deftype.cljs$lang$maxFixedArity = (5));

/** @this {Function} */
(sci.impl.deftype.emit_deftype.cljs$lang$applyTo = (function (seq39464){
var G__39465 = cljs.core.first(seq39464);
var seq39464__$1 = cljs.core.next(seq39464);
var G__39467 = cljs.core.first(seq39464__$1);
var seq39464__$2 = cljs.core.next(seq39464__$1);
var G__39468 = cljs.core.first(seq39464__$2);
var seq39464__$3 = cljs.core.next(seq39464__$2);
var G__39469 = cljs.core.first(seq39464__$3);
var seq39464__$4 = cljs.core.next(seq39464__$3);
var G__39470 = cljs.core.first(seq39464__$4);
var seq39464__$5 = cljs.core.next(seq39464__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__39465,G__39467,G__39468,G__39469,G__39470,seq39464__$5);
}));

/**
 * Generate record type creation and protocol implementations (no factory fns).
 */
sci.impl.deftype.emit_record_type = (function sci$impl$deftype$emit_record_type(rec_type,record_name,constructor_fn_sym,map_factory_sym,fields,protocol_impls){
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"do","do",1686842252,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("sci.impl.records","-create-record-type","sci.impl.records/-create-record-type",558578550,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword("sci.impl","type-name","sci.impl/type-name",-1528979388),(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,rec_type,null,(1),null)),(2),null)),new cljs.core.Keyword("sci.impl","record","sci.impl/record",-1939193950),true,new cljs.core.Keyword("sci.impl","constructor","sci.impl/constructor",1320345666),(new cljs.core.List(null,new cljs.core.Symbol(null,"var","var",870848730,null),(new cljs.core.List(null,constructor_fn_sym,null,(1),null)),(2),null)),new cljs.core.Keyword("sci.impl.record","map-constructor","sci.impl.record/map-constructor",1072184780),(new cljs.core.List(null,new cljs.core.Symbol(null,"var","var",870848730,null),(new cljs.core.List(null,map_factory_sym,null,(1),null)),(2),null)),new cljs.core.Keyword("sci.impl","fields","sci.impl/fields",-1615298507),(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,fields,null,(1),null)),(2),null))], null),null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([protocol_impls,(new cljs.core.List(null,record_name,null,(1),null))], 0))));
});
/**
 * Record-specific path — protocol implementations with keyword-based field access.
 */
sci.impl.deftype.analyze_defrecord_STAR_ = (function sci$impl$deftype$analyze_defrecord_STAR_(ctx,form,rec_type,record_name,constructor_fn_sym,map_factory_sym,field_set,protocol_impls){
var transform_bodies = (function (bodies){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (impl){
var args = cljs.core.first(impl);
var body = cljs.core.rest(impl);
var destr = sci.impl.utils.maybe_destructured(args,body);
var args__$1 = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(destr);
var body__$1 = new cljs.core.Keyword(null,"body","body",-2049205669).cljs$core$IFn$_invoke$arity$1(destr);
var orig_this_sym = cljs.core.first(args__$1);
var rest_args = cljs.core.rest(args__$1);
var shadows_this_QMARK_ = cljs.core.some((function (p1__39482_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(orig_this_sym,p1__39482_SHARP_);
}),rest_args);
var this_sym = (cljs.core.truth_(shadows_this_QMARK_)?cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("this_"):orig_this_sym);
var args__$2 = (cljs.core.truth_(shadows_this_QMARK_)?cljs.core.vec(cljs.core.cons(this_sym,rest_args)):args__$1);
var bindings = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (field){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [field,(new cljs.core.List(null,cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(field),(new cljs.core.List(null,this_sym,null,(1),null)),(2),null))], null);
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core.disj,field_set,args__$2)], 0));
var bindings__$1 = (cljs.core.truth_(shadows_this_QMARK_)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(bindings,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [orig_this_sym,this_sym], null)):bindings);
var bindings__$2 = cljs.core.vec(bindings__$1);
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,args__$2,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","let","cljs.core/let",-308701135,null),null,(1),null)),(new cljs.core.List(null,bindings__$2,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([body__$1], 0)))),null,(1),null)))));
}),bodies);
});
var protocol_impls__$1 = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (p__39490){
var vec__39491 = p__39490;
var seq__39492 = cljs.core.seq(vec__39491);
var first__39493 = cljs.core.first(seq__39492);
var seq__39492__$1 = cljs.core.next(seq__39492);
var protocol_name = first__39493;
var impls = seq__39492__$1;
var impls__$1 = cljs.core.group_by(cljs.core.first,impls);
var protocol = (function (){var G__39495 = ctx;
var G__39496 = new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx);
var G__39497 = protocol_name;
var fexpr__39494 = cljs.core.deref(sci.impl.utils.eval_resolve_state);
return (fexpr__39494.cljs$core$IFn$_invoke$arity$3 ? fexpr__39494.cljs$core$IFn$_invoke$arity$3(G__39495,G__39496,G__39497) : fexpr__39494.call(null,G__39495,G__39496,G__39497));
})();
var protocol__$1 = (function (){var or__5162__auto__ = protocol;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"Object","Object",61210754,null),protocol_name)){
return new cljs.core.Keyword("sci.impl.deftype","object","sci.impl.deftype/object",-248099673);
} else {
return null;
}
}
})();
var _ = (cljs.core.truth_(protocol__$1)?null:sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$2((""+"Protocol not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_name)),form));
var protocol__$2 = ((sci.impl.utils.var_QMARK_(protocol__$1))?cljs.core.deref(protocol__$1):protocol__$1);
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(protocol__$2);
if(and__5160__auto__){
return new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(protocol__$2);
} else {
return and__5160__auto__;
}
})())){
var method_impls = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__39498){
var vec__39499 = p__39498;
var method_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39499,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39499,(1),null);
var bodies__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.rest,bodies);
var arities = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.count,cljs.core.first)),bodies__$1);
var bodies__$2 = transform_bodies(bodies__$1);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(method_name)),null,(1),null)),(2),null)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"arities","arities",-1781122917),arities,new cljs.core.Keyword(null,"impl","impl",1677848700),cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),bodies__$2)))], null)], null);
})),impls__$1);
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("sci.impl.deftype","-install-native-protocol!","sci.impl.deftype/-install-native-protocol!",1125598713,null),null,(1),null)),(new cljs.core.List(null,rec_type,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,protocol_name,null,(1),null)),(new cljs.core.List(null,method_impls,null,(1),null))], 0))))], null);
} else {
var protocol_var = new cljs.core.Keyword(null,"var","var",-769682797).cljs$core$IFn$_invoke$arity$1(protocol__$2);
var ___$1 = (cljs.core.truth_(protocol_var)?sci.impl.vars.alter_var_root.cljs$core$IFn$_invoke$arity$2(protocol_var,(function (p1__39487_SHARP_){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$4(p1__39487_SHARP_,new cljs.core.Keyword(null,"satisfies","satisfies",-311664218),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentHashSet.EMPTY),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(rec_type))),new cljs.core.Keyword(null,"implementers","implementers",697552167),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentHashSet.EMPTY),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(rec_type)));
})):null);
var protocol_ns = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(protocol__$2);
var pns = (cljs.core.truth_(protocol_ns)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.types.getName(protocol_ns))):((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("sci.impl.deftype","object","sci.impl.deftype/object",-248099673),protocol__$2))?"sci.impl.records":null));
var fq_meth_name = (function (p1__39488_SHARP_){
if(cljs.core.simple_symbol_QMARK_(p1__39488_SHARP_)){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(pns,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__39488_SHARP_)));
} else {
return p1__39488_SHARP_;
}
});
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__39506){
var vec__39507 = p__39506;
var method_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39507,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39507,(1),null);
var bodies__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.rest,bodies);
var bodies__$2 = transform_bodies(bodies__$1);
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("clojure.core","defmethod","clojure.core/defmethod",-346593352,null),null,(1),null)),(new cljs.core.List(null,fq_meth_name(method_name),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,rec_type,null,(1),null)),bodies__$2], 0))));
}),impls__$1);
}
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([protocol_impls], 0));
return sci.impl.deftype.emit_record_type(rec_type,record_name,constructor_fn_sym,map_factory_sym,cljs.core.vec(field_set),protocol_impls__$1);
});
/**
 * Analyzer handler for deftype* special form.
 * Generates the type definition and protocol implementations,
 * then analyzes the result.
 */
sci.impl.deftype.analyze_deftype_STAR_ = (function sci$impl$deftype$analyze_deftype_STAR_(ctx,p__39529,top_level_QMARK_){
var vec__39530 = p__39529;
var seq__39531 = cljs.core.seq(vec__39530);
var first__39532 = cljs.core.first(seq__39531);
var seq__39531__$1 = cljs.core.next(seq__39531);
var _ = first__39532;
var first__39532__$1 = cljs.core.first(seq__39531__$1);
var seq__39531__$2 = cljs.core.next(seq__39531__$1);
var tagged_name = first__39532__$1;
var first__39532__$2 = cljs.core.first(seq__39531__$2);
var seq__39531__$3 = cljs.core.next(seq__39531__$2);
var class_name = first__39532__$2;
var first__39532__$3 = cljs.core.first(seq__39531__$3);
var seq__39531__$4 = cljs.core.next(seq__39531__$3);
var fields = first__39532__$3;
var first__39532__$4 = cljs.core.first(seq__39531__$4);
var seq__39531__$5 = cljs.core.next(seq__39531__$4);
var _kw = first__39532__$4;
var first__39532__$5 = cljs.core.first(seq__39531__$5);
var seq__39531__$6 = cljs.core.next(seq__39531__$5);
var interfaces = first__39532__$5;
var methods$ = seq__39531__$6;
var form = vec__39530;
var record_name = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(tagged_name));
var rec_type = class_name;
var iface_meta = cljs.core.meta(interfaces);
var record_QMARK_ = new cljs.core.Keyword(null,"record","record",-779106859).cljs$core$IFn$_invoke$arity$1(iface_meta);
var factory_fn_str = (""+"->"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(record_name));
var factory_fn_sym = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(factory_fn_str);
var method_counts = new cljs.core.Keyword(null,"method-counts","method-counts",2100765591).cljs$core$IFn$_invoke$arity$1(iface_meta);
var protocol_impls = (function (){var all_methods = cljs.core.vec(methods$);
var ifaces = cljs.core.seq(interfaces);
var counts = cljs.core.seq(method_counts);
var offset = ((0) | 0);
var result = cljs.core.PersistentVector.EMPTY;
while(true){
if(ifaces){
var cnt = (cljs.core.first(counts) | 0);
var impls = cljs.core.subvec.cljs$core$IFn$_invoke$arity$3(all_methods,offset,(offset + cnt));
var G__39848 = cljs.core.next(ifaces);
var G__39849 = cljs.core.next(counts);
var G__39850 = (offset + cnt);
var G__39851 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(result,cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.first(ifaces)], null),impls));
ifaces = G__39848;
counts = G__39849;
offset = G__39850;
result = G__39851;
continue;
} else {
return result;
}
break;
}
})();
var protocol_impls__$1 = sci.impl.deftype.merge_shared_methods(ctx,protocol_impls);
var field_set = cljs.core.set(fields);
var ___$1 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"env","env",-1815813235).cljs$core$IFn$_invoke$arity$1(ctx),cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.namespace(tagged_name)),new cljs.core.Keyword(null,"types","types",590030639)], null),cljs.core.assoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([record_name,sci.lang.__GT_Type(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("sci.impl","type-name","sci.impl/type-name",-1528979388),rec_type], null))], 0));
var result = (cljs.core.truth_(record_QMARK_)?(function (){var constructor_fn_sym = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(factory_fn_str)+"__ctor__"));
var map_factory_sym = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+"map->"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(record_name)));
return sci.impl.deftype.analyze_defrecord_STAR_(ctx,form,rec_type,record_name,constructor_fn_sym,map_factory_sym,field_set,protocol_impls__$1);
})():(function (){var transform_bodies = (function (bodies){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (impl){
var args = cljs.core.first(impl);
var body = cljs.core.rest(impl);
var destr = sci.impl.utils.maybe_destructured(args,body);
var args__$1 = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(destr);
var body__$1 = new cljs.core.Keyword(null,"body","body",-2049205669).cljs$core$IFn$_invoke$arity$1(destr);
var orig_this_sym = cljs.core.first(args__$1);
var rest_args = cljs.core.rest(args__$1);
var this_sym = new cljs.core.Symbol(null,"__sci_this","__sci_this",-193704996,null);
var args__$2 = cljs.core.vec(cljs.core.cons(this_sym,rest_args));
var ext_map_binding = cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
var bindings = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ext_map_binding,(new cljs.core.List(null,new cljs.core.Symbol("sci.impl.deftype","-inner-impl","sci.impl.deftype/-inner-impl",528349233,null),(new cljs.core.List(null,this_sym,null,(1),null)),(2),null))], null);
var bindings__$1 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(bindings,cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (field){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [field,(new cljs.core.List(null,new cljs.core.Symbol(null,"get","get",-971253014,null),(new cljs.core.List(null,ext_map_binding,(new cljs.core.List(null,(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,field,null,(1),null)),(2),null)),null,(1),null)),(2),null)),(3),null))], null);
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core.disj,field_set,args__$2)], 0)));
var bindings__$2 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(bindings__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [orig_this_sym,this_sym], null));
var bindings__$3 = cljs.core.vec(bindings__$2);
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,args__$2,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","let","cljs.core/let",-308701135,null),null,(1),null)),(new cljs.core.List(null,bindings__$3,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([body__$1], 0)))),null,(1),null)))));
}),bodies);
});
var analyze_ctx = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(ctx,new cljs.core.Keyword(null,"deftype-fields","deftype-fields",-222569172),field_set,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"local->mutator","local->mutator",1004070878),cljs.core.zipmap(field_set,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (field){
return (function (this$,v){
return sci.impl.types._mutate(this$,field,v);
});
}),field_set))], 0));
var protocol_impls__$2 = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (p__39542){
var vec__39543 = p__39542;
var seq__39544 = cljs.core.seq(vec__39543);
var first__39545 = cljs.core.first(seq__39544);
var seq__39544__$1 = cljs.core.next(seq__39544);
var protocol_name = first__39545;
var impls = seq__39544__$1;
var impls__$1 = cljs.core.group_by(cljs.core.first,impls);
var protocol = (function (){var or__5162__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"Object","Object",61210754,null),protocol_name))?new cljs.core.Keyword("sci.impl.deftype","object","sci.impl.deftype/object",-248099673):null);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var G__39548 = ctx;
var G__39549 = new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx);
var G__39550 = protocol_name;
var fexpr__39547 = cljs.core.deref(sci.impl.utils.eval_resolve_state);
return (fexpr__39547.cljs$core$IFn$_invoke$arity$3 ? fexpr__39547.cljs$core$IFn$_invoke$arity$3(G__39548,G__39549,G__39550) : fexpr__39547.call(null,G__39548,G__39549,G__39550));
}
})();
var ___$2 = (cljs.core.truth_(protocol)?null:sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$2((""+"Protocol not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_name)),form));
var protocol__$1 = ((sci.impl.utils.var_QMARK_(protocol))?cljs.core.deref(protocol):protocol);
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(protocol__$1);
if(and__5160__auto__){
return new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(protocol__$1);
} else {
return and__5160__auto__;
}
})())){
var method_impls = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__39557){
var vec__39558 = p__39557;
var method_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39558,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39558,(1),null);
var bodies__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.rest,bodies);
var arities = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.count,cljs.core.first)),bodies__$1);
var bodies__$2 = transform_bodies(bodies__$1);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(method_name)),null,(1),null)),(2),null)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"arities","arities",-1781122917),arities,new cljs.core.Keyword(null,"impl","impl",1677848700),cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),bodies__$2)))], null)], null);
})),impls__$1);
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__39570 = analyze_ctx;
var G__39571 = cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("sci.impl.deftype","-install-native-protocol!","sci.impl.deftype/-install-native-protocol!",1125598713,null),null,(1),null)),(new cljs.core.List(null,rec_type,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,protocol_name,null,(1),null)),(new cljs.core.List(null,method_impls,null,(1),null))], 0))));
var fexpr__39569 = cljs.core.deref(sci.impl.utils.analyze);
return (fexpr__39569.cljs$core$IFn$_invoke$arity$2 ? fexpr__39569.cljs$core$IFn$_invoke$arity$2(G__39570,G__39571) : fexpr__39569.call(null,G__39570,G__39571));
})()], null);
} else {
var protocol_var = new cljs.core.Keyword(null,"var","var",-769682797).cljs$core$IFn$_invoke$arity$1(protocol__$1);
var ___$3 = (cljs.core.truth_(protocol_var)?sci.impl.vars.alter_var_root.cljs$core$IFn$_invoke$arity$variadic(protocol_var,cljs.core.update,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"satisfies","satisfies",-311664218),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentHashSet.EMPTY),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(rec_type))], 0)):null);
var protocol_ns = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(protocol__$1);
var pns = (cljs.core.truth_(protocol_ns)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.types.getName(protocol_ns))):((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("sci.impl.deftype","object","sci.impl.deftype/object",-248099673),protocol__$1))?"sci.impl.deftype":null));
var fq_meth_name = (function (p1__39526_SHARP_){
if(cljs.core.simple_symbol_QMARK_(p1__39526_SHARP_)){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(pns,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__39526_SHARP_)));
} else {
return p1__39526_SHARP_;
}
});
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__39576){
var vec__39577 = p__39576;
var method_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39577,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39577,(1),null);
var bodies__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.rest,bodies);
var bodies__$2 = transform_bodies(bodies__$1);
var G__39581 = analyze_ctx;
var G__39582 = cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("clojure.core","defmethod","clojure.core/defmethod",-346593352,null),null,(1),null)),(new cljs.core.List(null,fq_meth_name(method_name),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,rec_type,null,(1),null)),bodies__$2], 0))));
var fexpr__39580 = cljs.core.deref(sci.impl.utils.analyze);
return (fexpr__39580.cljs$core$IFn$_invoke$arity$2 ? fexpr__39580.cljs$core$IFn$_invoke$arity$2(G__39581,G__39582) : fexpr__39580.call(null,G__39581,G__39582));
}),impls__$1);
}
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([protocol_impls__$1], 0));
return sci.impl.deftype.emit_deftype.cljs$core$IFn$_invoke$arity$variadic(rec_type,record_name,factory_fn_sym,fields,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","defn","cljs.core/defn",-1606493717,null),null,(1),null)),(new cljs.core.List(null,cljs.core.with_meta(factory_fn_sym,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"doc","doc",1913296891),(""+"Positional factory function for class "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(rec_type)+".")], null)),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,fields,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("sci.impl.deftype","->type-impl","sci.impl.deftype/->type-impl",-2121297742,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,rec_type,null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,record_name,null,(1),null)),(new cljs.core.List(null,record_name,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","zipmap","cljs.core/zipmap",-1902130674,null),null,(1),null)),(new cljs.core.List(null,(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,fields,null,(1),null)),(2),null)),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,fields,null,(1),null))], 0)))),null,(1),null))], 0)))),null,(1),null))], 0)))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([protocol_impls__$2], 0));
})());
if(cljs.core.truth_(top_level_QMARK_)){
return sci.impl.types.__GT_EvalForm(result);
} else {
var fexpr__39593 = cljs.core.deref(sci.impl.utils.analyze);
return (fexpr__39593.cljs$core$IFn$_invoke$arity$2 ? fexpr__39593.cljs$core$IFn$_invoke$arity$2(ctx,result) : fexpr__39593.call(null,ctx,result));
}
});
/**
 * Macro expansion for deftype. Emits a (do (declare ->TypeName) (deftype* ...) (import ...))
 * so that macroexpand reveals the constructor for static-analysis tools (e.g. Clerk).
 * The declare is overwritten at analysis time by analyze-deftype*.
 */
sci.impl.deftype.deftype_macro = (function sci$impl$deftype$deftype_macro(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39886 = arguments.length;
var i__5898__auto___39887 = (0);
while(true){
if((i__5898__auto___39887 < len__5897__auto___39886)){
args__5903__auto__.push((arguments[i__5898__auto___39887]));

var G__39890 = (i__5898__auto___39887 + (1));
i__5898__auto___39887 = G__39890;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((4) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((4)),(0),null)):null);
return sci.impl.deftype.deftype_macro.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),argseq__5904__auto__);
});

(sci.impl.deftype.deftype_macro.cljs$core$IFn$_invoke$arity$variadic = (function (p__39606,_,record_name,fields,raw_protocol_impls){
var vec__39607 = p__39606;
var _fname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39607,(0),null);
var ns_name = sci.impl.utils.current_ns_name();
var tagged_name = cljs.core.symbol.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns_name)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(record_name)));
var class_name = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.munge(ns_name))+"."+cljs.core.str.cljs$core$IFn$_invoke$arity$1(record_name)));
var factory_fn_sym = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+"->"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(record_name)));
var protocol_impls = sci.impl.utils.split_when(cljs.core.symbol_QMARK_,raw_protocol_impls);
var interfaces = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.first,protocol_impls);
var method_counts = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__39594_SHARP_){
return cljs.core.count(cljs.core.rest(p1__39594_SHARP_));
}),protocol_impls);
var methods$ = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(cljs.core.rest,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([protocol_impls], 0));
return (new cljs.core.List(null,new cljs.core.Symbol(null,"do","do",1686842252,null),(new cljs.core.List(null,(new cljs.core.List(null,new cljs.core.Symbol(null,"declare","declare",654042991,null),(new cljs.core.List(null,factory_fn_sym,null,(1),null)),(2),null)),(new cljs.core.List(null,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Symbol(null,"deftype*","deftype*",962659890,null),tagged_name,class_name,fields,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"implements","implements",1804973047),cljs.core.with_meta(interfaces,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"method-counts","method-counts",2100765591),method_counts], null)),methods$], 0)),(new cljs.core.List(null,(new cljs.core.List(null,new cljs.core.Symbol(null,"import","import",241030818,null),(new cljs.core.List(null,(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns_name))),(new cljs.core.List(null,record_name,null,(1),null)),(2),null)),null,(1),null)),(2),null)),null,(1),null)),(2),null)),(3),null)),(4),null));
}));

(sci.impl.deftype.deftype_macro.cljs$lang$maxFixedArity = (4));

/** @this {Function} */
(sci.impl.deftype.deftype_macro.cljs$lang$applyTo = (function (seq39596){
var G__39600 = cljs.core.first(seq39596);
var seq39596__$1 = cljs.core.next(seq39596);
var G__39601 = cljs.core.first(seq39596__$1);
var seq39596__$2 = cljs.core.next(seq39596__$1);
var G__39602 = cljs.core.first(seq39596__$2);
var seq39596__$3 = cljs.core.next(seq39596__$2);
var G__39603 = cljs.core.first(seq39596__$3);
var seq39596__$4 = cljs.core.next(seq39596__$3);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__39600,G__39601,G__39602,G__39603,seq39596__$4);
}));


//# sourceMappingURL=sci.impl.deftype.js.map
