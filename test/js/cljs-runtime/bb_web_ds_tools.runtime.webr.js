import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.components.async_buffer.js";
import "./bb_web_ds_tools.portal.js";
import "./cljs.core.async.js";
import "./cljs.core.async.interop.js";
import "./cljs.pprint.js";
import "./clojure.string.js";
import "./re_frame.core.js";
goog.provide('bb_web_ds_tools.runtime.webr');
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.runtime !== 'undefined') && (typeof bb_web_ds_tools.runtime.webr !== 'undefined') && (typeof bb_web_ds_tools.runtime.webr.webr_instance !== 'undefined')){
} else {
bb_web_ds_tools.runtime.webr.webr_instance = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
bb_web_ds_tools.runtime.webr.to_js = (function bb_web_ds_tools$runtime$webr$to_js(obj){
return obj.toJs();
});
bb_web_ds_tools.runtime.webr.get_shelter_class = (function bb_web_ds_tools$runtime$webr$get_shelter_class(webr){
return webr.Shelter;
});
bb_web_ds_tools.runtime.webr.init_obj = (function bb_web_ds_tools$runtime$webr$init_obj(obj){
return obj.init();
});
bb_web_ds_tools.runtime.webr.capture_r = (function bb_web_ds_tools$runtime$webr$capture_r(shelter,code,options){
return shelter.captureR(code,options);
});
bb_web_ds_tools.runtime.webr.purge_shelter = (function bb_web_ds_tools$runtime$webr$purge_shelter(shelter){
return shelter.purge();
});
bb_web_ds_tools.runtime.webr.get_result_props = (function bb_web_ds_tools$runtime$webr$get_result_props(res){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [res.output,res.images,res.result], null);
});
bb_web_ds_tools.runtime.webr.get_width = (function bb_web_ds_tools$runtime$webr$get_width(obj){
return obj.width;
});
bb_web_ds_tools.runtime.webr.get_height = (function bb_web_ds_tools$runtime$webr$get_height(obj){
return obj.height;
});
bb_web_ds_tools.runtime.webr.get_global_env = (function bb_web_ds_tools$runtime$webr$get_global_env(webr){
return webr.globalEnv;
});
bb_web_ds_tools.runtime.webr.bind_r = (function bb_web_ds_tools$runtime$webr$bind_r(env,name,val){
return env.bind(name,val);
});
bb_web_ds_tools.runtime.webr.get_r = (function bb_web_ds_tools$runtime$webr$get_r(env,name){
return env.get(name);
});
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.runtime !== 'undefined') && (typeof bb_web_ds_tools.runtime.webr !== 'undefined') && (typeof bb_web_ds_tools.runtime.webr.input_buffer !== 'undefined')){
} else {
bb_web_ds_tools.runtime.webr.input_buffer = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1000));
}
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.runtime !== 'undefined') && (typeof bb_web_ds_tools.runtime.webr !== 'undefined') && (typeof bb_web_ds_tools.runtime.webr.flush_BANG_ !== 'undefined')){
} else {
bb_web_ds_tools.runtime.webr.flush_BANG_ = bb_web_ds_tools.components.async_buffer.create(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"input-chan","input-chan",-1487255360),bb_web_ds_tools.runtime.webr.input_buffer,new cljs.core.Keyword(null,"flush-interval-ms","flush-interval-ms",825614360),(50),new cljs.core.Keyword(null,"on-flush","on-flush",1802855488),(function (xs){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("portal.viewer","code","portal.viewer/code",-1645894814),clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",xs)], null),new cljs.core.Keyword("portal.viewer","hiccup","portal.viewer/hiccup",1221547442)], null));
})], null));
}
bb_web_ds_tools.runtime.webr.portal_submit = (function bb_web_ds_tools$runtime$webr$portal_submit(var_args){
var args__5903__auto__ = [];
var len__5897__auto___61669 = arguments.length;
var i__5898__auto___61670 = (0);
while(true){
if((i__5898__auto___61670 < len__5897__auto___61669)){
args__5903__auto__.push((arguments[i__5898__auto___61670]));

var G__61671 = (i__5898__auto___61670 + (1));
i__5898__auto___61670 = G__61671;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.runtime.webr.portal_submit.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.runtime.webr.portal_submit.cljs$core$IFn$_invoke$arity$variadic = (function (p__60272,p__60273){
var map__60274 = p__60272;
var map__60274__$1 = cljs.core.__destructure_map(map__60274);
var value = map__60274__$1;
var text = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60274__$1,new cljs.core.Keyword(null,"text","text",-1790561697));
var vec__60275 = p__60273;
var viewer = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60275,(0),null);
var viewer__$1 = (function (){var or__5162__auto__ = viewer;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(value),new cljs.core.Keyword(null,"code","code",1586293142))){
return new cljs.core.Keyword("portal.viewer","code","portal.viewer/code",-1645894814);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(value),new cljs.core.Keyword(null,"result","result",1415092211))){
var v = new cljs.core.Keyword(null,"value","value",305978217).cljs$core$IFn$_invoke$arity$1(value);
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(v);
if(and__5160__auto__){
var or__5162__auto____$1 = new cljs.core.Keyword(null,"image","image",-58725096).cljs$core$IFn$_invoke$arity$1(v);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return new cljs.core.Keyword(null,"beatmap","beatmap",1748689117).cljs$core$IFn$_invoke$arity$1(v);
}
} else {
return and__5160__auto__;
}
})())){
return new cljs.core.Keyword("portal.viewer","image","portal.viewer/image",-61327676);
} else {
return new cljs.core.Keyword("portal.viewer","edn","portal.viewer/edn",1319461537);

}
} else {
if(cljs.core.truth_((function (){var G__60279 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(value);
var fexpr__60278 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"stderr","stderr",-1571650309),null,new cljs.core.Keyword(null,"stdout","stdout",-531490018),null], null), null);
return (fexpr__60278.cljs$core$IFn$_invoke$arity$1 ? fexpr__60278.cljs$core$IFn$_invoke$arity$1(G__60279) : fexpr__60278.call(null,G__60279));
})())){
return new cljs.core.Keyword("portal.viewer","hiccup","portal.viewer/hiccup",1221547442);
} else {
return null;

}
}
}
}
})();
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(value),new cljs.core.Keyword(null,"code","code",1586293142));
if(and__5160__auto__){
return text;
} else {
return and__5160__auto__;
}
})())){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),text,viewer__$1], null));
} else {
if(cljs.core.truth_(text)){
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_60283){
var state_val_60284 = (state_60283[(1)]);
if((state_val_60284 === (1))){
var state_60283__$1 = state_60283;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_60283__$1,(2),bb_web_ds_tools.runtime.webr.input_buffer,text);
} else {
if((state_val_60284 === (2))){
var inst_60281 = (state_60283[(2)]);
var state_60283__$1 = state_60283;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60283__$1,inst_60281);
} else {
return null;
}
}
});
return (function() {
var bb_web_ds_tools$runtime$webr$state_machine__51246__auto__ = null;
var bb_web_ds_tools$runtime$webr$state_machine__51246__auto____0 = (function (){
var statearr_60285 = [null,null,null,null,null,null,null];
(statearr_60285[(0)] = bb_web_ds_tools$runtime$webr$state_machine__51246__auto__);

(statearr_60285[(1)] = (1));

return statearr_60285;
});
var bb_web_ds_tools$runtime$webr$state_machine__51246__auto____1 = (function (state_60283){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_60283);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e60286){var ex__51249__auto__ = e60286;
var statearr_60287_61674 = state_60283;
(statearr_60287_61674[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_60283[(4)]))){
var statearr_60288_61675 = state_60283;
(statearr_60288_61675[(1)] = cljs.core.first((state_60283[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61676 = state_60283;
state_60283 = G__61676;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$state_machine__51246__auto__ = function(state_60283){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$state_machine__51246__auto____1.call(this,state_60283);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$state_machine__51246__auto____0;
bb_web_ds_tools$runtime$webr$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$state_machine__51246__auto____1;
return bb_web_ds_tools$runtime$webr$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_60289 = f__51282__auto__();
(statearr_60289[(6)] = c__51281__auto__);

return statearr_60289;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
} else {
bb_web_ds_tools.runtime.webr.flush_BANG_();

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),new cljs.core.Keyword(null,"value","value",305978217).cljs$core$IFn$_invoke$arity$1(value),viewer__$1], null));

}
}
}));

(bb_web_ds_tools.runtime.webr.portal_submit.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.runtime.webr.portal_submit.cljs$lang$applyTo = (function (seq60270){
var G__60271 = cljs.core.first(seq60270);
var seq60270__$1 = cljs.core.next(seq60270);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__60271,seq60270__$1);
}));

