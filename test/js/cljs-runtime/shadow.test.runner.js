import "./cljs_env.js";
import "./cljs.core.js";
import "./clojure.string.js";
import "./cljs.test.js";
import "./shadow.test.js";
import "./shadow.test.env.js";
import "./shadow.test.diff.js";
goog.provide('shadow.test.runner');
/**
 * @define {number}
 * @type {number}
 */
shadow.test.runner.ASYNC_TIMEOUT = goog.define("shadow.test.runner.ASYNC_TIMEOUT",(30000));
if((typeof shadow !== 'undefined') && (typeof shadow.test !== 'undefined') && (typeof shadow.test.runner !== 'undefined') && (typeof shadow.test.runner.state_ref !== 'undefined')){
} else {
shadow.test.runner.state_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"run","run",-1821166653),new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),new cljs.core.Keyword(null,"only","only",1907811652),new cljs.core.Keyword(null,"tests","tests",-1041085625),new cljs.core.Keyword(null,"ns-reports","ns-reports",1765631696),new cljs.core.Keyword(null,"ui","ui",-469653645),new cljs.core.Keyword(null,"ns-order","ns-order",-942841835),new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"run-count","run-count",-924546145),new cljs.core.Keyword(null,"results","results",-1134170113)],[null,cljs.core.PersistentArrayMap.EMPTY,null,cljs.core.PersistentArrayMap.EMPTY,cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"expanded","expanded",-3020742),cljs.core.PersistentArrayMap.EMPTY], null),cljs.core.PersistentVector.EMPTY,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"filter","filter",-948537934),"",new cljs.core.Keyword(null,"excluded","excluded",-715952088),cljs.core.PersistentHashSet.EMPTY,new cljs.core.Keyword(null,"autorun","autorun",-1560736977),true,new cljs.core.Keyword(null,"only-failures","only-failures",149472163),false], null),(0),cljs.core.PersistentArrayMap.EMPTY]));
}
if((typeof shadow !== 'undefined') && (typeof shadow.test !== 'undefined') && (typeof shadow.test.runner !== 'undefined') && (typeof shadow.test.runner.default_report !== 'undefined')){
} else {
shadow.test.runner.default_report = cljs.test.report;
}
if((typeof shadow !== 'undefined') && (typeof shadow.test !== 'undefined') && (typeof shadow.test.runner !== 'undefined') && (typeof shadow.test.runner.active_ref !== 'undefined')){
} else {
shadow.test.runner.active_ref = cljs.core.volatile_BANG_(null);
}
if((typeof shadow !== 'undefined') && (typeof shadow.test !== 'undefined') && (typeof shadow.test.runner !== 'undefined') && (typeof shadow.test.runner.idle_callbacks_ref !== 'undefined')){
} else {
shadow.test.runner.idle_callbacks_ref = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
}
shadow.test.runner.now = (function shadow$test$runner$now(){
return performance.now();
});
shadow.test.runner.test_id = (function shadow$test$runner$test_id(the_var){
var map__80982 = cljs.core.meta(the_var);
var map__80982__$1 = cljs.core.__destructure_map(map__80982);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80982__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80982__$1,new cljs.core.Keyword(null,"name","name",1843675177));
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)));
});
shadow.test.runner.running_QMARK_ = (function shadow$test$runner$running_QMARK_(){
return (!((cljs.core.deref(shadow.test.runner.active_ref) == null)));
});
shadow.test.runner.active_run_id = (function shadow$test$runner$active_run_id(){
return new cljs.core.Keyword(null,"run-id","run-id",-1745267908).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(shadow.test.runner.active_ref));
});
/**
 * takes the result of (shadow.test.env/get-test-data), called on load and after every hot-reload
 */
shadow.test.runner.update_tests_BANG_ = (function shadow$test$runner$update_tests_BANG_(test_data){
shadow.test.env.reset_test_data_BANG_(test_data);

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,(function (state){
var ns_order = cljs.core.vec(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (p__80986){
var vec__80987 = p__80986;
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80987,(0),null);
var map__80990 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__80987,(1),null);
var map__80990__$1 = cljs.core.__destructure_map(map__80990);
var vars = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80990__$1,new cljs.core.Keyword(null,"vars","vars",-2046957217));
if(cljs.core.seq(vars)){
return ns;
} else {
return null;
}
}),test_data)));
var tests = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5649__auto__ = (function shadow$test$runner$update_tests_BANG__$_iter__80992(s__80993){
return (new cljs.core.LazySeq(null,(function (){
var s__80993__$1 = s__80993;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__80993__$1);
if(temp__5825__auto__){
var xs__6385__auto__ = temp__5825__auto__;
var ns = cljs.core.first(xs__6385__auto__);
var iterys__5645__auto__ = ((function (s__80993__$1,ns,xs__6385__auto__,temp__5825__auto__,ns_order){
return (function shadow$test$runner$update_tests_BANG__$_iter__80992_$_iter__80994(s__80995){
return (new cljs.core.LazySeq(null,((function (s__80993__$1,ns,xs__6385__auto__,temp__5825__auto__,ns_order){
return (function (){
var s__80995__$1 = s__80995;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__80995__$1);
if(temp__5825__auto____$1){
var s__80995__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__80995__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__80995__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__80997 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__80996 = (0);
while(true){
if((i__80996 < size__5648__auto__)){
var the_var = cljs.core._nth(c__5647__auto__,i__80996);
var map__80998 = cljs.core.meta(the_var);
var map__80998__$1 = cljs.core.__destructure_map(map__80998);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80998__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80998__$1,new cljs.core.Keyword(null,"file","file",-1269645878));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80998__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80998__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var id = shadow.test.runner.test_id(the_var);
cljs.core.chunk_append(b__80997,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"id","id",-1388402092),id,new cljs.core.Keyword(null,"ns","ns",441598760),ns,new cljs.core.Keyword(null,"name","name",1843675177),name,new cljs.core.Keyword(null,"file","file",-1269645878),file,new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"column","column",2078222095),column,new cljs.core.Keyword(null,"var","var",-769682797),the_var], null)], null));

var G__81221 = (i__80996 + (1));
i__80996 = G__81221;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__80997),shadow$test$runner$update_tests_BANG__$_iter__80992_$_iter__80994(cljs.core.chunk_rest(s__80995__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__80997),null);
}
} else {
var the_var = cljs.core.first(s__80995__$2);
var map__80999 = cljs.core.meta(the_var);
var map__80999__$1 = cljs.core.__destructure_map(map__80999);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80999__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80999__$1,new cljs.core.Keyword(null,"file","file",-1269645878));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80999__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__80999__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var id = shadow.test.runner.test_id(the_var);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"id","id",-1388402092),id,new cljs.core.Keyword(null,"ns","ns",441598760),ns,new cljs.core.Keyword(null,"name","name",1843675177),name,new cljs.core.Keyword(null,"file","file",-1269645878),file,new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"column","column",2078222095),column,new cljs.core.Keyword(null,"var","var",-769682797),the_var], null)], null),shadow$test$runner$update_tests_BANG__$_iter__80992_$_iter__80994(cljs.core.rest(s__80995__$2)));
}
} else {
return null;
}
break;
}
});})(s__80993__$1,ns,xs__6385__auto__,temp__5825__auto__,ns_order))
,null,null));
});})(s__80993__$1,ns,xs__6385__auto__,temp__5825__auto__,ns_order))
;
var fs__5646__auto__ = cljs.core.seq(iterys__5645__auto__(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(test_data,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ns,new cljs.core.Keyword(null,"vars","vars",-2046957217)], null))));
if(fs__5646__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5646__auto__,shadow$test$runner$update_tests_BANG__$_iter__80992(cljs.core.rest(s__80993__$1)));
} else {
var G__81223 = cljs.core.rest(s__80993__$1);
s__80993__$1 = G__81223;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(ns_order);
})());
var namespaces = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5649__auto__ = (function shadow$test$runner$update_tests_BANG__$_iter__81001(s__81002){
return (new cljs.core.LazySeq(null,(function (){
var s__81002__$1 = s__81002;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__81002__$1);
if(temp__5825__auto__){
var s__81002__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__81002__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__81002__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__81004 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__81003 = (0);
while(true){
if((i__81003 < size__5648__auto__)){
var ns = cljs.core._nth(c__5647__auto__,i__81003);
var map__81006 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(test_data,ns);
var map__81006__$1 = cljs.core.__destructure_map(map__81006);
var vars = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81006__$1,new cljs.core.Keyword(null,"vars","vars",-2046957217));
var fingerprint = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81006__$1,new cljs.core.Keyword(null,"fingerprint","fingerprint",598613022));
cljs.core.chunk_append(b__81004,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ns,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ns","ns",441598760),ns,new cljs.core.Keyword(null,"fingerprint","fingerprint",598613022),fingerprint,new cljs.core.Keyword(null,"tests","tests",-1041085625),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.test_id,vars)], null)], null));

var G__81224 = (i__81003 + (1));
i__81003 = G__81224;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__81004),shadow$test$runner$update_tests_BANG__$_iter__81001(cljs.core.chunk_rest(s__81002__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__81004),null);
}
} else {
var ns = cljs.core.first(s__81002__$2);
var map__81007 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(test_data,ns);
var map__81007__$1 = cljs.core.__destructure_map(map__81007);
var vars = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81007__$1,new cljs.core.Keyword(null,"vars","vars",-2046957217));
var fingerprint = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81007__$1,new cljs.core.Keyword(null,"fingerprint","fingerprint",598613022));
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ns,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ns","ns",441598760),ns,new cljs.core.Keyword(null,"fingerprint","fingerprint",598613022),fingerprint,new cljs.core.Keyword(null,"tests","tests",-1041085625),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.test_id,vars)], null)], null),shadow$test$runner$update_tests_BANG__$_iter__81001(cljs.core.rest(s__81002__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(ns_order);
})());
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(state,new cljs.core.Keyword(null,"ns-order","ns-order",-942841835),ns_order,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tests","tests",-1041085625),tests,new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),namespaces], 0)),new cljs.core.Keyword(null,"results","results",-1134170113),cljs.core.select_keys,cljs.core.keys(tests)),new cljs.core.Keyword(null,"ns-reports","ns-reports",1765631696),cljs.core.select_keys,ns_order);
}));
});
/**
 * true if the test has a result, but the code it depends on changed since it ran
 */
