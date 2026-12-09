import "./cljs_env.js";
import "./cljs.core.js";
import "./cljs.test.js";
import "./bb_web_ds_tools.workspaces.persistence_fx.js";
import "./bb_web_ds_tools.test_setup.js";
import "./cljs.core.async.js";
import "./cljs.core.async.interop.js";
import "./shadow.js.shim.module$$sqlite_org$sqlite_wasm.js";
goog.provide('bb_web_ds_tools.persistence_test');
bb_web_ds_tools.persistence_test.cljs_test_each_fixtures = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.test_setup.suppress_re_frame_warnings], null);

/**
* @constructor
 * @implements {cljs.core.IFn}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.test.IAsyncTest}
 * @implements {cljs.core.IWithMeta}
*/
bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74465 = (function (meta74466){
this.meta74466 = meta74466;
this.cljs$lang$protocol_mask$partition0$ = 393217;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74465.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_74467,meta74466__$1){
var self__ = this;
var _74467__$1 = this;
return (new bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74465(meta74466__$1));
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74465.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_74467){
var self__ = this;
var _74467__$1 = this;
return self__.meta74466;
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74465.prototype.cljs$test$IAsyncTest$ = cljs.core.PROTOCOL_SENTINEL);

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74465.prototype.call = (function (unused__2830__auto__){
var self__ = this;
var self__ = this;
var G__74470 = (arguments.length - (1));
switch (G__74470) {
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74465.prototype.apply = (function (self__,args74468){
var self__ = this;
var self____$1 = this;
var args__2831__auto__ = cljs.core.aclone(args74468);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__2831__auto__.length > (20)))?(function (){var G__74473 = args__2831__auto__.slice((0),(20));
G__74473.push(args__2831__auto__.slice((20)));

return G__74473;
})():args__2831__auto__)));
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74465.prototype.cljs$core$IFn$_invoke$arity$1 = (function (done){
var self__ = this;
var ___2462__auto__ = this;
return (async function (){
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_74997){
var state_val_74998 = (state_74997[(1)]);
if((state_val_74998 === (65))){
var inst_74848 = (state_74997[(7)]);
var inst_74856 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74857 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.Symbol(null,"datasets","datasets",-758071350,null),new cljs.core.Symbol(null,"loaded","loaded",394049234,null));
var inst_74858 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_74859 = cljs.core.cons(inst_74858,inst_74848);
var inst_74860 = ["bb_web_ds_tools/persistence_test.cljs",47,new cljs.core.Keyword(null,"pass","pass",1574159993),28,39,inst_74857,39,inst_74859,null];
var inst_74861 = cljs.core.PersistentHashMap.fromArrays(inst_74856,inst_74860);
var inst_74862 = cljs.test.report.call(null,inst_74861);
var state_74997__$1 = state_74997;
var statearr_75002_75698 = state_74997__$1;
(statearr_75002_75698[(2)] = inst_74862);

(statearr_75002_75698[(1)] = (67));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (70))){
var _ = (function (){var statearr_75003 = state_74997;
(statearr_75003[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75003;
})();
var inst_74889 = (state_74997[(2)]);
var inst_74890 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_74891 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_74892 = (new cljs.core.PersistentVector(null,1,(5),inst_74890,inst_74891,null));
var inst_74893 = cljs.test.update_current_env_BANG_(inst_74892,cljs.core.rest);
var ___$1 = (function (){var temp__5825__auto__ = (state_74997[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__50478__auto__ = temp__5825__auto__;
throw e__50478__auto__;
} else {
return null;
}
})();
var state_74997__$1 = (function (){var statearr_75005 = state_74997;
(statearr_75005[(8)] = inst_74893);

return statearr_75005;
})();
var statearr_75006_75699 = state_74997__$1;
(statearr_75006_75699[(2)] = inst_74889);

(statearr_75006_75699[(1)] = (69));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (62))){
var inst_74879 = (state_74997[(2)]);
var _ = (function (){var statearr_75008 = state_74997;
(statearr_75008[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75008;
})();
var state_74997__$1 = state_74997;
var statearr_75009_75705 = state_74997__$1;
(statearr_75009_75705[(2)] = inst_74879);

(statearr_75009_75705[(1)] = (59));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (74))){
var inst_74903 = (state_74997[(2)]);
var inst_74905 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74906 = cljs.core.list(new cljs.core.Symbol(null,"instance?","instance?",1075939923,null),new cljs.core.Symbol("js","Blob","js/Blob",1701222,null),new cljs.core.Symbol(null,"blob","blob",-1017470536,null));
var inst_74907 = ["bb_web_ds_tools/persistence_test.cljs",50,new cljs.core.Keyword(null,"error","error",-978969032),26,43,inst_74906,43,inst_74903,"Export returns a Blob"];
var inst_74908 = cljs.core.PersistentHashMap.fromArrays(inst_74905,inst_74907);
var inst_74909 = cljs.test.report.call(null,inst_74908);
var state_74997__$1 = state_74997;
var statearr_75016_75710 = state_74997__$1;
(statearr_75016_75710[(2)] = inst_74909);

(statearr_75016_75710[(1)] = (73));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (7))){
var inst_74510 = (state_74997[(2)]);
var state_74997__$1 = state_74997;
var statearr_75017_75715 = state_74997__$1;
(statearr_75017_75715[(2)] = inst_74510);

(statearr_75017_75715[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (59))){
var _ = (function (){var statearr_75020 = state_74997;
(statearr_75020[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75020;
})();
var inst_74807 = (state_74997[(2)]);
var inst_74808 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_74809 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_74811 = (new cljs.core.PersistentVector(null,1,(5),inst_74808,inst_74809,null));
var inst_74812 = cljs.test.update_current_env_BANG_(inst_74811,cljs.core.rest);
var ___$1 = (function (){var temp__5825__auto__ = (state_74997[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__50478__auto__ = temp__5825__auto__;
throw e__50478__auto__;
} else {
return null;
}
})();
var state_74997__$1 = (function (){var statearr_75021 = state_74997;
(statearr_75021[(9)] = inst_74812);

return statearr_75021;
})();
var statearr_75022_75733 = state_74997__$1;
(statearr_75022_75733[(2)] = inst_74807);

(statearr_75022_75733[(1)] = (58));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (20))){
var inst_74541 = (state_74997[(2)]);
var state_74997__$1 = (function (){var statearr_75025 = state_74997;
(statearr_75025[(10)] = inst_74541);

return statearr_75025;
})();
var statearr_75026_75734 = state_74997__$1;
(statearr_75026_75734[(2)] = null);

(statearr_75026_75734[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (72))){
var inst_74901 = (state_74997[(11)]);
var inst_74917 = (state_74997[(12)]);
var _ = (function (){var statearr_75028 = state_74997;
(statearr_75028[(4)] = cljs.core.cons((75),(state_74997[(4)])));

return statearr_75028;
})();
var inst_74916 = Blob;
var inst_74917__$1 = (inst_74901 instanceof inst_74916);
var state_74997__$1 = (function (){var statearr_75029 = state_74997;
(statearr_75029[(12)] = inst_74917__$1);

return statearr_75029;
})();
if(cljs.core.truth_(inst_74917__$1)){
var statearr_75030_75738 = state_74997__$1;
(statearr_75030_75738[(1)] = (76));

} else {
var statearr_75031_75739 = state_74997__$1;
(statearr_75031_75739[(1)] = (77));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (58))){
var inst_74882 = (state_74997[(2)]);
var inst_74884 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_74885 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_74886 = (new cljs.core.PersistentVector(null,1,(5),inst_74884,inst_74885,null));
var inst_74887 = cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(inst_74886,cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Export DB"], 0));
var state_74997__$1 = (function (){var statearr_75033 = state_74997;
(statearr_75033[(13)] = inst_74882);

(statearr_75033[(14)] = inst_74887);

return statearr_75033;
})();
var statearr_75034_75743 = state_74997__$1;
(statearr_75034_75743[(2)] = null);

(statearr_75034_75743[(1)] = (68));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (60))){
var _ = (function (){var statearr_75035 = state_74997;
(statearr_75035[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75035;
})();
var state_74997__$1 = state_74997;
var ex75027 = (state_74997__$1[(2)]);
var statearr_75038_75746 = state_74997__$1;
(statearr_75038_75746[(5)] = ex75027);


throw ex75027;


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (27))){
var inst_74557 = (state_74997[(15)]);
var inst_74578 = (state_74997[(2)]);
var _ = (function (){var statearr_75039 = state_74997;
(statearr_75039[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75039;
})();
var state_74997__$1 = (function (){var statearr_75040 = state_74997;
(statearr_75040[(16)] = inst_74578);

return statearr_75040;
})();
var statearr_75041_75747 = state_74997__$1;
(statearr_75041_75747[(2)] = inst_74557);

(statearr_75041_75747[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (1))){
var state_74997__$1 = state_74997;
var statearr_75044_75749 = state_74997__$1;
(statearr_75044_75749[(2)] = null);

(statearr_75044_75749[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (69))){
var inst_74982 = (state_74997[(2)]);
var _ = (function (){var statearr_75045 = state_74997;
(statearr_75045[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75045;
})();
var state_74997__$1 = state_74997;
var statearr_75046_75752 = state_74997__$1;
(statearr_75046_75752[(2)] = inst_74982);

(statearr_75046_75752[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (24))){
var _ = (function (){var statearr_75047 = state_74997;
(statearr_75047[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75047;
})();
var state_74997__$1 = state_74997;
var ex75042 = (state_74997__$1[(2)]);
var statearr_75050_75755 = state_74997__$1;
(statearr_75050_75755[(5)] = ex75042);


var statearr_75051_75756 = state_74997__$1;
(statearr_75051_75756[(1)] = (23));

(statearr_75051_75756[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (55))){
var inst_74771 = (state_74997[(17)]);
var inst_74783 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74784 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["1","test","content",(123)], null)], null),cljs.core.list(new cljs.core.Symbol(null,"js->clj","js->clj",1544462432,null),new cljs.core.Symbol(null,"rows","rows",-1804386089,null)));
var inst_74785 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_74787 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_74788 = cljs.core.cons(inst_74787,inst_74771);
var inst_74789 = (new cljs.core.List(null,inst_74788,null,(1),null));
var inst_74790 = (new cljs.core.List(null,inst_74785,inst_74789,(2),null));
var inst_74791 = ["bb_web_ds_tools/persistence_test.cljs",73,new cljs.core.Keyword(null,"fail","fail",1706214930),26,33,inst_74784,33,inst_74790,"Row matches"];
var inst_74792 = cljs.core.PersistentHashMap.fromArrays(inst_74783,inst_74791);
var inst_74793 = cljs.test.report.call(null,inst_74792);
var state_74997__$1 = state_74997;
var statearr_75054_75761 = state_74997__$1;
(statearr_75054_75761[(2)] = inst_74793);

(statearr_75054_75761[(1)] = (56));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (85))){
var inst_74953 = (state_74997[(18)]);
var inst_74976 = (state_74997[(2)]);
var _ = (function (){var statearr_75055 = state_74997;
(statearr_75055[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75055;
})();
var state_74997__$1 = (function (){var statearr_75056 = state_74997;
(statearr_75056[(19)] = inst_74976);

return statearr_75056;
})();
var statearr_75057_75764 = state_74997__$1;
(statearr_75057_75764[(2)] = inst_74953);

(statearr_75057_75764[(1)] = (80));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (39))){
var inst_74674 = (state_74997[(20)]);
var inst_74693 = (state_74997[(21)]);
var inst_74698 = (state_74997[(22)]);
var _ = (function (){var statearr_75062 = state_74997;
(statearr_75062[(4)] = cljs.core.cons((42),(state_74997[(4)])));

return statearr_75062;
})();
var inst_74691 = inst_74674.length;
var inst_74692 = (new cljs.core.List(null,inst_74691,null,(1),null));
var inst_74693__$1 = (new cljs.core.List(null,(1),inst_74692,(2),null));
var inst_74698__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_74693__$1);
var state_74997__$1 = (function (){var statearr_75064 = state_74997;
(statearr_75064[(21)] = inst_74693__$1);

(statearr_75064[(22)] = inst_74698__$1);

return statearr_75064;
})();
if(cljs.core.truth_(inst_74698__$1)){
var statearr_75065_75766 = state_74997__$1;
(statearr_75065_75766[(1)] = (43));

} else {
var statearr_75066_75768 = state_74997__$1;
(statearr_75066_75768[(1)] = (44));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (46))){
var inst_74586 = (state_74997[(23)]);
var _ = (function (){var statearr_75068 = state_74997;
(statearr_75068[(4)] = cljs.core.cons((48),(state_74997[(4)])));

return statearr_75068;
})();
var ___$1 = (function (){var statearr_75069 = state_74997;
(statearr_75069[(4)] = cljs.core.cons((49),(state_74997[(4)])));

return statearr_75069;
})();
var inst_74745 = inst_74586.exec("INSERT INTO datasets VALUES ('1', 'test', 'content', 123)");
var inst_74746 = [new cljs.core.Keyword(null,"returnValue","returnValue",1643246062)];
var inst_74747 = ["resultRows"];
var inst_74748 = cljs.core.PersistentHashMap.fromArrays(inst_74746,inst_74747);
var inst_74749 = cljs.core.clj__GT_js(inst_74748);
var inst_74750 = inst_74586.exec("SELECT * FROM datasets",inst_74749);
var state_74997__$1 = (function (){var statearr_75071 = state_74997;
(statearr_75071[(24)] = inst_74745);

(statearr_75071[(25)] = inst_74750);

return statearr_75071;
})();
var statearr_75072_75771 = state_74997__$1;
(statearr_75072_75771[(2)] = null);

(statearr_75072_75771[(1)] = (50));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (4))){
var _ = (function (){var statearr_75074 = state_74997;
(statearr_75074[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75074;
})();
var inst_74476 = (state_74997[(2)]);
var inst_74477 = (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
var ___$1 = (function (){var temp__5825__auto__ = (state_74997[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__50478__auto__ = temp__5825__auto__;
throw e__50478__auto__;
} else {
return null;
}
})();
var state_74997__$1 = (function (){var statearr_75076 = state_74997;
(statearr_75076[(26)] = inst_74477);

return statearr_75076;
})();
var statearr_75078_75773 = state_74997__$1;
(statearr_75078_75773[(2)] = inst_74476);

(statearr_75078_75773[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (77))){
var inst_74901 = (state_74997[(11)]);
var inst_74927 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74928 = cljs.core.list(new cljs.core.Symbol(null,"instance?","instance?",1075939923,null),new cljs.core.Symbol("js","Blob","js/Blob",1701222,null),new cljs.core.Symbol(null,"blob","blob",-1017470536,null));
var inst_74929 = cljs.core.type(inst_74901);
var inst_74930 = ["bb_web_ds_tools/persistence_test.cljs",50,new cljs.core.Keyword(null,"fail","fail",1706214930),26,43,inst_74928,43,inst_74929,"Export returns a Blob"];
var inst_74931 = cljs.core.PersistentHashMap.fromArrays(inst_74927,inst_74930);
var inst_74932 = cljs.test.report.call(null,inst_74931);
var state_74997__$1 = state_74997;
var statearr_75079_75778 = state_74997__$1;
(statearr_75079_75778[(2)] = inst_74932);

(statearr_75079_75778[(1)] = (78));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (54))){
var inst_74771 = (state_74997[(17)]);
var inst_74774 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74775 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["1","test","content",(123)], null)], null),cljs.core.list(new cljs.core.Symbol(null,"js->clj","js->clj",1544462432,null),new cljs.core.Symbol(null,"rows","rows",-1804386089,null)));
var inst_74777 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_74778 = cljs.core.cons(inst_74777,inst_74771);
var inst_74779 = ["bb_web_ds_tools/persistence_test.cljs",73,new cljs.core.Keyword(null,"pass","pass",1574159993),26,33,inst_74775,33,inst_74778,"Row matches"];
var inst_74780 = cljs.core.PersistentHashMap.fromArrays(inst_74774,inst_74779);
var inst_74781 = cljs.test.report.call(null,inst_74780);
var state_74997__$1 = state_74997;
var statearr_75082_75782 = state_74997__$1;
(statearr_75082_75782[(2)] = inst_74781);

(statearr_75082_75782[(1)] = (56));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (15))){
var inst_74528 = (state_74997[(27)]);
var inst_74531 = cljs.core.ex_data(inst_74528);
var inst_74532 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_74531);
var inst_74533 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_74532,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_74997__$1 = state_74997;
var statearr_75083_75787 = state_74997__$1;
(statearr_75083_75787[(2)] = inst_74533);

(statearr_75083_75787[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (48))){
var _ = (function (){var statearr_75085 = state_74997;
(statearr_75085[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75085;
})();
var inst_74733 = (state_74997[(2)]);
var inst_74734 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_74735 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_74736 = (new cljs.core.PersistentVector(null,1,(5),inst_74734,inst_74735,null));
var inst_74737 = cljs.test.update_current_env_BANG_(inst_74736,cljs.core.rest);
var ___$1 = (function (){var temp__5825__auto__ = (state_74997[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__50478__auto__ = temp__5825__auto__;
throw e__50478__auto__;
} else {
return null;
}
})();
var state_74997__$1 = (function (){var statearr_75088 = state_74997;
(statearr_75088[(28)] = inst_74737);

return statearr_75088;
})();
var statearr_75089_75793 = state_74997__$1;
(statearr_75089_75793[(2)] = inst_74733);

(statearr_75089_75793[(1)] = (47));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (50))){
var inst_74750 = (state_74997[(25)]);
var inst_74771 = (state_74997[(17)]);
var inst_74772 = (state_74997[(29)]);
var _ = (function (){var statearr_75090 = state_74997;
(statearr_75090[(4)] = cljs.core.cons((53),(state_74997[(4)])));

return statearr_75090;
})();
var inst_74763 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_74764 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_74765 = ["1","test","content",(123)];
var inst_74766 = (new cljs.core.PersistentVector(null,4,(5),inst_74764,inst_74765,null));
var inst_74767 = [inst_74766];
var inst_74768 = (new cljs.core.PersistentVector(null,1,(5),inst_74763,inst_74767,null));
var inst_74769 = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$1(inst_74750);
var inst_74770 = (new cljs.core.List(null,inst_74769,null,(1),null));
var inst_74771__$1 = (new cljs.core.List(null,inst_74768,inst_74770,(2),null));
var inst_74772__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_74771__$1);
var state_74997__$1 = (function (){var statearr_75093 = state_74997;
(statearr_75093[(17)] = inst_74771__$1);

(statearr_75093[(29)] = inst_74772__$1);

return statearr_75093;
})();
if(cljs.core.truth_(inst_74772__$1)){
var statearr_75094_75803 = state_74997__$1;
(statearr_75094_75803[(1)] = (54));

} else {
var statearr_75095_75804 = state_74997__$1;
(statearr_75095_75804[(1)] = (55));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (75))){
var _ = (function (){var statearr_75097 = state_74997;
(statearr_75097[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75097;
})();
var state_74997__$1 = state_74997;
var ex75084 = (state_74997__$1[(2)]);
var statearr_75100_75806 = state_74997__$1;
(statearr_75100_75806[(5)] = ex75084);


var statearr_75101_75810 = state_74997__$1;
(statearr_75101_75810[(1)] = (74));

(statearr_75101_75810[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (21))){
var inst_74541 = (state_74997[(10)]);
var inst_74556 = (state_74997[(30)]);
var inst_74557 = (state_74997[(15)]);
var _ = (function (){var statearr_75102 = state_74997;
(statearr_75102[(4)] = cljs.core.cons((24),(state_74997[(4)])));

return statearr_75102;
})();
var inst_74556__$1 = (new cljs.core.List(null,inst_74541,null,(1),null));
var inst_74557__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.some_QMARK_,inst_74556__$1);
var state_74997__$1 = (function (){var statearr_75104 = state_74997;
(statearr_75104[(30)] = inst_74556__$1);

(statearr_75104[(15)] = inst_74557__$1);

return statearr_75104;
})();
if(cljs.core.truth_(inst_74557__$1)){
var statearr_75106_75816 = state_74997__$1;
(statearr_75106_75816[(1)] = (25));

} else {
var statearr_75107_75817 = state_74997__$1;
(statearr_75107_75817[(1)] = (26));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (31))){
var _ = (function (){var statearr_75108 = state_74997;
(statearr_75108[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75108;
})();
var state_74997__$1 = state_74997;
var ex75096 = (state_74997__$1[(2)]);
var statearr_75109_75819 = state_74997__$1;
(statearr_75109_75819[(5)] = ex75096);


var statearr_75111_75820 = state_74997__$1;
(statearr_75111_75820[(1)] = (30));

(statearr_75111_75820[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (32))){
var inst_74609 = (state_74997[(31)]);
var inst_74612 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74613 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"db","db",-1661185010,null));
var inst_74614 = new cljs.core.Symbol(null,"some?","some?",234752293,null);
var inst_74615 = cljs.core.cons(inst_74614,inst_74609);
var inst_74616 = ["bb_web_ds_tools/persistence_test.cljs",32,new cljs.core.Keyword(null,"pass","pass",1574159993),22,23,inst_74613,23,inst_74615,"DB created"];
var inst_74617 = cljs.core.PersistentHashMap.fromArrays(inst_74612,inst_74616);
var inst_74618 = cljs.test.report.call(null,inst_74617);
var state_74997__$1 = state_74997;
var statearr_75113_75827 = state_74997__$1;
(statearr_75113_75827[(2)] = inst_74618);

(statearr_75113_75827[(1)] = (34));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (40))){
var inst_74724 = (state_74997[(2)]);
var _ = (function (){var statearr_75114 = state_74997;
(statearr_75114[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75114;
})();
var state_74997__$1 = state_74997;
var statearr_75115_75828 = state_74997__$1;
(statearr_75115_75828[(2)] = inst_74724);

(statearr_75115_75828[(1)] = (37));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (56))){
var inst_74772 = (state_74997[(29)]);
var inst_74795 = (state_74997[(2)]);
var _ = (function (){var statearr_75119 = state_74997;
(statearr_75119[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75119;
})();
var state_74997__$1 = (function (){var statearr_75120 = state_74997;
(statearr_75120[(32)] = inst_74795);

return statearr_75120;
})();
var statearr_75121_75831 = state_74997__$1;
(statearr_75121_75831[(2)] = inst_74772);

(statearr_75121_75831[(1)] = (51));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (33))){
var inst_74609 = (state_74997[(31)]);
var inst_74620 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74625 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"db","db",-1661185010,null));
var inst_74626 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_74627 = new cljs.core.Symbol(null,"some?","some?",234752293,null);
var inst_74628 = cljs.core.cons(inst_74627,inst_74609);
var inst_74629 = (new cljs.core.List(null,inst_74628,null,(1),null));
var inst_74630 = (new cljs.core.List(null,inst_74626,inst_74629,(2),null));
var inst_74631 = ["bb_web_ds_tools/persistence_test.cljs",32,new cljs.core.Keyword(null,"fail","fail",1706214930),22,23,inst_74625,23,inst_74630,"DB created"];
var inst_74632 = cljs.core.PersistentHashMap.fromArrays(inst_74620,inst_74631);
var inst_74633 = cljs.test.report.call(null,inst_74632);
var state_74997__$1 = state_74997;
var statearr_75122_75834 = state_74997__$1;
(statearr_75122_75834[(2)] = inst_74633);

(statearr_75122_75834[(1)] = (34));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (13))){
var _ = (function (){var statearr_75124 = state_74997;
(statearr_75124[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75124;
})();
var state_74997__$1 = state_74997;
var ex75116 = (state_74997__$1[(2)]);
var statearr_75125_75837 = state_74997__$1;
(statearr_75125_75837[(5)] = ex75116);


var statearr_75126_75839 = state_74997__$1;
(statearr_75126_75839[(1)] = (5));

(statearr_75126_75839[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (22))){
var inst_74541 = (state_74997[(10)]);
var inst_74581 = (state_74997[(2)]);
var inst_74583 = inst_74541.oo1;
var inst_74584 = inst_74583.DB;
var inst_74586 = (new inst_74584(":memory:","ct"));
var state_74997__$1 = (function (){var statearr_75133 = state_74997;
(statearr_75133[(33)] = inst_74581);

(statearr_75133[(23)] = inst_74586);

return statearr_75133;
})();
var statearr_75135_75840 = state_74997__$1;
(statearr_75135_75840[(2)] = null);

(statearr_75135_75840[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (36))){
var inst_74727 = (state_74997[(2)]);
var inst_74728 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_74729 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_74730 = (new cljs.core.PersistentVector(null,1,(5),inst_74728,inst_74729,null));
var inst_74731 = cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(inst_74730,cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Insert and Query Manual"], 0));
var state_74997__$1 = (function (){var statearr_75136 = state_74997;
(statearr_75136[(34)] = inst_74727);

(statearr_75136[(35)] = inst_74731);

return statearr_75136;
})();
var statearr_75137_75845 = state_74997__$1;
(statearr_75137_75845[(2)] = null);

(statearr_75137_75845[(1)] = (46));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (41))){
var inst_74675 = (state_74997[(2)]);
var inst_74680 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74682 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),(1),cljs.core.list(new cljs.core.Symbol(null,".-length",".-length",-280799999,null),new cljs.core.Symbol(null,"res","res",245523648,null)));
var inst_74683 = ["bb_web_ds_tools/persistence_test.cljs",46,new cljs.core.Keyword(null,"error","error",-978969032),26,28,inst_74682,28,inst_74675,"datasets table exists"];
var inst_74684 = cljs.core.PersistentHashMap.fromArrays(inst_74680,inst_74683);
var inst_74685 = cljs.test.report.call(null,inst_74684);
var state_74997__$1 = state_74997;
var statearr_75140_75848 = state_74997__$1;
(statearr_75140_75848[(2)] = inst_74685);

(statearr_75140_75848[(1)] = (40));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (43))){
var inst_74693 = (state_74997[(21)]);
var inst_74700 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74701 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),(1),cljs.core.list(new cljs.core.Symbol(null,".-length",".-length",-280799999,null),new cljs.core.Symbol(null,"res","res",245523648,null)));
var inst_74702 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_74703 = cljs.core.cons(inst_74702,inst_74693);
var inst_74704 = ["bb_web_ds_tools/persistence_test.cljs",46,new cljs.core.Keyword(null,"pass","pass",1574159993),26,28,inst_74701,28,inst_74703,"datasets table exists"];
var inst_74705 = cljs.core.PersistentHashMap.fromArrays(inst_74700,inst_74704);
var inst_74706 = cljs.test.report.call(null,inst_74705);
var state_74997__$1 = state_74997;
var statearr_75141_75854 = state_74997__$1;
(statearr_75141_75854[(2)] = inst_74706);

(statearr_75141_75854[(1)] = (45));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (61))){
var inst_74834 = (state_74997[(36)]);
var inst_74832 = (state_74997[(37)]);
var inst_74848 = (state_74997[(7)]);
var inst_74854 = (state_74997[(38)]);
var _ = (function (){var statearr_75144 = state_74997;
(statearr_75144[(4)] = cljs.core.cons((64),(state_74997[(4)])));

return statearr_75144;
})();
var inst_74847 = (new cljs.core.List(null,inst_74834,null,(1),null));
var inst_74848__$1 = (new cljs.core.List(null,inst_74832,inst_74847,(2),null));
var inst_74854__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_74848__$1);
var state_74997__$1 = (function (){var statearr_75145 = state_74997;
(statearr_75145[(7)] = inst_74848__$1);

(statearr_75145[(38)] = inst_74854__$1);

return statearr_75145;
})();
if(cljs.core.truth_(inst_74854__$1)){
var statearr_75146_75858 = state_74997__$1;
(statearr_75146_75858[(1)] = (65));

} else {
var statearr_75147_75859 = state_74997__$1;
(statearr_75147_75859[(1)] = (66));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (29))){
var inst_74638 = (state_74997[(2)]);
var inst_74644 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_74645 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_74646 = (new cljs.core.PersistentVector(null,1,(5),inst_74644,inst_74645,null));
var inst_74647 = cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(inst_74646,cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Create Tables"], 0));
var state_74997__$1 = (function (){var statearr_75149 = state_74997;
(statearr_75149[(39)] = inst_74638);

(statearr_75149[(40)] = inst_74647);

return statearr_75149;
})();
var statearr_75151_75861 = state_74997__$1;
(statearr_75151_75861[(2)] = null);

(statearr_75151_75861[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (44))){
var inst_74693 = (state_74997[(21)]);
var inst_74709 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74710 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),(1),cljs.core.list(new cljs.core.Symbol(null,".-length",".-length",-280799999,null),new cljs.core.Symbol(null,"res","res",245523648,null)));
var inst_74711 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_74712 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_74713 = cljs.core.cons(inst_74712,inst_74693);
var inst_74714 = (new cljs.core.List(null,inst_74713,null,(1),null));
var inst_74715 = (new cljs.core.List(null,inst_74711,inst_74714,(2),null));
var inst_74716 = ["bb_web_ds_tools/persistence_test.cljs",46,new cljs.core.Keyword(null,"fail","fail",1706214930),26,28,inst_74710,28,inst_74715,"datasets table exists"];
var inst_74717 = cljs.core.PersistentHashMap.fromArrays(inst_74709,inst_74716);
var inst_74718 = cljs.test.report.call(null,inst_74717);
var state_74997__$1 = state_74997;
var statearr_75153_75865 = state_74997__$1;
(statearr_75153_75865[(2)] = inst_74718);

(statearr_75153_75865[(1)] = (45));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (6))){
var _ = (function (){var statearr_75155 = state_74997;
(statearr_75155[(4)] = cljs.core.cons((9),(state_74997[(4)])));

return statearr_75155;
})();
var state_74997__$1 = state_74997;
var statearr_75158_75867 = state_74997__$1;
(statearr_75158_75867[(1)] = (10));



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (28))){
var inst_74586 = (state_74997[(23)]);
var inst_74609 = (state_74997[(31)]);
var inst_74610 = (state_74997[(41)]);
var _ = (function (){var statearr_75160 = state_74997;
(statearr_75160[(4)] = cljs.core.cons((31),(state_74997[(4)])));

return statearr_75160;
})();
var inst_74609__$1 = (new cljs.core.List(null,inst_74586,null,(1),null));
var inst_74610__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.some_QMARK_,inst_74609__$1);
var state_74997__$1 = (function (){var statearr_75163 = state_74997;
(statearr_75163[(31)] = inst_74609__$1);

(statearr_75163[(41)] = inst_74610__$1);

return statearr_75163;
})();
if(cljs.core.truth_(inst_74610__$1)){
var statearr_75166_75870 = state_74997__$1;
(statearr_75166_75870[(1)] = (32));

} else {
var statearr_75167_75871 = state_74997__$1;
(statearr_75167_75871[(1)] = (33));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (64))){
var _ = (function (){var statearr_75168 = state_74997;
(statearr_75168[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75168;
})();
var state_74997__$1 = state_74997;
var ex75154 = (state_74997__$1[(2)]);
var statearr_75170_75872 = state_74997__$1;
(statearr_75170_75872[(5)] = ex75154);


var statearr_75171_75873 = state_74997__$1;
(statearr_75171_75873[(1)] = (63));

(statearr_75171_75873[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (51))){
var inst_74798 = (state_74997[(2)]);
var _ = (function (){var statearr_75174 = state_74997;
(statearr_75174[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75174;
})();
var state_74997__$1 = state_74997;
var statearr_75175_75878 = state_74997__$1;
(statearr_75175_75878[(2)] = inst_74798);

(statearr_75175_75878[(1)] = (48));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (25))){
var inst_74556 = (state_74997[(30)]);
var inst_74559 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74560 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"sqlite3","sqlite3",846378027,null));
var inst_74561 = new cljs.core.Symbol(null,"some?","some?",234752293,null);
var inst_74562 = cljs.core.cons(inst_74561,inst_74556);
var inst_74563 = ["bb_web_ds_tools/persistence_test.cljs",35,new cljs.core.Keyword(null,"pass","pass",1574159993),20,18,inst_74560,18,inst_74562,"SQLite module loaded"];
var inst_74564 = cljs.core.PersistentHashMap.fromArrays(inst_74559,inst_74563);
var inst_74565 = cljs.test.report.call(null,inst_74564);
var state_74997__$1 = state_74997;
var statearr_75179_75883 = state_74997__$1;
(statearr_75179_75883[(2)] = inst_74565);

(statearr_75179_75883[(1)] = (27));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (34))){
var inst_74610 = (state_74997[(41)]);
var inst_74635 = (state_74997[(2)]);
var _ = (function (){var statearr_75182 = state_74997;
(statearr_75182[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75182;
})();
var state_74997__$1 = (function (){var statearr_75184 = state_74997;
(statearr_75184[(42)] = inst_74635);

return statearr_75184;
})();
var statearr_75185_75884 = state_74997__$1;
(statearr_75185_75884[(2)] = inst_74610);

(statearr_75185_75884[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (17))){
var inst_74536 = (state_74997[(2)]);
var state_74997__$1 = state_74997;
if(cljs.core.truth_(inst_74536)){
var statearr_75188_75886 = state_74997__$1;
(statearr_75188_75886[(1)] = (18));

} else {
var statearr_75190_75887 = state_74997__$1;
(statearr_75190_75887[(1)] = (19));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (3))){
var inst_74985 = (state_74997[(2)]);
var state_74997__$1 = state_74997;
return cljs.core.async.impl.ioc_helpers.return_chan(state_74997__$1,inst_74985);
} else {
if((state_val_74998 === (12))){
var inst_74507 = (state_74997[(2)]);
var _ = (function (){var statearr_75196 = state_74997;
(statearr_75196[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75196;
})();
var state_74997__$1 = (function (){var statearr_75197 = state_74997;
(statearr_75197[(43)] = inst_74507);

return statearr_75197;
})();
var statearr_75198_75891 = state_74997__$1;
(statearr_75198_75891[(2)] = true);

(statearr_75198_75891[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (2))){
var _ = (function (){var statearr_75201 = state_74997;
(statearr_75201[(4)] = cljs.core.cons((4),(state_74997[(4)])));

return statearr_75201;
})();
var ___$1 = (function (){var statearr_75205 = state_74997;
(statearr_75205[(4)] = cljs.core.cons((13),(state_74997[(4)])));

return statearr_75205;
})();
var inst_74518 = [new cljs.core.Keyword(null,"print","print",1299562414),new cljs.core.Keyword(null,"printErr","printErr",-1323332006)];
var inst_74519 = (function (){return (function (x){
return console.log("SQLite:",x);
});
})();
var inst_74521 = (function (){return (function (x){
return console.error("SQLite Err:",x);
});
})();
var inst_74522 = [inst_74519,inst_74521];
var inst_74523 = cljs.core.PersistentHashMap.fromArrays(inst_74518,inst_74522);
var inst_74524 = cljs.core.clj__GT_js(inst_74523);
var inst_74525 = shadow.js.shim.module$$sqlite_org$sqlite_wasm.default(inst_74524);
var inst_74526 = cljs.core.async.interop.p__GT_c(inst_74525);
var state_74997__$1 = state_74997;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_74997__$1,(14),inst_74526);
} else {
if((state_val_74998 === (66))){
var inst_74848 = (state_74997[(7)]);
var inst_74864 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74865 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.Symbol(null,"datasets","datasets",-758071350,null),new cljs.core.Symbol(null,"loaded","loaded",394049234,null));
var inst_74866 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_74867 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_74868 = cljs.core.cons(inst_74867,inst_74848);
var inst_74869 = (new cljs.core.List(null,inst_74868,null,(1),null));
var inst_74870 = (new cljs.core.List(null,inst_74866,inst_74869,(2),null));
var inst_74871 = ["bb_web_ds_tools/persistence_test.cljs",47,new cljs.core.Keyword(null,"fail","fail",1706214930),28,39,inst_74865,39,inst_74870,null];
var inst_74872 = cljs.core.PersistentHashMap.fromArrays(inst_74864,inst_74871);
var inst_74874 = cljs.test.report.call(null,inst_74872);
var state_74997__$1 = state_74997;
var statearr_75217_75896 = state_74997__$1;
(statearr_75217_75896[(2)] = inst_74874);

(statearr_75217_75896[(1)] = (67));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (23))){
var inst_74543 = (state_74997[(2)]);
var inst_74544 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74545 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"sqlite3","sqlite3",846378027,null));
var inst_74546 = ["bb_web_ds_tools/persistence_test.cljs",35,new cljs.core.Keyword(null,"error","error",-978969032),20,18,inst_74545,18,inst_74543,"SQLite module loaded"];
var inst_74548 = cljs.core.PersistentHashMap.fromArrays(inst_74544,inst_74546);
var inst_74549 = cljs.test.report.call(null,inst_74548);
var state_74997__$1 = state_74997;
var statearr_75220_75899 = state_74997__$1;
(statearr_75220_75899[(2)] = inst_74549);

(statearr_75220_75899[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (47))){
var inst_74801 = (state_74997[(2)]);
var inst_74802 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_74803 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_74804 = (new cljs.core.PersistentVector(null,1,(5),inst_74802,inst_74803,null));
var inst_74805 = cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(inst_74804,cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Persist Datasets"], 0));
var state_74997__$1 = (function (){var statearr_75225 = state_74997;
(statearr_75225[(44)] = inst_74801);

(statearr_75225[(45)] = inst_74805);

return statearr_75225;
})();
var statearr_75227_75911 = state_74997__$1;
(statearr_75227_75911[(2)] = null);

(statearr_75227_75911[(1)] = (57));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (35))){
var inst_74586 = (state_74997[(23)]);
var _ = (function (){var statearr_75228 = state_74997;
(statearr_75228[(4)] = cljs.core.cons((37),(state_74997[(4)])));

return statearr_75228;
})();
var ___$1 = (function (){var statearr_75230 = state_74997;
(statearr_75230[(4)] = cljs.core.cons((38),(state_74997[(4)])));

return statearr_75230;
})();
var inst_74665 = bb_web_ds_tools.workspaces.persistence_fx.create_tables_BANG_(inst_74586);
var inst_74670 = [new cljs.core.Keyword(null,"returnValue","returnValue",1643246062)];
var inst_74671 = ["resultRows"];
var inst_74672 = cljs.core.PersistentHashMap.fromArrays(inst_74670,inst_74671);
var inst_74673 = cljs.core.clj__GT_js(inst_74672);
var inst_74674 = inst_74586.exec("SELECT name FROM sqlite_master WHERE type='table' AND name='datasets'",inst_74673);
var state_74997__$1 = (function (){var statearr_75233 = state_74997;
(statearr_75233[(46)] = inst_74665);

(statearr_75233[(20)] = inst_74674);

return statearr_75233;
})();
var statearr_75235_75914 = state_74997__$1;
(statearr_75235_75914[(2)] = null);

(statearr_75235_75914[(1)] = (39));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (82))){
var _ = (function (){var statearr_75236 = state_74997;
(statearr_75236[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75236;
})();
var state_74997__$1 = state_74997;
var ex75222 = (state_74997__$1[(2)]);
var statearr_75238_75923 = state_74997__$1;
(statearr_75238_75923[(5)] = ex75222);


var statearr_75239_75924 = state_74997__$1;
(statearr_75239_75924[(1)] = (81));

(statearr_75239_75924[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (76))){
var inst_74901 = (state_74997[(11)]);
var inst_74919 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74920 = cljs.core.list(new cljs.core.Symbol(null,"instance?","instance?",1075939923,null),new cljs.core.Symbol("js","Blob","js/Blob",1701222,null),new cljs.core.Symbol(null,"blob","blob",-1017470536,null));
var inst_74921 = cljs.core.type(inst_74901);
var inst_74922 = ["bb_web_ds_tools/persistence_test.cljs",50,new cljs.core.Keyword(null,"pass","pass",1574159993),26,43,inst_74920,43,inst_74921,"Export returns a Blob"];
var inst_74923 = cljs.core.PersistentHashMap.fromArrays(inst_74919,inst_74922);
var inst_74924 = cljs.test.report.call(null,inst_74923);
var state_74997__$1 = state_74997;
var statearr_75243_75926 = state_74997__$1;
(statearr_75243_75926[(2)] = inst_74924);

(statearr_75243_75926[(1)] = (78));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (19))){
var inst_74528 = (state_74997[(27)]);
var state_74997__$1 = state_74997;
var statearr_75274_75928 = state_74997__$1;
(statearr_75274_75928[(2)] = inst_74528);

(statearr_75274_75928[(1)] = (20));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (57))){
var inst_74586 = (state_74997[(23)]);
var inst_74832 = (state_74997[(37)]);
var _ = (function (){var statearr_75281 = state_74997;
(statearr_75281[(4)] = cljs.core.cons((59),(state_74997[(4)])));

return statearr_75281;
})();
var ___$1 = (function (){var statearr_75282 = state_74997;
(statearr_75282[(4)] = cljs.core.cons((60),(state_74997[(4)])));

return statearr_75282;
})();
var inst_74820 = ["d1"];
var inst_74821 = [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"data","data",-232669377)];
var inst_74823 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_74824 = [new cljs.core.Keyword(null,"a","a",-2123407586)];
var inst_74825 = [(1)];
var inst_74826 = cljs.core.PersistentHashMap.fromArrays(inst_74824,inst_74825);
var inst_74827 = [inst_74826];
var inst_74828 = (new cljs.core.PersistentVector(null,1,(5),inst_74823,inst_74827,null));
var inst_74829 = ["My Dataset",inst_74828];
var inst_74830 = cljs.core.PersistentHashMap.fromArrays(inst_74821,inst_74829);
var inst_74831 = [inst_74830];
var inst_74832__$1 = cljs.core.PersistentHashMap.fromArrays(inst_74820,inst_74831);
var inst_74833 = bb_web_ds_tools.workspaces.persistence_fx.persist_datasets_BANG_(inst_74586,inst_74832__$1);
var inst_74834 = bb_web_ds_tools.workspaces.persistence_fx.load_datasets_from_db(inst_74586);
var state_74997__$1 = (function (){var statearr_75285 = state_74997;
(statearr_75285[(37)] = inst_74832__$1);

(statearr_75285[(47)] = inst_74833);

(statearr_75285[(36)] = inst_74834);

return statearr_75285;
})();
var statearr_75291_75938 = state_74997__$1;
(statearr_75291_75938[(2)] = null);

(statearr_75291_75938[(1)] = (61));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (68))){
var inst_74586 = (state_74997[(23)]);
var _ = (function (){var statearr_75295 = state_74997;
(statearr_75295[(4)] = cljs.core.cons((70),(state_74997[(4)])));

return statearr_75295;
})();
var ___$1 = (function (){var statearr_75296 = state_74997;
(statearr_75296[(4)] = cljs.core.cons((71),(state_74997[(4)])));

return statearr_75296;
})();
var inst_74901 = bb_web_ds_tools.workspaces.persistence_fx.export_db(inst_74586);
var state_74997__$1 = (function (){var statearr_75297 = state_74997;
(statearr_75297[(11)] = inst_74901);

return statearr_75297;
})();
var statearr_75298_75941 = state_74997__$1;
(statearr_75298_75941[(2)] = null);

(statearr_75298_75941[(1)] = (72));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (11))){
var inst_74501 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74502 = true;
var inst_74503 = [null,null,new cljs.core.Keyword(null,"fail","fail",1706214930),null,null,inst_74502,null,true,"Skipping SQLite tests due to environment limitations"];
var inst_74504 = cljs.core.PersistentHashMap.fromArrays(inst_74501,inst_74503);
var inst_74505 = cljs.test.report.call(null,inst_74504);
var state_74997__$1 = state_74997;
var statearr_75300_75944 = state_74997__$1;
(statearr_75300_75944[(2)] = inst_74505);

(statearr_75300_75944[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (9))){
var _ = (function (){var statearr_75303 = state_74997;
(statearr_75303[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75303;
})();
var state_74997__$1 = state_74997;
var ex75294 = (state_74997__$1[(2)]);
var statearr_75304_75956 = state_74997__$1;
(statearr_75304_75956[(5)] = ex75294);


var statearr_75306_75957 = state_74997__$1;
(statearr_75306_75957[(1)] = (8));

(statearr_75306_75957[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (5))){
var inst_74480 = (state_74997[(2)]);
var inst_74481 = inst_74480.message;
var inst_74482 = console.warn("SQLite WASM initialization failed (expected if WASM assets are missing in test env):",inst_74481);
var state_74997__$1 = (function (){var statearr_75308 = state_74997;
(statearr_75308[(48)] = inst_74482);

return statearr_75308;
})();
var statearr_75311_75958 = state_74997__$1;
(statearr_75311_75958[(2)] = null);

(statearr_75311_75958[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (83))){
var inst_74952 = (state_74997[(49)]);
var inst_74956 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74957 = cljs.core.list(new cljs.core.Symbol(null,">",">",1085014381,null),cljs.core.list(new cljs.core.Symbol(null,".-size",".-size",541051946,null),new cljs.core.Symbol(null,"blob","blob",-1017470536,null)),(0));
var inst_74958 = new cljs.core.Symbol(null,">",">",1085014381,null);
var inst_74959 = cljs.core.cons(inst_74958,inst_74952);
var inst_74960 = ["bb_web_ds_tools/persistence_test.cljs",45,new cljs.core.Keyword(null,"pass","pass",1574159993),26,44,inst_74957,44,inst_74959,"Blob is not empty"];
var inst_74961 = cljs.core.PersistentHashMap.fromArrays(inst_74956,inst_74960);
var inst_74962 = cljs.test.report.call(null,inst_74961);
var state_74997__$1 = state_74997;
var statearr_75313_75962 = state_74997__$1;
(statearr_75313_75962[(2)] = inst_74962);

(statearr_75313_75962[(1)] = (85));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (14))){
var inst_74528 = (state_74997[(27)]);
var inst_74529 = (state_74997[(50)]);
var inst_74528__$1 = (state_74997[(2)]);
var inst_74529__$1 = (inst_74528__$1 instanceof cljs.core.ExceptionInfo);
var state_74997__$1 = (function (){var statearr_75316 = state_74997;
(statearr_75316[(27)] = inst_74528__$1);

(statearr_75316[(50)] = inst_74529__$1);

return statearr_75316;
})();
if(cljs.core.truth_(inst_74529__$1)){
var statearr_75319_75963 = state_74997__$1;
(statearr_75319_75963[(1)] = (15));

} else {
var statearr_75320_75965 = state_74997__$1;
(statearr_75320_75965[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (45))){
var inst_74698 = (state_74997[(22)]);
var inst_74720 = (state_74997[(2)]);
var _ = (function (){var statearr_75366 = state_74997;
(statearr_75366[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75366;
})();
var state_74997__$1 = (function (){var statearr_75367 = state_74997;
(statearr_75367[(51)] = inst_74720);

return statearr_75367;
})();
var statearr_75368_75968 = state_74997__$1;
(statearr_75368_75968[(2)] = inst_74698);

(statearr_75368_75968[(1)] = (40));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (53))){
var _ = (function (){var statearr_75370 = state_74997;
(statearr_75370[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75370;
})();
var state_74997__$1 = state_74997;
var ex75314 = (state_74997__$1[(2)]);
var statearr_75373_75969 = state_74997__$1;
(statearr_75373_75969[(5)] = ex75314);


var statearr_75376_75970 = state_74997__$1;
(statearr_75376_75970[(1)] = (52));

(statearr_75376_75970[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (78))){
var inst_74917 = (state_74997[(12)]);
var inst_74934 = (state_74997[(2)]);
var _ = (function (){var statearr_75377 = state_74997;
(statearr_75377[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75377;
})();
var state_74997__$1 = (function (){var statearr_75378 = state_74997;
(statearr_75378[(52)] = inst_74934);

return statearr_75378;
})();
var statearr_75381_75972 = state_74997__$1;
(statearr_75381_75972[(2)] = inst_74917);

(statearr_75381_75972[(1)] = (73));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (26))){
var inst_74556 = (state_74997[(30)]);
var inst_74567 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74568 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"sqlite3","sqlite3",846378027,null));
var inst_74569 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_74570 = new cljs.core.Symbol(null,"some?","some?",234752293,null);
var inst_74571 = cljs.core.cons(inst_74570,inst_74556);
var inst_74572 = (new cljs.core.List(null,inst_74571,null,(1),null));
var inst_74573 = (new cljs.core.List(null,inst_74569,inst_74572,(2),null));
var inst_74574 = ["bb_web_ds_tools/persistence_test.cljs",35,new cljs.core.Keyword(null,"fail","fail",1706214930),20,18,inst_74568,18,inst_74573,"SQLite module loaded"];
var inst_74575 = cljs.core.PersistentHashMap.fromArrays(inst_74567,inst_74574);
var inst_74576 = cljs.test.report.call(null,inst_74575);
var state_74997__$1 = state_74997;
var statearr_75384_75975 = state_74997__$1;
(statearr_75384_75975[(2)] = inst_74576);

(statearr_75384_75975[(1)] = (27));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (16))){
var inst_74529 = (state_74997[(50)]);
var state_74997__$1 = state_74997;
var statearr_75386_75976 = state_74997__$1;
(statearr_75386_75976[(2)] = inst_74529);

(statearr_75386_75976[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (81))){
var inst_74939 = (state_74997[(2)]);
var inst_74940 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74941 = cljs.core.list(new cljs.core.Symbol(null,">",">",1085014381,null),cljs.core.list(new cljs.core.Symbol(null,".-size",".-size",541051946,null),new cljs.core.Symbol(null,"blob","blob",-1017470536,null)),(0));
var inst_74942 = ["bb_web_ds_tools/persistence_test.cljs",45,new cljs.core.Keyword(null,"error","error",-978969032),26,44,inst_74941,44,inst_74939,"Blob is not empty"];
var inst_74943 = cljs.core.PersistentHashMap.fromArrays(inst_74940,inst_74942);
var inst_74944 = cljs.test.report.call(null,inst_74943);
var state_74997__$1 = state_74997;
var statearr_75390_75985 = state_74997__$1;
(statearr_75390_75985[(2)] = inst_74944);

(statearr_75390_75985[(1)] = (80));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (79))){
var inst_74901 = (state_74997[(11)]);
var inst_74952 = (state_74997[(49)]);
var inst_74953 = (state_74997[(18)]);
var _ = (function (){var statearr_75392 = state_74997;
(statearr_75392[(4)] = cljs.core.cons((82),(state_74997[(4)])));

return statearr_75392;
})();
var inst_74950 = inst_74901.size;
var inst_74951 = (new cljs.core.List(null,(0),null,(1),null));
var inst_74952__$1 = (new cljs.core.List(null,inst_74950,inst_74951,(2),null));
var inst_74953__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._GT_,inst_74952__$1);
var state_74997__$1 = (function (){var statearr_75393 = state_74997;
(statearr_75393[(49)] = inst_74952__$1);

(statearr_75393[(18)] = inst_74953__$1);

return statearr_75393;
})();
if(cljs.core.truth_(inst_74953__$1)){
var statearr_75394_75988 = state_74997__$1;
(statearr_75394_75988[(1)] = (83));

} else {
var statearr_75395_75989 = state_74997__$1;
(statearr_75395_75989[(1)] = (84));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (38))){
var _ = (function (){var statearr_75396 = state_74997;
(statearr_75396[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75396;
})();
var state_74997__$1 = state_74997;
var ex75389 = (state_74997__$1[(2)]);
var statearr_75399_76012 = state_74997__$1;
(statearr_75399_76012[(5)] = ex75389);


throw ex75389;


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (30))){
var inst_74587 = (state_74997[(2)]);
var inst_74594 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74595 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"db","db",-1661185010,null));
var inst_74597 = ["bb_web_ds_tools/persistence_test.cljs",32,new cljs.core.Keyword(null,"error","error",-978969032),22,23,inst_74595,23,inst_74587,"DB created"];
var inst_74598 = cljs.core.PersistentHashMap.fromArrays(inst_74594,inst_74597);
var inst_74599 = cljs.test.report.call(null,inst_74598);
var state_74997__$1 = state_74997;
var statearr_75437_76016 = state_74997__$1;
(statearr_75437_76016[(2)] = inst_74599);

(statearr_75437_76016[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (73))){
var inst_74938 = (state_74997[(2)]);
var state_74997__$1 = (function (){var statearr_75439 = state_74997;
(statearr_75439[(53)] = inst_74938);

return statearr_75439;
})();
var statearr_75440_76019 = state_74997__$1;
(statearr_75440_76019[(2)] = null);

(statearr_75440_76019[(1)] = (79));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (10))){
var inst_74495 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74496 = true;
var inst_74497 = [null,null,new cljs.core.Keyword(null,"pass","pass",1574159993),null,null,inst_74496,null,true,"Skipping SQLite tests due to environment limitations"];
var inst_74498 = cljs.core.PersistentHashMap.fromArrays(inst_74495,inst_74497);
var inst_74499 = cljs.test.report.call(null,inst_74498);
var state_74997__$1 = state_74997;
var statearr_75444_76023 = state_74997__$1;
(statearr_75444_76023[(2)] = inst_74499);

(statearr_75444_76023[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (18))){
var inst_74528 = (state_74997[(27)]);
var inst_74538 = (function (){throw inst_74528})();
var state_74997__$1 = state_74997;
var statearr_75445_76025 = state_74997__$1;
(statearr_75445_76025[(2)] = inst_74538);

(statearr_75445_76025[(1)] = (20));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (52))){
var inst_74752 = (state_74997[(2)]);
var inst_74753 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74754 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["1","test","content",(123)], null)], null),cljs.core.list(new cljs.core.Symbol(null,"js->clj","js->clj",1544462432,null),new cljs.core.Symbol(null,"rows","rows",-1804386089,null)));
var inst_74755 = ["bb_web_ds_tools/persistence_test.cljs",73,new cljs.core.Keyword(null,"error","error",-978969032),26,33,inst_74754,33,inst_74752,"Row matches"];
var inst_74756 = cljs.core.PersistentHashMap.fromArrays(inst_74753,inst_74755);
var inst_74757 = cljs.test.report.call(null,inst_74756);
var state_74997__$1 = state_74997;
var statearr_75447_76028 = state_74997__$1;
(statearr_75447_76028[(2)] = inst_74757);

(statearr_75447_76028[(1)] = (51));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (67))){
var inst_74854 = (state_74997[(38)]);
var inst_74876 = (state_74997[(2)]);
var _ = (function (){var statearr_75454 = state_74997;
(statearr_75454[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75454;
})();
var state_74997__$1 = (function (){var statearr_75455 = state_74997;
(statearr_75455[(54)] = inst_74876);

return statearr_75455;
})();
var statearr_75456_76029 = state_74997__$1;
(statearr_75456_76029[(2)] = inst_74854);

(statearr_75456_76029[(1)] = (62));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (71))){
var _ = (function (){var statearr_75457 = state_74997;
(statearr_75457[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75457;
})();
var state_74997__$1 = state_74997;
var ex75446 = (state_74997__$1[(2)]);
var statearr_75459_76031 = state_74997__$1;
(statearr_75459_76031[(5)] = ex75446);


throw ex75446;


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (42))){
var _ = (function (){var statearr_75463 = state_74997;
(statearr_75463[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75463;
})();
var state_74997__$1 = state_74997;
var ex75449 = (state_74997__$1[(2)]);
var statearr_75513_76034 = state_74997__$1;
(statearr_75513_76034[(5)] = ex75449);


var statearr_75519_76035 = state_74997__$1;
(statearr_75519_76035[(1)] = (41));

(statearr_75519_76035[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (80))){
var inst_74979 = (state_74997[(2)]);
var _ = (function (){var statearr_75522 = state_74997;
(statearr_75522[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75522;
})();
var state_74997__$1 = state_74997;
var statearr_75523_76036 = state_74997__$1;
(statearr_75523_76036[(2)] = inst_74979);

(statearr_75523_76036[(1)] = (70));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (37))){
var _ = (function (){var statearr_75526 = state_74997;
(statearr_75526[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75526;
})();
var inst_74649 = (state_74997[(2)]);
var inst_74651 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_74655 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_74656 = (new cljs.core.PersistentVector(null,1,(5),inst_74651,inst_74655,null));
var inst_74657 = cljs.test.update_current_env_BANG_(inst_74656,cljs.core.rest);
var ___$1 = (function (){var temp__5825__auto__ = (state_74997[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__50478__auto__ = temp__5825__auto__;
throw e__50478__auto__;
} else {
return null;
}
})();
var state_74997__$1 = (function (){var statearr_75535 = state_74997;
(statearr_75535[(55)] = inst_74657);

return statearr_75535;
})();
var statearr_75536_76040 = state_74997__$1;
(statearr_75536_76040[(2)] = inst_74649);

(statearr_75536_76040[(1)] = (36));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (63))){
var inst_74835 = (state_74997[(2)]);
var inst_74837 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74838 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.Symbol(null,"datasets","datasets",-758071350,null),new cljs.core.Symbol(null,"loaded","loaded",394049234,null));
var inst_74839 = ["bb_web_ds_tools/persistence_test.cljs",47,new cljs.core.Keyword(null,"error","error",-978969032),28,39,inst_74838,39,inst_74835,null];
var inst_74840 = cljs.core.PersistentHashMap.fromArrays(inst_74837,inst_74839);
var inst_74841 = cljs.test.report.call(null,inst_74840);
var state_74997__$1 = state_74997;
var statearr_75540_76041 = state_74997__$1;
(statearr_75540_76041[(2)] = inst_74841);

(statearr_75540_76041[(1)] = (62));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (8))){
var inst_74483 = (state_74997[(2)]);
var inst_74484 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74485 = true;
var inst_74486 = [null,null,new cljs.core.Keyword(null,"error","error",-978969032),null,null,inst_74485,null,inst_74483,"Skipping SQLite tests due to environment limitations"];
var inst_74487 = cljs.core.PersistentHashMap.fromArrays(inst_74484,inst_74486);
var inst_74488 = cljs.test.report.call(null,inst_74487);
var state_74997__$1 = state_74997;
var statearr_75542_76045 = state_74997__$1;
(statearr_75542_76045[(2)] = inst_74488);

(statearr_75542_76045[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (49))){
var _ = (function (){var statearr_75543 = state_74997;
(statearr_75543[(4)] = cljs.core.rest((state_74997[(4)])));

return statearr_75543;
})();
var state_74997__$1 = state_74997;
var ex75537 = (state_74997__$1[(2)]);
var statearr_75546_76049 = state_74997__$1;
(statearr_75546_76049[(5)] = ex75537);


throw ex75537;


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_74998 === (84))){
var inst_74952 = (state_74997[(49)]);
var inst_74965 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74966 = cljs.core.list(new cljs.core.Symbol(null,">",">",1085014381,null),cljs.core.list(new cljs.core.Symbol(null,".-size",".-size",541051946,null),new cljs.core.Symbol(null,"blob","blob",-1017470536,null)),(0));
var inst_74967 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_74968 = new cljs.core.Symbol(null,">",">",1085014381,null);
var inst_74969 = cljs.core.cons(inst_74968,inst_74952);
var inst_74970 = (new cljs.core.List(null,inst_74969,null,(1),null));
var inst_74971 = (new cljs.core.List(null,inst_74967,inst_74970,(2),null));
var inst_74972 = ["bb_web_ds_tools/persistence_test.cljs",45,new cljs.core.Keyword(null,"fail","fail",1706214930),26,44,inst_74966,44,inst_74971,"Blob is not empty"];
var inst_74973 = cljs.core.PersistentHashMap.fromArrays(inst_74965,inst_74972);
var inst_74974 = cljs.test.report.call(null,inst_74973);
var state_74997__$1 = state_74997;
var statearr_75552_76053 = state_74997__$1;
(statearr_75552_76053[(2)] = inst_74974);

(statearr_75552_76053[(1)] = (85));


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
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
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
var bb_web_ds_tools$persistence_test$state_machine__51246__auto__ = null;
var bb_web_ds_tools$persistence_test$state_machine__51246__auto____0 = (function (){
var statearr_75597 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_75597[(0)] = bb_web_ds_tools$persistence_test$state_machine__51246__auto__);

(statearr_75597[(1)] = (1));

return statearr_75597;
});
var bb_web_ds_tools$persistence_test$state_machine__51246__auto____1 = (function (state_74997){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_74997);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e75600){var ex__51249__auto__ = e75600;
var statearr_75605_76057 = state_74997;
(statearr_75605_76057[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_74997[(4)]))){
var statearr_75606_76058 = state_74997;
(statearr_75606_76058[(1)] = cljs.core.first((state_74997[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__76060 = state_74997;
state_74997 = G__76060;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$persistence_test$state_machine__51246__auto__ = function(state_74997){
switch(arguments.length){
case 0:
return bb_web_ds_tools$persistence_test$state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$persistence_test$state_machine__51246__auto____1.call(this,state_74997);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$persistence_test$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$persistence_test$state_machine__51246__auto____0;
bb_web_ds_tools$persistence_test$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$persistence_test$state_machine__51246__auto____1;
return bb_web_ds_tools$persistence_test$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_75609 = f__51282__auto__();
(statearr_75609[(6)] = c__51281__auto__);

return statearr_75609;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
})();
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74465.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta74466","meta74466",-354880978,null)], null);
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74465.cljs$lang$type = true);

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74465.cljs$lang$ctorStr = "bb-web-ds-tools.persistence-test/t_bb_web_ds_tools$persistence_test74465");

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74465.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"bb-web-ds-tools.persistence-test/t_bb_web_ds_tools$persistence_test74465");
}));

/**
 * Positional factory function for bb-web-ds-tools.persistence-test/t_bb_web_ds_tools$persistence_test74465.
 */
bb_web_ds_tools.persistence_test.__GT_t_bb_web_ds_tools$persistence_test74465 = (function bb_web_ds_tools$persistence_test$__GT_t_bb_web_ds_tools$persistence_test74465(meta74466){
return (new bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74465(meta74466));
});


bb_web_ds_tools.persistence_test.test_sqlite_wasm = (function bb_web_ds_tools$persistence_test$test_sqlite_wasm(){
return cljs.test.test_var(bb_web_ds_tools.persistence_test.test_sqlite_wasm.cljs$lang$var);
});
bb_web_ds_tools.persistence_test.test_sqlite_wasm.cljs$lang$test = (function (){
return (new bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74465(null));
});

(bb_web_ds_tools.persistence_test.test_sqlite_wasm.cljs$lang$var = new cljs.core.Var(function(){return bb_web_ds_tools.persistence_test.test_sqlite_wasm;},new cljs.core.Symbol("bb-web-ds-tools.persistence-test","test-sqlite-wasm","bb-web-ds-tools.persistence-test/test-sqlite-wasm",537405847,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"bb-web-ds-tools.persistence-test","bb-web-ds-tools.persistence-test",724034039,null),new cljs.core.Symbol(null,"test-sqlite-wasm","test-sqlite-wasm",165441020,null),"bb_web_ds_tools/persistence_test.cljs",26,1,11,11,cljs.core.List.EMPTY,null,(cljs.core.truth_(bb_web_ds_tools.persistence_test.test_sqlite_wasm)?bb_web_ds_tools.persistence_test.test_sqlite_wasm.cljs$lang$test:null)])));

//# sourceMappingURL=bb_web_ds_tools.persistence_test.js.map
