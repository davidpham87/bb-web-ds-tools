import "./cljs_env.js";
import "./cljs.core.js";
import "./cljs.test.js";
import "./shadow.test.env.js";
goog.provide('shadow.test');

/**
* @constructor
 * @implements {cljs.core.IFn}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.test.IAsyncTest}
 * @implements {cljs.core.IWithMeta}
*/
shadow.test.t_shadow$test80722 = (function (test_fn,timeout,res,meta80723){
this.test_fn = test_fn;
this.timeout = timeout;
this.res = res;
this.meta80723 = meta80723;
this.cljs$lang$protocol_mask$partition0$ = 393217;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.test.t_shadow$test80722.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_80724,meta80723__$1){
var self__ = this;
var _80724__$1 = this;
return (new shadow.test.t_shadow$test80722(self__.test_fn,self__.timeout,self__.res,meta80723__$1));
}));

(shadow.test.t_shadow$test80722.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_80724){
var self__ = this;
var _80724__$1 = this;
return self__.meta80723;
}));

(shadow.test.t_shadow$test80722.prototype.cljs$test$IAsyncTest$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.test.t_shadow$test80722.prototype.call = (function (unused__2830__auto__){
var self__ = this;
var self__ = this;
var G__80726 = (arguments.length - (1));
switch (G__80726) {
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(shadow.test.t_shadow$test80722.prototype.apply = (function (self__,args80725){
var self__ = this;
var self____$1 = this;
var args__2831__auto__ = cljs.core.aclone(args80725);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__2831__auto__.length > (20)))?(function (){var G__80727 = args__2831__auto__.slice((0),(20));
G__80727.push(args__2831__auto__.slice((20)));

return G__80727;
})():args__2831__auto__)));
}));

(shadow.test.t_shadow$test80722.prototype.cljs$core$IFn$_invoke$arity$1 = (function (done){
var self__ = this;
var ___2462__auto__ = this;
return (async function (){
var done_QMARK_ = cljs.core.volatile_BANG_(false);
var finish_BANG_ = (function (){
if(cljs.core.truth_(cljs.core.deref(done_QMARK_))){
return null;
} else {
cljs.core.vreset_BANG_(done_QMARK_,true);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
}
});
var timeout_id = setTimeout((function (){
if(cljs.core.truth_(cljs.core.deref(done_QMARK_))){
return null;
} else {
cljs.test.do_report(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"message","message",-406056002),(""+"Async test did not call done within "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.timeout)+"ms."),new cljs.core.Keyword(null,"expected","expected",1583670997),null,new cljs.core.Keyword(null,"actual","actual",107306363),(new Error((""+"Async test timed out after "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.timeout)+"ms")))], null));

return finish_BANG_();
}
}),self__.timeout);
var G__80728 = (function (){
clearTimeout(timeout_id);

return finish_BANG_();
});
return (self__.res.cljs$core$IFn$_invoke$arity$1 ? self__.res.cljs$core$IFn$_invoke$arity$1(G__80728) : self__.res.call(null,G__80728));
})();
}));

(shadow.test.t_shadow$test80722.getBasis = (function (){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"test-fn","test-fn",160089702,null),new cljs.core.Symbol(null,"timeout","timeout",1321906209,null),new cljs.core.Symbol(null,"res","res",245523648,null),new cljs.core.Symbol(null,"meta80723","meta80723",-826171127,null)], null);
}));

(shadow.test.t_shadow$test80722.cljs$lang$type = true);

(shadow.test.t_shadow$test80722.cljs$lang$ctorStr = "shadow.test/t_shadow$test80722");

(shadow.test.t_shadow$test80722.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.test/t_shadow$test80722");
}));

/**
 * Positional factory function for shadow.test/t_shadow$test80722.
 */
shadow.test.__GT_t_shadow$test80722 = (function shadow$test$__GT_t_shadow$test80722(test_fn,timeout,res,meta80723){
return (new shadow.test.t_shadow$test80722(test_fn,timeout,res,meta80723));
});