shadow.test.runner.outdated_QMARK_ = (function shadow$test$runner$outdated_QMARK_(state,id){
var map__81017 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tests","tests",-1041085625),id], null));
var map__81017__$1 = cljs.core.__destructure_map(map__81017);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81017__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81017__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var fingerprint = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),ns,new cljs.core.Keyword(null,"fingerprint","fingerprint",598613022)], null));
var map__81018 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"results","results",-1134170113),id], null));
var map__81018__$1 = cljs.core.__destructure_map(map__81018);
var result = map__81018__$1;
var status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81018__$1,new cljs.core.Keyword(null,"status","status",-1997798413));
if((((result == null)) || (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"queued","queued",1701634607),status)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"running","running",1554969103),status)))))){
return false;
} else {
if((!((fingerprint == null)))){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(fingerprint,new cljs.core.Keyword(null,"fingerprint","fingerprint",598613022).cljs$core$IFn$_invoke$arity$1(result));
} else {
return (!((new cljs.core.Keyword(null,"test","test",577538877).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(var$)) === new cljs.core.Keyword(null,"test-fn","test-fn",-1480441825).cljs$core$IFn$_invoke$arity$1(result))));

}
}
});
shadow.test.runner.needs_run_QMARK_ = (function shadow$test$runner$needs_run_QMARK_(state,id){
var result = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"results","results",-1134170113),id], null));
return (((result == null)) || (shadow.test.runner.outdated_QMARK_(state,id)));
});
shadow.test.runner.failed_QMARK_ = (function shadow$test$runner$failed_QMARK_(state,id){
return cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fail","fail",1706214930),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"results","results",-1134170113),id,new cljs.core.Keyword(null,"status","status",-1997798413)], null)));
});
/**
 * :pass :fail :error :queued :running :outdated or :not-run
 */
shadow.test.runner.status_of = (function shadow$test$runner$status_of(state,id){
var status = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"results","results",-1134170113),id,new cljs.core.Keyword(null,"status","status",-1997798413)], null));
if((status == null)){
return new cljs.core.Keyword(null,"not-run","not-run",-848069371);
} else {
if(shadow.test.runner.outdated_QMARK_(state,id)){
return new cljs.core.Keyword(null,"outdated","outdated",-33910140);
} else {
return status;

}
}
});
/**
 * comma separated alternatives, each matching as a case insensitive substring of ns/name
 */
shadow.test.runner.parse_filter = (function shadow$test$runner$parse_filter(s){
return cljs.core.vec(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.lower_case,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(clojure.string.blank_QMARK_,cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2((function (){var or__5162__auto__ = s;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),/,/)))));
});
/**
 * returns a predicate for test ids matching the filter and :only, ignores exclusions
 */
shadow.test.runner.filter_pred = (function shadow$test$runner$filter_pred(p__81026){
var map__81027 = p__81026;
var map__81027__$1 = cljs.core.__destructure_map(map__81027);
var state = map__81027__$1;
var prefs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81027__$1,new cljs.core.Keyword(null,"prefs","prefs",-1818938470));
var only = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81027__$1,new cljs.core.Keyword(null,"only","only",1907811652));
var alternatives = shadow.test.runner.parse_filter(new cljs.core.Keyword(null,"filter","filter",-948537934).cljs$core$IFn$_invoke$arity$1(prefs));
return (function (id){
var and__5160__auto__ = (((only == null)) || (((cljs.core.contains_QMARK_(only,id)) || (cljs.core.contains_QMARK_(only,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.namespace(id)))))));
if(and__5160__auto__){
var or__5162__auto__ = cljs.core.empty_QMARK_(alternatives);
if(or__5162__auto__){
return or__5162__auto__;
} else {
var s = clojure.string.lower_case((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)));
return cljs.core.some((function (p1__81025_SHARP_){
return clojure.string.includes_QMARK_(s,p1__81025_SHARP_);
}),alternatives);
}
} else {
return and__5160__auto__;
}
});
});
/**
 * tests that match the filter and are not excluded, the tests the Run button would run
 */
shadow.test.runner.scope_pred = (function shadow$test$runner$scope_pred(p__81029){
var map__81030 = p__81029;
var map__81030__$1 = cljs.core.__destructure_map(map__81030);
var state = map__81030__$1;
var prefs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81030__$1,new cljs.core.Keyword(null,"prefs","prefs",-1818938470));
var pred = shadow.test.runner.filter_pred(state);
var excluded = new cljs.core.Keyword(null,"excluded","excluded",-715952088).cljs$core$IFn$_invoke$arity$1(prefs);
return (function (id){
var and__5160__auto__ = (!(cljs.core.contains_QMARK_(excluded,id)));
if(and__5160__auto__){
return pred(id);
} else {
return and__5160__auto__;
}
});
});
shadow.test.runner.all_test_ids = (function shadow$test$runner$all_test_ids(p__81032){
var map__81033 = p__81032;
var map__81033__$1 = cljs.core.__destructure_map(map__81033);
var state = map__81033__$1;
var ns_order = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81033__$1,new cljs.core.Keyword(null,"ns-order","ns-order",-942841835));
var namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81033__$1,new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469));
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.mapcat.cljs$core$IFn$_invoke$arity$1((function (p1__81031_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(namespaces,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__81031_SHARP_,new cljs.core.Keyword(null,"tests","tests",-1041085625)], null));
})),ns_order);
});
shadow.test.runner.tests_in_scope = (function shadow$test$runner$tests_in_scope(state){
return cljs.core.filterv(shadow.test.runner.scope_pred(state),shadow.test.runner.all_test_ids(state));
});
/**
 * all tests matching a filter string, ignoring the user selection
 */
shadow.test.runner.tests_matching = (function shadow$test$runner$tests_matching(state,filter_str){
return cljs.core.filterv(shadow.test.runner.filter_pred(cljs.core.assoc_in(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"filter","filter",-948537934)], null),filter_str)),shadow.test.runner.all_test_ids(state));
});
shadow.test.runner.summarize = (function shadow$test$runner$summarize(state,ids){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,id){
var map__81035 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"results","results",-1134170113),id], null));
var map__81035__$1 = cljs.core.__destructure_map(map__81035);
var result = map__81035__$1;
var pass = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81035__$1,new cljs.core.Keyword(null,"pass","pass",1574159993));
var fail = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81035__$1,new cljs.core.Keyword(null,"fail","fail",1706214930));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81035__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var duration = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81035__$1,new cljs.core.Keyword(null,"duration","duration",1444101068));
var status = shadow.test.runner.status_of(state,id);
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$6(cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$3(acc,new cljs.core.Keyword(null,"tests","tests",-1041085625),cljs.core.inc),status,cljs.core.inc),new cljs.core.Keyword(null,"assertions","assertions",-971608611),cljs.core._PLUS_,(function (){var or__5162__auto__ = pass;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})(),(function (){var or__5162__auto__ = fail;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})(),(function (){var or__5162__auto__ = error;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})()),new cljs.core.Keyword(null,"failures","failures",-912916356),cljs.core._PLUS_,(function (){var or__5162__auto__ = fail;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})()),new cljs.core.Keyword(null,"errors","errors",-908790718),cljs.core._PLUS_,(function (){var or__5162__auto__ = error;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})()),new cljs.core.Keyword(null,"duration","duration",1444101068),cljs.core._PLUS_,(function (){var or__5162__auto__ = duration;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})());
}),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"errors","errors",-908790718),new cljs.core.Keyword(null,"outdated","outdated",-33910140),new cljs.core.Keyword(null,"not-run","not-run",-848069371),new cljs.core.Keyword(null,"tests","tests",-1041085625),new cljs.core.Keyword(null,"duration","duration",1444101068),new cljs.core.Keyword(null,"running","running",1554969103),new cljs.core.Keyword(null,"queued","queued",1701634607),new cljs.core.Keyword(null,"fail","fail",1706214930),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"pass","pass",1574159993),new cljs.core.Keyword(null,"failures","failures",-912916356),new cljs.core.Keyword(null,"assertions","assertions",-971608611)],[(0),(0),(0),(0),(0),(0),(0),(0),(0),(0),(0),(0)]),ids);
});
/**
 * :running, :failed, :passed or :idle (nothing ran yet)
 */
shadow.test.runner.overall_status = (function shadow$test$runner$overall_status(state){
var map__81040 = state;
var map__81040__$1 = cljs.core.__destructure_map(map__81040);
var run = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81040__$1,new cljs.core.Keyword(null,"run","run",-1821166653));
var results = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81040__$1,new cljs.core.Keyword(null,"results","results",-1134170113));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"running","running",1554969103),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(run))){
return new cljs.core.Keyword(null,"running","running",1554969103);
} else {
if(cljs.core.truth_((function (){var or__5162__auto__ = cljs.core.some((function (p1__81039_SHARP_){
return cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fail","fail",1706214930),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__81039_SHARP_));
}),cljs.core.vals(results));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.some(cljs.core.seq,cljs.core.vals(new cljs.core.Keyword(null,"ns-reports","ns-reports",1765631696).cljs$core$IFn$_invoke$arity$1(state)));
}
})())){
return new cljs.core.Keyword(null,"failed","failed",-1397425762);
} else {
if(cljs.core.seq(results)){
return new cljs.core.Keyword(null,"passed","passed",-28165278);
} else {
return new cljs.core.Keyword(null,"idle","idle",-2007156861);

}
}
}
});
shadow.test.runner.restore_print_BANG_ = (function shadow$test$runner$restore_print_BANG_(){
var temp__5829__auto__ = new cljs.core.Keyword(null,"orig-print","orig-print",-1757538419).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(shadow.test.runner.active_ref));
if((temp__5829__auto__ == null)){
return null;
} else {
var vec__81043 = temp__5829__auto__;
var out = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81043,(0),null);
var err = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81043,(1),null);
(cljs.core._STAR_print_fn_STAR_ = out);

