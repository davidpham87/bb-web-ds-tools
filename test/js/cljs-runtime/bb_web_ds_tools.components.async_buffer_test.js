import "./cljs_env.js";
import "./cljs.core.js";
import "./cljs.test.js";
import "./cljs.core.async.js";
import "./bb_web_ds_tools.components.async_buffer.js";
goog.provide('bb_web_ds_tools.components.async_buffer_test');

/**
* @constructor
 * @implements {cljs.core.IFn}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.test.IAsyncTest}
 * @implements {cljs.core.IWithMeta}
*/
bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71794 = (function (meta71795){
this.meta71795 = meta71795;
this.cljs$lang$protocol_mask$partition0$ = 393217;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71794.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_71796,meta71795__$1){
var self__ = this;
var _71796__$1 = this;
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71794(meta71795__$1));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71794.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_71796){
var self__ = this;
var _71796__$1 = this;
return self__.meta71795;
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71794.prototype.cljs$test$IAsyncTest$ = cljs.core.PROTOCOL_SENTINEL);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71794.prototype.call = (function (unused__2830__auto__){
var self__ = this;
var self__ = this;
var G__71800 = (arguments.length - (1));
switch (G__71800) {
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71794.prototype.apply = (function (self__,args71797){
var self__ = this;
var self____$1 = this;
var args__2831__auto__ = cljs.core.aclone(args71797);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__2831__auto__.length > (20)))?(function (){var G__71806 = args__2831__auto__.slice((0),(20));
G__71806.push(args__2831__auto__.slice((20)));

return G__71806;
})():args__2831__auto__)));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71794.prototype.cljs$core$IFn$_invoke$arity$1 = (function (done){
var self__ = this;
var ___2462__auto__ = this;
return (async function (){
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_71974){
var state_val_71975 = (state_71974[(1)]);
if((state_val_71975 === (7))){
var inst_71826 = (state_71974[(2)]);
var inst_71827 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_71828 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_71829 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"error","error",-978969032),18,19,inst_71828,19,inst_71826,"Buffer should not flush automatically without timer"];
var inst_71830 = cljs.core.PersistentHashMap.fromArrays(inst_71827,inst_71829);
var inst_71831 = cljs.test.report.call(null,inst_71830);
var state_71974__$1 = state_71974;
var statearr_71980_72567 = state_71974__$1;
(statearr_71980_72567[(2)] = inst_71831);

(statearr_71980_72567[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (20))){
var inst_71816 = (state_71974[(7)]);
var inst_71915 = (state_71974[(2)]);
var inst_71916 = (inst_71816.cljs$core$IFn$_invoke$arity$0 ? inst_71816.cljs$core$IFn$_invoke$arity$0() : inst_71816.call(null));
var inst_71917 = cljs.core.async.timeout((20));
var state_71974__$1 = (function (){var statearr_71981 = state_71974;
(statearr_71981[(8)] = inst_71915);

(statearr_71981[(9)] = inst_71916);

return statearr_71981;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_71974__$1,(21),inst_71917);
} else {
if((state_val_71975 === (27))){
var inst_71946 = (state_71974[(10)]);
var inst_71957 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_71958 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_71959 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_71960 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_71961 = cljs.core.cons(inst_71960,inst_71946);
var inst_71962 = (new cljs.core.List(null,inst_71961,null,(1),null));
var inst_71963 = (new cljs.core.List(null,inst_71959,inst_71962,(2),null));
var inst_71964 = ["bb_web_ds_tools/components/async_buffer_test.cljs",42,new cljs.core.Keyword(null,"fail","fail",1706214930),18,29,inst_71958,29,inst_71963,"Subsequent flush should work"];
var inst_71965 = cljs.core.PersistentHashMap.fromArrays(inst_71957,inst_71964);
var inst_71966 = cljs.test.report.call(null,inst_71965);
var state_71974__$1 = state_71974;
var statearr_71983_72573 = state_71974__$1;
(statearr_71983_72573[(2)] = inst_71966);

(statearr_71983_72573[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (1))){
var inst_71808 = (state_71974[(11)]);
var inst_71811 = (state_71974[(12)]);
var inst_71808__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();
var inst_71810 = cljs.core.PersistentVector.EMPTY;
var inst_71811__$1 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(inst_71810);
var inst_71812 = (function (){var input_ch = inst_71808__$1;
var results = inst_71811__$1;
return (function (items){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(results,cljs.core.conj,items);
});
})();
var inst_71813 = [new cljs.core.Keyword(null,"input-chan","input-chan",-1487255360),new cljs.core.Keyword(null,"on-flush","on-flush",1802855488)];
var inst_71814 = [inst_71808__$1,inst_71812];
var inst_71815 = cljs.core.PersistentHashMap.fromArrays(inst_71813,inst_71814);
var inst_71816 = bb_web_ds_tools.components.async_buffer.create(inst_71815);
var state_71974__$1 = (function (){var statearr_71985 = state_71974;
(statearr_71985[(11)] = inst_71808__$1);

(statearr_71985[(12)] = inst_71811__$1);

(statearr_71985[(7)] = inst_71816);

return statearr_71985;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_71974__$1,(2),inst_71808__$1,(1));
} else {
if((state_val_71975 === (24))){
var inst_71920 = (state_71974[(2)]);
var inst_71921 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_71922 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_71923 = ["bb_web_ds_tools/components/async_buffer_test.cljs",42,new cljs.core.Keyword(null,"error","error",-978969032),18,29,inst_71922,29,inst_71920,"Subsequent flush should work"];
var inst_71924 = cljs.core.PersistentHashMap.fromArrays(inst_71921,inst_71923);
var inst_71925 = cljs.test.report.call(null,inst_71924);
var state_71974__$1 = state_71974;
var statearr_71989_72577 = state_71974__$1;
(statearr_71989_72577[(2)] = inst_71925);

(statearr_71989_72577[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (4))){
var inst_71824 = (state_71974[(2)]);
var state_71974__$1 = (function (){var statearr_71990 = state_71974;
(statearr_71990[(13)] = inst_71824);

return statearr_71990;
})();
var statearr_71991_72579 = state_71974__$1;
(statearr_71991_72579[(2)] = null);

(statearr_71991_72579[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (15))){
var inst_71869 = (state_71974[(2)]);
var inst_71870 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_71871 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_71872 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"error","error",-978969032),18,24,inst_71871,24,inst_71869,"Manual flush should flush all items"];
var inst_71873 = cljs.core.PersistentHashMap.fromArrays(inst_71870,inst_71872);
var inst_71874 = cljs.test.report.call(null,inst_71873);
var state_71974__$1 = state_71974;
var statearr_71997_72584 = state_71974__$1;
(statearr_71997_72584[(2)] = inst_71874);

(statearr_71997_72584[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (21))){
var inst_71919 = (state_71974[(2)]);
var state_71974__$1 = (function (){var statearr_71998 = state_71974;
(statearr_71998[(14)] = inst_71919);

return statearr_71998;
})();
var statearr_71999_72585 = state_71974__$1;
(statearr_71999_72585[(2)] = null);

(statearr_71999_72585[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (13))){
var inst_71811 = (state_71974[(12)]);
var inst_71888 = (state_71974[(15)]);
var inst_71889 = (state_71974[(16)]);
var _ = (function (){var statearr_72000 = state_71974;
(statearr_72000[(4)] = cljs.core.cons((16),(state_71974[(4)])));

return statearr_72000;
})();
var inst_71880 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_71881 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_71882 = [(1),(2)];
var inst_71883 = (new cljs.core.PersistentVector(null,2,(5),inst_71881,inst_71882,null));
var inst_71884 = [inst_71883];
var inst_71885 = (new cljs.core.PersistentVector(null,1,(5),inst_71880,inst_71884,null));
var inst_71886 = cljs.core.deref(inst_71811);
var inst_71887 = (new cljs.core.List(null,inst_71886,null,(1),null));
var inst_71888__$1 = (new cljs.core.List(null,inst_71885,inst_71887,(2),null));
var inst_71889__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_71888__$1);
var state_71974__$1 = (function (){var statearr_72003 = state_71974;
(statearr_72003[(15)] = inst_71888__$1);

(statearr_72003[(16)] = inst_71889__$1);

return statearr_72003;
})();
if(cljs.core.truth_(inst_71889__$1)){
var statearr_72004_72588 = state_71974__$1;
(statearr_72004_72588[(1)] = (17));

} else {
var statearr_72005_72589 = state_71974__$1;
(statearr_72005_72589[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (22))){
var inst_71811 = (state_71974[(12)]);
var inst_71946 = (state_71974[(10)]);
var inst_71947 = (state_71974[(17)]);
var _ = (function (){var statearr_72006 = state_71974;
(statearr_72006[(4)] = cljs.core.cons((25),(state_71974[(4)])));

return statearr_72006;
})();
var inst_71931 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_71932 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_71933 = [(1),(2)];
var inst_71934 = (new cljs.core.PersistentVector(null,2,(5),inst_71932,inst_71933,null));
var inst_71935 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_71937 = [(3)];
var inst_71938 = (new cljs.core.PersistentVector(null,1,(5),inst_71935,inst_71937,null));
var inst_71939 = [inst_71934,inst_71938];
var inst_71940 = (new cljs.core.PersistentVector(null,2,(5),inst_71931,inst_71939,null));
var inst_71944 = cljs.core.deref(inst_71811);
var inst_71945 = (new cljs.core.List(null,inst_71944,null,(1),null));
var inst_71946__$1 = (new cljs.core.List(null,inst_71940,inst_71945,(2),null));
var inst_71947__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_71946__$1);
var state_71974__$1 = (function (){var statearr_72007 = state_71974;
(statearr_72007[(10)] = inst_71946__$1);

(statearr_72007[(17)] = inst_71947__$1);

return statearr_72007;
})();
if(cljs.core.truth_(inst_71947__$1)){
var statearr_72008_72592 = state_71974__$1;
(statearr_72008_72592[(1)] = (26));

} else {
var statearr_72009_72593 = state_71974__$1;
(statearr_72009_72593[(1)] = (27));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (6))){
var inst_71816 = (state_71974[(7)]);
var inst_71864 = (state_71974[(2)]);
var inst_71865 = (inst_71816.cljs$core$IFn$_invoke$arity$0 ? inst_71816.cljs$core$IFn$_invoke$arity$0() : inst_71816.call(null));
var inst_71866 = cljs.core.async.timeout((20));
var state_71974__$1 = (function (){var statearr_72011 = state_71974;
(statearr_72011[(18)] = inst_71864);

(statearr_72011[(19)] = inst_71865);

return statearr_72011;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_71974__$1,(12),inst_71866);
} else {
if((state_val_71975 === (28))){
var inst_71947 = (state_71974[(17)]);
var inst_71968 = (state_71974[(2)]);
var _ = (function (){var statearr_72012 = state_71974;
(statearr_72012[(4)] = cljs.core.rest((state_71974[(4)])));

return statearr_72012;
})();
var state_71974__$1 = (function (){var statearr_72013 = state_71974;
(statearr_72013[(20)] = inst_71968);

return statearr_72013;
})();
var statearr_72014_72595 = state_71974__$1;
(statearr_72014_72595[(2)] = inst_71947);

(statearr_72014_72595[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (25))){
var _ = (function (){var statearr_72015 = state_71974;
(statearr_72015[(4)] = cljs.core.rest((state_71974[(4)])));

return statearr_72015;
})();
var state_71974__$1 = state_71974;
var ex72010 = (state_71974__$1[(2)]);
var statearr_72016_72597 = state_71974__$1;
(statearr_72016_72597[(5)] = ex72010);


var statearr_72017_72599 = state_71974__$1;
(statearr_72017_72599[(1)] = (24));

(statearr_72017_72599[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (17))){
var inst_71888 = (state_71974[(15)]);
var inst_71891 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_71892 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_71893 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_71894 = cljs.core.cons(inst_71893,inst_71888);
var inst_71895 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"pass","pass",1574159993),18,24,inst_71892,24,inst_71894,"Manual flush should flush all items"];
var inst_71896 = cljs.core.PersistentHashMap.fromArrays(inst_71891,inst_71895);
var inst_71897 = cljs.test.report.call(null,inst_71896);
var state_71974__$1 = state_71974;
var statearr_72018_72602 = state_71974__$1;
(statearr_72018_72602[(2)] = inst_71897);

(statearr_72018_72602[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (3))){
var inst_71821 = (state_71974[(2)]);
var inst_71822 = cljs.core.async.timeout((20));
var state_71974__$1 = (function (){var statearr_72019 = state_71974;
(statearr_72019[(21)] = inst_71821);

return statearr_72019;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_71974__$1,(4),inst_71822);
} else {
if((state_val_71975 === (12))){
var inst_71868 = (state_71974[(2)]);
var state_71974__$1 = (function (){var statearr_72020 = state_71974;
(statearr_72020[(22)] = inst_71868);

return statearr_72020;
})();
var statearr_72021_72606 = state_71974__$1;
(statearr_72021_72606[(2)] = null);

(statearr_72021_72606[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (2))){
var inst_71808 = (state_71974[(11)]);
var inst_71819 = (state_71974[(2)]);
var state_71974__$1 = (function (){var statearr_72022 = state_71974;
(statearr_72022[(23)] = inst_71819);

return statearr_72022;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_71974__$1,(3),inst_71808,(2));
} else {
if((state_val_71975 === (23))){
var inst_71971 = (state_71974[(2)]);
var inst_71972 = (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
var state_71974__$1 = (function (){var statearr_72025 = state_71974;
(statearr_72025[(24)] = inst_71971);

return statearr_72025;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_71974__$1,inst_71972);
} else {
if((state_val_71975 === (19))){
var inst_71889 = (state_71974[(16)]);
var inst_71910 = (state_71974[(2)]);
var _ = (function (){var statearr_72026 = state_71974;
(statearr_72026[(4)] = cljs.core.rest((state_71974[(4)])));

return statearr_72026;
})();
var state_71974__$1 = (function (){var statearr_72028 = state_71974;
(statearr_72028[(25)] = inst_71910);

return statearr_72028;
})();
var statearr_72029_72611 = state_71974__$1;
(statearr_72029_72611[(2)] = inst_71889);

(statearr_72029_72611[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (11))){
var inst_71839 = (state_71974[(26)]);
var inst_71861 = (state_71974[(2)]);
var _ = (function (){var statearr_72032 = state_71974;
(statearr_72032[(4)] = cljs.core.rest((state_71974[(4)])));

return statearr_72032;
})();
var state_71974__$1 = (function (){var statearr_72033 = state_71974;
(statearr_72033[(27)] = inst_71861);

return statearr_72033;
})();
var statearr_72034_72612 = state_71974__$1;
(statearr_72034_72612[(2)] = inst_71839);

(statearr_72034_72612[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (9))){
var inst_71838 = (state_71974[(28)]);
var inst_71842 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_71843 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_71844 = new cljs.core.Symbol(null,"empty?","empty?",76408555,null);
var inst_71845 = cljs.core.cons(inst_71844,inst_71838);
var inst_71846 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"pass","pass",1574159993),18,19,inst_71843,19,inst_71845,"Buffer should not flush automatically without timer"];
var inst_71847 = cljs.core.PersistentHashMap.fromArrays(inst_71842,inst_71846);
var inst_71848 = cljs.test.report.call(null,inst_71847);
var state_71974__$1 = state_71974;
var statearr_72038_72614 = state_71974__$1;
(statearr_72038_72614[(2)] = inst_71848);

(statearr_72038_72614[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (5))){
var inst_71811 = (state_71974[(12)]);
var inst_71838 = (state_71974[(28)]);
var inst_71839 = (state_71974[(26)]);
var _ = (function (){var statearr_72039 = state_71974;
(statearr_72039[(4)] = cljs.core.cons((8),(state_71974[(4)])));

return statearr_72039;
})();
var inst_71837 = cljs.core.deref(inst_71811);
var inst_71838__$1 = (new cljs.core.List(null,inst_71837,null,(1),null));
var inst_71839__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.empty_QMARK_,inst_71838__$1);
var state_71974__$1 = (function (){var statearr_72041 = state_71974;
(statearr_72041[(28)] = inst_71838__$1);

(statearr_72041[(26)] = inst_71839__$1);

return statearr_72041;
})();
if(cljs.core.truth_(inst_71839__$1)){
var statearr_72042_72615 = state_71974__$1;
(statearr_72042_72615[(1)] = (9));

} else {
var statearr_72043_72616 = state_71974__$1;
(statearr_72043_72616[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (14))){
var inst_71808 = (state_71974[(11)]);
var inst_71913 = (state_71974[(2)]);
var state_71974__$1 = (function (){var statearr_72045 = state_71974;
(statearr_72045[(29)] = inst_71913);

return statearr_72045;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_71974__$1,(20),inst_71808,(3));
} else {
if((state_val_71975 === (26))){
var inst_71946 = (state_71974[(10)]);
var inst_71949 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_71950 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_71951 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_71952 = cljs.core.cons(inst_71951,inst_71946);
var inst_71953 = ["bb_web_ds_tools/components/async_buffer_test.cljs",42,new cljs.core.Keyword(null,"pass","pass",1574159993),18,29,inst_71950,29,inst_71952,"Subsequent flush should work"];
var inst_71954 = cljs.core.PersistentHashMap.fromArrays(inst_71949,inst_71953);
var inst_71955 = cljs.test.report.call(null,inst_71954);
var state_71974__$1 = state_71974;
var statearr_72046_72618 = state_71974__$1;
(statearr_72046_72618[(2)] = inst_71955);

(statearr_72046_72618[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (16))){
var _ = (function (){var statearr_72047 = state_71974;
(statearr_72047[(4)] = cljs.core.rest((state_71974[(4)])));

return statearr_72047;
})();
var state_71974__$1 = state_71974;
var ex72044 = (state_71974__$1[(2)]);
var statearr_72048_72629 = state_71974__$1;
(statearr_72048_72629[(5)] = ex72044);


var statearr_72049_72630 = state_71974__$1;
(statearr_72049_72630[(1)] = (15));

(statearr_72049_72630[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (10))){
var inst_71838 = (state_71974[(28)]);
var inst_71850 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_71851 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_71852 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_71853 = new cljs.core.Symbol(null,"empty?","empty?",76408555,null);
var inst_71854 = cljs.core.cons(inst_71853,inst_71838);
var inst_71855 = (new cljs.core.List(null,inst_71854,null,(1),null));
var inst_71856 = (new cljs.core.List(null,inst_71852,inst_71855,(2),null));
var inst_71857 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"fail","fail",1706214930),18,19,inst_71851,19,inst_71856,"Buffer should not flush automatically without timer"];
var inst_71858 = cljs.core.PersistentHashMap.fromArrays(inst_71850,inst_71857);
var inst_71859 = cljs.test.report.call(null,inst_71858);
var state_71974__$1 = state_71974;
var statearr_72051_72631 = state_71974__$1;
(statearr_72051_72631[(2)] = inst_71859);

(statearr_72051_72631[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (18))){
var inst_71888 = (state_71974[(15)]);
var inst_71899 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_71900 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_71901 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_71902 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_71903 = cljs.core.cons(inst_71902,inst_71888);
var inst_71904 = (new cljs.core.List(null,inst_71903,null,(1),null));
var inst_71905 = (new cljs.core.List(null,inst_71901,inst_71904,(2),null));
var inst_71906 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"fail","fail",1706214930),18,24,inst_71900,24,inst_71905,"Manual flush should flush all items"];
var inst_71907 = cljs.core.PersistentHashMap.fromArrays(inst_71899,inst_71906);
var inst_71908 = cljs.test.report.call(null,inst_71907);
var state_71974__$1 = state_71974;
var statearr_72053_72633 = state_71974__$1;
(statearr_72053_72633[(2)] = inst_71908);

(statearr_72053_72633[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_71975 === (8))){
var _ = (function (){var statearr_72054 = state_71974;
(statearr_72054[(4)] = cljs.core.rest((state_71974[(4)])));

return statearr_72054;
})();
var state_71974__$1 = state_71974;
var ex72050 = (state_71974__$1[(2)]);
var statearr_72055_72634 = state_71974__$1;
(statearr_72055_72634[(5)] = ex72050);


var statearr_72056_72635 = state_71974__$1;
(statearr_72056_72635[(1)] = (7));

(statearr_72056_72635[(5)] = null);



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
});
return (function() {
var bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__ = null;
var bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____0 = (function (){
var statearr_72057 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_72057[(0)] = bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__);

(statearr_72057[(1)] = (1));

return statearr_72057;
});
var bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____1 = (function (state_71974){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_71974);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e72058){var ex__51249__auto__ = e72058;
var statearr_72059_72637 = state_71974;
(statearr_72059_72637[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_71974[(4)]))){
var statearr_72060_72638 = state_71974;
(statearr_72060_72638[(1)] = cljs.core.first((state_71974[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__72639 = state_71974;
state_71974 = G__72639;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__ = function(state_71974){
switch(arguments.length){
case 0:
return bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____1.call(this,state_71974);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____0;
bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____1;
return bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_72061 = f__51282__auto__();
(statearr_72061[(6)] = c__51281__auto__);

return statearr_72061;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
})();
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71794.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta71795","meta71795",-1619570128,null)], null);
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71794.cljs$lang$type = true);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71794.cljs$lang$ctorStr = "bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test71794");

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71794.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test71794");
}));

/**
 * Positional factory function for bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test71794.
 */
bb_web_ds_tools.components.async_buffer_test.__GT_t_bb_web_ds_tools$components$async_buffer_test71794 = (function bb_web_ds_tools$components$async_buffer_test$__GT_t_bb_web_ds_tools$components$async_buffer_test71794(meta71795){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71794(meta71795));
});


bb_web_ds_tools.components.async_buffer_test.manual_flush_test = (function bb_web_ds_tools$components$async_buffer_test$manual_flush_test(){
return cljs.test.test_var(bb_web_ds_tools.components.async_buffer_test.manual_flush_test.cljs$lang$var);
});
bb_web_ds_tools.components.async_buffer_test.manual_flush_test.cljs$lang$test = (function (){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71794(null));
});

(bb_web_ds_tools.components.async_buffer_test.manual_flush_test.cljs$lang$var = new cljs.core.Var(function(){return bb_web_ds_tools.components.async_buffer_test.manual_flush_test;},new cljs.core.Symbol("bb-web-ds-tools.components.async-buffer-test","manual-flush-test","bb-web-ds-tools.components.async-buffer-test/manual-flush-test",-2120011291,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"bb-web-ds-tools.components.async-buffer-test","bb-web-ds-tools.components.async-buffer-test",-1811661949,null),new cljs.core.Symbol(null,"manual-flush-test","manual-flush-test",-1990864282,null),"bb_web_ds_tools/components/async_buffer_test.cljs",27,1,6,6,cljs.core.List.EMPTY,null,(cljs.core.truth_(bb_web_ds_tools.components.async_buffer_test.manual_flush_test)?bb_web_ds_tools.components.async_buffer_test.manual_flush_test.cljs$lang$test:null)])));

/**
* @constructor
 * @implements {cljs.core.IFn}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.test.IAsyncTest}
 * @implements {cljs.core.IWithMeta}
*/
bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72067 = (function (meta72068){
this.meta72068 = meta72068;
this.cljs$lang$protocol_mask$partition0$ = 393217;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72067.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_72069,meta72068__$1){
var self__ = this;
var _72069__$1 = this;
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72067(meta72068__$1));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72067.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_72069){
var self__ = this;
var _72069__$1 = this;
return self__.meta72068;
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72067.prototype.cljs$test$IAsyncTest$ = cljs.core.PROTOCOL_SENTINEL);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72067.prototype.call = (function (unused__2830__auto__){
var self__ = this;
var self__ = this;
var G__72071 = (arguments.length - (1));
switch (G__72071) {
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72067.prototype.apply = (function (self__,args72070){
var self__ = this;
var self____$1 = this;
var args__2831__auto__ = cljs.core.aclone(args72070);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__2831__auto__.length > (20)))?(function (){var G__72072 = args__2831__auto__.slice((0),(20));
G__72072.push(args__2831__auto__.slice((20)));

return G__72072;
})():args__2831__auto__)));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72067.prototype.cljs$core$IFn$_invoke$arity$1 = (function (done){
var self__ = this;
var ___2462__auto__ = this;
return (async function (){
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_72305){
var state_val_72306 = (state_72305[(1)]);
if((state_val_72306 === (7))){
var inst_72091 = (state_72305[(2)]);
var inst_72092 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72093 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72094 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"error","error",-978969032),18,47,inst_72093,47,inst_72091,"Should not flush before timeout"];
var inst_72097 = cljs.core.PersistentHashMap.fromArrays(inst_72092,inst_72094);
var inst_72098 = cljs.test.report.call(null,inst_72097);
var state_72305__$1 = state_72305;
var statearr_72309_72642 = state_72305__$1;
(statearr_72309_72642[(2)] = inst_72098);

(statearr_72309_72642[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (20))){
var inst_72191 = (state_72305[(2)]);
var inst_72192 = cljs.core.async.timeout((50));
var state_72305__$1 = (function (){var statearr_72310 = state_72305;
(statearr_72310[(7)] = inst_72191);

return statearr_72310;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_72305__$1,(21),inst_72192);
} else {
if((state_val_72306 === (27))){
var _ = (function (){var statearr_72312 = state_72305;
(statearr_72312[(4)] = cljs.core.rest((state_72305[(4)])));

return statearr_72312;
})();
var state_72305__$1 = state_72305;
var ex72307 = (state_72305__$1[(2)]);
var statearr_72313_72643 = state_72305__$1;
(statearr_72313_72643[(5)] = ex72307);


var statearr_72314_72644 = state_72305__$1;
(statearr_72314_72644[(1)] = (26));

(statearr_72314_72644[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (1))){
var inst_72073 = (state_72305[(8)]);
var inst_72075 = (state_72305[(9)]);
var inst_72073__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();
var inst_72074 = cljs.core.PersistentVector.EMPTY;
var inst_72075__$1 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(inst_72074);
var inst_72076 = (function (){var input_ch = inst_72073__$1;
var results = inst_72075__$1;
return (function (items){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(results,cljs.core.conj,items);
});
})();
var inst_72078 = [new cljs.core.Keyword(null,"input-chan","input-chan",-1487255360),new cljs.core.Keyword(null,"flush-interval-ms","flush-interval-ms",825614360),new cljs.core.Keyword(null,"on-flush","on-flush",1802855488)];
var inst_72079 = [inst_72073__$1,(100),inst_72076];
var inst_72080 = cljs.core.PersistentHashMap.fromArrays(inst_72078,inst_72079);
var inst_72081 = bb_web_ds_tools.components.async_buffer.create(inst_72080);
var state_72305__$1 = (function (){var statearr_72316 = state_72305;
(statearr_72316[(8)] = inst_72073__$1);

(statearr_72316[(9)] = inst_72075__$1);

(statearr_72316[(10)] = inst_72081);

return statearr_72316;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_72305__$1,(2),inst_72073__$1,(1));
} else {
if((state_val_72306 === (24))){
var inst_72075 = (state_72305[(9)]);
var inst_72220 = (state_72305[(11)]);
var inst_72221 = (state_72305[(12)]);
var _ = (function (){var statearr_72317 = state_72305;
(statearr_72317[(4)] = cljs.core.cons((27),(state_72305[(4)])));

return statearr_72317;
})();
var inst_72212 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72213 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72214 = [(1),(2)];
var inst_72215 = (new cljs.core.PersistentVector(null,2,(5),inst_72213,inst_72214,null));
var inst_72216 = [inst_72215];
var inst_72217 = (new cljs.core.PersistentVector(null,1,(5),inst_72212,inst_72216,null));
var inst_72218 = cljs.core.deref(inst_72075);
var inst_72219 = (new cljs.core.List(null,inst_72218,null,(1),null));
var inst_72220__$1 = (new cljs.core.List(null,inst_72217,inst_72219,(2),null));
var inst_72221__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_72220__$1);
var state_72305__$1 = (function (){var statearr_72319 = state_72305;
(statearr_72319[(11)] = inst_72220__$1);

(statearr_72319[(12)] = inst_72221__$1);

return statearr_72319;
})();
if(cljs.core.truth_(inst_72221__$1)){
var statearr_72320_72647 = state_72305__$1;
(statearr_72320_72647[(1)] = (28));

} else {
var statearr_72321_72648 = state_72305__$1;
(statearr_72321_72648[(1)] = (29));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (4))){
var inst_72090 = (state_72305[(2)]);
var state_72305__$1 = (function (){var statearr_72322 = state_72305;
(statearr_72322[(13)] = inst_72090);

return statearr_72322;
})();
var statearr_72323_72649 = state_72305__$1;
(statearr_72323_72649[(2)] = null);

(statearr_72323_72649[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (15))){
var inst_72135 = (state_72305[(2)]);
var inst_72137 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72138 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72139 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"error","error",-978969032),18,50,inst_72138,50,inst_72135,"Should flush after timeout"];
var inst_72140 = cljs.core.PersistentHashMap.fromArrays(inst_72137,inst_72139);
var inst_72141 = cljs.test.report.call(null,inst_72140);
var state_72305__$1 = state_72305;
var statearr_72325_72650 = state_72305__$1;
(statearr_72325_72650[(2)] = inst_72141);

(statearr_72325_72650[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (21))){
var inst_72073 = (state_72305[(8)]);
var inst_72194 = (state_72305[(2)]);
var state_72305__$1 = (function (){var statearr_72326 = state_72305;
(statearr_72326[(14)] = inst_72194);

return statearr_72326;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_72305__$1,(22),inst_72073,(4));
} else {
if((state_val_72306 === (31))){
var inst_72249 = (state_72305[(2)]);
var state_72305__$1 = (function (){var statearr_72327 = state_72305;
(statearr_72327[(15)] = inst_72249);

return statearr_72327;
})();
var statearr_72328_72654 = state_72305__$1;
(statearr_72328_72654[(2)] = null);

(statearr_72328_72654[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (32))){
var inst_72075 = (state_72305[(9)]);
var inst_72273 = (state_72305[(16)]);
var inst_72274 = (state_72305[(17)]);
var _ = (function (){var statearr_72329 = state_72305;
(statearr_72329[(4)] = cljs.core.cons((35),(state_72305[(4)])));

return statearr_72329;
})();
var inst_72262 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72263 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72264 = [(1),(2)];
var inst_72265 = (new cljs.core.PersistentVector(null,2,(5),inst_72263,inst_72264,null));
var inst_72266 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72267 = [(3),(4)];
var inst_72268 = (new cljs.core.PersistentVector(null,2,(5),inst_72266,inst_72267,null));
var inst_72269 = [inst_72265,inst_72268];
var inst_72270 = (new cljs.core.PersistentVector(null,2,(5),inst_72262,inst_72269,null));
var inst_72271 = cljs.core.deref(inst_72075);
var inst_72272 = (new cljs.core.List(null,inst_72271,null,(1),null));
var inst_72273__$1 = (new cljs.core.List(null,inst_72270,inst_72272,(2),null));
var inst_72274__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_72273__$1);
var state_72305__$1 = (function (){var statearr_72330 = state_72305;
(statearr_72330[(16)] = inst_72273__$1);

(statearr_72330[(17)] = inst_72274__$1);

return statearr_72330;
})();
if(cljs.core.truth_(inst_72274__$1)){
var statearr_72331_72659 = state_72305__$1;
(statearr_72331_72659[(1)] = (36));

} else {
var statearr_72332_72660 = state_72305__$1;
(statearr_72332_72660[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (33))){
var inst_72301 = (state_72305[(2)]);
var inst_72302 = (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
var state_72305__$1 = (function (){var statearr_72333 = state_72305;
(statearr_72333[(18)] = inst_72301);

return statearr_72333;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_72305__$1,inst_72302);
} else {
if((state_val_72306 === (13))){
var inst_72075 = (state_72305[(9)]);
var inst_72155 = (state_72305[(19)]);
var inst_72156 = (state_72305[(20)]);
var _ = (function (){var statearr_72334 = state_72305;
(statearr_72334[(4)] = cljs.core.cons((16),(state_72305[(4)])));

return statearr_72334;
})();
var inst_72147 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72148 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72149 = [(1),(2)];
var inst_72150 = (new cljs.core.PersistentVector(null,2,(5),inst_72148,inst_72149,null));
var inst_72151 = [inst_72150];
var inst_72152 = (new cljs.core.PersistentVector(null,1,(5),inst_72147,inst_72151,null));
var inst_72153 = cljs.core.deref(inst_72075);
var inst_72154 = (new cljs.core.List(null,inst_72153,null,(1),null));
var inst_72155__$1 = (new cljs.core.List(null,inst_72152,inst_72154,(2),null));
var inst_72156__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_72155__$1);
var state_72305__$1 = (function (){var statearr_72335 = state_72305;
(statearr_72335[(19)] = inst_72155__$1);

(statearr_72335[(20)] = inst_72156__$1);

return statearr_72335;
})();
if(cljs.core.truth_(inst_72156__$1)){
var statearr_72336_72663 = state_72305__$1;
(statearr_72336_72663[(1)] = (17));

} else {
var statearr_72337_72664 = state_72305__$1;
(statearr_72337_72664[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (22))){
var inst_72196 = (state_72305[(2)]);
var inst_72197 = cljs.core.async.timeout((20));
var state_72305__$1 = (function (){var statearr_72338 = state_72305;
(statearr_72338[(21)] = inst_72196);

return statearr_72338;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_72305__$1,(23),inst_72197);
} else {
if((state_val_72306 === (36))){
var inst_72273 = (state_72305[(16)]);
var inst_72277 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72278 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3),(4)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72279 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72280 = cljs.core.cons(inst_72279,inst_72273);
var inst_72281 = ["bb_web_ds_tools/components/async_buffer_test.cljs",44,new cljs.core.Keyword(null,"pass","pass",1574159993),18,60,inst_72278,60,inst_72280,"Should flush 3,4 after timeout from first message"];
var inst_72282 = cljs.core.PersistentHashMap.fromArrays(inst_72277,inst_72281);
var inst_72283 = cljs.test.report.call(null,inst_72282);
var state_72305__$1 = state_72305;
var statearr_72339_72666 = state_72305__$1;
(statearr_72339_72666[(2)] = inst_72283);

(statearr_72339_72666[(1)] = (38));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (29))){
var inst_72220 = (state_72305[(11)]);
var inst_72232 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72233 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72234 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_72235 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72236 = cljs.core.cons(inst_72235,inst_72220);
var inst_72237 = (new cljs.core.List(null,inst_72236,null,(1),null));
var inst_72238 = (new cljs.core.List(null,inst_72234,inst_72237,(2),null));
var inst_72239 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"fail","fail",1706214930),18,57,inst_72233,57,inst_72238,"Should not flush 3,4 yet"];
var inst_72240 = cljs.core.PersistentHashMap.fromArrays(inst_72232,inst_72239);
var inst_72241 = cljs.test.report.call(null,inst_72240);
var state_72305__$1 = state_72305;
var statearr_72344_72667 = state_72305__$1;
(statearr_72344_72667[(2)] = inst_72241);

(statearr_72344_72667[(1)] = (30));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (6))){
var inst_72131 = (state_72305[(2)]);
var inst_72132 = cljs.core.async.timeout((100));
var state_72305__$1 = (function (){var statearr_72345 = state_72305;
(statearr_72345[(22)] = inst_72131);

return statearr_72345;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_72305__$1,(12),inst_72132);
} else {
if((state_val_72306 === (28))){
var inst_72220 = (state_72305[(11)]);
var inst_72223 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72224 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72225 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72226 = cljs.core.cons(inst_72225,inst_72220);
var inst_72227 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"pass","pass",1574159993),18,57,inst_72224,57,inst_72226,"Should not flush 3,4 yet"];
var inst_72228 = cljs.core.PersistentHashMap.fromArrays(inst_72223,inst_72227);
var inst_72229 = cljs.test.report.call(null,inst_72228);
var state_72305__$1 = state_72305;
var statearr_72347_72669 = state_72305__$1;
(statearr_72347_72669[(2)] = inst_72229);

(statearr_72347_72669[(1)] = (30));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (25))){
var inst_72246 = (state_72305[(2)]);
var inst_72247 = cljs.core.async.timeout((80));
var state_72305__$1 = (function (){var statearr_72348 = state_72305;
(statearr_72348[(23)] = inst_72246);

return statearr_72348;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_72305__$1,(31),inst_72247);
} else {
if((state_val_72306 === (34))){
var inst_72250 = (state_72305[(2)]);
var inst_72252 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72253 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3),(4)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72254 = ["bb_web_ds_tools/components/async_buffer_test.cljs",44,new cljs.core.Keyword(null,"error","error",-978969032),18,60,inst_72253,60,inst_72250,"Should flush 3,4 after timeout from first message"];
var inst_72255 = cljs.core.PersistentHashMap.fromArrays(inst_72252,inst_72254);
var inst_72256 = cljs.test.report.call(null,inst_72255);
var state_72305__$1 = state_72305;
var statearr_72351_72671 = state_72305__$1;
(statearr_72351_72671[(2)] = inst_72256);

(statearr_72351_72671[(1)] = (33));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (17))){
var inst_72155 = (state_72305[(19)]);
var inst_72158 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72159 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72168 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72169 = cljs.core.cons(inst_72168,inst_72155);
var inst_72170 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"pass","pass",1574159993),18,50,inst_72159,50,inst_72169,"Should flush after timeout"];
var inst_72171 = cljs.core.PersistentHashMap.fromArrays(inst_72158,inst_72170);
var inst_72172 = cljs.test.report.call(null,inst_72171);
var state_72305__$1 = state_72305;
var statearr_72353_72672 = state_72305__$1;
(statearr_72353_72672[(2)] = inst_72172);

(statearr_72353_72672[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (3))){
var inst_72087 = (state_72305[(2)]);
var inst_72088 = cljs.core.async.timeout((50));
var state_72305__$1 = (function (){var statearr_72355 = state_72305;
(statearr_72355[(24)] = inst_72087);

return statearr_72355;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_72305__$1,(4),inst_72088);
} else {
if((state_val_72306 === (12))){
var inst_72134 = (state_72305[(2)]);
var state_72305__$1 = (function (){var statearr_72357 = state_72305;
(statearr_72357[(25)] = inst_72134);

return statearr_72357;
})();
var statearr_72358_72674 = state_72305__$1;
(statearr_72358_72674[(2)] = null);

(statearr_72358_72674[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (2))){
var inst_72073 = (state_72305[(8)]);
var inst_72085 = (state_72305[(2)]);
var state_72305__$1 = (function (){var statearr_72360 = state_72305;
(statearr_72360[(26)] = inst_72085);

return statearr_72360;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_72305__$1,(3),inst_72073,(2));
} else {
if((state_val_72306 === (23))){
var inst_72199 = (state_72305[(2)]);
var state_72305__$1 = (function (){var statearr_72362 = state_72305;
(statearr_72362[(27)] = inst_72199);

return statearr_72362;
})();
var statearr_72363_72675 = state_72305__$1;
(statearr_72363_72675[(2)] = null);

(statearr_72363_72675[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (35))){
var _ = (function (){var statearr_72364 = state_72305;
(statearr_72364[(4)] = cljs.core.rest((state_72305[(4)])));

return statearr_72364;
})();
var state_72305__$1 = state_72305;
var ex72359 = (state_72305__$1[(2)]);
var statearr_72366_72677 = state_72305__$1;
(statearr_72366_72677[(5)] = ex72359);


var statearr_72367_72678 = state_72305__$1;
(statearr_72367_72678[(1)] = (34));

(statearr_72367_72678[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (19))){
var inst_72156 = (state_72305[(20)]);
var inst_72186 = (state_72305[(2)]);
var _ = (function (){var statearr_72368 = state_72305;
(statearr_72368[(4)] = cljs.core.rest((state_72305[(4)])));

return statearr_72368;
})();
var state_72305__$1 = (function (){var statearr_72369 = state_72305;
(statearr_72369[(28)] = inst_72186);

return statearr_72369;
})();
var statearr_72370_72679 = state_72305__$1;
(statearr_72370_72679[(2)] = inst_72156);

(statearr_72370_72679[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (11))){
var inst_72106 = (state_72305[(29)]);
var inst_72128 = (state_72305[(2)]);
var _ = (function (){var statearr_72371 = state_72305;
(statearr_72371[(4)] = cljs.core.rest((state_72305[(4)])));

return statearr_72371;
})();
var state_72305__$1 = (function (){var statearr_72372 = state_72305;
(statearr_72372[(30)] = inst_72128);

return statearr_72372;
})();
var statearr_72374_72681 = state_72305__$1;
(statearr_72374_72681[(2)] = inst_72106);

(statearr_72374_72681[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (9))){
var inst_72105 = (state_72305[(31)]);
var inst_72109 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72110 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72111 = new cljs.core.Symbol(null,"empty?","empty?",76408555,null);
var inst_72112 = cljs.core.cons(inst_72111,inst_72105);
var inst_72113 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"pass","pass",1574159993),18,47,inst_72110,47,inst_72112,"Should not flush before timeout"];
var inst_72114 = cljs.core.PersistentHashMap.fromArrays(inst_72109,inst_72113);
var inst_72115 = cljs.test.report.call(null,inst_72114);
var state_72305__$1 = state_72305;
var statearr_72375_72682 = state_72305__$1;
(statearr_72375_72682[(2)] = inst_72115);

(statearr_72375_72682[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (5))){
var inst_72075 = (state_72305[(9)]);
var inst_72105 = (state_72305[(31)]);
var inst_72106 = (state_72305[(29)]);
var _ = (function (){var statearr_72378 = state_72305;
(statearr_72378[(4)] = cljs.core.cons((8),(state_72305[(4)])));

return statearr_72378;
})();
var inst_72104 = cljs.core.deref(inst_72075);
var inst_72105__$1 = (new cljs.core.List(null,inst_72104,null,(1),null));
var inst_72106__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.empty_QMARK_,inst_72105__$1);
var state_72305__$1 = (function (){var statearr_72379 = state_72305;
(statearr_72379[(31)] = inst_72105__$1);

(statearr_72379[(29)] = inst_72106__$1);

return statearr_72379;
})();
if(cljs.core.truth_(inst_72106__$1)){
var statearr_72380_72684 = state_72305__$1;
(statearr_72380_72684[(1)] = (9));

} else {
var statearr_72382_72685 = state_72305__$1;
(statearr_72382_72685[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (14))){
var inst_72073 = (state_72305[(8)]);
var inst_72189 = (state_72305[(2)]);
var state_72305__$1 = (function (){var statearr_72384 = state_72305;
(statearr_72384[(32)] = inst_72189);

return statearr_72384;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_72305__$1,(20),inst_72073,(3));
} else {
if((state_val_72306 === (26))){
var inst_72200 = (state_72305[(2)]);
var inst_72202 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72203 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72204 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"error","error",-978969032),18,57,inst_72203,57,inst_72200,"Should not flush 3,4 yet"];
var inst_72205 = cljs.core.PersistentHashMap.fromArrays(inst_72202,inst_72204);
var inst_72206 = cljs.test.report.call(null,inst_72205);
var state_72305__$1 = state_72305;
var statearr_72387_72688 = state_72305__$1;
(statearr_72387_72688[(2)] = inst_72206);

(statearr_72387_72688[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (16))){
var _ = (function (){var statearr_72389 = state_72305;
(statearr_72389[(4)] = cljs.core.rest((state_72305[(4)])));

return statearr_72389;
})();
var state_72305__$1 = state_72305;
var ex72383 = (state_72305__$1[(2)]);
var statearr_72391_72690 = state_72305__$1;
(statearr_72391_72690[(5)] = ex72383);


var statearr_72392_72691 = state_72305__$1;
(statearr_72392_72691[(1)] = (15));

(statearr_72392_72691[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (38))){
var inst_72274 = (state_72305[(17)]);
var inst_72298 = (state_72305[(2)]);
var _ = (function (){var statearr_72397 = state_72305;
(statearr_72397[(4)] = cljs.core.rest((state_72305[(4)])));

return statearr_72397;
})();
var state_72305__$1 = (function (){var statearr_72400 = state_72305;
(statearr_72400[(33)] = inst_72298);

return statearr_72400;
})();
var statearr_72401_72692 = state_72305__$1;
(statearr_72401_72692[(2)] = inst_72274);

(statearr_72401_72692[(1)] = (33));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (30))){
var inst_72221 = (state_72305[(12)]);
var inst_72243 = (state_72305[(2)]);
var _ = (function (){var statearr_72403 = state_72305;
(statearr_72403[(4)] = cljs.core.rest((state_72305[(4)])));

return statearr_72403;
})();
var state_72305__$1 = (function (){var statearr_72404 = state_72305;
(statearr_72404[(34)] = inst_72243);

return statearr_72404;
})();
var statearr_72405_72694 = state_72305__$1;
(statearr_72405_72694[(2)] = inst_72221);

(statearr_72405_72694[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (10))){
var inst_72105 = (state_72305[(31)]);
var inst_72117 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72118 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72119 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_72120 = new cljs.core.Symbol(null,"empty?","empty?",76408555,null);
var inst_72121 = cljs.core.cons(inst_72120,inst_72105);
var inst_72122 = (new cljs.core.List(null,inst_72121,null,(1),null));
var inst_72123 = (new cljs.core.List(null,inst_72119,inst_72122,(2),null));
var inst_72124 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"fail","fail",1706214930),18,47,inst_72118,47,inst_72123,"Should not flush before timeout"];
var inst_72125 = cljs.core.PersistentHashMap.fromArrays(inst_72117,inst_72124);
var inst_72126 = cljs.test.report.call(null,inst_72125);
var state_72305__$1 = state_72305;
var statearr_72416_72699 = state_72305__$1;
(statearr_72416_72699[(2)] = inst_72126);

(statearr_72416_72699[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (18))){
var inst_72155 = (state_72305[(19)]);
var inst_72175 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72176 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72177 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_72178 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72179 = cljs.core.cons(inst_72178,inst_72155);
var inst_72180 = (new cljs.core.List(null,inst_72179,null,(1),null));
var inst_72181 = (new cljs.core.List(null,inst_72177,inst_72180,(2),null));
var inst_72182 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"fail","fail",1706214930),18,50,inst_72176,50,inst_72181,"Should flush after timeout"];
var inst_72183 = cljs.core.PersistentHashMap.fromArrays(inst_72175,inst_72182);
var inst_72184 = cljs.test.report.call(null,inst_72183);
var state_72305__$1 = state_72305;
var statearr_72418_72703 = state_72305__$1;
(statearr_72418_72703[(2)] = inst_72184);

(statearr_72418_72703[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (37))){
var inst_72273 = (state_72305[(16)]);
var inst_72285 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72286 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3),(4)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72287 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_72290 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72291 = cljs.core.cons(inst_72290,inst_72273);
var inst_72292 = (new cljs.core.List(null,inst_72291,null,(1),null));
var inst_72293 = (new cljs.core.List(null,inst_72287,inst_72292,(2),null));
var inst_72294 = ["bb_web_ds_tools/components/async_buffer_test.cljs",44,new cljs.core.Keyword(null,"fail","fail",1706214930),18,60,inst_72286,60,inst_72293,"Should flush 3,4 after timeout from first message"];
var inst_72295 = cljs.core.PersistentHashMap.fromArrays(inst_72285,inst_72294);
var inst_72296 = cljs.test.report.call(null,inst_72295);
var state_72305__$1 = state_72305;
var statearr_72420_72704 = state_72305__$1;
(statearr_72420_72704[(2)] = inst_72296);

(statearr_72420_72704[(1)] = (38));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72306 === (8))){
var _ = (function (){var statearr_72421 = state_72305;
(statearr_72421[(4)] = cljs.core.rest((state_72305[(4)])));

return statearr_72421;
})();
var state_72305__$1 = state_72305;
var ex72417 = (state_72305__$1[(2)]);
var statearr_72422_72705 = state_72305__$1;
(statearr_72422_72705[(5)] = ex72417);


var statearr_72423_72706 = state_72305__$1;
(statearr_72423_72706[(1)] = (7));

(statearr_72423_72706[(5)] = null);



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
});
return (function() {
var bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__ = null;
var bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____0 = (function (){
var statearr_72425 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_72425[(0)] = bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__);

(statearr_72425[(1)] = (1));

return statearr_72425;
});
var bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____1 = (function (state_72305){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_72305);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e72426){var ex__51249__auto__ = e72426;
var statearr_72427_72707 = state_72305;
(statearr_72427_72707[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_72305[(4)]))){
var statearr_72429_72708 = state_72305;
(statearr_72429_72708[(1)] = cljs.core.first((state_72305[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__72709 = state_72305;
state_72305 = G__72709;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__ = function(state_72305){
switch(arguments.length){
case 0:
return bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____1.call(this,state_72305);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____0;
bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____1;
return bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_72430 = f__51282__auto__();
(statearr_72430[(6)] = c__51281__auto__);

return statearr_72430;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
})();
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72067.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta72068","meta72068",853080218,null)], null);
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72067.cljs$lang$type = true);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72067.cljs$lang$ctorStr = "bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test72067");

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72067.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test72067");
}));

/**
 * Positional factory function for bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test72067.
 */
bb_web_ds_tools.components.async_buffer_test.__GT_t_bb_web_ds_tools$components$async_buffer_test72067 = (function bb_web_ds_tools$components$async_buffer_test$__GT_t_bb_web_ds_tools$components$async_buffer_test72067(meta72068){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72067(meta72068));
});


bb_web_ds_tools.components.async_buffer_test.timer_flush_test = (function bb_web_ds_tools$components$async_buffer_test$timer_flush_test(){
return cljs.test.test_var(bb_web_ds_tools.components.async_buffer_test.timer_flush_test.cljs$lang$var);
});
bb_web_ds_tools.components.async_buffer_test.timer_flush_test.cljs$lang$test = (function (){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72067(null));
});

(bb_web_ds_tools.components.async_buffer_test.timer_flush_test.cljs$lang$var = new cljs.core.Var(function(){return bb_web_ds_tools.components.async_buffer_test.timer_flush_test;},new cljs.core.Symbol("bb-web-ds-tools.components.async-buffer-test","timer-flush-test","bb-web-ds-tools.components.async-buffer-test/timer-flush-test",-1806599894,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"bb-web-ds-tools.components.async-buffer-test","bb-web-ds-tools.components.async-buffer-test",-1811661949,null),new cljs.core.Symbol(null,"timer-flush-test","timer-flush-test",-1662887255,null),"bb_web_ds_tools/components/async_buffer_test.cljs",26,1,33,33,cljs.core.List.EMPTY,null,(cljs.core.truth_(bb_web_ds_tools.components.async_buffer_test.timer_flush_test)?bb_web_ds_tools.components.async_buffer_test.timer_flush_test.cljs$lang$test:null)])));

/**
* @constructor
 * @implements {cljs.core.IFn}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.test.IAsyncTest}
 * @implements {cljs.core.IWithMeta}
*/
bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72433 = (function (meta72434){
this.meta72434 = meta72434;
this.cljs$lang$protocol_mask$partition0$ = 393217;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72433.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_72435,meta72434__$1){
var self__ = this;
var _72435__$1 = this;
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72433(meta72434__$1));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72433.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_72435){
var self__ = this;
var _72435__$1 = this;
return self__.meta72434;
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72433.prototype.cljs$test$IAsyncTest$ = cljs.core.PROTOCOL_SENTINEL);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72433.prototype.call = (function (unused__2830__auto__){
var self__ = this;
var self__ = this;
var G__72438 = (arguments.length - (1));
switch (G__72438) {
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72433.prototype.apply = (function (self__,args72436){
var self__ = this;
var self____$1 = this;
var args__2831__auto__ = cljs.core.aclone(args72436);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__2831__auto__.length > (20)))?(function (){var G__72440 = args__2831__auto__.slice((0),(20));
G__72440.push(args__2831__auto__.slice((20)));

return G__72440;
})():args__2831__auto__)));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72433.prototype.cljs$core$IFn$_invoke$arity$1 = (function (done){
var self__ = this;
var ___2462__auto__ = this;
return (async function (){
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_72506){
var state_val_72508 = (state_72506[(1)]);
if((state_val_72508 === (7))){
var inst_72458 = (state_72506[(2)]);
var inst_72459 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72460 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.Keyword(null,"b","b",1482224470)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72461 = ["bb_web_ds_tools/components/async_buffer_test.cljs",40,new cljs.core.Keyword(null,"error","error",-978969032),18,78,inst_72460,78,inst_72458,"Closing input should flush remaining"];
var inst_72462 = cljs.core.PersistentHashMap.fromArrays(inst_72459,inst_72461);
var inst_72463 = cljs.test.report.call(null,inst_72462);
var state_72506__$1 = state_72506;
var statearr_72509_72730 = state_72506__$1;
(statearr_72509_72730[(2)] = inst_72463);

(statearr_72509_72730[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72508 === (1))){
var inst_72441 = (state_72506[(7)]);
var inst_72444 = (state_72506[(8)]);
var inst_72441__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();
var inst_72443 = cljs.core.PersistentVector.EMPTY;
var inst_72444__$1 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(inst_72443);
var inst_72445 = (function (){var input_ch = inst_72441__$1;
var results = inst_72444__$1;
return (function (items){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(results,cljs.core.conj,items);
});
})();
var inst_72446 = [new cljs.core.Keyword(null,"input-chan","input-chan",-1487255360),new cljs.core.Keyword(null,"on-flush","on-flush",1802855488)];
var inst_72447 = [inst_72441__$1,inst_72445];
var inst_72448 = cljs.core.PersistentHashMap.fromArrays(inst_72446,inst_72447);
var inst_72449 = bb_web_ds_tools.components.async_buffer.create(inst_72448);
var state_72506__$1 = (function (){var statearr_72511 = state_72506;
(statearr_72511[(7)] = inst_72441__$1);

(statearr_72511[(8)] = inst_72444__$1);

(statearr_72511[(9)] = inst_72449);

return statearr_72511;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_72506__$1,(2),inst_72441__$1,new cljs.core.Keyword(null,"a","a",-2123407586));
} else {
if((state_val_72508 === (4))){
var inst_72457 = (state_72506[(2)]);
var state_72506__$1 = (function (){var statearr_72512 = state_72506;
(statearr_72512[(10)] = inst_72457);

return statearr_72512;
})();
var statearr_72514_72734 = state_72506__$1;
(statearr_72514_72734[(2)] = null);

(statearr_72514_72734[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72508 === (6))){
var inst_72503 = (state_72506[(2)]);
var inst_72504 = (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
var state_72506__$1 = (function (){var statearr_72517 = state_72506;
(statearr_72517[(11)] = inst_72503);

return statearr_72517;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_72506__$1,inst_72504);
} else {
if((state_val_72508 === (3))){
var inst_72441 = (state_72506[(7)]);
var inst_72453 = (state_72506[(2)]);
var inst_72454 = cljs.core.async.close_BANG_(inst_72441);
var inst_72455 = cljs.core.async.timeout((20));
var state_72506__$1 = (function (){var statearr_72522 = state_72506;
(statearr_72522[(12)] = inst_72453);

(statearr_72522[(13)] = inst_72454);

return statearr_72522;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_72506__$1,(4),inst_72455);
} else {
if((state_val_72508 === (2))){
var inst_72441 = (state_72506[(7)]);
var inst_72451 = (state_72506[(2)]);
var state_72506__$1 = (function (){var statearr_72524 = state_72506;
(statearr_72524[(14)] = inst_72451);

return statearr_72524;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_72506__$1,(3),inst_72441,new cljs.core.Keyword(null,"b","b",1482224470));
} else {
if((state_val_72508 === (11))){
var inst_72478 = (state_72506[(15)]);
var inst_72500 = (state_72506[(2)]);
var _ = (function (){var statearr_72525 = state_72506;
(statearr_72525[(4)] = cljs.core.rest((state_72506[(4)])));

return statearr_72525;
})();
var state_72506__$1 = (function (){var statearr_72526 = state_72506;
(statearr_72526[(16)] = inst_72500);

return statearr_72526;
})();
var statearr_72527_72740 = state_72506__$1;
(statearr_72527_72740[(2)] = inst_72478);

(statearr_72527_72740[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72508 === (9))){
var inst_72477 = (state_72506[(17)]);
var inst_72480 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72481 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.Keyword(null,"b","b",1482224470)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72482 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72483 = cljs.core.cons(inst_72482,inst_72477);
var inst_72484 = ["bb_web_ds_tools/components/async_buffer_test.cljs",40,new cljs.core.Keyword(null,"pass","pass",1574159993),18,78,inst_72481,78,inst_72483,"Closing input should flush remaining"];
var inst_72485 = cljs.core.PersistentHashMap.fromArrays(inst_72480,inst_72484);
var inst_72486 = cljs.test.report.call(null,inst_72485);
var state_72506__$1 = state_72506;
var statearr_72529_72742 = state_72506__$1;
(statearr_72529_72742[(2)] = inst_72486);

(statearr_72529_72742[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72508 === (5))){
var inst_72444 = (state_72506[(8)]);
var inst_72477 = (state_72506[(17)]);
var inst_72478 = (state_72506[(15)]);
var _ = (function (){var statearr_72531 = state_72506;
(statearr_72531[(4)] = cljs.core.cons((8),(state_72506[(4)])));

return statearr_72531;
})();
var inst_72469 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72470 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72471 = [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.Keyword(null,"b","b",1482224470)];
var inst_72472 = (new cljs.core.PersistentVector(null,2,(5),inst_72470,inst_72471,null));
var inst_72473 = [inst_72472];
var inst_72474 = (new cljs.core.PersistentVector(null,1,(5),inst_72469,inst_72473,null));
var inst_72475 = cljs.core.deref(inst_72444);
var inst_72476 = (new cljs.core.List(null,inst_72475,null,(1),null));
var inst_72477__$1 = (new cljs.core.List(null,inst_72474,inst_72476,(2),null));
var inst_72478__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_72477__$1);
var state_72506__$1 = (function (){var statearr_72533 = state_72506;
(statearr_72533[(17)] = inst_72477__$1);

(statearr_72533[(15)] = inst_72478__$1);

return statearr_72533;
})();
if(cljs.core.truth_(inst_72478__$1)){
var statearr_72534_72744 = state_72506__$1;
(statearr_72534_72744[(1)] = (9));

} else {
var statearr_72535_72745 = state_72506__$1;
(statearr_72535_72745[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72508 === (10))){
var inst_72477 = (state_72506[(17)]);
var inst_72489 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72490 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.Keyword(null,"b","b",1482224470)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72491 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_72492 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72493 = cljs.core.cons(inst_72492,inst_72477);
var inst_72494 = (new cljs.core.List(null,inst_72493,null,(1),null));
var inst_72495 = (new cljs.core.List(null,inst_72491,inst_72494,(2),null));
var inst_72496 = ["bb_web_ds_tools/components/async_buffer_test.cljs",40,new cljs.core.Keyword(null,"fail","fail",1706214930),18,78,inst_72490,78,inst_72495,"Closing input should flush remaining"];
var inst_72497 = cljs.core.PersistentHashMap.fromArrays(inst_72489,inst_72496);
var inst_72498 = cljs.test.report.call(null,inst_72497);
var state_72506__$1 = state_72506;
var statearr_72536_72752 = state_72506__$1;
(statearr_72536_72752[(2)] = inst_72498);

(statearr_72536_72752[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72508 === (8))){
var _ = (function (){var statearr_72538 = state_72506;
(statearr_72538[(4)] = cljs.core.rest((state_72506[(4)])));

return statearr_72538;
})();
var state_72506__$1 = state_72506;
var ex72530 = (state_72506__$1[(2)]);
var statearr_72539_72753 = state_72506__$1;
(statearr_72539_72753[(5)] = ex72530);


var statearr_72540_72755 = state_72506__$1;
(statearr_72540_72755[(1)] = (7));

(statearr_72540_72755[(5)] = null);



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
var bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__ = null;
var bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____0 = (function (){
var statearr_72541 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_72541[(0)] = bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__);

(statearr_72541[(1)] = (1));

return statearr_72541;
});
var bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____1 = (function (state_72506){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_72506);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e72543){var ex__51249__auto__ = e72543;
var statearr_72544_72758 = state_72506;
(statearr_72544_72758[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_72506[(4)]))){
var statearr_72545_72759 = state_72506;
(statearr_72545_72759[(1)] = cljs.core.first((state_72506[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__72763 = state_72506;
state_72506 = G__72763;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__ = function(state_72506){
switch(arguments.length){
case 0:
return bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____1.call(this,state_72506);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____0;
bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto____1;
return bb_web_ds_tools$components$async_buffer_test$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_72546 = f__51282__auto__();
(statearr_72546[(6)] = c__51281__auto__);

return statearr_72546;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
})();
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72433.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta72434","meta72434",1232404883,null)], null);
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72433.cljs$lang$type = true);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72433.cljs$lang$ctorStr = "bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test72433");

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72433.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test72433");
}));

/**
 * Positional factory function for bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test72433.
 */
bb_web_ds_tools.components.async_buffer_test.__GT_t_bb_web_ds_tools$components$async_buffer_test72433 = (function bb_web_ds_tools$components$async_buffer_test$__GT_t_bb_web_ds_tools$components$async_buffer_test72433(meta72434){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72433(meta72434));
});


bb_web_ds_tools.components.async_buffer_test.close_input_test = (function bb_web_ds_tools$components$async_buffer_test$close_input_test(){
return cljs.test.test_var(bb_web_ds_tools.components.async_buffer_test.close_input_test.cljs$lang$var);
});
bb_web_ds_tools.components.async_buffer_test.close_input_test.cljs$lang$test = (function (){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72433(null));
});

(bb_web_ds_tools.components.async_buffer_test.close_input_test.cljs$lang$var = new cljs.core.Var(function(){return bb_web_ds_tools.components.async_buffer_test.close_input_test;},new cljs.core.Symbol("bb-web-ds-tools.components.async-buffer-test","close-input-test","bb-web-ds-tools.components.async-buffer-test/close-input-test",388546531,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"bb-web-ds-tools.components.async-buffer-test","bb-web-ds-tools.components.async-buffer-test",-1811661949,null),new cljs.core.Symbol(null,"close-input-test","close-input-test",517558380,null),"bb_web_ds_tools/components/async_buffer_test.cljs",26,1,64,64,cljs.core.List.EMPTY,null,(cljs.core.truth_(bb_web_ds_tools.components.async_buffer_test.close_input_test)?bb_web_ds_tools.components.async_buffer_test.close_input_test.cljs$lang$test:null)])));

//# sourceMappingURL=bb_web_ds_tools.components.async_buffer_test.js.map
