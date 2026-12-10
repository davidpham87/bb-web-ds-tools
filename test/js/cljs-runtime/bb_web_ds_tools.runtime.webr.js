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
var len__5897__auto___61774 = arguments.length;
var i__5898__auto___61775 = (0);
while(true){
if((i__5898__auto___61775 < len__5897__auto___61774)){
args__5903__auto__.push((arguments[i__5898__auto___61775]));

var G__61776 = (i__5898__auto___61775 + (1));
i__5898__auto___61775 = G__61776;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.runtime.webr.portal_submit.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.runtime.webr.portal_submit.cljs$core$IFn$_invoke$arity$variadic = (function (p__60363,p__60364){
var map__60365 = p__60363;
var map__60365__$1 = cljs.core.__destructure_map(map__60365);
var value = map__60365__$1;
var text = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60365__$1,new cljs.core.Keyword(null,"text","text",-1790561697));
var vec__60366 = p__60364;
var viewer = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60366,(0),null);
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
if(cljs.core.truth_((function (){var G__60370 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(value);
var fexpr__60369 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"stderr","stderr",-1571650309),null,new cljs.core.Keyword(null,"stdout","stdout",-531490018),null], null), null);
return (fexpr__60369.cljs$core$IFn$_invoke$arity$1 ? fexpr__60369.cljs$core$IFn$_invoke$arity$1(G__60370) : fexpr__60369.call(null,G__60370));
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
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_60374){
var state_val_60375 = (state_60374[(1)]);
if((state_val_60375 === (1))){
var state_60374__$1 = state_60374;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_60374__$1,(2),bb_web_ds_tools.runtime.webr.input_buffer,text);
} else {
if((state_val_60375 === (2))){
var inst_60372 = (state_60374[(2)]);
var state_60374__$1 = state_60374;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60374__$1,inst_60372);
} else {
return null;
}
}
});
return (function() {
var bb_web_ds_tools$runtime$webr$state_machine__51260__auto__ = null;
var bb_web_ds_tools$runtime$webr$state_machine__51260__auto____0 = (function (){
var statearr_60376 = [null,null,null,null,null,null,null];
(statearr_60376[(0)] = bb_web_ds_tools$runtime$webr$state_machine__51260__auto__);

(statearr_60376[(1)] = (1));

return statearr_60376;
});
var bb_web_ds_tools$runtime$webr$state_machine__51260__auto____1 = (function (state_60374){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_60374);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e60377){var ex__51263__auto__ = e60377;
var statearr_60378_61782 = state_60374;
(statearr_60378_61782[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_60374[(4)]))){
var statearr_60379_61786 = state_60374;
(statearr_60379_61786[(1)] = cljs.core.first((state_60374[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61787 = state_60374;
state_60374 = G__61787;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$state_machine__51260__auto__ = function(state_60374){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$state_machine__51260__auto____1.call(this,state_60374);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$state_machine__51260__auto____0;
bb_web_ds_tools$runtime$webr$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$state_machine__51260__auto____1;
return bb_web_ds_tools$runtime$webr$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_60380 = f__51333__auto__();
(statearr_60380[(6)] = c__51332__auto__);

return statearr_60380;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
} else {
bb_web_ds_tools.runtime.webr.flush_BANG_();

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),new cljs.core.Keyword(null,"value","value",305978217).cljs$core$IFn$_invoke$arity$1(value),viewer__$1], null));

}
}
}));