(cljs.core._STAR_print_err_fn_STAR_ = err);

return shadow.test.runner.active_ref.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.active_ref.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.Keyword(null,"orig-print","orig-print",-1757538419)));
}
});
shadow.test.runner.capture_print_BANG_ = (function shadow$test$runner$capture_print_BANG_(s){
if(cljs.core.truth_(new cljs.core.Keyword(null,"test","test",577538877).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(shadow.test.runner.active_ref)))){
return shadow.test.runner.active_ref.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(shadow.test.runner.active_ref.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"acc","acc",838566312),new cljs.core.Keyword(null,"out","out",-910545517)], null),cljs.core.conj,(cljs.core.truth_(cljs.core._STAR_print_newline_STAR_)?s:(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(s)+"\n"))));
} else {
return null;
}
});
shadow.test.runner.install_print_capture_BANG_ = (function shadow$test$runner$install_print_capture_BANG_(){
if(cljs.core.truth_(new cljs.core.Keyword(null,"orig-print","orig-print",-1757538419).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(shadow.test.runner.active_ref)))){
return null;
} else {
var out = cljs.core._STAR_print_fn_STAR_;
var err = cljs.core._STAR_print_err_fn_STAR_;
shadow.test.runner.active_ref.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(shadow.test.runner.active_ref.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.Keyword(null,"orig-print","orig-print",-1757538419),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [out,err], null)));

(cljs.core._STAR_print_fn_STAR_ = (function (s){
shadow.test.runner.capture_print_BANG_(s);

if(cljs.core.truth_(out)){
return (out.cljs$core$IFn$_invoke$arity$1 ? out.cljs$core$IFn$_invoke$arity$1(s) : out.call(null,s));
} else {
return console.log(s);
}
}));

return (cljs.core._STAR_print_err_fn_STAR_ = (function (s){
shadow.test.runner.capture_print_BANG_(s);

if(cljs.core.truth_(err)){
return (err.cljs$core$IFn$_invoke$arity$1 ? err.cljs$core$IFn$_invoke$arity$1(s) : err.call(null,s));
} else {
return console.error(s);
}
}));
}
});
shadow.test.runner.begin_test_BANG_ = (function shadow$test$runner$begin_test_BANG_(run_id,p__81055){
var map__81057 = p__81055;
var map__81057__$1 = cljs.core.__destructure_map(map__81057);
var m = map__81057__$1;
var the_var = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81057__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var id = shadow.test.runner.test_id(the_var);
shadow.test.runner.active_ref.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(shadow.test.runner.active_ref.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.Keyword(null,"test","test",577538877),id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"acc","acc",838566312),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"pass","pass",1574159993),(0),new cljs.core.Keyword(null,"fail","fail",1706214930),(0),new cljs.core.Keyword(null,"error","error",-978969032),(0),new cljs.core.Keyword(null,"reports","reports",1629311767),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"out","out",-910545517),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"started","started",585705024),shadow.test.runner.now()], null)], 0)));

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,(function (state){
return cljs.core.assoc_in(cljs.core.assoc_in(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"results","results",-1134170113),id,new cljs.core.Keyword(null,"status","status",-1997798413)], null),new cljs.core.Keyword(null,"running","running",1554969103)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"run","run",-1821166653),new cljs.core.Keyword(null,"current-test","current-test",1987363732)], null),id);
}));
});
shadow.test.runner.end_test_BANG_ = (function shadow$test$runner$end_test_BANG_(run_id,p__81061){
var map__81062 = p__81061;
var map__81062__$1 = cljs.core.__destructure_map(map__81062);
var m = map__81062__$1;
var the_var = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81062__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var map__81066 = cljs.core.deref(shadow.test.runner.active_ref);
var map__81066__$1 = cljs.core.__destructure_map(map__81066);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81066__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81066__$1,new cljs.core.Keyword(null,"test","test",577538877));
var acc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81066__$1,new cljs.core.Keyword(null,"acc","acc",838566312));
var map__81067 = acc;
var map__81067__$1 = cljs.core.__destructure_map(map__81067);
var pass = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81067__$1,new cljs.core.Keyword(null,"pass","pass",1574159993));
var fail = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81067__$1,new cljs.core.Keyword(null,"fail","fail",1706214930));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81067__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var reports = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81067__$1,new cljs.core.Keyword(null,"reports","reports",1629311767));
var out = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81067__$1,new cljs.core.Keyword(null,"out","out",-910545517));
var started = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81067__$1,new cljs.core.Keyword(null,"started","started",585705024));
if(cljs.core.truth_(test)){
shadow.test.runner.active_ref.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(shadow.test.runner.active_ref.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.Keyword(null,"test","test",577538877),null,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"acc","acc",838566312),null], 0)));

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,(function (state){
return cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"results","results",-1134170113),test], null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"duration","duration",1444101068),new cljs.core.Keyword(null,"fail","fail",1706214930),new cljs.core.Keyword(null,"out","out",-910545517),new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"reports","reports",1629311767),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"pass","pass",1574159993),new cljs.core.Keyword(null,"run-id","run-id",-1745267908),new cljs.core.Keyword(null,"fingerprint","fingerprint",598613022),new cljs.core.Keyword(null,"test-fn","test-fn",-1480441825)],[(shadow.test.runner.now() - started),fail,cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,out),(((error > (0)))?new cljs.core.Keyword(null,"error","error",-978969032):(((fail > (0)))?new cljs.core.Keyword(null,"fail","fail",1706214930):new cljs.core.Keyword(null,"pass","pass",1574159993)
)),test,reports,error,pass,run_id,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),ns,new cljs.core.Keyword(null,"fingerprint","fingerprint",598613022)], null)),new cljs.core.Keyword(null,"test","test",577538877).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(the_var))])),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"run","run",-1821166653),new cljs.core.Keyword(null,"completed","completed",-486056503)], null),cljs.core.inc),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"run","run",-1821166653),new cljs.core.Keyword(null,"current-test","current-test",1987363732)], null),null);
}));
} else {
return null;
}
});
shadow.test.runner.add_report_BANG_ = (function shadow$test$runner$add_report_BANG_(p__81080){
var map__81081 = p__81080;
var map__81081__$1 = cljs.core.__destructure_map(map__81081);
var m = map__81081__$1;
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81081__$1,new cljs.core.Keyword(null,"type","type",1174270348));
cljs.test.inc_report_counter_BANG_(type);

var map__81082 = cljs.core.deref(shadow.test.runner.active_ref);
var map__81082__$1 = cljs.core.__destructure_map(map__81082);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81082__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81082__$1,new cljs.core.Keyword(null,"test","test",577538877));
var report = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.select_keys(m,new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"message","message",-406056002),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"markup","markup",2143234544),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"column","column",2078222095)], null)),new cljs.core.Keyword(null,"contexts","contexts",4351546),cljs.core.vec(cljs.core.reverse(new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523).cljs$core$IFn$_invoke$arity$1(cljs.test.get_current_env()))));
if(cljs.core.truth_(test)){
return shadow.test.runner.active_ref.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(shadow.test.runner.active_ref.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"acc","acc",838566312),new cljs.core.Keyword(null,"reports","reports",1629311767)], null),cljs.core.conj,report));
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(shadow.test.runner.state_ref,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ns-reports","ns-reports",1765631696),ns], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([report], 0));
}
});
/**
 * records an error that escaped the test, eg. thrown in a callback of an async test.
 * the test will still only finish when it calls done or times out.
 * returns true if the error was attributed to a test
 */
shadow.test.runner.report_uncaught_BANG_ = (function shadow$test$runner$report_uncaught_BANG_(e){
if(cljs.core.truth_(new cljs.core.Keyword(null,"test","test",577538877).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(shadow.test.runner.active_ref)))){
shadow.test.runner.active_ref.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(shadow.test.runner.active_ref.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.Keyword(null,"acc","acc",838566312),(function (acc){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$3(acc,new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.inc),new cljs.core.Keyword(null,"reports","reports",1629311767),cljs.core.conj,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"message","message",-406056002),"Uncaught exception, thrown outside the test body (eg. in an async callback).",new cljs.core.Keyword(null,"expected","expected",1583670997),null,new cljs.core.Keyword(null,"actual","actual",107306363),e,new cljs.core.Keyword(null,"contexts","contexts",4351546),cljs.core.PersistentVector.EMPTY], null));
})));

return true;
} else {
return null;
}
});

shadow.test.runner.handle_report_BANG_ = (function shadow$test$runner$handle_report_BANG_(run_id,p__81085){
var map__81086 = p__81085;
var map__81086__$1 = cljs.core.__destructure_map(map__81086);
var m = map__81086__$1;
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81086__$1,new cljs.core.Keyword(null,"type","type",1174270348));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(run_id,new cljs.core.Keyword(null,"run-id","run-id",-1745267908).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(shadow.test.runner.active_ref)))){
var G__81087 = type;
var G__81087__$1 = (((G__81087 instanceof cljs.core.Keyword))?G__81087.fqn:null);
switch (G__81087__$1) {
case "begin-test-var":
return shadow.test.runner.begin_test_BANG_(run_id,m);

break;
case "pass":
cljs.test.inc_report_counter_BANG_(new cljs.core.Keyword(null,"pass","pass",1574159993));

return shadow.test.runner.active_ref.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(shadow.test.runner.active_ref.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"acc","acc",838566312),new cljs.core.Keyword(null,"pass","pass",1574159993)], null),cljs.core.inc));

break;
case "fail":
case "error":
if(cljs.core.truth_(new cljs.core.Keyword(null,"test","test",577538877).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(shadow.test.runner.active_ref)))){
shadow.test.runner.active_ref.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(shadow.test.runner.active_ref.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"acc","acc",838566312),type], null),cljs.core.inc));
} else {
}

return shadow.test.runner.add_report_BANG_(m);

break;
case "end-test-var":
return shadow.test.runner.end_test_BANG_(run_id,m);

break;
case "end-run-tests":
return setTimeout((function (){
return (shadow.test.runner.run_next_BANG_.cljs$core$IFn$_invoke$arity$1 ? shadow.test.runner.run_next_BANG_.cljs$core$IFn$_invoke$arity$1(run_id) : shadow.test.runner.run_next_BANG_.call(null,run_id));
}),(0));

