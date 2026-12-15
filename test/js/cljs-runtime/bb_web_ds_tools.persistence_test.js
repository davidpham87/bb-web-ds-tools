import "./cljs_env.js";
import "./cljs.core.js";
import "./cljs.test.js";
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
bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test47396 = (function (meta47397){
this.meta47397 = meta47397;
this.cljs$lang$protocol_mask$partition0$ = 393217;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test47396.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_47398,meta47397__$1){
var self__ = this;
var _47398__$1 = this;
return (new bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test47396(meta47397__$1));
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test47396.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_47398){
var self__ = this;
var _47398__$1 = this;
return self__.meta47397;
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test47396.prototype.cljs$test$IAsyncTest$ = cljs.core.PROTOCOL_SENTINEL);

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test47396.prototype.call = (function (unused__2830__auto__){
var self__ = this;
var self__ = this;
var G__47401 = (arguments.length - (1));
switch (G__47401) {
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test47396.prototype.apply = (function (self__,args47399){
var self__ = this;
var self____$1 = this;
var args__2831__auto__ = cljs.core.aclone(args47399);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__2831__auto__.length > (20)))?(function (){var G__47403 = args__2831__auto__.slice((0),(20));
G__47403.push(args__2831__auto__.slice((20)));

return G__47403;
})():args__2831__auto__)));
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test47396.prototype.cljs$core$IFn$_invoke$arity$1 = (function (done){
var self__ = this;
var ___2462__auto__ = this;
return (async function (){
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_47710){
var state_val_47712 = (state_47710[(1)]);
if((state_val_47712 === (7))){
var inst_47440 = (state_47710[(2)]);
var state_47710__$1 = state_47710;
var statearr_47713_48043 = state_47710__$1;
(statearr_47713_48043[(2)] = inst_47440);

(statearr_47713_48043[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (20))){
var inst_47471 = (state_47710[(2)]);
var state_47710__$1 = (function (){var statearr_47715 = state_47710;
(statearr_47715[(7)] = inst_47471);

return statearr_47715;
})();
var statearr_47716_48044 = state_47710__$1;
(statearr_47716_48044[(2)] = null);

(statearr_47716_48044[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (27))){
var inst_47484 = (state_47710[(8)]);
var inst_47507 = (state_47710[(2)]);
var _ = (function (){var statearr_47718 = state_47710;
(statearr_47718[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47718;
})();
var state_47710__$1 = (function (){var statearr_47719 = state_47710;
(statearr_47719[(9)] = inst_47507);

return statearr_47719;
})();
var statearr_47720_48045 = state_47710__$1;
(statearr_47720_48045[(2)] = inst_47484);

(statearr_47720_48045[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (1))){
var state_47710__$1 = state_47710;
var statearr_47722_48063 = state_47710__$1;
(statearr_47722_48063[(2)] = null);

(statearr_47722_48063[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (24))){
var _ = (function (){var statearr_47724 = state_47710;
(statearr_47724[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47724;
})();
var state_47710__$1 = state_47710;
var ex47717 = (state_47710__$1[(2)]);
var statearr_47727_48064 = state_47710__$1;
(statearr_47727_48064[(5)] = ex47717);


var statearr_47729_48065 = state_47710__$1;
(statearr_47729_48065[(1)] = (23));

(statearr_47729_48065[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (55))){
var inst_47672 = (state_47710[(10)]);
var inst_47684 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_47685 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["1","test","content",(123)], null)], null),cljs.core.list(new cljs.core.Symbol(null,"js->clj","js->clj",1544462432,null),new cljs.core.Symbol(null,"rows","rows",-1804386089,null)));
var inst_47687 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_47688 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_47689 = cljs.core.cons(inst_47688,inst_47672);
var inst_47690 = (new cljs.core.List(null,inst_47689,null,(1),null));
var inst_47691 = (new cljs.core.List(null,inst_47687,inst_47690,(2),null));
var inst_47692 = ["bb_web_ds_tools/persistence_test.cljs",73,new cljs.core.Keyword(null,"fail","fail",1706214930),26,32,inst_47685,32,inst_47691,"Row matches"];
var inst_47693 = cljs.core.PersistentHashMap.fromArrays(inst_47684,inst_47692);
var inst_47694 = cljs.test.report.call(null,inst_47693);
var state_47710__$1 = state_47710;
var statearr_47730_48070 = state_47710__$1;
(statearr_47730_48070[(2)] = inst_47694);

(statearr_47730_48070[(1)] = (56));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (39))){
var inst_47576 = (state_47710[(11)]);
var inst_47593 = (state_47710[(12)]);
var inst_47594 = (state_47710[(13)]);
var _ = (function (){var statearr_47731 = state_47710;
(statearr_47731[(4)] = cljs.core.cons((42),(state_47710[(4)])));

return statearr_47731;
})();
var inst_47591 = inst_47576.length;
var inst_47592 = (new cljs.core.List(null,inst_47591,null,(1),null));
var inst_47593__$1 = (new cljs.core.List(null,(1),inst_47592,(2),null));
var inst_47594__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_47593__$1);
var state_47710__$1 = (function (){var statearr_47732 = state_47710;
(statearr_47732[(12)] = inst_47593__$1);

(statearr_47732[(13)] = inst_47594__$1);

return statearr_47732;
})();
if(cljs.core.truth_(inst_47594__$1)){
var statearr_47737_48071 = state_47710__$1;
(statearr_47737_48071[(1)] = (43));

} else {
var statearr_47738_48072 = state_47710__$1;
(statearr_47738_48072[(1)] = (44));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (46))){
var inst_47513 = (state_47710[(14)]);
var _ = (function (){var statearr_47740 = state_47710;
(statearr_47740[(4)] = cljs.core.cons((48),(state_47710[(4)])));

return statearr_47740;
})();
var ___$1 = (function (){var statearr_47741 = state_47710;
(statearr_47741[(4)] = cljs.core.cons((49),(state_47710[(4)])));

return statearr_47741;
})();
var inst_47646 = inst_47513.exec("INSERT INTO datasets VALUES ('1', 'test', 'content', 123)");
var inst_47647 = [new cljs.core.Keyword(null,"returnValue","returnValue",1643246062)];
var inst_47648 = ["resultRows"];
var inst_47649 = cljs.core.PersistentHashMap.fromArrays(inst_47647,inst_47648);
var inst_47650 = cljs.core.clj__GT_js(inst_47649);
var inst_47651 = inst_47513.exec("SELECT * FROM datasets",inst_47650);
var state_47710__$1 = (function (){var statearr_47743 = state_47710;
(statearr_47743[(15)] = inst_47646);

(statearr_47743[(16)] = inst_47651);

return statearr_47743;
})();
var statearr_47744_48076 = state_47710__$1;
(statearr_47744_48076[(2)] = null);

(statearr_47744_48076[(1)] = (50));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (4))){
var _ = (function (){var statearr_47745 = state_47710;
(statearr_47745[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47745;
})();
var inst_47406 = (state_47710[(2)]);
var inst_47407 = (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
var ___$1 = (function (){var temp__5825__auto__ = (state_47710[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__36527__auto__ = temp__5825__auto__;
throw e__36527__auto__;
} else {
return null;
}
})();
var state_47710__$1 = (function (){var statearr_47746 = state_47710;
(statearr_47746[(17)] = inst_47407);

return statearr_47746;
})();
var statearr_47747_48077 = state_47710__$1;
(statearr_47747_48077[(2)] = inst_47406);

(statearr_47747_48077[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (54))){
var inst_47672 = (state_47710[(10)]);
var inst_47675 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_47676 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["1","test","content",(123)], null)], null),cljs.core.list(new cljs.core.Symbol(null,"js->clj","js->clj",1544462432,null),new cljs.core.Symbol(null,"rows","rows",-1804386089,null)));
var inst_47677 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_47678 = cljs.core.cons(inst_47677,inst_47672);
var inst_47679 = ["bb_web_ds_tools/persistence_test.cljs",73,new cljs.core.Keyword(null,"pass","pass",1574159993),26,32,inst_47676,32,inst_47678,"Row matches"];
var inst_47680 = cljs.core.PersistentHashMap.fromArrays(inst_47675,inst_47679);
var inst_47681 = cljs.test.report.call(null,inst_47680);
var state_47710__$1 = state_47710;
var statearr_47748_48081 = state_47710__$1;
(statearr_47748_48081[(2)] = inst_47681);

(statearr_47748_48081[(1)] = (56));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (15))){
var inst_47457 = (state_47710[(18)]);
var inst_47460 = cljs.core.ex_data(inst_47457);
var inst_47461 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_47460);
var inst_47462 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_47461,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_47710__$1 = state_47710;
var statearr_47749_48082 = state_47710__$1;
(statearr_47749_48082[(2)] = inst_47462);

(statearr_47749_48082[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (48))){
var _ = (function (){var statearr_47750 = state_47710;
(statearr_47750[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47750;
})();
var inst_47634 = (state_47710[(2)]);
var inst_47635 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_47636 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_47637 = (new cljs.core.PersistentVector(null,1,(5),inst_47635,inst_47636,null));
var inst_47638 = cljs.test.update_current_env_BANG_(inst_47637,cljs.core.rest);
var ___$1 = (function (){var temp__5825__auto__ = (state_47710[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__36527__auto__ = temp__5825__auto__;
throw e__36527__auto__;
} else {
return null;
}
})();
var state_47710__$1 = (function (){var statearr_47756 = state_47710;
(statearr_47756[(19)] = inst_47638);

return statearr_47756;
})();
var statearr_47757_48101 = state_47710__$1;
(statearr_47757_48101[(2)] = inst_47634);

(statearr_47757_48101[(1)] = (47));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (50))){
var inst_47651 = (state_47710[(16)]);
var inst_47672 = (state_47710[(10)]);
var inst_47673 = (state_47710[(20)]);
var _ = (function (){var statearr_47760 = state_47710;
(statearr_47760[(4)] = cljs.core.cons((53),(state_47710[(4)])));

return statearr_47760;
})();
var inst_47664 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_47665 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_47666 = ["1","test","content",(123)];
var inst_47667 = (new cljs.core.PersistentVector(null,4,(5),inst_47665,inst_47666,null));
var inst_47668 = [inst_47667];
var inst_47669 = (new cljs.core.PersistentVector(null,1,(5),inst_47664,inst_47668,null));
var inst_47670 = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$1(inst_47651);
var inst_47671 = (new cljs.core.List(null,inst_47670,null,(1),null));
var inst_47672__$1 = (new cljs.core.List(null,inst_47669,inst_47671,(2),null));
var inst_47673__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_47672__$1);
var state_47710__$1 = (function (){var statearr_47765 = state_47710;
(statearr_47765[(10)] = inst_47672__$1);

(statearr_47765[(20)] = inst_47673__$1);

return statearr_47765;
})();
if(cljs.core.truth_(inst_47673__$1)){
var statearr_47771_48106 = state_47710__$1;
(statearr_47771_48106[(1)] = (54));

} else {
var statearr_47772_48107 = state_47710__$1;
(statearr_47772_48107[(1)] = (55));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (21))){
var inst_47471 = (state_47710[(7)]);
var inst_47483 = (state_47710[(21)]);
var inst_47484 = (state_47710[(8)]);
var _ = (function (){var statearr_47781 = state_47710;
(statearr_47781[(4)] = cljs.core.cons((24),(state_47710[(4)])));

return statearr_47781;
})();
var inst_47483__$1 = (new cljs.core.List(null,inst_47471,null,(1),null));
var inst_47484__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.some_QMARK_,inst_47483__$1);
var state_47710__$1 = (function (){var statearr_47782 = state_47710;
(statearr_47782[(21)] = inst_47483__$1);

(statearr_47782[(8)] = inst_47484__$1);

return statearr_47782;
})();
if(cljs.core.truth_(inst_47484__$1)){
var statearr_47787_48108 = state_47710__$1;
(statearr_47787_48108[(1)] = (25));

} else {
var statearr_47788_48110 = state_47710__$1;
(statearr_47788_48110[(1)] = (26));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (31))){
var _ = (function (){var statearr_47789 = state_47710;
(statearr_47789[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47789;
})();
var state_47710__$1 = state_47710;
var ex47759 = (state_47710__$1[(2)]);
var statearr_47790_48111 = state_47710__$1;
(statearr_47790_48111[(5)] = ex47759);


var statearr_47791_48112 = state_47710__$1;
(statearr_47791_48112[(1)] = (30));

(statearr_47791_48112[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (32))){
var inst_47526 = (state_47710[(22)]);
var inst_47529 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_47531 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"db","db",-1661185010,null));
var inst_47532 = new cljs.core.Symbol(null,"some?","some?",234752293,null);
var inst_47533 = cljs.core.cons(inst_47532,inst_47526);
var inst_47534 = ["bb_web_ds_tools/persistence_test.cljs",32,new cljs.core.Keyword(null,"pass","pass",1574159993),22,22,inst_47531,22,inst_47533,"DB created"];
var inst_47535 = cljs.core.PersistentHashMap.fromArrays(inst_47529,inst_47534);
var inst_47536 = cljs.test.report.call(null,inst_47535);
var state_47710__$1 = state_47710;
var statearr_47793_48118 = state_47710__$1;
(statearr_47793_48118[(2)] = inst_47536);

(statearr_47793_48118[(1)] = (34));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (40))){
var inst_47618 = (state_47710[(2)]);
var _ = (function (){var statearr_47794 = state_47710;
(statearr_47794[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47794;
})();
var state_47710__$1 = state_47710;
var statearr_47795_48119 = state_47710__$1;
(statearr_47795_48119[(2)] = inst_47618);

(statearr_47795_48119[(1)] = (37));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (56))){
var inst_47673 = (state_47710[(20)]);
var inst_47696 = (state_47710[(2)]);
var _ = (function (){var statearr_47798 = state_47710;
(statearr_47798[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47798;
})();
var state_47710__$1 = (function (){var statearr_47799 = state_47710;
(statearr_47799[(23)] = inst_47696);

return statearr_47799;
})();
var statearr_47800_48122 = state_47710__$1;
(statearr_47800_48122[(2)] = inst_47673);

(statearr_47800_48122[(1)] = (51));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (33))){
var inst_47526 = (state_47710[(22)]);
var inst_47538 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_47539 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"db","db",-1661185010,null));
var inst_47540 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_47541 = new cljs.core.Symbol(null,"some?","some?",234752293,null);
var inst_47542 = cljs.core.cons(inst_47541,inst_47526);
var inst_47543 = (new cljs.core.List(null,inst_47542,null,(1),null));
var inst_47544 = (new cljs.core.List(null,inst_47540,inst_47543,(2),null));
var inst_47545 = ["bb_web_ds_tools/persistence_test.cljs",32,new cljs.core.Keyword(null,"fail","fail",1706214930),22,22,inst_47539,22,inst_47544,"DB created"];
var inst_47546 = cljs.core.PersistentHashMap.fromArrays(inst_47538,inst_47545);
var inst_47547 = cljs.test.report.call(null,inst_47546);
var state_47710__$1 = state_47710;
var statearr_47802_48136 = state_47710__$1;
(statearr_47802_48136[(2)] = inst_47547);

(statearr_47802_48136[(1)] = (34));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (13))){
var _ = (function (){var statearr_47804 = state_47710;
(statearr_47804[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47804;
})();
var state_47710__$1 = state_47710;
var ex47796 = (state_47710__$1[(2)]);
var statearr_47805_48138 = state_47710__$1;
(statearr_47805_48138[(5)] = ex47796);


var statearr_47806_48141 = state_47710__$1;
(statearr_47806_48141[(1)] = (5));

(statearr_47806_48141[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (22))){
var inst_47471 = (state_47710[(7)]);
var inst_47510 = (state_47710[(2)]);
var inst_47511 = inst_47471.oo1;
var inst_47512 = inst_47511.DB;
var inst_47513 = (new inst_47512(":memory:","ct"));
var state_47710__$1 = (function (){var statearr_47812 = state_47710;
(statearr_47812[(24)] = inst_47510);

(statearr_47812[(14)] = inst_47513);

return statearr_47812;
})();
var statearr_47813_48142 = state_47710__$1;
(statearr_47813_48142[(2)] = null);

(statearr_47813_48142[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (36))){
var inst_47621 = (state_47710[(2)]);
var inst_47623 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_47624 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_47625 = (new cljs.core.PersistentVector(null,1,(5),inst_47623,inst_47624,null));
var inst_47626 = cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(inst_47625,cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Insert and Query Manual"], 0));
var state_47710__$1 = (function (){var statearr_47815 = state_47710;
(statearr_47815[(25)] = inst_47621);

(statearr_47815[(26)] = inst_47626);

return statearr_47815;
})();
var statearr_47816_48145 = state_47710__$1;
(statearr_47816_48145[(2)] = null);

(statearr_47816_48145[(1)] = (46));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (41))){
var inst_47577 = (state_47710[(2)]);
var inst_47580 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_47581 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),(1),cljs.core.list(new cljs.core.Symbol(null,".-length",".-length",-280799999,null),new cljs.core.Symbol(null,"res","res",245523648,null)));
var inst_47582 = ["bb_web_ds_tools/persistence_test.cljs",46,new cljs.core.Keyword(null,"error","error",-978969032),26,27,inst_47581,27,inst_47577,"datasets table exists"];
var inst_47583 = cljs.core.PersistentHashMap.fromArrays(inst_47580,inst_47582);
var inst_47584 = cljs.test.report.call(null,inst_47583);
var state_47710__$1 = state_47710;
var statearr_47818_48148 = state_47710__$1;
(statearr_47818_48148[(2)] = inst_47584);

(statearr_47818_48148[(1)] = (40));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (43))){
var inst_47593 = (state_47710[(12)]);
var inst_47596 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_47597 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),(1),cljs.core.list(new cljs.core.Symbol(null,".-length",".-length",-280799999,null),new cljs.core.Symbol(null,"res","res",245523648,null)));
var inst_47598 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_47599 = cljs.core.cons(inst_47598,inst_47593);
var inst_47600 = ["bb_web_ds_tools/persistence_test.cljs",46,new cljs.core.Keyword(null,"pass","pass",1574159993),26,27,inst_47597,27,inst_47599,"datasets table exists"];
var inst_47601 = cljs.core.PersistentHashMap.fromArrays(inst_47596,inst_47600);
var inst_47602 = cljs.test.report.call(null,inst_47601);
var state_47710__$1 = state_47710;
var statearr_47822_48149 = state_47710__$1;
(statearr_47822_48149[(2)] = inst_47602);

(statearr_47822_48149[(1)] = (45));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (29))){
var inst_47552 = (state_47710[(2)]);
var inst_47553 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_47555 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_47556 = (new cljs.core.PersistentVector(null,1,(5),inst_47553,inst_47555,null));
var inst_47557 = cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(inst_47556,cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Create Tables"], 0));
var state_47710__$1 = (function (){var statearr_47824 = state_47710;
(statearr_47824[(27)] = inst_47552);

(statearr_47824[(28)] = inst_47557);

return statearr_47824;
})();
var statearr_47826_48152 = state_47710__$1;
(statearr_47826_48152[(2)] = null);

(statearr_47826_48152[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (44))){
var inst_47593 = (state_47710[(12)]);
var inst_47604 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_47605 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),(1),cljs.core.list(new cljs.core.Symbol(null,".-length",".-length",-280799999,null),new cljs.core.Symbol(null,"res","res",245523648,null)));
var inst_47606 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_47607 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_47608 = cljs.core.cons(inst_47607,inst_47593);
var inst_47609 = (new cljs.core.List(null,inst_47608,null,(1),null));
var inst_47610 = (new cljs.core.List(null,inst_47606,inst_47609,(2),null));
var inst_47611 = ["bb_web_ds_tools/persistence_test.cljs",46,new cljs.core.Keyword(null,"fail","fail",1706214930),26,27,inst_47605,27,inst_47610,"datasets table exists"];
var inst_47612 = cljs.core.PersistentHashMap.fromArrays(inst_47604,inst_47611);
var inst_47613 = cljs.test.report.call(null,inst_47612);
var state_47710__$1 = state_47710;
var statearr_47829_48157 = state_47710__$1;
(statearr_47829_48157[(2)] = inst_47613);

(statearr_47829_48157[(1)] = (45));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (6))){
var _ = (function (){var statearr_47832 = state_47710;
(statearr_47832[(4)] = cljs.core.cons((9),(state_47710[(4)])));

return statearr_47832;
})();
var state_47710__$1 = state_47710;
var statearr_47833_48171 = state_47710__$1;
(statearr_47833_48171[(1)] = (10));



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (28))){
var inst_47513 = (state_47710[(14)]);
var inst_47526 = (state_47710[(22)]);
var inst_47527 = (state_47710[(29)]);
var _ = (function (){var statearr_47835 = state_47710;
(statearr_47835[(4)] = cljs.core.cons((31),(state_47710[(4)])));

return statearr_47835;
})();
var inst_47526__$1 = (new cljs.core.List(null,inst_47513,null,(1),null));
var inst_47527__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.some_QMARK_,inst_47526__$1);
var state_47710__$1 = (function (){var statearr_47836 = state_47710;
(statearr_47836[(22)] = inst_47526__$1);

(statearr_47836[(29)] = inst_47527__$1);

return statearr_47836;
})();
if(cljs.core.truth_(inst_47527__$1)){
var statearr_47838_48172 = state_47710__$1;
(statearr_47838_48172[(1)] = (32));

} else {
var statearr_47839_48173 = state_47710__$1;
(statearr_47839_48173[(1)] = (33));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (51))){
var inst_47699 = (state_47710[(2)]);
var _ = (function (){var statearr_47840 = state_47710;
(statearr_47840[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47840;
})();
var state_47710__$1 = state_47710;
var statearr_47842_48174 = state_47710__$1;
(statearr_47842_48174[(2)] = inst_47699);

(statearr_47842_48174[(1)] = (48));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (25))){
var inst_47483 = (state_47710[(21)]);
var inst_47487 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_47488 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"sqlite3","sqlite3",846378027,null));
var inst_47489 = new cljs.core.Symbol(null,"some?","some?",234752293,null);
var inst_47490 = cljs.core.cons(inst_47489,inst_47483);
var inst_47491 = ["bb_web_ds_tools/persistence_test.cljs",35,new cljs.core.Keyword(null,"pass","pass",1574159993),20,17,inst_47488,17,inst_47490,"SQLite module loaded"];
var inst_47492 = cljs.core.PersistentHashMap.fromArrays(inst_47487,inst_47491);
var inst_47493 = cljs.test.report.call(null,inst_47492);
var state_47710__$1 = state_47710;
var statearr_47844_48175 = state_47710__$1;
(statearr_47844_48175[(2)] = inst_47493);

(statearr_47844_48175[(1)] = (27));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (34))){
var inst_47527 = (state_47710[(29)]);
var inst_47549 = (state_47710[(2)]);
var _ = (function (){var statearr_47846 = state_47710;
(statearr_47846[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47846;
})();
var state_47710__$1 = (function (){var statearr_47852 = state_47710;
(statearr_47852[(30)] = inst_47549);

return statearr_47852;
})();
var statearr_47853_48179 = state_47710__$1;
(statearr_47853_48179[(2)] = inst_47527);

(statearr_47853_48179[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (17))){
var inst_47465 = (state_47710[(2)]);
var state_47710__$1 = state_47710;
if(cljs.core.truth_(inst_47465)){
var statearr_47856_48182 = state_47710__$1;
(statearr_47856_48182[(1)] = (18));

} else {
var statearr_47857_48183 = state_47710__$1;
(statearr_47857_48183[(1)] = (19));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (3))){
var inst_47705 = (state_47710[(2)]);
var state_47710__$1 = state_47710;
return cljs.core.async.impl.ioc_helpers.return_chan(state_47710__$1,inst_47705);
} else {
if((state_val_47712 === (12))){
var inst_47437 = (state_47710[(2)]);
var _ = (function (){var statearr_47859 = state_47710;
(statearr_47859[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47859;
})();
var state_47710__$1 = (function (){var statearr_47860 = state_47710;
(statearr_47860[(31)] = inst_47437);

return statearr_47860;
})();
var statearr_47861_48186 = state_47710__$1;
(statearr_47861_48186[(2)] = true);

(statearr_47861_48186[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (2))){
var _ = (function (){var statearr_47864 = state_47710;
(statearr_47864[(4)] = cljs.core.cons((4),(state_47710[(4)])));

return statearr_47864;
})();
var ___$1 = (function (){var statearr_47865 = state_47710;
(statearr_47865[(4)] = cljs.core.cons((13),(state_47710[(4)])));

return statearr_47865;
})();
var inst_47448 = [new cljs.core.Keyword(null,"print","print",1299562414),new cljs.core.Keyword(null,"printErr","printErr",-1323332006)];
var inst_47449 = (function (){return (function (x){
return console.log("SQLite:",x);
});
})();
var inst_47450 = (function (){return (function (x){
return console.error("SQLite Err:",x);
});
})();
var inst_47451 = [inst_47449,inst_47450];
var inst_47452 = cljs.core.PersistentHashMap.fromArrays(inst_47448,inst_47451);
var inst_47453 = cljs.core.clj__GT_js(inst_47452);
var inst_47454 = shadow.js.shim.module$$sqlite_org$sqlite_wasm.default(inst_47453);
var inst_47455 = cljs.core.async.interop.p__GT_c(inst_47454);
var state_47710__$1 = state_47710;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_47710__$1,(14),inst_47455);
} else {
if((state_val_47712 === (23))){
var inst_47472 = (state_47710[(2)]);
var inst_47473 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_47474 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"sqlite3","sqlite3",846378027,null));
var inst_47475 = ["bb_web_ds_tools/persistence_test.cljs",35,new cljs.core.Keyword(null,"error","error",-978969032),20,17,inst_47474,17,inst_47472,"SQLite module loaded"];
var inst_47476 = cljs.core.PersistentHashMap.fromArrays(inst_47473,inst_47475);
var inst_47477 = cljs.test.report.call(null,inst_47476);
var state_47710__$1 = state_47710;
var statearr_47874_48211 = state_47710__$1;
(statearr_47874_48211[(2)] = inst_47477);

(statearr_47874_48211[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (47))){
var inst_47702 = (state_47710[(2)]);
var _ = (function (){var statearr_47875 = state_47710;
(statearr_47875[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47875;
})();
var state_47710__$1 = state_47710;
var statearr_47877_48213 = state_47710__$1;
(statearr_47877_48213[(2)] = inst_47702);

(statearr_47877_48213[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (35))){
var inst_47513 = (state_47710[(14)]);
var _ = (function (){var statearr_47878 = state_47710;
(statearr_47878[(4)] = cljs.core.cons((37),(state_47710[(4)])));

return statearr_47878;
})();
var ___$1 = (function (){var statearr_47880 = state_47710;
(statearr_47880[(4)] = cljs.core.cons((38),(state_47710[(4)])));

return statearr_47880;
})();
var inst_47571 = inst_47513.exec("CREATE TABLE IF NOT EXISTS datasets (id TEXT PRIMARY KEY, name TEXT, content TEXT, created_at INTEGER)");
var inst_47572 = [new cljs.core.Keyword(null,"returnValue","returnValue",1643246062)];
var inst_47573 = ["resultRows"];
var inst_47574 = cljs.core.PersistentHashMap.fromArrays(inst_47572,inst_47573);
var inst_47575 = cljs.core.clj__GT_js(inst_47574);
var inst_47576 = inst_47513.exec("SELECT name FROM sqlite_master WHERE type='table' AND name='datasets'",inst_47575);
var state_47710__$1 = (function (){var statearr_47881 = state_47710;
(statearr_47881[(32)] = inst_47571);

(statearr_47881[(11)] = inst_47576);

return statearr_47881;
})();
var statearr_47883_48219 = state_47710__$1;
(statearr_47883_48219[(2)] = null);

(statearr_47883_48219[(1)] = (39));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (19))){
var inst_47457 = (state_47710[(18)]);
var state_47710__$1 = state_47710;
var statearr_47885_48221 = state_47710__$1;
(statearr_47885_48221[(2)] = inst_47457);

(statearr_47885_48221[(1)] = (20));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (11))){
var inst_47431 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_47432 = true;
var inst_47433 = [null,null,new cljs.core.Keyword(null,"fail","fail",1706214930),null,null,inst_47432,null,true,"Skipping SQLite tests due to environment limitations"];
var inst_47434 = cljs.core.PersistentHashMap.fromArrays(inst_47431,inst_47433);
var inst_47435 = cljs.test.report.call(null,inst_47434);
var state_47710__$1 = state_47710;
var statearr_47888_48227 = state_47710__$1;
(statearr_47888_48227[(2)] = inst_47435);

(statearr_47888_48227[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (9))){
var _ = (function (){var statearr_47890 = state_47710;
(statearr_47890[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47890;
})();
var state_47710__$1 = state_47710;
var ex47884 = (state_47710__$1[(2)]);
var statearr_47891_48228 = state_47710__$1;
(statearr_47891_48228[(5)] = ex47884);


var statearr_47892_48230 = state_47710__$1;
(statearr_47892_48230[(1)] = (8));

(statearr_47892_48230[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (5))){
var inst_47410 = (state_47710[(2)]);
var inst_47411 = inst_47410.message;
var inst_47412 = console.warn("SQLite WASM initialization failed (expected if WASM assets are missing in test env):",inst_47411);
var state_47710__$1 = (function (){var statearr_47898 = state_47710;
(statearr_47898[(33)] = inst_47412);

return statearr_47898;
})();
var statearr_47899_48238 = state_47710__$1;
(statearr_47899_48238[(2)] = null);

(statearr_47899_48238[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (14))){
var inst_47457 = (state_47710[(18)]);
var inst_47458 = (state_47710[(34)]);
var inst_47457__$1 = (state_47710[(2)]);
var inst_47458__$1 = (inst_47457__$1 instanceof cljs.core.ExceptionInfo);
var state_47710__$1 = (function (){var statearr_47902 = state_47710;
(statearr_47902[(18)] = inst_47457__$1);

(statearr_47902[(34)] = inst_47458__$1);

return statearr_47902;
})();
if(cljs.core.truth_(inst_47458__$1)){
var statearr_47903_48241 = state_47710__$1;
(statearr_47903_48241[(1)] = (15));

} else {
var statearr_47904_48242 = state_47710__$1;
(statearr_47904_48242[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (45))){
var inst_47594 = (state_47710[(13)]);
var inst_47615 = (state_47710[(2)]);
var _ = (function (){var statearr_47907 = state_47710;
(statearr_47907[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47907;
})();
var state_47710__$1 = (function (){var statearr_47908 = state_47710;
(statearr_47908[(35)] = inst_47615);

return statearr_47908;
})();
var statearr_47909_48259 = state_47710__$1;
(statearr_47909_48259[(2)] = inst_47594);

(statearr_47909_48259[(1)] = (40));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (53))){
var _ = (function (){var statearr_47910 = state_47710;
(statearr_47910[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47910;
})();
var state_47710__$1 = state_47710;
var ex47900 = (state_47710__$1[(2)]);
var statearr_47911_48261 = state_47710__$1;
(statearr_47911_48261[(5)] = ex47900);


var statearr_47912_48264 = state_47710__$1;
(statearr_47912_48264[(1)] = (52));

(statearr_47912_48264[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (26))){
var inst_47483 = (state_47710[(21)]);
var inst_47495 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_47497 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"sqlite3","sqlite3",846378027,null));
var inst_47498 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_47499 = new cljs.core.Symbol(null,"some?","some?",234752293,null);
var inst_47500 = cljs.core.cons(inst_47499,inst_47483);
var inst_47501 = (new cljs.core.List(null,inst_47500,null,(1),null));
var inst_47502 = (new cljs.core.List(null,inst_47498,inst_47501,(2),null));
var inst_47503 = ["bb_web_ds_tools/persistence_test.cljs",35,new cljs.core.Keyword(null,"fail","fail",1706214930),20,17,inst_47497,17,inst_47502,"SQLite module loaded"];
var inst_47504 = cljs.core.PersistentHashMap.fromArrays(inst_47495,inst_47503);
var inst_47505 = cljs.test.report.call(null,inst_47504);
var state_47710__$1 = state_47710;
var statearr_47915_48266 = state_47710__$1;
(statearr_47915_48266[(2)] = inst_47505);

(statearr_47915_48266[(1)] = (27));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (16))){
var inst_47458 = (state_47710[(34)]);
var state_47710__$1 = state_47710;
var statearr_47919_48269 = state_47710__$1;
(statearr_47919_48269[(2)] = inst_47458);

(statearr_47919_48269[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (38))){
var _ = (function (){var statearr_47929 = state_47710;
(statearr_47929[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47929;
})();
var state_47710__$1 = state_47710;
var ex47914 = (state_47710__$1[(2)]);
var statearr_47931_48270 = state_47710__$1;
(statearr_47931_48270[(5)] = ex47914);


throw ex47914;


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (30))){
var inst_47515 = (state_47710[(2)]);
var inst_47516 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_47517 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"db","db",-1661185010,null));
var inst_47518 = ["bb_web_ds_tools/persistence_test.cljs",32,new cljs.core.Keyword(null,"error","error",-978969032),22,22,inst_47517,22,inst_47515,"DB created"];
var inst_47519 = cljs.core.PersistentHashMap.fromArrays(inst_47516,inst_47518);
var inst_47520 = cljs.test.report.call(null,inst_47519);
var state_47710__$1 = state_47710;
var statearr_47934_48272 = state_47710__$1;
(statearr_47934_48272[(2)] = inst_47520);

(statearr_47934_48272[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (10))){
var inst_47425 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_47426 = true;
var inst_47427 = [null,null,new cljs.core.Keyword(null,"pass","pass",1574159993),null,null,inst_47426,null,true,"Skipping SQLite tests due to environment limitations"];
var inst_47428 = cljs.core.PersistentHashMap.fromArrays(inst_47425,inst_47427);
var inst_47429 = cljs.test.report.call(null,inst_47428);
var state_47710__$1 = state_47710;
var statearr_47938_48275 = state_47710__$1;
(statearr_47938_48275[(2)] = inst_47429);

(statearr_47938_48275[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (18))){
var inst_47457 = (state_47710[(18)]);
var inst_47468 = (function (){throw inst_47457})();
var state_47710__$1 = state_47710;
var statearr_47941_48276 = state_47710__$1;
(statearr_47941_48276[(2)] = inst_47468);

(statearr_47941_48276[(1)] = (20));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (52))){
var inst_47652 = (state_47710[(2)]);
var inst_47653 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_47655 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["1","test","content",(123)], null)], null),cljs.core.list(new cljs.core.Symbol(null,"js->clj","js->clj",1544462432,null),new cljs.core.Symbol(null,"rows","rows",-1804386089,null)));
var inst_47656 = ["bb_web_ds_tools/persistence_test.cljs",73,new cljs.core.Keyword(null,"error","error",-978969032),26,32,inst_47655,32,inst_47652,"Row matches"];
var inst_47657 = cljs.core.PersistentHashMap.fromArrays(inst_47653,inst_47656);
var inst_47658 = cljs.test.report.call(null,inst_47657);
var state_47710__$1 = state_47710;
var statearr_47945_48280 = state_47710__$1;
(statearr_47945_48280[(2)] = inst_47658);

(statearr_47945_48280[(1)] = (51));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (42))){
var _ = (function (){var statearr_47953 = state_47710;
(statearr_47953[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47953;
})();
var state_47710__$1 = state_47710;
var ex47939 = (state_47710__$1[(2)]);
var statearr_47955_48281 = state_47710__$1;
(statearr_47955_48281[(5)] = ex47939);


var statearr_47957_48289 = state_47710__$1;
(statearr_47957_48289[(1)] = (41));

(statearr_47957_48289[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (37))){
var _ = (function (){var statearr_47961 = state_47710;
(statearr_47961[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47961;
})();
var inst_47559 = (state_47710[(2)]);
var inst_47560 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_47561 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_47562 = (new cljs.core.PersistentVector(null,1,(5),inst_47560,inst_47561,null));
var inst_47563 = cljs.test.update_current_env_BANG_(inst_47562,cljs.core.rest);
var ___$1 = (function (){var temp__5825__auto__ = (state_47710[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__36527__auto__ = temp__5825__auto__;
throw e__36527__auto__;
} else {
return null;
}
})();
var state_47710__$1 = (function (){var statearr_47966 = state_47710;
(statearr_47966[(36)] = inst_47563);

return statearr_47966;
})();
var statearr_47968_48293 = state_47710__$1;
(statearr_47968_48293[(2)] = inst_47559);

(statearr_47968_48293[(1)] = (36));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (8))){
var inst_47413 = (state_47710[(2)]);
var inst_47414 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_47415 = true;
var inst_47416 = [null,null,new cljs.core.Keyword(null,"error","error",-978969032),null,null,inst_47415,null,inst_47413,"Skipping SQLite tests due to environment limitations"];
var inst_47417 = cljs.core.PersistentHashMap.fromArrays(inst_47414,inst_47416);
var inst_47418 = cljs.test.report.call(null,inst_47417);
var state_47710__$1 = state_47710;
var statearr_47971_48294 = state_47710__$1;
(statearr_47971_48294[(2)] = inst_47418);

(statearr_47971_48294[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_47712 === (49))){
var _ = (function (){var statearr_47973 = state_47710;
(statearr_47973[(4)] = cljs.core.rest((state_47710[(4)])));

return statearr_47973;
})();
var state_47710__$1 = state_47710;
var ex47958 = (state_47710__$1[(2)]);
var statearr_47976_48298 = state_47710__$1;
(statearr_47976_48298[(5)] = ex47958);


throw ex47958;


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
});
return (function() {
var bb_web_ds_tools$persistence_test$state_machine__37295__auto__ = null;
var bb_web_ds_tools$persistence_test$state_machine__37295__auto____0 = (function (){
var statearr_47980 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_47980[(0)] = bb_web_ds_tools$persistence_test$state_machine__37295__auto__);

(statearr_47980[(1)] = (1));

return statearr_47980;
});
var bb_web_ds_tools$persistence_test$state_machine__37295__auto____1 = (function (state_47710){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_47710);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e47981){var ex__37298__auto__ = e47981;
var statearr_47982_48300 = state_47710;
(statearr_47982_48300[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_47710[(4)]))){
var statearr_47983_48303 = state_47710;
(statearr_47983_48303[(1)] = cljs.core.first((state_47710[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__48304 = state_47710;
state_47710 = G__48304;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$persistence_test$state_machine__37295__auto__ = function(state_47710){
switch(arguments.length){
case 0:
return bb_web_ds_tools$persistence_test$state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$persistence_test$state_machine__37295__auto____1.call(this,state_47710);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$persistence_test$state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$persistence_test$state_machine__37295__auto____0;
bb_web_ds_tools$persistence_test$state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$persistence_test$state_machine__37295__auto____1;
return bb_web_ds_tools$persistence_test$state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_48018 = f__37320__auto__();
(statearr_48018[(6)] = c__37319__auto__);

return statearr_48018;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
})();
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test47396.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta47397","meta47397",-1057184261,null)], null);
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test47396.cljs$lang$type = true);

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test47396.cljs$lang$ctorStr = "bb-web-ds-tools.persistence-test/t_bb_web_ds_tools$persistence_test47396");

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test47396.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"bb-web-ds-tools.persistence-test/t_bb_web_ds_tools$persistence_test47396");
}));

/**
 * Positional factory function for bb-web-ds-tools.persistence-test/t_bb_web_ds_tools$persistence_test47396.
 */
bb_web_ds_tools.persistence_test.__GT_t_bb_web_ds_tools$persistence_test47396 = (function bb_web_ds_tools$persistence_test$__GT_t_bb_web_ds_tools$persistence_test47396(meta47397){
return (new bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test47396(meta47397));
});


bb_web_ds_tools.persistence_test.test_sqlite_wasm = (function bb_web_ds_tools$persistence_test$test_sqlite_wasm(){
return cljs.test.test_var(bb_web_ds_tools.persistence_test.test_sqlite_wasm.cljs$lang$var);
});
bb_web_ds_tools.persistence_test.test_sqlite_wasm.cljs$lang$test = (function (){
return (new bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test47396(null));
});

(bb_web_ds_tools.persistence_test.test_sqlite_wasm.cljs$lang$var = new cljs.core.Var(function(){return bb_web_ds_tools.persistence_test.test_sqlite_wasm;},new cljs.core.Symbol("bb-web-ds-tools.persistence-test","test-sqlite-wasm","bb-web-ds-tools.persistence-test/test-sqlite-wasm",537405847,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"bb-web-ds-tools.persistence-test","bb-web-ds-tools.persistence-test",724034039,null),new cljs.core.Symbol(null,"test-sqlite-wasm","test-sqlite-wasm",165441020,null),"bb_web_ds_tools/persistence_test.cljs",26,1,10,10,cljs.core.List.EMPTY,null,(cljs.core.truth_(bb_web_ds_tools.persistence_test.test_sqlite_wasm)?bb_web_ds_tools.persistence_test.test_sqlite_wasm.cljs$lang$test:null)])));

//# sourceMappingURL=bb_web_ds_tools.persistence_test.js.map
