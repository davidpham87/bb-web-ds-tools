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
cljs.core.async.t_cljs$core$async51391 = (function (f,blockable,meta51392){
this.f = f;
this.blockable = blockable;
this.meta51392 = meta51392;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async51391.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_51393,meta51392__$1){
var self__ = this;
var _51393__$1 = this;
return (new cljs.core.async.t_cljs$core$async51391(self__.f,self__.blockable,meta51392__$1));
}));

(cljs.core.async.t_cljs$core$async51391.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_51393){
var self__ = this;
var _51393__$1 = this;
return self__.meta51392;
}));

(cljs.core.async.t_cljs$core$async51391.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async51391.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async51391.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async51391.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async51391.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta51392","meta51392",-1813676762,null)], null);
}));

(cljs.core.async.t_cljs$core$async51391.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async51391.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async51391");

(cljs.core.async.t_cljs$core$async51391.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async51391");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async51391.
 */
cljs.core.async.__GT_t_cljs$core$async51391 = (function cljs$core$async$__GT_t_cljs$core$async51391(f,blockable,meta51392){
return (new cljs.core.async.t_cljs$core$async51391(f,blockable,meta51392));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__51390 = arguments.length;
switch (G__51390) {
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
return (new cljs.core.async.t_cljs$core$async51391(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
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
var G__51404 = arguments.length;
switch (G__51404) {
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
var G__51413 = arguments.length;
switch (G__51413) {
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
var G__51421 = arguments.length;
switch (G__51421) {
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
var val_53547 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_53547) : fn1.call(null,val_53547));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_53547) : fn1.call(null,val_53547));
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
var G__51427 = arguments.length;
switch (G__51427) {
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
var n__5762__auto___53552 = n;
var x_53553 = (0);
while(true){
if((x_53553 < n__5762__auto___53552)){
(a[x_53553] = x_53553);

var G__53554 = (x_53553 + (1));
x_53553 = G__53554;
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
cljs.core.async.t_cljs$core$async51429 = (function (flag,meta51430){
this.flag = flag;
this.meta51430 = meta51430;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async51429.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_51431,meta51430__$1){
var self__ = this;
var _51431__$1 = this;
return (new cljs.core.async.t_cljs$core$async51429(self__.flag,meta51430__$1));
}));

(cljs.core.async.t_cljs$core$async51429.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_51431){
var self__ = this;
var _51431__$1 = this;
return self__.meta51430;
}));

(cljs.core.async.t_cljs$core$async51429.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async51429.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async51429.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async51429.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async51429.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta51430","meta51430",-1622232570,null)], null);
}));

(cljs.core.async.t_cljs$core$async51429.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async51429.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async51429");

(cljs.core.async.t_cljs$core$async51429.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async51429");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async51429.
 */
cljs.core.async.__GT_t_cljs$core$async51429 = (function cljs$core$async$__GT_t_cljs$core$async51429(flag,meta51430){
return (new cljs.core.async.t_cljs$core$async51429(flag,meta51430));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async51429(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async51439 = (function (flag,cb,meta51440){
this.flag = flag;
this.cb = cb;
this.meta51440 = meta51440;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async51439.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_51441,meta51440__$1){
var self__ = this;
var _51441__$1 = this;
return (new cljs.core.async.t_cljs$core$async51439(self__.flag,self__.cb,meta51440__$1));
}));

(cljs.core.async.t_cljs$core$async51439.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_51441){
var self__ = this;
var _51441__$1 = this;
return self__.meta51440;
}));

(cljs.core.async.t_cljs$core$async51439.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async51439.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async51439.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async51439.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async51439.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta51440","meta51440",-1183998424,null)], null);
}));

(cljs.core.async.t_cljs$core$async51439.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async51439.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async51439");

(cljs.core.async.t_cljs$core$async51439.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async51439");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async51439.
 */
cljs.core.async.__GT_t_cljs$core$async51439 = (function cljs$core$async$__GT_t_cljs$core$async51439(flag,cb,meta51440){
return (new cljs.core.async.t_cljs$core$async51439(flag,cb,meta51440));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async51439(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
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
var port_53562 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,i);
if(cljs.core.vector_QMARK_(port_53562)){
if((!(((port_53562.cljs$core$IFn$_invoke$arity$1 ? port_53562.cljs$core$IFn$_invoke$arity$1((1)) : port_53562.call(null,(1))) == null)))){
} else {
throw (new Error((""+"Assert failed: "+"can't put nil on channel"+"\n"+"(some? (port 1))")));
}
} else {
}

var G__53563 = (i + (1));
i = G__53563;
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
return (function (p1__51442_SHARP_){
var G__51449 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__51442_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__51449) : fret.call(null,G__51449));
});})(i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__51443_SHARP_){
var G__51451 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__51443_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__51451) : fret.call(null,G__51451));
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
var G__53567 = (i + (1));
i = G__53567;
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
var len__5897__auto___53568 = arguments.length;
var i__5898__auto___53569 = (0);
while(true){
if((i__5898__auto___53569 < len__5897__auto___53568)){
args__5903__auto__.push((arguments[i__5898__auto___53569]));

var G__53570 = (i__5898__auto___53569 + (1));
i__5898__auto___53569 = G__53570;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__51460){
var map__51461 = p__51460;
var map__51461__$1 = cljs.core.__destructure_map(map__51461);
var opts = map__51461__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq51454){
var G__51455 = cljs.core.first(seq51454);
var seq51454__$1 = cljs.core.next(seq51454);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__51455,seq51454__$1);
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
var G__51464 = arguments.length;
switch (G__51464) {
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
var c__51332__auto___53573 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_51518){
var state_val_51519 = (state_51518[(1)]);
if((state_val_51519 === (7))){
var inst_51513 = (state_51518[(2)]);
var state_51518__$1 = state_51518;
var statearr_51526_53582 = state_51518__$1;
(statearr_51526_53582[(2)] = inst_51513);

(statearr_51526_53582[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51519 === (1))){
var state_51518__$1 = state_51518;
var statearr_51529_53583 = state_51518__$1;
(statearr_51529_53583[(2)] = null);

(statearr_51529_53583[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51519 === (4))){
var inst_51488 = (state_51518[(7)]);
var inst_51488__$1 = (state_51518[(2)]);
var inst_51490 = (inst_51488__$1 == null);
var state_51518__$1 = (function (){var statearr_51531 = state_51518;
(statearr_51531[(7)] = inst_51488__$1);

return statearr_51531;
})();
if(cljs.core.truth_(inst_51490)){
var statearr_51533_53584 = state_51518__$1;
(statearr_51533_53584[(1)] = (5));

} else {
var statearr_51534_53585 = state_51518__$1;
(statearr_51534_53585[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51519 === (13))){
var state_51518__$1 = state_51518;
var statearr_51536_53586 = state_51518__$1;
(statearr_51536_53586[(2)] = null);

(statearr_51536_53586[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51519 === (6))){
var inst_51488 = (state_51518[(7)]);
var state_51518__$1 = state_51518;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51518__$1,(11),to,inst_51488);
} else {
if((state_val_51519 === (3))){
var inst_51515 = (state_51518[(2)]);
var state_51518__$1 = state_51518;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51518__$1,inst_51515);
} else {
if((state_val_51519 === (12))){
var state_51518__$1 = state_51518;
var statearr_51540_53588 = state_51518__$1;
(statearr_51540_53588[(2)] = null);

(statearr_51540_53588[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51519 === (2))){
var state_51518__$1 = state_51518;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51518__$1,(4),from);
} else {
if((state_val_51519 === (11))){
var inst_51503 = (state_51518[(2)]);
var state_51518__$1 = state_51518;
if(cljs.core.truth_(inst_51503)){
var statearr_51543_53589 = state_51518__$1;
(statearr_51543_53589[(1)] = (12));

} else {
var statearr_51544_53590 = state_51518__$1;
(statearr_51544_53590[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51519 === (9))){
var state_51518__$1 = state_51518;
var statearr_51547_53591 = state_51518__$1;
(statearr_51547_53591[(2)] = null);

(statearr_51547_53591[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51519 === (5))){
var state_51518__$1 = state_51518;
if(cljs.core.truth_(close_QMARK_)){
var statearr_51548_53592 = state_51518__$1;
(statearr_51548_53592[(1)] = (8));

} else {
var statearr_51549_53593 = state_51518__$1;
(statearr_51549_53593[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51519 === (14))){
var inst_51511 = (state_51518[(2)]);
var state_51518__$1 = state_51518;
var statearr_51550_53594 = state_51518__$1;
(statearr_51550_53594[(2)] = inst_51511);

(statearr_51550_53594[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51519 === (10))){
var inst_51500 = (state_51518[(2)]);
var state_51518__$1 = state_51518;
var statearr_51552_53595 = state_51518__$1;
(statearr_51552_53595[(2)] = inst_51500);

(statearr_51552_53595[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51519 === (8))){
var inst_51495 = cljs.core.async.close_BANG_(to);
var state_51518__$1 = state_51518;
var statearr_51555_53596 = state_51518__$1;
(statearr_51555_53596[(2)] = inst_51495);

(statearr_51555_53596[(1)] = (10));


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
var cljs$core$async$state_machine__51260__auto__ = null;
var cljs$core$async$state_machine__51260__auto____0 = (function (){
var statearr_51558 = [null,null,null,null,null,null,null,null];
(statearr_51558[(0)] = cljs$core$async$state_machine__51260__auto__);

(statearr_51558[(1)] = (1));

return statearr_51558;
});
var cljs$core$async$state_machine__51260__auto____1 = (function (state_51518){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_51518);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e51559){var ex__51263__auto__ = e51559;
var statearr_51560_53602 = state_51518;
(statearr_51560_53602[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_51518[(4)]))){
var statearr_51563_53607 = state_51518;
(statearr_51563_53607[(1)] = cljs.core.first((state_51518[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53608 = state_51518;
state_51518 = G__53608;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$state_machine__51260__auto__ = function(state_51518){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51260__auto____1.call(this,state_51518);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51260__auto____0;
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51260__auto____1;
return cljs$core$async$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_51564 = f__51333__auto__();
(statearr_51564[(6)] = c__51332__auto___53573);

return statearr_51564;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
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
var process__$1 = (function (p__51565){
var vec__51566 = p__51565;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51566,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51566,(1),null);
var job = vec__51566;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__51332__auto___53610 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_51573){
var state_val_51574 = (state_51573[(1)]);
if((state_val_51574 === (1))){
var state_51573__$1 = state_51573;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51573__$1,(2),res,v);
} else {
if((state_val_51574 === (2))){
var inst_51570 = (state_51573[(2)]);
var inst_51571 = cljs.core.async.close_BANG_(res);
var state_51573__$1 = (function (){var statearr_51577 = state_51573;
(statearr_51577[(7)] = inst_51570);

return statearr_51577;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_51573__$1,inst_51571);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____0 = (function (){
var statearr_51581 = [null,null,null,null,null,null,null,null];
(statearr_51581[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__);

(statearr_51581[(1)] = (1));

return statearr_51581;
});
var cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____1 = (function (state_51573){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_51573);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e51582){var ex__51263__auto__ = e51582;
var statearr_51583_53611 = state_51573;
(statearr_51583_53611[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_51573[(4)]))){
var statearr_51584_53612 = state_51573;
(statearr_51584_53612[(1)] = cljs.core.first((state_51573[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53613 = state_51573;
state_51573 = G__53613;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__ = function(state_51573){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____1.call(this,state_51573);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_51585 = f__51333__auto__();
(statearr_51585[(6)] = c__51332__auto___53610);

return statearr_51585;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__51586){
var vec__51587 = p__51586;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51587,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51587,(1),null);
var job = vec__51587;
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
var n__5762__auto___53619 = n;
var __53620 = (0);
while(true){
if((__53620 < n__5762__auto___53619)){
var G__51590_53625 = type;
var G__51590_53626__$1 = (((G__51590_53625 instanceof cljs.core.Keyword))?G__51590_53625.fqn:null);
switch (G__51590_53626__$1) {
case "compute":
var c__51332__auto___53628 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__53620,c__51332__auto___53628,G__51590_53625,G__51590_53626__$1,n__5762__auto___53619,jobs,results,process__$1,async){
return (function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = ((function (__53620,c__51332__auto___53628,G__51590_53625,G__51590_53626__$1,n__5762__auto___53619,jobs,results,process__$1,async){
return (function (state_51604){
var state_val_51605 = (state_51604[(1)]);
if((state_val_51605 === (1))){
var state_51604__$1 = state_51604;
var statearr_51606_53629 = state_51604__$1;
(statearr_51606_53629[(2)] = null);

(statearr_51606_53629[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51605 === (2))){
var state_51604__$1 = state_51604;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51604__$1,(4),jobs);
} else {
if((state_val_51605 === (3))){
var inst_51602 = (state_51604[(2)]);
var state_51604__$1 = state_51604;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51604__$1,inst_51602);
} else {
if((state_val_51605 === (4))){
var inst_51594 = (state_51604[(2)]);
var inst_51595 = process__$1(inst_51594);
var state_51604__$1 = state_51604;
if(cljs.core.truth_(inst_51595)){
var statearr_51607_53630 = state_51604__$1;
(statearr_51607_53630[(1)] = (5));

} else {
var statearr_51608_53631 = state_51604__$1;
(statearr_51608_53631[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51605 === (5))){
var state_51604__$1 = state_51604;
var statearr_51609_53632 = state_51604__$1;
(statearr_51609_53632[(2)] = null);

(statearr_51609_53632[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51605 === (6))){
var state_51604__$1 = state_51604;
var statearr_51610_53633 = state_51604__$1;
(statearr_51610_53633[(2)] = null);

(statearr_51610_53633[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51605 === (7))){
var inst_51600 = (state_51604[(2)]);
var state_51604__$1 = state_51604;
var statearr_51611_53635 = state_51604__$1;
(statearr_51611_53635[(2)] = inst_51600);

(statearr_51611_53635[(1)] = (3));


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
});})(__53620,c__51332__auto___53628,G__51590_53625,G__51590_53626__$1,n__5762__auto___53619,jobs,results,process__$1,async))
;
return ((function (__53620,switch__51259__auto__,c__51332__auto___53628,G__51590_53625,G__51590_53626__$1,n__5762__auto___53619,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____0 = (function (){
var statearr_51612 = [null,null,null,null,null,null,null];
(statearr_51612[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__);

(statearr_51612[(1)] = (1));

return statearr_51612;
});
var cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____1 = (function (state_51604){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_51604);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e51613){var ex__51263__auto__ = e51613;
var statearr_51614_53637 = state_51604;
(statearr_51614_53637[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_51604[(4)]))){
var statearr_51615_53639 = state_51604;
(statearr_51615_53639[(1)] = cljs.core.first((state_51604[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53640 = state_51604;
state_51604 = G__53640;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__ = function(state_51604){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____1.call(this,state_51604);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__;
})()
;})(__53620,switch__51259__auto__,c__51332__auto___53628,G__51590_53625,G__51590_53626__$1,n__5762__auto___53619,jobs,results,process__$1,async))
})();
var state__51334__auto__ = (function (){var statearr_51616 = f__51333__auto__();
(statearr_51616[(6)] = c__51332__auto___53628);

return statearr_51616;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
});})(__53620,c__51332__auto___53628,G__51590_53625,G__51590_53626__$1,n__5762__auto___53619,jobs,results,process__$1,async))
);


break;
case "async":
var c__51332__auto___53641 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__53620,c__51332__auto___53641,G__51590_53625,G__51590_53626__$1,n__5762__auto___53619,jobs,results,process__$1,async){
return (function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = ((function (__53620,c__51332__auto___53641,G__51590_53625,G__51590_53626__$1,n__5762__auto___53619,jobs,results,process__$1,async){
return (function (state_51629){
var state_val_51630 = (state_51629[(1)]);
if((state_val_51630 === (1))){
var state_51629__$1 = state_51629;
var statearr_51632_53642 = state_51629__$1;
(statearr_51632_53642[(2)] = null);

(statearr_51632_53642[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51630 === (2))){
var state_51629__$1 = state_51629;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51629__$1,(4),jobs);
} else {
if((state_val_51630 === (3))){
var inst_51627 = (state_51629[(2)]);
var state_51629__$1 = state_51629;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51629__$1,inst_51627);
} else {
if((state_val_51630 === (4))){
var inst_51619 = (state_51629[(2)]);
var inst_51620 = async(inst_51619);
var state_51629__$1 = state_51629;
if(cljs.core.truth_(inst_51620)){
var statearr_51633_53644 = state_51629__$1;
(statearr_51633_53644[(1)] = (5));

} else {
var statearr_51634_53645 = state_51629__$1;
(statearr_51634_53645[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51630 === (5))){
var state_51629__$1 = state_51629;
var statearr_51635_53646 = state_51629__$1;
(statearr_51635_53646[(2)] = null);

(statearr_51635_53646[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51630 === (6))){
var state_51629__$1 = state_51629;
var statearr_51636_53647 = state_51629__$1;
(statearr_51636_53647[(2)] = null);

(statearr_51636_53647[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51630 === (7))){
var inst_51625 = (state_51629[(2)]);
var state_51629__$1 = state_51629;
var statearr_51637_53648 = state_51629__$1;
(statearr_51637_53648[(2)] = inst_51625);

(statearr_51637_53648[(1)] = (3));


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
});})(__53620,c__51332__auto___53641,G__51590_53625,G__51590_53626__$1,n__5762__auto___53619,jobs,results,process__$1,async))
;
return ((function (__53620,switch__51259__auto__,c__51332__auto___53641,G__51590_53625,G__51590_53626__$1,n__5762__auto___53619,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____0 = (function (){
var statearr_51638 = [null,null,null,null,null,null,null];
(statearr_51638[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__);

(statearr_51638[(1)] = (1));

return statearr_51638;
});
var cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____1 = (function (state_51629){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_51629);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e51639){var ex__51263__auto__ = e51639;
var statearr_51640_53650 = state_51629;
(statearr_51640_53650[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_51629[(4)]))){
var statearr_51641_53652 = state_51629;
(statearr_51641_53652[(1)] = cljs.core.first((state_51629[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53655 = state_51629;
state_51629 = G__53655;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__ = function(state_51629){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____1.call(this,state_51629);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__;
})()
;})(__53620,switch__51259__auto__,c__51332__auto___53641,G__51590_53625,G__51590_53626__$1,n__5762__auto___53619,jobs,results,process__$1,async))
})();
var state__51334__auto__ = (function (){var statearr_51642 = f__51333__auto__();
(statearr_51642[(6)] = c__51332__auto___53641);

return statearr_51642;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
});})(__53620,c__51332__auto___53641,G__51590_53625,G__51590_53626__$1,n__5762__auto___53619,jobs,results,process__$1,async))
);


break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__51590_53626__$1))));

}

var G__53656 = (__53620 + (1));
__53620 = G__53656;
continue;
} else {
}
break;
}

var c__51332__auto___53657 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_51664){
var state_val_51665 = (state_51664[(1)]);
if((state_val_51665 === (7))){
var inst_51660 = (state_51664[(2)]);
var state_51664__$1 = state_51664;
var statearr_51666_53658 = state_51664__$1;
(statearr_51666_53658[(2)] = inst_51660);

(statearr_51666_53658[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51665 === (1))){
var state_51664__$1 = state_51664;
var statearr_51667_53660 = state_51664__$1;
(statearr_51667_53660[(2)] = null);

(statearr_51667_53660[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51665 === (4))){
var inst_51645 = (state_51664[(7)]);
var inst_51645__$1 = (state_51664[(2)]);
var inst_51646 = (inst_51645__$1 == null);
var state_51664__$1 = (function (){var statearr_51668 = state_51664;
(statearr_51668[(7)] = inst_51645__$1);

return statearr_51668;
})();
if(cljs.core.truth_(inst_51646)){
var statearr_51669_53661 = state_51664__$1;
(statearr_51669_53661[(1)] = (5));

} else {
var statearr_51670_53662 = state_51664__$1;
(statearr_51670_53662[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51665 === (6))){
var inst_51645 = (state_51664[(7)]);
var inst_51650 = (state_51664[(8)]);
var inst_51650__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_51651 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_51652 = [inst_51645,inst_51650__$1];
var inst_51653 = (new cljs.core.PersistentVector(null,2,(5),inst_51651,inst_51652,null));
var state_51664__$1 = (function (){var statearr_51671 = state_51664;
(statearr_51671[(8)] = inst_51650__$1);

return statearr_51671;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51664__$1,(8),jobs,inst_51653);
} else {
if((state_val_51665 === (3))){
var inst_51662 = (state_51664[(2)]);
var state_51664__$1 = state_51664;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51664__$1,inst_51662);
} else {
if((state_val_51665 === (2))){
var state_51664__$1 = state_51664;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51664__$1,(4),from);
} else {
if((state_val_51665 === (9))){
var inst_51657 = (state_51664[(2)]);
var state_51664__$1 = (function (){var statearr_51672 = state_51664;
(statearr_51672[(9)] = inst_51657);

return statearr_51672;
})();
var statearr_51673_53663 = state_51664__$1;
(statearr_51673_53663[(2)] = null);

(statearr_51673_53663[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51665 === (5))){
var inst_51648 = cljs.core.async.close_BANG_(jobs);
var state_51664__$1 = state_51664;
var statearr_51674_53664 = state_51664__$1;
(statearr_51674_53664[(2)] = inst_51648);

(statearr_51674_53664[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51665 === (8))){
var inst_51650 = (state_51664[(8)]);
var inst_51655 = (state_51664[(2)]);
var state_51664__$1 = (function (){var statearr_51675 = state_51664;
(statearr_51675[(10)] = inst_51655);

return statearr_51675;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51664__$1,(9),results,inst_51650);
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
var cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____0 = (function (){
var statearr_51676 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_51676[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__);

(statearr_51676[(1)] = (1));

return statearr_51676;
});
var cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____1 = (function (state_51664){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_51664);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e51677){var ex__51263__auto__ = e51677;
var statearr_51678_53670 = state_51664;
(statearr_51678_53670[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_51664[(4)]))){
var statearr_51679_53671 = state_51664;
(statearr_51679_53671[(1)] = cljs.core.first((state_51664[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53672 = state_51664;
state_51664 = G__53672;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__ = function(state_51664){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____1.call(this,state_51664);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_51680 = f__51333__auto__();
(statearr_51680[(6)] = c__51332__auto___53657);

return statearr_51680;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));


var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_51720){
var state_val_51721 = (state_51720[(1)]);
if((state_val_51721 === (7))){
var inst_51716 = (state_51720[(2)]);
var state_51720__$1 = state_51720;
var statearr_51722_53674 = state_51720__$1;
(statearr_51722_53674[(2)] = inst_51716);

(statearr_51722_53674[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51721 === (20))){
var state_51720__$1 = state_51720;
var statearr_51723_53675 = state_51720__$1;
(statearr_51723_53675[(2)] = null);

(statearr_51723_53675[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51721 === (1))){
var state_51720__$1 = state_51720;
var statearr_51724_53676 = state_51720__$1;
(statearr_51724_53676[(2)] = null);

(statearr_51724_53676[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51721 === (4))){
var inst_51683 = (state_51720[(7)]);
var inst_51683__$1 = (state_51720[(2)]);
var inst_51684 = (inst_51683__$1 == null);
var state_51720__$1 = (function (){var statearr_51725 = state_51720;
(statearr_51725[(7)] = inst_51683__$1);

return statearr_51725;
})();
if(cljs.core.truth_(inst_51684)){
var statearr_51726_53677 = state_51720__$1;
(statearr_51726_53677[(1)] = (5));

} else {
var statearr_51727_53678 = state_51720__$1;
(statearr_51727_53678[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51721 === (15))){
var inst_51696 = (state_51720[(8)]);
var state_51720__$1 = state_51720;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51720__$1,(18),to,inst_51696);
} else {
if((state_val_51721 === (21))){
var inst_51711 = (state_51720[(2)]);
var state_51720__$1 = state_51720;
var statearr_51728_53679 = state_51720__$1;
(statearr_51728_53679[(2)] = inst_51711);

(statearr_51728_53679[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51721 === (13))){
var inst_51713 = (state_51720[(2)]);
var state_51720__$1 = (function (){var statearr_51729 = state_51720;
(statearr_51729[(9)] = inst_51713);

return statearr_51729;
})();
var statearr_51730_53680 = state_51720__$1;
(statearr_51730_53680[(2)] = null);

(statearr_51730_53680[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51721 === (6))){
var inst_51683 = (state_51720[(7)]);
var state_51720__$1 = state_51720;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51720__$1,(11),inst_51683);
} else {
if((state_val_51721 === (17))){
var inst_51706 = (state_51720[(2)]);
var state_51720__$1 = state_51720;
if(cljs.core.truth_(inst_51706)){
var statearr_51731_53682 = state_51720__$1;
(statearr_51731_53682[(1)] = (19));

} else {
var statearr_51732_53683 = state_51720__$1;
(statearr_51732_53683[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51721 === (3))){
var inst_51718 = (state_51720[(2)]);
var state_51720__$1 = state_51720;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51720__$1,inst_51718);
} else {
if((state_val_51721 === (12))){
var inst_51693 = (state_51720[(10)]);
var state_51720__$1 = state_51720;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51720__$1,(14),inst_51693);
} else {
if((state_val_51721 === (2))){
var state_51720__$1 = state_51720;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51720__$1,(4),results);
} else {
if((state_val_51721 === (19))){
var state_51720__$1 = state_51720;
var statearr_51733_53688 = state_51720__$1;
(statearr_51733_53688[(2)] = null);

(statearr_51733_53688[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51721 === (11))){
var inst_51693 = (state_51720[(2)]);
var state_51720__$1 = (function (){var statearr_51734 = state_51720;
(statearr_51734[(10)] = inst_51693);

return statearr_51734;
})();
var statearr_51735_53689 = state_51720__$1;
(statearr_51735_53689[(2)] = null);

(statearr_51735_53689[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51721 === (9))){
var state_51720__$1 = state_51720;
var statearr_51736_53690 = state_51720__$1;
(statearr_51736_53690[(2)] = null);

(statearr_51736_53690[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51721 === (5))){
var state_51720__$1 = state_51720;
if(cljs.core.truth_(close_QMARK_)){
var statearr_51737_53691 = state_51720__$1;
(statearr_51737_53691[(1)] = (8));

} else {
var statearr_51738_53693 = state_51720__$1;
(statearr_51738_53693[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51721 === (14))){
var inst_51696 = (state_51720[(8)]);
var inst_51700 = (state_51720[(11)]);
var inst_51696__$1 = (state_51720[(2)]);
var inst_51699 = (inst_51696__$1 == null);
var inst_51700__$1 = cljs.core.not(inst_51699);
var state_51720__$1 = (function (){var statearr_51739 = state_51720;
(statearr_51739[(8)] = inst_51696__$1);

(statearr_51739[(11)] = inst_51700__$1);

return statearr_51739;
})();
if(inst_51700__$1){
var statearr_51740_53694 = state_51720__$1;
(statearr_51740_53694[(1)] = (15));

} else {
var statearr_51741_53695 = state_51720__$1;
(statearr_51741_53695[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51721 === (16))){
var inst_51700 = (state_51720[(11)]);
var state_51720__$1 = state_51720;
var statearr_51742_53696 = state_51720__$1;
(statearr_51742_53696[(2)] = inst_51700);

(statearr_51742_53696[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51721 === (10))){
var inst_51690 = (state_51720[(2)]);
var state_51720__$1 = state_51720;
var statearr_51743_53697 = state_51720__$1;
(statearr_51743_53697[(2)] = inst_51690);

(statearr_51743_53697[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51721 === (18))){
var inst_51703 = (state_51720[(2)]);
var state_51720__$1 = state_51720;
var statearr_51744_53698 = state_51720__$1;
(statearr_51744_53698[(2)] = inst_51703);

(statearr_51744_53698[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51721 === (8))){
var inst_51687 = cljs.core.async.close_BANG_(to);
var state_51720__$1 = state_51720;
var statearr_51745_53699 = state_51720__$1;
(statearr_51745_53699[(2)] = inst_51687);

(statearr_51745_53699[(1)] = (10));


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
var cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____0 = (function (){
var statearr_51746 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_51746[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__);

(statearr_51746[(1)] = (1));

return statearr_51746;
});
var cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____1 = (function (state_51720){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_51720);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e51747){var ex__51263__auto__ = e51747;
var statearr_51748_53701 = state_51720;
(statearr_51748_53701[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_51720[(4)]))){
var statearr_51749_53706 = state_51720;
(statearr_51749_53706[(1)] = cljs.core.first((state_51720[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53707 = state_51720;
state_51720 = G__53707;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__ = function(state_51720){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____1.call(this,state_51720);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__51260__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_51750 = f__51333__auto__();
(statearr_51750[(6)] = c__51332__auto__);

return statearr_51750;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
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
var G__51752 = arguments.length;
switch (G__51752) {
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
var G__51754 = arguments.length;
switch (G__51754) {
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
var G__51760 = arguments.length;
switch (G__51760) {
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
var c__51332__auto___53714 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_51786){
var state_val_51787 = (state_51786[(1)]);
if((state_val_51787 === (7))){
var inst_51782 = (state_51786[(2)]);
var state_51786__$1 = state_51786;
var statearr_51788_53715 = state_51786__$1;
(statearr_51788_53715[(2)] = inst_51782);

(statearr_51788_53715[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51787 === (1))){
var state_51786__$1 = state_51786;
var statearr_51789_53716 = state_51786__$1;
(statearr_51789_53716[(2)] = null);

(statearr_51789_53716[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51787 === (4))){
var inst_51763 = (state_51786[(7)]);
var inst_51763__$1 = (state_51786[(2)]);
var inst_51764 = (inst_51763__$1 == null);
var state_51786__$1 = (function (){var statearr_51790 = state_51786;
(statearr_51790[(7)] = inst_51763__$1);

return statearr_51790;
})();
if(cljs.core.truth_(inst_51764)){
var statearr_51791_53718 = state_51786__$1;
(statearr_51791_53718[(1)] = (5));

} else {
var statearr_51792_53720 = state_51786__$1;
(statearr_51792_53720[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51787 === (13))){
var state_51786__$1 = state_51786;
var statearr_51793_53721 = state_51786__$1;
(statearr_51793_53721[(2)] = null);

(statearr_51793_53721[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51787 === (6))){
var inst_51763 = (state_51786[(7)]);
var inst_51769 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_51763) : p.call(null,inst_51763));
var state_51786__$1 = state_51786;
if(cljs.core.truth_(inst_51769)){
var statearr_51794_53722 = state_51786__$1;
(statearr_51794_53722[(1)] = (9));

} else {
var statearr_51795_53723 = state_51786__$1;
(statearr_51795_53723[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51787 === (3))){
var inst_51784 = (state_51786[(2)]);
var state_51786__$1 = state_51786;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51786__$1,inst_51784);
} else {
if((state_val_51787 === (12))){
var state_51786__$1 = state_51786;
var statearr_51796_53724 = state_51786__$1;
(statearr_51796_53724[(2)] = null);

(statearr_51796_53724[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51787 === (2))){
var state_51786__$1 = state_51786;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51786__$1,(4),ch);
} else {
if((state_val_51787 === (11))){
var inst_51763 = (state_51786[(7)]);
var inst_51773 = (state_51786[(2)]);
var state_51786__$1 = state_51786;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51786__$1,(8),inst_51773,inst_51763);
} else {
if((state_val_51787 === (9))){
var state_51786__$1 = state_51786;
var statearr_51797_53726 = state_51786__$1;
(statearr_51797_53726[(2)] = tc);

(statearr_51797_53726[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51787 === (5))){
var inst_51766 = cljs.core.async.close_BANG_(tc);
var inst_51767 = cljs.core.async.close_BANG_(fc);
var state_51786__$1 = (function (){var statearr_51798 = state_51786;
(statearr_51798[(8)] = inst_51766);

return statearr_51798;
})();
var statearr_51799_53727 = state_51786__$1;
(statearr_51799_53727[(2)] = inst_51767);

(statearr_51799_53727[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51787 === (14))){
var inst_51780 = (state_51786[(2)]);
var state_51786__$1 = state_51786;
var statearr_51800_53728 = state_51786__$1;
(statearr_51800_53728[(2)] = inst_51780);

(statearr_51800_53728[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51787 === (10))){
var state_51786__$1 = state_51786;
var statearr_51801_53731 = state_51786__$1;
(statearr_51801_53731[(2)] = fc);

(statearr_51801_53731[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51787 === (8))){
var inst_51775 = (state_51786[(2)]);
var state_51786__$1 = state_51786;
if(cljs.core.truth_(inst_51775)){
var statearr_51802_53732 = state_51786__$1;
(statearr_51802_53732[(1)] = (12));

} else {
var statearr_51803_53733 = state_51786__$1;
(statearr_51803_53733[(1)] = (13));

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
var cljs$core$async$state_machine__51260__auto__ = null;
var cljs$core$async$state_machine__51260__auto____0 = (function (){
var statearr_51804 = [null,null,null,null,null,null,null,null,null];
(statearr_51804[(0)] = cljs$core$async$state_machine__51260__auto__);

(statearr_51804[(1)] = (1));

return statearr_51804;
});
var cljs$core$async$state_machine__51260__auto____1 = (function (state_51786){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_51786);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e51805){var ex__51263__auto__ = e51805;
var statearr_51806_53736 = state_51786;
(statearr_51806_53736[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_51786[(4)]))){
var statearr_51807_53738 = state_51786;
(statearr_51807_53738[(1)] = cljs.core.first((state_51786[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53739 = state_51786;
state_51786 = G__53739;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$state_machine__51260__auto__ = function(state_51786){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51260__auto____1.call(this,state_51786);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51260__auto____0;
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51260__auto____1;
return cljs$core$async$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_51808 = f__51333__auto__();
(statearr_51808[(6)] = c__51332__auto___53714);

return statearr_51808;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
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
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_51830){
var state_val_51831 = (state_51830[(1)]);
if((state_val_51831 === (7))){
var inst_51826 = (state_51830[(2)]);
var state_51830__$1 = state_51830;
var statearr_51832_53740 = state_51830__$1;
(statearr_51832_53740[(2)] = inst_51826);

(statearr_51832_53740[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51831 === (1))){
var inst_51809 = init;
var inst_51810 = inst_51809;
var state_51830__$1 = (function (){var statearr_51833 = state_51830;
(statearr_51833[(7)] = inst_51810);

return statearr_51833;
})();
var statearr_51834_53742 = state_51830__$1;
(statearr_51834_53742[(2)] = null);

(statearr_51834_53742[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51831 === (4))){
var inst_51813 = (state_51830[(8)]);
var inst_51813__$1 = (state_51830[(2)]);
var inst_51814 = (inst_51813__$1 == null);
var state_51830__$1 = (function (){var statearr_51835 = state_51830;
(statearr_51835[(8)] = inst_51813__$1);

return statearr_51835;
})();
if(cljs.core.truth_(inst_51814)){
var statearr_51836_53743 = state_51830__$1;
(statearr_51836_53743[(1)] = (5));

} else {
var statearr_51837_53744 = state_51830__$1;
(statearr_51837_53744[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51831 === (6))){
var inst_51810 = (state_51830[(7)]);
var inst_51813 = (state_51830[(8)]);
var inst_51817 = (state_51830[(9)]);
var inst_51817__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_51810,inst_51813) : f.call(null,inst_51810,inst_51813));
var inst_51818 = cljs.core.reduced_QMARK_(inst_51817__$1);
var state_51830__$1 = (function (){var statearr_51838 = state_51830;
(statearr_51838[(9)] = inst_51817__$1);

return statearr_51838;
})();
if(inst_51818){
var statearr_51839_53747 = state_51830__$1;
(statearr_51839_53747[(1)] = (8));

} else {
var statearr_51840_53750 = state_51830__$1;
(statearr_51840_53750[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51831 === (3))){
var inst_51828 = (state_51830[(2)]);
var state_51830__$1 = state_51830;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51830__$1,inst_51828);
} else {
if((state_val_51831 === (2))){
var state_51830__$1 = state_51830;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51830__$1,(4),ch);
} else {
if((state_val_51831 === (9))){
var inst_51817 = (state_51830[(9)]);
var inst_51810 = inst_51817;
var state_51830__$1 = (function (){var statearr_51841 = state_51830;
(statearr_51841[(7)] = inst_51810);

return statearr_51841;
})();
var statearr_51842_53753 = state_51830__$1;
(statearr_51842_53753[(2)] = null);

(statearr_51842_53753[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51831 === (5))){
var inst_51810 = (state_51830[(7)]);
var state_51830__$1 = state_51830;
var statearr_51843_53756 = state_51830__$1;
(statearr_51843_53756[(2)] = inst_51810);

(statearr_51843_53756[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51831 === (10))){
var inst_51824 = (state_51830[(2)]);
var state_51830__$1 = state_51830;
var statearr_51844_53758 = state_51830__$1;
(statearr_51844_53758[(2)] = inst_51824);

(statearr_51844_53758[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51831 === (8))){
var inst_51817 = (state_51830[(9)]);
var inst_51820 = cljs.core.deref(inst_51817);
var state_51830__$1 = state_51830;
var statearr_51845_53759 = state_51830__$1;
(statearr_51845_53759[(2)] = inst_51820);

(statearr_51845_53759[(1)] = (10));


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
var cljs$core$async$reduce_$_state_machine__51260__auto__ = null;
var cljs$core$async$reduce_$_state_machine__51260__auto____0 = (function (){
var statearr_51846 = [null,null,null,null,null,null,null,null,null,null];
(statearr_51846[(0)] = cljs$core$async$reduce_$_state_machine__51260__auto__);

(statearr_51846[(1)] = (1));

return statearr_51846;
});
var cljs$core$async$reduce_$_state_machine__51260__auto____1 = (function (state_51830){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_51830);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e51847){var ex__51263__auto__ = e51847;
var statearr_51848_53762 = state_51830;
(statearr_51848_53762[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_51830[(4)]))){
var statearr_51849_53763 = state_51830;
(statearr_51849_53763[(1)] = cljs.core.first((state_51830[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53766 = state_51830;
state_51830 = G__53766;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__51260__auto__ = function(state_51830){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__51260__auto____1.call(this,state_51830);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__51260__auto____0;
cljs$core$async$reduce_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__51260__auto____1;
return cljs$core$async$reduce_$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_51850 = f__51333__auto__();
(statearr_51850[(6)] = c__51332__auto__);

return statearr_51850;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_51856){
var state_val_51857 = (state_51856[(1)]);
if((state_val_51857 === (1))){
var inst_51851 = cljs.core.async.reduce(f__$1,init,ch);
var state_51856__$1 = state_51856;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51856__$1,(2),inst_51851);
} else {
if((state_val_51857 === (2))){
var inst_51853 = (state_51856[(2)]);
var inst_51854 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_51853) : f__$1.call(null,inst_51853));
var state_51856__$1 = state_51856;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51856__$1,inst_51854);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__51260__auto__ = null;
var cljs$core$async$transduce_$_state_machine__51260__auto____0 = (function (){
var statearr_51858 = [null,null,null,null,null,null,null];
(statearr_51858[(0)] = cljs$core$async$transduce_$_state_machine__51260__auto__);

(statearr_51858[(1)] = (1));

return statearr_51858;
});
var cljs$core$async$transduce_$_state_machine__51260__auto____1 = (function (state_51856){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_51856);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e51859){var ex__51263__auto__ = e51859;
var statearr_51860_53773 = state_51856;
(statearr_51860_53773[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_51856[(4)]))){
var statearr_51861_53776 = state_51856;
(statearr_51861_53776[(1)] = cljs.core.first((state_51856[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53778 = state_51856;
state_51856 = G__53778;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__51260__auto__ = function(state_51856){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__51260__auto____1.call(this,state_51856);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__51260__auto____0;
cljs$core$async$transduce_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__51260__auto____1;
return cljs$core$async$transduce_$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_51864 = f__51333__auto__();
(statearr_51864[(6)] = c__51332__auto__);

return statearr_51864;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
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
var G__51866 = arguments.length;
switch (G__51866) {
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
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_51891){
var state_val_51892 = (state_51891[(1)]);
if((state_val_51892 === (7))){
var inst_51873 = (state_51891[(2)]);
var state_51891__$1 = state_51891;
var statearr_51894_53786 = state_51891__$1;
(statearr_51894_53786[(2)] = inst_51873);

(statearr_51894_53786[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51892 === (1))){
var inst_51867 = cljs.core.seq(coll);
var inst_51868 = inst_51867;
var state_51891__$1 = (function (){var statearr_51895 = state_51891;
(statearr_51895[(7)] = inst_51868);

return statearr_51895;
})();
var statearr_51896_53787 = state_51891__$1;
(statearr_51896_53787[(2)] = null);

(statearr_51896_53787[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51892 === (4))){
var inst_51868 = (state_51891[(7)]);
var inst_51871 = cljs.core.first(inst_51868);
var state_51891__$1 = state_51891;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51891__$1,(7),ch,inst_51871);
} else {
if((state_val_51892 === (13))){
var inst_51885 = (state_51891[(2)]);
var state_51891__$1 = state_51891;
var statearr_51897_53790 = state_51891__$1;
(statearr_51897_53790[(2)] = inst_51885);

(statearr_51897_53790[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51892 === (6))){
var inst_51876 = (state_51891[(2)]);
var state_51891__$1 = state_51891;
if(cljs.core.truth_(inst_51876)){
var statearr_51898_53791 = state_51891__$1;
(statearr_51898_53791[(1)] = (8));

} else {
var statearr_51899_53792 = state_51891__$1;
(statearr_51899_53792[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51892 === (3))){
var inst_51889 = (state_51891[(2)]);
var state_51891__$1 = state_51891;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51891__$1,inst_51889);
} else {
if((state_val_51892 === (12))){
var state_51891__$1 = state_51891;
var statearr_51901_53795 = state_51891__$1;
(statearr_51901_53795[(2)] = null);

(statearr_51901_53795[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51892 === (2))){
var inst_51868 = (state_51891[(7)]);
var state_51891__$1 = state_51891;
if(cljs.core.truth_(inst_51868)){
var statearr_51902_53796 = state_51891__$1;
(statearr_51902_53796[(1)] = (4));

} else {
var statearr_51903_53797 = state_51891__$1;
(statearr_51903_53797[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51892 === (11))){
var inst_51882 = cljs.core.async.close_BANG_(ch);
var state_51891__$1 = state_51891;
var statearr_51904_53798 = state_51891__$1;
(statearr_51904_53798[(2)] = inst_51882);

(statearr_51904_53798[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51892 === (9))){
var state_51891__$1 = state_51891;
if(cljs.core.truth_(close_QMARK_)){
var statearr_51905_53799 = state_51891__$1;
(statearr_51905_53799[(1)] = (11));

} else {
var statearr_51906_53800 = state_51891__$1;
(statearr_51906_53800[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51892 === (5))){
var inst_51868 = (state_51891[(7)]);
var state_51891__$1 = state_51891;
var statearr_51907_53802 = state_51891__$1;
(statearr_51907_53802[(2)] = inst_51868);

(statearr_51907_53802[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51892 === (10))){
var inst_51887 = (state_51891[(2)]);
var state_51891__$1 = state_51891;
var statearr_51908_53803 = state_51891__$1;
(statearr_51908_53803[(2)] = inst_51887);

(statearr_51908_53803[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51892 === (8))){
var inst_51868 = (state_51891[(7)]);
var inst_51878 = cljs.core.next(inst_51868);
var inst_51868__$1 = inst_51878;
var state_51891__$1 = (function (){var statearr_51909 = state_51891;
(statearr_51909[(7)] = inst_51868__$1);

return statearr_51909;
})();
var statearr_51910_53804 = state_51891__$1;
(statearr_51910_53804[(2)] = null);

(statearr_51910_53804[(1)] = (2));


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
var cljs$core$async$state_machine__51260__auto__ = null;
var cljs$core$async$state_machine__51260__auto____0 = (function (){
var statearr_51911 = [null,null,null,null,null,null,null,null];
(statearr_51911[(0)] = cljs$core$async$state_machine__51260__auto__);

(statearr_51911[(1)] = (1));

return statearr_51911;
});
var cljs$core$async$state_machine__51260__auto____1 = (function (state_51891){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_51891);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e51912){var ex__51263__auto__ = e51912;
var statearr_51913_53816 = state_51891;
(statearr_51913_53816[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_51891[(4)]))){
var statearr_51914_53817 = state_51891;
(statearr_51914_53817[(1)] = cljs.core.first((state_51891[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__53818 = state_51891;
state_51891 = G__53818;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$state_machine__51260__auto__ = function(state_51891){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51260__auto____1.call(this,state_51891);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51260__auto____0;
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51260__auto____1;
return cljs$core$async$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_51915 = f__51333__auto__();
(statearr_51915[(6)] = c__51332__auto__);

return statearr_51915;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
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
var G__51917 = arguments.length;
switch (G__51917) {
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

var cljs$core$async$Mux$muxch_STAR_$dyn_53824 = (function (_){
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
return cljs$core$async$Mux$muxch_STAR_$dyn_53824(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_53827 = (function (m,ch,close_QMARK_){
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
return cljs$core$async$Mult$tap_STAR_$dyn_53827(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_53843 = (function (m,ch){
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
return cljs$core$async$Mult$untap_STAR_$dyn_53843(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_53849 = (function (m){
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
return cljs$core$async$Mult$untap_all_STAR_$dyn_53849(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async51923 = (function (ch,cs,meta51924){
this.ch = ch;
this.cs = cs;
this.meta51924 = meta51924;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async51923.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_51925,meta51924__$1){
var self__ = this;
var _51925__$1 = this;
return (new cljs.core.async.t_cljs$core$async51923(self__.ch,self__.cs,meta51924__$1));
}));

(cljs.core.async.t_cljs$core$async51923.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_51925){
var self__ = this;
var _51925__$1 = this;
return self__.meta51924;
}));

(cljs.core.async.t_cljs$core$async51923.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async51923.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async51923.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async51923.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async51923.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async51923.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async51923.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta51924","meta51924",975460129,null)], null);
}));

(cljs.core.async.t_cljs$core$async51923.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async51923.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async51923");

(cljs.core.async.t_cljs$core$async51923.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async51923");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async51923.
 */
cljs.core.async.__GT_t_cljs$core$async51923 = (function cljs$core$async$__GT_t_cljs$core$async51923(ch,cs,meta51924){
return (new cljs.core.async.t_cljs$core$async51923(ch,cs,meta51924));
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
var m = (new cljs.core.async.t_cljs$core$async51923(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__51332__auto___53882 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_52065){
var state_val_52066 = (state_52065[(1)]);
if((state_val_52066 === (7))){
var inst_52061 = (state_52065[(2)]);
var state_52065__$1 = state_52065;
var statearr_52069_53884 = state_52065__$1;
(statearr_52069_53884[(2)] = inst_52061);

(statearr_52069_53884[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (20))){
var inst_51964 = (state_52065[(7)]);
var inst_51976 = cljs.core.first(inst_51964);
var inst_51977 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_51976,(0),null);
var inst_51978 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_51976,(1),null);
var state_52065__$1 = (function (){var statearr_52070 = state_52065;
(statearr_52070[(8)] = inst_51977);

return statearr_52070;
})();
if(cljs.core.truth_(inst_51978)){
var statearr_52071_53889 = state_52065__$1;
(statearr_52071_53889[(1)] = (22));

} else {
var statearr_52072_53891 = state_52065__$1;
(statearr_52072_53891[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (27))){
var inst_52006 = (state_52065[(9)]);
var inst_52008 = (state_52065[(10)]);
var inst_52013 = (state_52065[(11)]);
var inst_51931 = (state_52065[(12)]);
var inst_52013__$1 = cljs.core._nth(inst_52006,inst_52008);
var inst_52014 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_52013__$1,inst_51931,done);
var state_52065__$1 = (function (){var statearr_52076 = state_52065;
(statearr_52076[(11)] = inst_52013__$1);

return statearr_52076;
})();
if(cljs.core.truth_(inst_52014)){
var statearr_52077_53899 = state_52065__$1;
(statearr_52077_53899[(1)] = (30));

} else {
var statearr_52078_53900 = state_52065__$1;
(statearr_52078_53900[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (1))){
var state_52065__$1 = state_52065;
var statearr_52079_53903 = state_52065__$1;
(statearr_52079_53903[(2)] = null);

(statearr_52079_53903[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (24))){
var inst_51964 = (state_52065[(7)]);
var inst_51983 = (state_52065[(2)]);
var inst_51984 = cljs.core.next(inst_51964);
var inst_51940 = inst_51984;
var inst_51941 = null;
var inst_51942 = (0);
var inst_51943 = (0);
var state_52065__$1 = (function (){var statearr_52082 = state_52065;
(statearr_52082[(13)] = inst_51983);

(statearr_52082[(14)] = inst_51940);

(statearr_52082[(15)] = inst_51941);

(statearr_52082[(16)] = inst_51942);

(statearr_52082[(17)] = inst_51943);

return statearr_52082;
})();
var statearr_52083_53911 = state_52065__$1;
(statearr_52083_53911[(2)] = null);

(statearr_52083_53911[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (39))){
var state_52065__$1 = state_52065;
var statearr_52087_53913 = state_52065__$1;
(statearr_52087_53913[(2)] = null);

(statearr_52087_53913[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (4))){
var inst_51931 = (state_52065[(12)]);
var inst_51931__$1 = (state_52065[(2)]);
var inst_51932 = (inst_51931__$1 == null);
var state_52065__$1 = (function (){var statearr_52088 = state_52065;
(statearr_52088[(12)] = inst_51931__$1);

return statearr_52088;
})();
if(cljs.core.truth_(inst_51932)){
var statearr_52089_53918 = state_52065__$1;
(statearr_52089_53918[(1)] = (5));

} else {
var statearr_52090_53920 = state_52065__$1;
(statearr_52090_53920[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (15))){
var inst_51943 = (state_52065[(17)]);
var inst_51940 = (state_52065[(14)]);
var inst_51941 = (state_52065[(15)]);
var inst_51942 = (state_52065[(16)]);
var inst_51960 = (state_52065[(2)]);
var inst_51961 = (inst_51943 + (1));
var tmp52084 = inst_51941;
var tmp52085 = inst_51942;
var tmp52086 = inst_51940;
var inst_51940__$1 = tmp52086;
var inst_51941__$1 = tmp52084;
var inst_51942__$1 = tmp52085;
var inst_51943__$1 = inst_51961;
var state_52065__$1 = (function (){var statearr_52091 = state_52065;
(statearr_52091[(18)] = inst_51960);

(statearr_52091[(14)] = inst_51940__$1);

(statearr_52091[(15)] = inst_51941__$1);

(statearr_52091[(16)] = inst_51942__$1);

(statearr_52091[(17)] = inst_51943__$1);

return statearr_52091;
})();
var statearr_52092_53921 = state_52065__$1;
(statearr_52092_53921[(2)] = null);

(statearr_52092_53921[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (21))){
var inst_51987 = (state_52065[(2)]);
var state_52065__$1 = state_52065;
var statearr_52096_53922 = state_52065__$1;
(statearr_52096_53922[(2)] = inst_51987);

(statearr_52096_53922[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (31))){
var inst_52013 = (state_52065[(11)]);
var inst_52017 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_52013);
var state_52065__$1 = state_52065;
var statearr_52097_53923 = state_52065__$1;
(statearr_52097_53923[(2)] = inst_52017);

(statearr_52097_53923[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (32))){
var inst_52008 = (state_52065[(10)]);
var inst_52005 = (state_52065[(19)]);
var inst_52006 = (state_52065[(9)]);
var inst_52007 = (state_52065[(20)]);
var inst_52019 = (state_52065[(2)]);
var inst_52022 = (inst_52008 + (1));
var tmp52093 = inst_52005;
var tmp52094 = inst_52007;
var tmp52095 = inst_52006;
var inst_52005__$1 = tmp52093;
var inst_52006__$1 = tmp52095;
var inst_52007__$1 = tmp52094;
var inst_52008__$1 = inst_52022;
var state_52065__$1 = (function (){var statearr_52098 = state_52065;
(statearr_52098[(21)] = inst_52019);

(statearr_52098[(19)] = inst_52005__$1);

(statearr_52098[(9)] = inst_52006__$1);

(statearr_52098[(20)] = inst_52007__$1);

(statearr_52098[(10)] = inst_52008__$1);

return statearr_52098;
})();
var statearr_52099_53924 = state_52065__$1;
(statearr_52099_53924[(2)] = null);

(statearr_52099_53924[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (40))){
var inst_52034 = (state_52065[(22)]);
var inst_52038 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_52034);
var state_52065__$1 = state_52065;
var statearr_52100_53927 = state_52065__$1;
(statearr_52100_53927[(2)] = inst_52038);

(statearr_52100_53927[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (33))){
var inst_52025 = (state_52065[(23)]);
var inst_52027 = cljs.core.chunked_seq_QMARK_(inst_52025);
var state_52065__$1 = state_52065;
if(inst_52027){
var statearr_52101_53928 = state_52065__$1;
(statearr_52101_53928[(1)] = (36));

} else {
var statearr_52102_53929 = state_52065__$1;
(statearr_52102_53929[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (13))){
var inst_51952 = (state_52065[(24)]);
var inst_51957 = cljs.core.async.close_BANG_(inst_51952);
var state_52065__$1 = state_52065;
var statearr_52103_53930 = state_52065__$1;
(statearr_52103_53930[(2)] = inst_51957);

(statearr_52103_53930[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (22))){
var inst_51977 = (state_52065[(8)]);
var inst_51980 = cljs.core.async.close_BANG_(inst_51977);
var state_52065__$1 = state_52065;
var statearr_52104_53932 = state_52065__$1;
(statearr_52104_53932[(2)] = inst_51980);

(statearr_52104_53932[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (36))){
var inst_52025 = (state_52065[(23)]);
var inst_52029 = cljs.core.chunk_first(inst_52025);
var inst_52030 = cljs.core.chunk_rest(inst_52025);
var inst_52031 = cljs.core.count(inst_52029);
var inst_52005 = inst_52030;
var inst_52006 = inst_52029;
var inst_52007 = inst_52031;
var inst_52008 = (0);
var state_52065__$1 = (function (){var statearr_52107 = state_52065;
(statearr_52107[(19)] = inst_52005);

(statearr_52107[(9)] = inst_52006);

(statearr_52107[(20)] = inst_52007);

(statearr_52107[(10)] = inst_52008);

return statearr_52107;
})();
var statearr_52108_53934 = state_52065__$1;
(statearr_52108_53934[(2)] = null);

(statearr_52108_53934[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (41))){
var inst_52025 = (state_52065[(23)]);
var inst_52040 = (state_52065[(2)]);
var inst_52041 = cljs.core.next(inst_52025);
var inst_52005 = inst_52041;
var inst_52006 = null;
var inst_52007 = (0);
var inst_52008 = (0);
var state_52065__$1 = (function (){var statearr_52109 = state_52065;
(statearr_52109[(25)] = inst_52040);

(statearr_52109[(19)] = inst_52005);

(statearr_52109[(9)] = inst_52006);

(statearr_52109[(20)] = inst_52007);

(statearr_52109[(10)] = inst_52008);

return statearr_52109;
})();
var statearr_52110_53935 = state_52065__$1;
(statearr_52110_53935[(2)] = null);

(statearr_52110_53935[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (43))){
var state_52065__$1 = state_52065;
var statearr_52111_53936 = state_52065__$1;
(statearr_52111_53936[(2)] = null);

(statearr_52111_53936[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (29))){
var inst_52049 = (state_52065[(2)]);
var state_52065__$1 = state_52065;
var statearr_52112_53937 = state_52065__$1;
(statearr_52112_53937[(2)] = inst_52049);

(statearr_52112_53937[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (44))){
var inst_52058 = (state_52065[(2)]);
var state_52065__$1 = (function (){var statearr_52113 = state_52065;
(statearr_52113[(26)] = inst_52058);

return statearr_52113;
})();
var statearr_52114_53939 = state_52065__$1;
(statearr_52114_53939[(2)] = null);

(statearr_52114_53939[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (6))){
var inst_51997 = (state_52065[(27)]);
var inst_51996 = cljs.core.deref(cs);
var inst_51997__$1 = cljs.core.keys(inst_51996);
var inst_51998 = cljs.core.count(inst_51997__$1);
var inst_51999 = cljs.core.reset_BANG_(dctr,inst_51998);
var inst_52004 = cljs.core.seq(inst_51997__$1);
var inst_52005 = inst_52004;
var inst_52006 = null;
var inst_52007 = (0);
var inst_52008 = (0);
var state_52065__$1 = (function (){var statearr_52115 = state_52065;
(statearr_52115[(27)] = inst_51997__$1);

(statearr_52115[(28)] = inst_51999);

(statearr_52115[(19)] = inst_52005);

(statearr_52115[(9)] = inst_52006);

(statearr_52115[(20)] = inst_52007);

(statearr_52115[(10)] = inst_52008);

return statearr_52115;
})();
var statearr_52116_53941 = state_52065__$1;
(statearr_52116_53941[(2)] = null);

(statearr_52116_53941[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (28))){
var inst_52005 = (state_52065[(19)]);
var inst_52025 = (state_52065[(23)]);
var inst_52025__$1 = cljs.core.seq(inst_52005);
var state_52065__$1 = (function (){var statearr_52117 = state_52065;
(statearr_52117[(23)] = inst_52025__$1);

return statearr_52117;
})();
if(inst_52025__$1){
var statearr_52118_53947 = state_52065__$1;
(statearr_52118_53947[(1)] = (33));

} else {
var statearr_52119_53948 = state_52065__$1;
(statearr_52119_53948[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (25))){
var inst_52008 = (state_52065[(10)]);
var inst_52007 = (state_52065[(20)]);
var inst_52010 = (inst_52008 < inst_52007);
var inst_52011 = inst_52010;
var state_52065__$1 = state_52065;
if(cljs.core.truth_(inst_52011)){
var statearr_52120_53951 = state_52065__$1;
(statearr_52120_53951[(1)] = (27));

} else {
var statearr_52121_53952 = state_52065__$1;
(statearr_52121_53952[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (34))){
var state_52065__$1 = state_52065;
var statearr_52122_53953 = state_52065__$1;
(statearr_52122_53953[(2)] = null);

(statearr_52122_53953[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (17))){
var state_52065__$1 = state_52065;
var statearr_52123_53954 = state_52065__$1;
(statearr_52123_53954[(2)] = null);

(statearr_52123_53954[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (3))){
var inst_52063 = (state_52065[(2)]);
var state_52065__$1 = state_52065;
return cljs.core.async.impl.ioc_helpers.return_chan(state_52065__$1,inst_52063);
} else {
if((state_val_52066 === (12))){
var inst_51992 = (state_52065[(2)]);
var state_52065__$1 = state_52065;
var statearr_52128_53957 = state_52065__$1;
(statearr_52128_53957[(2)] = inst_51992);

(statearr_52128_53957[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (2))){
var state_52065__$1 = state_52065;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52065__$1,(4),ch);
} else {
if((state_val_52066 === (23))){
var state_52065__$1 = state_52065;
var statearr_52129_53960 = state_52065__$1;
(statearr_52129_53960[(2)] = null);

(statearr_52129_53960[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (35))){
var inst_52047 = (state_52065[(2)]);
var state_52065__$1 = state_52065;
var statearr_52130_53961 = state_52065__$1;
(statearr_52130_53961[(2)] = inst_52047);

(statearr_52130_53961[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (19))){
var inst_51964 = (state_52065[(7)]);
var inst_51968 = cljs.core.chunk_first(inst_51964);
var inst_51969 = cljs.core.chunk_rest(inst_51964);
var inst_51970 = cljs.core.count(inst_51968);
var inst_51940 = inst_51969;
var inst_51941 = inst_51968;
var inst_51942 = inst_51970;
var inst_51943 = (0);
var state_52065__$1 = (function (){var statearr_52131 = state_52065;
(statearr_52131[(14)] = inst_51940);

(statearr_52131[(15)] = inst_51941);

(statearr_52131[(16)] = inst_51942);

(statearr_52131[(17)] = inst_51943);

return statearr_52131;
})();
var statearr_52132_53963 = state_52065__$1;
(statearr_52132_53963[(2)] = null);

(statearr_52132_53963[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (11))){
var inst_51940 = (state_52065[(14)]);
var inst_51964 = (state_52065[(7)]);
var inst_51964__$1 = cljs.core.seq(inst_51940);
var state_52065__$1 = (function (){var statearr_52133 = state_52065;
(statearr_52133[(7)] = inst_51964__$1);

return statearr_52133;
})();
if(inst_51964__$1){
var statearr_52134_53967 = state_52065__$1;
(statearr_52134_53967[(1)] = (16));

} else {
var statearr_52135_53969 = state_52065__$1;
(statearr_52135_53969[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (9))){
var inst_51994 = (state_52065[(2)]);
var state_52065__$1 = state_52065;
var statearr_52136_53971 = state_52065__$1;
(statearr_52136_53971[(2)] = inst_51994);

(statearr_52136_53971[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (5))){
var inst_51938 = cljs.core.deref(cs);
var inst_51939 = cljs.core.seq(inst_51938);
var inst_51940 = inst_51939;
var inst_51941 = null;
var inst_51942 = (0);
var inst_51943 = (0);
var state_52065__$1 = (function (){var statearr_52137 = state_52065;
(statearr_52137[(14)] = inst_51940);

(statearr_52137[(15)] = inst_51941);

(statearr_52137[(16)] = inst_51942);

(statearr_52137[(17)] = inst_51943);

return statearr_52137;
})();
var statearr_52138_53982 = state_52065__$1;
(statearr_52138_53982[(2)] = null);

(statearr_52138_53982[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (14))){
var state_52065__$1 = state_52065;
var statearr_52139_53985 = state_52065__$1;
(statearr_52139_53985[(2)] = null);

(statearr_52139_53985[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (45))){
var inst_52055 = (state_52065[(2)]);
var state_52065__$1 = state_52065;
var statearr_52140_53988 = state_52065__$1;
(statearr_52140_53988[(2)] = inst_52055);

(statearr_52140_53988[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (26))){
var inst_51997 = (state_52065[(27)]);
var inst_52051 = (state_52065[(2)]);
var inst_52052 = cljs.core.seq(inst_51997);
var state_52065__$1 = (function (){var statearr_52141 = state_52065;
(statearr_52141[(29)] = inst_52051);

return statearr_52141;
})();
if(inst_52052){
var statearr_52142_53992 = state_52065__$1;
(statearr_52142_53992[(1)] = (42));

} else {
var statearr_52143_53993 = state_52065__$1;
(statearr_52143_53993[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (16))){
var inst_51964 = (state_52065[(7)]);
var inst_51966 = cljs.core.chunked_seq_QMARK_(inst_51964);
var state_52065__$1 = state_52065;
if(inst_51966){
var statearr_52144_53997 = state_52065__$1;
(statearr_52144_53997[(1)] = (19));

} else {
var statearr_52145_53998 = state_52065__$1;
(statearr_52145_53998[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (38))){
var inst_52044 = (state_52065[(2)]);
var state_52065__$1 = state_52065;
var statearr_52146_53999 = state_52065__$1;
(statearr_52146_53999[(2)] = inst_52044);

(statearr_52146_53999[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (30))){
var state_52065__$1 = state_52065;
var statearr_52147_54000 = state_52065__$1;
(statearr_52147_54000[(2)] = null);

(statearr_52147_54000[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (10))){
var inst_51941 = (state_52065[(15)]);
var inst_51943 = (state_52065[(17)]);
var inst_51951 = cljs.core._nth(inst_51941,inst_51943);
var inst_51952 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_51951,(0),null);
var inst_51953 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_51951,(1),null);
var state_52065__$1 = (function (){var statearr_52149 = state_52065;
(statearr_52149[(24)] = inst_51952);

return statearr_52149;
})();
if(cljs.core.truth_(inst_51953)){
var statearr_52150_54001 = state_52065__$1;
(statearr_52150_54001[(1)] = (13));

} else {
var statearr_52151_54002 = state_52065__$1;
(statearr_52151_54002[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (18))){
var inst_51990 = (state_52065[(2)]);
var state_52065__$1 = state_52065;
var statearr_52152_54004 = state_52065__$1;
(statearr_52152_54004[(2)] = inst_51990);

(statearr_52152_54004[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (42))){
var state_52065__$1 = state_52065;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52065__$1,(45),dchan);
} else {
if((state_val_52066 === (37))){
var inst_52025 = (state_52065[(23)]);
var inst_52034 = (state_52065[(22)]);
var inst_51931 = (state_52065[(12)]);
var inst_52034__$1 = cljs.core.first(inst_52025);
var inst_52035 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_52034__$1,inst_51931,done);
var state_52065__$1 = (function (){var statearr_52153 = state_52065;
(statearr_52153[(22)] = inst_52034__$1);

return statearr_52153;
})();
if(cljs.core.truth_(inst_52035)){
var statearr_52154_54006 = state_52065__$1;
(statearr_52154_54006[(1)] = (39));

} else {
var statearr_52155_54007 = state_52065__$1;
(statearr_52155_54007[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52066 === (8))){
var inst_51943 = (state_52065[(17)]);
var inst_51942 = (state_52065[(16)]);
var inst_51945 = (inst_51943 < inst_51942);
var inst_51946 = inst_51945;
var state_52065__$1 = state_52065;
if(cljs.core.truth_(inst_51946)){
var statearr_52156_54010 = state_52065__$1;
(statearr_52156_54010[(1)] = (10));

} else {
var statearr_52157_54011 = state_52065__$1;
(statearr_52157_54011[(1)] = (11));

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
var cljs$core$async$mult_$_state_machine__51260__auto__ = null;
var cljs$core$async$mult_$_state_machine__51260__auto____0 = (function (){
var statearr_52158 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_52158[(0)] = cljs$core$async$mult_$_state_machine__51260__auto__);

(statearr_52158[(1)] = (1));

return statearr_52158;
});
var cljs$core$async$mult_$_state_machine__51260__auto____1 = (function (state_52065){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_52065);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e52159){var ex__51263__auto__ = e52159;
var statearr_52160_54012 = state_52065;
(statearr_52160_54012[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_52065[(4)]))){
var statearr_52161_54013 = state_52065;
(statearr_52161_54013[(1)] = cljs.core.first((state_52065[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__54017 = state_52065;
state_52065 = G__54017;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__51260__auto__ = function(state_52065){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__51260__auto____1.call(this,state_52065);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__51260__auto____0;
cljs$core$async$mult_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__51260__auto____1;
return cljs$core$async$mult_$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_52162 = f__51333__auto__();
(statearr_52162[(6)] = c__51332__auto___53882);

return statearr_52162;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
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
var G__52164 = arguments.length;
switch (G__52164) {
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

var cljs$core$async$Mix$admix_STAR_$dyn_54024 = (function (m,ch){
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
return cljs$core$async$Mix$admix_STAR_$dyn_54024(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_54031 = (function (m,ch){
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
return cljs$core$async$Mix$unmix_STAR_$dyn_54031(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_54034 = (function (m){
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
return cljs$core$async$Mix$unmix_all_STAR_$dyn_54034(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_54038 = (function (m,state_map){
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
return cljs$core$async$Mix$toggle_STAR_$dyn_54038(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_54044 = (function (m,mode){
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
return cljs$core$async$Mix$solo_mode_STAR_$dyn_54044(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___54046 = arguments.length;
var i__5898__auto___54047 = (0);
while(true){
if((i__5898__auto___54047 < len__5897__auto___54046)){
args__5903__auto__.push((arguments[i__5898__auto___54047]));

var G__54049 = (i__5898__auto___54047 + (1));
i__5898__auto___54047 = G__54049;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__52184){
var map__52187 = p__52184;
var map__52187__$1 = cljs.core.__destructure_map(map__52187);
var opts = map__52187__$1;
var statearr_52189_54050 = state;
(statearr_52189_54050[(1)] = cont_block);


var temp__5825__auto__ = cljs.core.async.do_alts((function (val){
var statearr_52190_54051 = state;
(statearr_52190_54051[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5825__auto__)){
var cb = temp__5825__auto__;
var statearr_52191_54052 = state;
(statearr_52191_54052[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq52179){
var G__52180 = cljs.core.first(seq52179);
var seq52179__$1 = cljs.core.next(seq52179);
var G__52181 = cljs.core.first(seq52179__$1);
var seq52179__$2 = cljs.core.next(seq52179__$1);
var G__52182 = cljs.core.first(seq52179__$2);
var seq52179__$3 = cljs.core.next(seq52179__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__52180,G__52181,G__52182,seq52179__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async52195 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta52196){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta52196 = meta52196;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async52195.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_52197,meta52196__$1){
var self__ = this;
var _52197__$1 = this;
return (new cljs.core.async.t_cljs$core$async52195(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta52196__$1));
}));

(cljs.core.async.t_cljs$core$async52195.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_52197){
var self__ = this;
var _52197__$1 = this;
return self__.meta52196;
}));

(cljs.core.async.t_cljs$core$async52195.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52195.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async52195.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52195.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async52195.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async52195.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async52195.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async52195.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+"mode must be one of: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)))+"\n"+"(solo-modes mode)")));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async52195.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta52196","meta52196",-1336224708,null)], null);
}));

(cljs.core.async.t_cljs$core$async52195.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async52195.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async52195");

(cljs.core.async.t_cljs$core$async52195.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async52195");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async52195.
 */
cljs.core.async.__GT_t_cljs$core$async52195 = (function cljs$core$async$__GT_t_cljs$core$async52195(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta52196){
return (new cljs.core.async.t_cljs$core$async52195(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta52196));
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
var m = (new cljs.core.async.t_cljs$core$async52195(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__51332__auto___54055 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_52269){
var state_val_52270 = (state_52269[(1)]);
if((state_val_52270 === (7))){
var inst_52225 = (state_52269[(2)]);
var state_52269__$1 = state_52269;
if(cljs.core.truth_(inst_52225)){
var statearr_52275_54056 = state_52269__$1;
(statearr_52275_54056[(1)] = (8));

} else {
var statearr_52276_54057 = state_52269__$1;
(statearr_52276_54057[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (20))){
var inst_52218 = (state_52269[(7)]);
var state_52269__$1 = state_52269;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52269__$1,(23),out,inst_52218);
} else {
if((state_val_52270 === (1))){
var inst_52201 = calc_state();
var inst_52202 = cljs.core.__destructure_map(inst_52201);
var inst_52203 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_52202,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_52204 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_52202,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_52205 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_52202,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_52206 = inst_52201;
var state_52269__$1 = (function (){var statearr_52283 = state_52269;
(statearr_52283[(8)] = inst_52203);

(statearr_52283[(9)] = inst_52204);

(statearr_52283[(10)] = inst_52205);

(statearr_52283[(11)] = inst_52206);

return statearr_52283;
})();
var statearr_52284_54058 = state_52269__$1;
(statearr_52284_54058[(2)] = null);

(statearr_52284_54058[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (24))){
var inst_52209 = (state_52269[(12)]);
var inst_52206 = inst_52209;
var state_52269__$1 = (function (){var statearr_52285 = state_52269;
(statearr_52285[(11)] = inst_52206);

return statearr_52285;
})();
var statearr_52287_54059 = state_52269__$1;
(statearr_52287_54059[(2)] = null);

(statearr_52287_54059[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (4))){
var inst_52218 = (state_52269[(7)]);
var inst_52220 = (state_52269[(13)]);
var inst_52217 = (state_52269[(2)]);
var inst_52218__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_52217,(0),null);
var inst_52219 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_52217,(1),null);
var inst_52220__$1 = (inst_52218__$1 == null);
var state_52269__$1 = (function (){var statearr_52289 = state_52269;
(statearr_52289[(7)] = inst_52218__$1);

(statearr_52289[(14)] = inst_52219);

(statearr_52289[(13)] = inst_52220__$1);

return statearr_52289;
})();
if(cljs.core.truth_(inst_52220__$1)){
var statearr_52290_54060 = state_52269__$1;
(statearr_52290_54060[(1)] = (5));

} else {
var statearr_52291_54061 = state_52269__$1;
(statearr_52291_54061[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (15))){
var inst_52210 = (state_52269[(15)]);
var inst_52239 = (state_52269[(16)]);
var inst_52239__$1 = cljs.core.empty_QMARK_(inst_52210);
var state_52269__$1 = (function (){var statearr_52294 = state_52269;
(statearr_52294[(16)] = inst_52239__$1);

return statearr_52294;
})();
if(inst_52239__$1){
var statearr_52297_54062 = state_52269__$1;
(statearr_52297_54062[(1)] = (17));

} else {
var statearr_52298_54063 = state_52269__$1;
(statearr_52298_54063[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (21))){
var inst_52209 = (state_52269[(12)]);
var inst_52206 = inst_52209;
var state_52269__$1 = (function (){var statearr_52302 = state_52269;
(statearr_52302[(11)] = inst_52206);

return statearr_52302;
})();
var statearr_52304_54064 = state_52269__$1;
(statearr_52304_54064[(2)] = null);

(statearr_52304_54064[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (13))){
var inst_52232 = (state_52269[(2)]);
var inst_52233 = calc_state();
var inst_52206 = inst_52233;
var state_52269__$1 = (function (){var statearr_52307 = state_52269;
(statearr_52307[(17)] = inst_52232);

(statearr_52307[(11)] = inst_52206);

return statearr_52307;
})();
var statearr_52309_54067 = state_52269__$1;
(statearr_52309_54067[(2)] = null);

(statearr_52309_54067[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (22))){
var inst_52261 = (state_52269[(2)]);
var state_52269__$1 = state_52269;
var statearr_52313_54068 = state_52269__$1;
(statearr_52313_54068[(2)] = inst_52261);

(statearr_52313_54068[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (6))){
var inst_52219 = (state_52269[(14)]);
var inst_52223 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_52219,change);
var state_52269__$1 = state_52269;
var statearr_52314_54069 = state_52269__$1;
(statearr_52314_54069[(2)] = inst_52223);

(statearr_52314_54069[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (25))){
var state_52269__$1 = state_52269;
var statearr_52316_54070 = state_52269__$1;
(statearr_52316_54070[(2)] = null);

(statearr_52316_54070[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (17))){
var inst_52211 = (state_52269[(18)]);
var inst_52219 = (state_52269[(14)]);
var inst_52242 = (inst_52211.cljs$core$IFn$_invoke$arity$1 ? inst_52211.cljs$core$IFn$_invoke$arity$1(inst_52219) : inst_52211.call(null,inst_52219));
var inst_52243 = cljs.core.not(inst_52242);
var state_52269__$1 = state_52269;
var statearr_52321_54071 = state_52269__$1;
(statearr_52321_54071[(2)] = inst_52243);

(statearr_52321_54071[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (3))){
var inst_52265 = (state_52269[(2)]);
var state_52269__$1 = state_52269;
return cljs.core.async.impl.ioc_helpers.return_chan(state_52269__$1,inst_52265);
} else {
if((state_val_52270 === (12))){
var state_52269__$1 = state_52269;
var statearr_52328_54072 = state_52269__$1;
(statearr_52328_54072[(2)] = null);

(statearr_52328_54072[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (2))){
var inst_52206 = (state_52269[(11)]);
var inst_52209 = (state_52269[(12)]);
var inst_52209__$1 = cljs.core.__destructure_map(inst_52206);
var inst_52210 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_52209__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_52211 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_52209__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_52212 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_52209__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_52269__$1 = (function (){var statearr_52335 = state_52269;
(statearr_52335[(12)] = inst_52209__$1);

(statearr_52335[(15)] = inst_52210);

(statearr_52335[(18)] = inst_52211);

return statearr_52335;
})();
return cljs.core.async.ioc_alts_BANG_(state_52269__$1,(4),inst_52212);
} else {
if((state_val_52270 === (23))){
var inst_52252 = (state_52269[(2)]);
var state_52269__$1 = state_52269;
if(cljs.core.truth_(inst_52252)){
var statearr_52342_54074 = state_52269__$1;
(statearr_52342_54074[(1)] = (24));

} else {
var statearr_52343_54076 = state_52269__$1;
(statearr_52343_54076[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (19))){
var inst_52246 = (state_52269[(2)]);
var state_52269__$1 = state_52269;
var statearr_52345_54077 = state_52269__$1;
(statearr_52345_54077[(2)] = inst_52246);

(statearr_52345_54077[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (11))){
var inst_52219 = (state_52269[(14)]);
var inst_52229 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_52219);
var state_52269__$1 = state_52269;
var statearr_52346_54079 = state_52269__$1;
(statearr_52346_54079[(2)] = inst_52229);

(statearr_52346_54079[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (9))){
var inst_52210 = (state_52269[(15)]);
var inst_52219 = (state_52269[(14)]);
var inst_52236 = (state_52269[(19)]);
var inst_52236__$1 = (inst_52210.cljs$core$IFn$_invoke$arity$1 ? inst_52210.cljs$core$IFn$_invoke$arity$1(inst_52219) : inst_52210.call(null,inst_52219));
var state_52269__$1 = (function (){var statearr_52349 = state_52269;
(statearr_52349[(19)] = inst_52236__$1);

return statearr_52349;
})();
if(cljs.core.truth_(inst_52236__$1)){
var statearr_52350_54082 = state_52269__$1;
(statearr_52350_54082[(1)] = (14));

} else {
var statearr_52351_54083 = state_52269__$1;
(statearr_52351_54083[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (5))){
var inst_52220 = (state_52269[(13)]);
var state_52269__$1 = state_52269;
var statearr_52352_54085 = state_52269__$1;
(statearr_52352_54085[(2)] = inst_52220);

(statearr_52352_54085[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (14))){
var inst_52236 = (state_52269[(19)]);
var state_52269__$1 = state_52269;
var statearr_52354_54087 = state_52269__$1;
(statearr_52354_54087[(2)] = inst_52236);

(statearr_52354_54087[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (26))){
var inst_52257 = (state_52269[(2)]);
var state_52269__$1 = state_52269;
var statearr_52355_54089 = state_52269__$1;
(statearr_52355_54089[(2)] = inst_52257);

(statearr_52355_54089[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (16))){
var inst_52249 = (state_52269[(2)]);
var state_52269__$1 = state_52269;
if(cljs.core.truth_(inst_52249)){
var statearr_52356_54091 = state_52269__$1;
(statearr_52356_54091[(1)] = (20));

} else {
var statearr_52357_54093 = state_52269__$1;
(statearr_52357_54093[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (10))){
var inst_52263 = (state_52269[(2)]);
var state_52269__$1 = state_52269;
var statearr_52359_54095 = state_52269__$1;
(statearr_52359_54095[(2)] = inst_52263);

(statearr_52359_54095[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (18))){
var inst_52239 = (state_52269[(16)]);
var state_52269__$1 = state_52269;
var statearr_52360_54096 = state_52269__$1;
(statearr_52360_54096[(2)] = inst_52239);

(statearr_52360_54096[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52270 === (8))){
var inst_52218 = (state_52269[(7)]);
var inst_52227 = (inst_52218 == null);
var state_52269__$1 = state_52269;
if(cljs.core.truth_(inst_52227)){
var statearr_52361_54099 = state_52269__$1;
(statearr_52361_54099[(1)] = (11));

} else {
var statearr_52362_54100 = state_52269__$1;
(statearr_52362_54100[(1)] = (12));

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
var cljs$core$async$mix_$_state_machine__51260__auto__ = null;
var cljs$core$async$mix_$_state_machine__51260__auto____0 = (function (){
var statearr_52364 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_52364[(0)] = cljs$core$async$mix_$_state_machine__51260__auto__);

(statearr_52364[(1)] = (1));

return statearr_52364;
});
var cljs$core$async$mix_$_state_machine__51260__auto____1 = (function (state_52269){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_52269);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e52365){var ex__51263__auto__ = e52365;
var statearr_52366_54105 = state_52269;
(statearr_52366_54105[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_52269[(4)]))){
var statearr_52367_54106 = state_52269;
(statearr_52367_54106[(1)] = cljs.core.first((state_52269[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__54108 = state_52269;
state_52269 = G__54108;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__51260__auto__ = function(state_52269){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__51260__auto____1.call(this,state_52269);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__51260__auto____0;
cljs$core$async$mix_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__51260__auto____1;
return cljs$core$async$mix_$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_52368 = f__51333__auto__();
(statearr_52368[(6)] = c__51332__auto___54055);

return statearr_52368;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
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

var cljs$core$async$Pub$sub_STAR_$dyn_54113 = (function (p,v,ch,close_QMARK_){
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
return cljs$core$async$Pub$sub_STAR_$dyn_54113(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_54114 = (function (p,v,ch){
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
return cljs$core$async$Pub$unsub_STAR_$dyn_54114(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_54115 = (function() {
var G__54116 = null;
var G__54116__1 = (function (p){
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
var G__54116__2 = (function (p,v){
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
G__54116 = function(p,v){
switch(arguments.length){
case 1:
return G__54116__1.call(this,p);
case 2:
return G__54116__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__54116.cljs$core$IFn$_invoke$arity$1 = G__54116__1;
G__54116.cljs$core$IFn$_invoke$arity$2 = G__54116__2;
return G__54116;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__52380 = arguments.length;
switch (G__52380) {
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
return cljs$core$async$Pub$unsub_all_STAR_$dyn_54115(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_54115(p,v);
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
cljs.core.async.t_cljs$core$async52388 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta52389){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta52389 = meta52389;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async52388.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_52390,meta52389__$1){
var self__ = this;
var _52390__$1 = this;
return (new cljs.core.async.t_cljs$core$async52388(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta52389__$1));
}));

(cljs.core.async.t_cljs$core$async52388.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_52390){
var self__ = this;
var _52390__$1 = this;
return self__.meta52389;
}));

(cljs.core.async.t_cljs$core$async52388.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52388.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async52388.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52388.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async52388.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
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

(cljs.core.async.t_cljs$core$async52388.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async52388.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async52388.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta52389","meta52389",-1751699541,null)], null);
}));

(cljs.core.async.t_cljs$core$async52388.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async52388.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async52388");

(cljs.core.async.t_cljs$core$async52388.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async52388");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async52388.
 */
cljs.core.async.__GT_t_cljs$core$async52388 = (function cljs$core$async$__GT_t_cljs$core$async52388(ch,topic_fn,buf_fn,mults,ensure_mult,meta52389){
return (new cljs.core.async.t_cljs$core$async52388(ch,topic_fn,buf_fn,mults,ensure_mult,meta52389));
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
var G__52384 = arguments.length;
switch (G__52384) {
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
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__52381_SHARP_){
if(cljs.core.truth_((p1__52381_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__52381_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__52381_SHARP_.call(null,topic)))){
return p1__52381_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__52381_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async52388(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__51332__auto___54131 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_52470){
var state_val_52471 = (state_52470[(1)]);
if((state_val_52471 === (7))){
var inst_52466 = (state_52470[(2)]);
var state_52470__$1 = state_52470;
var statearr_52472_54132 = state_52470__$1;
(statearr_52472_54132[(2)] = inst_52466);

(statearr_52472_54132[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (20))){
var state_52470__$1 = state_52470;
var statearr_52473_54134 = state_52470__$1;
(statearr_52473_54134[(2)] = null);

(statearr_52473_54134[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (1))){
var state_52470__$1 = state_52470;
var statearr_52476_54136 = state_52470__$1;
(statearr_52476_54136[(2)] = null);

(statearr_52476_54136[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (24))){
var inst_52448 = (state_52470[(7)]);
var inst_52458 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_52448);
var state_52470__$1 = state_52470;
var statearr_52478_54137 = state_52470__$1;
(statearr_52478_54137[(2)] = inst_52458);

(statearr_52478_54137[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (4))){
var inst_52396 = (state_52470[(8)]);
var inst_52396__$1 = (state_52470[(2)]);
var inst_52399 = (inst_52396__$1 == null);
var state_52470__$1 = (function (){var statearr_52481 = state_52470;
(statearr_52481[(8)] = inst_52396__$1);

return statearr_52481;
})();
if(cljs.core.truth_(inst_52399)){
var statearr_52482_54141 = state_52470__$1;
(statearr_52482_54141[(1)] = (5));

} else {
var statearr_52484_54142 = state_52470__$1;
(statearr_52484_54142[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (15))){
var inst_52442 = (state_52470[(2)]);
var state_52470__$1 = state_52470;
var statearr_52487_54143 = state_52470__$1;
(statearr_52487_54143[(2)] = inst_52442);

(statearr_52487_54143[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (21))){
var inst_52463 = (state_52470[(2)]);
var state_52470__$1 = (function (){var statearr_52489 = state_52470;
(statearr_52489[(9)] = inst_52463);

return statearr_52489;
})();
var statearr_52490_54145 = state_52470__$1;
(statearr_52490_54145[(2)] = null);

(statearr_52490_54145[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (13))){
var inst_52424 = (state_52470[(10)]);
var inst_52426 = cljs.core.chunked_seq_QMARK_(inst_52424);
var state_52470__$1 = state_52470;
if(inst_52426){
var statearr_52491_54147 = state_52470__$1;
(statearr_52491_54147[(1)] = (16));

} else {
var statearr_52492_54148 = state_52470__$1;
(statearr_52492_54148[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (22))){
var inst_52455 = (state_52470[(2)]);
var state_52470__$1 = state_52470;
if(cljs.core.truth_(inst_52455)){
var statearr_52495_54151 = state_52470__$1;
(statearr_52495_54151[(1)] = (23));

} else {
var statearr_52496_54152 = state_52470__$1;
(statearr_52496_54152[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (6))){
var inst_52396 = (state_52470[(8)]);
var inst_52448 = (state_52470[(7)]);
var inst_52450 = (state_52470[(11)]);
var inst_52448__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_52396) : topic_fn.call(null,inst_52396));
var inst_52449 = cljs.core.deref(mults);
var inst_52450__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_52449,inst_52448__$1);
var state_52470__$1 = (function (){var statearr_52497 = state_52470;
(statearr_52497[(7)] = inst_52448__$1);

(statearr_52497[(11)] = inst_52450__$1);

return statearr_52497;
})();
if(cljs.core.truth_(inst_52450__$1)){
var statearr_52499_54154 = state_52470__$1;
(statearr_52499_54154[(1)] = (19));

} else {
var statearr_52500_54156 = state_52470__$1;
(statearr_52500_54156[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (25))){
var inst_52460 = (state_52470[(2)]);
var state_52470__$1 = state_52470;
var statearr_52502_54158 = state_52470__$1;
(statearr_52502_54158[(2)] = inst_52460);

(statearr_52502_54158[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (17))){
var inst_52424 = (state_52470[(10)]);
var inst_52433 = cljs.core.first(inst_52424);
var inst_52434 = cljs.core.async.muxch_STAR_(inst_52433);
var inst_52435 = cljs.core.async.close_BANG_(inst_52434);
var inst_52436 = cljs.core.next(inst_52424);
var inst_52408 = inst_52436;
var inst_52409 = null;
var inst_52410 = (0);
var inst_52411 = (0);
var state_52470__$1 = (function (){var statearr_52505 = state_52470;
(statearr_52505[(12)] = inst_52435);

(statearr_52505[(13)] = inst_52408);

(statearr_52505[(14)] = inst_52409);

(statearr_52505[(15)] = inst_52410);

(statearr_52505[(16)] = inst_52411);

return statearr_52505;
})();
var statearr_52506_54163 = state_52470__$1;
(statearr_52506_54163[(2)] = null);

(statearr_52506_54163[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (3))){
var inst_52468 = (state_52470[(2)]);
var state_52470__$1 = state_52470;
return cljs.core.async.impl.ioc_helpers.return_chan(state_52470__$1,inst_52468);
} else {
if((state_val_52471 === (12))){
var inst_52444 = (state_52470[(2)]);
var state_52470__$1 = state_52470;
var statearr_52510_54165 = state_52470__$1;
(statearr_52510_54165[(2)] = inst_52444);

(statearr_52510_54165[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (2))){
var state_52470__$1 = state_52470;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52470__$1,(4),ch);
} else {
if((state_val_52471 === (23))){
var state_52470__$1 = state_52470;
var statearr_52511_54166 = state_52470__$1;
(statearr_52511_54166[(2)] = null);

(statearr_52511_54166[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (19))){
var inst_52450 = (state_52470[(11)]);
var inst_52396 = (state_52470[(8)]);
var inst_52453 = cljs.core.async.muxch_STAR_(inst_52450);
var state_52470__$1 = state_52470;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52470__$1,(22),inst_52453,inst_52396);
} else {
if((state_val_52471 === (11))){
var inst_52408 = (state_52470[(13)]);
var inst_52424 = (state_52470[(10)]);
var inst_52424__$1 = cljs.core.seq(inst_52408);
var state_52470__$1 = (function (){var statearr_52513 = state_52470;
(statearr_52513[(10)] = inst_52424__$1);

return statearr_52513;
})();
if(inst_52424__$1){
var statearr_52515_54170 = state_52470__$1;
(statearr_52515_54170[(1)] = (13));

} else {
var statearr_52516_54171 = state_52470__$1;
(statearr_52516_54171[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (9))){
var inst_52446 = (state_52470[(2)]);
var state_52470__$1 = state_52470;
var statearr_52517_54172 = state_52470__$1;
(statearr_52517_54172[(2)] = inst_52446);

(statearr_52517_54172[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (5))){
var inst_52405 = cljs.core.deref(mults);
var inst_52406 = cljs.core.vals(inst_52405);
var inst_52407 = cljs.core.seq(inst_52406);
var inst_52408 = inst_52407;
var inst_52409 = null;
var inst_52410 = (0);
var inst_52411 = (0);
var state_52470__$1 = (function (){var statearr_52520 = state_52470;
(statearr_52520[(13)] = inst_52408);

(statearr_52520[(14)] = inst_52409);

(statearr_52520[(15)] = inst_52410);

(statearr_52520[(16)] = inst_52411);

return statearr_52520;
})();
var statearr_52522_54173 = state_52470__$1;
(statearr_52522_54173[(2)] = null);

(statearr_52522_54173[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (14))){
var state_52470__$1 = state_52470;
var statearr_52526_54174 = state_52470__$1;
(statearr_52526_54174[(2)] = null);

(statearr_52526_54174[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (16))){
var inst_52424 = (state_52470[(10)]);
var inst_52428 = cljs.core.chunk_first(inst_52424);
var inst_52429 = cljs.core.chunk_rest(inst_52424);
var inst_52430 = cljs.core.count(inst_52428);
var inst_52408 = inst_52429;
var inst_52409 = inst_52428;
var inst_52410 = inst_52430;
var inst_52411 = (0);
var state_52470__$1 = (function (){var statearr_52527 = state_52470;
(statearr_52527[(13)] = inst_52408);

(statearr_52527[(14)] = inst_52409);

(statearr_52527[(15)] = inst_52410);

(statearr_52527[(16)] = inst_52411);

return statearr_52527;
})();
var statearr_52528_54176 = state_52470__$1;
(statearr_52528_54176[(2)] = null);

(statearr_52528_54176[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (10))){
var inst_52409 = (state_52470[(14)]);
var inst_52411 = (state_52470[(16)]);
var inst_52408 = (state_52470[(13)]);
var inst_52410 = (state_52470[(15)]);
var inst_52416 = cljs.core._nth(inst_52409,inst_52411);
var inst_52417 = cljs.core.async.muxch_STAR_(inst_52416);
var inst_52418 = cljs.core.async.close_BANG_(inst_52417);
var inst_52419 = (inst_52411 + (1));
var tmp52523 = inst_52408;
var tmp52524 = inst_52409;
var tmp52525 = inst_52410;
var inst_52408__$1 = tmp52523;
var inst_52409__$1 = tmp52524;
var inst_52410__$1 = tmp52525;
var inst_52411__$1 = inst_52419;
var state_52470__$1 = (function (){var statearr_52531 = state_52470;
(statearr_52531[(17)] = inst_52418);

(statearr_52531[(13)] = inst_52408__$1);

(statearr_52531[(14)] = inst_52409__$1);

(statearr_52531[(15)] = inst_52410__$1);

(statearr_52531[(16)] = inst_52411__$1);

return statearr_52531;
})();
var statearr_52532_54177 = state_52470__$1;
(statearr_52532_54177[(2)] = null);

(statearr_52532_54177[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (18))){
var inst_52439 = (state_52470[(2)]);
var state_52470__$1 = state_52470;
var statearr_52535_54178 = state_52470__$1;
(statearr_52535_54178[(2)] = inst_52439);

(statearr_52535_54178[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52471 === (8))){
var inst_52411 = (state_52470[(16)]);
var inst_52410 = (state_52470[(15)]);
var inst_52413 = (inst_52411 < inst_52410);
var inst_52414 = inst_52413;
var state_52470__$1 = state_52470;
if(cljs.core.truth_(inst_52414)){
var statearr_52536_54179 = state_52470__$1;
(statearr_52536_54179[(1)] = (10));

} else {
var statearr_52540_54180 = state_52470__$1;
(statearr_52540_54180[(1)] = (11));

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
var cljs$core$async$state_machine__51260__auto__ = null;
var cljs$core$async$state_machine__51260__auto____0 = (function (){
var statearr_52543 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_52543[(0)] = cljs$core$async$state_machine__51260__auto__);

(statearr_52543[(1)] = (1));

return statearr_52543;
});
var cljs$core$async$state_machine__51260__auto____1 = (function (state_52470){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_52470);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e52544){var ex__51263__auto__ = e52544;
var statearr_52545_54181 = state_52470;
(statearr_52545_54181[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_52470[(4)]))){
var statearr_52548_54182 = state_52470;
(statearr_52548_54182[(1)] = cljs.core.first((state_52470[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__54183 = state_52470;
state_52470 = G__54183;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$state_machine__51260__auto__ = function(state_52470){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51260__auto____1.call(this,state_52470);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51260__auto____0;
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51260__auto____1;
return cljs$core$async$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_52552 = f__51333__auto__();
(statearr_52552[(6)] = c__51332__auto___54131);

return statearr_52552;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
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
var G__52557 = arguments.length;
switch (G__52557) {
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
var G__52564 = arguments.length;
switch (G__52564) {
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
var G__52599 = arguments.length;
switch (G__52599) {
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
var c__51332__auto___54191 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_52674){
var state_val_52675 = (state_52674[(1)]);
if((state_val_52675 === (7))){
var state_52674__$1 = state_52674;
var statearr_52684_54192 = state_52674__$1;
(statearr_52684_54192[(2)] = null);

(statearr_52684_54192[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52675 === (1))){
var state_52674__$1 = state_52674;
var statearr_52685_54194 = state_52674__$1;
(statearr_52685_54194[(2)] = null);

(statearr_52685_54194[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52675 === (4))){
var inst_52613 = (state_52674[(7)]);
var inst_52607 = (state_52674[(8)]);
var inst_52615 = (inst_52613 < inst_52607);
var state_52674__$1 = state_52674;
if(cljs.core.truth_(inst_52615)){
var statearr_52688_54195 = state_52674__$1;
(statearr_52688_54195[(1)] = (6));

} else {
var statearr_52698_54196 = state_52674__$1;
(statearr_52698_54196[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52675 === (15))){
var inst_52654 = (state_52674[(9)]);
var inst_52661 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_52654);
var state_52674__$1 = state_52674;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52674__$1,(17),out,inst_52661);
} else {
if((state_val_52675 === (13))){
var inst_52654 = (state_52674[(9)]);
var inst_52654__$1 = (state_52674[(2)]);
var inst_52655 = cljs.core.some(cljs.core.nil_QMARK_,inst_52654__$1);
var state_52674__$1 = (function (){var statearr_52701 = state_52674;
(statearr_52701[(9)] = inst_52654__$1);

return statearr_52701;
})();
if(cljs.core.truth_(inst_52655)){
var statearr_52702_54197 = state_52674__$1;
(statearr_52702_54197[(1)] = (14));

} else {
var statearr_52703_54198 = state_52674__$1;
(statearr_52703_54198[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52675 === (6))){
var state_52674__$1 = state_52674;
var statearr_52705_54199 = state_52674__$1;
(statearr_52705_54199[(2)] = null);

(statearr_52705_54199[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52675 === (17))){
var inst_52663 = (state_52674[(2)]);
var state_52674__$1 = (function (){var statearr_52718 = state_52674;
(statearr_52718[(10)] = inst_52663);

return statearr_52718;
})();
var statearr_52719_54200 = state_52674__$1;
(statearr_52719_54200[(2)] = null);

(statearr_52719_54200[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52675 === (3))){
var inst_52668 = (state_52674[(2)]);
var state_52674__$1 = state_52674;
return cljs.core.async.impl.ioc_helpers.return_chan(state_52674__$1,inst_52668);
} else {
if((state_val_52675 === (12))){
var _ = (function (){var statearr_52768 = state_52674;
(statearr_52768[(4)] = cljs.core.rest((state_52674[(4)])));

return statearr_52768;
})();
var state_52674__$1 = state_52674;
var ex52715 = (state_52674__$1[(2)]);
var statearr_52769_54201 = state_52674__$1;
(statearr_52769_54201[(5)] = ex52715);


if((ex52715 instanceof Object)){
var statearr_52774_54202 = state_52674__$1;
(statearr_52774_54202[(1)] = (11));

(statearr_52774_54202[(5)] = null);

} else {
throw ex52715;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52675 === (2))){
var inst_52606 = cljs.core.reset_BANG_(dctr,cnt);
var inst_52607 = cnt;
var inst_52613 = (0);
var state_52674__$1 = (function (){var statearr_52779 = state_52674;
(statearr_52779[(11)] = inst_52606);

(statearr_52779[(8)] = inst_52607);

(statearr_52779[(7)] = inst_52613);

return statearr_52779;
})();
var statearr_52781_54210 = state_52674__$1;
(statearr_52781_54210[(2)] = null);

(statearr_52781_54210[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52675 === (11))){
var inst_52627 = (state_52674[(2)]);
var inst_52629 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_52674__$1 = (function (){var statearr_52783 = state_52674;
(statearr_52783[(12)] = inst_52627);

return statearr_52783;
})();
var statearr_52784_54211 = state_52674__$1;
(statearr_52784_54211[(2)] = inst_52629);

(statearr_52784_54211[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52675 === (9))){
var inst_52613 = (state_52674[(7)]);
var _ = (function (){var statearr_52787 = state_52674;
(statearr_52787[(4)] = cljs.core.cons((12),(state_52674[(4)])));

return statearr_52787;
})();
var inst_52637 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_52613) : chs__$1.call(null,inst_52613));
var inst_52638 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_52613) : done.call(null,inst_52613));
var inst_52639 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_52637,inst_52638);
var ___$1 = (function (){var statearr_52790 = state_52674;
(statearr_52790[(4)] = cljs.core.rest((state_52674[(4)])));

return statearr_52790;
})();
var state_52674__$1 = state_52674;
var statearr_52791_54212 = state_52674__$1;
(statearr_52791_54212[(2)] = inst_52639);

(statearr_52791_54212[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52675 === (5))){
var inst_52652 = (state_52674[(2)]);
var state_52674__$1 = (function (){var statearr_52792 = state_52674;
(statearr_52792[(13)] = inst_52652);

return statearr_52792;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52674__$1,(13),dchan);
} else {
if((state_val_52675 === (14))){
var inst_52659 = cljs.core.async.close_BANG_(out);
var state_52674__$1 = state_52674;
var statearr_52800_54215 = state_52674__$1;
(statearr_52800_54215[(2)] = inst_52659);

(statearr_52800_54215[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52675 === (16))){
var inst_52666 = (state_52674[(2)]);
var state_52674__$1 = state_52674;
var statearr_52801_54216 = state_52674__$1;
(statearr_52801_54216[(2)] = inst_52666);

(statearr_52801_54216[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52675 === (10))){
var inst_52613 = (state_52674[(7)]);
var inst_52645 = (state_52674[(2)]);
var inst_52646 = (inst_52613 + (1));
var inst_52613__$1 = inst_52646;
var state_52674__$1 = (function (){var statearr_52803 = state_52674;
(statearr_52803[(14)] = inst_52645);

(statearr_52803[(7)] = inst_52613__$1);

return statearr_52803;
})();
var statearr_52804_54217 = state_52674__$1;
(statearr_52804_54217[(2)] = null);

(statearr_52804_54217[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52675 === (8))){
var inst_52650 = (state_52674[(2)]);
var state_52674__$1 = state_52674;
var statearr_52805_54218 = state_52674__$1;
(statearr_52805_54218[(2)] = inst_52650);

(statearr_52805_54218[(1)] = (5));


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
var cljs$core$async$state_machine__51260__auto__ = null;
var cljs$core$async$state_machine__51260__auto____0 = (function (){
var statearr_52807 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_52807[(0)] = cljs$core$async$state_machine__51260__auto__);

(statearr_52807[(1)] = (1));

return statearr_52807;
});
var cljs$core$async$state_machine__51260__auto____1 = (function (state_52674){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_52674);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e52808){var ex__51263__auto__ = e52808;
var statearr_52809_54219 = state_52674;
(statearr_52809_54219[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_52674[(4)]))){
var statearr_52812_54220 = state_52674;
(statearr_52812_54220[(1)] = cljs.core.first((state_52674[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__54222 = state_52674;
state_52674 = G__54222;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$state_machine__51260__auto__ = function(state_52674){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51260__auto____1.call(this,state_52674);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51260__auto____0;
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51260__auto____1;
return cljs$core$async$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_52817 = f__51333__auto__();
(statearr_52817[(6)] = c__51332__auto___54191);

return statearr_52817;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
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
var G__52827 = arguments.length;
switch (G__52827) {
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
var c__51332__auto___54224 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_52877){
var state_val_52878 = (state_52877[(1)]);
if((state_val_52878 === (7))){
var inst_52846 = (state_52877[(7)]);
var inst_52847 = (state_52877[(8)]);
var inst_52846__$1 = (state_52877[(2)]);
var inst_52847__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_52846__$1,(0),null);
var inst_52848 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_52846__$1,(1),null);
var inst_52849 = (inst_52847__$1 == null);
var state_52877__$1 = (function (){var statearr_52879 = state_52877;
(statearr_52879[(7)] = inst_52846__$1);

(statearr_52879[(8)] = inst_52847__$1);

(statearr_52879[(9)] = inst_52848);

return statearr_52879;
})();
if(cljs.core.truth_(inst_52849)){
var statearr_52880_54225 = state_52877__$1;
(statearr_52880_54225[(1)] = (8));

} else {
var statearr_52881_54226 = state_52877__$1;
(statearr_52881_54226[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52878 === (1))){
var inst_52831 = cljs.core.vec(chs);
var inst_52832 = inst_52831;
var state_52877__$1 = (function (){var statearr_52882 = state_52877;
(statearr_52882[(10)] = inst_52832);

return statearr_52882;
})();
var statearr_52883_54227 = state_52877__$1;
(statearr_52883_54227[(2)] = null);

(statearr_52883_54227[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52878 === (4))){
var inst_52832 = (state_52877[(10)]);
var state_52877__$1 = state_52877;
return cljs.core.async.ioc_alts_BANG_(state_52877__$1,(7),inst_52832);
} else {
if((state_val_52878 === (6))){
var inst_52864 = (state_52877[(2)]);
var state_52877__$1 = state_52877;
var statearr_52884_54228 = state_52877__$1;
(statearr_52884_54228[(2)] = inst_52864);

(statearr_52884_54228[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52878 === (3))){
var inst_52866 = (state_52877[(2)]);
var state_52877__$1 = state_52877;
return cljs.core.async.impl.ioc_helpers.return_chan(state_52877__$1,inst_52866);
} else {
if((state_val_52878 === (2))){
var inst_52832 = (state_52877[(10)]);
var inst_52836 = cljs.core.count(inst_52832);
var inst_52837 = (inst_52836 > (0));
var state_52877__$1 = state_52877;
if(cljs.core.truth_(inst_52837)){
var statearr_52886_54229 = state_52877__$1;
(statearr_52886_54229[(1)] = (4));

} else {
var statearr_52887_54230 = state_52877__$1;
(statearr_52887_54230[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52878 === (11))){
var inst_52832 = (state_52877[(10)]);
var inst_52857 = (state_52877[(2)]);
var tmp52885 = inst_52832;
var inst_52832__$1 = tmp52885;
var state_52877__$1 = (function (){var statearr_52888 = state_52877;
(statearr_52888[(11)] = inst_52857);

(statearr_52888[(10)] = inst_52832__$1);

return statearr_52888;
})();
var statearr_52889_54231 = state_52877__$1;
(statearr_52889_54231[(2)] = null);

(statearr_52889_54231[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52878 === (9))){
var inst_52847 = (state_52877[(8)]);
var state_52877__$1 = state_52877;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52877__$1,(11),out,inst_52847);
} else {
if((state_val_52878 === (5))){
var inst_52862 = cljs.core.async.close_BANG_(out);
var state_52877__$1 = state_52877;
var statearr_52890_54233 = state_52877__$1;
(statearr_52890_54233[(2)] = inst_52862);

(statearr_52890_54233[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52878 === (10))){
var inst_52860 = (state_52877[(2)]);
var state_52877__$1 = state_52877;
var statearr_52891_54234 = state_52877__$1;
(statearr_52891_54234[(2)] = inst_52860);

(statearr_52891_54234[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52878 === (8))){
var inst_52832 = (state_52877[(10)]);
var inst_52846 = (state_52877[(7)]);
var inst_52847 = (state_52877[(8)]);
var inst_52848 = (state_52877[(9)]);
var inst_52852 = (function (){var cs = inst_52832;
var vec__52842 = inst_52846;
var v = inst_52847;
var c = inst_52848;
return (function (p1__52825_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__52825_SHARP_);
});
})();
var inst_52853 = cljs.core.filterv(inst_52852,inst_52832);
var inst_52832__$1 = inst_52853;
var state_52877__$1 = (function (){var statearr_52892 = state_52877;
(statearr_52892[(10)] = inst_52832__$1);

return statearr_52892;
})();
var statearr_52893_54235 = state_52877__$1;
(statearr_52893_54235[(2)] = null);

(statearr_52893_54235[(1)] = (2));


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
var cljs$core$async$state_machine__51260__auto__ = null;
var cljs$core$async$state_machine__51260__auto____0 = (function (){
var statearr_52894 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_52894[(0)] = cljs$core$async$state_machine__51260__auto__);

(statearr_52894[(1)] = (1));

return statearr_52894;
});
var cljs$core$async$state_machine__51260__auto____1 = (function (state_52877){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_52877);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e52895){var ex__51263__auto__ = e52895;
var statearr_52896_54236 = state_52877;
(statearr_52896_54236[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_52877[(4)]))){
var statearr_52897_54237 = state_52877;
(statearr_52897_54237[(1)] = cljs.core.first((state_52877[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__54238 = state_52877;
state_52877 = G__54238;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$state_machine__51260__auto__ = function(state_52877){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51260__auto____1.call(this,state_52877);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51260__auto____0;
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51260__auto____1;
return cljs$core$async$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_52898 = f__51333__auto__();
(statearr_52898[(6)] = c__51332__auto___54224);

return statearr_52898;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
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
var G__52900 = arguments.length;
switch (G__52900) {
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
var c__51332__auto___54241 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_52932){
var state_val_52933 = (state_52932[(1)]);
if((state_val_52933 === (7))){
var inst_52912 = (state_52932[(7)]);
var inst_52912__$1 = (state_52932[(2)]);
var inst_52914 = (inst_52912__$1 == null);
var inst_52915 = cljs.core.not(inst_52914);
var state_52932__$1 = (function (){var statearr_52935 = state_52932;
(statearr_52935[(7)] = inst_52912__$1);

return statearr_52935;
})();
if(inst_52915){
var statearr_52936_54244 = state_52932__$1;
(statearr_52936_54244[(1)] = (8));

} else {
var statearr_52937_54245 = state_52932__$1;
(statearr_52937_54245[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52933 === (1))){
var inst_52907 = (0);
var state_52932__$1 = (function (){var statearr_52938 = state_52932;
(statearr_52938[(8)] = inst_52907);

return statearr_52938;
})();
var statearr_52939_54246 = state_52932__$1;
(statearr_52939_54246[(2)] = null);

(statearr_52939_54246[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52933 === (4))){
var state_52932__$1 = state_52932;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52932__$1,(7),ch);
} else {
if((state_val_52933 === (6))){
var inst_52926 = (state_52932[(2)]);
var state_52932__$1 = state_52932;
var statearr_52941_54248 = state_52932__$1;
(statearr_52941_54248[(2)] = inst_52926);

(statearr_52941_54248[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52933 === (3))){
var inst_52929 = (state_52932[(2)]);
var inst_52930 = cljs.core.async.close_BANG_(out);
var state_52932__$1 = (function (){var statearr_52942 = state_52932;
(statearr_52942[(9)] = inst_52929);

return statearr_52942;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_52932__$1,inst_52930);
} else {
if((state_val_52933 === (2))){
var inst_52907 = (state_52932[(8)]);
var inst_52909 = (inst_52907 < n);
var state_52932__$1 = state_52932;
if(cljs.core.truth_(inst_52909)){
var statearr_52943_54250 = state_52932__$1;
(statearr_52943_54250[(1)] = (4));

} else {
var statearr_52944_54251 = state_52932__$1;
(statearr_52944_54251[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52933 === (11))){
var inst_52907 = (state_52932[(8)]);
var inst_52918 = (state_52932[(2)]);
var inst_52919 = (inst_52907 + (1));
var inst_52907__$1 = inst_52919;
var state_52932__$1 = (function (){var statearr_52945 = state_52932;
(statearr_52945[(10)] = inst_52918);

(statearr_52945[(8)] = inst_52907__$1);

return statearr_52945;
})();
var statearr_52947_54252 = state_52932__$1;
(statearr_52947_54252[(2)] = null);

(statearr_52947_54252[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52933 === (9))){
var state_52932__$1 = state_52932;
var statearr_52948_54253 = state_52932__$1;
(statearr_52948_54253[(2)] = null);

(statearr_52948_54253[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52933 === (5))){
var state_52932__$1 = state_52932;
var statearr_52949_54254 = state_52932__$1;
(statearr_52949_54254[(2)] = null);

(statearr_52949_54254[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52933 === (10))){
var inst_52923 = (state_52932[(2)]);
var state_52932__$1 = state_52932;
var statearr_52950_54255 = state_52932__$1;
(statearr_52950_54255[(2)] = inst_52923);

(statearr_52950_54255[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52933 === (8))){
var inst_52912 = (state_52932[(7)]);
var state_52932__$1 = state_52932;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52932__$1,(11),out,inst_52912);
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
var cljs$core$async$state_machine__51260__auto__ = null;
var cljs$core$async$state_machine__51260__auto____0 = (function (){
var statearr_52952 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_52952[(0)] = cljs$core$async$state_machine__51260__auto__);

(statearr_52952[(1)] = (1));

return statearr_52952;
});
var cljs$core$async$state_machine__51260__auto____1 = (function (state_52932){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_52932);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e52953){var ex__51263__auto__ = e52953;
var statearr_52954_54257 = state_52932;
(statearr_52954_54257[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_52932[(4)]))){
var statearr_52955_54258 = state_52932;
(statearr_52955_54258[(1)] = cljs.core.first((state_52932[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__54259 = state_52932;
state_52932 = G__54259;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$state_machine__51260__auto__ = function(state_52932){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51260__auto____1.call(this,state_52932);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51260__auto____0;
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51260__auto____1;
return cljs$core$async$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_52956 = f__51333__auto__();
(statearr_52956[(6)] = c__51332__auto___54241);

return statearr_52956;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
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
cljs.core.async.t_cljs$core$async52963 = (function (f,ch,meta52960,_,fn1,meta52964){
this.f = f;
this.ch = ch;
this.meta52960 = meta52960;
this._ = _;
this.fn1 = fn1;
this.meta52964 = meta52964;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async52963.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_52965,meta52964__$1){
var self__ = this;
var _52965__$1 = this;
return (new cljs.core.async.t_cljs$core$async52963(self__.f,self__.ch,self__.meta52960,self__._,self__.fn1,meta52964__$1));
}));

(cljs.core.async.t_cljs$core$async52963.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_52965){
var self__ = this;
var _52965__$1 = this;
return self__.meta52964;
}));

(cljs.core.async.t_cljs$core$async52963.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52963.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async52963.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async52963.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__52957_SHARP_){
var G__52971 = (((p1__52957_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__52957_SHARP_) : self__.f.call(null,p1__52957_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__52971) : f1.call(null,G__52971));
});
}));

(cljs.core.async.t_cljs$core$async52963.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta52960","meta52960",-1350948904,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async52959","cljs.core.async/t_cljs$core$async52959",-1324605006,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta52964","meta52964",831341343,null)], null);
}));

(cljs.core.async.t_cljs$core$async52963.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async52963.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async52963");

(cljs.core.async.t_cljs$core$async52963.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async52963");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async52963.
 */
cljs.core.async.__GT_t_cljs$core$async52963 = (function cljs$core$async$__GT_t_cljs$core$async52963(f,ch,meta52960,_,fn1,meta52964){
return (new cljs.core.async.t_cljs$core$async52963(f,ch,meta52960,_,fn1,meta52964));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async52959 = (function (f,ch,meta52960){
this.f = f;
this.ch = ch;
this.meta52960 = meta52960;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async52959.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_52961,meta52960__$1){
var self__ = this;
var _52961__$1 = this;
return (new cljs.core.async.t_cljs$core$async52959(self__.f,self__.ch,meta52960__$1));
}));

(cljs.core.async.t_cljs$core$async52959.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_52961){
var self__ = this;
var _52961__$1 = this;
return self__.meta52960;
}));

(cljs.core.async.t_cljs$core$async52959.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52959.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async52959.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async52959.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52959.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async52963(self__.f,self__.ch,self__.meta52960,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5160__auto__ = ret;
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5160__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__52974 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__52974) : self__.f.call(null,G__52974));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async52959.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52959.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async52959.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta52960","meta52960",-1350948904,null)], null);
}));

(cljs.core.async.t_cljs$core$async52959.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async52959.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async52959");

(cljs.core.async.t_cljs$core$async52959.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async52959");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async52959.
 */
cljs.core.async.__GT_t_cljs$core$async52959 = (function cljs$core$async$__GT_t_cljs$core$async52959(f,ch,meta52960){
return (new cljs.core.async.t_cljs$core$async52959(f,ch,meta52960));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async52959(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async52980 = (function (f,ch,meta52981){
this.f = f;
this.ch = ch;
this.meta52981 = meta52981;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async52980.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_52982,meta52981__$1){
var self__ = this;
var _52982__$1 = this;
return (new cljs.core.async.t_cljs$core$async52980(self__.f,self__.ch,meta52981__$1));
}));

(cljs.core.async.t_cljs$core$async52980.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_52982){
var self__ = this;
var _52982__$1 = this;
return self__.meta52981;
}));

(cljs.core.async.t_cljs$core$async52980.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52980.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async52980.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52980.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async52980.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52980.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async52980.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta52981","meta52981",699757261,null)], null);
}));

(cljs.core.async.t_cljs$core$async52980.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async52980.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async52980");

(cljs.core.async.t_cljs$core$async52980.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async52980");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async52980.
 */
cljs.core.async.__GT_t_cljs$core$async52980 = (function cljs$core$async$__GT_t_cljs$core$async52980(f,ch,meta52981){
return (new cljs.core.async.t_cljs$core$async52980(f,ch,meta52981));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async52980(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async52989 = (function (p,ch,meta52990){
this.p = p;
this.ch = ch;
this.meta52990 = meta52990;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async52989.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_52991,meta52990__$1){
var self__ = this;
var _52991__$1 = this;
return (new cljs.core.async.t_cljs$core$async52989(self__.p,self__.ch,meta52990__$1));
}));

(cljs.core.async.t_cljs$core$async52989.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_52991){
var self__ = this;
var _52991__$1 = this;
return self__.meta52990;
}));

(cljs.core.async.t_cljs$core$async52989.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52989.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async52989.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async52989.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52989.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async52989.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52989.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async52989.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta52990","meta52990",-1356277021,null)], null);
}));

(cljs.core.async.t_cljs$core$async52989.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async52989.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async52989");

(cljs.core.async.t_cljs$core$async52989.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async52989");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async52989.
 */
cljs.core.async.__GT_t_cljs$core$async52989 = (function cljs$core$async$__GT_t_cljs$core$async52989(p,ch,meta52990){
return (new cljs.core.async.t_cljs$core$async52989(p,ch,meta52990));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async52989(p,ch,cljs.core.PersistentArrayMap.EMPTY));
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
var G__52998 = arguments.length;
switch (G__52998) {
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
var c__51332__auto___54280 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_53021){
var state_val_53022 = (state_53021[(1)]);
if((state_val_53022 === (7))){
var inst_53017 = (state_53021[(2)]);
var state_53021__$1 = state_53021;
var statearr_53025_54281 = state_53021__$1;
(statearr_53025_54281[(2)] = inst_53017);

(statearr_53025_54281[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53022 === (1))){
var state_53021__$1 = state_53021;
var statearr_53026_54282 = state_53021__$1;
(statearr_53026_54282[(2)] = null);

(statearr_53026_54282[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53022 === (4))){
var inst_53002 = (state_53021[(7)]);
var inst_53002__$1 = (state_53021[(2)]);
var inst_53004 = (inst_53002__$1 == null);
var state_53021__$1 = (function (){var statearr_53027 = state_53021;
(statearr_53027[(7)] = inst_53002__$1);

return statearr_53027;
})();
if(cljs.core.truth_(inst_53004)){
var statearr_53028_54285 = state_53021__$1;
(statearr_53028_54285[(1)] = (5));

} else {
var statearr_53029_54286 = state_53021__$1;
(statearr_53029_54286[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53022 === (6))){
var inst_53002 = (state_53021[(7)]);
var inst_53008 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_53002) : p.call(null,inst_53002));
var state_53021__$1 = state_53021;
if(cljs.core.truth_(inst_53008)){
var statearr_53030_54287 = state_53021__$1;
(statearr_53030_54287[(1)] = (8));

} else {
var statearr_53031_54288 = state_53021__$1;
(statearr_53031_54288[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53022 === (3))){
var inst_53019 = (state_53021[(2)]);
var state_53021__$1 = state_53021;
return cljs.core.async.impl.ioc_helpers.return_chan(state_53021__$1,inst_53019);
} else {
if((state_val_53022 === (2))){
var state_53021__$1 = state_53021;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_53021__$1,(4),ch);
} else {
if((state_val_53022 === (11))){
var inst_53011 = (state_53021[(2)]);
var state_53021__$1 = state_53021;
var statearr_53036_54290 = state_53021__$1;
(statearr_53036_54290[(2)] = inst_53011);

(statearr_53036_54290[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53022 === (9))){
var state_53021__$1 = state_53021;
var statearr_53037_54291 = state_53021__$1;
(statearr_53037_54291[(2)] = null);

(statearr_53037_54291[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53022 === (5))){
var inst_53006 = cljs.core.async.close_BANG_(out);
var state_53021__$1 = state_53021;
var statearr_53040_54292 = state_53021__$1;
(statearr_53040_54292[(2)] = inst_53006);

(statearr_53040_54292[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53022 === (10))){
var inst_53014 = (state_53021[(2)]);
var state_53021__$1 = (function (){var statearr_53041 = state_53021;
(statearr_53041[(8)] = inst_53014);

return statearr_53041;
})();
var statearr_53042_54297 = state_53021__$1;
(statearr_53042_54297[(2)] = null);

(statearr_53042_54297[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53022 === (8))){
var inst_53002 = (state_53021[(7)]);
var state_53021__$1 = state_53021;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_53021__$1,(11),out,inst_53002);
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
var cljs$core$async$state_machine__51260__auto__ = null;
var cljs$core$async$state_machine__51260__auto____0 = (function (){
var statearr_53043 = [null,null,null,null,null,null,null,null,null];
(statearr_53043[(0)] = cljs$core$async$state_machine__51260__auto__);

(statearr_53043[(1)] = (1));

return statearr_53043;
});
var cljs$core$async$state_machine__51260__auto____1 = (function (state_53021){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_53021);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e53051){var ex__51263__auto__ = e53051;
var statearr_53052_54301 = state_53021;
(statearr_53052_54301[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_53021[(4)]))){
var statearr_53053_54304 = state_53021;
(statearr_53053_54304[(1)] = cljs.core.first((state_53021[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__54305 = state_53021;
state_53021 = G__54305;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$state_machine__51260__auto__ = function(state_53021){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51260__auto____1.call(this,state_53021);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51260__auto____0;
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51260__auto____1;
return cljs$core$async$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_53055 = f__51333__auto__();
(statearr_53055[(6)] = c__51332__auto___54280);

return statearr_53055;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__53060 = arguments.length;
switch (G__53060) {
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
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_53151){
var state_val_53152 = (state_53151[(1)]);
if((state_val_53152 === (7))){
var inst_53147 = (state_53151[(2)]);
var state_53151__$1 = state_53151;
var statearr_53157_54311 = state_53151__$1;
(statearr_53157_54311[(2)] = inst_53147);

(statearr_53157_54311[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (20))){
var inst_53106 = (state_53151[(7)]);
var inst_53128 = (state_53151[(2)]);
var inst_53129 = cljs.core.next(inst_53106);
var inst_53091 = inst_53129;
var inst_53092 = null;
var inst_53093 = (0);
var inst_53094 = (0);
var state_53151__$1 = (function (){var statearr_53161 = state_53151;
(statearr_53161[(8)] = inst_53128);

(statearr_53161[(9)] = inst_53091);

(statearr_53161[(10)] = inst_53092);

(statearr_53161[(11)] = inst_53093);

(statearr_53161[(12)] = inst_53094);

return statearr_53161;
})();
var statearr_53162_54312 = state_53151__$1;
(statearr_53162_54312[(2)] = null);

(statearr_53162_54312[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (1))){
var state_53151__$1 = state_53151;
var statearr_53163_54313 = state_53151__$1;
(statearr_53163_54313[(2)] = null);

(statearr_53163_54313[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (4))){
var inst_53078 = (state_53151[(13)]);
var inst_53078__$1 = (state_53151[(2)]);
var inst_53079 = (inst_53078__$1 == null);
var state_53151__$1 = (function (){var statearr_53164 = state_53151;
(statearr_53164[(13)] = inst_53078__$1);

return statearr_53164;
})();
if(cljs.core.truth_(inst_53079)){
var statearr_53165_54314 = state_53151__$1;
(statearr_53165_54314[(1)] = (5));

} else {
var statearr_53167_54315 = state_53151__$1;
(statearr_53167_54315[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (15))){
var state_53151__$1 = state_53151;
var statearr_53171_54316 = state_53151__$1;
(statearr_53171_54316[(2)] = null);

(statearr_53171_54316[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (21))){
var state_53151__$1 = state_53151;
var statearr_53172_54317 = state_53151__$1;
(statearr_53172_54317[(2)] = null);

(statearr_53172_54317[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (13))){
var inst_53094 = (state_53151[(12)]);
var inst_53091 = (state_53151[(9)]);
var inst_53092 = (state_53151[(10)]);
var inst_53093 = (state_53151[(11)]);
var inst_53102 = (state_53151[(2)]);
var inst_53103 = (inst_53094 + (1));
var tmp53168 = inst_53092;
var tmp53169 = inst_53093;
var tmp53170 = inst_53091;
var inst_53091__$1 = tmp53170;
var inst_53092__$1 = tmp53168;
var inst_53093__$1 = tmp53169;
var inst_53094__$1 = inst_53103;
var state_53151__$1 = (function (){var statearr_53178 = state_53151;
(statearr_53178[(14)] = inst_53102);

(statearr_53178[(9)] = inst_53091__$1);

(statearr_53178[(10)] = inst_53092__$1);

(statearr_53178[(11)] = inst_53093__$1);

(statearr_53178[(12)] = inst_53094__$1);

return statearr_53178;
})();
var statearr_53179_54321 = state_53151__$1;
(statearr_53179_54321[(2)] = null);

(statearr_53179_54321[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (22))){
var state_53151__$1 = state_53151;
var statearr_53180_54322 = state_53151__$1;
(statearr_53180_54322[(2)] = null);

(statearr_53180_54322[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (6))){
var inst_53078 = (state_53151[(13)]);
var inst_53089 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_53078) : f.call(null,inst_53078));
var inst_53090 = cljs.core.seq(inst_53089);
var inst_53091 = inst_53090;
var inst_53092 = null;
var inst_53093 = (0);
var inst_53094 = (0);
var state_53151__$1 = (function (){var statearr_53192 = state_53151;
(statearr_53192[(9)] = inst_53091);

(statearr_53192[(10)] = inst_53092);

(statearr_53192[(11)] = inst_53093);

(statearr_53192[(12)] = inst_53094);

return statearr_53192;
})();
var statearr_53193_54325 = state_53151__$1;
(statearr_53193_54325[(2)] = null);

(statearr_53193_54325[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (17))){
var inst_53106 = (state_53151[(7)]);
var inst_53110 = cljs.core.chunk_first(inst_53106);
var inst_53111 = cljs.core.chunk_rest(inst_53106);
var inst_53112 = cljs.core.count(inst_53110);
var inst_53091 = inst_53111;
var inst_53092 = inst_53110;
var inst_53093 = inst_53112;
var inst_53094 = (0);
var state_53151__$1 = (function (){var statearr_53196 = state_53151;
(statearr_53196[(9)] = inst_53091);

(statearr_53196[(10)] = inst_53092);

(statearr_53196[(11)] = inst_53093);

(statearr_53196[(12)] = inst_53094);

return statearr_53196;
})();
var statearr_53199_54326 = state_53151__$1;
(statearr_53199_54326[(2)] = null);

(statearr_53199_54326[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (3))){
var inst_53149 = (state_53151[(2)]);
var state_53151__$1 = state_53151;
return cljs.core.async.impl.ioc_helpers.return_chan(state_53151__$1,inst_53149);
} else {
if((state_val_53152 === (12))){
var inst_53137 = (state_53151[(2)]);
var state_53151__$1 = state_53151;
var statearr_53201_54331 = state_53151__$1;
(statearr_53201_54331[(2)] = inst_53137);

(statearr_53201_54331[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (2))){
var state_53151__$1 = state_53151;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_53151__$1,(4),in$);
} else {
if((state_val_53152 === (23))){
var inst_53145 = (state_53151[(2)]);
var state_53151__$1 = state_53151;
var statearr_53218_54332 = state_53151__$1;
(statearr_53218_54332[(2)] = inst_53145);

(statearr_53218_54332[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (19))){
var inst_53132 = (state_53151[(2)]);
var state_53151__$1 = state_53151;
var statearr_53221_54333 = state_53151__$1;
(statearr_53221_54333[(2)] = inst_53132);

(statearr_53221_54333[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (11))){
var inst_53091 = (state_53151[(9)]);
var inst_53106 = (state_53151[(7)]);
var inst_53106__$1 = cljs.core.seq(inst_53091);
var state_53151__$1 = (function (){var statearr_53251 = state_53151;
(statearr_53251[(7)] = inst_53106__$1);

return statearr_53251;
})();
if(inst_53106__$1){
var statearr_53252_54334 = state_53151__$1;
(statearr_53252_54334[(1)] = (14));

} else {
var statearr_53253_54335 = state_53151__$1;
(statearr_53253_54335[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (9))){
var inst_53139 = (state_53151[(2)]);
var inst_53140 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_53151__$1 = (function (){var statearr_53254 = state_53151;
(statearr_53254[(15)] = inst_53139);

return statearr_53254;
})();
if(cljs.core.truth_(inst_53140)){
var statearr_53255_54336 = state_53151__$1;
(statearr_53255_54336[(1)] = (21));

} else {
var statearr_53256_54337 = state_53151__$1;
(statearr_53256_54337[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (5))){
var inst_53083 = cljs.core.async.close_BANG_(out);
var state_53151__$1 = state_53151;
var statearr_53257_54338 = state_53151__$1;
(statearr_53257_54338[(2)] = inst_53083);

(statearr_53257_54338[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (14))){
var inst_53106 = (state_53151[(7)]);
var inst_53108 = cljs.core.chunked_seq_QMARK_(inst_53106);
var state_53151__$1 = state_53151;
if(inst_53108){
var statearr_53260_54339 = state_53151__$1;
(statearr_53260_54339[(1)] = (17));

} else {
var statearr_53261_54340 = state_53151__$1;
(statearr_53261_54340[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (16))){
var inst_53135 = (state_53151[(2)]);
var state_53151__$1 = state_53151;
var statearr_53262_54341 = state_53151__$1;
(statearr_53262_54341[(2)] = inst_53135);

(statearr_53262_54341[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53152 === (10))){
var inst_53092 = (state_53151[(10)]);
var inst_53094 = (state_53151[(12)]);
var inst_53100 = cljs.core._nth(inst_53092,inst_53094);
var state_53151__$1 = state_53151;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_53151__$1,(13),out,inst_53100);
} else {
if((state_val_53152 === (18))){
var inst_53106 = (state_53151[(7)]);
var inst_53116 = cljs.core.first(inst_53106);
var state_53151__$1 = state_53151;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_53151__$1,(20),out,inst_53116);
} else {
if((state_val_53152 === (8))){
var inst_53094 = (state_53151[(12)]);
var inst_53093 = (state_53151[(11)]);
var inst_53096 = (inst_53094 < inst_53093);
var inst_53097 = inst_53096;
var state_53151__$1 = state_53151;
if(cljs.core.truth_(inst_53097)){
var statearr_53265_54345 = state_53151__$1;
(statearr_53265_54345[(1)] = (10));

} else {
var statearr_53266_54346 = state_53151__$1;
(statearr_53266_54346[(1)] = (11));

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
var cljs$core$async$mapcat_STAR__$_state_machine__51260__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__51260__auto____0 = (function (){
var statearr_53269 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_53269[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__51260__auto__);

(statearr_53269[(1)] = (1));

return statearr_53269;
});
var cljs$core$async$mapcat_STAR__$_state_machine__51260__auto____1 = (function (state_53151){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_53151);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e53279){var ex__51263__auto__ = e53279;
var statearr_53280_54354 = state_53151;
(statearr_53280_54354[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_53151[(4)]))){
var statearr_53281_54355 = state_53151;
(statearr_53281_54355[(1)] = cljs.core.first((state_53151[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__54360 = state_53151;
state_53151 = G__54360;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__51260__auto__ = function(state_53151){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__51260__auto____1.call(this,state_53151);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__51260__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__51260__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_53282 = f__51333__auto__();
(statearr_53282[(6)] = c__51332__auto__);

return statearr_53282;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__53285 = arguments.length;
switch (G__53285) {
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
var G__53288 = arguments.length;
switch (G__53288) {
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
var G__53291 = arguments.length;
switch (G__53291) {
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
var c__51332__auto___54365 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_53321){
var state_val_53322 = (state_53321[(1)]);
if((state_val_53322 === (7))){
var inst_53315 = (state_53321[(2)]);
var state_53321__$1 = state_53321;
var statearr_53324_54366 = state_53321__$1;
(statearr_53324_54366[(2)] = inst_53315);

(statearr_53324_54366[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53322 === (1))){
var inst_53296 = null;
var state_53321__$1 = (function (){var statearr_53325 = state_53321;
(statearr_53325[(7)] = inst_53296);

return statearr_53325;
})();
var statearr_53326_54367 = state_53321__$1;
(statearr_53326_54367[(2)] = null);

(statearr_53326_54367[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53322 === (4))){
var inst_53299 = (state_53321[(8)]);
var inst_53299__$1 = (state_53321[(2)]);
var inst_53301 = (inst_53299__$1 == null);
var inst_53302 = cljs.core.not(inst_53301);
var state_53321__$1 = (function (){var statearr_53327 = state_53321;
(statearr_53327[(8)] = inst_53299__$1);

return statearr_53327;
})();
if(inst_53302){
var statearr_53328_54368 = state_53321__$1;
(statearr_53328_54368[(1)] = (5));

} else {
var statearr_53329_54369 = state_53321__$1;
(statearr_53329_54369[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53322 === (6))){
var state_53321__$1 = state_53321;
var statearr_53331_54370 = state_53321__$1;
(statearr_53331_54370[(2)] = null);

(statearr_53331_54370[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53322 === (3))){
var inst_53317 = (state_53321[(2)]);
var inst_53318 = cljs.core.async.close_BANG_(out);
var state_53321__$1 = (function (){var statearr_53333 = state_53321;
(statearr_53333[(9)] = inst_53317);

return statearr_53333;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_53321__$1,inst_53318);
} else {
if((state_val_53322 === (2))){
var state_53321__$1 = state_53321;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_53321__$1,(4),ch);
} else {
if((state_val_53322 === (11))){
var inst_53299 = (state_53321[(8)]);
var inst_53309 = (state_53321[(2)]);
var inst_53296 = inst_53299;
var state_53321__$1 = (function (){var statearr_53335 = state_53321;
(statearr_53335[(10)] = inst_53309);

(statearr_53335[(7)] = inst_53296);

return statearr_53335;
})();
var statearr_53336_54373 = state_53321__$1;
(statearr_53336_54373[(2)] = null);

(statearr_53336_54373[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53322 === (9))){
var inst_53299 = (state_53321[(8)]);
var state_53321__$1 = state_53321;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_53321__$1,(11),out,inst_53299);
} else {
if((state_val_53322 === (5))){
var inst_53299 = (state_53321[(8)]);
var inst_53296 = (state_53321[(7)]);
var inst_53304 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_53299,inst_53296);
var state_53321__$1 = state_53321;
if(inst_53304){
var statearr_53338_54374 = state_53321__$1;
(statearr_53338_54374[(1)] = (8));

} else {
var statearr_53339_54375 = state_53321__$1;
(statearr_53339_54375[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53322 === (10))){
var inst_53312 = (state_53321[(2)]);
var state_53321__$1 = state_53321;
var statearr_53341_54378 = state_53321__$1;
(statearr_53341_54378[(2)] = inst_53312);

(statearr_53341_54378[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53322 === (8))){
var inst_53296 = (state_53321[(7)]);
var tmp53337 = inst_53296;
var inst_53296__$1 = tmp53337;
var state_53321__$1 = (function (){var statearr_53342 = state_53321;
(statearr_53342[(7)] = inst_53296__$1);

return statearr_53342;
})();
var statearr_53343_54379 = state_53321__$1;
(statearr_53343_54379[(2)] = null);

(statearr_53343_54379[(1)] = (2));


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
var cljs$core$async$state_machine__51260__auto__ = null;
var cljs$core$async$state_machine__51260__auto____0 = (function (){
var statearr_53344 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_53344[(0)] = cljs$core$async$state_machine__51260__auto__);

(statearr_53344[(1)] = (1));

return statearr_53344;
});
var cljs$core$async$state_machine__51260__auto____1 = (function (state_53321){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_53321);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e53346){var ex__51263__auto__ = e53346;
var statearr_53347_54384 = state_53321;
(statearr_53347_54384[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_53321[(4)]))){
var statearr_53348_54385 = state_53321;
(statearr_53348_54385[(1)] = cljs.core.first((state_53321[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__54388 = state_53321;
state_53321 = G__54388;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$state_machine__51260__auto__ = function(state_53321){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51260__auto____1.call(this,state_53321);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51260__auto____0;
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51260__auto____1;
return cljs$core$async$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_53349 = f__51333__auto__();
(statearr_53349[(6)] = c__51332__auto___54365);

return statearr_53349;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__53353 = arguments.length;
switch (G__53353) {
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
var c__51332__auto___54394 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_53396){
var state_val_53397 = (state_53396[(1)]);
if((state_val_53397 === (7))){
var inst_53392 = (state_53396[(2)]);
var state_53396__$1 = state_53396;
var statearr_53400_54395 = state_53396__$1;
(statearr_53400_54395[(2)] = inst_53392);

(statearr_53400_54395[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53397 === (1))){
var inst_53357 = (new Array(n));
var inst_53358 = inst_53357;
var inst_53359 = (0);
var state_53396__$1 = (function (){var statearr_53403 = state_53396;
(statearr_53403[(7)] = inst_53358);

(statearr_53403[(8)] = inst_53359);

return statearr_53403;
})();
var statearr_53404_54396 = state_53396__$1;
(statearr_53404_54396[(2)] = null);

(statearr_53404_54396[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53397 === (4))){
var inst_53362 = (state_53396[(9)]);
var inst_53362__$1 = (state_53396[(2)]);
var inst_53364 = (inst_53362__$1 == null);
var inst_53365 = cljs.core.not(inst_53364);
var state_53396__$1 = (function (){var statearr_53405 = state_53396;
(statearr_53405[(9)] = inst_53362__$1);

return statearr_53405;
})();
if(inst_53365){
var statearr_53406_54397 = state_53396__$1;
(statearr_53406_54397[(1)] = (5));

} else {
var statearr_53407_54398 = state_53396__$1;
(statearr_53407_54398[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53397 === (15))){
var inst_53385 = (state_53396[(2)]);
var state_53396__$1 = state_53396;
var statearr_53408_54400 = state_53396__$1;
(statearr_53408_54400[(2)] = inst_53385);

(statearr_53408_54400[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53397 === (13))){
var state_53396__$1 = state_53396;
var statearr_53409_54401 = state_53396__$1;
(statearr_53409_54401[(2)] = null);

(statearr_53409_54401[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53397 === (6))){
var inst_53359 = (state_53396[(8)]);
var inst_53381 = (inst_53359 > (0));
var state_53396__$1 = state_53396;
if(cljs.core.truth_(inst_53381)){
var statearr_53410_54404 = state_53396__$1;
(statearr_53410_54404[(1)] = (12));

} else {
var statearr_53411_54405 = state_53396__$1;
(statearr_53411_54405[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53397 === (3))){
var inst_53394 = (state_53396[(2)]);
var state_53396__$1 = state_53396;
return cljs.core.async.impl.ioc_helpers.return_chan(state_53396__$1,inst_53394);
} else {
if((state_val_53397 === (12))){
var inst_53358 = (state_53396[(7)]);
var inst_53383 = cljs.core.vec(inst_53358);
var state_53396__$1 = state_53396;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_53396__$1,(15),out,inst_53383);
} else {
if((state_val_53397 === (2))){
var state_53396__$1 = state_53396;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_53396__$1,(4),ch);
} else {
if((state_val_53397 === (11))){
var inst_53375 = (state_53396[(2)]);
var inst_53376 = (new Array(n));
var inst_53358 = inst_53376;
var inst_53359 = (0);
var state_53396__$1 = (function (){var statearr_53413 = state_53396;
(statearr_53413[(10)] = inst_53375);

(statearr_53413[(7)] = inst_53358);

(statearr_53413[(8)] = inst_53359);

return statearr_53413;
})();
var statearr_53414_54410 = state_53396__$1;
(statearr_53414_54410[(2)] = null);

(statearr_53414_54410[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53397 === (9))){
var inst_53358 = (state_53396[(7)]);
var inst_53373 = cljs.core.vec(inst_53358);
var state_53396__$1 = state_53396;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_53396__$1,(11),out,inst_53373);
} else {
if((state_val_53397 === (5))){
var inst_53358 = (state_53396[(7)]);
var inst_53359 = (state_53396[(8)]);
var inst_53362 = (state_53396[(9)]);
var inst_53368 = (state_53396[(11)]);
var inst_53367 = (inst_53358[inst_53359] = inst_53362);
var inst_53368__$1 = (inst_53359 + (1));
var inst_53369 = (inst_53368__$1 < n);
var state_53396__$1 = (function (){var statearr_53418 = state_53396;
(statearr_53418[(12)] = inst_53367);

(statearr_53418[(11)] = inst_53368__$1);

return statearr_53418;
})();
if(cljs.core.truth_(inst_53369)){
var statearr_53419_54411 = state_53396__$1;
(statearr_53419_54411[(1)] = (8));

} else {
var statearr_53422_54412 = state_53396__$1;
(statearr_53422_54412[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53397 === (14))){
var inst_53388 = (state_53396[(2)]);
var inst_53390 = cljs.core.async.close_BANG_(out);
var state_53396__$1 = (function (){var statearr_53426 = state_53396;
(statearr_53426[(13)] = inst_53388);

return statearr_53426;
})();
var statearr_53427_54413 = state_53396__$1;
(statearr_53427_54413[(2)] = inst_53390);

(statearr_53427_54413[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53397 === (10))){
var inst_53379 = (state_53396[(2)]);
var state_53396__$1 = state_53396;
var statearr_53428_54414 = state_53396__$1;
(statearr_53428_54414[(2)] = inst_53379);

(statearr_53428_54414[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53397 === (8))){
var inst_53358 = (state_53396[(7)]);
var inst_53368 = (state_53396[(11)]);
var tmp53423 = inst_53358;
var inst_53358__$1 = tmp53423;
var inst_53359 = inst_53368;
var state_53396__$1 = (function (){var statearr_53430 = state_53396;
(statearr_53430[(7)] = inst_53358__$1);

(statearr_53430[(8)] = inst_53359);

return statearr_53430;
})();
var statearr_53431_54417 = state_53396__$1;
(statearr_53431_54417[(2)] = null);

(statearr_53431_54417[(1)] = (2));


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
var cljs$core$async$state_machine__51260__auto__ = null;
var cljs$core$async$state_machine__51260__auto____0 = (function (){
var statearr_53433 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_53433[(0)] = cljs$core$async$state_machine__51260__auto__);

(statearr_53433[(1)] = (1));

return statearr_53433;
});
var cljs$core$async$state_machine__51260__auto____1 = (function (state_53396){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_53396);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e53434){var ex__51263__auto__ = e53434;
var statearr_53435_54419 = state_53396;
(statearr_53435_54419[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_53396[(4)]))){
var statearr_53436_54423 = state_53396;
(statearr_53436_54423[(1)] = cljs.core.first((state_53396[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__54424 = state_53396;
state_53396 = G__54424;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$state_machine__51260__auto__ = function(state_53396){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51260__auto____1.call(this,state_53396);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51260__auto____0;
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51260__auto____1;
return cljs$core$async$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_53438 = f__51333__auto__();
(statearr_53438[(6)] = c__51332__auto___54394);

return statearr_53438;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__53441 = arguments.length;
switch (G__53441) {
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
var c__51332__auto___54426 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_53489){
var state_val_53490 = (state_53489[(1)]);
if((state_val_53490 === (7))){
var inst_53484 = (state_53489[(2)]);
var state_53489__$1 = state_53489;
var statearr_53493_54427 = state_53489__$1;
(statearr_53493_54427[(2)] = inst_53484);

(statearr_53493_54427[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53490 === (1))){
var inst_53444 = [];
var inst_53445 = inst_53444;
var inst_53446 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_53489__$1 = (function (){var statearr_53494 = state_53489;
(statearr_53494[(7)] = inst_53445);

(statearr_53494[(8)] = inst_53446);

return statearr_53494;
})();
var statearr_53495_54430 = state_53489__$1;
(statearr_53495_54430[(2)] = null);

(statearr_53495_54430[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53490 === (4))){
var inst_53449 = (state_53489[(9)]);
var inst_53449__$1 = (state_53489[(2)]);
var inst_53450 = (inst_53449__$1 == null);
var inst_53451 = cljs.core.not(inst_53450);
var state_53489__$1 = (function (){var statearr_53496 = state_53489;
(statearr_53496[(9)] = inst_53449__$1);

return statearr_53496;
})();
if(inst_53451){
var statearr_53497_54431 = state_53489__$1;
(statearr_53497_54431[(1)] = (5));

} else {
var statearr_53498_54432 = state_53489__$1;
(statearr_53498_54432[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53490 === (15))){
var inst_53445 = (state_53489[(7)]);
var inst_53476 = cljs.core.vec(inst_53445);
var state_53489__$1 = state_53489;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_53489__$1,(18),out,inst_53476);
} else {
if((state_val_53490 === (13))){
var inst_53471 = (state_53489[(2)]);
var state_53489__$1 = state_53489;
var statearr_53499_54433 = state_53489__$1;
(statearr_53499_54433[(2)] = inst_53471);

(statearr_53499_54433[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53490 === (6))){
var inst_53445 = (state_53489[(7)]);
var inst_53473 = inst_53445.length;
var inst_53474 = (inst_53473 > (0));
var state_53489__$1 = state_53489;
if(cljs.core.truth_(inst_53474)){
var statearr_53500_54434 = state_53489__$1;
(statearr_53500_54434[(1)] = (15));

} else {
var statearr_53501_54435 = state_53489__$1;
(statearr_53501_54435[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53490 === (17))){
var inst_53481 = (state_53489[(2)]);
var inst_53482 = cljs.core.async.close_BANG_(out);
var state_53489__$1 = (function (){var statearr_53502 = state_53489;
(statearr_53502[(10)] = inst_53481);

return statearr_53502;
})();
var statearr_53504_54437 = state_53489__$1;
(statearr_53504_54437[(2)] = inst_53482);

(statearr_53504_54437[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53490 === (3))){
var inst_53486 = (state_53489[(2)]);
var state_53489__$1 = state_53489;
return cljs.core.async.impl.ioc_helpers.return_chan(state_53489__$1,inst_53486);
} else {
if((state_val_53490 === (12))){
var inst_53445 = (state_53489[(7)]);
var inst_53464 = cljs.core.vec(inst_53445);
var state_53489__$1 = state_53489;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_53489__$1,(14),out,inst_53464);
} else {
if((state_val_53490 === (2))){
var state_53489__$1 = state_53489;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_53489__$1,(4),ch);
} else {
if((state_val_53490 === (11))){
var inst_53445 = (state_53489[(7)]);
var inst_53449 = (state_53489[(9)]);
var inst_53453 = (state_53489[(11)]);
var inst_53461 = inst_53445.push(inst_53449);
var tmp53505 = inst_53445;
var inst_53445__$1 = tmp53505;
var inst_53446 = inst_53453;
var state_53489__$1 = (function (){var statearr_53509 = state_53489;
(statearr_53509[(12)] = inst_53461);

(statearr_53509[(7)] = inst_53445__$1);

(statearr_53509[(8)] = inst_53446);

return statearr_53509;
})();
var statearr_53510_54438 = state_53489__$1;
(statearr_53510_54438[(2)] = null);

(statearr_53510_54438[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53490 === (9))){
var inst_53446 = (state_53489[(8)]);
var inst_53457 = cljs.core.keyword_identical_QMARK_(inst_53446,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_53489__$1 = state_53489;
var statearr_53512_54440 = state_53489__$1;
(statearr_53512_54440[(2)] = inst_53457);

(statearr_53512_54440[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53490 === (5))){
var inst_53449 = (state_53489[(9)]);
var inst_53453 = (state_53489[(11)]);
var inst_53446 = (state_53489[(8)]);
var inst_53454 = (state_53489[(13)]);
var inst_53453__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_53449) : f.call(null,inst_53449));
var inst_53454__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_53453__$1,inst_53446);
var state_53489__$1 = (function (){var statearr_53515 = state_53489;
(statearr_53515[(11)] = inst_53453__$1);

(statearr_53515[(13)] = inst_53454__$1);

return statearr_53515;
})();
if(inst_53454__$1){
var statearr_53517_54441 = state_53489__$1;
(statearr_53517_54441[(1)] = (8));

} else {
var statearr_53518_54442 = state_53489__$1;
(statearr_53518_54442[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53490 === (14))){
var inst_53449 = (state_53489[(9)]);
var inst_53453 = (state_53489[(11)]);
var inst_53466 = (state_53489[(2)]);
var inst_53467 = [];
var inst_53468 = inst_53467.push(inst_53449);
var inst_53445 = inst_53467;
var inst_53446 = inst_53453;
var state_53489__$1 = (function (){var statearr_53519 = state_53489;
(statearr_53519[(14)] = inst_53466);

(statearr_53519[(15)] = inst_53468);

(statearr_53519[(7)] = inst_53445);

(statearr_53519[(8)] = inst_53446);

return statearr_53519;
})();
var statearr_53520_54443 = state_53489__$1;
(statearr_53520_54443[(2)] = null);

(statearr_53520_54443[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53490 === (16))){
var state_53489__$1 = state_53489;
var statearr_53521_54444 = state_53489__$1;
(statearr_53521_54444[(2)] = null);

(statearr_53521_54444[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53490 === (10))){
var inst_53459 = (state_53489[(2)]);
var state_53489__$1 = state_53489;
if(cljs.core.truth_(inst_53459)){
var statearr_53522_54445 = state_53489__$1;
(statearr_53522_54445[(1)] = (11));

} else {
var statearr_53523_54446 = state_53489__$1;
(statearr_53523_54446[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53490 === (18))){
var inst_53478 = (state_53489[(2)]);
var state_53489__$1 = state_53489;
var statearr_53524_54448 = state_53489__$1;
(statearr_53524_54448[(2)] = inst_53478);

(statearr_53524_54448[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_53490 === (8))){
var inst_53454 = (state_53489[(13)]);
var state_53489__$1 = state_53489;
var statearr_53525_54451 = state_53489__$1;
(statearr_53525_54451[(2)] = inst_53454);

(statearr_53525_54451[(1)] = (10));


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
var cljs$core$async$state_machine__51260__auto__ = null;
var cljs$core$async$state_machine__51260__auto____0 = (function (){
var statearr_53527 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_53527[(0)] = cljs$core$async$state_machine__51260__auto__);

(statearr_53527[(1)] = (1));

return statearr_53527;
});
var cljs$core$async$state_machine__51260__auto____1 = (function (state_53489){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_53489);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e53528){var ex__51263__auto__ = e53528;
var statearr_53529_54452 = state_53489;
(statearr_53529_54452[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_53489[(4)]))){
var statearr_53531_54453 = state_53489;
(statearr_53531_54453[(1)] = cljs.core.first((state_53489[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__54454 = state_53489;
state_53489 = G__54454;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
cljs$core$async$state_machine__51260__auto__ = function(state_53489){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__51260__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__51260__auto____1.call(this,state_53489);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__51260__auto____0;
cljs$core$async$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__51260__auto____1;
return cljs$core$async$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_53534 = f__51333__auto__();
(statearr_53534[(6)] = c__51332__auto___54426);

return statearr_53534;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