break;
default:
return null;

}
} else {
return null;
}
});
shadow.test.runner.finish_run_BANG_ = (function shadow$test$runner$finish_run_BANG_(run_id,status){
shadow.test.runner.restore_print_BANG_();

var map__81088 = cljs.core.deref(shadow.test.runner.active_ref);
var map__81088__$1 = cljs.core.__destructure_map(map__81088);
var next = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81088__$1,new cljs.core.Keyword(null,"next","next",-117701485));
var callbacks = cljs.core.deref(shadow.test.runner.idle_callbacks_ref);
cljs.core.vreset_BANG_(shadow.test.runner.active_ref,null);

cljs.core.vreset_BANG_(shadow.test.runner.idle_callbacks_ref,cljs.core.PersistentVector.EMPTY);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,(function (state){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$variadic(state,new cljs.core.Keyword(null,"run","run",-1821166653),cljs.core.assoc,new cljs.core.Keyword(null,"status","status",-1997798413),status,new cljs.core.Keyword(null,"finished","finished",-1018867731),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.test.runner.now(),new cljs.core.Keyword(null,"current-ns","current-ns",1661653428),null,new cljs.core.Keyword(null,"current-test","current-test",1987363732),null], 0)),new cljs.core.Keyword(null,"results","results",-1134170113),(function (results){
return cljs.core.reduce_kv((function (results__$1,id,p__81090){
var map__81091 = p__81090;
var map__81091__$1 = cljs.core.__destructure_map(map__81091);
var status__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81091__$1,new cljs.core.Keyword(null,"status","status",-1997798413));
var prev = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81091__$1,new cljs.core.Keyword(null,"prev","prev",-1597069226));
if((!(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"running","running",1554969103),null,new cljs.core.Keyword(null,"queued","queued",1701634607),null], null), null),status__$1)))){
return results__$1;
} else {
if(cljs.core.truth_(prev)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(results__$1,id,prev);
} else {
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(results__$1,id);

}
}
}),results,results);
}));
}));

if(cljs.core.truth_(next)){
cljs.core.vreset_BANG_(shadow.test.runner.idle_callbacks_ref,callbacks);

var vec__81095 = next;
var ids = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81095,(0),null);
var opts = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81095,(1),null);
return (shadow.test.runner.start_run_BANG_.cljs$core$IFn$_invoke$arity$2 ? shadow.test.runner.start_run_BANG_.cljs$core$IFn$_invoke$arity$2(ids,opts) : shadow.test.runner.start_run_BANG_.call(null,ids,opts));
} else {
var seq__81098 = cljs.core.seq(callbacks);
var chunk__81099 = null;
var count__81100 = (0);
var i__81101 = (0);
while(true){
if((i__81101 < count__81100)){
var callback = chunk__81099.cljs$core$IIndexed$_nth$arity$2(null,i__81101);
(callback.cljs$core$IFn$_invoke$arity$0 ? callback.cljs$core$IFn$_invoke$arity$0() : callback.call(null));


var G__81248 = seq__81098;
var G__81249 = chunk__81099;
var G__81250 = count__81100;
var G__81251 = (i__81101 + (1));
seq__81098 = G__81248;
chunk__81099 = G__81249;
count__81100 = G__81250;
i__81101 = G__81251;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__81098);
if(temp__5825__auto__){
var seq__81098__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__81098__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__81098__$1);
var G__81252 = cljs.core.chunk_rest(seq__81098__$1);
var G__81253 = c__5694__auto__;
var G__81254 = cljs.core.count(c__5694__auto__);
var G__81255 = (0);
seq__81098 = G__81252;
chunk__81099 = G__81253;
count__81100 = G__81254;
i__81101 = G__81255;
continue;
} else {
var callback = cljs.core.first(seq__81098__$1);
(callback.cljs$core$IFn$_invoke$arity$0 ? callback.cljs$core$IFn$_invoke$arity$0() : callback.call(null));


var G__81256 = cljs.core.next(seq__81098__$1);
var G__81257 = null;
var G__81258 = (0);
var G__81259 = (0);
seq__81098 = G__81256;
chunk__81099 = G__81257;
count__81100 = G__81258;
i__81101 = G__81259;
continue;
}
} else {
return null;
}
}
break;
}
}
});
shadow.test.runner.make_env = (function shadow$test$runner$make_env(run_id){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.test.empty_env.cljs$core$IFn$_invoke$arity$0(),new cljs.core.Keyword(null,"report-fn","report-fn",-549046115),(function (p1__81107_SHARP_){
return shadow.test.runner.handle_report_BANG_(run_id,p1__81107_SHARP_);
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword("shadow.test","async-timeout","shadow.test/async-timeout",1165849608),shadow.test.runner.ASYNC_TIMEOUT], 0));
});
shadow.test.runner.run_next_BANG_ = (function shadow$test$runner$run_next_BANG_(run_id){
var map__81111 = cljs.core.deref(shadow.test.runner.active_ref);
var map__81111__$1 = cljs.core.__destructure_map(map__81111);
var active = map__81111__$1;
var queue = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81111__$1,new cljs.core.Keyword(null,"queue","queue",1455835879));
var cancel_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81111__$1,new cljs.core.Keyword(null,"cancel?","cancel?",307852972));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(run_id,new cljs.core.Keyword(null,"run-id","run-id",-1745267908).cljs$core$IFn$_invoke$arity$1(active))){
if(cljs.core.truth_((function (){var or__5162__auto__ = cancel_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.empty_QMARK_(queue);
}
})())){
return shadow.test.runner.finish_run_BANG_(run_id,(cljs.core.truth_((function (){var and__5160__auto__ = cancel_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.seq(queue);
} else {
return and__5160__auto__;
}
})())?new cljs.core.Keyword(null,"cancelled","cancelled",488726224):new cljs.core.Keyword(null,"done","done",-889844188)));
} else {
var vec__81112 = cljs.core.first(queue);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81112,(0),null);
var vars = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81112,(1),null);
shadow.test.runner.active_ref.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(shadow.test.runner.active_ref.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.Keyword(null,"queue","queue",1455835879),cljs.core.subvec.cljs$core$IFn$_invoke$arity$2(queue,(1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"ns","ns",441598760),ns,new cljs.core.Keyword(null,"test","test",577538877),null,new cljs.core.Keyword(null,"acc","acc",838566312),null], 0)));

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(shadow.test.runner.state_ref,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"run","run",-1821166653),new cljs.core.Keyword(null,"current-ns","current-ns",1661653428)], null),ns);

shadow.test.runner.install_print_capture_BANG_();

try{return shadow.test.run_test_vars.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.make_env(run_id),vars);
}catch (e81115){var e = e81115;
(cljs.test.report = shadow.test.runner.default_report);

var temp__5829__auto___81260 = new cljs.core.Keyword(null,"test","test",577538877).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(shadow.test.runner.active_ref));
if((temp__5829__auto___81260 == null)){
} else {
var test_81261 = temp__5829__auto___81260;
shadow.test.runner.end_test_BANG_(run_id,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"var","var",-769682797),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.test.runner.state_ref),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tests","tests",-1041085625),test_81261,new cljs.core.Keyword(null,"var","var",-769682797)], null))], null));
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,(function (state){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ns-reports","ns-reports",1765631696),ns], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"message","message",-406056002),"Uncaught exception, not in a test. Tests in this namespace were aborted.",new cljs.core.Keyword(null,"expected","expected",1583670997),null,new cljs.core.Keyword(null,"actual","actual",107306363),e,new cljs.core.Keyword(null,"contexts","contexts",4351546),cljs.core.PersistentVector.EMPTY], null)),new cljs.core.Keyword(null,"results","results",-1134170113),(function (results){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (results__$1,the_var){
var id = shadow.test.runner.test_id(the_var);
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"running","running",1554969103),null,new cljs.core.Keyword(null,"queued","queued",1701634607),null], null), null),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(results__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,new cljs.core.Keyword(null,"status","status",-1997798413)], null)))){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(results__$1,id);
} else {
return results__$1;
}
}),results,vars);
}));
}));

return setTimeout((function (){
return (shadow.test.runner.run_next_BANG_.cljs$core$IFn$_invoke$arity$1 ? shadow.test.runner.run_next_BANG_.cljs$core$IFn$_invoke$arity$1(run_id) : shadow.test.runner.run_next_BANG_.call(null,run_id));
}),(0));
}}
} else {
return null;
}
});
shadow.test.runner.start_run_BANG_ = (function shadow$test$runner$start_run_BANG_(ids,opts){
var state = cljs.core.deref(shadow.test.runner.state_ref);
var run_id = (new cljs.core.Keyword(null,"run-count","run-count",-924546145).cljs$core$IFn$_invoke$arity$1(state) + (1));
var id_set = cljs.core.set(ids);
var queue = cljs.core.vec(cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (ns){
var ns_ids = cljs.core.filterv(id_set,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),ns,new cljs.core.Keyword(null,"tests","tests",-1041085625)], null)));
if(cljs.core.seq(ns_ids)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ns,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__81117_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tests","tests",-1041085625),p1__81117_SHARP_,new cljs.core.Keyword(null,"var","var",-769682797)], null));
}),ns_ids)], null);
} else {
return null;
}
}),new cljs.core.Keyword(null,"ns-order","ns-order",-942841835).cljs$core$IFn$_invoke$arity$1(state)));
var ordered_ids = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.mapcat.cljs$core$IFn$_invoke$arity$1((function (p__81120){
var vec__81121 = p__81120;
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81121,(0),null);
var vars = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81121,(1),null);
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.test_id,vars);
})),queue);
cljs.core.vreset_BANG_(shadow.test.runner.active_ref,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"run-id","run-id",-1745267908),run_id,new cljs.core.Keyword(null,"queue","queue",1455835879),queue], null));

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,(function (state__$1){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state__$1,new cljs.core.Keyword(null,"run-count","run-count",-924546145),run_id),new cljs.core.Keyword(null,"run","run",-1821166653),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"id","id",-1388402092),run_id,new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"running","running",1554969103),new cljs.core.Keyword(null,"reason","reason",-2070751759),new cljs.core.Keyword(null,"reason","reason",-2070751759).cljs$core$IFn$_invoke$arity$2(opts,new cljs.core.Keyword(null,"manual","manual",-237370608)),new cljs.core.Keyword(null,"test-ids","test-ids",-916074871),ordered_ids,new cljs.core.Keyword(null,"total","total",1916810418),cljs.core.count(ordered_ids),new cljs.core.Keyword(null,"completed","completed",-486056503),(0),new cljs.core.Keyword(null,"started","started",585705024),shadow.test.runner.now()], null)),new cljs.core.Keyword(null,"results","results",-1134170113),(function (results){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (results__$1,id){
var prev = cljs.core.get.cljs$core$IFn$_invoke$arity$2(results__$1,id);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(results__$1,id,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),id,new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"queued","queued",1701634607),new cljs.core.Keyword(null,"prev","prev",-1597069226),((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"running","running",1554969103),null,new cljs.core.Keyword(null,"queued","queued",1701634607),null], null), null),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(prev)))?new cljs.core.Keyword(null,"prev","prev",-1597069226).cljs$core$IFn$_invoke$arity$1(prev):prev)], null));
}),results,ordered_ids);
})),new cljs.core.Keyword(null,"ns-reports","ns-reports",1765631696),(function (p1__81118_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc,p1__81118_SHARP_,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.first,queue));
}));
}));

