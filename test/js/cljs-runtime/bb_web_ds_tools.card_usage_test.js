import "./cljs_env.js";
import "./cljs.core.js";
import "./cljs.test.js";
import "./re_frame.core.js";
import "./clojure.walk.js";
import "./bb_web_ds_tools.core.js";
import "./bb_web_ds_tools.components.common.js";
import "./bb_web_ds_tools.components.layout.js";
import "./bb_web_ds_tools.components.layout.tool_view.js";
import "./bb_web_ds_tools.views.malli.js";
import "./bb_web_ds_tools.views.honeysql.js";
import "./bb_web_ds_tools.test_setup.js";
goog.provide('bb_web_ds_tools.card_usage_test');
bb_web_ds_tools.card_usage_test.cljs_test_each_fixtures = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.test_setup.suppress_re_frame_warnings], null);
bb_web_ds_tools.card_usage_test.find_component_usages = (function bb_web_ds_tools$card_usage_test$find_component_usages(component,hiccup){
var usages = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY);
clojure.walk.postwalk((function (x){
if(((cljs.core.vector_QMARK_(x)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.first(x),component)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(usages,cljs.core.conj,x);
} else {
}

return x;
}),hiccup);

return cljs.core.deref(usages);
});
bb_web_ds_tools.card_usage_test.get_render = (function bb_web_ds_tools$card_usage_test$get_render(component_fn){
var res = (component_fn.cljs$core$IFn$_invoke$arity$0 ? component_fn.cljs$core$IFn$_invoke$arity$0() : component_fn.call(null));
if(cljs.core.fn_QMARK_(res)){
return (res.cljs$core$IFn$_invoke$arity$0 ? res.cljs$core$IFn$_invoke$arity$0() : res.call(null));
} else {
return res;
}
});
bb_web_ds_tools.card_usage_test.honeysql_layout_test = (function bb_web_ds_tools$card_usage_test$honeysql_layout_test(){
return cljs.test.test_var(bb_web_ds_tools.card_usage_test.honeysql_layout_test.cljs$lang$var);
});
bb_web_ds_tools.card_usage_test.honeysql_layout_test.cljs$lang$test = (function (){
re_frame.core.dispatch_sync(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","initialize","honeysql/initialize",28712902)], null));

var hiccup = bb_web_ds_tools.card_usage_test.get_render(bb_web_ds_tools.views.honeysql.panel);
var rows = bb_web_ds_tools.card_usage_test.find_component_usages(bb_web_ds_tools.components.layout.tool_view.tool_view,hiccup);
try{var values__2380__auto___70440 = (new cljs.core.List(null,rows,null,(1),null));
var result__2381__auto___70441 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.seq,values__2380__auto___70440);
if(cljs.core.truth_(result__2381__auto___70441)){
cljs.test.report.call(null,cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)],["bb_web_ds_tools/card_usage_test.cljs",19,new cljs.core.Keyword(null,"pass","pass",1574159993),9,33,cljs.core.list(new cljs.core.Symbol(null,"seq","seq",-177272256,null),new cljs.core.Symbol(null,"rows","rows",-1804386089,null)),33,cljs.core.cons(new cljs.core.Symbol(null,"seq","seq",-177272256,null),values__2380__auto___70440),"Should find tool-view in honeysql (replacing split-view)"]));
} else {
cljs.test.report.call(null,cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)],["bb_web_ds_tools/card_usage_test.cljs",19,new cljs.core.Keyword(null,"fail","fail",1706214930),9,33,cljs.core.list(new cljs.core.Symbol(null,"seq","seq",-177272256,null),new cljs.core.Symbol(null,"rows","rows",-1804386089,null)),33,(new cljs.core.List(null,new cljs.core.Symbol(null,"not","not",1044554643,null),(new cljs.core.List(null,cljs.core.cons(new cljs.core.Symbol(null,"seq","seq",-177272256,null),values__2380__auto___70440),null,(1),null)),(2),null)),"Should find tool-view in honeysql (replacing split-view)"]));
}

}catch (e70429){var t__2431__auto___70442 = e70429;
cljs.test.report.call(null,cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)],["bb_web_ds_tools/card_usage_test.cljs",19,new cljs.core.Keyword(null,"error","error",-978969032),9,33,cljs.core.list(new cljs.core.Symbol(null,"seq","seq",-177272256,null),new cljs.core.Symbol(null,"rows","rows",-1804386089,null)),33,t__2431__auto___70442,"Should find tool-view in honeysql (replacing split-view)"]));
}
var vec__70430 = cljs.core.first(rows);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__70430,(0),null);
var props = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__70430,(1),null);
try{var values__2380__auto__ = (new cljs.core.List(null,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"Convert to SQL",new cljs.core.Keyword(null,"wiki-key","wiki-key",-1495409073),new cljs.core.Keyword(null,"honeysql","honeysql",1617091670)], null),(new cljs.core.List(null,cljs.core.select_keys(props,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"wiki-key","wiki-key",-1495409073)], null)),null,(1),null)),(2),null));
var result__2381__auto__ = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,values__2380__auto__);
if(cljs.core.truth_(result__2381__auto__)){
cljs.test.report.call(null,cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)],["bb_web_ds_tools/card_usage_test.cljs",53,new cljs.core.Keyword(null,"pass","pass",1574159993),11,35,cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"Convert to SQL",new cljs.core.Keyword(null,"wiki-key","wiki-key",-1495409073),new cljs.core.Keyword(null,"honeysql","honeysql",1617091670)], null),cljs.core.list(new cljs.core.Symbol(null,"select-keys","select-keys",-708556589,null),new cljs.core.Symbol(null,"props","props",2093813254,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"wiki-key","wiki-key",-1495409073)], null))),37,cljs.core.cons(new cljs.core.Symbol(null,"=","=",-1501502141,null),values__2380__auto__),null]));
} else {
cljs.test.report.call(null,cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)],["bb_web_ds_tools/card_usage_test.cljs",53,new cljs.core.Keyword(null,"fail","fail",1706214930),11,35,cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"Convert to SQL",new cljs.core.Keyword(null,"wiki-key","wiki-key",-1495409073),new cljs.core.Keyword(null,"honeysql","honeysql",1617091670)], null),cljs.core.list(new cljs.core.Symbol(null,"select-keys","select-keys",-708556589,null),new cljs.core.Symbol(null,"props","props",2093813254,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"wiki-key","wiki-key",-1495409073)], null))),37,(new cljs.core.List(null,new cljs.core.Symbol(null,"not","not",1044554643,null),(new cljs.core.List(null,cljs.core.cons(new cljs.core.Symbol(null,"=","=",-1501502141,null),values__2380__auto__),null,(1),null)),(2),null)),null]));
}

