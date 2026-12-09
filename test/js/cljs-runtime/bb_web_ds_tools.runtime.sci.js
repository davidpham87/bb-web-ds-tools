import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.utils.worker.js";
import "./bb_web_ds_tools.views.datasets.js";
import "./portal.web.js";
import "./sci.core.js";
import "./cljs.tools.reader.js";
import "./cljs.tools.reader.reader_types.js";
import "./re_frame.core.js";
goog.provide('bb_web_ds_tools.runtime.sci');
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.runtime !== 'undefined') && (typeof bb_web_ds_tools.runtime.sci !== 'undefined') && (typeof bb_web_ds_tools.runtime.sci.sci_worker !== 'undefined')){
} else {
bb_web_ds_tools.runtime.sci.sci_worker = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
/**
 * Handles system-level SCI worker messages (:dispatch, :patch-datasets).
 * Returns true if handled.
 */
bb_web_ds_tools.runtime.sci.handle_system_message = (function bb_web_ds_tools$runtime$sci$handle_system_message(p__59803){
var map__59804 = p__59803;
var map__59804__$1 = cljs.core.__destructure_map(map__59804);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59804__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var event = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59804__$1,new cljs.core.Keyword(null,"event","event",301435442));
var patch = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59804__$1,new cljs.core.Keyword(null,"patch","patch",380775109));
var removed = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__59804__$1,new cljs.core.Keyword(null,"removed","removed",609626430));
var G__59806 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(type);
var G__59806__$1 = (((G__59806 instanceof cljs.core.Keyword))?G__59806.fqn:null);
switch (G__59806__$1) {
case "dispatch":
re_frame.core.dispatch(event);

return true;

break;
case "patch-datasets":
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","patch-datasets","bb-web-ds-tools.views.datasets/patch-datasets",-67060040),patch,removed], null));

return true;

break;
default:
return false;

}
});
bb_web_ds_tools.runtime.sci.compose_handler = (function bb_web_ds_tools$runtime$sci$compose_handler(on_message){
return (function (msg){
if(cljs.core.truth_(bb_web_ds_tools.runtime.sci.handle_system_message(msg))){
return null;
} else {
if(cljs.core.truth_(on_message)){
return (on_message.cljs$core$IFn$_invoke$arity$1 ? on_message.cljs$core$IFn$_invoke$arity$1(msg) : on_message.call(null,msg));
} else {
return console.warn("Unknown worker msg:",msg);
}
}
});
});
/**
 * Subscribes to datasets changes and sends them to the worker.
 */
bb_web_ds_tools.runtime.sci.sync_datasets_BANG_ = (function bb_web_ds_tools$runtime$sci$sync_datasets_BANG_(){
var datasets_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","items","bb-web-ds-tools.views.datasets/items",-2099094664)], null));
cljs.core.add_watch(datasets_sub,new cljs.core.Keyword(null,"sci-worker-sync","sci-worker-sync",1496434447),(function (_,___$1,___$2,new_val){
if(cljs.core.truth_(cljs.core.deref(bb_web_ds_tools.runtime.sci.sci_worker))){
return bb_web_ds_tools.utils.worker.post_message(cljs.core.deref(bb_web_ds_tools.runtime.sci.sci_worker),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"update-datasets",new cljs.core.Keyword(null,"datasets","datasets",1896364419),new_val], null));
} else {
return null;
}
}));

if(cljs.core.truth_(cljs.core.deref(bb_web_ds_tools.runtime.sci.sci_worker))){
return bb_web_ds_tools.utils.worker.post_message(cljs.core.deref(bb_web_ds_tools.runtime.sci.sci_worker),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"update-datasets",new cljs.core.Keyword(null,"datasets","datasets",1896364419),cljs.core.deref(datasets_sub)], null));
} else {
return null;
}
});
/**
 * Initializes the SCI worker if it hasn't been initialized yet, or updates its
 * composed message handler without dropping system messages.
 * 
 *   Args:
 *  on-message (fn, optional): Custom message handler for view-level messages.
 * 
 *   Returns:
 *  nil: Sets the global sci-worker atom.
 */
bb_web_ds_tools.runtime.sci.init_BANG_ = (function bb_web_ds_tools$runtime$sci$init_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___59874 = arguments.length;
var i__5898__auto___59875 = (0);
while(true){
if((i__5898__auto___59875 < len__5897__auto___59874)){
args__5903__auto__.push((arguments[i__5898__auto___59875]));

var G__59876 = (i__5898__auto___59875 + (1));
i__5898__auto___59875 = G__59876;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return bb_web_ds_tools.runtime.sci.init_BANG_.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(bb_web_ds_tools.runtime.sci.init_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (p__59851){
var vec__59852 = p__59851;
var on_message = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__59852,(0),null);
var handler = bb_web_ds_tools.runtime.sci.compose_handler(on_message);
if(cljs.core.not(cljs.core.deref(bb_web_ds_tools.runtime.sci.sci_worker))){
cljs.core.reset_BANG_(bb_web_ds_tools.runtime.sci.sci_worker,bb_web_ds_tools.utils.worker.create_worker.cljs$core$IFn$_invoke$arity$2("js/compiled/sci-worker.js",handler));

return bb_web_ds_tools.runtime.sci.sync_datasets_BANG_();
} else {
if(cljs.core.truth_(on_message)){
return bb_web_ds_tools.utils.worker.set_handler(cljs.core.deref(bb_web_ds_tools.runtime.sci.sci_worker),handler);
} else {
return null;
}
}
}));

(bb_web_ds_tools.runtime.sci.init_BANG_.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(bb_web_ds_tools.runtime.sci.init_BANG_.cljs$lang$applyTo = (function (seq59850){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq59850));
}));