setTimeout((function (){
return shadow.test.runner.run_next_BANG_(run_id);
}),(0));

return run_id;
});
/**
 * runs the given test ids, a run already in progress is cancelled once its current namespace completes
 * opts can contain :reason (:manual, :load, :reload) which is only informational
 */
shadow.test.runner.run_tests_BANG_ = (function shadow$test$runner$run_tests_BANG_(var_args){
var G__81127 = arguments.length;
switch (G__81127) {
case 1:
return shadow.test.runner.run_tests_BANG_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.test.runner.run_tests_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.test.runner.run_tests_BANG_.cljs$core$IFn$_invoke$arity$1 = (function (ids){
return shadow.test.runner.run_tests_BANG_.cljs$core$IFn$_invoke$arity$2(ids,cljs.core.PersistentArrayMap.EMPTY);
}));

(shadow.test.runner.run_tests_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ids,opts){
var ids__$1 = cljs.core.filterv((function (p1__81125_SHARP_){
return cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"tests","tests",-1041085625).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(shadow.test.runner.state_ref)),p1__81125_SHARP_);
}),ids);
if(shadow.test.runner.running_QMARK_()){
return shadow.test.runner.active_ref.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(shadow.test.runner.active_ref.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.Keyword(null,"cancel?","cancel?",307852972),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"next","next",-117701485),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ids__$1,opts], null)], 0)));
} else {
return shadow.test.runner.start_run_BANG_(ids__$1,opts);
}
}));

(shadow.test.runner.run_tests_BANG_.cljs$lang$maxFixedArity = 2);

/**
 * cancels the active run once the current namespace completes
 */
shadow.test.runner.cancel_BANG_ = (function shadow$test$runner$cancel_BANG_(){
if(shadow.test.runner.running_QMARK_()){
shadow.test.runner.active_ref.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(shadow.test.runner.active_ref.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.Keyword(null,"cancel?","cancel?",307852972),true));

return shadow.test.runner.active_ref.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.active_ref.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.Keyword(null,"next","next",-117701485)));
} else {
return null;
}
});
/**
 * calls callback once no run is active
 */
shadow.test.runner.when_idle = (function shadow$test$runner$when_idle(callback){
if(shadow.test.runner.running_QMARK_()){
return shadow.test.runner.idle_callbacks_ref.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.idle_callbacks_ref.cljs$core$IDeref$_deref$arity$1(null),callback));
} else {
return (callback.cljs$core$IFn$_invoke$arity$0 ? callback.cljs$core$IFn$_invoke$arity$0() : callback.call(null));
}
});
/**
 * stops the active run immediately, eg. when an async test refuses to complete
 */
shadow.test.runner.abandon_BANG_ = (function shadow$test$runner$abandon_BANG_(){
var temp__5829__auto__ = cljs.core.deref(shadow.test.runner.active_ref);
if((temp__5829__auto__ == null)){
return null;
} else {
var map__81129 = temp__5829__auto__;
var map__81129__$1 = cljs.core.__destructure_map(map__81129);
var run_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81129__$1,new cljs.core.Keyword(null,"run-id","run-id",-1745267908));
(cljs.test.report = shadow.test.runner.default_report);

shadow.test.runner.active_ref.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.active_ref.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.Keyword(null,"next","next",-117701485)));

return shadow.test.runner.finish_run_BANG_(run_id,new cljs.core.Keyword(null,"cancelled","cancelled",488726224));
}
});
shadow.test.runner.source_file_QMARK_ = (function shadow$test$runner$source_file_QMARK_(file){
return ((typeof file === 'string') && (((clojure.string.ends_with_QMARK_(file,".cljs")) || (clojure.string.ends_with_QMARK_(file,".cljc")))));
});
shadow.test.runner.test_location = (function shadow$test$runner$test_location(state,id){
var map__81130 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tests","tests",-1041085625),id], null));
var map__81130__$1 = cljs.core.__destructure_map(map__81130);
var file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81130__$1,new cljs.core.Keyword(null,"file","file",-1269645878));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81130__$1,new cljs.core.Keyword(null,"line","line",212345235));
if(cljs.core.truth_(file)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(file)+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(line)?(""+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(line)):null)));
} else {
return null;
}
});
/**
 * data about a thrown value
 */
shadow.test.runner.error_info = (function shadow$test$runner$error_info(e){
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"message","message",-406056002),(((e instanceof Error))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e.name)+": "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e.message)):cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([e], 0))
),new cljs.core.Keyword(null,"data","data",-232669377),cljs.core.ex_data(e),new cljs.core.Keyword(null,"cause","cause",231901252),cljs.core.ex_cause(e),new cljs.core.Keyword(null,"stack","stack",-793405930),(((e instanceof Error))?(function (){var stack = e.stack;
if(typeof stack === 'string'){
return stack;
} else {
return null;
}
})():null)], null);
});
shadow.test.runner.runtime_frame_re = /\/(cljs\.core|cljs\.test|shadow\.test|shadow\.test\.runner|goog\.[^\/]*)\.js[:?]/;
/**
 * the relevant stack frames of an error, without the test runner frames
 */
shadow.test.runner.stack_frames = (function shadow$test$runner$stack_frames(e){
var temp__5829__auto__ = new cljs.core.Keyword(null,"stack","stack",-793405930).cljs$core$IFn$_invoke$arity$1(shadow.test.runner.error_info(e));
if((temp__5829__auto__ == null)){
return null;
} else {
var stack = temp__5829__auto__;
return cljs.core.take.cljs$core$IFn$_invoke$arity$2((10),cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__81137_SHARP_){
return cljs.core.re_find(shadow.test.runner.runtime_frame_re,p1__81137_SHARP_);
}),cljs.core.take_while.cljs$core$IFn$_invoke$arity$2((function (p1__81136_SHARP_){
return cljs.core.not(cljs.core.re_find(/\/shadow\.test\.js[:?]/,p1__81136_SHARP_));
}),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__81135_SHARP_){
return cljs.core.re_find(/(^at |@).*:\d+/,p1__81135_SHARP_);
}),cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split_lines(stack))))));
}
});
shadow.test.runner.indent_lines = (function shadow$test$runner$indent_lines(s,n){
return clojure.string.replace(s,/\n/,(""+"\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(" ".repeat(n))));
});
shadow.test.runner.label_value = (function shadow$test$runner$label_value(label,x){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(label.padStart((8)))+": "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(shadow.test.diff.pp_str.cljs$core$IFn$_invoke$arity$2(x,(10)))+"\n");
});
/**
 * the parts of a report shown to the user, each [label value-or-text kind]
 * shared by the text and UI renderers so they show the same thing
 */
shadow.test.runner.report_sections = (function shadow$test$runner$report_sections(p__81138){
var map__81139 = p__81138;
var map__81139__$1 = cljs.core.__destructure_map(map__81139);
var report = map__81139__$1;
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81139__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var expected = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81139__$1,new cljs.core.Keyword(null,"expected","expected",1583670997));
var actual = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81139__$1,new cljs.core.Keyword(null,"actual","actual",107306363));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"error","error",-978969032),type)){
var map__81140 = shadow.test.runner.error_info(actual);
var map__81140__$1 = cljs.core.__destructure_map(map__81140);
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81140__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81140__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var cause = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81140__$1,new cljs.core.Keyword(null,"cause","cause",231901252));
var G__81141 = cljs.core.PersistentVector.EMPTY;
var G__81141__$1 = (((!((expected == null))))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__81141,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"expected","expected",1583670997),expected,new cljs.core.Keyword(null,"value","value",305978217)], null)):G__81141);
var G__81141__$2 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__81141__$1,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032),message,new cljs.core.Keyword(null,"text","text",-1790561697)], null))
;
var G__81141__$3 = (((!((data == null))))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__81141__$2,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"data","data",-232669377),data,new cljs.core.Keyword(null,"value","value",305978217)], null)):G__81141__$2);
if((!((cause == null)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__81141__$3,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"cause","cause",231901252),new cljs.core.Keyword(null,"message","message",-406056002).cljs$core$IFn$_invoke$arity$1(shadow.test.runner.error_info(cause)),new cljs.core.Keyword(null,"text","text",-1790561697)], null));
} else {
return G__81141__$3;
}
} else {
var temp__5827__auto__ = shadow.test.diff.report_diff(report);
if((temp__5827__auto__ == null)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"expected","expected",1583670997),expected,new cljs.core.Keyword(null,"value","value",305978217)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"actual","actual",107306363),actual,new cljs.core.Keyword(null,"value","value",305978217)], null)], null);
} else {
var diff = temp__5827__auto__;
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"expected","expected",1583670997),expected,new cljs.core.Keyword(null,"value","value",305978217)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"actual","actual",107306363),diff,new cljs.core.Keyword(null,"value","value",305978217)], null)], null);
}
}
});
shadow.test.runner.report__GT_text = (function shadow$test$runner$report__GT_text(state,test_id,p__81143){
var map__81144 = p__81143;
var map__81144__$1 = cljs.core.__destructure_map(map__81144);
var report = map__81144__$1;
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81144__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81144__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var contexts = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81144__$1,new cljs.core.Keyword(null,"contexts","contexts",4351546));
var file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81144__$1,new cljs.core.Keyword(null,"file","file",-1269645878));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81144__$1,new cljs.core.Keyword(null,"line","line",212345235));
var actual = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81144__$1,new cljs.core.Keyword(null,"actual","actual",107306363));
var location__$1 = (function (){var or__5162__auto__ = ((shadow.test.runner.source_file_QMARK_(file))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(file)+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(line)?(""+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(line)):null))):null);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
if(cljs.core.truth_(test_id)){
return shadow.test.runner.test_location(state,test_id);
} else {
return null;
}
}
})();
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"error","error",-978969032),type))?"ERROR":"FAIL"))+" in "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = test_id;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "fixture";
}
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(location__$1)?(""+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(location__$1)+")"):null))+"\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core.seq(contexts))?(""+" testing: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(" ",contexts))+"\n"):null))+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(message)?(""+" message: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(shadow.test.runner.indent_lines((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(message)),(10)))+"\n"):null))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__81147){
var vec__81148 = p__81147;
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81148,(0),null);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81148,(1),null);
var kind = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81148,(2),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(kind,new cljs.core.Keyword(null,"text","text",-1790561697))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(label).padStart((8)))+": "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(shadow.test.runner.indent_lines((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)),(10)))+"\n");
} else {
return shadow.test.runner.label_value(cljs.core.name(label),x);
}
}),shadow.test.runner.report_sections(report))))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"error","error",-978969032),type))?(function (){var temp__5829__auto__ = cljs.core.seq(shadow.test.runner.stack_frames(actual));
if((temp__5829__auto__ == null)){
return null;
} else {
var frames = temp__5829__auto__;
return (""+"   stack: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n          ",frames))+"\n");
}
})():null)));
});
/**
 * same format as cljs.test, so tools looking for it keep working
 */
