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
shadow.test.t_shadow$test80566 = (function (test_fn,timeout,res,meta80567){
this.test_fn = test_fn;
this.timeout = timeout;
this.res = res;
this.meta80567 = meta80567;
this.cljs$lang$protocol_mask$partition0$ = 393217;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.test.t_shadow$test80566.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_80568,meta80567__$1){
var self__ = this;
var _80568__$1 = this;
return (new shadow.test.t_shadow$test80566(self__.test_fn,self__.timeout,self__.res,meta80567__$1));
}));

(shadow.test.t_shadow$test80566.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_80568){
var self__ = this;
var _80568__$1 = this;
return self__.meta80567;
}));

(shadow.test.t_shadow$test80566.prototype.cljs$test$IAsyncTest$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.test.t_shadow$test80566.prototype.call = (function (unused__2830__auto__){
var self__ = this;
var self__ = this;
var G__80570 = (arguments.length - (1));
switch (G__80570) {
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(shadow.test.t_shadow$test80566.prototype.apply = (function (self__,args80569){
var self__ = this;
var self____$1 = this;
var args__2831__auto__ = cljs.core.aclone(args80569);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__2831__auto__.length > (20)))?(function (){var G__80571 = args__2831__auto__.slice((0),(20));
G__80571.push(args__2831__auto__.slice((20)));

return G__80571;
})():args__2831__auto__)));
}));

(shadow.test.t_shadow$test80566.prototype.cljs$core$IFn$_invoke$arity$1 = (function (done){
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
var G__80572 = (function (){
clearTimeout(timeout_id);

return finish_BANG_();
});
return (self__.res.cljs$core$IFn$_invoke$arity$1 ? self__.res.cljs$core$IFn$_invoke$arity$1(G__80572) : self__.res.call(null,G__80572));
})();
}));

(shadow.test.t_shadow$test80566.getBasis = (function (){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"test-fn","test-fn",160089702,null),new cljs.core.Symbol(null,"timeout","timeout",1321906209,null),new cljs.core.Symbol(null,"res","res",245523648,null),new cljs.core.Symbol(null,"meta80567","meta80567",1924660821,null)], null);
}));

(shadow.test.t_shadow$test80566.cljs$lang$type = true);

(shadow.test.t_shadow$test80566.cljs$lang$ctorStr = "shadow.test/t_shadow$test80566");

(shadow.test.t_shadow$test80566.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.test/t_shadow$test80566");
}));

/**
 * Positional factory function for shadow.test/t_shadow$test80566.
 */
shadow.test.__GT_t_shadow$test80566 = (function shadow$test$__GT_t_shadow$test80566(test_fn,timeout,res,meta80567){
return (new shadow.test.t_shadow$test80566(test_fn,timeout,res,meta80567));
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
return (new shadow.test.t_shadow$test80566(test_fn,timeout,res,null));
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
return cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (p__80574){
var vec__80575 = p__80574;
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80575,(0),null);
var vars__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80575,(1),null);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){
return cljs.test.report.call(null,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"begin-test-ns","begin-test-ns",-1701237033),new cljs.core.Keyword(null,"ns","ns",441598760),ns], null));
}),(function (){
return cljs.test.block((function (){var env = cljs.test.get_current_env();
var once_fixtures = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(env,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"once-fixtures","once-fixtures",1253947167),ns], null));
var each_fixtures = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(env,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"each-fixtures","each-fixtures",802243977),ns], null));
var G__80578 = cljs.test.execution_strategy(once_fixtures,each_fixtures);
var G__80578__$1 = (((G__80578 instanceof cljs.core.Keyword))?G__80578.fqn:null);
switch (G__80578__$1) {
case "async":
return cljs.test.wrap_map_fixtures(once_fixtures,cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.test.wrap_map_fixtures,each_fixtures),cljs.core.partial.cljs$core$IFn$_invoke$arity$2(shadow.test.test_var_block,new cljs.core.Keyword("shadow.test","async-timeout","shadow.test/async-timeout",1165849608).cljs$core$IFn$_invoke$arity$1(env))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),cljs.core.meta),vars__$1)], 0)));