/**
 * cljs.test has no timeouts, so an async test that never calls done blocks the entire test run.
 * reports an error and moves on to the next test after timeout ms.
 */
shadow.test.wrap_async_timeout = (function shadow$test$wrap_async_timeout(test_fn,timeout){
return (function (){
var res = (test_fn.cljs$core$IFn$_invoke$arity$0 ? test_fn.cljs$core$IFn$_invoke$arity$0() : test_fn.call(null));
if((!(cljs.test.async_QMARK_(res)))){
return res;
} else {
return (new shadow.test.t_shadow$test80722(test_fn,timeout,res,null));
}
});
});
/**
 * like ct/test-var-block but with optional timeout for async tests
 */
shadow.test.test_var_block = (function shadow$test$test_var_block(timeout,v){
var temp__5823__auto__ = new cljs.core.Keyword(null,"test","test",577538877).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(v));
if(cljs.core.truth_(temp__5823__auto__)){
var t = temp__5823__auto__;
return cljs.test.test_var_block_STAR_(v,((((typeof timeout === 'number') && ((timeout > (0)))))?shadow.test.wrap_async_timeout(t,timeout):t));
} else {
return cljs.core.PersistentVector.EMPTY;
}
});
/**
 * like ct/test-vars-block but more generic
 * groups vars by namespace, executes fixtures
 * 
 * async tests are aborted after :shadow.test/async-timeout ms if set in the test env
 */
shadow.test.test_vars_grouped_block = (function shadow$test$test_vars_grouped_block(vars){
return cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (p__80732){
var vec__80733 = p__80732;
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80733,(0),null);
var vars__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80733,(1),null);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){
return cljs.test.report.call(null,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"begin-test-ns","begin-test-ns",-1701237033),new cljs.core.Keyword(null,"ns","ns",441598760),ns], null));
}),(function (){
return cljs.test.block((function (){var env = cljs.test.get_current_env();
var once_fixtures = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(env,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"once-fixtures","once-fixtures",1253947167),ns], null));
var each_fixtures = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(env,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"each-fixtures","each-fixtures",802243977),ns], null));
var G__80737 = cljs.test.execution_strategy(once_fixtures,each_fixtures);
var G__80737__$1 = (((G__80737 instanceof cljs.core.Keyword))?G__80737.fqn:null);
switch (G__80737__$1) {
case "async":
return cljs.test.wrap_map_fixtures(once_fixtures,cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.test.wrap_map_fixtures,each_fixtures),cljs.core.partial.cljs$core$IFn$_invoke$arity$2(shadow.test.test_var_block,new cljs.core.Keyword("shadow.test","async-timeout","shadow.test/async-timeout",1165849608).cljs$core$IFn$_invoke$arity$1(env))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),cljs.core.meta),vars__$1)], 0)));