(bb_web_ds_tools.runtime.webr.portal_submit.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.runtime.webr.portal_submit.cljs$lang$applyTo = (function (seq60361){
var G__60362 = cljs.core.first(seq60361);
var seq60361__$1 = cljs.core.next(seq60361);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__60362,seq60361__$1);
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
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_60449){
var state_val_60450 = (state_60449[(1)]);
if((state_val_60450 === (7))){
var inst_60445 = (state_60449[(2)]);
var state_60449__$1 = state_60449;
var statearr_60451_61798 = state_60449__$1;
(statearr_60451_61798[(2)] = inst_60445);

(statearr_60451_61798[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (20))){
var inst_60425 = (state_60449[(7)]);
var inst_60429 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(inst_60425));
var state_60449__$1 = state_60449;
var statearr_60452_61799 = state_60449__$1;
(statearr_60452_61799[(2)] = inst_60429);

(statearr_60452_61799[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (1))){
var inst_60381 = (state_60449[(8)]);
var inst_60381__$1 = msg.type;
var inst_60382 = msg.data;
var inst_60383 = ["stderr",null,"stdout",null];
var inst_60384 = (new cljs.core.PersistentArrayMap(null,2,inst_60383,null));
var inst_60385 = (new cljs.core.PersistentHashSet(null,inst_60384,null));
var inst_60386 = (inst_60385.cljs$core$IFn$_invoke$arity$1 ? inst_60385.cljs$core$IFn$_invoke$arity$1(inst_60381__$1) : inst_60385.call(null,inst_60381__$1));
var state_60449__$1 = (function (){var statearr_60453 = state_60449;
(statearr_60453[(8)] = inst_60381__$1);

(statearr_60453[(9)] = inst_60382);

return statearr_60453;
})();
if(cljs.core.truth_(inst_60386)){
var statearr_60454_61800 = state_60449__$1;
(statearr_60454_61800[(1)] = (2));

} else {
var statearr_60455_61801 = state_60449__$1;
(statearr_60455_61801[(1)] = (3));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (24))){
var inst_60443 = (state_60449[(2)]);
var state_60449__$1 = state_60449;
var statearr_60456_61802 = state_60449__$1;
(statearr_60456_61802[(2)] = inst_60443);

(statearr_60456_61802[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (4))){
var inst_60447 = (state_60449[(2)]);
var state_60449__$1 = state_60449;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60449__$1,inst_60447);
} else {
if((state_val_60450 === (15))){
var inst_60419 = (state_60449[(2)]);
var state_60449__$1 = state_60449;
if(cljs.core.truth_(inst_60419)){
var statearr_60457_61803 = state_60449__$1;
(statearr_60457_61803[(1)] = (16));

} else {
var statearr_60458_61804 = state_60449__$1;
(statearr_60458_61804[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (21))){
var inst_60381 = (state_60449[(8)]);
var inst_60431 = (state_60449[(2)]);
var inst_60432 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_60433 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(inst_60381);
var inst_60434 = [inst_60433,inst_60431];
var inst_60435 = cljs.core.PersistentHashMap.fromArrays(inst_60432,inst_60434);
var _ = (function (){var statearr_60459 = state_60449;
(statearr_60459[(4)] = cljs.core.rest((state_60449[(4)])));

return statearr_60459;
})();
var state_60449__$1 = state_60449;
var statearr_60460_61805 = state_60449__$1;
(statearr_60460_61805[(2)] = inst_60435);

(statearr_60460_61805[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (13))){
var inst_60411 = (state_60449[(10)]);
var inst_60414 = cljs.core.ex_data(inst_60411);
var inst_60415 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_60414);
var inst_60416 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_60415,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_60449__$1 = state_60449;
var statearr_60461_61806 = state_60449__$1;
(statearr_60461_61806[(2)] = inst_60416);

(statearr_60461_61806[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (22))){
var state_60449__$1 = state_60449;
var statearr_60462_61807 = state_60449__$1;
(statearr_60462_61807[(2)] = null);

(statearr_60462_61807[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (6))){
var state_60449__$1 = state_60449;
var statearr_60463_61808 = state_60449__$1;
(statearr_60463_61808[(1)] = (22));



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (17))){
var inst_60411 = (state_60449[(10)]);
var state_60449__$1 = state_60449;
var statearr_60465_61811 = state_60449__$1;
(statearr_60465_61811[(2)] = inst_60411);

(statearr_60465_61811[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (3))){
var inst_60381 = (state_60449[(8)]);
var inst_60393 = ["message",null,"warning",null];
var inst_60394 = (new cljs.core.PersistentArrayMap(null,2,inst_60393,null));
var inst_60395 = (new cljs.core.PersistentHashSet(null,inst_60394,null));
var inst_60396 = (inst_60395.cljs$core$IFn$_invoke$arity$1 ? inst_60395.cljs$core$IFn$_invoke$arity$1(inst_60381) : inst_60395.call(null,inst_60381));
var state_60449__$1 = state_60449;
if(cljs.core.truth_(inst_60396)){
var statearr_60466_61812 = state_60449__$1;
(statearr_60466_61812[(1)] = (5));

} else {
var statearr_60467_61814 = state_60449__$1;
(statearr_60467_61814[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (12))){
var inst_60411 = (state_60449[(10)]);
var inst_60412 = (state_60449[(11)]);
var inst_60411__$1 = (state_60449[(2)]);
var inst_60412__$1 = (inst_60411__$1 instanceof cljs.core.ExceptionInfo);
var state_60449__$1 = (function (){var statearr_60468 = state_60449;
(statearr_60468[(10)] = inst_60411__$1);

(statearr_60468[(11)] = inst_60412__$1);

return statearr_60468;
})();
if(cljs.core.truth_(inst_60412__$1)){
var statearr_60469_61819 = state_60449__$1;
(statearr_60469_61819[(1)] = (13));

} else {
var statearr_60470_61821 = state_60449__$1;
(statearr_60470_61821[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (2))){
var inst_60381 = (state_60449[(8)]);
var inst_60382 = (state_60449[(9)]);
var inst_60388 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_60389 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(inst_60381);
var inst_60390 = [inst_60389,inst_60382];
var inst_60391 = cljs.core.PersistentHashMap.fromArrays(inst_60388,inst_60390);
var state_60449__$1 = state_60449;
var statearr_60471_61822 = state_60449__$1;
(statearr_60471_61822[(2)] = inst_60391);

(statearr_60471_61822[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (23))){
var state_60449__$1 = state_60449;
var statearr_60473_61823 = state_60449__$1;
(statearr_60473_61823[(2)] = null);

(statearr_60473_61823[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (19))){
var inst_60426 = (state_60449[(12)]);
var state_60449__$1 = state_60449;
var statearr_60474_61826 = state_60449__$1;
(statearr_60474_61826[(2)] = inst_60426);

(statearr_60474_61826[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (11))){
var _ = (function (){var statearr_60475 = state_60449;
(statearr_60475[(4)] = cljs.core.rest((state_60449[(4)])));

return statearr_60475;
})();
var state_60449__$1 = state_60449;
var ex60472 = (state_60449__$1[(2)]);
var statearr_60476_61831 = state_60449__$1;
(statearr_60476_61831[(5)] = ex60472);


var statearr_60477_61832 = state_60449__$1;
(statearr_60477_61832[(1)] = (10));

(statearr_60477_61832[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (9))){
var inst_60438 = (state_60449[(2)]);
var state_60449__$1 = state_60449;
var statearr_60478_61833 = state_60449__$1;
(statearr_60478_61833[(2)] = inst_60438);

(statearr_60478_61833[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (5))){
var state_60449__$1 = state_60449;
var statearr_60479_61834 = state_60449__$1;
(statearr_60479_61834[(2)] = null);

(statearr_60479_61834[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (14))){
var inst_60412 = (state_60449[(11)]);
var state_60449__$1 = state_60449;
var statearr_60480_61837 = state_60449__$1;
(statearr_60480_61837[(2)] = inst_60412);

(statearr_60480_61837[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (16))){
var inst_60411 = (state_60449[(10)]);
var inst_60421 = (function (){throw inst_60411})();
var state_60449__$1 = state_60449;
var statearr_60481_61838 = state_60449__$1;
(statearr_60481_61838[(2)] = inst_60421);

(statearr_60481_61838[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (10))){
var inst_60381 = (state_60449[(8)]);
var inst_60398 = (state_60449[(2)]);
var inst_60399 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_60400 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(inst_60381);
var inst_60401 = [inst_60400,"Error decoding message"];
var inst_60402 = cljs.core.PersistentHashMap.fromArrays(inst_60399,inst_60401);
var state_60449__$1 = (function (){var statearr_60482 = state_60449;
(statearr_60482[(13)] = inst_60398);

return statearr_60482;
})();
var statearr_60483_61839 = state_60449__$1;
(statearr_60483_61839[(2)] = inst_60402);

(statearr_60483_61839[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (18))){
var inst_60425 = (state_60449[(7)]);
var inst_60426 = (state_60449[(12)]);
var inst_60424 = (state_60449[(2)]);
var inst_60425__$1 = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(inst_60424,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
var inst_60426__$1 = new cljs.core.Keyword(null,"message","message",-406056002).cljs$core$IFn$_invoke$arity$1(inst_60425__$1);
var state_60449__$1 = (function (){var statearr_60484 = state_60449;
(statearr_60484[(7)] = inst_60425__$1);

(statearr_60484[(12)] = inst_60426__$1);

return statearr_60484;
})();
if(cljs.core.truth_(inst_60426__$1)){
var statearr_60485_61840 = state_60449__$1;
(statearr_60485_61840[(1)] = (19));

} else {
var statearr_60486_61841 = state_60449__$1;
(statearr_60486_61841[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60450 === (8))){
var inst_60382 = (state_60449[(9)]);
var _ = (function (){var statearr_60487 = state_60449;
(statearr_60487[(4)] = cljs.core.cons((11),(state_60449[(4)])));

return statearr_60487;
})();
var inst_60408 = bb_web_ds_tools.runtime.webr.to_js(inst_60382);
var inst_60409 = cljs.core.async.interop.p__GT_c(inst_60408);
var state_60449__$1 = state_60449;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60449__$1,(12),inst_60409);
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
var bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51260__auto__ = null;
var bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51260__auto____0 = (function (){
var statearr_60488 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_60488[(0)] = bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51260__auto__);

(statearr_60488[(1)] = (1));

return statearr_60488;
});
var bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51260__auto____1 = (function (state_60449){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_60449);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e60489){var ex__51263__auto__ = e60489;
var statearr_60490_61845 = state_60449;
(statearr_60490_61845[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_60449[(4)]))){
var statearr_60491_61846 = state_60449;
(statearr_60491_61846[(1)] = cljs.core.first((state_60449[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61847 = state_60449;
state_60449 = G__61847;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51260__auto__ = function(state_60449){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51260__auto____1.call(this,state_60449);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51260__auto____0;
bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51260__auto____1;
return bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_60492 = f__51333__auto__();
(statearr_60492[(6)] = c__51332__auto__);

return statearr_60492;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
});
bb_web_ds_tools.runtime.webr.process_capture_msgs = (function bb_web_ds_tools$runtime$webr$process_capture_msgs(output){
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_60532){
var state_val_60533 = (state_60532[(1)]);
if((state_val_60533 === (7))){
var inst_60509 = (state_60532[(7)]);
var inst_60516 = (state_60532[(8)]);
var inst_60518 = (state_60532[(2)]);
var inst_60519 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(inst_60509,inst_60518);
var state_60532__$1 = (function (){var statearr_60534 = state_60532;
(statearr_60534[(9)] = inst_60519);

return statearr_60534;
})();
if(cljs.core.truth_(inst_60516)){
var statearr_60535_61848 = state_60532__$1;
(statearr_60535_61848[(1)] = (8));

} else {
var statearr_60536_61849 = state_60532__$1;
(statearr_60536_61849[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60533 === (1))){
var inst_60494 = (state_60532[(10)]);
var inst_60493 = cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(output);
var inst_60494__$1 = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.runtime.webr.process_output_msg,inst_60493);
var inst_60495 = cljs.core.seq(inst_60494__$1);
var state_60532__$1 = (function (){var statearr_60537 = state_60532;
(statearr_60537[(10)] = inst_60494__$1);

return statearr_60537;
})();
if(inst_60495){
var statearr_60538_61850 = state_60532__$1;
(statearr_60538_61850[(1)] = (2));

} else {
var statearr_60539_61851 = state_60532__$1;
(statearr_60539_61851[(1)] = (3));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60533 === (4))){
var inst_60530 = (state_60532[(2)]);
var state_60532__$1 = state_60532;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60532__$1,inst_60530);
} else {
if((state_val_60533 === (6))){
var inst_60526 = (state_60532[(2)]);
var state_60532__$1 = state_60532;
var statearr_60540_61852 = state_60532__$1;
(statearr_60540_61852[(2)] = inst_60526);

(statearr_60540_61852[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60533 === (3))){
var inst_60528 = cljs.core.PersistentVector.EMPTY;
var state_60532__$1 = state_60532;
var statearr_60541_61857 = state_60532__$1;
(statearr_60541_61857[(2)] = inst_60528);

(statearr_60541_61857[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60533 === (2))){
var inst_60494 = (state_60532[(10)]);
var inst_60504 = cljs.core.seq(inst_60494);
var inst_60505 = cljs.core.first(inst_60504);
var inst_60506 = cljs.core.next(inst_60504);
var inst_60507 = cljs.core.PersistentVector.EMPTY;
var inst_60508 = inst_60494;
var inst_60509 = inst_60507;
var state_60532__$1 = (function (){var statearr_60542 = state_60532;
(statearr_60542[(11)] = inst_60505);

(statearr_60542[(12)] = inst_60506);

(statearr_60542[(13)] = inst_60508);

(statearr_60542[(7)] = inst_60509);

return statearr_60542;
})();
var statearr_60543_61858 = state_60532__$1;
(statearr_60543_61858[(2)] = null);

(statearr_60543_61858[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60533 === (9))){
var inst_60519 = (state_60532[(9)]);
var state_60532__$1 = state_60532;
var statearr_60544_61859 = state_60532__$1;
(statearr_60544_61859[(2)] = inst_60519);

(statearr_60544_61859[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60533 === (5))){
var inst_60508 = (state_60532[(13)]);
var inst_60514 = cljs.core.seq(inst_60508);
var inst_60515 = cljs.core.first(inst_60514);
var inst_60516 = cljs.core.next(inst_60514);
var state_60532__$1 = (function (){var statearr_60545 = state_60532;
(statearr_60545[(8)] = inst_60516);

return statearr_60545;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60532__$1,(7),inst_60515);
} else {
if((state_val_60533 === (10))){
var inst_60524 = (state_60532[(2)]);
var state_60532__$1 = state_60532;
var statearr_60546_61860 = state_60532__$1;
(statearr_60546_61860[(2)] = inst_60524);

(statearr_60546_61860[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60533 === (8))){
var inst_60516 = (state_60532[(8)]);
var inst_60519 = (state_60532[(9)]);
var inst_60508 = inst_60516;
var inst_60509 = inst_60519;
var state_60532__$1 = (function (){var statearr_60547 = state_60532;
(statearr_60547[(13)] = inst_60508);

(statearr_60547[(7)] = inst_60509);

return statearr_60547;
})();
var statearr_60548_61861 = state_60532__$1;
(statearr_60548_61861[(2)] = null);

(statearr_60548_61861[(1)] = (5));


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
var bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51260__auto__ = null;
var bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51260__auto____0 = (function (){
var statearr_60549 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_60549[(0)] = bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51260__auto__);

(statearr_60549[(1)] = (1));

return statearr_60549;
});
var bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51260__auto____1 = (function (state_60532){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_60532);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e60550){var ex__51263__auto__ = e60550;
var statearr_60551_61862 = state_60532;
(statearr_60551_61862[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_60532[(4)]))){
var statearr_60552_61863 = state_60532;
(statearr_60552_61863[(1)] = cljs.core.first((state_60532[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61864 = state_60532;
state_60532 = G__61864;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51260__auto__ = function(state_60532){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51260__auto____1.call(this,state_60532);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51260__auto____0;
bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51260__auto____1;
return bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_60553 = f__51333__auto__();
(statearr_60553[(6)] = c__51332__auto__);

return statearr_60553;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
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
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_60604){
var state_val_60605 = (state_60604[(1)]);
if((state_val_60605 === (7))){
var inst_60600 = (state_60604[(2)]);
var state_60604__$1 = state_60604;
var statearr_60606_61865 = state_60604__$1;
(statearr_60606_61865[(2)] = inst_60600);

(statearr_60606_61865[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60605 === (1))){
var inst_60554 = cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance);
var state_60604__$1 = state_60604;
if(cljs.core.truth_(inst_60554)){
var statearr_60607_61866 = state_60604__$1;
(statearr_60607_61866[(1)] = (2));

} else {
var statearr_60608_61867 = state_60604__$1;
(statearr_60608_61867[(1)] = (3));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60605 === (4))){
var inst_60602 = (state_60604[(2)]);
var state_60604__$1 = state_60604;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60604__$1,inst_60602);
} else {
if((state_val_60605 === (15))){
var inst_60586 = (state_60604[(2)]);
var state_60604__$1 = state_60604;
if(cljs.core.truth_(inst_60586)){
var statearr_60609_61868 = state_60604__$1;
(statearr_60609_61868[(1)] = (16));

} else {
var statearr_60610_61869 = state_60604__$1;
(statearr_60610_61869[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60605 === (13))){
var inst_60578 = (state_60604[(7)]);
var inst_60581 = cljs.core.ex_data(inst_60578);
var inst_60582 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_60581);
var inst_60583 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_60582,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_60604__$1 = state_60604;
var statearr_60611_61870 = state_60604__$1;
(statearr_60611_61870[(2)] = inst_60583);

(statearr_60611_61870[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60605 === (6))){
var inst_60598 = (on_error.cljs$core$IFn$_invoke$arity$1 ? on_error.cljs$core$IFn$_invoke$arity$1("WebR script not loaded") : on_error.call(null,"WebR script not loaded"));
var state_60604__$1 = state_60604;
var statearr_60612_61871 = state_60604__$1;
(statearr_60612_61871[(2)] = inst_60598);

(statearr_60612_61871[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60605 === (17))){
var inst_60578 = (state_60604[(7)]);
var state_60604__$1 = state_60604;
var statearr_60613_61872 = state_60604__$1;
(statearr_60613_61872[(2)] = inst_60578);

(statearr_60613_61872[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60605 === (3))){
var inst_60558 = (typeof WebR !== 'undefined');
var state_60604__$1 = state_60604;
if(cljs.core.truth_(inst_60558)){
var statearr_60614_61873 = state_60604__$1;
(statearr_60614_61873[(1)] = (5));

} else {
var statearr_60615_61874 = state_60604__$1;
(statearr_60615_61874[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60605 === (12))){
var inst_60578 = (state_60604[(7)]);
var inst_60579 = (state_60604[(8)]);
var inst_60578__$1 = (state_60604[(2)]);
var inst_60579__$1 = (inst_60578__$1 instanceof cljs.core.ExceptionInfo);
var state_60604__$1 = (function (){var statearr_60617 = state_60604;
(statearr_60617[(7)] = inst_60578__$1);

(statearr_60617[(8)] = inst_60579__$1);

return statearr_60617;
})();
if(cljs.core.truth_(inst_60579__$1)){
var statearr_60618_61876 = state_60604__$1;
(statearr_60618_61876[(1)] = (13));

} else {
var statearr_60619_61877 = state_60604__$1;
(statearr_60619_61877[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60605 === (2))){
var inst_60556 = (on_ready.cljs$core$IFn$_invoke$arity$0 ? on_ready.cljs$core$IFn$_invoke$arity$0() : on_ready.call(null));
var state_60604__$1 = state_60604;
var statearr_60620_61878 = state_60604__$1;
(statearr_60620_61878[(2)] = inst_60556);

(statearr_60620_61878[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60605 === (11))){
var _ = (function (){var statearr_60621 = state_60604;
(statearr_60621[(4)] = cljs.core.rest((state_60604[(4)])));

return statearr_60621;
})();
var state_60604__$1 = state_60604;
var ex60616 = (state_60604__$1[(2)]);
var statearr_60622_61879 = state_60604__$1;
(statearr_60622_61879[(5)] = ex60616);


var statearr_60623_61880 = state_60604__$1;
(statearr_60623_61880[(1)] = (10));

(statearr_60623_61880[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60605 === (9))){
var inst_60596 = (state_60604[(2)]);
var state_60604__$1 = state_60604;
var statearr_60624_61885 = state_60604__$1;
(statearr_60624_61885[(2)] = inst_60596);

(statearr_60624_61885[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60605 === (5))){
var state_60604__$1 = state_60604;
var statearr_60625_61886 = state_60604__$1;
(statearr_60625_61886[(2)] = null);

(statearr_60625_61886[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60605 === (14))){
var inst_60579 = (state_60604[(8)]);
var state_60604__$1 = state_60604;
var statearr_60626_61891 = state_60604__$1;
(statearr_60626_61891[(2)] = inst_60579);

(statearr_60626_61891[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60605 === (16))){
var inst_60578 = (state_60604[(7)]);
var inst_60588 = (function (){throw inst_60578})();
var state_60604__$1 = state_60604;
var statearr_60627_61892 = state_60604__$1;
(statearr_60627_61892[(2)] = inst_60588);

(statearr_60627_61892[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60605 === (10))){
var inst_60560 = (state_60604[(2)]);
var inst_60561 = cljs.core.reset_BANG_(bb_web_ds_tools.runtime.webr.webr_instance,null);
var inst_60562 = console.error("WebR Init Error:",inst_60560);
var inst_60563 = (""+"WebR Init failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(inst_60560));
var inst_60564 = (on_error.cljs$core$IFn$_invoke$arity$1 ? on_error.cljs$core$IFn$_invoke$arity$1(inst_60563) : on_error.call(null,inst_60563));
var state_60604__$1 = (function (){var statearr_60628 = state_60604;
(statearr_60628[(9)] = inst_60561);

(statearr_60628[(10)] = inst_60562);

return statearr_60628;
})();
var statearr_60629_61893 = state_60604__$1;
(statearr_60629_61893[(2)] = inst_60564);

(statearr_60629_61893[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60605 === (18))){
var inst_60574 = (state_60604[(11)]);
var inst_60591 = (state_60604[(2)]);
var inst_60592 = cljs.core.reset_BANG_(bb_web_ds_tools.runtime.webr.webr_instance,inst_60574);
var inst_60593 = (on_ready.cljs$core$IFn$_invoke$arity$0 ? on_ready.cljs$core$IFn$_invoke$arity$0() : on_ready.call(null));
var _ = (function (){var statearr_60630 = state_60604;
(statearr_60630[(4)] = cljs.core.rest((state_60604[(4)])));

return statearr_60630;
})();
var state_60604__$1 = (function (){var statearr_60631 = state_60604;
(statearr_60631[(12)] = inst_60591);

(statearr_60631[(13)] = inst_60592);

return statearr_60631;
})();
var statearr_60632_61894 = state_60604__$1;
(statearr_60632_61894[(2)] = inst_60593);

(statearr_60632_61894[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60605 === (8))){
var inst_60574 = (state_60604[(11)]);
var _ = (function (){var statearr_60633 = state_60604;
(statearr_60633[(4)] = cljs.core.cons((11),(state_60604[(4)])));

return statearr_60633;
})();
var inst_60570 = [new cljs.core.Keyword(null,"channelType","channelType",-1693262625),new cljs.core.Keyword(null,"baseUrl","baseUrl",122264109)];
var inst_60571 = [(3),"https://webr.r-wasm.org/v0.6.1/"];
var inst_60572 = cljs.core.PersistentHashMap.fromArrays(inst_60570,inst_60571);
var inst_60573 = cljs.core.clj__GT_js(inst_60572);
var inst_60574__$1 = (new WebR(inst_60573));
var inst_60575 = bb_web_ds_tools.runtime.webr.init_obj(inst_60574__$1);
var inst_60576 = cljs.core.async.interop.p__GT_c(inst_60575);
var state_60604__$1 = (function (){var statearr_60634 = state_60604;
(statearr_60634[(11)] = inst_60574__$1);

return statearr_60634;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60604__$1,(12),inst_60576);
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
var bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51260__auto__ = null;
var bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51260__auto____0 = (function (){
var statearr_60635 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_60635[(0)] = bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51260__auto__);

(statearr_60635[(1)] = (1));

return statearr_60635;
});
var bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51260__auto____1 = (function (state_60604){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_60604);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e60636){var ex__51263__auto__ = e60636;
var statearr_60637_61895 = state_60604;
(statearr_60637_61895[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_60604[(4)]))){
var statearr_60638_61896 = state_60604;
(statearr_60638_61896[(1)] = cljs.core.first((state_60604[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61897 = state_60604;
state_60604 = G__61897;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51260__auto__ = function(state_60604){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51260__auto____1.call(this,state_60604);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51260__auto____0;
bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51260__auto____1;
return bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_60639 = f__51333__auto__();
(statearr_60639[(6)] = c__51332__auto__);

return statearr_60639;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
});
bb_web_ds_tools.runtime.webr.strip_internal_keys = (function bb_web_ds_tools$runtime$webr$strip_internal_keys(data){
if(((cljs.core.sequential_QMARK_(data)) && (cljs.core.map_QMARK_(cljs.core.first(data))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__60640_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__60640_SHARP_,new cljs.core.Keyword(null,"_uuid","_uuid",797900280));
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
var ds_map = cljs.core.reduce_kv((function (acc,_,p__60641){
var map__60642 = p__60641;
var map__60642__$1 = cljs.core.__destructure_map(map__60642);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60642__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60642__$1,new cljs.core.Keyword(null,"data","data",-232669377));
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
var len__5897__auto___61898 = arguments.length;
var i__5898__auto___61899 = (0);
while(true){
if((i__5898__auto___61899 < len__5897__auto___61898)){
args__5903__auto__.push((arguments[i__5898__auto___61899]));

var G__61900 = (i__5898__auto___61899 + (1));
i__5898__auto___61899 = G__61900;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.runtime.webr.bind_datasets.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.runtime.webr.bind_datasets.cljs$core$IFn$_invoke$arity$variadic = (function (datasets,p__60645){
var vec__60646 = p__60645;
var keys_to_bind = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__60646,(0),null);
if(cljs.core.truth_(cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance))){
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_60680){
var state_val_60681 = (state_60680[(1)]);
if((state_val_60681 === (7))){
var inst_60662 = (state_60680[(7)]);
var inst_60665 = cljs.core.ex_data(inst_60662);
var inst_60666 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_60665);
var inst_60667 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_60666,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_60680__$1 = state_60680;
var statearr_60682_61901 = state_60680__$1;
(statearr_60682_61901[(2)] = inst_60667);

(statearr_60682_61901[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60681 === (1))){
var state_60680__$1 = state_60680;
var statearr_60684_61902 = state_60680__$1;
(statearr_60684_61902[(2)] = null);

(statearr_60684_61902[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60681 === (4))){
var inst_60649 = (state_60680[(2)]);
var inst_60650 = console.error("Failed to bind datasets to R:",inst_60649);
var state_60680__$1 = state_60680;
var statearr_60686_61903 = state_60680__$1;
(statearr_60686_61903[(2)] = inst_60650);

(statearr_60686_61903[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60681 === (6))){
var inst_60662 = (state_60680[(7)]);
var inst_60663 = (state_60680[(8)]);
var inst_60662__$1 = (state_60680[(2)]);
var inst_60663__$1 = (inst_60662__$1 instanceof cljs.core.ExceptionInfo);
var state_60680__$1 = (function (){var statearr_60687 = state_60680;
(statearr_60687[(7)] = inst_60662__$1);

(statearr_60687[(8)] = inst_60663__$1);

return statearr_60687;
})();
if(cljs.core.truth_(inst_60663__$1)){
var statearr_60688_61904 = state_60680__$1;
(statearr_60688_61904[(1)] = (7));

} else {
var statearr_60690_61905 = state_60680__$1;
(statearr_60690_61905[(1)] = (8));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60681 === (3))){
var inst_60678 = (state_60680[(2)]);
var state_60680__$1 = state_60680;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60680__$1,inst_60678);
} else {
if((state_val_60681 === (12))){
var inst_60675 = (state_60680[(2)]);
var _ = (function (){var statearr_60691 = state_60680;
(statearr_60691[(4)] = cljs.core.rest((state_60680[(4)])));

return statearr_60691;
})();
var state_60680__$1 = state_60680;
var statearr_60692_61906 = state_60680__$1;
(statearr_60692_61906[(2)] = inst_60675);

(statearr_60692_61906[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60681 === (2))){
var _ = (function (){var statearr_60693 = state_60680;
(statearr_60693[(4)] = cljs.core.cons((5),(state_60680[(4)])));

return statearr_60693;
})();
var inst_60656 = cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance);
var inst_60657 = bb_web_ds_tools.runtime.webr.datasets__GT_js(datasets,keys_to_bind);
var inst_60658 = bb_web_ds_tools.runtime.webr.get_global_env(inst_60656);
var inst_60659 = bb_web_ds_tools.runtime.webr.bind_r(inst_60658,"datasets",inst_60657);
var inst_60660 = cljs.core.async.interop.p__GT_c(inst_60659);
var state_60680__$1 = state_60680;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60680__$1,(6),inst_60660);
} else {
if((state_val_60681 === (11))){
var inst_60662 = (state_60680[(7)]);
var state_60680__$1 = state_60680;
var statearr_60696_61907 = state_60680__$1;
(statearr_60696_61907[(2)] = inst_60662);

(statearr_60696_61907[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60681 === (9))){
var inst_60670 = (state_60680[(2)]);
var state_60680__$1 = state_60680;
if(cljs.core.truth_(inst_60670)){
var statearr_60697_61908 = state_60680__$1;
(statearr_60697_61908[(1)] = (10));

} else {
var statearr_60699_61909 = state_60680__$1;
(statearr_60699_61909[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60681 === (5))){
var _ = (function (){var statearr_60700 = state_60680;
(statearr_60700[(4)] = cljs.core.rest((state_60680[(4)])));

return statearr_60700;
})();
var state_60680__$1 = state_60680;
var ex60695 = (state_60680__$1[(2)]);
var statearr_60703_61910 = state_60680__$1;
(statearr_60703_61910[(5)] = ex60695);


var statearr_60704_61911 = state_60680__$1;
(statearr_60704_61911[(1)] = (4));

(statearr_60704_61911[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60681 === (10))){
var inst_60662 = (state_60680[(7)]);
var inst_60672 = (function (){throw inst_60662})();
var state_60680__$1 = state_60680;
var statearr_60705_61912 = state_60680__$1;
(statearr_60705_61912[(2)] = inst_60672);

(statearr_60705_61912[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60681 === (8))){
var inst_60663 = (state_60680[(8)]);
var state_60680__$1 = state_60680;
var statearr_60706_61913 = state_60680__$1;
(statearr_60706_61913[(2)] = inst_60663);

(statearr_60706_61913[(1)] = (9));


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
var bb_web_ds_tools$runtime$webr$state_machine__51260__auto__ = null;
var bb_web_ds_tools$runtime$webr$state_machine__51260__auto____0 = (function (){
var statearr_60707 = [null,null,null,null,null,null,null,null,null];
(statearr_60707[(0)] = bb_web_ds_tools$runtime$webr$state_machine__51260__auto__);

(statearr_60707[(1)] = (1));

return statearr_60707;
});
var bb_web_ds_tools$runtime$webr$state_machine__51260__auto____1 = (function (state_60680){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_60680);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e60710){var ex__51263__auto__ = e60710;
var statearr_60711_61914 = state_60680;
(statearr_60711_61914[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_60680[(4)]))){
var statearr_60712_61915 = state_60680;
(statearr_60712_61915[(1)] = cljs.core.first((state_60680[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61916 = state_60680;
state_60680 = G__61916;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$state_machine__51260__auto__ = function(state_60680){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$state_machine__51260__auto____1.call(this,state_60680);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$state_machine__51260__auto____0;
bb_web_ds_tools$runtime$webr$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$state_machine__51260__auto____1;
return bb_web_ds_tools$runtime$webr$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_60713 = f__51333__auto__();
(statearr_60713[(6)] = c__51332__auto__);

return statearr_60713;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
} else {
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_60716){
var state_val_60717 = (state_60716[(1)]);
if((state_val_60717 === (1))){
var inst_60714 = console.warn("WebR not loaded, cannot bind datasets");
var state_60716__$1 = state_60716;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60716__$1,inst_60714);
} else {
return null;
}
});
return (function() {
var bb_web_ds_tools$runtime$webr$state_machine__51260__auto__ = null;
var bb_web_ds_tools$runtime$webr$state_machine__51260__auto____0 = (function (){
var statearr_60718 = [null,null,null,null,null,null,null];
(statearr_60718[(0)] = bb_web_ds_tools$runtime$webr$state_machine__51260__auto__);

(statearr_60718[(1)] = (1));

return statearr_60718;
});
var bb_web_ds_tools$runtime$webr$state_machine__51260__auto____1 = (function (state_60716){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_60716);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e60719){var ex__51263__auto__ = e60719;
var statearr_60720_61917 = state_60716;
(statearr_60720_61917[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_60716[(4)]))){
var statearr_60721_61918 = state_60716;
(statearr_60721_61918[(1)] = cljs.core.first((state_60716[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61919 = state_60716;
state_60716 = G__61919;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$state_machine__51260__auto__ = function(state_60716){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$state_machine__51260__auto____1.call(this,state_60716);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$state_machine__51260__auto____0;
bb_web_ds_tools$runtime$webr$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$state_machine__51260__auto____1;
return bb_web_ds_tools$runtime$webr$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_60723 = f__51333__auto__();
(statearr_60723[(6)] = c__51332__auto__);

return statearr_60723;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
}
}));

(bb_web_ds_tools.runtime.webr.bind_datasets.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.runtime.webr.bind_datasets.cljs$lang$applyTo = (function (seq60643){
var G__60644 = cljs.core.first(seq60643);
var seq60643__$1 = cljs.core.next(seq60643);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__60644,seq60643__$1);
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
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_60797){
var state_val_60798 = (state_60797[(1)]);
if((state_val_60798 === (7))){
var inst_60737 = (state_60797[(7)]);
var inst_60740 = cljs.core.ex_data(inst_60737);
var inst_60741 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_60740);
var inst_60742 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_60741,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_60797__$1 = state_60797;
var statearr_60800_61920 = state_60797__$1;
(statearr_60800_61920[(2)] = inst_60742);

(statearr_60800_61920[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (20))){
var _ = (function (){var statearr_60801 = state_60797;
(statearr_60801[(4)] = cljs.core.rest((state_60797[(4)])));

return statearr_60801;
})();
var state_60797__$1 = state_60797;
var ex60799 = (state_60797__$1[(2)]);
var statearr_60802_61921 = state_60797__$1;
(statearr_60802_61921[(5)] = ex60799);


var statearr_60803_61922 = state_60797__$1;
(statearr_60803_61922[(1)] = (19));

(statearr_60803_61922[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (27))){
var inst_60784 = (state_60797[(2)]);
var inst_60785 = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(inst_60784,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
var inst_60786 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_60787 = [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","patch-datasets-from-r","bb-web-ds-tools.views.datasets/patch-datasets-from-r",-125752359),inst_60785];
var inst_60788 = (new cljs.core.PersistentVector(null,2,(5),inst_60786,inst_60787,null));
var inst_60789 = re_frame.core.dispatch(inst_60788);
var _ = (function (){var statearr_60804 = state_60797;
(statearr_60804[(4)] = cljs.core.rest((state_60797[(4)])));

return statearr_60804;
})();
var state_60797__$1 = state_60797;
var statearr_60805_61923 = state_60797__$1;
(statearr_60805_61923[(2)] = inst_60789);

(statearr_60805_61923[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (1))){
var state_60797__$1 = state_60797;
var statearr_60806_61924 = state_60797__$1;
(statearr_60806_61924[(2)] = null);

(statearr_60806_61924[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (24))){
var inst_60779 = (state_60797[(2)]);
var state_60797__$1 = state_60797;
if(cljs.core.truth_(inst_60779)){
var statearr_60807_61925 = state_60797__$1;
(statearr_60807_61925[(1)] = (25));

} else {
var statearr_60808_61926 = state_60797__$1;
(statearr_60808_61926[(1)] = (26));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (4))){
var inst_60727 = (state_60797[(2)]);
var state_60797__$1 = (function (){var statearr_60809 = state_60797;
(statearr_60809[(8)] = inst_60727);

return statearr_60809;
})();
var statearr_60810_61927 = state_60797__$1;
(statearr_60810_61927[(2)] = null);

(statearr_60810_61927[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (15))){
var inst_60795 = (state_60797[(2)]);
var state_60797__$1 = state_60797;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60797__$1,inst_60795);
} else {
if((state_val_60798 === (21))){
var inst_60771 = (state_60797[(9)]);
var inst_60772 = (state_60797[(10)]);
var inst_60771__$1 = (state_60797[(2)]);
var inst_60772__$1 = (inst_60771__$1 instanceof cljs.core.ExceptionInfo);
var state_60797__$1 = (function (){var statearr_60811 = state_60797;
(statearr_60811[(9)] = inst_60771__$1);

(statearr_60811[(10)] = inst_60772__$1);

return statearr_60811;
})();
if(cljs.core.truth_(inst_60772__$1)){
var statearr_60812_61928 = state_60797__$1;
(statearr_60812_61928[(1)] = (22));

} else {
var statearr_60813_61929 = state_60797__$1;
(statearr_60813_61929[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (13))){
var state_60797__$1 = state_60797;
var statearr_60814_61930 = state_60797__$1;
(statearr_60814_61930[(2)] = null);

(statearr_60814_61930[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (22))){
var inst_60771 = (state_60797[(9)]);
var inst_60774 = cljs.core.ex_data(inst_60771);
var inst_60775 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_60774);
var inst_60776 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_60775,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_60797__$1 = state_60797;
var statearr_60815_61934 = state_60797__$1;
(statearr_60815_61934[(2)] = inst_60776);

(statearr_60815_61934[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (6))){
var inst_60737 = (state_60797[(7)]);
var inst_60738 = (state_60797[(11)]);
var inst_60737__$1 = (state_60797[(2)]);
var inst_60738__$1 = (inst_60737__$1 instanceof cljs.core.ExceptionInfo);
var state_60797__$1 = (function (){var statearr_60816 = state_60797;
(statearr_60816[(7)] = inst_60737__$1);

(statearr_60816[(11)] = inst_60738__$1);

return statearr_60816;
})();
if(cljs.core.truth_(inst_60738__$1)){
var statearr_60817_61935 = state_60797__$1;
(statearr_60817_61935[(1)] = (7));

} else {
var statearr_60818_61936 = state_60797__$1;
(statearr_60818_61936[(1)] = (8));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (25))){
var inst_60771 = (state_60797[(9)]);
var inst_60781 = (function (){throw inst_60771})();
var state_60797__$1 = state_60797;
var statearr_60819_61937 = state_60797__$1;
(statearr_60819_61937[(2)] = inst_60781);

(statearr_60819_61937[(1)] = (27));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (17))){
var inst_60792 = (state_60797[(2)]);
var state_60797__$1 = state_60797;
var statearr_60820_61938 = state_60797__$1;
(statearr_60820_61938[(2)] = inst_60792);

(statearr_60820_61938[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (3))){
var inst_60753 = (state_60797[(12)]);
var inst_60753__$1 = (state_60797[(2)]);
var state_60797__$1 = (function (){var statearr_60821 = state_60797;
(statearr_60821[(12)] = inst_60753__$1);

return statearr_60821;
})();
if(cljs.core.truth_(inst_60753__$1)){
var statearr_60822_61939 = state_60797__$1;
(statearr_60822_61939[(1)] = (13));

} else {
var statearr_60823_61940 = state_60797__$1;
(statearr_60823_61940[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (12))){
var inst_60750 = (state_60797[(2)]);
var _ = (function (){var statearr_60824 = state_60797;
(statearr_60824[(4)] = cljs.core.rest((state_60797[(4)])));

return statearr_60824;
})();
var state_60797__$1 = state_60797;
var statearr_60825_61941 = state_60797__$1;
(statearr_60825_61941[(2)] = inst_60750);

(statearr_60825_61941[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (2))){
var _ = (function (){var statearr_60826 = state_60797;
(statearr_60826[(4)] = cljs.core.cons((5),(state_60797[(4)])));

return statearr_60826;
})();
var inst_60733 = bb_web_ds_tools.runtime.webr.get_global_env(webr);
var inst_60734 = bb_web_ds_tools.runtime.webr.get_r(inst_60733,"datasets");
var inst_60735 = cljs.core.async.interop.p__GT_c(inst_60734);
var state_60797__$1 = state_60797;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60797__$1,(6),inst_60735);
} else {
if((state_val_60798 === (23))){
var inst_60772 = (state_60797[(10)]);
var state_60797__$1 = state_60797;
var statearr_60827_61942 = state_60797__$1;
(statearr_60827_61942[(2)] = inst_60772);

(statearr_60827_61942[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (19))){
var inst_60760 = (state_60797[(2)]);
var inst_60761 = console.error("Failed to sync datasets from R:",inst_60760);
var state_60797__$1 = state_60797;
var statearr_60828_61943 = state_60797__$1;
(statearr_60828_61943[(2)] = inst_60761);

(statearr_60828_61943[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (11))){
var inst_60737 = (state_60797[(7)]);
var state_60797__$1 = state_60797;
var statearr_60830_61944 = state_60797__$1;
(statearr_60830_61944[(2)] = inst_60737);

(statearr_60830_61944[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (9))){
var inst_60745 = (state_60797[(2)]);
var state_60797__$1 = state_60797;
if(cljs.core.truth_(inst_60745)){
var statearr_60831_61945 = state_60797__$1;
(statearr_60831_61945[(1)] = (10));

} else {
var statearr_60832_61946 = state_60797__$1;
(statearr_60832_61946[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (5))){
var _ = (function (){var statearr_60833 = state_60797;
(statearr_60833[(4)] = cljs.core.rest((state_60797[(4)])));

return statearr_60833;
})();
var state_60797__$1 = state_60797;
var ex60829 = (state_60797__$1[(2)]);
var statearr_60834_61947 = state_60797__$1;
(statearr_60834_61947[(5)] = ex60829);


var statearr_60835_61948 = state_60797__$1;
(statearr_60835_61948[(1)] = (4));

(statearr_60835_61948[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (14))){
var state_60797__$1 = state_60797;
var statearr_60836_61949 = state_60797__$1;
(statearr_60836_61949[(2)] = null);

(statearr_60836_61949[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (26))){
var inst_60771 = (state_60797[(9)]);
var state_60797__$1 = state_60797;
var statearr_60837_61950 = state_60797__$1;
(statearr_60837_61950[(2)] = inst_60771);

(statearr_60837_61950[(1)] = (27));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (16))){
var inst_60753 = (state_60797[(12)]);
var _ = (function (){var statearr_60838 = state_60797;
(statearr_60838[(4)] = cljs.core.cons((18),(state_60797[(4)])));

return statearr_60838;
})();
var ___$1 = (function (){var statearr_60839 = state_60797;
(statearr_60839[(4)] = cljs.core.cons((20),(state_60797[(4)])));

return statearr_60839;
})();
var inst_60768 = bb_web_ds_tools.runtime.webr.to_js(inst_60753);
var inst_60769 = cljs.core.async.interop.p__GT_c(inst_60768);
var state_60797__$1 = state_60797;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60797__$1,(21),inst_60769);
} else {
if((state_val_60798 === (10))){
var inst_60737 = (state_60797[(7)]);
var inst_60747 = (function (){throw inst_60737})();
var state_60797__$1 = state_60797;
var statearr_60840_61951 = state_60797__$1;
(statearr_60840_61951[(2)] = inst_60747);

(statearr_60840_61951[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (18))){
var inst_60753 = (state_60797[(12)]);
var _ = (function (){var statearr_60842 = state_60797;
(statearr_60842[(4)] = cljs.core.rest((state_60797[(4)])));

return statearr_60842;
})();
var inst_60756 = (state_60797[(2)]);
var inst_60757 = bb_web_ds_tools.runtime.webr.destroy_r_obj_BANG_(inst_60753);
var ___$1 = (function (){var temp__5825__auto__ = (state_60797[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__50492__auto__ = temp__5825__auto__;
throw e__50492__auto__;
} else {
return null;
}
})();
var state_60797__$1 = (function (){var statearr_60844 = state_60797;
(statearr_60844[(13)] = inst_60757);

return statearr_60844;
})();
var statearr_60845_61952 = state_60797__$1;
(statearr_60845_61952[(2)] = inst_60756);

(statearr_60845_61952[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60798 === (8))){
var inst_60738 = (state_60797[(11)]);
var state_60797__$1 = state_60797;
var statearr_60846_61953 = state_60797__$1;
(statearr_60846_61953[(2)] = inst_60738);

(statearr_60846_61953[(1)] = (9));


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
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto__ = null;
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto____0 = (function (){
var statearr_60847 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_60847[(0)] = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto__);

(statearr_60847[(1)] = (1));

return statearr_60847;
});
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto____1 = (function (state_60797){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_60797);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e60848){var ex__51263__auto__ = e60848;
var statearr_60850_61954 = state_60797;
(statearr_60850_61954[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_60797[(4)]))){
var statearr_60854_61955 = state_60797;
(statearr_60854_61955[(1)] = cljs.core.first((state_60797[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61956 = state_60797;
state_60797 = G__61956;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto__ = function(state_60797){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto____1.call(this,state_60797);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto____0;
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto____1;
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_60855 = f__51333__auto__();
(statearr_60855[(6)] = c__51332__auto__);

return statearr_60855;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
} else {
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_60858){
var state_val_60859 = (state_60858[(1)]);
if((state_val_60859 === (1))){
var inst_60856 = console.warn("WebR not loaded, cannot sync datasets");
var state_60858__$1 = state_60858;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60858__$1,inst_60856);
} else {
return null;
}
});
return (function() {
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto__ = null;
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto____0 = (function (){
var statearr_60864 = [null,null,null,null,null,null,null];
(statearr_60864[(0)] = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto__);

(statearr_60864[(1)] = (1));

return statearr_60864;
});
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto____1 = (function (state_60858){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_60858);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e60873){var ex__51263__auto__ = e60873;
var statearr_60874_61957 = state_60858;
(statearr_60874_61957[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_60858[(4)]))){
var statearr_60875_61958 = state_60858;
(statearr_60875_61958[(1)] = cljs.core.first((state_60858[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__61959 = state_60858;
state_60858 = G__61959;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto__ = function(state_60858){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto____1.call(this,state_60858);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto____0;
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto____1;
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_60878 = f__51333__auto__();
(statearr_60878[(6)] = c__51332__auto__);

return statearr_60878;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
}
});
bb_web_ds_tools.runtime.webr.get_error_details = (function bb_web_ds_tools$runtime$webr$get_error_details(e){
if(((cljs.core.object_QMARK_(e)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(e.message,"Promise error")))){
var clj_e = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(e,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
if(cljs.core.truth_(cljs.core.not_empty(clj_e))){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__60880_61963 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__60881_61964 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__60883_61965 = true;
var _STAR_print_fn_STAR__temp_val__60884_61966 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__60883_61965);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__60884_61966);

try{cljs.pprint.pprint.cljs$core$IFn$_invoke$arity$1(clj_e);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__60881_61964);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__60880_61963);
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
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_60949){
var state_val_60950 = (state_60949[(1)]);
if((state_val_60950 === (7))){
var inst_60898 = (state_60949[(7)]);
var inst_60901 = cljs.core.ex_data(inst_60898);
var inst_60902 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_60901);
var inst_60903 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_60902,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_60949__$1 = state_60949;
var statearr_60951_61970 = state_60949__$1;
(statearr_60951_61970[(2)] = inst_60903);

(statearr_60951_61970[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60950 === (20))){
var inst_60942 = (state_60949[(2)]);
var inst_60943 = cljs.core.keep.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"text","text",-1790561697),inst_60942);
var inst_60944 = clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",inst_60943);
var _ = (function (){var statearr_60952 = state_60949;
(statearr_60952[(4)] = cljs.core.rest((state_60949[(4)])));

return statearr_60952;
})();
var state_60949__$1 = state_60949;
var statearr_60953_61973 = state_60949__$1;
(statearr_60953_61973[(2)] = inst_60944);

(statearr_60953_61973[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60950 === (1))){
var state_60949__$1 = state_60949;
var statearr_60954_61974 = state_60949__$1;
(statearr_60954_61974[(2)] = null);

(statearr_60954_61974[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60950 === (4))){
var inst_60885 = (state_60949[(2)]);
var state_60949__$1 = (function (){var statearr_60955 = state_60949;
(statearr_60955[(8)] = inst_60885);

return statearr_60955;
})();
var statearr_60956_61977 = state_60949__$1;
(statearr_60956_61977[(2)] = null);

(statearr_60956_61977[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60950 === (15))){
var inst_60923 = (state_60949[(9)]);
var state_60949__$1 = state_60949;
var statearr_60957_61978 = state_60949__$1;
(statearr_60957_61978[(2)] = inst_60923);

(statearr_60957_61978[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60950 === (13))){
var inst_60922 = (state_60949[(10)]);
var inst_60923 = (state_60949[(9)]);
var inst_60922__$1 = (state_60949[(2)]);
var inst_60923__$1 = (inst_60922__$1 instanceof cljs.core.ExceptionInfo);
var state_60949__$1 = (function (){var statearr_60958 = state_60949;
(statearr_60958[(10)] = inst_60922__$1);

(statearr_60958[(9)] = inst_60923__$1);

return statearr_60958;
})();
if(cljs.core.truth_(inst_60923__$1)){
var statearr_60959_61980 = state_60949__$1;
(statearr_60959_61980[(1)] = (14));

} else {
var statearr_60960_61981 = state_60949__$1;
(statearr_60960_61981[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60950 === (6))){
var inst_60898 = (state_60949[(7)]);
var inst_60899 = (state_60949[(11)]);
var inst_60898__$1 = (state_60949[(2)]);
var inst_60899__$1 = (inst_60898__$1 instanceof cljs.core.ExceptionInfo);
var state_60949__$1 = (function (){var statearr_60962 = state_60949;
(statearr_60962[(7)] = inst_60898__$1);

(statearr_60962[(11)] = inst_60899__$1);

return statearr_60962;
})();
if(cljs.core.truth_(inst_60899__$1)){
var statearr_60963_61982 = state_60949__$1;
(statearr_60963_61982[(1)] = (7));

} else {
var statearr_60965_61983 = state_60949__$1;
(statearr_60965_61983[(1)] = (8));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60950 === (17))){
var inst_60922 = (state_60949[(10)]);
var inst_60932 = (function (){throw inst_60922})();
var state_60949__$1 = state_60949;
var statearr_60966_61985 = state_60949__$1;
(statearr_60966_61985[(2)] = inst_60932);

(statearr_60966_61985[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60950 === (3))){
var inst_60947 = (state_60949[(2)]);
var state_60949__$1 = state_60949;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60949__$1,inst_60947);
} else {
if((state_val_60950 === (12))){
var inst_60911 = (state_60949[(2)]);
var inst_60915 = [new cljs.core.Keyword(null,"autoprint","autoprint",-1117415561)];
var inst_60916 = [true];
var inst_60917 = cljs.core.PersistentHashMap.fromArrays(inst_60915,inst_60916);
var inst_60918 = cljs.core.clj__GT_js(inst_60917);
var inst_60919 = bb_web_ds_tools.runtime.webr.capture_r(shelter,"print(.last_error)",inst_60918);
var inst_60920 = cljs.core.async.interop.p__GT_c(inst_60919);
var state_60949__$1 = (function (){var statearr_60967 = state_60949;
(statearr_60967[(12)] = inst_60911);

return statearr_60967;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60949__$1,(13),inst_60920);
} else {
if((state_val_60950 === (2))){
var _ = (function (){var statearr_60969 = state_60949;
(statearr_60969[(4)] = cljs.core.cons((5),(state_60949[(4)])));

return statearr_60969;
})();
var inst_60894 = bb_web_ds_tools.runtime.webr.get_global_env(webr);
var inst_60895 = bb_web_ds_tools.runtime.webr.bind_r(inst_60894,".last_error",e);
var inst_60896 = cljs.core.async.interop.p__GT_c(inst_60895);
var state_60949__$1 = state_60949;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60949__$1,(6),inst_60896);
} else {
if((state_val_60950 === (19))){
var inst_60935 = (state_60949[(2)]);
var inst_60936 = bb_web_ds_tools.runtime.webr.get_result_props(inst_60935);
var inst_60937 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_60936,(0),null);
var inst_60938 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_60936,(1),null);
var inst_60939 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_60936,(2),null);
var inst_60940 = bb_web_ds_tools.runtime.webr.process_capture_msgs(inst_60937);
var state_60949__$1 = (function (){var statearr_60970 = state_60949;
(statearr_60970[(13)] = inst_60938);

(statearr_60970[(14)] = inst_60939);

return statearr_60970;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_60949__$1,(20),inst_60940);
} else {
if((state_val_60950 === (11))){
var inst_60898 = (state_60949[(7)]);
var state_60949__$1 = state_60949;
var statearr_60972_61991 = state_60949__$1;
(statearr_60972_61991[(2)] = inst_60898);

(statearr_60972_61991[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60950 === (9))){
var inst_60906 = (state_60949[(2)]);
var state_60949__$1 = state_60949;
if(cljs.core.truth_(inst_60906)){
var statearr_60973_61995 = state_60949__$1;
(statearr_60973_61995[(1)] = (10));

} else {
var statearr_60974_61996 = state_60949__$1;
(statearr_60974_61996[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60950 === (5))){
var _ = (function (){var statearr_60975 = state_60949;
(statearr_60975[(4)] = cljs.core.rest((state_60949[(4)])));

return statearr_60975;
})();
var state_60949__$1 = state_60949;
var ex60971 = (state_60949__$1[(2)]);
var statearr_60976_61997 = state_60949__$1;
(statearr_60976_61997[(5)] = ex60971);


var statearr_60977_61998 = state_60949__$1;
(statearr_60977_61998[(1)] = (4));

(statearr_60977_61998[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60950 === (14))){
var inst_60922 = (state_60949[(10)]);
var inst_60925 = cljs.core.ex_data(inst_60922);
var inst_60926 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_60925);
var inst_60927 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_60926,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_60949__$1 = state_60949;
var statearr_60978_62001 = state_60949__$1;
(statearr_60978_62001[(2)] = inst_60927);

(statearr_60978_62001[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60950 === (16))){
var inst_60930 = (state_60949[(2)]);
var state_60949__$1 = state_60949;
if(cljs.core.truth_(inst_60930)){
var statearr_60979_62003 = state_60949__$1;
(statearr_60979_62003[(1)] = (17));

} else {
var statearr_60980_62004 = state_60949__$1;
(statearr_60980_62004[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60950 === (10))){
var inst_60898 = (state_60949[(7)]);
var inst_60908 = (function (){throw inst_60898})();
var state_60949__$1 = state_60949;
var statearr_60989_62005 = state_60949__$1;
(statearr_60989_62005[(2)] = inst_60908);

(statearr_60989_62005[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60950 === (18))){
var inst_60922 = (state_60949[(10)]);
var state_60949__$1 = state_60949;
var statearr_60990_62006 = state_60949__$1;
(statearr_60990_62006[(2)] = inst_60922);

(statearr_60990_62006[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60950 === (8))){
var inst_60899 = (state_60949[(11)]);
var state_60949__$1 = state_60949;
var statearr_60991_62007 = state_60949__$1;
(statearr_60991_62007[(2)] = inst_60899);

(statearr_60991_62007[(1)] = (9));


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
var bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51260__auto__ = null;
var bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51260__auto____0 = (function (){
var statearr_60992 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_60992[(0)] = bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51260__auto__);

(statearr_60992[(1)] = (1));

return statearr_60992;
});
var bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51260__auto____1 = (function (state_60949){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_60949);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e60993){var ex__51263__auto__ = e60993;
var statearr_60994_62008 = state_60949;
(statearr_60994_62008[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_60949[(4)]))){
var statearr_60995_62009 = state_60949;
(statearr_60995_62009[(1)] = cljs.core.first((state_60949[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__62010 = state_60949;
state_60949 = G__62010;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51260__auto__ = function(state_60949){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51260__auto____1.call(this,state_60949);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51260__auto____0;
bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51260__auto____1;
return bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_60996 = f__51333__auto__();
(statearr_60996[(6)] = c__51332__auto__);

return statearr_60996;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
});
bb_web_ds_tools.runtime.webr.create_shelter = (function bb_web_ds_tools$runtime$webr$create_shelter(webr){
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_61070){
var state_val_61071 = (state_61070[(1)]);
if((state_val_61071 === (7))){
var state_61070__$1 = state_61070;
var statearr_61072_62014 = state_61070__$1;
(statearr_61072_62014[(2)] = null);

(statearr_61072_62014[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (20))){
var state_61070__$1 = state_61070;
var statearr_61074_62015 = state_61070__$1;
(statearr_61074_62015[(2)] = null);

(statearr_61074_62015[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (27))){
var inst_61039 = (state_61070[(7)]);
var state_61070__$1 = state_61070;
var statearr_61076_62016 = state_61070__$1;
(statearr_61076_62016[(2)] = inst_61039);

(statearr_61076_62016[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (1))){
var state_61070__$1 = state_61070;
var statearr_61077_62017 = state_61070__$1;
(statearr_61077_62017[(2)] = null);

(statearr_61077_62017[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (24))){
var inst_61041 = (state_61070[(8)]);
var state_61070__$1 = state_61070;
var statearr_61078_62018 = state_61070__$1;
(statearr_61078_62018[(2)] = inst_61041);

(statearr_61078_62018[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (4))){
var inst_60999 = (state_61070[(2)]);
var inst_61000 = console.error("Error creating shelter",inst_60999);
var state_61070__$1 = (function (){var statearr_61079 = state_61070;
(statearr_61079[(9)] = inst_61000);

return statearr_61079;
})();
var statearr_61080_62019 = state_61070__$1;
(statearr_61080_62019[(2)] = null);

(statearr_61080_62019[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (15))){
var inst_61021 = (state_61070[(2)]);
var state_61070__$1 = state_61070;
if(cljs.core.truth_(inst_61021)){
var statearr_61082_62020 = state_61070__$1;
(statearr_61082_62020[(1)] = (16));

} else {
var statearr_61085_62021 = state_61070__$1;
(statearr_61085_62021[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (21))){
var inst_61008 = (state_61070[(10)]);
var inst_61057 = (state_61070[(2)]);
var state_61070__$1 = (function (){var statearr_61086 = state_61070;
(statearr_61086[(11)] = inst_61057);

return statearr_61086;
})();
var statearr_61087_62022 = state_61070__$1;
(statearr_61087_62022[(2)] = inst_61008);

(statearr_61087_62022[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (13))){
var inst_61013 = (state_61070[(12)]);
var inst_61016 = cljs.core.ex_data(inst_61013);
var inst_61017 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_61016);
var inst_61018 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_61017,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_61070__$1 = state_61070;
var statearr_61088_62023 = state_61070__$1;
(statearr_61088_62023[(2)] = inst_61018);

(statearr_61088_62023[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (22))){
var inst_61039 = (state_61070[(7)]);
var inst_61041 = (state_61070[(8)]);
var inst_61039__$1 = (state_61070[(2)]);
var inst_61041__$1 = (inst_61039__$1 instanceof cljs.core.ExceptionInfo);
var state_61070__$1 = (function (){var statearr_61089 = state_61070;
(statearr_61089[(7)] = inst_61039__$1);

(statearr_61089[(8)] = inst_61041__$1);

return statearr_61089;
})();
if(cljs.core.truth_(inst_61041__$1)){
var statearr_61090_62026 = state_61070__$1;
(statearr_61090_62026[(1)] = (23));

} else {
var statearr_61091_62027 = state_61070__$1;
(statearr_61091_62027[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (6))){
var inst_61006 = (state_61070[(13)]);
var inst_61008 = (state_61070[(10)]);
var inst_61008__$1 = (new inst_61006());
var inst_61009 = (inst_61008__$1 instanceof Promise);
var state_61070__$1 = (function (){var statearr_61096 = state_61070;
(statearr_61096[(10)] = inst_61008__$1);

return statearr_61096;
})();
if(cljs.core.truth_(inst_61009)){
var statearr_61097_62031 = state_61070__$1;
(statearr_61097_62031[(1)] = (9));

} else {
var statearr_61098_62032 = state_61070__$1;
(statearr_61098_62032[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (28))){
var inst_61054 = (state_61070[(2)]);
var state_61070__$1 = state_61070;
var statearr_61099_62033 = state_61070__$1;
(statearr_61099_62033[(2)] = inst_61054);

(statearr_61099_62033[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (25))){
var inst_61048 = (state_61070[(2)]);
var state_61070__$1 = state_61070;
if(cljs.core.truth_(inst_61048)){
var statearr_61100_62034 = state_61070__$1;
(statearr_61100_62034[(1)] = (26));

} else {
var statearr_61101_62035 = state_61070__$1;
(statearr_61101_62035[(1)] = (27));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (17))){
var inst_61013 = (state_61070[(12)]);
var state_61070__$1 = state_61070;
var statearr_61105_62036 = state_61070__$1;
(statearr_61105_62036[(2)] = inst_61013);

(statearr_61105_62036[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (3))){
var inst_61068 = (state_61070[(2)]);
var state_61070__$1 = state_61070;
return cljs.core.async.impl.ioc_helpers.return_chan(state_61070__$1,inst_61068);
} else {
if((state_val_61071 === (12))){
var inst_61013 = (state_61070[(12)]);
var inst_61014 = (state_61070[(14)]);
var inst_61013__$1 = (state_61070[(2)]);
var inst_61014__$1 = (inst_61013__$1 instanceof cljs.core.ExceptionInfo);
var state_61070__$1 = (function (){var statearr_61106 = state_61070;
(statearr_61106[(12)] = inst_61013__$1);

(statearr_61106[(14)] = inst_61014__$1);

return statearr_61106;
})();
if(cljs.core.truth_(inst_61014__$1)){
var statearr_61107_62037 = state_61070__$1;
(statearr_61107_62037[(1)] = (13));

} else {
var statearr_61108_62038 = state_61070__$1;
(statearr_61108_62038[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (2))){
var inst_61006 = (state_61070[(13)]);
var _ = (function (){var statearr_61109 = state_61070;
(statearr_61109[(4)] = cljs.core.cons((5),(state_61070[(4)])));

return statearr_61109;
})();
var inst_61006__$1 = bb_web_ds_tools.runtime.webr.get_shelter_class(webr);
var state_61070__$1 = (function (){var statearr_61111 = state_61070;
(statearr_61111[(13)] = inst_61006__$1);

return statearr_61111;
})();
if(cljs.core.truth_(inst_61006__$1)){
var statearr_61112_62039 = state_61070__$1;
(statearr_61112_62039[(1)] = (6));

} else {
var statearr_61114_62040 = state_61070__$1;
(statearr_61114_62040[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (23))){
var inst_61039 = (state_61070[(7)]);
var inst_61043 = cljs.core.ex_data(inst_61039);
var inst_61044 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_61043);
var inst_61045 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_61044,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_61070__$1 = state_61070;
var statearr_61115_62041 = state_61070__$1;
(statearr_61115_62041[(2)] = inst_61045);

(statearr_61115_62041[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (19))){
var inst_61008 = (state_61070[(10)]);
var inst_61036 = bb_web_ds_tools.runtime.webr.init_obj(inst_61008);
var inst_61037 = cljs.core.async.interop.p__GT_c(inst_61036);
var state_61070__$1 = state_61070;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61070__$1,(22),inst_61037);
} else {
if((state_val_61071 === (11))){
var inst_61059 = (state_61070[(2)]);
var state_61070__$1 = state_61070;
var statearr_61117_62042 = state_61070__$1;
(statearr_61117_62042[(2)] = inst_61059);

(statearr_61117_62042[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (9))){
var inst_61008 = (state_61070[(10)]);
var inst_61011 = cljs.core.async.interop.p__GT_c(inst_61008);
var state_61070__$1 = state_61070;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61070__$1,(12),inst_61011);
} else {
if((state_val_61071 === (5))){
var _ = (function (){var statearr_61120 = state_61070;
(statearr_61120[(4)] = cljs.core.rest((state_61070[(4)])));

return statearr_61120;
})();
var state_61070__$1 = state_61070;
var ex61116 = (state_61070__$1[(2)]);
var statearr_61121_62043 = state_61070__$1;
(statearr_61121_62043[(5)] = ex61116);


var statearr_61122_62044 = state_61070__$1;
(statearr_61122_62044[(1)] = (4));

(statearr_61122_62044[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (14))){
var inst_61014 = (state_61070[(14)]);
var state_61070__$1 = state_61070;
var statearr_61123_62045 = state_61070__$1;
(statearr_61123_62045[(2)] = inst_61014);

(statearr_61123_62045[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (26))){
var inst_61039 = (state_61070[(7)]);
var inst_61050 = (function (){throw inst_61039})();
var state_61070__$1 = state_61070;
var statearr_61124_62046 = state_61070__$1;
(statearr_61124_62046[(2)] = inst_61050);

(statearr_61124_62046[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (16))){
var inst_61013 = (state_61070[(12)]);
var inst_61023 = (function (){throw inst_61013})();
var state_61070__$1 = state_61070;
var statearr_61126_62047 = state_61070__$1;
(statearr_61126_62047[(2)] = inst_61023);

(statearr_61126_62047[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (10))){
var inst_61008 = (state_61070[(10)]);
var inst_61032 = inst_61008.init;
var inst_61033 = (inst_61032 == null);
var inst_61034 = cljs.core.not(inst_61033);
var state_61070__$1 = state_61070;
if(inst_61034){
var statearr_61129_62048 = state_61070__$1;
(statearr_61129_62048[(1)] = (19));

} else {
var statearr_61130_62049 = state_61070__$1;
(statearr_61130_62049[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (18))){
var inst_61026 = (state_61070[(2)]);
var state_61070__$1 = state_61070;
var statearr_61131_62050 = state_61070__$1;
(statearr_61131_62050[(2)] = inst_61026);

(statearr_61131_62050[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61071 === (8))){
var inst_61065 = (state_61070[(2)]);
var _ = (function (){var statearr_61132 = state_61070;
(statearr_61132[(4)] = cljs.core.rest((state_61070[(4)])));

return statearr_61132;
})();
var state_61070__$1 = state_61070;
var statearr_61133_62051 = state_61070__$1;
(statearr_61133_62051[(2)] = inst_61065);

(statearr_61133_62051[(1)] = (3));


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
var bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51260__auto__ = null;
var bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51260__auto____0 = (function (){
var statearr_61135 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_61135[(0)] = bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51260__auto__);

(statearr_61135[(1)] = (1));

return statearr_61135;
});
var bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51260__auto____1 = (function (state_61070){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_61070);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e61136){var ex__51263__auto__ = e61136;
var statearr_61137_62054 = state_61070;
(statearr_61137_62054[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_61070[(4)]))){
var statearr_61138_62055 = state_61070;
(statearr_61138_62055[(1)] = cljs.core.first((state_61070[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__62056 = state_61070;
state_61070 = G__62056;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51260__auto__ = function(state_61070){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51260__auto____1.call(this,state_61070);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51260__auto____0;
bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51260__auto____1;
return bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_61140 = f__51333__auto__();
(statearr_61140[(6)] = c__51332__auto__);

return statearr_61140;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
});
bb_web_ds_tools.runtime.webr.handle_output = (function bb_web_ds_tools$runtime$webr$handle_output(output){
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_61204){
var state_val_61205 = (state_61204[(1)]);
if((state_val_61205 === (7))){
var inst_61200 = (state_61204[(2)]);
var state_61204__$1 = state_61204;
var statearr_61206_62057 = state_61204__$1;
(statearr_61206_62057[(2)] = inst_61200);

(statearr_61206_62057[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61205 === (1))){
var inst_61142 = bb_web_ds_tools.runtime.webr.process_capture_msgs(output);
var state_61204__$1 = state_61204;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61204__$1,(2),inst_61142);
} else {
if((state_val_61205 === (4))){
var inst_61202 = (state_61204[(2)]);
var state_61204__$1 = state_61204;
return cljs.core.async.impl.ioc_helpers.return_chan(state_61204__$1,inst_61202);
} else {
if((state_val_61205 === (15))){
var inst_61168 = (state_61204[(7)]);
var inst_61186 = (state_61204[(8)]);
var inst_61186__$1 = cljs.core.first(inst_61168);
var state_61204__$1 = (function (){var statearr_61210 = state_61204;
(statearr_61210[(8)] = inst_61186__$1);

return statearr_61210;
})();
if(cljs.core.truth_(inst_61186__$1)){
var statearr_61211_62060 = state_61204__$1;
(statearr_61211_62060[(1)] = (17));

} else {
var statearr_61212_62061 = state_61204__$1;
(statearr_61212_62061[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61205 === (13))){
var inst_61198 = (state_61204[(2)]);
var state_61204__$1 = state_61204;
var statearr_61213_62062 = state_61204__$1;
(statearr_61213_62062[(2)] = inst_61198);

(statearr_61213_62062[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61205 === (6))){
var inst_61150 = (state_61204[(9)]);
var inst_61168 = (state_61204[(7)]);
var inst_61168__$1 = cljs.core.seq(inst_61150);
var state_61204__$1 = (function (){var statearr_61215 = state_61204;
(statearr_61215[(7)] = inst_61168__$1);

return statearr_61215;
})();
if(inst_61168__$1){
var statearr_61216_62065 = state_61204__$1;
(statearr_61216_62065[(1)] = (11));

} else {
var statearr_61217_62066 = state_61204__$1;
(statearr_61217_62066[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61205 === (17))){
var inst_61186 = (state_61204[(8)]);
var inst_61188 = bb_web_ds_tools.runtime.webr.portal_submit(inst_61186);
var state_61204__$1 = state_61204;
var statearr_61220_62067 = state_61204__$1;
(statearr_61220_62067[(2)] = inst_61188);

(statearr_61220_62067[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61205 === (3))){
var inst_61153 = (state_61204[(10)]);
var inst_61152 = (state_61204[(11)]);
var inst_61155 = (inst_61153 < inst_61152);
var inst_61156 = inst_61155;
var state_61204__$1 = state_61204;
if(cljs.core.truth_(inst_61156)){
var statearr_61221_62070 = state_61204__$1;
(statearr_61221_62070[(1)] = (5));

} else {
var statearr_61222_62071 = state_61204__$1;
(statearr_61222_62071[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61205 === (12))){
var state_61204__$1 = state_61204;
var statearr_61223_62072 = state_61204__$1;
(statearr_61223_62072[(2)] = null);

(statearr_61223_62072[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61205 === (2))){
var inst_61144 = (state_61204[(2)]);
var inst_61149 = cljs.core.seq(inst_61144);
var inst_61150 = inst_61149;
var inst_61151 = null;
var inst_61152 = (0);
var inst_61153 = (0);
var state_61204__$1 = (function (){var statearr_61226 = state_61204;
(statearr_61226[(9)] = inst_61150);

(statearr_61226[(12)] = inst_61151);

(statearr_61226[(11)] = inst_61152);

(statearr_61226[(10)] = inst_61153);

return statearr_61226;
})();
var statearr_61227_62073 = state_61204__$1;
(statearr_61227_62073[(2)] = null);

(statearr_61227_62073[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61205 === (19))){
var inst_61168 = (state_61204[(7)]);
var inst_61191 = (state_61204[(2)]);
var inst_61192 = cljs.core.next(inst_61168);
var inst_61150 = inst_61192;
var inst_61151 = null;
var inst_61152 = (0);
var inst_61153 = (0);
var state_61204__$1 = (function (){var statearr_61228 = state_61204;
(statearr_61228[(13)] = inst_61191);

(statearr_61228[(9)] = inst_61150);

(statearr_61228[(12)] = inst_61151);

(statearr_61228[(11)] = inst_61152);

(statearr_61228[(10)] = inst_61153);

return statearr_61228;
})();
var statearr_61230_62074 = state_61204__$1;
(statearr_61230_62074[(2)] = null);

(statearr_61230_62074[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61205 === (11))){
var inst_61168 = (state_61204[(7)]);
var inst_61171 = cljs.core.chunked_seq_QMARK_(inst_61168);
var state_61204__$1 = state_61204;
if(inst_61171){
var statearr_61231_62077 = state_61204__$1;
(statearr_61231_62077[(1)] = (14));

} else {
var statearr_61232_62078 = state_61204__$1;
(statearr_61232_62078[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61205 === (9))){
var state_61204__$1 = state_61204;
var statearr_61236_62079 = state_61204__$1;
(statearr_61236_62079[(2)] = null);

(statearr_61236_62079[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61205 === (5))){
var inst_61151 = (state_61204[(12)]);
var inst_61153 = (state_61204[(10)]);
var inst_61158 = (state_61204[(14)]);
var inst_61158__$1 = cljs.core._nth(inst_61151,inst_61153);
var state_61204__$1 = (function (){var statearr_61237 = state_61204;
(statearr_61237[(14)] = inst_61158__$1);

return statearr_61237;
})();
if(cljs.core.truth_(inst_61158__$1)){
var statearr_61238_62080 = state_61204__$1;
(statearr_61238_62080[(1)] = (8));

} else {
var statearr_61239_62082 = state_61204__$1;
(statearr_61239_62082[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61205 === (14))){
var inst_61168 = (state_61204[(7)]);
var inst_61173 = cljs.core.chunk_first(inst_61168);
var inst_61176 = cljs.core.chunk_rest(inst_61168);
var inst_61180 = cljs.core.count(inst_61173);
var inst_61150 = inst_61176;
var inst_61151 = inst_61173;
var inst_61152 = inst_61180;
var inst_61153 = (0);
var state_61204__$1 = (function (){var statearr_61246 = state_61204;
(statearr_61246[(9)] = inst_61150);

(statearr_61246[(12)] = inst_61151);

(statearr_61246[(11)] = inst_61152);

(statearr_61246[(10)] = inst_61153);

return statearr_61246;
})();
var statearr_61248_62085 = state_61204__$1;
(statearr_61248_62085[(2)] = null);

(statearr_61248_62085[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61205 === (16))){
var inst_61195 = (state_61204[(2)]);
var state_61204__$1 = state_61204;
var statearr_61252_62086 = state_61204__$1;
(statearr_61252_62086[(2)] = inst_61195);

(statearr_61252_62086[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61205 === (10))){
var inst_61153 = (state_61204[(10)]);
var inst_61150 = (state_61204[(9)]);
var inst_61151 = (state_61204[(12)]);
var inst_61152 = (state_61204[(11)]);
var inst_61164 = (state_61204[(2)]);
var inst_61165 = (inst_61153 + (1));
var tmp61240 = inst_61151;
var tmp61241 = inst_61150;
var tmp61242 = inst_61152;
var inst_61150__$1 = tmp61241;
var inst_61151__$1 = tmp61240;
var inst_61152__$1 = tmp61242;
var inst_61153__$1 = inst_61165;
var state_61204__$1 = (function (){var statearr_61254 = state_61204;
(statearr_61254[(15)] = inst_61164);

(statearr_61254[(9)] = inst_61150__$1);

(statearr_61254[(12)] = inst_61151__$1);

(statearr_61254[(11)] = inst_61152__$1);

(statearr_61254[(10)] = inst_61153__$1);

return statearr_61254;
})();
var statearr_61257_62094 = state_61204__$1;
(statearr_61257_62094[(2)] = null);

(statearr_61257_62094[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61205 === (18))){
var state_61204__$1 = state_61204;
var statearr_61258_62095 = state_61204__$1;
(statearr_61258_62095[(2)] = null);

(statearr_61258_62095[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61205 === (8))){
var inst_61158 = (state_61204[(14)]);
var inst_61161 = bb_web_ds_tools.runtime.webr.portal_submit(inst_61158);
var state_61204__$1 = state_61204;
var statearr_61259_62096 = state_61204__$1;
(statearr_61259_62096[(2)] = inst_61161);

(statearr_61259_62096[(1)] = (10));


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
var bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51260__auto__ = null;
var bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51260__auto____0 = (function (){
var statearr_61263 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_61263[(0)] = bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51260__auto__);

(statearr_61263[(1)] = (1));

return statearr_61263;
});
var bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51260__auto____1 = (function (state_61204){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_61204);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e61264){var ex__51263__auto__ = e61264;
var statearr_61265_62100 = state_61204;
(statearr_61265_62100[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_61204[(4)]))){
var statearr_61266_62101 = state_61204;
(statearr_61266_62101[(1)] = cljs.core.first((state_61204[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__62102 = state_61204;
state_61204 = G__62102;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51260__auto__ = function(state_61204){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51260__auto____1.call(this,state_61204);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51260__auto____0;
bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51260__auto____1;
return bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_61271 = f__51333__auto__();
(statearr_61271[(6)] = c__51332__auto__);

return statearr_61271;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
});
bb_web_ds_tools.runtime.webr.handle_images = (function bb_web_ds_tools$runtime$webr$handle_images(images,opts){
var webr_settings = cljs.core.get.cljs$core$IFn$_invoke$arity$3(opts,new cljs.core.Keyword(null,"webr","webr",-966893065),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"container-width","container-width",-1461172864),(720),new cljs.core.Keyword(null,"container-height","container-height",-577782714),(800),new cljs.core.Keyword(null,"canvas-scale","canvas-scale",489552110),0.72], null));
var w = new cljs.core.Keyword(null,"container-width","container-width",-1461172864).cljs$core$IFn$_invoke$arity$1(webr_settings);
var h = new cljs.core.Keyword(null,"container-height","container-height",-577782714).cljs$core$IFn$_invoke$arity$1(webr_settings);
var s = new cljs.core.Keyword(null,"canvas-scale","canvas-scale",489552110).cljs$core$IFn$_invoke$arity$1(webr_settings);
var seq__61275 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(images));
var chunk__61276 = null;
var count__61277 = (0);
var i__61278 = (0);
while(true){
if((i__61278 < count__61277)){
var img = chunk__61276.cljs$core$IIndexed$_nth$arity$2(null,i__61278);
var img_w_62105 = bb_web_ds_tools.runtime.webr.get_width(img);
var img_h_62106 = bb_web_ds_tools.runtime.webr.get_height(img);
var scaled_w_62107 = ((img_w_62105 * s) | 0);
var scaled_h_62108 = ((img_h_62106 * s) | 0);
var data_url_62109 = bb_web_ds_tools.runtime.webr.image_bitmap__GT_data_url(img);
var canvas_hiccup_62110 = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"max-width","max-width",-1939924051),w,new cljs.core.Keyword(null,"max-height","max-height",-612563804),h], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"canvas","canvas",-1798817489),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"width","width",-384071477),scaled_w_62107,new cljs.core.Keyword(null,"height","height",1025178622),scaled_h_62108,new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"display","display",242065432),"block",new cljs.core.Keyword(null,"max-width","max-width",-1939924051),"100%",new cljs.core.Keyword(null,"background-image","background-image",-1142314704),(""+"url("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(data_url_62109)+")"),new cljs.core.Keyword(null,"background-size","background-size",-1248630243),"contain",new cljs.core.Keyword(null,"background-repeat","background-repeat",-387201191),"no-repeat"], null)], null)], null)], null);
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),canvas_hiccup_62110,new cljs.core.Keyword("portal.viewer","hiccup","portal.viewer/hiccup",1221547442)], null));


var G__62113 = seq__61275;
var G__62114 = chunk__61276;
var G__62115 = count__61277;
var G__62116 = (i__61278 + (1));
seq__61275 = G__62113;
chunk__61276 = G__62114;
count__61277 = G__62115;
i__61278 = G__62116;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__61275);
if(temp__5825__auto__){
var seq__61275__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__61275__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__61275__$1);
var G__62117 = cljs.core.chunk_rest(seq__61275__$1);
var G__62118 = c__5694__auto__;
var G__62119 = cljs.core.count(c__5694__auto__);
var G__62120 = (0);
seq__61275 = G__62117;
chunk__61276 = G__62118;
count__61277 = G__62119;
i__61278 = G__62120;
continue;
} else {
var img = cljs.core.first(seq__61275__$1);
var img_w_62121 = bb_web_ds_tools.runtime.webr.get_width(img);
var img_h_62122 = bb_web_ds_tools.runtime.webr.get_height(img);
var scaled_w_62123 = ((img_w_62121 * s) | 0);
var scaled_h_62124 = ((img_h_62122 * s) | 0);
var data_url_62125 = bb_web_ds_tools.runtime.webr.image_bitmap__GT_data_url(img);
var canvas_hiccup_62126 = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"max-width","max-width",-1939924051),w,new cljs.core.Keyword(null,"max-height","max-height",-612563804),h], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"canvas","canvas",-1798817489),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"width","width",-384071477),scaled_w_62123,new cljs.core.Keyword(null,"height","height",1025178622),scaled_h_62124,new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"display","display",242065432),"block",new cljs.core.Keyword(null,"max-width","max-width",-1939924051),"100%",new cljs.core.Keyword(null,"background-image","background-image",-1142314704),(""+"url("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(data_url_62125)+")"),new cljs.core.Keyword(null,"background-size","background-size",-1248630243),"contain",new cljs.core.Keyword(null,"background-repeat","background-repeat",-387201191),"no-repeat"], null)], null)], null)], null);
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),canvas_hiccup_62126,new cljs.core.Keyword("portal.viewer","hiccup","portal.viewer/hiccup",1221547442)], null));


var G__62129 = cljs.core.next(seq__61275__$1);
var G__62130 = null;
var G__62131 = (0);
var G__62132 = (0);
seq__61275 = G__62129;
chunk__61276 = G__62130;
count__61277 = G__62131;
i__61278 = G__62132;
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
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_61359){
var state_val_61360 = (state_61359[(1)]);
if((state_val_61360 === (7))){
var inst_61318 = (state_61359[(7)]);
var inst_61321 = cljs.core.ex_data(inst_61318);
var inst_61322 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_61321);
var inst_61323 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_61322,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_61359__$1 = state_61359;
var statearr_61367_62135 = state_61359__$1;
(statearr_61367_62135[(2)] = inst_61323);

(statearr_61367_62135[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61360 === (1))){
var state_61359__$1 = state_61359;
var statearr_61368_62136 = state_61359__$1;
(statearr_61368_62136[(2)] = null);

(statearr_61368_62136[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61360 === (4))){
var inst_61300 = (state_61359[(2)]);
var state_61359__$1 = (function (){var statearr_61371 = state_61359;
(statearr_61371[(8)] = inst_61300);

return statearr_61371;
})();
var statearr_61372_62137 = state_61359__$1;
(statearr_61372_62137[(2)] = false);

(statearr_61372_62137[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61360 === (15))){
var inst_61337 = (state_61359[(9)]);
var state_61359__$1 = state_61359;
var statearr_61373_62138 = state_61359__$1;
(statearr_61373_62138[(2)] = inst_61337);

(statearr_61373_62138[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61360 === (13))){
var inst_61336 = (state_61359[(10)]);
var inst_61337 = (state_61359[(9)]);
var inst_61336__$1 = (state_61359[(2)]);
var inst_61337__$1 = (inst_61336__$1 instanceof cljs.core.ExceptionInfo);
var state_61359__$1 = (function (){var statearr_61374 = state_61359;
(statearr_61374[(10)] = inst_61336__$1);

(statearr_61374[(9)] = inst_61337__$1);

return statearr_61374;
})();
if(cljs.core.truth_(inst_61337__$1)){
var statearr_61375_62139 = state_61359__$1;
(statearr_61375_62139[(1)] = (14));

} else {
var statearr_61377_62140 = state_61359__$1;
(statearr_61377_62140[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61360 === (6))){
var inst_61318 = (state_61359[(7)]);
var inst_61319 = (state_61359[(11)]);
var inst_61318__$1 = (state_61359[(2)]);
var inst_61319__$1 = (inst_61318__$1 instanceof cljs.core.ExceptionInfo);
var state_61359__$1 = (function (){var statearr_61379 = state_61359;
(statearr_61379[(7)] = inst_61318__$1);

(statearr_61379[(11)] = inst_61319__$1);

return statearr_61379;
})();
if(cljs.core.truth_(inst_61319__$1)){
var statearr_61380_62141 = state_61359__$1;
(statearr_61380_62141[(1)] = (7));

} else {
var statearr_61381_62142 = state_61359__$1;
(statearr_61381_62142[(1)] = (8));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61360 === (17))){
var inst_61336 = (state_61359[(10)]);
var inst_61346 = (function (){throw inst_61336})();
var state_61359__$1 = state_61359;
var statearr_61382_62143 = state_61359__$1;
(statearr_61382_62143[(2)] = inst_61346);

(statearr_61382_62143[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61360 === (3))){
var inst_61357 = (state_61359[(2)]);
var state_61359__$1 = state_61359;
return cljs.core.async.impl.ioc_helpers.return_chan(state_61359__$1,inst_61357);
} else {
if((state_val_61360 === (12))){
var inst_61331 = (state_61359[(2)]);
var inst_61332 = inst_61331.result;
var inst_61333 = bb_web_ds_tools.runtime.webr.to_js(inst_61332);
var inst_61334 = cljs.core.async.interop.p__GT_c(inst_61333);
var state_61359__$1 = state_61359;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61359__$1,(13),inst_61334);
} else {
if((state_val_61360 === (2))){
var _ = (function (){var statearr_61387 = state_61359;
(statearr_61387[(4)] = cljs.core.cons((5),(state_61359[(4)])));

return statearr_61387;
})();
var inst_61308 = [new cljs.core.Keyword(null,"env","env",-1815813235)];
var inst_61309 = [new cljs.core.Keyword(null,"x","x",2099068185)];
var inst_61310 = [obj];
var inst_61311 = cljs.core.PersistentHashMap.fromArrays(inst_61309,inst_61310);
var inst_61312 = [inst_61311];
var inst_61313 = cljs.core.PersistentHashMap.fromArrays(inst_61308,inst_61312);
var inst_61314 = cljs.core.clj__GT_js(inst_61313);
var inst_61315 = bb_web_ds_tools.runtime.webr.capture_r(shelter,"is.data.frame(x)",inst_61314);
var inst_61316 = cljs.core.async.interop.p__GT_c(inst_61315);
var state_61359__$1 = state_61359;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61359__$1,(6),inst_61316);
} else {
if((state_val_61360 === (19))){
var inst_61349 = (state_61359[(2)]);
var inst_61350 = inst_61349 === true;
var _ = (function (){var statearr_61388 = state_61359;
(statearr_61388[(4)] = cljs.core.rest((state_61359[(4)])));

return statearr_61388;
})();
var state_61359__$1 = state_61359;
var statearr_61389_62144 = state_61359__$1;
(statearr_61389_62144[(2)] = inst_61350);

(statearr_61389_62144[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61360 === (11))){
var inst_61318 = (state_61359[(7)]);
var state_61359__$1 = state_61359;
var statearr_61391_62145 = state_61359__$1;
(statearr_61391_62145[(2)] = inst_61318);

(statearr_61391_62145[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61360 === (9))){
var inst_61326 = (state_61359[(2)]);
var state_61359__$1 = state_61359;
if(cljs.core.truth_(inst_61326)){
var statearr_61392_62146 = state_61359__$1;
(statearr_61392_62146[(1)] = (10));

} else {
var statearr_61393_62147 = state_61359__$1;
(statearr_61393_62147[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61360 === (5))){
var _ = (function (){var statearr_61396 = state_61359;
(statearr_61396[(4)] = cljs.core.rest((state_61359[(4)])));

return statearr_61396;
})();
var state_61359__$1 = state_61359;
var ex61390 = (state_61359__$1[(2)]);
var statearr_61397_62157 = state_61359__$1;
(statearr_61397_62157[(5)] = ex61390);


var statearr_61398_62158 = state_61359__$1;
(statearr_61398_62158[(1)] = (4));

(statearr_61398_62158[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61360 === (14))){
var inst_61336 = (state_61359[(10)]);
var inst_61339 = cljs.core.ex_data(inst_61336);
var inst_61340 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_61339);
var inst_61341 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_61340,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_61359__$1 = state_61359;
var statearr_61399_62160 = state_61359__$1;
(statearr_61399_62160[(2)] = inst_61341);

(statearr_61399_62160[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61360 === (16))){
var inst_61344 = (state_61359[(2)]);
var state_61359__$1 = state_61359;
if(cljs.core.truth_(inst_61344)){
var statearr_61400_62161 = state_61359__$1;
(statearr_61400_62161[(1)] = (17));

} else {
var statearr_61401_62162 = state_61359__$1;
(statearr_61401_62162[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61360 === (10))){
var inst_61318 = (state_61359[(7)]);
var inst_61328 = (function (){throw inst_61318})();
var state_61359__$1 = state_61359;
var statearr_61405_62163 = state_61359__$1;
(statearr_61405_62163[(2)] = inst_61328);

(statearr_61405_62163[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61360 === (18))){
var inst_61336 = (state_61359[(10)]);
var state_61359__$1 = state_61359;
var statearr_61408_62164 = state_61359__$1;
(statearr_61408_62164[(2)] = inst_61336);

(statearr_61408_62164[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61360 === (8))){
var inst_61319 = (state_61359[(11)]);
var state_61359__$1 = state_61359;
var statearr_61409_62165 = state_61359__$1;
(statearr_61409_62165[(2)] = inst_61319);

(statearr_61409_62165[(1)] = (9));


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
var bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51260__auto__ = null;
var bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51260__auto____0 = (function (){
var statearr_61411 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_61411[(0)] = bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51260__auto__);

(statearr_61411[(1)] = (1));

return statearr_61411;
});
var bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51260__auto____1 = (function (state_61359){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_61359);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e61413){var ex__51263__auto__ = e61413;
var statearr_61414_62169 = state_61359;
(statearr_61414_62169[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_61359[(4)]))){
var statearr_61415_62170 = state_61359;
(statearr_61415_62170[(1)] = cljs.core.first((state_61359[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__62171 = state_61359;
state_61359 = G__62171;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51260__auto__ = function(state_61359){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51260__auto____1.call(this,state_61359);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51260__auto____0;
bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51260__auto____1;
return bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_61420 = f__51333__auto__();
(statearr_61420[(6)] = c__51332__auto__);

return statearr_61420;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
});
bb_web_ds_tools.runtime.webr.handle_result = (function bb_web_ds_tools$runtime$webr$handle_result(shelter,result){
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_61509){
var state_val_61510 = (state_61509[(1)]);
if((state_val_61510 === (7))){
var inst_61440 = result.toD3();
var inst_61441 = cljs.core.async.interop.p__GT_c(inst_61440);
var state_61509__$1 = state_61509;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61509__$1,(10),inst_61441);
} else {
if((state_val_61510 === (20))){
var inst_61467 = (state_61509[(7)]);
var inst_61468 = (state_61509[(8)]);
var inst_61467__$1 = (state_61509[(2)]);
var inst_61468__$1 = (inst_61467__$1 instanceof cljs.core.ExceptionInfo);
var state_61509__$1 = (function (){var statearr_61517 = state_61509;
(statearr_61517[(7)] = inst_61467__$1);

(statearr_61517[(8)] = inst_61468__$1);

return statearr_61517;
})();
if(cljs.core.truth_(inst_61468__$1)){
var statearr_61518_62176 = state_61509__$1;
(statearr_61518_62176[(1)] = (21));

} else {
var statearr_61519_62177 = state_61509__$1;
(statearr_61519_62177[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (27))){
var inst_61486 = (state_61509[(9)]);
var _ = (function (){var statearr_61520 = state_61509;
(statearr_61520[(4)] = cljs.core.cons((30),(state_61509[(4)])));

return statearr_61520;
})();
var inst_61497 = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(inst_61486,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
var ___$1 = (function (){var statearr_61521 = state_61509;
(statearr_61521[(4)] = cljs.core.rest((state_61509[(4)])));

return statearr_61521;
})();
var state_61509__$1 = state_61509;
var statearr_61522_62178 = state_61509__$1;
(statearr_61522_62178[(2)] = inst_61497);

(statearr_61522_62178[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (1))){
var state_61509__$1 = state_61509;
var statearr_61526_62186 = state_61509__$1;
(statearr_61526_62186[(2)] = null);

(statearr_61526_62186[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (24))){
var inst_61467 = (state_61509[(7)]);
var inst_61477 = (function (){throw inst_61467})();
var state_61509__$1 = state_61509;
var statearr_61527_62187 = state_61509__$1;
(statearr_61527_62187[(2)] = inst_61477);

(statearr_61527_62187[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (4))){
var inst_61423 = (state_61509[(2)]);
var inst_61426 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_61427 = (""+"Error processing result: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(inst_61423));
var inst_61428 = [new cljs.core.Keyword(null,"error","error",-978969032),inst_61427];
var inst_61429 = cljs.core.PersistentHashMap.fromArrays(inst_61426,inst_61428);
var inst_61430 = bb_web_ds_tools.runtime.webr.portal_submit(inst_61429);
var state_61509__$1 = state_61509;
var statearr_61528_62188 = state_61509__$1;
(statearr_61528_62188[(2)] = inst_61430);

(statearr_61528_62188[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (15))){
var inst_61443 = (state_61509[(10)]);
var state_61509__$1 = state_61509;
var statearr_61529_62189 = state_61509__$1;
(statearr_61529_62189[(2)] = inst_61443);

(statearr_61529_62189[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (21))){
var inst_61467 = (state_61509[(7)]);
var inst_61470 = cljs.core.ex_data(inst_61467);
var inst_61471 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_61470);
var inst_61472 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_61471,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_61509__$1 = state_61509;
var statearr_61530_62194 = state_61509__$1;
(statearr_61530_62194[(2)] = inst_61472);

(statearr_61530_62194[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (13))){
var inst_61451 = (state_61509[(2)]);
var state_61509__$1 = state_61509;
if(cljs.core.truth_(inst_61451)){
var statearr_61531_62199 = state_61509__$1;
(statearr_61531_62199[(1)] = (14));

} else {
var statearr_61532_62200 = state_61509__$1;
(statearr_61532_62200[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (22))){
var inst_61468 = (state_61509[(8)]);
var state_61509__$1 = state_61509;
var statearr_61533_62201 = state_61509__$1;
(statearr_61533_62201[(2)] = inst_61468);

(statearr_61533_62201[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (29))){
var inst_61490 = (state_61509[(2)]);
var inst_61491 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(result));
var state_61509__$1 = (function (){var statearr_61534 = state_61509;
(statearr_61534[(11)] = inst_61490);

return statearr_61534;
})();
var statearr_61535_62204 = state_61509__$1;
(statearr_61535_62204[(2)] = inst_61491);

(statearr_61535_62204[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (6))){
var inst_61438 = (state_61509[(2)]);
var state_61509__$1 = state_61509;
if(cljs.core.truth_(inst_61438)){
var statearr_61536_62205 = state_61509__$1;
(statearr_61536_62205[(1)] = (7));

} else {
var statearr_61537_62208 = state_61509__$1;
(statearr_61537_62208[(1)] = (8));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (28))){
var inst_61500 = (state_61509[(2)]);
var inst_61501 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"value","value",305978217)];
var inst_61502 = [new cljs.core.Keyword(null,"result","result",1415092211),inst_61500];
var inst_61503 = cljs.core.PersistentHashMap.fromArrays(inst_61501,inst_61502);
var inst_61504 = bb_web_ds_tools.runtime.webr.portal_submit(inst_61503);
var _ = (function (){var statearr_61538 = state_61509;
(statearr_61538[(4)] = cljs.core.rest((state_61509[(4)])));

return statearr_61538;
})();
var state_61509__$1 = state_61509;
var statearr_61539_62213 = state_61509__$1;
(statearr_61539_62213[(2)] = inst_61504);

(statearr_61539_62213[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (25))){
var inst_61467 = (state_61509[(7)]);
var state_61509__$1 = state_61509;
var statearr_61540_62215 = state_61509__$1;
(statearr_61540_62215[(2)] = inst_61467);

(statearr_61540_62215[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (17))){
var inst_61459 = (state_61509[(12)]);
var inst_61465 = cljs.core.async.interop.p__GT_c(inst_61459);
var state_61509__$1 = state_61509;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61509__$1,(20),inst_61465);
} else {
if((state_val_61510 === (3))){
var inst_61507 = (state_61509[(2)]);
var state_61509__$1 = state_61509;
return cljs.core.async.impl.ioc_helpers.return_chan(state_61509__$1,inst_61507);
} else {
if((state_val_61510 === (12))){
var inst_61444 = (state_61509[(13)]);
var state_61509__$1 = state_61509;
var statearr_61541_62220 = state_61509__$1;
(statearr_61541_62220[(2)] = inst_61444);

(statearr_61541_62220[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (2))){
var _ = (function (){var statearr_61542 = state_61509;
(statearr_61542[(4)] = cljs.core.cons((5),(state_61509[(4)])));

return statearr_61542;
})();
var inst_61436 = bb_web_ds_tools.runtime.webr.is_dataframe_QMARK_(shelter,result);
var state_61509__$1 = state_61509;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61509__$1,(6),inst_61436);
} else {
if((state_val_61510 === (23))){
var inst_61475 = (state_61509[(2)]);
var state_61509__$1 = state_61509;
if(cljs.core.truth_(inst_61475)){
var statearr_61544_62227 = state_61509__$1;
(statearr_61544_62227[(1)] = (24));

} else {
var statearr_61545_62228 = state_61509__$1;
(statearr_61545_62228[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (19))){
var inst_61483 = (state_61509[(2)]);
var state_61509__$1 = state_61509;
var statearr_61546_62229 = state_61509__$1;
(statearr_61546_62229[(2)] = inst_61483);

(statearr_61546_62229[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (11))){
var inst_61443 = (state_61509[(10)]);
var inst_61446 = cljs.core.ex_data(inst_61443);
var inst_61447 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_61446);
var inst_61448 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_61447,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_61509__$1 = state_61509;
var statearr_61548_62242 = state_61509__$1;
(statearr_61548_62242[(2)] = inst_61448);

(statearr_61548_62242[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (9))){
var inst_61486 = (state_61509[(2)]);
var state_61509__$1 = (function (){var statearr_61549 = state_61509;
(statearr_61549[(9)] = inst_61486);

return statearr_61549;
})();
var statearr_61550_62245 = state_61509__$1;
(statearr_61550_62245[(2)] = null);

(statearr_61550_62245[(1)] = (27));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (5))){
var _ = (function (){var statearr_61551 = state_61509;
(statearr_61551[(4)] = cljs.core.rest((state_61509[(4)])));

return statearr_61551;
})();
var state_61509__$1 = state_61509;
var ex61547 = (state_61509__$1[(2)]);
var statearr_61552_62246 = state_61509__$1;
(statearr_61552_62246[(5)] = ex61547);


var statearr_61553_62247 = state_61509__$1;
(statearr_61553_62247[(1)] = (4));

(statearr_61553_62247[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (14))){
var inst_61443 = (state_61509[(10)]);
var inst_61453 = (function (){throw inst_61443})();
var state_61509__$1 = state_61509;
var statearr_61554_62248 = state_61509__$1;
(statearr_61554_62248[(2)] = inst_61453);

(statearr_61554_62248[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (26))){
var inst_61480 = (state_61509[(2)]);
var state_61509__$1 = state_61509;
var statearr_61556_62249 = state_61509__$1;
(statearr_61556_62249[(2)] = inst_61480);

(statearr_61556_62249[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (16))){
var inst_61456 = (state_61509[(2)]);
var state_61509__$1 = state_61509;
var statearr_61557_62250 = state_61509__$1;
(statearr_61557_62250[(2)] = inst_61456);

(statearr_61557_62250[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (30))){
var _ = (function (){var statearr_61558 = state_61509;
(statearr_61558[(4)] = cljs.core.rest((state_61509[(4)])));

return statearr_61558;
})();
var state_61509__$1 = state_61509;
var ex61555 = (state_61509__$1[(2)]);
var statearr_61559_62251 = state_61509__$1;
(statearr_61559_62251[(5)] = ex61555);


if((ex61555 instanceof Error)){
var statearr_61560_62252 = state_61509__$1;
(statearr_61560_62252[(1)] = (29));

(statearr_61560_62252[(5)] = null);

} else {
throw ex61555;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (10))){
var inst_61443 = (state_61509[(10)]);
var inst_61444 = (state_61509[(13)]);
var inst_61443__$1 = (state_61509[(2)]);
var inst_61444__$1 = (inst_61443__$1 instanceof cljs.core.ExceptionInfo);
var state_61509__$1 = (function (){var statearr_61561 = state_61509;
(statearr_61561[(10)] = inst_61443__$1);

(statearr_61561[(13)] = inst_61444__$1);

return statearr_61561;
})();
if(cljs.core.truth_(inst_61444__$1)){
var statearr_61563_62260 = state_61509__$1;
(statearr_61563_62260[(1)] = (11));

} else {
var statearr_61564_62261 = state_61509__$1;
(statearr_61564_62261[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (18))){
var inst_61459 = (state_61509[(12)]);
var state_61509__$1 = state_61509;
var statearr_61565_62262 = state_61509__$1;
(statearr_61565_62262[(2)] = inst_61459);

(statearr_61565_62262[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61510 === (8))){
var inst_61459 = (state_61509[(12)]);
var inst_61459__$1 = bb_web_ds_tools.runtime.webr.to_js(result);
var inst_61463 = (inst_61459__$1 instanceof Promise);
var state_61509__$1 = (function (){var statearr_61566 = state_61509;
(statearr_61566[(12)] = inst_61459__$1);

return statearr_61566;
})();
if(cljs.core.truth_(inst_61463)){
var statearr_61567_62263 = state_61509__$1;
(statearr_61567_62263[(1)] = (17));

} else {
var statearr_61568_62264 = state_61509__$1;
(statearr_61568_62264[(1)] = (18));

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
var bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51260__auto__ = null;
var bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51260__auto____0 = (function (){
var statearr_61570 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_61570[(0)] = bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51260__auto__);

(statearr_61570[(1)] = (1));

return statearr_61570;
});
var bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51260__auto____1 = (function (state_61509){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_61509);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e61571){var ex__51263__auto__ = e61571;
var statearr_61572_62266 = state_61509;
(statearr_61572_62266[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_61509[(4)]))){
var statearr_61573_62267 = state_61509;
(statearr_61573_62267[(1)] = cljs.core.first((state_61509[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__62268 = state_61509;
state_61509 = G__62268;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51260__auto__ = function(state_61509){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51260__auto____1.call(this,state_61509);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51260__auto____0;
bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51260__auto____1;
return bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_61574 = f__51333__auto__();
(statearr_61574[(6)] = c__51332__auto__);

return statearr_61574;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
});
bb_web_ds_tools.runtime.webr.handle_error = (function bb_web_ds_tools$runtime$webr$handle_error(webr,shelter,e){
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_61599){
var state_val_61600 = (state_61599[(1)]);
if((state_val_61600 === (7))){
var inst_61588 = (state_61599[(7)]);
var inst_61588__$1 = (state_61599[(2)]);
var inst_61589 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var state_61599__$1 = (function (){var statearr_61601 = state_61599;
(statearr_61601[(7)] = inst_61588__$1);

(statearr_61601[(8)] = inst_61589);

return statearr_61601;
})();
if(cljs.core.truth_(inst_61588__$1)){
var statearr_61602_62278 = state_61599__$1;
(statearr_61602_62278[(1)] = (9));

} else {
var statearr_61603_62279 = state_61599__$1;
(statearr_61603_62279[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61600 === (1))){
var inst_61575 = (state_61599[(9)]);
var inst_61575__$1 = cljs.core.object_QMARK_(e);
var state_61599__$1 = (function (){var statearr_61604 = state_61599;
(statearr_61604[(9)] = inst_61575__$1);

return statearr_61604;
})();
if(inst_61575__$1){
var statearr_61605_62280 = state_61599__$1;
(statearr_61605_62280[(1)] = (2));

} else {
var statearr_61606_62281 = state_61599__$1;
(statearr_61606_62281[(1)] = (3));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61600 === (4))){
var inst_61581 = (state_61599[(2)]);
var state_61599__$1 = state_61599;
if(cljs.core.truth_(inst_61581)){
var statearr_61607_62285 = state_61599__$1;
(statearr_61607_62285[(1)] = (5));

} else {
var statearr_61608_62286 = state_61599__$1;
(statearr_61608_62286[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61600 === (6))){
var state_61599__$1 = state_61599;
var statearr_61610_62290 = state_61599__$1;
(statearr_61610_62290[(2)] = null);

(statearr_61610_62290[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61600 === (3))){
var inst_61575 = (state_61599[(9)]);
var state_61599__$1 = state_61599;
var statearr_61611_62291 = state_61599__$1;
(statearr_61611_62291[(2)] = inst_61575);

(statearr_61611_62291[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61600 === (2))){
var inst_61577 = e.message;
var inst_61578 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_61577,"Promise error");
var state_61599__$1 = state_61599;
var statearr_61614_62292 = state_61599__$1;
(statearr_61614_62292[(2)] = inst_61578);

(statearr_61614_62292[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61600 === (11))){
var inst_61589 = (state_61599[(8)]);
var inst_61594 = (state_61599[(2)]);
var inst_61595 = [new cljs.core.Keyword(null,"error","error",-978969032),inst_61594];
var inst_61596 = cljs.core.PersistentHashMap.fromArrays(inst_61589,inst_61595);
var inst_61597 = bb_web_ds_tools.runtime.webr.portal_submit(inst_61596);
var state_61599__$1 = state_61599;
return cljs.core.async.impl.ioc_helpers.return_chan(state_61599__$1,inst_61597);
} else {
if((state_val_61600 === (9))){
var inst_61588 = (state_61599[(7)]);
var state_61599__$1 = state_61599;
var statearr_61616_62293 = state_61599__$1;
(statearr_61616_62293[(2)] = inst_61588);

(statearr_61616_62293[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61600 === (5))){
var inst_61583 = bb_web_ds_tools.runtime.webr.attempt_print_error(webr,shelter,e);
var state_61599__$1 = state_61599;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61599__$1,(8),inst_61583);
} else {
if((state_val_61600 === (10))){
var inst_61592 = bb_web_ds_tools.runtime.webr.get_error_details(e);
var state_61599__$1 = state_61599;
var statearr_61620_62294 = state_61599__$1;
(statearr_61620_62294[(2)] = inst_61592);

(statearr_61620_62294[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61600 === (8))){
var inst_61585 = (state_61599[(2)]);
var state_61599__$1 = state_61599;
var statearr_61621_62295 = state_61599__$1;
(statearr_61621_62295[(2)] = inst_61585);

(statearr_61621_62295[(1)] = (7));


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
var bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51260__auto__ = null;
var bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51260__auto____0 = (function (){
var statearr_61622 = [null,null,null,null,null,null,null,null,null,null];
(statearr_61622[(0)] = bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51260__auto__);

(statearr_61622[(1)] = (1));

return statearr_61622;
});
var bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51260__auto____1 = (function (state_61599){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_61599);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e61623){var ex__51263__auto__ = e61623;
var statearr_61624_62296 = state_61599;
(statearr_61624_62296[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_61599[(4)]))){
var statearr_61626_62299 = state_61599;
(statearr_61626_62299[(1)] = cljs.core.first((state_61599[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__62300 = state_61599;
state_61599 = G__62300;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51260__auto__ = function(state_61599){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51260__auto____1.call(this,state_61599);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51260__auto____0;
bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51260__auto____1;
return bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_61628 = f__51333__auto__();
(statearr_61628[(6)] = c__51332__auto__);

return statearr_61628;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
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
var len__5897__auto___62301 = arguments.length;
var i__5898__auto___62302 = (0);
while(true){
if((i__5898__auto___62302 < len__5897__auto___62301)){
args__5903__auto__.push((arguments[i__5898__auto___62302]));

var G__62303 = (i__5898__auto___62302 + (1));
i__5898__auto___62302 = G__62303;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.runtime.webr.eval_in_main.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.runtime.webr.eval_in_main.cljs$core$IFn$_invoke$arity$variadic = (function (code,p__61632){
var vec__61633 = p__61632;
var opts = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__61633,(0),null);
if(cljs.core.truth_(cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance))){
var c__51332__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_61714){
var state_val_61716 = (state_61714[(1)]);
if((state_val_61716 === (7))){
var inst_61705 = (state_61714[(2)]);
var state_61714__$1 = state_61714;
var statearr_61717_62305 = state_61714__$1;
(statearr_61717_62305[(2)] = inst_61705);

(statearr_61717_62305[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61716 === (20))){
var inst_61702 = (state_61714[(2)]);
var _ = (function (){var statearr_61718 = state_61714;
(statearr_61718[(4)] = cljs.core.rest((state_61714[(4)])));

return statearr_61718;
})();
var state_61714__$1 = state_61714;
var statearr_61720_62306 = state_61714__$1;
(statearr_61720_62306[(2)] = inst_61702);

(statearr_61720_62306[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61716 === (1))){
var inst_61636 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_61637 = [new cljs.core.Keyword(null,"code","code",1586293142),code];
var inst_61638 = cljs.core.PersistentHashMap.fromArrays(inst_61636,inst_61637);
var inst_61639 = bb_web_ds_tools.runtime.webr.portal_submit(inst_61638);
var inst_61640 = cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance);
var inst_61641 = bb_web_ds_tools.runtime.webr.create_shelter(inst_61640);
var state_61714__$1 = (function (){var statearr_61721 = state_61714;
(statearr_61721[(7)] = inst_61639);

return statearr_61721;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61714__$1,(2),inst_61641);
} else {
if((state_val_61716 === (4))){
var inst_61707 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_61708 = [new cljs.core.Keyword(null,"error","error",-978969032),"Failed to create shelter"];
var inst_61709 = cljs.core.PersistentHashMap.fromArrays(inst_61707,inst_61708);
var inst_61710 = bb_web_ds_tools.runtime.webr.portal_submit(inst_61709);
var state_61714__$1 = state_61714;
var statearr_61723_62312 = state_61714__$1;
(statearr_61723_62312[(2)] = inst_61710);

(statearr_61723_62312[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61716 === (15))){
var inst_61682 = (state_61714[(2)]);
var state_61714__$1 = state_61714;
if(cljs.core.truth_(inst_61682)){
var statearr_61725_62314 = state_61714__$1;
(statearr_61725_62314[(1)] = (16));

} else {
var statearr_61726_62315 = state_61714__$1;
(statearr_61726_62315[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61716 === (13))){
var inst_61674 = (state_61714[(8)]);
var inst_61677 = cljs.core.ex_data(inst_61674);
var inst_61678 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_61677);
var inst_61679 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_61678,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_61714__$1 = state_61714;
var statearr_61727_62316 = state_61714__$1;
(statearr_61727_62316[(2)] = inst_61679);

(statearr_61727_62316[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61716 === (6))){
var inst_61643 = (state_61714[(9)]);
var _ = (function (){var statearr_61728 = state_61714;
(statearr_61728[(4)] = cljs.core.cons((8),(state_61714[(4)])));

return statearr_61728;
})();
var ___$1 = (function (){var statearr_61729 = state_61714;
(statearr_61729[(4)] = cljs.core.cons((11),(state_61714[(4)])));

return statearr_61729;
})();
var inst_61667 = [new cljs.core.Keyword(null,"autoprint","autoprint",-1117415561)];
var inst_61668 = [true];
var inst_61669 = cljs.core.PersistentHashMap.fromArrays(inst_61667,inst_61668);
var inst_61670 = cljs.core.clj__GT_js(inst_61669);
var inst_61671 = bb_web_ds_tools.runtime.webr.capture_r(inst_61643,code,inst_61670);
var inst_61672 = cljs.core.async.interop.p__GT_c(inst_61671);
var state_61714__$1 = state_61714;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61714__$1,(12),inst_61672);
} else {
if((state_val_61716 === (17))){
var inst_61674 = (state_61714[(8)]);
var state_61714__$1 = state_61714;
var statearr_61731_62322 = state_61714__$1;
(statearr_61731_62322[(2)] = inst_61674);

(statearr_61731_62322[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61716 === (3))){
var state_61714__$1 = state_61714;
var statearr_61732_62323 = state_61714__$1;
(statearr_61732_62323[(2)] = null);

(statearr_61732_62323[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61716 === (12))){
var inst_61674 = (state_61714[(8)]);
var inst_61675 = (state_61714[(10)]);
var inst_61674__$1 = (state_61714[(2)]);
var inst_61675__$1 = (inst_61674__$1 instanceof cljs.core.ExceptionInfo);
var state_61714__$1 = (function (){var statearr_61734 = state_61714;
(statearr_61734[(8)] = inst_61674__$1);

(statearr_61734[(10)] = inst_61675__$1);

return statearr_61734;
})();
if(cljs.core.truth_(inst_61675__$1)){
var statearr_61736_62324 = state_61714__$1;
(statearr_61736_62324[(1)] = (13));

} else {
var statearr_61737_62325 = state_61714__$1;
(statearr_61737_62325[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61716 === (2))){
var inst_61643 = (state_61714[(9)]);
var inst_61643__$1 = (state_61714[(2)]);
var state_61714__$1 = (function (){var statearr_61739 = state_61714;
(statearr_61739[(9)] = inst_61643__$1);

return statearr_61739;
})();
if(cljs.core.truth_(inst_61643__$1)){
var statearr_61740_62326 = state_61714__$1;
(statearr_61740_62326[(1)] = (3));

} else {
var statearr_61741_62327 = state_61714__$1;
(statearr_61741_62327[(1)] = (4));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61716 === (19))){
var inst_61692 = (state_61714[(11)]);
var inst_61643 = (state_61714[(9)]);
var inst_61693 = (state_61714[(12)]);
var inst_61698 = (state_61714[(2)]);
var inst_61699 = bb_web_ds_tools.runtime.webr.handle_images(inst_61692,opts);
var inst_61700 = bb_web_ds_tools.runtime.webr.handle_result(inst_61643,inst_61693);
var state_61714__$1 = (function (){var statearr_61742 = state_61714;
(statearr_61742[(13)] = inst_61698);

(statearr_61742[(14)] = inst_61699);

return statearr_61742;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61714__$1,(20),inst_61700);
} else {
if((state_val_61716 === (11))){
var _ = (function (){var statearr_61744 = state_61714;
(statearr_61744[(4)] = cljs.core.rest((state_61714[(4)])));

return statearr_61744;
})();
var state_61714__$1 = state_61714;
var ex61738 = (state_61714__$1[(2)]);
var statearr_61745_62328 = state_61714__$1;
(statearr_61745_62328[(5)] = ex61738);


var statearr_61746_62329 = state_61714__$1;
(statearr_61746_62329[(1)] = (9));

(statearr_61746_62329[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61716 === (9))){
var inst_61643 = (state_61714[(9)]);
var inst_61650 = (state_61714[(2)]);
var inst_61651 = cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance);
var inst_61652 = bb_web_ds_tools.runtime.webr.handle_error(inst_61651,inst_61643,inst_61650);
var state_61714__$1 = state_61714;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61714__$1,(10),inst_61652);
} else {
if((state_val_61716 === (5))){
var inst_61712 = (state_61714[(2)]);
var state_61714__$1 = state_61714;
return cljs.core.async.impl.ioc_helpers.return_chan(state_61714__$1,inst_61712);
} else {
if((state_val_61716 === (14))){
var inst_61675 = (state_61714[(10)]);
var state_61714__$1 = state_61714;
var statearr_61748_62330 = state_61714__$1;
(statearr_61748_62330[(2)] = inst_61675);

(statearr_61748_62330[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61716 === (16))){
var inst_61674 = (state_61714[(8)]);
var inst_61684 = (function (){throw inst_61674})();
var state_61714__$1 = state_61714;
var statearr_61749_62331 = state_61714__$1;
(statearr_61749_62331[(2)] = inst_61684);

(statearr_61749_62331[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61716 === (10))){
var inst_61654 = (state_61714[(2)]);
var state_61714__$1 = state_61714;
var statearr_61751_62334 = state_61714__$1;
(statearr_61751_62334[(2)] = inst_61654);

(statearr_61751_62334[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_61716 === (18))){
var inst_61687 = (state_61714[(2)]);
var inst_61688 = bb_web_ds_tools.runtime.webr.get_result_props(inst_61687);
var inst_61691 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_61688,(0),null);
var inst_61692 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_61688,(1),null);
var inst_61693 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_61688,(2),null);
var inst_61696 = bb_web_ds_tools.runtime.webr.handle_output(inst_61691);
var state_61714__$1 = (function (){var statearr_61753 = state_61714;
(statearr_61753[(11)] = inst_61692);

(statearr_61753[(12)] = inst_61693);

return statearr_61753;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_61714__$1,(19),inst_61696);
} else {
if((state_val_61716 === (8))){
var inst_61643 = (state_61714[(9)]);
var _ = (function (){var statearr_61754 = state_61714;
(statearr_61754[(4)] = cljs.core.rest((state_61714[(4)])));

return statearr_61754;
})();
var inst_61646 = (state_61714[(2)]);
var inst_61647 = bb_web_ds_tools.runtime.webr.purge_shelter(inst_61643);
var ___$1 = (function (){var temp__5825__auto__ = (state_61714[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__50492__auto__ = temp__5825__auto__;
throw e__50492__auto__;
} else {
return null;
}
})();
var state_61714__$1 = (function (){var statearr_61755 = state_61714;
(statearr_61755[(15)] = inst_61647);

return statearr_61755;
})();
var statearr_61756_62335 = state_61714__$1;
(statearr_61756_62335[(2)] = inst_61646);

(statearr_61756_62335[(1)] = (7));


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
var bb_web_ds_tools$runtime$webr$state_machine__51260__auto__ = null;
var bb_web_ds_tools$runtime$webr$state_machine__51260__auto____0 = (function (){
var statearr_61758 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_61758[(0)] = bb_web_ds_tools$runtime$webr$state_machine__51260__auto__);

(statearr_61758[(1)] = (1));

return statearr_61758;
});
var bb_web_ds_tools$runtime$webr$state_machine__51260__auto____1 = (function (state_61714){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_61714);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e61761){var ex__51263__auto__ = e61761;
var statearr_61763_62340 = state_61714;
(statearr_61763_62340[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_61714[(4)]))){
var statearr_61764_62341 = state_61714;
(statearr_61764_62341[(1)] = cljs.core.first((state_61714[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__62343 = state_61714;
state_61714 = G__62343;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$state_machine__51260__auto__ = function(state_61714){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$state_machine__51260__auto____1.call(this,state_61714);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$state_machine__51260__auto____0;
bb_web_ds_tools$runtime$webr$state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$state_machine__51260__auto____1;
return bb_web_ds_tools$runtime$webr$state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_61765 = f__51333__auto__();
(statearr_61765[(6)] = c__51332__auto__);

return statearr_61765;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));

return c__51332__auto__;
} else {
return bb_web_ds_tools.runtime.webr.portal_submit(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"text","text",-1790561697),"WebR not loaded"], null));
}
}));

(bb_web_ds_tools.runtime.webr.eval_in_main.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.runtime.webr.eval_in_main.cljs$lang$applyTo = (function (seq61630){
var G__61631 = cljs.core.first(seq61630);
var seq61630__$1 = cljs.core.next(seq61630);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__61631,seq61630__$1);
}));


//# sourceMappingURL=bb_web_ds_tools.runtime.webr.js.map
