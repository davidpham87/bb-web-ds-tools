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
bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test44765 = (function (meta44766){
this.meta44766 = meta44766;
this.cljs$lang$protocol_mask$partition0$ = 393217;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test44765.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_44767,meta44766__$1){
var self__ = this;
var _44767__$1 = this;
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test44765(meta44766__$1));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test44765.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_44767){
var self__ = this;
var _44767__$1 = this;
return self__.meta44766;
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test44765.prototype.cljs$test$IAsyncTest$ = cljs.core.PROTOCOL_SENTINEL);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test44765.prototype.call = (function (unused__2830__auto__){
var self__ = this;
var self__ = this;
var G__44773 = (arguments.length - (1));
switch (G__44773) {
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test44765.prototype.apply = (function (self__,args44768){
var self__ = this;
var self____$1 = this;
var args__2831__auto__ = cljs.core.aclone(args44768);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__2831__auto__.length > (20)))?(function (){var G__44774 = args__2831__auto__.slice((0),(20));
G__44774.push(args__2831__auto__.slice((20)));

return G__44774;
})():args__2831__auto__)));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test44765.prototype.cljs$core$IFn$_invoke$arity$1 = (function (done){
var self__ = this;
var ___2462__auto__ = this;
return (async function (){
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_44946){
var state_val_44947 = (state_44946[(1)]);
if((state_val_44947 === (7))){
var inst_44799 = (state_44946[(2)]);
var inst_44800 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_44801 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_44802 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"error","error",-978969032),18,19,inst_44801,19,inst_44799,"Buffer should not flush automatically without timer"];
var inst_44803 = cljs.core.PersistentHashMap.fromArrays(inst_44800,inst_44802);
var inst_44804 = cljs.test.report.call(null,inst_44803);
var state_44946__$1 = state_44946;
var statearr_44948_45417 = state_44946__$1;
(statearr_44948_45417[(2)] = inst_44804);

(statearr_44948_45417[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (20))){
var inst_44789 = (state_44946[(7)]);
var inst_44891 = (state_44946[(2)]);
var inst_44892 = (inst_44789.cljs$core$IFn$_invoke$arity$0 ? inst_44789.cljs$core$IFn$_invoke$arity$0() : inst_44789.call(null));
var inst_44893 = cljs.core.async.timeout((20));
var state_44946__$1 = (function (){var statearr_44949 = state_44946;
(statearr_44949[(8)] = inst_44891);

(statearr_44949[(9)] = inst_44892);

return statearr_44949;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_44946__$1,(21),inst_44893);
} else {
if((state_val_44947 === (27))){
var inst_44918 = (state_44946[(10)]);
var inst_44929 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_44930 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_44931 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_44932 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_44933 = cljs.core.cons(inst_44932,inst_44918);
var inst_44934 = (new cljs.core.List(null,inst_44933,null,(1),null));
var inst_44935 = (new cljs.core.List(null,inst_44931,inst_44934,(2),null));
var inst_44936 = ["bb_web_ds_tools/components/async_buffer_test.cljs",42,new cljs.core.Keyword(null,"fail","fail",1706214930),18,29,inst_44930,29,inst_44935,"Subsequent flush should work"];
var inst_44937 = cljs.core.PersistentHashMap.fromArrays(inst_44929,inst_44936);
var inst_44938 = cljs.test.report.call(null,inst_44937);
var state_44946__$1 = state_44946;
var statearr_44950_45418 = state_44946__$1;
(statearr_44950_45418[(2)] = inst_44938);

(statearr_44950_45418[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (1))){
var inst_44781 = (state_44946[(11)]);
var inst_44784 = (state_44946[(12)]);
var inst_44781__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();
var inst_44783 = cljs.core.PersistentVector.EMPTY;
var inst_44784__$1 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(inst_44783);
var inst_44785 = (function (){var input_ch = inst_44781__$1;
var results = inst_44784__$1;
return (function (items){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(results,cljs.core.conj,items);
});
})();
var inst_44786 = [new cljs.core.Keyword(null,"input-chan","input-chan",-1487255360),new cljs.core.Keyword(null,"on-flush","on-flush",1802855488)];
var inst_44787 = [inst_44781__$1,inst_44785];
var inst_44788 = cljs.core.PersistentHashMap.fromArrays(inst_44786,inst_44787);
var inst_44789 = bb_web_ds_tools.components.async_buffer.create(inst_44788);
var state_44946__$1 = (function (){var statearr_44951 = state_44946;
(statearr_44951[(11)] = inst_44781__$1);

(statearr_44951[(12)] = inst_44784__$1);

(statearr_44951[(7)] = inst_44789);

return statearr_44951;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_44946__$1,(2),inst_44781__$1,(1));
} else {
if((state_val_44947 === (24))){
var inst_44896 = (state_44946[(2)]);
var inst_44897 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_44898 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_44899 = ["bb_web_ds_tools/components/async_buffer_test.cljs",42,new cljs.core.Keyword(null,"error","error",-978969032),18,29,inst_44898,29,inst_44896,"Subsequent flush should work"];
var inst_44900 = cljs.core.PersistentHashMap.fromArrays(inst_44897,inst_44899);
var inst_44901 = cljs.test.report.call(null,inst_44900);
var state_44946__$1 = state_44946;
var statearr_44952_45422 = state_44946__$1;
(statearr_44952_45422[(2)] = inst_44901);

(statearr_44952_45422[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (4))){
var inst_44796 = (state_44946[(2)]);
var state_44946__$1 = (function (){var statearr_44953 = state_44946;
(statearr_44953[(13)] = inst_44796);

return statearr_44953;
})();
var statearr_44954_45423 = state_44946__$1;
(statearr_44954_45423[(2)] = null);

(statearr_44954_45423[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (15))){
var inst_44841 = (state_44946[(2)]);
var inst_44842 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_44843 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_44844 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"error","error",-978969032),18,24,inst_44843,24,inst_44841,"Manual flush should flush all items"];
var inst_44845 = cljs.core.PersistentHashMap.fromArrays(inst_44842,inst_44844);
var inst_44846 = cljs.test.report.call(null,inst_44845);
var state_44946__$1 = state_44946;
var statearr_44955_45424 = state_44946__$1;
(statearr_44955_45424[(2)] = inst_44846);

(statearr_44955_45424[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (21))){
var inst_44895 = (state_44946[(2)]);
var state_44946__$1 = (function (){var statearr_44956 = state_44946;
(statearr_44956[(14)] = inst_44895);

return statearr_44956;
})();
var statearr_44957_45425 = state_44946__$1;
(statearr_44957_45425[(2)] = null);

(statearr_44957_45425[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (13))){
var inst_44784 = (state_44946[(12)]);
var inst_44864 = (state_44946[(15)]);
var inst_44865 = (state_44946[(16)]);
var _ = (function (){var statearr_44958 = state_44946;
(statearr_44958[(4)] = cljs.core.cons((16),(state_44946[(4)])));

return statearr_44958;
})();
var inst_44852 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_44857 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_44858 = [(1),(2)];
var inst_44859 = (new cljs.core.PersistentVector(null,2,(5),inst_44857,inst_44858,null));
var inst_44860 = [inst_44859];
var inst_44861 = (new cljs.core.PersistentVector(null,1,(5),inst_44852,inst_44860,null));
var inst_44862 = cljs.core.deref(inst_44784);
var inst_44863 = (new cljs.core.List(null,inst_44862,null,(1),null));
var inst_44864__$1 = (new cljs.core.List(null,inst_44861,inst_44863,(2),null));
var inst_44865__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_44864__$1);
var state_44946__$1 = (function (){var statearr_44959 = state_44946;
(statearr_44959[(15)] = inst_44864__$1);

(statearr_44959[(16)] = inst_44865__$1);

return statearr_44959;
})();
if(cljs.core.truth_(inst_44865__$1)){
var statearr_44960_45426 = state_44946__$1;
(statearr_44960_45426[(1)] = (17));

} else {
var statearr_44961_45427 = state_44946__$1;
(statearr_44961_45427[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (22))){
var inst_44784 = (state_44946[(12)]);
var inst_44918 = (state_44946[(10)]);
var inst_44919 = (state_44946[(17)]);
var _ = (function (){var statearr_44962 = state_44946;
(statearr_44962[(4)] = cljs.core.cons((25),(state_44946[(4)])));

return statearr_44962;
})();
var inst_44907 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_44908 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_44909 = [(1),(2)];
var inst_44910 = (new cljs.core.PersistentVector(null,2,(5),inst_44908,inst_44909,null));
var inst_44911 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_44912 = [(3)];
var inst_44913 = (new cljs.core.PersistentVector(null,1,(5),inst_44911,inst_44912,null));
var inst_44914 = [inst_44910,inst_44913];
var inst_44915 = (new cljs.core.PersistentVector(null,2,(5),inst_44907,inst_44914,null));
var inst_44916 = cljs.core.deref(inst_44784);
var inst_44917 = (new cljs.core.List(null,inst_44916,null,(1),null));
var inst_44918__$1 = (new cljs.core.List(null,inst_44915,inst_44917,(2),null));
var inst_44919__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_44918__$1);
var state_44946__$1 = (function (){var statearr_44963 = state_44946;
(statearr_44963[(10)] = inst_44918__$1);

(statearr_44963[(17)] = inst_44919__$1);

return statearr_44963;
})();
if(cljs.core.truth_(inst_44919__$1)){
var statearr_44964_45430 = state_44946__$1;
(statearr_44964_45430[(1)] = (26));

} else {
var statearr_44965_45431 = state_44946__$1;
(statearr_44965_45431[(1)] = (27));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (6))){
var inst_44789 = (state_44946[(7)]);
var inst_44836 = (state_44946[(2)]);
var inst_44837 = (inst_44789.cljs$core$IFn$_invoke$arity$0 ? inst_44789.cljs$core$IFn$_invoke$arity$0() : inst_44789.call(null));
var inst_44838 = cljs.core.async.timeout((20));
var state_44946__$1 = (function (){var statearr_44967 = state_44946;
(statearr_44967[(18)] = inst_44836);

(statearr_44967[(19)] = inst_44837);

return statearr_44967;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_44946__$1,(12),inst_44838);
} else {
if((state_val_44947 === (28))){
var inst_44919 = (state_44946[(17)]);
var inst_44940 = (state_44946[(2)]);
var _ = (function (){var statearr_44968 = state_44946;
(statearr_44968[(4)] = cljs.core.rest((state_44946[(4)])));

return statearr_44968;
})();
var state_44946__$1 = (function (){var statearr_44969 = state_44946;
(statearr_44969[(20)] = inst_44940);

return statearr_44969;
})();
var statearr_44970_45432 = state_44946__$1;
(statearr_44970_45432[(2)] = inst_44919);

(statearr_44970_45432[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (25))){
var _ = (function (){var statearr_44971 = state_44946;
(statearr_44971[(4)] = cljs.core.rest((state_44946[(4)])));

return statearr_44971;
})();
var state_44946__$1 = state_44946;
var ex44966 = (state_44946__$1[(2)]);
var statearr_44972_45434 = state_44946__$1;
(statearr_44972_45434[(5)] = ex44966);


var statearr_44973_45435 = state_44946__$1;
(statearr_44973_45435[(1)] = (24));

(statearr_44973_45435[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (17))){
var inst_44864 = (state_44946[(15)]);
var inst_44867 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_44868 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_44869 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_44870 = cljs.core.cons(inst_44869,inst_44864);
var inst_44871 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"pass","pass",1574159993),18,24,inst_44868,24,inst_44870,"Manual flush should flush all items"];
var inst_44872 = cljs.core.PersistentHashMap.fromArrays(inst_44867,inst_44871);
var inst_44873 = cljs.test.report.call(null,inst_44872);
var state_44946__$1 = state_44946;
var statearr_44974_45436 = state_44946__$1;
(statearr_44974_45436[(2)] = inst_44873);

(statearr_44974_45436[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (3))){
var inst_44793 = (state_44946[(2)]);
var inst_44794 = cljs.core.async.timeout((20));
var state_44946__$1 = (function (){var statearr_44975 = state_44946;
(statearr_44975[(21)] = inst_44793);

return statearr_44975;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_44946__$1,(4),inst_44794);
} else {
if((state_val_44947 === (12))){
var inst_44840 = (state_44946[(2)]);
var state_44946__$1 = (function (){var statearr_44976 = state_44946;
(statearr_44976[(22)] = inst_44840);

return statearr_44976;
})();
var statearr_44977_45437 = state_44946__$1;
(statearr_44977_45437[(2)] = null);

(statearr_44977_45437[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (2))){
var inst_44781 = (state_44946[(11)]);
var inst_44791 = (state_44946[(2)]);
var state_44946__$1 = (function (){var statearr_44978 = state_44946;
(statearr_44978[(23)] = inst_44791);

return statearr_44978;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_44946__$1,(3),inst_44781,(2));
} else {
if((state_val_44947 === (23))){
var inst_44943 = (state_44946[(2)]);
var inst_44944 = (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
var state_44946__$1 = (function (){var statearr_44979 = state_44946;
(statearr_44979[(24)] = inst_44943);

return statearr_44979;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_44946__$1,inst_44944);
} else {
if((state_val_44947 === (19))){
var inst_44865 = (state_44946[(16)]);
var inst_44886 = (state_44946[(2)]);
var _ = (function (){var statearr_44980 = state_44946;
(statearr_44980[(4)] = cljs.core.rest((state_44946[(4)])));

return statearr_44980;
})();
var state_44946__$1 = (function (){var statearr_44981 = state_44946;
(statearr_44981[(25)] = inst_44886);

return statearr_44981;
})();
var statearr_44982_45439 = state_44946__$1;
(statearr_44982_45439[(2)] = inst_44865);

(statearr_44982_45439[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (11))){
var inst_44812 = (state_44946[(26)]);
var inst_44833 = (state_44946[(2)]);
var _ = (function (){var statearr_44983 = state_44946;
(statearr_44983[(4)] = cljs.core.rest((state_44946[(4)])));

return statearr_44983;
})();
var state_44946__$1 = (function (){var statearr_44984 = state_44946;
(statearr_44984[(27)] = inst_44833);

return statearr_44984;
})();
var statearr_44985_45440 = state_44946__$1;
(statearr_44985_45440[(2)] = inst_44812);

(statearr_44985_45440[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (9))){
var inst_44811 = (state_44946[(28)]);
var inst_44814 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_44815 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_44816 = new cljs.core.Symbol(null,"empty?","empty?",76408555,null);
var inst_44817 = cljs.core.cons(inst_44816,inst_44811);
var inst_44818 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"pass","pass",1574159993),18,19,inst_44815,19,inst_44817,"Buffer should not flush automatically without timer"];
var inst_44819 = cljs.core.PersistentHashMap.fromArrays(inst_44814,inst_44818);
var inst_44820 = cljs.test.report.call(null,inst_44819);
var state_44946__$1 = state_44946;
var statearr_44986_45441 = state_44946__$1;
(statearr_44986_45441[(2)] = inst_44820);

(statearr_44986_45441[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (5))){
var inst_44784 = (state_44946[(12)]);
var inst_44811 = (state_44946[(28)]);
var inst_44812 = (state_44946[(26)]);
var _ = (function (){var statearr_44987 = state_44946;
(statearr_44987[(4)] = cljs.core.cons((8),(state_44946[(4)])));

return statearr_44987;
})();
var inst_44810 = cljs.core.deref(inst_44784);
var inst_44811__$1 = (new cljs.core.List(null,inst_44810,null,(1),null));
var inst_44812__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.empty_QMARK_,inst_44811__$1);
var state_44946__$1 = (function (){var statearr_44988 = state_44946;
(statearr_44988[(28)] = inst_44811__$1);

(statearr_44988[(26)] = inst_44812__$1);

return statearr_44988;
})();
if(cljs.core.truth_(inst_44812__$1)){
var statearr_44989_45446 = state_44946__$1;
(statearr_44989_45446[(1)] = (9));

} else {
var statearr_44990_45447 = state_44946__$1;
(statearr_44990_45447[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (14))){
var inst_44781 = (state_44946[(11)]);
var inst_44889 = (state_44946[(2)]);
var state_44946__$1 = (function (){var statearr_44992 = state_44946;
(statearr_44992[(29)] = inst_44889);

return statearr_44992;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_44946__$1,(20),inst_44781,(3));
} else {
if((state_val_44947 === (26))){
var inst_44918 = (state_44946[(10)]);
var inst_44921 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_44922 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_44923 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_44924 = cljs.core.cons(inst_44923,inst_44918);
var inst_44925 = ["bb_web_ds_tools/components/async_buffer_test.cljs",42,new cljs.core.Keyword(null,"pass","pass",1574159993),18,29,inst_44922,29,inst_44924,"Subsequent flush should work"];
var inst_44926 = cljs.core.PersistentHashMap.fromArrays(inst_44921,inst_44925);
var inst_44927 = cljs.test.report.call(null,inst_44926);
var state_44946__$1 = state_44946;
var statearr_44993_45450 = state_44946__$1;
(statearr_44993_45450[(2)] = inst_44927);

(statearr_44993_45450[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (16))){
var _ = (function (){var statearr_44994 = state_44946;
(statearr_44994[(4)] = cljs.core.rest((state_44946[(4)])));

return statearr_44994;
})();
var state_44946__$1 = state_44946;
var ex44991 = (state_44946__$1[(2)]);
var statearr_44995_45451 = state_44946__$1;
(statearr_44995_45451[(5)] = ex44991);


var statearr_44996_45452 = state_44946__$1;
(statearr_44996_45452[(1)] = (15));

(statearr_44996_45452[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (10))){
var inst_44811 = (state_44946[(28)]);
var inst_44822 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_44823 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_44824 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_44825 = new cljs.core.Symbol(null,"empty?","empty?",76408555,null);
var inst_44826 = cljs.core.cons(inst_44825,inst_44811);
var inst_44827 = (new cljs.core.List(null,inst_44826,null,(1),null));
var inst_44828 = (new cljs.core.List(null,inst_44824,inst_44827,(2),null));
var inst_44829 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"fail","fail",1706214930),18,19,inst_44823,19,inst_44828,"Buffer should not flush automatically without timer"];
var inst_44830 = cljs.core.PersistentHashMap.fromArrays(inst_44822,inst_44829);
var inst_44831 = cljs.test.report.call(null,inst_44830);
var state_44946__$1 = state_44946;
var statearr_44998_45453 = state_44946__$1;
(statearr_44998_45453[(2)] = inst_44831);

(statearr_44998_45453[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (18))){
var inst_44864 = (state_44946[(15)]);
var inst_44875 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_44876 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_44877 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_44878 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_44879 = cljs.core.cons(inst_44878,inst_44864);
var inst_44880 = (new cljs.core.List(null,inst_44879,null,(1),null));
var inst_44881 = (new cljs.core.List(null,inst_44877,inst_44880,(2),null));
var inst_44882 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"fail","fail",1706214930),18,24,inst_44876,24,inst_44881,"Manual flush should flush all items"];
var inst_44883 = cljs.core.PersistentHashMap.fromArrays(inst_44875,inst_44882);
var inst_44884 = cljs.test.report.call(null,inst_44883);
var state_44946__$1 = state_44946;
var statearr_44999_45456 = state_44946__$1;
(statearr_44999_45456[(2)] = inst_44884);

(statearr_44999_45456[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_44947 === (8))){
var _ = (function (){var statearr_45000 = state_44946;
(statearr_45000[(4)] = cljs.core.rest((state_44946[(4)])));

return statearr_45000;
})();
var state_44946__$1 = state_44946;
var ex44997 = (state_44946__$1[(2)]);
var statearr_45001_45460 = state_44946__$1;
(statearr_45001_45460[(5)] = ex44997);


var statearr_45002_45461 = state_44946__$1;
(statearr_45002_45461[(1)] = (7));

(statearr_45002_45461[(5)] = null);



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
var bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__ = null;
var bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____0 = (function (){
var statearr_45003 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_45003[(0)] = bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__);

(statearr_45003[(1)] = (1));

return statearr_45003;
});
var bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____1 = (function (state_44946){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_44946);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e45004){var ex__37298__auto__ = e45004;
var statearr_45005_45462 = state_44946;
(statearr_45005_45462[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_44946[(4)]))){
var statearr_45006_45464 = state_44946;
(statearr_45006_45464[(1)] = cljs.core.first((state_44946[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__45465 = state_44946;
state_44946 = G__45465;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__ = function(state_44946){
switch(arguments.length){
case 0:
return bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____1.call(this,state_44946);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____0;
bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____1;
return bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_45007 = f__37320__auto__();
(statearr_45007[(6)] = c__37319__auto__);

return statearr_45007;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
})();
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test44765.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta44766","meta44766",-1007280203,null)], null);
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test44765.cljs$lang$type = true);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test44765.cljs$lang$ctorStr = "bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test44765");

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test44765.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test44765");
}));

/**
 * Positional factory function for bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test44765.
 */
bb_web_ds_tools.components.async_buffer_test.__GT_t_bb_web_ds_tools$components$async_buffer_test44765 = (function bb_web_ds_tools$components$async_buffer_test$__GT_t_bb_web_ds_tools$components$async_buffer_test44765(meta44766){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test44765(meta44766));
});


bb_web_ds_tools.components.async_buffer_test.manual_flush_test = (function bb_web_ds_tools$components$async_buffer_test$manual_flush_test(){
return cljs.test.test_var(bb_web_ds_tools.components.async_buffer_test.manual_flush_test.cljs$lang$var);
});
bb_web_ds_tools.components.async_buffer_test.manual_flush_test.cljs$lang$test = (function (){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test44765(null));
});

(bb_web_ds_tools.components.async_buffer_test.manual_flush_test.cljs$lang$var = new cljs.core.Var(function(){return bb_web_ds_tools.components.async_buffer_test.manual_flush_test;},new cljs.core.Symbol("bb-web-ds-tools.components.async-buffer-test","manual-flush-test","bb-web-ds-tools.components.async-buffer-test/manual-flush-test",-2120011291,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"bb-web-ds-tools.components.async-buffer-test","bb-web-ds-tools.components.async-buffer-test",-1811661949,null),new cljs.core.Symbol(null,"manual-flush-test","manual-flush-test",-1990864282,null),"bb_web_ds_tools/components/async_buffer_test.cljs",27,1,6,6,cljs.core.List.EMPTY,null,(cljs.core.truth_(bb_web_ds_tools.components.async_buffer_test.manual_flush_test)?bb_web_ds_tools.components.async_buffer_test.manual_flush_test.cljs$lang$test:null)])));

/**
* @constructor
 * @implements {cljs.core.IFn}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.test.IAsyncTest}
 * @implements {cljs.core.IWithMeta}
*/
bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45008 = (function (meta45009){
this.meta45009 = meta45009;
this.cljs$lang$protocol_mask$partition0$ = 393217;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45008.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_45010,meta45009__$1){
var self__ = this;
var _45010__$1 = this;
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45008(meta45009__$1));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45008.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_45010){
var self__ = this;
var _45010__$1 = this;
return self__.meta45009;
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45008.prototype.cljs$test$IAsyncTest$ = cljs.core.PROTOCOL_SENTINEL);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45008.prototype.call = (function (unused__2830__auto__){
var self__ = this;
var self__ = this;
var G__45012 = (arguments.length - (1));
switch (G__45012) {
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45008.prototype.apply = (function (self__,args45011){
var self__ = this;
var self____$1 = this;
var args__2831__auto__ = cljs.core.aclone(args45011);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__2831__auto__.length > (20)))?(function (){var G__45013 = args__2831__auto__.slice((0),(20));
G__45013.push(args__2831__auto__.slice((20)));

return G__45013;
})():args__2831__auto__)));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45008.prototype.cljs$core$IFn$_invoke$arity$1 = (function (done){
var self__ = this;
var ___2462__auto__ = this;
return (async function (){
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_45223){
var state_val_45224 = (state_45223[(1)]);
if((state_val_45224 === (7))){
var inst_45029 = (state_45223[(2)]);
var inst_45030 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_45031 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_45032 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"error","error",-978969032),18,47,inst_45031,47,inst_45029,"Should not flush before timeout"];
var inst_45033 = cljs.core.PersistentHashMap.fromArrays(inst_45030,inst_45032);
var inst_45034 = cljs.test.report.call(null,inst_45033);
var state_45223__$1 = state_45223;
var statearr_45226_45472 = state_45223__$1;
(statearr_45226_45472[(2)] = inst_45034);

(statearr_45226_45472[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (20))){
var inst_45116 = (state_45223[(2)]);
var inst_45117 = cljs.core.async.timeout((50));
var state_45223__$1 = (function (){var statearr_45227 = state_45223;
(statearr_45227[(7)] = inst_45116);

return statearr_45227;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_45223__$1,(21),inst_45117);
} else {
if((state_val_45224 === (27))){
var _ = (function (){var statearr_45228 = state_45223;
(statearr_45228[(4)] = cljs.core.rest((state_45223[(4)])));

return statearr_45228;
})();
var state_45223__$1 = state_45223;
var ex45225 = (state_45223__$1[(2)]);
var statearr_45229_45473 = state_45223__$1;
(statearr_45229_45473[(5)] = ex45225);


var statearr_45230_45474 = state_45223__$1;
(statearr_45230_45474[(1)] = (26));

(statearr_45230_45474[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (1))){
var inst_45014 = (state_45223[(8)]);
var inst_45016 = (state_45223[(9)]);
var inst_45014__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();
var inst_45015 = cljs.core.PersistentVector.EMPTY;
var inst_45016__$1 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(inst_45015);
var inst_45017 = (function (){var input_ch = inst_45014__$1;
var results = inst_45016__$1;
return (function (items){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(results,cljs.core.conj,items);
});
})();
var inst_45018 = [new cljs.core.Keyword(null,"input-chan","input-chan",-1487255360),new cljs.core.Keyword(null,"flush-interval-ms","flush-interval-ms",825614360),new cljs.core.Keyword(null,"on-flush","on-flush",1802855488)];
var inst_45019 = [inst_45014__$1,(100),inst_45017];
var inst_45020 = cljs.core.PersistentHashMap.fromArrays(inst_45018,inst_45019);
var inst_45021 = bb_web_ds_tools.components.async_buffer.create(inst_45020);
var state_45223__$1 = (function (){var statearr_45231 = state_45223;
(statearr_45231[(8)] = inst_45014__$1);

(statearr_45231[(9)] = inst_45016__$1);

(statearr_45231[(10)] = inst_45021);

return statearr_45231;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_45223__$1,(2),inst_45014__$1,(1));
} else {
if((state_val_45224 === (24))){
var inst_45016 = (state_45223[(9)]);
var inst_45144 = (state_45223[(11)]);
var inst_45145 = (state_45223[(12)]);
var _ = (function (){var statearr_45232 = state_45223;
(statearr_45232[(4)] = cljs.core.cons((27),(state_45223[(4)])));

return statearr_45232;
})();
var inst_45136 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_45137 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_45138 = [(1),(2)];
var inst_45139 = (new cljs.core.PersistentVector(null,2,(5),inst_45137,inst_45138,null));
var inst_45140 = [inst_45139];
var inst_45141 = (new cljs.core.PersistentVector(null,1,(5),inst_45136,inst_45140,null));
var inst_45142 = cljs.core.deref(inst_45016);
var inst_45143 = (new cljs.core.List(null,inst_45142,null,(1),null));
var inst_45144__$1 = (new cljs.core.List(null,inst_45141,inst_45143,(2),null));
var inst_45145__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_45144__$1);
var state_45223__$1 = (function (){var statearr_45233 = state_45223;
(statearr_45233[(11)] = inst_45144__$1);

(statearr_45233[(12)] = inst_45145__$1);

return statearr_45233;
})();
if(cljs.core.truth_(inst_45145__$1)){
var statearr_45234_45486 = state_45223__$1;
(statearr_45234_45486[(1)] = (28));

} else {
var statearr_45235_45487 = state_45223__$1;
(statearr_45235_45487[(1)] = (29));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (4))){
var inst_45028 = (state_45223[(2)]);
var state_45223__$1 = (function (){var statearr_45236 = state_45223;
(statearr_45236[(13)] = inst_45028);

return statearr_45236;
})();
var statearr_45237_45488 = state_45223__$1;
(statearr_45237_45488[(2)] = null);

(statearr_45237_45488[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (15))){
var inst_45070 = (state_45223[(2)]);
var inst_45071 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_45072 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_45073 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"error","error",-978969032),18,50,inst_45072,50,inst_45070,"Should flush after timeout"];
var inst_45074 = cljs.core.PersistentHashMap.fromArrays(inst_45071,inst_45073);
var inst_45075 = cljs.test.report.call(null,inst_45074);
var state_45223__$1 = state_45223;
var statearr_45238_45489 = state_45223__$1;
(statearr_45238_45489[(2)] = inst_45075);

(statearr_45238_45489[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (21))){
var inst_45014 = (state_45223[(8)]);
var inst_45119 = (state_45223[(2)]);
var state_45223__$1 = (function (){var statearr_45239 = state_45223;
(statearr_45239[(14)] = inst_45119);

return statearr_45239;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_45223__$1,(22),inst_45014,(4));
} else {
if((state_val_45224 === (31))){
var inst_45172 = (state_45223[(2)]);
var state_45223__$1 = (function (){var statearr_45240 = state_45223;
(statearr_45240[(15)] = inst_45172);

return statearr_45240;
})();
var statearr_45241_45490 = state_45223__$1;
(statearr_45241_45490[(2)] = null);

(statearr_45241_45490[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (32))){
var inst_45016 = (state_45223[(9)]);
var inst_45195 = (state_45223[(16)]);
var inst_45196 = (state_45223[(17)]);
var _ = (function (){var statearr_45242 = state_45223;
(statearr_45242[(4)] = cljs.core.cons((35),(state_45223[(4)])));

return statearr_45242;
})();
var inst_45184 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_45185 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_45186 = [(1),(2)];
var inst_45187 = (new cljs.core.PersistentVector(null,2,(5),inst_45185,inst_45186,null));
var inst_45188 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_45189 = [(3),(4)];
var inst_45190 = (new cljs.core.PersistentVector(null,2,(5),inst_45188,inst_45189,null));
var inst_45191 = [inst_45187,inst_45190];
var inst_45192 = (new cljs.core.PersistentVector(null,2,(5),inst_45184,inst_45191,null));
var inst_45193 = cljs.core.deref(inst_45016);
var inst_45194 = (new cljs.core.List(null,inst_45193,null,(1),null));
var inst_45195__$1 = (new cljs.core.List(null,inst_45192,inst_45194,(2),null));
var inst_45196__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_45195__$1);
var state_45223__$1 = (function (){var statearr_45243 = state_45223;
(statearr_45243[(16)] = inst_45195__$1);

(statearr_45243[(17)] = inst_45196__$1);

return statearr_45243;
})();
if(cljs.core.truth_(inst_45196__$1)){
var statearr_45244_45493 = state_45223__$1;
(statearr_45244_45493[(1)] = (36));

} else {
var statearr_45245_45494 = state_45223__$1;
(statearr_45245_45494[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (33))){
var inst_45220 = (state_45223[(2)]);
var inst_45221 = (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
var state_45223__$1 = (function (){var statearr_45246 = state_45223;
(statearr_45246[(18)] = inst_45220);

return statearr_45246;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_45223__$1,inst_45221);
} else {
if((state_val_45224 === (13))){
var inst_45016 = (state_45223[(9)]);
var inst_45089 = (state_45223[(19)]);
var inst_45090 = (state_45223[(20)]);
var _ = (function (){var statearr_45248 = state_45223;
(statearr_45248[(4)] = cljs.core.cons((16),(state_45223[(4)])));

return statearr_45248;
})();
var inst_45081 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_45082 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_45083 = [(1),(2)];
var inst_45084 = (new cljs.core.PersistentVector(null,2,(5),inst_45082,inst_45083,null));
var inst_45085 = [inst_45084];
var inst_45086 = (new cljs.core.PersistentVector(null,1,(5),inst_45081,inst_45085,null));
var inst_45087 = cljs.core.deref(inst_45016);
var inst_45088 = (new cljs.core.List(null,inst_45087,null,(1),null));
var inst_45089__$1 = (new cljs.core.List(null,inst_45086,inst_45088,(2),null));
var inst_45090__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_45089__$1);
var state_45223__$1 = (function (){var statearr_45249 = state_45223;
(statearr_45249[(19)] = inst_45089__$1);

(statearr_45249[(20)] = inst_45090__$1);

return statearr_45249;
})();
if(cljs.core.truth_(inst_45090__$1)){
var statearr_45250_45504 = state_45223__$1;
(statearr_45250_45504[(1)] = (17));

} else {
var statearr_45251_45505 = state_45223__$1;
(statearr_45251_45505[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (22))){
var inst_45121 = (state_45223[(2)]);
var inst_45122 = cljs.core.async.timeout((20));
var state_45223__$1 = (function (){var statearr_45252 = state_45223;
(statearr_45252[(21)] = inst_45121);

return statearr_45252;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_45223__$1,(23),inst_45122);
} else {
if((state_val_45224 === (36))){
var inst_45195 = (state_45223[(16)]);
var inst_45198 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_45199 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3),(4)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_45200 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_45201 = cljs.core.cons(inst_45200,inst_45195);
var inst_45202 = ["bb_web_ds_tools/components/async_buffer_test.cljs",44,new cljs.core.Keyword(null,"pass","pass",1574159993),18,60,inst_45199,60,inst_45201,"Should flush 3,4 after timeout from first message"];
var inst_45203 = cljs.core.PersistentHashMap.fromArrays(inst_45198,inst_45202);
var inst_45204 = cljs.test.report.call(null,inst_45203);
var state_45223__$1 = state_45223;
var statearr_45254_45506 = state_45223__$1;
(statearr_45254_45506[(2)] = inst_45204);

(statearr_45254_45506[(1)] = (38));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (29))){
var inst_45144 = (state_45223[(11)]);
var inst_45155 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_45156 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_45157 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_45158 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_45159 = cljs.core.cons(inst_45158,inst_45144);
var inst_45160 = (new cljs.core.List(null,inst_45159,null,(1),null));
var inst_45161 = (new cljs.core.List(null,inst_45157,inst_45160,(2),null));
var inst_45162 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"fail","fail",1706214930),18,57,inst_45156,57,inst_45161,"Should not flush 3,4 yet"];
var inst_45163 = cljs.core.PersistentHashMap.fromArrays(inst_45155,inst_45162);
var inst_45164 = cljs.test.report.call(null,inst_45163);
var state_45223__$1 = state_45223;
var statearr_45255_45507 = state_45223__$1;
(statearr_45255_45507[(2)] = inst_45164);

(statearr_45255_45507[(1)] = (30));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (6))){
var inst_45066 = (state_45223[(2)]);
var inst_45067 = cljs.core.async.timeout((100));
var state_45223__$1 = (function (){var statearr_45260 = state_45223;
(statearr_45260[(22)] = inst_45066);

return statearr_45260;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_45223__$1,(12),inst_45067);
} else {
if((state_val_45224 === (28))){
var inst_45144 = (state_45223[(11)]);
var inst_45147 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_45148 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_45149 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_45150 = cljs.core.cons(inst_45149,inst_45144);
var inst_45151 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"pass","pass",1574159993),18,57,inst_45148,57,inst_45150,"Should not flush 3,4 yet"];
var inst_45152 = cljs.core.PersistentHashMap.fromArrays(inst_45147,inst_45151);
var inst_45153 = cljs.test.report.call(null,inst_45152);
var state_45223__$1 = state_45223;
var statearr_45261_45508 = state_45223__$1;
(statearr_45261_45508[(2)] = inst_45153);

(statearr_45261_45508[(1)] = (30));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (25))){
var inst_45169 = (state_45223[(2)]);
var inst_45170 = cljs.core.async.timeout((80));
var state_45223__$1 = (function (){var statearr_45262 = state_45223;
(statearr_45262[(23)] = inst_45169);

return statearr_45262;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_45223__$1,(31),inst_45170);
} else {
if((state_val_45224 === (34))){
var inst_45173 = (state_45223[(2)]);
var inst_45174 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_45175 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3),(4)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_45176 = ["bb_web_ds_tools/components/async_buffer_test.cljs",44,new cljs.core.Keyword(null,"error","error",-978969032),18,60,inst_45175,60,inst_45173,"Should flush 3,4 after timeout from first message"];
var inst_45177 = cljs.core.PersistentHashMap.fromArrays(inst_45174,inst_45176);
var inst_45178 = cljs.test.report.call(null,inst_45177);
var state_45223__$1 = state_45223;
var statearr_45263_45510 = state_45223__$1;
(statearr_45263_45510[(2)] = inst_45178);

(statearr_45263_45510[(1)] = (33));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (17))){
var inst_45089 = (state_45223[(19)]);
var inst_45092 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_45093 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_45094 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_45095 = cljs.core.cons(inst_45094,inst_45089);
var inst_45096 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"pass","pass",1574159993),18,50,inst_45093,50,inst_45095,"Should flush after timeout"];
var inst_45097 = cljs.core.PersistentHashMap.fromArrays(inst_45092,inst_45096);
var inst_45098 = cljs.test.report.call(null,inst_45097);
var state_45223__$1 = state_45223;
var statearr_45264_45511 = state_45223__$1;
(statearr_45264_45511[(2)] = inst_45098);

(statearr_45264_45511[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (3))){
var inst_45025 = (state_45223[(2)]);
var inst_45026 = cljs.core.async.timeout((50));
var state_45223__$1 = (function (){var statearr_45265 = state_45223;
(statearr_45265[(24)] = inst_45025);

return statearr_45265;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_45223__$1,(4),inst_45026);
} else {
if((state_val_45224 === (12))){
var inst_45069 = (state_45223[(2)]);
var state_45223__$1 = (function (){var statearr_45266 = state_45223;
(statearr_45266[(25)] = inst_45069);

return statearr_45266;
})();
var statearr_45267_45512 = state_45223__$1;
(statearr_45267_45512[(2)] = null);

(statearr_45267_45512[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (2))){
var inst_45014 = (state_45223[(8)]);
var inst_45023 = (state_45223[(2)]);
var state_45223__$1 = (function (){var statearr_45269 = state_45223;
(statearr_45269[(26)] = inst_45023);

return statearr_45269;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_45223__$1,(3),inst_45014,(2));
} else {
if((state_val_45224 === (23))){
var inst_45124 = (state_45223[(2)]);
var state_45223__$1 = (function (){var statearr_45270 = state_45223;
(statearr_45270[(27)] = inst_45124);

return statearr_45270;
})();
var statearr_45271_45513 = state_45223__$1;
(statearr_45271_45513[(2)] = null);

(statearr_45271_45513[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (35))){
var _ = (function (){var statearr_45272 = state_45223;
(statearr_45272[(4)] = cljs.core.rest((state_45223[(4)])));

return statearr_45272;
})();
var state_45223__$1 = state_45223;
var ex45268 = (state_45223__$1[(2)]);
var statearr_45273_45514 = state_45223__$1;
(statearr_45273_45514[(5)] = ex45268);


var statearr_45274_45515 = state_45223__$1;
(statearr_45274_45515[(1)] = (34));

(statearr_45274_45515[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (19))){
var inst_45090 = (state_45223[(20)]);
var inst_45111 = (state_45223[(2)]);
var _ = (function (){var statearr_45275 = state_45223;
(statearr_45275[(4)] = cljs.core.rest((state_45223[(4)])));

return statearr_45275;
})();
var state_45223__$1 = (function (){var statearr_45276 = state_45223;
(statearr_45276[(28)] = inst_45111);

return statearr_45276;
})();
var statearr_45277_45516 = state_45223__$1;
(statearr_45277_45516[(2)] = inst_45090);

(statearr_45277_45516[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (11))){
var inst_45042 = (state_45223[(29)]);
var inst_45063 = (state_45223[(2)]);
var _ = (function (){var statearr_45278 = state_45223;
(statearr_45278[(4)] = cljs.core.rest((state_45223[(4)])));

return statearr_45278;
})();
var state_45223__$1 = (function (){var statearr_45279 = state_45223;
(statearr_45279[(30)] = inst_45063);

return statearr_45279;
})();
var statearr_45280_45517 = state_45223__$1;
(statearr_45280_45517[(2)] = inst_45042);

(statearr_45280_45517[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (9))){
var inst_45041 = (state_45223[(31)]);
var inst_45044 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_45045 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_45046 = new cljs.core.Symbol(null,"empty?","empty?",76408555,null);
var inst_45047 = cljs.core.cons(inst_45046,inst_45041);
var inst_45048 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"pass","pass",1574159993),18,47,inst_45045,47,inst_45047,"Should not flush before timeout"];
var inst_45049 = cljs.core.PersistentHashMap.fromArrays(inst_45044,inst_45048);
var inst_45050 = cljs.test.report.call(null,inst_45049);
var state_45223__$1 = state_45223;
var statearr_45281_45518 = state_45223__$1;
(statearr_45281_45518[(2)] = inst_45050);

(statearr_45281_45518[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (5))){
var inst_45016 = (state_45223[(9)]);
var inst_45041 = (state_45223[(31)]);
var inst_45042 = (state_45223[(29)]);
var _ = (function (){var statearr_45282 = state_45223;
(statearr_45282[(4)] = cljs.core.cons((8),(state_45223[(4)])));

return statearr_45282;
})();
var inst_45040 = cljs.core.deref(inst_45016);
var inst_45041__$1 = (new cljs.core.List(null,inst_45040,null,(1),null));
var inst_45042__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.empty_QMARK_,inst_45041__$1);
var state_45223__$1 = (function (){var statearr_45283 = state_45223;
(statearr_45283[(31)] = inst_45041__$1);

(statearr_45283[(29)] = inst_45042__$1);

return statearr_45283;
})();
if(cljs.core.truth_(inst_45042__$1)){
var statearr_45284_45522 = state_45223__$1;
(statearr_45284_45522[(1)] = (9));

} else {
var statearr_45285_45523 = state_45223__$1;
(statearr_45285_45523[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (14))){
var inst_45014 = (state_45223[(8)]);
var inst_45114 = (state_45223[(2)]);
var state_45223__$1 = (function (){var statearr_45287 = state_45223;
(statearr_45287[(32)] = inst_45114);

return statearr_45287;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_45223__$1,(20),inst_45014,(3));
} else {
if((state_val_45224 === (26))){
var inst_45125 = (state_45223[(2)]);
var inst_45126 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_45127 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_45128 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"error","error",-978969032),18,57,inst_45127,57,inst_45125,"Should not flush 3,4 yet"];
var inst_45129 = cljs.core.PersistentHashMap.fromArrays(inst_45126,inst_45128);
var inst_45130 = cljs.test.report.call(null,inst_45129);
var state_45223__$1 = state_45223;
var statearr_45288_45524 = state_45223__$1;
(statearr_45288_45524[(2)] = inst_45130);

(statearr_45288_45524[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (16))){
var _ = (function (){var statearr_45289 = state_45223;
(statearr_45289[(4)] = cljs.core.rest((state_45223[(4)])));

return statearr_45289;
})();
var state_45223__$1 = state_45223;
var ex45286 = (state_45223__$1[(2)]);
var statearr_45290_45525 = state_45223__$1;
(statearr_45290_45525[(5)] = ex45286);


var statearr_45291_45526 = state_45223__$1;
(statearr_45291_45526[(1)] = (15));

(statearr_45291_45526[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (38))){
var inst_45196 = (state_45223[(17)]);
var inst_45217 = (state_45223[(2)]);
var _ = (function (){var statearr_45292 = state_45223;
(statearr_45292[(4)] = cljs.core.rest((state_45223[(4)])));

return statearr_45292;
})();
var state_45223__$1 = (function (){var statearr_45293 = state_45223;
(statearr_45293[(33)] = inst_45217);

return statearr_45293;
})();
var statearr_45294_45527 = state_45223__$1;
(statearr_45294_45527[(2)] = inst_45196);

(statearr_45294_45527[(1)] = (33));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (30))){
var inst_45145 = (state_45223[(12)]);
var inst_45166 = (state_45223[(2)]);
var _ = (function (){var statearr_45295 = state_45223;
(statearr_45295[(4)] = cljs.core.rest((state_45223[(4)])));

return statearr_45295;
})();
var state_45223__$1 = (function (){var statearr_45296 = state_45223;
(statearr_45296[(34)] = inst_45166);

return statearr_45296;
})();
var statearr_45297_45528 = state_45223__$1;
(statearr_45297_45528[(2)] = inst_45145);

(statearr_45297_45528[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (10))){
var inst_45041 = (state_45223[(31)]);
var inst_45052 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_45053 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_45054 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_45055 = new cljs.core.Symbol(null,"empty?","empty?",76408555,null);
var inst_45056 = cljs.core.cons(inst_45055,inst_45041);
var inst_45057 = (new cljs.core.List(null,inst_45056,null,(1),null));
var inst_45058 = (new cljs.core.List(null,inst_45054,inst_45057,(2),null));
var inst_45059 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"fail","fail",1706214930),18,47,inst_45053,47,inst_45058,"Should not flush before timeout"];
var inst_45060 = cljs.core.PersistentHashMap.fromArrays(inst_45052,inst_45059);
var inst_45061 = cljs.test.report.call(null,inst_45060);
var state_45223__$1 = state_45223;
var statearr_45298_45529 = state_45223__$1;
(statearr_45298_45529[(2)] = inst_45061);

(statearr_45298_45529[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (18))){
var inst_45089 = (state_45223[(19)]);
var inst_45100 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_45101 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_45102 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_45103 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_45104 = cljs.core.cons(inst_45103,inst_45089);
var inst_45105 = (new cljs.core.List(null,inst_45104,null,(1),null));
var inst_45106 = (new cljs.core.List(null,inst_45102,inst_45105,(2),null));
var inst_45107 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"fail","fail",1706214930),18,50,inst_45101,50,inst_45106,"Should flush after timeout"];
var inst_45108 = cljs.core.PersistentHashMap.fromArrays(inst_45100,inst_45107);
var inst_45109 = cljs.test.report.call(null,inst_45108);
var state_45223__$1 = state_45223;
var statearr_45300_45533 = state_45223__$1;
(statearr_45300_45533[(2)] = inst_45109);

(statearr_45300_45533[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (37))){
var inst_45195 = (state_45223[(16)]);
var inst_45206 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_45207 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3),(4)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_45208 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_45209 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_45210 = cljs.core.cons(inst_45209,inst_45195);
var inst_45211 = (new cljs.core.List(null,inst_45210,null,(1),null));
var inst_45212 = (new cljs.core.List(null,inst_45208,inst_45211,(2),null));
var inst_45213 = ["bb_web_ds_tools/components/async_buffer_test.cljs",44,new cljs.core.Keyword(null,"fail","fail",1706214930),18,60,inst_45207,60,inst_45212,"Should flush 3,4 after timeout from first message"];
var inst_45214 = cljs.core.PersistentHashMap.fromArrays(inst_45206,inst_45213);
var inst_45215 = cljs.test.report.call(null,inst_45214);
var state_45223__$1 = state_45223;
var statearr_45301_45534 = state_45223__$1;
(statearr_45301_45534[(2)] = inst_45215);

(statearr_45301_45534[(1)] = (38));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45224 === (8))){
var _ = (function (){var statearr_45302 = state_45223;
(statearr_45302[(4)] = cljs.core.rest((state_45223[(4)])));

return statearr_45302;
})();
var state_45223__$1 = state_45223;
var ex45299 = (state_45223__$1[(2)]);
var statearr_45303_45535 = state_45223__$1;
(statearr_45303_45535[(5)] = ex45299);


var statearr_45304_45536 = state_45223__$1;
(statearr_45304_45536[(1)] = (7));

(statearr_45304_45536[(5)] = null);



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
var bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__ = null;
var bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____0 = (function (){
var statearr_45305 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_45305[(0)] = bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__);

(statearr_45305[(1)] = (1));

return statearr_45305;
});
var bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____1 = (function (state_45223){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_45223);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e45306){var ex__37298__auto__ = e45306;
var statearr_45307_45537 = state_45223;
(statearr_45307_45537[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_45223[(4)]))){
var statearr_45308_45538 = state_45223;
(statearr_45308_45538[(1)] = cljs.core.first((state_45223[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__45539 = state_45223;
state_45223 = G__45539;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__ = function(state_45223){
switch(arguments.length){
case 0:
return bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____1.call(this,state_45223);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____0;
bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____1;
return bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_45309 = f__37320__auto__();
(statearr_45309[(6)] = c__37319__auto__);

return statearr_45309;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
})();
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45008.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta45009","meta45009",773712018,null)], null);
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45008.cljs$lang$type = true);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45008.cljs$lang$ctorStr = "bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test45008");

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45008.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test45008");
}));

/**
 * Positional factory function for bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test45008.
 */
bb_web_ds_tools.components.async_buffer_test.__GT_t_bb_web_ds_tools$components$async_buffer_test45008 = (function bb_web_ds_tools$components$async_buffer_test$__GT_t_bb_web_ds_tools$components$async_buffer_test45008(meta45009){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45008(meta45009));
});


bb_web_ds_tools.components.async_buffer_test.timer_flush_test = (function bb_web_ds_tools$components$async_buffer_test$timer_flush_test(){
return cljs.test.test_var(bb_web_ds_tools.components.async_buffer_test.timer_flush_test.cljs$lang$var);
});
bb_web_ds_tools.components.async_buffer_test.timer_flush_test.cljs$lang$test = (function (){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45008(null));
});

(bb_web_ds_tools.components.async_buffer_test.timer_flush_test.cljs$lang$var = new cljs.core.Var(function(){return bb_web_ds_tools.components.async_buffer_test.timer_flush_test;},new cljs.core.Symbol("bb-web-ds-tools.components.async-buffer-test","timer-flush-test","bb-web-ds-tools.components.async-buffer-test/timer-flush-test",-1806599894,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"bb-web-ds-tools.components.async-buffer-test","bb-web-ds-tools.components.async-buffer-test",-1811661949,null),new cljs.core.Symbol(null,"timer-flush-test","timer-flush-test",-1662887255,null),"bb_web_ds_tools/components/async_buffer_test.cljs",26,1,33,33,cljs.core.List.EMPTY,null,(cljs.core.truth_(bb_web_ds_tools.components.async_buffer_test.timer_flush_test)?bb_web_ds_tools.components.async_buffer_test.timer_flush_test.cljs$lang$test:null)])));

/**
* @constructor
 * @implements {cljs.core.IFn}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.test.IAsyncTest}
 * @implements {cljs.core.IWithMeta}
*/
bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45310 = (function (meta45311){
this.meta45311 = meta45311;
this.cljs$lang$protocol_mask$partition0$ = 393217;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45310.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_45312,meta45311__$1){
var self__ = this;
var _45312__$1 = this;
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45310(meta45311__$1));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45310.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_45312){
var self__ = this;
var _45312__$1 = this;
return self__.meta45311;
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45310.prototype.cljs$test$IAsyncTest$ = cljs.core.PROTOCOL_SENTINEL);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45310.prototype.call = (function (unused__2830__auto__){
var self__ = this;
var self__ = this;
var G__45314 = (arguments.length - (1));
switch (G__45314) {
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45310.prototype.apply = (function (self__,args45313){
var self__ = this;
var self____$1 = this;
var args__2831__auto__ = cljs.core.aclone(args45313);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__2831__auto__.length > (20)))?(function (){var G__45315 = args__2831__auto__.slice((0),(20));
G__45315.push(args__2831__auto__.slice((20)));

return G__45315;
})():args__2831__auto__)));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45310.prototype.cljs$core$IFn$_invoke$arity$1 = (function (done){
var self__ = this;
var ___2462__auto__ = this;
return (async function (){
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_45379){
var state_val_45382 = (state_45379[(1)]);
if((state_val_45382 === (7))){
var inst_45332 = (state_45379[(2)]);
var inst_45333 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_45334 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.Keyword(null,"b","b",1482224470)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_45335 = ["bb_web_ds_tools/components/async_buffer_test.cljs",40,new cljs.core.Keyword(null,"error","error",-978969032),18,78,inst_45334,78,inst_45332,"Closing input should flush remaining"];
var inst_45336 = cljs.core.PersistentHashMap.fromArrays(inst_45333,inst_45335);
var inst_45337 = cljs.test.report.call(null,inst_45336);
var state_45379__$1 = state_45379;
var statearr_45384_45542 = state_45379__$1;
(statearr_45384_45542[(2)] = inst_45337);

(statearr_45384_45542[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45382 === (1))){
var inst_45316 = (state_45379[(7)]);
var inst_45318 = (state_45379[(8)]);
var inst_45316__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();
var inst_45317 = cljs.core.PersistentVector.EMPTY;
var inst_45318__$1 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(inst_45317);
var inst_45319 = (function (){var input_ch = inst_45316__$1;
var results = inst_45318__$1;
return (function (items){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(results,cljs.core.conj,items);
});
})();
var inst_45320 = [new cljs.core.Keyword(null,"input-chan","input-chan",-1487255360),new cljs.core.Keyword(null,"on-flush","on-flush",1802855488)];
var inst_45321 = [inst_45316__$1,inst_45319];
var inst_45322 = cljs.core.PersistentHashMap.fromArrays(inst_45320,inst_45321);
var inst_45323 = bb_web_ds_tools.components.async_buffer.create(inst_45322);
var state_45379__$1 = (function (){var statearr_45385 = state_45379;
(statearr_45385[(7)] = inst_45316__$1);

(statearr_45385[(8)] = inst_45318__$1);

(statearr_45385[(9)] = inst_45323);

return statearr_45385;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_45379__$1,(2),inst_45316__$1,new cljs.core.Keyword(null,"a","a",-2123407586));
} else {
if((state_val_45382 === (4))){
var inst_45331 = (state_45379[(2)]);
var state_45379__$1 = (function (){var statearr_45386 = state_45379;
(statearr_45386[(10)] = inst_45331);

return statearr_45386;
})();
var statearr_45387_45544 = state_45379__$1;
(statearr_45387_45544[(2)] = null);

(statearr_45387_45544[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45382 === (6))){
var inst_45376 = (state_45379[(2)]);
var inst_45377 = (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
var state_45379__$1 = (function (){var statearr_45388 = state_45379;
(statearr_45388[(11)] = inst_45376);

return statearr_45388;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_45379__$1,inst_45377);
} else {
if((state_val_45382 === (3))){
var inst_45316 = (state_45379[(7)]);
var inst_45327 = (state_45379[(2)]);
var inst_45328 = cljs.core.async.close_BANG_(inst_45316);
var inst_45329 = cljs.core.async.timeout((20));
var state_45379__$1 = (function (){var statearr_45389 = state_45379;
(statearr_45389[(12)] = inst_45327);

(statearr_45389[(13)] = inst_45328);

return statearr_45389;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_45379__$1,(4),inst_45329);
} else {
if((state_val_45382 === (2))){
var inst_45316 = (state_45379[(7)]);
var inst_45325 = (state_45379[(2)]);
var state_45379__$1 = (function (){var statearr_45390 = state_45379;
(statearr_45390[(14)] = inst_45325);

return statearr_45390;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_45379__$1,(3),inst_45316,new cljs.core.Keyword(null,"b","b",1482224470));
} else {
if((state_val_45382 === (11))){
var inst_45352 = (state_45379[(15)]);
var inst_45373 = (state_45379[(2)]);
var _ = (function (){var statearr_45391 = state_45379;
(statearr_45391[(4)] = cljs.core.rest((state_45379[(4)])));

return statearr_45391;
})();
var state_45379__$1 = (function (){var statearr_45392 = state_45379;
(statearr_45392[(16)] = inst_45373);

return statearr_45392;
})();
var statearr_45393_45546 = state_45379__$1;
(statearr_45393_45546[(2)] = inst_45352);

(statearr_45393_45546[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45382 === (9))){
var inst_45351 = (state_45379[(17)]);
var inst_45354 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_45355 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.Keyword(null,"b","b",1482224470)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_45356 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_45357 = cljs.core.cons(inst_45356,inst_45351);
var inst_45358 = ["bb_web_ds_tools/components/async_buffer_test.cljs",40,new cljs.core.Keyword(null,"pass","pass",1574159993),18,78,inst_45355,78,inst_45357,"Closing input should flush remaining"];
var inst_45359 = cljs.core.PersistentHashMap.fromArrays(inst_45354,inst_45358);
var inst_45360 = cljs.test.report.call(null,inst_45359);
var state_45379__$1 = state_45379;
var statearr_45394_45547 = state_45379__$1;
(statearr_45394_45547[(2)] = inst_45360);

(statearr_45394_45547[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45382 === (5))){
var inst_45318 = (state_45379[(8)]);
var inst_45351 = (state_45379[(17)]);
var inst_45352 = (state_45379[(15)]);
var _ = (function (){var statearr_45396 = state_45379;
(statearr_45396[(4)] = cljs.core.cons((8),(state_45379[(4)])));

return statearr_45396;
})();
var inst_45343 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_45344 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_45345 = [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.Keyword(null,"b","b",1482224470)];
var inst_45346 = (new cljs.core.PersistentVector(null,2,(5),inst_45344,inst_45345,null));
var inst_45347 = [inst_45346];
var inst_45348 = (new cljs.core.PersistentVector(null,1,(5),inst_45343,inst_45347,null));
var inst_45349 = cljs.core.deref(inst_45318);
var inst_45350 = (new cljs.core.List(null,inst_45349,null,(1),null));
var inst_45351__$1 = (new cljs.core.List(null,inst_45348,inst_45350,(2),null));
var inst_45352__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_45351__$1);
var state_45379__$1 = (function (){var statearr_45398 = state_45379;
(statearr_45398[(17)] = inst_45351__$1);

(statearr_45398[(15)] = inst_45352__$1);

return statearr_45398;
})();
if(cljs.core.truth_(inst_45352__$1)){
var statearr_45399_45548 = state_45379__$1;
(statearr_45399_45548[(1)] = (9));

} else {
var statearr_45400_45549 = state_45379__$1;
(statearr_45400_45549[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45382 === (10))){
var inst_45351 = (state_45379[(17)]);
var inst_45362 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_45363 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.Keyword(null,"b","b",1482224470)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_45364 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_45365 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_45366 = cljs.core.cons(inst_45365,inst_45351);
var inst_45367 = (new cljs.core.List(null,inst_45366,null,(1),null));
var inst_45368 = (new cljs.core.List(null,inst_45364,inst_45367,(2),null));
var inst_45369 = ["bb_web_ds_tools/components/async_buffer_test.cljs",40,new cljs.core.Keyword(null,"fail","fail",1706214930),18,78,inst_45363,78,inst_45368,"Closing input should flush remaining"];
var inst_45370 = cljs.core.PersistentHashMap.fromArrays(inst_45362,inst_45369);
var inst_45371 = cljs.test.report.call(null,inst_45370);
var state_45379__$1 = state_45379;
var statearr_45402_45550 = state_45379__$1;
(statearr_45402_45550[(2)] = inst_45371);

(statearr_45402_45550[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_45382 === (8))){
var _ = (function (){var statearr_45403 = state_45379;
(statearr_45403[(4)] = cljs.core.rest((state_45379[(4)])));

return statearr_45403;
})();
var state_45379__$1 = state_45379;
var ex45395 = (state_45379__$1[(2)]);
var statearr_45404_45551 = state_45379__$1;
(statearr_45404_45551[(5)] = ex45395);


var statearr_45405_45552 = state_45379__$1;
(statearr_45405_45552[(1)] = (7));

(statearr_45405_45552[(5)] = null);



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
var bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__ = null;
var bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____0 = (function (){
var statearr_45406 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_45406[(0)] = bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__);

(statearr_45406[(1)] = (1));

return statearr_45406;
});
var bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____1 = (function (state_45379){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_45379);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e45408){var ex__37298__auto__ = e45408;
var statearr_45409_45553 = state_45379;
(statearr_45409_45553[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_45379[(4)]))){
var statearr_45410_45554 = state_45379;
(statearr_45410_45554[(1)] = cljs.core.first((state_45379[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__45555 = state_45379;
state_45379 = G__45555;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__ = function(state_45379){
switch(arguments.length){
case 0:
return bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____1.call(this,state_45379);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____0;
bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto____1;
return bb_web_ds_tools$components$async_buffer_test$state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_45411 = f__37320__auto__();
(statearr_45411[(6)] = c__37319__auto__);

return statearr_45411;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
})();
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45310.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta45311","meta45311",529150240,null)], null);
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45310.cljs$lang$type = true);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45310.cljs$lang$ctorStr = "bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test45310");

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45310.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test45310");
}));

/**
 * Positional factory function for bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test45310.
 */
bb_web_ds_tools.components.async_buffer_test.__GT_t_bb_web_ds_tools$components$async_buffer_test45310 = (function bb_web_ds_tools$components$async_buffer_test$__GT_t_bb_web_ds_tools$components$async_buffer_test45310(meta45311){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45310(meta45311));
});


bb_web_ds_tools.components.async_buffer_test.close_input_test = (function bb_web_ds_tools$components$async_buffer_test$close_input_test(){
return cljs.test.test_var(bb_web_ds_tools.components.async_buffer_test.close_input_test.cljs$lang$var);
});
bb_web_ds_tools.components.async_buffer_test.close_input_test.cljs$lang$test = (function (){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test45310(null));
});

(bb_web_ds_tools.components.async_buffer_test.close_input_test.cljs$lang$var = new cljs.core.Var(function(){return bb_web_ds_tools.components.async_buffer_test.close_input_test;},new cljs.core.Symbol("bb-web-ds-tools.components.async-buffer-test","close-input-test","bb-web-ds-tools.components.async-buffer-test/close-input-test",388546531,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"bb-web-ds-tools.components.async-buffer-test","bb-web-ds-tools.components.async-buffer-test",-1811661949,null),new cljs.core.Symbol(null,"close-input-test","close-input-test",517558380,null),"bb_web_ds_tools/components/async_buffer_test.cljs",26,1,64,64,cljs.core.List.EMPTY,null,(cljs.core.truth_(bb_web_ds_tools.components.async_buffer_test.close_input_test)?bb_web_ds_tools.components.async_buffer_test.close_input_test.cljs$lang$test:null)])));

//# sourceMappingURL=bb_web_ds_tools.components.async_buffer_test.js.map