break;
case "sync":
var each_fixture_fn = cljs.test.join_fixtures(each_fixtures);
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){
var G__80739 = (function (){
var seq__80740 = cljs.core.seq(vars__$1);
var chunk__80741 = null;
var count__80742 = (0);
var i__80743 = (0);
while(true){
if((i__80743 < count__80742)){
var v = chunk__80741.cljs$core$IIndexed$_nth$arity$2(null,i__80743);
var temp__5825__auto___80931 = new cljs.core.Keyword(null,"test","test",577538877).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(v));
if(cljs.core.truth_(temp__5825__auto___80931)){
var t_80932 = temp__5825__auto___80931;
var G__80760_80933 = ((function (seq__80740,chunk__80741,count__80742,i__80743,t_80932,temp__5825__auto___80931,v,each_fixture_fn,G__80737,G__80737__$1,env,once_fixtures,each_fixtures,vec__80733,ns,vars__$1){
return (function (){
return cljs.test.run_block(cljs.test.test_var_block_STAR_(v,cljs.test.disable_async(t_80932)));
});})(seq__80740,chunk__80741,count__80742,i__80743,t_80932,temp__5825__auto___80931,v,each_fixture_fn,G__80737,G__80737__$1,env,once_fixtures,each_fixtures,vec__80733,ns,vars__$1))
;
(each_fixture_fn.cljs$core$IFn$_invoke$arity$1 ? each_fixture_fn.cljs$core$IFn$_invoke$arity$1(G__80760_80933) : each_fixture_fn.call(null,G__80760_80933));
} else {
}


var G__80935 = seq__80740;
var G__80936 = chunk__80741;
var G__80937 = count__80742;
var G__80938 = (i__80743 + (1));
seq__80740 = G__80935;
chunk__80741 = G__80936;
count__80742 = G__80937;
i__80743 = G__80938;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__80740);
if(temp__5825__auto__){
var seq__80740__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__80740__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__80740__$1);
var G__80942 = cljs.core.chunk_rest(seq__80740__$1);
var G__80943 = c__5694__auto__;
var G__80944 = cljs.core.count(c__5694__auto__);
var G__80945 = (0);
seq__80740 = G__80942;
chunk__80741 = G__80943;
count__80742 = G__80944;
i__80743 = G__80945;
continue;
} else {
var v = cljs.core.first(seq__80740__$1);
var temp__5825__auto___80946__$1 = new cljs.core.Keyword(null,"test","test",577538877).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(v));
if(cljs.core.truth_(temp__5825__auto___80946__$1)){
var t_80947 = temp__5825__auto___80946__$1;
var G__80766_80948 = ((function (seq__80740,chunk__80741,count__80742,i__80743,t_80947,temp__5825__auto___80946__$1,v,seq__80740__$1,temp__5825__auto__,each_fixture_fn,G__80737,G__80737__$1,env,once_fixtures,each_fixtures,vec__80733,ns,vars__$1){
return (function (){
return cljs.test.run_block(cljs.test.test_var_block_STAR_(v,cljs.test.disable_async(t_80947)));
});})(seq__80740,chunk__80741,count__80742,i__80743,t_80947,temp__5825__auto___80946__$1,v,seq__80740__$1,temp__5825__auto__,each_fixture_fn,G__80737,G__80737__$1,env,once_fixtures,each_fixtures,vec__80733,ns,vars__$1))
;
(each_fixture_fn.cljs$core$IFn$_invoke$arity$1 ? each_fixture_fn.cljs$core$IFn$_invoke$arity$1(G__80766_80948) : each_fixture_fn.call(null,G__80766_80948));
} else {
}


var G__80953 = cljs.core.next(seq__80740__$1);
var G__80954 = null;
var G__80955 = (0);
var G__80956 = (0);
seq__80740 = G__80953;
chunk__80741 = G__80954;
count__80742 = G__80955;
i__80743 = G__80956;
continue;
}
} else {
return null;
}
}
break;
}
});
var fexpr__80738 = cljs.test.join_fixtures(once_fixtures);
return (fexpr__80738.cljs$core$IFn$_invoke$arity$1 ? fexpr__80738.cljs$core$IFn$_invoke$arity$1(G__80739) : fexpr__80738.call(null,G__80739));
})], null);

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__80737__$1))));

}
})());
}),(function (){
return cljs.test.report.call(null,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"end-test-ns","end-test-ns",1620675645),new cljs.core.Keyword(null,"ns","ns",441598760),ns], null));
})], null);
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.first,cljs.core.group_by((function (p1__80730_SHARP_){
return new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(p1__80730_SHARP_));
}),vars))], 0));
});
/**
 * Like test-ns, but returns a block for further composition and
 *   later execution.  Does not clear the current env.
 */