shadow.test.runner.summary_text = (function shadow$test$runner$summary_text(p__81152){
var map__81153 = p__81152;
var map__81153__$1 = cljs.core.__destructure_map(map__81153);
var tests = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81153__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var assertions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81153__$1,new cljs.core.Keyword(null,"assertions","assertions",-971608611));
var failures = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81153__$1,new cljs.core.Keyword(null,"failures","failures",-912916356));
var errors = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81153__$1,new cljs.core.Keyword(null,"errors","errors",-908790718));
return (""+"Ran "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tests)+" tests containing "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(assertions)+" assertions.\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(failures)+" failures, "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(errors)+" errors.");
});
/**
 * [test-id report] for all failures, in test order. test-id is nil for ns level reports
 */
shadow.test.runner.failure_reports = (function shadow$test$runner$failure_reports(state,ids){
var id_set = cljs.core.set(ids);
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2((function (){var iter__5649__auto__ = (function shadow$test$runner$failure_reports_$_iter__81155(s__81156){
return (new cljs.core.LazySeq(null,(function (){
var s__81156__$1 = s__81156;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__81156__$1);
if(temp__5825__auto__){
var xs__6385__auto__ = temp__5825__auto__;
var ns = cljs.core.first(xs__6385__auto__);
var iterys__5645__auto__ = ((function (s__81156__$1,ns,xs__6385__auto__,temp__5825__auto__,id_set){
return (function shadow$test$runner$failure_reports_$_iter__81155_$_iter__81157(s__81158){
return (new cljs.core.LazySeq(null,((function (s__81156__$1,ns,xs__6385__auto__,temp__5825__auto__,id_set){
return (function (){
var s__81158__$1 = s__81158;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__81158__$1);
if(temp__5825__auto____$1){
var s__81158__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__81158__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__81158__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__81160 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__81159 = (0);
while(true){
if((i__81159 < size__5648__auto__)){
var report = cljs.core._nth(c__5647__auto__,i__81159);
if(cljs.core.truth_(cljs.core.some(((function (i__81159,s__81158__$1,s__81156__$1,report,c__5647__auto__,size__5648__auto__,b__81160,s__81158__$2,temp__5825__auto____$1,ns,xs__6385__auto__,temp__5825__auto__,id_set){
return (function (p1__81154_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ns,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.namespace(p1__81154_SHARP_)));
});})(i__81159,s__81158__$1,s__81156__$1,report,c__5647__auto__,size__5648__auto__,b__81160,s__81158__$2,temp__5825__auto____$1,ns,xs__6385__auto__,temp__5825__auto__,id_set))
,ids))){
cljs.core.chunk_append(b__81160,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,report], null));

var G__81327 = (i__81159 + (1));
i__81159 = G__81327;
continue;
} else {
var G__81328 = (i__81159 + (1));
i__81159 = G__81328;
continue;
}
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__81160),shadow$test$runner$failure_reports_$_iter__81155_$_iter__81157(cljs.core.chunk_rest(s__81158__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__81160),null);
}
} else {
var report = cljs.core.first(s__81158__$2);
if(cljs.core.truth_(cljs.core.some(((function (s__81158__$1,s__81156__$1,report,s__81158__$2,temp__5825__auto____$1,ns,xs__6385__auto__,temp__5825__auto__,id_set){
return (function (p1__81154_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ns,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.namespace(p1__81154_SHARP_)));
});})(s__81158__$1,s__81156__$1,report,s__81158__$2,temp__5825__auto____$1,ns,xs__6385__auto__,temp__5825__auto__,id_set))
,ids))){
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,report], null),shadow$test$runner$failure_reports_$_iter__81155_$_iter__81157(cljs.core.rest(s__81158__$2)));
} else {
var G__81329 = cljs.core.rest(s__81158__$2);
s__81158__$1 = G__81329;
continue;
}
}
} else {
return null;
}
break;
}
});})(s__81156__$1,ns,xs__6385__auto__,temp__5825__auto__,id_set))
,null,null));
});})(s__81156__$1,ns,xs__6385__auto__,temp__5825__auto__,id_set))
;
var fs__5646__auto__ = cljs.core.seq(iterys__5645__auto__(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ns-reports","ns-reports",1765631696),ns], null))));
if(fs__5646__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5646__auto__,shadow$test$runner$failure_reports_$_iter__81155(cljs.core.rest(s__81156__$1)));
} else {
var G__81330 = cljs.core.rest(s__81156__$1);
s__81156__$1 = G__81330;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(new cljs.core.Keyword(null,"ns-order","ns-order",-942841835).cljs$core$IFn$_invoke$arity$1(state));
})(),(function (){var iter__5649__auto__ = (function shadow$test$runner$failure_reports_$_iter__81162(s__81163){
return (new cljs.core.LazySeq(null,(function (){
var s__81163__$1 = s__81163;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__81163__$1);
if(temp__5825__auto__){
var xs__6385__auto__ = temp__5825__auto__;
var id = cljs.core.first(xs__6385__auto__);
if(cljs.core.contains_QMARK_(id_set,id)){
var iterys__5645__auto__ = ((function (s__81163__$1,id,xs__6385__auto__,temp__5825__auto__,id_set){
return (function shadow$test$runner$failure_reports_$_iter__81162_$_iter__81164(s__81165){
return (new cljs.core.LazySeq(null,((function (s__81163__$1,id,xs__6385__auto__,temp__5825__auto__,id_set){
return (function (){
var s__81165__$1 = s__81165;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__81165__$1);
if(temp__5825__auto____$1){
var s__81165__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__81165__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__81165__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__81167 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__81166 = (0);
while(true){
if((i__81166 < size__5648__auto__)){
var report = cljs.core._nth(c__5647__auto__,i__81166);
cljs.core.chunk_append(b__81167,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,report], null));

var G__81335 = (i__81166 + (1));
i__81166 = G__81335;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__81167),shadow$test$runner$failure_reports_$_iter__81162_$_iter__81164(cljs.core.chunk_rest(s__81165__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__81167),null);
}
} else {
var report = cljs.core.first(s__81165__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,report], null),shadow$test$runner$failure_reports_$_iter__81162_$_iter__81164(cljs.core.rest(s__81165__$2)));
}
} else {
return null;
}
break;
}
});})(s__81163__$1,id,xs__6385__auto__,temp__5825__auto__,id_set))
,null,null));
});})(s__81163__$1,id,xs__6385__auto__,temp__5825__auto__,id_set))
;
var fs__5646__auto__ = cljs.core.seq(iterys__5645__auto__(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"results","results",-1134170113),id,new cljs.core.Keyword(null,"reports","reports",1629311767)], null))));
if(fs__5646__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5646__auto__,shadow$test$runner$failure_reports_$_iter__81162(cljs.core.rest(s__81163__$1)));
} else {
var G__81349 = cljs.core.rest(s__81163__$1);
s__81163__$1 = G__81349;
continue;
}
} else {
var G__81354 = cljs.core.rest(s__81163__$1);
s__81163__$1 = G__81354;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(shadow.test.runner.all_test_ids(state));
})());
});
/**
 * plain text report of the current state of all tests, or the given test ids
 */