break;
case "sync":
var each_fixture_fn = cljs.test.join_fixtures(each_fixtures);
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){
var G__80580 = (function (){
var seq__80581 = cljs.core.seq(vars__$1);
var chunk__80582 = null;
var count__80583 = (0);
var i__80584 = (0);
while(true){
if((i__80584 < count__80583)){
var v = chunk__80582.cljs$core$IIndexed$_nth$arity$2(null,i__80584);
var temp__5825__auto___80742 = new cljs.core.Keyword(null,"test","test",577538877).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(v));
if(cljs.core.truth_(temp__5825__auto___80742)){
var t_80743 = temp__5825__auto___80742;
var G__80587_80744 = ((function (seq__80581,chunk__80582,count__80583,i__80584,t_80743,temp__5825__auto___80742,v,each_fixture_fn,G__80578,G__80578__$1,env,once_fixtures,each_fixtures,vec__80575,ns,vars__$1){
return (function (){
return cljs.test.run_block(cljs.test.test_var_block_STAR_(v,cljs.test.disable_async(t_80743)));
});})(seq__80581,chunk__80582,count__80583,i__80584,t_80743,temp__5825__auto___80742,v,each_fixture_fn,G__80578,G__80578__$1,env,once_fixtures,each_fixtures,vec__80575,ns,vars__$1))
;
(each_fixture_fn.cljs$core$IFn$_invoke$arity$1 ? each_fixture_fn.cljs$core$IFn$_invoke$arity$1(G__80587_80744) : each_fixture_fn.call(null,G__80587_80744));
} else {
}


var G__80745 = seq__80581;
var G__80746 = chunk__80582;
var G__80747 = count__80583;
var G__80748 = (i__80584 + (1));
seq__80581 = G__80745;
chunk__80582 = G__80746;
count__80583 = G__80747;
i__80584 = G__80748;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__80581);
if(temp__5825__auto__){
var seq__80581__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__80581__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__80581__$1);
var G__80749 = cljs.core.chunk_rest(seq__80581__$1);
var G__80750 = c__5694__auto__;
var G__80751 = cljs.core.count(c__5694__auto__);
var G__80752 = (0);
seq__80581 = G__80749;
chunk__80582 = G__80750;
count__80583 = G__80751;
i__80584 = G__80752;
continue;
} else {
var v = cljs.core.first(seq__80581__$1);
var temp__5825__auto___80753__$1 = new cljs.core.Keyword(null,"test","test",577538877).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(v));
if(cljs.core.truth_(temp__5825__auto___80753__$1)){
var t_80754 = temp__5825__auto___80753__$1;
var G__80588_80755 = ((function (seq__80581,chunk__80582,count__80583,i__80584,t_80754,temp__5825__auto___80753__$1,v,seq__80581__$1,temp__5825__auto__,each_fixture_fn,G__80578,G__80578__$1,env,once_fixtures,each_fixtures,vec__80575,ns,vars__$1){
return (function (){
return cljs.test.run_block(cljs.test.test_var_block_STAR_(v,cljs.test.disable_async(t_80754)));
});})(seq__80581,chunk__80582,count__80583,i__80584,t_80754,temp__5825__auto___80753__$1,v,seq__80581__$1,temp__5825__auto__,each_fixture_fn,G__80578,G__80578__$1,env,once_fixtures,each_fixtures,vec__80575,ns,vars__$1))
;
(each_fixture_fn.cljs$core$IFn$_invoke$arity$1 ? each_fixture_fn.cljs$core$IFn$_invoke$arity$1(G__80588_80755) : each_fixture_fn.call(null,G__80588_80755));
} else {
}


var G__80756 = cljs.core.next(seq__80581__$1);
var G__80757 = null;
var G__80758 = (0);
var G__80759 = (0);
seq__80581 = G__80756;
chunk__80582 = G__80757;
count__80583 = G__80758;
i__80584 = G__80759;
continue;
}
} else {
return null;
}
}
break;
}
});
var fexpr__80579 = cljs.test.join_fixtures(once_fixtures);
return (fexpr__80579.cljs$core$IFn$_invoke$arity$1 ? fexpr__80579.cljs$core$IFn$_invoke$arity$1(G__80580) : fexpr__80579.call(null,G__80580));
})], null);

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__80578__$1))));

}
})());
}),(function (){
return cljs.test.report.call(null,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"end-test-ns","end-test-ns",1620675645),new cljs.core.Keyword(null,"ns","ns",441598760),ns], null));
})], null);
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.first,cljs.core.group_by((function (p1__80573_SHARP_){
return new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(p1__80573_SHARP_));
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

var map__80594 = shadow.test.env.get_test_ns_info(ns);
var map__80594__$1 = cljs.core.__destructure_map(map__80594);
var test_ns = map__80594__$1;
var vars = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80594__$1,new cljs.core.Keyword(null,"vars","vars",-2046957217));
if(cljs.core.not(test_ns)){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+"Namespace: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)+" not found, no tests to run.")], 0));
})], null);
} else {
return shadow.test.test_vars_grouped_block(vars);
}
});
shadow.test.prepare_test_run = (function shadow$test$prepare_test_run(p__80601,vars){
var map__80602 = p__80601;
var map__80602__$1 = cljs.core.__destructure_map(map__80602);
var env = map__80602__$1;
var report_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80602__$1,new cljs.core.Keyword(null,"report-fn","report-fn",-549046115));
var orig_report = cljs.test.report;
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){
cljs.test.set_env_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(env,new cljs.core.Keyword("shadow.test","report-fn","shadow.test/report-fn",1075704061),orig_report));