shadow.test.test_ns_block = (function shadow$test$test_ns_block(ns){
if((ns instanceof cljs.core.Symbol)){
} else {
throw (new Error("Assert failed: (symbol? ns)"));
}

var map__80782 = shadow.test.env.get_test_ns_info(ns);
var map__80782__$1 = cljs.core.__destructure_map(map__80782);
var test_ns = map__80782__$1;
var vars = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80782__$1,new cljs.core.Keyword(null,"vars","vars",-2046957217));
if(cljs.core.not(test_ns)){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+"Namespace: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)+" not found, no tests to run.")], 0));
})], null);
} else {
return shadow.test.test_vars_grouped_block(vars);
}
});
shadow.test.prepare_test_run = (function shadow$test$prepare_test_run(p__80788,vars){
var map__80789 = p__80788;
var map__80789__$1 = cljs.core.__destructure_map(map__80789);
var env = map__80789__$1;
var report_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80789__$1,new cljs.core.Keyword(null,"report-fn","report-fn",-549046115));
var orig_report = cljs.test.report;
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){
cljs.test.set_env_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(env,new cljs.core.Keyword("shadow.test","report-fn","shadow.test/report-fn",1075704061),orig_report));

if(cljs.core.truth_(report_fn)){
(cljs.test.report = report_fn);
} else {
}

var seq__80791_80971 = cljs.core.seq(shadow.test.env.get_tests());
var chunk__80793_80972 = null;
var count__80794_80973 = (0);
var i__80795_80974 = (0);
while(true){
if((i__80795_80974 < count__80794_80973)){
var vec__80854_80975 = chunk__80793_80972.cljs$core$IIndexed$_nth$arity$2(null,i__80795_80974);
var test_ns_80976 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80854_80975,(0),null);
var ns_info_80977 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80854_80975,(1),null);
var map__80857_80978 = ns_info_80977;
var map__80857_80979__$1 = cljs.core.__destructure_map(map__80857_80978);
var fixtures_80980 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80857_80979__$1,new cljs.core.Keyword(null,"fixtures","fixtures",1009814994));
var temp__5825__auto___80981 = new cljs.core.Keyword(null,"once","once",-262568523).cljs$core$IFn$_invoke$arity$1(fixtures_80980);
if(cljs.core.truth_(temp__5825__auto___80981)){
var fix_80982 = temp__5825__auto___80981;
cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"once-fixtures","once-fixtures",1253947167)], null),cljs.core.assoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([test_ns_80976,fix_80982], 0));
} else {
}

var temp__5825__auto___80983 = new cljs.core.Keyword(null,"each","each",940016129).cljs$core$IFn$_invoke$arity$1(fixtures_80980);
if(cljs.core.truth_(temp__5825__auto___80983)){
var fix_80984 = temp__5825__auto___80983;
cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"each-fixtures","each-fixtures",802243977)], null),cljs.core.assoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([test_ns_80976,fix_80984], 0));
} else {
}


var G__80986 = seq__80791_80971;
var G__80987 = chunk__80793_80972;
var G__80988 = count__80794_80973;
var G__80989 = (i__80795_80974 + (1));
seq__80791_80971 = G__80986;
chunk__80793_80972 = G__80987;
count__80794_80973 = G__80988;
i__80795_80974 = G__80989;
continue;
} else {
var temp__5825__auto___80990 = cljs.core.seq(seq__80791_80971);
if(temp__5825__auto___80990){
var seq__80791_80992__$1 = temp__5825__auto___80990;
if(cljs.core.chunked_seq_QMARK_(seq__80791_80992__$1)){
var c__5694__auto___80993 = cljs.core.chunk_first(seq__80791_80992__$1);
var G__80995 = cljs.core.chunk_rest(seq__80791_80992__$1);
var G__80996 = c__5694__auto___80993;
var G__80997 = cljs.core.count(c__5694__auto___80993);
var G__80998 = (0);
seq__80791_80971 = G__80995;
chunk__80793_80972 = G__80996;
count__80794_80973 = G__80997;
i__80795_80974 = G__80998;
continue;
} else {
var vec__80861_80999 = cljs.core.first(seq__80791_80992__$1);
var test_ns_81000 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80861_80999,(0),null);
var ns_info_81001 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80861_80999,(1),null);
var map__80864_81002 = ns_info_81001;
var map__80864_81003__$1 = cljs.core.__destructure_map(map__80864_81002);
var fixtures_81004 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80864_81003__$1,new cljs.core.Keyword(null,"fixtures","fixtures",1009814994));
var temp__5825__auto___81005__$1 = new cljs.core.Keyword(null,"once","once",-262568523).cljs$core$IFn$_invoke$arity$1(fixtures_81004);
if(cljs.core.truth_(temp__5825__auto___81005__$1)){
var fix_81008 = temp__5825__auto___81005__$1;
cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"once-fixtures","once-fixtures",1253947167)], null),cljs.core.assoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([test_ns_81000,fix_81008], 0));
} else {
}

