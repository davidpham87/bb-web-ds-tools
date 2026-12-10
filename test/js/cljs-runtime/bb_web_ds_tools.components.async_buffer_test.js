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
bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71936 = (function (meta71937){
this.meta71937 = meta71937;
this.cljs$lang$protocol_mask$partition0$ = 393217;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71936.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_71938,meta71937__$1){
var self__ = this;
var _71938__$1 = this;
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71936(meta71937__$1));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71936.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_71938){
var self__ = this;
var _71938__$1 = this;
return self__.meta71937;
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71936.prototype.cljs$test$IAsyncTest$ = cljs.core.PROTOCOL_SENTINEL);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71936.prototype.call = (function (unused__2830__auto__){
var self__ = this;
var self__ = this;
var G__71941 = (arguments.length - (1));
switch (G__71941) {
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71936.prototype.apply = (function (self__,args71939){
var self__ = this;
var self____$1 = this;
var args__2831__auto__ = cljs.core.aclone(args71939);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__2831__auto__.length > (20)))?(function (){var G__71946 = args__2831__auto__.slice((0),(20));
G__71946.push(args__2831__auto__.slice((20)));

return G__71946;
})():args__2831__auto__)));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71936.prototype.cljs$core$IFn$_invoke$arity$1 = (function (done){
var self__ = this;
var ___2462__auto__ = this;
return (async function (){
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_72118){
var state_val_72119 = (state_72118[(1)]);
if((state_val_72119 === (7))){
var inst_71965 = (state_72118[(2)]);
var inst_71966 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_71967 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_71968 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"error","error",-978969032),18,19,inst_71967,19,inst_71965,"Buffer should not flush automatically without timer"];
var inst_71969 = cljs.core.PersistentHashMap.fromArrays(inst_71966,inst_71968);
var inst_71970 = cljs.test.report.call(null,inst_71969);
var state_72118__$1 = state_72118;
var statearr_72124_72718 = state_72118__$1;
(statearr_72124_72718[(2)] = inst_71970);

(statearr_72124_72718[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (20))){
var inst_71955 = (state_72118[(7)]);
var inst_72062 = (state_72118[(2)]);
var inst_72063 = (inst_71955.cljs$core$IFn$_invoke$arity$0 ? inst_71955.cljs$core$IFn$_invoke$arity$0() : inst_71955.call(null));
var inst_72064 = cljs.core.async.timeout((20));
var state_72118__$1 = (function (){var statearr_72129 = state_72118;
(statearr_72129[(8)] = inst_72062);

(statearr_72129[(9)] = inst_72063);

return statearr_72129;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_72118__$1,(21),inst_72064);
} else {
if((state_val_72119 === (27))){
var inst_72090 = (state_72118[(10)]);
var inst_72101 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72102 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72103 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_72104 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72105 = cljs.core.cons(inst_72104,inst_72090);
var inst_72106 = (new cljs.core.List(null,inst_72105,null,(1),null));
var inst_72107 = (new cljs.core.List(null,inst_72103,inst_72106,(2),null));
var inst_72108 = ["bb_web_ds_tools/components/async_buffer_test.cljs",42,new cljs.core.Keyword(null,"fail","fail",1706214930),18,29,inst_72102,29,inst_72107,"Subsequent flush should work"];
var inst_72109 = cljs.core.PersistentHashMap.fromArrays(inst_72101,inst_72108);
var inst_72110 = cljs.test.report.call(null,inst_72109);
var state_72118__$1 = state_72118;
var statearr_72130_72720 = state_72118__$1;
(statearr_72130_72720[(2)] = inst_72110);

(statearr_72130_72720[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (1))){
var inst_71948 = (state_72118[(11)]);
var inst_71950 = (state_72118[(12)]);
var inst_71948__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();
var inst_71949 = cljs.core.PersistentVector.EMPTY;
var inst_71950__$1 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(inst_71949);
var inst_71951 = (function (){var input_ch = inst_71948__$1;
var results = inst_71950__$1;
return (function (items){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(results,cljs.core.conj,items);
});
})();
var inst_71952 = [new cljs.core.Keyword(null,"input-chan","input-chan",-1487255360),new cljs.core.Keyword(null,"on-flush","on-flush",1802855488)];
var inst_71953 = [inst_71948__$1,inst_71951];
var inst_71954 = cljs.core.PersistentHashMap.fromArrays(inst_71952,inst_71953);
var inst_71955 = bb_web_ds_tools.components.async_buffer.create(inst_71954);
var state_72118__$1 = (function (){var statearr_72132 = state_72118;
(statearr_72132[(11)] = inst_71948__$1);

(statearr_72132[(12)] = inst_71950__$1);

(statearr_72132[(7)] = inst_71955);

return statearr_72132;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_72118__$1,(2),inst_71948__$1,(1));
} else {
if((state_val_72119 === (24))){
var inst_72067 = (state_72118[(2)]);
var inst_72069 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72070 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72071 = ["bb_web_ds_tools/components/async_buffer_test.cljs",42,new cljs.core.Keyword(null,"error","error",-978969032),18,29,inst_72070,29,inst_72067,"Subsequent flush should work"];
var inst_72072 = cljs.core.PersistentHashMap.fromArrays(inst_72069,inst_72071);
var inst_72073 = cljs.test.report.call(null,inst_72072);
var state_72118__$1 = state_72118;
var statearr_72134_72721 = state_72118__$1;
(statearr_72134_72721[(2)] = inst_72073);

(statearr_72134_72721[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (4))){
var inst_71964 = (state_72118[(2)]);
var state_72118__$1 = (function (){var statearr_72135 = state_72118;
(statearr_72135[(13)] = inst_71964);

return statearr_72135;
})();
var statearr_72136_72722 = state_72118__$1;
(statearr_72136_72722[(2)] = null);

(statearr_72136_72722[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (15))){
var inst_72011 = (state_72118[(2)]);
var inst_72016 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72017 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72018 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"error","error",-978969032),18,24,inst_72017,24,inst_72011,"Manual flush should flush all items"];
var inst_72019 = cljs.core.PersistentHashMap.fromArrays(inst_72016,inst_72018);
var inst_72020 = cljs.test.report.call(null,inst_72019);
var state_72118__$1 = state_72118;
var statearr_72137_72724 = state_72118__$1;
(statearr_72137_72724[(2)] = inst_72020);

(statearr_72137_72724[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (21))){
var inst_72066 = (state_72118[(2)]);
var state_72118__$1 = (function (){var statearr_72138 = state_72118;
(statearr_72138[(14)] = inst_72066);

return statearr_72138;
})();
var statearr_72139_72725 = state_72118__$1;
(statearr_72139_72725[(2)] = null);

(statearr_72139_72725[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (13))){
var inst_71950 = (state_72118[(12)]);
var inst_72034 = (state_72118[(15)]);
var inst_72035 = (state_72118[(16)]);
var _ = (function (){var statearr_72140 = state_72118;
(statearr_72140[(4)] = cljs.core.cons((16),(state_72118[(4)])));

return statearr_72140;
})();
var inst_72026 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72027 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72028 = [(1),(2)];
var inst_72029 = (new cljs.core.PersistentVector(null,2,(5),inst_72027,inst_72028,null));
var inst_72030 = [inst_72029];
var inst_72031 = (new cljs.core.PersistentVector(null,1,(5),inst_72026,inst_72030,null));
var inst_72032 = cljs.core.deref(inst_71950);
var inst_72033 = (new cljs.core.List(null,inst_72032,null,(1),null));
var inst_72034__$1 = (new cljs.core.List(null,inst_72031,inst_72033,(2),null));
var inst_72035__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_72034__$1);
var state_72118__$1 = (function (){var statearr_72141 = state_72118;
(statearr_72141[(15)] = inst_72034__$1);

(statearr_72141[(16)] = inst_72035__$1);

return statearr_72141;
})();
if(cljs.core.truth_(inst_72035__$1)){
var statearr_72143_72726 = state_72118__$1;
(statearr_72143_72726[(1)] = (17));

} else {
var statearr_72144_72727 = state_72118__$1;
(statearr_72144_72727[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (22))){
var inst_71950 = (state_72118[(12)]);
var inst_72090 = (state_72118[(10)]);
var inst_72091 = (state_72118[(17)]);
var _ = (function (){var statearr_72145 = state_72118;
(statearr_72145[(4)] = cljs.core.cons((25),(state_72118[(4)])));

return statearr_72145;
})();
var inst_72079 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72080 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72081 = [(1),(2)];
var inst_72082 = (new cljs.core.PersistentVector(null,2,(5),inst_72080,inst_72081,null));
var inst_72083 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72084 = [(3)];
var inst_72085 = (new cljs.core.PersistentVector(null,1,(5),inst_72083,inst_72084,null));
var inst_72086 = [inst_72082,inst_72085];
var inst_72087 = (new cljs.core.PersistentVector(null,2,(5),inst_72079,inst_72086,null));
var inst_72088 = cljs.core.deref(inst_71950);
var inst_72089 = (new cljs.core.List(null,inst_72088,null,(1),null));
var inst_72090__$1 = (new cljs.core.List(null,inst_72087,inst_72089,(2),null));
var inst_72091__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_72090__$1);
var state_72118__$1 = (function (){var statearr_72146 = state_72118;
(statearr_72146[(10)] = inst_72090__$1);

(statearr_72146[(17)] = inst_72091__$1);

return statearr_72146;
})();
if(cljs.core.truth_(inst_72091__$1)){
var statearr_72147_72729 = state_72118__$1;
(statearr_72147_72729[(1)] = (26));

} else {
var statearr_72148_72730 = state_72118__$1;
(statearr_72148_72730[(1)] = (27));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (6))){
var inst_71955 = (state_72118[(7)]);
var inst_72006 = (state_72118[(2)]);
var inst_72007 = (inst_71955.cljs$core$IFn$_invoke$arity$0 ? inst_71955.cljs$core$IFn$_invoke$arity$0() : inst_71955.call(null));
var inst_72008 = cljs.core.async.timeout((20));
var state_72118__$1 = (function (){var statearr_72150 = state_72118;
(statearr_72150[(18)] = inst_72006);

(statearr_72150[(19)] = inst_72007);

return statearr_72150;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_72118__$1,(12),inst_72008);
} else {
if((state_val_72119 === (28))){
var inst_72091 = (state_72118[(17)]);
var inst_72112 = (state_72118[(2)]);
var _ = (function (){var statearr_72151 = state_72118;
(statearr_72151[(4)] = cljs.core.rest((state_72118[(4)])));

return statearr_72151;
})();
var state_72118__$1 = (function (){var statearr_72152 = state_72118;
(statearr_72152[(20)] = inst_72112);

return statearr_72152;
})();
var statearr_72153_72732 = state_72118__$1;
(statearr_72153_72732[(2)] = inst_72091);

(statearr_72153_72732[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (25))){
var _ = (function (){var statearr_72155 = state_72118;
(statearr_72155[(4)] = cljs.core.rest((state_72118[(4)])));

return statearr_72155;
})();
var state_72118__$1 = state_72118;
var ex72149 = (state_72118__$1[(2)]);
var statearr_72156_72733 = state_72118__$1;
(statearr_72156_72733[(5)] = ex72149);


var statearr_72157_72734 = state_72118__$1;
(statearr_72157_72734[(1)] = (24));

(statearr_72157_72734[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (17))){
var inst_72034 = (state_72118[(15)]);
var inst_72037 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72038 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72039 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72040 = cljs.core.cons(inst_72039,inst_72034);
var inst_72041 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"pass","pass",1574159993),18,24,inst_72038,24,inst_72040,"Manual flush should flush all items"];
var inst_72042 = cljs.core.PersistentHashMap.fromArrays(inst_72037,inst_72041);
var inst_72043 = cljs.test.report.call(null,inst_72042);
var state_72118__$1 = state_72118;
var statearr_72158_72735 = state_72118__$1;
(statearr_72158_72735[(2)] = inst_72043);

(statearr_72158_72735[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (3))){
var inst_71961 = (state_72118[(2)]);
var inst_71962 = cljs.core.async.timeout((20));
var state_72118__$1 = (function (){var statearr_72159 = state_72118;
(statearr_72159[(21)] = inst_71961);

return statearr_72159;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_72118__$1,(4),inst_71962);
} else {
if((state_val_72119 === (12))){
var inst_72010 = (state_72118[(2)]);
var state_72118__$1 = (function (){var statearr_72160 = state_72118;
(statearr_72160[(22)] = inst_72010);

return statearr_72160;
})();
var statearr_72161_72737 = state_72118__$1;
(statearr_72161_72737[(2)] = null);

(statearr_72161_72737[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (2))){
var inst_71948 = (state_72118[(11)]);
var inst_71958 = (state_72118[(2)]);
var state_72118__$1 = (function (){var statearr_72162 = state_72118;
(statearr_72162[(23)] = inst_71958);

return statearr_72162;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_72118__$1,(3),inst_71948,(2));
} else {
if((state_val_72119 === (23))){
var inst_72115 = (state_72118[(2)]);
var inst_72116 = (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
var state_72118__$1 = (function (){var statearr_72163 = state_72118;
(statearr_72163[(24)] = inst_72115);

return statearr_72163;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_72118__$1,inst_72116);
} else {
if((state_val_72119 === (19))){
var inst_72035 = (state_72118[(16)]);
var inst_72057 = (state_72118[(2)]);
var _ = (function (){var statearr_72164 = state_72118;
(statearr_72164[(4)] = cljs.core.rest((state_72118[(4)])));

return statearr_72164;
})();
var state_72118__$1 = (function (){var statearr_72165 = state_72118;
(statearr_72165[(25)] = inst_72057);

return statearr_72165;
})();
var statearr_72166_72739 = state_72118__$1;
(statearr_72166_72739[(2)] = inst_72035);

(statearr_72166_72739[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (11))){
var inst_71981 = (state_72118[(26)]);
var inst_72003 = (state_72118[(2)]);
var _ = (function (){var statearr_72167 = state_72118;
(statearr_72167[(4)] = cljs.core.rest((state_72118[(4)])));

return statearr_72167;
})();
var state_72118__$1 = (function (){var statearr_72168 = state_72118;
(statearr_72168[(27)] = inst_72003);

return statearr_72168;
})();
var statearr_72169_72740 = state_72118__$1;
(statearr_72169_72740[(2)] = inst_71981);

(statearr_72169_72740[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (9))){
var inst_71980 = (state_72118[(28)]);
var inst_71983 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_71984 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_71986 = new cljs.core.Symbol(null,"empty?","empty?",76408555,null);
var inst_71987 = cljs.core.cons(inst_71986,inst_71980);
var inst_71988 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"pass","pass",1574159993),18,19,inst_71984,19,inst_71987,"Buffer should not flush automatically without timer"];
var inst_71989 = cljs.core.PersistentHashMap.fromArrays(inst_71983,inst_71988);
var inst_71990 = cljs.test.report.call(null,inst_71989);
var state_72118__$1 = state_72118;
var statearr_72170_72742 = state_72118__$1;
(statearr_72170_72742[(2)] = inst_71990);

(statearr_72170_72742[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (5))){
var inst_71950 = (state_72118[(12)]);
var inst_71980 = (state_72118[(28)]);
var inst_71981 = (state_72118[(26)]);
var _ = (function (){var statearr_72171 = state_72118;
(statearr_72171[(4)] = cljs.core.cons((8),(state_72118[(4)])));

return statearr_72171;
})();
var inst_71979 = cljs.core.deref(inst_71950);
var inst_71980__$1 = (new cljs.core.List(null,inst_71979,null,(1),null));
var inst_71981__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.empty_QMARK_,inst_71980__$1);
var state_72118__$1 = (function (){var statearr_72172 = state_72118;
(statearr_72172[(28)] = inst_71980__$1);

(statearr_72172[(26)] = inst_71981__$1);

return statearr_72172;
})();
if(cljs.core.truth_(inst_71981__$1)){
var statearr_72173_72743 = state_72118__$1;
(statearr_72173_72743[(1)] = (9));

} else {
var statearr_72174_72744 = state_72118__$1;
(statearr_72174_72744[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (14))){
var inst_71948 = (state_72118[(11)]);
var inst_72060 = (state_72118[(2)]);
var state_72118__$1 = (function (){var statearr_72176 = state_72118;
(statearr_72176[(29)] = inst_72060);

return statearr_72176;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_72118__$1,(20),inst_71948,(3));
} else {
if((state_val_72119 === (26))){
var inst_72090 = (state_72118[(10)]);
var inst_72093 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72094 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72095 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72096 = cljs.core.cons(inst_72095,inst_72090);
var inst_72097 = ["bb_web_ds_tools/components/async_buffer_test.cljs",42,new cljs.core.Keyword(null,"pass","pass",1574159993),18,29,inst_72094,29,inst_72096,"Subsequent flush should work"];
var inst_72098 = cljs.core.PersistentHashMap.fromArrays(inst_72093,inst_72097);
var inst_72099 = cljs.test.report.call(null,inst_72098);
var state_72118__$1 = state_72118;
var statearr_72177_72746 = state_72118__$1;
(statearr_72177_72746[(2)] = inst_72099);

(statearr_72177_72746[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (16))){
var _ = (function (){var statearr_72178 = state_72118;
(statearr_72178[(4)] = cljs.core.rest((state_72118[(4)])));

return statearr_72178;
})();
var state_72118__$1 = state_72118;
var ex72175 = (state_72118__$1[(2)]);
var statearr_72179_72747 = state_72118__$1;
(statearr_72179_72747[(5)] = ex72175);


var statearr_72180_72748 = state_72118__$1;
(statearr_72180_72748[(1)] = (15));

(statearr_72180_72748[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (10))){
var inst_71980 = (state_72118[(28)]);
var inst_71992 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_71993 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_71994 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_71995 = new cljs.core.Symbol(null,"empty?","empty?",76408555,null);
var inst_71996 = cljs.core.cons(inst_71995,inst_71980);
var inst_71997 = (new cljs.core.List(null,inst_71996,null,(1),null));
var inst_71998 = (new cljs.core.List(null,inst_71994,inst_71997,(2),null));
var inst_71999 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"fail","fail",1706214930),18,19,inst_71993,19,inst_71998,"Buffer should not flush automatically without timer"];
var inst_72000 = cljs.core.PersistentHashMap.fromArrays(inst_71992,inst_71999);
var inst_72001 = cljs.test.report.call(null,inst_72000);
var state_72118__$1 = state_72118;
var statearr_72182_72750 = state_72118__$1;
(statearr_72182_72750[(2)] = inst_72001);

(statearr_72182_72750[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (18))){
var inst_72034 = (state_72118[(15)]);
var inst_72046 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72047 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72048 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_72049 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72050 = cljs.core.cons(inst_72049,inst_72034);
var inst_72051 = (new cljs.core.List(null,inst_72050,null,(1),null));
var inst_72052 = (new cljs.core.List(null,inst_72048,inst_72051,(2),null));
var inst_72053 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"fail","fail",1706214930),18,24,inst_72047,24,inst_72052,"Manual flush should flush all items"];
var inst_72054 = cljs.core.PersistentHashMap.fromArrays(inst_72046,inst_72053);
var inst_72055 = cljs.test.report.call(null,inst_72054);
var state_72118__$1 = state_72118;
var statearr_72183_72752 = state_72118__$1;
(statearr_72183_72752[(2)] = inst_72055);

(statearr_72183_72752[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72119 === (8))){
var _ = (function (){var statearr_72184 = state_72118;
(statearr_72184[(4)] = cljs.core.rest((state_72118[(4)])));

return statearr_72184;
})();
var state_72118__$1 = state_72118;
var ex72181 = (state_72118__$1[(2)]);
var statearr_72185_72754 = state_72118__$1;
(statearr_72185_72754[(5)] = ex72181);


var statearr_72186_72755 = state_72118__$1;
(statearr_72186_72755[(1)] = (7));

(statearr_72186_72755[(5)] = null);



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
var bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__ = null;
var bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____0 = (function (){
var statearr_72187 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_72187[(0)] = bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__);

(statearr_72187[(1)] = (1));

return statearr_72187;
});
var bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____1 = (function (state_72118){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_72118);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e72188){var ex__51263__auto__ = e72188;
var statearr_72189_72760 = state_72118;
(statearr_72189_72760[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_72118[(4)]))){
var statearr_72190_72761 = state_72118;
(statearr_72190_72761[(1)] = cljs.core.first((state_72118[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__72762 = state_72118;
state_72118 = G__72762;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__ = function(state_72118){
switch(arguments.length){
case 0:
return bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____1.call(this,state_72118);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____0;
bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____1;
return bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_72191 = f__51333__auto__();
(statearr_72191[(6)] = c__51332__auto__);

return statearr_72191;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
})();
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71936.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta71937","meta71937",1193997509,null)], null);
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71936.cljs$lang$type = true);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71936.cljs$lang$ctorStr = "bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test71936");

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71936.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test71936");
}));

/**
 * Positional factory function for bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test71936.
 */
bb_web_ds_tools.components.async_buffer_test.__GT_t_bb_web_ds_tools$components$async_buffer_test71936 = (function bb_web_ds_tools$components$async_buffer_test$__GT_t_bb_web_ds_tools$components$async_buffer_test71936(meta71937){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71936(meta71937));
});


bb_web_ds_tools.components.async_buffer_test.manual_flush_test = (function bb_web_ds_tools$components$async_buffer_test$manual_flush_test(){
return cljs.test.test_var(bb_web_ds_tools.components.async_buffer_test.manual_flush_test.cljs$lang$var);
});
bb_web_ds_tools.components.async_buffer_test.manual_flush_test.cljs$lang$test = (function (){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test71936(null));
});

(bb_web_ds_tools.components.async_buffer_test.manual_flush_test.cljs$lang$var = new cljs.core.Var(function(){return bb_web_ds_tools.components.async_buffer_test.manual_flush_test;},new cljs.core.Symbol("bb-web-ds-tools.components.async-buffer-test","manual-flush-test","bb-web-ds-tools.components.async-buffer-test/manual-flush-test",-2120011291,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"bb-web-ds-tools.components.async-buffer-test","bb-web-ds-tools.components.async-buffer-test",-1811661949,null),new cljs.core.Symbol(null,"manual-flush-test","manual-flush-test",-1990864282,null),"bb_web_ds_tools/components/async_buffer_test.cljs",27,1,6,6,cljs.core.List.EMPTY,null,(cljs.core.truth_(bb_web_ds_tools.components.async_buffer_test.manual_flush_test)?bb_web_ds_tools.components.async_buffer_test.manual_flush_test.cljs$lang$test:null)])));

/**
* @constructor
 * @implements {cljs.core.IFn}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.test.IAsyncTest}
 * @implements {cljs.core.IWithMeta}
*/
bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72192 = (function (meta72193){
this.meta72193 = meta72193;
this.cljs$lang$protocol_mask$partition0$ = 393217;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72192.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_72194,meta72193__$1){
var self__ = this;
var _72194__$1 = this;
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72192(meta72193__$1));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72192.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_72194){
var self__ = this;
var _72194__$1 = this;
return self__.meta72193;
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72192.prototype.cljs$test$IAsyncTest$ = cljs.core.PROTOCOL_SENTINEL);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72192.prototype.call = (function (unused__2830__auto__){
var self__ = this;
var self__ = this;
var G__72196 = (arguments.length - (1));
switch (G__72196) {
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72192.prototype.apply = (function (self__,args72195){
var self__ = this;
var self____$1 = this;
var args__2831__auto__ = cljs.core.aclone(args72195);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__2831__auto__.length > (20)))?(function (){var G__72197 = args__2831__auto__.slice((0),(20));
G__72197.push(args__2831__auto__.slice((20)));

return G__72197;
})():args__2831__auto__)));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72192.prototype.cljs$core$IFn$_invoke$arity$1 = (function (done){
var self__ = this;
var ___2462__auto__ = this;
return (async function (){
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_72430){
var state_val_72431 = (state_72430[(1)]);
if((state_val_72431 === (7))){
var inst_72214 = (state_72430[(2)]);
var inst_72215 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72216 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72217 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"error","error",-978969032),18,47,inst_72216,47,inst_72214,"Should not flush before timeout"];
var inst_72218 = cljs.core.PersistentHashMap.fromArrays(inst_72215,inst_72217);
var inst_72219 = cljs.test.report.call(null,inst_72218);
var state_72430__$1 = state_72430;
var statearr_72443_72769 = state_72430__$1;
(statearr_72443_72769[(2)] = inst_72219);

(statearr_72443_72769[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (20))){
var inst_72305 = (state_72430[(2)]);
var inst_72306 = cljs.core.async.timeout((50));
var state_72430__$1 = (function (){var statearr_72444 = state_72430;
(statearr_72444[(7)] = inst_72305);

return statearr_72444;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_72430__$1,(21),inst_72306);
} else {
if((state_val_72431 === (27))){
var _ = (function (){var statearr_72446 = state_72430;
(statearr_72446[(4)] = cljs.core.rest((state_72430[(4)])));

return statearr_72446;
})();
var state_72430__$1 = state_72430;
var ex72432 = (state_72430__$1[(2)]);
var statearr_72447_72770 = state_72430__$1;
(statearr_72447_72770[(5)] = ex72432);


var statearr_72448_72771 = state_72430__$1;
(statearr_72448_72771[(1)] = (26));

(statearr_72448_72771[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (1))){
var inst_72198 = (state_72430[(8)]);
var inst_72200 = (state_72430[(9)]);
var inst_72198__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();
var inst_72199 = cljs.core.PersistentVector.EMPTY;
var inst_72200__$1 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(inst_72199);
var inst_72201 = (function (){var input_ch = inst_72198__$1;
var results = inst_72200__$1;
return (function (items){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(results,cljs.core.conj,items);
});
})();
var inst_72202 = [new cljs.core.Keyword(null,"input-chan","input-chan",-1487255360),new cljs.core.Keyword(null,"flush-interval-ms","flush-interval-ms",825614360),new cljs.core.Keyword(null,"on-flush","on-flush",1802855488)];
var inst_72203 = [inst_72198__$1,(100),inst_72201];
var inst_72204 = cljs.core.PersistentHashMap.fromArrays(inst_72202,inst_72203);
var inst_72205 = bb_web_ds_tools.components.async_buffer.create(inst_72204);
var state_72430__$1 = (function (){var statearr_72453 = state_72430;
(statearr_72453[(8)] = inst_72198__$1);

(statearr_72453[(9)] = inst_72200__$1);

(statearr_72453[(10)] = inst_72205);

return statearr_72453;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_72430__$1,(2),inst_72198__$1,(1));
} else {
if((state_val_72431 === (24))){
var inst_72200 = (state_72430[(9)]);
var inst_72339 = (state_72430[(11)]);
var inst_72340 = (state_72430[(12)]);
var _ = (function (){var statearr_72456 = state_72430;
(statearr_72456[(4)] = cljs.core.cons((27),(state_72430[(4)])));

return statearr_72456;
})();
var inst_72330 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72331 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72332 = [(1),(2)];
var inst_72333 = (new cljs.core.PersistentVector(null,2,(5),inst_72331,inst_72332,null));
var inst_72334 = [inst_72333];
var inst_72335 = (new cljs.core.PersistentVector(null,1,(5),inst_72330,inst_72334,null));
var inst_72337 = cljs.core.deref(inst_72200);
var inst_72338 = (new cljs.core.List(null,inst_72337,null,(1),null));
var inst_72339__$1 = (new cljs.core.List(null,inst_72335,inst_72338,(2),null));
var inst_72340__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_72339__$1);
var state_72430__$1 = (function (){var statearr_72462 = state_72430;
(statearr_72462[(11)] = inst_72339__$1);

(statearr_72462[(12)] = inst_72340__$1);

return statearr_72462;
})();
if(cljs.core.truth_(inst_72340__$1)){
var statearr_72463_72774 = state_72430__$1;
(statearr_72463_72774[(1)] = (28));

} else {
var statearr_72464_72775 = state_72430__$1;
(statearr_72464_72775[(1)] = (29));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (4))){
var inst_72213 = (state_72430[(2)]);
var state_72430__$1 = (function (){var statearr_72465 = state_72430;
(statearr_72465[(13)] = inst_72213);

return statearr_72465;
})();
var statearr_72466_72776 = state_72430__$1;
(statearr_72466_72776[(2)] = null);

(statearr_72466_72776[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (15))){
var inst_72256 = (state_72430[(2)]);
var inst_72257 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72259 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72260 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"error","error",-978969032),18,50,inst_72259,50,inst_72256,"Should flush after timeout"];
var inst_72261 = cljs.core.PersistentHashMap.fromArrays(inst_72257,inst_72260);
var inst_72262 = cljs.test.report.call(null,inst_72261);
var state_72430__$1 = state_72430;
var statearr_72468_72777 = state_72430__$1;
(statearr_72468_72777[(2)] = inst_72262);

(statearr_72468_72777[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (21))){
var inst_72198 = (state_72430[(8)]);
var inst_72308 = (state_72430[(2)]);
var state_72430__$1 = (function (){var statearr_72469 = state_72430;
(statearr_72469[(14)] = inst_72308);

return statearr_72469;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_72430__$1,(22),inst_72198,(4));
} else {
if((state_val_72431 === (31))){
var inst_72369 = (state_72430[(2)]);
var state_72430__$1 = (function (){var statearr_72470 = state_72430;
(statearr_72470[(15)] = inst_72369);

return statearr_72470;
})();
var statearr_72471_72780 = state_72430__$1;
(statearr_72471_72780[(2)] = null);

(statearr_72471_72780[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (32))){
var inst_72200 = (state_72430[(9)]);
var inst_72397 = (state_72430[(16)]);
var inst_72398 = (state_72430[(17)]);
var _ = (function (){var statearr_72473 = state_72430;
(statearr_72473[(4)] = cljs.core.cons((35),(state_72430[(4)])));

return statearr_72473;
})();
var inst_72381 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72382 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72383 = [(1),(2)];
var inst_72384 = (new cljs.core.PersistentVector(null,2,(5),inst_72382,inst_72383,null));
var inst_72385 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72386 = [(3),(4)];
var inst_72387 = (new cljs.core.PersistentVector(null,2,(5),inst_72385,inst_72386,null));
var inst_72388 = [inst_72384,inst_72387];
var inst_72389 = (new cljs.core.PersistentVector(null,2,(5),inst_72381,inst_72388,null));
var inst_72390 = cljs.core.deref(inst_72200);
var inst_72396 = (new cljs.core.List(null,inst_72390,null,(1),null));
var inst_72397__$1 = (new cljs.core.List(null,inst_72389,inst_72396,(2),null));
var inst_72398__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_72397__$1);
var state_72430__$1 = (function (){var statearr_72474 = state_72430;
(statearr_72474[(16)] = inst_72397__$1);

(statearr_72474[(17)] = inst_72398__$1);

return statearr_72474;
})();
if(cljs.core.truth_(inst_72398__$1)){
var statearr_72475_72782 = state_72430__$1;
(statearr_72475_72782[(1)] = (36));

} else {
var statearr_72476_72783 = state_72430__$1;
(statearr_72476_72783[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (33))){
var inst_72426 = (state_72430[(2)]);
var inst_72427 = (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
var state_72430__$1 = (function (){var statearr_72478 = state_72430;
(statearr_72478[(18)] = inst_72426);

return statearr_72478;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_72430__$1,inst_72427);
} else {
if((state_val_72431 === (13))){
var inst_72200 = (state_72430[(9)]);
var inst_72276 = (state_72430[(19)]);
var inst_72277 = (state_72430[(20)]);
var _ = (function (){var statearr_72479 = state_72430;
(statearr_72479[(4)] = cljs.core.cons((16),(state_72430[(4)])));

return statearr_72479;
})();
var inst_72268 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72269 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72270 = [(1),(2)];
var inst_72271 = (new cljs.core.PersistentVector(null,2,(5),inst_72269,inst_72270,null));
var inst_72272 = [inst_72271];
var inst_72273 = (new cljs.core.PersistentVector(null,1,(5),inst_72268,inst_72272,null));
var inst_72274 = cljs.core.deref(inst_72200);
var inst_72275 = (new cljs.core.List(null,inst_72274,null,(1),null));
var inst_72276__$1 = (new cljs.core.List(null,inst_72273,inst_72275,(2),null));
var inst_72277__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_72276__$1);
var state_72430__$1 = (function (){var statearr_72480 = state_72430;
(statearr_72480[(19)] = inst_72276__$1);

(statearr_72480[(20)] = inst_72277__$1);

return statearr_72480;
})();
if(cljs.core.truth_(inst_72277__$1)){
var statearr_72481_72785 = state_72430__$1;
(statearr_72481_72785[(1)] = (17));

} else {
var statearr_72482_72786 = state_72430__$1;
(statearr_72482_72786[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (22))){
var inst_72310 = (state_72430[(2)]);
var inst_72311 = cljs.core.async.timeout((20));
var state_72430__$1 = (function (){var statearr_72483 = state_72430;
(statearr_72483[(21)] = inst_72310);

return statearr_72483;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_72430__$1,(23),inst_72311);
} else {
if((state_val_72431 === (36))){
var inst_72397 = (state_72430[(16)]);
var inst_72402 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72404 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3),(4)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72405 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72406 = cljs.core.cons(inst_72405,inst_72397);
var inst_72407 = ["bb_web_ds_tools/components/async_buffer_test.cljs",44,new cljs.core.Keyword(null,"pass","pass",1574159993),18,60,inst_72404,60,inst_72406,"Should flush 3,4 after timeout from first message"];
var inst_72408 = cljs.core.PersistentHashMap.fromArrays(inst_72402,inst_72407);
var inst_72409 = cljs.test.report.call(null,inst_72408);
var state_72430__$1 = state_72430;
var statearr_72484_72788 = state_72430__$1;
(statearr_72484_72788[(2)] = inst_72409);

(statearr_72484_72788[(1)] = (38));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (29))){
var inst_72339 = (state_72430[(11)]);
var inst_72351 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72352 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72353 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_72355 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72356 = cljs.core.cons(inst_72355,inst_72339);
var inst_72357 = (new cljs.core.List(null,inst_72356,null,(1),null));
var inst_72358 = (new cljs.core.List(null,inst_72353,inst_72357,(2),null));
var inst_72359 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"fail","fail",1706214930),18,57,inst_72352,57,inst_72358,"Should not flush 3,4 yet"];
var inst_72360 = cljs.core.PersistentHashMap.fromArrays(inst_72351,inst_72359);
var inst_72361 = cljs.test.report.call(null,inst_72360);
var state_72430__$1 = state_72430;
var statearr_72485_72789 = state_72430__$1;
(statearr_72485_72789[(2)] = inst_72361);

(statearr_72485_72789[(1)] = (30));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (6))){
var inst_72252 = (state_72430[(2)]);
var inst_72253 = cljs.core.async.timeout((100));
var state_72430__$1 = (function (){var statearr_72487 = state_72430;
(statearr_72487[(22)] = inst_72252);

return statearr_72487;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_72430__$1,(12),inst_72253);
} else {
if((state_val_72431 === (28))){
var inst_72339 = (state_72430[(11)]);
var inst_72343 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72344 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72345 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72346 = cljs.core.cons(inst_72345,inst_72339);
var inst_72347 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"pass","pass",1574159993),18,57,inst_72344,57,inst_72346,"Should not flush 3,4 yet"];
var inst_72348 = cljs.core.PersistentHashMap.fromArrays(inst_72343,inst_72347);
var inst_72349 = cljs.test.report.call(null,inst_72348);
var state_72430__$1 = state_72430;
var statearr_72488_72790 = state_72430__$1;
(statearr_72488_72790[(2)] = inst_72349);

(statearr_72488_72790[(1)] = (30));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (25))){
var inst_72366 = (state_72430[(2)]);
var inst_72367 = cljs.core.async.timeout((80));
var state_72430__$1 = (function (){var statearr_72489 = state_72430;
(statearr_72489[(23)] = inst_72366);

return statearr_72489;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_72430__$1,(31),inst_72367);
} else {
if((state_val_72431 === (34))){
var inst_72370 = (state_72430[(2)]);
var inst_72371 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72372 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3),(4)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72373 = ["bb_web_ds_tools/components/async_buffer_test.cljs",44,new cljs.core.Keyword(null,"error","error",-978969032),18,60,inst_72372,60,inst_72370,"Should flush 3,4 after timeout from first message"];
var inst_72374 = cljs.core.PersistentHashMap.fromArrays(inst_72371,inst_72373);
var inst_72375 = cljs.test.report.call(null,inst_72374);
var state_72430__$1 = state_72430;
var statearr_72490_72792 = state_72430__$1;
(statearr_72490_72792[(2)] = inst_72375);

(statearr_72490_72792[(1)] = (33));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (17))){
var inst_72276 = (state_72430[(19)]);
var inst_72279 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72281 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72282 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72283 = cljs.core.cons(inst_72282,inst_72276);
var inst_72284 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"pass","pass",1574159993),18,50,inst_72281,50,inst_72283,"Should flush after timeout"];
var inst_72285 = cljs.core.PersistentHashMap.fromArrays(inst_72279,inst_72284);
var inst_72286 = cljs.test.report.call(null,inst_72285);
var state_72430__$1 = state_72430;
var statearr_72491_72793 = state_72430__$1;
(statearr_72491_72793[(2)] = inst_72286);

(statearr_72491_72793[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (3))){
var inst_72210 = (state_72430[(2)]);
var inst_72211 = cljs.core.async.timeout((50));
var state_72430__$1 = (function (){var statearr_72492 = state_72430;
(statearr_72492[(24)] = inst_72210);

return statearr_72492;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_72430__$1,(4),inst_72211);
} else {
if((state_val_72431 === (12))){
var inst_72255 = (state_72430[(2)]);
var state_72430__$1 = (function (){var statearr_72493 = state_72430;
(statearr_72493[(25)] = inst_72255);

return statearr_72493;
})();
var statearr_72494_72795 = state_72430__$1;
(statearr_72494_72795[(2)] = null);

(statearr_72494_72795[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (2))){
var inst_72198 = (state_72430[(8)]);
var inst_72207 = (state_72430[(2)]);
var state_72430__$1 = (function (){var statearr_72496 = state_72430;
(statearr_72496[(26)] = inst_72207);

return statearr_72496;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_72430__$1,(3),inst_72198,(2));
} else {
if((state_val_72431 === (23))){
var inst_72313 = (state_72430[(2)]);
var state_72430__$1 = (function (){var statearr_72497 = state_72430;
(statearr_72497[(27)] = inst_72313);

return statearr_72497;
})();
var statearr_72498_72796 = state_72430__$1;
(statearr_72498_72796[(2)] = null);

(statearr_72498_72796[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (35))){
var _ = (function (){var statearr_72500 = state_72430;
(statearr_72500[(4)] = cljs.core.rest((state_72430[(4)])));

return statearr_72500;
})();
var state_72430__$1 = state_72430;
var ex72495 = (state_72430__$1[(2)]);
var statearr_72501_72798 = state_72430__$1;
(statearr_72501_72798[(5)] = ex72495);


var statearr_72503_72799 = state_72430__$1;
(statearr_72503_72799[(1)] = (34));

(statearr_72503_72799[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (19))){
var inst_72277 = (state_72430[(20)]);
var inst_72299 = (state_72430[(2)]);
var _ = (function (){var statearr_72505 = state_72430;
(statearr_72505[(4)] = cljs.core.rest((state_72430[(4)])));

return statearr_72505;
})();
var state_72430__$1 = (function (){var statearr_72506 = state_72430;
(statearr_72506[(28)] = inst_72299);

return statearr_72506;
})();
var statearr_72507_72800 = state_72430__$1;
(statearr_72507_72800[(2)] = inst_72277);

(statearr_72507_72800[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (11))){
var inst_72227 = (state_72430[(29)]);
var inst_72249 = (state_72430[(2)]);
var _ = (function (){var statearr_72508 = state_72430;
(statearr_72508[(4)] = cljs.core.rest((state_72430[(4)])));

return statearr_72508;
})();
var state_72430__$1 = (function (){var statearr_72509 = state_72430;
(statearr_72509[(30)] = inst_72249);

return statearr_72509;
})();
var statearr_72510_72801 = state_72430__$1;
(statearr_72510_72801[(2)] = inst_72227);

(statearr_72510_72801[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (9))){
var inst_72226 = (state_72430[(31)]);
var inst_72229 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72230 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72232 = new cljs.core.Symbol(null,"empty?","empty?",76408555,null);
var inst_72233 = cljs.core.cons(inst_72232,inst_72226);
var inst_72234 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"pass","pass",1574159993),18,47,inst_72230,47,inst_72233,"Should not flush before timeout"];
var inst_72235 = cljs.core.PersistentHashMap.fromArrays(inst_72229,inst_72234);
var inst_72236 = cljs.test.report.call(null,inst_72235);
var state_72430__$1 = state_72430;
var statearr_72511_72803 = state_72430__$1;
(statearr_72511_72803[(2)] = inst_72236);

(statearr_72511_72803[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (5))){
var inst_72200 = (state_72430[(9)]);
var inst_72226 = (state_72430[(31)]);
var inst_72227 = (state_72430[(29)]);
var _ = (function (){var statearr_72512 = state_72430;
(statearr_72512[(4)] = cljs.core.cons((8),(state_72430[(4)])));

return statearr_72512;
})();
var inst_72225 = cljs.core.deref(inst_72200);
var inst_72226__$1 = (new cljs.core.List(null,inst_72225,null,(1),null));
var inst_72227__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.empty_QMARK_,inst_72226__$1);
var state_72430__$1 = (function (){var statearr_72514 = state_72430;
(statearr_72514[(31)] = inst_72226__$1);

(statearr_72514[(29)] = inst_72227__$1);

return statearr_72514;
})();
if(cljs.core.truth_(inst_72227__$1)){
var statearr_72515_72804 = state_72430__$1;
(statearr_72515_72804[(1)] = (9));

} else {
var statearr_72516_72805 = state_72430__$1;
(statearr_72516_72805[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (14))){
var inst_72198 = (state_72430[(8)]);
var inst_72302 = (state_72430[(2)]);
var state_72430__$1 = (function (){var statearr_72518 = state_72430;
(statearr_72518[(32)] = inst_72302);

return statearr_72518;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_72430__$1,(20),inst_72198,(3));
} else {
if((state_val_72431 === (26))){
var inst_72314 = (state_72430[(2)]);
var inst_72316 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72321 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72322 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"error","error",-978969032),18,57,inst_72321,57,inst_72314,"Should not flush 3,4 yet"];
var inst_72323 = cljs.core.PersistentHashMap.fromArrays(inst_72316,inst_72322);
var inst_72324 = cljs.test.report.call(null,inst_72323);
var state_72430__$1 = state_72430;
var statearr_72520_72806 = state_72430__$1;
(statearr_72520_72806[(2)] = inst_72324);

(statearr_72520_72806[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (16))){
var _ = (function (){var statearr_72521 = state_72430;
(statearr_72521[(4)] = cljs.core.rest((state_72430[(4)])));

return statearr_72521;
})();
var state_72430__$1 = state_72430;
var ex72517 = (state_72430__$1[(2)]);
var statearr_72522_72807 = state_72430__$1;
(statearr_72522_72807[(5)] = ex72517);


var statearr_72523_72808 = state_72430__$1;
(statearr_72523_72808[(1)] = (15));

(statearr_72523_72808[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (38))){
var inst_72398 = (state_72430[(17)]);
var inst_72423 = (state_72430[(2)]);
var _ = (function (){var statearr_72524 = state_72430;
(statearr_72524[(4)] = cljs.core.rest((state_72430[(4)])));

return statearr_72524;
})();
var state_72430__$1 = (function (){var statearr_72525 = state_72430;
(statearr_72525[(33)] = inst_72423);

return statearr_72525;
})();
var statearr_72526_72809 = state_72430__$1;
(statearr_72526_72809[(2)] = inst_72398);

(statearr_72526_72809[(1)] = (33));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (30))){
var inst_72340 = (state_72430[(12)]);
var inst_72363 = (state_72430[(2)]);
var _ = (function (){var statearr_72527 = state_72430;
(statearr_72527[(4)] = cljs.core.rest((state_72430[(4)])));

return statearr_72527;
})();
var state_72430__$1 = (function (){var statearr_72528 = state_72430;
(statearr_72528[(34)] = inst_72363);

return statearr_72528;
})();
var statearr_72529_72810 = state_72430__$1;
(statearr_72529_72810[(2)] = inst_72340);

(statearr_72529_72810[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (10))){
var inst_72226 = (state_72430[(31)]);
var inst_72238 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72239 = cljs.core.list(new cljs.core.Symbol(null,"empty?","empty?",76408555,null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72240 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_72241 = new cljs.core.Symbol(null,"empty?","empty?",76408555,null);
var inst_72242 = cljs.core.cons(inst_72241,inst_72226);
var inst_72243 = (new cljs.core.List(null,inst_72242,null,(1),null));
var inst_72244 = (new cljs.core.List(null,inst_72240,inst_72243,(2),null));
var inst_72245 = ["bb_web_ds_tools/components/async_buffer_test.cljs",35,new cljs.core.Keyword(null,"fail","fail",1706214930),18,47,inst_72239,47,inst_72244,"Should not flush before timeout"];
var inst_72246 = cljs.core.PersistentHashMap.fromArrays(inst_72238,inst_72245);
var inst_72247 = cljs.test.report.call(null,inst_72246);
var state_72430__$1 = state_72430;
var statearr_72538_72821 = state_72430__$1;
(statearr_72538_72821[(2)] = inst_72247);

(statearr_72538_72821[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (18))){
var inst_72276 = (state_72430[(19)]);
var inst_72288 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72289 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72290 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_72291 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72292 = cljs.core.cons(inst_72291,inst_72276);
var inst_72293 = (new cljs.core.List(null,inst_72292,null,(1),null));
var inst_72294 = (new cljs.core.List(null,inst_72290,inst_72293,(2),null));
var inst_72295 = ["bb_web_ds_tools/components/async_buffer_test.cljs",38,new cljs.core.Keyword(null,"fail","fail",1706214930),18,50,inst_72289,50,inst_72294,"Should flush after timeout"];
var inst_72296 = cljs.core.PersistentHashMap.fromArrays(inst_72288,inst_72295);
var inst_72297 = cljs.test.report.call(null,inst_72296);
var state_72430__$1 = state_72430;
var statearr_72541_72822 = state_72430__$1;
(statearr_72541_72822[(2)] = inst_72297);

(statearr_72541_72822[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (37))){
var inst_72397 = (state_72430[(16)]);
var inst_72411 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72412 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(2)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(3),(4)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72414 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_72415 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72416 = cljs.core.cons(inst_72415,inst_72397);
var inst_72417 = (new cljs.core.List(null,inst_72416,null,(1),null));
var inst_72418 = (new cljs.core.List(null,inst_72414,inst_72417,(2),null));
var inst_72419 = ["bb_web_ds_tools/components/async_buffer_test.cljs",44,new cljs.core.Keyword(null,"fail","fail",1706214930),18,60,inst_72412,60,inst_72418,"Should flush 3,4 after timeout from first message"];
var inst_72420 = cljs.core.PersistentHashMap.fromArrays(inst_72411,inst_72419);
var inst_72421 = cljs.test.report.call(null,inst_72420);
var state_72430__$1 = state_72430;
var statearr_72546_72823 = state_72430__$1;
(statearr_72546_72823[(2)] = inst_72421);

(statearr_72546_72823[(1)] = (38));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72431 === (8))){
var _ = (function (){var statearr_72547 = state_72430;
(statearr_72547[(4)] = cljs.core.rest((state_72430[(4)])));

return statearr_72547;
})();
var state_72430__$1 = state_72430;
var ex72539 = (state_72430__$1[(2)]);
var statearr_72553_72824 = state_72430__$1;
(statearr_72553_72824[(5)] = ex72539);


var statearr_72555_72825 = state_72430__$1;
(statearr_72555_72825[(1)] = (7));

(statearr_72555_72825[(5)] = null);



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
var bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__ = null;
var bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____0 = (function (){
var statearr_72556 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_72556[(0)] = bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__);

(statearr_72556[(1)] = (1));

return statearr_72556;
});
var bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____1 = (function (state_72430){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_72430);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e72557){var ex__51263__auto__ = e72557;
var statearr_72558_72826 = state_72430;
(statearr_72558_72826[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_72430[(4)]))){
var statearr_72559_72827 = state_72430;
(statearr_72559_72827[(1)] = cljs.core.first((state_72430[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__72828 = state_72430;
state_72430 = G__72828;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__ = function(state_72430){
switch(arguments.length){
case 0:
return bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____1.call(this,state_72430);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____0;
bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____1;
return bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_72560 = f__51333__auto__();
(statearr_72560[(6)] = c__51332__auto__);

return statearr_72560;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
})();
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72192.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta72193","meta72193",-340809874,null)], null);
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72192.cljs$lang$type = true);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72192.cljs$lang$ctorStr = "bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test72192");

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72192.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test72192");
}));

/**
 * Positional factory function for bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test72192.
 */
bb_web_ds_tools.components.async_buffer_test.__GT_t_bb_web_ds_tools$components$async_buffer_test72192 = (function bb_web_ds_tools$components$async_buffer_test$__GT_t_bb_web_ds_tools$components$async_buffer_test72192(meta72193){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72192(meta72193));
});


bb_web_ds_tools.components.async_buffer_test.timer_flush_test = (function bb_web_ds_tools$components$async_buffer_test$timer_flush_test(){
return cljs.test.test_var(bb_web_ds_tools.components.async_buffer_test.timer_flush_test.cljs$lang$var);
});
bb_web_ds_tools.components.async_buffer_test.timer_flush_test.cljs$lang$test = (function (){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72192(null));
});

(bb_web_ds_tools.components.async_buffer_test.timer_flush_test.cljs$lang$var = new cljs.core.Var(function(){return bb_web_ds_tools.components.async_buffer_test.timer_flush_test;},new cljs.core.Symbol("bb-web-ds-tools.components.async-buffer-test","timer-flush-test","bb-web-ds-tools.components.async-buffer-test/timer-flush-test",-1806599894,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"bb-web-ds-tools.components.async-buffer-test","bb-web-ds-tools.components.async-buffer-test",-1811661949,null),new cljs.core.Symbol(null,"timer-flush-test","timer-flush-test",-1662887255,null),"bb_web_ds_tools/components/async_buffer_test.cljs",26,1,33,33,cljs.core.List.EMPTY,null,(cljs.core.truth_(bb_web_ds_tools.components.async_buffer_test.timer_flush_test)?bb_web_ds_tools.components.async_buffer_test.timer_flush_test.cljs$lang$test:null)])));

/**
* @constructor
 * @implements {cljs.core.IFn}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.test.IAsyncTest}
 * @implements {cljs.core.IWithMeta}
*/
bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72569 = (function (meta72570){
this.meta72570 = meta72570;
this.cljs$lang$protocol_mask$partition0$ = 393217;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72569.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_72571,meta72570__$1){
var self__ = this;
var _72571__$1 = this;
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72569(meta72570__$1));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72569.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_72571){
var self__ = this;
var _72571__$1 = this;
return self__.meta72570;
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72569.prototype.cljs$test$IAsyncTest$ = cljs.core.PROTOCOL_SENTINEL);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72569.prototype.call = (function (unused__2830__auto__){
var self__ = this;
var self__ = this;
var G__72583 = (arguments.length - (1));
switch (G__72583) {
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72569.prototype.apply = (function (self__,args72572){
var self__ = this;
var self____$1 = this;
var args__2831__auto__ = cljs.core.aclone(args72572);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__2831__auto__.length > (20)))?(function (){var G__72584 = args__2831__auto__.slice((0),(20));
G__72584.push(args__2831__auto__.slice((20)));

return G__72584;
})():args__2831__auto__)));
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72569.prototype.cljs$core$IFn$_invoke$arity$1 = (function (done){
var self__ = this;
var ___2462__auto__ = this;
return (async function (){
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_72653){
var state_val_72654 = (state_72653[(1)]);
if((state_val_72654 === (7))){
var inst_72603 = (state_72653[(2)]);
var inst_72604 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72605 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.Keyword(null,"b","b",1482224470)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72606 = ["bb_web_ds_tools/components/async_buffer_test.cljs",40,new cljs.core.Keyword(null,"error","error",-978969032),18,78,inst_72605,78,inst_72603,"Closing input should flush remaining"];
var inst_72607 = cljs.core.PersistentHashMap.fromArrays(inst_72604,inst_72606);
var inst_72608 = cljs.test.report.call(null,inst_72607);
var state_72653__$1 = state_72653;
var statearr_72656_72832 = state_72653__$1;
(statearr_72656_72832[(2)] = inst_72608);

(statearr_72656_72832[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72654 === (1))){
var inst_72586 = (state_72653[(7)]);
var inst_72588 = (state_72653[(8)]);
var inst_72586__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();
var inst_72587 = cljs.core.PersistentVector.EMPTY;
var inst_72588__$1 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(inst_72587);
var inst_72589 = (function (){var input_ch = inst_72586__$1;
var results = inst_72588__$1;
return (function (items){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(results,cljs.core.conj,items);
});
})();
var inst_72591 = [new cljs.core.Keyword(null,"input-chan","input-chan",-1487255360),new cljs.core.Keyword(null,"on-flush","on-flush",1802855488)];
var inst_72592 = [inst_72586__$1,inst_72589];
var inst_72593 = cljs.core.PersistentHashMap.fromArrays(inst_72591,inst_72592);
var inst_72594 = bb_web_ds_tools.components.async_buffer.create(inst_72593);
var state_72653__$1 = (function (){var statearr_72658 = state_72653;
(statearr_72658[(7)] = inst_72586__$1);

(statearr_72658[(8)] = inst_72588__$1);

(statearr_72658[(9)] = inst_72594);

return statearr_72658;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_72653__$1,(2),inst_72586__$1,new cljs.core.Keyword(null,"a","a",-2123407586));
} else {
if((state_val_72654 === (4))){
var inst_72602 = (state_72653[(2)]);
var state_72653__$1 = (function (){var statearr_72660 = state_72653;
(statearr_72660[(10)] = inst_72602);

return statearr_72660;
})();
var statearr_72661_72834 = state_72653__$1;
(statearr_72661_72834[(2)] = null);

(statearr_72661_72834[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72654 === (6))){
var inst_72650 = (state_72653[(2)]);
var inst_72651 = (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
var state_72653__$1 = (function (){var statearr_72662 = state_72653;
(statearr_72662[(11)] = inst_72650);

return statearr_72662;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_72653__$1,inst_72651);
} else {
if((state_val_72654 === (3))){
var inst_72586 = (state_72653[(7)]);
var inst_72598 = (state_72653[(2)]);
var inst_72599 = cljs.core.async.close_BANG_(inst_72586);
var inst_72600 = cljs.core.async.timeout((20));
var state_72653__$1 = (function (){var statearr_72663 = state_72653;
(statearr_72663[(12)] = inst_72598);

(statearr_72663[(13)] = inst_72599);

return statearr_72663;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_72653__$1,(4),inst_72600);
} else {
if((state_val_72654 === (2))){
var inst_72586 = (state_72653[(7)]);
var inst_72596 = (state_72653[(2)]);
var state_72653__$1 = (function (){var statearr_72666 = state_72653;
(statearr_72666[(14)] = inst_72596);

return statearr_72666;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_72653__$1,(3),inst_72586,new cljs.core.Keyword(null,"b","b",1482224470));
} else {
if((state_val_72654 === (11))){
var inst_72624 = (state_72653[(15)]);
var inst_72647 = (state_72653[(2)]);
var _ = (function (){var statearr_72669 = state_72653;
(statearr_72669[(4)] = cljs.core.rest((state_72653[(4)])));

return statearr_72669;
})();
var state_72653__$1 = (function (){var statearr_72671 = state_72653;
(statearr_72671[(16)] = inst_72647);

return statearr_72671;
})();
var statearr_72673_72836 = state_72653__$1;
(statearr_72673_72836[(2)] = inst_72624);

(statearr_72673_72836[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72654 === (9))){
var inst_72623 = (state_72653[(17)]);
var inst_72626 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72628 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.Keyword(null,"b","b",1482224470)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72629 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72630 = cljs.core.cons(inst_72629,inst_72623);
var inst_72631 = ["bb_web_ds_tools/components/async_buffer_test.cljs",40,new cljs.core.Keyword(null,"pass","pass",1574159993),18,78,inst_72628,78,inst_72630,"Closing input should flush remaining"];
var inst_72632 = cljs.core.PersistentHashMap.fromArrays(inst_72626,inst_72631);
var inst_72633 = cljs.test.report.call(null,inst_72632);
var state_72653__$1 = state_72653;
var statearr_72676_72837 = state_72653__$1;
(statearr_72676_72837[(2)] = inst_72633);

(statearr_72676_72837[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72654 === (5))){
var inst_72588 = (state_72653[(8)]);
var inst_72623 = (state_72653[(17)]);
var inst_72624 = (state_72653[(15)]);
var _ = (function (){var statearr_72678 = state_72653;
(statearr_72678[(4)] = cljs.core.cons((8),(state_72653[(4)])));

return statearr_72678;
})();
var inst_72615 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72616 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_72617 = [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.Keyword(null,"b","b",1482224470)];
var inst_72618 = (new cljs.core.PersistentVector(null,2,(5),inst_72616,inst_72617,null));
var inst_72619 = [inst_72618];
var inst_72620 = (new cljs.core.PersistentVector(null,1,(5),inst_72615,inst_72619,null));
var inst_72621 = cljs.core.deref(inst_72588);
var inst_72622 = (new cljs.core.List(null,inst_72621,null,(1),null));
var inst_72623__$1 = (new cljs.core.List(null,inst_72620,inst_72622,(2),null));
var inst_72624__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_72623__$1);
var state_72653__$1 = (function (){var statearr_72681 = state_72653;
(statearr_72681[(17)] = inst_72623__$1);

(statearr_72681[(15)] = inst_72624__$1);

return statearr_72681;
})();
if(cljs.core.truth_(inst_72624__$1)){
var statearr_72682_72840 = state_72653__$1;
(statearr_72682_72840[(1)] = (9));

} else {
var statearr_72684_72841 = state_72653__$1;
(statearr_72684_72841[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72654 === (10))){
var inst_72623 = (state_72653[(17)]);
var inst_72635 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_72636 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.Keyword(null,"b","b",1482224470)], null)], null),cljs.core.list(new cljs.core.Symbol("clojure.core","deref","clojure.core/deref",188719157,null),new cljs.core.Symbol(null,"results","results",506361414,null)));
var inst_72637 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_72638 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_72639 = cljs.core.cons(inst_72638,inst_72623);
var inst_72640 = (new cljs.core.List(null,inst_72639,null,(1),null));
var inst_72641 = (new cljs.core.List(null,inst_72637,inst_72640,(2),null));
var inst_72642 = ["bb_web_ds_tools/components/async_buffer_test.cljs",40,new cljs.core.Keyword(null,"fail","fail",1706214930),18,78,inst_72636,78,inst_72641,"Closing input should flush remaining"];
var inst_72643 = cljs.core.PersistentHashMap.fromArrays(inst_72635,inst_72642);
var inst_72644 = cljs.test.report.call(null,inst_72643);
var state_72653__$1 = state_72653;
var statearr_72687_72842 = state_72653__$1;
(statearr_72687_72842[(2)] = inst_72644);

(statearr_72687_72842[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_72654 === (8))){
var _ = (function (){var statearr_72688 = state_72653;
(statearr_72688[(4)] = cljs.core.rest((state_72653[(4)])));

return statearr_72688;
})();
var state_72653__$1 = state_72653;
var ex72677 = (state_72653__$1[(2)]);
var statearr_72692_72843 = state_72653__$1;
(statearr_72692_72843[(5)] = ex72677);


var statearr_72693_72844 = state_72653__$1;
(statearr_72693_72844[(1)] = (7));

(statearr_72693_72844[(5)] = null);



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
var bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__ = null;
var bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____0 = (function (){
var statearr_72694 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_72694[(0)] = bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__);

(statearr_72694[(1)] = (1));

return statearr_72694;
});
var bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____1 = (function (state_72653){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_72653);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e72695){var ex__51263__auto__ = e72695;
var statearr_72696_72848 = state_72653;
(statearr_72696_72848[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_72653[(4)]))){
var statearr_72698_72849 = state_72653;
(statearr_72698_72849[(1)] = cljs.core.first((state_72653[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__72850 = state_72653;
state_72653 = G__72850;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__ = function(state_72653){
switch(arguments.length){
case 0:
return bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____1.call(this,state_72653);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____0;
bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto____1;
return bb_web_ds_tools$components$async_buffer_test$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_72699 = f__51333__auto__();
(statearr_72699[(6)] = c__51332__auto__);

return statearr_72699;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
})();
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72569.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta72570","meta72570",-530376170,null)], null);
}));

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72569.cljs$lang$type = true);

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72569.cljs$lang$ctorStr = "bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test72569");

(bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72569.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test72569");
}));

/**
 * Positional factory function for bb-web-ds-tools.components.async-buffer-test/t_bb_web_ds_tools$components$async_buffer_test72569.
 */
bb_web_ds_tools.components.async_buffer_test.__GT_t_bb_web_ds_tools$components$async_buffer_test72569 = (function bb_web_ds_tools$components$async_buffer_test$__GT_t_bb_web_ds_tools$components$async_buffer_test72569(meta72570){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72569(meta72570));
});


bb_web_ds_tools.components.async_buffer_test.close_input_test = (function bb_web_ds_tools$components$async_buffer_test$close_input_test(){
return cljs.test.test_var(bb_web_ds_tools.components.async_buffer_test.close_input_test.cljs$lang$var);
});
bb_web_ds_tools.components.async_buffer_test.close_input_test.cljs$lang$test = (function (){
return (new bb_web_ds_tools.components.async_buffer_test.t_bb_web_ds_tools$components$async_buffer_test72569(null));
});

(bb_web_ds_tools.components.async_buffer_test.close_input_test.cljs$lang$var = new cljs.core.Var(function(){return bb_web_ds_tools.components.async_buffer_test.close_input_test;},new cljs.core.Symbol("bb-web-ds-tools.components.async-buffer-test","close-input-test","bb-web-ds-tools.components.async-buffer-test/close-input-test",388546531,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"bb-web-ds-tools.components.async-buffer-test","bb-web-ds-tools.components.async-buffer-test",-1811661949,null),new cljs.core.Symbol(null,"close-input-test","close-input-test",517558380,null),"bb_web_ds_tools/components/async_buffer_test.cljs",26,1,64,64,cljs.core.List.EMPTY,null,(cljs.core.truth_(bb_web_ds_tools.components.async_buffer_test.close_input_test)?bb_web_ds_tools.components.async_buffer_test.close_input_test.cljs$lang$test:null)])));

//# sourceMappingURL=bb_web_ds_tools.components.async_buffer_test.js.map