if(cljs.core.truth_(report_fn)){
(cljs.test.report = report_fn);
} else {
}

var seq__80603_80765 = cljs.core.seq(shadow.test.env.get_tests());
var chunk__80605_80766 = null;
var count__80606_80767 = (0);
var i__80607_80768 = (0);
while(true){
if((i__80607_80768 < count__80606_80767)){
var vec__80617_80769 = chunk__80605_80766.cljs$core$IIndexed$_nth$arity$2(null,i__80607_80768);
var test_ns_80770 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80617_80769,(0),null);
var ns_info_80771 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80617_80769,(1),null);
var map__80620_80772 = ns_info_80771;
var map__80620_80773__$1 = cljs.core.__destructure_map(map__80620_80772);
var fixtures_80774 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80620_80773__$1,new cljs.core.Keyword(null,"fixtures","fixtures",1009814994));
var temp__5825__auto___80775 = new cljs.core.Keyword(null,"once","once",-262568523).cljs$core$IFn$_invoke$arity$1(fixtures_80774);
if(cljs.core.truth_(temp__5825__auto___80775)){
var fix_80776 = temp__5825__auto___80775;
cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"once-fixtures","once-fixtures",1253947167)], null),cljs.core.assoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([test_ns_80770,fix_80776], 0));
} else {
}

var temp__5825__auto___80777 = new cljs.core.Keyword(null,"each","each",940016129).cljs$core$IFn$_invoke$arity$1(fixtures_80774);
if(cljs.core.truth_(temp__5825__auto___80777)){
var fix_80778 = temp__5825__auto___80777;
cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"each-fixtures","each-fixtures",802243977)], null),cljs.core.assoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([test_ns_80770,fix_80778], 0));
} else {
}


var G__80779 = seq__80603_80765;
var G__80780 = chunk__80605_80766;
var G__80781 = count__80606_80767;
var G__80782 = (i__80607_80768 + (1));
seq__80603_80765 = G__80779;
chunk__80605_80766 = G__80780;
count__80606_80767 = G__80781;
i__80607_80768 = G__80782;
continue;
} else {
var temp__5825__auto___80783 = cljs.core.seq(seq__80603_80765);
if(temp__5825__auto___80783){
var seq__80603_80784__$1 = temp__5825__auto___80783;
if(cljs.core.chunked_seq_QMARK_(seq__80603_80784__$1)){
var c__5694__auto___80785 = cljs.core.chunk_first(seq__80603_80784__$1);
var G__80786 = cljs.core.chunk_rest(seq__80603_80784__$1);
var G__80787 = c__5694__auto___80785;
var G__80788 = cljs.core.count(c__5694__auto___80785);
var G__80789 = (0);
seq__80603_80765 = G__80786;
chunk__80605_80766 = G__80787;
count__80606_80767 = G__80788;
i__80607_80768 = G__80789;
continue;
} else {
var vec__80622_80790 = cljs.core.first(seq__80603_80784__$1);
var test_ns_80791 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80622_80790,(0),null);
var ns_info_80792 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80622_80790,(1),null);
var map__80625_80793 = ns_info_80792;
var map__80625_80794__$1 = cljs.core.__destructure_map(map__80625_80793);
var fixtures_80795 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80625_80794__$1,new cljs.core.Keyword(null,"fixtures","fixtures",1009814994));
var temp__5825__auto___80796__$1 = new cljs.core.Keyword(null,"once","once",-262568523).cljs$core$IFn$_invoke$arity$1(fixtures_80795);
if(cljs.core.truth_(temp__5825__auto___80796__$1)){
var fix_80797 = temp__5825__auto___80796__$1;
cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"once-fixtures","once-fixtures",1253947167)], null),cljs.core.assoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([test_ns_80791,fix_80797], 0));
} else {
}