return result__2381__auto__;
}catch (e70433){var t__2431__auto__ = e70433;
return cljs.test.report.call(null,cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)],["bb_web_ds_tools/card_usage_test.cljs",53,new cljs.core.Keyword(null,"error","error",-978969032),11,35,cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"Convert to SQL",new cljs.core.Keyword(null,"wiki-key","wiki-key",-1495409073),new cljs.core.Keyword(null,"honeysql","honeysql",1617091670)], null),cljs.core.list(new cljs.core.Symbol(null,"select-keys","select-keys",-708556589,null),new cljs.core.Symbol(null,"props","props",2093813254,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"wiki-key","wiki-key",-1495409073)], null))),37,t__2431__auto__,null]));
}});

(bb_web_ds_tools.card_usage_test.honeysql_layout_test.cljs$lang$var = new cljs.core.Var(function(){return bb_web_ds_tools.card_usage_test.honeysql_layout_test;},new cljs.core.Symbol("bb-web-ds-tools.card-usage-test","honeysql-layout-test","bb-web-ds-tools.card-usage-test/honeysql-layout-test",-321378307,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"bb-web-ds-tools.card-usage-test","bb-web-ds-tools.card-usage-test",-2039252530,null),new cljs.core.Symbol(null,"honeysql-layout-test","honeysql-layout-test",768689613,null),"bb_web_ds_tools/card_usage_test.cljs",30,1,29,29,cljs.core.List.EMPTY,null,(cljs.core.truth_(bb_web_ds_tools.card_usage_test.honeysql_layout_test)?bb_web_ds_tools.card_usage_test.honeysql_layout_test.cljs$lang$test:null)])));

//# sourceMappingURL=bb_web_ds_tools.card_usage_test.js.map
