var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./cljs.core.async.impl.protocols.js");
require("./cljs.core.async.impl.channels.js");
require("./cljs.core.async.impl.buffers.js");
require("./cljs.core.async.impl.timers.js");
require("./cljs.core.async.impl.dispatch.js");
require("./cljs.core.async.impl.ioc_helpers.js");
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

$CLJS.SHADOW_ENV.setLoaded("cljs.core.async.js");

goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async58186 = (function (f,blockable,meta58187){
this.f = f;
this.blockable = blockable;
this.meta58187 = meta58187;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async58186.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_58188,meta58187__$1){
var self__ = this;
var _58188__$1 = this;
return (new cljs.core.async.t_cljs$core$async58186(self__.f,self__.blockable,meta58187__$1));
}));

(cljs.core.async.t_cljs$core$async58186.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_58188){
var self__ = this;
var _58188__$1 = this;
return self__.meta58187;
}));

(cljs.core.async.t_cljs$core$async58186.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58186.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async58186.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async58186.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async58186.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta58187","meta58187",-919207039,null)], null);
}));

(cljs.core.async.t_cljs$core$async58186.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async58186.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async58186");

(cljs.core.async.t_cljs$core$async58186.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async58186");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async58186.
 */
cljs.core.async.__GT_t_cljs$core$async58186 = (function cljs$core$async$__GT_t_cljs$core$async58186(f,blockable,meta58187){
return (new cljs.core.async.t_cljs$core$async58186(f,blockable,meta58187));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__58185 = arguments.length;
switch (G__58185) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async58186(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__58191 = arguments.length;
switch (G__58191) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error((""+"Assert failed: "+"buffer must be supplied when transducer is"+"\n"+"buf-or-n")));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed, then return the value (or nil) forever. See chan for the
 *   semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__58193 = arguments.length;
switch (G__58193) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__58195 = arguments.length;
switch (G__58195) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_59617 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_59617) : fn1.call(null,val_59617));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_59617) : fn1.call(null,val_59617));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__58197 = arguments.length;
switch (G__58197) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5823__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5823__auto__)){
var ret = temp__5823__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5823__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5823__auto__)){
var retb = temp__5823__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5762__auto___59622 = n;
var x_59623 = (0);
while(true){
if((x_59623 < n__5762__auto___59622)){
(a[x_59623] = x_59623);

var G__59624 = (x_59623 + (1));
x_59623 = G__59624;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async58198 = (function (flag,meta58199){
this.flag = flag;
this.meta58199 = meta58199;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async58198.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_58200,meta58199__$1){
var self__ = this;
var _58200__$1 = this;
return (new cljs.core.async.t_cljs$core$async58198(self__.flag,meta58199__$1));
}));

(cljs.core.async.t_cljs$core$async58198.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_58200){
var self__ = this;
var _58200__$1 = this;
return self__.meta58199;
}));

(cljs.core.async.t_cljs$core$async58198.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58198.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async58198.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async58198.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async58198.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta58199","meta58199",-1906789163,null)], null);
}));

(cljs.core.async.t_cljs$core$async58198.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async58198.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async58198");

(cljs.core.async.t_cljs$core$async58198.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async58198");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async58198.
 */
cljs.core.async.__GT_t_cljs$core$async58198 = (function cljs$core$async$__GT_t_cljs$core$async58198(flag,meta58199){
return (new cljs.core.async.t_cljs$core$async58198(flag,meta58199));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async58198(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async58201 = (function (flag,cb,meta58202){
this.flag = flag;
this.cb = cb;
this.meta58202 = meta58202;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async58201.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_58203,meta58202__$1){
var self__ = this;
var _58203__$1 = this;
return (new cljs.core.async.t_cljs$core$async58201(self__.flag,self__.cb,meta58202__$1));
}));

(cljs.core.async.t_cljs$core$async58201.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_58203){
var self__ = this;
var _58203__$1 = this;
return self__.meta58202;
}));

(cljs.core.async.t_cljs$core$async58201.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58201.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async58201.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async58201.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async58201.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta58202","meta58202",-15473899,null)], null);
}));