var temp__5825__auto___80798__$1 = new cljs.core.Keyword(null,"each","each",940016129).cljs$core$IFn$_invoke$arity$1(fixtures_80795);
if(cljs.core.truth_(temp__5825__auto___80798__$1)){
var fix_80799 = temp__5825__auto___80798__$1;
cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"each-fixtures","each-fixtures",802243977)], null),cljs.core.assoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([test_ns_80791,fix_80799], 0));
} else {
}


var G__80800 = cljs.core.next(seq__80603_80784__$1);
var G__80801 = null;
var G__80802 = (0);
var G__80803 = (0);
seq__80603_80765 = G__80800;
chunk__80605_80766 = G__80801;
count__80606_80767 = G__80802;
i__80607_80768 = G__80803;
continue;
}
} else {
}
}
break;
}

return cljs.test.report.call(null,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"begin-run-tests","begin-run-tests",309363062),new cljs.core.Keyword(null,"var-count","var-count",-1513152110),cljs.core.count(vars),new cljs.core.Keyword(null,"ns-count","ns-count",-1269070724),cljs.core.count(cljs.core.set(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__80596_SHARP_){
return new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(p1__80596_SHARP_));
}),vars)))], null));
})], null);
});
shadow.test.finish_test_run = (function shadow$test$finish_test_run(block){
if(cljs.core.vector_QMARK_(block)){
} else {
throw (new Error("Assert failed: (vector? block)"));
}

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(block,(function (){
var map__80650 = cljs.test.get_current_env();
var map__80650__$1 = cljs.core.__destructure_map(map__80650);
var env = map__80650__$1;
var report_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80650__$1,new cljs.core.Keyword("shadow.test","report-fn","shadow.test/report-fn",1075704061));
var report_counters = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80650__$1,new cljs.core.Keyword(null,"report-counters","report-counters",-1702609242));
cljs.test.report.call(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(report_counters,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"summary","summary",380847952)));

cljs.test.report.call(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(report_counters,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"end-run-tests","end-run-tests",267300563)));

return (cljs.test.report = report_fn);
}));
});
/**
 * tests all vars grouped by namespace, expects seq of test vars, can be obtained from env
 */
shadow.test.run_test_vars = (function shadow$test$run_test_vars(var_args){
var G__80653 = arguments.length;
switch (G__80653) {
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
var G__80657 = arguments.length;
switch (G__80657) {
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
var map__80690 = shadow.test.env.get_test_ns_info(ns);
var map__80690__$1 = cljs.core.__destructure_map(map__80690);
var vars = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80690__$1,new cljs.core.Keyword(null,"vars","vars",-2046957217));
return cljs.test.run_block(shadow.test.finish_test_run(cljs.core.into.cljs$core$IFn$_invoke$arity$2(shadow.test.prepare_test_run(env,vars),shadow.test.test_vars_grouped_block(vars))));
}));

(shadow.test.test_ns.cljs$lang$maxFixedArity = 2);

/**
 * test all vars in specified namespace symbol set
 */
shadow.test.run_tests = (function shadow$test$run_tests(var_args){
var G__80695 = arguments.length;
switch (G__80695) {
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

var vars = cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__80692_SHARP_){
return cljs.core.contains_QMARK_(namespaces,new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(p1__80692_SHARP_)));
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
var G__80707 = arguments.length;
switch (G__80707) {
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
return shadow.test.run_tests.cljs$core$IFn$_invoke$arity$2(env,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__80699_SHARP_){
var or__5162__auto__ = (re == null);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return cljs.core.re_matches(re,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__80699_SHARP_)));
}
}),shadow.test.env.get_test_namespaces())));
}));

(shadow.test.run_all_tests.cljs$lang$maxFixedArity = 2);


//# sourceMappingURL=shadow.test.js.map