shadow.test.runner.text_report = (function shadow$test$runner$text_report(var_args){
var G__81169 = arguments.length;
switch (G__81169) {
case 0:
return shadow.test.runner.text_report.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return shadow.test.runner.text_report.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.test.runner.text_report.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.test.runner.text_report.cljs$core$IFn$_invoke$arity$0 = (function (){
return shadow.test.runner.text_report.cljs$core$IFn$_invoke$arity$1(cljs.core.deref(shadow.test.runner.state_ref));
}));

(shadow.test.runner.text_report.cljs$core$IFn$_invoke$arity$1 = (function (state){
return shadow.test.runner.text_report.cljs$core$IFn$_invoke$arity$2(state,shadow.test.runner.all_test_ids(state));
}));

(shadow.test.runner.text_report.cljs$core$IFn$_invoke$arity$2 = (function (state,ids){
var summary = shadow.test.runner.summarize(state,ids);
var failures = shadow.test.runner.failure_reports(state,ids);
var not_run = (new cljs.core.Keyword(null,"not-run","not-run",-848069371).cljs$core$IFn$_invoke$arity$1(summary) + new cljs.core.Keyword(null,"outdated","outdated",-33910140).cljs$core$IFn$_invoke$arity$1(summary));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__81170){
var vec__81171 = p__81170;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81171,(0),null);
var report = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81171,(1),null);
return shadow.test.runner.report__GT_text(state,id,report);
}),failures)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core.seq(failures))?"\n":null))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(shadow.test.runner.summary_text(cljs.core.update.cljs$core$IFn$_invoke$arity$4(summary,new cljs.core.Keyword(null,"tests","tests",-1041085625),cljs.core._,not_run)))+cljs.core.str.cljs$core$IFn$_invoke$arity$1((((not_run > (0)))?(""+"\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(not_run)+" tests did not run or are outdated."):null)));
}));

(shadow.test.runner.text_report.cljs$lang$maxFixedArity = 2);

shadow.test.runner.report__GT_json = (function shadow$test$runner$report__GT_json(state,test_id,p__81174){
var map__81175 = p__81174;
var map__81175__$1 = cljs.core.__destructure_map(map__81175);
var report = map__81175__$1;
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81175__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81175__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var contexts = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81175__$1,new cljs.core.Keyword(null,"contexts","contexts",4351546));
var text_of = (function (x){
return shadow.test.diff.pp_str.cljs$core$IFn$_invoke$arity$1(x);
});
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),cljs.core.name(type),new cljs.core.Keyword(null,"message","message",-406056002),message,new cljs.core.Keyword(null,"testing","testing",1161668703),contexts,new cljs.core.Keyword(null,"text","text",-1790561697),shadow.test.runner.report__GT_text(state,test_id,report)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__81176){
var vec__81177 = p__81176;
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81177,(0),null);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81177,(1),null);
var kind = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81177,(2),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [label,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"text","text",-1790561697),kind))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)):text_of(x))], null);
})),shadow.test.runner.report_sections(report));
});
/**
 * the current state as JSON compatible data
 */
shadow.test.runner.export$ = (function shadow$test$runner$export(var_args){
var G__81182 = arguments.length;
switch (G__81182) {
case 0:
return shadow.test.runner.export$.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return shadow.test.runner.export$.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.test.runner.export$.cljs$core$IFn$_invoke$arity$0 = (function (){
return shadow.test.runner.export$.cljs$core$IFn$_invoke$arity$1(cljs.core.deref(shadow.test.runner.state_ref));
}));

(shadow.test.runner.export$.cljs$core$IFn$_invoke$arity$1 = (function (state){
var ids = shadow.test.runner.all_test_ids(state);
var summary = shadow.test.runner.summarize(state,ids);
var map__81183 = state;
var map__81183__$1 = cljs.core.__destructure_map(map__81183);
var run = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81183__$1,new cljs.core.Keyword(null,"run","run",-1821166653));
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"status","status",-1997798413),cljs.core.name(shadow.test.runner.overall_status(state)),new cljs.core.Keyword(null,"summary","summary",380847952),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"tests","tests",-1041085625),new cljs.core.Keyword(null,"tests","tests",-1041085625).cljs$core$IFn$_invoke$arity$1(summary),new cljs.core.Keyword(null,"passed","passed",-28165278),new cljs.core.Keyword(null,"pass","pass",1574159993).cljs$core$IFn$_invoke$arity$1(summary),new cljs.core.Keyword(null,"failed","failed",-1397425762),new cljs.core.Keyword(null,"fail","fail",1706214930).cljs$core$IFn$_invoke$arity$1(summary),new cljs.core.Keyword(null,"errors","errors",-908790718),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(summary),new cljs.core.Keyword(null,"notRun","notRun",-559615812),((new cljs.core.Keyword(null,"not-run","not-run",-848069371).cljs$core$IFn$_invoke$arity$1(summary) + new cljs.core.Keyword(null,"queued","queued",1701634607).cljs$core$IFn$_invoke$arity$1(summary)) + new cljs.core.Keyword(null,"running","running",1554969103).cljs$core$IFn$_invoke$arity$1(summary)),new cljs.core.Keyword(null,"outdated","outdated",-33910140),new cljs.core.Keyword(null,"outdated","outdated",-33910140).cljs$core$IFn$_invoke$arity$1(summary),new cljs.core.Keyword(null,"assertions","assertions",-971608611),new cljs.core.Keyword(null,"assertions","assertions",-971608611).cljs$core$IFn$_invoke$arity$1(summary)], null),new cljs.core.Keyword(null,"run","run",-1821166653),(cljs.core.truth_(run)?new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(run),new cljs.core.Keyword(null,"status","status",-1997798413),cljs.core.name(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(run)),new cljs.core.Keyword(null,"reason","reason",-2070751759),(function (){var G__81184 = new cljs.core.Keyword(null,"reason","reason",-2070751759).cljs$core$IFn$_invoke$arity$1(run);
if((G__81184 == null)){
return null;
} else {
return cljs.core.name(G__81184);
}
})(),new cljs.core.Keyword(null,"testIds","testIds",448272587),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.str,new cljs.core.Keyword(null,"test-ids","test-ids",-916074871).cljs$core$IFn$_invoke$arity$1(run)),new cljs.core.Keyword(null,"completed","completed",-486056503),new cljs.core.Keyword(null,"completed","completed",-486056503).cljs$core$IFn$_invoke$arity$1(run),new cljs.core.Keyword(null,"durationMs","durationMs",1439579766),(function (){var temp__5829__auto__ = new cljs.core.Keyword(null,"finished","finished",-1018867731).cljs$core$IFn$_invoke$arity$1(run);
if((temp__5829__auto__ == null)){
return null;
} else {
var finished = temp__5829__auto__;
return Math.round((finished - new cljs.core.Keyword(null,"started","started",585705024).cljs$core$IFn$_invoke$arity$1(run)));
}
})()], null):null),new cljs.core.Keyword(null,"namespaceErrors","namespaceErrors",432420615),cljs.core.vec((function (){var iter__5649__auto__ = (function shadow$test$runner$iter__81185(s__81186){
return (new cljs.core.LazySeq(null,(function (){
var s__81186__$1 = s__81186;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__81186__$1);
if(temp__5825__auto__){
var xs__6385__auto__ = temp__5825__auto__;
var ns = cljs.core.first(xs__6385__auto__);
var iterys__5645__auto__ = ((function (s__81186__$1,ns,xs__6385__auto__,temp__5825__auto__,ids,summary,map__81183,map__81183__$1,run){
return (function shadow$test$runner$iter__81185_$_iter__81187(s__81188){
return (new cljs.core.LazySeq(null,((function (s__81186__$1,ns,xs__6385__auto__,temp__5825__auto__,ids,summary,map__81183,map__81183__$1,run){
return (function (){
var s__81188__$1 = s__81188;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__81188__$1);
if(temp__5825__auto____$1){
var s__81188__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__81188__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__81188__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__81190 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__81189 = (0);
while(true){
if((i__81189 < size__5648__auto__)){
var report = cljs.core._nth(c__5647__auto__,i__81189);
cljs.core.chunk_append(b__81190,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(shadow.test.runner.report__GT_json(state,null,report),new cljs.core.Keyword(null,"ns","ns",441598760),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns))));

var G__81385 = (i__81189 + (1));
i__81189 = G__81385;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__81190),shadow$test$runner$iter__81185_$_iter__81187(cljs.core.chunk_rest(s__81188__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__81190),null);
}
} else {
var report = cljs.core.first(s__81188__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(shadow.test.runner.report__GT_json(state,null,report),new cljs.core.Keyword(null,"ns","ns",441598760),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns))),shadow$test$runner$iter__81185_$_iter__81187(cljs.core.rest(s__81188__$2)));
}
} else {
return null;
}
break;
}
});})(s__81186__$1,ns,xs__6385__auto__,temp__5825__auto__,ids,summary,map__81183,map__81183__$1,run))
,null,null));
});})(s__81186__$1,ns,xs__6385__auto__,temp__5825__auto__,ids,summary,map__81183,map__81183__$1,run))
;
var fs__5646__auto__ = cljs.core.seq(iterys__5645__auto__(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ns-reports","ns-reports",1765631696),ns], null))));
if(fs__5646__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5646__auto__,shadow$test$runner$iter__81185(cljs.core.rest(s__81186__$1)));
} else {
var G__81390 = cljs.core.rest(s__81186__$1);
s__81186__$1 = G__81390;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(new cljs.core.Keyword(null,"ns-order","ns-order",-942841835).cljs$core$IFn$_invoke$arity$1(state));
})()),new cljs.core.Keyword(null,"tests","tests",-1041085625),cljs.core.vec((function (){var iter__5649__auto__ = (function shadow$test$runner$iter__81191(s__81192){
return (new cljs.core.LazySeq(null,(function (){
var s__81192__$1 = s__81192;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__81192__$1);
if(temp__5825__auto__){
var s__81192__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__81192__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__81192__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__81194 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__81193 = (0);
while(true){
if((i__81193 < size__5648__auto__)){
var id = cljs.core._nth(c__5647__auto__,i__81193);
var map__81195 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tests","tests",-1041085625),id], null));
var map__81195__$1 = cljs.core.__destructure_map(map__81195);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81195__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81195__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81195__$1,new cljs.core.Keyword(null,"file","file",-1269645878));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81195__$1,new cljs.core.Keyword(null,"line","line",212345235));
var map__81196 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"results","results",-1134170113),id], null));
var map__81196__$1 = cljs.core.__destructure_map(map__81196);
var pass = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81196__$1,new cljs.core.Keyword(null,"pass","pass",1574159993));
var fail = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81196__$1,new cljs.core.Keyword(null,"fail","fail",1706214930));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81196__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var duration = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81196__$1,new cljs.core.Keyword(null,"duration","duration",1444101068));
var out = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81196__$1,new cljs.core.Keyword(null,"out","out",-910545517));
var reports = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81196__$1,new cljs.core.Keyword(null,"reports","reports",1629311767));
cljs.core.chunk_append(b__81194,cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"out","out",-910545517),new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"durationMs","durationMs",1439579766),new cljs.core.Keyword(null,"failures","failures",-912916356),new cljs.core.Keyword(null,"assertions","assertions",-971608611)],[(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),file,line,((cljs.core.seq(out))?out:null),cljs.core.name(shadow.test.runner.status_of(state,id)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)),(cljs.core.truth_(duration)?Math.round(duration):null),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(((function (i__81193,map__81195,map__81195__$1,ns,name,file,line,map__81196,map__81196__$1,pass,fail,error,duration,out,reports,id,c__5647__auto__,size__5648__auto__,b__81194,s__81192__$2,temp__5825__auto__,ids,summary,map__81183,map__81183__$1,run){
return (function (p1__81180_SHARP_){
return shadow.test.runner.report__GT_json(state,id,p1__81180_SHARP_);
});})(i__81193,map__81195,map__81195__$1,ns,name,file,line,map__81196,map__81196__$1,pass,fail,error,duration,out,reports,id,c__5647__auto__,size__5648__auto__,b__81194,s__81192__$2,temp__5825__auto__,ids,summary,map__81183,map__81183__$1,run))
,reports),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"pass","pass",1574159993),(function (){var or__5162__auto__ = pass;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})(),new cljs.core.Keyword(null,"fail","fail",1706214930),(function (){var or__5162__auto__ = fail;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})(),new cljs.core.Keyword(null,"error","error",-978969032),(function (){var or__5162__auto__ = error;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})()], null)]));