/**
 * Evaluates Clojure code in the SCI worker.
 * 
 *   Args:
 *  code (string): The Clojure source code to evaluate.
 * 
 *   Returns:
 *  nil: Posts a message to the worker.
 */
bb_web_ds_tools.runtime.sci.eval_in_worker = (function bb_web_ds_tools$runtime$sci$eval_in_worker(code){
bb_web_ds_tools.runtime.sci.init_BANG_();

return bb_web_ds_tools.utils.worker.post_message(cljs.core.deref(bb_web_ds_tools.runtime.sci.sci_worker),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"eval",new cljs.core.Keyword(null,"code","code",1586293142),code], null));
});
bb_web_ds_tools.runtime.sci.sci_ctx = sci.core.init(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"clojure.core","clojure.core",-189332625,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Symbol(null,"println","println",-733595439,null),(function() { 
var G__59897__delegate = function (args){
return portal.web.submit(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"stdout","stdout",-531490018),new cljs.core.Keyword(null,"text","text",-1790561697),cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.interpose.cljs$core$IFn$_invoke$arity$2(" ",args))], null));
};
var G__59897 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__59898__i = 0, G__59898__a = new Array(arguments.length -  0);
while (G__59898__i < G__59898__a.length) {G__59898__a[G__59898__i] = arguments[G__59898__i + 0]; ++G__59898__i;}
  args = new cljs.core.IndexedSeq(G__59898__a,0,null);
} 
return G__59897__delegate.call(this,args);};
G__59897.cljs$lang$maxFixedArity = 0;
G__59897.cljs$lang$applyTo = (function (arglist__59899){
var args = cljs.core.seq(arglist__59899);
return G__59897__delegate(args);
});
G__59897.cljs$core$IFn$_invoke$arity$variadic = G__59897__delegate;
return G__59897;
})()
], null),new cljs.core.Symbol(null,"re-frame.core","re-frame.core",-1549073474,null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"dispatch","dispatch",-1335098760,null),re_frame.core.dispatch,new cljs.core.Symbol(null,"subscribe","subscribe",2056785283,null),(function (_){
portal.web.submit(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"stderr","stderr",-1571650309),new cljs.core.Keyword(null,"text","text",-1790561697),"rf/subscribe is not supported in SCI main thread yet."], null));

return cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
})], null)], null)], null));
/**
 * Evaluates Clojure code in the main thread using SCI.
 * 
 *   Args:
 *  code (string): The Clojure source code to evaluate.
 * 
 *   Returns:
 *  vector: A vector of results or error maps from evaluating the forms.
 */
bb_web_ds_tools.runtime.sci.eval_in_main = (function bb_web_ds_tools$runtime$sci$eval_in_main(code){
var rdr = cljs.tools.reader.reader_types.string_push_back_reader.cljs$core$IFn$_invoke$arity$1(code);
try{var acc = cljs.core.PersistentVector.EMPTY;
while(true){
var form = (function (){try{return cljs.tools.reader.read.cljs$core$IFn$_invoke$arity$3(rdr,false,new cljs.core.Keyword(null,"eof","eof",-489063237));
}catch (e59865){var e = e59865;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),(""+"Read Error: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e))], null);
}})();
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Keyword(null,"eof","eof",-489063237))){
return acc;
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(form);
if(and__5160__auto__){
return new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(form);
} else {
return and__5160__auto__;
}
})())){
portal.web.submit(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"text","text",-1790561697),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(form)], null));

var G__59900 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,form);
acc = G__59900;
continue;
} else {
var res = (function (){try{return sci.core.eval_form(bb_web_ds_tools.runtime.sci.sci_ctx,form);
}catch (e59869){var e = e59869;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),(""+"Eval Error: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e))], null);
}})();
portal.web.submit(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.Keyword(null,"value","value",305978217),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(res))], null));

var G__59901 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,res);
acc = G__59901;
continue;
}
}
break;
}
}catch (e59856){var e = e59856;
return portal.web.submit(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"text","text",-1790561697),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e))], null));
}});

//# sourceMappingURL=bb_web_ds_tools.runtime.sci.js.map