(cljs.core.async.t_cljs$core$async58201.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async58201.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async58201");

(cljs.core.async.t_cljs$core$async58201.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async58201");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async58201.
 */
cljs.core.async.__GT_t_cljs$core$async58201 = (function cljs$core$async$__GT_t_cljs$core$async58201(flag,cb,meta58202){
return (new cljs.core.async.t_cljs$core$async58201(flag,cb,meta58202));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async58201(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error((""+"Assert failed: "+"alts must have at least one channel operation"+"\n"+"(pos? (count ports))")));
}

var flag = cljs.core.async.alt_flag();
var ports__$1 = cljs.core.vec(ports);
var n = cljs.core.count(ports__$1);
var _ = (function (){var i = (0);
while(true){
if((i < n)){
var port_59626 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,i);
if(cljs.core.vector_QMARK_(port_59626)){
if((!(((port_59626.cljs$core$IFn$_invoke$arity$1 ? port_59626.cljs$core$IFn$_invoke$arity$1((1)) : port_59626.call(null,(1))) == null)))){
} else {
throw (new Error((""+"Assert failed: "+"can't put nil on channel"+"\n"+"(some? (port 1))")));
}
} else {
}

var G__59628 = (i + (1));
i = G__59628;
continue;
} else {
return null;
}
break;
}
})();
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null,(0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null,(1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__58204_SHARP_){
var G__58206 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__58204_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__58206) : fret.call(null,G__58206));
});})(i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__58205_SHARP_){
var G__58207 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__58205_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__58207) : fret.call(null,G__58207));
});})(i,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5162__auto__ = wport;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return port;
}
})()], null));
} else {
var G__59633 = (i + (1));
i = G__59633;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5162__auto__ = ret;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5825__auto__ = (function (){var and__5160__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null);
if(cljs.core.truth_(and__5160__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null);
} else {
return and__5160__auto__;
}
})();
if(cljs.core.truth_(temp__5825__auto__)){
var got = temp__5825__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___59634 = arguments.length;
var i__5898__auto___59635 = (0);
while(true){
if((i__5898__auto___59635 < len__5897__auto___59634)){
args__5903__auto__.push((arguments[i__5898__auto___59635]));

var G__59636 = (i__5898__auto___59635 + (1));
i__5898__auto___59635 = G__59636;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__58210){
var map__58211 = p__58210;
var map__58211__$1 = cljs.core.__destructure_map(map__58211);
var opts = map__58211__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq58208){
var G__58209 = cljs.core.first(seq58208);
var seq58208__$1 = cljs.core.next(seq58208);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__58209,seq58208__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__58213 = arguments.length;
switch (G__58213) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__58127__auto___59638 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_58237){
var state_val_58238 = (state_58237[(1)]);
if((state_val_58238 === (7))){
var inst_58233 = (state_58237[(2)]);
var state_58237__$1 = state_58237;
var statearr_58239_59639 = state_58237__$1;
(statearr_58239_59639[(2)] = inst_58233);

(statearr_58239_59639[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58238 === (1))){
var state_58237__$1 = state_58237;
var statearr_58240_59640 = state_58237__$1;
(statearr_58240_59640[(2)] = null);

(statearr_58240_59640[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58238 === (4))){
var inst_58216 = (state_58237[(7)]);
var inst_58216__$1 = (state_58237[(2)]);
var inst_58217 = (inst_58216__$1 == null);
var state_58237__$1 = (function (){var statearr_58241 = state_58237;
(statearr_58241[(7)] = inst_58216__$1);

return statearr_58241;
})();
if(cljs.core.truth_(inst_58217)){
var statearr_58242_59641 = state_58237__$1;
(statearr_58242_59641[(1)] = (5));

} else {
var statearr_58243_59642 = state_58237__$1;
(statearr_58243_59642[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58238 === (13))){
var state_58237__$1 = state_58237;
var statearr_58244_59643 = state_58237__$1;
(statearr_58244_59643[(2)] = null);

(statearr_58244_59643[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58238 === (6))){
var inst_58216 = (state_58237[(7)]);
var state_58237__$1 = state_58237;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58237__$1,(11),to,inst_58216);
} else {
if((state_val_58238 === (3))){
var inst_58235 = (state_58237[(2)]);
var state_58237__$1 = state_58237;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58237__$1,inst_58235);
} else {
if((state_val_58238 === (12))){
var state_58237__$1 = state_58237;
var statearr_58245_59644 = state_58237__$1;
(statearr_58245_59644[(2)] = null);

(statearr_58245_59644[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58238 === (2))){
var state_58237__$1 = state_58237;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58237__$1,(4),from);
} else {
if((state_val_58238 === (11))){
var inst_58226 = (state_58237[(2)]);
var state_58237__$1 = state_58237;
if(cljs.core.truth_(inst_58226)){
var statearr_58246_59645 = state_58237__$1;
(statearr_58246_59645[(1)] = (12));

} else {
var statearr_58247_59646 = state_58237__$1;
(statearr_58247_59646[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58238 === (9))){
var state_58237__$1 = state_58237;
var statearr_58248_59647 = state_58237__$1;
(statearr_58248_59647[(2)] = null);

(statearr_58248_59647[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58238 === (5))){
var state_58237__$1 = state_58237;
if(cljs.core.truth_(close_QMARK_)){
var statearr_58249_59648 = state_58237__$1;
(statearr_58249_59648[(1)] = (8));

} else {
var statearr_58250_59649 = state_58237__$1;
(statearr_58250_59649[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58238 === (14))){
var inst_58231 = (state_58237[(2)]);
var state_58237__$1 = state_58237;
var statearr_58251_59650 = state_58237__$1;
(statearr_58251_59650[(2)] = inst_58231);

(statearr_58251_59650[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58238 === (10))){
var inst_58223 = (state_58237[(2)]);
var state_58237__$1 = state_58237;
var statearr_58252_59651 = state_58237__$1;
(statearr_58252_59651[(2)] = inst_58223);

(statearr_58252_59651[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58238 === (8))){
var inst_58220 = cljs.core.async.close_BANG_(to);
var state_58237__$1 = state_58237;
var statearr_58253_59652 = state_58237__$1;
(statearr_58253_59652[(2)] = inst_58220);

(statearr_58253_59652[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__58057__auto__ = null;
var cljs$core$async$state_machine__58057__auto____0 = (function (){
var statearr_58254 = [null,null,null,null,null,null,null,null];
(statearr_58254[(0)] = cljs$core$async$state_machine__58057__auto__);

(statearr_58254[(1)] = (1));

return statearr_58254;
});
var cljs$core$async$state_machine__58057__auto____1 = (function (state_58237){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_58237);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e58255){var ex__58060__auto__ = e58255;
var statearr_58256_59653 = state_58237;
(statearr_58256_59653[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_58237[(4)]))){
var statearr_58257_59654 = state_58237;
(statearr_58257_59654[(1)] = cljs.core.first((state_58237[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59655 = state_58237;
state_58237 = G__59655;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$state_machine__58057__auto__ = function(state_58237){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58057__auto____1.call(this,state_58237);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58057__auto____0;
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58057__auto____1;
return cljs$core$async$state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_58258 = f__58128__auto__();
(statearr_58258[(6)] = c__58127__auto___59638);

return statearr_58258;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__58259){
var vec__58260 = p__58259;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__58260,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__58260,(1),null);
var job = vec__58260;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__58127__auto___59656 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_58267){
var state_val_58268 = (state_58267[(1)]);
if((state_val_58268 === (1))){
var state_58267__$1 = state_58267;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58267__$1,(2),res,v);
} else {
if((state_val_58268 === (2))){
var inst_58264 = (state_58267[(2)]);
var inst_58265 = cljs.core.async.close_BANG_(res);
var state_58267__$1 = (function (){var statearr_58269 = state_58267;
(statearr_58269[(7)] = inst_58264);

return statearr_58269;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_58267__$1,inst_58265);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____0 = (function (){
var statearr_58270 = [null,null,null,null,null,null,null,null];
(statearr_58270[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__);

(statearr_58270[(1)] = (1));

return statearr_58270;
});
var cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____1 = (function (state_58267){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_58267);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e58271){var ex__58060__auto__ = e58271;
var statearr_58272_59657 = state_58267;
(statearr_58272_59657[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_58267[(4)]))){
var statearr_58273_59658 = state_58267;
(statearr_58273_59658[(1)] = cljs.core.first((state_58267[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59659 = state_58267;
state_58267 = G__59659;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__ = function(state_58267){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____1.call(this,state_58267);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_58274 = f__58128__auto__();
(statearr_58274[(6)] = c__58127__auto___59656);

return statearr_58274;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__58275){
var vec__58276 = p__58275;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__58276,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__58276,(1),null);
var job = vec__58276;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null,v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5762__auto___59660 = n;
var __59661 = (0);
while(true){
if((__59661 < n__5762__auto___59660)){
var G__58279_59662 = type;
var G__58279_59663__$1 = (((G__58279_59662 instanceof cljs.core.Keyword))?G__58279_59662.fqn:null);
switch (G__58279_59663__$1) {
case "compute":
var c__58127__auto___59665 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__59661,c__58127__auto___59665,G__58279_59662,G__58279_59663__$1,n__5762__auto___59660,jobs,results,process__$1,async){
return (function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = ((function (__59661,c__58127__auto___59665,G__58279_59662,G__58279_59663__$1,n__5762__auto___59660,jobs,results,process__$1,async){
return (function (state_58292){
var state_val_58293 = (state_58292[(1)]);
if((state_val_58293 === (1))){
var state_58292__$1 = state_58292;
var statearr_58294_59666 = state_58292__$1;
(statearr_58294_59666[(2)] = null);

(statearr_58294_59666[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58293 === (2))){
var state_58292__$1 = state_58292;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58292__$1,(4),jobs);
} else {
if((state_val_58293 === (3))){
var inst_58290 = (state_58292[(2)]);
var state_58292__$1 = state_58292;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58292__$1,inst_58290);
} else {
if((state_val_58293 === (4))){
var inst_58282 = (state_58292[(2)]);
var inst_58283 = process__$1(inst_58282);
var state_58292__$1 = state_58292;
if(cljs.core.truth_(inst_58283)){
var statearr_58295_59667 = state_58292__$1;
(statearr_58295_59667[(1)] = (5));

} else {
var statearr_58296_59668 = state_58292__$1;
(statearr_58296_59668[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58293 === (5))){
var state_58292__$1 = state_58292;
var statearr_58297_59669 = state_58292__$1;
(statearr_58297_59669[(2)] = null);

(statearr_58297_59669[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58293 === (6))){
var state_58292__$1 = state_58292;
var statearr_58298_59670 = state_58292__$1;
(statearr_58298_59670[(2)] = null);

(statearr_58298_59670[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58293 === (7))){
var inst_58288 = (state_58292[(2)]);
var state_58292__$1 = state_58292;
var statearr_58299_59671 = state_58292__$1;
(statearr_58299_59671[(2)] = inst_58288);

(statearr_58299_59671[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__59661,c__58127__auto___59665,G__58279_59662,G__58279_59663__$1,n__5762__auto___59660,jobs,results,process__$1,async))
;
return ((function (__59661,switch__58056__auto__,c__58127__auto___59665,G__58279_59662,G__58279_59663__$1,n__5762__auto___59660,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____0 = (function (){
var statearr_58300 = [null,null,null,null,null,null,null];
(statearr_58300[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__);

(statearr_58300[(1)] = (1));

return statearr_58300;
});
var cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____1 = (function (state_58292){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_58292);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e58301){var ex__58060__auto__ = e58301;
var statearr_58302_59672 = state_58292;
(statearr_58302_59672[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_58292[(4)]))){
var statearr_58303_59673 = state_58292;
(statearr_58303_59673[(1)] = cljs.core.first((state_58292[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59674 = state_58292;
state_58292 = G__59674;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__ = function(state_58292){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____1.call(this,state_58292);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__;
})()
;})(__59661,switch__58056__auto__,c__58127__auto___59665,G__58279_59662,G__58279_59663__$1,n__5762__auto___59660,jobs,results,process__$1,async))
})();
var state__58129__auto__ = (function (){var statearr_58304 = f__58128__auto__();
(statearr_58304[(6)] = c__58127__auto___59665);

return statearr_58304;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
});})(__59661,c__58127__auto___59665,G__58279_59662,G__58279_59663__$1,n__5762__auto___59660,jobs,results,process__$1,async))
);


break;
case "async":
var c__58127__auto___59675 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__59661,c__58127__auto___59675,G__58279_59662,G__58279_59663__$1,n__5762__auto___59660,jobs,results,process__$1,async){
return (function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = ((function (__59661,c__58127__auto___59675,G__58279_59662,G__58279_59663__$1,n__5762__auto___59660,jobs,results,process__$1,async){
return (function (state_58317){
var state_val_58318 = (state_58317[(1)]);
if((state_val_58318 === (1))){
var state_58317__$1 = state_58317;
var statearr_58319_59676 = state_58317__$1;
(statearr_58319_59676[(2)] = null);

(statearr_58319_59676[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58318 === (2))){
var state_58317__$1 = state_58317;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58317__$1,(4),jobs);
} else {
if((state_val_58318 === (3))){
var inst_58315 = (state_58317[(2)]);
var state_58317__$1 = state_58317;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58317__$1,inst_58315);
} else {
if((state_val_58318 === (4))){
var inst_58307 = (state_58317[(2)]);
var inst_58308 = async(inst_58307);
var state_58317__$1 = state_58317;
if(cljs.core.truth_(inst_58308)){
var statearr_58320_59677 = state_58317__$1;
(statearr_58320_59677[(1)] = (5));

} else {
var statearr_58321_59678 = state_58317__$1;
(statearr_58321_59678[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58318 === (5))){
var state_58317__$1 = state_58317;
var statearr_58322_59679 = state_58317__$1;
(statearr_58322_59679[(2)] = null);

(statearr_58322_59679[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58318 === (6))){
var state_58317__$1 = state_58317;
var statearr_58323_59680 = state_58317__$1;
(statearr_58323_59680[(2)] = null);

(statearr_58323_59680[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58318 === (7))){
var inst_58313 = (state_58317[(2)]);
var state_58317__$1 = state_58317;
var statearr_58324_59681 = state_58317__$1;
(statearr_58324_59681[(2)] = inst_58313);

(statearr_58324_59681[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__59661,c__58127__auto___59675,G__58279_59662,G__58279_59663__$1,n__5762__auto___59660,jobs,results,process__$1,async))
;
return ((function (__59661,switch__58056__auto__,c__58127__auto___59675,G__58279_59662,G__58279_59663__$1,n__5762__auto___59660,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____0 = (function (){
var statearr_58325 = [null,null,null,null,null,null,null];
(statearr_58325[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__);

(statearr_58325[(1)] = (1));

return statearr_58325;
});
var cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____1 = (function (state_58317){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_58317);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e58326){var ex__58060__auto__ = e58326;
var statearr_58327_59682 = state_58317;
(statearr_58327_59682[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_58317[(4)]))){
var statearr_58328_59683 = state_58317;
(statearr_58328_59683[(1)] = cljs.core.first((state_58317[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59684 = state_58317;
state_58317 = G__59684;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__ = function(state_58317){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____1.call(this,state_58317);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__;
})()
;})(__59661,switch__58056__auto__,c__58127__auto___59675,G__58279_59662,G__58279_59663__$1,n__5762__auto___59660,jobs,results,process__$1,async))
})();
var state__58129__auto__ = (function (){var statearr_58329 = f__58128__auto__();
(statearr_58329[(6)] = c__58127__auto___59675);

return statearr_58329;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
});})(__59661,c__58127__auto___59675,G__58279_59662,G__58279_59663__$1,n__5762__auto___59660,jobs,results,process__$1,async))
);


break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__58279_59663__$1))));

}

var G__59685 = (__59661 + (1));
__59661 = G__59685;
continue;
} else {
}
break;
}

var c__58127__auto___59686 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_58351){
var state_val_58352 = (state_58351[(1)]);
if((state_val_58352 === (7))){
var inst_58347 = (state_58351[(2)]);
var state_58351__$1 = state_58351;
var statearr_58353_59687 = state_58351__$1;
(statearr_58353_59687[(2)] = inst_58347);

(statearr_58353_59687[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58352 === (1))){
var state_58351__$1 = state_58351;
var statearr_58354_59688 = state_58351__$1;
(statearr_58354_59688[(2)] = null);

(statearr_58354_59688[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58352 === (4))){
var inst_58332 = (state_58351[(7)]);
var inst_58332__$1 = (state_58351[(2)]);
var inst_58333 = (inst_58332__$1 == null);
var state_58351__$1 = (function (){var statearr_58355 = state_58351;
(statearr_58355[(7)] = inst_58332__$1);

return statearr_58355;
})();
if(cljs.core.truth_(inst_58333)){
var statearr_58356_59689 = state_58351__$1;
(statearr_58356_59689[(1)] = (5));

} else {
var statearr_58357_59690 = state_58351__$1;
(statearr_58357_59690[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58352 === (6))){
var inst_58332 = (state_58351[(7)]);
var inst_58337 = (state_58351[(8)]);
var inst_58337__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_58338 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_58339 = [inst_58332,inst_58337__$1];
var inst_58340 = (new cljs.core.PersistentVector(null,2,(5),inst_58338,inst_58339,null));
var state_58351__$1 = (function (){var statearr_58358 = state_58351;
(statearr_58358[(8)] = inst_58337__$1);

return statearr_58358;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58351__$1,(8),jobs,inst_58340);
} else {
if((state_val_58352 === (3))){
var inst_58349 = (state_58351[(2)]);
var state_58351__$1 = state_58351;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58351__$1,inst_58349);
} else {
if((state_val_58352 === (2))){
var state_58351__$1 = state_58351;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58351__$1,(4),from);
} else {
if((state_val_58352 === (9))){
var inst_58344 = (state_58351[(2)]);
var state_58351__$1 = (function (){var statearr_58359 = state_58351;
(statearr_58359[(9)] = inst_58344);

return statearr_58359;
})();
var statearr_58360_59691 = state_58351__$1;
(statearr_58360_59691[(2)] = null);

(statearr_58360_59691[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58352 === (5))){
var inst_58335 = cljs.core.async.close_BANG_(jobs);
var state_58351__$1 = state_58351;
var statearr_58361_59692 = state_58351__$1;
(statearr_58361_59692[(2)] = inst_58335);

(statearr_58361_59692[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58352 === (8))){
var inst_58337 = (state_58351[(8)]);
var inst_58342 = (state_58351[(2)]);
var state_58351__$1 = (function (){var statearr_58362 = state_58351;
(statearr_58362[(10)] = inst_58342);

return statearr_58362;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58351__$1,(9),results,inst_58337);
} else {
return null;
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____0 = (function (){
var statearr_58363 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_58363[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__);

(statearr_58363[(1)] = (1));

return statearr_58363;
});
var cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____1 = (function (state_58351){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_58351);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e58364){var ex__58060__auto__ = e58364;
var statearr_58365_59695 = state_58351;
(statearr_58365_59695[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_58351[(4)]))){
var statearr_58366_59698 = state_58351;
(statearr_58366_59698[(1)] = cljs.core.first((state_58351[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59699 = state_58351;
state_58351 = G__59699;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__ = function(state_58351){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____1.call(this,state_58351);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_58367 = f__58128__auto__();
(statearr_58367[(6)] = c__58127__auto___59686);

return statearr_58367;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));


var c__58127__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_58405){
var state_val_58406 = (state_58405[(1)]);
if((state_val_58406 === (7))){
var inst_58401 = (state_58405[(2)]);
var state_58405__$1 = state_58405;
var statearr_58407_59705 = state_58405__$1;
(statearr_58407_59705[(2)] = inst_58401);

(statearr_58407_59705[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58406 === (20))){
var state_58405__$1 = state_58405;
var statearr_58408_59706 = state_58405__$1;
(statearr_58408_59706[(2)] = null);

(statearr_58408_59706[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58406 === (1))){
var state_58405__$1 = state_58405;
var statearr_58409_59707 = state_58405__$1;
(statearr_58409_59707[(2)] = null);

(statearr_58409_59707[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58406 === (4))){
var inst_58370 = (state_58405[(7)]);
var inst_58370__$1 = (state_58405[(2)]);
var inst_58371 = (inst_58370__$1 == null);
var state_58405__$1 = (function (){var statearr_58410 = state_58405;
(statearr_58410[(7)] = inst_58370__$1);

return statearr_58410;
})();
if(cljs.core.truth_(inst_58371)){
var statearr_58411_59709 = state_58405__$1;
(statearr_58411_59709[(1)] = (5));

} else {
var statearr_58412_59710 = state_58405__$1;
(statearr_58412_59710[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58406 === (15))){
var inst_58383 = (state_58405[(8)]);
var state_58405__$1 = state_58405;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58405__$1,(18),to,inst_58383);
} else {
if((state_val_58406 === (21))){
var inst_58396 = (state_58405[(2)]);
var state_58405__$1 = state_58405;
var statearr_58413_59711 = state_58405__$1;
(statearr_58413_59711[(2)] = inst_58396);

(statearr_58413_59711[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58406 === (13))){
var inst_58398 = (state_58405[(2)]);
var state_58405__$1 = (function (){var statearr_58414 = state_58405;
(statearr_58414[(9)] = inst_58398);

return statearr_58414;
})();
var statearr_58415_59712 = state_58405__$1;
(statearr_58415_59712[(2)] = null);

(statearr_58415_59712[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58406 === (6))){
var inst_58370 = (state_58405[(7)]);
var state_58405__$1 = state_58405;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58405__$1,(11),inst_58370);
} else {
if((state_val_58406 === (17))){
var inst_58391 = (state_58405[(2)]);
var state_58405__$1 = state_58405;
if(cljs.core.truth_(inst_58391)){
var statearr_58416_59713 = state_58405__$1;
(statearr_58416_59713[(1)] = (19));

} else {
var statearr_58417_59714 = state_58405__$1;
(statearr_58417_59714[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58406 === (3))){
var inst_58403 = (state_58405[(2)]);
var state_58405__$1 = state_58405;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58405__$1,inst_58403);
} else {
if((state_val_58406 === (12))){
var inst_58380 = (state_58405[(10)]);
var state_58405__$1 = state_58405;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58405__$1,(14),inst_58380);
} else {
if((state_val_58406 === (2))){
var state_58405__$1 = state_58405;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58405__$1,(4),results);
} else {
if((state_val_58406 === (19))){
var state_58405__$1 = state_58405;
var statearr_58418_59715 = state_58405__$1;
(statearr_58418_59715[(2)] = null);

(statearr_58418_59715[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58406 === (11))){
var inst_58380 = (state_58405[(2)]);
var state_58405__$1 = (function (){var statearr_58419 = state_58405;
(statearr_58419[(10)] = inst_58380);

return statearr_58419;
})();
var statearr_58420_59716 = state_58405__$1;
(statearr_58420_59716[(2)] = null);

(statearr_58420_59716[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58406 === (9))){
var state_58405__$1 = state_58405;
var statearr_58421_59717 = state_58405__$1;
(statearr_58421_59717[(2)] = null);

(statearr_58421_59717[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58406 === (5))){
var state_58405__$1 = state_58405;
if(cljs.core.truth_(close_QMARK_)){
var statearr_58422_59718 = state_58405__$1;
(statearr_58422_59718[(1)] = (8));

} else {
var statearr_58423_59719 = state_58405__$1;
(statearr_58423_59719[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58406 === (14))){
var inst_58383 = (state_58405[(8)]);
var inst_58385 = (state_58405[(11)]);
var inst_58383__$1 = (state_58405[(2)]);
var inst_58384 = (inst_58383__$1 == null);
var inst_58385__$1 = cljs.core.not(inst_58384);
var state_58405__$1 = (function (){var statearr_58424 = state_58405;
(statearr_58424[(8)] = inst_58383__$1);

(statearr_58424[(11)] = inst_58385__$1);

return statearr_58424;
})();
if(inst_58385__$1){
var statearr_58425_59720 = state_58405__$1;
(statearr_58425_59720[(1)] = (15));

} else {
var statearr_58426_59721 = state_58405__$1;
(statearr_58426_59721[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58406 === (16))){
var inst_58385 = (state_58405[(11)]);
var state_58405__$1 = state_58405;
var statearr_58427_59722 = state_58405__$1;
(statearr_58427_59722[(2)] = inst_58385);

(statearr_58427_59722[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58406 === (10))){
var inst_58377 = (state_58405[(2)]);
var state_58405__$1 = state_58405;
var statearr_58428_59723 = state_58405__$1;
(statearr_58428_59723[(2)] = inst_58377);

(statearr_58428_59723[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58406 === (18))){
var inst_58388 = (state_58405[(2)]);
var state_58405__$1 = state_58405;
var statearr_58429_59724 = state_58405__$1;
(statearr_58429_59724[(2)] = inst_58388);

(statearr_58429_59724[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58406 === (8))){
var inst_58374 = cljs.core.async.close_BANG_(to);
var state_58405__$1 = state_58405;
var statearr_58430_59725 = state_58405__$1;
(statearr_58430_59725[(2)] = inst_58374);

(statearr_58430_59725[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____0 = (function (){
var statearr_58431 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_58431[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__);

(statearr_58431[(1)] = (1));

return statearr_58431;
});
var cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____1 = (function (state_58405){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_58405);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e58432){var ex__58060__auto__ = e58432;
var statearr_58433_59726 = state_58405;
(statearr_58433_59726[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_58405[(4)]))){
var statearr_58434_59727 = state_58405;
(statearr_58434_59727[(1)] = cljs.core.first((state_58405[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59728 = state_58405;
state_58405 = G__59728;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__ = function(state_58405){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____1.call(this,state_58405);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__58057__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_58435 = f__58128__auto__();
(statearr_58435[(6)] = c__58127__auto__);

return statearr_58435;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));

return c__58127__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__58437 = arguments.length;
switch (G__58437) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__58439 = arguments.length;
switch (G__58439) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__58441 = arguments.length;
switch (G__58441) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__58127__auto___59740 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_58467){
var state_val_58468 = (state_58467[(1)]);
if((state_val_58468 === (7))){
var inst_58463 = (state_58467[(2)]);
var state_58467__$1 = state_58467;
var statearr_58469_59741 = state_58467__$1;
(statearr_58469_59741[(2)] = inst_58463);

(statearr_58469_59741[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58468 === (1))){
var state_58467__$1 = state_58467;
var statearr_58470_59742 = state_58467__$1;
(statearr_58470_59742[(2)] = null);

(statearr_58470_59742[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58468 === (4))){
var inst_58444 = (state_58467[(7)]);
var inst_58444__$1 = (state_58467[(2)]);
var inst_58445 = (inst_58444__$1 == null);
var state_58467__$1 = (function (){var statearr_58471 = state_58467;
(statearr_58471[(7)] = inst_58444__$1);

return statearr_58471;
})();
if(cljs.core.truth_(inst_58445)){
var statearr_58472_59743 = state_58467__$1;
(statearr_58472_59743[(1)] = (5));

} else {
var statearr_58473_59744 = state_58467__$1;
(statearr_58473_59744[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58468 === (13))){
var state_58467__$1 = state_58467;
var statearr_58474_59745 = state_58467__$1;
(statearr_58474_59745[(2)] = null);

(statearr_58474_59745[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58468 === (6))){
var inst_58444 = (state_58467[(7)]);
var inst_58450 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_58444) : p.call(null,inst_58444));
var state_58467__$1 = state_58467;
if(cljs.core.truth_(inst_58450)){
var statearr_58475_59746 = state_58467__$1;
(statearr_58475_59746[(1)] = (9));

} else {
var statearr_58476_59747 = state_58467__$1;
(statearr_58476_59747[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58468 === (3))){
var inst_58465 = (state_58467[(2)]);
var state_58467__$1 = state_58467;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58467__$1,inst_58465);
} else {
if((state_val_58468 === (12))){
var state_58467__$1 = state_58467;
var statearr_58477_59748 = state_58467__$1;
(statearr_58477_59748[(2)] = null);

(statearr_58477_59748[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58468 === (2))){
var state_58467__$1 = state_58467;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58467__$1,(4),ch);
} else {
if((state_val_58468 === (11))){
var inst_58444 = (state_58467[(7)]);
var inst_58454 = (state_58467[(2)]);
var state_58467__$1 = state_58467;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58467__$1,(8),inst_58454,inst_58444);
} else {
if((state_val_58468 === (9))){
var state_58467__$1 = state_58467;
var statearr_58478_59749 = state_58467__$1;
(statearr_58478_59749[(2)] = tc);

(statearr_58478_59749[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58468 === (5))){
var inst_58447 = cljs.core.async.close_BANG_(tc);
var inst_58448 = cljs.core.async.close_BANG_(fc);
var state_58467__$1 = (function (){var statearr_58479 = state_58467;
(statearr_58479[(8)] = inst_58447);

return statearr_58479;
})();
var statearr_58480_59750 = state_58467__$1;
(statearr_58480_59750[(2)] = inst_58448);

(statearr_58480_59750[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58468 === (14))){
var inst_58461 = (state_58467[(2)]);
var state_58467__$1 = state_58467;
var statearr_58481_59751 = state_58467__$1;
(statearr_58481_59751[(2)] = inst_58461);

(statearr_58481_59751[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58468 === (10))){
var state_58467__$1 = state_58467;
var statearr_58482_59752 = state_58467__$1;
(statearr_58482_59752[(2)] = fc);

(statearr_58482_59752[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58468 === (8))){
var inst_58456 = (state_58467[(2)]);
var state_58467__$1 = state_58467;
if(cljs.core.truth_(inst_58456)){
var statearr_58483_59753 = state_58467__$1;
(statearr_58483_59753[(1)] = (12));

} else {
var statearr_58484_59754 = state_58467__$1;
(statearr_58484_59754[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__58057__auto__ = null;
var cljs$core$async$state_machine__58057__auto____0 = (function (){
var statearr_58485 = [null,null,null,null,null,null,null,null,null];
(statearr_58485[(0)] = cljs$core$async$state_machine__58057__auto__);

(statearr_58485[(1)] = (1));

return statearr_58485;
});
var cljs$core$async$state_machine__58057__auto____1 = (function (state_58467){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_58467);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e58486){var ex__58060__auto__ = e58486;
var statearr_58487_59756 = state_58467;
(statearr_58487_59756[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_58467[(4)]))){
var statearr_58488_59757 = state_58467;
(statearr_58488_59757[(1)] = cljs.core.first((state_58467[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59758 = state_58467;
state_58467 = G__59758;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$state_machine__58057__auto__ = function(state_58467){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58057__auto____1.call(this,state_58467);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58057__auto____0;
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58057__auto____1;
return cljs$core$async$state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_58489 = f__58128__auto__();
(statearr_58489[(6)] = c__58127__auto___59740);

return statearr_58489;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__58127__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_58511){
var state_val_58512 = (state_58511[(1)]);
if((state_val_58512 === (7))){
var inst_58507 = (state_58511[(2)]);
var state_58511__$1 = state_58511;
var statearr_58513_59766 = state_58511__$1;
(statearr_58513_59766[(2)] = inst_58507);

(statearr_58513_59766[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58512 === (1))){
var inst_58490 = init;
var inst_58491 = inst_58490;
var state_58511__$1 = (function (){var statearr_58514 = state_58511;
(statearr_58514[(7)] = inst_58491);

return statearr_58514;
})();
var statearr_58515_59767 = state_58511__$1;
(statearr_58515_59767[(2)] = null);

(statearr_58515_59767[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58512 === (4))){
var inst_58494 = (state_58511[(8)]);
var inst_58494__$1 = (state_58511[(2)]);
var inst_58495 = (inst_58494__$1 == null);
var state_58511__$1 = (function (){var statearr_58516 = state_58511;
(statearr_58516[(8)] = inst_58494__$1);

return statearr_58516;
})();
if(cljs.core.truth_(inst_58495)){
var statearr_58517_59768 = state_58511__$1;
(statearr_58517_59768[(1)] = (5));

} else {
var statearr_58518_59769 = state_58511__$1;
(statearr_58518_59769[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58512 === (6))){
var inst_58491 = (state_58511[(7)]);
var inst_58494 = (state_58511[(8)]);
var inst_58498 = (state_58511[(9)]);
var inst_58498__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_58491,inst_58494) : f.call(null,inst_58491,inst_58494));
var inst_58499 = cljs.core.reduced_QMARK_(inst_58498__$1);
var state_58511__$1 = (function (){var statearr_58519 = state_58511;
(statearr_58519[(9)] = inst_58498__$1);

return statearr_58519;
})();
if(inst_58499){
var statearr_58520_59770 = state_58511__$1;
(statearr_58520_59770[(1)] = (8));

} else {
var statearr_58521_59771 = state_58511__$1;
(statearr_58521_59771[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58512 === (3))){
var inst_58509 = (state_58511[(2)]);
var state_58511__$1 = state_58511;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58511__$1,inst_58509);
} else {
if((state_val_58512 === (2))){
var state_58511__$1 = state_58511;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58511__$1,(4),ch);
} else {
if((state_val_58512 === (9))){
var inst_58498 = (state_58511[(9)]);
var inst_58491 = inst_58498;
var state_58511__$1 = (function (){var statearr_58522 = state_58511;
(statearr_58522[(7)] = inst_58491);

return statearr_58522;
})();
var statearr_58523_59772 = state_58511__$1;
(statearr_58523_59772[(2)] = null);

(statearr_58523_59772[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58512 === (5))){
var inst_58491 = (state_58511[(7)]);
var state_58511__$1 = state_58511;
var statearr_58524_59773 = state_58511__$1;
(statearr_58524_59773[(2)] = inst_58491);

(statearr_58524_59773[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58512 === (10))){
var inst_58505 = (state_58511[(2)]);
var state_58511__$1 = state_58511;
var statearr_58525_59774 = state_58511__$1;
(statearr_58525_59774[(2)] = inst_58505);

(statearr_58525_59774[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58512 === (8))){
var inst_58498 = (state_58511[(9)]);
var inst_58501 = cljs.core.deref(inst_58498);
var state_58511__$1 = state_58511;
var statearr_58526_59775 = state_58511__$1;
(statearr_58526_59775[(2)] = inst_58501);

(statearr_58526_59775[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$reduce_$_state_machine__58057__auto__ = null;
var cljs$core$async$reduce_$_state_machine__58057__auto____0 = (function (){
var statearr_58527 = [null,null,null,null,null,null,null,null,null,null];
(statearr_58527[(0)] = cljs$core$async$reduce_$_state_machine__58057__auto__);

(statearr_58527[(1)] = (1));

return statearr_58527;
});
var cljs$core$async$reduce_$_state_machine__58057__auto____1 = (function (state_58511){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_58511);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e58528){var ex__58060__auto__ = e58528;
var statearr_58529_59776 = state_58511;
(statearr_58529_59776[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_58511[(4)]))){
var statearr_58530_59777 = state_58511;
(statearr_58530_59777[(1)] = cljs.core.first((state_58511[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59778 = state_58511;
state_58511 = G__59778;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__58057__auto__ = function(state_58511){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__58057__auto____1.call(this,state_58511);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__58057__auto____0;
cljs$core$async$reduce_$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__58057__auto____1;
return cljs$core$async$reduce_$_state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_58531 = f__58128__auto__();
(statearr_58531[(6)] = c__58127__auto__);

return statearr_58531;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));

return c__58127__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__58127__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_58537){
var state_val_58538 = (state_58537[(1)]);
if((state_val_58538 === (1))){
var inst_58532 = cljs.core.async.reduce(f__$1,init,ch);
var state_58537__$1 = state_58537;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58537__$1,(2),inst_58532);
} else {
if((state_val_58538 === (2))){
var inst_58534 = (state_58537[(2)]);
var inst_58535 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_58534) : f__$1.call(null,inst_58534));
var state_58537__$1 = state_58537;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58537__$1,inst_58535);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__58057__auto__ = null;
var cljs$core$async$transduce_$_state_machine__58057__auto____0 = (function (){
var statearr_58539 = [null,null,null,null,null,null,null];
(statearr_58539[(0)] = cljs$core$async$transduce_$_state_machine__58057__auto__);

(statearr_58539[(1)] = (1));

return statearr_58539;
});
var cljs$core$async$transduce_$_state_machine__58057__auto____1 = (function (state_58537){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_58537);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e58540){var ex__58060__auto__ = e58540;
var statearr_58541_59781 = state_58537;
(statearr_58541_59781[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_58537[(4)]))){
var statearr_58542_59782 = state_58537;
(statearr_58542_59782[(1)] = cljs.core.first((state_58537[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59783 = state_58537;
state_58537 = G__59783;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__58057__auto__ = function(state_58537){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__58057__auto____1.call(this,state_58537);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__58057__auto____0;
cljs$core$async$transduce_$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__58057__auto____1;
return cljs$core$async$transduce_$_state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_58543 = f__58128__auto__();
(statearr_58543[(6)] = c__58127__auto__);

return statearr_58543;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));

return c__58127__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__58545 = arguments.length;
switch (G__58545) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__58127__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_58570){
var state_val_58571 = (state_58570[(1)]);
if((state_val_58571 === (7))){
var inst_58552 = (state_58570[(2)]);
var state_58570__$1 = state_58570;
var statearr_58572_59785 = state_58570__$1;
(statearr_58572_59785[(2)] = inst_58552);

(statearr_58572_59785[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58571 === (1))){
var inst_58546 = cljs.core.seq(coll);
var inst_58547 = inst_58546;
var state_58570__$1 = (function (){var statearr_58573 = state_58570;
(statearr_58573[(7)] = inst_58547);

return statearr_58573;
})();
var statearr_58574_59787 = state_58570__$1;
(statearr_58574_59787[(2)] = null);

(statearr_58574_59787[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58571 === (4))){
var inst_58547 = (state_58570[(7)]);
var inst_58550 = cljs.core.first(inst_58547);
var state_58570__$1 = state_58570;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58570__$1,(7),ch,inst_58550);
} else {
if((state_val_58571 === (13))){
var inst_58564 = (state_58570[(2)]);
var state_58570__$1 = state_58570;
var statearr_58575_59788 = state_58570__$1;
(statearr_58575_59788[(2)] = inst_58564);

(statearr_58575_59788[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58571 === (6))){
var inst_58555 = (state_58570[(2)]);
var state_58570__$1 = state_58570;
if(cljs.core.truth_(inst_58555)){
var statearr_58576_59789 = state_58570__$1;
(statearr_58576_59789[(1)] = (8));

} else {
var statearr_58577_59791 = state_58570__$1;
(statearr_58577_59791[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58571 === (3))){
var inst_58568 = (state_58570[(2)]);
var state_58570__$1 = state_58570;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58570__$1,inst_58568);
} else {
if((state_val_58571 === (12))){
var state_58570__$1 = state_58570;
var statearr_58578_59793 = state_58570__$1;
(statearr_58578_59793[(2)] = null);

(statearr_58578_59793[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58571 === (2))){
var inst_58547 = (state_58570[(7)]);
var state_58570__$1 = state_58570;
if(cljs.core.truth_(inst_58547)){
var statearr_58579_59794 = state_58570__$1;
(statearr_58579_59794[(1)] = (4));

} else {
var statearr_58580_59795 = state_58570__$1;
(statearr_58580_59795[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58571 === (11))){
var inst_58561 = cljs.core.async.close_BANG_(ch);
var state_58570__$1 = state_58570;
var statearr_58581_59796 = state_58570__$1;
(statearr_58581_59796[(2)] = inst_58561);

(statearr_58581_59796[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58571 === (9))){
var state_58570__$1 = state_58570;
if(cljs.core.truth_(close_QMARK_)){
var statearr_58582_59797 = state_58570__$1;
(statearr_58582_59797[(1)] = (11));

} else {
var statearr_58583_59798 = state_58570__$1;
(statearr_58583_59798[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58571 === (5))){
var inst_58547 = (state_58570[(7)]);
var state_58570__$1 = state_58570;
var statearr_58584_59799 = state_58570__$1;
(statearr_58584_59799[(2)] = inst_58547);

(statearr_58584_59799[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58571 === (10))){
var inst_58566 = (state_58570[(2)]);
var state_58570__$1 = state_58570;
var statearr_58585_59800 = state_58570__$1;
(statearr_58585_59800[(2)] = inst_58566);

(statearr_58585_59800[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58571 === (8))){
var inst_58547 = (state_58570[(7)]);
var inst_58557 = cljs.core.next(inst_58547);
var inst_58547__$1 = inst_58557;
var state_58570__$1 = (function (){var statearr_58586 = state_58570;
(statearr_58586[(7)] = inst_58547__$1);

return statearr_58586;
})();
var statearr_58587_59801 = state_58570__$1;
(statearr_58587_59801[(2)] = null);

(statearr_58587_59801[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__58057__auto__ = null;
var cljs$core$async$state_machine__58057__auto____0 = (function (){
var statearr_58588 = [null,null,null,null,null,null,null,null];
(statearr_58588[(0)] = cljs$core$async$state_machine__58057__auto__);

(statearr_58588[(1)] = (1));

return statearr_58588;
});
var cljs$core$async$state_machine__58057__auto____1 = (function (state_58570){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_58570);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e58589){var ex__58060__auto__ = e58589;
var statearr_58590_59802 = state_58570;
(statearr_58590_59802[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_58570[(4)]))){
var statearr_58591_59803 = state_58570;
(statearr_58591_59803[(1)] = cljs.core.first((state_58570[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59804 = state_58570;
state_58570 = G__59804;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$state_machine__58057__auto__ = function(state_58570){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58057__auto____1.call(this,state_58570);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58057__auto____0;
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58057__auto____1;
return cljs$core$async$state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_58592 = f__58128__auto__();
(statearr_58592[(6)] = c__58127__auto__);

return statearr_58592;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));

return c__58127__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__58594 = arguments.length;
switch (G__58594) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_59807 = (function (_){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5520__auto__.call(null,_));
} else {
var m__5518__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5518__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_59807(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_59809 = (function (m,ch,close_QMARK_){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5520__auto__.call(null,m,ch,close_QMARK_));
} else {
var m__5518__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5518__auto__.call(null,m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_59809(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_59812 = (function (m,ch){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5520__auto__.call(null,m,ch));
} else {
var m__5518__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5518__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_59812(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_59813 = (function (m){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5520__auto__.call(null,m));
} else {
var m__5518__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5518__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_59813(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async58595 = (function (ch,cs,meta58596){
this.ch = ch;
this.cs = cs;
this.meta58596 = meta58596;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async58595.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_58597,meta58596__$1){
var self__ = this;
var _58597__$1 = this;
return (new cljs.core.async.t_cljs$core$async58595(self__.ch,self__.cs,meta58596__$1));
}));

(cljs.core.async.t_cljs$core$async58595.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_58597){
var self__ = this;
var _58597__$1 = this;
return self__.meta58596;
}));

(cljs.core.async.t_cljs$core$async58595.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58595.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async58595.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58595.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async58595.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async58595.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async58595.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta58596","meta58596",1916389913,null)], null);
}));

(cljs.core.async.t_cljs$core$async58595.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async58595.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async58595");

(cljs.core.async.t_cljs$core$async58595.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async58595");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async58595.
 */
cljs.core.async.__GT_t_cljs$core$async58595 = (function cljs$core$async$__GT_t_cljs$core$async58595(ch,cs,meta58596){
return (new cljs.core.async.t_cljs$core$async58595(ch,cs,meta58596));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async58595(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__58127__auto___59817 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_58730){
var state_val_58731 = (state_58730[(1)]);
if((state_val_58731 === (7))){
var inst_58726 = (state_58730[(2)]);
var state_58730__$1 = state_58730;
var statearr_58732_59818 = state_58730__$1;
(statearr_58732_59818[(2)] = inst_58726);

(statearr_58732_59818[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (20))){
var inst_58631 = (state_58730[(7)]);
var inst_58643 = cljs.core.first(inst_58631);
var inst_58644 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58643,(0),null);
var inst_58645 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58643,(1),null);
var state_58730__$1 = (function (){var statearr_58733 = state_58730;
(statearr_58733[(8)] = inst_58644);

return statearr_58733;
})();
if(cljs.core.truth_(inst_58645)){
var statearr_58734_59819 = state_58730__$1;
(statearr_58734_59819[(1)] = (22));

} else {
var statearr_58735_59820 = state_58730__$1;
(statearr_58735_59820[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (27))){
var inst_58673 = (state_58730[(9)]);
var inst_58675 = (state_58730[(10)]);
var inst_58680 = (state_58730[(11)]);
var inst_58600 = (state_58730[(12)]);
var inst_58680__$1 = cljs.core._nth(inst_58673,inst_58675);
var inst_58681 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_58680__$1,inst_58600,done);
var state_58730__$1 = (function (){var statearr_58736 = state_58730;
(statearr_58736[(11)] = inst_58680__$1);

return statearr_58736;
})();
if(cljs.core.truth_(inst_58681)){
var statearr_58737_59822 = state_58730__$1;
(statearr_58737_59822[(1)] = (30));

} else {
var statearr_58738_59823 = state_58730__$1;
(statearr_58738_59823[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (1))){
var state_58730__$1 = state_58730;
var statearr_58739_59824 = state_58730__$1;
(statearr_58739_59824[(2)] = null);

(statearr_58739_59824[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (24))){
var inst_58631 = (state_58730[(7)]);
var inst_58650 = (state_58730[(2)]);
var inst_58651 = cljs.core.next(inst_58631);
var inst_58609 = inst_58651;
var inst_58610 = null;
var inst_58611 = (0);
var inst_58612 = (0);
var state_58730__$1 = (function (){var statearr_58740 = state_58730;
(statearr_58740[(13)] = inst_58650);

(statearr_58740[(14)] = inst_58609);

(statearr_58740[(15)] = inst_58610);

(statearr_58740[(16)] = inst_58611);

(statearr_58740[(17)] = inst_58612);

return statearr_58740;
})();
var statearr_58741_59832 = state_58730__$1;
(statearr_58741_59832[(2)] = null);

(statearr_58741_59832[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (39))){
var state_58730__$1 = state_58730;
var statearr_58745_59833 = state_58730__$1;
(statearr_58745_59833[(2)] = null);

(statearr_58745_59833[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (4))){
var inst_58600 = (state_58730[(12)]);
var inst_58600__$1 = (state_58730[(2)]);
var inst_58601 = (inst_58600__$1 == null);
var state_58730__$1 = (function (){var statearr_58746 = state_58730;
(statearr_58746[(12)] = inst_58600__$1);

return statearr_58746;
})();
if(cljs.core.truth_(inst_58601)){
var statearr_58747_59834 = state_58730__$1;
(statearr_58747_59834[(1)] = (5));

} else {
var statearr_58748_59835 = state_58730__$1;
(statearr_58748_59835[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (15))){
var inst_58612 = (state_58730[(17)]);
var inst_58609 = (state_58730[(14)]);
var inst_58610 = (state_58730[(15)]);
var inst_58611 = (state_58730[(16)]);
var inst_58627 = (state_58730[(2)]);
var inst_58628 = (inst_58612 + (1));
var tmp58742 = inst_58611;
var tmp58743 = inst_58610;
var tmp58744 = inst_58609;
var inst_58609__$1 = tmp58744;
var inst_58610__$1 = tmp58743;
var inst_58611__$1 = tmp58742;
var inst_58612__$1 = inst_58628;
var state_58730__$1 = (function (){var statearr_58749 = state_58730;
(statearr_58749[(18)] = inst_58627);

(statearr_58749[(14)] = inst_58609__$1);

(statearr_58749[(15)] = inst_58610__$1);

(statearr_58749[(16)] = inst_58611__$1);

(statearr_58749[(17)] = inst_58612__$1);

return statearr_58749;
})();
var statearr_58750_59840 = state_58730__$1;
(statearr_58750_59840[(2)] = null);

(statearr_58750_59840[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (21))){
var inst_58654 = (state_58730[(2)]);
var state_58730__$1 = state_58730;
var statearr_58754_59841 = state_58730__$1;
(statearr_58754_59841[(2)] = inst_58654);

(statearr_58754_59841[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (31))){
var inst_58680 = (state_58730[(11)]);
var inst_58684 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_58680);
var state_58730__$1 = state_58730;
var statearr_58755_59842 = state_58730__$1;
(statearr_58755_59842[(2)] = inst_58684);

(statearr_58755_59842[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (32))){
var inst_58675 = (state_58730[(10)]);
var inst_58672 = (state_58730[(19)]);
var inst_58673 = (state_58730[(9)]);
var inst_58674 = (state_58730[(20)]);
var inst_58686 = (state_58730[(2)]);
var inst_58687 = (inst_58675 + (1));
var tmp58751 = inst_58672;
var tmp58752 = inst_58673;
var tmp58753 = inst_58674;
var inst_58672__$1 = tmp58751;
var inst_58673__$1 = tmp58752;
var inst_58674__$1 = tmp58753;
var inst_58675__$1 = inst_58687;
var state_58730__$1 = (function (){var statearr_58756 = state_58730;
(statearr_58756[(21)] = inst_58686);

(statearr_58756[(19)] = inst_58672__$1);

(statearr_58756[(9)] = inst_58673__$1);

(statearr_58756[(20)] = inst_58674__$1);

(statearr_58756[(10)] = inst_58675__$1);

return statearr_58756;
})();
var statearr_58757_59846 = state_58730__$1;
(statearr_58757_59846[(2)] = null);

(statearr_58757_59846[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (40))){
var inst_58699 = (state_58730[(22)]);
var inst_58703 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_58699);
var state_58730__$1 = state_58730;
var statearr_58758_59847 = state_58730__$1;
(statearr_58758_59847[(2)] = inst_58703);

(statearr_58758_59847[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (33))){
var inst_58690 = (state_58730[(23)]);
var inst_58692 = cljs.core.chunked_seq_QMARK_(inst_58690);
var state_58730__$1 = state_58730;
if(inst_58692){
var statearr_58759_59855 = state_58730__$1;
(statearr_58759_59855[(1)] = (36));

} else {
var statearr_58760_59856 = state_58730__$1;
(statearr_58760_59856[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (13))){
var inst_58621 = (state_58730[(24)]);
var inst_58624 = cljs.core.async.close_BANG_(inst_58621);
var state_58730__$1 = state_58730;
var statearr_58761_59857 = state_58730__$1;
(statearr_58761_59857[(2)] = inst_58624);

(statearr_58761_59857[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (22))){
var inst_58644 = (state_58730[(8)]);
var inst_58647 = cljs.core.async.close_BANG_(inst_58644);
var state_58730__$1 = state_58730;
var statearr_58762_59858 = state_58730__$1;
(statearr_58762_59858[(2)] = inst_58647);

(statearr_58762_59858[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (36))){
var inst_58690 = (state_58730[(23)]);
var inst_58694 = cljs.core.chunk_first(inst_58690);
var inst_58695 = cljs.core.chunk_rest(inst_58690);
var inst_58696 = cljs.core.count(inst_58694);
var inst_58672 = inst_58695;
var inst_58673 = inst_58694;
var inst_58674 = inst_58696;
var inst_58675 = (0);
var state_58730__$1 = (function (){var statearr_58763 = state_58730;
(statearr_58763[(19)] = inst_58672);

(statearr_58763[(9)] = inst_58673);

(statearr_58763[(20)] = inst_58674);

(statearr_58763[(10)] = inst_58675);

return statearr_58763;
})();
var statearr_58764_59859 = state_58730__$1;
(statearr_58764_59859[(2)] = null);

(statearr_58764_59859[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (41))){
var inst_58690 = (state_58730[(23)]);
var inst_58705 = (state_58730[(2)]);
var inst_58706 = cljs.core.next(inst_58690);
var inst_58672 = inst_58706;
var inst_58673 = null;
var inst_58674 = (0);
var inst_58675 = (0);
var state_58730__$1 = (function (){var statearr_58765 = state_58730;
(statearr_58765[(25)] = inst_58705);

(statearr_58765[(19)] = inst_58672);

(statearr_58765[(9)] = inst_58673);

(statearr_58765[(20)] = inst_58674);

(statearr_58765[(10)] = inst_58675);

return statearr_58765;
})();
var statearr_58766_59864 = state_58730__$1;
(statearr_58766_59864[(2)] = null);

(statearr_58766_59864[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (43))){
var state_58730__$1 = state_58730;
var statearr_58767_59865 = state_58730__$1;
(statearr_58767_59865[(2)] = null);

(statearr_58767_59865[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (29))){
var inst_58714 = (state_58730[(2)]);
var state_58730__$1 = state_58730;
var statearr_58768_59866 = state_58730__$1;
(statearr_58768_59866[(2)] = inst_58714);

(statearr_58768_59866[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (44))){
var inst_58723 = (state_58730[(2)]);
var state_58730__$1 = (function (){var statearr_58769 = state_58730;
(statearr_58769[(26)] = inst_58723);

return statearr_58769;
})();
var statearr_58770_59868 = state_58730__$1;
(statearr_58770_59868[(2)] = null);

(statearr_58770_59868[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (6))){
var inst_58664 = (state_58730[(27)]);
var inst_58663 = cljs.core.deref(cs);
var inst_58664__$1 = cljs.core.keys(inst_58663);
var inst_58665 = cljs.core.count(inst_58664__$1);
var inst_58666 = cljs.core.reset_BANG_(dctr,inst_58665);
var inst_58671 = cljs.core.seq(inst_58664__$1);
var inst_58672 = inst_58671;
var inst_58673 = null;
var inst_58674 = (0);
var inst_58675 = (0);
var state_58730__$1 = (function (){var statearr_58771 = state_58730;
(statearr_58771[(27)] = inst_58664__$1);

(statearr_58771[(28)] = inst_58666);

(statearr_58771[(19)] = inst_58672);

(statearr_58771[(9)] = inst_58673);

(statearr_58771[(20)] = inst_58674);

(statearr_58771[(10)] = inst_58675);

return statearr_58771;
})();
var statearr_58772_59869 = state_58730__$1;
(statearr_58772_59869[(2)] = null);

(statearr_58772_59869[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (28))){
var inst_58672 = (state_58730[(19)]);
var inst_58690 = (state_58730[(23)]);
var inst_58690__$1 = cljs.core.seq(inst_58672);
var state_58730__$1 = (function (){var statearr_58773 = state_58730;
(statearr_58773[(23)] = inst_58690__$1);

return statearr_58773;
})();
if(inst_58690__$1){
var statearr_58774_59870 = state_58730__$1;
(statearr_58774_59870[(1)] = (33));

} else {
var statearr_58775_59871 = state_58730__$1;
(statearr_58775_59871[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (25))){
var inst_58675 = (state_58730[(10)]);
var inst_58674 = (state_58730[(20)]);
var inst_58677 = (inst_58675 < inst_58674);
var inst_58678 = inst_58677;
var state_58730__$1 = state_58730;
if(cljs.core.truth_(inst_58678)){
var statearr_58776_59872 = state_58730__$1;
(statearr_58776_59872[(1)] = (27));

} else {
var statearr_58777_59873 = state_58730__$1;
(statearr_58777_59873[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (34))){
var state_58730__$1 = state_58730;
var statearr_58778_59875 = state_58730__$1;
(statearr_58778_59875[(2)] = null);

(statearr_58778_59875[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (17))){
var state_58730__$1 = state_58730;
var statearr_58779_59876 = state_58730__$1;
(statearr_58779_59876[(2)] = null);

(statearr_58779_59876[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (3))){
var inst_58728 = (state_58730[(2)]);
var state_58730__$1 = state_58730;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58730__$1,inst_58728);
} else {
if((state_val_58731 === (12))){
var inst_58659 = (state_58730[(2)]);
var state_58730__$1 = state_58730;
var statearr_58780_59877 = state_58730__$1;
(statearr_58780_59877[(2)] = inst_58659);

(statearr_58780_59877[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (2))){
var state_58730__$1 = state_58730;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58730__$1,(4),ch);
} else {
if((state_val_58731 === (23))){
var state_58730__$1 = state_58730;
var statearr_58781_59878 = state_58730__$1;
(statearr_58781_59878[(2)] = null);

(statearr_58781_59878[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (35))){
var inst_58712 = (state_58730[(2)]);
var state_58730__$1 = state_58730;
var statearr_58782_59883 = state_58730__$1;
(statearr_58782_59883[(2)] = inst_58712);

(statearr_58782_59883[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (19))){
var inst_58631 = (state_58730[(7)]);
var inst_58635 = cljs.core.chunk_first(inst_58631);
var inst_58636 = cljs.core.chunk_rest(inst_58631);
var inst_58637 = cljs.core.count(inst_58635);
var inst_58609 = inst_58636;
var inst_58610 = inst_58635;
var inst_58611 = inst_58637;
var inst_58612 = (0);
var state_58730__$1 = (function (){var statearr_58783 = state_58730;
(statearr_58783[(14)] = inst_58609);

(statearr_58783[(15)] = inst_58610);

(statearr_58783[(16)] = inst_58611);

(statearr_58783[(17)] = inst_58612);

return statearr_58783;
})();
var statearr_58784_59884 = state_58730__$1;
(statearr_58784_59884[(2)] = null);

(statearr_58784_59884[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (11))){
var inst_58609 = (state_58730[(14)]);
var inst_58631 = (state_58730[(7)]);
var inst_58631__$1 = cljs.core.seq(inst_58609);
var state_58730__$1 = (function (){var statearr_58785 = state_58730;
(statearr_58785[(7)] = inst_58631__$1);

return statearr_58785;
})();
if(inst_58631__$1){
var statearr_58786_59885 = state_58730__$1;
(statearr_58786_59885[(1)] = (16));

} else {
var statearr_58787_59886 = state_58730__$1;
(statearr_58787_59886[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (9))){
var inst_58661 = (state_58730[(2)]);
var state_58730__$1 = state_58730;
var statearr_58788_59887 = state_58730__$1;
(statearr_58788_59887[(2)] = inst_58661);

(statearr_58788_59887[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (5))){
var inst_58607 = cljs.core.deref(cs);
var inst_58608 = cljs.core.seq(inst_58607);
var inst_58609 = inst_58608;
var inst_58610 = null;
var inst_58611 = (0);
var inst_58612 = (0);
var state_58730__$1 = (function (){var statearr_58789 = state_58730;
(statearr_58789[(14)] = inst_58609);

(statearr_58789[(15)] = inst_58610);

(statearr_58789[(16)] = inst_58611);

(statearr_58789[(17)] = inst_58612);

return statearr_58789;
})();
var statearr_58790_59888 = state_58730__$1;
(statearr_58790_59888[(2)] = null);

(statearr_58790_59888[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (14))){
var state_58730__$1 = state_58730;
var statearr_58791_59889 = state_58730__$1;
(statearr_58791_59889[(2)] = null);

(statearr_58791_59889[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (45))){
var inst_58720 = (state_58730[(2)]);
var state_58730__$1 = state_58730;
var statearr_58792_59890 = state_58730__$1;
(statearr_58792_59890[(2)] = inst_58720);

(statearr_58792_59890[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (26))){
var inst_58664 = (state_58730[(27)]);
var inst_58716 = (state_58730[(2)]);
var inst_58717 = cljs.core.seq(inst_58664);
var state_58730__$1 = (function (){var statearr_58793 = state_58730;
(statearr_58793[(29)] = inst_58716);

return statearr_58793;
})();
if(inst_58717){
var statearr_58794_59891 = state_58730__$1;
(statearr_58794_59891[(1)] = (42));

} else {
var statearr_58795_59892 = state_58730__$1;
(statearr_58795_59892[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (16))){
var inst_58631 = (state_58730[(7)]);
var inst_58633 = cljs.core.chunked_seq_QMARK_(inst_58631);
var state_58730__$1 = state_58730;
if(inst_58633){
var statearr_58796_59893 = state_58730__$1;
(statearr_58796_59893[(1)] = (19));

} else {
var statearr_58797_59894 = state_58730__$1;
(statearr_58797_59894[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (38))){
var inst_58709 = (state_58730[(2)]);
var state_58730__$1 = state_58730;
var statearr_58798_59895 = state_58730__$1;
(statearr_58798_59895[(2)] = inst_58709);

(statearr_58798_59895[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (30))){
var state_58730__$1 = state_58730;
var statearr_58799_59896 = state_58730__$1;
(statearr_58799_59896[(2)] = null);

(statearr_58799_59896[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (10))){
var inst_58610 = (state_58730[(15)]);
var inst_58612 = (state_58730[(17)]);
var inst_58620 = cljs.core._nth(inst_58610,inst_58612);
var inst_58621 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58620,(0),null);
var inst_58622 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58620,(1),null);
var state_58730__$1 = (function (){var statearr_58800 = state_58730;
(statearr_58800[(24)] = inst_58621);

return statearr_58800;
})();
if(cljs.core.truth_(inst_58622)){
var statearr_58801_59897 = state_58730__$1;
(statearr_58801_59897[(1)] = (13));

} else {
var statearr_58802_59898 = state_58730__$1;
(statearr_58802_59898[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (18))){
var inst_58657 = (state_58730[(2)]);
var state_58730__$1 = state_58730;
var statearr_58803_59899 = state_58730__$1;
(statearr_58803_59899[(2)] = inst_58657);

(statearr_58803_59899[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (42))){
var state_58730__$1 = state_58730;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58730__$1,(45),dchan);
} else {
if((state_val_58731 === (37))){
var inst_58690 = (state_58730[(23)]);
var inst_58699 = (state_58730[(22)]);
var inst_58600 = (state_58730[(12)]);
var inst_58699__$1 = cljs.core.first(inst_58690);
var inst_58700 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_58699__$1,inst_58600,done);
var state_58730__$1 = (function (){var statearr_58804 = state_58730;
(statearr_58804[(22)] = inst_58699__$1);

return statearr_58804;
})();
if(cljs.core.truth_(inst_58700)){
var statearr_58805_59900 = state_58730__$1;
(statearr_58805_59900[(1)] = (39));

} else {
var statearr_58806_59901 = state_58730__$1;
(statearr_58806_59901[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58731 === (8))){
var inst_58612 = (state_58730[(17)]);
var inst_58611 = (state_58730[(16)]);
var inst_58614 = (inst_58612 < inst_58611);
var inst_58615 = inst_58614;
var state_58730__$1 = state_58730;
if(cljs.core.truth_(inst_58615)){
var statearr_58807_59902 = state_58730__$1;
(statearr_58807_59902[(1)] = (10));

} else {
var statearr_58808_59903 = state_58730__$1;
(statearr_58808_59903[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mult_$_state_machine__58057__auto__ = null;
var cljs$core$async$mult_$_state_machine__58057__auto____0 = (function (){
var statearr_58809 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_58809[(0)] = cljs$core$async$mult_$_state_machine__58057__auto__);

(statearr_58809[(1)] = (1));

return statearr_58809;
});
var cljs$core$async$mult_$_state_machine__58057__auto____1 = (function (state_58730){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_58730);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e58810){var ex__58060__auto__ = e58810;
var statearr_58811_59904 = state_58730;
(statearr_58811_59904[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_58730[(4)]))){
var statearr_58812_59905 = state_58730;
(statearr_58812_59905[(1)] = cljs.core.first((state_58730[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59906 = state_58730;
state_58730 = G__59906;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__58057__auto__ = function(state_58730){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__58057__auto____1.call(this,state_58730);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__58057__auto____0;
cljs$core$async$mult_$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__58057__auto____1;
return cljs$core$async$mult_$_state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_58813 = f__58128__auto__();
(statearr_58813[(6)] = c__58127__auto___59817);

return statearr_58813;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__58815 = arguments.length;
switch (G__58815) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_59908 = (function (m,ch){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5520__auto__.call(null,m,ch));
} else {
var m__5518__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5518__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_59908(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_59910 = (function (m,ch){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5520__auto__.call(null,m,ch));
} else {
var m__5518__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5518__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_59910(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_59912 = (function (m){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5520__auto__.call(null,m));
} else {
var m__5518__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5518__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_59912(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_59913 = (function (m,state_map){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5520__auto__.call(null,m,state_map));
} else {
var m__5518__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5518__auto__.call(null,m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_59913(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_59914 = (function (m,mode){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5520__auto__.call(null,m,mode));
} else {
var m__5518__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5518__auto__.call(null,m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_59914(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___59915 = arguments.length;
var i__5898__auto___59916 = (0);
while(true){
if((i__5898__auto___59916 < len__5897__auto___59915)){
args__5903__auto__.push((arguments[i__5898__auto___59916]));

var G__59917 = (i__5898__auto___59916 + (1));
i__5898__auto___59916 = G__59917;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__58820){
var map__58821 = p__58820;
var map__58821__$1 = cljs.core.__destructure_map(map__58821);
var opts = map__58821__$1;
var statearr_58822_59918 = state;
(statearr_58822_59918[(1)] = cont_block);


var temp__5825__auto__ = cljs.core.async.do_alts((function (val){
var statearr_58823_59919 = state;
(statearr_58823_59919[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5825__auto__)){
var cb = temp__5825__auto__;
var statearr_58824_59920 = state;
(statearr_58824_59920[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq58816){
var G__58817 = cljs.core.first(seq58816);
var seq58816__$1 = cljs.core.next(seq58816);
var G__58818 = cljs.core.first(seq58816__$1);
var seq58816__$2 = cljs.core.next(seq58816__$1);
var G__58819 = cljs.core.first(seq58816__$2);
var seq58816__$3 = cljs.core.next(seq58816__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__58817,G__58818,G__58819,seq58816__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async58825 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta58826){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta58826 = meta58826;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async58825.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_58827,meta58826__$1){
var self__ = this;
var _58827__$1 = this;
return (new cljs.core.async.t_cljs$core$async58825(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta58826__$1));
}));

(cljs.core.async.t_cljs$core$async58825.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_58827){
var self__ = this;
var _58827__$1 = this;
return self__.meta58826;
}));

(cljs.core.async.t_cljs$core$async58825.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58825.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async58825.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58825.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async58825.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async58825.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async58825.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async58825.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+"mode must be one of: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)))+"\n"+"(solo-modes mode)")));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async58825.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta58826","meta58826",-621646857,null)], null);
}));

(cljs.core.async.t_cljs$core$async58825.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async58825.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async58825");

(cljs.core.async.t_cljs$core$async58825.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async58825");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async58825.
 */
cljs.core.async.__GT_t_cljs$core$async58825 = (function cljs$core$async$__GT_t_cljs$core$async58825(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta58826){
return (new cljs.core.async.t_cljs$core$async58825(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta58826));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null,v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && (cljs.core.seq(solos))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async58825(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__58127__auto___59993 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_58895){
var state_val_58896 = (state_58895[(1)]);
if((state_val_58896 === (7))){
var inst_58855 = (state_58895[(2)]);
var state_58895__$1 = state_58895;
if(cljs.core.truth_(inst_58855)){
var statearr_58897_59994 = state_58895__$1;
(statearr_58897_59994[(1)] = (8));

} else {
var statearr_58898_59995 = state_58895__$1;
(statearr_58898_59995[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (20))){
var inst_58848 = (state_58895[(7)]);
var state_58895__$1 = state_58895;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58895__$1,(23),out,inst_58848);
} else {
if((state_val_58896 === (1))){
var inst_58831 = calc_state();
var inst_58832 = cljs.core.__destructure_map(inst_58831);
var inst_58833 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58832,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_58834 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58832,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_58835 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58832,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_58836 = inst_58831;
var state_58895__$1 = (function (){var statearr_58899 = state_58895;
(statearr_58899[(8)] = inst_58833);

(statearr_58899[(9)] = inst_58834);

(statearr_58899[(10)] = inst_58835);

(statearr_58899[(11)] = inst_58836);

return statearr_58899;
})();
var statearr_58900_60000 = state_58895__$1;
(statearr_58900_60000[(2)] = null);

(statearr_58900_60000[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (24))){
var inst_58839 = (state_58895[(12)]);
var inst_58836 = inst_58839;
var state_58895__$1 = (function (){var statearr_58901 = state_58895;
(statearr_58901[(11)] = inst_58836);

return statearr_58901;
})();
var statearr_58902_60005 = state_58895__$1;
(statearr_58902_60005[(2)] = null);

(statearr_58902_60005[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (4))){
var inst_58848 = (state_58895[(7)]);
var inst_58850 = (state_58895[(13)]);
var inst_58847 = (state_58895[(2)]);
var inst_58848__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58847,(0),null);
var inst_58849 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58847,(1),null);
var inst_58850__$1 = (inst_58848__$1 == null);
var state_58895__$1 = (function (){var statearr_58903 = state_58895;
(statearr_58903[(7)] = inst_58848__$1);

(statearr_58903[(14)] = inst_58849);

(statearr_58903[(13)] = inst_58850__$1);

return statearr_58903;
})();
if(cljs.core.truth_(inst_58850__$1)){
var statearr_58904_60006 = state_58895__$1;
(statearr_58904_60006[(1)] = (5));

} else {
var statearr_58905_60007 = state_58895__$1;
(statearr_58905_60007[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (15))){
var inst_58840 = (state_58895[(15)]);
var inst_58869 = (state_58895[(16)]);
var inst_58869__$1 = cljs.core.empty_QMARK_(inst_58840);
var state_58895__$1 = (function (){var statearr_58906 = state_58895;
(statearr_58906[(16)] = inst_58869__$1);

return statearr_58906;
})();
if(inst_58869__$1){
var statearr_58907_60008 = state_58895__$1;
(statearr_58907_60008[(1)] = (17));

} else {
var statearr_58908_60009 = state_58895__$1;
(statearr_58908_60009[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (21))){
var inst_58839 = (state_58895[(12)]);
var inst_58836 = inst_58839;
var state_58895__$1 = (function (){var statearr_58909 = state_58895;
(statearr_58909[(11)] = inst_58836);

return statearr_58909;
})();
var statearr_58910_60010 = state_58895__$1;
(statearr_58910_60010[(2)] = null);

(statearr_58910_60010[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (13))){
var inst_58862 = (state_58895[(2)]);
var inst_58863 = calc_state();
var inst_58836 = inst_58863;
var state_58895__$1 = (function (){var statearr_58911 = state_58895;
(statearr_58911[(17)] = inst_58862);

(statearr_58911[(11)] = inst_58836);

return statearr_58911;
})();
var statearr_58912_60011 = state_58895__$1;
(statearr_58912_60011[(2)] = null);

(statearr_58912_60011[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (22))){
var inst_58889 = (state_58895[(2)]);
var state_58895__$1 = state_58895;
var statearr_58913_60029 = state_58895__$1;
(statearr_58913_60029[(2)] = inst_58889);

(statearr_58913_60029[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (6))){
var inst_58849 = (state_58895[(14)]);
var inst_58853 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_58849,change);
var state_58895__$1 = state_58895;
var statearr_58914_60030 = state_58895__$1;
(statearr_58914_60030[(2)] = inst_58853);

(statearr_58914_60030[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (25))){
var state_58895__$1 = state_58895;
var statearr_58915_60035 = state_58895__$1;
(statearr_58915_60035[(2)] = null);

(statearr_58915_60035[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (17))){
var inst_58841 = (state_58895[(18)]);
var inst_58849 = (state_58895[(14)]);
var inst_58871 = (inst_58841.cljs$core$IFn$_invoke$arity$1 ? inst_58841.cljs$core$IFn$_invoke$arity$1(inst_58849) : inst_58841.call(null,inst_58849));
var inst_58872 = cljs.core.not(inst_58871);
var state_58895__$1 = state_58895;
var statearr_58916_60036 = state_58895__$1;
(statearr_58916_60036[(2)] = inst_58872);

(statearr_58916_60036[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (3))){
var inst_58893 = (state_58895[(2)]);
var state_58895__$1 = state_58895;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58895__$1,inst_58893);
} else {
if((state_val_58896 === (12))){
var state_58895__$1 = state_58895;
var statearr_58917_60037 = state_58895__$1;
(statearr_58917_60037[(2)] = null);

(statearr_58917_60037[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (2))){
var inst_58836 = (state_58895[(11)]);
var inst_58839 = (state_58895[(12)]);
var inst_58839__$1 = cljs.core.__destructure_map(inst_58836);
var inst_58840 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58839__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_58841 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58839__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_58842 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58839__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_58895__$1 = (function (){var statearr_58918 = state_58895;
(statearr_58918[(12)] = inst_58839__$1);

(statearr_58918[(15)] = inst_58840);

(statearr_58918[(18)] = inst_58841);

return statearr_58918;
})();
return cljs.core.async.ioc_alts_BANG_(state_58895__$1,(4),inst_58842);
} else {
if((state_val_58896 === (23))){
var inst_58880 = (state_58895[(2)]);
var state_58895__$1 = state_58895;
if(cljs.core.truth_(inst_58880)){
var statearr_58919_60038 = state_58895__$1;
(statearr_58919_60038[(1)] = (24));

} else {
var statearr_58920_60039 = state_58895__$1;
(statearr_58920_60039[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (19))){
var inst_58875 = (state_58895[(2)]);
var state_58895__$1 = state_58895;
var statearr_58921_60040 = state_58895__$1;
(statearr_58921_60040[(2)] = inst_58875);

(statearr_58921_60040[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (11))){
var inst_58849 = (state_58895[(14)]);
var inst_58859 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_58849);
var state_58895__$1 = state_58895;
var statearr_58922_60041 = state_58895__$1;
(statearr_58922_60041[(2)] = inst_58859);

(statearr_58922_60041[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (9))){
var inst_58840 = (state_58895[(15)]);
var inst_58849 = (state_58895[(14)]);
var inst_58866 = (state_58895[(19)]);
var inst_58866__$1 = (inst_58840.cljs$core$IFn$_invoke$arity$1 ? inst_58840.cljs$core$IFn$_invoke$arity$1(inst_58849) : inst_58840.call(null,inst_58849));
var state_58895__$1 = (function (){var statearr_58923 = state_58895;
(statearr_58923[(19)] = inst_58866__$1);

return statearr_58923;
})();
if(cljs.core.truth_(inst_58866__$1)){
var statearr_58924_60042 = state_58895__$1;
(statearr_58924_60042[(1)] = (14));

} else {
var statearr_58925_60043 = state_58895__$1;
(statearr_58925_60043[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (5))){
var inst_58850 = (state_58895[(13)]);
var state_58895__$1 = state_58895;
var statearr_58926_60044 = state_58895__$1;
(statearr_58926_60044[(2)] = inst_58850);

(statearr_58926_60044[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (14))){
var inst_58866 = (state_58895[(19)]);
var state_58895__$1 = state_58895;
var statearr_58927_60045 = state_58895__$1;
(statearr_58927_60045[(2)] = inst_58866);

(statearr_58927_60045[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (26))){
var inst_58885 = (state_58895[(2)]);
var state_58895__$1 = state_58895;
var statearr_58928_60046 = state_58895__$1;
(statearr_58928_60046[(2)] = inst_58885);

(statearr_58928_60046[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (16))){
var inst_58877 = (state_58895[(2)]);
var state_58895__$1 = state_58895;
if(cljs.core.truth_(inst_58877)){
var statearr_58929_60048 = state_58895__$1;
(statearr_58929_60048[(1)] = (20));

} else {
var statearr_58930_60049 = state_58895__$1;
(statearr_58930_60049[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (10))){
var inst_58891 = (state_58895[(2)]);
var state_58895__$1 = state_58895;
var statearr_58931_60050 = state_58895__$1;
(statearr_58931_60050[(2)] = inst_58891);

(statearr_58931_60050[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (18))){
var inst_58869 = (state_58895[(16)]);
var state_58895__$1 = state_58895;
var statearr_58932_60051 = state_58895__$1;
(statearr_58932_60051[(2)] = inst_58869);

(statearr_58932_60051[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58896 === (8))){
var inst_58848 = (state_58895[(7)]);
var inst_58857 = (inst_58848 == null);
var state_58895__$1 = state_58895;
if(cljs.core.truth_(inst_58857)){
var statearr_58933_60052 = state_58895__$1;
(statearr_58933_60052[(1)] = (11));

} else {
var statearr_58934_60053 = state_58895__$1;
(statearr_58934_60053[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mix_$_state_machine__58057__auto__ = null;
var cljs$core$async$mix_$_state_machine__58057__auto____0 = (function (){
var statearr_58935 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_58935[(0)] = cljs$core$async$mix_$_state_machine__58057__auto__);

(statearr_58935[(1)] = (1));

return statearr_58935;
});
var cljs$core$async$mix_$_state_machine__58057__auto____1 = (function (state_58895){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_58895);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e58936){var ex__58060__auto__ = e58936;
var statearr_58937_60054 = state_58895;
(statearr_58937_60054[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_58895[(4)]))){
var statearr_58938_60055 = state_58895;
(statearr_58938_60055[(1)] = cljs.core.first((state_58895[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60056 = state_58895;
state_58895 = G__60056;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__58057__auto__ = function(state_58895){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__58057__auto____1.call(this,state_58895);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__58057__auto____0;
cljs$core$async$mix_$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__58057__auto____1;
return cljs$core$async$mix_$_state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_58939 = f__58128__auto__();
(statearr_58939[(6)] = c__58127__auto___59993);

return statearr_58939;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_60057 = (function (p,v,ch,close_QMARK_){
var x__5519__auto__ = (((p == null))?null:p);
var m__5520__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5520__auto__.call(null,p,v,ch,close_QMARK_));
} else {
var m__5518__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5518__auto__.call(null,p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_60057(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_60058 = (function (p,v,ch){
var x__5519__auto__ = (((p == null))?null:p);
var m__5520__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5520__auto__.call(null,p,v,ch));
} else {
var m__5518__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5518__auto__.call(null,p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_60058(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_60059 = (function() {
var G__60060 = null;
var G__60060__1 = (function (p){
var x__5519__auto__ = (((p == null))?null:p);
var m__5520__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5520__auto__.call(null,p));
} else {
var m__5518__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5518__auto__.call(null,p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__60060__2 = (function (p,v){
var x__5519__auto__ = (((p == null))?null:p);
var m__5520__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5520__auto__.call(null,p,v));
} else {
var m__5518__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5518__auto__.call(null,p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__60060 = function(p,v){
switch(arguments.length){
case 1:
return G__60060__1.call(this,p);
case 2:
return G__60060__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__60060.cljs$core$IFn$_invoke$arity$1 = G__60060__1;
G__60060.cljs$core$IFn$_invoke$arity$2 = G__60060__2;
return G__60060;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__58941 = arguments.length;
switch (G__58941) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_60059(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_60059(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async58945 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta58946){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta58946 = meta58946;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async58945.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_58947,meta58946__$1){
var self__ = this;
var _58947__$1 = this;
return (new cljs.core.async.t_cljs$core$async58945(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta58946__$1));
}));

(cljs.core.async.t_cljs$core$async58945.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_58947){
var self__ = this;
var _58947__$1 = this;
return self__.meta58946;
}));

(cljs.core.async.t_cljs$core$async58945.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58945.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async58945.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58945.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async58945.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5825__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5825__auto__)){
var m = temp__5825__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async58945.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async58945.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async58945.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta58946","meta58946",-1194276372,null)], null);
}));

(cljs.core.async.t_cljs$core$async58945.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async58945.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async58945");

(cljs.core.async.t_cljs$core$async58945.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async58945");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async58945.
 */
cljs.core.async.__GT_t_cljs$core$async58945 = (function cljs$core$async$__GT_t_cljs$core$async58945(ch,topic_fn,buf_fn,mults,ensure_mult,meta58946){
return (new cljs.core.async.t_cljs$core$async58945(ch,topic_fn,buf_fn,mults,ensure_mult,meta58946));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__58944 = arguments.length;
switch (G__58944) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__58942_SHARP_){
if(cljs.core.truth_((p1__58942_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__58942_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__58942_SHARP_.call(null,topic)))){
return p1__58942_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__58942_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async58945(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__58127__auto___60063 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_59019){
var state_val_59020 = (state_59019[(1)]);
if((state_val_59020 === (7))){
var inst_59015 = (state_59019[(2)]);
var state_59019__$1 = state_59019;
var statearr_59021_60064 = state_59019__$1;
(statearr_59021_60064[(2)] = inst_59015);

(statearr_59021_60064[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (20))){
var state_59019__$1 = state_59019;
var statearr_59022_60065 = state_59019__$1;
(statearr_59022_60065[(2)] = null);

(statearr_59022_60065[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (1))){
var state_59019__$1 = state_59019;
var statearr_59023_60066 = state_59019__$1;
(statearr_59023_60066[(2)] = null);

(statearr_59023_60066[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (24))){
var inst_58998 = (state_59019[(7)]);
var inst_59007 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_58998);
var state_59019__$1 = state_59019;
var statearr_59024_60067 = state_59019__$1;
(statearr_59024_60067[(2)] = inst_59007);

(statearr_59024_60067[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (4))){
var inst_58950 = (state_59019[(8)]);
var inst_58950__$1 = (state_59019[(2)]);
var inst_58951 = (inst_58950__$1 == null);
var state_59019__$1 = (function (){var statearr_59025 = state_59019;
(statearr_59025[(8)] = inst_58950__$1);

return statearr_59025;
})();
if(cljs.core.truth_(inst_58951)){
var statearr_59026_60068 = state_59019__$1;
(statearr_59026_60068[(1)] = (5));

} else {
var statearr_59027_60069 = state_59019__$1;
(statearr_59027_60069[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (15))){
var inst_58992 = (state_59019[(2)]);
var state_59019__$1 = state_59019;
var statearr_59028_60070 = state_59019__$1;
(statearr_59028_60070[(2)] = inst_58992);

(statearr_59028_60070[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (21))){
var inst_59012 = (state_59019[(2)]);
var state_59019__$1 = (function (){var statearr_59029 = state_59019;
(statearr_59029[(9)] = inst_59012);

return statearr_59029;
})();
var statearr_59030_60071 = state_59019__$1;
(statearr_59030_60071[(2)] = null);

(statearr_59030_60071[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (13))){
var inst_58974 = (state_59019[(10)]);
var inst_58976 = cljs.core.chunked_seq_QMARK_(inst_58974);
var state_59019__$1 = state_59019;
if(inst_58976){
var statearr_59031_60072 = state_59019__$1;
(statearr_59031_60072[(1)] = (16));

} else {
var statearr_59032_60073 = state_59019__$1;
(statearr_59032_60073[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (22))){
var inst_59004 = (state_59019[(2)]);
var state_59019__$1 = state_59019;
if(cljs.core.truth_(inst_59004)){
var statearr_59033_60074 = state_59019__$1;
(statearr_59033_60074[(1)] = (23));

} else {
var statearr_59034_60075 = state_59019__$1;
(statearr_59034_60075[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (6))){
var inst_58950 = (state_59019[(8)]);
var inst_58998 = (state_59019[(7)]);
var inst_59000 = (state_59019[(11)]);
var inst_58998__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_58950) : topic_fn.call(null,inst_58950));
var inst_58999 = cljs.core.deref(mults);
var inst_59000__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58999,inst_58998__$1);
var state_59019__$1 = (function (){var statearr_59035 = state_59019;
(statearr_59035[(7)] = inst_58998__$1);

(statearr_59035[(11)] = inst_59000__$1);

return statearr_59035;
})();
if(cljs.core.truth_(inst_59000__$1)){
var statearr_59036_60076 = state_59019__$1;
(statearr_59036_60076[(1)] = (19));

} else {
var statearr_59037_60077 = state_59019__$1;
(statearr_59037_60077[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (25))){
var inst_59009 = (state_59019[(2)]);
var state_59019__$1 = state_59019;
var statearr_59038_60078 = state_59019__$1;
(statearr_59038_60078[(2)] = inst_59009);

(statearr_59038_60078[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (17))){
var inst_58974 = (state_59019[(10)]);
var inst_58983 = cljs.core.first(inst_58974);
var inst_58984 = cljs.core.async.muxch_STAR_(inst_58983);
var inst_58985 = cljs.core.async.close_BANG_(inst_58984);
var inst_58986 = cljs.core.next(inst_58974);
var inst_58960 = inst_58986;
var inst_58961 = null;
var inst_58962 = (0);
var inst_58963 = (0);
var state_59019__$1 = (function (){var statearr_59039 = state_59019;
(statearr_59039[(12)] = inst_58985);

(statearr_59039[(13)] = inst_58960);

(statearr_59039[(14)] = inst_58961);

(statearr_59039[(15)] = inst_58962);

(statearr_59039[(16)] = inst_58963);

return statearr_59039;
})();
var statearr_59040_60079 = state_59019__$1;
(statearr_59040_60079[(2)] = null);

(statearr_59040_60079[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (3))){
var inst_59017 = (state_59019[(2)]);
var state_59019__$1 = state_59019;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59019__$1,inst_59017);
} else {
if((state_val_59020 === (12))){
var inst_58994 = (state_59019[(2)]);
var state_59019__$1 = state_59019;
var statearr_59041_60080 = state_59019__$1;
(statearr_59041_60080[(2)] = inst_58994);

(statearr_59041_60080[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (2))){
var state_59019__$1 = state_59019;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59019__$1,(4),ch);
} else {
if((state_val_59020 === (23))){
var state_59019__$1 = state_59019;
var statearr_59042_60081 = state_59019__$1;
(statearr_59042_60081[(2)] = null);

(statearr_59042_60081[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (19))){
var inst_59000 = (state_59019[(11)]);
var inst_58950 = (state_59019[(8)]);
var inst_59002 = cljs.core.async.muxch_STAR_(inst_59000);
var state_59019__$1 = state_59019;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59019__$1,(22),inst_59002,inst_58950);
} else {
if((state_val_59020 === (11))){
var inst_58960 = (state_59019[(13)]);
var inst_58974 = (state_59019[(10)]);
var inst_58974__$1 = cljs.core.seq(inst_58960);
var state_59019__$1 = (function (){var statearr_59043 = state_59019;
(statearr_59043[(10)] = inst_58974__$1);

return statearr_59043;
})();
if(inst_58974__$1){
var statearr_59044_60083 = state_59019__$1;
(statearr_59044_60083[(1)] = (13));

} else {
var statearr_59045_60084 = state_59019__$1;
(statearr_59045_60084[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (9))){
var inst_58996 = (state_59019[(2)]);
var state_59019__$1 = state_59019;
var statearr_59046_60085 = state_59019__$1;
(statearr_59046_60085[(2)] = inst_58996);

(statearr_59046_60085[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (5))){
var inst_58957 = cljs.core.deref(mults);
var inst_58958 = cljs.core.vals(inst_58957);
var inst_58959 = cljs.core.seq(inst_58958);
var inst_58960 = inst_58959;
var inst_58961 = null;
var inst_58962 = (0);
var inst_58963 = (0);
var state_59019__$1 = (function (){var statearr_59047 = state_59019;
(statearr_59047[(13)] = inst_58960);

(statearr_59047[(14)] = inst_58961);

(statearr_59047[(15)] = inst_58962);

(statearr_59047[(16)] = inst_58963);

return statearr_59047;
})();
var statearr_59048_60086 = state_59019__$1;
(statearr_59048_60086[(2)] = null);

(statearr_59048_60086[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (14))){
var state_59019__$1 = state_59019;
var statearr_59052_60087 = state_59019__$1;
(statearr_59052_60087[(2)] = null);

(statearr_59052_60087[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (16))){
var inst_58974 = (state_59019[(10)]);
var inst_58978 = cljs.core.chunk_first(inst_58974);
var inst_58979 = cljs.core.chunk_rest(inst_58974);
var inst_58980 = cljs.core.count(inst_58978);
var inst_58960 = inst_58979;
var inst_58961 = inst_58978;
var inst_58962 = inst_58980;
var inst_58963 = (0);
var state_59019__$1 = (function (){var statearr_59053 = state_59019;
(statearr_59053[(13)] = inst_58960);

(statearr_59053[(14)] = inst_58961);

(statearr_59053[(15)] = inst_58962);

(statearr_59053[(16)] = inst_58963);

return statearr_59053;
})();
var statearr_59054_60088 = state_59019__$1;
(statearr_59054_60088[(2)] = null);

(statearr_59054_60088[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (10))){
var inst_58961 = (state_59019[(14)]);
var inst_58963 = (state_59019[(16)]);
var inst_58960 = (state_59019[(13)]);
var inst_58962 = (state_59019[(15)]);
var inst_58968 = cljs.core._nth(inst_58961,inst_58963);
var inst_58969 = cljs.core.async.muxch_STAR_(inst_58968);
var inst_58970 = cljs.core.async.close_BANG_(inst_58969);
var inst_58971 = (inst_58963 + (1));
var tmp59049 = inst_58962;
var tmp59050 = inst_58960;
var tmp59051 = inst_58961;
var inst_58960__$1 = tmp59050;
var inst_58961__$1 = tmp59051;
var inst_58962__$1 = tmp59049;
var inst_58963__$1 = inst_58971;
var state_59019__$1 = (function (){var statearr_59055 = state_59019;
(statearr_59055[(17)] = inst_58970);

(statearr_59055[(13)] = inst_58960__$1);

(statearr_59055[(14)] = inst_58961__$1);

(statearr_59055[(15)] = inst_58962__$1);

(statearr_59055[(16)] = inst_58963__$1);

return statearr_59055;
})();
var statearr_59056_60090 = state_59019__$1;
(statearr_59056_60090[(2)] = null);

(statearr_59056_60090[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (18))){
var inst_58989 = (state_59019[(2)]);
var state_59019__$1 = state_59019;
var statearr_59057_60091 = state_59019__$1;
(statearr_59057_60091[(2)] = inst_58989);

(statearr_59057_60091[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59020 === (8))){
var inst_58963 = (state_59019[(16)]);
var inst_58962 = (state_59019[(15)]);
var inst_58965 = (inst_58963 < inst_58962);
var inst_58966 = inst_58965;
var state_59019__$1 = state_59019;
if(cljs.core.truth_(inst_58966)){
var statearr_59058_60092 = state_59019__$1;
(statearr_59058_60092[(1)] = (10));

} else {
var statearr_59059_60093 = state_59019__$1;
(statearr_59059_60093[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__58057__auto__ = null;
var cljs$core$async$state_machine__58057__auto____0 = (function (){
var statearr_59060 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_59060[(0)] = cljs$core$async$state_machine__58057__auto__);

(statearr_59060[(1)] = (1));

return statearr_59060;
});
var cljs$core$async$state_machine__58057__auto____1 = (function (state_59019){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_59019);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e59061){var ex__58060__auto__ = e59061;
var statearr_59062_60094 = state_59019;
(statearr_59062_60094[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_59019[(4)]))){
var statearr_59063_60095 = state_59019;
(statearr_59063_60095[(1)] = cljs.core.first((state_59019[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60096 = state_59019;
state_59019 = G__60096;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$state_machine__58057__auto__ = function(state_59019){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58057__auto____1.call(this,state_59019);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58057__auto____0;
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58057__auto____1;
return cljs$core$async$state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_59064 = f__58128__auto__();
(statearr_59064[(6)] = c__58127__auto___60063);

return statearr_59064;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__59066 = arguments.length;
switch (G__59066) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__59068 = arguments.length;
switch (G__59068) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__59070 = arguments.length;
switch (G__59070) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__58127__auto___60110 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_59113){
var state_val_59114 = (state_59113[(1)]);
if((state_val_59114 === (7))){
var state_59113__$1 = state_59113;
var statearr_59115_60111 = state_59113__$1;
(statearr_59115_60111[(2)] = null);

(statearr_59115_60111[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59114 === (1))){
var state_59113__$1 = state_59113;
var statearr_59116_60112 = state_59113__$1;
(statearr_59116_60112[(2)] = null);

(statearr_59116_60112[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59114 === (4))){
var inst_59074 = (state_59113[(7)]);
var inst_59073 = (state_59113[(8)]);
var inst_59076 = (inst_59074 < inst_59073);
var state_59113__$1 = state_59113;
if(cljs.core.truth_(inst_59076)){
var statearr_59117_60113 = state_59113__$1;
(statearr_59117_60113[(1)] = (6));

} else {
var statearr_59118_60114 = state_59113__$1;
(statearr_59118_60114[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59114 === (15))){
var inst_59099 = (state_59113[(9)]);
var inst_59104 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_59099);
var state_59113__$1 = state_59113;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59113__$1,(17),out,inst_59104);
} else {
if((state_val_59114 === (13))){
var inst_59099 = (state_59113[(9)]);
var inst_59099__$1 = (state_59113[(2)]);
var inst_59100 = cljs.core.some(cljs.core.nil_QMARK_,inst_59099__$1);
var state_59113__$1 = (function (){var statearr_59119 = state_59113;
(statearr_59119[(9)] = inst_59099__$1);

return statearr_59119;
})();
if(cljs.core.truth_(inst_59100)){
var statearr_59120_60116 = state_59113__$1;
(statearr_59120_60116[(1)] = (14));

} else {
var statearr_59121_60117 = state_59113__$1;
(statearr_59121_60117[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59114 === (6))){
var state_59113__$1 = state_59113;
var statearr_59122_60118 = state_59113__$1;
(statearr_59122_60118[(2)] = null);

(statearr_59122_60118[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59114 === (17))){
var inst_59106 = (state_59113[(2)]);
var state_59113__$1 = (function (){var statearr_59124 = state_59113;
(statearr_59124[(10)] = inst_59106);

return statearr_59124;
})();
var statearr_59125_60119 = state_59113__$1;
(statearr_59125_60119[(2)] = null);

(statearr_59125_60119[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59114 === (3))){
var inst_59111 = (state_59113[(2)]);
var state_59113__$1 = state_59113;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59113__$1,inst_59111);
} else {
if((state_val_59114 === (12))){
var _ = (function (){var statearr_59126 = state_59113;
(statearr_59126[(4)] = cljs.core.rest((state_59113[(4)])));

return statearr_59126;
})();
var state_59113__$1 = state_59113;
var ex59123 = (state_59113__$1[(2)]);
var statearr_59127_60120 = state_59113__$1;
(statearr_59127_60120[(5)] = ex59123);


if((ex59123 instanceof Object)){
var statearr_59128_60121 = state_59113__$1;
(statearr_59128_60121[(1)] = (11));

(statearr_59128_60121[(5)] = null);

} else {
throw ex59123;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59114 === (2))){
var inst_59072 = cljs.core.reset_BANG_(dctr,cnt);
var inst_59073 = cnt;
var inst_59074 = (0);
var state_59113__$1 = (function (){var statearr_59129 = state_59113;
(statearr_59129[(11)] = inst_59072);

(statearr_59129[(8)] = inst_59073);

(statearr_59129[(7)] = inst_59074);

return statearr_59129;
})();
var statearr_59130_60122 = state_59113__$1;
(statearr_59130_60122[(2)] = null);

(statearr_59130_60122[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59114 === (11))){
var inst_59078 = (state_59113[(2)]);
var inst_59079 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_59113__$1 = (function (){var statearr_59131 = state_59113;
(statearr_59131[(12)] = inst_59078);

return statearr_59131;
})();
var statearr_59132_60123 = state_59113__$1;
(statearr_59132_60123[(2)] = inst_59079);

(statearr_59132_60123[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59114 === (9))){
var inst_59074 = (state_59113[(7)]);
var _ = (function (){var statearr_59133 = state_59113;
(statearr_59133[(4)] = cljs.core.cons((12),(state_59113[(4)])));

return statearr_59133;
})();
var inst_59085 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_59074) : chs__$1.call(null,inst_59074));
var inst_59086 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_59074) : done.call(null,inst_59074));
var inst_59087 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_59085,inst_59086);
var ___$1 = (function (){var statearr_59134 = state_59113;
(statearr_59134[(4)] = cljs.core.rest((state_59113[(4)])));

return statearr_59134;
})();
var state_59113__$1 = state_59113;
var statearr_59135_60124 = state_59113__$1;
(statearr_59135_60124[(2)] = inst_59087);

(statearr_59135_60124[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59114 === (5))){
var inst_59097 = (state_59113[(2)]);
var state_59113__$1 = (function (){var statearr_59136 = state_59113;
(statearr_59136[(13)] = inst_59097);

return statearr_59136;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59113__$1,(13),dchan);
} else {
if((state_val_59114 === (14))){
var inst_59102 = cljs.core.async.close_BANG_(out);
var state_59113__$1 = state_59113;
var statearr_59137_60127 = state_59113__$1;
(statearr_59137_60127[(2)] = inst_59102);

(statearr_59137_60127[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59114 === (16))){
var inst_59109 = (state_59113[(2)]);
var state_59113__$1 = state_59113;
var statearr_59138_60128 = state_59113__$1;
(statearr_59138_60128[(2)] = inst_59109);

(statearr_59138_60128[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59114 === (10))){
var inst_59074 = (state_59113[(7)]);
var inst_59090 = (state_59113[(2)]);
var inst_59091 = (inst_59074 + (1));
var inst_59074__$1 = inst_59091;
var state_59113__$1 = (function (){var statearr_59139 = state_59113;
(statearr_59139[(14)] = inst_59090);

(statearr_59139[(7)] = inst_59074__$1);

return statearr_59139;
})();
var statearr_59140_60129 = state_59113__$1;
(statearr_59140_60129[(2)] = null);

(statearr_59140_60129[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59114 === (8))){
var inst_59095 = (state_59113[(2)]);
var state_59113__$1 = state_59113;
var statearr_59141_60130 = state_59113__$1;
(statearr_59141_60130[(2)] = inst_59095);

(statearr_59141_60130[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__58057__auto__ = null;
var cljs$core$async$state_machine__58057__auto____0 = (function (){
var statearr_59142 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_59142[(0)] = cljs$core$async$state_machine__58057__auto__);

(statearr_59142[(1)] = (1));

return statearr_59142;
});
var cljs$core$async$state_machine__58057__auto____1 = (function (state_59113){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_59113);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e59143){var ex__58060__auto__ = e59143;
var statearr_59144_60133 = state_59113;
(statearr_59144_60133[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_59113[(4)]))){
var statearr_59145_60134 = state_59113;
(statearr_59145_60134[(1)] = cljs.core.first((state_59113[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60135 = state_59113;
state_59113 = G__60135;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$state_machine__58057__auto__ = function(state_59113){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58057__auto____1.call(this,state_59113);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58057__auto____0;
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58057__auto____1;
return cljs$core$async$state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_59146 = f__58128__auto__();
(statearr_59146[(6)] = c__58127__auto___60110);

return statearr_59146;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__59149 = arguments.length;
switch (G__59149) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__58127__auto___60137 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_59181){
var state_val_59182 = (state_59181[(1)]);
if((state_val_59182 === (7))){
var inst_59160 = (state_59181[(7)]);
var inst_59161 = (state_59181[(8)]);
var inst_59160__$1 = (state_59181[(2)]);
var inst_59161__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_59160__$1,(0),null);
var inst_59162 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_59160__$1,(1),null);
var inst_59163 = (inst_59161__$1 == null);
var state_59181__$1 = (function (){var statearr_59183 = state_59181;
(statearr_59183[(7)] = inst_59160__$1);

(statearr_59183[(8)] = inst_59161__$1);

(statearr_59183[(9)] = inst_59162);

return statearr_59183;
})();
if(cljs.core.truth_(inst_59163)){
var statearr_59184_60141 = state_59181__$1;
(statearr_59184_60141[(1)] = (8));

} else {
var statearr_59185_60142 = state_59181__$1;
(statearr_59185_60142[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59182 === (1))){
var inst_59150 = cljs.core.vec(chs);
var inst_59151 = inst_59150;
var state_59181__$1 = (function (){var statearr_59186 = state_59181;
(statearr_59186[(10)] = inst_59151);

return statearr_59186;
})();
var statearr_59187_60143 = state_59181__$1;
(statearr_59187_60143[(2)] = null);

(statearr_59187_60143[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59182 === (4))){
var inst_59151 = (state_59181[(10)]);
var state_59181__$1 = state_59181;
return cljs.core.async.ioc_alts_BANG_(state_59181__$1,(7),inst_59151);
} else {
if((state_val_59182 === (6))){
var inst_59177 = (state_59181[(2)]);
var state_59181__$1 = state_59181;
var statearr_59188_60144 = state_59181__$1;
(statearr_59188_60144[(2)] = inst_59177);

(statearr_59188_60144[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59182 === (3))){
var inst_59179 = (state_59181[(2)]);
var state_59181__$1 = state_59181;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59181__$1,inst_59179);
} else {
if((state_val_59182 === (2))){
var inst_59151 = (state_59181[(10)]);
var inst_59153 = cljs.core.count(inst_59151);
var inst_59154 = (inst_59153 > (0));
var state_59181__$1 = state_59181;
if(cljs.core.truth_(inst_59154)){
var statearr_59190_60146 = state_59181__$1;
(statearr_59190_60146[(1)] = (4));

} else {
var statearr_59191_60147 = state_59181__$1;
(statearr_59191_60147[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59182 === (11))){
var inst_59151 = (state_59181[(10)]);
var inst_59170 = (state_59181[(2)]);
var tmp59189 = inst_59151;
var inst_59151__$1 = tmp59189;
var state_59181__$1 = (function (){var statearr_59192 = state_59181;
(statearr_59192[(11)] = inst_59170);

(statearr_59192[(10)] = inst_59151__$1);

return statearr_59192;
})();
var statearr_59193_60148 = state_59181__$1;
(statearr_59193_60148[(2)] = null);

(statearr_59193_60148[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59182 === (9))){
var inst_59161 = (state_59181[(8)]);
var state_59181__$1 = state_59181;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59181__$1,(11),out,inst_59161);
} else {
if((state_val_59182 === (5))){
var inst_59175 = cljs.core.async.close_BANG_(out);
var state_59181__$1 = state_59181;
var statearr_59194_60149 = state_59181__$1;
(statearr_59194_60149[(2)] = inst_59175);

(statearr_59194_60149[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59182 === (10))){
var inst_59173 = (state_59181[(2)]);
var state_59181__$1 = state_59181;
var statearr_59195_60150 = state_59181__$1;
(statearr_59195_60150[(2)] = inst_59173);

(statearr_59195_60150[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59182 === (8))){
var inst_59151 = (state_59181[(10)]);
var inst_59160 = (state_59181[(7)]);
var inst_59161 = (state_59181[(8)]);
var inst_59162 = (state_59181[(9)]);
var inst_59165 = (function (){var cs = inst_59151;
var vec__59156 = inst_59160;
var v = inst_59161;
var c = inst_59162;
return (function (p1__59147_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__59147_SHARP_);
});
})();
var inst_59166 = cljs.core.filterv(inst_59165,inst_59151);
var inst_59151__$1 = inst_59166;
var state_59181__$1 = (function (){var statearr_59196 = state_59181;
(statearr_59196[(10)] = inst_59151__$1);

return statearr_59196;
})();
var statearr_59197_60151 = state_59181__$1;
(statearr_59197_60151[(2)] = null);

(statearr_59197_60151[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__58057__auto__ = null;
var cljs$core$async$state_machine__58057__auto____0 = (function (){
var statearr_59198 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_59198[(0)] = cljs$core$async$state_machine__58057__auto__);

(statearr_59198[(1)] = (1));

return statearr_59198;
});
var cljs$core$async$state_machine__58057__auto____1 = (function (state_59181){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_59181);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e59199){var ex__58060__auto__ = e59199;
var statearr_59200_60160 = state_59181;
(statearr_59200_60160[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_59181[(4)]))){
var statearr_59201_60161 = state_59181;
(statearr_59201_60161[(1)] = cljs.core.first((state_59181[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60162 = state_59181;
state_59181 = G__60162;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$state_machine__58057__auto__ = function(state_59181){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58057__auto____1.call(this,state_59181);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58057__auto____0;
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58057__auto____1;
return cljs$core$async$state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_59202 = f__58128__auto__();
(statearr_59202[(6)] = c__58127__auto___60137);

return statearr_59202;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__59204 = arguments.length;
switch (G__59204) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__58127__auto___60172 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_59228){
var state_val_59229 = (state_59228[(1)]);
if((state_val_59229 === (7))){
var inst_59210 = (state_59228[(7)]);
var inst_59210__$1 = (state_59228[(2)]);
var inst_59211 = (inst_59210__$1 == null);
var inst_59212 = cljs.core.not(inst_59211);
var state_59228__$1 = (function (){var statearr_59230 = state_59228;
(statearr_59230[(7)] = inst_59210__$1);

return statearr_59230;
})();
if(inst_59212){
var statearr_59231_60177 = state_59228__$1;
(statearr_59231_60177[(1)] = (8));

} else {
var statearr_59232_60178 = state_59228__$1;
(statearr_59232_60178[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59229 === (1))){
var inst_59205 = (0);
var state_59228__$1 = (function (){var statearr_59233 = state_59228;
(statearr_59233[(8)] = inst_59205);

return statearr_59233;
})();
var statearr_59234_60179 = state_59228__$1;
(statearr_59234_60179[(2)] = null);

(statearr_59234_60179[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59229 === (4))){
var state_59228__$1 = state_59228;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59228__$1,(7),ch);
} else {
if((state_val_59229 === (6))){
var inst_59223 = (state_59228[(2)]);
var state_59228__$1 = state_59228;
var statearr_59235_60186 = state_59228__$1;
(statearr_59235_60186[(2)] = inst_59223);

(statearr_59235_60186[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59229 === (3))){
var inst_59225 = (state_59228[(2)]);
var inst_59226 = cljs.core.async.close_BANG_(out);
var state_59228__$1 = (function (){var statearr_59236 = state_59228;
(statearr_59236[(9)] = inst_59225);

return statearr_59236;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_59228__$1,inst_59226);
} else {
if((state_val_59229 === (2))){
var inst_59205 = (state_59228[(8)]);
var inst_59207 = (inst_59205 < n);
var state_59228__$1 = state_59228;
if(cljs.core.truth_(inst_59207)){
var statearr_59237_60187 = state_59228__$1;
(statearr_59237_60187[(1)] = (4));

} else {
var statearr_59238_60188 = state_59228__$1;
(statearr_59238_60188[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59229 === (11))){
var inst_59205 = (state_59228[(8)]);
var inst_59215 = (state_59228[(2)]);
var inst_59216 = (inst_59205 + (1));
var inst_59205__$1 = inst_59216;
var state_59228__$1 = (function (){var statearr_59239 = state_59228;
(statearr_59239[(10)] = inst_59215);

(statearr_59239[(8)] = inst_59205__$1);

return statearr_59239;
})();
var statearr_59240_60189 = state_59228__$1;
(statearr_59240_60189[(2)] = null);

(statearr_59240_60189[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59229 === (9))){
var state_59228__$1 = state_59228;
var statearr_59241_60190 = state_59228__$1;
(statearr_59241_60190[(2)] = null);

(statearr_59241_60190[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59229 === (5))){
var state_59228__$1 = state_59228;
var statearr_59242_60193 = state_59228__$1;
(statearr_59242_60193[(2)] = null);

(statearr_59242_60193[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59229 === (10))){
var inst_59220 = (state_59228[(2)]);
var state_59228__$1 = state_59228;
var statearr_59243_60194 = state_59228__$1;
(statearr_59243_60194[(2)] = inst_59220);

(statearr_59243_60194[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59229 === (8))){
var inst_59210 = (state_59228[(7)]);
var state_59228__$1 = state_59228;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59228__$1,(11),out,inst_59210);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__58057__auto__ = null;
var cljs$core$async$state_machine__58057__auto____0 = (function (){
var statearr_59244 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_59244[(0)] = cljs$core$async$state_machine__58057__auto__);

(statearr_59244[(1)] = (1));

return statearr_59244;
});
var cljs$core$async$state_machine__58057__auto____1 = (function (state_59228){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_59228);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e59245){var ex__58060__auto__ = e59245;
var statearr_59246_60199 = state_59228;
(statearr_59246_60199[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_59228[(4)]))){
var statearr_59247_60200 = state_59228;
(statearr_59247_60200[(1)] = cljs.core.first((state_59228[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60205 = state_59228;
state_59228 = G__60205;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$state_machine__58057__auto__ = function(state_59228){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58057__auto____1.call(this,state_59228);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58057__auto____0;
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58057__auto____1;
return cljs$core$async$state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_59248 = f__58128__auto__();
(statearr_59248[(6)] = c__58127__auto___60172);

return statearr_59248;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async59253 = (function (f,ch,meta59251,_,fn1,meta59254){
this.f = f;
this.ch = ch;
this.meta59251 = meta59251;
this._ = _;
this.fn1 = fn1;
this.meta59254 = meta59254;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async59253.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_59255,meta59254__$1){
var self__ = this;
var _59255__$1 = this;
return (new cljs.core.async.t_cljs$core$async59253(self__.f,self__.ch,self__.meta59251,self__._,self__.fn1,meta59254__$1));
}));

(cljs.core.async.t_cljs$core$async59253.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_59255){
var self__ = this;
var _59255__$1 = this;
return self__.meta59254;
}));

(cljs.core.async.t_cljs$core$async59253.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59253.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async59253.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async59253.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__59249_SHARP_){
var G__59256 = (((p1__59249_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__59249_SHARP_) : self__.f.call(null,p1__59249_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__59256) : f1.call(null,G__59256));
});
}));

(cljs.core.async.t_cljs$core$async59253.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta59251","meta59251",-1697699895,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async59250","cljs.core.async/t_cljs$core$async59250",900767386,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta59254","meta59254",-1301391440,null)], null);
}));

(cljs.core.async.t_cljs$core$async59253.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async59253.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async59253");

(cljs.core.async.t_cljs$core$async59253.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async59253");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async59253.
 */
cljs.core.async.__GT_t_cljs$core$async59253 = (function cljs$core$async$__GT_t_cljs$core$async59253(f,ch,meta59251,_,fn1,meta59254){
return (new cljs.core.async.t_cljs$core$async59253(f,ch,meta59251,_,fn1,meta59254));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async59250 = (function (f,ch,meta59251){
this.f = f;
this.ch = ch;
this.meta59251 = meta59251;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async59250.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_59252,meta59251__$1){
var self__ = this;
var _59252__$1 = this;
return (new cljs.core.async.t_cljs$core$async59250(self__.f,self__.ch,meta59251__$1));
}));

(cljs.core.async.t_cljs$core$async59250.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_59252){
var self__ = this;
var _59252__$1 = this;
return self__.meta59251;
}));

(cljs.core.async.t_cljs$core$async59250.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59250.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async59250.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async59250.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59250.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async59253(self__.f,self__.ch,self__.meta59251,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5160__auto__ = ret;
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5160__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__59257 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__59257) : self__.f.call(null,G__59257));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async59250.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59250.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async59250.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta59251","meta59251",-1697699895,null)], null);
}));

(cljs.core.async.t_cljs$core$async59250.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async59250.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async59250");

(cljs.core.async.t_cljs$core$async59250.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async59250");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async59250.
 */
cljs.core.async.__GT_t_cljs$core$async59250 = (function cljs$core$async$__GT_t_cljs$core$async59250(f,ch,meta59251){
return (new cljs.core.async.t_cljs$core$async59250(f,ch,meta59251));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async59250(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async59258 = (function (f,ch,meta59259){
this.f = f;
this.ch = ch;
this.meta59259 = meta59259;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async59258.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_59260,meta59259__$1){
var self__ = this;
var _59260__$1 = this;
return (new cljs.core.async.t_cljs$core$async59258(self__.f,self__.ch,meta59259__$1));
}));

(cljs.core.async.t_cljs$core$async59258.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_59260){
var self__ = this;
var _59260__$1 = this;
return self__.meta59259;
}));

(cljs.core.async.t_cljs$core$async59258.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59258.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async59258.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59258.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async59258.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59258.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async59258.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta59259","meta59259",-11984351,null)], null);
}));

(cljs.core.async.t_cljs$core$async59258.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async59258.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async59258");

(cljs.core.async.t_cljs$core$async59258.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async59258");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async59258.
 */
cljs.core.async.__GT_t_cljs$core$async59258 = (function cljs$core$async$__GT_t_cljs$core$async59258(f,ch,meta59259){
return (new cljs.core.async.t_cljs$core$async59258(f,ch,meta59259));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async59258(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async59261 = (function (p,ch,meta59262){
this.p = p;
this.ch = ch;
this.meta59262 = meta59262;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async59261.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_59263,meta59262__$1){
var self__ = this;
var _59263__$1 = this;
return (new cljs.core.async.t_cljs$core$async59261(self__.p,self__.ch,meta59262__$1));
}));

(cljs.core.async.t_cljs$core$async59261.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_59263){
var self__ = this;
var _59263__$1 = this;
return self__.meta59262;
}));

(cljs.core.async.t_cljs$core$async59261.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59261.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async59261.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async59261.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59261.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async59261.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59261.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async59261.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta59262","meta59262",-163322170,null)], null);
}));

(cljs.core.async.t_cljs$core$async59261.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async59261.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async59261");

(cljs.core.async.t_cljs$core$async59261.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async59261");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async59261.
 */
cljs.core.async.__GT_t_cljs$core$async59261 = (function cljs$core$async$__GT_t_cljs$core$async59261(p,ch,meta59262){
return (new cljs.core.async.t_cljs$core$async59261(p,ch,meta59262));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async59261(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__59265 = arguments.length;
switch (G__59265) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__58127__auto___60226 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_59286){
var state_val_59287 = (state_59286[(1)]);
if((state_val_59287 === (7))){
var inst_59282 = (state_59286[(2)]);
var state_59286__$1 = state_59286;
var statearr_59288_60233 = state_59286__$1;
(statearr_59288_60233[(2)] = inst_59282);

(statearr_59288_60233[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59287 === (1))){
var state_59286__$1 = state_59286;
var statearr_59289_60234 = state_59286__$1;
(statearr_59289_60234[(2)] = null);

(statearr_59289_60234[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59287 === (4))){
var inst_59268 = (state_59286[(7)]);
var inst_59268__$1 = (state_59286[(2)]);
var inst_59269 = (inst_59268__$1 == null);
var state_59286__$1 = (function (){var statearr_59290 = state_59286;
(statearr_59290[(7)] = inst_59268__$1);

return statearr_59290;
})();
if(cljs.core.truth_(inst_59269)){
var statearr_59291_60235 = state_59286__$1;
(statearr_59291_60235[(1)] = (5));

} else {
var statearr_59292_60236 = state_59286__$1;
(statearr_59292_60236[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59287 === (6))){
var inst_59268 = (state_59286[(7)]);
var inst_59273 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_59268) : p.call(null,inst_59268));
var state_59286__$1 = state_59286;
if(cljs.core.truth_(inst_59273)){
var statearr_59293_60238 = state_59286__$1;
(statearr_59293_60238[(1)] = (8));

} else {
var statearr_59294_60239 = state_59286__$1;
(statearr_59294_60239[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59287 === (3))){
var inst_59284 = (state_59286[(2)]);
var state_59286__$1 = state_59286;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59286__$1,inst_59284);
} else {
if((state_val_59287 === (2))){
var state_59286__$1 = state_59286;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59286__$1,(4),ch);
} else {
if((state_val_59287 === (11))){
var inst_59276 = (state_59286[(2)]);
var state_59286__$1 = state_59286;
var statearr_59295_60240 = state_59286__$1;
(statearr_59295_60240[(2)] = inst_59276);

(statearr_59295_60240[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59287 === (9))){
var state_59286__$1 = state_59286;
var statearr_59296_60241 = state_59286__$1;
(statearr_59296_60241[(2)] = null);

(statearr_59296_60241[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59287 === (5))){
var inst_59271 = cljs.core.async.close_BANG_(out);
var state_59286__$1 = state_59286;
var statearr_59297_60242 = state_59286__$1;
(statearr_59297_60242[(2)] = inst_59271);

(statearr_59297_60242[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59287 === (10))){
var inst_59279 = (state_59286[(2)]);
var state_59286__$1 = (function (){var statearr_59298 = state_59286;
(statearr_59298[(8)] = inst_59279);

return statearr_59298;
})();
var statearr_59299_60243 = state_59286__$1;
(statearr_59299_60243[(2)] = null);

(statearr_59299_60243[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59287 === (8))){
var inst_59268 = (state_59286[(7)]);
var state_59286__$1 = state_59286;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59286__$1,(11),out,inst_59268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__58057__auto__ = null;
var cljs$core$async$state_machine__58057__auto____0 = (function (){
var statearr_59300 = [null,null,null,null,null,null,null,null,null];
(statearr_59300[(0)] = cljs$core$async$state_machine__58057__auto__);

(statearr_59300[(1)] = (1));

return statearr_59300;
});
var cljs$core$async$state_machine__58057__auto____1 = (function (state_59286){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_59286);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e59301){var ex__58060__auto__ = e59301;
var statearr_59302_60244 = state_59286;
(statearr_59302_60244[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_59286[(4)]))){
var statearr_59303_60245 = state_59286;
(statearr_59303_60245[(1)] = cljs.core.first((state_59286[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60246 = state_59286;
state_59286 = G__60246;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$state_machine__58057__auto__ = function(state_59286){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58057__auto____1.call(this,state_59286);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58057__auto____0;
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58057__auto____1;
return cljs$core$async$state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_59304 = f__58128__auto__();
(statearr_59304[(6)] = c__58127__auto___60226);

return statearr_59304;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__59306 = arguments.length;
switch (G__59306) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__58127__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_59368){
var state_val_59369 = (state_59368[(1)]);
if((state_val_59369 === (7))){
var inst_59364 = (state_59368[(2)]);
var state_59368__$1 = state_59368;
var statearr_59370_60252 = state_59368__$1;
(statearr_59370_60252[(2)] = inst_59364);

(statearr_59370_60252[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (20))){
var inst_59334 = (state_59368[(7)]);
var inst_59345 = (state_59368[(2)]);
var inst_59346 = cljs.core.next(inst_59334);
var inst_59320 = inst_59346;
var inst_59321 = null;
var inst_59322 = (0);
var inst_59323 = (0);
var state_59368__$1 = (function (){var statearr_59371 = state_59368;
(statearr_59371[(8)] = inst_59345);

(statearr_59371[(9)] = inst_59320);

(statearr_59371[(10)] = inst_59321);

(statearr_59371[(11)] = inst_59322);

(statearr_59371[(12)] = inst_59323);

return statearr_59371;
})();
var statearr_59372_60253 = state_59368__$1;
(statearr_59372_60253[(2)] = null);

(statearr_59372_60253[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (1))){
var state_59368__$1 = state_59368;
var statearr_59373_60254 = state_59368__$1;
(statearr_59373_60254[(2)] = null);

(statearr_59373_60254[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (4))){
var inst_59309 = (state_59368[(13)]);
var inst_59309__$1 = (state_59368[(2)]);
var inst_59310 = (inst_59309__$1 == null);
var state_59368__$1 = (function (){var statearr_59374 = state_59368;
(statearr_59374[(13)] = inst_59309__$1);

return statearr_59374;
})();
if(cljs.core.truth_(inst_59310)){
var statearr_59375_60255 = state_59368__$1;
(statearr_59375_60255[(1)] = (5));

} else {
var statearr_59376_60257 = state_59368__$1;
(statearr_59376_60257[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (15))){
var state_59368__$1 = state_59368;
var statearr_59380_60258 = state_59368__$1;
(statearr_59380_60258[(2)] = null);

(statearr_59380_60258[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (21))){
var state_59368__$1 = state_59368;
var statearr_59381_60259 = state_59368__$1;
(statearr_59381_60259[(2)] = null);

(statearr_59381_60259[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (13))){
var inst_59323 = (state_59368[(12)]);
var inst_59320 = (state_59368[(9)]);
var inst_59321 = (state_59368[(10)]);
var inst_59322 = (state_59368[(11)]);
var inst_59330 = (state_59368[(2)]);
var inst_59331 = (inst_59323 + (1));
var tmp59377 = inst_59322;
var tmp59378 = inst_59321;
var tmp59379 = inst_59320;
var inst_59320__$1 = tmp59379;
var inst_59321__$1 = tmp59378;
var inst_59322__$1 = tmp59377;
var inst_59323__$1 = inst_59331;
var state_59368__$1 = (function (){var statearr_59382 = state_59368;
(statearr_59382[(14)] = inst_59330);

(statearr_59382[(9)] = inst_59320__$1);

(statearr_59382[(10)] = inst_59321__$1);

(statearr_59382[(11)] = inst_59322__$1);

(statearr_59382[(12)] = inst_59323__$1);

return statearr_59382;
})();
var statearr_59383_60260 = state_59368__$1;
(statearr_59383_60260[(2)] = null);

(statearr_59383_60260[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (22))){
var state_59368__$1 = state_59368;
var statearr_59384_60261 = state_59368__$1;
(statearr_59384_60261[(2)] = null);

(statearr_59384_60261[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (6))){
var inst_59309 = (state_59368[(13)]);
var inst_59318 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_59309) : f.call(null,inst_59309));
var inst_59319 = cljs.core.seq(inst_59318);
var inst_59320 = inst_59319;
var inst_59321 = null;
var inst_59322 = (0);
var inst_59323 = (0);
var state_59368__$1 = (function (){var statearr_59385 = state_59368;
(statearr_59385[(9)] = inst_59320);

(statearr_59385[(10)] = inst_59321);

(statearr_59385[(11)] = inst_59322);

(statearr_59385[(12)] = inst_59323);

return statearr_59385;
})();
var statearr_59386_60262 = state_59368__$1;
(statearr_59386_60262[(2)] = null);

(statearr_59386_60262[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (17))){
var inst_59334 = (state_59368[(7)]);
var inst_59338 = cljs.core.chunk_first(inst_59334);
var inst_59339 = cljs.core.chunk_rest(inst_59334);
var inst_59340 = cljs.core.count(inst_59338);
var inst_59320 = inst_59339;
var inst_59321 = inst_59338;
var inst_59322 = inst_59340;
var inst_59323 = (0);
var state_59368__$1 = (function (){var statearr_59387 = state_59368;
(statearr_59387[(9)] = inst_59320);

(statearr_59387[(10)] = inst_59321);

(statearr_59387[(11)] = inst_59322);

(statearr_59387[(12)] = inst_59323);

return statearr_59387;
})();
var statearr_59388_60267 = state_59368__$1;
(statearr_59388_60267[(2)] = null);

(statearr_59388_60267[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (3))){
var inst_59366 = (state_59368[(2)]);
var state_59368__$1 = state_59368;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59368__$1,inst_59366);
} else {
if((state_val_59369 === (12))){
var inst_59354 = (state_59368[(2)]);
var state_59368__$1 = state_59368;
var statearr_59389_60268 = state_59368__$1;
(statearr_59389_60268[(2)] = inst_59354);

(statearr_59389_60268[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (2))){
var state_59368__$1 = state_59368;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59368__$1,(4),in$);
} else {
if((state_val_59369 === (23))){
var inst_59362 = (state_59368[(2)]);
var state_59368__$1 = state_59368;
var statearr_59390_60269 = state_59368__$1;
(statearr_59390_60269[(2)] = inst_59362);

(statearr_59390_60269[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (19))){
var inst_59349 = (state_59368[(2)]);
var state_59368__$1 = state_59368;
var statearr_59391_60271 = state_59368__$1;
(statearr_59391_60271[(2)] = inst_59349);

(statearr_59391_60271[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (11))){
var inst_59320 = (state_59368[(9)]);
var inst_59334 = (state_59368[(7)]);
var inst_59334__$1 = cljs.core.seq(inst_59320);
var state_59368__$1 = (function (){var statearr_59392 = state_59368;
(statearr_59392[(7)] = inst_59334__$1);

return statearr_59392;
})();
if(inst_59334__$1){
var statearr_59393_60275 = state_59368__$1;
(statearr_59393_60275[(1)] = (14));

} else {
var statearr_59394_60276 = state_59368__$1;
(statearr_59394_60276[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (9))){
var inst_59356 = (state_59368[(2)]);
var inst_59357 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_59368__$1 = (function (){var statearr_59395 = state_59368;
(statearr_59395[(15)] = inst_59356);

return statearr_59395;
})();
if(cljs.core.truth_(inst_59357)){
var statearr_59396_60277 = state_59368__$1;
(statearr_59396_60277[(1)] = (21));

} else {
var statearr_59397_60278 = state_59368__$1;
(statearr_59397_60278[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (5))){
var inst_59312 = cljs.core.async.close_BANG_(out);
var state_59368__$1 = state_59368;
var statearr_59398_60279 = state_59368__$1;
(statearr_59398_60279[(2)] = inst_59312);

(statearr_59398_60279[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (14))){
var inst_59334 = (state_59368[(7)]);
var inst_59336 = cljs.core.chunked_seq_QMARK_(inst_59334);
var state_59368__$1 = state_59368;
if(inst_59336){
var statearr_59399_60280 = state_59368__$1;
(statearr_59399_60280[(1)] = (17));

} else {
var statearr_59400_60281 = state_59368__$1;
(statearr_59400_60281[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (16))){
var inst_59352 = (state_59368[(2)]);
var state_59368__$1 = state_59368;
var statearr_59401_60282 = state_59368__$1;
(statearr_59401_60282[(2)] = inst_59352);

(statearr_59401_60282[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59369 === (10))){
var inst_59321 = (state_59368[(10)]);
var inst_59323 = (state_59368[(12)]);
var inst_59328 = cljs.core._nth(inst_59321,inst_59323);
var state_59368__$1 = state_59368;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59368__$1,(13),out,inst_59328);
} else {
if((state_val_59369 === (18))){
var inst_59334 = (state_59368[(7)]);
var inst_59343 = cljs.core.first(inst_59334);
var state_59368__$1 = state_59368;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59368__$1,(20),out,inst_59343);
} else {
if((state_val_59369 === (8))){
var inst_59323 = (state_59368[(12)]);
var inst_59322 = (state_59368[(11)]);
var inst_59325 = (inst_59323 < inst_59322);
var inst_59326 = inst_59325;
var state_59368__$1 = state_59368;
if(cljs.core.truth_(inst_59326)){
var statearr_59402_60289 = state_59368__$1;
(statearr_59402_60289[(1)] = (10));

} else {
var statearr_59403_60290 = state_59368__$1;
(statearr_59403_60290[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__58057__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__58057__auto____0 = (function (){
var statearr_59404 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_59404[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__58057__auto__);

(statearr_59404[(1)] = (1));

return statearr_59404;
});
var cljs$core$async$mapcat_STAR__$_state_machine__58057__auto____1 = (function (state_59368){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_59368);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e59405){var ex__58060__auto__ = e59405;
var statearr_59406_60291 = state_59368;
(statearr_59406_60291[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_59368[(4)]))){
var statearr_59407_60292 = state_59368;
(statearr_59407_60292[(1)] = cljs.core.first((state_59368[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60293 = state_59368;
state_59368 = G__60293;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__58057__auto__ = function(state_59368){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__58057__auto____1.call(this,state_59368);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__58057__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__58057__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_59408 = f__58128__auto__();
(statearr_59408[(6)] = c__58127__auto__);

return statearr_59408;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));

return c__58127__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__59410 = arguments.length;
switch (G__59410) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__59412 = arguments.length;
switch (G__59412) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__59414 = arguments.length;
switch (G__59414) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__58127__auto___60297 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_59438){
var state_val_59439 = (state_59438[(1)]);
if((state_val_59439 === (7))){
var inst_59433 = (state_59438[(2)]);
var state_59438__$1 = state_59438;
var statearr_59440_60298 = state_59438__$1;
(statearr_59440_60298[(2)] = inst_59433);

(statearr_59440_60298[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59439 === (1))){
var inst_59415 = null;
var state_59438__$1 = (function (){var statearr_59441 = state_59438;
(statearr_59441[(7)] = inst_59415);

return statearr_59441;
})();
var statearr_59442_60299 = state_59438__$1;
(statearr_59442_60299[(2)] = null);

(statearr_59442_60299[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59439 === (4))){
var inst_59418 = (state_59438[(8)]);
var inst_59418__$1 = (state_59438[(2)]);
var inst_59419 = (inst_59418__$1 == null);
var inst_59420 = cljs.core.not(inst_59419);
var state_59438__$1 = (function (){var statearr_59443 = state_59438;
(statearr_59443[(8)] = inst_59418__$1);

return statearr_59443;
})();
if(inst_59420){
var statearr_59444_60303 = state_59438__$1;
(statearr_59444_60303[(1)] = (5));

} else {
var statearr_59445_60307 = state_59438__$1;
(statearr_59445_60307[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59439 === (6))){
var state_59438__$1 = state_59438;
var statearr_59446_60308 = state_59438__$1;
(statearr_59446_60308[(2)] = null);

(statearr_59446_60308[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59439 === (3))){
var inst_59435 = (state_59438[(2)]);
var inst_59436 = cljs.core.async.close_BANG_(out);
var state_59438__$1 = (function (){var statearr_59447 = state_59438;
(statearr_59447[(9)] = inst_59435);

return statearr_59447;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_59438__$1,inst_59436);
} else {
if((state_val_59439 === (2))){
var state_59438__$1 = state_59438;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59438__$1,(4),ch);
} else {
if((state_val_59439 === (11))){
var inst_59418 = (state_59438[(8)]);
var inst_59427 = (state_59438[(2)]);
var inst_59415 = inst_59418;
var state_59438__$1 = (function (){var statearr_59448 = state_59438;
(statearr_59448[(10)] = inst_59427);

(statearr_59448[(7)] = inst_59415);

return statearr_59448;
})();
var statearr_59449_60309 = state_59438__$1;
(statearr_59449_60309[(2)] = null);

(statearr_59449_60309[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59439 === (9))){
var inst_59418 = (state_59438[(8)]);
var state_59438__$1 = state_59438;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59438__$1,(11),out,inst_59418);
} else {
if((state_val_59439 === (5))){
var inst_59418 = (state_59438[(8)]);
var inst_59415 = (state_59438[(7)]);
var inst_59422 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_59418,inst_59415);
var state_59438__$1 = state_59438;
if(inst_59422){
var statearr_59451_60310 = state_59438__$1;
(statearr_59451_60310[(1)] = (8));

} else {
var statearr_59452_60311 = state_59438__$1;
(statearr_59452_60311[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59439 === (10))){
var inst_59430 = (state_59438[(2)]);
var state_59438__$1 = state_59438;
var statearr_59453_60312 = state_59438__$1;
(statearr_59453_60312[(2)] = inst_59430);

(statearr_59453_60312[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59439 === (8))){
var inst_59415 = (state_59438[(7)]);
var tmp59450 = inst_59415;
var inst_59415__$1 = tmp59450;
var state_59438__$1 = (function (){var statearr_59454 = state_59438;
(statearr_59454[(7)] = inst_59415__$1);

return statearr_59454;
})();
var statearr_59455_60313 = state_59438__$1;
(statearr_59455_60313[(2)] = null);

(statearr_59455_60313[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__58057__auto__ = null;
var cljs$core$async$state_machine__58057__auto____0 = (function (){
var statearr_59456 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_59456[(0)] = cljs$core$async$state_machine__58057__auto__);

(statearr_59456[(1)] = (1));

return statearr_59456;
});
var cljs$core$async$state_machine__58057__auto____1 = (function (state_59438){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_59438);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e59457){var ex__58060__auto__ = e59457;
var statearr_59458_60314 = state_59438;
(statearr_59458_60314[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_59438[(4)]))){
var statearr_59459_60315 = state_59438;
(statearr_59459_60315[(1)] = cljs.core.first((state_59438[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60316 = state_59438;
state_59438 = G__60316;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$state_machine__58057__auto__ = function(state_59438){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58057__auto____1.call(this,state_59438);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58057__auto____0;
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58057__auto____1;
return cljs$core$async$state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_59460 = f__58128__auto__();
(statearr_59460[(6)] = c__58127__auto___60297);

return statearr_59460;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__59462 = arguments.length;
switch (G__59462) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__58127__auto___60324 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_59500){
var state_val_59501 = (state_59500[(1)]);
if((state_val_59501 === (7))){
var inst_59496 = (state_59500[(2)]);
var state_59500__$1 = state_59500;
var statearr_59502_60325 = state_59500__$1;
(statearr_59502_60325[(2)] = inst_59496);

(statearr_59502_60325[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59501 === (1))){
var inst_59463 = (new Array(n));
var inst_59464 = inst_59463;
var inst_59465 = (0);
var state_59500__$1 = (function (){var statearr_59503 = state_59500;
(statearr_59503[(7)] = inst_59464);

(statearr_59503[(8)] = inst_59465);

return statearr_59503;
})();
var statearr_59504_60326 = state_59500__$1;
(statearr_59504_60326[(2)] = null);

(statearr_59504_60326[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59501 === (4))){
var inst_59468 = (state_59500[(9)]);
var inst_59468__$1 = (state_59500[(2)]);
var inst_59469 = (inst_59468__$1 == null);
var inst_59470 = cljs.core.not(inst_59469);
var state_59500__$1 = (function (){var statearr_59505 = state_59500;
(statearr_59505[(9)] = inst_59468__$1);

return statearr_59505;
})();
if(inst_59470){
var statearr_59506_60327 = state_59500__$1;
(statearr_59506_60327[(1)] = (5));

} else {
var statearr_59507_60328 = state_59500__$1;
(statearr_59507_60328[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59501 === (15))){
var inst_59490 = (state_59500[(2)]);
var state_59500__$1 = state_59500;
var statearr_59508_60329 = state_59500__$1;
(statearr_59508_60329[(2)] = inst_59490);

(statearr_59508_60329[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59501 === (13))){
var state_59500__$1 = state_59500;
var statearr_59509_60330 = state_59500__$1;
(statearr_59509_60330[(2)] = null);

(statearr_59509_60330[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59501 === (6))){
var inst_59465 = (state_59500[(8)]);
var inst_59486 = (inst_59465 > (0));
var state_59500__$1 = state_59500;
if(cljs.core.truth_(inst_59486)){
var statearr_59510_60331 = state_59500__$1;
(statearr_59510_60331[(1)] = (12));

} else {
var statearr_59511_60334 = state_59500__$1;
(statearr_59511_60334[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59501 === (3))){
var inst_59498 = (state_59500[(2)]);
var state_59500__$1 = state_59500;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59500__$1,inst_59498);
} else {
if((state_val_59501 === (12))){
var inst_59464 = (state_59500[(7)]);
var inst_59488 = cljs.core.vec(inst_59464);
var state_59500__$1 = state_59500;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59500__$1,(15),out,inst_59488);
} else {
if((state_val_59501 === (2))){
var state_59500__$1 = state_59500;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59500__$1,(4),ch);
} else {
if((state_val_59501 === (11))){
var inst_59480 = (state_59500[(2)]);
var inst_59481 = (new Array(n));
var inst_59464 = inst_59481;
var inst_59465 = (0);
var state_59500__$1 = (function (){var statearr_59512 = state_59500;
(statearr_59512[(10)] = inst_59480);

(statearr_59512[(7)] = inst_59464);

(statearr_59512[(8)] = inst_59465);

return statearr_59512;
})();
var statearr_59513_60339 = state_59500__$1;
(statearr_59513_60339[(2)] = null);

(statearr_59513_60339[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59501 === (9))){
var inst_59464 = (state_59500[(7)]);
var inst_59478 = cljs.core.vec(inst_59464);
var state_59500__$1 = state_59500;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59500__$1,(11),out,inst_59478);
} else {
if((state_val_59501 === (5))){
var inst_59464 = (state_59500[(7)]);
var inst_59465 = (state_59500[(8)]);
var inst_59468 = (state_59500[(9)]);
var inst_59473 = (state_59500[(11)]);
var inst_59472 = (inst_59464[inst_59465] = inst_59468);
var inst_59473__$1 = (inst_59465 + (1));
var inst_59474 = (inst_59473__$1 < n);
var state_59500__$1 = (function (){var statearr_59514 = state_59500;
(statearr_59514[(12)] = inst_59472);

(statearr_59514[(11)] = inst_59473__$1);

return statearr_59514;
})();
if(cljs.core.truth_(inst_59474)){
var statearr_59515_60340 = state_59500__$1;
(statearr_59515_60340[(1)] = (8));

} else {
var statearr_59516_60341 = state_59500__$1;
(statearr_59516_60341[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59501 === (14))){
var inst_59493 = (state_59500[(2)]);
var inst_59494 = cljs.core.async.close_BANG_(out);
var state_59500__$1 = (function (){var statearr_59518 = state_59500;
(statearr_59518[(13)] = inst_59493);

return statearr_59518;
})();
var statearr_59519_60342 = state_59500__$1;
(statearr_59519_60342[(2)] = inst_59494);

(statearr_59519_60342[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59501 === (10))){
var inst_59484 = (state_59500[(2)]);
var state_59500__$1 = state_59500;
var statearr_59520_60343 = state_59500__$1;
(statearr_59520_60343[(2)] = inst_59484);

(statearr_59520_60343[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59501 === (8))){
var inst_59464 = (state_59500[(7)]);
var inst_59473 = (state_59500[(11)]);
var tmp59517 = inst_59464;
var inst_59464__$1 = tmp59517;
var inst_59465 = inst_59473;
var state_59500__$1 = (function (){var statearr_59521 = state_59500;
(statearr_59521[(7)] = inst_59464__$1);

(statearr_59521[(8)] = inst_59465);

return statearr_59521;
})();
var statearr_59522_60344 = state_59500__$1;
(statearr_59522_60344[(2)] = null);

(statearr_59522_60344[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__58057__auto__ = null;
var cljs$core$async$state_machine__58057__auto____0 = (function (){
var statearr_59523 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_59523[(0)] = cljs$core$async$state_machine__58057__auto__);

(statearr_59523[(1)] = (1));

return statearr_59523;
});
var cljs$core$async$state_machine__58057__auto____1 = (function (state_59500){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_59500);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e59524){var ex__58060__auto__ = e59524;
var statearr_59525_60349 = state_59500;
(statearr_59525_60349[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_59500[(4)]))){
var statearr_59526_60350 = state_59500;
(statearr_59526_60350[(1)] = cljs.core.first((state_59500[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60353 = state_59500;
state_59500 = G__60353;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$state_machine__58057__auto__ = function(state_59500){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58057__auto____1.call(this,state_59500);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58057__auto____0;
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58057__auto____1;
return cljs$core$async$state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_59527 = f__58128__auto__();
(statearr_59527[(6)] = c__58127__auto___60324);

return statearr_59527;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__59529 = arguments.length;
switch (G__59529) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__58127__auto___60359 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58128__auto__ = (function (){var switch__58056__auto__ = (function (state_59574){
var state_val_59575 = (state_59574[(1)]);
if((state_val_59575 === (7))){
var inst_59570 = (state_59574[(2)]);
var state_59574__$1 = state_59574;
var statearr_59576_60360 = state_59574__$1;
(statearr_59576_60360[(2)] = inst_59570);

(statearr_59576_60360[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (1))){
var inst_59530 = [];
var inst_59531 = inst_59530;
var inst_59532 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_59574__$1 = (function (){var statearr_59577 = state_59574;
(statearr_59577[(7)] = inst_59531);

(statearr_59577[(8)] = inst_59532);

return statearr_59577;
})();
var statearr_59578_60365 = state_59574__$1;
(statearr_59578_60365[(2)] = null);

(statearr_59578_60365[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (4))){
var inst_59535 = (state_59574[(9)]);
var inst_59535__$1 = (state_59574[(2)]);
var inst_59536 = (inst_59535__$1 == null);
var inst_59537 = cljs.core.not(inst_59536);
var state_59574__$1 = (function (){var statearr_59579 = state_59574;
(statearr_59579[(9)] = inst_59535__$1);

return statearr_59579;
})();
if(inst_59537){
var statearr_59580_60366 = state_59574__$1;
(statearr_59580_60366[(1)] = (5));

} else {
var statearr_59581_60368 = state_59574__$1;
(statearr_59581_60368[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (15))){
var inst_59531 = (state_59574[(7)]);
var inst_59562 = cljs.core.vec(inst_59531);
var state_59574__$1 = state_59574;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59574__$1,(18),out,inst_59562);
} else {
if((state_val_59575 === (13))){
var inst_59557 = (state_59574[(2)]);
var state_59574__$1 = state_59574;
var statearr_59582_60369 = state_59574__$1;
(statearr_59582_60369[(2)] = inst_59557);

(statearr_59582_60369[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (6))){
var inst_59531 = (state_59574[(7)]);
var inst_59559 = inst_59531.length;
var inst_59560 = (inst_59559 > (0));
var state_59574__$1 = state_59574;
if(cljs.core.truth_(inst_59560)){
var statearr_59583_60370 = state_59574__$1;
(statearr_59583_60370[(1)] = (15));

} else {
var statearr_59584_60371 = state_59574__$1;
(statearr_59584_60371[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (17))){
var inst_59567 = (state_59574[(2)]);
var inst_59568 = cljs.core.async.close_BANG_(out);
var state_59574__$1 = (function (){var statearr_59585 = state_59574;
(statearr_59585[(10)] = inst_59567);

return statearr_59585;
})();
var statearr_59586_60372 = state_59574__$1;
(statearr_59586_60372[(2)] = inst_59568);

(statearr_59586_60372[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (3))){
var inst_59572 = (state_59574[(2)]);
var state_59574__$1 = state_59574;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59574__$1,inst_59572);
} else {
if((state_val_59575 === (12))){
var inst_59531 = (state_59574[(7)]);
var inst_59550 = cljs.core.vec(inst_59531);
var state_59574__$1 = state_59574;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59574__$1,(14),out,inst_59550);
} else {
if((state_val_59575 === (2))){
var state_59574__$1 = state_59574;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59574__$1,(4),ch);
} else {
if((state_val_59575 === (11))){
var inst_59531 = (state_59574[(7)]);
var inst_59535 = (state_59574[(9)]);
var inst_59539 = (state_59574[(11)]);
var inst_59547 = inst_59531.push(inst_59535);
var tmp59587 = inst_59531;
var inst_59531__$1 = tmp59587;
var inst_59532 = inst_59539;
var state_59574__$1 = (function (){var statearr_59588 = state_59574;
(statearr_59588[(12)] = inst_59547);

(statearr_59588[(7)] = inst_59531__$1);

(statearr_59588[(8)] = inst_59532);

return statearr_59588;
})();
var statearr_59589_60377 = state_59574__$1;
(statearr_59589_60377[(2)] = null);

(statearr_59589_60377[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (9))){
var inst_59532 = (state_59574[(8)]);
var inst_59543 = cljs.core.keyword_identical_QMARK_(inst_59532,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_59574__$1 = state_59574;
var statearr_59590_60378 = state_59574__$1;
(statearr_59590_60378[(2)] = inst_59543);

(statearr_59590_60378[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (5))){
var inst_59535 = (state_59574[(9)]);
var inst_59539 = (state_59574[(11)]);
var inst_59532 = (state_59574[(8)]);
var inst_59540 = (state_59574[(13)]);
var inst_59539__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_59535) : f.call(null,inst_59535));
var inst_59540__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_59539__$1,inst_59532);
var state_59574__$1 = (function (){var statearr_59591 = state_59574;
(statearr_59591[(11)] = inst_59539__$1);

(statearr_59591[(13)] = inst_59540__$1);

return statearr_59591;
})();
if(inst_59540__$1){
var statearr_59592_60383 = state_59574__$1;
(statearr_59592_60383[(1)] = (8));

} else {
var statearr_59593_60384 = state_59574__$1;
(statearr_59593_60384[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (14))){
var inst_59535 = (state_59574[(9)]);
var inst_59539 = (state_59574[(11)]);
var inst_59552 = (state_59574[(2)]);
var inst_59553 = [];
var inst_59554 = inst_59553.push(inst_59535);
var inst_59531 = inst_59553;
var inst_59532 = inst_59539;
var state_59574__$1 = (function (){var statearr_59594 = state_59574;
(statearr_59594[(14)] = inst_59552);

(statearr_59594[(15)] = inst_59554);

(statearr_59594[(7)] = inst_59531);

(statearr_59594[(8)] = inst_59532);

return statearr_59594;
})();
var statearr_59595_60389 = state_59574__$1;
(statearr_59595_60389[(2)] = null);

(statearr_59595_60389[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (16))){
var state_59574__$1 = state_59574;
var statearr_59596_60390 = state_59574__$1;
(statearr_59596_60390[(2)] = null);

(statearr_59596_60390[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (10))){
var inst_59545 = (state_59574[(2)]);
var state_59574__$1 = state_59574;
if(cljs.core.truth_(inst_59545)){
var statearr_59597_60393 = state_59574__$1;
(statearr_59597_60393[(1)] = (11));

} else {
var statearr_59598_60394 = state_59574__$1;
(statearr_59598_60394[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (18))){
var inst_59564 = (state_59574[(2)]);
var state_59574__$1 = state_59574;
var statearr_59599_60395 = state_59574__$1;
(statearr_59599_60395[(2)] = inst_59564);

(statearr_59599_60395[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (8))){
var inst_59540 = (state_59574[(13)]);
var state_59574__$1 = state_59574;
var statearr_59600_60396 = state_59574__$1;
(statearr_59600_60396[(2)] = inst_59540);

(statearr_59600_60396[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__58057__auto__ = null;
var cljs$core$async$state_machine__58057__auto____0 = (function (){
var statearr_59601 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_59601[(0)] = cljs$core$async$state_machine__58057__auto__);

(statearr_59601[(1)] = (1));

return statearr_59601;
});
var cljs$core$async$state_machine__58057__auto____1 = (function (state_59574){
while(true){
var ret_value__58058__auto__ = (function (){try{while(true){
var result__58059__auto__ = switch__58056__auto__(state_59574);
if(cljs.core.keyword_identical_QMARK_(result__58059__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58059__auto__;
}
break;
}
}catch (e59602){var ex__58060__auto__ = e59602;
var statearr_59603_60401 = state_59574;
(statearr_59603_60401[(2)] = ex__58060__auto__);


if(cljs.core.seq((state_59574[(4)]))){
var statearr_59604_60402 = state_59574;
(statearr_59604_60402[(1)] = cljs.core.first((state_59574[(4)])));

} else {
throw ex__58060__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58058__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60403 = state_59574;
state_59574 = G__60403;
continue;
} else {
return ret_value__58058__auto__;
}
break;
}
});
cljs$core$async$state_machine__58057__auto__ = function(state_59574){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58057__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58057__auto____1.call(this,state_59574);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58057__auto____0;
cljs$core$async$state_machine__58057__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58057__auto____1;
return cljs$core$async$state_machine__58057__auto__;
})()
})();
var state__58129__auto__ = (function (){var statearr_59605 = f__58128__auto__();
(statearr_59605[(6)] = c__58127__auto___60359);

return statearr_59605;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58129__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