var G__81424 = (i__81193 + (1));
i__81193 = G__81424;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__81194),shadow$test$runner$iter__81191(cljs.core.chunk_rest(s__81192__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__81194),null);
}
} else {
var id = cljs.core.first(s__81192__$2);
var map__81197 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tests","tests",-1041085625),id], null));
var map__81197__$1 = cljs.core.__destructure_map(map__81197);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81197__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81197__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81197__$1,new cljs.core.Keyword(null,"file","file",-1269645878));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81197__$1,new cljs.core.Keyword(null,"line","line",212345235));
var map__81198 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"results","results",-1134170113),id], null));
var map__81198__$1 = cljs.core.__destructure_map(map__81198);
var pass = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81198__$1,new cljs.core.Keyword(null,"pass","pass",1574159993));
var fail = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81198__$1,new cljs.core.Keyword(null,"fail","fail",1706214930));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81198__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var duration = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81198__$1,new cljs.core.Keyword(null,"duration","duration",1444101068));
var out = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81198__$1,new cljs.core.Keyword(null,"out","out",-910545517));
var reports = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81198__$1,new cljs.core.Keyword(null,"reports","reports",1629311767));
return cljs.core.cons(cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"out","out",-910545517),new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"durationMs","durationMs",1439579766),new cljs.core.Keyword(null,"failures","failures",-912916356),new cljs.core.Keyword(null,"assertions","assertions",-971608611)],[(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)),file,line,((cljs.core.seq(out))?out:null),cljs.core.name(shadow.test.runner.status_of(state,id)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)),(cljs.core.truth_(duration)?Math.round(duration):null),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(((function (map__81197,map__81197__$1,ns,name,file,line,map__81198,map__81198__$1,pass,fail,error,duration,out,reports,id,s__81192__$2,temp__5825__auto__,ids,summary,map__81183,map__81183__$1,run){
return (function (p1__81180_SHARP_){
return shadow.test.runner.report__GT_json(state,id,p1__81180_SHARP_);
});})(map__81197,map__81197__$1,ns,name,file,line,map__81198,map__81198__$1,pass,fail,error,duration,out,reports,id,s__81192__$2,temp__5825__auto__,ids,summary,map__81183,map__81183__$1,run))
,reports),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"pass","pass",1574159993),(function (){var or__5162__auto__ = pass;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})(),new cljs.core.Keyword(null,"fail","fail",1706214930),(function (){var or__5162__auto__ = fail;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})(),new cljs.core.Keyword(null,"error","error",-978969032),(function (){var or__5162__auto__ = error;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})()], null)]),shadow$test$runner$iter__81191(cljs.core.rest(s__81192__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(ids);
})())], null);
}));

(shadow.test.runner.export$.cljs$lang$maxFixedArity = 1);

/**
 * prints the result of the last run to the console
 */
shadow.test.runner.print_run_report_BANG_ = (function shadow$test$runner$print_run_report_BANG_(state){
var map__81199 = new cljs.core.Keyword(null,"run","run",-1821166653).cljs$core$IFn$_invoke$arity$1(state);
var map__81199__$1 = cljs.core.__destructure_map(map__81199);
var test_ids = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81199__$1,new cljs.core.Keyword(null,"test-ids","test-ids",-916074871));
var status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81199__$1,new cljs.core.Keyword(null,"status","status",-1997798413));
var reason = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81199__$1,new cljs.core.Keyword(null,"reason","reason",-2070751759));
var started = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81199__$1,new cljs.core.Keyword(null,"started","started",585705024));
var finished = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81199__$1,new cljs.core.Keyword(null,"finished","finished",-1018867731));
var summary = shadow.test.runner.summarize(state,test_ids);
var summary__$1 = cljs.core.update.cljs$core$IFn$_invoke$arity$6(summary,new cljs.core.Keyword(null,"tests","tests",-1041085625),cljs.core._,new cljs.core.Keyword(null,"not-run","not-run",-848069371).cljs$core$IFn$_invoke$arity$1(summary),new cljs.core.Keyword(null,"queued","queued",1701634607).cljs$core$IFn$_invoke$arity$1(summary),new cljs.core.Keyword(null,"running","running",1554969103).cljs$core$IFn$_invoke$arity$1(summary));
var failures = shadow.test.runner.failure_reports(state,test_ids);
var seq__81200_81432 = cljs.core.seq(failures);
var chunk__81201_81433 = null;
var count__81202_81434 = (0);
var i__81203_81435 = (0);
while(true){
if((i__81203_81435 < count__81202_81434)){
var vec__81212_81436 = chunk__81201_81433.cljs$core$IIndexed$_nth$arity$2(null,i__81203_81435);
var id_81437 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81212_81436,(0),null);
var map__81215_81438 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81212_81436,(1),null);
var map__81215_81439__$1 = cljs.core.__destructure_map(map__81215_81438);
var report_81440 = map__81215_81439__$1;
var type_81441 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81215_81439__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var actual_81442 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81215_81439__$1,new cljs.core.Keyword(null,"actual","actual",107306363));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"error","error",-978969032),type_81441)) && ((actual_81442 instanceof Error)))){
console.error(shadow.test.runner.report__GT_text(state,id_81437,report_81440),actual_81442);
} else {
console.error(shadow.test.runner.report__GT_text(state,id_81437,report_81440));
}


var G__81447 = seq__81200_81432;
var G__81448 = chunk__81201_81433;
var G__81449 = count__81202_81434;
var G__81450 = (i__81203_81435 + (1));
seq__81200_81432 = G__81447;
chunk__81201_81433 = G__81448;
count__81202_81434 = G__81449;
i__81203_81435 = G__81450;
continue;
} else {
var temp__5825__auto___81451 = cljs.core.seq(seq__81200_81432);
if(temp__5825__auto___81451){
var seq__81200_81452__$1 = temp__5825__auto___81451;
if(cljs.core.chunked_seq_QMARK_(seq__81200_81452__$1)){
var c__5694__auto___81453 = cljs.core.chunk_first(seq__81200_81452__$1);
var G__81454 = cljs.core.chunk_rest(seq__81200_81452__$1);
var G__81455 = c__5694__auto___81453;
var G__81456 = cljs.core.count(c__5694__auto___81453);
var G__81457 = (0);
seq__81200_81432 = G__81454;
chunk__81201_81433 = G__81455;
count__81202_81434 = G__81456;
i__81203_81435 = G__81457;
continue;
} else {
var vec__81216_81458 = cljs.core.first(seq__81200_81452__$1);
var id_81459 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81216_81458,(0),null);
var map__81219_81460 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81216_81458,(1),null);
var map__81219_81461__$1 = cljs.core.__destructure_map(map__81219_81460);
var report_81462 = map__81219_81461__$1;
var type_81463 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81219_81461__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var actual_81464 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81219_81461__$1,new cljs.core.Keyword(null,"actual","actual",107306363));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"error","error",-978969032),type_81463)) && ((actual_81464 instanceof Error)))){
console.error(shadow.test.runner.report__GT_text(state,id_81459,report_81462),actual_81464);
} else {
console.error(shadow.test.runner.report__GT_text(state,id_81459,report_81462));
}


var G__81465 = cljs.core.next(seq__81200_81452__$1);
var G__81466 = null;
var G__81467 = (0);
var G__81468 = (0);
seq__81200_81432 = G__81465;
chunk__81201_81433 = G__81466;
count__81202_81434 = G__81467;
i__81203_81435 = G__81468;
continue;
}
} else {
}
}
break;
}

var text = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(shadow.test.runner.summary_text(summary__$1))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cancelled","cancelled",488726224),status))?"\nRun cancelled, not all tests completed.":null))+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var all = shadow.test.runner.all_test_ids(state);
if((cljs.core.count(test_ids) < cljs.core.count(all))){
var map__81220 = shadow.test.runner.summarize(state,all);
var map__81220__$1 = cljs.core.__destructure_map(map__81220);
var fail = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81220__$1,new cljs.core.Keyword(null,"fail","fail",1706214930));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81220__$1,new cljs.core.Keyword(null,"error","error",-978969032));
return (""+"\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(test_ids))+" of "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(all))+" tests ran"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"reload","reload",863702807),reason))?" (affected by reload)":null))+". Overall: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fail)+" failed tests, "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(error)+" tests with errors.");
} else {
return null;
}
})()));
if(((cljs.core.seq(failures)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cancelled","cancelled",488726224),status)))){
return console.warn(text);
} else {
return console.log(text);
}
});

//# sourceMappingURL=shadow.test.runner.js.map
