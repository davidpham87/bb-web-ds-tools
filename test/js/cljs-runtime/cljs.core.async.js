import "./cljs_env.js";
import "./cljs.core.js";
import "./cljs.core.async.impl.protocols.js";
import "./cljs.core.async.impl.channels.js";
import "./cljs.core.async.impl.buffers.js";
import "./cljs.core.async.impl.timers.js";
import "./cljs.core.async.impl.dispatch.js";
import "./cljs.core.async.impl.ioc_helpers.js";
import "./goog.array.array.js";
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
cljs.core.async.t_cljs$core$async51342 = (function (f,blockable,meta51343){
this.f = f;
this.blockable = blockable;
this.meta51343 = meta51343;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async51342.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_51344,meta51343__$1){
var self__ = this;
var _51344__$1 = this;
return (new cljs.core.async.t_cljs$core$async51342(self__.f,self__.blockable,meta51343__$1));
}));

(cljs.core.async.t_cljs$core$async51342.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_51344){
var self__ = this;
var _51344__$1 = this;
return self__.meta51343;
}));

(cljs.core.async.t_cljs$core$async51342.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async51342.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async51342.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async51342.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async51342.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta51343","meta51343",-607876197,null)], null);
}));

(cljs.core.async.t_cljs$core$async51342.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async51342.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async51342");

(cljs.core.async.t_cljs$core$async51342.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async51342");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async51342.
 */
cljs.core.async.__GT_t_cljs$core$async51342 = (function cljs$core$async$__GT_t_cljs$core$async51342(f,blockable,meta51343){
return (new cljs.core.async.t_cljs$core$async51342(f,blockable,meta51343));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__51341 = arguments.length;
switch (G__51341) {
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
return (new cljs.core.async.t_cljs$core$async51342(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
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
var G__51347 = arguments.length;
switch (G__51347) {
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
var G__51349 = arguments.length;
switch (G__51349) {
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
var G__51351 = arguments.length;
switch (G__51351) {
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
var val_53312 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_53312) : fn1.call(null,val_53312));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_53312) : fn1.call(null,val_53312));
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
var G__51353 = arguments.length;
switch (G__51353) {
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
var n__5762__auto___53319 = n;
var x_53320 = (0);
while(true){
if((x_53320 < n__5762__auto___53319)){
(a[x_53320] = x_53320);

var G__53321 = (x_53320 + (1));
x_53320 = G__53321;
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
cljs.core.async.t_cljs$core$async51354 = (function (flag,meta51355){
this.flag = flag;
this.meta51355 = meta51355;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async51354.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_51356,meta51355__$1){
var self__ = this;
var _51356__$1 = this;
return (new cljs.core.async.t_cljs$core$async51354(self__.flag,meta51355__$1));
}));

(cljs.core.async.t_cljs$core$async51354.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_51356){
var self__ = this;
var _51356__$1 = this;
return self__.meta51355;
}));

(cljs.core.async.t_cljs$core$async51354.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async51354.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async51354.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async51354.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async51354.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta51355","meta51355",-1654144640,null)], null);
}));

(cljs.core.async.t_cljs$core$async51354.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async51354.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async51354");

(cljs.core.async.t_cljs$core$async51354.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async51354");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async51354.
 */
cljs.core.async.__GT_t_cljs$core$async51354 = (function cljs$core$async$__GT_t_cljs$core$async51354(flag,meta51355){
return (new cljs.core.async.t_cljs$core$async51354(flag,meta51355));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async51354(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async51357 = (function (flag,cb,meta51358){
this.flag = flag;
this.cb = cb;
this.meta51358 = meta51358;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async51357.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_51359,meta51358__$1){
var self__ = this;
var _51359__$1 = this;
return (new cljs.core.async.t_cljs$core$async51357(self__.flag,self__.cb,meta51358__$1));
}));

(cljs.core.async.t_cljs$core$async51357.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_51359){
var self__ = this;
var _51359__$1 = this;
return self__.meta51358;
}));

(cljs.core.async.t_cljs$core$async51357.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async51357.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async51357.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async51357.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async51357.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta51358","meta51358",-1139345481,null)], null);
}));

(cljs.core.async.t_cljs$core$async51357.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async51357.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async51357");

(cljs.core.async.t_cljs$core$async51357.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async51357");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async51357.
 */
cljs.core.async.__GT_t_cljs$core$async51357 = (function cljs$core$async$__GT_t_cljs$core$async51357(flag,cb,meta51358){
return (new cljs.core.async.t_cljs$core$async51357(flag,cb,meta51358));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async51357(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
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
var port_53330 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,i);
if(cljs.core.vector_QMARK_(port_53330)){
if((!(((port_53330.cljs$core$IFn$_invoke$arity$1 ? port_53330.cljs$core$IFn$_invoke$arity$1((1)) : port_53330.call(null,(1))) == null)))){
} else {
throw (new Error((""+"Assert failed: "+"can't put nil on channel"+"\n"+"(some? (port 1))")));
}
} else {
}

var G__53333 = (i + (1));
i = G__53333;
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
return (function (p1__51364_SHARP_){
var G__51369 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__51364_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__51369) : fret.call(null,G__51369));
});})(i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__51365_SHARP_){
var G__51370 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__51365_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__51370) : fret.call(null,G__51370));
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
var G__53335 = (i + (1));
i = G__53335;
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
var len__5897__auto___53338 = arguments.length;
var i__5898__auto___53339 = (0);
while(true){
if((i__5898__auto___53339 < len__5897__auto___53338)){
args__5903__auto__.push((arguments[i__5898__auto___53339]));

var G__53340 = (i__5898__auto___53339 + (1));
i__5898__auto___53339 = G__53340;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__51374){
var map__51375 = p__51374;
var map__51375__$1 = cljs.core.__destructure_map(map__51375);
var opts = map__51375__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq51372){
var G__51373 = cljs.core.first(seq51372);
var seq51372__$1 = cljs.core.next(seq51372);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__51373,seq51372__$1);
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
var G__51377 = arguments.length;
switch (G__51377) {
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
var c__51281__auto___53345 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_51422){
var state_val_51424 = (state_51422[(1)]);
if((state_val_51424 === (7))){
var inst_51410 = (state_51422[(2)]);
var state_51422__$1 = state_51422;
var statearr_51440_53346 = state_51422__$1;
(statearr_51440_53346[(2)] = inst_51410);

(statearr_51440_53346[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51424 === (1))){
var state_51422__$1 = state_51422;
var statearr_51441_53347 = state_51422__$1;
(statearr_51441_53347[(2)] = null);

(statearr_51441_53347[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51424 === (4))){
var inst_51388 = (state_51422[(7)]);
var inst_51388__$1 = (state_51422[(2)]);
var inst_51394 = (inst_51388__$1 == null);
var state_51422__$1 = (function (){var statearr_51443 = state_51422;
(statearr_51443[(7)] = inst_51388__$1);

return statearr_51443;
})();
if(cljs.core.truth_(inst_51394)){
var statearr_51444_53349 = state_51422__$1;
(statearr_51444_53349[(1)] = (5));

} else {
var statearr_51446_53350 = state_51422__$1;
(statearr_51446_53350[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51424 === (13))){
var state_51422__$1 = state_51422;
var statearr_51447_53351 = state_51422__$1;
(statearr_51447_53351[(2)] = null);

(statearr_51447_53351[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51424 === (6))){
var inst_51388 = (state_51422[(7)]);
var state_51422__$1 = state_51422;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51422__$1,(11),to,inst_51388);
} else {
if((state_val_51424 === (3))){
var inst_51413 = (state_51422[(2)]);
var state_51422__$1 = state_51422;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51422__$1,inst_51413);
} else {
if((state_val_51424 === (12))){
var state_51422__$1 = state_51422;
var statearr_51450_53353 = state_51422__$1;
(statearr_51450_53353[(2)] = null);

(statearr_51450_53353[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51424 === (2))){
var state_51422__$1 = state_51422;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51422__$1,(4),from);
} else {
if((state_val_51424 === (11))){
var inst_51403 = (state_51422[(2)]);
var state_51422__$1 = state_51422;
if(cljs.core.truth_(inst_51403)){
var statearr_51453_53358 = state_51422__$1;
(statearr_51453_53358[(1)] = (12));

} else {
var statearr_51456_53359 = state_51422__$1;
(statearr_51456_53359[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51424 === (9))){
var state_51422__$1 = state_51422;
var statearr_51457_53360 = state_51422__$1;
(statearr_51457_53360[(2)] = null);

(statearr_51457_53360[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51424 === (5))){
var state_51422__$1 = state_51422;
if(cljs.core.truth_(close_QMARK_)){
var statearr_51458_53361 = state_51422__$1;
(statearr_51458_53361[(1)] = (8));

} else {
var statearr_51459_53362 = state_51422__$1;
(statearr_51459_53362[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51424 === (14))){
var inst_51408 = (state_51422[(2)]);
var state_51422__$1 = state_51422;
var statearr_51461_53363 = state_51422__$1;
(statearr_51461_53363[(2)] = inst_51408);

(statearr_51461_53363[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51424 === (10))){
var inst_51400 = (state_51422[(2)]);
var state_51422__$1 = state_51422;
var statearr_51462_53364 = state_51422__$1;
(statearr_51462_53364[(2)] = inst_51400);

(statearr_51462_53364[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51424 === (8))){
var inst_51397 = cljs.core.async.close_BANG_(to);
var state_51422__$1 = state_51422;
var statearr_51465_53365 = state_51422__$1;
(statearr_51465_53365[(2)] = inst_51397);

(statearr_51465_53365[(1)] = (10));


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
var cljs$core$async$state_machine__51246__auto__ = null;
var cljs$core$async$state_machine__51246__auto____0 = (function (){
var statearr_51468 = [null,null,null,null,null,null,null,null];
(statearr_51468[(0)] = cljs$core$async$state_machine__51246__auto__);

(statearr_51468[(1)] = (1));

return statearr_51468;
});
var cljs$core$async$state_machine__51246__auto____1 = (function (state_51422){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_51422);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e51469){var ex__51249__auto__ = e51469;
var statearr_51470_53369 = state_51422;
(statearr_51470_53369[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_51422[(4)]))){
var statearr_51472_53370 = state_51422;
(statearr_51472_53370[(1)] = cljs.core.first((state_51422[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53371 = state_51422;
state_51422 = G__53371;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$state_machine__51246__auto__ = function(state_51422){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51246__auto____1.call(this,state_51422);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51246__auto____0;
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51246__auto____1;
return cljs$core$async$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_51475 = f__51282__auto__();
(statearr_51475[(6)] = c__51281__auto___53345);

return statearr_51475;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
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
var process__$1 = (function (p__51483){
var vec__51484 = p__51483;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51484,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51484,(1),null);
var job = vec__51484;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__51281__auto___53373 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_51492){
var state_val_51493 = (state_51492[(1)]);
if((state_val_51493 === (1))){
var state_51492__$1 = state_51492;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51492__$1,(2),res,v);
} else {
if((state_val_51493 === (2))){
var inst_51488 = (state_51492[(2)]);
var inst_51489 = cljs.core.async.close_BANG_(res);
var state_51492__$1 = (function (){var statearr_51500 = state_51492;
(statearr_51500[(7)] = inst_51488);

return statearr_51500;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_51492__$1,inst_51489);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____0 = (function (){
var statearr_51501 = [null,null,null,null,null,null,null,null];
(statearr_51501[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__);

(statearr_51501[(1)] = (1));

return statearr_51501;
});
var cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____1 = (function (state_51492){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_51492);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e51503){var ex__51249__auto__ = e51503;
var statearr_51504_53374 = state_51492;
(statearr_51504_53374[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_51492[(4)]))){
var statearr_51505_53375 = state_51492;
(statearr_51505_53375[(1)] = cljs.core.first((state_51492[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53376 = state_51492;
state_51492 = G__53376;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__ = function(state_51492){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____1.call(this,state_51492);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_51506 = f__51282__auto__();
(statearr_51506[(6)] = c__51281__auto___53373);

return statearr_51506;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__51511){
var vec__51512 = p__51511;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51512,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51512,(1),null);
var job = vec__51512;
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
var n__5762__auto___53377 = n;
var __53378 = (0);
while(true){
if((__53378 < n__5762__auto___53377)){
var G__51515_53379 = type;
var G__51515_53380__$1 = (((G__51515_53379 instanceof cljs.core.Keyword))?G__51515_53379.fqn:null);
switch (G__51515_53380__$1) {
case "compute":
var c__51281__auto___53382 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__53378,c__51281__auto___53382,G__51515_53379,G__51515_53380__$1,n__5762__auto___53377,jobs,results,process__$1,async){
return (function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = ((function (__53378,c__51281__auto___53382,G__51515_53379,G__51515_53380__$1,n__5762__auto___53377,jobs,results,process__$1,async){
return (function (state_51530){
var state_val_51531 = (state_51530[(1)]);
if((state_val_51531 === (1))){
var state_51530__$1 = state_51530;
var statearr_51532_53383 = state_51530__$1;
(statearr_51532_53383[(2)] = null);

(statearr_51532_53383[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51531 === (2))){
var state_51530__$1 = state_51530;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51530__$1,(4),jobs);
} else {
if((state_val_51531 === (3))){
var inst_51527 = (state_51530[(2)]);
var state_51530__$1 = state_51530;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51530__$1,inst_51527);
} else {
if((state_val_51531 === (4))){
var inst_51519 = (state_51530[(2)]);
var inst_51520 = process__$1(inst_51519);
var state_51530__$1 = state_51530;
if(cljs.core.truth_(inst_51520)){
var statearr_51535_53384 = state_51530__$1;
(statearr_51535_53384[(1)] = (5));

} else {
var statearr_51536_53385 = state_51530__$1;
(statearr_51536_53385[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51531 === (5))){
var state_51530__$1 = state_51530;
var statearr_51537_53386 = state_51530__$1;
(statearr_51537_53386[(2)] = null);

(statearr_51537_53386[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51531 === (6))){
var state_51530__$1 = state_51530;
var statearr_51538_53387 = state_51530__$1;
(statearr_51538_53387[(2)] = null);

(statearr_51538_53387[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51531 === (7))){
var inst_51525 = (state_51530[(2)]);
var state_51530__$1 = state_51530;
var statearr_51541_53388 = state_51530__$1;
(statearr_51541_53388[(2)] = inst_51525);

(statearr_51541_53388[(1)] = (3));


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
});})(__53378,c__51281__auto___53382,G__51515_53379,G__51515_53380__$1,n__5762__auto___53377,jobs,results,process__$1,async))
;
return ((function (__53378,switch__51245__auto__,c__51281__auto___53382,G__51515_53379,G__51515_53380__$1,n__5762__auto___53377,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____0 = (function (){
var statearr_51542 = [null,null,null,null,null,null,null];
(statearr_51542[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__);

(statearr_51542[(1)] = (1));

return statearr_51542;
});
var cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____1 = (function (state_51530){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_51530);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e51544){var ex__51249__auto__ = e51544;
var statearr_51545_53389 = state_51530;
(statearr_51545_53389[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_51530[(4)]))){
var statearr_51546_53390 = state_51530;
(statearr_51546_53390[(1)] = cljs.core.first((state_51530[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53391 = state_51530;
state_51530 = G__53391;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__ = function(state_51530){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____1.call(this,state_51530);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__;
})()
;})(__53378,switch__51245__auto__,c__51281__auto___53382,G__51515_53379,G__51515_53380__$1,n__5762__auto___53377,jobs,results,process__$1,async))
})();
var state__51283__auto__ = (function (){var statearr_51549 = f__51282__auto__();
(statearr_51549[(6)] = c__51281__auto___53382);

return statearr_51549;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
});})(__53378,c__51281__auto___53382,G__51515_53379,G__51515_53380__$1,n__5762__auto___53377,jobs,results,process__$1,async))
);


break;
case "async":
var c__51281__auto___53392 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__53378,c__51281__auto___53392,G__51515_53379,G__51515_53380__$1,n__5762__auto___53377,jobs,results,process__$1,async){
return (function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = ((function (__53378,c__51281__auto___53392,G__51515_53379,G__51515_53380__$1,n__5762__auto___53377,jobs,results,process__$1,async){
return (function (state_51565){
var state_val_51566 = (state_51565[(1)]);
if((state_val_51566 === (1))){
var state_51565__$1 = state_51565;
var statearr_51569_53394 = state_51565__$1;
(statearr_51569_53394[(2)] = null);

(statearr_51569_53394[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51566 === (2))){
var state_51565__$1 = state_51565;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51565__$1,(4),jobs);
} else {
if((state_val_51566 === (3))){
var inst_51561 = (state_51565[(2)]);
var state_51565__$1 = state_51565;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51565__$1,inst_51561);
} else {
if((state_val_51566 === (4))){
var inst_51553 = (state_51565[(2)]);
var inst_51554 = async(inst_51553);
var state_51565__$1 = state_51565;
if(cljs.core.truth_(inst_51554)){
var statearr_51572_53395 = state_51565__$1;
(statearr_51572_53395[(1)] = (5));

} else {
var statearr_51574_53396 = state_51565__$1;
(statearr_51574_53396[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51566 === (5))){
var state_51565__$1 = state_51565;
var statearr_51577_53397 = state_51565__$1;
(statearr_51577_53397[(2)] = null);

(statearr_51577_53397[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51566 === (6))){
var state_51565__$1 = state_51565;
var statearr_51580_53398 = state_51565__$1;
(statearr_51580_53398[(2)] = null);

(statearr_51580_53398[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51566 === (7))){
var inst_51559 = (state_51565[(2)]);
var state_51565__$1 = state_51565;
var statearr_51581_53399 = state_51565__$1;
(statearr_51581_53399[(2)] = inst_51559);

(statearr_51581_53399[(1)] = (3));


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
});})(__53378,c__51281__auto___53392,G__51515_53379,G__51515_53380__$1,n__5762__auto___53377,jobs,results,process__$1,async))
;
return ((function (__53378,switch__51245__auto__,c__51281__auto___53392,G__51515_53379,G__51515_53380__$1,n__5762__auto___53377,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____0 = (function (){
var statearr_51582 = [null,null,null,null,null,null,null];
(statearr_51582[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__);

(statearr_51582[(1)] = (1));

return statearr_51582;
});
var cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____1 = (function (state_51565){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_51565);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e51583){var ex__51249__auto__ = e51583;
var statearr_51584_53400 = state_51565;
(statearr_51584_53400[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_51565[(4)]))){
var statearr_51585_53401 = state_51565;
(statearr_51585_53401[(1)] = cljs.core.first((state_51565[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53402 = state_51565;
state_51565 = G__53402;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__ = function(state_51565){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____1.call(this,state_51565);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__;
})()
;})(__53378,switch__51245__auto__,c__51281__auto___53392,G__51515_53379,G__51515_53380__$1,n__5762__auto___53377,jobs,results,process__$1,async))
})();
var state__51283__auto__ = (function (){var statearr_51586 = f__51282__auto__();
(statearr_51586[(6)] = c__51281__auto___53392);

return statearr_51586;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
});})(__53378,c__51281__auto___53392,G__51515_53379,G__51515_53380__$1,n__5762__auto___53377,jobs,results,process__$1,async))
);


break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__51515_53380__$1))));

}

var G__53404 = (__53378 + (1));
__53378 = G__53404;
continue;
} else {
}
break;
}

var c__51281__auto___53405 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_51614){
var state_val_51615 = (state_51614[(1)]);
if((state_val_51615 === (7))){
var inst_51610 = (state_51614[(2)]);
var state_51614__$1 = state_51614;
var statearr_51616_53407 = state_51614__$1;
(statearr_51616_53407[(2)] = inst_51610);

(statearr_51616_53407[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51615 === (1))){
var state_51614__$1 = state_51614;
var statearr_51617_53409 = state_51614__$1;
(statearr_51617_53409[(2)] = null);

(statearr_51617_53409[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51615 === (4))){
var inst_51589 = (state_51614[(7)]);
var inst_51589__$1 = (state_51614[(2)]);
var inst_51590 = (inst_51589__$1 == null);
var state_51614__$1 = (function (){var statearr_51618 = state_51614;
(statearr_51618[(7)] = inst_51589__$1);

return statearr_51618;
})();
if(cljs.core.truth_(inst_51590)){
var statearr_51619_53411 = state_51614__$1;
(statearr_51619_53411[(1)] = (5));

} else {
var statearr_51620_53413 = state_51614__$1;
(statearr_51620_53413[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51615 === (6))){
var inst_51589 = (state_51614[(7)]);
var inst_51595 = (state_51614[(8)]);
var inst_51595__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_51601 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_51602 = [inst_51589,inst_51595__$1];
var inst_51603 = (new cljs.core.PersistentVector(null,2,(5),inst_51601,inst_51602,null));
var state_51614__$1 = (function (){var statearr_51621 = state_51614;
(statearr_51621[(8)] = inst_51595__$1);

return statearr_51621;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51614__$1,(8),jobs,inst_51603);
} else {
if((state_val_51615 === (3))){
var inst_51612 = (state_51614[(2)]);
var state_51614__$1 = state_51614;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51614__$1,inst_51612);
} else {
if((state_val_51615 === (2))){
var state_51614__$1 = state_51614;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51614__$1,(4),from);
} else {
if((state_val_51615 === (9))){
var inst_51607 = (state_51614[(2)]);
var state_51614__$1 = (function (){var statearr_51622 = state_51614;
(statearr_51622[(9)] = inst_51607);

return statearr_51622;
})();
var statearr_51623_53416 = state_51614__$1;
(statearr_51623_53416[(2)] = null);

(statearr_51623_53416[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51615 === (5))){
var inst_51592 = cljs.core.async.close_BANG_(jobs);
var state_51614__$1 = state_51614;
var statearr_51624_53417 = state_51614__$1;
(statearr_51624_53417[(2)] = inst_51592);

(statearr_51624_53417[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51615 === (8))){
var inst_51595 = (state_51614[(8)]);
var inst_51605 = (state_51614[(2)]);
var state_51614__$1 = (function (){var statearr_51625 = state_51614;
(statearr_51625[(10)] = inst_51605);

return statearr_51625;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51614__$1,(9),results,inst_51595);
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
var cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____0 = (function (){
var statearr_51626 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_51626[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__);

(statearr_51626[(1)] = (1));

return statearr_51626;
});
var cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____1 = (function (state_51614){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_51614);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e51627){var ex__51249__auto__ = e51627;
var statearr_51628_53418 = state_51614;
(statearr_51628_53418[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_51614[(4)]))){
var statearr_51629_53420 = state_51614;
(statearr_51629_53420[(1)] = cljs.core.first((state_51614[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53421 = state_51614;
state_51614 = G__53421;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__ = function(state_51614){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____1.call(this,state_51614);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_51630 = f__51282__auto__();
(statearr_51630[(6)] = c__51281__auto___53405);

return statearr_51630;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));


var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_51668){
var state_val_51669 = (state_51668[(1)]);
if((state_val_51669 === (7))){
var inst_51664 = (state_51668[(2)]);
var state_51668__$1 = state_51668;
var statearr_51670_53422 = state_51668__$1;
(statearr_51670_53422[(2)] = inst_51664);

(statearr_51670_53422[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51669 === (20))){
var state_51668__$1 = state_51668;
var statearr_51672_53423 = state_51668__$1;
(statearr_51672_53423[(2)] = null);

(statearr_51672_53423[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51669 === (1))){
var state_51668__$1 = state_51668;
var statearr_51673_53424 = state_51668__$1;
(statearr_51673_53424[(2)] = null);

(statearr_51673_53424[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51669 === (4))){
var inst_51633 = (state_51668[(7)]);
var inst_51633__$1 = (state_51668[(2)]);
var inst_51634 = (inst_51633__$1 == null);
var state_51668__$1 = (function (){var statearr_51674 = state_51668;
(statearr_51674[(7)] = inst_51633__$1);

return statearr_51674;
})();
if(cljs.core.truth_(inst_51634)){
var statearr_51675_53425 = state_51668__$1;
(statearr_51675_53425[(1)] = (5));

} else {
var statearr_51676_53426 = state_51668__$1;
(statearr_51676_53426[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51669 === (15))){
var inst_51646 = (state_51668[(8)]);
var state_51668__$1 = state_51668;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51668__$1,(18),to,inst_51646);
} else {
if((state_val_51669 === (21))){
var inst_51659 = (state_51668[(2)]);
var state_51668__$1 = state_51668;
var statearr_51677_53427 = state_51668__$1;
(statearr_51677_53427[(2)] = inst_51659);

(statearr_51677_53427[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51669 === (13))){
var inst_51661 = (state_51668[(2)]);
var state_51668__$1 = (function (){var statearr_51678 = state_51668;
(statearr_51678[(9)] = inst_51661);

return statearr_51678;
})();
var statearr_51679_53428 = state_51668__$1;
(statearr_51679_53428[(2)] = null);

(statearr_51679_53428[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51669 === (6))){
var inst_51633 = (state_51668[(7)]);
var state_51668__$1 = state_51668;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51668__$1,(11),inst_51633);
} else {
if((state_val_51669 === (17))){
var inst_51654 = (state_51668[(2)]);
var state_51668__$1 = state_51668;
if(cljs.core.truth_(inst_51654)){
var statearr_51680_53429 = state_51668__$1;
(statearr_51680_53429[(1)] = (19));

} else {
var statearr_51681_53430 = state_51668__$1;
(statearr_51681_53430[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51669 === (3))){
var inst_51666 = (state_51668[(2)]);
var state_51668__$1 = state_51668;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51668__$1,inst_51666);
} else {
if((state_val_51669 === (12))){
var inst_51643 = (state_51668[(10)]);
var state_51668__$1 = state_51668;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51668__$1,(14),inst_51643);
} else {
if((state_val_51669 === (2))){
var state_51668__$1 = state_51668;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51668__$1,(4),results);
} else {
if((state_val_51669 === (19))){
var state_51668__$1 = state_51668;
var statearr_51682_53431 = state_51668__$1;
(statearr_51682_53431[(2)] = null);

(statearr_51682_53431[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51669 === (11))){
var inst_51643 = (state_51668[(2)]);
var state_51668__$1 = (function (){var statearr_51683 = state_51668;
(statearr_51683[(10)] = inst_51643);

return statearr_51683;
})();
var statearr_51684_53432 = state_51668__$1;
(statearr_51684_53432[(2)] = null);

(statearr_51684_53432[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51669 === (9))){
var state_51668__$1 = state_51668;
var statearr_51685_53433 = state_51668__$1;
(statearr_51685_53433[(2)] = null);

(statearr_51685_53433[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51669 === (5))){
var state_51668__$1 = state_51668;
if(cljs.core.truth_(close_QMARK_)){
var statearr_51686_53434 = state_51668__$1;
(statearr_51686_53434[(1)] = (8));

} else {
var statearr_51687_53435 = state_51668__$1;
(statearr_51687_53435[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51669 === (14))){
var inst_51646 = (state_51668[(8)]);
var inst_51648 = (state_51668[(11)]);
var inst_51646__$1 = (state_51668[(2)]);
var inst_51647 = (inst_51646__$1 == null);
var inst_51648__$1 = cljs.core.not(inst_51647);
var state_51668__$1 = (function (){var statearr_51688 = state_51668;
(statearr_51688[(8)] = inst_51646__$1);

(statearr_51688[(11)] = inst_51648__$1);

return statearr_51688;
})();
if(inst_51648__$1){
var statearr_51689_53436 = state_51668__$1;
(statearr_51689_53436[(1)] = (15));

} else {
var statearr_51690_53437 = state_51668__$1;
(statearr_51690_53437[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51669 === (16))){
var inst_51648 = (state_51668[(11)]);
var state_51668__$1 = state_51668;
var statearr_51691_53438 = state_51668__$1;
(statearr_51691_53438[(2)] = inst_51648);

(statearr_51691_53438[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51669 === (10))){
var inst_51640 = (state_51668[(2)]);
var state_51668__$1 = state_51668;
var statearr_51694_53439 = state_51668__$1;
(statearr_51694_53439[(2)] = inst_51640);

(statearr_51694_53439[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51669 === (18))){
var inst_51651 = (state_51668[(2)]);
var state_51668__$1 = state_51668;
var statearr_51695_53440 = state_51668__$1;
(statearr_51695_53440[(2)] = inst_51651);

(statearr_51695_53440[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51669 === (8))){
var inst_51637 = cljs.core.async.close_BANG_(to);
var state_51668__$1 = state_51668;
var statearr_51696_53441 = state_51668__$1;
(statearr_51696_53441[(2)] = inst_51637);

(statearr_51696_53441[(1)] = (10));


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
var cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____0 = (function (){
var statearr_51697 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_51697[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__);

(statearr_51697[(1)] = (1));

return statearr_51697;
});
var cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____1 = (function (state_51668){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_51668);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e51698){var ex__51249__auto__ = e51698;
var statearr_51699_53442 = state_51668;
(statearr_51699_53442[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_51668[(4)]))){
var statearr_51700_53443 = state_51668;
(statearr_51700_53443[(1)] = cljs.core.first((state_51668[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53444 = state_51668;
state_51668 = G__53444;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__ = function(state_51668){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____1.call(this,state_51668);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__51246__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_51701 = f__51282__auto__();
(statearr_51701[(6)] = c__51281__auto__);

return statearr_51701;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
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
var G__51703 = arguments.length;
switch (G__51703) {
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
var G__51705 = arguments.length;
switch (G__51705) {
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
var G__51709 = arguments.length;
switch (G__51709) {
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
var c__51281__auto___53449 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_51737){
var state_val_51738 = (state_51737[(1)]);
if((state_val_51738 === (7))){
var inst_51733 = (state_51737[(2)]);
var state_51737__$1 = state_51737;
var statearr_51739_53450 = state_51737__$1;
(statearr_51739_53450[(2)] = inst_51733);

(statearr_51739_53450[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51738 === (1))){
var state_51737__$1 = state_51737;
var statearr_51740_53451 = state_51737__$1;
(statearr_51740_53451[(2)] = null);

(statearr_51740_53451[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51738 === (4))){
var inst_51714 = (state_51737[(7)]);
var inst_51714__$1 = (state_51737[(2)]);
var inst_51715 = (inst_51714__$1 == null);
var state_51737__$1 = (function (){var statearr_51741 = state_51737;
(statearr_51741[(7)] = inst_51714__$1);

return statearr_51741;
})();
if(cljs.core.truth_(inst_51715)){
var statearr_51742_53454 = state_51737__$1;
(statearr_51742_53454[(1)] = (5));

} else {
var statearr_51743_53455 = state_51737__$1;
(statearr_51743_53455[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51738 === (13))){
var state_51737__$1 = state_51737;
var statearr_51744_53458 = state_51737__$1;
(statearr_51744_53458[(2)] = null);

(statearr_51744_53458[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51738 === (6))){
var inst_51714 = (state_51737[(7)]);
var inst_51720 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_51714) : p.call(null,inst_51714));
var state_51737__$1 = state_51737;
if(cljs.core.truth_(inst_51720)){
var statearr_51745_53459 = state_51737__$1;
(statearr_51745_53459[(1)] = (9));

} else {
var statearr_51746_53460 = state_51737__$1;
(statearr_51746_53460[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51738 === (3))){
var inst_51735 = (state_51737[(2)]);
var state_51737__$1 = state_51737;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51737__$1,inst_51735);
} else {
if((state_val_51738 === (12))){
var state_51737__$1 = state_51737;
var statearr_51747_53461 = state_51737__$1;
(statearr_51747_53461[(2)] = null);

(statearr_51747_53461[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51738 === (2))){
var state_51737__$1 = state_51737;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51737__$1,(4),ch);
} else {
if((state_val_51738 === (11))){
var inst_51714 = (state_51737[(7)]);
var inst_51724 = (state_51737[(2)]);
var state_51737__$1 = state_51737;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51737__$1,(8),inst_51724,inst_51714);
} else {
if((state_val_51738 === (9))){
var state_51737__$1 = state_51737;
var statearr_51748_53471 = state_51737__$1;
(statearr_51748_53471[(2)] = tc);

(statearr_51748_53471[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51738 === (5))){
var inst_51717 = cljs.core.async.close_BANG_(tc);
var inst_51718 = cljs.core.async.close_BANG_(fc);
var state_51737__$1 = (function (){var statearr_51749 = state_51737;
(statearr_51749[(8)] = inst_51717);

return statearr_51749;
})();
var statearr_51750_53474 = state_51737__$1;
(statearr_51750_53474[(2)] = inst_51718);

(statearr_51750_53474[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51738 === (14))){
var inst_51731 = (state_51737[(2)]);
var state_51737__$1 = state_51737;
var statearr_51751_53475 = state_51737__$1;
(statearr_51751_53475[(2)] = inst_51731);

(statearr_51751_53475[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51738 === (10))){
var state_51737__$1 = state_51737;
var statearr_51752_53476 = state_51737__$1;
(statearr_51752_53476[(2)] = fc);

(statearr_51752_53476[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51738 === (8))){
var inst_51726 = (state_51737[(2)]);
var state_51737__$1 = state_51737;
if(cljs.core.truth_(inst_51726)){
var statearr_51753_53477 = state_51737__$1;
(statearr_51753_53477[(1)] = (12));

} else {
var statearr_51754_53479 = state_51737__$1;
(statearr_51754_53479[(1)] = (13));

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
var cljs$core$async$state_machine__51246__auto__ = null;
var cljs$core$async$state_machine__51246__auto____0 = (function (){
var statearr_51755 = [null,null,null,null,null,null,null,null,null];
(statearr_51755[(0)] = cljs$core$async$state_machine__51246__auto__);

(statearr_51755[(1)] = (1));

return statearr_51755;
});
var cljs$core$async$state_machine__51246__auto____1 = (function (state_51737){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_51737);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e51756){var ex__51249__auto__ = e51756;
var statearr_51757_53482 = state_51737;
(statearr_51757_53482[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_51737[(4)]))){
var statearr_51758_53484 = state_51737;
(statearr_51758_53484[(1)] = cljs.core.first((state_51737[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53485 = state_51737;
state_51737 = G__53485;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$state_machine__51246__auto__ = function(state_51737){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51246__auto____1.call(this,state_51737);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51246__auto____0;
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51246__auto____1;
return cljs$core$async$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_51759 = f__51282__auto__();
(statearr_51759[(6)] = c__51281__auto___53449);

return statearr_51759;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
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
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_51781){
var state_val_51782 = (state_51781[(1)]);
if((state_val_51782 === (7))){
var inst_51777 = (state_51781[(2)]);
var state_51781__$1 = state_51781;
var statearr_51783_53487 = state_51781__$1;
(statearr_51783_53487[(2)] = inst_51777);

(statearr_51783_53487[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51782 === (1))){
var inst_51760 = init;
var inst_51761 = inst_51760;
var state_51781__$1 = (function (){var statearr_51784 = state_51781;
(statearr_51784[(7)] = inst_51761);

return statearr_51784;
})();
var statearr_51785_53491 = state_51781__$1;
(statearr_51785_53491[(2)] = null);

(statearr_51785_53491[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51782 === (4))){
var inst_51764 = (state_51781[(8)]);
var inst_51764__$1 = (state_51781[(2)]);
var inst_51765 = (inst_51764__$1 == null);
var state_51781__$1 = (function (){var statearr_51786 = state_51781;
(statearr_51786[(8)] = inst_51764__$1);

return statearr_51786;
})();
if(cljs.core.truth_(inst_51765)){
var statearr_51787_53494 = state_51781__$1;
(statearr_51787_53494[(1)] = (5));

} else {
var statearr_51788_53495 = state_51781__$1;
(statearr_51788_53495[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51782 === (6))){
var inst_51761 = (state_51781[(7)]);
var inst_51764 = (state_51781[(8)]);
var inst_51768 = (state_51781[(9)]);
var inst_51768__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_51761,inst_51764) : f.call(null,inst_51761,inst_51764));
var inst_51769 = cljs.core.reduced_QMARK_(inst_51768__$1);
var state_51781__$1 = (function (){var statearr_51789 = state_51781;
(statearr_51789[(9)] = inst_51768__$1);

return statearr_51789;
})();
if(inst_51769){
var statearr_51790_53498 = state_51781__$1;
(statearr_51790_53498[(1)] = (8));

} else {
var statearr_51791_53501 = state_51781__$1;
(statearr_51791_53501[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51782 === (3))){
var inst_51779 = (state_51781[(2)]);
var state_51781__$1 = state_51781;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51781__$1,inst_51779);
} else {
if((state_val_51782 === (2))){
var state_51781__$1 = state_51781;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51781__$1,(4),ch);
} else {
if((state_val_51782 === (9))){
var inst_51768 = (state_51781[(9)]);
var inst_51761 = inst_51768;
var state_51781__$1 = (function (){var statearr_51792 = state_51781;
(statearr_51792[(7)] = inst_51761);

return statearr_51792;
})();
var statearr_51793_53504 = state_51781__$1;
(statearr_51793_53504[(2)] = null);

(statearr_51793_53504[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51782 === (5))){
var inst_51761 = (state_51781[(7)]);
var state_51781__$1 = state_51781;
var statearr_51794_53508 = state_51781__$1;
(statearr_51794_53508[(2)] = inst_51761);

(statearr_51794_53508[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51782 === (10))){
var inst_51775 = (state_51781[(2)]);
var state_51781__$1 = state_51781;
var statearr_51795_53511 = state_51781__$1;
(statearr_51795_53511[(2)] = inst_51775);

(statearr_51795_53511[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51782 === (8))){
var inst_51768 = (state_51781[(9)]);
var inst_51771 = cljs.core.deref(inst_51768);
var state_51781__$1 = state_51781;
var statearr_51796_53513 = state_51781__$1;
(statearr_51796_53513[(2)] = inst_51771);

(statearr_51796_53513[(1)] = (10));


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
var cljs$core$async$reduce_$_state_machine__51246__auto__ = null;
var cljs$core$async$reduce_$_state_machine__51246__auto____0 = (function (){
var statearr_51797 = [null,null,null,null,null,null,null,null,null,null];
(statearr_51797[(0)] = cljs$core$async$reduce_$_state_machine__51246__auto__);

(statearr_51797[(1)] = (1));

return statearr_51797;
});
var cljs$core$async$reduce_$_state_machine__51246__auto____1 = (function (state_51781){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_51781);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e51798){var ex__51249__auto__ = e51798;
var statearr_51799_53519 = state_51781;
(statearr_51799_53519[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_51781[(4)]))){
var statearr_51800_53521 = state_51781;
(statearr_51800_53521[(1)] = cljs.core.first((state_51781[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53523 = state_51781;
state_51781 = G__53523;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__51246__auto__ = function(state_51781){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__51246__auto____1.call(this,state_51781);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__51246__auto____0;
cljs$core$async$reduce_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__51246__auto____1;
return cljs$core$async$reduce_$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_51801 = f__51282__auto__();
(statearr_51801[(6)] = c__51281__auto__);

return statearr_51801;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_51807){
var state_val_51808 = (state_51807[(1)]);
if((state_val_51808 === (1))){
var inst_51802 = cljs.core.async.reduce(f__$1,init,ch);
var state_51807__$1 = state_51807;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51807__$1,(2),inst_51802);
} else {
if((state_val_51808 === (2))){
var inst_51804 = (state_51807[(2)]);
var inst_51805 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_51804) : f__$1.call(null,inst_51804));
var state_51807__$1 = state_51807;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51807__$1,inst_51805);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__51246__auto__ = null;
var cljs$core$async$transduce_$_state_machine__51246__auto____0 = (function (){
var statearr_51809 = [null,null,null,null,null,null,null];
(statearr_51809[(0)] = cljs$core$async$transduce_$_state_machine__51246__auto__);

(statearr_51809[(1)] = (1));

return statearr_51809;
});
var cljs$core$async$transduce_$_state_machine__51246__auto____1 = (function (state_51807){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_51807);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e51810){var ex__51249__auto__ = e51810;
var statearr_51811_53538 = state_51807;
(statearr_51811_53538[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_51807[(4)]))){
var statearr_51812_53541 = state_51807;
(statearr_51812_53541[(1)] = cljs.core.first((state_51807[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53543 = state_51807;
state_51807 = G__53543;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__51246__auto__ = function(state_51807){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__51246__auto____1.call(this,state_51807);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__51246__auto____0;
cljs$core$async$transduce_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__51246__auto____1;
return cljs$core$async$transduce_$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_51813 = f__51282__auto__();
(statearr_51813[(6)] = c__51281__auto__);

return statearr_51813;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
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
var G__51815 = arguments.length;
switch (G__51815) {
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
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_51843){
var state_val_51844 = (state_51843[(1)]);
if((state_val_51844 === (7))){
var inst_51824 = (state_51843[(2)]);
var state_51843__$1 = state_51843;
var statearr_51845_53551 = state_51843__$1;
(statearr_51845_53551[(2)] = inst_51824);

(statearr_51845_53551[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51844 === (1))){
var inst_51816 = cljs.core.seq(coll);
var inst_51817 = inst_51816;
var state_51843__$1 = (function (){var statearr_51846 = state_51843;
(statearr_51846[(7)] = inst_51817);

return statearr_51846;
})();
var statearr_51847_53552 = state_51843__$1;
(statearr_51847_53552[(2)] = null);

(statearr_51847_53552[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51844 === (4))){
var inst_51817 = (state_51843[(7)]);
var inst_51822 = cljs.core.first(inst_51817);
var state_51843__$1 = state_51843;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51843__$1,(7),ch,inst_51822);
} else {
if((state_val_51844 === (13))){
var inst_51837 = (state_51843[(2)]);
var state_51843__$1 = state_51843;
var statearr_51849_53553 = state_51843__$1;
(statearr_51849_53553[(2)] = inst_51837);

(statearr_51849_53553[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51844 === (6))){
var inst_51827 = (state_51843[(2)]);
var state_51843__$1 = state_51843;
if(cljs.core.truth_(inst_51827)){
var statearr_51850_53554 = state_51843__$1;
(statearr_51850_53554[(1)] = (8));

} else {
var statearr_51851_53555 = state_51843__$1;
(statearr_51851_53555[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51844 === (3))){
var inst_51841 = (state_51843[(2)]);
var state_51843__$1 = state_51843;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51843__$1,inst_51841);
} else {
if((state_val_51844 === (12))){
var state_51843__$1 = state_51843;
var statearr_51852_53558 = state_51843__$1;
(statearr_51852_53558[(2)] = null);

(statearr_51852_53558[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51844 === (2))){
var inst_51817 = (state_51843[(7)]);
var state_51843__$1 = state_51843;
if(cljs.core.truth_(inst_51817)){
var statearr_51853_53559 = state_51843__$1;
(statearr_51853_53559[(1)] = (4));

} else {
var statearr_51854_53560 = state_51843__$1;
(statearr_51854_53560[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51844 === (11))){
var inst_51833 = cljs.core.async.close_BANG_(ch);
var state_51843__$1 = state_51843;
var statearr_51855_53561 = state_51843__$1;
(statearr_51855_53561[(2)] = inst_51833);

(statearr_51855_53561[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51844 === (9))){
var state_51843__$1 = state_51843;
if(cljs.core.truth_(close_QMARK_)){
var statearr_51856_53564 = state_51843__$1;
(statearr_51856_53564[(1)] = (11));

} else {
var statearr_51857_53565 = state_51843__$1;
(statearr_51857_53565[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51844 === (5))){
var inst_51817 = (state_51843[(7)]);
var state_51843__$1 = state_51843;
var statearr_51858_53566 = state_51843__$1;
(statearr_51858_53566[(2)] = inst_51817);

(statearr_51858_53566[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51844 === (10))){
var inst_51839 = (state_51843[(2)]);
var state_51843__$1 = state_51843;
var statearr_51859_53567 = state_51843__$1;
(statearr_51859_53567[(2)] = inst_51839);

(statearr_51859_53567[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51844 === (8))){
var inst_51817 = (state_51843[(7)]);
var inst_51829 = cljs.core.next(inst_51817);
var inst_51817__$1 = inst_51829;
var state_51843__$1 = (function (){var statearr_51860 = state_51843;
(statearr_51860[(7)] = inst_51817__$1);

return statearr_51860;
})();
var statearr_51861_53568 = state_51843__$1;
(statearr_51861_53568[(2)] = null);

(statearr_51861_53568[(1)] = (2));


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
var cljs$core$async$state_machine__51246__auto__ = null;
var cljs$core$async$state_machine__51246__auto____0 = (function (){
var statearr_51862 = [null,null,null,null,null,null,null,null];
(statearr_51862[(0)] = cljs$core$async$state_machine__51246__auto__);

(statearr_51862[(1)] = (1));

return statearr_51862;
});
var cljs$core$async$state_machine__51246__auto____1 = (function (state_51843){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_51843);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e51863){var ex__51249__auto__ = e51863;
var statearr_51864_53571 = state_51843;
(statearr_51864_53571[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_51843[(4)]))){
var statearr_51865_53572 = state_51843;
(statearr_51865_53572[(1)] = cljs.core.first((state_51843[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53573 = state_51843;
state_51843 = G__53573;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$state_machine__51246__auto__ = function(state_51843){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51246__auto____1.call(this,state_51843);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51246__auto____0;
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51246__auto____1;
return cljs$core$async$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_51867 = f__51282__auto__();
(statearr_51867[(6)] = c__51281__auto__);

return statearr_51867;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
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
var G__51870 = arguments.length;
switch (G__51870) {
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

var cljs$core$async$Mux$muxch_STAR_$dyn_53579 = (function (_){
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
return cljs$core$async$Mux$muxch_STAR_$dyn_53579(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_53582 = (function (m,ch,close_QMARK_){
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
return cljs$core$async$Mult$tap_STAR_$dyn_53582(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_53583 = (function (m,ch){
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
return cljs$core$async$Mult$untap_STAR_$dyn_53583(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_53586 = (function (m){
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
return cljs$core$async$Mult$untap_all_STAR_$dyn_53586(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async51879 = (function (ch,cs,meta51880){
this.ch = ch;
this.cs = cs;
this.meta51880 = meta51880;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async51879.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_51881,meta51880__$1){
var self__ = this;
var _51881__$1 = this;
return (new cljs.core.async.t_cljs$core$async51879(self__.ch,self__.cs,meta51880__$1));
}));

(cljs.core.async.t_cljs$core$async51879.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_51881){
var self__ = this;
var _51881__$1 = this;
return self__.meta51880;
}));

(cljs.core.async.t_cljs$core$async51879.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async51879.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async51879.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async51879.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async51879.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async51879.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async51879.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta51880","meta51880",457421910,null)], null);
}));

(cljs.core.async.t_cljs$core$async51879.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async51879.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async51879");

(cljs.core.async.t_cljs$core$async51879.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async51879");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async51879.
 */
cljs.core.async.__GT_t_cljs$core$async51879 = (function cljs$core$async$__GT_t_cljs$core$async51879(ch,cs,meta51880){
return (new cljs.core.async.t_cljs$core$async51879(ch,cs,meta51880));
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
var m = (new cljs.core.async.t_cljs$core$async51879(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__51281__auto___53589 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_52025){
var state_val_52026 = (state_52025[(1)]);
if((state_val_52026 === (7))){
var inst_52019 = (state_52025[(2)]);
var state_52025__$1 = state_52025;
var statearr_52027_53590 = state_52025__$1;
(statearr_52027_53590[(2)] = inst_52019);

(statearr_52027_53590[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (20))){
var inst_51917 = (state_52025[(7)]);
var inst_51931 = cljs.core.first(inst_51917);
var inst_51935 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_51931,(0),null);
var inst_51936 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_51931,(1),null);
var state_52025__$1 = (function (){var statearr_52028 = state_52025;
(statearr_52028[(8)] = inst_51935);

return statearr_52028;
})();
if(cljs.core.truth_(inst_51936)){
var statearr_52029_53592 = state_52025__$1;
(statearr_52029_53592[(1)] = (22));

} else {
var statearr_52030_53593 = state_52025__$1;
(statearr_52030_53593[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (27))){
var inst_51964 = (state_52025[(9)]);
var inst_51966 = (state_52025[(10)]);
var inst_51973 = (state_52025[(11)]);
var inst_51886 = (state_52025[(12)]);
var inst_51973__$1 = cljs.core._nth(inst_51964,inst_51966);
var inst_51974 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_51973__$1,inst_51886,done);
var state_52025__$1 = (function (){var statearr_52031 = state_52025;
(statearr_52031[(11)] = inst_51973__$1);

return statearr_52031;
})();
if(cljs.core.truth_(inst_51974)){
var statearr_52032_53594 = state_52025__$1;
(statearr_52032_53594[(1)] = (30));

} else {
var statearr_52033_53595 = state_52025__$1;
(statearr_52033_53595[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (1))){
var state_52025__$1 = state_52025;
var statearr_52034_53596 = state_52025__$1;
(statearr_52034_53596[(2)] = null);

(statearr_52034_53596[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (24))){
var inst_51917 = (state_52025[(7)]);
var inst_51941 = (state_52025[(2)]);
var inst_51942 = cljs.core.next(inst_51917);
var inst_51895 = inst_51942;
var inst_51896 = null;
var inst_51897 = (0);
var inst_51898 = (0);
var state_52025__$1 = (function (){var statearr_52035 = state_52025;
(statearr_52035[(13)] = inst_51941);

(statearr_52035[(14)] = inst_51895);

(statearr_52035[(15)] = inst_51896);

(statearr_52035[(16)] = inst_51897);

(statearr_52035[(17)] = inst_51898);

return statearr_52035;
})();
var statearr_52036_53598 = state_52025__$1;
(statearr_52036_53598[(2)] = null);

(statearr_52036_53598[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (39))){
var state_52025__$1 = state_52025;
var statearr_52044_53599 = state_52025__$1;
(statearr_52044_53599[(2)] = null);

(statearr_52044_53599[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (4))){
var inst_51886 = (state_52025[(12)]);
var inst_51886__$1 = (state_52025[(2)]);
var inst_51887 = (inst_51886__$1 == null);
var state_52025__$1 = (function (){var statearr_52045 = state_52025;
(statearr_52045[(12)] = inst_51886__$1);

return statearr_52045;
})();
if(cljs.core.truth_(inst_51887)){
var statearr_52046_53600 = state_52025__$1;
(statearr_52046_53600[(1)] = (5));

} else {
var statearr_52047_53601 = state_52025__$1;
(statearr_52047_53601[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (15))){
var inst_51898 = (state_52025[(17)]);
var inst_51895 = (state_52025[(14)]);
var inst_51896 = (state_52025[(15)]);
var inst_51897 = (state_52025[(16)]);
var inst_51913 = (state_52025[(2)]);
var inst_51914 = (inst_51898 + (1));
var tmp52041 = inst_51897;
var tmp52042 = inst_51896;
var tmp52043 = inst_51895;
var inst_51895__$1 = tmp52043;
var inst_51896__$1 = tmp52042;
var inst_51897__$1 = tmp52041;
var inst_51898__$1 = inst_51914;
var state_52025__$1 = (function (){var statearr_52048 = state_52025;
(statearr_52048[(18)] = inst_51913);

(statearr_52048[(14)] = inst_51895__$1);

(statearr_52048[(15)] = inst_51896__$1);

(statearr_52048[(16)] = inst_51897__$1);

(statearr_52048[(17)] = inst_51898__$1);

return statearr_52048;
})();
var statearr_52049_53605 = state_52025__$1;
(statearr_52049_53605[(2)] = null);

(statearr_52049_53605[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (21))){
var inst_51945 = (state_52025[(2)]);
var state_52025__$1 = state_52025;
var statearr_52053_53606 = state_52025__$1;
(statearr_52053_53606[(2)] = inst_51945);

(statearr_52053_53606[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (31))){
var inst_51973 = (state_52025[(11)]);
var inst_51977 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_51973);
var state_52025__$1 = state_52025;
var statearr_52054_53607 = state_52025__$1;
(statearr_52054_53607[(2)] = inst_51977);

(statearr_52054_53607[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (32))){
var inst_51966 = (state_52025[(10)]);
var inst_51963 = (state_52025[(19)]);
var inst_51964 = (state_52025[(9)]);
var inst_51965 = (state_52025[(20)]);
var inst_51979 = (state_52025[(2)]);
var inst_51980 = (inst_51966 + (1));
var tmp52050 = inst_51963;
var tmp52051 = inst_51964;
var tmp52052 = inst_51965;
var inst_51963__$1 = tmp52050;
var inst_51964__$1 = tmp52051;
var inst_51965__$1 = tmp52052;
var inst_51966__$1 = inst_51980;
var state_52025__$1 = (function (){var statearr_52055 = state_52025;
(statearr_52055[(21)] = inst_51979);

(statearr_52055[(19)] = inst_51963__$1);

(statearr_52055[(9)] = inst_51964__$1);

(statearr_52055[(20)] = inst_51965__$1);

(statearr_52055[(10)] = inst_51966__$1);

return statearr_52055;
})();
var statearr_52056_53609 = state_52025__$1;
(statearr_52056_53609[(2)] = null);

(statearr_52056_53609[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (40))){
var inst_51992 = (state_52025[(22)]);
var inst_51996 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_51992);
var state_52025__$1 = state_52025;
var statearr_52058_53610 = state_52025__$1;
(statearr_52058_53610[(2)] = inst_51996);

(statearr_52058_53610[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (33))){
var inst_51983 = (state_52025[(23)]);
var inst_51985 = cljs.core.chunked_seq_QMARK_(inst_51983);
var state_52025__$1 = state_52025;
if(inst_51985){
var statearr_52059_53612 = state_52025__$1;
(statearr_52059_53612[(1)] = (36));

} else {
var statearr_52060_53613 = state_52025__$1;
(statearr_52060_53613[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (13))){
var inst_51907 = (state_52025[(24)]);
var inst_51910 = cljs.core.async.close_BANG_(inst_51907);
var state_52025__$1 = state_52025;
var statearr_52061_53614 = state_52025__$1;
(statearr_52061_53614[(2)] = inst_51910);

(statearr_52061_53614[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (22))){
var inst_51935 = (state_52025[(8)]);
var inst_51938 = cljs.core.async.close_BANG_(inst_51935);
var state_52025__$1 = state_52025;
var statearr_52062_53615 = state_52025__$1;
(statearr_52062_53615[(2)] = inst_51938);

(statearr_52062_53615[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (36))){
var inst_51983 = (state_52025[(23)]);
var inst_51987 = cljs.core.chunk_first(inst_51983);
var inst_51988 = cljs.core.chunk_rest(inst_51983);
var inst_51989 = cljs.core.count(inst_51987);
var inst_51963 = inst_51988;
var inst_51964 = inst_51987;
var inst_51965 = inst_51989;
var inst_51966 = (0);
var state_52025__$1 = (function (){var statearr_52063 = state_52025;
(statearr_52063[(19)] = inst_51963);

(statearr_52063[(9)] = inst_51964);

(statearr_52063[(20)] = inst_51965);

(statearr_52063[(10)] = inst_51966);

return statearr_52063;
})();
var statearr_52064_53617 = state_52025__$1;
(statearr_52064_53617[(2)] = null);

(statearr_52064_53617[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (41))){
var inst_51983 = (state_52025[(23)]);
var inst_51998 = (state_52025[(2)]);
var inst_51999 = cljs.core.next(inst_51983);
var inst_51963 = inst_51999;
var inst_51964 = null;
var inst_51965 = (0);
var inst_51966 = (0);
var state_52025__$1 = (function (){var statearr_52065 = state_52025;
(statearr_52065[(25)] = inst_51998);

(statearr_52065[(19)] = inst_51963);

(statearr_52065[(9)] = inst_51964);

(statearr_52065[(20)] = inst_51965);

(statearr_52065[(10)] = inst_51966);

return statearr_52065;
})();
var statearr_52066_53619 = state_52025__$1;
(statearr_52066_53619[(2)] = null);

(statearr_52066_53619[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (43))){
var state_52025__$1 = state_52025;
var statearr_52067_53620 = state_52025__$1;
(statearr_52067_53620[(2)] = null);

(statearr_52067_53620[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (29))){
var inst_52007 = (state_52025[(2)]);
var state_52025__$1 = state_52025;
var statearr_52068_53621 = state_52025__$1;
(statearr_52068_53621[(2)] = inst_52007);

(statearr_52068_53621[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (44))){
var inst_52016 = (state_52025[(2)]);
var state_52025__$1 = (function (){var statearr_52069 = state_52025;
(statearr_52069[(26)] = inst_52016);

return statearr_52069;
})();
var statearr_52070_53622 = state_52025__$1;
(statearr_52070_53622[(2)] = null);

(statearr_52070_53622[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (6))){
var inst_51955 = (state_52025[(27)]);
var inst_51954 = cljs.core.deref(cs);
var inst_51955__$1 = cljs.core.keys(inst_51954);
var inst_51956 = cljs.core.count(inst_51955__$1);
var inst_51957 = cljs.core.reset_BANG_(dctr,inst_51956);
var inst_51962 = cljs.core.seq(inst_51955__$1);
var inst_51963 = inst_51962;
var inst_51964 = null;
var inst_51965 = (0);
var inst_51966 = (0);
var state_52025__$1 = (function (){var statearr_52071 = state_52025;
(statearr_52071[(27)] = inst_51955__$1);

(statearr_52071[(28)] = inst_51957);

(statearr_52071[(19)] = inst_51963);

(statearr_52071[(9)] = inst_51964);

(statearr_52071[(20)] = inst_51965);

(statearr_52071[(10)] = inst_51966);

return statearr_52071;
})();
var statearr_52072_53623 = state_52025__$1;
(statearr_52072_53623[(2)] = null);

(statearr_52072_53623[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (28))){
var inst_51963 = (state_52025[(19)]);
var inst_51983 = (state_52025[(23)]);
var inst_51983__$1 = cljs.core.seq(inst_51963);
var state_52025__$1 = (function (){var statearr_52073 = state_52025;
(statearr_52073[(23)] = inst_51983__$1);

return statearr_52073;
})();
if(inst_51983__$1){
var statearr_52074_53625 = state_52025__$1;
(statearr_52074_53625[(1)] = (33));

} else {
var statearr_52075_53626 = state_52025__$1;
(statearr_52075_53626[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (25))){
var inst_51966 = (state_52025[(10)]);
var inst_51965 = (state_52025[(20)]);
var inst_51970 = (inst_51966 < inst_51965);
var inst_51971 = inst_51970;
var state_52025__$1 = state_52025;
if(cljs.core.truth_(inst_51971)){
var statearr_52076_53628 = state_52025__$1;
(statearr_52076_53628[(1)] = (27));

} else {
var statearr_52077_53629 = state_52025__$1;
(statearr_52077_53629[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (34))){
var state_52025__$1 = state_52025;
var statearr_52078_53631 = state_52025__$1;
(statearr_52078_53631[(2)] = null);

(statearr_52078_53631[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (17))){
var state_52025__$1 = state_52025;
var statearr_52079_53632 = state_52025__$1;
(statearr_52079_53632[(2)] = null);

(statearr_52079_53632[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (3))){
var inst_52021 = (state_52025[(2)]);
var state_52025__$1 = state_52025;
return cljs.core.async.impl.ioc_helpers.return_chan(state_52025__$1,inst_52021);
} else {
if((state_val_52026 === (12))){
var inst_51950 = (state_52025[(2)]);
var state_52025__$1 = state_52025;
var statearr_52080_53633 = state_52025__$1;
(statearr_52080_53633[(2)] = inst_51950);

(statearr_52080_53633[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (2))){
var state_52025__$1 = state_52025;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52025__$1,(4),ch);
} else {
if((state_val_52026 === (23))){
var state_52025__$1 = state_52025;
var statearr_52084_53634 = state_52025__$1;
(statearr_52084_53634[(2)] = null);

(statearr_52084_53634[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (35))){
var inst_52005 = (state_52025[(2)]);
var state_52025__$1 = state_52025;
var statearr_52086_53635 = state_52025__$1;
(statearr_52086_53635[(2)] = inst_52005);

(statearr_52086_53635[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (19))){
var inst_51917 = (state_52025[(7)]);
var inst_51923 = cljs.core.chunk_first(inst_51917);
var inst_51924 = cljs.core.chunk_rest(inst_51917);
var inst_51925 = cljs.core.count(inst_51923);
var inst_51895 = inst_51924;
var inst_51896 = inst_51923;
var inst_51897 = inst_51925;
var inst_51898 = (0);
var state_52025__$1 = (function (){var statearr_52088 = state_52025;
(statearr_52088[(14)] = inst_51895);

(statearr_52088[(15)] = inst_51896);

(statearr_52088[(16)] = inst_51897);

(statearr_52088[(17)] = inst_51898);

return statearr_52088;
})();
var statearr_52089_53636 = state_52025__$1;
(statearr_52089_53636[(2)] = null);

(statearr_52089_53636[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (11))){
var inst_51895 = (state_52025[(14)]);
var inst_51917 = (state_52025[(7)]);
var inst_51917__$1 = cljs.core.seq(inst_51895);
var state_52025__$1 = (function (){var statearr_52092 = state_52025;
(statearr_52092[(7)] = inst_51917__$1);

return statearr_52092;
})();
if(inst_51917__$1){
var statearr_52093_53638 = state_52025__$1;
(statearr_52093_53638[(1)] = (16));

} else {
var statearr_52094_53639 = state_52025__$1;
(statearr_52094_53639[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (9))){
var inst_51952 = (state_52025[(2)]);
var state_52025__$1 = state_52025;
var statearr_52097_53640 = state_52025__$1;
(statearr_52097_53640[(2)] = inst_51952);

(statearr_52097_53640[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (5))){
var inst_51893 = cljs.core.deref(cs);
var inst_51894 = cljs.core.seq(inst_51893);
var inst_51895 = inst_51894;
var inst_51896 = null;
var inst_51897 = (0);
var inst_51898 = (0);
var state_52025__$1 = (function (){var statearr_52098 = state_52025;
(statearr_52098[(14)] = inst_51895);

(statearr_52098[(15)] = inst_51896);

(statearr_52098[(16)] = inst_51897);

(statearr_52098[(17)] = inst_51898);

return statearr_52098;
})();
var statearr_52099_53642 = state_52025__$1;
(statearr_52099_53642[(2)] = null);

(statearr_52099_53642[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (14))){
var state_52025__$1 = state_52025;
var statearr_52101_53643 = state_52025__$1;
(statearr_52101_53643[(2)] = null);

(statearr_52101_53643[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (45))){
var inst_52013 = (state_52025[(2)]);
var state_52025__$1 = state_52025;
var statearr_52104_53644 = state_52025__$1;
(statearr_52104_53644[(2)] = inst_52013);

(statearr_52104_53644[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (26))){
var inst_51955 = (state_52025[(27)]);
var inst_52009 = (state_52025[(2)]);
var inst_52010 = cljs.core.seq(inst_51955);
var state_52025__$1 = (function (){var statearr_52106 = state_52025;
(statearr_52106[(29)] = inst_52009);

return statearr_52106;
})();
if(inst_52010){
var statearr_52107_53645 = state_52025__$1;
(statearr_52107_53645[(1)] = (42));

} else {
var statearr_52108_53646 = state_52025__$1;
(statearr_52108_53646[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (16))){
var inst_51917 = (state_52025[(7)]);
var inst_51921 = cljs.core.chunked_seq_QMARK_(inst_51917);
var state_52025__$1 = state_52025;
if(inst_51921){
var statearr_52109_53647 = state_52025__$1;
(statearr_52109_53647[(1)] = (19));

} else {
var statearr_52110_53648 = state_52025__$1;
(statearr_52110_53648[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (38))){
var inst_52002 = (state_52025[(2)]);
var state_52025__$1 = state_52025;
var statearr_52111_53650 = state_52025__$1;
(statearr_52111_53650[(2)] = inst_52002);

(statearr_52111_53650[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (30))){
var state_52025__$1 = state_52025;
var statearr_52113_53651 = state_52025__$1;
(statearr_52113_53651[(2)] = null);

(statearr_52113_53651[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (10))){
var inst_51896 = (state_52025[(15)]);
var inst_51898 = (state_52025[(17)]);
var inst_51906 = cljs.core._nth(inst_51896,inst_51898);
var inst_51907 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_51906,(0),null);
var inst_51908 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_51906,(1),null);
var state_52025__$1 = (function (){var statearr_52114 = state_52025;
(statearr_52114[(24)] = inst_51907);

return statearr_52114;
})();
if(cljs.core.truth_(inst_51908)){
var statearr_52115_53653 = state_52025__$1;
(statearr_52115_53653[(1)] = (13));

} else {
var statearr_52116_53654 = state_52025__$1;
(statearr_52116_53654[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (18))){
var inst_51948 = (state_52025[(2)]);
var state_52025__$1 = state_52025;
var statearr_52117_53655 = state_52025__$1;
(statearr_52117_53655[(2)] = inst_51948);

(statearr_52117_53655[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (42))){
var state_52025__$1 = state_52025;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52025__$1,(45),dchan);
} else {
if((state_val_52026 === (37))){
var inst_51983 = (state_52025[(23)]);
var inst_51992 = (state_52025[(22)]);
var inst_51886 = (state_52025[(12)]);
var inst_51992__$1 = cljs.core.first(inst_51983);
var inst_51993 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_51992__$1,inst_51886,done);
var state_52025__$1 = (function (){var statearr_52118 = state_52025;
(statearr_52118[(22)] = inst_51992__$1);

return statearr_52118;
})();
if(cljs.core.truth_(inst_51993)){
var statearr_52119_53657 = state_52025__$1;
(statearr_52119_53657[(1)] = (39));

} else {
var statearr_52120_53658 = state_52025__$1;
(statearr_52120_53658[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52026 === (8))){
var inst_51898 = (state_52025[(17)]);
var inst_51897 = (state_52025[(16)]);
var inst_51900 = (inst_51898 < inst_51897);
var inst_51901 = inst_51900;
var state_52025__$1 = state_52025;
if(cljs.core.truth_(inst_51901)){
var statearr_52125_53660 = state_52025__$1;
(statearr_52125_53660[(1)] = (10));

} else {
var statearr_52126_53661 = state_52025__$1;
(statearr_52126_53661[(1)] = (11));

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
var cljs$core$async$mult_$_state_machine__51246__auto__ = null;
var cljs$core$async$mult_$_state_machine__51246__auto____0 = (function (){
var statearr_52127 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_52127[(0)] = cljs$core$async$mult_$_state_machine__51246__auto__);

(statearr_52127[(1)] = (1));

return statearr_52127;
});
var cljs$core$async$mult_$_state_machine__51246__auto____1 = (function (state_52025){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_52025);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e52128){var ex__51249__auto__ = e52128;
var statearr_52129_53664 = state_52025;
(statearr_52129_53664[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_52025[(4)]))){
var statearr_52130_53665 = state_52025;
(statearr_52130_53665[(1)] = cljs.core.first((state_52025[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53666 = state_52025;
state_52025 = G__53666;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__51246__auto__ = function(state_52025){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__51246__auto____1.call(this,state_52025);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__51246__auto____0;
cljs$core$async$mult_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__51246__auto____1;
return cljs$core$async$mult_$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_52134 = f__51282__auto__();
(statearr_52134[(6)] = c__51281__auto___53589);

return statearr_52134;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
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
var G__52136 = arguments.length;
switch (G__52136) {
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

var cljs$core$async$Mix$admix_STAR_$dyn_53669 = (function (m,ch){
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
return cljs$core$async$Mix$admix_STAR_$dyn_53669(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_53674 = (function (m,ch){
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
return cljs$core$async$Mix$unmix_STAR_$dyn_53674(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_53675 = (function (m){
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
return cljs$core$async$Mix$unmix_all_STAR_$dyn_53675(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_53677 = (function (m,state_map){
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
return cljs$core$async$Mix$toggle_STAR_$dyn_53677(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_53678 = (function (m,mode){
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
return cljs$core$async$Mix$solo_mode_STAR_$dyn_53678(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___53680 = arguments.length;
var i__5898__auto___53681 = (0);
while(true){
if((i__5898__auto___53681 < len__5897__auto___53680)){
args__5903__auto__.push((arguments[i__5898__auto___53681]));

var G__53683 = (i__5898__auto___53681 + (1));
i__5898__auto___53681 = G__53683;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__52191){
var map__52193 = p__52191;
var map__52193__$1 = cljs.core.__destructure_map(map__52193);
var opts = map__52193__$1;
var statearr_52194_53687 = state;
(statearr_52194_53687[(1)] = cont_block);


var temp__5825__auto__ = cljs.core.async.do_alts((function (val){
var statearr_52195_53688 = state;
(statearr_52195_53688[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5825__auto__)){
var cb = temp__5825__auto__;
var statearr_52197_53689 = state;
(statearr_52197_53689[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq52186){
var G__52187 = cljs.core.first(seq52186);
var seq52186__$1 = cljs.core.next(seq52186);
var G__52188 = cljs.core.first(seq52186__$1);
var seq52186__$2 = cljs.core.next(seq52186__$1);
var G__52189 = cljs.core.first(seq52186__$2);
var seq52186__$3 = cljs.core.next(seq52186__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__52187,G__52188,G__52189,seq52186__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async52209 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta52210){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta52210 = meta52210;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async52209.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_52211,meta52210__$1){
var self__ = this;
var _52211__$1 = this;
return (new cljs.core.async.t_cljs$core$async52209(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta52210__$1));
}));

(cljs.core.async.t_cljs$core$async52209.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_52211){
var self__ = this;
var _52211__$1 = this;
return self__.meta52210;
}));

(cljs.core.async.t_cljs$core$async52209.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52209.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async52209.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52209.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async52209.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async52209.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async52209.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async52209.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+"mode must be one of: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)))+"\n"+"(solo-modes mode)")));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async52209.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta52210","meta52210",766894312,null)], null);
}));

(cljs.core.async.t_cljs$core$async52209.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async52209.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async52209");

(cljs.core.async.t_cljs$core$async52209.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async52209");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async52209.
 */
cljs.core.async.__GT_t_cljs$core$async52209 = (function cljs$core$async$__GT_t_cljs$core$async52209(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta52210){
return (new cljs.core.async.t_cljs$core$async52209(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta52210));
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
var m = (new cljs.core.async.t_cljs$core$async52209(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__51281__auto___53701 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_52285){
var state_val_52291 = (state_52285[(1)]);
if((state_val_52291 === (7))){
var inst_52245 = (state_52285[(2)]);
var state_52285__$1 = state_52285;
if(cljs.core.truth_(inst_52245)){
var statearr_52293_53702 = state_52285__$1;
(statearr_52293_53702[(1)] = (8));

} else {
var statearr_52294_53703 = state_52285__$1;
(statearr_52294_53703[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (20))){
var inst_52238 = (state_52285[(7)]);
var state_52285__$1 = state_52285;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52285__$1,(23),out,inst_52238);
} else {
if((state_val_52291 === (1))){
var inst_52218 = calc_state();
var inst_52219 = cljs.core.__destructure_map(inst_52218);
var inst_52220 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_52219,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_52221 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_52219,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_52222 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_52219,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_52226 = inst_52218;
var state_52285__$1 = (function (){var statearr_52295 = state_52285;
(statearr_52295[(8)] = inst_52220);

(statearr_52295[(9)] = inst_52221);

(statearr_52295[(10)] = inst_52222);

(statearr_52295[(11)] = inst_52226);

return statearr_52295;
})();
var statearr_52296_53705 = state_52285__$1;
(statearr_52296_53705[(2)] = null);

(statearr_52296_53705[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (24))){
var inst_52229 = (state_52285[(12)]);
var inst_52226 = inst_52229;
var state_52285__$1 = (function (){var statearr_52297 = state_52285;
(statearr_52297[(11)] = inst_52226);

return statearr_52297;
})();
var statearr_52298_53706 = state_52285__$1;
(statearr_52298_53706[(2)] = null);

(statearr_52298_53706[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (4))){
var inst_52238 = (state_52285[(7)]);
var inst_52240 = (state_52285[(13)]);
var inst_52237 = (state_52285[(2)]);
var inst_52238__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_52237,(0),null);
var inst_52239 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_52237,(1),null);
var inst_52240__$1 = (inst_52238__$1 == null);
var state_52285__$1 = (function (){var statearr_52299 = state_52285;
(statearr_52299[(7)] = inst_52238__$1);

(statearr_52299[(14)] = inst_52239);

(statearr_52299[(13)] = inst_52240__$1);

return statearr_52299;
})();
if(cljs.core.truth_(inst_52240__$1)){
var statearr_52300_53707 = state_52285__$1;
(statearr_52300_53707[(1)] = (5));

} else {
var statearr_52301_53708 = state_52285__$1;
(statearr_52301_53708[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (15))){
var inst_52230 = (state_52285[(15)]);
var inst_52259 = (state_52285[(16)]);
var inst_52259__$1 = cljs.core.empty_QMARK_(inst_52230);
var state_52285__$1 = (function (){var statearr_52310 = state_52285;
(statearr_52310[(16)] = inst_52259__$1);

return statearr_52310;
})();
if(inst_52259__$1){
var statearr_52311_53712 = state_52285__$1;
(statearr_52311_53712[(1)] = (17));

} else {
var statearr_52312_53713 = state_52285__$1;
(statearr_52312_53713[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (21))){
var inst_52229 = (state_52285[(12)]);
var inst_52226 = inst_52229;
var state_52285__$1 = (function (){var statearr_52313 = state_52285;
(statearr_52313[(11)] = inst_52226);

return statearr_52313;
})();
var statearr_52314_53714 = state_52285__$1;
(statearr_52314_53714[(2)] = null);

(statearr_52314_53714[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (13))){
var inst_52252 = (state_52285[(2)]);
var inst_52253 = calc_state();
var inst_52226 = inst_52253;
var state_52285__$1 = (function (){var statearr_52315 = state_52285;
(statearr_52315[(17)] = inst_52252);

(statearr_52315[(11)] = inst_52226);

return statearr_52315;
})();
var statearr_52316_53715 = state_52285__$1;
(statearr_52316_53715[(2)] = null);

(statearr_52316_53715[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (22))){
var inst_52279 = (state_52285[(2)]);
var state_52285__$1 = state_52285;
var statearr_52317_53716 = state_52285__$1;
(statearr_52317_53716[(2)] = inst_52279);

(statearr_52317_53716[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (6))){
var inst_52239 = (state_52285[(14)]);
var inst_52243 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_52239,change);
var state_52285__$1 = state_52285;
var statearr_52318_53718 = state_52285__$1;
(statearr_52318_53718[(2)] = inst_52243);

(statearr_52318_53718[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (25))){
var state_52285__$1 = state_52285;
var statearr_52319_53719 = state_52285__$1;
(statearr_52319_53719[(2)] = null);

(statearr_52319_53719[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (17))){
var inst_52231 = (state_52285[(18)]);
var inst_52239 = (state_52285[(14)]);
var inst_52261 = (inst_52231.cljs$core$IFn$_invoke$arity$1 ? inst_52231.cljs$core$IFn$_invoke$arity$1(inst_52239) : inst_52231.call(null,inst_52239));
var inst_52262 = cljs.core.not(inst_52261);
var state_52285__$1 = state_52285;
var statearr_52320_53720 = state_52285__$1;
(statearr_52320_53720[(2)] = inst_52262);

(statearr_52320_53720[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (3))){
var inst_52283 = (state_52285[(2)]);
var state_52285__$1 = state_52285;
return cljs.core.async.impl.ioc_helpers.return_chan(state_52285__$1,inst_52283);
} else {
if((state_val_52291 === (12))){
var state_52285__$1 = state_52285;
var statearr_52321_53723 = state_52285__$1;
(statearr_52321_53723[(2)] = null);

(statearr_52321_53723[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (2))){
var inst_52226 = (state_52285[(11)]);
var inst_52229 = (state_52285[(12)]);
var inst_52229__$1 = cljs.core.__destructure_map(inst_52226);
var inst_52230 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_52229__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_52231 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_52229__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_52232 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_52229__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_52285__$1 = (function (){var statearr_52322 = state_52285;
(statearr_52322[(12)] = inst_52229__$1);

(statearr_52322[(15)] = inst_52230);

(statearr_52322[(18)] = inst_52231);

return statearr_52322;
})();
return cljs.core.async.ioc_alts_BANG_(state_52285__$1,(4),inst_52232);
} else {
if((state_val_52291 === (23))){
var inst_52270 = (state_52285[(2)]);
var state_52285__$1 = state_52285;
if(cljs.core.truth_(inst_52270)){
var statearr_52323_53726 = state_52285__$1;
(statearr_52323_53726[(1)] = (24));

} else {
var statearr_52324_53727 = state_52285__$1;
(statearr_52324_53727[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (19))){
var inst_52265 = (state_52285[(2)]);
var state_52285__$1 = state_52285;
var statearr_52325_53728 = state_52285__$1;
(statearr_52325_53728[(2)] = inst_52265);

(statearr_52325_53728[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (11))){
var inst_52239 = (state_52285[(14)]);
var inst_52249 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_52239);
var state_52285__$1 = state_52285;
var statearr_52328_53730 = state_52285__$1;
(statearr_52328_53730[(2)] = inst_52249);

(statearr_52328_53730[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (9))){
var inst_52230 = (state_52285[(15)]);
var inst_52239 = (state_52285[(14)]);
var inst_52256 = (state_52285[(19)]);
var inst_52256__$1 = (inst_52230.cljs$core$IFn$_invoke$arity$1 ? inst_52230.cljs$core$IFn$_invoke$arity$1(inst_52239) : inst_52230.call(null,inst_52239));
var state_52285__$1 = (function (){var statearr_52331 = state_52285;
(statearr_52331[(19)] = inst_52256__$1);

return statearr_52331;
})();
if(cljs.core.truth_(inst_52256__$1)){
var statearr_52332_53732 = state_52285__$1;
(statearr_52332_53732[(1)] = (14));

} else {
var statearr_52333_53733 = state_52285__$1;
(statearr_52333_53733[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (5))){
var inst_52240 = (state_52285[(13)]);
var state_52285__$1 = state_52285;
var statearr_52334_53735 = state_52285__$1;
(statearr_52334_53735[(2)] = inst_52240);

(statearr_52334_53735[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (14))){
var inst_52256 = (state_52285[(19)]);
var state_52285__$1 = state_52285;
var statearr_52338_53736 = state_52285__$1;
(statearr_52338_53736[(2)] = inst_52256);

(statearr_52338_53736[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (26))){
var inst_52275 = (state_52285[(2)]);
var state_52285__$1 = state_52285;
var statearr_52339_53737 = state_52285__$1;
(statearr_52339_53737[(2)] = inst_52275);

(statearr_52339_53737[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (16))){
var inst_52267 = (state_52285[(2)]);
var state_52285__$1 = state_52285;
if(cljs.core.truth_(inst_52267)){
var statearr_52340_53738 = state_52285__$1;
(statearr_52340_53738[(1)] = (20));

} else {
var statearr_52341_53739 = state_52285__$1;
(statearr_52341_53739[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (10))){
var inst_52281 = (state_52285[(2)]);
var state_52285__$1 = state_52285;
var statearr_52345_53740 = state_52285__$1;
(statearr_52345_53740[(2)] = inst_52281);

(statearr_52345_53740[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (18))){
var inst_52259 = (state_52285[(16)]);
var state_52285__$1 = state_52285;
var statearr_52346_53741 = state_52285__$1;
(statearr_52346_53741[(2)] = inst_52259);

(statearr_52346_53741[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52291 === (8))){
var inst_52238 = (state_52285[(7)]);
var inst_52247 = (inst_52238 == null);
var state_52285__$1 = state_52285;
if(cljs.core.truth_(inst_52247)){
var statearr_52348_53742 = state_52285__$1;
(statearr_52348_53742[(1)] = (11));

} else {
var statearr_52349_53743 = state_52285__$1;
(statearr_52349_53743[(1)] = (12));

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
var cljs$core$async$mix_$_state_machine__51246__auto__ = null;
var cljs$core$async$mix_$_state_machine__51246__auto____0 = (function (){
var statearr_52353 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_52353[(0)] = cljs$core$async$mix_$_state_machine__51246__auto__);

(statearr_52353[(1)] = (1));

return statearr_52353;
});
var cljs$core$async$mix_$_state_machine__51246__auto____1 = (function (state_52285){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_52285);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e52357){var ex__51249__auto__ = e52357;
var statearr_52358_53744 = state_52285;
(statearr_52358_53744[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_52285[(4)]))){
var statearr_52359_53745 = state_52285;
(statearr_52359_53745[(1)] = cljs.core.first((state_52285[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53746 = state_52285;
state_52285 = G__53746;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__51246__auto__ = function(state_52285){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__51246__auto____1.call(this,state_52285);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__51246__auto____0;
cljs$core$async$mix_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__51246__auto____1;
return cljs$core$async$mix_$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_52362 = f__51282__auto__();
(statearr_52362[(6)] = c__51281__auto___53701);

return statearr_52362;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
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

var cljs$core$async$Pub$sub_STAR_$dyn_53749 = (function (p,v,ch,close_QMARK_){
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
return cljs$core$async$Pub$sub_STAR_$dyn_53749(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_53750 = (function (p,v,ch){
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
return cljs$core$async$Pub$unsub_STAR_$dyn_53750(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_53751 = (function() {
var G__53752 = null;
var G__53752__1 = (function (p){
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
var G__53752__2 = (function (p,v){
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
G__53752 = function(p,v){
switch(arguments.length){
case 1:
return G__53752__1.call(this,p);
case 2:
return G__53752__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__53752.cljs$core$IFn$_invoke$arity$1 = G__53752__1;
G__53752.cljs$core$IFn$_invoke$arity$2 = G__53752__2;
return G__53752;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__52393 = arguments.length;
switch (G__52393) {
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
return cljs$core$async$Pub$unsub_all_STAR_$dyn_53751(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_53751(p,v);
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
cljs.core.async.t_cljs$core$async52398 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta52399){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta52399 = meta52399;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async52398.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_52400,meta52399__$1){
var self__ = this;
var _52400__$1 = this;
return (new cljs.core.async.t_cljs$core$async52398(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta52399__$1));
}));

(cljs.core.async.t_cljs$core$async52398.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_52400){
var self__ = this;
var _52400__$1 = this;
return self__.meta52399;
}));

(cljs.core.async.t_cljs$core$async52398.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52398.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async52398.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52398.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async52398.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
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

(cljs.core.async.t_cljs$core$async52398.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async52398.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async52398.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta52399","meta52399",-1998265514,null)], null);
}));

(cljs.core.async.t_cljs$core$async52398.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async52398.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async52398");

(cljs.core.async.t_cljs$core$async52398.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async52398");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async52398.
 */
cljs.core.async.__GT_t_cljs$core$async52398 = (function cljs$core$async$__GT_t_cljs$core$async52398(ch,topic_fn,buf_fn,mults,ensure_mult,meta52399){
return (new cljs.core.async.t_cljs$core$async52398(ch,topic_fn,buf_fn,mults,ensure_mult,meta52399));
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
var G__52397 = arguments.length;
switch (G__52397) {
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
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__52394_SHARP_){
if(cljs.core.truth_((p1__52394_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__52394_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__52394_SHARP_.call(null,topic)))){
return p1__52394_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__52394_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async52398(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__51281__auto___53762 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_52473){
var state_val_52474 = (state_52473[(1)]);
if((state_val_52474 === (7))){
var inst_52469 = (state_52473[(2)]);
var state_52473__$1 = state_52473;
var statearr_52480_53763 = state_52473__$1;
(statearr_52480_53763[(2)] = inst_52469);

(statearr_52480_53763[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (20))){
var state_52473__$1 = state_52473;
var statearr_52481_53764 = state_52473__$1;
(statearr_52481_53764[(2)] = null);

(statearr_52481_53764[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (1))){
var state_52473__$1 = state_52473;
var statearr_52482_53765 = state_52473__$1;
(statearr_52482_53765[(2)] = null);

(statearr_52482_53765[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (24))){
var inst_52452 = (state_52473[(7)]);
var inst_52461 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_52452);
var state_52473__$1 = state_52473;
var statearr_52483_53766 = state_52473__$1;
(statearr_52483_53766[(2)] = inst_52461);

(statearr_52483_53766[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (4))){
var inst_52403 = (state_52473[(8)]);
var inst_52403__$1 = (state_52473[(2)]);
var inst_52404 = (inst_52403__$1 == null);
var state_52473__$1 = (function (){var statearr_52484 = state_52473;
(statearr_52484[(8)] = inst_52403__$1);

return statearr_52484;
})();
if(cljs.core.truth_(inst_52404)){
var statearr_52485_53769 = state_52473__$1;
(statearr_52485_53769[(1)] = (5));

} else {
var statearr_52486_53770 = state_52473__$1;
(statearr_52486_53770[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (15))){
var inst_52446 = (state_52473[(2)]);
var state_52473__$1 = state_52473;
var statearr_52487_53771 = state_52473__$1;
(statearr_52487_53771[(2)] = inst_52446);

(statearr_52487_53771[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (21))){
var inst_52466 = (state_52473[(2)]);
var state_52473__$1 = (function (){var statearr_52488 = state_52473;
(statearr_52488[(9)] = inst_52466);

return statearr_52488;
})();
var statearr_52489_53773 = state_52473__$1;
(statearr_52489_53773[(2)] = null);

(statearr_52489_53773[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (13))){
var inst_52428 = (state_52473[(10)]);
var inst_52430 = cljs.core.chunked_seq_QMARK_(inst_52428);
var state_52473__$1 = state_52473;
if(inst_52430){
var statearr_52490_53777 = state_52473__$1;
(statearr_52490_53777[(1)] = (16));

} else {
var statearr_52491_53778 = state_52473__$1;
(statearr_52491_53778[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (22))){
var inst_52458 = (state_52473[(2)]);
var state_52473__$1 = state_52473;
if(cljs.core.truth_(inst_52458)){
var statearr_52492_53779 = state_52473__$1;
(statearr_52492_53779[(1)] = (23));

} else {
var statearr_52493_53780 = state_52473__$1;
(statearr_52493_53780[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (6))){
var inst_52403 = (state_52473[(8)]);
var inst_52452 = (state_52473[(7)]);
var inst_52454 = (state_52473[(11)]);
var inst_52452__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_52403) : topic_fn.call(null,inst_52403));
var inst_52453 = cljs.core.deref(mults);
var inst_52454__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_52453,inst_52452__$1);
var state_52473__$1 = (function (){var statearr_52494 = state_52473;
(statearr_52494[(7)] = inst_52452__$1);

(statearr_52494[(11)] = inst_52454__$1);

return statearr_52494;
})();
if(cljs.core.truth_(inst_52454__$1)){
var statearr_52495_53782 = state_52473__$1;
(statearr_52495_53782[(1)] = (19));

} else {
var statearr_52496_53783 = state_52473__$1;
(statearr_52496_53783[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (25))){
var inst_52463 = (state_52473[(2)]);
var state_52473__$1 = state_52473;
var statearr_52497_53784 = state_52473__$1;
(statearr_52497_53784[(2)] = inst_52463);

(statearr_52497_53784[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (17))){
var inst_52428 = (state_52473[(10)]);
var inst_52437 = cljs.core.first(inst_52428);
var inst_52438 = cljs.core.async.muxch_STAR_(inst_52437);
var inst_52439 = cljs.core.async.close_BANG_(inst_52438);
var inst_52440 = cljs.core.next(inst_52428);
var inst_52414 = inst_52440;
var inst_52415 = null;
var inst_52416 = (0);
var inst_52417 = (0);
var state_52473__$1 = (function (){var statearr_52498 = state_52473;
(statearr_52498[(12)] = inst_52439);

(statearr_52498[(13)] = inst_52414);

(statearr_52498[(14)] = inst_52415);

(statearr_52498[(15)] = inst_52416);

(statearr_52498[(16)] = inst_52417);

return statearr_52498;
})();
var statearr_52499_53785 = state_52473__$1;
(statearr_52499_53785[(2)] = null);

(statearr_52499_53785[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (3))){
var inst_52471 = (state_52473[(2)]);
var state_52473__$1 = state_52473;
return cljs.core.async.impl.ioc_helpers.return_chan(state_52473__$1,inst_52471);
} else {
if((state_val_52474 === (12))){
var inst_52448 = (state_52473[(2)]);
var state_52473__$1 = state_52473;
var statearr_52500_53786 = state_52473__$1;
(statearr_52500_53786[(2)] = inst_52448);

(statearr_52500_53786[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (2))){
var state_52473__$1 = state_52473;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52473__$1,(4),ch);
} else {
if((state_val_52474 === (23))){
var state_52473__$1 = state_52473;
var statearr_52501_53789 = state_52473__$1;
(statearr_52501_53789[(2)] = null);

(statearr_52501_53789[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (19))){
var inst_52454 = (state_52473[(11)]);
var inst_52403 = (state_52473[(8)]);
var inst_52456 = cljs.core.async.muxch_STAR_(inst_52454);
var state_52473__$1 = state_52473;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52473__$1,(22),inst_52456,inst_52403);
} else {
if((state_val_52474 === (11))){
var inst_52414 = (state_52473[(13)]);
var inst_52428 = (state_52473[(10)]);
var inst_52428__$1 = cljs.core.seq(inst_52414);
var state_52473__$1 = (function (){var statearr_52502 = state_52473;
(statearr_52502[(10)] = inst_52428__$1);

return statearr_52502;
})();
if(inst_52428__$1){
var statearr_52503_53792 = state_52473__$1;
(statearr_52503_53792[(1)] = (13));

} else {
var statearr_52504_53793 = state_52473__$1;
(statearr_52504_53793[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (9))){
var inst_52450 = (state_52473[(2)]);
var state_52473__$1 = state_52473;
var statearr_52505_53794 = state_52473__$1;
(statearr_52505_53794[(2)] = inst_52450);

(statearr_52505_53794[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (5))){
var inst_52411 = cljs.core.deref(mults);
var inst_52412 = cljs.core.vals(inst_52411);
var inst_52413 = cljs.core.seq(inst_52412);
var inst_52414 = inst_52413;
var inst_52415 = null;
var inst_52416 = (0);
var inst_52417 = (0);
var state_52473__$1 = (function (){var statearr_52506 = state_52473;
(statearr_52506[(13)] = inst_52414);

(statearr_52506[(14)] = inst_52415);

(statearr_52506[(15)] = inst_52416);

(statearr_52506[(16)] = inst_52417);

return statearr_52506;
})();
var statearr_52507_53796 = state_52473__$1;
(statearr_52507_53796[(2)] = null);

(statearr_52507_53796[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (14))){
var state_52473__$1 = state_52473;
var statearr_52511_53797 = state_52473__$1;
(statearr_52511_53797[(2)] = null);

(statearr_52511_53797[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (16))){
var inst_52428 = (state_52473[(10)]);
var inst_52432 = cljs.core.chunk_first(inst_52428);
var inst_52433 = cljs.core.chunk_rest(inst_52428);
var inst_52434 = cljs.core.count(inst_52432);
var inst_52414 = inst_52433;
var inst_52415 = inst_52432;
var inst_52416 = inst_52434;
var inst_52417 = (0);
var state_52473__$1 = (function (){var statearr_52512 = state_52473;
(statearr_52512[(13)] = inst_52414);

(statearr_52512[(14)] = inst_52415);

(statearr_52512[(15)] = inst_52416);

(statearr_52512[(16)] = inst_52417);

return statearr_52512;
})();
var statearr_52513_53798 = state_52473__$1;
(statearr_52513_53798[(2)] = null);

(statearr_52513_53798[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (10))){
var inst_52415 = (state_52473[(14)]);
var inst_52417 = (state_52473[(16)]);
var inst_52414 = (state_52473[(13)]);
var inst_52416 = (state_52473[(15)]);
var inst_52422 = cljs.core._nth(inst_52415,inst_52417);
var inst_52423 = cljs.core.async.muxch_STAR_(inst_52422);
var inst_52424 = cljs.core.async.close_BANG_(inst_52423);
var inst_52425 = (inst_52417 + (1));
var tmp52508 = inst_52414;
var tmp52509 = inst_52416;
var tmp52510 = inst_52415;
var inst_52414__$1 = tmp52508;
var inst_52415__$1 = tmp52510;
var inst_52416__$1 = tmp52509;
var inst_52417__$1 = inst_52425;
var state_52473__$1 = (function (){var statearr_52514 = state_52473;
(statearr_52514[(17)] = inst_52424);

(statearr_52514[(13)] = inst_52414__$1);

(statearr_52514[(14)] = inst_52415__$1);

(statearr_52514[(15)] = inst_52416__$1);

(statearr_52514[(16)] = inst_52417__$1);

return statearr_52514;
})();
var statearr_52515_53799 = state_52473__$1;
(statearr_52515_53799[(2)] = null);

(statearr_52515_53799[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (18))){
var inst_52443 = (state_52473[(2)]);
var state_52473__$1 = state_52473;
var statearr_52516_53800 = state_52473__$1;
(statearr_52516_53800[(2)] = inst_52443);

(statearr_52516_53800[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52474 === (8))){
var inst_52417 = (state_52473[(16)]);
var inst_52416 = (state_52473[(15)]);
var inst_52419 = (inst_52417 < inst_52416);
var inst_52420 = inst_52419;
var state_52473__$1 = state_52473;
if(cljs.core.truth_(inst_52420)){
var statearr_52517_53801 = state_52473__$1;
(statearr_52517_53801[(1)] = (10));

} else {
var statearr_52518_53802 = state_52473__$1;
(statearr_52518_53802[(1)] = (11));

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
var cljs$core$async$state_machine__51246__auto__ = null;
var cljs$core$async$state_machine__51246__auto____0 = (function (){
var statearr_52519 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_52519[(0)] = cljs$core$async$state_machine__51246__auto__);

(statearr_52519[(1)] = (1));

return statearr_52519;
});
var cljs$core$async$state_machine__51246__auto____1 = (function (state_52473){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_52473);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e52520){var ex__51249__auto__ = e52520;
var statearr_52521_53803 = state_52473;
(statearr_52521_53803[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_52473[(4)]))){
var statearr_52522_53804 = state_52473;
(statearr_52522_53804[(1)] = cljs.core.first((state_52473[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53805 = state_52473;
state_52473 = G__53805;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$state_machine__51246__auto__ = function(state_52473){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51246__auto____1.call(this,state_52473);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51246__auto____0;
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51246__auto____1;
return cljs$core$async$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_52532 = f__51282__auto__();
(statearr_52532[(6)] = c__51281__auto___53762);

return statearr_52532;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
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
var G__52534 = arguments.length;
switch (G__52534) {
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
var G__52540 = arguments.length;
switch (G__52540) {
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
var G__52544 = arguments.length;
switch (G__52544) {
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
var c__51281__auto___53819 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_52617){
var state_val_52618 = (state_52617[(1)]);
if((state_val_52618 === (7))){
var state_52617__$1 = state_52617;
var statearr_52625_53820 = state_52617__$1;
(statearr_52625_53820[(2)] = null);

(statearr_52625_53820[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52618 === (1))){
var state_52617__$1 = state_52617;
var statearr_52626_53821 = state_52617__$1;
(statearr_52626_53821[(2)] = null);

(statearr_52626_53821[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52618 === (4))){
var inst_52556 = (state_52617[(7)]);
var inst_52552 = (state_52617[(8)]);
var inst_52559 = (inst_52556 < inst_52552);
var state_52617__$1 = state_52617;
if(cljs.core.truth_(inst_52559)){
var statearr_52629_53823 = state_52617__$1;
(statearr_52629_53823[(1)] = (6));

} else {
var statearr_52630_53824 = state_52617__$1;
(statearr_52630_53824[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52618 === (15))){
var inst_52592 = (state_52617[(9)]);
var inst_52597 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_52592);
var state_52617__$1 = state_52617;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52617__$1,(17),out,inst_52597);
} else {
if((state_val_52618 === (13))){
var inst_52592 = (state_52617[(9)]);
var inst_52592__$1 = (state_52617[(2)]);
var inst_52593 = cljs.core.some(cljs.core.nil_QMARK_,inst_52592__$1);
var state_52617__$1 = (function (){var statearr_52633 = state_52617;
(statearr_52633[(9)] = inst_52592__$1);

return statearr_52633;
})();
if(cljs.core.truth_(inst_52593)){
var statearr_52634_53833 = state_52617__$1;
(statearr_52634_53833[(1)] = (14));

} else {
var statearr_52635_53834 = state_52617__$1;
(statearr_52635_53834[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52618 === (6))){
var state_52617__$1 = state_52617;
var statearr_52637_53835 = state_52617__$1;
(statearr_52637_53835[(2)] = null);

(statearr_52637_53835[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52618 === (17))){
var inst_52599 = (state_52617[(2)]);
var state_52617__$1 = (function (){var statearr_52642 = state_52617;
(statearr_52642[(10)] = inst_52599);

return statearr_52642;
})();
var statearr_52643_53836 = state_52617__$1;
(statearr_52643_53836[(2)] = null);

(statearr_52643_53836[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52618 === (3))){
var inst_52604 = (state_52617[(2)]);
var state_52617__$1 = state_52617;
return cljs.core.async.impl.ioc_helpers.return_chan(state_52617__$1,inst_52604);
} else {
if((state_val_52618 === (12))){
var _ = (function (){var statearr_52646 = state_52617;
(statearr_52646[(4)] = cljs.core.rest((state_52617[(4)])));

return statearr_52646;
})();
var state_52617__$1 = state_52617;
var ex52641 = (state_52617__$1[(2)]);
var statearr_52647_53837 = state_52617__$1;
(statearr_52647_53837[(5)] = ex52641);


if((ex52641 instanceof Object)){
var statearr_52650_53839 = state_52617__$1;
(statearr_52650_53839[(1)] = (11));

(statearr_52650_53839[(5)] = null);

} else {
throw ex52641;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52618 === (2))){
var inst_52551 = cljs.core.reset_BANG_(dctr,cnt);
var inst_52552 = cnt;
var inst_52556 = (0);
var state_52617__$1 = (function (){var statearr_52653 = state_52617;
(statearr_52653[(11)] = inst_52551);

(statearr_52653[(8)] = inst_52552);

(statearr_52653[(7)] = inst_52556);

return statearr_52653;
})();
var statearr_52654_53840 = state_52617__$1;
(statearr_52654_53840[(2)] = null);

(statearr_52654_53840[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52618 === (11))){
var inst_52567 = (state_52617[(2)]);
var inst_52568 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_52617__$1 = (function (){var statearr_52655 = state_52617;
(statearr_52655[(12)] = inst_52567);

return statearr_52655;
})();
var statearr_52656_53841 = state_52617__$1;
(statearr_52656_53841[(2)] = inst_52568);

(statearr_52656_53841[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52618 === (9))){
var inst_52556 = (state_52617[(7)]);
var _ = (function (){var statearr_52657 = state_52617;
(statearr_52657[(4)] = cljs.core.cons((12),(state_52617[(4)])));

return statearr_52657;
})();
var inst_52576 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_52556) : chs__$1.call(null,inst_52556));
var inst_52577 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_52556) : done.call(null,inst_52556));
var inst_52578 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_52576,inst_52577);
var ___$1 = (function (){var statearr_52658 = state_52617;
(statearr_52658[(4)] = cljs.core.rest((state_52617[(4)])));

return statearr_52658;
})();
var state_52617__$1 = state_52617;
var statearr_52659_53842 = state_52617__$1;
(statearr_52659_53842[(2)] = inst_52578);

(statearr_52659_53842[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52618 === (5))){
var inst_52588 = (state_52617[(2)]);
var state_52617__$1 = (function (){var statearr_52660 = state_52617;
(statearr_52660[(13)] = inst_52588);

return statearr_52660;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52617__$1,(13),dchan);
} else {
if((state_val_52618 === (14))){
var inst_52595 = cljs.core.async.close_BANG_(out);
var state_52617__$1 = state_52617;
var statearr_52662_53843 = state_52617__$1;
(statearr_52662_53843[(2)] = inst_52595);

(statearr_52662_53843[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52618 === (16))){
var inst_52602 = (state_52617[(2)]);
var state_52617__$1 = state_52617;
var statearr_52665_53845 = state_52617__$1;
(statearr_52665_53845[(2)] = inst_52602);

(statearr_52665_53845[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52618 === (10))){
var inst_52556 = (state_52617[(7)]);
var inst_52581 = (state_52617[(2)]);
var inst_52582 = (inst_52556 + (1));
var inst_52556__$1 = inst_52582;
var state_52617__$1 = (function (){var statearr_52667 = state_52617;
(statearr_52667[(14)] = inst_52581);

(statearr_52667[(7)] = inst_52556__$1);

return statearr_52667;
})();
var statearr_52668_53854 = state_52617__$1;
(statearr_52668_53854[(2)] = null);

(statearr_52668_53854[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52618 === (8))){
var inst_52586 = (state_52617[(2)]);
var state_52617__$1 = state_52617;
var statearr_52669_53855 = state_52617__$1;
(statearr_52669_53855[(2)] = inst_52586);

(statearr_52669_53855[(1)] = (5));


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
var cljs$core$async$state_machine__51246__auto__ = null;
var cljs$core$async$state_machine__51246__auto____0 = (function (){
var statearr_52670 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_52670[(0)] = cljs$core$async$state_machine__51246__auto__);

(statearr_52670[(1)] = (1));

return statearr_52670;
});
var cljs$core$async$state_machine__51246__auto____1 = (function (state_52617){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_52617);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e52671){var ex__51249__auto__ = e52671;
var statearr_52672_53856 = state_52617;
(statearr_52672_53856[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_52617[(4)]))){
var statearr_52673_53857 = state_52617;
(statearr_52673_53857[(1)] = cljs.core.first((state_52617[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53858 = state_52617;
state_52617 = G__53858;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$state_machine__51246__auto__ = function(state_52617){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51246__auto____1.call(this,state_52617);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51246__auto____0;
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51246__auto____1;
return cljs$core$async$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_52675 = f__51282__auto__();
(statearr_52675[(6)] = c__51281__auto___53819);

return statearr_52675;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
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
var G__52682 = arguments.length;
switch (G__52682) {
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
var c__51281__auto___53862 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_52721){
var state_val_52722 = (state_52721[(1)]);
if((state_val_52722 === (7))){
var inst_52698 = (state_52721[(7)]);
var inst_52699 = (state_52721[(8)]);
var inst_52698__$1 = (state_52721[(2)]);
var inst_52699__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_52698__$1,(0),null);
var inst_52700 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_52698__$1,(1),null);
var inst_52701 = (inst_52699__$1 == null);
var state_52721__$1 = (function (){var statearr_52723 = state_52721;
(statearr_52723[(7)] = inst_52698__$1);

(statearr_52723[(8)] = inst_52699__$1);

(statearr_52723[(9)] = inst_52700);

return statearr_52723;
})();
if(cljs.core.truth_(inst_52701)){
var statearr_52724_53864 = state_52721__$1;
(statearr_52724_53864[(1)] = (8));

} else {
var statearr_52725_53865 = state_52721__$1;
(statearr_52725_53865[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52722 === (1))){
var inst_52686 = cljs.core.vec(chs);
var inst_52687 = inst_52686;
var state_52721__$1 = (function (){var statearr_52729 = state_52721;
(statearr_52729[(10)] = inst_52687);

return statearr_52729;
})();
var statearr_52730_53866 = state_52721__$1;
(statearr_52730_53866[(2)] = null);

(statearr_52730_53866[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52722 === (4))){
var inst_52687 = (state_52721[(10)]);
var state_52721__$1 = state_52721;
return cljs.core.async.ioc_alts_BANG_(state_52721__$1,(7),inst_52687);
} else {
if((state_val_52722 === (6))){
var inst_52717 = (state_52721[(2)]);
var state_52721__$1 = state_52721;
var statearr_52731_53868 = state_52721__$1;
(statearr_52731_53868[(2)] = inst_52717);

(statearr_52731_53868[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52722 === (3))){
var inst_52719 = (state_52721[(2)]);
var state_52721__$1 = state_52721;
return cljs.core.async.impl.ioc_helpers.return_chan(state_52721__$1,inst_52719);
} else {
if((state_val_52722 === (2))){
var inst_52687 = (state_52721[(10)]);
var inst_52691 = cljs.core.count(inst_52687);
var inst_52692 = (inst_52691 > (0));
var state_52721__$1 = state_52721;
if(cljs.core.truth_(inst_52692)){
var statearr_52733_53869 = state_52721__$1;
(statearr_52733_53869[(1)] = (4));

} else {
var statearr_52735_53870 = state_52721__$1;
(statearr_52735_53870[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52722 === (11))){
var inst_52687 = (state_52721[(10)]);
var inst_52708 = (state_52721[(2)]);
var tmp52732 = inst_52687;
var inst_52687__$1 = tmp52732;
var state_52721__$1 = (function (){var statearr_52737 = state_52721;
(statearr_52737[(11)] = inst_52708);

(statearr_52737[(10)] = inst_52687__$1);

return statearr_52737;
})();
var statearr_52738_53871 = state_52721__$1;
(statearr_52738_53871[(2)] = null);

(statearr_52738_53871[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52722 === (9))){
var inst_52699 = (state_52721[(8)]);
var state_52721__$1 = state_52721;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52721__$1,(11),out,inst_52699);
} else {
if((state_val_52722 === (5))){
var inst_52715 = cljs.core.async.close_BANG_(out);
var state_52721__$1 = state_52721;
var statearr_52740_53872 = state_52721__$1;
(statearr_52740_53872[(2)] = inst_52715);

(statearr_52740_53872[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52722 === (10))){
var inst_52711 = (state_52721[(2)]);
var state_52721__$1 = state_52721;
var statearr_52741_53874 = state_52721__$1;
(statearr_52741_53874[(2)] = inst_52711);

(statearr_52741_53874[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52722 === (8))){
var inst_52687 = (state_52721[(10)]);
var inst_52698 = (state_52721[(7)]);
var inst_52699 = (state_52721[(8)]);
var inst_52700 = (state_52721[(9)]);
var inst_52703 = (function (){var cs = inst_52687;
var vec__52694 = inst_52698;
var v = inst_52699;
var c = inst_52700;
return (function (p1__52678_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__52678_SHARP_);
});
})();
var inst_52704 = cljs.core.filterv(inst_52703,inst_52687);
var inst_52687__$1 = inst_52704;
var state_52721__$1 = (function (){var statearr_52743 = state_52721;
(statearr_52743[(10)] = inst_52687__$1);

return statearr_52743;
})();
var statearr_52744_53878 = state_52721__$1;
(statearr_52744_53878[(2)] = null);

(statearr_52744_53878[(1)] = (2));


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
var cljs$core$async$state_machine__51246__auto__ = null;
var cljs$core$async$state_machine__51246__auto____0 = (function (){
var statearr_52745 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_52745[(0)] = cljs$core$async$state_machine__51246__auto__);

(statearr_52745[(1)] = (1));

return statearr_52745;
});
var cljs$core$async$state_machine__51246__auto____1 = (function (state_52721){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_52721);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e52746){var ex__51249__auto__ = e52746;
var statearr_52747_53880 = state_52721;
(statearr_52747_53880[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_52721[(4)]))){
var statearr_52751_53881 = state_52721;
(statearr_52751_53881[(1)] = cljs.core.first((state_52721[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53882 = state_52721;
state_52721 = G__53882;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$state_machine__51246__auto__ = function(state_52721){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51246__auto____1.call(this,state_52721);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51246__auto____0;
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51246__auto____1;
return cljs$core$async$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_52758 = f__51282__auto__();
(statearr_52758[(6)] = c__51281__auto___53862);

return statearr_52758;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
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
var G__52769 = arguments.length;
switch (G__52769) {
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
var c__51281__auto___53884 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_52812){
var state_val_52813 = (state_52812[(1)]);
if((state_val_52813 === (7))){
var inst_52789 = (state_52812[(7)]);
var inst_52789__$1 = (state_52812[(2)]);
var inst_52791 = (inst_52789__$1 == null);
var inst_52792 = cljs.core.not(inst_52791);
var state_52812__$1 = (function (){var statearr_52817 = state_52812;
(statearr_52817[(7)] = inst_52789__$1);

return statearr_52817;
})();
if(inst_52792){
var statearr_52818_53890 = state_52812__$1;
(statearr_52818_53890[(1)] = (8));

} else {
var statearr_52819_53891 = state_52812__$1;
(statearr_52819_53891[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52813 === (1))){
var inst_52780 = (0);
var state_52812__$1 = (function (){var statearr_52820 = state_52812;
(statearr_52820[(8)] = inst_52780);

return statearr_52820;
})();
var statearr_52821_53892 = state_52812__$1;
(statearr_52821_53892[(2)] = null);

(statearr_52821_53892[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52813 === (4))){
var state_52812__$1 = state_52812;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52812__$1,(7),ch);
} else {
if((state_val_52813 === (6))){
var inst_52803 = (state_52812[(2)]);
var state_52812__$1 = state_52812;
var statearr_52822_53893 = state_52812__$1;
(statearr_52822_53893[(2)] = inst_52803);

(statearr_52822_53893[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52813 === (3))){
var inst_52805 = (state_52812[(2)]);
var inst_52806 = cljs.core.async.close_BANG_(out);
var state_52812__$1 = (function (){var statearr_52823 = state_52812;
(statearr_52823[(9)] = inst_52805);

return statearr_52823;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_52812__$1,inst_52806);
} else {
if((state_val_52813 === (2))){
var inst_52780 = (state_52812[(8)]);
var inst_52783 = (inst_52780 < n);
var state_52812__$1 = state_52812;
if(cljs.core.truth_(inst_52783)){
var statearr_52824_53895 = state_52812__$1;
(statearr_52824_53895[(1)] = (4));

} else {
var statearr_52826_53896 = state_52812__$1;
(statearr_52826_53896[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52813 === (11))){
var inst_52780 = (state_52812[(8)]);
var inst_52795 = (state_52812[(2)]);
var inst_52796 = (inst_52780 + (1));
var inst_52780__$1 = inst_52796;
var state_52812__$1 = (function (){var statearr_52830 = state_52812;
(statearr_52830[(10)] = inst_52795);

(statearr_52830[(8)] = inst_52780__$1);

return statearr_52830;
})();
var statearr_52833_53897 = state_52812__$1;
(statearr_52833_53897[(2)] = null);

(statearr_52833_53897[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52813 === (9))){
var state_52812__$1 = state_52812;
var statearr_52834_53898 = state_52812__$1;
(statearr_52834_53898[(2)] = null);

(statearr_52834_53898[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52813 === (5))){
var state_52812__$1 = state_52812;
var statearr_52835_53899 = state_52812__$1;
(statearr_52835_53899[(2)] = null);

(statearr_52835_53899[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52813 === (10))){
var inst_52800 = (state_52812[(2)]);
var state_52812__$1 = state_52812;
var statearr_52836_53900 = state_52812__$1;
(statearr_52836_53900[(2)] = inst_52800);

(statearr_52836_53900[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52813 === (8))){
var inst_52789 = (state_52812[(7)]);
var state_52812__$1 = state_52812;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52812__$1,(11),out,inst_52789);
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
var cljs$core$async$state_machine__51246__auto__ = null;
var cljs$core$async$state_machine__51246__auto____0 = (function (){
var statearr_52841 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_52841[(0)] = cljs$core$async$state_machine__51246__auto__);

(statearr_52841[(1)] = (1));

return statearr_52841;
});
var cljs$core$async$state_machine__51246__auto____1 = (function (state_52812){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_52812);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e52842){var ex__51249__auto__ = e52842;
var statearr_52843_53906 = state_52812;
(statearr_52843_53906[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_52812[(4)]))){
var statearr_52844_53907 = state_52812;
(statearr_52844_53907[(1)] = cljs.core.first((state_52812[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53908 = state_52812;
state_52812 = G__53908;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$state_machine__51246__auto__ = function(state_52812){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51246__auto____1.call(this,state_52812);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51246__auto____0;
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51246__auto____1;
return cljs$core$async$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_52848 = f__51282__auto__();
(statearr_52848[(6)] = c__51281__auto___53884);

return statearr_52848;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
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
cljs.core.async.t_cljs$core$async52861 = (function (f,ch,meta52854,_,fn1,meta52862){
this.f = f;
this.ch = ch;
this.meta52854 = meta52854;
this._ = _;
this.fn1 = fn1;
this.meta52862 = meta52862;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async52861.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_52863,meta52862__$1){
var self__ = this;
var _52863__$1 = this;
return (new cljs.core.async.t_cljs$core$async52861(self__.f,self__.ch,self__.meta52854,self__._,self__.fn1,meta52862__$1));
}));

(cljs.core.async.t_cljs$core$async52861.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_52863){
var self__ = this;
var _52863__$1 = this;
return self__.meta52862;
}));

(cljs.core.async.t_cljs$core$async52861.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52861.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async52861.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async52861.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__52851_SHARP_){
var G__52869 = (((p1__52851_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__52851_SHARP_) : self__.f.call(null,p1__52851_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__52869) : f1.call(null,G__52869));
});
}));

(cljs.core.async.t_cljs$core$async52861.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta52854","meta52854",822377241,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async52853","cljs.core.async/t_cljs$core$async52853",840571485,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta52862","meta52862",801851455,null)], null);
}));

(cljs.core.async.t_cljs$core$async52861.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async52861.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async52861");

(cljs.core.async.t_cljs$core$async52861.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async52861");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async52861.
 */
cljs.core.async.__GT_t_cljs$core$async52861 = (function cljs$core$async$__GT_t_cljs$core$async52861(f,ch,meta52854,_,fn1,meta52862){
return (new cljs.core.async.t_cljs$core$async52861(f,ch,meta52854,_,fn1,meta52862));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async52853 = (function (f,ch,meta52854){
this.f = f;
this.ch = ch;
this.meta52854 = meta52854;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async52853.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_52855,meta52854__$1){
var self__ = this;
var _52855__$1 = this;
return (new cljs.core.async.t_cljs$core$async52853(self__.f,self__.ch,meta52854__$1));
}));

(cljs.core.async.t_cljs$core$async52853.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_52855){
var self__ = this;
var _52855__$1 = this;
return self__.meta52854;
}));

(cljs.core.async.t_cljs$core$async52853.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52853.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async52853.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async52853.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52853.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async52861(self__.f,self__.ch,self__.meta52854,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5160__auto__ = ret;
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5160__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__52871 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__52871) : self__.f.call(null,G__52871));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async52853.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52853.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async52853.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta52854","meta52854",822377241,null)], null);
}));

(cljs.core.async.t_cljs$core$async52853.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async52853.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async52853");

(cljs.core.async.t_cljs$core$async52853.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async52853");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async52853.
 */
cljs.core.async.__GT_t_cljs$core$async52853 = (function cljs$core$async$__GT_t_cljs$core$async52853(f,ch,meta52854){
return (new cljs.core.async.t_cljs$core$async52853(f,ch,meta52854));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async52853(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async52874 = (function (f,ch,meta52875){
this.f = f;
this.ch = ch;
this.meta52875 = meta52875;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async52874.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_52876,meta52875__$1){
var self__ = this;
var _52876__$1 = this;
return (new cljs.core.async.t_cljs$core$async52874(self__.f,self__.ch,meta52875__$1));
}));

(cljs.core.async.t_cljs$core$async52874.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_52876){
var self__ = this;
var _52876__$1 = this;
return self__.meta52875;
}));

(cljs.core.async.t_cljs$core$async52874.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52874.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async52874.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52874.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async52874.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52874.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async52874.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta52875","meta52875",-1157504614,null)], null);
}));

(cljs.core.async.t_cljs$core$async52874.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async52874.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async52874");

(cljs.core.async.t_cljs$core$async52874.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async52874");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async52874.
 */
cljs.core.async.__GT_t_cljs$core$async52874 = (function cljs$core$async$__GT_t_cljs$core$async52874(f,ch,meta52875){
return (new cljs.core.async.t_cljs$core$async52874(f,ch,meta52875));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async52874(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async52887 = (function (p,ch,meta52888){
this.p = p;
this.ch = ch;
this.meta52888 = meta52888;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async52887.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_52889,meta52888__$1){
var self__ = this;
var _52889__$1 = this;
return (new cljs.core.async.t_cljs$core$async52887(self__.p,self__.ch,meta52888__$1));
}));

(cljs.core.async.t_cljs$core$async52887.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_52889){
var self__ = this;
var _52889__$1 = this;
return self__.meta52888;
}));

(cljs.core.async.t_cljs$core$async52887.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52887.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async52887.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async52887.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52887.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async52887.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52887.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async52887.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta52888","meta52888",-494445231,null)], null);
}));

(cljs.core.async.t_cljs$core$async52887.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async52887.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async52887");

(cljs.core.async.t_cljs$core$async52887.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async52887");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async52887.
 */
cljs.core.async.__GT_t_cljs$core$async52887 = (function cljs$core$async$__GT_t_cljs$core$async52887(p,ch,meta52888){
return (new cljs.core.async.t_cljs$core$async52887(p,ch,meta52888));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async52887(p,ch,cljs.core.PersistentArrayMap.EMPTY));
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
var G__52897 = arguments.length;
switch (G__52897) {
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
var c__51281__auto___53921 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_52925){
var state_val_52926 = (state_52925[(1)]);
if((state_val_52926 === (7))){
var inst_52921 = (state_52925[(2)]);
var state_52925__$1 = state_52925;
var statearr_52927_53922 = state_52925__$1;
(statearr_52927_53922[(2)] = inst_52921);

(statearr_52927_53922[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52926 === (1))){
var state_52925__$1 = state_52925;
var statearr_52928_53923 = state_52925__$1;
(statearr_52928_53923[(2)] = null);

(statearr_52928_53923[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52926 === (4))){
var inst_52907 = (state_52925[(7)]);
var inst_52907__$1 = (state_52925[(2)]);
var inst_52908 = (inst_52907__$1 == null);
var state_52925__$1 = (function (){var statearr_52929 = state_52925;
(statearr_52929[(7)] = inst_52907__$1);

return statearr_52929;
})();
if(cljs.core.truth_(inst_52908)){
var statearr_52930_53924 = state_52925__$1;
(statearr_52930_53924[(1)] = (5));

} else {
var statearr_52931_53925 = state_52925__$1;
(statearr_52931_53925[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52926 === (6))){
var inst_52907 = (state_52925[(7)]);
var inst_52912 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_52907) : p.call(null,inst_52907));
var state_52925__$1 = state_52925;
if(cljs.core.truth_(inst_52912)){
var statearr_52933_53927 = state_52925__$1;
(statearr_52933_53927[(1)] = (8));

} else {
var statearr_52935_53928 = state_52925__$1;
(statearr_52935_53928[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52926 === (3))){
var inst_52923 = (state_52925[(2)]);
var state_52925__$1 = state_52925;
return cljs.core.async.impl.ioc_helpers.return_chan(state_52925__$1,inst_52923);
} else {
if((state_val_52926 === (2))){
var state_52925__$1 = state_52925;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52925__$1,(4),ch);
} else {
if((state_val_52926 === (11))){
var inst_52915 = (state_52925[(2)]);
var state_52925__$1 = state_52925;
var statearr_52936_53929 = state_52925__$1;
(statearr_52936_53929[(2)] = inst_52915);

(statearr_52936_53929[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52926 === (9))){
var state_52925__$1 = state_52925;
var statearr_52937_53930 = state_52925__$1;
(statearr_52937_53930[(2)] = null);

(statearr_52937_53930[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52926 === (5))){
var inst_52910 = cljs.core.async.close_BANG_(out);
var state_52925__$1 = state_52925;
var statearr_52938_53931 = state_52925__$1;
(statearr_52938_53931[(2)] = inst_52910);

(statearr_52938_53931[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52926 === (10))){
var inst_52918 = (state_52925[(2)]);
var state_52925__$1 = (function (){var statearr_52939 = state_52925;
(statearr_52939[(8)] = inst_52918);

return statearr_52939;
})();
var statearr_52940_53934 = state_52925__$1;
(statearr_52940_53934[(2)] = null);

(statearr_52940_53934[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52926 === (8))){
var inst_52907 = (state_52925[(7)]);
var state_52925__$1 = state_52925;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52925__$1,(11),out,inst_52907);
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
var cljs$core$async$state_machine__51246__auto__ = null;
var cljs$core$async$state_machine__51246__auto____0 = (function (){
var statearr_52941 = [null,null,null,null,null,null,null,null,null];
(statearr_52941[(0)] = cljs$core$async$state_machine__51246__auto__);

(statearr_52941[(1)] = (1));

return statearr_52941;
});
var cljs$core$async$state_machine__51246__auto____1 = (function (state_52925){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_52925);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e52942){var ex__51249__auto__ = e52942;
var statearr_52943_53937 = state_52925;
(statearr_52943_53937[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_52925[(4)]))){
var statearr_52944_53939 = state_52925;
(statearr_52944_53939[(1)] = cljs.core.first((state_52925[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53940 = state_52925;
state_52925 = G__53940;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$state_machine__51246__auto__ = function(state_52925){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51246__auto____1.call(this,state_52925);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51246__auto____0;
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51246__auto____1;
return cljs$core$async$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_52947 = f__51282__auto__();
(statearr_52947[(6)] = c__51281__auto___53921);

return statearr_52947;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__52951 = arguments.length;
switch (G__52951) {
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
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_53015){
var state_val_53016 = (state_53015[(1)]);
if((state_val_53016 === (7))){
var inst_53011 = (state_53015[(2)]);
var state_53015__$1 = state_53015;
var statearr_53017_53943 = state_53015__$1;
(statearr_53017_53943[(2)] = inst_53011);

(statearr_53017_53943[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (20))){
var inst_52981 = (state_53015[(7)]);
var inst_52992 = (state_53015[(2)]);
var inst_52993 = cljs.core.next(inst_52981);
var inst_52967 = inst_52993;
var inst_52968 = null;
var inst_52969 = (0);
var inst_52970 = (0);
var state_53015__$1 = (function (){var statearr_53018 = state_53015;
(statearr_53018[(8)] = inst_52992);

(statearr_53018[(9)] = inst_52967);

(statearr_53018[(10)] = inst_52968);

(statearr_53018[(11)] = inst_52969);

(statearr_53018[(12)] = inst_52970);

return statearr_53018;
})();
var statearr_53019_53948 = state_53015__$1;
(statearr_53019_53948[(2)] = null);

(statearr_53019_53948[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (1))){
var state_53015__$1 = state_53015;
var statearr_53020_53949 = state_53015__$1;
(statearr_53020_53949[(2)] = null);

(statearr_53020_53949[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (4))){
var inst_52956 = (state_53015[(13)]);
var inst_52956__$1 = (state_53015[(2)]);
var inst_52957 = (inst_52956__$1 == null);
var state_53015__$1 = (function (){var statearr_53021 = state_53015;
(statearr_53021[(13)] = inst_52956__$1);

return statearr_53021;
})();
if(cljs.core.truth_(inst_52957)){
var statearr_53022_53952 = state_53015__$1;
(statearr_53022_53952[(1)] = (5));

} else {
var statearr_53023_53953 = state_53015__$1;
(statearr_53023_53953[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (15))){
var state_53015__$1 = state_53015;
var statearr_53027_53955 = state_53015__$1;
(statearr_53027_53955[(2)] = null);

(statearr_53027_53955[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (21))){
var state_53015__$1 = state_53015;
var statearr_53028_53958 = state_53015__$1;
(statearr_53028_53958[(2)] = null);

(statearr_53028_53958[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (13))){
var inst_52970 = (state_53015[(12)]);
var inst_52967 = (state_53015[(9)]);
var inst_52968 = (state_53015[(10)]);
var inst_52969 = (state_53015[(11)]);
var inst_52977 = (state_53015[(2)]);
var inst_52978 = (inst_52970 + (1));
var tmp53024 = inst_52969;
var tmp53025 = inst_52968;
var tmp53026 = inst_52967;
var inst_52967__$1 = tmp53026;
var inst_52968__$1 = tmp53025;
var inst_52969__$1 = tmp53024;
var inst_52970__$1 = inst_52978;
var state_53015__$1 = (function (){var statearr_53029 = state_53015;
(statearr_53029[(14)] = inst_52977);

(statearr_53029[(9)] = inst_52967__$1);

(statearr_53029[(10)] = inst_52968__$1);

(statearr_53029[(11)] = inst_52969__$1);

(statearr_53029[(12)] = inst_52970__$1);

return statearr_53029;
})();
var statearr_53030_53959 = state_53015__$1;
(statearr_53030_53959[(2)] = null);

(statearr_53030_53959[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (22))){
var state_53015__$1 = state_53015;
var statearr_53031_53962 = state_53015__$1;
(statearr_53031_53962[(2)] = null);

(statearr_53031_53962[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (6))){
var inst_52956 = (state_53015[(13)]);
var inst_52965 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_52956) : f.call(null,inst_52956));
var inst_52966 = cljs.core.seq(inst_52965);
var inst_52967 = inst_52966;
var inst_52968 = null;
var inst_52969 = (0);
var inst_52970 = (0);
var state_53015__$1 = (function (){var statearr_53032 = state_53015;
(statearr_53032[(9)] = inst_52967);

(statearr_53032[(10)] = inst_52968);

(statearr_53032[(11)] = inst_52969);

(statearr_53032[(12)] = inst_52970);

return statearr_53032;
})();
var statearr_53033_53965 = state_53015__$1;
(statearr_53033_53965[(2)] = null);

(statearr_53033_53965[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (17))){
var inst_52981 = (state_53015[(7)]);
var inst_52985 = cljs.core.chunk_first(inst_52981);
var inst_52986 = cljs.core.chunk_rest(inst_52981);
var inst_52987 = cljs.core.count(inst_52985);
var inst_52967 = inst_52986;
var inst_52968 = inst_52985;
var inst_52969 = inst_52987;
var inst_52970 = (0);
var state_53015__$1 = (function (){var statearr_53034 = state_53015;
(statearr_53034[(9)] = inst_52967);

(statearr_53034[(10)] = inst_52968);

(statearr_53034[(11)] = inst_52969);

(statearr_53034[(12)] = inst_52970);

return statearr_53034;
})();
var statearr_53035_53966 = state_53015__$1;
(statearr_53035_53966[(2)] = null);

(statearr_53035_53966[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (3))){
var inst_53013 = (state_53015[(2)]);
var state_53015__$1 = state_53015;
return cljs.core.async.impl.ioc_helpers.return_chan(state_53015__$1,inst_53013);
} else {
if((state_val_53016 === (12))){
var inst_53001 = (state_53015[(2)]);
var state_53015__$1 = state_53015;
var statearr_53036_53968 = state_53015__$1;
(statearr_53036_53968[(2)] = inst_53001);

(statearr_53036_53968[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (2))){
var state_53015__$1 = state_53015;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_53015__$1,(4),in$);
} else {
if((state_val_53016 === (23))){
var inst_53009 = (state_53015[(2)]);
var state_53015__$1 = state_53015;
var statearr_53037_53970 = state_53015__$1;
(statearr_53037_53970[(2)] = inst_53009);

(statearr_53037_53970[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (19))){
var inst_52996 = (state_53015[(2)]);
var state_53015__$1 = state_53015;
var statearr_53038_53974 = state_53015__$1;
(statearr_53038_53974[(2)] = inst_52996);

(statearr_53038_53974[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (11))){
var inst_52967 = (state_53015[(9)]);
var inst_52981 = (state_53015[(7)]);
var inst_52981__$1 = cljs.core.seq(inst_52967);
var state_53015__$1 = (function (){var statearr_53039 = state_53015;
(statearr_53039[(7)] = inst_52981__$1);

return statearr_53039;
})();
if(inst_52981__$1){
var statearr_53040_53978 = state_53015__$1;
(statearr_53040_53978[(1)] = (14));

} else {
var statearr_53041_53979 = state_53015__$1;
(statearr_53041_53979[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (9))){
var inst_53003 = (state_53015[(2)]);
var inst_53004 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_53015__$1 = (function (){var statearr_53042 = state_53015;
(statearr_53042[(15)] = inst_53003);

return statearr_53042;
})();
if(cljs.core.truth_(inst_53004)){
var statearr_53043_53982 = state_53015__$1;
(statearr_53043_53982[(1)] = (21));

} else {
var statearr_53044_53983 = state_53015__$1;
(statearr_53044_53983[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (5))){
var inst_52959 = cljs.core.async.close_BANG_(out);
var state_53015__$1 = state_53015;
var statearr_53045_53986 = state_53015__$1;
(statearr_53045_53986[(2)] = inst_52959);

(statearr_53045_53986[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (14))){
var inst_52981 = (state_53015[(7)]);
var inst_52983 = cljs.core.chunked_seq_QMARK_(inst_52981);
var state_53015__$1 = state_53015;
if(inst_52983){
var statearr_53046_53989 = state_53015__$1;
(statearr_53046_53989[(1)] = (17));

} else {
var statearr_53047_53991 = state_53015__$1;
(statearr_53047_53991[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (16))){
var inst_52999 = (state_53015[(2)]);
var state_53015__$1 = state_53015;
var statearr_53048_53992 = state_53015__$1;
(statearr_53048_53992[(2)] = inst_52999);

(statearr_53048_53992[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53016 === (10))){
var inst_52968 = (state_53015[(10)]);
var inst_52970 = (state_53015[(12)]);
var inst_52975 = cljs.core._nth(inst_52968,inst_52970);
var state_53015__$1 = state_53015;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_53015__$1,(13),out,inst_52975);
} else {
if((state_val_53016 === (18))){
var inst_52981 = (state_53015[(7)]);
var inst_52990 = cljs.core.first(inst_52981);
var state_53015__$1 = state_53015;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_53015__$1,(20),out,inst_52990);
} else {
if((state_val_53016 === (8))){
var inst_52970 = (state_53015[(12)]);
var inst_52969 = (state_53015[(11)]);
var inst_52972 = (inst_52970 < inst_52969);
var inst_52973 = inst_52972;
var state_53015__$1 = state_53015;
if(cljs.core.truth_(inst_52973)){
var statearr_53049_53993 = state_53015__$1;
(statearr_53049_53993[(1)] = (10));

} else {
var statearr_53050_53994 = state_53015__$1;
(statearr_53050_53994[(1)] = (11));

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
var cljs$core$async$mapcat_STAR__$_state_machine__51246__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__51246__auto____0 = (function (){
var statearr_53051 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_53051[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__51246__auto__);

(statearr_53051[(1)] = (1));

return statearr_53051;
});
var cljs$core$async$mapcat_STAR__$_state_machine__51246__auto____1 = (function (state_53015){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_53015);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e53052){var ex__51249__auto__ = e53052;
var statearr_53053_53997 = state_53015;
(statearr_53053_53997[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_53015[(4)]))){
var statearr_53054_54000 = state_53015;
(statearr_53054_54000[(1)] = cljs.core.first((state_53015[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__54001 = state_53015;
state_53015 = G__54001;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__51246__auto__ = function(state_53015){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__51246__auto____1.call(this,state_53015);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__51246__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__51246__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_53055 = f__51282__auto__();
(statearr_53055[(6)] = c__51281__auto__);

return statearr_53055;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__53057 = arguments.length;
switch (G__53057) {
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
var G__53059 = arguments.length;
switch (G__53059) {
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
var G__53061 = arguments.length;
switch (G__53061) {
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
var c__51281__auto___54017 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_53085){
var state_val_53086 = (state_53085[(1)]);
if((state_val_53086 === (7))){
var inst_53080 = (state_53085[(2)]);
var state_53085__$1 = state_53085;
var statearr_53087_54018 = state_53085__$1;
(statearr_53087_54018[(2)] = inst_53080);

(statearr_53087_54018[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53086 === (1))){
var inst_53062 = null;
var state_53085__$1 = (function (){var statearr_53088 = state_53085;
(statearr_53088[(7)] = inst_53062);

return statearr_53088;
})();
var statearr_53089_54020 = state_53085__$1;
(statearr_53089_54020[(2)] = null);

(statearr_53089_54020[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53086 === (4))){
var inst_53065 = (state_53085[(8)]);
var inst_53065__$1 = (state_53085[(2)]);
var inst_53066 = (inst_53065__$1 == null);
var inst_53067 = cljs.core.not(inst_53066);
var state_53085__$1 = (function (){var statearr_53091 = state_53085;
(statearr_53091[(8)] = inst_53065__$1);

return statearr_53091;
})();
if(inst_53067){
var statearr_53092_54022 = state_53085__$1;
(statearr_53092_54022[(1)] = (5));

} else {
var statearr_53093_54023 = state_53085__$1;
(statearr_53093_54023[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53086 === (6))){
var state_53085__$1 = state_53085;
var statearr_53096_54026 = state_53085__$1;
(statearr_53096_54026[(2)] = null);

(statearr_53096_54026[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53086 === (3))){
var inst_53082 = (state_53085[(2)]);
var inst_53083 = cljs.core.async.close_BANG_(out);
var state_53085__$1 = (function (){var statearr_53098 = state_53085;
(statearr_53098[(9)] = inst_53082);

return statearr_53098;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_53085__$1,inst_53083);
} else {
if((state_val_53086 === (2))){
var state_53085__$1 = state_53085;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_53085__$1,(4),ch);
} else {
if((state_val_53086 === (11))){
var inst_53065 = (state_53085[(8)]);
var inst_53074 = (state_53085[(2)]);
var inst_53062 = inst_53065;
var state_53085__$1 = (function (){var statearr_53099 = state_53085;
(statearr_53099[(10)] = inst_53074);

(statearr_53099[(7)] = inst_53062);

return statearr_53099;
})();
var statearr_53100_54027 = state_53085__$1;
(statearr_53100_54027[(2)] = null);

(statearr_53100_54027[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53086 === (9))){
var inst_53065 = (state_53085[(8)]);
var state_53085__$1 = state_53085;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_53085__$1,(11),out,inst_53065);
} else {
if((state_val_53086 === (5))){
var inst_53065 = (state_53085[(8)]);
var inst_53062 = (state_53085[(7)]);
var inst_53069 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_53065,inst_53062);
var state_53085__$1 = state_53085;
if(inst_53069){
var statearr_53104_54030 = state_53085__$1;
(statearr_53104_54030[(1)] = (8));

} else {
var statearr_53105_54037 = state_53085__$1;
(statearr_53105_54037[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53086 === (10))){
var inst_53077 = (state_53085[(2)]);
var state_53085__$1 = state_53085;
var statearr_53106_54038 = state_53085__$1;
(statearr_53106_54038[(2)] = inst_53077);

(statearr_53106_54038[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53086 === (8))){
var inst_53062 = (state_53085[(7)]);
var tmp53101 = inst_53062;
var inst_53062__$1 = tmp53101;
var state_53085__$1 = (function (){var statearr_53107 = state_53085;
(statearr_53107[(7)] = inst_53062__$1);

return statearr_53107;
})();
var statearr_53108_54041 = state_53085__$1;
(statearr_53108_54041[(2)] = null);

(statearr_53108_54041[(1)] = (2));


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
var cljs$core$async$state_machine__51246__auto__ = null;
var cljs$core$async$state_machine__51246__auto____0 = (function (){
var statearr_53109 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_53109[(0)] = cljs$core$async$state_machine__51246__auto__);

(statearr_53109[(1)] = (1));

return statearr_53109;
});
var cljs$core$async$state_machine__51246__auto____1 = (function (state_53085){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_53085);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e53110){var ex__51249__auto__ = e53110;
var statearr_53111_54049 = state_53085;
(statearr_53111_54049[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_53085[(4)]))){
var statearr_53112_54051 = state_53085;
(statearr_53112_54051[(1)] = cljs.core.first((state_53085[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__54054 = state_53085;
state_53085 = G__54054;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$state_machine__51246__auto__ = function(state_53085){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51246__auto____1.call(this,state_53085);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51246__auto____0;
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51246__auto____1;
return cljs$core$async$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_53114 = f__51282__auto__();
(statearr_53114[(6)] = c__51281__auto___54017);

return statearr_53114;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__53117 = arguments.length;
switch (G__53117) {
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
var c__51281__auto___54067 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_53157){
var state_val_53158 = (state_53157[(1)]);
if((state_val_53158 === (7))){
var inst_53153 = (state_53157[(2)]);
var state_53157__$1 = state_53157;
var statearr_53159_54075 = state_53157__$1;
(statearr_53159_54075[(2)] = inst_53153);

(statearr_53159_54075[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53158 === (1))){
var inst_53119 = (new Array(n));
var inst_53120 = inst_53119;
var inst_53121 = (0);
var state_53157__$1 = (function (){var statearr_53160 = state_53157;
(statearr_53160[(7)] = inst_53120);

(statearr_53160[(8)] = inst_53121);

return statearr_53160;
})();
var statearr_53161_54079 = state_53157__$1;
(statearr_53161_54079[(2)] = null);

(statearr_53161_54079[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53158 === (4))){
var inst_53124 = (state_53157[(9)]);
var inst_53124__$1 = (state_53157[(2)]);
var inst_53125 = (inst_53124__$1 == null);
var inst_53126 = cljs.core.not(inst_53125);
var state_53157__$1 = (function (){var statearr_53162 = state_53157;
(statearr_53162[(9)] = inst_53124__$1);

return statearr_53162;
})();
if(inst_53126){
var statearr_53163_54082 = state_53157__$1;
(statearr_53163_54082[(1)] = (5));

} else {
var statearr_53164_54083 = state_53157__$1;
(statearr_53164_54083[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53158 === (15))){
var inst_53147 = (state_53157[(2)]);
var state_53157__$1 = state_53157;
var statearr_53165_54085 = state_53157__$1;
(statearr_53165_54085[(2)] = inst_53147);

(statearr_53165_54085[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53158 === (13))){
var state_53157__$1 = state_53157;
var statearr_53166_54090 = state_53157__$1;
(statearr_53166_54090[(2)] = null);

(statearr_53166_54090[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53158 === (6))){
var inst_53121 = (state_53157[(8)]);
var inst_53143 = (inst_53121 > (0));
var state_53157__$1 = state_53157;
if(cljs.core.truth_(inst_53143)){
var statearr_53167_54093 = state_53157__$1;
(statearr_53167_54093[(1)] = (12));

} else {
var statearr_53168_54098 = state_53157__$1;
(statearr_53168_54098[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53158 === (3))){
var inst_53155 = (state_53157[(2)]);
var state_53157__$1 = state_53157;
return cljs.core.async.impl.ioc_helpers.return_chan(state_53157__$1,inst_53155);
} else {
if((state_val_53158 === (12))){
var inst_53120 = (state_53157[(7)]);
var inst_53145 = cljs.core.vec(inst_53120);
var state_53157__$1 = state_53157;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_53157__$1,(15),out,inst_53145);
} else {
if((state_val_53158 === (2))){
var state_53157__$1 = state_53157;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_53157__$1,(4),ch);
} else {
if((state_val_53158 === (11))){
var inst_53137 = (state_53157[(2)]);
var inst_53138 = (new Array(n));
var inst_53120 = inst_53138;
var inst_53121 = (0);
var state_53157__$1 = (function (){var statearr_53170 = state_53157;
(statearr_53170[(10)] = inst_53137);

(statearr_53170[(7)] = inst_53120);

(statearr_53170[(8)] = inst_53121);

return statearr_53170;
})();
var statearr_53171_54105 = state_53157__$1;
(statearr_53171_54105[(2)] = null);

(statearr_53171_54105[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53158 === (9))){
var inst_53120 = (state_53157[(7)]);
var inst_53135 = cljs.core.vec(inst_53120);
var state_53157__$1 = state_53157;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_53157__$1,(11),out,inst_53135);
} else {
if((state_val_53158 === (5))){
var inst_53120 = (state_53157[(7)]);
var inst_53121 = (state_53157[(8)]);
var inst_53124 = (state_53157[(9)]);
var inst_53129 = (state_53157[(11)]);
var inst_53128 = (inst_53120[inst_53121] = inst_53124);
var inst_53129__$1 = (inst_53121 + (1));
var inst_53130 = (inst_53129__$1 < n);
var state_53157__$1 = (function (){var statearr_53172 = state_53157;
(statearr_53172[(12)] = inst_53128);

(statearr_53172[(11)] = inst_53129__$1);

return statearr_53172;
})();
if(cljs.core.truth_(inst_53130)){
var statearr_53173_54115 = state_53157__$1;
(statearr_53173_54115[(1)] = (8));

} else {
var statearr_53174_54116 = state_53157__$1;
(statearr_53174_54116[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53158 === (14))){
var inst_53150 = (state_53157[(2)]);
var inst_53151 = cljs.core.async.close_BANG_(out);
var state_53157__$1 = (function (){var statearr_53176 = state_53157;
(statearr_53176[(13)] = inst_53150);

return statearr_53176;
})();
var statearr_53177_54124 = state_53157__$1;
(statearr_53177_54124[(2)] = inst_53151);

(statearr_53177_54124[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53158 === (10))){
var inst_53141 = (state_53157[(2)]);
var state_53157__$1 = state_53157;
var statearr_53179_54125 = state_53157__$1;
(statearr_53179_54125[(2)] = inst_53141);

(statearr_53179_54125[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53158 === (8))){
var inst_53120 = (state_53157[(7)]);
var inst_53129 = (state_53157[(11)]);
var tmp53175 = inst_53120;
var inst_53120__$1 = tmp53175;
var inst_53121 = inst_53129;
var state_53157__$1 = (function (){var statearr_53180 = state_53157;
(statearr_53180[(7)] = inst_53120__$1);

(statearr_53180[(8)] = inst_53121);

return statearr_53180;
})();
var statearr_53181_54130 = state_53157__$1;
(statearr_53181_54130[(2)] = null);

(statearr_53181_54130[(1)] = (2));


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
var cljs$core$async$state_machine__51246__auto__ = null;
var cljs$core$async$state_machine__51246__auto____0 = (function (){
var statearr_53182 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_53182[(0)] = cljs$core$async$state_machine__51246__auto__);

(statearr_53182[(1)] = (1));

return statearr_53182;
});
var cljs$core$async$state_machine__51246__auto____1 = (function (state_53157){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_53157);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e53183){var ex__51249__auto__ = e53183;
var statearr_53184_54133 = state_53157;
(statearr_53184_54133[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_53157[(4)]))){
var statearr_53185_54134 = state_53157;
(statearr_53185_54134[(1)] = cljs.core.first((state_53157[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__54135 = state_53157;
state_53157 = G__54135;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$state_machine__51246__auto__ = function(state_53157){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51246__auto____1.call(this,state_53157);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51246__auto____0;
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51246__auto____1;
return cljs$core$async$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_53186 = f__51282__auto__();
(statearr_53186[(6)] = c__51281__auto___54067);

return statearr_53186;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__53189 = arguments.length;
switch (G__53189) {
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
var c__51281__auto___54137 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_53237){
var state_val_53238 = (state_53237[(1)]);
if((state_val_53238 === (7))){
var inst_53233 = (state_53237[(2)]);
var state_53237__$1 = state_53237;
var statearr_53239_54138 = state_53237__$1;
(statearr_53239_54138[(2)] = inst_53233);

(statearr_53239_54138[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53238 === (1))){
var inst_53190 = [];
var inst_53191 = inst_53190;
var inst_53192 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_53237__$1 = (function (){var statearr_53240 = state_53237;
(statearr_53240[(7)] = inst_53191);

(statearr_53240[(8)] = inst_53192);

return statearr_53240;
})();
var statearr_53241_54141 = state_53237__$1;
(statearr_53241_54141[(2)] = null);

(statearr_53241_54141[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53238 === (4))){
var inst_53196 = (state_53237[(9)]);
var inst_53196__$1 = (state_53237[(2)]);
var inst_53197 = (inst_53196__$1 == null);
var inst_53198 = cljs.core.not(inst_53197);
var state_53237__$1 = (function (){var statearr_53242 = state_53237;
(statearr_53242[(9)] = inst_53196__$1);

return statearr_53242;
})();
if(inst_53198){
var statearr_53243_54142 = state_53237__$1;
(statearr_53243_54142[(1)] = (5));

} else {
var statearr_53244_54143 = state_53237__$1;
(statearr_53244_54143[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53238 === (15))){
var inst_53191 = (state_53237[(7)]);
var inst_53225 = cljs.core.vec(inst_53191);
var state_53237__$1 = state_53237;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_53237__$1,(18),out,inst_53225);
} else {
if((state_val_53238 === (13))){
var inst_53220 = (state_53237[(2)]);
var state_53237__$1 = state_53237;
var statearr_53245_54146 = state_53237__$1;
(statearr_53245_54146[(2)] = inst_53220);

(statearr_53245_54146[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53238 === (6))){
var inst_53191 = (state_53237[(7)]);
var inst_53222 = inst_53191.length;
var inst_53223 = (inst_53222 > (0));
var state_53237__$1 = state_53237;
if(cljs.core.truth_(inst_53223)){
var statearr_53246_54147 = state_53237__$1;
(statearr_53246_54147[(1)] = (15));

} else {
var statearr_53247_54148 = state_53237__$1;
(statearr_53247_54148[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53238 === (17))){
var inst_53230 = (state_53237[(2)]);
var inst_53231 = cljs.core.async.close_BANG_(out);
var state_53237__$1 = (function (){var statearr_53248 = state_53237;
(statearr_53248[(10)] = inst_53230);

return statearr_53248;
})();
var statearr_53249_54149 = state_53237__$1;
(statearr_53249_54149[(2)] = inst_53231);

(statearr_53249_54149[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53238 === (3))){
var inst_53235 = (state_53237[(2)]);
var state_53237__$1 = state_53237;
return cljs.core.async.impl.ioc_helpers.return_chan(state_53237__$1,inst_53235);
} else {
if((state_val_53238 === (12))){
var inst_53191 = (state_53237[(7)]);
var inst_53212 = cljs.core.vec(inst_53191);
var state_53237__$1 = state_53237;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_53237__$1,(14),out,inst_53212);
} else {
if((state_val_53238 === (2))){
var state_53237__$1 = state_53237;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_53237__$1,(4),ch);
} else {
if((state_val_53238 === (11))){
var inst_53191 = (state_53237[(7)]);
var inst_53196 = (state_53237[(9)]);
var inst_53200 = (state_53237[(11)]);
var inst_53208 = inst_53191.push(inst_53196);
var tmp53250 = inst_53191;
var inst_53191__$1 = tmp53250;
var inst_53192 = inst_53200;
var state_53237__$1 = (function (){var statearr_53253 = state_53237;
(statearr_53253[(12)] = inst_53208);

(statearr_53253[(7)] = inst_53191__$1);

(statearr_53253[(8)] = inst_53192);

return statearr_53253;
})();
var statearr_53255_54150 = state_53237__$1;
(statearr_53255_54150[(2)] = null);

(statearr_53255_54150[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53238 === (9))){
var inst_53192 = (state_53237[(8)]);
var inst_53204 = cljs.core.keyword_identical_QMARK_(inst_53192,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_53237__$1 = state_53237;
var statearr_53256_54152 = state_53237__$1;
(statearr_53256_54152[(2)] = inst_53204);

(statearr_53256_54152[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53238 === (5))){
var inst_53196 = (state_53237[(9)]);
var inst_53200 = (state_53237[(11)]);
var inst_53192 = (state_53237[(8)]);
var inst_53201 = (state_53237[(13)]);
var inst_53200__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_53196) : f.call(null,inst_53196));
var inst_53201__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_53200__$1,inst_53192);
var state_53237__$1 = (function (){var statearr_53258 = state_53237;
(statearr_53258[(11)] = inst_53200__$1);

(statearr_53258[(13)] = inst_53201__$1);

return statearr_53258;
})();
if(inst_53201__$1){
var statearr_53260_54154 = state_53237__$1;
(statearr_53260_54154[(1)] = (8));

} else {
var statearr_53261_54155 = state_53237__$1;
(statearr_53261_54155[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53238 === (14))){
var inst_53196 = (state_53237[(9)]);
var inst_53200 = (state_53237[(11)]);
var inst_53214 = (state_53237[(2)]);
var inst_53216 = [];
var inst_53217 = inst_53216.push(inst_53196);
var inst_53191 = inst_53216;
var inst_53192 = inst_53200;
var state_53237__$1 = (function (){var statearr_53262 = state_53237;
(statearr_53262[(14)] = inst_53214);

(statearr_53262[(15)] = inst_53217);

(statearr_53262[(7)] = inst_53191);

(statearr_53262[(8)] = inst_53192);

return statearr_53262;
})();
var statearr_53263_54158 = state_53237__$1;
(statearr_53263_54158[(2)] = null);

(statearr_53263_54158[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53238 === (16))){
var state_53237__$1 = state_53237;
var statearr_53264_54162 = state_53237__$1;
(statearr_53264_54162[(2)] = null);

(statearr_53264_54162[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53238 === (10))){
var inst_53206 = (state_53237[(2)]);
var state_53237__$1 = state_53237;
if(cljs.core.truth_(inst_53206)){
var statearr_53265_54165 = state_53237__$1;
(statearr_53265_54165[(1)] = (11));

} else {
var statearr_53266_54166 = state_53237__$1;
(statearr_53266_54166[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53238 === (18))){
var inst_53227 = (state_53237[(2)]);
var state_53237__$1 = state_53237;
var statearr_53267_54167 = state_53237__$1;
(statearr_53267_54167[(2)] = inst_53227);

(statearr_53267_54167[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53238 === (8))){
var inst_53201 = (state_53237[(13)]);
var state_53237__$1 = state_53237;
var statearr_53269_54168 = state_53237__$1;
(statearr_53269_54168[(2)] = inst_53201);

(statearr_53269_54168[(1)] = (10));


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
var cljs$core$async$state_machine__51246__auto__ = null;
var cljs$core$async$state_machine__51246__auto____0 = (function (){
var statearr_53271 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_53271[(0)] = cljs$core$async$state_machine__51246__auto__);

(statearr_53271[(1)] = (1));

return statearr_53271;
});
var cljs$core$async$state_machine__51246__auto____1 = (function (state_53237){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_53237);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e53274){var ex__51249__auto__ = e53274;
var statearr_53276_54171 = state_53237;
(statearr_53276_54171[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_53237[(4)]))){
var statearr_53277_54172 = state_53237;
(statearr_53277_54172[(1)] = cljs.core.first((state_53237[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__54173 = state_53237;
state_53237 = G__54173;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
cljs$core$async$state_machine__51246__auto__ = function(state_53237){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51246__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51246__auto____1.call(this,state_53237);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51246__auto____0;
cljs$core$async$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51246__auto____1;
return cljs$core$async$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_53279 = f__51282__auto__();
(statearr_53279[(6)] = c__51281__auto___54137);

return statearr_53279;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