bb_web_ds_tools.runtime.webr.image_bitmap__GT_data_url = (function bb_web_ds_tools$runtime$webr$image_bitmap__GT_data_url(image_bitmap){
try{var canvas = document.createElement("canvas");
var ctx = canvas.getContext("2d");
(canvas.width = image_bitmap.width);

(canvas.height = image_bitmap.height);

ctx.drawImage(image_bitmap,(0),(0));

return canvas.toDataURL();
}finally {if(cljs.core.truth_((function (){var and__5160__auto__ = image_bitmap;
if(cljs.core.truth_(and__5160__auto__)){
return image_bitmap.close;
} else {
return and__5160__auto__;
}
})())){
image_bitmap.close();
} else {
}
}});
bb_web_ds_tools.runtime.webr.process_output_msg = (function bb_web_ds_tools$runtime$webr$process_output_msg(msg){
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_60358){
var state_val_60359 = (state_60358[(1)]);
if((state_val_60359 === (7))){
var inst_60354 = (state_60358[(2)]);
var state_60358__$1 = state_60358;
var statearr_60360_61680 = state_60358__$1;
(statearr_60360_61680[(2)] = inst_60354);

(statearr_60360_61680[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (20))){
var inst_60334 = (state_60358[(7)]);
var inst_60338 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(inst_60334));
var state_60358__$1 = state_60358;
var statearr_60361_61681 = state_60358__$1;
(statearr_60361_61681[(2)] = inst_60338);

(statearr_60361_61681[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (1))){
var inst_60290 = (state_60358[(8)]);
var inst_60290__$1 = msg.type;
var inst_60291 = msg.data;
var inst_60292 = ["stderr",null,"stdout",null];
var inst_60293 = (new cljs.core.PersistentArrayMap(null,2,inst_60292,null));
var inst_60294 = (new cljs.core.PersistentHashSet(null,inst_60293,null));
var inst_60295 = (inst_60294.cljs$core$IFn$_invoke$arity$1 ? inst_60294.cljs$core$IFn$_invoke$arity$1(inst_60290__$1) : inst_60294.call(null,inst_60290__$1));
var state_60358__$1 = (function (){var statearr_60362 = state_60358;
(statearr_60362[(8)] = inst_60290__$1);

(statearr_60362[(9)] = inst_60291);

return statearr_60362;
})();
if(cljs.core.truth_(inst_60295)){
var statearr_60363_61682 = state_60358__$1;
(statearr_60363_61682[(1)] = (2));

} else {
var statearr_60364_61683 = state_60358__$1;
(statearr_60364_61683[(1)] = (3));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (24))){
var inst_60352 = (state_60358[(2)]);
var state_60358__$1 = state_60358;
var statearr_60365_61684 = state_60358__$1;
(statearr_60365_61684[(2)] = inst_60352);

(statearr_60365_61684[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (4))){
var inst_60356 = (state_60358[(2)]);
var state_60358__$1 = state_60358;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60358__$1,inst_60356);
} else {
if((state_val_60359 === (15))){
var inst_60328 = (state_60358[(2)]);
var state_60358__$1 = state_60358;
if(cljs.core.truth_(inst_60328)){
var statearr_60366_61689 = state_60358__$1;
(statearr_60366_61689[(1)] = (16));

} else {
var statearr_60367_61690 = state_60358__$1;
(statearr_60367_61690[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (21))){
var inst_60290 = (state_60358[(8)]);
var inst_60340 = (state_60358[(2)]);
var inst_60341 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_60342 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(inst_60290);
var inst_60343 = [inst_60342,inst_60340];
var inst_60344 = cljs.core.PersistentHashMap.fromArrays(inst_60341,inst_60343);
var _ = (function (){var statearr_60368 = state_60358;
(statearr_60368[(4)] = cljs.core.rest((state_60358[(4)])));

return statearr_60368;
})();
var state_60358__$1 = state_60358;
var statearr_60369_61695 = state_60358__$1;
(statearr_60369_61695[(2)] = inst_60344);

(statearr_60369_61695[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (13))){
var inst_60320 = (state_60358[(10)]);
var inst_60323 = cljs.core.ex_data(inst_60320);
var inst_60324 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_60323);
var inst_60325 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_60324,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_60358__$1 = state_60358;
var statearr_60370_61696 = state_60358__$1;
(statearr_60370_61696[(2)] = inst_60325);

(statearr_60370_61696[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (22))){
var state_60358__$1 = state_60358;
var statearr_60371_61701 = state_60358__$1;
(statearr_60371_61701[(2)] = null);

(statearr_60371_61701[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (6))){
var state_60358__$1 = state_60358;
var statearr_60372_61702 = state_60358__$1;
(statearr_60372_61702[(1)] = (22));



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (17))){
var inst_60320 = (state_60358[(10)]);
var state_60358__$1 = state_60358;
var statearr_60374_61703 = state_60358__$1;
(statearr_60374_61703[(2)] = inst_60320);

(statearr_60374_61703[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (3))){
var inst_60290 = (state_60358[(8)]);
var inst_60302 = ["message",null,"warning",null];
var inst_60303 = (new cljs.core.PersistentArrayMap(null,2,inst_60302,null));
var inst_60304 = (new cljs.core.PersistentHashSet(null,inst_60303,null));
var inst_60305 = (inst_60304.cljs$core$IFn$_invoke$arity$1 ? inst_60304.cljs$core$IFn$_invoke$arity$1(inst_60290) : inst_60304.call(null,inst_60290));
var state_60358__$1 = state_60358;
if(cljs.core.truth_(inst_60305)){
var statearr_60375_61708 = state_60358__$1;
(statearr_60375_61708[(1)] = (5));

} else {
var statearr_60376_61709 = state_60358__$1;
(statearr_60376_61709[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (12))){
var inst_60320 = (state_60358[(10)]);
var inst_60321 = (state_60358[(11)]);
var inst_60320__$1 = (state_60358[(2)]);
var inst_60321__$1 = (inst_60320__$1 instanceof cljs.core.ExceptionInfo);
var state_60358__$1 = (function (){var statearr_60377 = state_60358;
(statearr_60377[(10)] = inst_60320__$1);

(statearr_60377[(11)] = inst_60321__$1);

return statearr_60377;
})();
if(cljs.core.truth_(inst_60321__$1)){
var statearr_60378_61712 = state_60358__$1;
(statearr_60378_61712[(1)] = (13));

} else {
var statearr_60379_61713 = state_60358__$1;
(statearr_60379_61713[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (2))){
var inst_60290 = (state_60358[(8)]);
var inst_60291 = (state_60358[(9)]);
var inst_60297 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_60298 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(inst_60290);
var inst_60299 = [inst_60298,inst_60291];
var inst_60300 = cljs.core.PersistentHashMap.fromArrays(inst_60297,inst_60299);
var state_60358__$1 = state_60358;
var statearr_60380_61714 = state_60358__$1;
(statearr_60380_61714[(2)] = inst_60300);

(statearr_60380_61714[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (23))){
var state_60358__$1 = state_60358;
var statearr_60382_61715 = state_60358__$1;
(statearr_60382_61715[(2)] = null);

(statearr_60382_61715[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (19))){
var inst_60335 = (state_60358[(12)]);
var state_60358__$1 = state_60358;
var statearr_60383_61716 = state_60358__$1;
(statearr_60383_61716[(2)] = inst_60335);

(statearr_60383_61716[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (11))){
var _ = (function (){var statearr_60384 = state_60358;
(statearr_60384[(4)] = cljs.core.rest((state_60358[(4)])));

return statearr_60384;
})();
var state_60358__$1 = state_60358;
var ex60381 = (state_60358__$1[(2)]);
var statearr_60385_61719 = state_60358__$1;
(statearr_60385_61719[(5)] = ex60381);


var statearr_60386_61720 = state_60358__$1;
(statearr_60386_61720[(1)] = (10));

(statearr_60386_61720[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (9))){
var inst_60347 = (state_60358[(2)]);
var state_60358__$1 = state_60358;
var statearr_60387_61721 = state_60358__$1;
(statearr_60387_61721[(2)] = inst_60347);

(statearr_60387_61721[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (5))){
var state_60358__$1 = state_60358;
var statearr_60388_61722 = state_60358__$1;
(statearr_60388_61722[(2)] = null);

(statearr_60388_61722[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (14))){
var inst_60321 = (state_60358[(11)]);
var state_60358__$1 = state_60358;
var statearr_60389_61723 = state_60358__$1;
(statearr_60389_61723[(2)] = inst_60321);

(statearr_60389_61723[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (16))){
var inst_60320 = (state_60358[(10)]);
var inst_60330 = (function (){throw inst_60320})();
var state_60358__$1 = state_60358;
var statearr_60390_61724 = state_60358__$1;
(statearr_60390_61724[(2)] = inst_60330);

(statearr_60390_61724[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (10))){
var inst_60290 = (state_60358[(8)]);
var inst_60307 = (state_60358[(2)]);
var inst_60308 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_60309 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(inst_60290);
var inst_60310 = [inst_60309,"Error decoding message"];
var inst_60311 = cljs.core.PersistentHashMap.fromArrays(inst_60308,inst_60310);
var state_60358__$1 = (function (){var statearr_60391 = state_60358;
(statearr_60391[(13)] = inst_60307);

return statearr_60391;
})();
var statearr_60392_61725 = state_60358__$1;
(statearr_60392_61725[(2)] = inst_60311);

(statearr_60392_61725[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (18))){
var inst_60334 = (state_60358[(7)]);
var inst_60335 = (state_60358[(12)]);
var inst_60333 = (state_60358[(2)]);
var inst_60334__$1 = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(inst_60333,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
var inst_60335__$1 = new cljs.core.Keyword(null,"message","message",-406056002).cljs$core$IFn$_invoke$arity$1(inst_60334__$1);
var state_60358__$1 = (function (){var statearr_60393 = state_60358;
(statearr_60393[(7)] = inst_60334__$1);

(statearr_60393[(12)] = inst_60335__$1);

return statearr_60393;
})();
if(cljs.core.truth_(inst_60335__$1)){
var statearr_60394_61726 = state_60358__$1;
(statearr_60394_61726[(1)] = (19));

} else {
var statearr_60395_61727 = state_60358__$1;
(statearr_60395_61727[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60359 === (8))){
var inst_60291 = (state_60358[(9)]);
var _ = (function (){var statearr_60396 = state_60358;
(statearr_60396[(4)] = cljs.core.cons((11),(state_60358[(4)])));

return statearr_60396;
})();
var inst_60317 = bb_web_ds_tools.runtime.webr.to_js(inst_60291);
var inst_60318 = cljs.core.async.interop.p__GT_c(inst_60317);
var state_60358__$1 = state_60358;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60358__$1,(12),inst_60318);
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
});
return (function() {
var bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51246__auto__ = null;
var bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51246__auto____0 = (function (){
var statearr_60397 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_60397[(0)] = bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51246__auto__);

(statearr_60397[(1)] = (1));

return statearr_60397;
});
var bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51246__auto____1 = (function (state_60358){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_60358);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e60398){var ex__51249__auto__ = e60398;
var statearr_60399_61728 = state_60358;
(statearr_60399_61728[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_60358[(4)]))){
var statearr_60400_61729 = state_60358;
(statearr_60400_61729[(1)] = cljs.core.first((state_60358[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61730 = state_60358;
state_60358 = G__61730;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51246__auto__ = function(state_60358){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51246__auto____1.call(this,state_60358);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51246__auto____0;
bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51246__auto____1;
return bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_60401 = f__51282__auto__();
(statearr_60401[(6)] = c__51281__auto__);

return statearr_60401;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
});
bb_web_ds_tools.runtime.webr.process_capture_msgs = (function bb_web_ds_tools$runtime$webr$process_capture_msgs(output){
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_60441){
var state_val_60442 = (state_60441[(1)]);
if((state_val_60442 === (7))){
var inst_60418 = (state_60441[(7)]);
var inst_60425 = (state_60441[(8)]);
var inst_60427 = (state_60441[(2)]);
var inst_60428 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(inst_60418,inst_60427);
var state_60441__$1 = (function (){var statearr_60443 = state_60441;
(statearr_60443[(9)] = inst_60428);

return statearr_60443;
})();
if(cljs.core.truth_(inst_60425)){
var statearr_60444_61731 = state_60441__$1;
(statearr_60444_61731[(1)] = (8));

} else {
var statearr_60445_61732 = state_60441__$1;
(statearr_60445_61732[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60442 === (1))){
var inst_60403 = (state_60441[(10)]);
var inst_60402 = cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(output);
var inst_60403__$1 = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.runtime.webr.process_output_msg,inst_60402);
var inst_60404 = cljs.core.seq(inst_60403__$1);
var state_60441__$1 = (function (){var statearr_60446 = state_60441;
(statearr_60446[(10)] = inst_60403__$1);

return statearr_60446;
})();
if(inst_60404){
var statearr_60447_61733 = state_60441__$1;
(statearr_60447_61733[(1)] = (2));

} else {
var statearr_60448_61734 = state_60441__$1;
(statearr_60448_61734[(1)] = (3));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60442 === (4))){
var inst_60439 = (state_60441[(2)]);
var state_60441__$1 = state_60441;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60441__$1,inst_60439);
} else {
if((state_val_60442 === (6))){
var inst_60435 = (state_60441[(2)]);
var state_60441__$1 = state_60441;
var statearr_60449_61735 = state_60441__$1;
(statearr_60449_61735[(2)] = inst_60435);

(statearr_60449_61735[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60442 === (3))){
var inst_60437 = cljs.core.PersistentVector.EMPTY;
var state_60441__$1 = state_60441;
var statearr_60450_61736 = state_60441__$1;
(statearr_60450_61736[(2)] = inst_60437);

(statearr_60450_61736[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60442 === (2))){
var inst_60403 = (state_60441[(10)]);
var inst_60413 = cljs.core.seq(inst_60403);
var inst_60414 = cljs.core.first(inst_60413);
var inst_60415 = cljs.core.next(inst_60413);
var inst_60416 = cljs.core.PersistentVector.EMPTY;
var inst_60417 = inst_60403;
var inst_60418 = inst_60416;
var state_60441__$1 = (function (){var statearr_60451 = state_60441;
(statearr_60451[(11)] = inst_60414);

(statearr_60451[(12)] = inst_60415);

(statearr_60451[(13)] = inst_60417);

(statearr_60451[(7)] = inst_60418);

return statearr_60451;
})();
var statearr_60452_61737 = state_60441__$1;
(statearr_60452_61737[(2)] = null);

(statearr_60452_61737[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60442 === (9))){
var inst_60428 = (state_60441[(9)]);
var state_60441__$1 = state_60441;
var statearr_60453_61738 = state_60441__$1;
(statearr_60453_61738[(2)] = inst_60428);

(statearr_60453_61738[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60442 === (5))){
var inst_60417 = (state_60441[(13)]);
var inst_60423 = cljs.core.seq(inst_60417);
var inst_60424 = cljs.core.first(inst_60423);
var inst_60425 = cljs.core.next(inst_60423);
var state_60441__$1 = (function (){var statearr_60454 = state_60441;
(statearr_60454[(8)] = inst_60425);

return statearr_60454;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60441__$1,(7),inst_60424);
} else {
if((state_val_60442 === (10))){
var inst_60433 = (state_60441[(2)]);
var state_60441__$1 = state_60441;
var statearr_60455_61743 = state_60441__$1;
(statearr_60455_61743[(2)] = inst_60433);

(statearr_60455_61743[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60442 === (8))){
var inst_60425 = (state_60441[(8)]);
var inst_60428 = (state_60441[(9)]);
var inst_60417 = inst_60425;
var inst_60418 = inst_60428;
var state_60441__$1 = (function (){var statearr_60456 = state_60441;
(statearr_60456[(13)] = inst_60417);

(statearr_60456[(7)] = inst_60418);

return statearr_60456;
})();
var statearr_60457_61744 = state_60441__$1;
(statearr_60457_61744[(2)] = null);

(statearr_60457_61744[(1)] = (5));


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
});
return (function() {
var bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51246__auto__ = null;
var bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51246__auto____0 = (function (){
var statearr_60458 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_60458[(0)] = bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51246__auto__);

(statearr_60458[(1)] = (1));

return statearr_60458;
});
var bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51246__auto____1 = (function (state_60441){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_60441);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e60459){var ex__51249__auto__ = e60459;
var statearr_60460_61747 = state_60441;
(statearr_60460_61747[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_60441[(4)]))){
var statearr_60461_61748 = state_60441;
(statearr_60461_61748[(1)] = cljs.core.first((state_60441[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61751 = state_60441;
state_60441 = G__61751;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51246__auto__ = function(state_60441){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51246__auto____1.call(this,state_60441);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51246__auto____0;
bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51246__auto____1;
return bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_60462 = f__51282__auto__();
(statearr_60462[(6)] = c__51281__auto__);

return statearr_60462;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
});
/**
 * Loads the WebR runtime in the main thread. Assigns `webr-instance` only after
 * initialization resolves cleanly so failed boots never poison retries.
 * 
 *   Args:
 *  on-ready (fn): Callback invoked when WebR is ready.
 *  on-error (fn): Callback invoked on load failure.
 * 
 *   Returns:
 *  channel: Core.async channel.
 */
bb_web_ds_tools.runtime.webr.load_runtime_main = (function bb_web_ds_tools$runtime$webr$load_runtime_main(on_ready,on_error){
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_60513){
var state_val_60514 = (state_60513[(1)]);
if((state_val_60514 === (7))){
var inst_60509 = (state_60513[(2)]);
var state_60513__$1 = state_60513;
var statearr_60515_61756 = state_60513__$1;
(statearr_60515_61756[(2)] = inst_60509);

(statearr_60515_61756[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60514 === (1))){
var inst_60463 = cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance);
var state_60513__$1 = state_60513;
if(cljs.core.truth_(inst_60463)){
var statearr_60516_61759 = state_60513__$1;
(statearr_60516_61759[(1)] = (2));

} else {
var statearr_60517_61760 = state_60513__$1;
(statearr_60517_61760[(1)] = (3));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60514 === (4))){
var inst_60511 = (state_60513[(2)]);
var state_60513__$1 = state_60513;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60513__$1,inst_60511);
} else {
if((state_val_60514 === (15))){
var inst_60495 = (state_60513[(2)]);
var state_60513__$1 = state_60513;
if(cljs.core.truth_(inst_60495)){
var statearr_60518_61761 = state_60513__$1;
(statearr_60518_61761[(1)] = (16));

} else {
var statearr_60519_61762 = state_60513__$1;
(statearr_60519_61762[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60514 === (13))){
var inst_60487 = (state_60513[(7)]);
var inst_60490 = cljs.core.ex_data(inst_60487);
var inst_60491 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_60490);
var inst_60492 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_60491,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_60513__$1 = state_60513;
var statearr_60520_61765 = state_60513__$1;
(statearr_60520_61765[(2)] = inst_60492);

(statearr_60520_61765[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60514 === (6))){
var inst_60507 = (on_error.cljs$core$IFn$_invoke$arity$1 ? on_error.cljs$core$IFn$_invoke$arity$1("WebR script not loaded") : on_error.call(null,"WebR script not loaded"));
var state_60513__$1 = state_60513;
var statearr_60521_61767 = state_60513__$1;
(statearr_60521_61767[(2)] = inst_60507);

(statearr_60521_61767[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60514 === (17))){
var inst_60487 = (state_60513[(7)]);
var state_60513__$1 = state_60513;
var statearr_60522_61768 = state_60513__$1;
(statearr_60522_61768[(2)] = inst_60487);

(statearr_60522_61768[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60514 === (3))){
var inst_60467 = (typeof WebR !== 'undefined');
var state_60513__$1 = state_60513;
if(cljs.core.truth_(inst_60467)){
var statearr_60523_61769 = state_60513__$1;
(statearr_60523_61769[(1)] = (5));

} else {
var statearr_60524_61770 = state_60513__$1;
(statearr_60524_61770[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60514 === (12))){
var inst_60487 = (state_60513[(7)]);
var inst_60488 = (state_60513[(8)]);
var inst_60487__$1 = (state_60513[(2)]);
var inst_60488__$1 = (inst_60487__$1 instanceof cljs.core.ExceptionInfo);
var state_60513__$1 = (function (){var statearr_60526 = state_60513;
(statearr_60526[(7)] = inst_60487__$1);

(statearr_60526[(8)] = inst_60488__$1);

return statearr_60526;
})();
if(cljs.core.truth_(inst_60488__$1)){
var statearr_60527_61771 = state_60513__$1;
(statearr_60527_61771[(1)] = (13));

} else {
var statearr_60528_61772 = state_60513__$1;
(statearr_60528_61772[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60514 === (2))){
var inst_60465 = (on_ready.cljs$core$IFn$_invoke$arity$0 ? on_ready.cljs$core$IFn$_invoke$arity$0() : on_ready.call(null));
var state_60513__$1 = state_60513;
var statearr_60529_61773 = state_60513__$1;
(statearr_60529_61773[(2)] = inst_60465);

(statearr_60529_61773[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60514 === (11))){
var _ = (function (){var statearr_60530 = state_60513;
(statearr_60530[(4)] = cljs.core.rest((state_60513[(4)])));

return statearr_60530;
})();
var state_60513__$1 = state_60513;
var ex60525 = (state_60513__$1[(2)]);
var statearr_60531_61778 = state_60513__$1;
(statearr_60531_61778[(5)] = ex60525);


var statearr_60532_61779 = state_60513__$1;
(statearr_60532_61779[(1)] = (10));

(statearr_60532_61779[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60514 === (9))){
var inst_60505 = (state_60513[(2)]);
var state_60513__$1 = state_60513;
var statearr_60533_61780 = state_60513__$1;
(statearr_60533_61780[(2)] = inst_60505);

(statearr_60533_61780[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60514 === (5))){
var state_60513__$1 = state_60513;
var statearr_60534_61781 = state_60513__$1;
(statearr_60534_61781[(2)] = null);

(statearr_60534_61781[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60514 === (14))){
var inst_60488 = (state_60513[(8)]);
var state_60513__$1 = state_60513;
var statearr_60535_61782 = state_60513__$1;
(statearr_60535_61782[(2)] = inst_60488);

(statearr_60535_61782[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60514 === (16))){
var inst_60487 = (state_60513[(7)]);
var inst_60497 = (function (){throw inst_60487})();
var state_60513__$1 = state_60513;
var statearr_60536_61783 = state_60513__$1;
(statearr_60536_61783[(2)] = inst_60497);

(statearr_60536_61783[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60514 === (10))){
var inst_60469 = (state_60513[(2)]);
var inst_60470 = cljs.core.reset_BANG_(bb_web_ds_tools.runtime.webr.webr_instance,null);
var inst_60471 = console.error("WebR Init Error:",inst_60469);
var inst_60472 = (""+"WebR Init failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(inst_60469));
var inst_60473 = (on_error.cljs$core$IFn$_invoke$arity$1 ? on_error.cljs$core$IFn$_invoke$arity$1(inst_60472) : on_error.call(null,inst_60472));
var state_60513__$1 = (function (){var statearr_60537 = state_60513;
(statearr_60537[(9)] = inst_60470);

(statearr_60537[(10)] = inst_60471);

return statearr_60537;
})();
var statearr_60538_61784 = state_60513__$1;
(statearr_60538_61784[(2)] = inst_60473);

(statearr_60538_61784[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60514 === (18))){
var inst_60483 = (state_60513[(11)]);
var inst_60500 = (state_60513[(2)]);
var inst_60501 = cljs.core.reset_BANG_(bb_web_ds_tools.runtime.webr.webr_instance,inst_60483);
var inst_60502 = (on_ready.cljs$core$IFn$_invoke$arity$0 ? on_ready.cljs$core$IFn$_invoke$arity$0() : on_ready.call(null));
var _ = (function (){var statearr_60539 = state_60513;
(statearr_60539[(4)] = cljs.core.rest((state_60513[(4)])));

return statearr_60539;
})();
var state_60513__$1 = (function (){var statearr_60540 = state_60513;
(statearr_60540[(12)] = inst_60500);

(statearr_60540[(13)] = inst_60501);

return statearr_60540;
})();
var statearr_60541_61785 = state_60513__$1;
(statearr_60541_61785[(2)] = inst_60502);

(statearr_60541_61785[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60514 === (8))){
var inst_60483 = (state_60513[(11)]);
var _ = (function (){var statearr_60542 = state_60513;
(statearr_60542[(4)] = cljs.core.cons((11),(state_60513[(4)])));

return statearr_60542;
})();
var inst_60479 = [new cljs.core.Keyword(null,"channelType","channelType",-1693262625),new cljs.core.Keyword(null,"baseUrl","baseUrl",122264109)];
var inst_60480 = [(3),"https://webr.r-wasm.org/v0.6.1/"];
var inst_60481 = cljs.core.PersistentHashMap.fromArrays(inst_60479,inst_60480);
var inst_60482 = cljs.core.clj__GT_js(inst_60481);
var inst_60483__$1 = (new WebR(inst_60482));
var inst_60484 = bb_web_ds_tools.runtime.webr.init_obj(inst_60483__$1);
var inst_60485 = cljs.core.async.interop.p__GT_c(inst_60484);
var state_60513__$1 = (function (){var statearr_60543 = state_60513;
(statearr_60543[(11)] = inst_60483__$1);

return statearr_60543;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60513__$1,(12),inst_60485);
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
});
return (function() {
var bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51246__auto__ = null;
var bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51246__auto____0 = (function (){
var statearr_60544 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_60544[(0)] = bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51246__auto__);

(statearr_60544[(1)] = (1));

return statearr_60544;
});
var bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51246__auto____1 = (function (state_60513){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_60513);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e60545){var ex__51249__auto__ = e60545;
var statearr_60546_61786 = state_60513;
(statearr_60546_61786[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_60513[(4)]))){
var statearr_60547_61787 = state_60513;
(statearr_60547_61787[(1)] = cljs.core.first((state_60513[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61788 = state_60513;
state_60513 = G__61788;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51246__auto__ = function(state_60513){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51246__auto____1.call(this,state_60513);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51246__auto____0;
bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51246__auto____1;
return bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_60548 = f__51282__auto__();
(statearr_60548[(6)] = c__51281__auto__);

return statearr_60548;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
});
bb_web_ds_tools.runtime.webr.strip_internal_keys = (function bb_web_ds_tools$runtime$webr$strip_internal_keys(data){
if(((cljs.core.sequential_QMARK_(data)) && (cljs.core.map_QMARK_(cljs.core.first(data))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__60549_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__60549_SHARP_,new cljs.core.Keyword(null,"_uuid","_uuid",797900280));
}),data);
} else {
return data;
}
});
/**
 * Converts CLJS datasets (map of UUID -> map) to a JS object
 * suitable for binding in R (named list of row-array objects).
 * 
 * Args:
 *   datasets (map): The app-db datasets map.
 *   keys-to-bind (set/seq): Optional. Keys (names) of datasets to bind.
 * 
 * Returns:
 *   js/Object: JS object { name: [row-objects], ... }
 */
bb_web_ds_tools.runtime.webr.datasets__GT_js = (function bb_web_ds_tools$runtime$webr$datasets__GT_js(datasets,keys_to_bind){
var filter_fn = ((cljs.core.seq(keys_to_bind))?cljs.core.set(keys_to_bind):cljs.core.constantly(true));
var ds_map = cljs.core.reduce_kv((function (acc,_,p__60550){
var map__60551 = p__60550;
var map__60551__$1 = cljs.core.__destructure_map(map__60551);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60551__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60551__$1,new cljs.core.Keyword(null,"data","data",-232669377));
if(cljs.core.truth_((filter_fn.cljs$core$IFn$_invoke$arity$1 ? filter_fn.cljs$core$IFn$_invoke$arity$1(name) : filter_fn.call(null,name)))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,name,bb_web_ds_tools.runtime.webr.strip_internal_keys(data));
} else {
return acc;
}
}),cljs.core.PersistentArrayMap.EMPTY,datasets);
return cljs.core.clj__GT_js(ds_map);
});
/**
 * Binds the datasets to the R global environment.
 * 
 * Args:
 *   datasets (map): The datasets from app-db.
 *   keys-to-bind (seq): Optional keys to filter.
 */
bb_web_ds_tools.runtime.webr.bind_datasets = (function bb_web_ds_tools$runtime$webr$bind_datasets(var_args){
var args__5903__auto__ = [];
var len__5897__auto___61789 = arguments.length;
var i__5898__auto___61790 = (0);
while(true){
if((i__5898__auto___61790 < len__5897__auto___61789)){
args__5903__auto__.push((arguments[i__5898__auto___61790]));

var G__61791 = (i__5898__auto___61790 + (1));
i__5898__auto___61790 = G__61791;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.runtime.webr.bind_datasets.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.runtime.webr.bind_datasets.cljs$core$IFn$_invoke$arity$variadic = (function (datasets,p__60554){
var vec__60555 = p__60554;
var keys_to_bind = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60555,(0),null);
if(cljs.core.truth_(cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance))){
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_60589){
var state_val_60590 = (state_60589[(1)]);
if((state_val_60590 === (7))){
var inst_60571 = (state_60589[(7)]);
var inst_60574 = cljs.core.ex_data(inst_60571);
var inst_60575 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_60574);
var inst_60576 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_60575,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_60589__$1 = state_60589;
var statearr_60591_61793 = state_60589__$1;
(statearr_60591_61793[(2)] = inst_60576);

(statearr_60591_61793[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60590 === (1))){
var state_60589__$1 = state_60589;
var statearr_60592_61794 = state_60589__$1;
(statearr_60592_61794[(2)] = null);

(statearr_60592_61794[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60590 === (4))){
var inst_60558 = (state_60589[(2)]);
var inst_60559 = console.error("Failed to bind datasets to R:",inst_60558);
var state_60589__$1 = state_60589;
var statearr_60593_61799 = state_60589__$1;
(statearr_60593_61799[(2)] = inst_60559);

(statearr_60593_61799[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60590 === (6))){
var inst_60571 = (state_60589[(7)]);
var inst_60572 = (state_60589[(8)]);
var inst_60571__$1 = (state_60589[(2)]);
var inst_60572__$1 = (inst_60571__$1 instanceof cljs.core.ExceptionInfo);
var state_60589__$1 = (function (){var statearr_60594 = state_60589;
(statearr_60594[(7)] = inst_60571__$1);

(statearr_60594[(8)] = inst_60572__$1);

return statearr_60594;
})();
if(cljs.core.truth_(inst_60572__$1)){
var statearr_60595_61804 = state_60589__$1;
(statearr_60595_61804[(1)] = (7));

} else {
var statearr_60596_61805 = state_60589__$1;
(statearr_60596_61805[(1)] = (8));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60590 === (3))){
var inst_60587 = (state_60589[(2)]);
var state_60589__$1 = state_60589;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60589__$1,inst_60587);
} else {
if((state_val_60590 === (12))){
var inst_60584 = (state_60589[(2)]);
var _ = (function (){var statearr_60597 = state_60589;
(statearr_60597[(4)] = cljs.core.rest((state_60589[(4)])));

return statearr_60597;
})();
var state_60589__$1 = state_60589;
var statearr_60598_61806 = state_60589__$1;
(statearr_60598_61806[(2)] = inst_60584);

(statearr_60598_61806[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60590 === (2))){
var _ = (function (){var statearr_60599 = state_60589;
(statearr_60599[(4)] = cljs.core.cons((5),(state_60589[(4)])));

return statearr_60599;
})();
var inst_60565 = cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance);
var inst_60566 = bb_web_ds_tools.runtime.webr.datasets__GT_js(datasets,keys_to_bind);
var inst_60567 = bb_web_ds_tools.runtime.webr.get_global_env(inst_60565);
var inst_60568 = bb_web_ds_tools.runtime.webr.bind_r(inst_60567,"datasets",inst_60566);
var inst_60569 = cljs.core.async.interop.p__GT_c(inst_60568);
var state_60589__$1 = state_60589;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60589__$1,(6),inst_60569);
} else {
if((state_val_60590 === (11))){
var inst_60571 = (state_60589[(7)]);
var state_60589__$1 = state_60589;
var statearr_60601_61807 = state_60589__$1;
(statearr_60601_61807[(2)] = inst_60571);

(statearr_60601_61807[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60590 === (9))){
var inst_60579 = (state_60589[(2)]);
var state_60589__$1 = state_60589;
if(cljs.core.truth_(inst_60579)){
var statearr_60602_61808 = state_60589__$1;
(statearr_60602_61808[(1)] = (10));

} else {
var statearr_60603_61809 = state_60589__$1;
(statearr_60603_61809[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60590 === (5))){
var _ = (function (){var statearr_60604 = state_60589;
(statearr_60604[(4)] = cljs.core.rest((state_60589[(4)])));

return statearr_60604;
})();
var state_60589__$1 = state_60589;
var ex60600 = (state_60589__$1[(2)]);
var statearr_60605_61810 = state_60589__$1;
(statearr_60605_61810[(5)] = ex60600);


var statearr_60606_61811 = state_60589__$1;
(statearr_60606_61811[(1)] = (4));

(statearr_60606_61811[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60590 === (10))){
var inst_60571 = (state_60589[(7)]);
var inst_60581 = (function (){throw inst_60571})();
var state_60589__$1 = state_60589;
var statearr_60607_61812 = state_60589__$1;
(statearr_60607_61812[(2)] = inst_60581);

(statearr_60607_61812[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60590 === (8))){
var inst_60572 = (state_60589[(8)]);
var state_60589__$1 = state_60589;
var statearr_60608_61813 = state_60589__$1;
(statearr_60608_61813[(2)] = inst_60572);

(statearr_60608_61813[(1)] = (9));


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
});
return (function() {
var bb_web_ds_tools$runtime$webr$state_machine__51246__auto__ = null;
var bb_web_ds_tools$runtime$webr$state_machine__51246__auto____0 = (function (){
var statearr_60609 = [null,null,null,null,null,null,null,null,null];
(statearr_60609[(0)] = bb_web_ds_tools$runtime$webr$state_machine__51246__auto__);

(statearr_60609[(1)] = (1));

return statearr_60609;
});
var bb_web_ds_tools$runtime$webr$state_machine__51246__auto____1 = (function (state_60589){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_60589);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e60610){var ex__51249__auto__ = e60610;
var statearr_60611_61814 = state_60589;
(statearr_60611_61814[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_60589[(4)]))){
var statearr_60612_61815 = state_60589;
(statearr_60612_61815[(1)] = cljs.core.first((state_60589[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61816 = state_60589;
state_60589 = G__61816;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$state_machine__51246__auto__ = function(state_60589){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$state_machine__51246__auto____1.call(this,state_60589);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$state_machine__51246__auto____0;
bb_web_ds_tools$runtime$webr$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$state_machine__51246__auto____1;
return bb_web_ds_tools$runtime$webr$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_60613 = f__51282__auto__();
(statearr_60613[(6)] = c__51281__auto__);

return statearr_60613;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
} else {
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_60616){
var state_val_60617 = (state_60616[(1)]);
if((state_val_60617 === (1))){
var inst_60614 = console.warn("WebR not loaded, cannot bind datasets");
var state_60616__$1 = state_60616;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60616__$1,inst_60614);
} else {
return null;
}
});
return (function() {
var bb_web_ds_tools$runtime$webr$state_machine__51246__auto__ = null;
var bb_web_ds_tools$runtime$webr$state_machine__51246__auto____0 = (function (){
var statearr_60618 = [null,null,null,null,null,null,null];
(statearr_60618[(0)] = bb_web_ds_tools$runtime$webr$state_machine__51246__auto__);

(statearr_60618[(1)] = (1));

return statearr_60618;
});
var bb_web_ds_tools$runtime$webr$state_machine__51246__auto____1 = (function (state_60616){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_60616);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e60619){var ex__51249__auto__ = e60619;
var statearr_60620_61817 = state_60616;
(statearr_60620_61817[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_60616[(4)]))){
var statearr_60621_61818 = state_60616;
(statearr_60621_61818[(1)] = cljs.core.first((state_60616[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61819 = state_60616;
state_60616 = G__61819;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$state_machine__51246__auto__ = function(state_60616){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$state_machine__51246__auto____1.call(this,state_60616);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$state_machine__51246__auto____0;
bb_web_ds_tools$runtime$webr$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$state_machine__51246__auto____1;
return bb_web_ds_tools$runtime$webr$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_60622 = f__51282__auto__();
(statearr_60622[(6)] = c__51281__auto__);

return statearr_60622;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
}
}));

(bb_web_ds_tools.runtime.webr.bind_datasets.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.runtime.webr.bind_datasets.cljs$lang$applyTo = (function (seq60552){
var G__60553 = cljs.core.first(seq60552);
var seq60552__$1 = cljs.core.next(seq60552);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__60553,seq60552__$1);
}));

bb_web_ds_tools.runtime.webr.destroy_r_obj_BANG_ = (function bb_web_ds_tools$runtime$webr$destroy_r_obj_BANG_(obj){
if(cljs.core.truth_((function (){var and__5160__auto__ = obj;
if(cljs.core.truth_(and__5160__auto__)){
return obj.destroy;
} else {
return and__5160__auto__;
}
})())){
return obj.destroy();
} else {
return null;
}
});
/**
 * Retrieves the 'datasets' variable from R, converts it back to CLJS,
 * destroys the temporary WASM handle, and dispatches an update event if found.
 */
bb_web_ds_tools.runtime.webr.sync_datasets = (function bb_web_ds_tools$runtime$webr$sync_datasets(){
var temp__5823__auto__ = cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance);
if(cljs.core.truth_(temp__5823__auto__)){
var webr = temp__5823__auto__;
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_60693){
var state_val_60694 = (state_60693[(1)]);
if((state_val_60694 === (7))){
var inst_60633 = (state_60693[(7)]);
var inst_60636 = cljs.core.ex_data(inst_60633);
var inst_60637 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_60636);
var inst_60638 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_60637,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_60693__$1 = state_60693;
var statearr_60696_61820 = state_60693__$1;
(statearr_60696_61820[(2)] = inst_60638);

(statearr_60696_61820[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (20))){
var _ = (function (){var statearr_60697 = state_60693;
(statearr_60697[(4)] = cljs.core.rest((state_60693[(4)])));

return statearr_60697;
})();
var state_60693__$1 = state_60693;
var ex60695 = (state_60693__$1[(2)]);
var statearr_60698_61821 = state_60693__$1;
(statearr_60698_61821[(5)] = ex60695);


var statearr_60699_61822 = state_60693__$1;
(statearr_60699_61822[(1)] = (19));

(statearr_60699_61822[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (27))){
var inst_60680 = (state_60693[(2)]);
var inst_60681 = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(inst_60680,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
var inst_60682 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_60683 = [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","patch-datasets-from-r","bb-web-ds-tools.views.datasets/patch-datasets-from-r",-125752359),inst_60681];
var inst_60684 = (new cljs.core.PersistentVector(null,2,(5),inst_60682,inst_60683,null));
var inst_60685 = re_frame.core.dispatch(inst_60684);
var _ = (function (){var statearr_60700 = state_60693;
(statearr_60700[(4)] = cljs.core.rest((state_60693[(4)])));

return statearr_60700;
})();
var state_60693__$1 = state_60693;
var statearr_60701_61823 = state_60693__$1;
(statearr_60701_61823[(2)] = inst_60685);

(statearr_60701_61823[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (1))){
var state_60693__$1 = state_60693;
var statearr_60702_61824 = state_60693__$1;
(statearr_60702_61824[(2)] = null);

(statearr_60702_61824[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (24))){
var inst_60675 = (state_60693[(2)]);
var state_60693__$1 = state_60693;
if(cljs.core.truth_(inst_60675)){
var statearr_60703_61825 = state_60693__$1;
(statearr_60703_61825[(1)] = (25));

} else {
var statearr_60704_61826 = state_60693__$1;
(statearr_60704_61826[(1)] = (26));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (4))){
var inst_60623 = (state_60693[(2)]);
var state_60693__$1 = (function (){var statearr_60705 = state_60693;
(statearr_60705[(8)] = inst_60623);

return statearr_60705;
})();
var statearr_60706_61827 = state_60693__$1;
(statearr_60706_61827[(2)] = null);

(statearr_60706_61827[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (15))){
var inst_60691 = (state_60693[(2)]);
var state_60693__$1 = state_60693;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60693__$1,inst_60691);
} else {
if((state_val_60694 === (21))){
var inst_60667 = (state_60693[(9)]);
var inst_60668 = (state_60693[(10)]);
var inst_60667__$1 = (state_60693[(2)]);
var inst_60668__$1 = (inst_60667__$1 instanceof cljs.core.ExceptionInfo);
var state_60693__$1 = (function (){var statearr_60707 = state_60693;
(statearr_60707[(9)] = inst_60667__$1);

(statearr_60707[(10)] = inst_60668__$1);

return statearr_60707;
})();
if(cljs.core.truth_(inst_60668__$1)){
var statearr_60708_61828 = state_60693__$1;
(statearr_60708_61828[(1)] = (22));

} else {
var statearr_60709_61829 = state_60693__$1;
(statearr_60709_61829[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (13))){
var state_60693__$1 = state_60693;
var statearr_60710_61830 = state_60693__$1;
(statearr_60710_61830[(2)] = null);

(statearr_60710_61830[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (22))){
var inst_60667 = (state_60693[(9)]);
var inst_60670 = cljs.core.ex_data(inst_60667);
var inst_60671 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_60670);
var inst_60672 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_60671,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_60693__$1 = state_60693;
var statearr_60711_61831 = state_60693__$1;
(statearr_60711_61831[(2)] = inst_60672);

(statearr_60711_61831[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (6))){
var inst_60633 = (state_60693[(7)]);
var inst_60634 = (state_60693[(11)]);
var inst_60633__$1 = (state_60693[(2)]);
var inst_60634__$1 = (inst_60633__$1 instanceof cljs.core.ExceptionInfo);
var state_60693__$1 = (function (){var statearr_60712 = state_60693;
(statearr_60712[(7)] = inst_60633__$1);

(statearr_60712[(11)] = inst_60634__$1);

return statearr_60712;
})();
if(cljs.core.truth_(inst_60634__$1)){
var statearr_60713_61832 = state_60693__$1;
(statearr_60713_61832[(1)] = (7));

} else {
var statearr_60714_61833 = state_60693__$1;
(statearr_60714_61833[(1)] = (8));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (25))){
var inst_60667 = (state_60693[(9)]);
var inst_60677 = (function (){throw inst_60667})();
var state_60693__$1 = state_60693;
var statearr_60715_61834 = state_60693__$1;
(statearr_60715_61834[(2)] = inst_60677);

(statearr_60715_61834[(1)] = (27));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (17))){
var inst_60688 = (state_60693[(2)]);
var state_60693__$1 = state_60693;
var statearr_60718_61835 = state_60693__$1;
(statearr_60718_61835[(2)] = inst_60688);

(statearr_60718_61835[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (3))){
var inst_60649 = (state_60693[(12)]);
var inst_60649__$1 = (state_60693[(2)]);
var state_60693__$1 = (function (){var statearr_60719 = state_60693;
(statearr_60719[(12)] = inst_60649__$1);

return statearr_60719;
})();
if(cljs.core.truth_(inst_60649__$1)){
var statearr_60720_61836 = state_60693__$1;
(statearr_60720_61836[(1)] = (13));

} else {
var statearr_60721_61837 = state_60693__$1;
(statearr_60721_61837[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (12))){
var inst_60646 = (state_60693[(2)]);
var _ = (function (){var statearr_60722 = state_60693;
(statearr_60722[(4)] = cljs.core.rest((state_60693[(4)])));

return statearr_60722;
})();
var state_60693__$1 = state_60693;
var statearr_60723_61838 = state_60693__$1;
(statearr_60723_61838[(2)] = inst_60646);

(statearr_60723_61838[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (2))){
var _ = (function (){var statearr_60724 = state_60693;
(statearr_60724[(4)] = cljs.core.cons((5),(state_60693[(4)])));

return statearr_60724;
})();
var inst_60629 = bb_web_ds_tools.runtime.webr.get_global_env(webr);
var inst_60630 = bb_web_ds_tools.runtime.webr.get_r(inst_60629,"datasets");
var inst_60631 = cljs.core.async.interop.p__GT_c(inst_60630);
var state_60693__$1 = state_60693;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60693__$1,(6),inst_60631);
} else {
if((state_val_60694 === (23))){
var inst_60668 = (state_60693[(10)]);
var state_60693__$1 = state_60693;
var statearr_60727_61839 = state_60693__$1;
(statearr_60727_61839[(2)] = inst_60668);

(statearr_60727_61839[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (19))){
var inst_60656 = (state_60693[(2)]);
var inst_60657 = console.error("Failed to sync datasets from R:",inst_60656);
var state_60693__$1 = state_60693;
var statearr_60728_61840 = state_60693__$1;
(statearr_60728_61840[(2)] = inst_60657);

(statearr_60728_61840[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (11))){
var inst_60633 = (state_60693[(7)]);
var state_60693__$1 = state_60693;
var statearr_60730_61841 = state_60693__$1;
(statearr_60730_61841[(2)] = inst_60633);

(statearr_60730_61841[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (9))){
var inst_60641 = (state_60693[(2)]);
var state_60693__$1 = state_60693;
if(cljs.core.truth_(inst_60641)){
var statearr_60731_61842 = state_60693__$1;
(statearr_60731_61842[(1)] = (10));

} else {
var statearr_60732_61843 = state_60693__$1;
(statearr_60732_61843[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (5))){
var _ = (function (){var statearr_60733 = state_60693;
(statearr_60733[(4)] = cljs.core.rest((state_60693[(4)])));

return statearr_60733;
})();
var state_60693__$1 = state_60693;
var ex60729 = (state_60693__$1[(2)]);
var statearr_60734_61844 = state_60693__$1;
(statearr_60734_61844[(5)] = ex60729);


var statearr_60735_61845 = state_60693__$1;
(statearr_60735_61845[(1)] = (4));

(statearr_60735_61845[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (14))){
var state_60693__$1 = state_60693;
var statearr_60736_61846 = state_60693__$1;
(statearr_60736_61846[(2)] = null);

(statearr_60736_61846[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (26))){
var inst_60667 = (state_60693[(9)]);
var state_60693__$1 = state_60693;
var statearr_60737_61847 = state_60693__$1;
(statearr_60737_61847[(2)] = inst_60667);

(statearr_60737_61847[(1)] = (27));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (16))){
var inst_60649 = (state_60693[(12)]);
var _ = (function (){var statearr_60738 = state_60693;
(statearr_60738[(4)] = cljs.core.cons((18),(state_60693[(4)])));

return statearr_60738;
})();
var ___$1 = (function (){var statearr_60739 = state_60693;
(statearr_60739[(4)] = cljs.core.cons((20),(state_60693[(4)])));

return statearr_60739;
})();
var inst_60664 = bb_web_ds_tools.runtime.webr.to_js(inst_60649);
var inst_60665 = cljs.core.async.interop.p__GT_c(inst_60664);
var state_60693__$1 = state_60693;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60693__$1,(21),inst_60665);
} else {
if((state_val_60694 === (10))){
var inst_60633 = (state_60693[(7)]);
var inst_60643 = (function (){throw inst_60633})();
var state_60693__$1 = state_60693;
var statearr_60740_61848 = state_60693__$1;
(statearr_60740_61848[(2)] = inst_60643);

(statearr_60740_61848[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (18))){
var inst_60649 = (state_60693[(12)]);
var _ = (function (){var statearr_60741 = state_60693;
(statearr_60741[(4)] = cljs.core.rest((state_60693[(4)])));

return statearr_60741;
})();
var inst_60652 = (state_60693[(2)]);
var inst_60653 = bb_web_ds_tools.runtime.webr.destroy_r_obj_BANG_(inst_60649);
var ___$1 = (function (){var temp__5825__auto__ = (state_60693[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__50478__auto__ = temp__5825__auto__;
throw e__50478__auto__;
} else {
return null;
}
})();
var state_60693__$1 = (function (){var statearr_60742 = state_60693;
(statearr_60742[(13)] = inst_60653);

return statearr_60742;
})();
var statearr_60743_61849 = state_60693__$1;
(statearr_60743_61849[(2)] = inst_60652);

(statearr_60743_61849[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60694 === (8))){
var inst_60634 = (state_60693[(11)]);
var state_60693__$1 = state_60693;
var statearr_60744_61850 = state_60693__$1;
(statearr_60744_61850[(2)] = inst_60634);

(statearr_60744_61850[(1)] = (9));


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
});
return (function() {
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto__ = null;
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto____0 = (function (){
var statearr_60745 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_60745[(0)] = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto__);

(statearr_60745[(1)] = (1));

return statearr_60745;
});
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto____1 = (function (state_60693){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_60693);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e60746){var ex__51249__auto__ = e60746;
var statearr_60747_61851 = state_60693;
(statearr_60747_61851[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_60693[(4)]))){
var statearr_60748_61852 = state_60693;
(statearr_60748_61852[(1)] = cljs.core.first((state_60693[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61853 = state_60693;
state_60693 = G__61853;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto__ = function(state_60693){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto____1.call(this,state_60693);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto____0;
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto____1;
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_60749 = f__51282__auto__();
(statearr_60749[(6)] = c__51281__auto__);

return statearr_60749;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
} else {
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_60752){
var state_val_60753 = (state_60752[(1)]);
if((state_val_60753 === (1))){
var inst_60750 = console.warn("WebR not loaded, cannot sync datasets");
var state_60752__$1 = state_60752;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60752__$1,inst_60750);
} else {
return null;
}
});
return (function() {
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto__ = null;
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto____0 = (function (){
var statearr_60754 = [null,null,null,null,null,null,null];
(statearr_60754[(0)] = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto__);

(statearr_60754[(1)] = (1));

return statearr_60754;
});
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto____1 = (function (state_60752){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_60752);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e60755){var ex__51249__auto__ = e60755;
var statearr_60756_61854 = state_60752;
(statearr_60756_61854[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_60752[(4)]))){
var statearr_60757_61855 = state_60752;
(statearr_60757_61855[(1)] = cljs.core.first((state_60752[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61856 = state_60752;
state_60752 = G__61856;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto__ = function(state_60752){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto____1.call(this,state_60752);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto____0;
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto____1;
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_60758 = f__51282__auto__();
(statearr_60758[(6)] = c__51281__auto__);

return statearr_60758;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
}
});
bb_web_ds_tools.runtime.webr.get_error_details = (function bb_web_ds_tools$runtime$webr$get_error_details(e){
if(((cljs.core.object_QMARK_(e)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(e.message,"Promise error")))){
var clj_e = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(e,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
if(cljs.core.truth_(cljs.core.not_empty(clj_e))){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__60759_61857 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__60760_61858 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__60761_61859 = true;
var _STAR_print_fn_STAR__temp_val__60762_61860 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__60761_61859);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__60762_61860);

try{cljs.pprint.pprint.cljs$core$IFn$_invoke$arity$1(clj_e);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__60760_61858);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__60759_61857);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e));
}
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e));
}
});
bb_web_ds_tools.runtime.webr.attempt_print_error = (function bb_web_ds_tools$runtime$webr$attempt_print_error(webr,shelter,e){
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_60824){
var state_val_60825 = (state_60824[(1)]);
if((state_val_60825 === (7))){
var inst_60773 = (state_60824[(7)]);
var inst_60776 = cljs.core.ex_data(inst_60773);
var inst_60777 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_60776);
var inst_60778 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_60777,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_60824__$1 = state_60824;
var statearr_60826_61861 = state_60824__$1;
(statearr_60826_61861[(2)] = inst_60778);

(statearr_60826_61861[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60825 === (20))){
var inst_60817 = (state_60824[(2)]);
var inst_60818 = cljs.core.keep.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"text","text",-1790561697),inst_60817);
var inst_60819 = clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",inst_60818);
var _ = (function (){var statearr_60827 = state_60824;
(statearr_60827[(4)] = cljs.core.rest((state_60824[(4)])));

return statearr_60827;
})();
var state_60824__$1 = state_60824;
var statearr_60829_61862 = state_60824__$1;
(statearr_60829_61862[(2)] = inst_60819);

(statearr_60829_61862[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60825 === (1))){
var state_60824__$1 = state_60824;
var statearr_60831_61863 = state_60824__$1;
(statearr_60831_61863[(2)] = null);

(statearr_60831_61863[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60825 === (4))){
var inst_60763 = (state_60824[(2)]);
var state_60824__$1 = (function (){var statearr_60832 = state_60824;
(statearr_60832[(8)] = inst_60763);

return statearr_60832;
})();
var statearr_60833_61864 = state_60824__$1;
(statearr_60833_61864[(2)] = null);

(statearr_60833_61864[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60825 === (15))){
var inst_60798 = (state_60824[(9)]);
var state_60824__$1 = state_60824;
var statearr_60834_61865 = state_60824__$1;
(statearr_60834_61865[(2)] = inst_60798);

(statearr_60834_61865[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60825 === (13))){
var inst_60797 = (state_60824[(10)]);
var inst_60798 = (state_60824[(9)]);
var inst_60797__$1 = (state_60824[(2)]);
var inst_60798__$1 = (inst_60797__$1 instanceof cljs.core.ExceptionInfo);
var state_60824__$1 = (function (){var statearr_60835 = state_60824;
(statearr_60835[(10)] = inst_60797__$1);

(statearr_60835[(9)] = inst_60798__$1);

return statearr_60835;
})();
if(cljs.core.truth_(inst_60798__$1)){
var statearr_60836_61866 = state_60824__$1;
(statearr_60836_61866[(1)] = (14));

} else {
var statearr_60837_61867 = state_60824__$1;
(statearr_60837_61867[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60825 === (6))){
var inst_60773 = (state_60824[(7)]);
var inst_60774 = (state_60824[(11)]);
var inst_60773__$1 = (state_60824[(2)]);
var inst_60774__$1 = (inst_60773__$1 instanceof cljs.core.ExceptionInfo);
var state_60824__$1 = (function (){var statearr_60838 = state_60824;
(statearr_60838[(7)] = inst_60773__$1);

(statearr_60838[(11)] = inst_60774__$1);

return statearr_60838;
})();
if(cljs.core.truth_(inst_60774__$1)){
var statearr_60839_61868 = state_60824__$1;
(statearr_60839_61868[(1)] = (7));

} else {
var statearr_60840_61869 = state_60824__$1;
(statearr_60840_61869[(1)] = (8));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60825 === (17))){
var inst_60797 = (state_60824[(10)]);
var inst_60807 = (function (){throw inst_60797})();
var state_60824__$1 = state_60824;
var statearr_60841_61870 = state_60824__$1;
(statearr_60841_61870[(2)] = inst_60807);

(statearr_60841_61870[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60825 === (3))){
var inst_60822 = (state_60824[(2)]);
var state_60824__$1 = state_60824;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60824__$1,inst_60822);
} else {
if((state_val_60825 === (12))){
var inst_60786 = (state_60824[(2)]);
var inst_60790 = [new cljs.core.Keyword(null,"autoprint","autoprint",-1117415561)];
var inst_60791 = [true];
var inst_60792 = cljs.core.PersistentHashMap.fromArrays(inst_60790,inst_60791);
var inst_60793 = cljs.core.clj__GT_js(inst_60792);
var inst_60794 = bb_web_ds_tools.runtime.webr.capture_r(shelter,"print(.last_error)",inst_60793);
var inst_60795 = cljs.core.async.interop.p__GT_c(inst_60794);
var state_60824__$1 = (function (){var statearr_60846 = state_60824;
(statearr_60846[(12)] = inst_60786);

return statearr_60846;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60824__$1,(13),inst_60795);
} else {
if((state_val_60825 === (2))){
var _ = (function (){var statearr_60847 = state_60824;
(statearr_60847[(4)] = cljs.core.cons((5),(state_60824[(4)])));

return statearr_60847;
})();
var inst_60769 = bb_web_ds_tools.runtime.webr.get_global_env(webr);
var inst_60770 = bb_web_ds_tools.runtime.webr.bind_r(inst_60769,".last_error",e);
var inst_60771 = cljs.core.async.interop.p__GT_c(inst_60770);
var state_60824__$1 = state_60824;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60824__$1,(6),inst_60771);
} else {
if((state_val_60825 === (19))){
var inst_60810 = (state_60824[(2)]);
var inst_60811 = bb_web_ds_tools.runtime.webr.get_result_props(inst_60810);
var inst_60812 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_60811,(0),null);
var inst_60813 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_60811,(1),null);
var inst_60814 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_60811,(2),null);
var inst_60815 = bb_web_ds_tools.runtime.webr.process_capture_msgs(inst_60812);
var state_60824__$1 = (function (){var statearr_60852 = state_60824;
(statearr_60852[(13)] = inst_60813);

(statearr_60852[(14)] = inst_60814);

return statearr_60852;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60824__$1,(20),inst_60815);
} else {
if((state_val_60825 === (11))){
var inst_60773 = (state_60824[(7)]);
var state_60824__$1 = state_60824;
var statearr_60854_61874 = state_60824__$1;
(statearr_60854_61874[(2)] = inst_60773);

(statearr_60854_61874[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60825 === (9))){
var inst_60781 = (state_60824[(2)]);
var state_60824__$1 = state_60824;
if(cljs.core.truth_(inst_60781)){
var statearr_60863_61875 = state_60824__$1;
(statearr_60863_61875[(1)] = (10));

} else {
var statearr_60864_61876 = state_60824__$1;
(statearr_60864_61876[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60825 === (5))){
var _ = (function (){var statearr_60867 = state_60824;
(statearr_60867[(4)] = cljs.core.rest((state_60824[(4)])));

return statearr_60867;
})();
var state_60824__$1 = state_60824;
var ex60853 = (state_60824__$1[(2)]);
var statearr_60868_61877 = state_60824__$1;
(statearr_60868_61877[(5)] = ex60853);


var statearr_60869_61878 = state_60824__$1;
(statearr_60869_61878[(1)] = (4));

(statearr_60869_61878[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60825 === (14))){
var inst_60797 = (state_60824[(10)]);
var inst_60800 = cljs.core.ex_data(inst_60797);
var inst_60801 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_60800);
var inst_60802 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_60801,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_60824__$1 = state_60824;
var statearr_60870_61879 = state_60824__$1;
(statearr_60870_61879[(2)] = inst_60802);

(statearr_60870_61879[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60825 === (16))){
var inst_60805 = (state_60824[(2)]);
var state_60824__$1 = state_60824;
if(cljs.core.truth_(inst_60805)){
var statearr_60871_61880 = state_60824__$1;
(statearr_60871_61880[(1)] = (17));

} else {
var statearr_60872_61881 = state_60824__$1;
(statearr_60872_61881[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60825 === (10))){
var inst_60773 = (state_60824[(7)]);
var inst_60783 = (function (){throw inst_60773})();
var state_60824__$1 = state_60824;
var statearr_60873_61882 = state_60824__$1;
(statearr_60873_61882[(2)] = inst_60783);

(statearr_60873_61882[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60825 === (18))){
var inst_60797 = (state_60824[(10)]);
var state_60824__$1 = state_60824;
var statearr_60874_61883 = state_60824__$1;
(statearr_60874_61883[(2)] = inst_60797);

(statearr_60874_61883[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60825 === (8))){
var inst_60774 = (state_60824[(11)]);
var state_60824__$1 = state_60824;
var statearr_60877_61884 = state_60824__$1;
(statearr_60877_61884[(2)] = inst_60774);

(statearr_60877_61884[(1)] = (9));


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
});
return (function() {
var bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51246__auto__ = null;
var bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51246__auto____0 = (function (){
var statearr_60878 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_60878[(0)] = bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51246__auto__);

(statearr_60878[(1)] = (1));

return statearr_60878;
});
var bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51246__auto____1 = (function (state_60824){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_60824);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e60879){var ex__51249__auto__ = e60879;
var statearr_60880_61885 = state_60824;
(statearr_60880_61885[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_60824[(4)]))){
var statearr_60881_61886 = state_60824;
(statearr_60881_61886[(1)] = cljs.core.first((state_60824[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61887 = state_60824;
state_60824 = G__61887;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51246__auto__ = function(state_60824){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51246__auto____1.call(this,state_60824);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51246__auto____0;
bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51246__auto____1;
return bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_60885 = f__51282__auto__();
(statearr_60885[(6)] = c__51281__auto__);

return statearr_60885;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
});
bb_web_ds_tools.runtime.webr.create_shelter = (function bb_web_ds_tools$runtime$webr$create_shelter(webr){
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_60948){
var state_val_60949 = (state_60948[(1)]);
if((state_val_60949 === (7))){
var state_60948__$1 = state_60948;
var statearr_60950_61888 = state_60948__$1;
(statearr_60950_61888[(2)] = null);

(statearr_60950_61888[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (20))){
var state_60948__$1 = state_60948;
var statearr_60951_61889 = state_60948__$1;
(statearr_60951_61889[(2)] = null);

(statearr_60951_61889[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (27))){
var inst_60922 = (state_60948[(7)]);
var state_60948__$1 = state_60948;
var statearr_60952_61890 = state_60948__$1;
(statearr_60952_61890[(2)] = inst_60922);

(statearr_60952_61890[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (1))){
var state_60948__$1 = state_60948;
var statearr_60954_61891 = state_60948__$1;
(statearr_60954_61891[(2)] = null);

(statearr_60954_61891[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (24))){
var inst_60923 = (state_60948[(8)]);
var state_60948__$1 = state_60948;
var statearr_60956_61892 = state_60948__$1;
(statearr_60956_61892[(2)] = inst_60923);

(statearr_60956_61892[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (4))){
var inst_60886 = (state_60948[(2)]);
var inst_60887 = console.error("Error creating shelter",inst_60886);
var state_60948__$1 = (function (){var statearr_60957 = state_60948;
(statearr_60957[(9)] = inst_60887);

return statearr_60957;
})();
var statearr_60958_61893 = state_60948__$1;
(statearr_60958_61893[(2)] = null);

(statearr_60958_61893[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (15))){
var inst_60908 = (state_60948[(2)]);
var state_60948__$1 = state_60948;
if(cljs.core.truth_(inst_60908)){
var statearr_60960_61894 = state_60948__$1;
(statearr_60960_61894[(1)] = (16));

} else {
var statearr_60961_61895 = state_60948__$1;
(statearr_60961_61895[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (21))){
var inst_60895 = (state_60948[(10)]);
var inst_60938 = (state_60948[(2)]);
var state_60948__$1 = (function (){var statearr_60962 = state_60948;
(statearr_60962[(11)] = inst_60938);

return statearr_60962;
})();
var statearr_60963_61896 = state_60948__$1;
(statearr_60963_61896[(2)] = inst_60895);

(statearr_60963_61896[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (13))){
var inst_60900 = (state_60948[(12)]);
var inst_60903 = cljs.core.ex_data(inst_60900);
var inst_60904 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_60903);
var inst_60905 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_60904,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_60948__$1 = state_60948;
var statearr_60964_61897 = state_60948__$1;
(statearr_60964_61897[(2)] = inst_60905);

(statearr_60964_61897[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (22))){
var inst_60922 = (state_60948[(7)]);
var inst_60923 = (state_60948[(8)]);
var inst_60922__$1 = (state_60948[(2)]);
var inst_60923__$1 = (inst_60922__$1 instanceof cljs.core.ExceptionInfo);
var state_60948__$1 = (function (){var statearr_60965 = state_60948;
(statearr_60965[(7)] = inst_60922__$1);

(statearr_60965[(8)] = inst_60923__$1);

return statearr_60965;
})();
if(cljs.core.truth_(inst_60923__$1)){
var statearr_60966_61898 = state_60948__$1;
(statearr_60966_61898[(1)] = (23));

} else {
var statearr_60967_61899 = state_60948__$1;
(statearr_60967_61899[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (6))){
var inst_60893 = (state_60948[(13)]);
var inst_60895 = (state_60948[(10)]);
var inst_60895__$1 = (new inst_60893());
var inst_60896 = (inst_60895__$1 instanceof Promise);
var state_60948__$1 = (function (){var statearr_60976 = state_60948;
(statearr_60976[(10)] = inst_60895__$1);

return statearr_60976;
})();
if(cljs.core.truth_(inst_60896)){
var statearr_60977_61900 = state_60948__$1;
(statearr_60977_61900[(1)] = (9));

} else {
var statearr_60978_61901 = state_60948__$1;
(statearr_60978_61901[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (28))){
var inst_60935 = (state_60948[(2)]);
var state_60948__$1 = state_60948;
var statearr_60979_61902 = state_60948__$1;
(statearr_60979_61902[(2)] = inst_60935);

(statearr_60979_61902[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (25))){
var inst_60930 = (state_60948[(2)]);
var state_60948__$1 = state_60948;
if(cljs.core.truth_(inst_60930)){
var statearr_60980_61904 = state_60948__$1;
(statearr_60980_61904[(1)] = (26));

} else {
var statearr_60981_61905 = state_60948__$1;
(statearr_60981_61905[(1)] = (27));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (17))){
var inst_60900 = (state_60948[(12)]);
var state_60948__$1 = state_60948;
var statearr_60982_61906 = state_60948__$1;
(statearr_60982_61906[(2)] = inst_60900);

(statearr_60982_61906[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (3))){
var inst_60946 = (state_60948[(2)]);
var state_60948__$1 = state_60948;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60948__$1,inst_60946);
} else {
if((state_val_60949 === (12))){
var inst_60900 = (state_60948[(12)]);
var inst_60901 = (state_60948[(14)]);
var inst_60900__$1 = (state_60948[(2)]);
var inst_60901__$1 = (inst_60900__$1 instanceof cljs.core.ExceptionInfo);
var state_60948__$1 = (function (){var statearr_60985 = state_60948;
(statearr_60985[(12)] = inst_60900__$1);

(statearr_60985[(14)] = inst_60901__$1);

return statearr_60985;
})();
if(cljs.core.truth_(inst_60901__$1)){
var statearr_60986_61908 = state_60948__$1;
(statearr_60986_61908[(1)] = (13));

} else {
var statearr_60987_61909 = state_60948__$1;
(statearr_60987_61909[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (2))){
var inst_60893 = (state_60948[(13)]);
var _ = (function (){var statearr_60992 = state_60948;
(statearr_60992[(4)] = cljs.core.cons((5),(state_60948[(4)])));

return statearr_60992;
})();
var inst_60893__$1 = bb_web_ds_tools.runtime.webr.get_shelter_class(webr);
var state_60948__$1 = (function (){var statearr_60994 = state_60948;
(statearr_60994[(13)] = inst_60893__$1);

return statearr_60994;
})();
if(cljs.core.truth_(inst_60893__$1)){
var statearr_60999_61911 = state_60948__$1;
(statearr_60999_61911[(1)] = (6));

} else {
var statearr_61000_61913 = state_60948__$1;
(statearr_61000_61913[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (23))){
var inst_60922 = (state_60948[(7)]);
var inst_60925 = cljs.core.ex_data(inst_60922);
var inst_60926 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_60925);
var inst_60927 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_60926,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_60948__$1 = state_60948;
var statearr_61001_61914 = state_60948__$1;
(statearr_61001_61914[(2)] = inst_60927);

(statearr_61001_61914[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (19))){
var inst_60895 = (state_60948[(10)]);
var inst_60919 = bb_web_ds_tools.runtime.webr.init_obj(inst_60895);
var inst_60920 = cljs.core.async.interop.p__GT_c(inst_60919);
var state_60948__$1 = state_60948;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60948__$1,(22),inst_60920);
} else {
if((state_val_60949 === (11))){
var inst_60940 = (state_60948[(2)]);
var state_60948__$1 = state_60948;
var statearr_61003_61915 = state_60948__$1;
(statearr_61003_61915[(2)] = inst_60940);

(statearr_61003_61915[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (9))){
var inst_60895 = (state_60948[(10)]);
var inst_60898 = cljs.core.async.interop.p__GT_c(inst_60895);
var state_60948__$1 = state_60948;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60948__$1,(12),inst_60898);
} else {
if((state_val_60949 === (5))){
var _ = (function (){var statearr_61006 = state_60948;
(statearr_61006[(4)] = cljs.core.rest((state_60948[(4)])));

return statearr_61006;
})();
var state_60948__$1 = state_60948;
var ex61002 = (state_60948__$1[(2)]);
var statearr_61007_61919 = state_60948__$1;
(statearr_61007_61919[(5)] = ex61002);


var statearr_61008_61921 = state_60948__$1;
(statearr_61008_61921[(1)] = (4));

(statearr_61008_61921[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (14))){
var inst_60901 = (state_60948[(14)]);
var state_60948__$1 = state_60948;
var statearr_61009_61922 = state_60948__$1;
(statearr_61009_61922[(2)] = inst_60901);

(statearr_61009_61922[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (26))){
var inst_60922 = (state_60948[(7)]);
var inst_60932 = (function (){throw inst_60922})();
var state_60948__$1 = state_60948;
var statearr_61010_61923 = state_60948__$1;
(statearr_61010_61923[(2)] = inst_60932);

(statearr_61010_61923[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (16))){
var inst_60900 = (state_60948[(12)]);
var inst_60910 = (function (){throw inst_60900})();
var state_60948__$1 = state_60948;
var statearr_61011_61925 = state_60948__$1;
(statearr_61011_61925[(2)] = inst_60910);

(statearr_61011_61925[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (10))){
var inst_60895 = (state_60948[(10)]);
var inst_60915 = inst_60895.init;
var inst_60916 = (inst_60915 == null);
var inst_60917 = cljs.core.not(inst_60916);
var state_60948__$1 = state_60948;
if(inst_60917){
var statearr_61012_61932 = state_60948__$1;
(statearr_61012_61932[(1)] = (19));

} else {
var statearr_61014_61933 = state_60948__$1;
(statearr_61014_61933[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (18))){
var inst_60913 = (state_60948[(2)]);
var state_60948__$1 = state_60948;
var statearr_61017_61934 = state_60948__$1;
(statearr_61017_61934[(2)] = inst_60913);

(statearr_61017_61934[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60949 === (8))){
var inst_60943 = (state_60948[(2)]);
var _ = (function (){var statearr_61018 = state_60948;
(statearr_61018[(4)] = cljs.core.rest((state_60948[(4)])));

return statearr_61018;
})();
var state_60948__$1 = state_60948;
var statearr_61019_61935 = state_60948__$1;
(statearr_61019_61935[(2)] = inst_60943);

(statearr_61019_61935[(1)] = (3));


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
var bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51246__auto__ = null;
var bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51246__auto____0 = (function (){
var statearr_61020 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_61020[(0)] = bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51246__auto__);

(statearr_61020[(1)] = (1));

return statearr_61020;
});
var bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51246__auto____1 = (function (state_60948){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_60948);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e61021){var ex__51249__auto__ = e61021;
var statearr_61022_61940 = state_60948;
(statearr_61022_61940[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_60948[(4)]))){
var statearr_61023_61941 = state_60948;
(statearr_61023_61941[(1)] = cljs.core.first((state_60948[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61942 = state_60948;
state_60948 = G__61942;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51246__auto__ = function(state_60948){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51246__auto____1.call(this,state_60948);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51246__auto____0;
bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51246__auto____1;
return bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_61028 = f__51282__auto__();
(statearr_61028[(6)] = c__51281__auto__);

return statearr_61028;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
});
bb_web_ds_tools.runtime.webr.handle_output = (function bb_web_ds_tools$runtime$webr$handle_output(output){
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_61086){
var state_val_61087 = (state_61086[(1)]);
if((state_val_61087 === (7))){
var inst_61080 = (state_61086[(2)]);
var state_61086__$1 = state_61086;
var statearr_61088_61943 = state_61086__$1;
(statearr_61088_61943[(2)] = inst_61080);

(statearr_61088_61943[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61087 === (1))){
var inst_61029 = bb_web_ds_tools.runtime.webr.process_capture_msgs(output);
var state_61086__$1 = state_61086;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61086__$1,(2),inst_61029);
} else {
if((state_val_61087 === (4))){
var inst_61082 = (state_61086[(2)]);
var state_61086__$1 = state_61086;
return cljs.core.async.impl.ioc_helpers.return_chan(state_61086__$1,inst_61082);
} else {
if((state_val_61087 === (15))){
var inst_61057 = (state_61086[(7)]);
var inst_61066 = (state_61086[(8)]);
var inst_61066__$1 = cljs.core.first(inst_61057);
var state_61086__$1 = (function (){var statearr_61091 = state_61086;
(statearr_61091[(8)] = inst_61066__$1);

return statearr_61091;
})();
if(cljs.core.truth_(inst_61066__$1)){
var statearr_61092_61944 = state_61086__$1;
(statearr_61092_61944[(1)] = (17));

} else {
var statearr_61093_61945 = state_61086__$1;
(statearr_61093_61945[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61087 === (13))){
var inst_61078 = (state_61086[(2)]);
var state_61086__$1 = state_61086;
var statearr_61094_61946 = state_61086__$1;
(statearr_61094_61946[(2)] = inst_61078);

(statearr_61094_61946[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61087 === (6))){
var inst_61040 = (state_61086[(9)]);
var inst_61057 = (state_61086[(7)]);
var inst_61057__$1 = cljs.core.seq(inst_61040);
var state_61086__$1 = (function (){var statearr_61095 = state_61086;
(statearr_61095[(7)] = inst_61057__$1);

return statearr_61095;
})();
if(inst_61057__$1){
var statearr_61096_61947 = state_61086__$1;
(statearr_61096_61947[(1)] = (11));

} else {
var statearr_61097_61948 = state_61086__$1;
(statearr_61097_61948[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61087 === (17))){
var inst_61066 = (state_61086[(8)]);
var inst_61068 = bb_web_ds_tools.runtime.webr.portal_submit(inst_61066);
var state_61086__$1 = state_61086;
var statearr_61100_61949 = state_61086__$1;
(statearr_61100_61949[(2)] = inst_61068);

(statearr_61100_61949[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61087 === (3))){
var inst_61043 = (state_61086[(10)]);
var inst_61042 = (state_61086[(11)]);
var inst_61045 = (inst_61043 < inst_61042);
var inst_61046 = inst_61045;
var state_61086__$1 = state_61086;
if(cljs.core.truth_(inst_61046)){
var statearr_61102_61950 = state_61086__$1;
(statearr_61102_61950[(1)] = (5));

} else {
var statearr_61103_61951 = state_61086__$1;
(statearr_61103_61951[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61087 === (12))){
var state_61086__$1 = state_61086;
var statearr_61104_61952 = state_61086__$1;
(statearr_61104_61952[(2)] = null);

(statearr_61104_61952[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61087 === (2))){
var inst_61031 = (state_61086[(2)]);
var inst_61036 = cljs.core.seq(inst_61031);
var inst_61040 = inst_61036;
var inst_61041 = null;
var inst_61042 = (0);
var inst_61043 = (0);
var state_61086__$1 = (function (){var statearr_61105 = state_61086;
(statearr_61105[(9)] = inst_61040);

(statearr_61105[(12)] = inst_61041);

(statearr_61105[(11)] = inst_61042);

(statearr_61105[(10)] = inst_61043);

return statearr_61105;
})();
var statearr_61106_61953 = state_61086__$1;
(statearr_61106_61953[(2)] = null);

(statearr_61106_61953[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61087 === (19))){
var inst_61057 = (state_61086[(7)]);
var inst_61071 = (state_61086[(2)]);
var inst_61072 = cljs.core.next(inst_61057);
var inst_61040 = inst_61072;
var inst_61041 = null;
var inst_61042 = (0);
var inst_61043 = (0);
var state_61086__$1 = (function (){var statearr_61107 = state_61086;
(statearr_61107[(13)] = inst_61071);

(statearr_61107[(9)] = inst_61040);

(statearr_61107[(12)] = inst_61041);

(statearr_61107[(11)] = inst_61042);

(statearr_61107[(10)] = inst_61043);

return statearr_61107;
})();
var statearr_61109_61954 = state_61086__$1;
(statearr_61109_61954[(2)] = null);

(statearr_61109_61954[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61087 === (11))){
var inst_61057 = (state_61086[(7)]);
var inst_61059 = cljs.core.chunked_seq_QMARK_(inst_61057);
var state_61086__$1 = state_61086;
if(inst_61059){
var statearr_61110_61955 = state_61086__$1;
(statearr_61110_61955[(1)] = (14));

} else {
var statearr_61111_61956 = state_61086__$1;
(statearr_61111_61956[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61087 === (9))){
var state_61086__$1 = state_61086;
var statearr_61112_61957 = state_61086__$1;
(statearr_61112_61957[(2)] = null);

(statearr_61112_61957[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61087 === (5))){
var inst_61041 = (state_61086[(12)]);
var inst_61043 = (state_61086[(10)]);
var inst_61048 = (state_61086[(14)]);
var inst_61048__$1 = cljs.core._nth(inst_61041,inst_61043);
var state_61086__$1 = (function (){var statearr_61113 = state_61086;
(statearr_61113[(14)] = inst_61048__$1);

return statearr_61113;
})();
if(cljs.core.truth_(inst_61048__$1)){
var statearr_61114_61958 = state_61086__$1;
(statearr_61114_61958[(1)] = (8));

} else {
var statearr_61115_61959 = state_61086__$1;
(statearr_61115_61959[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61087 === (14))){
var inst_61057 = (state_61086[(7)]);
var inst_61061 = cljs.core.chunk_first(inst_61057);
var inst_61062 = cljs.core.chunk_rest(inst_61057);
var inst_61063 = cljs.core.count(inst_61061);
var inst_61040 = inst_61062;
var inst_61041 = inst_61061;
var inst_61042 = inst_61063;
var inst_61043 = (0);
var state_61086__$1 = (function (){var statearr_61120 = state_61086;
(statearr_61120[(9)] = inst_61040);

(statearr_61120[(12)] = inst_61041);

(statearr_61120[(11)] = inst_61042);

(statearr_61120[(10)] = inst_61043);

return statearr_61120;
})();
var statearr_61121_61960 = state_61086__$1;
(statearr_61121_61960[(2)] = null);

(statearr_61121_61960[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61087 === (16))){
var inst_61075 = (state_61086[(2)]);
var state_61086__$1 = state_61086;
var statearr_61122_61961 = state_61086__$1;
(statearr_61122_61961[(2)] = inst_61075);

(statearr_61122_61961[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61087 === (10))){
var inst_61043 = (state_61086[(10)]);
var inst_61040 = (state_61086[(9)]);
var inst_61041 = (state_61086[(12)]);
var inst_61042 = (state_61086[(11)]);
var inst_61053 = (state_61086[(2)]);
var inst_61054 = (inst_61043 + (1));
var tmp61117 = inst_61040;
var tmp61118 = inst_61042;
var tmp61119 = inst_61041;
var inst_61040__$1 = tmp61117;
var inst_61041__$1 = tmp61119;
var inst_61042__$1 = tmp61118;
var inst_61043__$1 = inst_61054;
var state_61086__$1 = (function (){var statearr_61124 = state_61086;
(statearr_61124[(15)] = inst_61053);

(statearr_61124[(9)] = inst_61040__$1);

(statearr_61124[(12)] = inst_61041__$1);

(statearr_61124[(11)] = inst_61042__$1);

(statearr_61124[(10)] = inst_61043__$1);

return statearr_61124;
})();
var statearr_61125_61962 = state_61086__$1;
(statearr_61125_61962[(2)] = null);

(statearr_61125_61962[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61087 === (18))){
var state_61086__$1 = state_61086;
var statearr_61127_61963 = state_61086__$1;
(statearr_61127_61963[(2)] = null);

(statearr_61127_61963[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61087 === (8))){
var inst_61048 = (state_61086[(14)]);
var inst_61050 = bb_web_ds_tools.runtime.webr.portal_submit(inst_61048);
var state_61086__$1 = state_61086;
var statearr_61129_61964 = state_61086__$1;
(statearr_61129_61964[(2)] = inst_61050);

(statearr_61129_61964[(1)] = (10));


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
});
return (function() {
var bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51246__auto__ = null;
var bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51246__auto____0 = (function (){
var statearr_61138 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_61138[(0)] = bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51246__auto__);

(statearr_61138[(1)] = (1));

return statearr_61138;
});
var bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51246__auto____1 = (function (state_61086){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_61086);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e61139){var ex__51249__auto__ = e61139;
var statearr_61140_61969 = state_61086;
(statearr_61140_61969[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_61086[(4)]))){
var statearr_61141_61970 = state_61086;
(statearr_61141_61970[(1)] = cljs.core.first((state_61086[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61971 = state_61086;
state_61086 = G__61971;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51246__auto__ = function(state_61086){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51246__auto____1.call(this,state_61086);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51246__auto____0;
bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51246__auto____1;
return bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_61143 = f__51282__auto__();
(statearr_61143[(6)] = c__51281__auto__);

return statearr_61143;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
});
bb_web_ds_tools.runtime.webr.handle_images = (function bb_web_ds_tools$runtime$webr$handle_images(images,opts){
var webr_settings = cljs.core.get.cljs$core$IFn$_invoke$arity$3(opts,new cljs.core.Keyword(null,"webr","webr",-966893065),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"container-width","container-width",-1461172864),(720),new cljs.core.Keyword(null,"container-height","container-height",-577782714),(800),new cljs.core.Keyword(null,"canvas-scale","canvas-scale",489552110),0.72], null));
var w = new cljs.core.Keyword(null,"container-width","container-width",-1461172864).cljs$core$IFn$_invoke$arity$1(webr_settings);
var h = new cljs.core.Keyword(null,"container-height","container-height",-577782714).cljs$core$IFn$_invoke$arity$1(webr_settings);
var s = new cljs.core.Keyword(null,"canvas-scale","canvas-scale",489552110).cljs$core$IFn$_invoke$arity$1(webr_settings);
var seq__61146 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(images));
var chunk__61147 = null;
var count__61148 = (0);
var i__61149 = (0);
while(true){
if((i__61149 < count__61148)){
var img = chunk__61147.cljs$core$IIndexed$_nth$arity$2(null,i__61149);
var img_w_61974 = bb_web_ds_tools.runtime.webr.get_width(img);
var img_h_61975 = bb_web_ds_tools.runtime.webr.get_height(img);
var scaled_w_61976 = ((img_w_61974 * s) | 0);
var scaled_h_61977 = ((img_h_61975 * s) | 0);
var data_url_61978 = bb_web_ds_tools.runtime.webr.image_bitmap__GT_data_url(img);
var canvas_hiccup_61979 = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"max-width","max-width",-1939924051),w,new cljs.core.Keyword(null,"max-height","max-height",-612563804),h], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"canvas","canvas",-1798817489),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"width","width",-384071477),scaled_w_61976,new cljs.core.Keyword(null,"height","height",1025178622),scaled_h_61977,new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"display","display",242065432),"block",new cljs.core.Keyword(null,"max-width","max-width",-1939924051),"100%",new cljs.core.Keyword(null,"background-image","background-image",-1142314704),(""+"url("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(data_url_61978)+")"),new cljs.core.Keyword(null,"background-size","background-size",-1248630243),"contain",new cljs.core.Keyword(null,"background-repeat","background-repeat",-387201191),"no-repeat"], null)], null)], null)], null);
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),canvas_hiccup_61979,new cljs.core.Keyword("portal.viewer","hiccup","portal.viewer/hiccup",1221547442)], null));


var G__61980 = seq__61146;
var G__61981 = chunk__61147;
var G__61982 = count__61148;
var G__61983 = (i__61149 + (1));
seq__61146 = G__61980;
chunk__61147 = G__61981;
count__61148 = G__61982;
i__61149 = G__61983;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__61146);
if(temp__5825__auto__){
var seq__61146__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__61146__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__61146__$1);
var G__61988 = cljs.core.chunk_rest(seq__61146__$1);
var G__61989 = c__5694__auto__;
var G__61990 = cljs.core.count(c__5694__auto__);
var G__61991 = (0);
seq__61146 = G__61988;
chunk__61147 = G__61989;
count__61148 = G__61990;
i__61149 = G__61991;
continue;
} else {
var img = cljs.core.first(seq__61146__$1);
var img_w_61992 = bb_web_ds_tools.runtime.webr.get_width(img);
var img_h_61993 = bb_web_ds_tools.runtime.webr.get_height(img);
var scaled_w_61994 = ((img_w_61992 * s) | 0);
var scaled_h_61995 = ((img_h_61993 * s) | 0);
var data_url_61996 = bb_web_ds_tools.runtime.webr.image_bitmap__GT_data_url(img);
var canvas_hiccup_61997 = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"max-width","max-width",-1939924051),w,new cljs.core.Keyword(null,"max-height","max-height",-612563804),h], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"canvas","canvas",-1798817489),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"width","width",-384071477),scaled_w_61994,new cljs.core.Keyword(null,"height","height",1025178622),scaled_h_61995,new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"display","display",242065432),"block",new cljs.core.Keyword(null,"max-width","max-width",-1939924051),"100%",new cljs.core.Keyword(null,"background-image","background-image",-1142314704),(""+"url("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(data_url_61996)+")"),new cljs.core.Keyword(null,"background-size","background-size",-1248630243),"contain",new cljs.core.Keyword(null,"background-repeat","background-repeat",-387201191),"no-repeat"], null)], null)], null)], null);
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),canvas_hiccup_61997,new cljs.core.Keyword("portal.viewer","hiccup","portal.viewer/hiccup",1221547442)], null));


var G__62003 = cljs.core.next(seq__61146__$1);
var G__62004 = null;
var G__62005 = (0);
var G__62006 = (0);
seq__61146 = G__62003;
chunk__61147 = G__62004;
count__61148 = G__62005;
i__61149 = G__62006;
continue;
}
} else {
return null;
}
}
break;
}
});
bb_web_ds_tools.runtime.webr.is_dataframe_QMARK_ = (function bb_web_ds_tools$runtime$webr$is_dataframe_QMARK_(shelter,obj){
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_61216){
var state_val_61220 = (state_61216[(1)]);
if((state_val_61220 === (7))){
var inst_61175 = (state_61216[(7)]);
var inst_61178 = cljs.core.ex_data(inst_61175);
var inst_61179 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_61178);
var inst_61180 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_61179,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_61216__$1 = state_61216;
var statearr_61223_62009 = state_61216__$1;
(statearr_61223_62009[(2)] = inst_61180);

(statearr_61223_62009[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61220 === (1))){
var state_61216__$1 = state_61216;
var statearr_61225_62010 = state_61216__$1;
(statearr_61225_62010[(2)] = null);

(statearr_61225_62010[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61220 === (4))){
var inst_61156 = (state_61216[(2)]);
var state_61216__$1 = (function (){var statearr_61226 = state_61216;
(statearr_61226[(8)] = inst_61156);

return statearr_61226;
})();
var statearr_61227_62012 = state_61216__$1;
(statearr_61227_62012[(2)] = false);

(statearr_61227_62012[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61220 === (15))){
var inst_61194 = (state_61216[(9)]);
var state_61216__$1 = state_61216;
var statearr_61228_62013 = state_61216__$1;
(statearr_61228_62013[(2)] = inst_61194);

(statearr_61228_62013[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61220 === (13))){
var inst_61193 = (state_61216[(10)]);
var inst_61194 = (state_61216[(9)]);
var inst_61193__$1 = (state_61216[(2)]);
var inst_61194__$1 = (inst_61193__$1 instanceof cljs.core.ExceptionInfo);
var state_61216__$1 = (function (){var statearr_61232 = state_61216;
(statearr_61232[(10)] = inst_61193__$1);

(statearr_61232[(9)] = inst_61194__$1);

return statearr_61232;
})();
if(cljs.core.truth_(inst_61194__$1)){
var statearr_61233_62016 = state_61216__$1;
(statearr_61233_62016[(1)] = (14));

} else {
var statearr_61234_62018 = state_61216__$1;
(statearr_61234_62018[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61220 === (6))){
var inst_61175 = (state_61216[(7)]);
var inst_61176 = (state_61216[(11)]);
var inst_61175__$1 = (state_61216[(2)]);
var inst_61176__$1 = (inst_61175__$1 instanceof cljs.core.ExceptionInfo);
var state_61216__$1 = (function (){var statearr_61239 = state_61216;
(statearr_61239[(7)] = inst_61175__$1);

(statearr_61239[(11)] = inst_61176__$1);

return statearr_61239;
})();
if(cljs.core.truth_(inst_61176__$1)){
var statearr_61240_62019 = state_61216__$1;
(statearr_61240_62019[(1)] = (7));

} else {
var statearr_61241_62021 = state_61216__$1;
(statearr_61241_62021[(1)] = (8));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61220 === (17))){
var inst_61193 = (state_61216[(10)]);
var inst_61206 = (function (){throw inst_61193})();
var state_61216__$1 = state_61216;
var statearr_61249_62023 = state_61216__$1;
(statearr_61249_62023[(2)] = inst_61206);

(statearr_61249_62023[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61220 === (3))){
var inst_61213 = (state_61216[(2)]);
var state_61216__$1 = state_61216;
return cljs.core.async.impl.ioc_helpers.return_chan(state_61216__$1,inst_61213);
} else {
if((state_val_61220 === (12))){
var inst_61188 = (state_61216[(2)]);
var inst_61189 = inst_61188.result;
var inst_61190 = bb_web_ds_tools.runtime.webr.to_js(inst_61189);
var inst_61191 = cljs.core.async.interop.p__GT_c(inst_61190);
var state_61216__$1 = state_61216;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61216__$1,(13),inst_61191);
} else {
if((state_val_61220 === (2))){
var _ = (function (){var statearr_61252 = state_61216;
(statearr_61252[(4)] = cljs.core.cons((5),(state_61216[(4)])));

return statearr_61252;
})();
var inst_61165 = [new cljs.core.Keyword(null,"env","env",-1815813235)];
var inst_61166 = [new cljs.core.Keyword(null,"x","x",2099068185)];
var inst_61167 = [obj];
var inst_61168 = cljs.core.PersistentHashMap.fromArrays(inst_61166,inst_61167);
var inst_61169 = [inst_61168];
var inst_61170 = cljs.core.PersistentHashMap.fromArrays(inst_61165,inst_61169);
var inst_61171 = cljs.core.clj__GT_js(inst_61170);
var inst_61172 = bb_web_ds_tools.runtime.webr.capture_r(shelter,"is.data.frame(x)",inst_61171);
var inst_61173 = cljs.core.async.interop.p__GT_c(inst_61172);
var state_61216__$1 = state_61216;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61216__$1,(6),inst_61173);
} else {
if((state_val_61220 === (19))){
var inst_61209 = (state_61216[(2)]);
var inst_61210 = inst_61209 === true;
var _ = (function (){var statearr_61261 = state_61216;
(statearr_61261[(4)] = cljs.core.rest((state_61216[(4)])));

return statearr_61261;
})();
var state_61216__$1 = state_61216;
var statearr_61262_62030 = state_61216__$1;
(statearr_61262_62030[(2)] = inst_61210);

(statearr_61262_62030[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61220 === (11))){
var inst_61175 = (state_61216[(7)]);
var state_61216__$1 = state_61216;
var statearr_61264_62031 = state_61216__$1;
(statearr_61264_62031[(2)] = inst_61175);

(statearr_61264_62031[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61220 === (9))){
var inst_61183 = (state_61216[(2)]);
var state_61216__$1 = state_61216;
if(cljs.core.truth_(inst_61183)){
var statearr_61268_62032 = state_61216__$1;
(statearr_61268_62032[(1)] = (10));

} else {
var statearr_61269_62033 = state_61216__$1;
(statearr_61269_62033[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61220 === (5))){
var _ = (function (){var statearr_61270 = state_61216;
(statearr_61270[(4)] = cljs.core.rest((state_61216[(4)])));

return statearr_61270;
})();
var state_61216__$1 = state_61216;
var ex61263 = (state_61216__$1[(2)]);
var statearr_61271_62034 = state_61216__$1;
(statearr_61271_62034[(5)] = ex61263);


var statearr_61272_62035 = state_61216__$1;
(statearr_61272_62035[(1)] = (4));

(statearr_61272_62035[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61220 === (14))){
var inst_61193 = (state_61216[(10)]);
var inst_61199 = cljs.core.ex_data(inst_61193);
var inst_61200 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_61199);
var inst_61201 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_61200,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_61216__$1 = state_61216;
var statearr_61278_62036 = state_61216__$1;
(statearr_61278_62036[(2)] = inst_61201);

(statearr_61278_62036[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61220 === (16))){
var inst_61204 = (state_61216[(2)]);
var state_61216__$1 = state_61216;
if(cljs.core.truth_(inst_61204)){
var statearr_61280_62040 = state_61216__$1;
(statearr_61280_62040[(1)] = (17));

} else {
var statearr_61281_62041 = state_61216__$1;
(statearr_61281_62041[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61220 === (10))){
var inst_61175 = (state_61216[(7)]);
var inst_61185 = (function (){throw inst_61175})();
var state_61216__$1 = state_61216;
var statearr_61282_62042 = state_61216__$1;
(statearr_61282_62042[(2)] = inst_61185);

(statearr_61282_62042[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61220 === (18))){
var inst_61193 = (state_61216[(10)]);
var state_61216__$1 = state_61216;
var statearr_61283_62043 = state_61216__$1;
(statearr_61283_62043[(2)] = inst_61193);

(statearr_61283_62043[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61220 === (8))){
var inst_61176 = (state_61216[(11)]);
var state_61216__$1 = state_61216;
var statearr_61284_62044 = state_61216__$1;
(statearr_61284_62044[(2)] = inst_61176);

(statearr_61284_62044[(1)] = (9));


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
});
return (function() {
var bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51246__auto__ = null;
var bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51246__auto____0 = (function (){
var statearr_61289 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_61289[(0)] = bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51246__auto__);

(statearr_61289[(1)] = (1));

return statearr_61289;
});
var bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51246__auto____1 = (function (state_61216){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_61216);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e61290){var ex__51249__auto__ = e61290;
var statearr_61291_62049 = state_61216;
(statearr_61291_62049[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_61216[(4)]))){
var statearr_61295_62050 = state_61216;
(statearr_61295_62050[(1)] = cljs.core.first((state_61216[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__62051 = state_61216;
state_61216 = G__62051;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51246__auto__ = function(state_61216){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51246__auto____1.call(this,state_61216);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51246__auto____0;
bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51246__auto____1;
return bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_61296 = f__51282__auto__();
(statearr_61296[(6)] = c__51281__auto__);

return statearr_61296;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
});
bb_web_ds_tools.runtime.webr.handle_result = (function bb_web_ds_tools$runtime$webr$handle_result(shelter,result){
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_61380){
var state_val_61381 = (state_61380[(1)]);
if((state_val_61381 === (7))){
var inst_61317 = result.toD3();
var inst_61318 = cljs.core.async.interop.p__GT_c(inst_61317);
var state_61380__$1 = state_61380;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61380__$1,(10),inst_61318);
} else {
if((state_val_61381 === (20))){
var inst_61340 = (state_61380[(7)]);
var inst_61341 = (state_61380[(8)]);
var inst_61340__$1 = (state_61380[(2)]);
var inst_61341__$1 = (inst_61340__$1 instanceof cljs.core.ExceptionInfo);
var state_61380__$1 = (function (){var statearr_61386 = state_61380;
(statearr_61386[(7)] = inst_61340__$1);

(statearr_61386[(8)] = inst_61341__$1);

return statearr_61386;
})();
if(cljs.core.truth_(inst_61341__$1)){
var statearr_61387_62057 = state_61380__$1;
(statearr_61387_62057[(1)] = (21));

} else {
var statearr_61388_62058 = state_61380__$1;
(statearr_61388_62058[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (27))){
var inst_61360 = (state_61380[(9)]);
var _ = (function (){var statearr_61390 = state_61380;
(statearr_61390[(4)] = cljs.core.cons((30),(state_61380[(4)])));

return statearr_61390;
})();
var inst_61368 = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(inst_61360,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
var ___$1 = (function (){var statearr_61392 = state_61380;
(statearr_61392[(4)] = cljs.core.rest((state_61380[(4)])));

return statearr_61392;
})();
var state_61380__$1 = state_61380;
var statearr_61393_62062 = state_61380__$1;
(statearr_61393_62062[(2)] = inst_61368);

(statearr_61393_62062[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (1))){
var state_61380__$1 = state_61380;
var statearr_61394_62066 = state_61380__$1;
(statearr_61394_62066[(2)] = null);

(statearr_61394_62066[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (24))){
var inst_61340 = (state_61380[(7)]);
var inst_61352 = (function (){throw inst_61340})();
var state_61380__$1 = state_61380;
var statearr_61395_62067 = state_61380__$1;
(statearr_61395_62067[(2)] = inst_61352);

(statearr_61395_62067[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (4))){
var inst_61301 = (state_61380[(2)]);
var inst_61303 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_61304 = (""+"Error processing result: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(inst_61301));
var inst_61305 = [new cljs.core.Keyword(null,"error","error",-978969032),inst_61304];
var inst_61306 = cljs.core.PersistentHashMap.fromArrays(inst_61303,inst_61305);
var inst_61307 = bb_web_ds_tools.runtime.webr.portal_submit(inst_61306);
var state_61380__$1 = state_61380;
var statearr_61399_62069 = state_61380__$1;
(statearr_61399_62069[(2)] = inst_61307);

(statearr_61399_62069[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (15))){
var inst_61320 = (state_61380[(10)]);
var state_61380__$1 = state_61380;
var statearr_61402_62070 = state_61380__$1;
(statearr_61402_62070[(2)] = inst_61320);

(statearr_61402_62070[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (21))){
var inst_61340 = (state_61380[(7)]);
var inst_61344 = cljs.core.ex_data(inst_61340);
var inst_61345 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_61344);
var inst_61346 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_61345,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_61380__$1 = state_61380;
var statearr_61403_62071 = state_61380__$1;
(statearr_61403_62071[(2)] = inst_61346);

(statearr_61403_62071[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (13))){
var inst_61328 = (state_61380[(2)]);
var state_61380__$1 = state_61380;
if(cljs.core.truth_(inst_61328)){
var statearr_61406_62072 = state_61380__$1;
(statearr_61406_62072[(1)] = (14));

} else {
var statearr_61407_62075 = state_61380__$1;
(statearr_61407_62075[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (22))){
var inst_61341 = (state_61380[(8)]);
var state_61380__$1 = state_61380;
var statearr_61408_62080 = state_61380__$1;
(statearr_61408_62080[(2)] = inst_61341);

(statearr_61408_62080[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (29))){
var inst_61361 = (state_61380[(2)]);
var inst_61362 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(result));
var state_61380__$1 = (function (){var statearr_61409 = state_61380;
(statearr_61409[(11)] = inst_61361);

return statearr_61409;
})();
var statearr_61410_62081 = state_61380__$1;
(statearr_61410_62081[(2)] = inst_61362);

(statearr_61410_62081[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (6))){
var inst_61315 = (state_61380[(2)]);
var state_61380__$1 = state_61380;
if(cljs.core.truth_(inst_61315)){
var statearr_61415_62082 = state_61380__$1;
(statearr_61415_62082[(1)] = (7));

} else {
var statearr_61416_62083 = state_61380__$1;
(statearr_61416_62083[(1)] = (8));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (28))){
var inst_61371 = (state_61380[(2)]);
var inst_61372 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"value","value",305978217)];
var inst_61373 = [new cljs.core.Keyword(null,"result","result",1415092211),inst_61371];
var inst_61374 = cljs.core.PersistentHashMap.fromArrays(inst_61372,inst_61373);
var inst_61375 = bb_web_ds_tools.runtime.webr.portal_submit(inst_61374);
var _ = (function (){var statearr_61417 = state_61380;
(statearr_61417[(4)] = cljs.core.rest((state_61380[(4)])));

return statearr_61417;
})();
var state_61380__$1 = state_61380;
var statearr_61418_62086 = state_61380__$1;
(statearr_61418_62086[(2)] = inst_61375);

(statearr_61418_62086[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (25))){
var inst_61340 = (state_61380[(7)]);
var state_61380__$1 = state_61380;
var statearr_61421_62092 = state_61380__$1;
(statearr_61421_62092[(2)] = inst_61340);

(statearr_61421_62092[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (17))){
var inst_61335 = (state_61380[(12)]);
var inst_61338 = cljs.core.async.interop.p__GT_c(inst_61335);
var state_61380__$1 = state_61380;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61380__$1,(20),inst_61338);
} else {
if((state_val_61381 === (3))){
var inst_61378 = (state_61380[(2)]);
var state_61380__$1 = state_61380;
return cljs.core.async.impl.ioc_helpers.return_chan(state_61380__$1,inst_61378);
} else {
if((state_val_61381 === (12))){
var inst_61321 = (state_61380[(13)]);
var state_61380__$1 = state_61380;
var statearr_61424_62094 = state_61380__$1;
(statearr_61424_62094[(2)] = inst_61321);

(statearr_61424_62094[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (2))){
var _ = (function (){var statearr_61425 = state_61380;
(statearr_61425[(4)] = cljs.core.cons((5),(state_61380[(4)])));

return statearr_61425;
})();
var inst_61313 = bb_web_ds_tools.runtime.webr.is_dataframe_QMARK_(shelter,result);
var state_61380__$1 = state_61380;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61380__$1,(6),inst_61313);
} else {
if((state_val_61381 === (23))){
var inst_61349 = (state_61380[(2)]);
var state_61380__$1 = state_61380;
if(cljs.core.truth_(inst_61349)){
var statearr_61430_62097 = state_61380__$1;
(statearr_61430_62097[(1)] = (24));

} else {
var statearr_61431_62098 = state_61380__$1;
(statearr_61431_62098[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (19))){
var inst_61358 = (state_61380[(2)]);
var state_61380__$1 = state_61380;
var statearr_61432_62099 = state_61380__$1;
(statearr_61432_62099[(2)] = inst_61358);

(statearr_61432_62099[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (11))){
var inst_61320 = (state_61380[(10)]);
var inst_61323 = cljs.core.ex_data(inst_61320);
var inst_61324 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_61323);
var inst_61325 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_61324,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_61380__$1 = state_61380;
var statearr_61438_62100 = state_61380__$1;
(statearr_61438_62100[(2)] = inst_61325);

(statearr_61438_62100[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (9))){
var inst_61360 = (state_61380[(2)]);
var state_61380__$1 = (function (){var statearr_61439 = state_61380;
(statearr_61439[(9)] = inst_61360);

return statearr_61439;
})();
var statearr_61440_62102 = state_61380__$1;
(statearr_61440_62102[(2)] = null);

(statearr_61440_62102[(1)] = (27));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (5))){
var _ = (function (){var statearr_61441 = state_61380;
(statearr_61441[(4)] = cljs.core.rest((state_61380[(4)])));

return statearr_61441;
})();
var state_61380__$1 = state_61380;
var ex61433 = (state_61380__$1[(2)]);
var statearr_61442_62104 = state_61380__$1;
(statearr_61442_62104[(5)] = ex61433);


var statearr_61443_62105 = state_61380__$1;
(statearr_61443_62105[(1)] = (4));

(statearr_61443_62105[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (14))){
var inst_61320 = (state_61380[(10)]);
var inst_61330 = (function (){throw inst_61320})();
var state_61380__$1 = state_61380;
var statearr_61444_62108 = state_61380__$1;
(statearr_61444_62108[(2)] = inst_61330);

(statearr_61444_62108[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (26))){
var inst_61355 = (state_61380[(2)]);
var state_61380__$1 = state_61380;
var statearr_61449_62109 = state_61380__$1;
(statearr_61449_62109[(2)] = inst_61355);

(statearr_61449_62109[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (16))){
var inst_61333 = (state_61380[(2)]);
var state_61380__$1 = state_61380;
var statearr_61450_62110 = state_61380__$1;
(statearr_61450_62110[(2)] = inst_61333);

(statearr_61450_62110[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (30))){
var _ = (function (){var statearr_61454 = state_61380;
(statearr_61454[(4)] = cljs.core.rest((state_61380[(4)])));

return statearr_61454;
})();
var state_61380__$1 = state_61380;
var ex61446 = (state_61380__$1[(2)]);
var statearr_61455_62111 = state_61380__$1;
(statearr_61455_62111[(5)] = ex61446);


if((ex61446 instanceof Error)){
var statearr_61456_62112 = state_61380__$1;
(statearr_61456_62112[(1)] = (29));

(statearr_61456_62112[(5)] = null);

} else {
throw ex61446;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (10))){
var inst_61320 = (state_61380[(10)]);
var inst_61321 = (state_61380[(13)]);
var inst_61320__$1 = (state_61380[(2)]);
var inst_61321__$1 = (inst_61320__$1 instanceof cljs.core.ExceptionInfo);
var state_61380__$1 = (function (){var statearr_61457 = state_61380;
(statearr_61457[(10)] = inst_61320__$1);

(statearr_61457[(13)] = inst_61321__$1);

return statearr_61457;
})();
if(cljs.core.truth_(inst_61321__$1)){
var statearr_61458_62115 = state_61380__$1;
(statearr_61458_62115[(1)] = (11));

} else {
var statearr_61459_62116 = state_61380__$1;
(statearr_61459_62116[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (18))){
var inst_61335 = (state_61380[(12)]);
var state_61380__$1 = state_61380;
var statearr_61460_62119 = state_61380__$1;
(statearr_61460_62119[(2)] = inst_61335);

(statearr_61460_62119[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61381 === (8))){
var inst_61335 = (state_61380[(12)]);
var inst_61335__$1 = bb_web_ds_tools.runtime.webr.to_js(result);
var inst_61336 = (inst_61335__$1 instanceof Promise);
var state_61380__$1 = (function (){var statearr_61464 = state_61380;
(statearr_61464[(12)] = inst_61335__$1);

return statearr_61464;
})();
if(cljs.core.truth_(inst_61336)){
var statearr_61465_62121 = state_61380__$1;
(statearr_61465_62121[(1)] = (17));

} else {
var statearr_61466_62122 = state_61380__$1;
(statearr_61466_62122[(1)] = (18));

}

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
});
return (function() {
var bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51246__auto__ = null;
var bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51246__auto____0 = (function (){
var statearr_61467 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_61467[(0)] = bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51246__auto__);

(statearr_61467[(1)] = (1));

return statearr_61467;
});
var bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51246__auto____1 = (function (state_61380){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_61380);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e61468){var ex__51249__auto__ = e61468;
var statearr_61469_62126 = state_61380;
(statearr_61469_62126[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_61380[(4)]))){
var statearr_61470_62127 = state_61380;
(statearr_61470_62127[(1)] = cljs.core.first((state_61380[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__62128 = state_61380;
state_61380 = G__62128;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51246__auto__ = function(state_61380){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51246__auto____1.call(this,state_61380);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51246__auto____0;
bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51246__auto____1;
return bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_61471 = f__51282__auto__();
(statearr_61471[(6)] = c__51281__auto__);

return statearr_61471;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
});
bb_web_ds_tools.runtime.webr.handle_error = (function bb_web_ds_tools$runtime$webr$handle_error(webr,shelter,e){
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_61496){
var state_val_61497 = (state_61496[(1)]);
if((state_val_61497 === (7))){
var inst_61485 = (state_61496[(7)]);
var inst_61485__$1 = (state_61496[(2)]);
var inst_61486 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var state_61496__$1 = (function (){var statearr_61498 = state_61496;
(statearr_61498[(7)] = inst_61485__$1);

(statearr_61498[(8)] = inst_61486);

return statearr_61498;
})();
if(cljs.core.truth_(inst_61485__$1)){
var statearr_61499_62131 = state_61496__$1;
(statearr_61499_62131[(1)] = (9));

} else {
var statearr_61500_62132 = state_61496__$1;
(statearr_61500_62132[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61497 === (1))){
var inst_61472 = (state_61496[(9)]);
var inst_61472__$1 = cljs.core.object_QMARK_(e);
var state_61496__$1 = (function (){var statearr_61501 = state_61496;
(statearr_61501[(9)] = inst_61472__$1);

return statearr_61501;
})();
if(inst_61472__$1){
var statearr_61502_62135 = state_61496__$1;
(statearr_61502_62135[(1)] = (2));

} else {
var statearr_61503_62136 = state_61496__$1;
(statearr_61503_62136[(1)] = (3));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61497 === (4))){
var inst_61478 = (state_61496[(2)]);
var state_61496__$1 = state_61496;
if(cljs.core.truth_(inst_61478)){
var statearr_61504_62137 = state_61496__$1;
(statearr_61504_62137[(1)] = (5));

} else {
var statearr_61505_62138 = state_61496__$1;
(statearr_61505_62138[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61497 === (6))){
var state_61496__$1 = state_61496;
var statearr_61506_62140 = state_61496__$1;
(statearr_61506_62140[(2)] = null);

(statearr_61506_62140[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61497 === (3))){
var inst_61472 = (state_61496[(9)]);
var state_61496__$1 = state_61496;
var statearr_61507_62142 = state_61496__$1;
(statearr_61507_62142[(2)] = inst_61472);

(statearr_61507_62142[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61497 === (2))){
var inst_61474 = e.message;
var inst_61475 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_61474,"Promise error");
var state_61496__$1 = state_61496;
var statearr_61508_62144 = state_61496__$1;
(statearr_61508_62144[(2)] = inst_61475);

(statearr_61508_62144[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61497 === (11))){
var inst_61486 = (state_61496[(8)]);
var inst_61491 = (state_61496[(2)]);
var inst_61492 = [new cljs.core.Keyword(null,"error","error",-978969032),inst_61491];
var inst_61493 = cljs.core.PersistentHashMap.fromArrays(inst_61486,inst_61492);
var inst_61494 = bb_web_ds_tools.runtime.webr.portal_submit(inst_61493);
var state_61496__$1 = state_61496;
return cljs.core.async.impl.ioc_helpers.return_chan(state_61496__$1,inst_61494);
} else {
if((state_val_61497 === (9))){
var inst_61485 = (state_61496[(7)]);
var state_61496__$1 = state_61496;
var statearr_61510_62147 = state_61496__$1;
(statearr_61510_62147[(2)] = inst_61485);

(statearr_61510_62147[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61497 === (5))){
var inst_61480 = bb_web_ds_tools.runtime.webr.attempt_print_error(webr,shelter,e);
var state_61496__$1 = state_61496;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61496__$1,(8),inst_61480);
} else {
if((state_val_61497 === (10))){
var inst_61489 = bb_web_ds_tools.runtime.webr.get_error_details(e);
var state_61496__$1 = state_61496;
var statearr_61511_62148 = state_61496__$1;
(statearr_61511_62148[(2)] = inst_61489);

(statearr_61511_62148[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61497 === (8))){
var inst_61482 = (state_61496[(2)]);
var state_61496__$1 = state_61496;
var statearr_61512_62151 = state_61496__$1;
(statearr_61512_62151[(2)] = inst_61482);

(statearr_61512_62151[(1)] = (7));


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
var bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51246__auto__ = null;
var bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51246__auto____0 = (function (){
var statearr_61513 = [null,null,null,null,null,null,null,null,null,null];
(statearr_61513[(0)] = bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51246__auto__);

(statearr_61513[(1)] = (1));

return statearr_61513;
});
var bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51246__auto____1 = (function (state_61496){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_61496);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e61514){var ex__51249__auto__ = e61514;
var statearr_61515_62152 = state_61496;
(statearr_61515_62152[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_61496[(4)]))){
var statearr_61516_62153 = state_61496;
(statearr_61516_62153[(1)] = cljs.core.first((state_61496[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__62154 = state_61496;
state_61496 = G__62154;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51246__auto__ = function(state_61496){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51246__auto____1.call(this,state_61496);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51246__auto____0;
bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51246__auto____1;
return bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_61517 = f__51282__auto__();
(statearr_61517[(6)] = c__51281__auto__);

return statearr_61517;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
});
/**
 * Evaluates R code in the main thread using WebR.
 * 
 *   Args:
 *  code (string): The R code to evaluate.
 *  opts (map, optional): Options.
 *    - :webr (map): Settings for WebR (container-width, container-height, canvas-scale).
 * 
 *   Returns:
 *  nil: Submits results to Portal.
 */
bb_web_ds_tools.runtime.webr.eval_in_main = (function bb_web_ds_tools$runtime$webr$eval_in_main(var_args){
var args__5903__auto__ = [];
var len__5897__auto___62157 = arguments.length;
var i__5898__auto___62158 = (0);
while(true){
if((i__5898__auto___62158 < len__5897__auto___62157)){
args__5903__auto__.push((arguments[i__5898__auto___62158]));

var G__62159 = (i__5898__auto___62158 + (1));
i__5898__auto___62158 = G__62159;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.runtime.webr.eval_in_main.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.runtime.webr.eval_in_main.cljs$core$IFn$_invoke$arity$variadic = (function (code,p__61521){
var vec__61522 = p__61521;
var opts = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__61522,(0),null);
if(cljs.core.truth_(cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance))){
var c__51281__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_61597){
var state_val_61598 = (state_61597[(1)]);
if((state_val_61598 === (7))){
var inst_61588 = (state_61597[(2)]);
var state_61597__$1 = state_61597;
var statearr_61599_62164 = state_61597__$1;
(statearr_61599_62164[(2)] = inst_61588);

(statearr_61599_62164[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61598 === (20))){
var inst_61585 = (state_61597[(2)]);
var _ = (function (){var statearr_61600 = state_61597;
(statearr_61600[(4)] = cljs.core.rest((state_61597[(4)])));

return statearr_61600;
})();
var state_61597__$1 = state_61597;
var statearr_61601_62165 = state_61597__$1;
(statearr_61601_62165[(2)] = inst_61585);

(statearr_61601_62165[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61598 === (1))){
var inst_61526 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_61527 = [new cljs.core.Keyword(null,"code","code",1586293142),code];
var inst_61528 = cljs.core.PersistentHashMap.fromArrays(inst_61526,inst_61527);
var inst_61529 = bb_web_ds_tools.runtime.webr.portal_submit(inst_61528);
var inst_61530 = cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance);
var inst_61531 = bb_web_ds_tools.runtime.webr.create_shelter(inst_61530);
var state_61597__$1 = (function (){var statearr_61602 = state_61597;
(statearr_61602[(7)] = inst_61529);

return statearr_61602;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61597__$1,(2),inst_61531);
} else {
if((state_val_61598 === (4))){
var inst_61590 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_61591 = [new cljs.core.Keyword(null,"error","error",-978969032),"Failed to create shelter"];
var inst_61592 = cljs.core.PersistentHashMap.fromArrays(inst_61590,inst_61591);
var inst_61593 = bb_web_ds_tools.runtime.webr.portal_submit(inst_61592);
var state_61597__$1 = state_61597;
var statearr_61603_62168 = state_61597__$1;
(statearr_61603_62168[(2)] = inst_61593);

(statearr_61603_62168[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61598 === (15))){
var inst_61569 = (state_61597[(2)]);
var state_61597__$1 = state_61597;
if(cljs.core.truth_(inst_61569)){
var statearr_61604_62169 = state_61597__$1;
(statearr_61604_62169[(1)] = (16));

} else {
var statearr_61605_62170 = state_61597__$1;
(statearr_61605_62170[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61598 === (13))){
var inst_61561 = (state_61597[(8)]);
var inst_61564 = cljs.core.ex_data(inst_61561);
var inst_61565 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_61564);
var inst_61566 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_61565,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_61597__$1 = state_61597;
var statearr_61606_62171 = state_61597__$1;
(statearr_61606_62171[(2)] = inst_61566);

(statearr_61606_62171[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61598 === (6))){
var inst_61533 = (state_61597[(9)]);
var _ = (function (){var statearr_61607 = state_61597;
(statearr_61607[(4)] = cljs.core.cons((8),(state_61597[(4)])));

return statearr_61607;
})();
var ___$1 = (function (){var statearr_61608 = state_61597;
(statearr_61608[(4)] = cljs.core.cons((11),(state_61597[(4)])));

return statearr_61608;
})();
var inst_61554 = [new cljs.core.Keyword(null,"autoprint","autoprint",-1117415561)];
var inst_61555 = [true];
var inst_61556 = cljs.core.PersistentHashMap.fromArrays(inst_61554,inst_61555);
var inst_61557 = cljs.core.clj__GT_js(inst_61556);
var inst_61558 = bb_web_ds_tools.runtime.webr.capture_r(inst_61533,code,inst_61557);
var inst_61559 = cljs.core.async.interop.p__GT_c(inst_61558);
var state_61597__$1 = state_61597;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61597__$1,(12),inst_61559);
} else {
if((state_val_61598 === (17))){
var inst_61561 = (state_61597[(8)]);
var state_61597__$1 = state_61597;
var statearr_61610_62172 = state_61597__$1;
(statearr_61610_62172[(2)] = inst_61561);

(statearr_61610_62172[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61598 === (3))){
var state_61597__$1 = state_61597;
var statearr_61611_62174 = state_61597__$1;
(statearr_61611_62174[(2)] = null);

(statearr_61611_62174[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61598 === (12))){
var inst_61561 = (state_61597[(8)]);
var inst_61562 = (state_61597[(10)]);
var inst_61561__$1 = (state_61597[(2)]);
var inst_61562__$1 = (inst_61561__$1 instanceof cljs.core.ExceptionInfo);
var state_61597__$1 = (function (){var statearr_61612 = state_61597;
(statearr_61612[(8)] = inst_61561__$1);

(statearr_61612[(10)] = inst_61562__$1);

return statearr_61612;
})();
if(cljs.core.truth_(inst_61562__$1)){
var statearr_61615_62175 = state_61597__$1;
(statearr_61615_62175[(1)] = (13));

} else {
var statearr_61617_62176 = state_61597__$1;
(statearr_61617_62176[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61598 === (2))){
var inst_61533 = (state_61597[(9)]);
var inst_61533__$1 = (state_61597[(2)]);
var state_61597__$1 = (function (){var statearr_61619 = state_61597;
(statearr_61619[(9)] = inst_61533__$1);

return statearr_61619;
})();
if(cljs.core.truth_(inst_61533__$1)){
var statearr_61620_62177 = state_61597__$1;
(statearr_61620_62177[(1)] = (3));

} else {
var statearr_61621_62178 = state_61597__$1;
(statearr_61621_62178[(1)] = (4));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61598 === (19))){
var inst_61577 = (state_61597[(11)]);
var inst_61533 = (state_61597[(9)]);
var inst_61578 = (state_61597[(12)]);
var inst_61581 = (state_61597[(2)]);
var inst_61582 = bb_web_ds_tools.runtime.webr.handle_images(inst_61577,opts);
var inst_61583 = bb_web_ds_tools.runtime.webr.handle_result(inst_61533,inst_61578);
var state_61597__$1 = (function (){var statearr_61623 = state_61597;
(statearr_61623[(13)] = inst_61581);

(statearr_61623[(14)] = inst_61582);

return statearr_61623;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61597__$1,(20),inst_61583);
} else {
if((state_val_61598 === (11))){
var _ = (function (){var statearr_61626 = state_61597;
(statearr_61626[(4)] = cljs.core.rest((state_61597[(4)])));

return statearr_61626;
})();
var state_61597__$1 = state_61597;
var ex61618 = (state_61597__$1[(2)]);
var statearr_61627_62179 = state_61597__$1;
(statearr_61627_62179[(5)] = ex61618);


var statearr_61628_62180 = state_61597__$1;
(statearr_61628_62180[(1)] = (9));

(statearr_61628_62180[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61598 === (9))){
var inst_61533 = (state_61597[(9)]);
var inst_61540 = (state_61597[(2)]);
var inst_61541 = cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance);
var inst_61542 = bb_web_ds_tools.runtime.webr.handle_error(inst_61541,inst_61533,inst_61540);
var state_61597__$1 = state_61597;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61597__$1,(10),inst_61542);
} else {
if((state_val_61598 === (5))){
var inst_61595 = (state_61597[(2)]);
var state_61597__$1 = state_61597;
return cljs.core.async.impl.ioc_helpers.return_chan(state_61597__$1,inst_61595);
} else {
if((state_val_61598 === (14))){
var inst_61562 = (state_61597[(10)]);
var state_61597__$1 = state_61597;
var statearr_61629_62182 = state_61597__$1;
(statearr_61629_62182[(2)] = inst_61562);

(statearr_61629_62182[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61598 === (16))){
var inst_61561 = (state_61597[(8)]);
var inst_61571 = (function (){throw inst_61561})();
var state_61597__$1 = state_61597;
var statearr_61631_62183 = state_61597__$1;
(statearr_61631_62183[(2)] = inst_61571);

(statearr_61631_62183[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61598 === (10))){
var inst_61544 = (state_61597[(2)]);
var state_61597__$1 = state_61597;
var statearr_61632_62184 = state_61597__$1;
(statearr_61632_62184[(2)] = inst_61544);

(statearr_61632_62184[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61598 === (18))){
var inst_61574 = (state_61597[(2)]);
var inst_61575 = bb_web_ds_tools.runtime.webr.get_result_props(inst_61574);
var inst_61576 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_61575,(0),null);
var inst_61577 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_61575,(1),null);
var inst_61578 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_61575,(2),null);
var inst_61579 = bb_web_ds_tools.runtime.webr.handle_output(inst_61576);
var state_61597__$1 = (function (){var statearr_61633 = state_61597;
(statearr_61633[(11)] = inst_61577);

(statearr_61633[(12)] = inst_61578);

return statearr_61633;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61597__$1,(19),inst_61579);
} else {
if((state_val_61598 === (8))){
var inst_61533 = (state_61597[(9)]);
var _ = (function (){var statearr_61635 = state_61597;
(statearr_61635[(4)] = cljs.core.rest((state_61597[(4)])));

return statearr_61635;
})();
var inst_61536 = (state_61597[(2)]);
var inst_61537 = bb_web_ds_tools.runtime.webr.purge_shelter(inst_61533);
var ___$1 = (function (){var temp__5825__auto__ = (state_61597[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__50478__auto__ = temp__5825__auto__;
throw e__50478__auto__;
} else {
return null;
}
})();
var state_61597__$1 = (function (){var statearr_61636 = state_61597;
(statearr_61636[(15)] = inst_61537);

return statearr_61636;
})();
var statearr_61637_62186 = state_61597__$1;
(statearr_61637_62186[(2)] = inst_61536);

(statearr_61637_62186[(1)] = (7));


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
});
return (function() {
var bb_web_ds_tools$runtime$webr$state_machine__51246__auto__ = null;
var bb_web_ds_tools$runtime$webr$state_machine__51246__auto____0 = (function (){
var statearr_61639 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_61639[(0)] = bb_web_ds_tools$runtime$webr$state_machine__51246__auto__);

(statearr_61639[(1)] = (1));

return statearr_61639;
});
var bb_web_ds_tools$runtime$webr$state_machine__51246__auto____1 = (function (state_61597){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_61597);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e61640){var ex__51249__auto__ = e61640;
var statearr_61641_62187 = state_61597;
(statearr_61641_62187[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_61597[(4)]))){
var statearr_61642_62188 = state_61597;
(statearr_61642_62188[(1)] = cljs.core.first((state_61597[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__62189 = state_61597;
state_61597 = G__62189;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$state_machine__51246__auto__ = function(state_61597){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$state_machine__51246__auto____1.call(this,state_61597);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$state_machine__51246__auto____0;
bb_web_ds_tools$runtime$webr$state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$state_machine__51246__auto____1;
return bb_web_ds_tools$runtime$webr$state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_61643 = f__51282__auto__();
(statearr_61643[(6)] = c__51281__auto__);

return statearr_61643;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));

return c__51281__auto__;
} else {
return bb_web_ds_tools.runtime.webr.portal_submit(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"text","text",-1790561697),"WebR not loaded"], null));
}
}));

(bb_web_ds_tools.runtime.webr.eval_in_main.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.runtime.webr.eval_in_main.cljs$lang$applyTo = (function (seq61518){
var G__61519 = cljs.core.first(seq61518);
var seq61518__$1 = cljs.core.next(seq61518);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__61519,seq61518__$1);
}));


//# sourceMappingURL=bb_web_ds_tools.runtime.webr.js.map
