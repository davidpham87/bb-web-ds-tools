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

$CLJS.SHADOW_ENV.setLoaded("extend_clj.core.js");

goog.provide('extend_clj.core');

/**
 * @interface
 */
extend_clj.core.IAtom3 = function(){};

var extend_clj$core$IAtom3$deref_impl$dyn_50849 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (extend_clj.core.deref_impl[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (extend_clj.core.deref_impl["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IAtom3.deref-impl",this$);
}
}
});
extend_clj.core.deref_impl = (function extend_clj$core$deref_impl(this$){
if((((!((this$ == null)))) && ((!((this$.extend_clj$core$IAtom3$deref_impl$arity$1 == null)))))){
return this$.extend_clj$core$IAtom3$deref_impl$arity$1(this$);
} else {
return extend_clj$core$IAtom3$deref_impl$dyn_50849(this$);
}
});

var extend_clj$core$IAtom3$compare_and_set_impl$dyn_50850 = (function (this$,oldv,newv){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (extend_clj.core.compare_and_set_impl[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(this$,oldv,newv) : m__5520__auto__.call(null,this$,oldv,newv));
} else {
var m__5518__auto__ = (extend_clj.core.compare_and_set_impl["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(this$,oldv,newv) : m__5518__auto__.call(null,this$,oldv,newv));
} else {
throw cljs.core.missing_protocol("IAtom3.compare-and-set-impl",this$);
}
}
});
extend_clj.core.compare_and_set_impl = (function extend_clj$core$compare_and_set_impl(this$,oldv,newv){
if((((!((this$ == null)))) && ((!((this$.extend_clj$core$IAtom3$compare_and_set_impl$arity$3 == null)))))){
return this$.extend_clj$core$IAtom3$compare_and_set_impl$arity$3(this$,oldv,newv);
} else {
return extend_clj$core$IAtom3$compare_and_set_impl$dyn_50850(this$,oldv,newv);
}
});

var extend_clj$core$IAtom3$validate$dyn_50851 = (function (this$,validator,value){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (extend_clj.core.validate[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(this$,validator,value) : m__5520__auto__.call(null,this$,validator,value));
} else {
var m__5518__auto__ = (extend_clj.core.validate["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(this$,validator,value) : m__5518__auto__.call(null,this$,validator,value));
} else {
throw cljs.core.missing_protocol("IAtom3.validate",this$);
}
}
});
extend_clj.core.validate = (function extend_clj$core$validate(this$,validator,value){
if((((!((this$ == null)))) && ((!((this$.extend_clj$core$IAtom3$validate$arity$3 == null)))))){
return this$.extend_clj$core$IAtom3$validate$arity$3(this$,validator,value);
} else {
return extend_clj$core$IAtom3$validate$dyn_50851(this$,validator,value);
}
});

var extend_clj$core$IAtom3$notify_watches$dyn_50853 = (function (this$,oldv,newv){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (extend_clj.core.notify_watches[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(this$,oldv,newv) : m__5520__auto__.call(null,this$,oldv,newv));
} else {
var m__5518__auto__ = (extend_clj.core.notify_watches["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(this$,oldv,newv) : m__5518__auto__.call(null,this$,oldv,newv));
} else {
throw cljs.core.missing_protocol("IAtom3.notify-watches",this$);
}
}
});
extend_clj.core.notify_watches = (function extend_clj$core$notify_watches(this$,oldv,newv){
if((((!((this$ == null)))) && ((!((this$.extend_clj$core$IAtom3$notify_watches$arity$3 == null)))))){
return this$.extend_clj$core$IAtom3$notify_watches$arity$3(this$,oldv,newv);
} else {
return extend_clj$core$IAtom3$notify_watches$dyn_50853(this$,oldv,newv);
}
});

var extend_clj$core$IAtom3$swap_STAR_$dyn_50854 = (function (this$,f,args){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (extend_clj.core.swap_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(this$,f,args) : m__5520__auto__.call(null,this$,f,args));
} else {
var m__5518__auto__ = (extend_clj.core.swap_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(this$,f,args) : m__5518__auto__.call(null,this$,f,args));
} else {
throw cljs.core.missing_protocol("IAtom3.swap*",this$);
}
}
});
extend_clj.core.swap_STAR_ = (function extend_clj$core$swap_STAR_(this$,f,args){
if((((!((this$ == null)))) && ((!((this$.extend_clj$core$IAtom3$swap_STAR_$arity$3 == null)))))){
return this$.extend_clj$core$IAtom3$swap_STAR_$arity$3(this$,f,args);
} else {
return extend_clj$core$IAtom3$swap_STAR_$dyn_50854(this$,f,args);
}
});


//# sourceMappingURL=extend_clj.core.js.map
