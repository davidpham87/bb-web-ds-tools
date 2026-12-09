var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./clojure.string.js");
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

$CLJS.SHADOW_ENV.setLoaded("sci.impl.destructure.js");

goog.provide('sci.impl.destructure');
sci.impl.destructure.destructure_error = (function sci$impl$destructure$destructure_error(msg){
throw (new Error(msg));
});
sci.impl.destructure.req_BANG__sym = new cljs.core.Symbol("clojure.core","req!","clojure.core/req!",-1707126999,null);
sci.impl.destructure.some_vals_sym = new cljs.core.Symbol("clojure.core","some-vals","clojure.core/some-vals",-1142973829,null);
sci.impl.destructure.merge_sym = new cljs.core.Symbol("clojure.core","merge","clojure.core/merge",-1005031633,null);
sci.impl.destructure.select_keys_sym = new cljs.core.Symbol("clojure.core","select-keys","clojure.core/select-keys",1005188170,null);
sci.impl.destructure.when_let_sym = new cljs.core.Symbol("clojure.core","when-let","clojure.core/when-let",-1610626431,null);
sci.impl.destructure.new_object_form = cljs.core.list(new cljs.core.Symbol("clojure.core","js-obj","clojure.core/js-obj",638533177,null));
sci.impl.destructure.destvec_STAR_ = (function sci$impl$destructure$destvec_STAR_(pb,bvec,b,val,loc){
var gvec = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("vec__");
var gseq = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("seq__");
var gfirst = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("first__");
var has_rest = cljs.core.some(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Symbol(null,"&","&",-2144855648,null),null], null), null),b);
var ret = (function (){var ret = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(bvec,gvec,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([val], 0));
if(cljs.core.truth_(has_rest)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret,gseq,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.seq,(new cljs.core.List(null,gvec,null,(1),null)),(2),null))], 0));
} else {
return ret;
}
})();
var n = (0);
var bs = b;
var seen_rest_QMARK_ = false;
while(true){
if(cljs.core.seq(bs)){
var firstb = cljs.core.first(bs);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(firstb,new cljs.core.Symbol(null,"&","&",-2144855648,null))){
var G__45497 = (function (){var G__45316 = ret;
var G__45317 = cljs.core.second(bs);
var G__45318 = gseq;
return (pb.cljs$core$IFn$_invoke$arity$3 ? pb.cljs$core$IFn$_invoke$arity$3(G__45316,G__45317,G__45318) : pb.call(null,G__45316,G__45317,G__45318));
})();
var G__45498 = n;
var G__45499 = cljs.core.nnext(bs);
var G__45500 = true;
ret = G__45497;
n = G__45498;
bs = G__45499;
seen_rest_QMARK_ = G__45500;
continue;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(firstb,new cljs.core.Keyword(null,"as","as",1148689641))){
var G__45346 = ret;
var G__45347 = cljs.core.second(bs);
var G__45348 = gvec;
return (pb.cljs$core$IFn$_invoke$arity$3 ? pb.cljs$core$IFn$_invoke$arity$3(G__45346,G__45347,G__45348) : pb.call(null,G__45346,G__45347,G__45348));
} else {
if(cljs.core.truth_(seen_rest_QMARK_)){
return sci.impl.destructure.destructure_error("Unsupported binding form, only :as can follow & parameter");
} else {
var G__45502 = (function (){var G__45349 = (cljs.core.truth_(has_rest)?cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret,gfirst,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.first,null,(1),null)),(new cljs.core.List(null,gseq,null,(1),null))))),gseq,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.next,null,(1),null)),(new cljs.core.List(null,gseq,null,(1),null)))))], 0)):ret);
var G__45350 = firstb;
var G__45351 = (cljs.core.truth_(has_rest)?gfirst:(function (){var G__45356 = (new cljs.core.List(null,cljs.core.nth,(new cljs.core.List(null,gvec,(new cljs.core.List(null,n,(new cljs.core.List(null,null,null,(1),null)),(2),null)),(3),null)),(4),null));
if(cljs.core.truth_(loc)){
return cljs.core.with_meta(G__45356,loc);
} else {
return G__45356;
}
})());
return (pb.cljs$core$IFn$_invoke$arity$3 ? pb.cljs$core$IFn$_invoke$arity$3(G__45349,G__45350,G__45351) : pb.call(null,G__45349,G__45350,G__45351));
})();
var G__45503 = (n + (1));
var G__45504 = cljs.core.next(bs);
var G__45505 = seen_rest_QMARK_;
ret = G__45502;
n = G__45503;
bs = G__45504;
seen_rest_QMARK_ = G__45505;
continue;
}

}
}
} else {
return ret;
}
break;
}
});
sci.impl.destructure.destmap_STAR_ = (function sci$impl$destructure$destmap_STAR_(pb,bvec,b,v){
var gmap = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("map__");
var gtemp = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("temp__");
var defaults = new cljs.core.Keyword(null,"or","or",235744169).cljs$core$IFn$_invoke$arity$1(b);
var b__$1 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(b,new cljs.core.Keyword(null,"defaults","defaults",976027214));
var select = new cljs.core.Keyword(null,"select","select",1147833503).cljs$core$IFn$_invoke$arity$1(b__$1);
var all = new cljs.core.Keyword(null,"all","all",892129742).cljs$core$IFn$_invoke$arity$1(b__$1);
var excess = new cljs.core.Keyword(null,"excess","excess",1945968332).cljs$core$IFn$_invoke$arity$1(b__$1);
var missing = new cljs.core.Keyword(null,"missing","missing",362507769).cljs$core$IFn$_invoke$arity$1(b__$1);
var gnotfound = (cljs.core.truth_(missing)?cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("notfound__"):null);
var gnotfound_QMARK_ = (cljs.core.truth_(missing)?cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("notfound?__"):null);
var new_or_code = (function (){var and__5160__auto__ = defaults;
if(cljs.core.truth_(and__5160__auto__)){
var or__5162__auto__ = select;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return all;
}
} else {
return and__5160__auto__;
}
})();
var gdefaults = (cljs.core.truth_(new_or_code)?cljs.core.zipmap(cljs.core.keys(defaults),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1((function (){
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("default__");
}))):null);
var defexpr = (function (k){
if(cljs.core.truth_(gdefaults)){
return (gdefaults.cljs$core$IFn$_invoke$arity$1 ? gdefaults.cljs$core$IFn$_invoke$arity$1(k) : gdefaults.call(null,k));
} else {
return (defaults.cljs$core$IFn$_invoke$arity$1 ? defaults.cljs$core$IFn$_invoke$arity$1(k) : defaults.call(null,k));
}
});
var xf = (function (mk){
var mkns = cljs.core.namespace(mk);
var mkn = cljs.core.name(mk);
if(clojure.string.starts_with_QMARK_(mkn,"keys")){
return (function (p1__45363_SHARP_){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$2((function (){var or__5162__auto__ = cljs.core.namespace(p1__45363_SHARP_);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return mkns;
}
})(),cljs.core.name(p1__45363_SHARP_));
});
} else {
if(clojure.string.starts_with_QMARK_(mkn,"syms")){
return (function (p1__45364_SHARP_){
return (new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$2((function (){var or__5162__auto__ = cljs.core.namespace(p1__45364_SHARP_);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return mkns;
}
})(),cljs.core.name(p1__45364_SHARP_)),null,(1),null)),(2),null));
});
} else {
if(clojure.string.starts_with_QMARK_(mkn,"strs")){
return cljs.core.str;
} else {
return sci.impl.destructure.destructure_error((""+"Unsupported map directive: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(mk)));

}
}
}
});
var xfk = (function (mk){
var mkns = cljs.core.namespace(mk);
var mkn = cljs.core.name(mk);
if(cljs.core.truth_((function (){var and__5160__auto__ = clojure.string.starts_with_QMARK_(mkn,"keys");
if(and__5160__auto__){
return mkns;
} else {
return and__5160__auto__;
}
})())){
return (function (p1__45365_SHARP_){
if((p1__45365_SHARP_ instanceof cljs.core.Keyword)){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$2((function (){var or__5162__auto__ = cljs.core.namespace(p1__45365_SHARP_);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return mkns;
}
})(),cljs.core.name(p1__45365_SHARP_));
} else {
return p1__45365_SHARP_;
}
});
} else {
return cljs.core.identity;
}
});
var ret = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret,e){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret,cljs.core.val(e),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var G__45434 = cljs.core.key(e);
return (defaults.cljs$core$IFn$_invoke$arity$1 ? defaults.cljs$core$IFn$_invoke$arity$1(G__45434) : defaults.call(null,G__45434));
})()], 0));
}),bvec,gdefaults);
var ret__$1 = (function (ret__$1){
if(cljs.core.truth_(new cljs.core.Keyword(null,"as","as",1148689641).cljs$core$IFn$_invoke$arity$1(b__$1))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret__$1,new cljs.core.Keyword(null,"as","as",1148689641).cljs$core$IFn$_invoke$arity$1(b__$1),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([gmap], 0));
} else {
return ret__$1;
}
})(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,gmap),v),gmap),(new cljs.core.List(null,new cljs.core.Symbol(null,"if","if",1181717262,null),(new cljs.core.List(null,(new cljs.core.List(null,cljs.core.seq_QMARK_,(new cljs.core.List(null,gmap,null,(1),null)),(2),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","seq-to-map-for-destructuring","cljs.core/seq-to-map-for-destructuring",240595294,null),null,(1),null)),(new cljs.core.List(null,gmap,null,(1),null))))),(new cljs.core.List(null,gmap,null,(1),null)),(2),null)),(3),null)),(4),null))));
var ret__$2 = (cljs.core.truth_(missing)?cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret__$1,missing,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([null,gnotfound,sci.impl.destructure.new_object_form], 0)):ret__$1);
var bes = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(b__$1,new cljs.core.Keyword(null,"as","as",1148689641),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"or","or",235744169),new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.Keyword(null,"all","all",892129742),new cljs.core.Keyword(null,"excess","excess",1945968332),new cljs.core.Keyword(null,"missing","missing",362507769)], 0));
var localize = (function (bb){
if((((!((bb == null))))?(((((bb.cljs$lang$protocol_mask$partition1$ & (4096))) || ((cljs.core.PROTOCOL_SENTINEL === bb.cljs$core$INamed$))))?true:false):false)){
return cljs.core.with_meta(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(null,cljs.core.name(bb)),cljs.core.meta(bb));
} else {
return bb;
}
});
var push1 = (function (ret__$3,bb,bk,req_QMARK_){
var local = localize(bb);
var local_default_QMARK_ = cljs.core.contains_QMARK_(defaults,local);
var key_default_QMARK_ = cljs.core.contains_QMARK_(defaults,bk);
var bv = ((((local_default_QMARK_) || (key_default_QMARK_)))?((((local_default_QMARK_) && (key_default_QMARK_)))?sci.impl.destructure.destructure_error((""+"Multiple :or defaults for same key: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bk)+" '"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(local)+"'")):(cljs.core.truth_(req_QMARK_)?sci.impl.destructure.destructure_error((""+"Can't supply default value for required key: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bk))):(new cljs.core.List(null,new cljs.core.Symbol("cljs.core","get","cljs.core/get",-296075407,null),(new cljs.core.List(null,gmap,(new cljs.core.List(null,bk,(new cljs.core.List(null,defexpr(((local_default_QMARK_)?local:bk)),null,(1),null)),(2),null)),(3),null)),(4),null)))):(cljs.core.truth_(req_QMARK_)?(cljs.core.truth_(missing)?(new cljs.core.List(null,new cljs.core.Symbol("cljs.core","get","cljs.core/get",-296075407,null),(new cljs.core.List(null,gmap,(new cljs.core.List(null,bk,(new cljs.core.List(null,gnotfound,null,(1),null)),(2),null)),(3),null)),(4),null)):(new cljs.core.List(null,sci.impl.destructure.req_BANG__sym,(new cljs.core.List(null,gmap,(new cljs.core.List(null,bk,null,(1),null)),(2),null)),(3),null))):(new cljs.core.List(null,new cljs.core.Symbol("cljs.core","get","cljs.core/get",-296075407,null),(new cljs.core.List(null,gmap,(new cljs.core.List(null,bk,null,(1),null)),(2),null)),(3),null))));
var ident_QMARK_ = (((bb instanceof cljs.core.Keyword)) || ((bb instanceof cljs.core.Symbol)));
if(cljs.core.truth_((function (){var and__5160__auto__ = req_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
return missing;
} else {
return and__5160__auto__;
}
})())){
var ret__$4 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret__$3,gtemp,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bv,gnotfound_QMARK_,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","identical?","cljs.core/identical?",608476750,null),null,(1),null)),(new cljs.core.List(null,gtemp,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,gnotfound,null,(1),null))], 0)))),missing,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"if","if",1181717262,null),null,(1),null)),(new cljs.core.List(null,gnotfound_QMARK_,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","assoc","cljs.core/assoc",322326297,null),null,(1),null)),(new cljs.core.List(null,missing,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,bk,null,(1),null)),(new cljs.core.List(null,null,null,(1),null))], 0)))),null,(1),null)),(new cljs.core.List(null,missing,null,(1),null))], 0)))),((ident_QMARK_)?local:gtemp),cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","when-not","cljs.core/when-not",-556141047,null),null,(1),null)),(new cljs.core.List(null,gnotfound_QMARK_,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,gtemp,null,(1),null))], 0))))], 0));
if(ident_QMARK_){
return ret__$4;
} else {
return (pb.cljs$core$IFn$_invoke$arity$3 ? pb.cljs$core$IFn$_invoke$arity$3(ret__$4,bb,gtemp) : pb.call(null,ret__$4,bb,gtemp));
}
} else {
if(ident_QMARK_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret__$3,local,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bv], 0));
} else {
return (pb.cljs$core$IFn$_invoke$arity$3 ? pb.cljs$core$IFn$_invoke$arity$3(ret__$3,bb,bv) : pb.call(null,ret__$3,bb,bv));
}
}
});
var retsel = (function (){var ret__$3 = ret__$2;
var sel = cljs.core.PersistentHashSet.EMPTY;
var bes__$1 = cljs.core.seq(bes);
var b__GT_k = cljs.core.PersistentArrayMap.EMPTY;
var subs = null;
var suba = null;
var subexcess = null;
var submissing = null;
while(true){
if(cljs.core.seq(bes__$1)){
var be = cljs.core.first(bes__$1);
var bb = cljs.core.key(be);
var bk = cljs.core.val(be);
if((bb instanceof cljs.core.Keyword)){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"req!","req!",1179870523),bb)){
var bes__$2 = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core.conj,cljs.core.next(bes__$1),cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (ret__$3,sel,bes__$1,b__GT_k,subs,suba,subexcess,submissing,be,bb,bk,gmap,gtemp,defaults,b__$1,select,all,excess,missing,gnotfound,gnotfound_QMARK_,new_or_code,gdefaults,defexpr,xf,xfk,ret,ret__$1,ret__$2,bes,localize,push1){
return (function (p1__45412_SHARP_){
return cljs.core.first(cljs.core.PersistentArrayMap.createAsIfByAssoc([cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$4(cljs.core.key(p1__45412_SHARP_),cljs.core.assoc,new cljs.core.Keyword("sci.impl.destructure","impl-detail-42","sci.impl.destructure/impl-detail-42",1859999340),true),cljs.core.val(p1__45412_SHARP_)]));
});})(ret__$3,sel,bes__$1,b__GT_k,subs,suba,subexcess,submissing,be,bb,bk,gmap,gtemp,defaults,b__$1,select,all,excess,missing,gnotfound,gnotfound_QMARK_,new_or_code,gdefaults,defexpr,xf,xfk,ret,ret__$1,ret__$2,bes,localize,push1))
,bk));
var G__45530 = ret__$3;
var G__45531 = sel;
var G__45532 = bes__$2;
var G__45533 = b__GT_k;
var G__45534 = subs;
var G__45535 = suba;
var G__45536 = subexcess;
var G__45537 = submissing;
ret__$3 = G__45530;
sel = G__45531;
bes__$1 = G__45532;
b__GT_k = G__45533;
subs = G__45534;
suba = G__45535;
subexcess = G__45536;
submissing = G__45537;
continue;
} else {
var dir = bb;
var tr = xf(bb);
var trk = xfk(bb);
var req_QMARK_ = clojure.string.ends_with_QMARK_(cljs.core.name(bb),"!");
var retsel = (function (){var ret__$4 = ret__$3;
var sel__$1 = sel;
var bbs = cljs.core.seq(bk);
var preamp_QMARK_ = true;
var b__GT_k__$1 = b__GT_k;
while(true){
if(cljs.core.seq(bbs)){
var bb__$1 = cljs.core.first(bbs);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(bb__$1,new cljs.core.Symbol(null,"&","&",-2144855648,null))){
if(cljs.core.truth_(preamp_QMARK_)){
var G__45539 = ret__$4;
var G__45540 = sel__$1;
var G__45541 = cljs.core.next(bbs);
var G__45542 = false;
var G__45543 = b__GT_k__$1;
ret__$4 = G__45539;
sel__$1 = G__45540;
bbs = G__45541;
preamp_QMARK_ = G__45542;
b__GT_k__$1 = G__45543;
continue;
} else {
return sci.impl.destructure.destructure_error((""+"& can only appear once in "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(dir)));
}
} else {
var _ = ((((cljs.core.not(preamp_QMARK_)) && ((bb__$1 instanceof cljs.core.Symbol))))?sci.impl.destructure.destructure_error((""+"'"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb__$1)+"' - binding symbols can only appear before '&', use keys after")):null);
var bk__$1 = (cljs.core.truth_(preamp_QMARK_)?(tr.cljs$core$IFn$_invoke$arity$1 ? tr.cljs$core$IFn$_invoke$arity$1(bb__$1) : tr.call(null,bb__$1)):(trk.cljs$core$IFn$_invoke$arity$1 ? trk.cljs$core$IFn$_invoke$arity$1(bb__$1) : trk.call(null,bb__$1)));
var G__45546 = (cljs.core.truth_((function (){var or__5162__auto__ = preamp_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return req_QMARK_;
}
})())?push1(ret__$4,(cljs.core.truth_(preamp_QMARK_)?bb__$1:gtemp),bk__$1,req_QMARK_):ret__$4);
var G__45547 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(sel__$1,bk__$1);
var G__45548 = cljs.core.next(bbs);
var G__45549 = preamp_QMARK_;
var G__45550 = (cljs.core.truth_(preamp_QMARK_)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(b__GT_k__$1,localize(bb__$1),bk__$1):b__GT_k__$1);
ret__$4 = G__45546;
sel__$1 = G__45547;
bbs = G__45548;
preamp_QMARK_ = G__45549;
b__GT_k__$1 = G__45550;
continue;
}
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ret","ret",-468222814),ret__$4,new cljs.core.Keyword(null,"sel","sel",-1686154807),sel__$1,new cljs.core.Keyword(null,"b->k","b->k",2051426081),b__GT_k__$1], null);
}
break;
}
})();
var G__45558 = new cljs.core.Keyword(null,"ret","ret",-468222814).cljs$core$IFn$_invoke$arity$1(retsel);
var G__45559 = new cljs.core.Keyword(null,"sel","sel",-1686154807).cljs$core$IFn$_invoke$arity$1(retsel);
var G__45560 = cljs.core.next(bes__$1);
var G__45561 = new cljs.core.Keyword(null,"b->k","b->k",2051426081).cljs$core$IFn$_invoke$arity$1(retsel);
var G__45562 = subs;
var G__45563 = suba;
var G__45564 = subexcess;
var G__45565 = submissing;
ret__$3 = G__45558;
sel = G__45559;
bes__$1 = G__45560;
b__GT_k = G__45561;
subs = G__45562;
suba = G__45563;
subexcess = G__45564;
submissing = G__45565;
continue;
}
} else {
var req_QMARK_ = new cljs.core.Keyword("sci.impl.destructure","impl-detail-42","sci.impl.destructure/impl-detail-42",1859999340).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(bb));
var subsel_QMARK_ = (function (){var and__5160__auto__ = select;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.map_QMARK_(bb);
} else {
return and__5160__auto__;
}
})();
var bb__$1 = (cljs.core.truth_((function (){var or__5162__auto__ = cljs.core.not(subsel_QMARK_);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"select","select",1147833503).cljs$core$IFn$_invoke$arity$1(bb);
}
})())?bb:cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(bb,new cljs.core.Keyword(null,"select","select",1147833503),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("select__")));
var subs__$1 = (cljs.core.truth_(subsel_QMARK_)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(subs,bk,new cljs.core.Keyword(null,"select","select",1147833503).cljs$core$IFn$_invoke$arity$1(bb__$1)):subs);
var suball_QMARK_ = (function (){var and__5160__auto__ = all;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.map_QMARK_(bb__$1);
} else {
return and__5160__auto__;
}
})();
var bb__$2 = (cljs.core.truth_((function (){var or__5162__auto__ = cljs.core.not(suball_QMARK_);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"all","all",892129742).cljs$core$IFn$_invoke$arity$1(bb__$1);
}
})())?bb__$1:cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(bb__$1,new cljs.core.Keyword(null,"all","all",892129742),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("all__")));
var suba__$1 = (cljs.core.truth_(suball_QMARK_)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(suba,bk,new cljs.core.Keyword(null,"all","all",892129742).cljs$core$IFn$_invoke$arity$1(bb__$2)):suba);
var subexcess_QMARK_ = (function (){var and__5160__auto__ = excess;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.map_QMARK_(bb__$2);
} else {
return and__5160__auto__;
}
})();
var bb__$3 = (cljs.core.truth_((function (){var or__5162__auto__ = cljs.core.not(subexcess_QMARK_);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"excess","excess",1945968332).cljs$core$IFn$_invoke$arity$1(bb__$2);
}
})())?bb__$2:cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(bb__$2,new cljs.core.Keyword(null,"excess","excess",1945968332),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("excess__")));
var subexcess__$1 = (cljs.core.truth_(subexcess_QMARK_)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(subexcess,bk,new cljs.core.Keyword(null,"excess","excess",1945968332).cljs$core$IFn$_invoke$arity$1(bb__$3)):subexcess);
var submissing_QMARK_ = (function (){var and__5160__auto__ = missing;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.map_QMARK_(bb__$3);
} else {
return and__5160__auto__;
}
})();
var bb__$4 = (cljs.core.truth_((function (){var or__5162__auto__ = cljs.core.not(submissing_QMARK_);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"missing","missing",362507769).cljs$core$IFn$_invoke$arity$1(bb__$3);
}
})())?bb__$3:cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(bb__$3,new cljs.core.Keyword(null,"missing","missing",362507769),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("missing__")));
var submissing__$1 = (cljs.core.truth_(submissing_QMARK_)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(submissing,bk,new cljs.core.Keyword(null,"missing","missing",362507769).cljs$core$IFn$_invoke$arity$1(bb__$4)):submissing);
var b__GT_k__$1 = (((bb__$4 instanceof cljs.core.Symbol))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(b__GT_k,bb__$4,bk):b__GT_k);
var G__45566 = push1(ret__$3,bb__$4,bk,req_QMARK_);
var G__45568 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(sel,bk);
var G__45569 = cljs.core.next(bes__$1);
var G__45570 = b__GT_k__$1;
var G__45571 = subs__$1;
var G__45572 = suba__$1;
var G__45573 = subexcess__$1;
var G__45574 = submissing__$1;
ret__$3 = G__45566;
sel = G__45568;
bes__$1 = G__45569;
b__GT_k = G__45570;
subs = G__45571;
suba = G__45572;
subexcess = G__45573;
submissing = G__45574;
continue;
}
} else {
return new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"ret","ret",-468222814),ret__$3,new cljs.core.Keyword(null,"sel","sel",-1686154807),sel,new cljs.core.Keyword(null,"b->k","b->k",2051426081),b__GT_k,new cljs.core.Keyword(null,"subs","subs",-186681991),subs,new cljs.core.Keyword(null,"suba","suba",1055604790),suba,new cljs.core.Keyword(null,"subexcess","subexcess",1383318572),subexcess,new cljs.core.Keyword(null,"submissing","submissing",-154724094),submissing], null);
}
break;
}
})();
var ret__$3 = new cljs.core.Keyword(null,"ret","ret",-468222814).cljs$core$IFn$_invoke$arity$1(retsel);
var sel = cljs.core.vec(new cljs.core.Keyword(null,"sel","sel",-1686154807).cljs$core$IFn$_invoke$arity$1(retsel));
var b__GT_k = new cljs.core.Keyword(null,"b->k","b->k",2051426081).cljs$core$IFn$_invoke$arity$1(retsel);
var bk = (function (p1__45417_SHARP_){
if((p1__45417_SHARP_ instanceof cljs.core.Symbol)){
var bk = (b__GT_k.cljs$core$IFn$_invoke$arity$1 ? b__GT_k.cljs$core$IFn$_invoke$arity$1(p1__45417_SHARP_) : b__GT_k.call(null,p1__45417_SHARP_));
if(cljs.core.truth_((function (){var and__5160__auto__ = new_or_code;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not(bk);
} else {
return and__5160__auto__;
}
})())){
sci.impl.destructure.destructure_error((""+"symbol "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__45417_SHARP_)+" in :or does not refer to a binding"));
} else {
}

return bk;
} else {
return p1__45417_SHARP_;
}
});
var dm = (cljs.core.truth_(defaults)?cljs.core.zipmap(cljs.core.map.cljs$core$IFn$_invoke$arity$2(bk,cljs.core.keys(gdefaults)),cljs.core.vals(gdefaults)):null);
var _ = (function (){var and__5160__auto__ = new_or_code;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.select_keys(dm,sel)),cljs.core.count(defaults));
if(and__5160__auto____$1){
return sci.impl.destructure.destructure_error((""+"keys "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.disj,cljs.core.set(cljs.core.keys(dm)),sel))+" appear only in :or"));
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})();
var dm__$1 = ((cljs.core.empty_QMARK_(dm))?null:dm);
var merged = (function (subs){
return (new cljs.core.List(null,sci.impl.destructure.merge_sym,(new cljs.core.List(null,dm__$1,(new cljs.core.List(null,gmap,(new cljs.core.List(null,(new cljs.core.List(null,sci.impl.destructure.some_vals_sym,(new cljs.core.List(null,subs,null,(1),null)),(2),null)),null,(1),null)),(2),null)),(3),null)),(4),null));
});
var ret__$4 = (cljs.core.truth_(select)?(function (){var mm = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("mm__");
return cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret__$3,select,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,sci.impl.destructure.when_let_sym,(new cljs.core.List(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [mm,merged(new cljs.core.Keyword(null,"subs","subs",-186681991).cljs$core$IFn$_invoke$arity$1(retsel))], null),(new cljs.core.List(null,(new cljs.core.List(null,sci.impl.destructure.select_keys_sym,(new cljs.core.List(null,mm,(new cljs.core.List(null,sel,null,(1),null)),(2),null)),(3),null)),null,(1),null)),(2),null)),(3),null))], 0));
})():ret__$3);
var ret__$5 = (cljs.core.truth_(all)?cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret__$4,all,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([merged(new cljs.core.Keyword(null,"suba","suba",1055604790).cljs$core$IFn$_invoke$arity$1(retsel))], 0)):ret__$4);
var ret__$6 = (cljs.core.truth_(excess)?cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret__$5,excess,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,sci.impl.destructure.merge_sym,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","not-empty","cljs.core/not-empty",540057011,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","apply","cljs.core/apply",1757277831,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol("cljs.core","dissoc","cljs.core/dissoc",-432349815,null),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,gmap,null,(1),null)),(new cljs.core.List(null,sel,null,(1),null))], 0)))),null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,sci.impl.destructure.some_vals_sym,null,(1),null)),(new cljs.core.List(null,new cljs.core.Keyword(null,"subexcess","subexcess",1383318572).cljs$core$IFn$_invoke$arity$1(retsel),null,(1),null))))),null,(1),null))], 0))))], 0)):ret__$5);
var ret__$7 = (cljs.core.truth_(missing)?cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(ret__$6,missing,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,sci.impl.destructure.merge_sym,(new cljs.core.List(null,missing,(new cljs.core.List(null,(new cljs.core.List(null,sci.impl.destructure.some_vals_sym,(new cljs.core.List(null,new cljs.core.Keyword(null,"submissing","submissing",-154724094).cljs$core$IFn$_invoke$arity$1(retsel),null,(1),null)),(2),null)),null,(1),null)),(2),null)),(3),null))], 0)):ret__$6);
return ret__$7;
});
sci.impl.destructure.destructure_STAR_ = (function sci$impl$destructure$destructure_STAR_(bindings,loc){
var bents = cljs.core.partition.cljs$core$IFn$_invoke$arity$2((2),bindings);
var pb = (function sci$impl$destructure$destructure_STAR__$_pb(bvec,b,v){
if((b instanceof cljs.core.Symbol)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(bvec,(cljs.core.truth_(cljs.core.namespace(b))?cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(b)):b)),v);
} else {
if((b instanceof cljs.core.Keyword)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(bvec,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(b))),v);
} else {
if(cljs.core.vector_QMARK_(b)){
return sci.impl.destructure.destvec_STAR_(sci$impl$destructure$destructure_STAR__$_pb,bvec,b,v,loc);
} else {
if(cljs.core.map_QMARK_(b)){
return sci.impl.destructure.destmap_STAR_(sci$impl$destructure$destructure_STAR__$_pb,bvec,b,v);
} else {
return sci.impl.destructure.destructure_error((""+"Unsupported binding form: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(b)));

}
}
}
}
});
var process_entry = (function (bvec,b){
return pb(bvec,cljs.core.first(b),cljs.core.second(b));
});
if(cljs.core.every_QMARK_(cljs.core.symbol_QMARK_,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.first,bents))){
return bindings;
} else {
var temp__5823__auto__ = cljs.core.seq(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__45485_SHARP_){
return (cljs.core.first(p1__45485_SHARP_) instanceof cljs.core.Keyword);
}),bents));
if(temp__5823__auto__){
var kwbs = temp__5823__auto__;
return sci.impl.destructure.destructure_error((""+"Unsupported binding key: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ffirst(kwbs))));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(process_entry,cljs.core.PersistentVector.EMPTY,bents);
}
}
});
sci.impl.destructure.destructure = (function sci$impl$destructure$destructure(var_args){
var G__45494 = arguments.length;
switch (G__45494) {
case 1:
return sci.impl.destructure.destructure.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sci.impl.destructure.destructure.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sci.impl.destructure.destructure.cljs$core$IFn$_invoke$arity$1 = (function (b){
return sci.impl.destructure.destructure.cljs$core$IFn$_invoke$arity$2(b,null);
}));

(sci.impl.destructure.destructure.cljs$core$IFn$_invoke$arity$2 = (function (b,loc){
return sci.impl.destructure.destructure_STAR_(b,loc);
}));

(sci.impl.destructure.destructure.cljs$lang$maxFixedArity = 2);


//# sourceMappingURL=sci.impl.destructure.js.map