var temp__5825__auto___81011__$1 = new cljs.core.Keyword(null,"each","each",940016129).cljs$core$IFn$_invoke$arity$1(fixtures_81004);
if(cljs.core.truth_(temp__5825__auto___81011__$1)){
var fix_81012 = temp__5825__auto___81011__$1;
cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"each-fixtures","each-fixtures",802243977)], null),cljs.core.assoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([test_ns_81000,fix_81012], 0));
} else {
}


var G__81014 = cljs.core.next(seq__80791_80992__$1);
var G__81015 = null;
var G__81016 = (0);
var G__81017 = (0);
seq__80791_80971 = G__81014;
chunk__80793_80972 = G__81015;
count__80794_80973 = G__81016;
i__80795_80974 = G__81017;
continue;
}
} else {
}
}
break;
}

return cljs.test.report.call(null,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"begin-run-tests","begin-run-tests",309363062),new cljs.core.Keyword(null,"var-count","var-count",-1513152110),cljs.core.count(vars),new cljs.core.Keyword(null,"ns-count","ns-count",-1269070724),cljs.core.count(cljs.core.set(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__80787_SHARP_){
return new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(p1__80787_SHARP_));
}),vars)))], null));
})], null);
});
shadow.test.finish_test_run = (function shadow$test$finish_test_run(block){
if(cljs.core.vector_QMARK_(block)){
} else {
throw (new Error("Assert failed: (vector? block)"));
}

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(block,(function (){
var map__80877 = cljs.test.get_current_env();
var map__80877__$1 = cljs.core.__destructure_map(map__80877);
var env = map__80877__$1;
var report_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80877__$1,new cljs.core.Keyword("shadow.test","report-fn","shadow.test/report-fn",1075704061));
var report_counters = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80877__$1,new cljs.core.Keyword(null,"report-counters","report-counters",-1702609242));
cljs.test.report.call(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(report_counters,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"summary","summary",380847952)));

cljs.test.report.call(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(report_counters,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"end-run-tests","end-run-tests",267300563)));

return (cljs.test.report = report_fn);
}));
});
/**
 * tests all vars grouped by namespace, expects seq of test vars, can be obtained from env
 */
