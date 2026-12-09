import "./cljs_env.js";
import "./cljs.core.js";
import "./cljs.core.async.js";
import "./cognitect.transit.js";
goog.provide('bb_web_ds_tools.utils.worker');
bb_web_ds_tools.utils.worker.shared_reader = cognitect.transit.reader.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"json","json",1279968570));
bb_web_ds_tools.utils.worker.shared_writer = cognitect.transit.writer.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"json","json",1279968570));
bb_web_ds_tools.utils.worker.handle_message = (function bb_web_ds_tools$utils$worker$handle_message(reader,on_message,out_chan,e){
var data = cognitect.transit.read(reader,e.data);
if(cljs.core.truth_(on_message)){
return (on_message.cljs$core$IFn$_invoke$arity$1 ? on_message.cljs$core$IFn$_invoke$arity$1(data) : on_message.call(null,data));
} else {
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(out_chan,data);
}
});
bb_web_ds_tools.utils.worker.handle_error = (function bb_web_ds_tools$utils$worker$handle_error(on_message,out_chan,e){
var err = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"text","text",-1790561697),(""+"Worker Error: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e.message))], null);
console.error("Worker Error",e);

if(cljs.core.truth_(on_message)){
return (on_message.cljs$core$IFn$_invoke$arity$1 ? on_message.cljs$core$IFn$_invoke$arity$1(err) : on_message.call(null,err));
} else {
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(out_chan,err);
}
});
/**
 * Creates a web worker from the given URL.
 * If on-message is provided, it is called with each message.
 * Returns a map with the worker instance and optionally a channel if no callback provided.
 */
bb_web_ds_tools.utils.worker.create_worker = (function bb_web_ds_tools$utils$worker$create_worker(var_args){
var G__55121 = arguments.length;
switch (G__55121) {
case 1:
return bb_web_ds_tools.utils.worker.create_worker.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.utils.worker.create_worker.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.utils.worker.create_worker.cljs$core$IFn$_invoke$arity$1 = (function (url){
return bb_web_ds_tools.utils.worker.create_worker.cljs$core$IFn$_invoke$arity$2(url,null);
}));

(bb_web_ds_tools.utils.worker.create_worker.cljs$core$IFn$_invoke$arity$2 = (function (url,on_message){
var worker = (new Worker(url));
var out_chan = (cljs.core.truth_(on_message)?null:cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0());
(worker.onmessage = (function (p1__55118_SHARP_){
return bb_web_ds_tools.utils.worker.handle_message(bb_web_ds_tools.utils.worker.shared_reader,on_message,out_chan,p1__55118_SHARP_);
}));

(worker.onerror = (function (p1__55119_SHARP_){
return bb_web_ds_tools.utils.worker.handle_error(on_message,out_chan,p1__55119_SHARP_);
}));

var G__55122 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"worker","worker",938239996),worker], null);
if(cljs.core.truth_(out_chan)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__55122,new cljs.core.Keyword(null,"out-chan","out-chan",384315017),out_chan);
} else {
return G__55122;
}
}));

(bb_web_ds_tools.utils.worker.create_worker.cljs$lang$maxFixedArity = 2);

/**
 * Updates the message handler for an existing worker.
 */
bb_web_ds_tools.utils.worker.set_handler = (function bb_web_ds_tools$utils$worker$set_handler(p__55131,on_message){
var map__55132 = p__55131;
var map__55132__$1 = cljs.core.__destructure_map(map__55132);
var worker = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__55132__$1,new cljs.core.Keyword(null,"worker","worker",938239996));
var out_chan = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__55132__$1,new cljs.core.Keyword(null,"out-chan","out-chan",384315017));
if(cljs.core.truth_(out_chan)){
cljs.core.async.close_BANG_(out_chan);
} else {
}

(worker.onmessage = (function (p1__55129_SHARP_){
return bb_web_ds_tools.utils.worker.handle_message(bb_web_ds_tools.utils.worker.shared_reader,on_message,null,p1__55129_SHARP_);
}));

return (worker.onerror = (function (p1__55130_SHARP_){
return bb_web_ds_tools.utils.worker.handle_error(on_message,null,p1__55130_SHARP_);
}));
});
/**
 * Sends a message to the worker.
 */
bb_web_ds_tools.utils.worker.post_message = (function bb_web_ds_tools$utils$worker$post_message(p__55133,message){
var map__55134 = p__55133;
var map__55134__$1 = cljs.core.__destructure_map(map__55134);
var worker = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__55134__$1,new cljs.core.Keyword(null,"worker","worker",938239996));
return worker.postMessage(cognitect.transit.write(bb_web_ds_tools.utils.worker.shared_writer,message));
});
/**
 * Terminates the worker.
 */
bb_web_ds_tools.utils.worker.terminate = (function bb_web_ds_tools$utils$worker$terminate(p__55135){
var map__55136 = p__55135;
var map__55136__$1 = cljs.core.__destructure_map(map__55136);
var worker = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__55136__$1,new cljs.core.Keyword(null,"worker","worker",938239996));
var out_chan = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__55136__$1,new cljs.core.Keyword(null,"out-chan","out-chan",384315017));
worker.terminate();

if(cljs.core.truth_(out_chan)){
return cljs.core.async.close_BANG_(out_chan);
} else {
return null;
}
});

//# sourceMappingURL=bb_web_ds_tools.utils.worker.js.map
