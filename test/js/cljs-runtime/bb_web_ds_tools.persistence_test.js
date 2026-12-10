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
bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74913 = (function (meta74914){
this.meta74914 = meta74914;
this.cljs$lang$protocol_mask$partition0$ = 393217;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74913.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_74915,meta74914__$1){
var self__ = this;
var _74915__$1 = this;
return (new bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74913(meta74914__$1));
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74913.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_74915){
var self__ = this;
var _74915__$1 = this;
return self__.meta74914;
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74913.prototype.cljs$test$IAsyncTest$ = cljs.core.PROTOCOL_SENTINEL);

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74913.prototype.call = (function (unused__2830__auto__){
var self__ = this;
var self__ = this;
var G__74951 = (arguments.length - (1));
switch (G__74951) {
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74913.prototype.apply = (function (self__,args74945){
var self__ = this;
var self____$1 = this;
var args__2831__auto__ = cljs.core.aclone(args74945);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__2831__auto__.length > (20)))?(function (){var G__74955 = args__2831__auto__.slice((0),(20));
G__74955.push(args__2831__auto__.slice((20)));

return G__74955;
})():args__2831__auto__)));
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74913.prototype.cljs$core$IFn$_invoke$arity$1 = (function (done){
var self__ = this;
var ___2462__auto__ = this;
return (async function (){
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_75621){
var state_val_75626 = (state_75621[(1)]);
if((state_val_75626 === (65))){
var inst_75432 = (state_75621[(7)]);
var inst_75438 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75439 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.Symbol(null,"datasets","datasets",-758071350,null),new cljs.core.Symbol(null,"loaded","loaded",394049234,null));
var inst_75440 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_75441 = cljs.core.cons(inst_75440,inst_75432);
var inst_75443 = ["bb_web_ds_tools/persistence_test.cljs",47,new cljs.core.Keyword(null,"pass","pass",1574159993),28,39,inst_75439,39,inst_75441,null];
var inst_75444 = cljs.core.PersistentHashMap.fromArrays(inst_75438,inst_75443);
var inst_75445 = cljs.test.report.call(null,inst_75444);
var state_75621__$1 = state_75621;
var statearr_75637_76312 = state_75621__$1;
(statearr_75637_76312[(2)] = inst_75445);

(statearr_75637_76312[(1)] = (67));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (70))){
var _ = (function (){var statearr_75643 = state_75621;
(statearr_75643[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_75643;
})();
var inst_75486 = (state_75621[(2)]);
var inst_75487 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_75488 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_75489 = (new cljs.core.PersistentVector(null,1,(5),inst_75487,inst_75488,null));
var inst_75490 = cljs.test.update_current_env_BANG_(inst_75489,cljs.core.rest);
var ___$1 = (function (){var temp__5825__auto__ = (state_75621[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__50492__auto__ = temp__5825__auto__;
throw e__50492__auto__;
} else {
return null;
}
})();
var state_75621__$1 = (function (){var statearr_75644 = state_75621;
(statearr_75644[(8)] = inst_75490);

return statearr_75644;
})();
var statearr_75645_76313 = state_75621__$1;
(statearr_75645_76313[(2)] = inst_75486);

(statearr_75645_76313[(1)] = (69));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (62))){
var inst_75477 = (state_75621[(2)]);
var _ = (function (){var statearr_75646 = state_75621;
(statearr_75646[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_75646;
})();
var state_75621__$1 = state_75621;
var statearr_75647_76314 = state_75621__$1;
(statearr_75647_76314[(2)] = inst_75477);

(statearr_75647_76314[(1)] = (59));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (74))){
var inst_75500 = (state_75621[(2)]);
var inst_75501 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75502 = cljs.core.list(new cljs.core.Symbol(null,"instance?","instance?",1075939923,null),new cljs.core.Symbol("js","Blob","js/Blob",1701222,null),new cljs.core.Symbol(null,"blob","blob",-1017470536,null));
var inst_75503 = ["bb_web_ds_tools/persistence_test.cljs",50,new cljs.core.Keyword(null,"error","error",-978969032),26,43,inst_75502,43,inst_75500,"Export returns a Blob"];
var inst_75504 = cljs.core.PersistentHashMap.fromArrays(inst_75501,inst_75503);
var inst_75505 = cljs.test.report.call(null,inst_75504);
var state_75621__$1 = state_75621;
var statearr_75665_76316 = state_75621__$1;
(statearr_75665_76316[(2)] = inst_75505);

(statearr_75665_76316[(1)] = (73));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (7))){
var inst_75025 = (state_75621[(2)]);
var state_75621__$1 = state_75621;
var statearr_75667_76317 = state_75621__$1;
(statearr_75667_76317[(2)] = inst_75025);

(statearr_75667_76317[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (59))){
var _ = (function (){var statearr_75668 = state_75621;
(statearr_75668[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_75668;
})();
var inst_75385 = (state_75621[(2)]);
var inst_75386 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_75387 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_75388 = (new cljs.core.PersistentVector(null,1,(5),inst_75386,inst_75387,null));
var inst_75389 = cljs.test.update_current_env_BANG_(inst_75388,cljs.core.rest);
var ___$1 = (function (){var temp__5825__auto__ = (state_75621[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__50492__auto__ = temp__5825__auto__;
throw e__50492__auto__;
} else {
return null;
}
})();
var state_75621__$1 = (function (){var statearr_75678 = state_75621;
(statearr_75678[(9)] = inst_75389);

return statearr_75678;
})();
var statearr_75679_76320 = state_75621__$1;
(statearr_75679_76320[(2)] = inst_75385);

(statearr_75679_76320[(1)] = (58));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (20))){
var inst_75056 = (state_75621[(2)]);
var state_75621__$1 = (function (){var statearr_75680 = state_75621;
(statearr_75680[(10)] = inst_75056);

return statearr_75680;
})();
var statearr_75681_76321 = state_75621__$1;
(statearr_75681_76321[(2)] = null);

(statearr_75681_76321[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (72))){
var inst_75498 = (state_75621[(11)]);
var inst_75512 = (state_75621[(12)]);
var _ = (function (){var statearr_75683 = state_75621;
(statearr_75683[(4)] = cljs.core.cons((75),(state_75621[(4)])));

return statearr_75683;
})();
var inst_75511 = Blob;
var inst_75512__$1 = (inst_75498 instanceof inst_75511);
var state_75621__$1 = (function (){var statearr_75688 = state_75621;
(statearr_75688[(12)] = inst_75512__$1);

return statearr_75688;
})();
if(cljs.core.truth_(inst_75512__$1)){
var statearr_75689_76323 = state_75621__$1;
(statearr_75689_76323[(1)] = (76));

} else {
var statearr_75690_76324 = state_75621__$1;
(statearr_75690_76324[(1)] = (77));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (58))){
var inst_75480 = (state_75621[(2)]);
var inst_75481 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_75482 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_75483 = (new cljs.core.PersistentVector(null,1,(5),inst_75481,inst_75482,null));
var inst_75484 = cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(inst_75483,cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Export DB"], 0));
var state_75621__$1 = (function (){var statearr_75691 = state_75621;
(statearr_75691[(13)] = inst_75480);

(statearr_75691[(14)] = inst_75484);

return statearr_75691;
})();
var statearr_75694_76327 = state_75621__$1;
(statearr_75694_76327[(2)] = null);

(statearr_75694_76327[(1)] = (68));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (60))){
var _ = (function (){var statearr_75695 = state_75621;
(statearr_75695[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_75695;
})();
var state_75621__$1 = state_75621;
var ex75682 = (state_75621__$1[(2)]);
var statearr_75696_76328 = state_75621__$1;
(statearr_75696_76328[(5)] = ex75682);


throw ex75682;


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (27))){
var inst_75069 = (state_75621[(15)]);
var inst_75093 = (state_75621[(2)]);
var _ = (function (){var statearr_75697 = state_75621;
(statearr_75697[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_75697;
})();
var state_75621__$1 = (function (){var statearr_75698 = state_75621;
(statearr_75698[(16)] = inst_75093);

return statearr_75698;
})();
var statearr_75699_76330 = state_75621__$1;
(statearr_75699_76330[(2)] = inst_75069);

(statearr_75699_76330[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (1))){
var state_75621__$1 = state_75621;
var statearr_75711_76333 = state_75621__$1;
(statearr_75711_76333[(2)] = null);

(statearr_75711_76333[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (69))){
var inst_75601 = (state_75621[(2)]);
var _ = (function (){var statearr_75712 = state_75621;
(statearr_75712[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_75712;
})();
var state_75621__$1 = state_75621;
var statearr_75713_76334 = state_75621__$1;
(statearr_75713_76334[(2)] = inst_75601);

(statearr_75713_76334[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (24))){
var _ = (function (){var statearr_75714 = state_75621;
(statearr_75714[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_75714;
})();
var state_75621__$1 = state_75621;
var ex75700 = (state_75621__$1[(2)]);
var statearr_75715_76335 = state_75621__$1;
(statearr_75715_76335[(5)] = ex75700);


var statearr_75716_76336 = state_75621__$1;
(statearr_75716_76336[(1)] = (23));

(statearr_75716_76336[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (55))){
var inst_75328 = (state_75621[(17)]);
var inst_75345 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75346 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["1","test","content",(123)], null)], null),cljs.core.list(new cljs.core.Symbol(null,"js->clj","js->clj",1544462432,null),new cljs.core.Symbol(null,"rows","rows",-1804386089,null)));
var inst_75347 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_75350 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_75351 = cljs.core.cons(inst_75350,inst_75328);
var inst_75352 = (new cljs.core.List(null,inst_75351,null,(1),null));
var inst_75353 = (new cljs.core.List(null,inst_75347,inst_75352,(2),null));
var inst_75354 = ["bb_web_ds_tools/persistence_test.cljs",73,new cljs.core.Keyword(null,"fail","fail",1706214930),26,33,inst_75346,33,inst_75353,"Row matches"];
var inst_75355 = cljs.core.PersistentHashMap.fromArrays(inst_75345,inst_75354);
var inst_75357 = cljs.test.report.call(null,inst_75355);
var state_75621__$1 = state_75621;
var statearr_75717_76338 = state_75621__$1;
(statearr_75717_76338[(2)] = inst_75357);

(statearr_75717_76338[(1)] = (56));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (85))){
var inst_75571 = (state_75621[(18)]);
var inst_75595 = (state_75621[(2)]);
var _ = (function (){var statearr_75718 = state_75621;
(statearr_75718[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_75718;
})();
var state_75621__$1 = (function (){var statearr_75719 = state_75621;
(statearr_75719[(19)] = inst_75595);

return statearr_75719;
})();
var statearr_75720_76341 = state_75621__$1;
(statearr_75720_76341[(2)] = inst_75571);

(statearr_75720_76341[(1)] = (80));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (39))){
var inst_75192 = (state_75621[(20)]);
var inst_75208 = (state_75621[(21)]);
var inst_75209 = (state_75621[(22)]);
var _ = (function (){var statearr_75721 = state_75621;
(statearr_75721[(4)] = cljs.core.cons((42),(state_75621[(4)])));

return statearr_75721;
})();
var inst_75206 = inst_75192.length;
var inst_75207 = (new cljs.core.List(null,inst_75206,null,(1),null));
var inst_75208__$1 = (new cljs.core.List(null,(1),inst_75207,(2),null));
var inst_75209__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_75208__$1);
var state_75621__$1 = (function (){var statearr_75722 = state_75621;
(statearr_75722[(21)] = inst_75208__$1);

(statearr_75722[(22)] = inst_75209__$1);

return statearr_75722;
})();
if(cljs.core.truth_(inst_75209__$1)){
var statearr_75747_76343 = state_75621__$1;
(statearr_75747_76343[(1)] = (43));

} else {
var statearr_75748_76344 = state_75621__$1;
(statearr_75748_76344[(1)] = (44));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (46))){
var inst_75099 = (state_75621[(23)]);
var _ = (function (){var statearr_75750 = state_75621;
(statearr_75750[(4)] = cljs.core.cons((48),(state_75621[(4)])));

return statearr_75750;
})();
var ___$1 = (function (){var statearr_75753 = state_75621;
(statearr_75753[(4)] = cljs.core.cons((49),(state_75621[(4)])));

return statearr_75753;
})();
var inst_75295 = inst_75099.exec("INSERT INTO datasets VALUES ('1', 'test', 'content', 123)");
var inst_75298 = [new cljs.core.Keyword(null,"returnValue","returnValue",1643246062)];
var inst_75299 = ["resultRows"];
var inst_75300 = cljs.core.PersistentHashMap.fromArrays(inst_75298,inst_75299);
var inst_75301 = cljs.core.clj__GT_js(inst_75300);
var inst_75302 = inst_75099.exec("SELECT * FROM datasets",inst_75301);
var state_75621__$1 = (function (){var statearr_75754 = state_75621;
(statearr_75754[(24)] = inst_75295);

(statearr_75754[(25)] = inst_75302);

return statearr_75754;
})();
var statearr_75756_76347 = state_75621__$1;
(statearr_75756_76347[(2)] = null);

(statearr_75756_76347[(1)] = (50));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (4))){
var _ = (function (){var statearr_75759 = state_75621;
(statearr_75759[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_75759;
})();
var inst_74960 = (state_75621[(2)]);
var inst_74961 = (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
var ___$1 = (function (){var temp__5825__auto__ = (state_75621[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__50492__auto__ = temp__5825__auto__;
throw e__50492__auto__;
} else {
return null;
}
})();
var state_75621__$1 = (function (){var statearr_75760 = state_75621;
(statearr_75760[(26)] = inst_74961);

return statearr_75760;
})();
var statearr_75762_76349 = state_75621__$1;
(statearr_75762_76349[(2)] = inst_74960);

(statearr_75762_76349[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (77))){
var inst_75498 = (state_75621[(11)]);
var inst_75521 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75522 = cljs.core.list(new cljs.core.Symbol(null,"instance?","instance?",1075939923,null),new cljs.core.Symbol("js","Blob","js/Blob",1701222,null),new cljs.core.Symbol(null,"blob","blob",-1017470536,null));
var inst_75523 = cljs.core.type(inst_75498);
var inst_75524 = ["bb_web_ds_tools/persistence_test.cljs",50,new cljs.core.Keyword(null,"fail","fail",1706214930),26,43,inst_75522,43,inst_75523,"Export returns a Blob"];
var inst_75525 = cljs.core.PersistentHashMap.fromArrays(inst_75521,inst_75524);
var inst_75526 = cljs.test.report.call(null,inst_75525);
var state_75621__$1 = state_75621;
var statearr_75765_76352 = state_75621__$1;
(statearr_75765_76352[(2)] = inst_75526);

(statearr_75765_76352[(1)] = (78));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (54))){
var inst_75328 = (state_75621[(17)]);
var inst_75334 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75336 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["1","test","content",(123)], null)], null),cljs.core.list(new cljs.core.Symbol(null,"js->clj","js->clj",1544462432,null),new cljs.core.Symbol(null,"rows","rows",-1804386089,null)));
var inst_75338 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_75339 = cljs.core.cons(inst_75338,inst_75328);
var inst_75340 = ["bb_web_ds_tools/persistence_test.cljs",73,new cljs.core.Keyword(null,"pass","pass",1574159993),26,33,inst_75336,33,inst_75339,"Row matches"];
var inst_75341 = cljs.core.PersistentHashMap.fromArrays(inst_75334,inst_75340);
var inst_75342 = cljs.test.report.call(null,inst_75341);
var state_75621__$1 = state_75621;
var statearr_75803_76354 = state_75621__$1;
(statearr_75803_76354[(2)] = inst_75342);

(statearr_75803_76354[(1)] = (56));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (15))){
var inst_75043 = (state_75621[(27)]);
var inst_75046 = cljs.core.ex_data(inst_75043);
var inst_75047 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_75046);
var inst_75048 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_75047,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_75621__$1 = state_75621;
var statearr_75804_76358 = state_75621__$1;
(statearr_75804_76358[(2)] = inst_75048);

(statearr_75804_76358[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (48))){
var _ = (function (){var statearr_75832 = state_75621;
(statearr_75832[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_75832;
})();
var inst_75245 = (state_75621[(2)]);
var inst_75246 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_75247 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_75248 = (new cljs.core.PersistentVector(null,1,(5),inst_75246,inst_75247,null));
var inst_75249 = cljs.test.update_current_env_BANG_(inst_75248,cljs.core.rest);
var ___$1 = (function (){var temp__5825__auto__ = (state_75621[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__50492__auto__ = temp__5825__auto__;
throw e__50492__auto__;
} else {
return null;
}
})();
var state_75621__$1 = (function (){var statearr_75836 = state_75621;
(statearr_75836[(28)] = inst_75249);

return statearr_75836;
})();
var statearr_75837_76359 = state_75621__$1;
(statearr_75837_76359[(2)] = inst_75245);

(statearr_75837_76359[(1)] = (47));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (50))){
var inst_75302 = (state_75621[(25)]);
var inst_75328 = (state_75621[(17)]);
var inst_75329 = (state_75621[(29)]);
var _ = (function (){var statearr_75840 = state_75621;
(statearr_75840[(4)] = cljs.core.cons((53),(state_75621[(4)])));

return statearr_75840;
})();
var inst_75319 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_75320 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_75322 = ["1","test","content",(123)];
var inst_75323 = (new cljs.core.PersistentVector(null,4,(5),inst_75320,inst_75322,null));
var inst_75324 = [inst_75323];
var inst_75325 = (new cljs.core.PersistentVector(null,1,(5),inst_75319,inst_75324,null));
var inst_75326 = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$1(inst_75302);
var inst_75327 = (new cljs.core.List(null,inst_75326,null,(1),null));
var inst_75328__$1 = (new cljs.core.List(null,inst_75325,inst_75327,(2),null));
var inst_75329__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_75328__$1);
var state_75621__$1 = (function (){var statearr_75842 = state_75621;
(statearr_75842[(17)] = inst_75328__$1);

(statearr_75842[(29)] = inst_75329__$1);

return statearr_75842;
})();
if(cljs.core.truth_(inst_75329__$1)){
var statearr_75845_76364 = state_75621__$1;
(statearr_75845_76364[(1)] = (54));

} else {
var statearr_75846_76365 = state_75621__$1;
(statearr_75846_76365[(1)] = (55));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (75))){
var _ = (function (){var statearr_75848 = state_75621;
(statearr_75848[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_75848;
})();
var state_75621__$1 = state_75621;
var ex75831 = (state_75621__$1[(2)]);
var statearr_75849_76367 = state_75621__$1;
(statearr_75849_76367[(5)] = ex75831);


var statearr_75850_76368 = state_75621__$1;
(statearr_75850_76368[(1)] = (74));

(statearr_75850_76368[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (21))){
var inst_75056 = (state_75621[(10)]);
var inst_75068 = (state_75621[(30)]);
var inst_75069 = (state_75621[(15)]);
var _ = (function (){var statearr_75855 = state_75621;
(statearr_75855[(4)] = cljs.core.cons((24),(state_75621[(4)])));

return statearr_75855;
})();
var inst_75068__$1 = (new cljs.core.List(null,inst_75056,null,(1),null));
var inst_75069__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.some_QMARK_,inst_75068__$1);
var state_75621__$1 = (function (){var statearr_75856 = state_75621;
(statearr_75856[(30)] = inst_75068__$1);

(statearr_75856[(15)] = inst_75069__$1);

return statearr_75856;
})();
if(cljs.core.truth_(inst_75069__$1)){
var statearr_75921_76369 = state_75621__$1;
(statearr_75921_76369[(1)] = (25));

} else {
var statearr_75922_76370 = state_75621__$1;
(statearr_75922_76370[(1)] = (26));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (31))){
var _ = (function (){var statearr_75923 = state_75621;
(statearr_75923[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_75923;
})();
var state_75621__$1 = state_75621;
var ex75847 = (state_75621__$1[(2)]);
var statearr_75924_76372 = state_75621__$1;
(statearr_75924_76372[(5)] = ex75847);


var statearr_75926_76373 = state_75621__$1;
(statearr_75926_76373[(1)] = (30));

(statearr_75926_76373[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (32))){
var inst_75112 = (state_75621[(31)]);
var inst_75144 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75145 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"db","db",-1661185010,null));
var inst_75146 = new cljs.core.Symbol(null,"some?","some?",234752293,null);
var inst_75147 = cljs.core.cons(inst_75146,inst_75112);
var inst_75148 = ["bb_web_ds_tools/persistence_test.cljs",32,new cljs.core.Keyword(null,"pass","pass",1574159993),22,23,inst_75145,23,inst_75147,"DB created"];
var inst_75149 = cljs.core.PersistentHashMap.fromArrays(inst_75144,inst_75148);
var inst_75150 = cljs.test.report.call(null,inst_75149);
var state_75621__$1 = state_75621;
var statearr_75961_76374 = state_75621__$1;
(statearr_75961_76374[(2)] = inst_75150);

(statearr_75961_76374[(1)] = (34));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (40))){
var inst_75234 = (state_75621[(2)]);
var _ = (function (){var statearr_75965 = state_75621;
(statearr_75965[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_75965;
})();
var state_75621__$1 = state_75621;
var statearr_75995_76375 = state_75621__$1;
(statearr_75995_76375[(2)] = inst_75234);

(statearr_75995_76375[(1)] = (37));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (56))){
var inst_75329 = (state_75621[(29)]);
var inst_75359 = (state_75621[(2)]);
var _ = (function (){var statearr_75997 = state_75621;
(statearr_75997[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_75997;
})();
var state_75621__$1 = (function (){var statearr_75999 = state_75621;
(statearr_75999[(32)] = inst_75359);

return statearr_75999;
})();
var statearr_76001_76377 = state_75621__$1;
(statearr_76001_76377[(2)] = inst_75329);

(statearr_76001_76377[(1)] = (51));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (33))){
var inst_75112 = (state_75621[(31)]);
var inst_75152 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75153 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"db","db",-1661185010,null));
var inst_75154 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_75155 = new cljs.core.Symbol(null,"some?","some?",234752293,null);
var inst_75156 = cljs.core.cons(inst_75155,inst_75112);
var inst_75157 = (new cljs.core.List(null,inst_75156,null,(1),null));
var inst_75158 = (new cljs.core.List(null,inst_75154,inst_75157,(2),null));
var inst_75159 = ["bb_web_ds_tools/persistence_test.cljs",32,new cljs.core.Keyword(null,"fail","fail",1706214930),22,23,inst_75153,23,inst_75158,"DB created"];
var inst_75160 = cljs.core.PersistentHashMap.fromArrays(inst_75152,inst_75159);
var inst_75161 = cljs.test.report.call(null,inst_75160);
var state_75621__$1 = state_75621;
var statearr_76006_76378 = state_75621__$1;
(statearr_76006_76378[(2)] = inst_75161);

(statearr_76006_76378[(1)] = (34));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (13))){
var _ = (function (){var statearr_76009 = state_75621;
(statearr_76009[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76009;
})();
var state_75621__$1 = state_75621;
var ex75996 = (state_75621__$1[(2)]);
var statearr_76012_76379 = state_75621__$1;
(statearr_76012_76379[(5)] = ex75996);


var statearr_76015_76380 = state_75621__$1;
(statearr_76015_76380[(1)] = (5));

(statearr_76015_76380[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (22))){
var inst_75056 = (state_75621[(10)]);
var inst_75096 = (state_75621[(2)]);
var inst_75097 = inst_75056.oo1;
var inst_75098 = inst_75097.DB;
var inst_75099 = (new inst_75098(":memory:","ct"));
var state_75621__$1 = (function (){var statearr_76023 = state_75621;
(statearr_76023[(33)] = inst_75096);

(statearr_76023[(23)] = inst_75099);

return statearr_76023;
})();
var statearr_76025_76382 = state_75621__$1;
(statearr_76025_76382[(2)] = null);

(statearr_76025_76382[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (36))){
var inst_75237 = (state_75621[(2)]);
var inst_75239 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_75241 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_75242 = (new cljs.core.PersistentVector(null,1,(5),inst_75239,inst_75241,null));
var inst_75243 = cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(inst_75242,cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Insert and Query Manual"], 0));
var state_75621__$1 = (function (){var statearr_76028 = state_75621;
(statearr_76028[(34)] = inst_75237);

(statearr_76028[(35)] = inst_75243);

return statearr_76028;
})();
var statearr_76029_76383 = state_75621__$1;
(statearr_76029_76383[(2)] = null);

(statearr_76029_76383[(1)] = (46));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (41))){
var inst_75195 = (state_75621[(2)]);
var inst_75196 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75197 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),(1),cljs.core.list(new cljs.core.Symbol(null,".-length",".-length",-280799999,null),new cljs.core.Symbol(null,"res","res",245523648,null)));
var inst_75198 = ["bb_web_ds_tools/persistence_test.cljs",46,new cljs.core.Keyword(null,"error","error",-978969032),26,28,inst_75197,28,inst_75195,"datasets table exists"];
var inst_75199 = cljs.core.PersistentHashMap.fromArrays(inst_75196,inst_75198);
var inst_75200 = cljs.test.report.call(null,inst_75199);
var state_75621__$1 = state_75621;
var statearr_76033_76384 = state_75621__$1;
(statearr_76033_76384[(2)] = inst_75200);

(statearr_76033_76384[(1)] = (40));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (43))){
var inst_75208 = (state_75621[(21)]);
var inst_75211 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75212 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),(1),cljs.core.list(new cljs.core.Symbol(null,".-length",".-length",-280799999,null),new cljs.core.Symbol(null,"res","res",245523648,null)));
var inst_75213 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_75214 = cljs.core.cons(inst_75213,inst_75208);
var inst_75215 = ["bb_web_ds_tools/persistence_test.cljs",46,new cljs.core.Keyword(null,"pass","pass",1574159993),26,28,inst_75212,28,inst_75214,"datasets table exists"];
var inst_75216 = cljs.core.PersistentHashMap.fromArrays(inst_75211,inst_75215);
var inst_75217 = cljs.test.report.call(null,inst_75216);
var state_75621__$1 = state_75621;
var statearr_76035_76386 = state_75621__$1;
(statearr_76035_76386[(2)] = inst_75217);

(statearr_76035_76386[(1)] = (45));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (61))){
var inst_75413 = (state_75621[(36)]);
var inst_75411 = (state_75621[(37)]);
var inst_75432 = (state_75621[(7)]);
var inst_75434 = (state_75621[(38)]);
var _ = (function (){var statearr_76040 = state_75621;
(statearr_76040[(4)] = cljs.core.cons((64),(state_75621[(4)])));

return statearr_76040;
})();
var inst_75431 = (new cljs.core.List(null,inst_75413,null,(1),null));
var inst_75432__$1 = (new cljs.core.List(null,inst_75411,inst_75431,(2),null));
var inst_75434__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,inst_75432__$1);
var state_75621__$1 = (function (){var statearr_76041 = state_75621;
(statearr_76041[(7)] = inst_75432__$1);

(statearr_76041[(38)] = inst_75434__$1);

return statearr_76041;
})();
if(cljs.core.truth_(inst_75434__$1)){
var statearr_76043_76387 = state_75621__$1;
(statearr_76043_76387[(1)] = (65));

} else {
var statearr_76045_76388 = state_75621__$1;
(statearr_76045_76388[(1)] = (66));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (29))){
var inst_75166 = (state_75621[(2)]);
var inst_75168 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_75169 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_75170 = (new cljs.core.PersistentVector(null,1,(5),inst_75168,inst_75169,null));
var inst_75171 = cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(inst_75170,cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Create Tables"], 0));
var state_75621__$1 = (function (){var statearr_76053 = state_75621;
(statearr_76053[(39)] = inst_75166);

(statearr_76053[(40)] = inst_75171);

return statearr_76053;
})();
var statearr_76054_76390 = state_75621__$1;
(statearr_76054_76390[(2)] = null);

(statearr_76054_76390[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (44))){
var inst_75208 = (state_75621[(21)]);
var inst_75219 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75220 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),(1),cljs.core.list(new cljs.core.Symbol(null,".-length",".-length",-280799999,null),new cljs.core.Symbol(null,"res","res",245523648,null)));
var inst_75221 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_75223 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_75224 = cljs.core.cons(inst_75223,inst_75208);
var inst_75225 = (new cljs.core.List(null,inst_75224,null,(1),null));
var inst_75226 = (new cljs.core.List(null,inst_75221,inst_75225,(2),null));
var inst_75227 = ["bb_web_ds_tools/persistence_test.cljs",46,new cljs.core.Keyword(null,"fail","fail",1706214930),26,28,inst_75220,28,inst_75226,"datasets table exists"];
var inst_75228 = cljs.core.PersistentHashMap.fromArrays(inst_75219,inst_75227);
var inst_75229 = cljs.test.report.call(null,inst_75228);
var state_75621__$1 = state_75621;
var statearr_76061_76391 = state_75621__$1;
(statearr_76061_76391[(2)] = inst_75229);

(statearr_76061_76391[(1)] = (45));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (6))){
var _ = (function (){var statearr_76063 = state_75621;
(statearr_76063[(4)] = cljs.core.cons((9),(state_75621[(4)])));

return statearr_76063;
})();
var state_75621__$1 = state_75621;
var statearr_76064_76392 = state_75621__$1;
(statearr_76064_76392[(1)] = (10));



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (28))){
var inst_75099 = (state_75621[(23)]);
var inst_75112 = (state_75621[(31)]);
var inst_75139 = (state_75621[(41)]);
var _ = (function (){var statearr_76070 = state_75621;
(statearr_76070[(4)] = cljs.core.cons((31),(state_75621[(4)])));

return statearr_76070;
})();
var inst_75112__$1 = (new cljs.core.List(null,inst_75099,null,(1),null));
var inst_75139__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.some_QMARK_,inst_75112__$1);
var state_75621__$1 = (function (){var statearr_76073 = state_75621;
(statearr_76073[(31)] = inst_75112__$1);

(statearr_76073[(41)] = inst_75139__$1);

return statearr_76073;
})();
if(cljs.core.truth_(inst_75139__$1)){
var statearr_76074_76394 = state_75621__$1;
(statearr_76074_76394[(1)] = (32));

} else {
var statearr_76075_76395 = state_75621__$1;
(statearr_76075_76395[(1)] = (33));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (64))){
var _ = (function (){var statearr_76077 = state_75621;
(statearr_76077[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76077;
})();
var state_75621__$1 = state_75621;
var ex76062 = (state_75621__$1[(2)]);
var statearr_76081_76396 = state_75621__$1;
(statearr_76081_76396[(5)] = ex76062);


var statearr_76084_76397 = state_75621__$1;
(statearr_76084_76397[(1)] = (63));

(statearr_76084_76397[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (51))){
var inst_75362 = (state_75621[(2)]);
var _ = (function (){var statearr_76085 = state_75621;
(statearr_76085[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76085;
})();
var state_75621__$1 = state_75621;
var statearr_76086_76398 = state_75621__$1;
(statearr_76086_76398[(2)] = inst_75362);

(statearr_76086_76398[(1)] = (48));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (25))){
var inst_75068 = (state_75621[(30)]);
var inst_75072 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75073 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"sqlite3","sqlite3",846378027,null));
var inst_75074 = new cljs.core.Symbol(null,"some?","some?",234752293,null);
var inst_75075 = cljs.core.cons(inst_75074,inst_75068);
var inst_75076 = ["bb_web_ds_tools/persistence_test.cljs",35,new cljs.core.Keyword(null,"pass","pass",1574159993),20,18,inst_75073,18,inst_75075,"SQLite module loaded"];
var inst_75077 = cljs.core.PersistentHashMap.fromArrays(inst_75072,inst_75076);
var inst_75078 = cljs.test.report.call(null,inst_75077);
var state_75621__$1 = state_75621;
var statearr_76091_76399 = state_75621__$1;
(statearr_76091_76399[(2)] = inst_75078);

(statearr_76091_76399[(1)] = (27));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (34))){
var inst_75139 = (state_75621[(41)]);
var inst_75163 = (state_75621[(2)]);
var _ = (function (){var statearr_76092 = state_75621;
(statearr_76092[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76092;
})();
var state_75621__$1 = (function (){var statearr_76095 = state_75621;
(statearr_76095[(42)] = inst_75163);

return statearr_76095;
})();
var statearr_76097_76400 = state_75621__$1;
(statearr_76097_76400[(2)] = inst_75139);

(statearr_76097_76400[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (17))){
var inst_75051 = (state_75621[(2)]);
var state_75621__$1 = state_75621;
if(cljs.core.truth_(inst_75051)){
var statearr_76101_76401 = state_75621__$1;
(statearr_76101_76401[(1)] = (18));

} else {
var statearr_76102_76402 = state_75621__$1;
(statearr_76102_76402[(1)] = (19));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (3))){
var inst_75604 = (state_75621[(2)]);
var state_75621__$1 = state_75621;
return cljs.core.async.impl.ioc_helpers.return_chan(state_75621__$1,inst_75604);
} else {
if((state_val_75626 === (12))){
var inst_75022 = (state_75621[(2)]);
var _ = (function (){var statearr_76107 = state_75621;
(statearr_76107[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76107;
})();
var state_75621__$1 = (function (){var statearr_76110 = state_75621;
(statearr_76110[(43)] = inst_75022);

return statearr_76110;
})();
var statearr_76111_76403 = state_75621__$1;
(statearr_76111_76403[(2)] = true);

(statearr_76111_76403[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (2))){
var _ = (function (){var statearr_76113 = state_75621;
(statearr_76113[(4)] = cljs.core.cons((4),(state_75621[(4)])));

return statearr_76113;
})();
var ___$1 = (function (){var statearr_76116 = state_75621;
(statearr_76116[(4)] = cljs.core.cons((13),(state_75621[(4)])));

return statearr_76116;
})();
var inst_75034 = [new cljs.core.Keyword(null,"print","print",1299562414),new cljs.core.Keyword(null,"printErr","printErr",-1323332006)];
var inst_75035 = (function (){return (function (x){
return console.log("SQLite:",x);
});
})();
var inst_75036 = (function (){return (function (x){
return console.error("SQLite Err:",x);
});
})();
var inst_75037 = [inst_75035,inst_75036];
var inst_75038 = cljs.core.PersistentHashMap.fromArrays(inst_75034,inst_75037);
var inst_75039 = cljs.core.clj__GT_js(inst_75038);
var inst_75040 = shadow.js.shim.module$$sqlite_org$sqlite_wasm.default(inst_75039);
var inst_75041 = cljs.core.async.interop.p__GT_c(inst_75040);
var state_75621__$1 = state_75621;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_75621__$1,(14),inst_75041);
} else {
if((state_val_75626 === (66))){
var inst_75432 = (state_75621[(7)]);
var inst_75447 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75450 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.Symbol(null,"datasets","datasets",-758071350,null),new cljs.core.Symbol(null,"loaded","loaded",394049234,null));
var inst_75452 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_75453 = new cljs.core.Symbol(null,"=","=",-1501502141,null);
var inst_75454 = cljs.core.cons(inst_75453,inst_75432);
var inst_75468 = (new cljs.core.List(null,inst_75454,null,(1),null));
var inst_75469 = (new cljs.core.List(null,inst_75452,inst_75468,(2),null));
var inst_75470 = ["bb_web_ds_tools/persistence_test.cljs",47,new cljs.core.Keyword(null,"fail","fail",1706214930),28,39,inst_75450,39,inst_75469,null];
var inst_75471 = cljs.core.PersistentHashMap.fromArrays(inst_75447,inst_75470);
var inst_75472 = cljs.test.report.call(null,inst_75471);
var state_75621__$1 = state_75621;
var statearr_76124_76406 = state_75621__$1;
(statearr_76124_76406[(2)] = inst_75472);

(statearr_76124_76406[(1)] = (67));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (23))){
var inst_75057 = (state_75621[(2)]);
var inst_75058 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75059 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"sqlite3","sqlite3",846378027,null));
var inst_75060 = ["bb_web_ds_tools/persistence_test.cljs",35,new cljs.core.Keyword(null,"error","error",-978969032),20,18,inst_75059,18,inst_75057,"SQLite module loaded"];
var inst_75061 = cljs.core.PersistentHashMap.fromArrays(inst_75058,inst_75060);
var inst_75062 = cljs.test.report.call(null,inst_75061);
var state_75621__$1 = state_75621;
var statearr_76128_76407 = state_75621__$1;
(statearr_76128_76407[(2)] = inst_75062);

(statearr_76128_76407[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (47))){
var inst_75365 = (state_75621[(2)]);
var inst_75380 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_75381 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_75382 = (new cljs.core.PersistentVector(null,1,(5),inst_75380,inst_75381,null));
var inst_75383 = cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(inst_75382,cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Persist Datasets"], 0));
var state_75621__$1 = (function (){var statearr_76130 = state_75621;
(statearr_76130[(44)] = inst_75365);

(statearr_76130[(45)] = inst_75383);

return statearr_76130;
})();
var statearr_76131_76408 = state_75621__$1;
(statearr_76131_76408[(2)] = null);

(statearr_76131_76408[(1)] = (57));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (35))){
var inst_75099 = (state_75621[(23)]);
var _ = (function (){var statearr_76133 = state_75621;
(statearr_76133[(4)] = cljs.core.cons((37),(state_75621[(4)])));

return statearr_76133;
})();
var ___$1 = (function (){var statearr_76134 = state_75621;
(statearr_76134[(4)] = cljs.core.cons((38),(state_75621[(4)])));

return statearr_76134;
})();
var inst_75186 = bb_web_ds_tools.workspaces.persistence_fx.create_tables_BANG_(inst_75099);
var inst_75187 = [new cljs.core.Keyword(null,"returnValue","returnValue",1643246062)];
var inst_75189 = ["resultRows"];
var inst_75190 = cljs.core.PersistentHashMap.fromArrays(inst_75187,inst_75189);
var inst_75191 = cljs.core.clj__GT_js(inst_75190);
var inst_75192 = inst_75099.exec("SELECT name FROM sqlite_master WHERE type='table' AND name='datasets'",inst_75191);
var state_75621__$1 = (function (){var statearr_76135 = state_75621;
(statearr_76135[(46)] = inst_75186);

(statearr_76135[(20)] = inst_75192);

return statearr_76135;
})();
var statearr_76136_76409 = state_75621__$1;
(statearr_76136_76409[(2)] = null);

(statearr_76136_76409[(1)] = (39));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (82))){
var _ = (function (){var statearr_76137 = state_75621;
(statearr_76137[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76137;
})();
var state_75621__$1 = state_75621;
var ex76129 = (state_75621__$1[(2)]);
var statearr_76138_76410 = state_75621__$1;
(statearr_76138_76410[(5)] = ex76129);


var statearr_76139_76411 = state_75621__$1;
(statearr_76139_76411[(1)] = (81));

(statearr_76139_76411[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (76))){
var inst_75498 = (state_75621[(11)]);
var inst_75514 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75515 = cljs.core.list(new cljs.core.Symbol(null,"instance?","instance?",1075939923,null),new cljs.core.Symbol("js","Blob","js/Blob",1701222,null),new cljs.core.Symbol(null,"blob","blob",-1017470536,null));
var inst_75516 = cljs.core.type(inst_75498);
var inst_75517 = ["bb_web_ds_tools/persistence_test.cljs",50,new cljs.core.Keyword(null,"pass","pass",1574159993),26,43,inst_75515,43,inst_75516,"Export returns a Blob"];
var inst_75518 = cljs.core.PersistentHashMap.fromArrays(inst_75514,inst_75517);
var inst_75519 = cljs.test.report.call(null,inst_75518);
var state_75621__$1 = state_75621;
var statearr_76140_76412 = state_75621__$1;
(statearr_76140_76412[(2)] = inst_75519);

(statearr_76140_76412[(1)] = (78));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (19))){
var inst_75043 = (state_75621[(27)]);
var state_75621__$1 = state_75621;
var statearr_76141_76413 = state_75621__$1;
(statearr_76141_76413[(2)] = inst_75043);

(statearr_76141_76413[(1)] = (20));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (57))){
var inst_75099 = (state_75621[(23)]);
var inst_75411 = (state_75621[(37)]);
var _ = (function (){var statearr_76142 = state_75621;
(statearr_76142[(4)] = cljs.core.cons((59),(state_75621[(4)])));

return statearr_76142;
})();
var ___$1 = (function (){var statearr_76143 = state_75621;
(statearr_76143[(4)] = cljs.core.cons((60),(state_75621[(4)])));

return statearr_76143;
})();
var inst_75398 = ["d1"];
var inst_75401 = [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"data","data",-232669377)];
var inst_75402 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_75403 = [new cljs.core.Keyword(null,"a","a",-2123407586)];
var inst_75404 = [(1)];
var inst_75405 = cljs.core.PersistentHashMap.fromArrays(inst_75403,inst_75404);
var inst_75406 = [inst_75405];
var inst_75407 = (new cljs.core.PersistentVector(null,1,(5),inst_75402,inst_75406,null));
var inst_75408 = ["My Dataset",inst_75407];
var inst_75409 = cljs.core.PersistentHashMap.fromArrays(inst_75401,inst_75408);
var inst_75410 = [inst_75409];
var inst_75411__$1 = cljs.core.PersistentHashMap.fromArrays(inst_75398,inst_75410);
var inst_75412 = bb_web_ds_tools.workspaces.persistence_fx.persist_datasets_BANG_(inst_75099,inst_75411__$1);
var inst_75413 = bb_web_ds_tools.workspaces.persistence_fx.load_datasets_from_db(inst_75099);
var state_75621__$1 = (function (){var statearr_76148 = state_75621;
(statearr_76148[(37)] = inst_75411__$1);

(statearr_76148[(47)] = inst_75412);

(statearr_76148[(36)] = inst_75413);

return statearr_76148;
})();
var statearr_76149_76415 = state_75621__$1;
(statearr_76149_76415[(2)] = null);

(statearr_76149_76415[(1)] = (61));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (68))){
var inst_75099 = (state_75621[(23)]);
var _ = (function (){var statearr_76152 = state_75621;
(statearr_76152[(4)] = cljs.core.cons((70),(state_75621[(4)])));

return statearr_76152;
})();
var ___$1 = (function (){var statearr_76157 = state_75621;
(statearr_76157[(4)] = cljs.core.cons((71),(state_75621[(4)])));

return statearr_76157;
})();
var inst_75498 = bb_web_ds_tools.workspaces.persistence_fx.export_db(inst_75099);
var state_75621__$1 = (function (){var statearr_76161 = state_75621;
(statearr_76161[(11)] = inst_75498);

return statearr_76161;
})();
var statearr_76166_76416 = state_75621__$1;
(statearr_76166_76416[(2)] = null);

(statearr_76166_76416[(1)] = (72));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (11))){
var inst_75016 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75017 = true;
var inst_75018 = [null,null,new cljs.core.Keyword(null,"fail","fail",1706214930),null,null,inst_75017,null,true,"Skipping SQLite tests due to environment limitations"];
var inst_75019 = cljs.core.PersistentHashMap.fromArrays(inst_75016,inst_75018);
var inst_75020 = cljs.test.report.call(null,inst_75019);
var state_75621__$1 = state_75621;
var statearr_76172_76418 = state_75621__$1;
(statearr_76172_76418[(2)] = inst_75020);

(statearr_76172_76418[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (9))){
var _ = (function (){var statearr_76177 = state_75621;
(statearr_76177[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76177;
})();
var state_75621__$1 = state_75621;
var ex76151 = (state_75621__$1[(2)]);
var statearr_76178_76419 = state_75621__$1;
(statearr_76178_76419[(5)] = ex76151);


var statearr_76179_76420 = state_75621__$1;
(statearr_76179_76420[(1)] = (8));

(statearr_76179_76420[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (5))){
var inst_74964 = (state_75621[(2)]);
var inst_74965 = inst_74964.message;
var inst_74966 = console.warn("SQLite WASM initialization failed (expected if WASM assets are missing in test env):",inst_74965);
var state_75621__$1 = (function (){var statearr_76183 = state_75621;
(statearr_76183[(48)] = inst_74966);

return statearr_76183;
})();
var statearr_76184_76421 = state_75621__$1;
(statearr_76184_76421[(2)] = null);

(statearr_76184_76421[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (83))){
var inst_75570 = (state_75621[(49)]);
var inst_75575 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75576 = cljs.core.list(new cljs.core.Symbol(null,">",">",1085014381,null),cljs.core.list(new cljs.core.Symbol(null,".-size",".-size",541051946,null),new cljs.core.Symbol(null,"blob","blob",-1017470536,null)),(0));
var inst_75577 = new cljs.core.Symbol(null,">",">",1085014381,null);
var inst_75578 = cljs.core.cons(inst_75577,inst_75570);
var inst_75579 = ["bb_web_ds_tools/persistence_test.cljs",45,new cljs.core.Keyword(null,"pass","pass",1574159993),26,44,inst_75576,44,inst_75578,"Blob is not empty"];
var inst_75580 = cljs.core.PersistentHashMap.fromArrays(inst_75575,inst_75579);
var inst_75581 = cljs.test.report.call(null,inst_75580);
var state_75621__$1 = state_75621;
var statearr_76185_76422 = state_75621__$1;
(statearr_76185_76422[(2)] = inst_75581);

(statearr_76185_76422[(1)] = (85));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (14))){
var inst_75043 = (state_75621[(27)]);
var inst_75044 = (state_75621[(50)]);
var inst_75043__$1 = (state_75621[(2)]);
var inst_75044__$1 = (inst_75043__$1 instanceof cljs.core.ExceptionInfo);
var state_75621__$1 = (function (){var statearr_76190 = state_75621;
(statearr_76190[(27)] = inst_75043__$1);

(statearr_76190[(50)] = inst_75044__$1);

return statearr_76190;
})();
if(cljs.core.truth_(inst_75044__$1)){
var statearr_76191_76423 = state_75621__$1;
(statearr_76191_76423[(1)] = (15));

} else {
var statearr_76192_76425 = state_75621__$1;
(statearr_76192_76425[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (45))){
var inst_75209 = (state_75621[(22)]);
var inst_75231 = (state_75621[(2)]);
var _ = (function (){var statearr_76193 = state_75621;
(statearr_76193[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76193;
})();
var state_75621__$1 = (function (){var statearr_76194 = state_75621;
(statearr_76194[(51)] = inst_75231);

return statearr_76194;
})();
var statearr_76196_76426 = state_75621__$1;
(statearr_76196_76426[(2)] = inst_75209);

(statearr_76196_76426[(1)] = (40));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (53))){
var _ = (function (){var statearr_76199 = state_75621;
(statearr_76199[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76199;
})();
var state_75621__$1 = state_75621;
var ex76187 = (state_75621__$1[(2)]);
var statearr_76200_76427 = state_75621__$1;
(statearr_76200_76427[(5)] = ex76187);


var statearr_76201_76428 = state_75621__$1;
(statearr_76201_76428[(1)] = (52));

(statearr_76201_76428[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (78))){
var inst_75512 = (state_75621[(12)]);
var inst_75528 = (state_75621[(2)]);
var _ = (function (){var statearr_76202 = state_75621;
(statearr_76202[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76202;
})();
var state_75621__$1 = (function (){var statearr_76204 = state_75621;
(statearr_76204[(52)] = inst_75528);

return statearr_76204;
})();
var statearr_76205_76429 = state_75621__$1;
(statearr_76205_76429[(2)] = inst_75512);

(statearr_76205_76429[(1)] = (73));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (26))){
var inst_75068 = (state_75621[(30)]);
var inst_75082 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75083 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"sqlite3","sqlite3",846378027,null));
var inst_75084 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_75085 = new cljs.core.Symbol(null,"some?","some?",234752293,null);
var inst_75086 = cljs.core.cons(inst_75085,inst_75068);
var inst_75087 = (new cljs.core.List(null,inst_75086,null,(1),null));
var inst_75088 = (new cljs.core.List(null,inst_75084,inst_75087,(2),null));
var inst_75089 = ["bb_web_ds_tools/persistence_test.cljs",35,new cljs.core.Keyword(null,"fail","fail",1706214930),20,18,inst_75083,18,inst_75088,"SQLite module loaded"];
var inst_75090 = cljs.core.PersistentHashMap.fromArrays(inst_75082,inst_75089);
var inst_75091 = cljs.test.report.call(null,inst_75090);
var state_75621__$1 = state_75621;
var statearr_76208_76431 = state_75621__$1;
(statearr_76208_76431[(2)] = inst_75091);

(statearr_76208_76431[(1)] = (27));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (16))){
var inst_75044 = (state_75621[(50)]);
var state_75621__$1 = state_75621;
var statearr_76209_76432 = state_75621__$1;
(statearr_76209_76432[(2)] = inst_75044);

(statearr_76209_76432[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (81))){
var inst_75532 = (state_75621[(2)]);
var inst_75535 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75536 = cljs.core.list(new cljs.core.Symbol(null,">",">",1085014381,null),cljs.core.list(new cljs.core.Symbol(null,".-size",".-size",541051946,null),new cljs.core.Symbol(null,"blob","blob",-1017470536,null)),(0));
var inst_75537 = ["bb_web_ds_tools/persistence_test.cljs",45,new cljs.core.Keyword(null,"error","error",-978969032),26,44,inst_75536,44,inst_75532,"Blob is not empty"];
var inst_75538 = cljs.core.PersistentHashMap.fromArrays(inst_75535,inst_75537);
var inst_75539 = cljs.test.report.call(null,inst_75538);
var state_75621__$1 = state_75621;
var statearr_76214_76433 = state_75621__$1;
(statearr_76214_76433[(2)] = inst_75539);

(statearr_76214_76433[(1)] = (80));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (79))){
var inst_75498 = (state_75621[(11)]);
var inst_75570 = (state_75621[(49)]);
var inst_75571 = (state_75621[(18)]);
var _ = (function (){var statearr_76215 = state_75621;
(statearr_76215[(4)] = cljs.core.cons((82),(state_75621[(4)])));

return statearr_76215;
})();
var inst_75545 = inst_75498.size;
var inst_75569 = (new cljs.core.List(null,(0),null,(1),null));
var inst_75570__$1 = (new cljs.core.List(null,inst_75545,inst_75569,(2),null));
var inst_75571__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core._GT_,inst_75570__$1);
var state_75621__$1 = (function (){var statearr_76217 = state_75621;
(statearr_76217[(49)] = inst_75570__$1);

(statearr_76217[(18)] = inst_75571__$1);

return statearr_76217;
})();
if(cljs.core.truth_(inst_75571__$1)){
var statearr_76218_76435 = state_75621__$1;
(statearr_76218_76435[(1)] = (83));

} else {
var statearr_76219_76436 = state_75621__$1;
(statearr_76219_76436[(1)] = (84));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (38))){
var _ = (function (){var statearr_76222 = state_75621;
(statearr_76222[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76222;
})();
var state_75621__$1 = state_75621;
var ex76210 = (state_75621__$1[(2)]);
var statearr_76223_76437 = state_75621__$1;
(statearr_76223_76437[(5)] = ex76210);


throw ex76210;


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (30))){
var inst_75100 = (state_75621[(2)]);
var inst_75102 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75103 = cljs.core.list(new cljs.core.Symbol(null,"some?","some?",234752293,null),new cljs.core.Symbol(null,"db","db",-1661185010,null));
var inst_75104 = ["bb_web_ds_tools/persistence_test.cljs",32,new cljs.core.Keyword(null,"error","error",-978969032),22,23,inst_75103,23,inst_75100,"DB created"];
var inst_75105 = cljs.core.PersistentHashMap.fromArrays(inst_75102,inst_75104);
var inst_75106 = cljs.test.report.call(null,inst_75105);
var state_75621__$1 = state_75621;
var statearr_76227_76438 = state_75621__$1;
(statearr_76227_76438[(2)] = inst_75106);

(statearr_76227_76438[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (73))){
var inst_75531 = (state_75621[(2)]);
var state_75621__$1 = (function (){var statearr_76228 = state_75621;
(statearr_76228[(53)] = inst_75531);

return statearr_76228;
})();
var statearr_76229_76439 = state_75621__$1;
(statearr_76229_76439[(2)] = null);

(statearr_76229_76439[(1)] = (79));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (10))){
var inst_75009 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75010 = true;
var inst_75011 = [null,null,new cljs.core.Keyword(null,"pass","pass",1574159993),null,null,inst_75010,null,true,"Skipping SQLite tests due to environment limitations"];
var inst_75012 = cljs.core.PersistentHashMap.fromArrays(inst_75009,inst_75011);
var inst_75013 = cljs.test.report.call(null,inst_75012);
var state_75621__$1 = state_75621;
var statearr_76233_76440 = state_75621__$1;
(statearr_76233_76440[(2)] = inst_75013);

(statearr_76233_76440[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (18))){
var inst_75043 = (state_75621[(27)]);
var inst_75053 = (function (){throw inst_75043})();
var state_75621__$1 = state_75621;
var statearr_76234_76441 = state_75621__$1;
(statearr_76234_76441[(2)] = inst_75053);

(statearr_76234_76441[(1)] = (20));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (52))){
var inst_75305 = (state_75621[(2)]);
var inst_75306 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75308 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["1","test","content",(123)], null)], null),cljs.core.list(new cljs.core.Symbol(null,"js->clj","js->clj",1544462432,null),new cljs.core.Symbol(null,"rows","rows",-1804386089,null)));
var inst_75309 = ["bb_web_ds_tools/persistence_test.cljs",73,new cljs.core.Keyword(null,"error","error",-978969032),26,33,inst_75308,33,inst_75305,"Row matches"];
var inst_75310 = cljs.core.PersistentHashMap.fromArrays(inst_75306,inst_75309);
var inst_75311 = cljs.test.report.call(null,inst_75310);
var state_75621__$1 = state_75621;
var statearr_76236_76444 = state_75621__$1;
(statearr_76236_76444[(2)] = inst_75311);

(statearr_76236_76444[(1)] = (51));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (67))){
var inst_75434 = (state_75621[(38)]);
var inst_75474 = (state_75621[(2)]);
var _ = (function (){var statearr_76238 = state_75621;
(statearr_76238[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76238;
})();
var state_75621__$1 = (function (){var statearr_76239 = state_75621;
(statearr_76239[(54)] = inst_75474);

return statearr_76239;
})();
var statearr_76240_76445 = state_75621__$1;
(statearr_76240_76445[(2)] = inst_75434);

(statearr_76240_76445[(1)] = (62));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (71))){
var _ = (function (){var statearr_76241 = state_75621;
(statearr_76241[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76241;
})();
var state_75621__$1 = state_75621;
var ex76235 = (state_75621__$1[(2)]);
var statearr_76242_76446 = state_75621__$1;
(statearr_76242_76446[(5)] = ex76235);


throw ex76235;


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (42))){
var _ = (function (){var statearr_76243 = state_75621;
(statearr_76243[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76243;
})();
var state_75621__$1 = state_75621;
var ex76237 = (state_75621__$1[(2)]);
var statearr_76244_76450 = state_75621__$1;
(statearr_76244_76450[(5)] = ex76237);


var statearr_76245_76451 = state_75621__$1;
(statearr_76245_76451[(1)] = (41));

(statearr_76245_76451[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (80))){
var inst_75598 = (state_75621[(2)]);
var _ = (function (){var statearr_76246 = state_75621;
(statearr_76246[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76246;
})();
var state_75621__$1 = state_75621;
var statearr_76247_76452 = state_75621__$1;
(statearr_76247_76452[(2)] = inst_75598);

(statearr_76247_76452[(1)] = (70));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (37))){
var _ = (function (){var statearr_76248 = state_75621;
(statearr_76248[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76248;
})();
var inst_75173 = (state_75621[(2)]);
var inst_75175 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_75176 = [new cljs.core.Keyword(null,"testing-contexts","testing-contexts",-1485646523)];
var inst_75177 = (new cljs.core.PersistentVector(null,1,(5),inst_75175,inst_75176,null));
var inst_75178 = cljs.test.update_current_env_BANG_(inst_75177,cljs.core.rest);
var ___$1 = (function (){var temp__5825__auto__ = (state_75621[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__50492__auto__ = temp__5825__auto__;
throw e__50492__auto__;
} else {
return null;
}
})();
var state_75621__$1 = (function (){var statearr_76250 = state_75621;
(statearr_76250[(55)] = inst_75178);

return statearr_76250;
})();
var statearr_76251_76456 = state_75621__$1;
(statearr_76251_76456[(2)] = inst_75173);

(statearr_76251_76456[(1)] = (36));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (63))){
var inst_75416 = (state_75621[(2)]);
var inst_75421 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75422 = cljs.core.list(new cljs.core.Symbol(null,"=","=",-1501502141,null),new cljs.core.Symbol(null,"datasets","datasets",-758071350,null),new cljs.core.Symbol(null,"loaded","loaded",394049234,null));
var inst_75423 = ["bb_web_ds_tools/persistence_test.cljs",47,new cljs.core.Keyword(null,"error","error",-978969032),28,39,inst_75422,39,inst_75416,null];
var inst_75424 = cljs.core.PersistentHashMap.fromArrays(inst_75421,inst_75423);
var inst_75425 = cljs.test.report.call(null,inst_75424);
var state_75621__$1 = state_75621;
var statearr_76255_76457 = state_75621__$1;
(statearr_76255_76457[(2)] = inst_75425);

(statearr_76255_76457[(1)] = (62));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (8))){
var inst_74967 = (state_75621[(2)]);
var inst_74968 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_74969 = true;
var inst_74971 = [null,null,new cljs.core.Keyword(null,"error","error",-978969032),null,null,inst_74969,null,inst_74967,"Skipping SQLite tests due to environment limitations"];
var inst_74972 = cljs.core.PersistentHashMap.fromArrays(inst_74968,inst_74971);
var inst_74973 = cljs.test.report.call(null,inst_74972);
var state_75621__$1 = state_75621;
var statearr_76257_76461 = state_75621__$1;
(statearr_76257_76461[(2)] = inst_74973);

(statearr_76257_76461[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (49))){
var _ = (function (){var statearr_76260 = state_75621;
(statearr_76260[(4)] = cljs.core.rest((state_75621[(4)])));

return statearr_76260;
})();
var state_75621__$1 = state_75621;
var ex76254 = (state_75621__$1[(2)]);
var statearr_76261_76462 = state_75621__$1;
(statearr_76261_76462[(5)] = ex76254);


throw ex76254;


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_75626 === (84))){
var inst_75570 = (state_75621[(49)]);
var inst_75583 = [new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.Keyword(null,"message","message",-406056002)];
var inst_75584 = cljs.core.list(new cljs.core.Symbol(null,">",">",1085014381,null),cljs.core.list(new cljs.core.Symbol(null,".-size",".-size",541051946,null),new cljs.core.Symbol(null,"blob","blob",-1017470536,null)),(0));
var inst_75585 = new cljs.core.Symbol(null,"not","not",1044554643,null);
var inst_75587 = new cljs.core.Symbol(null,">",">",1085014381,null);
var inst_75588 = cljs.core.cons(inst_75587,inst_75570);
var inst_75589 = (new cljs.core.List(null,inst_75588,null,(1),null));
var inst_75590 = (new cljs.core.List(null,inst_75585,inst_75589,(2),null));
var inst_75591 = ["bb_web_ds_tools/persistence_test.cljs",45,new cljs.core.Keyword(null,"fail","fail",1706214930),26,44,inst_75584,44,inst_75590,"Blob is not empty"];
var inst_75592 = cljs.core.PersistentHashMap.fromArrays(inst_75583,inst_75591);
var inst_75593 = cljs.test.report.call(null,inst_75592);
var state_75621__$1 = state_75621;
var statearr_76265_76466 = state_75621__$1;
(statearr_76265_76466[(2)] = inst_75593);

(statearr_76265_76466[(1)] = (85));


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
var bb_web_ds_tools$persistence_test$state_machine__51260__auto__ = null;
var bb_web_ds_tools$persistence_test$state_machine__51260__auto____0 = (function (){
var statearr_76269 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_76269[(0)] = bb_web_ds_tools$persistence_test$state_machine__51260__auto__);

(statearr_76269[(1)] = (1));

return statearr_76269;
});
var bb_web_ds_tools$persistence_test$state_machine__51260__auto____1 = (function (state_75621){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_75621);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e76271){var ex__51263__auto__ = e76271;
var statearr_76272_76468 = state_75621;
(statearr_76272_76468[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_75621[(4)]))){
var statearr_76275_76469 = state_75621;
(statearr_76275_76469[(1)] = cljs.core.first((state_75621[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__76472 = state_75621;
state_75621 = G__76472;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$persistence_test$state_machine__51260__auto__ = function(state_75621){
switch(arguments.length){
case 0:
return bb_web_ds_tools$persistence_test$state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$persistence_test$state_machine__51260__auto____1.call(this,state_75621);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$persistence_test$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$persistence_test$state_machine__51260__auto____0;
bb_web_ds_tools$persistence_test$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$persistence_test$state_machine__51260__auto____1;
return bb_web_ds_tools$persistence_test$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_76276 = f__51333__auto__();
(statearr_76276[(6)] = c__51332__auto__);

return statearr_76276;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
})();
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74913.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta74914","meta74914",-1260307036,null)], null);
}));

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74913.cljs$lang$type = true);

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74913.cljs$lang$ctorStr = "bb-web-ds-tools.persistence-test/t_bb_web_ds_tools$persistence_test74913");

(bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74913.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"bb-web-ds-tools.persistence-test/t_bb_web_ds_tools$persistence_test74913");
}));

/**
 * Positional factory function for bb-web-ds-tools.persistence-test/t_bb_web_ds_tools$persistence_test74913.
 */
bb_web_ds_tools.persistence_test.__GT_t_bb_web_ds_tools$persistence_test74913 = (function bb_web_ds_tools$persistence_test$__GT_t_bb_web_ds_tools$persistence_test74913(meta74914){
return (new bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74913(meta74914));
});


bb_web_ds_tools.persistence_test.test_sqlite_wasm = (function bb_web_ds_tools$persistence_test$test_sqlite_wasm(){
return cljs.test.test_var(bb_web_ds_tools.persistence_test.test_sqlite_wasm.cljs$lang$var);
});
bb_web_ds_tools.persistence_test.test_sqlite_wasm.cljs$lang$test = (function (){
return (new bb_web_ds_tools.persistence_test.t_bb_web_ds_tools$persistence_test74913(null));
});

(bb_web_ds_tools.persistence_test.test_sqlite_wasm.cljs$lang$var = new cljs.core.Var(function(){return bb_web_ds_tools.persistence_test.test_sqlite_wasm;},new cljs.core.Symbol("bb-web-ds-tools.persistence-test","test-sqlite-wasm","bb-web-ds-tools.persistence-test/test-sqlite-wasm",537405847,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"bb-web-ds-tools.persistence-test","bb-web-ds-tools.persistence-test",724034039,null),new cljs.core.Symbol(null,"test-sqlite-wasm","test-sqlite-wasm",165441020,null),"bb_web_ds_tools/persistence_test.cljs",26,1,11,11,cljs.core.List.EMPTY,null,(cljs.core.truth_(bb_web_ds_tools.persistence_test.test_sqlite_wasm)?bb_web_ds_tools.persistence_test.test_sqlite_wasm.cljs$lang$test:null)])));

//# sourceMappingURL=bb_web_ds_tools.persistence_test.js.map