shadow.test.run_test_vars = (function shadow$test$run_test_vars(var_args){
var G__80879 = arguments.length;
switch (G__80879) {
case 1:
return shadow.test.run_test_vars.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.test.run_test_vars.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.test.run_test_vars.cljs$core$IFn$_invoke$arity$1 = (function (test_vars){
return shadow.test.run_test_vars.cljs$core$IFn$_invoke$arity$2(cljs.test.empty_env.cljs$core$IFn$_invoke$arity$0(),test_vars);
}));

(shadow.test.run_test_vars.cljs$core$IFn$_invoke$arity$2 = (function (env,vars){
return cljs.test.run_block(shadow.test.finish_test_run(cljs.core.into.cljs$core$IFn$_invoke$arity$2(shadow.test.prepare_test_run(env,vars),shadow.test.test_vars_grouped_block(vars))));
}));

(shadow.test.run_test_vars.cljs$lang$maxFixedArity = 2);

/**
 * test all vars for given namespace symbol
 */
shadow.test.test_ns = (function shadow$test$test_ns(var_args){
var G__80884 = arguments.length;
switch (G__80884) {
case 1:
return shadow.test.test_ns.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.test.test_ns.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.test.test_ns.cljs$core$IFn$_invoke$arity$1 = (function (ns){
return shadow.test.test_ns.cljs$core$IFn$_invoke$arity$2(cljs.test.empty_env.cljs$core$IFn$_invoke$arity$0(),ns);
}));

(shadow.test.test_ns.cljs$core$IFn$_invoke$arity$2 = (function (env,ns){
var map__80887 = shadow.test.env.get_test_ns_info(ns);
var map__80887__$1 = cljs.core.__destructure_map(map__80887);
var vars = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80887__$1,new cljs.core.Keyword(null,"vars","vars",-2046957217));
return cljs.test.run_block(shadow.test.finish_test_run(cljs.core.into.cljs$core$IFn$_invoke$arity$2(shadow.test.prepare_test_run(env,vars),shadow.test.test_vars_grouped_block(vars))));
}));

(shadow.test.test_ns.cljs$lang$maxFixedArity = 2);

/**
 * test all vars in specified namespace symbol set
 */
shadow.test.run_tests = (function shadow$test$run_tests(var_args){
var G__80894 = arguments.length;
switch (G__80894) {
case 0:
return shadow.test.run_tests.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return shadow.test.run_tests.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.test.run_tests.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.test.run_tests.cljs$core$IFn$_invoke$arity$0 = (function (){
return shadow.test.run_tests.cljs$core$IFn$_invoke$arity$1(cljs.test.empty_env.cljs$core$IFn$_invoke$arity$0());
}));

(shadow.test.run_tests.cljs$core$IFn$_invoke$arity$1 = (function (env){
return shadow.test.run_tests.cljs$core$IFn$_invoke$arity$2(env,shadow.test.env.get_test_namespaces());
}));

(shadow.test.run_tests.cljs$core$IFn$_invoke$arity$2 = (function (env,namespaces){
if(cljs.core.set_QMARK_(namespaces)){
} else {
throw (new Error("Assert failed: (set? namespaces)"));
}

var vars = cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__80888_SHARP_){
return cljs.core.contains_QMARK_(namespaces,new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(p1__80888_SHARP_)));
}),shadow.test.env.get_test_vars());
return cljs.test.run_block(shadow.test.finish_test_run(cljs.core.into.cljs$core$IFn$_invoke$arity$2(shadow.test.prepare_test_run(env,vars),shadow.test.test_vars_grouped_block(vars))));
}));

(shadow.test.run_tests.cljs$lang$maxFixedArity = 2);

/**
 * Runs all tests in all namespaces; prints results.
 *   Optional argument is a regular expression; only namespaces with
 *   names matching the regular expression (with re-matches) will be
 *   tested.
 */
shadow.test.run_all_tests = (function shadow$test$run_all_tests(var_args){
var G__80907 = arguments.length;
switch (G__80907) {
case 0:
return shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$0 = (function (){
return shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$2(cljs.test.empty_env.cljs$core$IFn$_invoke$arity$0(),null);
}));

(shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$1 = (function (env){
return shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$2(env,null);
}));

(shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$2 = (function (env,re){
return shadow.test.run_tests.cljs$core$IFn$_invoke$arity$2(env,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__80905_SHARP_){
var or__5162__auto__ = (re == null);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return cljs.core.re_matches(re,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__80905_SHARP_)));
}
}),shadow.test.env.get_test_namespaces())));
}));

(shadow.test.run_all_tests.cljs$lang$maxFixedArity = 2);


//# sourceMappingURL=shadow.test.js.map
