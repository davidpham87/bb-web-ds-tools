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
cljs.core.async.t_cljs$core$async58149 = (function (f,blockable,meta58150){
this.f = f;
this.blockable = blockable;
this.meta58150 = meta58150;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async58149.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_58151,meta58150__$1){
var self__ = this;
var _58151__$1 = this;
return (new cljs.core.async.t_cljs$core$async58149(self__.f,self__.blockable,meta58150__$1));
}));

(cljs.core.async.t_cljs$core$async58149.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_58151){
var self__ = this;
var _58151__$1 = this;
return self__.meta58150;
}));

(cljs.core.async.t_cljs$core$async58149.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58149.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async58149.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async58149.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async58149.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta58150","meta58150",589568031,null)], null);
}));

(cljs.core.async.t_cljs$core$async58149.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async58149.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async58149");

(cljs.core.async.t_cljs$core$async58149.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async58149");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async58149.
 */
cljs.core.async.__GT_t_cljs$core$async58149 = (function cljs$core$async$__GT_t_cljs$core$async58149(f,blockable,meta58150){
return (new cljs.core.async.t_cljs$core$async58149(f,blockable,meta58150));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__58148 = arguments.length;
switch (G__58148) {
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
return (new cljs.core.async.t_cljs$core$async58149(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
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
var G__58154 = arguments.length;
switch (G__58154) {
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
var G__58156 = arguments.length;
switch (G__58156) {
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
var G__58158 = arguments.length;
switch (G__58158) {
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
var val_59589 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_59589) : fn1.call(null,val_59589));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_59589) : fn1.call(null,val_59589));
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
var G__58160 = arguments.length;
switch (G__58160) {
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
var n__5762__auto___59591 = n;
var x_59592 = (0);
while(true){
if((x_59592 < n__5762__auto___59591)){
(a[x_59592] = x_59592);

var G__59593 = (x_59592 + (1));
x_59592 = G__59593;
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
cljs.core.async.t_cljs$core$async58161 = (function (flag,meta58162){
this.flag = flag;
this.meta58162 = meta58162;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async58161.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_58163,meta58162__$1){
var self__ = this;
var _58163__$1 = this;
return (new cljs.core.async.t_cljs$core$async58161(self__.flag,meta58162__$1));
}));

(cljs.core.async.t_cljs$core$async58161.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_58163){
var self__ = this;
var _58163__$1 = this;
return self__.meta58162;
}));

(cljs.core.async.t_cljs$core$async58161.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58161.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async58161.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async58161.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async58161.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta58162","meta58162",1318686664,null)], null);
}));

(cljs.core.async.t_cljs$core$async58161.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async58161.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async58161");

(cljs.core.async.t_cljs$core$async58161.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async58161");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async58161.
 */
cljs.core.async.__GT_t_cljs$core$async58161 = (function cljs$core$async$__GT_t_cljs$core$async58161(flag,meta58162){
return (new cljs.core.async.t_cljs$core$async58161(flag,meta58162));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async58161(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async58164 = (function (flag,cb,meta58165){
this.flag = flag;
this.cb = cb;
this.meta58165 = meta58165;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async58164.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_58166,meta58165__$1){
var self__ = this;
var _58166__$1 = this;
return (new cljs.core.async.t_cljs$core$async58164(self__.flag,self__.cb,meta58165__$1));
}));

(cljs.core.async.t_cljs$core$async58164.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_58166){
var self__ = this;
var _58166__$1 = this;
return self__.meta58165;
}));

(cljs.core.async.t_cljs$core$async58164.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58164.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async58164.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async58164.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async58164.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta58165","meta58165",-1390439884,null)], null);
}));

(cljs.core.async.t_cljs$core$async58164.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async58164.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async58164");

(cljs.core.async.t_cljs$core$async58164.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async58164");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async58164.
 */
cljs.core.async.__GT_t_cljs$core$async58164 = (function cljs$core$async$__GT_t_cljs$core$async58164(flag,cb,meta58165){
return (new cljs.core.async.t_cljs$core$async58164(flag,cb,meta58165));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async58164(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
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
var port_59604 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,i);
if(cljs.core.vector_QMARK_(port_59604)){
if((!(((port_59604.cljs$core$IFn$_invoke$arity$1 ? port_59604.cljs$core$IFn$_invoke$arity$1((1)) : port_59604.call(null,(1))) == null)))){
} else {
throw (new Error((""+"Assert failed: "+"can't put nil on channel"+"\n"+"(some? (port 1))")));
}
} else {
}

var G__59605 = (i + (1));
i = G__59605;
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
return (function (p1__58167_SHARP_){
var G__58169 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__58167_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__58169) : fret.call(null,G__58169));
});})(i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__58168_SHARP_){
var G__58170 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__58168_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__58170) : fret.call(null,G__58170));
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
var G__59607 = (i + (1));
i = G__59607;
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
var len__5897__auto___59609 = arguments.length;
var i__5898__auto___59610 = (0);
while(true){
if((i__5898__auto___59610 < len__5897__auto___59609)){
args__5903__auto__.push((arguments[i__5898__auto___59610]));

var G__59611 = (i__5898__auto___59610 + (1));
i__5898__auto___59610 = G__59611;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__58173){
var map__58174 = p__58173;
var map__58174__$1 = cljs.core.__destructure_map(map__58174);
var opts = map__58174__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq58171){
var G__58172 = cljs.core.first(seq58171);
var seq58171__$1 = cljs.core.next(seq58171);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__58172,seq58171__$1);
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
var G__58176 = arguments.length;
switch (G__58176) {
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
var c__58090__auto___59613 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_58200){
var state_val_58201 = (state_58200[(1)]);
if((state_val_58201 === (7))){
var inst_58196 = (state_58200[(2)]);
var state_58200__$1 = state_58200;
var statearr_58202_59614 = state_58200__$1;
(statearr_58202_59614[(2)] = inst_58196);

(statearr_58202_59614[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58201 === (1))){
var state_58200__$1 = state_58200;
var statearr_58203_59615 = state_58200__$1;
(statearr_58203_59615[(2)] = null);

(statearr_58203_59615[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58201 === (4))){
var inst_58179 = (state_58200[(7)]);
var inst_58179__$1 = (state_58200[(2)]);
var inst_58180 = (inst_58179__$1 == null);
var state_58200__$1 = (function (){var statearr_58204 = state_58200;
(statearr_58204[(7)] = inst_58179__$1);

return statearr_58204;
})();
if(cljs.core.truth_(inst_58180)){
var statearr_58205_59616 = state_58200__$1;
(statearr_58205_59616[(1)] = (5));

} else {
var statearr_58206_59617 = state_58200__$1;
(statearr_58206_59617[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58201 === (13))){
var state_58200__$1 = state_58200;
var statearr_58207_59618 = state_58200__$1;
(statearr_58207_59618[(2)] = null);

(statearr_58207_59618[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58201 === (6))){
var inst_58179 = (state_58200[(7)]);
var state_58200__$1 = state_58200;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58200__$1,(11),to,inst_58179);
} else {
if((state_val_58201 === (3))){
var inst_58198 = (state_58200[(2)]);
var state_58200__$1 = state_58200;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58200__$1,inst_58198);
} else {
if((state_val_58201 === (12))){
var state_58200__$1 = state_58200;
var statearr_58208_59619 = state_58200__$1;
(statearr_58208_59619[(2)] = null);

(statearr_58208_59619[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58201 === (2))){
var state_58200__$1 = state_58200;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58200__$1,(4),from);
} else {
if((state_val_58201 === (11))){
var inst_58189 = (state_58200[(2)]);
var state_58200__$1 = state_58200;
if(cljs.core.truth_(inst_58189)){
var statearr_58209_59620 = state_58200__$1;
(statearr_58209_59620[(1)] = (12));

} else {
var statearr_58210_59621 = state_58200__$1;
(statearr_58210_59621[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58201 === (9))){
var state_58200__$1 = state_58200;
var statearr_58211_59622 = state_58200__$1;
(statearr_58211_59622[(2)] = null);

(statearr_58211_59622[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58201 === (5))){
var state_58200__$1 = state_58200;
if(cljs.core.truth_(close_QMARK_)){
var statearr_58212_59623 = state_58200__$1;
(statearr_58212_59623[(1)] = (8));

} else {
var statearr_58213_59624 = state_58200__$1;
(statearr_58213_59624[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58201 === (14))){
var inst_58194 = (state_58200[(2)]);
var state_58200__$1 = state_58200;
var statearr_58214_59625 = state_58200__$1;
(statearr_58214_59625[(2)] = inst_58194);

(statearr_58214_59625[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58201 === (10))){
var inst_58186 = (state_58200[(2)]);
var state_58200__$1 = state_58200;
var statearr_58215_59626 = state_58200__$1;
(statearr_58215_59626[(2)] = inst_58186);

(statearr_58215_59626[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58201 === (8))){
var inst_58183 = cljs.core.async.close_BANG_(to);
var state_58200__$1 = state_58200;
var statearr_58216_59627 = state_58200__$1;
(statearr_58216_59627[(2)] = inst_58183);

(statearr_58216_59627[(1)] = (10));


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
var cljs$core$async$state_machine__58020__auto__ = null;
var cljs$core$async$state_machine__58020__auto____0 = (function (){
var statearr_58217 = [null,null,null,null,null,null,null,null];
(statearr_58217[(0)] = cljs$core$async$state_machine__58020__auto__);

(statearr_58217[(1)] = (1));

return statearr_58217;
});
var cljs$core$async$state_machine__58020__auto____1 = (function (state_58200){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_58200);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e58218){var ex__58023__auto__ = e58218;
var statearr_58219_59628 = state_58200;
(statearr_58219_59628[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_58200[(4)]))){
var statearr_58220_59629 = state_58200;
(statearr_58220_59629[(1)] = cljs.core.first((state_58200[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59630 = state_58200;
state_58200 = G__59630;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$state_machine__58020__auto__ = function(state_58200){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58020__auto____1.call(this,state_58200);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58020__auto____0;
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58020__auto____1;
return cljs$core$async$state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_58221 = f__58091__auto__();
(statearr_58221[(6)] = c__58090__auto___59613);

return statearr_58221;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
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
var process__$1 = (function (p__58222){
var vec__58223 = p__58222;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__58223,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__58223,(1),null);
var job = vec__58223;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__58090__auto___59632 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_58230){
var state_val_58231 = (state_58230[(1)]);
if((state_val_58231 === (1))){
var state_58230__$1 = state_58230;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58230__$1,(2),res,v);
} else {
if((state_val_58231 === (2))){
var inst_58227 = (state_58230[(2)]);
var inst_58228 = cljs.core.async.close_BANG_(res);
var state_58230__$1 = (function (){var statearr_58232 = state_58230;
(statearr_58232[(7)] = inst_58227);

return statearr_58232;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_58230__$1,inst_58228);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____0 = (function (){
var statearr_58233 = [null,null,null,null,null,null,null,null];
(statearr_58233[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__);

(statearr_58233[(1)] = (1));

return statearr_58233;
});
var cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____1 = (function (state_58230){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_58230);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e58234){var ex__58023__auto__ = e58234;
var statearr_58235_59638 = state_58230;
(statearr_58235_59638[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_58230[(4)]))){
var statearr_58236_59639 = state_58230;
(statearr_58236_59639[(1)] = cljs.core.first((state_58230[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59640 = state_58230;
state_58230 = G__59640;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__ = function(state_58230){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____1.call(this,state_58230);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_58237 = f__58091__auto__();
(statearr_58237[(6)] = c__58090__auto___59632);

return statearr_58237;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__58238){
var vec__58239 = p__58238;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__58239,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__58239,(1),null);
var job = vec__58239;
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
var n__5762__auto___59641 = n;
var __59642 = (0);
while(true){
if((__59642 < n__5762__auto___59641)){
var G__58242_59643 = type;
var G__58242_59644__$1 = (((G__58242_59643 instanceof cljs.core.Keyword))?G__58242_59643.fqn:null);
switch (G__58242_59644__$1) {
case "compute":
var c__58090__auto___59646 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__59642,c__58090__auto___59646,G__58242_59643,G__58242_59644__$1,n__5762__auto___59641,jobs,results,process__$1,async){
return (function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = ((function (__59642,c__58090__auto___59646,G__58242_59643,G__58242_59644__$1,n__5762__auto___59641,jobs,results,process__$1,async){
return (function (state_58255){
var state_val_58256 = (state_58255[(1)]);
if((state_val_58256 === (1))){
var state_58255__$1 = state_58255;
var statearr_58257_59648 = state_58255__$1;
(statearr_58257_59648[(2)] = null);

(statearr_58257_59648[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58256 === (2))){
var state_58255__$1 = state_58255;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58255__$1,(4),jobs);
} else {
if((state_val_58256 === (3))){
var inst_58253 = (state_58255[(2)]);
var state_58255__$1 = state_58255;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58255__$1,inst_58253);
} else {
if((state_val_58256 === (4))){
var inst_58245 = (state_58255[(2)]);
var inst_58246 = process__$1(inst_58245);
var state_58255__$1 = state_58255;
if(cljs.core.truth_(inst_58246)){
var statearr_58258_59649 = state_58255__$1;
(statearr_58258_59649[(1)] = (5));

} else {
var statearr_58259_59650 = state_58255__$1;
(statearr_58259_59650[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58256 === (5))){
var state_58255__$1 = state_58255;
var statearr_58260_59651 = state_58255__$1;
(statearr_58260_59651[(2)] = null);

(statearr_58260_59651[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58256 === (6))){
var state_58255__$1 = state_58255;
var statearr_58261_59652 = state_58255__$1;
(statearr_58261_59652[(2)] = null);

(statearr_58261_59652[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58256 === (7))){
var inst_58251 = (state_58255[(2)]);
var state_58255__$1 = state_58255;
var statearr_58262_59653 = state_58255__$1;
(statearr_58262_59653[(2)] = inst_58251);

(statearr_58262_59653[(1)] = (3));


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
});})(__59642,c__58090__auto___59646,G__58242_59643,G__58242_59644__$1,n__5762__auto___59641,jobs,results,process__$1,async))
;
return ((function (__59642,switch__58019__auto__,c__58090__auto___59646,G__58242_59643,G__58242_59644__$1,n__5762__auto___59641,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____0 = (function (){
var statearr_58263 = [null,null,null,null,null,null,null];
(statearr_58263[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__);

(statearr_58263[(1)] = (1));

return statearr_58263;
});
var cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____1 = (function (state_58255){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_58255);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e58264){var ex__58023__auto__ = e58264;
var statearr_58265_59655 = state_58255;
(statearr_58265_59655[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_58255[(4)]))){
var statearr_58266_59656 = state_58255;
(statearr_58266_59656[(1)] = cljs.core.first((state_58255[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59657 = state_58255;
state_58255 = G__59657;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__ = function(state_58255){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____1.call(this,state_58255);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__;
})()
;})(__59642,switch__58019__auto__,c__58090__auto___59646,G__58242_59643,G__58242_59644__$1,n__5762__auto___59641,jobs,results,process__$1,async))
})();
var state__58092__auto__ = (function (){var statearr_58267 = f__58091__auto__();
(statearr_58267[(6)] = c__58090__auto___59646);

return statearr_58267;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
});})(__59642,c__58090__auto___59646,G__58242_59643,G__58242_59644__$1,n__5762__auto___59641,jobs,results,process__$1,async))
);


break;
case "async":
var c__58090__auto___59658 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__59642,c__58090__auto___59658,G__58242_59643,G__58242_59644__$1,n__5762__auto___59641,jobs,results,process__$1,async){
return (function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = ((function (__59642,c__58090__auto___59658,G__58242_59643,G__58242_59644__$1,n__5762__auto___59641,jobs,results,process__$1,async){
return (function (state_58280){
var state_val_58281 = (state_58280[(1)]);
if((state_val_58281 === (1))){
var state_58280__$1 = state_58280;
var statearr_58282_59659 = state_58280__$1;
(statearr_58282_59659[(2)] = null);

(statearr_58282_59659[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58281 === (2))){
var state_58280__$1 = state_58280;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58280__$1,(4),jobs);
} else {
if((state_val_58281 === (3))){
var inst_58278 = (state_58280[(2)]);
var state_58280__$1 = state_58280;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58280__$1,inst_58278);
} else {
if((state_val_58281 === (4))){
var inst_58270 = (state_58280[(2)]);
var inst_58271 = async(inst_58270);
var state_58280__$1 = state_58280;
if(cljs.core.truth_(inst_58271)){
var statearr_58283_59660 = state_58280__$1;
(statearr_58283_59660[(1)] = (5));

} else {
var statearr_58284_59661 = state_58280__$1;
(statearr_58284_59661[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58281 === (5))){
var state_58280__$1 = state_58280;
var statearr_58285_59662 = state_58280__$1;
(statearr_58285_59662[(2)] = null);

(statearr_58285_59662[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58281 === (6))){
var state_58280__$1 = state_58280;
var statearr_58286_59663 = state_58280__$1;
(statearr_58286_59663[(2)] = null);

(statearr_58286_59663[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58281 === (7))){
var inst_58276 = (state_58280[(2)]);
var state_58280__$1 = state_58280;
var statearr_58287_59664 = state_58280__$1;
(statearr_58287_59664[(2)] = inst_58276);

(statearr_58287_59664[(1)] = (3));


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
});})(__59642,c__58090__auto___59658,G__58242_59643,G__58242_59644__$1,n__5762__auto___59641,jobs,results,process__$1,async))
;
return ((function (__59642,switch__58019__auto__,c__58090__auto___59658,G__58242_59643,G__58242_59644__$1,n__5762__auto___59641,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____0 = (function (){
var statearr_58288 = [null,null,null,null,null,null,null];
(statearr_58288[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__);

(statearr_58288[(1)] = (1));

return statearr_58288;
});
var cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____1 = (function (state_58280){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_58280);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e58289){var ex__58023__auto__ = e58289;
var statearr_58290_59665 = state_58280;
(statearr_58290_59665[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_58280[(4)]))){
var statearr_58291_59666 = state_58280;
(statearr_58291_59666[(1)] = cljs.core.first((state_58280[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59667 = state_58280;
state_58280 = G__59667;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__ = function(state_58280){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____1.call(this,state_58280);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__;
})()
;})(__59642,switch__58019__auto__,c__58090__auto___59658,G__58242_59643,G__58242_59644__$1,n__5762__auto___59641,jobs,results,process__$1,async))
})();
var state__58092__auto__ = (function (){var statearr_58292 = f__58091__auto__();
(statearr_58292[(6)] = c__58090__auto___59658);

return statearr_58292;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
});})(__59642,c__58090__auto___59658,G__58242_59643,G__58242_59644__$1,n__5762__auto___59641,jobs,results,process__$1,async))
);


break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__58242_59644__$1))));

}

var G__59668 = (__59642 + (1));
__59642 = G__59668;
continue;
} else {
}
break;
}

var c__58090__auto___59669 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_58314){
var state_val_58315 = (state_58314[(1)]);
if((state_val_58315 === (7))){
var inst_58310 = (state_58314[(2)]);
var state_58314__$1 = state_58314;
var statearr_58316_59670 = state_58314__$1;
(statearr_58316_59670[(2)] = inst_58310);

(statearr_58316_59670[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58315 === (1))){
var state_58314__$1 = state_58314;
var statearr_58317_59671 = state_58314__$1;
(statearr_58317_59671[(2)] = null);

(statearr_58317_59671[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58315 === (4))){
var inst_58295 = (state_58314[(7)]);
var inst_58295__$1 = (state_58314[(2)]);
var inst_58296 = (inst_58295__$1 == null);
var state_58314__$1 = (function (){var statearr_58318 = state_58314;
(statearr_58318[(7)] = inst_58295__$1);

return statearr_58318;
})();
if(cljs.core.truth_(inst_58296)){
var statearr_58319_59672 = state_58314__$1;
(statearr_58319_59672[(1)] = (5));

} else {
var statearr_58320_59673 = state_58314__$1;
(statearr_58320_59673[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58315 === (6))){
var inst_58295 = (state_58314[(7)]);
var inst_58300 = (state_58314[(8)]);
var inst_58300__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_58301 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_58302 = [inst_58295,inst_58300__$1];
var inst_58303 = (new cljs.core.PersistentVector(null,2,(5),inst_58301,inst_58302,null));
var state_58314__$1 = (function (){var statearr_58321 = state_58314;
(statearr_58321[(8)] = inst_58300__$1);

return statearr_58321;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58314__$1,(8),jobs,inst_58303);
} else {
if((state_val_58315 === (3))){
var inst_58312 = (state_58314[(2)]);
var state_58314__$1 = state_58314;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58314__$1,inst_58312);
} else {
if((state_val_58315 === (2))){
var state_58314__$1 = state_58314;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58314__$1,(4),from);
} else {
if((state_val_58315 === (9))){
var inst_58307 = (state_58314[(2)]);
var state_58314__$1 = (function (){var statearr_58322 = state_58314;
(statearr_58322[(9)] = inst_58307);

return statearr_58322;
})();
var statearr_58323_59674 = state_58314__$1;
(statearr_58323_59674[(2)] = null);

(statearr_58323_59674[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58315 === (5))){
var inst_58298 = cljs.core.async.close_BANG_(jobs);
var state_58314__$1 = state_58314;
var statearr_58324_59675 = state_58314__$1;
(statearr_58324_59675[(2)] = inst_58298);

(statearr_58324_59675[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58315 === (8))){
var inst_58300 = (state_58314[(8)]);
var inst_58305 = (state_58314[(2)]);
var state_58314__$1 = (function (){var statearr_58325 = state_58314;
(statearr_58325[(10)] = inst_58305);

return statearr_58325;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58314__$1,(9),results,inst_58300);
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
var cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____0 = (function (){
var statearr_58326 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_58326[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__);

(statearr_58326[(1)] = (1));

return statearr_58326;
});
var cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____1 = (function (state_58314){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_58314);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e58327){var ex__58023__auto__ = e58327;
var statearr_58328_59676 = state_58314;
(statearr_58328_59676[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_58314[(4)]))){
var statearr_58329_59677 = state_58314;
(statearr_58329_59677[(1)] = cljs.core.first((state_58314[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59678 = state_58314;
state_58314 = G__59678;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__ = function(state_58314){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____1.call(this,state_58314);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_58330 = f__58091__auto__();
(statearr_58330[(6)] = c__58090__auto___59669);

return statearr_58330;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
}));


var c__58090__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_58368){
var state_val_58369 = (state_58368[(1)]);
if((state_val_58369 === (7))){
var inst_58364 = (state_58368[(2)]);
var state_58368__$1 = state_58368;
var statearr_58370_59680 = state_58368__$1;
(statearr_58370_59680[(2)] = inst_58364);

(statearr_58370_59680[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58369 === (20))){
var state_58368__$1 = state_58368;
var statearr_58371_59681 = state_58368__$1;
(statearr_58371_59681[(2)] = null);

(statearr_58371_59681[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58369 === (1))){
var state_58368__$1 = state_58368;
var statearr_58372_59682 = state_58368__$1;
(statearr_58372_59682[(2)] = null);

(statearr_58372_59682[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58369 === (4))){
var inst_58333 = (state_58368[(7)]);
var inst_58333__$1 = (state_58368[(2)]);
var inst_58334 = (inst_58333__$1 == null);
var state_58368__$1 = (function (){var statearr_58373 = state_58368;
(statearr_58373[(7)] = inst_58333__$1);

return statearr_58373;
})();
if(cljs.core.truth_(inst_58334)){
var statearr_58374_59683 = state_58368__$1;
(statearr_58374_59683[(1)] = (5));

} else {
var statearr_58375_59684 = state_58368__$1;
(statearr_58375_59684[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58369 === (15))){
var inst_58346 = (state_58368[(8)]);
var state_58368__$1 = state_58368;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58368__$1,(18),to,inst_58346);
} else {
if((state_val_58369 === (21))){
var inst_58359 = (state_58368[(2)]);
var state_58368__$1 = state_58368;
var statearr_58376_59685 = state_58368__$1;
(statearr_58376_59685[(2)] = inst_58359);

(statearr_58376_59685[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58369 === (13))){
var inst_58361 = (state_58368[(2)]);
var state_58368__$1 = (function (){var statearr_58377 = state_58368;
(statearr_58377[(9)] = inst_58361);

return statearr_58377;
})();
var statearr_58378_59686 = state_58368__$1;
(statearr_58378_59686[(2)] = null);

(statearr_58378_59686[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58369 === (6))){
var inst_58333 = (state_58368[(7)]);
var state_58368__$1 = state_58368;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58368__$1,(11),inst_58333);
} else {
if((state_val_58369 === (17))){
var inst_58354 = (state_58368[(2)]);
var state_58368__$1 = state_58368;
if(cljs.core.truth_(inst_58354)){
var statearr_58379_59688 = state_58368__$1;
(statearr_58379_59688[(1)] = (19));

} else {
var statearr_58380_59689 = state_58368__$1;
(statearr_58380_59689[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58369 === (3))){
var inst_58366 = (state_58368[(2)]);
var state_58368__$1 = state_58368;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58368__$1,inst_58366);
} else {
if((state_val_58369 === (12))){
var inst_58343 = (state_58368[(10)]);
var state_58368__$1 = state_58368;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58368__$1,(14),inst_58343);
} else {
if((state_val_58369 === (2))){
var state_58368__$1 = state_58368;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58368__$1,(4),results);
} else {
if((state_val_58369 === (19))){
var state_58368__$1 = state_58368;
var statearr_58381_59697 = state_58368__$1;
(statearr_58381_59697[(2)] = null);

(statearr_58381_59697[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58369 === (11))){
var inst_58343 = (state_58368[(2)]);
var state_58368__$1 = (function (){var statearr_58382 = state_58368;
(statearr_58382[(10)] = inst_58343);

return statearr_58382;
})();
var statearr_58383_59698 = state_58368__$1;
(statearr_58383_59698[(2)] = null);

(statearr_58383_59698[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58369 === (9))){
var state_58368__$1 = state_58368;
var statearr_58384_59699 = state_58368__$1;
(statearr_58384_59699[(2)] = null);

(statearr_58384_59699[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58369 === (5))){
var state_58368__$1 = state_58368;
if(cljs.core.truth_(close_QMARK_)){
var statearr_58385_59700 = state_58368__$1;
(statearr_58385_59700[(1)] = (8));

} else {
var statearr_58386_59701 = state_58368__$1;
(statearr_58386_59701[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58369 === (14))){
var inst_58346 = (state_58368[(8)]);
var inst_58348 = (state_58368[(11)]);
var inst_58346__$1 = (state_58368[(2)]);
var inst_58347 = (inst_58346__$1 == null);
var inst_58348__$1 = cljs.core.not(inst_58347);
var state_58368__$1 = (function (){var statearr_58387 = state_58368;
(statearr_58387[(8)] = inst_58346__$1);

(statearr_58387[(11)] = inst_58348__$1);

return statearr_58387;
})();
if(inst_58348__$1){
var statearr_58388_59705 = state_58368__$1;
(statearr_58388_59705[(1)] = (15));

} else {
var statearr_58389_59706 = state_58368__$1;
(statearr_58389_59706[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58369 === (16))){
var inst_58348 = (state_58368[(11)]);
var state_58368__$1 = state_58368;
var statearr_58390_59707 = state_58368__$1;
(statearr_58390_59707[(2)] = inst_58348);

(statearr_58390_59707[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58369 === (10))){
var inst_58340 = (state_58368[(2)]);
var state_58368__$1 = state_58368;
var statearr_58391_59708 = state_58368__$1;
(statearr_58391_59708[(2)] = inst_58340);

(statearr_58391_59708[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58369 === (18))){
var inst_58351 = (state_58368[(2)]);
var state_58368__$1 = state_58368;
var statearr_58392_59709 = state_58368__$1;
(statearr_58392_59709[(2)] = inst_58351);

(statearr_58392_59709[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58369 === (8))){
var inst_58337 = cljs.core.async.close_BANG_(to);
var state_58368__$1 = state_58368;
var statearr_58393_59713 = state_58368__$1;
(statearr_58393_59713[(2)] = inst_58337);

(statearr_58393_59713[(1)] = (10));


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
var cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____0 = (function (){
var statearr_58394 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_58394[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__);

(statearr_58394[(1)] = (1));

return statearr_58394;
});
var cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____1 = (function (state_58368){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_58368);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e58395){var ex__58023__auto__ = e58395;
var statearr_58396_59714 = state_58368;
(statearr_58396_59714[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_58368[(4)]))){
var statearr_58397_59715 = state_58368;
(statearr_58397_59715[(1)] = cljs.core.first((state_58368[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59716 = state_58368;
state_58368 = G__59716;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__ = function(state_58368){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____1.call(this,state_58368);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__58020__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_58398 = f__58091__auto__();
(statearr_58398[(6)] = c__58090__auto__);

return statearr_58398;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
}));

return c__58090__auto__;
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
var G__58400 = arguments.length;
switch (G__58400) {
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
var G__58402 = arguments.length;
switch (G__58402) {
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
var G__58404 = arguments.length;
switch (G__58404) {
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
var c__58090__auto___59726 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_58430){
var state_val_58431 = (state_58430[(1)]);
if((state_val_58431 === (7))){
var inst_58426 = (state_58430[(2)]);
var state_58430__$1 = state_58430;
var statearr_58432_59727 = state_58430__$1;
(statearr_58432_59727[(2)] = inst_58426);

(statearr_58432_59727[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58431 === (1))){
var state_58430__$1 = state_58430;
var statearr_58433_59728 = state_58430__$1;
(statearr_58433_59728[(2)] = null);

(statearr_58433_59728[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58431 === (4))){
var inst_58407 = (state_58430[(7)]);
var inst_58407__$1 = (state_58430[(2)]);
var inst_58408 = (inst_58407__$1 == null);
var state_58430__$1 = (function (){var statearr_58434 = state_58430;
(statearr_58434[(7)] = inst_58407__$1);

return statearr_58434;
})();
if(cljs.core.truth_(inst_58408)){
var statearr_58435_59729 = state_58430__$1;
(statearr_58435_59729[(1)] = (5));

} else {
var statearr_58436_59730 = state_58430__$1;
(statearr_58436_59730[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58431 === (13))){
var state_58430__$1 = state_58430;
var statearr_58437_59731 = state_58430__$1;
(statearr_58437_59731[(2)] = null);

(statearr_58437_59731[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58431 === (6))){
var inst_58407 = (state_58430[(7)]);
var inst_58413 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_58407) : p.call(null,inst_58407));
var state_58430__$1 = state_58430;
if(cljs.core.truth_(inst_58413)){
var statearr_58438_59732 = state_58430__$1;
(statearr_58438_59732[(1)] = (9));

} else {
var statearr_58439_59733 = state_58430__$1;
(statearr_58439_59733[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58431 === (3))){
var inst_58428 = (state_58430[(2)]);
var state_58430__$1 = state_58430;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58430__$1,inst_58428);
} else {
if((state_val_58431 === (12))){
var state_58430__$1 = state_58430;
var statearr_58440_59734 = state_58430__$1;
(statearr_58440_59734[(2)] = null);

(statearr_58440_59734[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58431 === (2))){
var state_58430__$1 = state_58430;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58430__$1,(4),ch);
} else {
if((state_val_58431 === (11))){
var inst_58407 = (state_58430[(7)]);
var inst_58417 = (state_58430[(2)]);
var state_58430__$1 = state_58430;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58430__$1,(8),inst_58417,inst_58407);
} else {
if((state_val_58431 === (9))){
var state_58430__$1 = state_58430;
var statearr_58441_59735 = state_58430__$1;
(statearr_58441_59735[(2)] = tc);

(statearr_58441_59735[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58431 === (5))){
var inst_58410 = cljs.core.async.close_BANG_(tc);
var inst_58411 = cljs.core.async.close_BANG_(fc);
var state_58430__$1 = (function (){var statearr_58442 = state_58430;
(statearr_58442[(8)] = inst_58410);

return statearr_58442;
})();
var statearr_58443_59736 = state_58430__$1;
(statearr_58443_59736[(2)] = inst_58411);

(statearr_58443_59736[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58431 === (14))){
var inst_58424 = (state_58430[(2)]);
var state_58430__$1 = state_58430;
var statearr_58444_59740 = state_58430__$1;
(statearr_58444_59740[(2)] = inst_58424);

(statearr_58444_59740[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58431 === (10))){
var state_58430__$1 = state_58430;
var statearr_58445_59741 = state_58430__$1;
(statearr_58445_59741[(2)] = fc);

(statearr_58445_59741[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58431 === (8))){
var inst_58419 = (state_58430[(2)]);
var state_58430__$1 = state_58430;
if(cljs.core.truth_(inst_58419)){
var statearr_58446_59742 = state_58430__$1;
(statearr_58446_59742[(1)] = (12));

} else {
var statearr_58447_59743 = state_58430__$1;
(statearr_58447_59743[(1)] = (13));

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
var cljs$core$async$state_machine__58020__auto__ = null;
var cljs$core$async$state_machine__58020__auto____0 = (function (){
var statearr_58448 = [null,null,null,null,null,null,null,null,null];
(statearr_58448[(0)] = cljs$core$async$state_machine__58020__auto__);

(statearr_58448[(1)] = (1));

return statearr_58448;
});
var cljs$core$async$state_machine__58020__auto____1 = (function (state_58430){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_58430);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e58449){var ex__58023__auto__ = e58449;
var statearr_58450_59744 = state_58430;
(statearr_58450_59744[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_58430[(4)]))){
var statearr_58451_59745 = state_58430;
(statearr_58451_59745[(1)] = cljs.core.first((state_58430[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59746 = state_58430;
state_58430 = G__59746;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$state_machine__58020__auto__ = function(state_58430){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58020__auto____1.call(this,state_58430);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58020__auto____0;
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58020__auto____1;
return cljs$core$async$state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_58452 = f__58091__auto__();
(statearr_58452[(6)] = c__58090__auto___59726);

return statearr_58452;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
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
var c__58090__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_58474){
var state_val_58475 = (state_58474[(1)]);
if((state_val_58475 === (7))){
var inst_58470 = (state_58474[(2)]);
var state_58474__$1 = state_58474;
var statearr_58476_59751 = state_58474__$1;
(statearr_58476_59751[(2)] = inst_58470);

(statearr_58476_59751[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58475 === (1))){
var inst_58453 = init;
var inst_58454 = inst_58453;
var state_58474__$1 = (function (){var statearr_58477 = state_58474;
(statearr_58477[(7)] = inst_58454);

return statearr_58477;
})();
var statearr_58478_59752 = state_58474__$1;
(statearr_58478_59752[(2)] = null);

(statearr_58478_59752[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58475 === (4))){
var inst_58457 = (state_58474[(8)]);
var inst_58457__$1 = (state_58474[(2)]);
var inst_58458 = (inst_58457__$1 == null);
var state_58474__$1 = (function (){var statearr_58479 = state_58474;
(statearr_58479[(8)] = inst_58457__$1);

return statearr_58479;
})();
if(cljs.core.truth_(inst_58458)){
var statearr_58480_59753 = state_58474__$1;
(statearr_58480_59753[(1)] = (5));

} else {
var statearr_58481_59754 = state_58474__$1;
(statearr_58481_59754[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58475 === (6))){
var inst_58454 = (state_58474[(7)]);
var inst_58457 = (state_58474[(8)]);
var inst_58461 = (state_58474[(9)]);
var inst_58461__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_58454,inst_58457) : f.call(null,inst_58454,inst_58457));
var inst_58462 = cljs.core.reduced_QMARK_(inst_58461__$1);
var state_58474__$1 = (function (){var statearr_58482 = state_58474;
(statearr_58482[(9)] = inst_58461__$1);

return statearr_58482;
})();
if(inst_58462){
var statearr_58483_59755 = state_58474__$1;
(statearr_58483_59755[(1)] = (8));

} else {
var statearr_58484_59756 = state_58474__$1;
(statearr_58484_59756[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58475 === (3))){
var inst_58472 = (state_58474[(2)]);
var state_58474__$1 = state_58474;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58474__$1,inst_58472);
} else {
if((state_val_58475 === (2))){
var state_58474__$1 = state_58474;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58474__$1,(4),ch);
} else {
if((state_val_58475 === (9))){
var inst_58461 = (state_58474[(9)]);
var inst_58454 = inst_58461;
var state_58474__$1 = (function (){var statearr_58485 = state_58474;
(statearr_58485[(7)] = inst_58454);

return statearr_58485;
})();
var statearr_58486_59757 = state_58474__$1;
(statearr_58486_59757[(2)] = null);

(statearr_58486_59757[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58475 === (5))){
var inst_58454 = (state_58474[(7)]);
var state_58474__$1 = state_58474;
var statearr_58487_59758 = state_58474__$1;
(statearr_58487_59758[(2)] = inst_58454);

(statearr_58487_59758[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58475 === (10))){
var inst_58468 = (state_58474[(2)]);
var state_58474__$1 = state_58474;
var statearr_58488_59760 = state_58474__$1;
(statearr_58488_59760[(2)] = inst_58468);

(statearr_58488_59760[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58475 === (8))){
var inst_58461 = (state_58474[(9)]);
var inst_58464 = cljs.core.deref(inst_58461);
var state_58474__$1 = state_58474;
var statearr_58489_59761 = state_58474__$1;
(statearr_58489_59761[(2)] = inst_58464);

(statearr_58489_59761[(1)] = (10));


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
var cljs$core$async$reduce_$_state_machine__58020__auto__ = null;
var cljs$core$async$reduce_$_state_machine__58020__auto____0 = (function (){
var statearr_58490 = [null,null,null,null,null,null,null,null,null,null];
(statearr_58490[(0)] = cljs$core$async$reduce_$_state_machine__58020__auto__);

(statearr_58490[(1)] = (1));

return statearr_58490;
});
var cljs$core$async$reduce_$_state_machine__58020__auto____1 = (function (state_58474){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_58474);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e58491){var ex__58023__auto__ = e58491;
var statearr_58492_59762 = state_58474;
(statearr_58492_59762[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_58474[(4)]))){
var statearr_58493_59763 = state_58474;
(statearr_58493_59763[(1)] = cljs.core.first((state_58474[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59764 = state_58474;
state_58474 = G__59764;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__58020__auto__ = function(state_58474){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__58020__auto____1.call(this,state_58474);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__58020__auto____0;
cljs$core$async$reduce_$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__58020__auto____1;
return cljs$core$async$reduce_$_state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_58494 = f__58091__auto__();
(statearr_58494[(6)] = c__58090__auto__);

return statearr_58494;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
}));

return c__58090__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__58090__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_58500){
var state_val_58501 = (state_58500[(1)]);
if((state_val_58501 === (1))){
var inst_58495 = cljs.core.async.reduce(f__$1,init,ch);
var state_58500__$1 = state_58500;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58500__$1,(2),inst_58495);
} else {
if((state_val_58501 === (2))){
var inst_58497 = (state_58500[(2)]);
var inst_58498 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_58497) : f__$1.call(null,inst_58497));
var state_58500__$1 = state_58500;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58500__$1,inst_58498);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__58020__auto__ = null;
var cljs$core$async$transduce_$_state_machine__58020__auto____0 = (function (){
var statearr_58502 = [null,null,null,null,null,null,null];
(statearr_58502[(0)] = cljs$core$async$transduce_$_state_machine__58020__auto__);

(statearr_58502[(1)] = (1));

return statearr_58502;
});
var cljs$core$async$transduce_$_state_machine__58020__auto____1 = (function (state_58500){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_58500);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e58503){var ex__58023__auto__ = e58503;
var statearr_58504_59765 = state_58500;
(statearr_58504_59765[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_58500[(4)]))){
var statearr_58505_59766 = state_58500;
(statearr_58505_59766[(1)] = cljs.core.first((state_58500[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59767 = state_58500;
state_58500 = G__59767;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__58020__auto__ = function(state_58500){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__58020__auto____1.call(this,state_58500);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__58020__auto____0;
cljs$core$async$transduce_$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__58020__auto____1;
return cljs$core$async$transduce_$_state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_58506 = f__58091__auto__();
(statearr_58506[(6)] = c__58090__auto__);

return statearr_58506;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
}));

return c__58090__auto__;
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
var G__58508 = arguments.length;
switch (G__58508) {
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
var c__58090__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_58533){
var state_val_58534 = (state_58533[(1)]);
if((state_val_58534 === (7))){
var inst_58515 = (state_58533[(2)]);
var state_58533__$1 = state_58533;
var statearr_58535_59769 = state_58533__$1;
(statearr_58535_59769[(2)] = inst_58515);

(statearr_58535_59769[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58534 === (1))){
var inst_58509 = cljs.core.seq(coll);
var inst_58510 = inst_58509;
var state_58533__$1 = (function (){var statearr_58536 = state_58533;
(statearr_58536[(7)] = inst_58510);

return statearr_58536;
})();
var statearr_58537_59770 = state_58533__$1;
(statearr_58537_59770[(2)] = null);

(statearr_58537_59770[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58534 === (4))){
var inst_58510 = (state_58533[(7)]);
var inst_58513 = cljs.core.first(inst_58510);
var state_58533__$1 = state_58533;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58533__$1,(7),ch,inst_58513);
} else {
if((state_val_58534 === (13))){
var inst_58527 = (state_58533[(2)]);
var state_58533__$1 = state_58533;
var statearr_58538_59771 = state_58533__$1;
(statearr_58538_59771[(2)] = inst_58527);

(statearr_58538_59771[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58534 === (6))){
var inst_58518 = (state_58533[(2)]);
var state_58533__$1 = state_58533;
if(cljs.core.truth_(inst_58518)){
var statearr_58539_59773 = state_58533__$1;
(statearr_58539_59773[(1)] = (8));

} else {
var statearr_58540_59774 = state_58533__$1;
(statearr_58540_59774[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58534 === (3))){
var inst_58531 = (state_58533[(2)]);
var state_58533__$1 = state_58533;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58533__$1,inst_58531);
} else {
if((state_val_58534 === (12))){
var state_58533__$1 = state_58533;
var statearr_58541_59775 = state_58533__$1;
(statearr_58541_59775[(2)] = null);

(statearr_58541_59775[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58534 === (2))){
var inst_58510 = (state_58533[(7)]);
var state_58533__$1 = state_58533;
if(cljs.core.truth_(inst_58510)){
var statearr_58542_59777 = state_58533__$1;
(statearr_58542_59777[(1)] = (4));

} else {
var statearr_58543_59778 = state_58533__$1;
(statearr_58543_59778[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58534 === (11))){
var inst_58524 = cljs.core.async.close_BANG_(ch);
var state_58533__$1 = state_58533;
var statearr_58544_59779 = state_58533__$1;
(statearr_58544_59779[(2)] = inst_58524);

(statearr_58544_59779[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58534 === (9))){
var state_58533__$1 = state_58533;
if(cljs.core.truth_(close_QMARK_)){
var statearr_58545_59780 = state_58533__$1;
(statearr_58545_59780[(1)] = (11));

} else {
var statearr_58546_59781 = state_58533__$1;
(statearr_58546_59781[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58534 === (5))){
var inst_58510 = (state_58533[(7)]);
var state_58533__$1 = state_58533;
var statearr_58547_59782 = state_58533__$1;
(statearr_58547_59782[(2)] = inst_58510);

(statearr_58547_59782[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58534 === (10))){
var inst_58529 = (state_58533[(2)]);
var state_58533__$1 = state_58533;
var statearr_58548_59783 = state_58533__$1;
(statearr_58548_59783[(2)] = inst_58529);

(statearr_58548_59783[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58534 === (8))){
var inst_58510 = (state_58533[(7)]);
var inst_58520 = cljs.core.next(inst_58510);
var inst_58510__$1 = inst_58520;
var state_58533__$1 = (function (){var statearr_58549 = state_58533;
(statearr_58549[(7)] = inst_58510__$1);

return statearr_58549;
})();
var statearr_58550_59784 = state_58533__$1;
(statearr_58550_59784[(2)] = null);

(statearr_58550_59784[(1)] = (2));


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
var cljs$core$async$state_machine__58020__auto__ = null;
var cljs$core$async$state_machine__58020__auto____0 = (function (){
var statearr_58551 = [null,null,null,null,null,null,null,null];
(statearr_58551[(0)] = cljs$core$async$state_machine__58020__auto__);

(statearr_58551[(1)] = (1));

return statearr_58551;
});
var cljs$core$async$state_machine__58020__auto____1 = (function (state_58533){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_58533);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e58552){var ex__58023__auto__ = e58552;
var statearr_58553_59786 = state_58533;
(statearr_58553_59786[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_58533[(4)]))){
var statearr_58554_59787 = state_58533;
(statearr_58554_59787[(1)] = cljs.core.first((state_58533[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59788 = state_58533;
state_58533 = G__59788;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$state_machine__58020__auto__ = function(state_58533){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58020__auto____1.call(this,state_58533);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58020__auto____0;
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58020__auto____1;
return cljs$core$async$state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_58555 = f__58091__auto__();
(statearr_58555[(6)] = c__58090__auto__);

return statearr_58555;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
}));

return c__58090__auto__;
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
var G__58557 = arguments.length;
switch (G__58557) {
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

var cljs$core$async$Mux$muxch_STAR_$dyn_59790 = (function (_){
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
return cljs$core$async$Mux$muxch_STAR_$dyn_59790(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_59791 = (function (m,ch,close_QMARK_){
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
return cljs$core$async$Mult$tap_STAR_$dyn_59791(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_59792 = (function (m,ch){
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
return cljs$core$async$Mult$untap_STAR_$dyn_59792(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_59793 = (function (m){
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
return cljs$core$async$Mult$untap_all_STAR_$dyn_59793(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async58558 = (function (ch,cs,meta58559){
this.ch = ch;
this.cs = cs;
this.meta58559 = meta58559;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async58558.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_58560,meta58559__$1){
var self__ = this;
var _58560__$1 = this;
return (new cljs.core.async.t_cljs$core$async58558(self__.ch,self__.cs,meta58559__$1));
}));

(cljs.core.async.t_cljs$core$async58558.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_58560){
var self__ = this;
var _58560__$1 = this;
return self__.meta58559;
}));

(cljs.core.async.t_cljs$core$async58558.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58558.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async58558.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58558.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async58558.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async58558.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async58558.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta58559","meta58559",-1032570174,null)], null);
}));

(cljs.core.async.t_cljs$core$async58558.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async58558.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async58558");

(cljs.core.async.t_cljs$core$async58558.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async58558");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async58558.
 */
cljs.core.async.__GT_t_cljs$core$async58558 = (function cljs$core$async$__GT_t_cljs$core$async58558(ch,cs,meta58559){
return (new cljs.core.async.t_cljs$core$async58558(ch,cs,meta58559));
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
var m = (new cljs.core.async.t_cljs$core$async58558(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__58090__auto___59794 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_58693){
var state_val_58694 = (state_58693[(1)]);
if((state_val_58694 === (7))){
var inst_58689 = (state_58693[(2)]);
var state_58693__$1 = state_58693;
var statearr_58695_59795 = state_58693__$1;
(statearr_58695_59795[(2)] = inst_58689);

(statearr_58695_59795[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (20))){
var inst_58594 = (state_58693[(7)]);
var inst_58606 = cljs.core.first(inst_58594);
var inst_58607 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58606,(0),null);
var inst_58608 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58606,(1),null);
var state_58693__$1 = (function (){var statearr_58696 = state_58693;
(statearr_58696[(8)] = inst_58607);

return statearr_58696;
})();
if(cljs.core.truth_(inst_58608)){
var statearr_58697_59796 = state_58693__$1;
(statearr_58697_59796[(1)] = (22));

} else {
var statearr_58698_59797 = state_58693__$1;
(statearr_58698_59797[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (27))){
var inst_58636 = (state_58693[(9)]);
var inst_58638 = (state_58693[(10)]);
var inst_58643 = (state_58693[(11)]);
var inst_58563 = (state_58693[(12)]);
var inst_58643__$1 = cljs.core._nth(inst_58636,inst_58638);
var inst_58644 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_58643__$1,inst_58563,done);
var state_58693__$1 = (function (){var statearr_58699 = state_58693;
(statearr_58699[(11)] = inst_58643__$1);

return statearr_58699;
})();
if(cljs.core.truth_(inst_58644)){
var statearr_58700_59798 = state_58693__$1;
(statearr_58700_59798[(1)] = (30));

} else {
var statearr_58701_59799 = state_58693__$1;
(statearr_58701_59799[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (1))){
var state_58693__$1 = state_58693;
var statearr_58702_59800 = state_58693__$1;
(statearr_58702_59800[(2)] = null);

(statearr_58702_59800[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (24))){
var inst_58594 = (state_58693[(7)]);
var inst_58613 = (state_58693[(2)]);
var inst_58614 = cljs.core.next(inst_58594);
var inst_58572 = inst_58614;
var inst_58573 = null;
var inst_58574 = (0);
var inst_58575 = (0);
var state_58693__$1 = (function (){var statearr_58703 = state_58693;
(statearr_58703[(13)] = inst_58613);

(statearr_58703[(14)] = inst_58572);

(statearr_58703[(15)] = inst_58573);

(statearr_58703[(16)] = inst_58574);

(statearr_58703[(17)] = inst_58575);

return statearr_58703;
})();
var statearr_58704_59801 = state_58693__$1;
(statearr_58704_59801[(2)] = null);

(statearr_58704_59801[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (39))){
var state_58693__$1 = state_58693;
var statearr_58708_59802 = state_58693__$1;
(statearr_58708_59802[(2)] = null);

(statearr_58708_59802[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (4))){
var inst_58563 = (state_58693[(12)]);
var inst_58563__$1 = (state_58693[(2)]);
var inst_58564 = (inst_58563__$1 == null);
var state_58693__$1 = (function (){var statearr_58709 = state_58693;
(statearr_58709[(12)] = inst_58563__$1);

return statearr_58709;
})();
if(cljs.core.truth_(inst_58564)){
var statearr_58710_59803 = state_58693__$1;
(statearr_58710_59803[(1)] = (5));

} else {
var statearr_58711_59805 = state_58693__$1;
(statearr_58711_59805[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (15))){
var inst_58575 = (state_58693[(17)]);
var inst_58572 = (state_58693[(14)]);
var inst_58573 = (state_58693[(15)]);
var inst_58574 = (state_58693[(16)]);
var inst_58590 = (state_58693[(2)]);
var inst_58591 = (inst_58575 + (1));
var tmp58705 = inst_58573;
var tmp58706 = inst_58572;
var tmp58707 = inst_58574;
var inst_58572__$1 = tmp58706;
var inst_58573__$1 = tmp58705;
var inst_58574__$1 = tmp58707;
var inst_58575__$1 = inst_58591;
var state_58693__$1 = (function (){var statearr_58712 = state_58693;
(statearr_58712[(18)] = inst_58590);

(statearr_58712[(14)] = inst_58572__$1);

(statearr_58712[(15)] = inst_58573__$1);

(statearr_58712[(16)] = inst_58574__$1);

(statearr_58712[(17)] = inst_58575__$1);

return statearr_58712;
})();
var statearr_58713_59806 = state_58693__$1;
(statearr_58713_59806[(2)] = null);

(statearr_58713_59806[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (21))){
var inst_58617 = (state_58693[(2)]);
var state_58693__$1 = state_58693;
var statearr_58717_59807 = state_58693__$1;
(statearr_58717_59807[(2)] = inst_58617);

(statearr_58717_59807[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (31))){
var inst_58643 = (state_58693[(11)]);
var inst_58647 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_58643);
var state_58693__$1 = state_58693;
var statearr_58718_59808 = state_58693__$1;
(statearr_58718_59808[(2)] = inst_58647);

(statearr_58718_59808[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (32))){
var inst_58638 = (state_58693[(10)]);
var inst_58635 = (state_58693[(19)]);
var inst_58636 = (state_58693[(9)]);
var inst_58637 = (state_58693[(20)]);
var inst_58649 = (state_58693[(2)]);
var inst_58650 = (inst_58638 + (1));
var tmp58714 = inst_58637;
var tmp58715 = inst_58636;
var tmp58716 = inst_58635;
var inst_58635__$1 = tmp58716;
var inst_58636__$1 = tmp58715;
var inst_58637__$1 = tmp58714;
var inst_58638__$1 = inst_58650;
var state_58693__$1 = (function (){var statearr_58719 = state_58693;
(statearr_58719[(21)] = inst_58649);

(statearr_58719[(19)] = inst_58635__$1);

(statearr_58719[(9)] = inst_58636__$1);

(statearr_58719[(20)] = inst_58637__$1);

(statearr_58719[(10)] = inst_58638__$1);

return statearr_58719;
})();
var statearr_58720_59901 = state_58693__$1;
(statearr_58720_59901[(2)] = null);

(statearr_58720_59901[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (40))){
var inst_58662 = (state_58693[(22)]);
var inst_58666 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_58662);
var state_58693__$1 = state_58693;
var statearr_58721_59902 = state_58693__$1;
(statearr_58721_59902[(2)] = inst_58666);

(statearr_58721_59902[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (33))){
var inst_58653 = (state_58693[(23)]);
var inst_58655 = cljs.core.chunked_seq_QMARK_(inst_58653);
var state_58693__$1 = state_58693;
if(inst_58655){
var statearr_58722_59903 = state_58693__$1;
(statearr_58722_59903[(1)] = (36));

} else {
var statearr_58723_59904 = state_58693__$1;
(statearr_58723_59904[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (13))){
var inst_58584 = (state_58693[(24)]);
var inst_58587 = cljs.core.async.close_BANG_(inst_58584);
var state_58693__$1 = state_58693;
var statearr_58724_59905 = state_58693__$1;
(statearr_58724_59905[(2)] = inst_58587);

(statearr_58724_59905[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (22))){
var inst_58607 = (state_58693[(8)]);
var inst_58610 = cljs.core.async.close_BANG_(inst_58607);
var state_58693__$1 = state_58693;
var statearr_58725_59906 = state_58693__$1;
(statearr_58725_59906[(2)] = inst_58610);

(statearr_58725_59906[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (36))){
var inst_58653 = (state_58693[(23)]);
var inst_58657 = cljs.core.chunk_first(inst_58653);
var inst_58658 = cljs.core.chunk_rest(inst_58653);
var inst_58659 = cljs.core.count(inst_58657);
var inst_58635 = inst_58658;
var inst_58636 = inst_58657;
var inst_58637 = inst_58659;
var inst_58638 = (0);
var state_58693__$1 = (function (){var statearr_58726 = state_58693;
(statearr_58726[(19)] = inst_58635);

(statearr_58726[(9)] = inst_58636);

(statearr_58726[(20)] = inst_58637);

(statearr_58726[(10)] = inst_58638);

return statearr_58726;
})();
var statearr_58727_59909 = state_58693__$1;
(statearr_58727_59909[(2)] = null);

(statearr_58727_59909[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (41))){
var inst_58653 = (state_58693[(23)]);
var inst_58668 = (state_58693[(2)]);
var inst_58669 = cljs.core.next(inst_58653);
var inst_58635 = inst_58669;
var inst_58636 = null;
var inst_58637 = (0);
var inst_58638 = (0);
var state_58693__$1 = (function (){var statearr_58728 = state_58693;
(statearr_58728[(25)] = inst_58668);

(statearr_58728[(19)] = inst_58635);

(statearr_58728[(9)] = inst_58636);

(statearr_58728[(20)] = inst_58637);

(statearr_58728[(10)] = inst_58638);

return statearr_58728;
})();
var statearr_58729_59910 = state_58693__$1;
(statearr_58729_59910[(2)] = null);

(statearr_58729_59910[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (43))){
var state_58693__$1 = state_58693;
var statearr_58730_59911 = state_58693__$1;
(statearr_58730_59911[(2)] = null);

(statearr_58730_59911[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (29))){
var inst_58677 = (state_58693[(2)]);
var state_58693__$1 = state_58693;
var statearr_58731_59912 = state_58693__$1;
(statearr_58731_59912[(2)] = inst_58677);

(statearr_58731_59912[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (44))){
var inst_58686 = (state_58693[(2)]);
var state_58693__$1 = (function (){var statearr_58732 = state_58693;
(statearr_58732[(26)] = inst_58686);

return statearr_58732;
})();
var statearr_58733_59913 = state_58693__$1;
(statearr_58733_59913[(2)] = null);

(statearr_58733_59913[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (6))){
var inst_58627 = (state_58693[(27)]);
var inst_58626 = cljs.core.deref(cs);
var inst_58627__$1 = cljs.core.keys(inst_58626);
var inst_58628 = cljs.core.count(inst_58627__$1);
var inst_58629 = cljs.core.reset_BANG_(dctr,inst_58628);
var inst_58634 = cljs.core.seq(inst_58627__$1);
var inst_58635 = inst_58634;
var inst_58636 = null;
var inst_58637 = (0);
var inst_58638 = (0);
var state_58693__$1 = (function (){var statearr_58734 = state_58693;
(statearr_58734[(27)] = inst_58627__$1);

(statearr_58734[(28)] = inst_58629);

(statearr_58734[(19)] = inst_58635);

(statearr_58734[(9)] = inst_58636);

(statearr_58734[(20)] = inst_58637);

(statearr_58734[(10)] = inst_58638);

return statearr_58734;
})();
var statearr_58735_59914 = state_58693__$1;
(statearr_58735_59914[(2)] = null);

(statearr_58735_59914[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (28))){
var inst_58635 = (state_58693[(19)]);
var inst_58653 = (state_58693[(23)]);
var inst_58653__$1 = cljs.core.seq(inst_58635);
var state_58693__$1 = (function (){var statearr_58736 = state_58693;
(statearr_58736[(23)] = inst_58653__$1);

return statearr_58736;
})();
if(inst_58653__$1){
var statearr_58737_59915 = state_58693__$1;
(statearr_58737_59915[(1)] = (33));

} else {
var statearr_58738_59916 = state_58693__$1;
(statearr_58738_59916[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (25))){
var inst_58638 = (state_58693[(10)]);
var inst_58637 = (state_58693[(20)]);
var inst_58640 = (inst_58638 < inst_58637);
var inst_58641 = inst_58640;
var state_58693__$1 = state_58693;
if(cljs.core.truth_(inst_58641)){
var statearr_58739_59917 = state_58693__$1;
(statearr_58739_59917[(1)] = (27));

} else {
var statearr_58740_59918 = state_58693__$1;
(statearr_58740_59918[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (34))){
var state_58693__$1 = state_58693;
var statearr_58741_59919 = state_58693__$1;
(statearr_58741_59919[(2)] = null);

(statearr_58741_59919[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (17))){
var state_58693__$1 = state_58693;
var statearr_58742_59920 = state_58693__$1;
(statearr_58742_59920[(2)] = null);

(statearr_58742_59920[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (3))){
var inst_58691 = (state_58693[(2)]);
var state_58693__$1 = state_58693;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58693__$1,inst_58691);
} else {
if((state_val_58694 === (12))){
var inst_58622 = (state_58693[(2)]);
var state_58693__$1 = state_58693;
var statearr_58743_59921 = state_58693__$1;
(statearr_58743_59921[(2)] = inst_58622);

(statearr_58743_59921[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (2))){
var state_58693__$1 = state_58693;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58693__$1,(4),ch);
} else {
if((state_val_58694 === (23))){
var state_58693__$1 = state_58693;
var statearr_58744_59925 = state_58693__$1;
(statearr_58744_59925[(2)] = null);

(statearr_58744_59925[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (35))){
var inst_58675 = (state_58693[(2)]);
var state_58693__$1 = state_58693;
var statearr_58745_59926 = state_58693__$1;
(statearr_58745_59926[(2)] = inst_58675);

(statearr_58745_59926[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (19))){
var inst_58594 = (state_58693[(7)]);
var inst_58598 = cljs.core.chunk_first(inst_58594);
var inst_58599 = cljs.core.chunk_rest(inst_58594);
var inst_58600 = cljs.core.count(inst_58598);
var inst_58572 = inst_58599;
var inst_58573 = inst_58598;
var inst_58574 = inst_58600;
var inst_58575 = (0);
var state_58693__$1 = (function (){var statearr_58746 = state_58693;
(statearr_58746[(14)] = inst_58572);

(statearr_58746[(15)] = inst_58573);

(statearr_58746[(16)] = inst_58574);

(statearr_58746[(17)] = inst_58575);

return statearr_58746;
})();
var statearr_58747_59931 = state_58693__$1;
(statearr_58747_59931[(2)] = null);

(statearr_58747_59931[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (11))){
var inst_58572 = (state_58693[(14)]);
var inst_58594 = (state_58693[(7)]);
var inst_58594__$1 = cljs.core.seq(inst_58572);
var state_58693__$1 = (function (){var statearr_58748 = state_58693;
(statearr_58748[(7)] = inst_58594__$1);

return statearr_58748;
})();
if(inst_58594__$1){
var statearr_58749_59932 = state_58693__$1;
(statearr_58749_59932[(1)] = (16));

} else {
var statearr_58750_59933 = state_58693__$1;
(statearr_58750_59933[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (9))){
var inst_58624 = (state_58693[(2)]);
var state_58693__$1 = state_58693;
var statearr_58751_59934 = state_58693__$1;
(statearr_58751_59934[(2)] = inst_58624);

(statearr_58751_59934[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (5))){
var inst_58570 = cljs.core.deref(cs);
var inst_58571 = cljs.core.seq(inst_58570);
var inst_58572 = inst_58571;
var inst_58573 = null;
var inst_58574 = (0);
var inst_58575 = (0);
var state_58693__$1 = (function (){var statearr_58752 = state_58693;
(statearr_58752[(14)] = inst_58572);

(statearr_58752[(15)] = inst_58573);

(statearr_58752[(16)] = inst_58574);

(statearr_58752[(17)] = inst_58575);

return statearr_58752;
})();
var statearr_58753_59935 = state_58693__$1;
(statearr_58753_59935[(2)] = null);

(statearr_58753_59935[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (14))){
var state_58693__$1 = state_58693;
var statearr_58754_59936 = state_58693__$1;
(statearr_58754_59936[(2)] = null);

(statearr_58754_59936[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (45))){
var inst_58683 = (state_58693[(2)]);
var state_58693__$1 = state_58693;
var statearr_58755_59937 = state_58693__$1;
(statearr_58755_59937[(2)] = inst_58683);

(statearr_58755_59937[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (26))){
var inst_58627 = (state_58693[(27)]);
var inst_58679 = (state_58693[(2)]);
var inst_58680 = cljs.core.seq(inst_58627);
var state_58693__$1 = (function (){var statearr_58756 = state_58693;
(statearr_58756[(29)] = inst_58679);

return statearr_58756;
})();
if(inst_58680){
var statearr_58757_59938 = state_58693__$1;
(statearr_58757_59938[(1)] = (42));

} else {
var statearr_58758_59939 = state_58693__$1;
(statearr_58758_59939[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (16))){
var inst_58594 = (state_58693[(7)]);
var inst_58596 = cljs.core.chunked_seq_QMARK_(inst_58594);
var state_58693__$1 = state_58693;
if(inst_58596){
var statearr_58759_59940 = state_58693__$1;
(statearr_58759_59940[(1)] = (19));

} else {
var statearr_58760_59941 = state_58693__$1;
(statearr_58760_59941[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (38))){
var inst_58672 = (state_58693[(2)]);
var state_58693__$1 = state_58693;
var statearr_58761_59942 = state_58693__$1;
(statearr_58761_59942[(2)] = inst_58672);

(statearr_58761_59942[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (30))){
var state_58693__$1 = state_58693;
var statearr_58762_59943 = state_58693__$1;
(statearr_58762_59943[(2)] = null);

(statearr_58762_59943[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (10))){
var inst_58573 = (state_58693[(15)]);
var inst_58575 = (state_58693[(17)]);
var inst_58583 = cljs.core._nth(inst_58573,inst_58575);
var inst_58584 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58583,(0),null);
var inst_58585 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58583,(1),null);
var state_58693__$1 = (function (){var statearr_58763 = state_58693;
(statearr_58763[(24)] = inst_58584);

return statearr_58763;
})();
if(cljs.core.truth_(inst_58585)){
var statearr_58764_59944 = state_58693__$1;
(statearr_58764_59944[(1)] = (13));

} else {
var statearr_58765_59945 = state_58693__$1;
(statearr_58765_59945[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (18))){
var inst_58620 = (state_58693[(2)]);
var state_58693__$1 = state_58693;
var statearr_58766_59946 = state_58693__$1;
(statearr_58766_59946[(2)] = inst_58620);

(statearr_58766_59946[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (42))){
var state_58693__$1 = state_58693;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58693__$1,(45),dchan);
} else {
if((state_val_58694 === (37))){
var inst_58653 = (state_58693[(23)]);
var inst_58662 = (state_58693[(22)]);
var inst_58563 = (state_58693[(12)]);
var inst_58662__$1 = cljs.core.first(inst_58653);
var inst_58663 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_58662__$1,inst_58563,done);
var state_58693__$1 = (function (){var statearr_58767 = state_58693;
(statearr_58767[(22)] = inst_58662__$1);

return statearr_58767;
})();
if(cljs.core.truth_(inst_58663)){
var statearr_58768_59947 = state_58693__$1;
(statearr_58768_59947[(1)] = (39));

} else {
var statearr_58769_59948 = state_58693__$1;
(statearr_58769_59948[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58694 === (8))){
var inst_58575 = (state_58693[(17)]);
var inst_58574 = (state_58693[(16)]);
var inst_58577 = (inst_58575 < inst_58574);
var inst_58578 = inst_58577;
var state_58693__$1 = state_58693;
if(cljs.core.truth_(inst_58578)){
var statearr_58770_59949 = state_58693__$1;
(statearr_58770_59949[(1)] = (10));

} else {
var statearr_58771_59950 = state_58693__$1;
(statearr_58771_59950[(1)] = (11));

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
var cljs$core$async$mult_$_state_machine__58020__auto__ = null;
var cljs$core$async$mult_$_state_machine__58020__auto____0 = (function (){
var statearr_58772 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_58772[(0)] = cljs$core$async$mult_$_state_machine__58020__auto__);

(statearr_58772[(1)] = (1));

return statearr_58772;
});
var cljs$core$async$mult_$_state_machine__58020__auto____1 = (function (state_58693){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_58693);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e58773){var ex__58023__auto__ = e58773;
var statearr_58774_59952 = state_58693;
(statearr_58774_59952[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_58693[(4)]))){
var statearr_58775_59953 = state_58693;
(statearr_58775_59953[(1)] = cljs.core.first((state_58693[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59954 = state_58693;
state_58693 = G__59954;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__58020__auto__ = function(state_58693){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__58020__auto____1.call(this,state_58693);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__58020__auto____0;
cljs$core$async$mult_$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__58020__auto____1;
return cljs$core$async$mult_$_state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_58776 = f__58091__auto__();
(statearr_58776[(6)] = c__58090__auto___59794);

return statearr_58776;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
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
var G__58778 = arguments.length;
switch (G__58778) {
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

var cljs$core$async$Mix$admix_STAR_$dyn_59958 = (function (m,ch){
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
return cljs$core$async$Mix$admix_STAR_$dyn_59958(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_59959 = (function (m,ch){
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
return cljs$core$async$Mix$unmix_STAR_$dyn_59959(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_59962 = (function (m){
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
return cljs$core$async$Mix$unmix_all_STAR_$dyn_59962(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_59963 = (function (m,state_map){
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
return cljs$core$async$Mix$toggle_STAR_$dyn_59963(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_59964 = (function (m,mode){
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
return cljs$core$async$Mix$solo_mode_STAR_$dyn_59964(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___59965 = arguments.length;
var i__5898__auto___59966 = (0);
while(true){
if((i__5898__auto___59966 < len__5897__auto___59965)){
args__5903__auto__.push((arguments[i__5898__auto___59966]));

var G__59967 = (i__5898__auto___59966 + (1));
i__5898__auto___59966 = G__59967;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__58783){
var map__58784 = p__58783;
var map__58784__$1 = cljs.core.__destructure_map(map__58784);
var opts = map__58784__$1;
var statearr_58785_59968 = state;
(statearr_58785_59968[(1)] = cont_block);


var temp__5825__auto__ = cljs.core.async.do_alts((function (val){
var statearr_58786_59969 = state;
(statearr_58786_59969[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5825__auto__)){
var cb = temp__5825__auto__;
var statearr_58787_59970 = state;
(statearr_58787_59970[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq58779){
var G__58780 = cljs.core.first(seq58779);
var seq58779__$1 = cljs.core.next(seq58779);
var G__58781 = cljs.core.first(seq58779__$1);
var seq58779__$2 = cljs.core.next(seq58779__$1);
var G__58782 = cljs.core.first(seq58779__$2);
var seq58779__$3 = cljs.core.next(seq58779__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__58780,G__58781,G__58782,seq58779__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async58788 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta58789){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta58789 = meta58789;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async58788.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_58790,meta58789__$1){
var self__ = this;
var _58790__$1 = this;
return (new cljs.core.async.t_cljs$core$async58788(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta58789__$1));
}));

(cljs.core.async.t_cljs$core$async58788.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_58790){
var self__ = this;
var _58790__$1 = this;
return self__.meta58789;
}));

(cljs.core.async.t_cljs$core$async58788.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58788.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async58788.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58788.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async58788.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async58788.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async58788.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async58788.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+"mode must be one of: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)))+"\n"+"(solo-modes mode)")));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async58788.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta58789","meta58789",388786451,null)], null);
}));

(cljs.core.async.t_cljs$core$async58788.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async58788.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async58788");

(cljs.core.async.t_cljs$core$async58788.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async58788");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async58788.
 */
cljs.core.async.__GT_t_cljs$core$async58788 = (function cljs$core$async$__GT_t_cljs$core$async58788(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta58789){
return (new cljs.core.async.t_cljs$core$async58788(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta58789));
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
var m = (new cljs.core.async.t_cljs$core$async58788(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__58090__auto___59978 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_58858){
var state_val_58859 = (state_58858[(1)]);
if((state_val_58859 === (7))){
var inst_58818 = (state_58858[(2)]);
var state_58858__$1 = state_58858;
if(cljs.core.truth_(inst_58818)){
var statearr_58860_59982 = state_58858__$1;
(statearr_58860_59982[(1)] = (8));

} else {
var statearr_58861_59983 = state_58858__$1;
(statearr_58861_59983[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (20))){
var inst_58811 = (state_58858[(7)]);
var state_58858__$1 = state_58858;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58858__$1,(23),out,inst_58811);
} else {
if((state_val_58859 === (1))){
var inst_58794 = calc_state();
var inst_58795 = cljs.core.__destructure_map(inst_58794);
var inst_58796 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58795,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_58797 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58795,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_58798 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58795,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_58799 = inst_58794;
var state_58858__$1 = (function (){var statearr_58862 = state_58858;
(statearr_58862[(8)] = inst_58796);

(statearr_58862[(9)] = inst_58797);

(statearr_58862[(10)] = inst_58798);

(statearr_58862[(11)] = inst_58799);

return statearr_58862;
})();
var statearr_58863_59984 = state_58858__$1;
(statearr_58863_59984[(2)] = null);

(statearr_58863_59984[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (24))){
var inst_58802 = (state_58858[(12)]);
var inst_58799 = inst_58802;
var state_58858__$1 = (function (){var statearr_58864 = state_58858;
(statearr_58864[(11)] = inst_58799);

return statearr_58864;
})();
var statearr_58865_59986 = state_58858__$1;
(statearr_58865_59986[(2)] = null);

(statearr_58865_59986[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (4))){
var inst_58811 = (state_58858[(7)]);
var inst_58813 = (state_58858[(13)]);
var inst_58810 = (state_58858[(2)]);
var inst_58811__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58810,(0),null);
var inst_58812 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58810,(1),null);
var inst_58813__$1 = (inst_58811__$1 == null);
var state_58858__$1 = (function (){var statearr_58866 = state_58858;
(statearr_58866[(7)] = inst_58811__$1);

(statearr_58866[(14)] = inst_58812);

(statearr_58866[(13)] = inst_58813__$1);

return statearr_58866;
})();
if(cljs.core.truth_(inst_58813__$1)){
var statearr_58867_59987 = state_58858__$1;
(statearr_58867_59987[(1)] = (5));

} else {
var statearr_58868_59988 = state_58858__$1;
(statearr_58868_59988[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (15))){
var inst_58803 = (state_58858[(15)]);
var inst_58832 = (state_58858[(16)]);
var inst_58832__$1 = cljs.core.empty_QMARK_(inst_58803);
var state_58858__$1 = (function (){var statearr_58869 = state_58858;
(statearr_58869[(16)] = inst_58832__$1);

return statearr_58869;
})();
if(inst_58832__$1){
var statearr_58870_59989 = state_58858__$1;
(statearr_58870_59989[(1)] = (17));

} else {
var statearr_58871_59990 = state_58858__$1;
(statearr_58871_59990[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (21))){
var inst_58802 = (state_58858[(12)]);
var inst_58799 = inst_58802;
var state_58858__$1 = (function (){var statearr_58872 = state_58858;
(statearr_58872[(11)] = inst_58799);

return statearr_58872;
})();
var statearr_58873_59991 = state_58858__$1;
(statearr_58873_59991[(2)] = null);

(statearr_58873_59991[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (13))){
var inst_58825 = (state_58858[(2)]);
var inst_58826 = calc_state();
var inst_58799 = inst_58826;
var state_58858__$1 = (function (){var statearr_58874 = state_58858;
(statearr_58874[(17)] = inst_58825);

(statearr_58874[(11)] = inst_58799);

return statearr_58874;
})();
var statearr_58875_59992 = state_58858__$1;
(statearr_58875_59992[(2)] = null);

(statearr_58875_59992[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (22))){
var inst_58852 = (state_58858[(2)]);
var state_58858__$1 = state_58858;
var statearr_58876_59994 = state_58858__$1;
(statearr_58876_59994[(2)] = inst_58852);

(statearr_58876_59994[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (6))){
var inst_58812 = (state_58858[(14)]);
var inst_58816 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_58812,change);
var state_58858__$1 = state_58858;
var statearr_58877_59995 = state_58858__$1;
(statearr_58877_59995[(2)] = inst_58816);

(statearr_58877_59995[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (25))){
var state_58858__$1 = state_58858;
var statearr_58878_59996 = state_58858__$1;
(statearr_58878_59996[(2)] = null);

(statearr_58878_59996[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (17))){
var inst_58804 = (state_58858[(18)]);
var inst_58812 = (state_58858[(14)]);
var inst_58834 = (inst_58804.cljs$core$IFn$_invoke$arity$1 ? inst_58804.cljs$core$IFn$_invoke$arity$1(inst_58812) : inst_58804.call(null,inst_58812));
var inst_58835 = cljs.core.not(inst_58834);
var state_58858__$1 = state_58858;
var statearr_58879_59997 = state_58858__$1;
(statearr_58879_59997[(2)] = inst_58835);

(statearr_58879_59997[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (3))){
var inst_58856 = (state_58858[(2)]);
var state_58858__$1 = state_58858;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58858__$1,inst_58856);
} else {
if((state_val_58859 === (12))){
var state_58858__$1 = state_58858;
var statearr_58880_59998 = state_58858__$1;
(statearr_58880_59998[(2)] = null);

(statearr_58880_59998[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (2))){
var inst_58799 = (state_58858[(11)]);
var inst_58802 = (state_58858[(12)]);
var inst_58802__$1 = cljs.core.__destructure_map(inst_58799);
var inst_58803 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58802__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_58804 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58802__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_58805 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58802__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_58858__$1 = (function (){var statearr_58881 = state_58858;
(statearr_58881[(12)] = inst_58802__$1);

(statearr_58881[(15)] = inst_58803);

(statearr_58881[(18)] = inst_58804);

return statearr_58881;
})();
return cljs.core.async.ioc_alts_BANG_(state_58858__$1,(4),inst_58805);
} else {
if((state_val_58859 === (23))){
var inst_58843 = (state_58858[(2)]);
var state_58858__$1 = state_58858;
if(cljs.core.truth_(inst_58843)){
var statearr_58882_59999 = state_58858__$1;
(statearr_58882_59999[(1)] = (24));

} else {
var statearr_58883_60000 = state_58858__$1;
(statearr_58883_60000[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (19))){
var inst_58838 = (state_58858[(2)]);
var state_58858__$1 = state_58858;
var statearr_58884_60001 = state_58858__$1;
(statearr_58884_60001[(2)] = inst_58838);

(statearr_58884_60001[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (11))){
var inst_58812 = (state_58858[(14)]);
var inst_58822 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_58812);
var state_58858__$1 = state_58858;
var statearr_58885_60002 = state_58858__$1;
(statearr_58885_60002[(2)] = inst_58822);

(statearr_58885_60002[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (9))){
var inst_58803 = (state_58858[(15)]);
var inst_58812 = (state_58858[(14)]);
var inst_58829 = (state_58858[(19)]);
var inst_58829__$1 = (inst_58803.cljs$core$IFn$_invoke$arity$1 ? inst_58803.cljs$core$IFn$_invoke$arity$1(inst_58812) : inst_58803.call(null,inst_58812));
var state_58858__$1 = (function (){var statearr_58886 = state_58858;
(statearr_58886[(19)] = inst_58829__$1);

return statearr_58886;
})();
if(cljs.core.truth_(inst_58829__$1)){
var statearr_58887_60003 = state_58858__$1;
(statearr_58887_60003[(1)] = (14));

} else {
var statearr_58888_60004 = state_58858__$1;
(statearr_58888_60004[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (5))){
var inst_58813 = (state_58858[(13)]);
var state_58858__$1 = state_58858;
var statearr_58889_60005 = state_58858__$1;
(statearr_58889_60005[(2)] = inst_58813);

(statearr_58889_60005[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (14))){
var inst_58829 = (state_58858[(19)]);
var state_58858__$1 = state_58858;
var statearr_58890_60006 = state_58858__$1;
(statearr_58890_60006[(2)] = inst_58829);

(statearr_58890_60006[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (26))){
var inst_58848 = (state_58858[(2)]);
var state_58858__$1 = state_58858;
var statearr_58891_60007 = state_58858__$1;
(statearr_58891_60007[(2)] = inst_58848);

(statearr_58891_60007[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (16))){
var inst_58840 = (state_58858[(2)]);
var state_58858__$1 = state_58858;
if(cljs.core.truth_(inst_58840)){
var statearr_58892_60008 = state_58858__$1;
(statearr_58892_60008[(1)] = (20));

} else {
var statearr_58893_60009 = state_58858__$1;
(statearr_58893_60009[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (10))){
var inst_58854 = (state_58858[(2)]);
var state_58858__$1 = state_58858;
var statearr_58894_60010 = state_58858__$1;
(statearr_58894_60010[(2)] = inst_58854);

(statearr_58894_60010[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (18))){
var inst_58832 = (state_58858[(16)]);
var state_58858__$1 = state_58858;
var statearr_58895_60011 = state_58858__$1;
(statearr_58895_60011[(2)] = inst_58832);

(statearr_58895_60011[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58859 === (8))){
var inst_58811 = (state_58858[(7)]);
var inst_58820 = (inst_58811 == null);
var state_58858__$1 = state_58858;
if(cljs.core.truth_(inst_58820)){
var statearr_58896_60012 = state_58858__$1;
(statearr_58896_60012[(1)] = (11));

} else {
var statearr_58897_60013 = state_58858__$1;
(statearr_58897_60013[(1)] = (12));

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
var cljs$core$async$mix_$_state_machine__58020__auto__ = null;
var cljs$core$async$mix_$_state_machine__58020__auto____0 = (function (){
var statearr_58898 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_58898[(0)] = cljs$core$async$mix_$_state_machine__58020__auto__);

(statearr_58898[(1)] = (1));

return statearr_58898;
});
var cljs$core$async$mix_$_state_machine__58020__auto____1 = (function (state_58858){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_58858);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e58899){var ex__58023__auto__ = e58899;
var statearr_58900_60014 = state_58858;
(statearr_58900_60014[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_58858[(4)]))){
var statearr_58901_60015 = state_58858;
(statearr_58901_60015[(1)] = cljs.core.first((state_58858[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60016 = state_58858;
state_58858 = G__60016;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__58020__auto__ = function(state_58858){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__58020__auto____1.call(this,state_58858);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__58020__auto____0;
cljs$core$async$mix_$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__58020__auto____1;
return cljs$core$async$mix_$_state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_58902 = f__58091__auto__();
(statearr_58902[(6)] = c__58090__auto___59978);

return statearr_58902;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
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

var cljs$core$async$Pub$sub_STAR_$dyn_60017 = (function (p,v,ch,close_QMARK_){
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
return cljs$core$async$Pub$sub_STAR_$dyn_60017(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_60018 = (function (p,v,ch){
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
return cljs$core$async$Pub$unsub_STAR_$dyn_60018(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_60019 = (function() {
var G__60020 = null;
var G__60020__1 = (function (p){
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
var G__60020__2 = (function (p,v){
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
G__60020 = function(p,v){
switch(arguments.length){
case 1:
return G__60020__1.call(this,p);
case 2:
return G__60020__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__60020.cljs$core$IFn$_invoke$arity$1 = G__60020__1;
G__60020.cljs$core$IFn$_invoke$arity$2 = G__60020__2;
return G__60020;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__58904 = arguments.length;
switch (G__58904) {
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
return cljs$core$async$Pub$unsub_all_STAR_$dyn_60019(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_60019(p,v);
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
cljs.core.async.t_cljs$core$async58908 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta58909){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta58909 = meta58909;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async58908.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_58910,meta58909__$1){
var self__ = this;
var _58910__$1 = this;
return (new cljs.core.async.t_cljs$core$async58908(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta58909__$1));
}));

(cljs.core.async.t_cljs$core$async58908.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_58910){
var self__ = this;
var _58910__$1 = this;
return self__.meta58909;
}));

(cljs.core.async.t_cljs$core$async58908.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58908.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async58908.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58908.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async58908.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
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

(cljs.core.async.t_cljs$core$async58908.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async58908.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async58908.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta58909","meta58909",168647007,null)], null);
}));

(cljs.core.async.t_cljs$core$async58908.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async58908.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async58908");

(cljs.core.async.t_cljs$core$async58908.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async58908");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async58908.
 */
cljs.core.async.__GT_t_cljs$core$async58908 = (function cljs$core$async$__GT_t_cljs$core$async58908(ch,topic_fn,buf_fn,mults,ensure_mult,meta58909){
return (new cljs.core.async.t_cljs$core$async58908(ch,topic_fn,buf_fn,mults,ensure_mult,meta58909));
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
var G__58907 = arguments.length;
switch (G__58907) {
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
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__58905_SHARP_){
if(cljs.core.truth_((p1__58905_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__58905_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__58905_SHARP_.call(null,topic)))){
return p1__58905_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__58905_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async58908(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__58090__auto___60023 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_58982){
var state_val_58983 = (state_58982[(1)]);
if((state_val_58983 === (7))){
var inst_58978 = (state_58982[(2)]);
var state_58982__$1 = state_58982;
var statearr_58984_60024 = state_58982__$1;
(statearr_58984_60024[(2)] = inst_58978);

(statearr_58984_60024[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (20))){
var state_58982__$1 = state_58982;
var statearr_58985_60025 = state_58982__$1;
(statearr_58985_60025[(2)] = null);

(statearr_58985_60025[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (1))){
var state_58982__$1 = state_58982;
var statearr_58986_60026 = state_58982__$1;
(statearr_58986_60026[(2)] = null);

(statearr_58986_60026[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (24))){
var inst_58961 = (state_58982[(7)]);
var inst_58970 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_58961);
var state_58982__$1 = state_58982;
var statearr_58987_60027 = state_58982__$1;
(statearr_58987_60027[(2)] = inst_58970);

(statearr_58987_60027[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (4))){
var inst_58913 = (state_58982[(8)]);
var inst_58913__$1 = (state_58982[(2)]);
var inst_58914 = (inst_58913__$1 == null);
var state_58982__$1 = (function (){var statearr_58988 = state_58982;
(statearr_58988[(8)] = inst_58913__$1);

return statearr_58988;
})();
if(cljs.core.truth_(inst_58914)){
var statearr_58989_60028 = state_58982__$1;
(statearr_58989_60028[(1)] = (5));

} else {
var statearr_58990_60029 = state_58982__$1;
(statearr_58990_60029[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (15))){
var inst_58955 = (state_58982[(2)]);
var state_58982__$1 = state_58982;
var statearr_58991_60030 = state_58982__$1;
(statearr_58991_60030[(2)] = inst_58955);

(statearr_58991_60030[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (21))){
var inst_58975 = (state_58982[(2)]);
var state_58982__$1 = (function (){var statearr_58992 = state_58982;
(statearr_58992[(9)] = inst_58975);

return statearr_58992;
})();
var statearr_58993_60031 = state_58982__$1;
(statearr_58993_60031[(2)] = null);

(statearr_58993_60031[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (13))){
var inst_58937 = (state_58982[(10)]);
var inst_58939 = cljs.core.chunked_seq_QMARK_(inst_58937);
var state_58982__$1 = state_58982;
if(inst_58939){
var statearr_58994_60032 = state_58982__$1;
(statearr_58994_60032[(1)] = (16));

} else {
var statearr_58995_60033 = state_58982__$1;
(statearr_58995_60033[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (22))){
var inst_58967 = (state_58982[(2)]);
var state_58982__$1 = state_58982;
if(cljs.core.truth_(inst_58967)){
var statearr_58996_60034 = state_58982__$1;
(statearr_58996_60034[(1)] = (23));

} else {
var statearr_58997_60035 = state_58982__$1;
(statearr_58997_60035[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (6))){
var inst_58913 = (state_58982[(8)]);
var inst_58961 = (state_58982[(7)]);
var inst_58963 = (state_58982[(11)]);
var inst_58961__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_58913) : topic_fn.call(null,inst_58913));
var inst_58962 = cljs.core.deref(mults);
var inst_58963__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58962,inst_58961__$1);
var state_58982__$1 = (function (){var statearr_58998 = state_58982;
(statearr_58998[(7)] = inst_58961__$1);

(statearr_58998[(11)] = inst_58963__$1);

return statearr_58998;
})();
if(cljs.core.truth_(inst_58963__$1)){
var statearr_58999_60036 = state_58982__$1;
(statearr_58999_60036[(1)] = (19));

} else {
var statearr_59000_60037 = state_58982__$1;
(statearr_59000_60037[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (25))){
var inst_58972 = (state_58982[(2)]);
var state_58982__$1 = state_58982;
var statearr_59001_60038 = state_58982__$1;
(statearr_59001_60038[(2)] = inst_58972);

(statearr_59001_60038[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (17))){
var inst_58937 = (state_58982[(10)]);
var inst_58946 = cljs.core.first(inst_58937);
var inst_58947 = cljs.core.async.muxch_STAR_(inst_58946);
var inst_58948 = cljs.core.async.close_BANG_(inst_58947);
var inst_58949 = cljs.core.next(inst_58937);
var inst_58923 = inst_58949;
var inst_58924 = null;
var inst_58925 = (0);
var inst_58926 = (0);
var state_58982__$1 = (function (){var statearr_59002 = state_58982;
(statearr_59002[(12)] = inst_58948);

(statearr_59002[(13)] = inst_58923);

(statearr_59002[(14)] = inst_58924);

(statearr_59002[(15)] = inst_58925);

(statearr_59002[(16)] = inst_58926);

return statearr_59002;
})();
var statearr_59003_60039 = state_58982__$1;
(statearr_59003_60039[(2)] = null);

(statearr_59003_60039[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (3))){
var inst_58980 = (state_58982[(2)]);
var state_58982__$1 = state_58982;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58982__$1,inst_58980);
} else {
if((state_val_58983 === (12))){
var inst_58957 = (state_58982[(2)]);
var state_58982__$1 = state_58982;
var statearr_59004_60040 = state_58982__$1;
(statearr_59004_60040[(2)] = inst_58957);

(statearr_59004_60040[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (2))){
var state_58982__$1 = state_58982;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58982__$1,(4),ch);
} else {
if((state_val_58983 === (23))){
var state_58982__$1 = state_58982;
var statearr_59005_60041 = state_58982__$1;
(statearr_59005_60041[(2)] = null);

(statearr_59005_60041[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (19))){
var inst_58963 = (state_58982[(11)]);
var inst_58913 = (state_58982[(8)]);
var inst_58965 = cljs.core.async.muxch_STAR_(inst_58963);
var state_58982__$1 = state_58982;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58982__$1,(22),inst_58965,inst_58913);
} else {
if((state_val_58983 === (11))){
var inst_58923 = (state_58982[(13)]);
var inst_58937 = (state_58982[(10)]);
var inst_58937__$1 = cljs.core.seq(inst_58923);
var state_58982__$1 = (function (){var statearr_59006 = state_58982;
(statearr_59006[(10)] = inst_58937__$1);

return statearr_59006;
})();
if(inst_58937__$1){
var statearr_59007_60042 = state_58982__$1;
(statearr_59007_60042[(1)] = (13));

} else {
var statearr_59008_60043 = state_58982__$1;
(statearr_59008_60043[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (9))){
var inst_58959 = (state_58982[(2)]);
var state_58982__$1 = state_58982;
var statearr_59009_60044 = state_58982__$1;
(statearr_59009_60044[(2)] = inst_58959);

(statearr_59009_60044[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (5))){
var inst_58920 = cljs.core.deref(mults);
var inst_58921 = cljs.core.vals(inst_58920);
var inst_58922 = cljs.core.seq(inst_58921);
var inst_58923 = inst_58922;
var inst_58924 = null;
var inst_58925 = (0);
var inst_58926 = (0);
var state_58982__$1 = (function (){var statearr_59010 = state_58982;
(statearr_59010[(13)] = inst_58923);

(statearr_59010[(14)] = inst_58924);

(statearr_59010[(15)] = inst_58925);

(statearr_59010[(16)] = inst_58926);

return statearr_59010;
})();
var statearr_59011_60045 = state_58982__$1;
(statearr_59011_60045[(2)] = null);

(statearr_59011_60045[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (14))){
var state_58982__$1 = state_58982;
var statearr_59015_60046 = state_58982__$1;
(statearr_59015_60046[(2)] = null);

(statearr_59015_60046[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (16))){
var inst_58937 = (state_58982[(10)]);
var inst_58941 = cljs.core.chunk_first(inst_58937);
var inst_58942 = cljs.core.chunk_rest(inst_58937);
var inst_58943 = cljs.core.count(inst_58941);
var inst_58923 = inst_58942;
var inst_58924 = inst_58941;
var inst_58925 = inst_58943;
var inst_58926 = (0);
var state_58982__$1 = (function (){var statearr_59016 = state_58982;
(statearr_59016[(13)] = inst_58923);

(statearr_59016[(14)] = inst_58924);

(statearr_59016[(15)] = inst_58925);

(statearr_59016[(16)] = inst_58926);

return statearr_59016;
})();
var statearr_59017_60047 = state_58982__$1;
(statearr_59017_60047[(2)] = null);

(statearr_59017_60047[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (10))){
var inst_58924 = (state_58982[(14)]);
var inst_58926 = (state_58982[(16)]);
var inst_58923 = (state_58982[(13)]);
var inst_58925 = (state_58982[(15)]);
var inst_58931 = cljs.core._nth(inst_58924,inst_58926);
var inst_58932 = cljs.core.async.muxch_STAR_(inst_58931);
var inst_58933 = cljs.core.async.close_BANG_(inst_58932);
var inst_58934 = (inst_58926 + (1));
var tmp59012 = inst_58923;
var tmp59013 = inst_58925;
var tmp59014 = inst_58924;
var inst_58923__$1 = tmp59012;
var inst_58924__$1 = tmp59014;
var inst_58925__$1 = tmp59013;
var inst_58926__$1 = inst_58934;
var state_58982__$1 = (function (){var statearr_59018 = state_58982;
(statearr_59018[(17)] = inst_58933);

(statearr_59018[(13)] = inst_58923__$1);

(statearr_59018[(14)] = inst_58924__$1);

(statearr_59018[(15)] = inst_58925__$1);

(statearr_59018[(16)] = inst_58926__$1);

return statearr_59018;
})();
var statearr_59019_60048 = state_58982__$1;
(statearr_59019_60048[(2)] = null);

(statearr_59019_60048[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (18))){
var inst_58952 = (state_58982[(2)]);
var state_58982__$1 = state_58982;
var statearr_59020_60049 = state_58982__$1;
(statearr_59020_60049[(2)] = inst_58952);

(statearr_59020_60049[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58983 === (8))){
var inst_58926 = (state_58982[(16)]);
var inst_58925 = (state_58982[(15)]);
var inst_58928 = (inst_58926 < inst_58925);
var inst_58929 = inst_58928;
var state_58982__$1 = state_58982;
if(cljs.core.truth_(inst_58929)){
var statearr_59021_60050 = state_58982__$1;
(statearr_59021_60050[(1)] = (10));

} else {
var statearr_59022_60051 = state_58982__$1;
(statearr_59022_60051[(1)] = (11));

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
var cljs$core$async$state_machine__58020__auto__ = null;
var cljs$core$async$state_machine__58020__auto____0 = (function (){
var statearr_59023 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_59023[(0)] = cljs$core$async$state_machine__58020__auto__);

(statearr_59023[(1)] = (1));

return statearr_59023;
});
var cljs$core$async$state_machine__58020__auto____1 = (function (state_58982){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_58982);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e59024){var ex__58023__auto__ = e59024;
var statearr_59025_60052 = state_58982;
(statearr_59025_60052[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_58982[(4)]))){
var statearr_59026_60053 = state_58982;
(statearr_59026_60053[(1)] = cljs.core.first((state_58982[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60054 = state_58982;
state_58982 = G__60054;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$state_machine__58020__auto__ = function(state_58982){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58020__auto____1.call(this,state_58982);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58020__auto____0;
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58020__auto____1;
return cljs$core$async$state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_59027 = f__58091__auto__();
(statearr_59027[(6)] = c__58090__auto___60023);

return statearr_59027;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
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
var G__59029 = arguments.length;
switch (G__59029) {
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
var G__59031 = arguments.length;
switch (G__59031) {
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
var G__59033 = arguments.length;
switch (G__59033) {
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
var c__58090__auto___60059 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_59076){
var state_val_59077 = (state_59076[(1)]);
if((state_val_59077 === (7))){
var state_59076__$1 = state_59076;
var statearr_59078_60060 = state_59076__$1;
(statearr_59078_60060[(2)] = null);

(statearr_59078_60060[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59077 === (1))){
var state_59076__$1 = state_59076;
var statearr_59079_60061 = state_59076__$1;
(statearr_59079_60061[(2)] = null);

(statearr_59079_60061[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59077 === (4))){
var inst_59037 = (state_59076[(7)]);
var inst_59036 = (state_59076[(8)]);
var inst_59039 = (inst_59037 < inst_59036);
var state_59076__$1 = state_59076;
if(cljs.core.truth_(inst_59039)){
var statearr_59080_60062 = state_59076__$1;
(statearr_59080_60062[(1)] = (6));

} else {
var statearr_59081_60063 = state_59076__$1;
(statearr_59081_60063[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59077 === (15))){
var inst_59062 = (state_59076[(9)]);
var inst_59067 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_59062);
var state_59076__$1 = state_59076;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59076__$1,(17),out,inst_59067);
} else {
if((state_val_59077 === (13))){
var inst_59062 = (state_59076[(9)]);
var inst_59062__$1 = (state_59076[(2)]);
var inst_59063 = cljs.core.some(cljs.core.nil_QMARK_,inst_59062__$1);
var state_59076__$1 = (function (){var statearr_59082 = state_59076;
(statearr_59082[(9)] = inst_59062__$1);

return statearr_59082;
})();
if(cljs.core.truth_(inst_59063)){
var statearr_59083_60064 = state_59076__$1;
(statearr_59083_60064[(1)] = (14));

} else {
var statearr_59084_60065 = state_59076__$1;
(statearr_59084_60065[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59077 === (6))){
var state_59076__$1 = state_59076;
var statearr_59085_60066 = state_59076__$1;
(statearr_59085_60066[(2)] = null);

(statearr_59085_60066[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59077 === (17))){
var inst_59069 = (state_59076[(2)]);
var state_59076__$1 = (function (){var statearr_59087 = state_59076;
(statearr_59087[(10)] = inst_59069);

return statearr_59087;
})();
var statearr_59088_60067 = state_59076__$1;
(statearr_59088_60067[(2)] = null);

(statearr_59088_60067[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59077 === (3))){
var inst_59074 = (state_59076[(2)]);
var state_59076__$1 = state_59076;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59076__$1,inst_59074);
} else {
if((state_val_59077 === (12))){
var _ = (function (){var statearr_59089 = state_59076;
(statearr_59089[(4)] = cljs.core.rest((state_59076[(4)])));

return statearr_59089;
})();
var state_59076__$1 = state_59076;
var ex59086 = (state_59076__$1[(2)]);
var statearr_59090_60068 = state_59076__$1;
(statearr_59090_60068[(5)] = ex59086);


if((ex59086 instanceof Object)){
var statearr_59091_60069 = state_59076__$1;
(statearr_59091_60069[(1)] = (11));

(statearr_59091_60069[(5)] = null);

} else {
throw ex59086;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59077 === (2))){
var inst_59035 = cljs.core.reset_BANG_(dctr,cnt);
var inst_59036 = cnt;
var inst_59037 = (0);
var state_59076__$1 = (function (){var statearr_59092 = state_59076;
(statearr_59092[(11)] = inst_59035);

(statearr_59092[(8)] = inst_59036);

(statearr_59092[(7)] = inst_59037);

return statearr_59092;
})();
var statearr_59093_60070 = state_59076__$1;
(statearr_59093_60070[(2)] = null);

(statearr_59093_60070[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59077 === (11))){
var inst_59041 = (state_59076[(2)]);
var inst_59042 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_59076__$1 = (function (){var statearr_59094 = state_59076;
(statearr_59094[(12)] = inst_59041);

return statearr_59094;
})();
var statearr_59095_60071 = state_59076__$1;
(statearr_59095_60071[(2)] = inst_59042);

(statearr_59095_60071[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59077 === (9))){
var inst_59037 = (state_59076[(7)]);
var _ = (function (){var statearr_59096 = state_59076;
(statearr_59096[(4)] = cljs.core.cons((12),(state_59076[(4)])));

return statearr_59096;
})();
var inst_59048 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_59037) : chs__$1.call(null,inst_59037));
var inst_59049 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_59037) : done.call(null,inst_59037));
var inst_59050 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_59048,inst_59049);
var ___$1 = (function (){var statearr_59097 = state_59076;
(statearr_59097[(4)] = cljs.core.rest((state_59076[(4)])));

return statearr_59097;
})();
var state_59076__$1 = state_59076;
var statearr_59098_60072 = state_59076__$1;
(statearr_59098_60072[(2)] = inst_59050);

(statearr_59098_60072[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59077 === (5))){
var inst_59060 = (state_59076[(2)]);
var state_59076__$1 = (function (){var statearr_59099 = state_59076;
(statearr_59099[(13)] = inst_59060);

return statearr_59099;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59076__$1,(13),dchan);
} else {
if((state_val_59077 === (14))){
var inst_59065 = cljs.core.async.close_BANG_(out);
var state_59076__$1 = state_59076;
var statearr_59100_60073 = state_59076__$1;
(statearr_59100_60073[(2)] = inst_59065);

(statearr_59100_60073[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59077 === (16))){
var inst_59072 = (state_59076[(2)]);
var state_59076__$1 = state_59076;
var statearr_59101_60075 = state_59076__$1;
(statearr_59101_60075[(2)] = inst_59072);

(statearr_59101_60075[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59077 === (10))){
var inst_59037 = (state_59076[(7)]);
var inst_59053 = (state_59076[(2)]);
var inst_59054 = (inst_59037 + (1));
var inst_59037__$1 = inst_59054;
var state_59076__$1 = (function (){var statearr_59102 = state_59076;
(statearr_59102[(14)] = inst_59053);

(statearr_59102[(7)] = inst_59037__$1);

return statearr_59102;
})();
var statearr_59103_60076 = state_59076__$1;
(statearr_59103_60076[(2)] = null);

(statearr_59103_60076[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59077 === (8))){
var inst_59058 = (state_59076[(2)]);
var state_59076__$1 = state_59076;
var statearr_59104_60077 = state_59076__$1;
(statearr_59104_60077[(2)] = inst_59058);

(statearr_59104_60077[(1)] = (5));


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
var cljs$core$async$state_machine__58020__auto__ = null;
var cljs$core$async$state_machine__58020__auto____0 = (function (){
var statearr_59105 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_59105[(0)] = cljs$core$async$state_machine__58020__auto__);

(statearr_59105[(1)] = (1));

return statearr_59105;
});
var cljs$core$async$state_machine__58020__auto____1 = (function (state_59076){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_59076);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e59106){var ex__58023__auto__ = e59106;
var statearr_59107_60078 = state_59076;
(statearr_59107_60078[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_59076[(4)]))){
var statearr_59108_60079 = state_59076;
(statearr_59108_60079[(1)] = cljs.core.first((state_59076[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60080 = state_59076;
state_59076 = G__60080;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$state_machine__58020__auto__ = function(state_59076){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58020__auto____1.call(this,state_59076);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58020__auto____0;
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58020__auto____1;
return cljs$core$async$state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_59109 = f__58091__auto__();
(statearr_59109[(6)] = c__58090__auto___60059);

return statearr_59109;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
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
var G__59112 = arguments.length;
switch (G__59112) {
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
var c__58090__auto___60082 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_59144){
var state_val_59145 = (state_59144[(1)]);
if((state_val_59145 === (7))){
var inst_59123 = (state_59144[(7)]);
var inst_59124 = (state_59144[(8)]);
var inst_59123__$1 = (state_59144[(2)]);
var inst_59124__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_59123__$1,(0),null);
var inst_59125 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_59123__$1,(1),null);
var inst_59126 = (inst_59124__$1 == null);
var state_59144__$1 = (function (){var statearr_59146 = state_59144;
(statearr_59146[(7)] = inst_59123__$1);

(statearr_59146[(8)] = inst_59124__$1);

(statearr_59146[(9)] = inst_59125);

return statearr_59146;
})();
if(cljs.core.truth_(inst_59126)){
var statearr_59147_60083 = state_59144__$1;
(statearr_59147_60083[(1)] = (8));

} else {
var statearr_59148_60084 = state_59144__$1;
(statearr_59148_60084[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59145 === (1))){
var inst_59113 = cljs.core.vec(chs);
var inst_59114 = inst_59113;
var state_59144__$1 = (function (){var statearr_59149 = state_59144;
(statearr_59149[(10)] = inst_59114);

return statearr_59149;
})();
var statearr_59150_60085 = state_59144__$1;
(statearr_59150_60085[(2)] = null);

(statearr_59150_60085[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59145 === (4))){
var inst_59114 = (state_59144[(10)]);
var state_59144__$1 = state_59144;
return cljs.core.async.ioc_alts_BANG_(state_59144__$1,(7),inst_59114);
} else {
if((state_val_59145 === (6))){
var inst_59140 = (state_59144[(2)]);
var state_59144__$1 = state_59144;
var statearr_59151_60086 = state_59144__$1;
(statearr_59151_60086[(2)] = inst_59140);

(statearr_59151_60086[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59145 === (3))){
var inst_59142 = (state_59144[(2)]);
var state_59144__$1 = state_59144;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59144__$1,inst_59142);
} else {
if((state_val_59145 === (2))){
var inst_59114 = (state_59144[(10)]);
var inst_59116 = cljs.core.count(inst_59114);
var inst_59117 = (inst_59116 > (0));
var state_59144__$1 = state_59144;
if(cljs.core.truth_(inst_59117)){
var statearr_59153_60087 = state_59144__$1;
(statearr_59153_60087[(1)] = (4));

} else {
var statearr_59154_60088 = state_59144__$1;
(statearr_59154_60088[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59145 === (11))){
var inst_59114 = (state_59144[(10)]);
var inst_59133 = (state_59144[(2)]);
var tmp59152 = inst_59114;
var inst_59114__$1 = tmp59152;
var state_59144__$1 = (function (){var statearr_59155 = state_59144;
(statearr_59155[(11)] = inst_59133);

(statearr_59155[(10)] = inst_59114__$1);

return statearr_59155;
})();
var statearr_59156_60089 = state_59144__$1;
(statearr_59156_60089[(2)] = null);

(statearr_59156_60089[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59145 === (9))){
var inst_59124 = (state_59144[(8)]);
var state_59144__$1 = state_59144;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59144__$1,(11),out,inst_59124);
} else {
if((state_val_59145 === (5))){
var inst_59138 = cljs.core.async.close_BANG_(out);
var state_59144__$1 = state_59144;
var statearr_59157_60090 = state_59144__$1;
(statearr_59157_60090[(2)] = inst_59138);

(statearr_59157_60090[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59145 === (10))){
var inst_59136 = (state_59144[(2)]);
var state_59144__$1 = state_59144;
var statearr_59158_60091 = state_59144__$1;
(statearr_59158_60091[(2)] = inst_59136);

(statearr_59158_60091[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59145 === (8))){
var inst_59114 = (state_59144[(10)]);
var inst_59123 = (state_59144[(7)]);
var inst_59124 = (state_59144[(8)]);
var inst_59125 = (state_59144[(9)]);
var inst_59128 = (function (){var cs = inst_59114;
var vec__59119 = inst_59123;
var v = inst_59124;
var c = inst_59125;
return (function (p1__59110_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__59110_SHARP_);
});
})();
var inst_59129 = cljs.core.filterv(inst_59128,inst_59114);
var inst_59114__$1 = inst_59129;
var state_59144__$1 = (function (){var statearr_59159 = state_59144;
(statearr_59159[(10)] = inst_59114__$1);

return statearr_59159;
})();
var statearr_59160_60092 = state_59144__$1;
(statearr_59160_60092[(2)] = null);

(statearr_59160_60092[(1)] = (2));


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
var cljs$core$async$state_machine__58020__auto__ = null;
var cljs$core$async$state_machine__58020__auto____0 = (function (){
var statearr_59161 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_59161[(0)] = cljs$core$async$state_machine__58020__auto__);

(statearr_59161[(1)] = (1));

return statearr_59161;
});
var cljs$core$async$state_machine__58020__auto____1 = (function (state_59144){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_59144);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e59162){var ex__58023__auto__ = e59162;
var statearr_59163_60093 = state_59144;
(statearr_59163_60093[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_59144[(4)]))){
var statearr_59164_60094 = state_59144;
(statearr_59164_60094[(1)] = cljs.core.first((state_59144[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60095 = state_59144;
state_59144 = G__60095;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$state_machine__58020__auto__ = function(state_59144){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58020__auto____1.call(this,state_59144);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58020__auto____0;
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58020__auto____1;
return cljs$core$async$state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_59165 = f__58091__auto__();
(statearr_59165[(6)] = c__58090__auto___60082);

return statearr_59165;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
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
var G__59167 = arguments.length;
switch (G__59167) {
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
var c__58090__auto___60097 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_59191){
var state_val_59192 = (state_59191[(1)]);
if((state_val_59192 === (7))){
var inst_59173 = (state_59191[(7)]);
var inst_59173__$1 = (state_59191[(2)]);
var inst_59174 = (inst_59173__$1 == null);
var inst_59175 = cljs.core.not(inst_59174);
var state_59191__$1 = (function (){var statearr_59193 = state_59191;
(statearr_59193[(7)] = inst_59173__$1);

return statearr_59193;
})();
if(inst_59175){
var statearr_59194_60098 = state_59191__$1;
(statearr_59194_60098[(1)] = (8));

} else {
var statearr_59195_60099 = state_59191__$1;
(statearr_59195_60099[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59192 === (1))){
var inst_59168 = (0);
var state_59191__$1 = (function (){var statearr_59196 = state_59191;
(statearr_59196[(8)] = inst_59168);

return statearr_59196;
})();
var statearr_59197_60101 = state_59191__$1;
(statearr_59197_60101[(2)] = null);

(statearr_59197_60101[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59192 === (4))){
var state_59191__$1 = state_59191;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59191__$1,(7),ch);
} else {
if((state_val_59192 === (6))){
var inst_59186 = (state_59191[(2)]);
var state_59191__$1 = state_59191;
var statearr_59198_60102 = state_59191__$1;
(statearr_59198_60102[(2)] = inst_59186);

(statearr_59198_60102[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59192 === (3))){
var inst_59188 = (state_59191[(2)]);
var inst_59189 = cljs.core.async.close_BANG_(out);
var state_59191__$1 = (function (){var statearr_59199 = state_59191;
(statearr_59199[(9)] = inst_59188);

return statearr_59199;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_59191__$1,inst_59189);
} else {
if((state_val_59192 === (2))){
var inst_59168 = (state_59191[(8)]);
var inst_59170 = (inst_59168 < n);
var state_59191__$1 = state_59191;
if(cljs.core.truth_(inst_59170)){
var statearr_59200_60104 = state_59191__$1;
(statearr_59200_60104[(1)] = (4));

} else {
var statearr_59201_60105 = state_59191__$1;
(statearr_59201_60105[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59192 === (11))){
var inst_59168 = (state_59191[(8)]);
var inst_59178 = (state_59191[(2)]);
var inst_59179 = (inst_59168 + (1));
var inst_59168__$1 = inst_59179;
var state_59191__$1 = (function (){var statearr_59202 = state_59191;
(statearr_59202[(10)] = inst_59178);

(statearr_59202[(8)] = inst_59168__$1);

return statearr_59202;
})();
var statearr_59203_60106 = state_59191__$1;
(statearr_59203_60106[(2)] = null);

(statearr_59203_60106[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59192 === (9))){
var state_59191__$1 = state_59191;
var statearr_59204_60107 = state_59191__$1;
(statearr_59204_60107[(2)] = null);

(statearr_59204_60107[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59192 === (5))){
var state_59191__$1 = state_59191;
var statearr_59205_60108 = state_59191__$1;
(statearr_59205_60108[(2)] = null);

(statearr_59205_60108[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59192 === (10))){
var inst_59183 = (state_59191[(2)]);
var state_59191__$1 = state_59191;
var statearr_59206_60109 = state_59191__$1;
(statearr_59206_60109[(2)] = inst_59183);

(statearr_59206_60109[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59192 === (8))){
var inst_59173 = (state_59191[(7)]);
var state_59191__$1 = state_59191;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59191__$1,(11),out,inst_59173);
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
var cljs$core$async$state_machine__58020__auto__ = null;
var cljs$core$async$state_machine__58020__auto____0 = (function (){
var statearr_59207 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_59207[(0)] = cljs$core$async$state_machine__58020__auto__);

(statearr_59207[(1)] = (1));

return statearr_59207;
});
var cljs$core$async$state_machine__58020__auto____1 = (function (state_59191){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_59191);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e59208){var ex__58023__auto__ = e59208;
var statearr_59209_60110 = state_59191;
(statearr_59209_60110[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_59191[(4)]))){
var statearr_59210_60111 = state_59191;
(statearr_59210_60111[(1)] = cljs.core.first((state_59191[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60112 = state_59191;
state_59191 = G__60112;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$state_machine__58020__auto__ = function(state_59191){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58020__auto____1.call(this,state_59191);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58020__auto____0;
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58020__auto____1;
return cljs$core$async$state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_59211 = f__58091__auto__();
(statearr_59211[(6)] = c__58090__auto___60097);

return statearr_59211;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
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
cljs.core.async.t_cljs$core$async59216 = (function (f,ch,meta59214,_,fn1,meta59217){
this.f = f;
this.ch = ch;
this.meta59214 = meta59214;
this._ = _;
this.fn1 = fn1;
this.meta59217 = meta59217;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async59216.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_59218,meta59217__$1){
var self__ = this;
var _59218__$1 = this;
return (new cljs.core.async.t_cljs$core$async59216(self__.f,self__.ch,self__.meta59214,self__._,self__.fn1,meta59217__$1));
}));

(cljs.core.async.t_cljs$core$async59216.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_59218){
var self__ = this;
var _59218__$1 = this;
return self__.meta59217;
}));

(cljs.core.async.t_cljs$core$async59216.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59216.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async59216.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async59216.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__59212_SHARP_){
var G__59219 = (((p1__59212_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__59212_SHARP_) : self__.f.call(null,p1__59212_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__59219) : f1.call(null,G__59219));
});
}));

(cljs.core.async.t_cljs$core$async59216.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta59214","meta59214",-1784829526,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async59213","cljs.core.async/t_cljs$core$async59213",451422341,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta59217","meta59217",770568779,null)], null);
}));

(cljs.core.async.t_cljs$core$async59216.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async59216.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async59216");

(cljs.core.async.t_cljs$core$async59216.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async59216");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async59216.
 */
cljs.core.async.__GT_t_cljs$core$async59216 = (function cljs$core$async$__GT_t_cljs$core$async59216(f,ch,meta59214,_,fn1,meta59217){
return (new cljs.core.async.t_cljs$core$async59216(f,ch,meta59214,_,fn1,meta59217));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async59213 = (function (f,ch,meta59214){
this.f = f;
this.ch = ch;
this.meta59214 = meta59214;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async59213.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_59215,meta59214__$1){
var self__ = this;
var _59215__$1 = this;
return (new cljs.core.async.t_cljs$core$async59213(self__.f,self__.ch,meta59214__$1));
}));

(cljs.core.async.t_cljs$core$async59213.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_59215){
var self__ = this;
var _59215__$1 = this;
return self__.meta59214;
}));

(cljs.core.async.t_cljs$core$async59213.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59213.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async59213.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async59213.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59213.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async59216(self__.f,self__.ch,self__.meta59214,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5160__auto__ = ret;
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5160__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__59220 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__59220) : self__.f.call(null,G__59220));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async59213.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59213.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async59213.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta59214","meta59214",-1784829526,null)], null);
}));

(cljs.core.async.t_cljs$core$async59213.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async59213.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async59213");

(cljs.core.async.t_cljs$core$async59213.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async59213");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async59213.
 */
cljs.core.async.__GT_t_cljs$core$async59213 = (function cljs$core$async$__GT_t_cljs$core$async59213(f,ch,meta59214){
return (new cljs.core.async.t_cljs$core$async59213(f,ch,meta59214));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async59213(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async59221 = (function (f,ch,meta59222){
this.f = f;
this.ch = ch;
this.meta59222 = meta59222;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async59221.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_59223,meta59222__$1){
var self__ = this;
var _59223__$1 = this;
return (new cljs.core.async.t_cljs$core$async59221(self__.f,self__.ch,meta59222__$1));
}));

(cljs.core.async.t_cljs$core$async59221.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_59223){
var self__ = this;
var _59223__$1 = this;
return self__.meta59222;
}));

(cljs.core.async.t_cljs$core$async59221.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59221.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async59221.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59221.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async59221.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59221.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async59221.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta59222","meta59222",1439700765,null)], null);
}));

(cljs.core.async.t_cljs$core$async59221.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async59221.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async59221");

(cljs.core.async.t_cljs$core$async59221.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async59221");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async59221.
 */
cljs.core.async.__GT_t_cljs$core$async59221 = (function cljs$core$async$__GT_t_cljs$core$async59221(f,ch,meta59222){
return (new cljs.core.async.t_cljs$core$async59221(f,ch,meta59222));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async59221(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async59224 = (function (p,ch,meta59225){
this.p = p;
this.ch = ch;
this.meta59225 = meta59225;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async59224.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_59226,meta59225__$1){
var self__ = this;
var _59226__$1 = this;
return (new cljs.core.async.t_cljs$core$async59224(self__.p,self__.ch,meta59225__$1));
}));

(cljs.core.async.t_cljs$core$async59224.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_59226){
var self__ = this;
var _59226__$1 = this;
return self__.meta59225;
}));

(cljs.core.async.t_cljs$core$async59224.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59224.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async59224.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async59224.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59224.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async59224.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59224.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async59224.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta59225","meta59225",-1508990261,null)], null);
}));

(cljs.core.async.t_cljs$core$async59224.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async59224.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async59224");

(cljs.core.async.t_cljs$core$async59224.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async59224");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async59224.
 */
cljs.core.async.__GT_t_cljs$core$async59224 = (function cljs$core$async$__GT_t_cljs$core$async59224(p,ch,meta59225){
return (new cljs.core.async.t_cljs$core$async59224(p,ch,meta59225));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async59224(p,ch,cljs.core.PersistentArrayMap.EMPTY));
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
var G__59228 = arguments.length;
switch (G__59228) {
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
var c__58090__auto___60115 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_59249){
var state_val_59250 = (state_59249[(1)]);
if((state_val_59250 === (7))){
var inst_59245 = (state_59249[(2)]);
var state_59249__$1 = state_59249;
var statearr_59251_60116 = state_59249__$1;
(statearr_59251_60116[(2)] = inst_59245);

(statearr_59251_60116[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59250 === (1))){
var state_59249__$1 = state_59249;
var statearr_59252_60117 = state_59249__$1;
(statearr_59252_60117[(2)] = null);

(statearr_59252_60117[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59250 === (4))){
var inst_59231 = (state_59249[(7)]);
var inst_59231__$1 = (state_59249[(2)]);
var inst_59232 = (inst_59231__$1 == null);
var state_59249__$1 = (function (){var statearr_59253 = state_59249;
(statearr_59253[(7)] = inst_59231__$1);

return statearr_59253;
})();
if(cljs.core.truth_(inst_59232)){
var statearr_59254_60118 = state_59249__$1;
(statearr_59254_60118[(1)] = (5));

} else {
var statearr_59255_60119 = state_59249__$1;
(statearr_59255_60119[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59250 === (6))){
var inst_59231 = (state_59249[(7)]);
var inst_59236 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_59231) : p.call(null,inst_59231));
var state_59249__$1 = state_59249;
if(cljs.core.truth_(inst_59236)){
var statearr_59256_60120 = state_59249__$1;
(statearr_59256_60120[(1)] = (8));

} else {
var statearr_59257_60121 = state_59249__$1;
(statearr_59257_60121[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59250 === (3))){
var inst_59247 = (state_59249[(2)]);
var state_59249__$1 = state_59249;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59249__$1,inst_59247);
} else {
if((state_val_59250 === (2))){
var state_59249__$1 = state_59249;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59249__$1,(4),ch);
} else {
if((state_val_59250 === (11))){
var inst_59239 = (state_59249[(2)]);
var state_59249__$1 = state_59249;
var statearr_59258_60122 = state_59249__$1;
(statearr_59258_60122[(2)] = inst_59239);

(statearr_59258_60122[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59250 === (9))){
var state_59249__$1 = state_59249;
var statearr_59259_60123 = state_59249__$1;
(statearr_59259_60123[(2)] = null);

(statearr_59259_60123[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59250 === (5))){
var inst_59234 = cljs.core.async.close_BANG_(out);
var state_59249__$1 = state_59249;
var statearr_59260_60125 = state_59249__$1;
(statearr_59260_60125[(2)] = inst_59234);

(statearr_59260_60125[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59250 === (10))){
var inst_59242 = (state_59249[(2)]);
var state_59249__$1 = (function (){var statearr_59261 = state_59249;
(statearr_59261[(8)] = inst_59242);

return statearr_59261;
})();
var statearr_59262_60127 = state_59249__$1;
(statearr_59262_60127[(2)] = null);

(statearr_59262_60127[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59250 === (8))){
var inst_59231 = (state_59249[(7)]);
var state_59249__$1 = state_59249;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59249__$1,(11),out,inst_59231);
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
var cljs$core$async$state_machine__58020__auto__ = null;
var cljs$core$async$state_machine__58020__auto____0 = (function (){
var statearr_59263 = [null,null,null,null,null,null,null,null,null];
(statearr_59263[(0)] = cljs$core$async$state_machine__58020__auto__);

(statearr_59263[(1)] = (1));

return statearr_59263;
});
var cljs$core$async$state_machine__58020__auto____1 = (function (state_59249){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_59249);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e59264){var ex__58023__auto__ = e59264;
var statearr_59265_60128 = state_59249;
(statearr_59265_60128[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_59249[(4)]))){
var statearr_59266_60129 = state_59249;
(statearr_59266_60129[(1)] = cljs.core.first((state_59249[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60130 = state_59249;
state_59249 = G__60130;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$state_machine__58020__auto__ = function(state_59249){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58020__auto____1.call(this,state_59249);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58020__auto____0;
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58020__auto____1;
return cljs$core$async$state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_59267 = f__58091__auto__();
(statearr_59267[(6)] = c__58090__auto___60115);

return statearr_59267;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__59269 = arguments.length;
switch (G__59269) {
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
var c__58090__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_59331){
var state_val_59332 = (state_59331[(1)]);
if((state_val_59332 === (7))){
var inst_59327 = (state_59331[(2)]);
var state_59331__$1 = state_59331;
var statearr_59333_60132 = state_59331__$1;
(statearr_59333_60132[(2)] = inst_59327);

(statearr_59333_60132[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (20))){
var inst_59297 = (state_59331[(7)]);
var inst_59308 = (state_59331[(2)]);
var inst_59309 = cljs.core.next(inst_59297);
var inst_59283 = inst_59309;
var inst_59284 = null;
var inst_59285 = (0);
var inst_59286 = (0);
var state_59331__$1 = (function (){var statearr_59334 = state_59331;
(statearr_59334[(8)] = inst_59308);

(statearr_59334[(9)] = inst_59283);

(statearr_59334[(10)] = inst_59284);

(statearr_59334[(11)] = inst_59285);

(statearr_59334[(12)] = inst_59286);

return statearr_59334;
})();
var statearr_59335_60133 = state_59331__$1;
(statearr_59335_60133[(2)] = null);

(statearr_59335_60133[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (1))){
var state_59331__$1 = state_59331;
var statearr_59336_60134 = state_59331__$1;
(statearr_59336_60134[(2)] = null);

(statearr_59336_60134[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (4))){
var inst_59272 = (state_59331[(13)]);
var inst_59272__$1 = (state_59331[(2)]);
var inst_59273 = (inst_59272__$1 == null);
var state_59331__$1 = (function (){var statearr_59337 = state_59331;
(statearr_59337[(13)] = inst_59272__$1);

return statearr_59337;
})();
if(cljs.core.truth_(inst_59273)){
var statearr_59338_60135 = state_59331__$1;
(statearr_59338_60135[(1)] = (5));

} else {
var statearr_59339_60136 = state_59331__$1;
(statearr_59339_60136[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (15))){
var state_59331__$1 = state_59331;
var statearr_59343_60137 = state_59331__$1;
(statearr_59343_60137[(2)] = null);

(statearr_59343_60137[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (21))){
var state_59331__$1 = state_59331;
var statearr_59344_60138 = state_59331__$1;
(statearr_59344_60138[(2)] = null);

(statearr_59344_60138[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (13))){
var inst_59286 = (state_59331[(12)]);
var inst_59283 = (state_59331[(9)]);
var inst_59284 = (state_59331[(10)]);
var inst_59285 = (state_59331[(11)]);
var inst_59293 = (state_59331[(2)]);
var inst_59294 = (inst_59286 + (1));
var tmp59340 = inst_59284;
var tmp59341 = inst_59285;
var tmp59342 = inst_59283;
var inst_59283__$1 = tmp59342;
var inst_59284__$1 = tmp59340;
var inst_59285__$1 = tmp59341;
var inst_59286__$1 = inst_59294;
var state_59331__$1 = (function (){var statearr_59345 = state_59331;
(statearr_59345[(14)] = inst_59293);

(statearr_59345[(9)] = inst_59283__$1);

(statearr_59345[(10)] = inst_59284__$1);

(statearr_59345[(11)] = inst_59285__$1);

(statearr_59345[(12)] = inst_59286__$1);

return statearr_59345;
})();
var statearr_59346_60139 = state_59331__$1;
(statearr_59346_60139[(2)] = null);

(statearr_59346_60139[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (22))){
var state_59331__$1 = state_59331;
var statearr_59347_60140 = state_59331__$1;
(statearr_59347_60140[(2)] = null);

(statearr_59347_60140[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (6))){
var inst_59272 = (state_59331[(13)]);
var inst_59281 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_59272) : f.call(null,inst_59272));
var inst_59282 = cljs.core.seq(inst_59281);
var inst_59283 = inst_59282;
var inst_59284 = null;
var inst_59285 = (0);
var inst_59286 = (0);
var state_59331__$1 = (function (){var statearr_59348 = state_59331;
(statearr_59348[(9)] = inst_59283);

(statearr_59348[(10)] = inst_59284);

(statearr_59348[(11)] = inst_59285);

(statearr_59348[(12)] = inst_59286);

return statearr_59348;
})();
var statearr_59349_60141 = state_59331__$1;
(statearr_59349_60141[(2)] = null);

(statearr_59349_60141[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (17))){
var inst_59297 = (state_59331[(7)]);
var inst_59301 = cljs.core.chunk_first(inst_59297);
var inst_59302 = cljs.core.chunk_rest(inst_59297);
var inst_59303 = cljs.core.count(inst_59301);
var inst_59283 = inst_59302;
var inst_59284 = inst_59301;
var inst_59285 = inst_59303;
var inst_59286 = (0);
var state_59331__$1 = (function (){var statearr_59350 = state_59331;
(statearr_59350[(9)] = inst_59283);

(statearr_59350[(10)] = inst_59284);

(statearr_59350[(11)] = inst_59285);

(statearr_59350[(12)] = inst_59286);

return statearr_59350;
})();
var statearr_59351_60142 = state_59331__$1;
(statearr_59351_60142[(2)] = null);

(statearr_59351_60142[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (3))){
var inst_59329 = (state_59331[(2)]);
var state_59331__$1 = state_59331;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59331__$1,inst_59329);
} else {
if((state_val_59332 === (12))){
var inst_59317 = (state_59331[(2)]);
var state_59331__$1 = state_59331;
var statearr_59352_60143 = state_59331__$1;
(statearr_59352_60143[(2)] = inst_59317);

(statearr_59352_60143[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (2))){
var state_59331__$1 = state_59331;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59331__$1,(4),in$);
} else {
if((state_val_59332 === (23))){
var inst_59325 = (state_59331[(2)]);
var state_59331__$1 = state_59331;
var statearr_59353_60144 = state_59331__$1;
(statearr_59353_60144[(2)] = inst_59325);

(statearr_59353_60144[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (19))){
var inst_59312 = (state_59331[(2)]);
var state_59331__$1 = state_59331;
var statearr_59354_60145 = state_59331__$1;
(statearr_59354_60145[(2)] = inst_59312);

(statearr_59354_60145[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (11))){
var inst_59283 = (state_59331[(9)]);
var inst_59297 = (state_59331[(7)]);
var inst_59297__$1 = cljs.core.seq(inst_59283);
var state_59331__$1 = (function (){var statearr_59355 = state_59331;
(statearr_59355[(7)] = inst_59297__$1);

return statearr_59355;
})();
if(inst_59297__$1){
var statearr_59356_60146 = state_59331__$1;
(statearr_59356_60146[(1)] = (14));

} else {
var statearr_59357_60147 = state_59331__$1;
(statearr_59357_60147[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (9))){
var inst_59319 = (state_59331[(2)]);
var inst_59320 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_59331__$1 = (function (){var statearr_59358 = state_59331;
(statearr_59358[(15)] = inst_59319);

return statearr_59358;
})();
if(cljs.core.truth_(inst_59320)){
var statearr_59359_60148 = state_59331__$1;
(statearr_59359_60148[(1)] = (21));

} else {
var statearr_59360_60150 = state_59331__$1;
(statearr_59360_60150[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (5))){
var inst_59275 = cljs.core.async.close_BANG_(out);
var state_59331__$1 = state_59331;
var statearr_59361_60154 = state_59331__$1;
(statearr_59361_60154[(2)] = inst_59275);

(statearr_59361_60154[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (14))){
var inst_59297 = (state_59331[(7)]);
var inst_59299 = cljs.core.chunked_seq_QMARK_(inst_59297);
var state_59331__$1 = state_59331;
if(inst_59299){
var statearr_59362_60155 = state_59331__$1;
(statearr_59362_60155[(1)] = (17));

} else {
var statearr_59363_60157 = state_59331__$1;
(statearr_59363_60157[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (16))){
var inst_59315 = (state_59331[(2)]);
var state_59331__$1 = state_59331;
var statearr_59364_60161 = state_59331__$1;
(statearr_59364_60161[(2)] = inst_59315);

(statearr_59364_60161[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59332 === (10))){
var inst_59284 = (state_59331[(10)]);
var inst_59286 = (state_59331[(12)]);
var inst_59291 = cljs.core._nth(inst_59284,inst_59286);
var state_59331__$1 = state_59331;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59331__$1,(13),out,inst_59291);
} else {
if((state_val_59332 === (18))){
var inst_59297 = (state_59331[(7)]);
var inst_59306 = cljs.core.first(inst_59297);
var state_59331__$1 = state_59331;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59331__$1,(20),out,inst_59306);
} else {
if((state_val_59332 === (8))){
var inst_59286 = (state_59331[(12)]);
var inst_59285 = (state_59331[(11)]);
var inst_59288 = (inst_59286 < inst_59285);
var inst_59289 = inst_59288;
var state_59331__$1 = state_59331;
if(cljs.core.truth_(inst_59289)){
var statearr_59365_60162 = state_59331__$1;
(statearr_59365_60162[(1)] = (10));

} else {
var statearr_59366_60163 = state_59331__$1;
(statearr_59366_60163[(1)] = (11));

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
var cljs$core$async$mapcat_STAR__$_state_machine__58020__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__58020__auto____0 = (function (){
var statearr_59367 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_59367[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__58020__auto__);

(statearr_59367[(1)] = (1));

return statearr_59367;
});
var cljs$core$async$mapcat_STAR__$_state_machine__58020__auto____1 = (function (state_59331){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_59331);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e59368){var ex__58023__auto__ = e59368;
var statearr_59369_60165 = state_59331;
(statearr_59369_60165[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_59331[(4)]))){
var statearr_59370_60166 = state_59331;
(statearr_59370_60166[(1)] = cljs.core.first((state_59331[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60167 = state_59331;
state_59331 = G__60167;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__58020__auto__ = function(state_59331){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__58020__auto____1.call(this,state_59331);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__58020__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__58020__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_59371 = f__58091__auto__();
(statearr_59371[(6)] = c__58090__auto__);

return statearr_59371;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
}));

return c__58090__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__59373 = arguments.length;
switch (G__59373) {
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
var G__59375 = arguments.length;
switch (G__59375) {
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
var G__59377 = arguments.length;
switch (G__59377) {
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
var c__58090__auto___60171 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_59401){
var state_val_59402 = (state_59401[(1)]);
if((state_val_59402 === (7))){
var inst_59396 = (state_59401[(2)]);
var state_59401__$1 = state_59401;
var statearr_59403_60172 = state_59401__$1;
(statearr_59403_60172[(2)] = inst_59396);

(statearr_59403_60172[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59402 === (1))){
var inst_59378 = null;
var state_59401__$1 = (function (){var statearr_59404 = state_59401;
(statearr_59404[(7)] = inst_59378);

return statearr_59404;
})();
var statearr_59405_60173 = state_59401__$1;
(statearr_59405_60173[(2)] = null);

(statearr_59405_60173[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59402 === (4))){
var inst_59381 = (state_59401[(8)]);
var inst_59381__$1 = (state_59401[(2)]);
var inst_59382 = (inst_59381__$1 == null);
var inst_59383 = cljs.core.not(inst_59382);
var state_59401__$1 = (function (){var statearr_59406 = state_59401;
(statearr_59406[(8)] = inst_59381__$1);

return statearr_59406;
})();
if(inst_59383){
var statearr_59407_60174 = state_59401__$1;
(statearr_59407_60174[(1)] = (5));

} else {
var statearr_59408_60175 = state_59401__$1;
(statearr_59408_60175[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59402 === (6))){
var state_59401__$1 = state_59401;
var statearr_59409_60176 = state_59401__$1;
(statearr_59409_60176[(2)] = null);

(statearr_59409_60176[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59402 === (3))){
var inst_59398 = (state_59401[(2)]);
var inst_59399 = cljs.core.async.close_BANG_(out);
var state_59401__$1 = (function (){var statearr_59410 = state_59401;
(statearr_59410[(9)] = inst_59398);

return statearr_59410;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_59401__$1,inst_59399);
} else {
if((state_val_59402 === (2))){
var state_59401__$1 = state_59401;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59401__$1,(4),ch);
} else {
if((state_val_59402 === (11))){
var inst_59381 = (state_59401[(8)]);
var inst_59390 = (state_59401[(2)]);
var inst_59378 = inst_59381;
var state_59401__$1 = (function (){var statearr_59411 = state_59401;
(statearr_59411[(10)] = inst_59390);

(statearr_59411[(7)] = inst_59378);

return statearr_59411;
})();
var statearr_59412_60177 = state_59401__$1;
(statearr_59412_60177[(2)] = null);

(statearr_59412_60177[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59402 === (9))){
var inst_59381 = (state_59401[(8)]);
var state_59401__$1 = state_59401;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59401__$1,(11),out,inst_59381);
} else {
if((state_val_59402 === (5))){
var inst_59381 = (state_59401[(8)]);
var inst_59378 = (state_59401[(7)]);
var inst_59385 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_59381,inst_59378);
var state_59401__$1 = state_59401;
if(inst_59385){
var statearr_59414_60178 = state_59401__$1;
(statearr_59414_60178[(1)] = (8));

} else {
var statearr_59415_60179 = state_59401__$1;
(statearr_59415_60179[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59402 === (10))){
var inst_59393 = (state_59401[(2)]);
var state_59401__$1 = state_59401;
var statearr_59416_60180 = state_59401__$1;
(statearr_59416_60180[(2)] = inst_59393);

(statearr_59416_60180[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59402 === (8))){
var inst_59378 = (state_59401[(7)]);
var tmp59413 = inst_59378;
var inst_59378__$1 = tmp59413;
var state_59401__$1 = (function (){var statearr_59417 = state_59401;
(statearr_59417[(7)] = inst_59378__$1);

return statearr_59417;
})();
var statearr_59418_60181 = state_59401__$1;
(statearr_59418_60181[(2)] = null);

(statearr_59418_60181[(1)] = (2));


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
var cljs$core$async$state_machine__58020__auto__ = null;
var cljs$core$async$state_machine__58020__auto____0 = (function (){
var statearr_59419 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_59419[(0)] = cljs$core$async$state_machine__58020__auto__);

(statearr_59419[(1)] = (1));

return statearr_59419;
});
var cljs$core$async$state_machine__58020__auto____1 = (function (state_59401){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_59401);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e59420){var ex__58023__auto__ = e59420;
var statearr_59421_60182 = state_59401;
(statearr_59421_60182[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_59401[(4)]))){
var statearr_59422_60183 = state_59401;
(statearr_59422_60183[(1)] = cljs.core.first((state_59401[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60184 = state_59401;
state_59401 = G__60184;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$state_machine__58020__auto__ = function(state_59401){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58020__auto____1.call(this,state_59401);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58020__auto____0;
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58020__auto____1;
return cljs$core$async$state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_59423 = f__58091__auto__();
(statearr_59423[(6)] = c__58090__auto___60171);

return statearr_59423;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__59425 = arguments.length;
switch (G__59425) {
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
var c__58090__auto___60186 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_59463){
var state_val_59464 = (state_59463[(1)]);
if((state_val_59464 === (7))){
var inst_59459 = (state_59463[(2)]);
var state_59463__$1 = state_59463;
var statearr_59465_60187 = state_59463__$1;
(statearr_59465_60187[(2)] = inst_59459);

(statearr_59465_60187[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59464 === (1))){
var inst_59426 = (new Array(n));
var inst_59427 = inst_59426;
var inst_59428 = (0);
var state_59463__$1 = (function (){var statearr_59466 = state_59463;
(statearr_59466[(7)] = inst_59427);

(statearr_59466[(8)] = inst_59428);

return statearr_59466;
})();
var statearr_59467_60188 = state_59463__$1;
(statearr_59467_60188[(2)] = null);

(statearr_59467_60188[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59464 === (4))){
var inst_59431 = (state_59463[(9)]);
var inst_59431__$1 = (state_59463[(2)]);
var inst_59432 = (inst_59431__$1 == null);
var inst_59433 = cljs.core.not(inst_59432);
var state_59463__$1 = (function (){var statearr_59468 = state_59463;
(statearr_59468[(9)] = inst_59431__$1);

return statearr_59468;
})();
if(inst_59433){
var statearr_59469_60189 = state_59463__$1;
(statearr_59469_60189[(1)] = (5));

} else {
var statearr_59470_60190 = state_59463__$1;
(statearr_59470_60190[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59464 === (15))){
var inst_59453 = (state_59463[(2)]);
var state_59463__$1 = state_59463;
var statearr_59471_60191 = state_59463__$1;
(statearr_59471_60191[(2)] = inst_59453);

(statearr_59471_60191[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59464 === (13))){
var state_59463__$1 = state_59463;
var statearr_59472_60194 = state_59463__$1;
(statearr_59472_60194[(2)] = null);

(statearr_59472_60194[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59464 === (6))){
var inst_59428 = (state_59463[(8)]);
var inst_59449 = (inst_59428 > (0));
var state_59463__$1 = state_59463;
if(cljs.core.truth_(inst_59449)){
var statearr_59473_60195 = state_59463__$1;
(statearr_59473_60195[(1)] = (12));

} else {
var statearr_59474_60196 = state_59463__$1;
(statearr_59474_60196[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59464 === (3))){
var inst_59461 = (state_59463[(2)]);
var state_59463__$1 = state_59463;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59463__$1,inst_59461);
} else {
if((state_val_59464 === (12))){
var inst_59427 = (state_59463[(7)]);
var inst_59451 = cljs.core.vec(inst_59427);
var state_59463__$1 = state_59463;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59463__$1,(15),out,inst_59451);
} else {
if((state_val_59464 === (2))){
var state_59463__$1 = state_59463;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59463__$1,(4),ch);
} else {
if((state_val_59464 === (11))){
var inst_59443 = (state_59463[(2)]);
var inst_59444 = (new Array(n));
var inst_59427 = inst_59444;
var inst_59428 = (0);
var state_59463__$1 = (function (){var statearr_59475 = state_59463;
(statearr_59475[(10)] = inst_59443);

(statearr_59475[(7)] = inst_59427);

(statearr_59475[(8)] = inst_59428);

return statearr_59475;
})();
var statearr_59476_60197 = state_59463__$1;
(statearr_59476_60197[(2)] = null);

(statearr_59476_60197[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59464 === (9))){
var inst_59427 = (state_59463[(7)]);
var inst_59441 = cljs.core.vec(inst_59427);
var state_59463__$1 = state_59463;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59463__$1,(11),out,inst_59441);
} else {
if((state_val_59464 === (5))){
var inst_59427 = (state_59463[(7)]);
var inst_59428 = (state_59463[(8)]);
var inst_59431 = (state_59463[(9)]);
var inst_59436 = (state_59463[(11)]);
var inst_59435 = (inst_59427[inst_59428] = inst_59431);
var inst_59436__$1 = (inst_59428 + (1));
var inst_59437 = (inst_59436__$1 < n);
var state_59463__$1 = (function (){var statearr_59477 = state_59463;
(statearr_59477[(12)] = inst_59435);

(statearr_59477[(11)] = inst_59436__$1);

return statearr_59477;
})();
if(cljs.core.truth_(inst_59437)){
var statearr_59478_60198 = state_59463__$1;
(statearr_59478_60198[(1)] = (8));

} else {
var statearr_59479_60199 = state_59463__$1;
(statearr_59479_60199[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59464 === (14))){
var inst_59456 = (state_59463[(2)]);
var inst_59457 = cljs.core.async.close_BANG_(out);
var state_59463__$1 = (function (){var statearr_59481 = state_59463;
(statearr_59481[(13)] = inst_59456);

return statearr_59481;
})();
var statearr_59482_60202 = state_59463__$1;
(statearr_59482_60202[(2)] = inst_59457);

(statearr_59482_60202[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59464 === (10))){
var inst_59447 = (state_59463[(2)]);
var state_59463__$1 = state_59463;
var statearr_59483_60203 = state_59463__$1;
(statearr_59483_60203[(2)] = inst_59447);

(statearr_59483_60203[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59464 === (8))){
var inst_59427 = (state_59463[(7)]);
var inst_59436 = (state_59463[(11)]);
var tmp59480 = inst_59427;
var inst_59427__$1 = tmp59480;
var inst_59428 = inst_59436;
var state_59463__$1 = (function (){var statearr_59484 = state_59463;
(statearr_59484[(7)] = inst_59427__$1);

(statearr_59484[(8)] = inst_59428);

return statearr_59484;
})();
var statearr_59485_60204 = state_59463__$1;
(statearr_59485_60204[(2)] = null);

(statearr_59485_60204[(1)] = (2));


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
var cljs$core$async$state_machine__58020__auto__ = null;
var cljs$core$async$state_machine__58020__auto____0 = (function (){
var statearr_59486 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_59486[(0)] = cljs$core$async$state_machine__58020__auto__);

(statearr_59486[(1)] = (1));

return statearr_59486;
});
var cljs$core$async$state_machine__58020__auto____1 = (function (state_59463){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_59463);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e59487){var ex__58023__auto__ = e59487;
var statearr_59488_60205 = state_59463;
(statearr_59488_60205[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_59463[(4)]))){
var statearr_59489_60206 = state_59463;
(statearr_59489_60206[(1)] = cljs.core.first((state_59463[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60207 = state_59463;
state_59463 = G__60207;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$state_machine__58020__auto__ = function(state_59463){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58020__auto____1.call(this,state_59463);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58020__auto____0;
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58020__auto____1;
return cljs$core$async$state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_59490 = f__58091__auto__();
(statearr_59490[(6)] = c__58090__auto___60186);

return statearr_59490;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__59492 = arguments.length;
switch (G__59492) {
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
var c__58090__auto___60212 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__58091__auto__ = (function (){var switch__58019__auto__ = (function (state_59537){
var state_val_59538 = (state_59537[(1)]);
if((state_val_59538 === (7))){
var inst_59533 = (state_59537[(2)]);
var state_59537__$1 = state_59537;
var statearr_59539_60213 = state_59537__$1;
(statearr_59539_60213[(2)] = inst_59533);

(statearr_59539_60213[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59538 === (1))){
var inst_59493 = [];
var inst_59494 = inst_59493;
var inst_59495 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_59537__$1 = (function (){var statearr_59540 = state_59537;
(statearr_59540[(7)] = inst_59494);

(statearr_59540[(8)] = inst_59495);

return statearr_59540;
})();
var statearr_59541_60214 = state_59537__$1;
(statearr_59541_60214[(2)] = null);

(statearr_59541_60214[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59538 === (4))){
var inst_59498 = (state_59537[(9)]);
var inst_59498__$1 = (state_59537[(2)]);
var inst_59499 = (inst_59498__$1 == null);
var inst_59500 = cljs.core.not(inst_59499);
var state_59537__$1 = (function (){var statearr_59542 = state_59537;
(statearr_59542[(9)] = inst_59498__$1);

return statearr_59542;
})();
if(inst_59500){
var statearr_59543_60215 = state_59537__$1;
(statearr_59543_60215[(1)] = (5));

} else {
var statearr_59544_60217 = state_59537__$1;
(statearr_59544_60217[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59538 === (15))){
var inst_59494 = (state_59537[(7)]);
var inst_59525 = cljs.core.vec(inst_59494);
var state_59537__$1 = state_59537;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59537__$1,(18),out,inst_59525);
} else {
if((state_val_59538 === (13))){
var inst_59520 = (state_59537[(2)]);
var state_59537__$1 = state_59537;
var statearr_59545_60218 = state_59537__$1;
(statearr_59545_60218[(2)] = inst_59520);

(statearr_59545_60218[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59538 === (6))){
var inst_59494 = (state_59537[(7)]);
var inst_59522 = inst_59494.length;
var inst_59523 = (inst_59522 > (0));
var state_59537__$1 = state_59537;
if(cljs.core.truth_(inst_59523)){
var statearr_59546_60219 = state_59537__$1;
(statearr_59546_60219[(1)] = (15));

} else {
var statearr_59547_60220 = state_59537__$1;
(statearr_59547_60220[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59538 === (17))){
var inst_59530 = (state_59537[(2)]);
var inst_59531 = cljs.core.async.close_BANG_(out);
var state_59537__$1 = (function (){var statearr_59548 = state_59537;
(statearr_59548[(10)] = inst_59530);

return statearr_59548;
})();
var statearr_59549_60221 = state_59537__$1;
(statearr_59549_60221[(2)] = inst_59531);

(statearr_59549_60221[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59538 === (3))){
var inst_59535 = (state_59537[(2)]);
var state_59537__$1 = state_59537;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59537__$1,inst_59535);
} else {
if((state_val_59538 === (12))){
var inst_59494 = (state_59537[(7)]);
var inst_59513 = cljs.core.vec(inst_59494);
var state_59537__$1 = state_59537;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59537__$1,(14),out,inst_59513);
} else {
if((state_val_59538 === (2))){
var state_59537__$1 = state_59537;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59537__$1,(4),ch);
} else {
if((state_val_59538 === (11))){
var inst_59494 = (state_59537[(7)]);
var inst_59498 = (state_59537[(9)]);
var inst_59502 = (state_59537[(11)]);
var inst_59510 = inst_59494.push(inst_59498);
var tmp59550 = inst_59494;
var inst_59494__$1 = tmp59550;
var inst_59495 = inst_59502;
var state_59537__$1 = (function (){var statearr_59551 = state_59537;
(statearr_59551[(12)] = inst_59510);

(statearr_59551[(7)] = inst_59494__$1);

(statearr_59551[(8)] = inst_59495);

return statearr_59551;
})();
var statearr_59552_60226 = state_59537__$1;
(statearr_59552_60226[(2)] = null);

(statearr_59552_60226[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59538 === (9))){
var inst_59495 = (state_59537[(8)]);
var inst_59506 = cljs.core.keyword_identical_QMARK_(inst_59495,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_59537__$1 = state_59537;
var statearr_59553_60227 = state_59537__$1;
(statearr_59553_60227[(2)] = inst_59506);

(statearr_59553_60227[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59538 === (5))){
var inst_59498 = (state_59537[(9)]);
var inst_59502 = (state_59537[(11)]);
var inst_59495 = (state_59537[(8)]);
var inst_59503 = (state_59537[(13)]);
var inst_59502__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_59498) : f.call(null,inst_59498));
var inst_59503__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_59502__$1,inst_59495);
var state_59537__$1 = (function (){var statearr_59554 = state_59537;
(statearr_59554[(11)] = inst_59502__$1);

(statearr_59554[(13)] = inst_59503__$1);

return statearr_59554;
})();
if(inst_59503__$1){
var statearr_59555_60236 = state_59537__$1;
(statearr_59555_60236[(1)] = (8));

} else {
var statearr_59556_60237 = state_59537__$1;
(statearr_59556_60237[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59538 === (14))){
var inst_59498 = (state_59537[(9)]);
var inst_59502 = (state_59537[(11)]);
var inst_59515 = (state_59537[(2)]);
var inst_59516 = [];
var inst_59517 = inst_59516.push(inst_59498);
var inst_59494 = inst_59516;
var inst_59495 = inst_59502;
var state_59537__$1 = (function (){var statearr_59557 = state_59537;
(statearr_59557[(14)] = inst_59515);

(statearr_59557[(15)] = inst_59517);

(statearr_59557[(7)] = inst_59494);

(statearr_59557[(8)] = inst_59495);

return statearr_59557;
})();
var statearr_59558_60238 = state_59537__$1;
(statearr_59558_60238[(2)] = null);

(statearr_59558_60238[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59538 === (16))){
var state_59537__$1 = state_59537;
var statearr_59559_60239 = state_59537__$1;
(statearr_59559_60239[(2)] = null);

(statearr_59559_60239[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59538 === (10))){
var inst_59508 = (state_59537[(2)]);
var state_59537__$1 = state_59537;
if(cljs.core.truth_(inst_59508)){
var statearr_59560_60244 = state_59537__$1;
(statearr_59560_60244[(1)] = (11));

} else {
var statearr_59561_60245 = state_59537__$1;
(statearr_59561_60245[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59538 === (18))){
var inst_59527 = (state_59537[(2)]);
var state_59537__$1 = state_59537;
var statearr_59562_60246 = state_59537__$1;
(statearr_59562_60246[(2)] = inst_59527);

(statearr_59562_60246[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59538 === (8))){
var inst_59503 = (state_59537[(13)]);
var state_59537__$1 = state_59537;
var statearr_59563_60251 = state_59537__$1;
(statearr_59563_60251[(2)] = inst_59503);

(statearr_59563_60251[(1)] = (10));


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
var cljs$core$async$state_machine__58020__auto__ = null;
var cljs$core$async$state_machine__58020__auto____0 = (function (){
var statearr_59564 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_59564[(0)] = cljs$core$async$state_machine__58020__auto__);

(statearr_59564[(1)] = (1));

return statearr_59564;
});
var cljs$core$async$state_machine__58020__auto____1 = (function (state_59537){
while(true){
var ret_value__58021__auto__ = (function (){try{while(true){
var result__58022__auto__ = switch__58019__auto__(state_59537);
if(cljs.core.keyword_identical_QMARK_(result__58022__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__58022__auto__;
}
break;
}
}catch (e59565){var ex__58023__auto__ = e59565;
var statearr_59566_60258 = state_59537;
(statearr_59566_60258[(2)] = ex__58023__auto__);


if(cljs.core.seq((state_59537[(4)]))){
var statearr_59567_60259 = state_59537;
(statearr_59567_60259[(1)] = cljs.core.first((state_59537[(4)])));

} else {
throw ex__58023__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__58021__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60260 = state_59537;
state_59537 = G__60260;
continue;
} else {
return ret_value__58021__auto__;
}
break;
}
});
cljs$core$async$state_machine__58020__auto__ = function(state_59537){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__58020__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__58020__auto____1.call(this,state_59537);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__58020__auto____0;
cljs$core$async$state_machine__58020__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__58020__auto____1;
return cljs$core$async$state_machine__58020__auto__;
})()
})();
var state__58092__auto__ = (function (){var statearr_59568 = f__58091__auto__();
(statearr_59568[(6)] = c__58090__auto___60212);

return statearr_59568;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__58092__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
