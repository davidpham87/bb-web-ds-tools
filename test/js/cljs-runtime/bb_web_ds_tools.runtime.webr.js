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
var len__5897__auto___39155 = arguments.length;
var i__5898__auto___39156 = (0);
while(true){
if((i__5898__auto___39156 < len__5897__auto___39155)){
args__5903__auto__.push((arguments[i__5898__auto___39156]));

var G__39157 = (i__5898__auto___39156 + (1));
i__5898__auto___39156 = G__39157;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.runtime.webr.portal_submit.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.runtime.webr.portal_submit.cljs$core$IFn$_invoke$arity$variadic = (function (p__37812,p__37813){
var map__37814 = p__37812;
var map__37814__$1 = cljs.core.__destructure_map(map__37814);
var value = map__37814__$1;
var text = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37814__$1,new cljs.core.Keyword(null,"text","text",-1790561697));
var vec__37815 = p__37813;
var viewer = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37815,(0),null);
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
return new cljs.core.Keyword(null,"bitmap","bitmap",-1139196926).cljs$core$IFn$_invoke$arity$1(v);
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
if(cljs.core.truth_((function (){var G__37820 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(value);
var fexpr__37819 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"stderr","stderr",-1571650309),null,new cljs.core.Keyword(null,"stdout","stdout",-531490018),null], null), null);
return (fexpr__37819.cljs$core$IFn$_invoke$arity$1 ? fexpr__37819.cljs$core$IFn$_invoke$arity$1(G__37820) : fexpr__37819.call(null,G__37820));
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
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_37824){
var state_val_37825 = (state_37824[(1)]);
if((state_val_37825 === (1))){
var state_37824__$1 = state_37824;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_37824__$1,(2),bb_web_ds_tools.runtime.webr.input_buffer,text);
} else {
if((state_val_37825 === (2))){
var inst_37822 = (state_37824[(2)]);
var state_37824__$1 = state_37824;
return cljs.core.async.impl.ioc_helpers.return_chan(state_37824__$1,inst_37822);
} else {
return null;
}
}
});
return (function() {
var bb_web_ds_tools$runtime$webr$state_machine__37295__auto__ = null;
var bb_web_ds_tools$runtime$webr$state_machine__37295__auto____0 = (function (){
var statearr_37826 = [null,null,null,null,null,null,null];
(statearr_37826[(0)] = bb_web_ds_tools$runtime$webr$state_machine__37295__auto__);

(statearr_37826[(1)] = (1));

return statearr_37826;
});
var bb_web_ds_tools$runtime$webr$state_machine__37295__auto____1 = (function (state_37824){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_37824);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e37827){var ex__37298__auto__ = e37827;
var statearr_37828_39158 = state_37824;
(statearr_37828_39158[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_37824[(4)]))){
var statearr_37829_39159 = state_37824;
(statearr_37829_39159[(1)] = cljs.core.first((state_37824[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__39160 = state_37824;
state_37824 = G__39160;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$state_machine__37295__auto__ = function(state_37824){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$state_machine__37295__auto____1.call(this,state_37824);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$state_machine__37295__auto____0;
bb_web_ds_tools$runtime$webr$state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$state_machine__37295__auto____1;
return bb_web_ds_tools$runtime$webr$state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_37830 = f__37320__auto__();
(statearr_37830[(6)] = c__37319__auto__);

return statearr_37830;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
} else {
bb_web_ds_tools.runtime.webr.flush_BANG_();

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),new cljs.core.Keyword(null,"value","value",305978217).cljs$core$IFn$_invoke$arity$1(value),viewer__$1], null));

}
}
}));

(bb_web_ds_tools.runtime.webr.portal_submit.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.runtime.webr.portal_submit.cljs$lang$applyTo = (function (seq37808){
var G__37809 = cljs.core.first(seq37808);
var seq37808__$1 = cljs.core.next(seq37808);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__37809,seq37808__$1);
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
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_37903){
var state_val_37904 = (state_37903[(1)]);
if((state_val_37904 === (7))){
var inst_37898 = (state_37903[(2)]);
var state_37903__$1 = state_37903;
var statearr_37905_39161 = state_37903__$1;
(statearr_37905_39161[(2)] = inst_37898);

(statearr_37905_39161[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (20))){
var inst_37876 = (state_37903[(7)]);
var inst_37880 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(inst_37876));
var state_37903__$1 = state_37903;
var statearr_37906_39162 = state_37903__$1;
(statearr_37906_39162[(2)] = inst_37880);

(statearr_37906_39162[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (1))){
var inst_37831 = (state_37903[(8)]);
var inst_37831__$1 = msg.type;
var inst_37832 = msg.data;
var inst_37833 = ["stderr",null,"stdout",null];
var inst_37834 = (new cljs.core.PersistentArrayMap(null,2,inst_37833,null));
var inst_37835 = (new cljs.core.PersistentHashSet(null,inst_37834,null));
var inst_37836 = (inst_37835.cljs$core$IFn$_invoke$arity$1 ? inst_37835.cljs$core$IFn$_invoke$arity$1(inst_37831__$1) : inst_37835.call(null,inst_37831__$1));
var state_37903__$1 = (function (){var statearr_37908 = state_37903;
(statearr_37908[(8)] = inst_37831__$1);

(statearr_37908[(9)] = inst_37832);

return statearr_37908;
})();
if(cljs.core.truth_(inst_37836)){
var statearr_37909_39163 = state_37903__$1;
(statearr_37909_39163[(1)] = (2));

} else {
var statearr_37913_39164 = state_37903__$1;
(statearr_37913_39164[(1)] = (3));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (24))){
var inst_37896 = (state_37903[(2)]);
var state_37903__$1 = state_37903;
var statearr_37914_39165 = state_37903__$1;
(statearr_37914_39165[(2)] = inst_37896);

(statearr_37914_39165[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (4))){
var inst_37900 = (state_37903[(2)]);
var state_37903__$1 = state_37903;
return cljs.core.async.impl.ioc_helpers.return_chan(state_37903__$1,inst_37900);
} else {
if((state_val_37904 === (15))){
var inst_37870 = (state_37903[(2)]);
var state_37903__$1 = state_37903;
if(cljs.core.truth_(inst_37870)){
var statearr_37915_39166 = state_37903__$1;
(statearr_37915_39166[(1)] = (16));

} else {
var statearr_37916_39167 = state_37903__$1;
(statearr_37916_39167[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (21))){
var inst_37831 = (state_37903[(8)]);
var inst_37882 = (state_37903[(2)]);
var inst_37884 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_37886 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(inst_37831);
var inst_37887 = [inst_37886,inst_37882];
var inst_37888 = cljs.core.PersistentHashMap.fromArrays(inst_37884,inst_37887);
var _ = (function (){var statearr_37917 = state_37903;
(statearr_37917[(4)] = cljs.core.rest((state_37903[(4)])));

return statearr_37917;
})();
var state_37903__$1 = state_37903;
var statearr_37918_39168 = state_37903__$1;
(statearr_37918_39168[(2)] = inst_37888);

(statearr_37918_39168[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (13))){
var inst_37862 = (state_37903[(10)]);
var inst_37865 = cljs.core.ex_data(inst_37862);
var inst_37866 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_37865);
var inst_37867 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_37866,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_37903__$1 = state_37903;
var statearr_37919_39169 = state_37903__$1;
(statearr_37919_39169[(2)] = inst_37867);

(statearr_37919_39169[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (22))){
var state_37903__$1 = state_37903;
var statearr_37920_39170 = state_37903__$1;
(statearr_37920_39170[(2)] = null);

(statearr_37920_39170[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (6))){
var state_37903__$1 = state_37903;
var statearr_37921_39171 = state_37903__$1;
(statearr_37921_39171[(1)] = (22));



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (17))){
var inst_37862 = (state_37903[(10)]);
var state_37903__$1 = state_37903;
var statearr_37923_39172 = state_37903__$1;
(statearr_37923_39172[(2)] = inst_37862);

(statearr_37923_39172[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (3))){
var inst_37831 = (state_37903[(8)]);
var inst_37844 = ["message",null,"warning",null];
var inst_37845 = (new cljs.core.PersistentArrayMap(null,2,inst_37844,null));
var inst_37846 = (new cljs.core.PersistentHashSet(null,inst_37845,null));
var inst_37847 = (inst_37846.cljs$core$IFn$_invoke$arity$1 ? inst_37846.cljs$core$IFn$_invoke$arity$1(inst_37831) : inst_37846.call(null,inst_37831));
var state_37903__$1 = state_37903;
if(cljs.core.truth_(inst_37847)){
var statearr_37924_39173 = state_37903__$1;
(statearr_37924_39173[(1)] = (5));

} else {
var statearr_37925_39174 = state_37903__$1;
(statearr_37925_39174[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (12))){
var inst_37862 = (state_37903[(10)]);
var inst_37863 = (state_37903[(11)]);
var inst_37862__$1 = (state_37903[(2)]);
var inst_37863__$1 = (inst_37862__$1 instanceof cljs.core.ExceptionInfo);
var state_37903__$1 = (function (){var statearr_37926 = state_37903;
(statearr_37926[(10)] = inst_37862__$1);

(statearr_37926[(11)] = inst_37863__$1);

return statearr_37926;
})();
if(cljs.core.truth_(inst_37863__$1)){
var statearr_37927_39175 = state_37903__$1;
(statearr_37927_39175[(1)] = (13));

} else {
var statearr_37928_39176 = state_37903__$1;
(statearr_37928_39176[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (2))){
var inst_37831 = (state_37903[(8)]);
var inst_37832 = (state_37903[(9)]);
var inst_37839 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_37840 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(inst_37831);
var inst_37841 = [inst_37840,inst_37832];
var inst_37842 = cljs.core.PersistentHashMap.fromArrays(inst_37839,inst_37841);
var state_37903__$1 = state_37903;
var statearr_37929_39177 = state_37903__$1;
(statearr_37929_39177[(2)] = inst_37842);

(statearr_37929_39177[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (23))){
var state_37903__$1 = state_37903;
var statearr_37931_39178 = state_37903__$1;
(statearr_37931_39178[(2)] = null);

(statearr_37931_39178[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (19))){
var inst_37877 = (state_37903[(12)]);
var state_37903__$1 = state_37903;
var statearr_37932_39179 = state_37903__$1;
(statearr_37932_39179[(2)] = inst_37877);

(statearr_37932_39179[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (11))){
var _ = (function (){var statearr_37933 = state_37903;
(statearr_37933[(4)] = cljs.core.rest((state_37903[(4)])));

return statearr_37933;
})();
var state_37903__$1 = state_37903;
var ex37930 = (state_37903__$1[(2)]);
var statearr_37934_39180 = state_37903__$1;
(statearr_37934_39180[(5)] = ex37930);


var statearr_37935_39181 = state_37903__$1;
(statearr_37935_39181[(1)] = (10));

(statearr_37935_39181[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (9))){
var inst_37891 = (state_37903[(2)]);
var state_37903__$1 = state_37903;
var statearr_37936_39182 = state_37903__$1;
(statearr_37936_39182[(2)] = inst_37891);

(statearr_37936_39182[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (5))){
var state_37903__$1 = state_37903;
var statearr_37937_39183 = state_37903__$1;
(statearr_37937_39183[(2)] = null);

(statearr_37937_39183[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (14))){
var inst_37863 = (state_37903[(11)]);
var state_37903__$1 = state_37903;
var statearr_37938_39184 = state_37903__$1;
(statearr_37938_39184[(2)] = inst_37863);

(statearr_37938_39184[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (16))){
var inst_37862 = (state_37903[(10)]);
var inst_37872 = (function (){throw inst_37862})();
var state_37903__$1 = state_37903;
var statearr_37939_39185 = state_37903__$1;
(statearr_37939_39185[(2)] = inst_37872);

(statearr_37939_39185[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (10))){
var inst_37831 = (state_37903[(8)]);
var inst_37849 = (state_37903[(2)]);
var inst_37850 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_37851 = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(inst_37831);
var inst_37852 = [inst_37851,"Error decoding message"];
var inst_37853 = cljs.core.PersistentHashMap.fromArrays(inst_37850,inst_37852);
var state_37903__$1 = (function (){var statearr_37942 = state_37903;
(statearr_37942[(13)] = inst_37849);

return statearr_37942;
})();
var statearr_37943_39186 = state_37903__$1;
(statearr_37943_39186[(2)] = inst_37853);

(statearr_37943_39186[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (18))){
var inst_37876 = (state_37903[(7)]);
var inst_37877 = (state_37903[(12)]);
var inst_37875 = (state_37903[(2)]);
var inst_37876__$1 = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(inst_37875,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
var inst_37877__$1 = new cljs.core.Keyword(null,"message","message",-406056002).cljs$core$IFn$_invoke$arity$1(inst_37876__$1);
var state_37903__$1 = (function (){var statearr_37944 = state_37903;
(statearr_37944[(7)] = inst_37876__$1);

(statearr_37944[(12)] = inst_37877__$1);

return statearr_37944;
})();
if(cljs.core.truth_(inst_37877__$1)){
var statearr_37945_39187 = state_37903__$1;
(statearr_37945_39187[(1)] = (19));

} else {
var statearr_37946_39188 = state_37903__$1;
(statearr_37946_39188[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37904 === (8))){
var inst_37832 = (state_37903[(9)]);
var _ = (function (){var statearr_37947 = state_37903;
(statearr_37947[(4)] = cljs.core.cons((11),(state_37903[(4)])));

return statearr_37947;
})();
var inst_37859 = bb_web_ds_tools.runtime.webr.to_js(inst_37832);
var inst_37860 = cljs.core.async.interop.p__GT_c(inst_37859);
var state_37903__$1 = state_37903;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_37903__$1,(12),inst_37860);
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
var bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__37295__auto__ = null;
var bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__37295__auto____0 = (function (){
var statearr_37948 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_37948[(0)] = bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__37295__auto__);

(statearr_37948[(1)] = (1));

return statearr_37948;
});
var bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__37295__auto____1 = (function (state_37903){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_37903);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e37949){var ex__37298__auto__ = e37949;
var statearr_37950_39189 = state_37903;
(statearr_37950_39189[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_37903[(4)]))){
var statearr_37951_39190 = state_37903;
(statearr_37951_39190[(1)] = cljs.core.first((state_37903[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__39191 = state_37903;
state_37903 = G__39191;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__37295__auto__ = function(state_37903){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__37295__auto____1.call(this,state_37903);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__37295__auto____0;
bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__37295__auto____1;
return bb_web_ds_tools$runtime$webr$process_output_msg_$_state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_37952 = f__37320__auto__();
(statearr_37952[(6)] = c__37319__auto__);

return statearr_37952;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
});
bb_web_ds_tools.runtime.webr.process_capture_msgs = (function bb_web_ds_tools$runtime$webr$process_capture_msgs(output){
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_37992){
var state_val_37993 = (state_37992[(1)]);
if((state_val_37993 === (7))){
var inst_37969 = (state_37992[(7)]);
var inst_37976 = (state_37992[(8)]);
var inst_37978 = (state_37992[(2)]);
var inst_37979 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(inst_37969,inst_37978);
var state_37992__$1 = (function (){var statearr_37994 = state_37992;
(statearr_37994[(9)] = inst_37979);

return statearr_37994;
})();
if(cljs.core.truth_(inst_37976)){
var statearr_37995_39192 = state_37992__$1;
(statearr_37995_39192[(1)] = (8));

} else {
var statearr_37996_39193 = state_37992__$1;
(statearr_37996_39193[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37993 === (1))){
var inst_37954 = (state_37992[(10)]);
var inst_37953 = cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(output);
var inst_37954__$1 = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.runtime.webr.process_output_msg,inst_37953);
var inst_37955 = cljs.core.seq(inst_37954__$1);
var state_37992__$1 = (function (){var statearr_37997 = state_37992;
(statearr_37997[(10)] = inst_37954__$1);

return statearr_37997;
})();
if(inst_37955){
var statearr_37998_39194 = state_37992__$1;
(statearr_37998_39194[(1)] = (2));

} else {
var statearr_37999_39195 = state_37992__$1;
(statearr_37999_39195[(1)] = (3));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37993 === (4))){
var inst_37990 = (state_37992[(2)]);
var state_37992__$1 = state_37992;
return cljs.core.async.impl.ioc_helpers.return_chan(state_37992__$1,inst_37990);
} else {
if((state_val_37993 === (6))){
var inst_37986 = (state_37992[(2)]);
var state_37992__$1 = state_37992;
var statearr_38004_39196 = state_37992__$1;
(statearr_38004_39196[(2)] = inst_37986);

(statearr_38004_39196[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37993 === (3))){
var inst_37988 = cljs.core.PersistentVector.EMPTY;
var state_37992__$1 = state_37992;
var statearr_38005_39200 = state_37992__$1;
(statearr_38005_39200[(2)] = inst_37988);

(statearr_38005_39200[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37993 === (2))){
var inst_37954 = (state_37992[(10)]);
var inst_37964 = cljs.core.seq(inst_37954);
var inst_37965 = cljs.core.first(inst_37964);
var inst_37966 = cljs.core.next(inst_37964);
var inst_37967 = cljs.core.PersistentVector.EMPTY;
var inst_37968 = inst_37954;
var inst_37969 = inst_37967;
var state_37992__$1 = (function (){var statearr_38006 = state_37992;
(statearr_38006[(11)] = inst_37965);

(statearr_38006[(12)] = inst_37966);

(statearr_38006[(13)] = inst_37968);

(statearr_38006[(7)] = inst_37969);

return statearr_38006;
})();
var statearr_38007_39201 = state_37992__$1;
(statearr_38007_39201[(2)] = null);

(statearr_38007_39201[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37993 === (9))){
var inst_37979 = (state_37992[(9)]);
var state_37992__$1 = state_37992;
var statearr_38008_39202 = state_37992__$1;
(statearr_38008_39202[(2)] = inst_37979);

(statearr_38008_39202[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37993 === (5))){
var inst_37968 = (state_37992[(13)]);
var inst_37974 = cljs.core.seq(inst_37968);
var inst_37975 = cljs.core.first(inst_37974);
var inst_37976 = cljs.core.next(inst_37974);
var state_37992__$1 = (function (){var statearr_38009 = state_37992;
(statearr_38009[(8)] = inst_37976);

return statearr_38009;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_37992__$1,(7),inst_37975);
} else {
if((state_val_37993 === (10))){
var inst_37984 = (state_37992[(2)]);
var state_37992__$1 = state_37992;
var statearr_38010_39203 = state_37992__$1;
(statearr_38010_39203[(2)] = inst_37984);

(statearr_38010_39203[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37993 === (8))){
var inst_37976 = (state_37992[(8)]);
var inst_37979 = (state_37992[(9)]);
var inst_37968 = inst_37976;
var inst_37969 = inst_37979;
var state_37992__$1 = (function (){var statearr_38012 = state_37992;
(statearr_38012[(13)] = inst_37968);

(statearr_38012[(7)] = inst_37969);

return statearr_38012;
})();
var statearr_38013_39204 = state_37992__$1;
(statearr_38013_39204[(2)] = null);

(statearr_38013_39204[(1)] = (5));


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
var bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__37295__auto__ = null;
var bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__37295__auto____0 = (function (){
var statearr_38014 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_38014[(0)] = bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__37295__auto__);

(statearr_38014[(1)] = (1));

return statearr_38014;
});
var bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__37295__auto____1 = (function (state_37992){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_37992);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e38015){var ex__37298__auto__ = e38015;
var statearr_38016_39205 = state_37992;
(statearr_38016_39205[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_37992[(4)]))){
var statearr_38017_39206 = state_37992;
(statearr_38017_39206[(1)] = cljs.core.first((state_37992[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__39207 = state_37992;
state_37992 = G__39207;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__37295__auto__ = function(state_37992){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__37295__auto____1.call(this,state_37992);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__37295__auto____0;
bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__37295__auto____1;
return bb_web_ds_tools$runtime$webr$process_capture_msgs_$_state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_38020 = f__37320__auto__();
(statearr_38020[(6)] = c__37319__auto__);

return statearr_38020;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
});
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.runtime !== 'undefined') && (typeof bb_web_ds_tools.runtime.webr !== 'undefined') && (typeof bb_web_ds_tools.runtime.webr.pending_init !== 'undefined')){
} else {
bb_web_ds_tools.runtime.webr.pending_init = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
/**
 * Starts a single shared WebR initialization promise.
 */
bb_web_ds_tools.runtime.webr.start_webr_init_BANG_ = (function bb_web_ds_tools$runtime$webr$start_webr_init_BANG_(){
var options = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"channelType","channelType",-1693262625),(3),new cljs.core.Keyword(null,"baseUrl","baseUrl",122264109),"https://webr.r-wasm.org/v0.6.1/"], null);
var webr = (new WebR(cljs.core.clj__GT_js(options)));
var p = bb_web_ds_tools.runtime.webr.init_obj(webr).then((function (_){
cljs.core.reset_BANG_(bb_web_ds_tools.runtime.webr.webr_instance,webr);

cljs.core.reset_BANG_(bb_web_ds_tools.runtime.webr.pending_init,null);

return webr;
})).catch((function (e){
cljs.core.reset_BANG_(bb_web_ds_tools.runtime.webr.webr_instance,null);

cljs.core.reset_BANG_(bb_web_ds_tools.runtime.webr.pending_init,null);

console.error("WebR Init Error:",e);

throw e;
}));
cljs.core.reset_BANG_(bb_web_ds_tools.runtime.webr.pending_init,p);

return p;
});
/**
 * Loads the WebR runtime in the main thread, deduplicating concurrent init calls.
 */
bb_web_ds_tools.runtime.webr.load_runtime_main = (function bb_web_ds_tools$runtime$webr$load_runtime_main(on_ready,on_error){
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_38077){
var state_val_38078 = (state_38077[(1)]);
if((state_val_38078 === (7))){
var inst_38073 = (state_38077[(2)]);
var state_38077__$1 = state_38077;
var statearr_38079_39211 = state_38077__$1;
(statearr_38079_39211[(2)] = inst_38073);

(statearr_38079_39211[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (20))){
var inst_38052 = (state_38077[(7)]);
var state_38077__$1 = state_38077;
var statearr_38080_39212 = state_38077__$1;
(statearr_38080_39212[(2)] = inst_38052);

(statearr_38080_39212[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (1))){
var inst_38021 = cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance);
var state_38077__$1 = state_38077;
if(cljs.core.truth_(inst_38021)){
var statearr_38081_39213 = state_38077__$1;
(statearr_38081_39213[(1)] = (2));

} else {
var statearr_38082_39214 = state_38077__$1;
(statearr_38082_39214[(1)] = (3));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (24))){
var inst_38064 = (state_38077[(2)]);
var inst_38065 = (on_ready.cljs$core$IFn$_invoke$arity$0 ? on_ready.cljs$core$IFn$_invoke$arity$0() : on_ready.call(null));
var _ = (function (){var statearr_38083 = state_38077;
(statearr_38083[(4)] = cljs.core.rest((state_38077[(4)])));

return statearr_38083;
})();
var state_38077__$1 = (function (){var statearr_38084 = state_38077;
(statearr_38084[(8)] = inst_38064);

return statearr_38084;
})();
var statearr_38085_39215 = state_38077__$1;
(statearr_38085_39215[(2)] = inst_38065);

(statearr_38085_39215[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (4))){
var inst_38075 = (state_38077[(2)]);
var state_38077__$1 = state_38077;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38077__$1,inst_38075);
} else {
if((state_val_38078 === (15))){
var inst_38043 = (state_38077[(9)]);
var state_38077__$1 = state_38077;
var statearr_38086_39216 = state_38077__$1;
(statearr_38086_39216[(2)] = inst_38043);

(statearr_38086_39216[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (21))){
var inst_38059 = (state_38077[(2)]);
var state_38077__$1 = state_38077;
if(cljs.core.truth_(inst_38059)){
var statearr_38087_39217 = state_38077__$1;
(statearr_38087_39217[(1)] = (22));

} else {
var statearr_38088_39218 = state_38077__$1;
(statearr_38088_39218[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (13))){
var inst_38031 = (state_38077[(2)]);
var inst_38032 = (""+"WebR Init failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(inst_38031));
var inst_38033 = (on_error.cljs$core$IFn$_invoke$arity$1 ? on_error.cljs$core$IFn$_invoke$arity$1(inst_38032) : on_error.call(null,inst_38032));
var state_38077__$1 = state_38077;
var statearr_38089_39219 = state_38077__$1;
(statearr_38089_39219[(2)] = inst_38033);

(statearr_38089_39219[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (22))){
var inst_38051 = (state_38077[(10)]);
var inst_38061 = (function (){throw inst_38051})();
var state_38077__$1 = state_38077;
var statearr_38090_39220 = state_38077__$1;
(statearr_38090_39220[(2)] = inst_38061);

(statearr_38090_39220[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (6))){
var state_38077__$1 = state_38077;
var statearr_38091_39221 = state_38077__$1;
(statearr_38091_39221[(1)] = (8));



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (17))){
var inst_38048 = (state_38077[(2)]);
var inst_38049 = cljs.core.async.interop.p__GT_c(inst_38048);
var state_38077__$1 = state_38077;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38077__$1,(18),inst_38049);
} else {
if((state_val_38078 === (3))){
var inst_38025 = (typeof WebR !== 'undefined');
var inst_38026 = cljs.core.not(inst_38025);
var state_38077__$1 = state_38077;
if(inst_38026){
var statearr_38094_39222 = state_38077__$1;
(statearr_38094_39222[(1)] = (5));

} else {
var statearr_38095_39223 = state_38077__$1;
(statearr_38095_39223[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (12))){
var inst_38068 = (state_38077[(2)]);
var state_38077__$1 = state_38077;
var statearr_38096_39224 = state_38077__$1;
(statearr_38096_39224[(2)] = inst_38068);

(statearr_38096_39224[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (2))){
var inst_38023 = (on_ready.cljs$core$IFn$_invoke$arity$0 ? on_ready.cljs$core$IFn$_invoke$arity$0() : on_ready.call(null));
var state_38077__$1 = state_38077;
var statearr_38097_39225 = state_38077__$1;
(statearr_38097_39225[(2)] = inst_38023);

(statearr_38097_39225[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (23))){
var inst_38051 = (state_38077[(10)]);
var state_38077__$1 = state_38077;
var statearr_38098_39226 = state_38077__$1;
(statearr_38098_39226[(2)] = inst_38051);

(statearr_38098_39226[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (19))){
var inst_38051 = (state_38077[(10)]);
var inst_38054 = cljs.core.ex_data(inst_38051);
var inst_38055 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_38054);
var inst_38056 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_38055,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_38077__$1 = state_38077;
var statearr_38099_39227 = state_38077__$1;
(statearr_38099_39227[(2)] = inst_38056);

(statearr_38099_39227[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (11))){
var inst_38043 = (state_38077[(9)]);
var _ = (function (){var statearr_38100 = state_38077;
(statearr_38100[(4)] = cljs.core.cons((14),(state_38077[(4)])));

return statearr_38100;
})();
var inst_38043__$1 = cljs.core.deref(bb_web_ds_tools.runtime.webr.pending_init);
var state_38077__$1 = (function (){var statearr_38101 = state_38077;
(statearr_38101[(9)] = inst_38043__$1);

return statearr_38101;
})();
if(cljs.core.truth_(inst_38043__$1)){
var statearr_38102_39231 = state_38077__$1;
(statearr_38102_39231[(1)] = (15));

} else {
var statearr_38103_39232 = state_38077__$1;
(statearr_38103_39232[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (9))){
var state_38077__$1 = state_38077;
var statearr_38105_39233 = state_38077__$1;
(statearr_38105_39233[(2)] = null);

(statearr_38105_39233[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (5))){
var inst_38028 = (on_error.cljs$core$IFn$_invoke$arity$1 ? on_error.cljs$core$IFn$_invoke$arity$1("WebR script not loaded") : on_error.call(null,"WebR script not loaded"));
var state_38077__$1 = state_38077;
var statearr_38106_39234 = state_38077__$1;
(statearr_38106_39234[(2)] = inst_38028);

(statearr_38106_39234[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (14))){
var _ = (function (){var statearr_38107 = state_38077;
(statearr_38107[(4)] = cljs.core.rest((state_38077[(4)])));

return statearr_38107;
})();
var state_38077__$1 = state_38077;
var ex38104 = (state_38077__$1[(2)]);
var statearr_38108_39235 = state_38077__$1;
(statearr_38108_39235[(5)] = ex38104);


var statearr_38109_39236 = state_38077__$1;
(statearr_38109_39236[(1)] = (13));

(statearr_38109_39236[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (16))){
var inst_38046 = bb_web_ds_tools.runtime.webr.start_webr_init_BANG_();
var state_38077__$1 = state_38077;
var statearr_38110_39237 = state_38077__$1;
(statearr_38110_39237[(2)] = inst_38046);

(statearr_38110_39237[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (10))){
var inst_38071 = (state_38077[(2)]);
var state_38077__$1 = state_38077;
var statearr_38111_39238 = state_38077__$1;
(statearr_38111_39238[(2)] = inst_38071);

(statearr_38111_39238[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (18))){
var inst_38051 = (state_38077[(10)]);
var inst_38052 = (state_38077[(7)]);
var inst_38051__$1 = (state_38077[(2)]);
var inst_38052__$1 = (inst_38051__$1 instanceof cljs.core.ExceptionInfo);
var state_38077__$1 = (function (){var statearr_38112 = state_38077;
(statearr_38112[(10)] = inst_38051__$1);

(statearr_38112[(7)] = inst_38052__$1);

return statearr_38112;
})();
if(cljs.core.truth_(inst_38052__$1)){
var statearr_38113_39239 = state_38077__$1;
(statearr_38113_39239[(1)] = (19));

} else {
var statearr_38114_39240 = state_38077__$1;
(statearr_38114_39240[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38078 === (8))){
var state_38077__$1 = state_38077;
var statearr_38115_39241 = state_38077__$1;
(statearr_38115_39241[(2)] = null);

(statearr_38115_39241[(1)] = (11));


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
});
return (function() {
var bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__37295__auto__ = null;
var bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__37295__auto____0 = (function (){
var statearr_38116 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_38116[(0)] = bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__37295__auto__);

(statearr_38116[(1)] = (1));

return statearr_38116;
});
var bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__37295__auto____1 = (function (state_38077){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_38077);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e38117){var ex__37298__auto__ = e38117;
var statearr_38118_39242 = state_38077;
(statearr_38118_39242[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_38077[(4)]))){
var statearr_38119_39243 = state_38077;
(statearr_38119_39243[(1)] = cljs.core.first((state_38077[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__39244 = state_38077;
state_38077 = G__39244;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__37295__auto__ = function(state_38077){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__37295__auto____1.call(this,state_38077);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__37295__auto____0;
bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__37295__auto____1;
return bb_web_ds_tools$runtime$webr$load_runtime_main_$_state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_38121 = f__37320__auto__();
(statearr_38121[(6)] = c__37319__auto__);

return statearr_38121;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
});
bb_web_ds_tools.runtime.webr.strip_internal_keys = (function bb_web_ds_tools$runtime$webr$strip_internal_keys(data){
if(((cljs.core.sequential_QMARK_(data)) && (cljs.core.map_QMARK_(cljs.core.first(data))))){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__38122_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__38122_SHARP_,new cljs.core.Keyword(null,"_uuid","_uuid",797900280));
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
var ds_map = cljs.core.reduce_kv((function (acc,_,p__38128){
var map__38129 = p__38128;
var map__38129__$1 = cljs.core.__destructure_map(map__38129);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38129__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38129__$1,new cljs.core.Keyword(null,"data","data",-232669377));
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
var len__5897__auto___39269 = arguments.length;
var i__5898__auto___39270 = (0);
while(true){
if((i__5898__auto___39270 < len__5897__auto___39269)){
args__5903__auto__.push((arguments[i__5898__auto___39270]));

var G__39271 = (i__5898__auto___39270 + (1));
i__5898__auto___39270 = G__39271;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.runtime.webr.bind_datasets.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.runtime.webr.bind_datasets.cljs$core$IFn$_invoke$arity$variadic = (function (datasets,p__38137){
var vec__38138 = p__38137;
var keys_to_bind = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38138,(0),null);
if(cljs.core.truth_(cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance))){
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_38172){
var state_val_38173 = (state_38172[(1)]);
if((state_val_38173 === (7))){
var inst_38154 = (state_38172[(7)]);
var inst_38157 = cljs.core.ex_data(inst_38154);
var inst_38158 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_38157);
var inst_38159 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_38158,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_38172__$1 = state_38172;
var statearr_38177_39280 = state_38172__$1;
(statearr_38177_39280[(2)] = inst_38159);

(statearr_38177_39280[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38173 === (1))){
var state_38172__$1 = state_38172;
var statearr_38178_39283 = state_38172__$1;
(statearr_38178_39283[(2)] = null);

(statearr_38178_39283[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38173 === (4))){
var inst_38141 = (state_38172[(2)]);
var inst_38142 = console.error("Failed to bind datasets to R:",inst_38141);
var state_38172__$1 = state_38172;
var statearr_38180_39284 = state_38172__$1;
(statearr_38180_39284[(2)] = inst_38142);

(statearr_38180_39284[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38173 === (6))){
var inst_38154 = (state_38172[(7)]);
var inst_38155 = (state_38172[(8)]);
var inst_38154__$1 = (state_38172[(2)]);
var inst_38155__$1 = (inst_38154__$1 instanceof cljs.core.ExceptionInfo);
var state_38172__$1 = (function (){var statearr_38181 = state_38172;
(statearr_38181[(7)] = inst_38154__$1);

(statearr_38181[(8)] = inst_38155__$1);

return statearr_38181;
})();
if(cljs.core.truth_(inst_38155__$1)){
var statearr_38182_39285 = state_38172__$1;
(statearr_38182_39285[(1)] = (7));

} else {
var statearr_38183_39286 = state_38172__$1;
(statearr_38183_39286[(1)] = (8));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38173 === (3))){
var inst_38170 = (state_38172[(2)]);
var state_38172__$1 = state_38172;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38172__$1,inst_38170);
} else {
if((state_val_38173 === (12))){
var inst_38167 = (state_38172[(2)]);
var _ = (function (){var statearr_38184 = state_38172;
(statearr_38184[(4)] = cljs.core.rest((state_38172[(4)])));

return statearr_38184;
})();
var state_38172__$1 = state_38172;
var statearr_38185_39287 = state_38172__$1;
(statearr_38185_39287[(2)] = inst_38167);

(statearr_38185_39287[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38173 === (2))){
var _ = (function (){var statearr_38186 = state_38172;
(statearr_38186[(4)] = cljs.core.cons((5),(state_38172[(4)])));

return statearr_38186;
})();
var inst_38148 = cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance);
var inst_38149 = bb_web_ds_tools.runtime.webr.datasets__GT_js(datasets,keys_to_bind);
var inst_38150 = bb_web_ds_tools.runtime.webr.get_global_env(inst_38148);
var inst_38151 = bb_web_ds_tools.runtime.webr.bind_r(inst_38150,"datasets",inst_38149);
var inst_38152 = cljs.core.async.interop.p__GT_c(inst_38151);
var state_38172__$1 = state_38172;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38172__$1,(6),inst_38152);
} else {
if((state_val_38173 === (11))){
var inst_38154 = (state_38172[(7)]);
var state_38172__$1 = state_38172;
var statearr_38188_39294 = state_38172__$1;
(statearr_38188_39294[(2)] = inst_38154);

(statearr_38188_39294[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38173 === (9))){
var inst_38162 = (state_38172[(2)]);
var state_38172__$1 = state_38172;
if(cljs.core.truth_(inst_38162)){
var statearr_38189_39295 = state_38172__$1;
(statearr_38189_39295[(1)] = (10));

} else {
var statearr_38190_39296 = state_38172__$1;
(statearr_38190_39296[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38173 === (5))){
var _ = (function (){var statearr_38191 = state_38172;
(statearr_38191[(4)] = cljs.core.rest((state_38172[(4)])));

return statearr_38191;
})();
var state_38172__$1 = state_38172;
var ex38187 = (state_38172__$1[(2)]);
var statearr_38192_39298 = state_38172__$1;
(statearr_38192_39298[(5)] = ex38187);


var statearr_38193_39302 = state_38172__$1;
(statearr_38193_39302[(1)] = (4));

(statearr_38193_39302[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38173 === (10))){
var inst_38154 = (state_38172[(7)]);
var inst_38164 = (function (){throw inst_38154})();
var state_38172__$1 = state_38172;
var statearr_38194_39303 = state_38172__$1;
(statearr_38194_39303[(2)] = inst_38164);

(statearr_38194_39303[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38173 === (8))){
var inst_38155 = (state_38172[(8)]);
var state_38172__$1 = state_38172;
var statearr_38195_39304 = state_38172__$1;
(statearr_38195_39304[(2)] = inst_38155);

(statearr_38195_39304[(1)] = (9));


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
var bb_web_ds_tools$runtime$webr$state_machine__37295__auto__ = null;
var bb_web_ds_tools$runtime$webr$state_machine__37295__auto____0 = (function (){
var statearr_38196 = [null,null,null,null,null,null,null,null,null];
(statearr_38196[(0)] = bb_web_ds_tools$runtime$webr$state_machine__37295__auto__);

(statearr_38196[(1)] = (1));

return statearr_38196;
});
var bb_web_ds_tools$runtime$webr$state_machine__37295__auto____1 = (function (state_38172){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_38172);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e38197){var ex__37298__auto__ = e38197;
var statearr_38198_39305 = state_38172;
(statearr_38198_39305[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_38172[(4)]))){
var statearr_38199_39306 = state_38172;
(statearr_38199_39306[(1)] = cljs.core.first((state_38172[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__39307 = state_38172;
state_38172 = G__39307;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$state_machine__37295__auto__ = function(state_38172){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$state_machine__37295__auto____1.call(this,state_38172);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$state_machine__37295__auto____0;
bb_web_ds_tools$runtime$webr$state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$state_machine__37295__auto____1;
return bb_web_ds_tools$runtime$webr$state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_38200 = f__37320__auto__();
(statearr_38200[(6)] = c__37319__auto__);

return statearr_38200;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
} else {
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_38203){
var state_val_38204 = (state_38203[(1)]);
if((state_val_38204 === (1))){
var inst_38201 = console.warn("WebR not loaded, cannot bind datasets");
var state_38203__$1 = state_38203;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38203__$1,inst_38201);
} else {
return null;
}
});
return (function() {
var bb_web_ds_tools$runtime$webr$state_machine__37295__auto__ = null;
var bb_web_ds_tools$runtime$webr$state_machine__37295__auto____0 = (function (){
var statearr_38205 = [null,null,null,null,null,null,null];
(statearr_38205[(0)] = bb_web_ds_tools$runtime$webr$state_machine__37295__auto__);

(statearr_38205[(1)] = (1));

return statearr_38205;
});
var bb_web_ds_tools$runtime$webr$state_machine__37295__auto____1 = (function (state_38203){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_38203);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e38206){var ex__37298__auto__ = e38206;
var statearr_38207_39318 = state_38203;
(statearr_38207_39318[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_38203[(4)]))){
var statearr_38208_39319 = state_38203;
(statearr_38208_39319[(1)] = cljs.core.first((state_38203[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__39320 = state_38203;
state_38203 = G__39320;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$state_machine__37295__auto__ = function(state_38203){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$state_machine__37295__auto____1.call(this,state_38203);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$state_machine__37295__auto____0;
bb_web_ds_tools$runtime$webr$state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$state_machine__37295__auto____1;
return bb_web_ds_tools$runtime$webr$state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_38211 = f__37320__auto__();
(statearr_38211[(6)] = c__37319__auto__);

return statearr_38211;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
}
}));

(bb_web_ds_tools.runtime.webr.bind_datasets.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.runtime.webr.bind_datasets.cljs$lang$applyTo = (function (seq38134){
var G__38135 = cljs.core.first(seq38134);
var seq38134__$1 = cljs.core.next(seq38134);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__38135,seq38134__$1);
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
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_38286){
var state_val_38287 = (state_38286[(1)]);
if((state_val_38287 === (7))){
var inst_38226 = (state_38286[(7)]);
var inst_38229 = cljs.core.ex_data(inst_38226);
var inst_38230 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_38229);
var inst_38231 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_38230,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_38286__$1 = state_38286;
var statearr_38289_39323 = state_38286__$1;
(statearr_38289_39323[(2)] = inst_38231);

(statearr_38289_39323[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (20))){
var _ = (function (){var statearr_38290 = state_38286;
(statearr_38290[(4)] = cljs.core.rest((state_38286[(4)])));

return statearr_38290;
})();
var state_38286__$1 = state_38286;
var ex38288 = (state_38286__$1[(2)]);
var statearr_38291_39324 = state_38286__$1;
(statearr_38291_39324[(5)] = ex38288);


var statearr_38292_39325 = state_38286__$1;
(statearr_38292_39325[(1)] = (19));

(statearr_38292_39325[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (27))){
var inst_38273 = (state_38286[(2)]);
var inst_38274 = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(inst_38273,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
var inst_38275 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_38276 = [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","patch-datasets-from-r","bb-web-ds-tools.views.datasets/patch-datasets-from-r",-125752359),inst_38274];
var inst_38277 = (new cljs.core.PersistentVector(null,2,(5),inst_38275,inst_38276,null));
var inst_38278 = re_frame.core.dispatch(inst_38277);
var _ = (function (){var statearr_38297 = state_38286;
(statearr_38297[(4)] = cljs.core.rest((state_38286[(4)])));

return statearr_38297;
})();
var state_38286__$1 = state_38286;
var statearr_38298_39326 = state_38286__$1;
(statearr_38298_39326[(2)] = inst_38278);

(statearr_38298_39326[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (1))){
var state_38286__$1 = state_38286;
var statearr_38299_39327 = state_38286__$1;
(statearr_38299_39327[(2)] = null);

(statearr_38299_39327[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (24))){
var inst_38268 = (state_38286[(2)]);
var state_38286__$1 = state_38286;
if(cljs.core.truth_(inst_38268)){
var statearr_38300_39328 = state_38286__$1;
(statearr_38300_39328[(1)] = (25));

} else {
var statearr_38301_39340 = state_38286__$1;
(statearr_38301_39340[(1)] = (26));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (4))){
var inst_38216 = (state_38286[(2)]);
var state_38286__$1 = (function (){var statearr_38302 = state_38286;
(statearr_38302[(8)] = inst_38216);

return statearr_38302;
})();
var statearr_38305_39342 = state_38286__$1;
(statearr_38305_39342[(2)] = null);

(statearr_38305_39342[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (15))){
var inst_38284 = (state_38286[(2)]);
var state_38286__$1 = state_38286;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38286__$1,inst_38284);
} else {
if((state_val_38287 === (21))){
var inst_38260 = (state_38286[(9)]);
var inst_38261 = (state_38286[(10)]);
var inst_38260__$1 = (state_38286[(2)]);
var inst_38261__$1 = (inst_38260__$1 instanceof cljs.core.ExceptionInfo);
var state_38286__$1 = (function (){var statearr_38306 = state_38286;
(statearr_38306[(9)] = inst_38260__$1);

(statearr_38306[(10)] = inst_38261__$1);

return statearr_38306;
})();
if(cljs.core.truth_(inst_38261__$1)){
var statearr_38307_39343 = state_38286__$1;
(statearr_38307_39343[(1)] = (22));

} else {
var statearr_38308_39344 = state_38286__$1;
(statearr_38308_39344[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (13))){
var state_38286__$1 = state_38286;
var statearr_38313_39345 = state_38286__$1;
(statearr_38313_39345[(2)] = null);

(statearr_38313_39345[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (22))){
var inst_38260 = (state_38286[(9)]);
var inst_38263 = cljs.core.ex_data(inst_38260);
var inst_38264 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_38263);
var inst_38265 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_38264,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_38286__$1 = state_38286;
var statearr_38314_39347 = state_38286__$1;
(statearr_38314_39347[(2)] = inst_38265);

(statearr_38314_39347[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (6))){
var inst_38226 = (state_38286[(7)]);
var inst_38227 = (state_38286[(11)]);
var inst_38226__$1 = (state_38286[(2)]);
var inst_38227__$1 = (inst_38226__$1 instanceof cljs.core.ExceptionInfo);
var state_38286__$1 = (function (){var statearr_38315 = state_38286;
(statearr_38315[(7)] = inst_38226__$1);

(statearr_38315[(11)] = inst_38227__$1);

return statearr_38315;
})();
if(cljs.core.truth_(inst_38227__$1)){
var statearr_38316_39352 = state_38286__$1;
(statearr_38316_39352[(1)] = (7));

} else {
var statearr_38317_39354 = state_38286__$1;
(statearr_38317_39354[(1)] = (8));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (25))){
var inst_38260 = (state_38286[(9)]);
var inst_38270 = (function (){throw inst_38260})();
var state_38286__$1 = state_38286;
var statearr_38318_39358 = state_38286__$1;
(statearr_38318_39358[(2)] = inst_38270);

(statearr_38318_39358[(1)] = (27));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (17))){
var inst_38281 = (state_38286[(2)]);
var state_38286__$1 = state_38286;
var statearr_38319_39359 = state_38286__$1;
(statearr_38319_39359[(2)] = inst_38281);

(statearr_38319_39359[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (3))){
var inst_38242 = (state_38286[(12)]);
var inst_38242__$1 = (state_38286[(2)]);
var state_38286__$1 = (function (){var statearr_38320 = state_38286;
(statearr_38320[(12)] = inst_38242__$1);

return statearr_38320;
})();
if(cljs.core.truth_(inst_38242__$1)){
var statearr_38321_39370 = state_38286__$1;
(statearr_38321_39370[(1)] = (13));

} else {
var statearr_38322_39371 = state_38286__$1;
(statearr_38322_39371[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (12))){
var inst_38239 = (state_38286[(2)]);
var _ = (function (){var statearr_38323 = state_38286;
(statearr_38323[(4)] = cljs.core.rest((state_38286[(4)])));

return statearr_38323;
})();
var state_38286__$1 = state_38286;
var statearr_38324_39372 = state_38286__$1;
(statearr_38324_39372[(2)] = inst_38239);

(statearr_38324_39372[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (2))){
var _ = (function (){var statearr_38325 = state_38286;
(statearr_38325[(4)] = cljs.core.cons((5),(state_38286[(4)])));

return statearr_38325;
})();
var inst_38222 = bb_web_ds_tools.runtime.webr.get_global_env(webr);
var inst_38223 = bb_web_ds_tools.runtime.webr.get_r(inst_38222,"datasets");
var inst_38224 = cljs.core.async.interop.p__GT_c(inst_38223);
var state_38286__$1 = state_38286;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38286__$1,(6),inst_38224);
} else {
if((state_val_38287 === (23))){
var inst_38261 = (state_38286[(10)]);
var state_38286__$1 = state_38286;
var statearr_38330_39374 = state_38286__$1;
(statearr_38330_39374[(2)] = inst_38261);

(statearr_38330_39374[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (19))){
var inst_38249 = (state_38286[(2)]);
var inst_38250 = console.error("Failed to sync datasets from R:",inst_38249);
var state_38286__$1 = state_38286;
var statearr_38331_39375 = state_38286__$1;
(statearr_38331_39375[(2)] = inst_38250);

(statearr_38331_39375[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (11))){
var inst_38226 = (state_38286[(7)]);
var state_38286__$1 = state_38286;
var statearr_38333_39376 = state_38286__$1;
(statearr_38333_39376[(2)] = inst_38226);

(statearr_38333_39376[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (9))){
var inst_38234 = (state_38286[(2)]);
var state_38286__$1 = state_38286;
if(cljs.core.truth_(inst_38234)){
var statearr_38334_39377 = state_38286__$1;
(statearr_38334_39377[(1)] = (10));

} else {
var statearr_38335_39378 = state_38286__$1;
(statearr_38335_39378[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (5))){
var _ = (function (){var statearr_38336 = state_38286;
(statearr_38336[(4)] = cljs.core.rest((state_38286[(4)])));

return statearr_38336;
})();
var state_38286__$1 = state_38286;
var ex38332 = (state_38286__$1[(2)]);
var statearr_38337_39383 = state_38286__$1;
(statearr_38337_39383[(5)] = ex38332);


var statearr_38338_39384 = state_38286__$1;
(statearr_38338_39384[(1)] = (4));

(statearr_38338_39384[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (14))){
var state_38286__$1 = state_38286;
var statearr_38339_39385 = state_38286__$1;
(statearr_38339_39385[(2)] = null);

(statearr_38339_39385[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (26))){
var inst_38260 = (state_38286[(9)]);
var state_38286__$1 = state_38286;
var statearr_38340_39386 = state_38286__$1;
(statearr_38340_39386[(2)] = inst_38260);

(statearr_38340_39386[(1)] = (27));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (16))){
var inst_38242 = (state_38286[(12)]);
var _ = (function (){var statearr_38342 = state_38286;
(statearr_38342[(4)] = cljs.core.cons((18),(state_38286[(4)])));

return statearr_38342;
})();
var ___$1 = (function (){var statearr_38344 = state_38286;
(statearr_38344[(4)] = cljs.core.cons((20),(state_38286[(4)])));

return statearr_38344;
})();
var inst_38257 = bb_web_ds_tools.runtime.webr.to_js(inst_38242);
var inst_38258 = cljs.core.async.interop.p__GT_c(inst_38257);
var state_38286__$1 = state_38286;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38286__$1,(21),inst_38258);
} else {
if((state_val_38287 === (10))){
var inst_38226 = (state_38286[(7)]);
var inst_38236 = (function (){throw inst_38226})();
var state_38286__$1 = state_38286;
var statearr_38345_39391 = state_38286__$1;
(statearr_38345_39391[(2)] = inst_38236);

(statearr_38345_39391[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (18))){
var inst_38242 = (state_38286[(12)]);
var _ = (function (){var statearr_38346 = state_38286;
(statearr_38346[(4)] = cljs.core.rest((state_38286[(4)])));

return statearr_38346;
})();
var inst_38245 = (state_38286[(2)]);
var inst_38246 = bb_web_ds_tools.runtime.webr.destroy_r_obj_BANG_(inst_38242);
var ___$1 = (function (){var temp__5825__auto__ = (state_38286[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__36527__auto__ = temp__5825__auto__;
throw e__36527__auto__;
} else {
return null;
}
})();
var state_38286__$1 = (function (){var statearr_38347 = state_38286;
(statearr_38347[(13)] = inst_38246);

return statearr_38347;
})();
var statearr_38348_39414 = state_38286__$1;
(statearr_38348_39414[(2)] = inst_38245);

(statearr_38348_39414[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38287 === (8))){
var inst_38227 = (state_38286[(11)]);
var state_38286__$1 = state_38286;
var statearr_38349_39415 = state_38286__$1;
(statearr_38349_39415[(2)] = inst_38227);

(statearr_38349_39415[(1)] = (9));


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
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto__ = null;
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto____0 = (function (){
var statearr_38351 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_38351[(0)] = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto__);

(statearr_38351[(1)] = (1));

return statearr_38351;
});
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto____1 = (function (state_38286){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_38286);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e38352){var ex__37298__auto__ = e38352;
var statearr_38353_39416 = state_38286;
(statearr_38353_39416[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_38286[(4)]))){
var statearr_38354_39417 = state_38286;
(statearr_38354_39417[(1)] = cljs.core.first((state_38286[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__39418 = state_38286;
state_38286 = G__39418;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto__ = function(state_38286){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto____1.call(this,state_38286);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto____0;
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto____1;
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_38355 = f__37320__auto__();
(statearr_38355[(6)] = c__37319__auto__);

return statearr_38355;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
} else {
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_38358){
var state_val_38359 = (state_38358[(1)]);
if((state_val_38359 === (1))){
var inst_38356 = console.warn("WebR not loaded, cannot sync datasets");
var state_38358__$1 = state_38358;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38358__$1,inst_38356);
} else {
return null;
}
});
return (function() {
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto__ = null;
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto____0 = (function (){
var statearr_38360 = [null,null,null,null,null,null,null];
(statearr_38360[(0)] = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto__);

(statearr_38360[(1)] = (1));

return statearr_38360;
});
var bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto____1 = (function (state_38358){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_38358);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e38361){var ex__37298__auto__ = e38361;
var statearr_38362_39419 = state_38358;
(statearr_38362_39419[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_38358[(4)]))){
var statearr_38363_39420 = state_38358;
(statearr_38363_39420[(1)] = cljs.core.first((state_38358[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__39422 = state_38358;
state_38358 = G__39422;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto__ = function(state_38358){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto____1.call(this,state_38358);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto____0;
bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto____1;
return bb_web_ds_tools$runtime$webr$sync_datasets_$_state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_38364 = f__37320__auto__();
(statearr_38364[(6)] = c__37319__auto__);

return statearr_38364;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
}
});
bb_web_ds_tools.runtime.webr.get_error_details = (function bb_web_ds_tools$runtime$webr$get_error_details(e){
if(((cljs.core.object_QMARK_(e)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(e.message,"Promise error")))){
var clj_e = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(e,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
if(cljs.core.truth_(cljs.core.not_empty(clj_e))){
var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__38365_39432 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__38366_39433 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__38367_39434 = true;
var _STAR_print_fn_STAR__temp_val__38368_39435 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__38367_39434);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__38368_39435);

try{cljs.pprint.pprint.cljs$core$IFn$_invoke$arity$1(clj_e);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__38366_39433);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__38365_39432);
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
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_38430){
var state_val_38431 = (state_38430[(1)]);
if((state_val_38431 === (7))){
var inst_38379 = (state_38430[(7)]);
var inst_38382 = cljs.core.ex_data(inst_38379);
var inst_38383 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_38382);
var inst_38384 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_38383,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_38430__$1 = state_38430;
var statearr_38432_39436 = state_38430__$1;
(statearr_38432_39436[(2)] = inst_38384);

(statearr_38432_39436[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38431 === (20))){
var inst_38423 = (state_38430[(2)]);
var inst_38424 = cljs.core.keep.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"text","text",-1790561697),inst_38423);
var inst_38425 = clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",inst_38424);
var _ = (function (){var statearr_38433 = state_38430;
(statearr_38433[(4)] = cljs.core.rest((state_38430[(4)])));

return statearr_38433;
})();
var state_38430__$1 = state_38430;
var statearr_38434_39437 = state_38430__$1;
(statearr_38434_39437[(2)] = inst_38425);

(statearr_38434_39437[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38431 === (1))){
var state_38430__$1 = state_38430;
var statearr_38435_39438 = state_38430__$1;
(statearr_38435_39438[(2)] = null);

(statearr_38435_39438[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38431 === (4))){
var inst_38369 = (state_38430[(2)]);
var state_38430__$1 = (function (){var statearr_38436 = state_38430;
(statearr_38436[(8)] = inst_38369);

return statearr_38436;
})();
var statearr_38437_39439 = state_38430__$1;
(statearr_38437_39439[(2)] = null);

(statearr_38437_39439[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38431 === (15))){
var inst_38404 = (state_38430[(9)]);
var state_38430__$1 = state_38430;
var statearr_38438_39440 = state_38430__$1;
(statearr_38438_39440[(2)] = inst_38404);

(statearr_38438_39440[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38431 === (13))){
var inst_38403 = (state_38430[(10)]);
var inst_38404 = (state_38430[(9)]);
var inst_38403__$1 = (state_38430[(2)]);
var inst_38404__$1 = (inst_38403__$1 instanceof cljs.core.ExceptionInfo);
var state_38430__$1 = (function (){var statearr_38439 = state_38430;
(statearr_38439[(10)] = inst_38403__$1);

(statearr_38439[(9)] = inst_38404__$1);

return statearr_38439;
})();
if(cljs.core.truth_(inst_38404__$1)){
var statearr_38440_39441 = state_38430__$1;
(statearr_38440_39441[(1)] = (14));

} else {
var statearr_38441_39442 = state_38430__$1;
(statearr_38441_39442[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38431 === (6))){
var inst_38379 = (state_38430[(7)]);
var inst_38380 = (state_38430[(11)]);
var inst_38379__$1 = (state_38430[(2)]);
var inst_38380__$1 = (inst_38379__$1 instanceof cljs.core.ExceptionInfo);
var state_38430__$1 = (function (){var statearr_38442 = state_38430;
(statearr_38442[(7)] = inst_38379__$1);

(statearr_38442[(11)] = inst_38380__$1);

return statearr_38442;
})();
if(cljs.core.truth_(inst_38380__$1)){
var statearr_38443_39443 = state_38430__$1;
(statearr_38443_39443[(1)] = (7));

} else {
var statearr_38444_39444 = state_38430__$1;
(statearr_38444_39444[(1)] = (8));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38431 === (17))){
var inst_38403 = (state_38430[(10)]);
var inst_38413 = (function (){throw inst_38403})();
var state_38430__$1 = state_38430;
var statearr_38445_39445 = state_38430__$1;
(statearr_38445_39445[(2)] = inst_38413);

(statearr_38445_39445[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38431 === (3))){
var inst_38428 = (state_38430[(2)]);
var state_38430__$1 = state_38430;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38430__$1,inst_38428);
} else {
if((state_val_38431 === (12))){
var inst_38392 = (state_38430[(2)]);
var inst_38396 = [new cljs.core.Keyword(null,"autoprint","autoprint",-1117415561)];
var inst_38397 = [true];
var inst_38398 = cljs.core.PersistentHashMap.fromArrays(inst_38396,inst_38397);
var inst_38399 = cljs.core.clj__GT_js(inst_38398);
var inst_38400 = bb_web_ds_tools.runtime.webr.capture_r(shelter,"print(.last_error)",inst_38399);
var inst_38401 = cljs.core.async.interop.p__GT_c(inst_38400);
var state_38430__$1 = (function (){var statearr_38446 = state_38430;
(statearr_38446[(12)] = inst_38392);

return statearr_38446;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38430__$1,(13),inst_38401);
} else {
if((state_val_38431 === (2))){
var _ = (function (){var statearr_38447 = state_38430;
(statearr_38447[(4)] = cljs.core.cons((5),(state_38430[(4)])));

return statearr_38447;
})();
var inst_38375 = bb_web_ds_tools.runtime.webr.get_global_env(webr);
var inst_38376 = bb_web_ds_tools.runtime.webr.bind_r(inst_38375,".last_error",e);
var inst_38377 = cljs.core.async.interop.p__GT_c(inst_38376);
var state_38430__$1 = state_38430;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38430__$1,(6),inst_38377);
} else {
if((state_val_38431 === (19))){
var inst_38416 = (state_38430[(2)]);
var inst_38417 = bb_web_ds_tools.runtime.webr.get_result_props(inst_38416);
var inst_38418 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_38417,(0),null);
var inst_38419 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_38417,(1),null);
var inst_38420 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_38417,(2),null);
var inst_38421 = bb_web_ds_tools.runtime.webr.process_capture_msgs(inst_38418);
var state_38430__$1 = (function (){var statearr_38448 = state_38430;
(statearr_38448[(13)] = inst_38419);

(statearr_38448[(14)] = inst_38420);

return statearr_38448;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38430__$1,(20),inst_38421);
} else {
if((state_val_38431 === (11))){
var inst_38379 = (state_38430[(7)]);
var state_38430__$1 = state_38430;
var statearr_38450_39452 = state_38430__$1;
(statearr_38450_39452[(2)] = inst_38379);

(statearr_38450_39452[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38431 === (9))){
var inst_38387 = (state_38430[(2)]);
var state_38430__$1 = state_38430;
if(cljs.core.truth_(inst_38387)){
var statearr_38453_39453 = state_38430__$1;
(statearr_38453_39453[(1)] = (10));

} else {
var statearr_38455_39454 = state_38430__$1;
(statearr_38455_39454[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38431 === (5))){
var _ = (function (){var statearr_38456 = state_38430;
(statearr_38456[(4)] = cljs.core.rest((state_38430[(4)])));

return statearr_38456;
})();
var state_38430__$1 = state_38430;
var ex38449 = (state_38430__$1[(2)]);
var statearr_38457_39455 = state_38430__$1;
(statearr_38457_39455[(5)] = ex38449);


var statearr_38458_39456 = state_38430__$1;
(statearr_38458_39456[(1)] = (4));

(statearr_38458_39456[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38431 === (14))){
var inst_38403 = (state_38430[(10)]);
var inst_38406 = cljs.core.ex_data(inst_38403);
var inst_38407 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_38406);
var inst_38408 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_38407,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_38430__$1 = state_38430;
var statearr_38459_39457 = state_38430__$1;
(statearr_38459_39457[(2)] = inst_38408);

(statearr_38459_39457[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38431 === (16))){
var inst_38411 = (state_38430[(2)]);
var state_38430__$1 = state_38430;
if(cljs.core.truth_(inst_38411)){
var statearr_38460_39458 = state_38430__$1;
(statearr_38460_39458[(1)] = (17));

} else {
var statearr_38461_39459 = state_38430__$1;
(statearr_38461_39459[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38431 === (10))){
var inst_38379 = (state_38430[(7)]);
var inst_38389 = (function (){throw inst_38379})();
var state_38430__$1 = state_38430;
var statearr_38462_39460 = state_38430__$1;
(statearr_38462_39460[(2)] = inst_38389);

(statearr_38462_39460[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38431 === (18))){
var inst_38403 = (state_38430[(10)]);
var state_38430__$1 = state_38430;
var statearr_38463_39461 = state_38430__$1;
(statearr_38463_39461[(2)] = inst_38403);

(statearr_38463_39461[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38431 === (8))){
var inst_38380 = (state_38430[(11)]);
var state_38430__$1 = state_38430;
var statearr_38464_39462 = state_38430__$1;
(statearr_38464_39462[(2)] = inst_38380);

(statearr_38464_39462[(1)] = (9));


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
var bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__37295__auto__ = null;
var bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__37295__auto____0 = (function (){
var statearr_38465 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_38465[(0)] = bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__37295__auto__);

(statearr_38465[(1)] = (1));

return statearr_38465;
});
var bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__37295__auto____1 = (function (state_38430){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_38430);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e38466){var ex__37298__auto__ = e38466;
var statearr_38467_39466 = state_38430;
(statearr_38467_39466[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_38430[(4)]))){
var statearr_38468_39467 = state_38430;
(statearr_38468_39467[(1)] = cljs.core.first((state_38430[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__39468 = state_38430;
state_38430 = G__39468;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__37295__auto__ = function(state_38430){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__37295__auto____1.call(this,state_38430);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__37295__auto____0;
bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__37295__auto____1;
return bb_web_ds_tools$runtime$webr$attempt_print_error_$_state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_38469 = f__37320__auto__();
(statearr_38469[(6)] = c__37319__auto__);

return statearr_38469;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
});
bb_web_ds_tools.runtime.webr.create_shelter = (function bb_web_ds_tools$runtime$webr$create_shelter(webr){
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_38535){
var state_val_38536 = (state_38535[(1)]);
if((state_val_38536 === (7))){
var state_38535__$1 = state_38535;
var statearr_38537_39469 = state_38535__$1;
(statearr_38537_39469[(2)] = null);

(statearr_38537_39469[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (20))){
var state_38535__$1 = state_38535;
var statearr_38538_39470 = state_38535__$1;
(statearr_38538_39470[(2)] = null);

(statearr_38538_39470[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (27))){
var inst_38506 = (state_38535[(7)]);
var state_38535__$1 = state_38535;
var statearr_38539_39471 = state_38535__$1;
(statearr_38539_39471[(2)] = inst_38506);

(statearr_38539_39471[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (1))){
var state_38535__$1 = state_38535;
var statearr_38540_39472 = state_38535__$1;
(statearr_38540_39472[(2)] = null);

(statearr_38540_39472[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (24))){
var inst_38507 = (state_38535[(8)]);
var state_38535__$1 = state_38535;
var statearr_38541_39473 = state_38535__$1;
(statearr_38541_39473[(2)] = inst_38507);

(statearr_38541_39473[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (4))){
var inst_38470 = (state_38535[(2)]);
var inst_38471 = console.error("Error creating shelter",inst_38470);
var state_38535__$1 = (function (){var statearr_38542 = state_38535;
(statearr_38542[(9)] = inst_38471);

return statearr_38542;
})();
var statearr_38543_39474 = state_38535__$1;
(statearr_38543_39474[(2)] = null);

(statearr_38543_39474[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (15))){
var inst_38492 = (state_38535[(2)]);
var state_38535__$1 = state_38535;
if(cljs.core.truth_(inst_38492)){
var statearr_38544_39475 = state_38535__$1;
(statearr_38544_39475[(1)] = (16));

} else {
var statearr_38545_39476 = state_38535__$1;
(statearr_38545_39476[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (21))){
var inst_38479 = (state_38535[(10)]);
var inst_38522 = (state_38535[(2)]);
var state_38535__$1 = (function (){var statearr_38546 = state_38535;
(statearr_38546[(11)] = inst_38522);

return statearr_38546;
})();
var statearr_38547_39477 = state_38535__$1;
(statearr_38547_39477[(2)] = inst_38479);

(statearr_38547_39477[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (13))){
var inst_38484 = (state_38535[(12)]);
var inst_38487 = cljs.core.ex_data(inst_38484);
var inst_38488 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_38487);
var inst_38489 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_38488,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_38535__$1 = state_38535;
var statearr_38548_39478 = state_38535__$1;
(statearr_38548_39478[(2)] = inst_38489);

(statearr_38548_39478[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (22))){
var inst_38506 = (state_38535[(7)]);
var inst_38507 = (state_38535[(8)]);
var inst_38506__$1 = (state_38535[(2)]);
var inst_38507__$1 = (inst_38506__$1 instanceof cljs.core.ExceptionInfo);
var state_38535__$1 = (function (){var statearr_38554 = state_38535;
(statearr_38554[(7)] = inst_38506__$1);

(statearr_38554[(8)] = inst_38507__$1);

return statearr_38554;
})();
if(cljs.core.truth_(inst_38507__$1)){
var statearr_38555_39479 = state_38535__$1;
(statearr_38555_39479[(1)] = (23));

} else {
var statearr_38556_39480 = state_38535__$1;
(statearr_38556_39480[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (6))){
var inst_38477 = (state_38535[(13)]);
var inst_38479 = (state_38535[(10)]);
var inst_38479__$1 = (new inst_38477());
var inst_38480 = (inst_38479__$1 instanceof Promise);
var state_38535__$1 = (function (){var statearr_38561 = state_38535;
(statearr_38561[(10)] = inst_38479__$1);

return statearr_38561;
})();
if(cljs.core.truth_(inst_38480)){
var statearr_38563_39481 = state_38535__$1;
(statearr_38563_39481[(1)] = (9));

} else {
var statearr_38564_39482 = state_38535__$1;
(statearr_38564_39482[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (28))){
var inst_38519 = (state_38535[(2)]);
var state_38535__$1 = state_38535;
var statearr_38565_39483 = state_38535__$1;
(statearr_38565_39483[(2)] = inst_38519);

(statearr_38565_39483[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (25))){
var inst_38514 = (state_38535[(2)]);
var state_38535__$1 = state_38535;
if(cljs.core.truth_(inst_38514)){
var statearr_38566_39484 = state_38535__$1;
(statearr_38566_39484[(1)] = (26));

} else {
var statearr_38567_39485 = state_38535__$1;
(statearr_38567_39485[(1)] = (27));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (17))){
var inst_38484 = (state_38535[(12)]);
var state_38535__$1 = state_38535;
var statearr_38569_39486 = state_38535__$1;
(statearr_38569_39486[(2)] = inst_38484);

(statearr_38569_39486[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (3))){
var inst_38530 = (state_38535[(2)]);
var state_38535__$1 = state_38535;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38535__$1,inst_38530);
} else {
if((state_val_38536 === (12))){
var inst_38484 = (state_38535[(12)]);
var inst_38485 = (state_38535[(14)]);
var inst_38484__$1 = (state_38535[(2)]);
var inst_38485__$1 = (inst_38484__$1 instanceof cljs.core.ExceptionInfo);
var state_38535__$1 = (function (){var statearr_38571 = state_38535;
(statearr_38571[(12)] = inst_38484__$1);

(statearr_38571[(14)] = inst_38485__$1);

return statearr_38571;
})();
if(cljs.core.truth_(inst_38485__$1)){
var statearr_38572_39487 = state_38535__$1;
(statearr_38572_39487[(1)] = (13));

} else {
var statearr_38573_39488 = state_38535__$1;
(statearr_38573_39488[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (2))){
var inst_38477 = (state_38535[(13)]);
var _ = (function (){var statearr_38574 = state_38535;
(statearr_38574[(4)] = cljs.core.cons((5),(state_38535[(4)])));

return statearr_38574;
})();
var inst_38477__$1 = bb_web_ds_tools.runtime.webr.get_shelter_class(webr);
var state_38535__$1 = (function (){var statearr_38575 = state_38535;
(statearr_38575[(13)] = inst_38477__$1);

return statearr_38575;
})();
if(cljs.core.truth_(inst_38477__$1)){
var statearr_38576_39489 = state_38535__$1;
(statearr_38576_39489[(1)] = (6));

} else {
var statearr_38577_39490 = state_38535__$1;
(statearr_38577_39490[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (23))){
var inst_38506 = (state_38535[(7)]);
var inst_38509 = cljs.core.ex_data(inst_38506);
var inst_38510 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_38509);
var inst_38511 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_38510,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_38535__$1 = state_38535;
var statearr_38580_39491 = state_38535__$1;
(statearr_38580_39491[(2)] = inst_38511);

(statearr_38580_39491[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (19))){
var inst_38479 = (state_38535[(10)]);
var inst_38503 = bb_web_ds_tools.runtime.webr.init_obj(inst_38479);
var inst_38504 = cljs.core.async.interop.p__GT_c(inst_38503);
var state_38535__$1 = state_38535;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38535__$1,(22),inst_38504);
} else {
if((state_val_38536 === (11))){
var inst_38524 = (state_38535[(2)]);
var state_38535__$1 = state_38535;
var statearr_38583_39492 = state_38535__$1;
(statearr_38583_39492[(2)] = inst_38524);

(statearr_38583_39492[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (9))){
var inst_38479 = (state_38535[(10)]);
var inst_38482 = cljs.core.async.interop.p__GT_c(inst_38479);
var state_38535__$1 = state_38535;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38535__$1,(12),inst_38482);
} else {
if((state_val_38536 === (5))){
var _ = (function (){var statearr_38584 = state_38535;
(statearr_38584[(4)] = cljs.core.rest((state_38535[(4)])));

return statearr_38584;
})();
var state_38535__$1 = state_38535;
var ex38582 = (state_38535__$1[(2)]);
var statearr_38585_39498 = state_38535__$1;
(statearr_38585_39498[(5)] = ex38582);


var statearr_38586_39499 = state_38535__$1;
(statearr_38586_39499[(1)] = (4));

(statearr_38586_39499[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (14))){
var inst_38485 = (state_38535[(14)]);
var state_38535__$1 = state_38535;
var statearr_38587_39500 = state_38535__$1;
(statearr_38587_39500[(2)] = inst_38485);

(statearr_38587_39500[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (26))){
var inst_38506 = (state_38535[(7)]);
var inst_38516 = (function (){throw inst_38506})();
var state_38535__$1 = state_38535;
var statearr_38589_39501 = state_38535__$1;
(statearr_38589_39501[(2)] = inst_38516);

(statearr_38589_39501[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (16))){
var inst_38484 = (state_38535[(12)]);
var inst_38494 = (function (){throw inst_38484})();
var state_38535__$1 = state_38535;
var statearr_38591_39502 = state_38535__$1;
(statearr_38591_39502[(2)] = inst_38494);

(statearr_38591_39502[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (10))){
var inst_38479 = (state_38535[(10)]);
var inst_38499 = inst_38479.init;
var inst_38500 = (inst_38499 == null);
var inst_38501 = cljs.core.not(inst_38500);
var state_38535__$1 = state_38535;
if(inst_38501){
var statearr_38594_39503 = state_38535__$1;
(statearr_38594_39503[(1)] = (19));

} else {
var statearr_38595_39504 = state_38535__$1;
(statearr_38595_39504[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (18))){
var inst_38497 = (state_38535[(2)]);
var state_38535__$1 = state_38535;
var statearr_38596_39505 = state_38535__$1;
(statearr_38596_39505[(2)] = inst_38497);

(statearr_38596_39505[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38536 === (8))){
var inst_38527 = (state_38535[(2)]);
var _ = (function (){var statearr_38597 = state_38535;
(statearr_38597[(4)] = cljs.core.rest((state_38535[(4)])));

return statearr_38597;
})();
var state_38535__$1 = state_38535;
var statearr_38598_39506 = state_38535__$1;
(statearr_38598_39506[(2)] = inst_38527);

(statearr_38598_39506[(1)] = (3));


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
var bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__37295__auto__ = null;
var bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__37295__auto____0 = (function (){
var statearr_38599 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_38599[(0)] = bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__37295__auto__);

(statearr_38599[(1)] = (1));

return statearr_38599;
});
var bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__37295__auto____1 = (function (state_38535){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_38535);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e38600){var ex__37298__auto__ = e38600;
var statearr_38601_39507 = state_38535;
(statearr_38601_39507[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_38535[(4)]))){
var statearr_38602_39508 = state_38535;
(statearr_38602_39508[(1)] = cljs.core.first((state_38535[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__39509 = state_38535;
state_38535 = G__39509;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__37295__auto__ = function(state_38535){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__37295__auto____1.call(this,state_38535);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__37295__auto____0;
bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__37295__auto____1;
return bb_web_ds_tools$runtime$webr$create_shelter_$_state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_38603 = f__37320__auto__();
(statearr_38603[(6)] = c__37319__auto__);

return statearr_38603;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
});
bb_web_ds_tools.runtime.webr.handle_output = (function bb_web_ds_tools$runtime$webr$handle_output(output){
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_38657){
var state_val_38661 = (state_38657[(1)]);
if((state_val_38661 === (7))){
var inst_38652 = (state_38657[(2)]);
var state_38657__$1 = state_38657;
var statearr_38667_39513 = state_38657__$1;
(statearr_38667_39513[(2)] = inst_38652);

(statearr_38667_39513[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38661 === (1))){
var inst_38604 = bb_web_ds_tools.runtime.webr.process_capture_msgs(output);
var state_38657__$1 = state_38657;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38657__$1,(2),inst_38604);
} else {
if((state_val_38661 === (4))){
var inst_38654 = (state_38657[(2)]);
var state_38657__$1 = state_38657;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38657__$1,inst_38654);
} else {
if((state_val_38661 === (15))){
var inst_38629 = (state_38657[(7)]);
var inst_38638 = (state_38657[(8)]);
var inst_38638__$1 = cljs.core.first(inst_38629);
var state_38657__$1 = (function (){var statearr_38672 = state_38657;
(statearr_38672[(8)] = inst_38638__$1);

return statearr_38672;
})();
if(cljs.core.truth_(inst_38638__$1)){
var statearr_38673_39514 = state_38657__$1;
(statearr_38673_39514[(1)] = (17));

} else {
var statearr_38674_39515 = state_38657__$1;
(statearr_38674_39515[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38661 === (13))){
var inst_38650 = (state_38657[(2)]);
var state_38657__$1 = state_38657;
var statearr_38675_39516 = state_38657__$1;
(statearr_38675_39516[(2)] = inst_38650);

(statearr_38675_39516[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38661 === (6))){
var inst_38612 = (state_38657[(9)]);
var inst_38629 = (state_38657[(7)]);
var inst_38629__$1 = cljs.core.seq(inst_38612);
var state_38657__$1 = (function (){var statearr_38676 = state_38657;
(statearr_38676[(7)] = inst_38629__$1);

return statearr_38676;
})();
if(inst_38629__$1){
var statearr_38677_39517 = state_38657__$1;
(statearr_38677_39517[(1)] = (11));

} else {
var statearr_38678_39518 = state_38657__$1;
(statearr_38678_39518[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38661 === (17))){
var inst_38638 = (state_38657[(8)]);
var inst_38640 = bb_web_ds_tools.runtime.webr.portal_submit(inst_38638);
var state_38657__$1 = state_38657;
var statearr_38679_39519 = state_38657__$1;
(statearr_38679_39519[(2)] = inst_38640);

(statearr_38679_39519[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38661 === (3))){
var inst_38615 = (state_38657[(10)]);
var inst_38614 = (state_38657[(11)]);
var inst_38617 = (inst_38615 < inst_38614);
var inst_38618 = inst_38617;
var state_38657__$1 = state_38657;
if(cljs.core.truth_(inst_38618)){
var statearr_38681_39520 = state_38657__$1;
(statearr_38681_39520[(1)] = (5));

} else {
var statearr_38685_39521 = state_38657__$1;
(statearr_38685_39521[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38661 === (12))){
var state_38657__$1 = state_38657;
var statearr_38686_39522 = state_38657__$1;
(statearr_38686_39522[(2)] = null);

(statearr_38686_39522[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38661 === (2))){
var inst_38606 = (state_38657[(2)]);
var inst_38611 = cljs.core.seq(inst_38606);
var inst_38612 = inst_38611;
var inst_38613 = null;
var inst_38614 = (0);
var inst_38615 = (0);
var state_38657__$1 = (function (){var statearr_38689 = state_38657;
(statearr_38689[(9)] = inst_38612);

(statearr_38689[(12)] = inst_38613);

(statearr_38689[(11)] = inst_38614);

(statearr_38689[(10)] = inst_38615);

return statearr_38689;
})();
var statearr_38690_39523 = state_38657__$1;
(statearr_38690_39523[(2)] = null);

(statearr_38690_39523[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38661 === (19))){
var inst_38629 = (state_38657[(7)]);
var inst_38643 = (state_38657[(2)]);
var inst_38644 = cljs.core.next(inst_38629);
var inst_38612 = inst_38644;
var inst_38613 = null;
var inst_38614 = (0);
var inst_38615 = (0);
var state_38657__$1 = (function (){var statearr_38691 = state_38657;
(statearr_38691[(13)] = inst_38643);

(statearr_38691[(9)] = inst_38612);

(statearr_38691[(12)] = inst_38613);

(statearr_38691[(11)] = inst_38614);

(statearr_38691[(10)] = inst_38615);

return statearr_38691;
})();
var statearr_38692_39524 = state_38657__$1;
(statearr_38692_39524[(2)] = null);

(statearr_38692_39524[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38661 === (11))){
var inst_38629 = (state_38657[(7)]);
var inst_38631 = cljs.core.chunked_seq_QMARK_(inst_38629);
var state_38657__$1 = state_38657;
if(inst_38631){
var statearr_38697_39525 = state_38657__$1;
(statearr_38697_39525[(1)] = (14));

} else {
var statearr_38698_39526 = state_38657__$1;
(statearr_38698_39526[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38661 === (9))){
var state_38657__$1 = state_38657;
var statearr_38699_39527 = state_38657__$1;
(statearr_38699_39527[(2)] = null);

(statearr_38699_39527[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38661 === (5))){
var inst_38613 = (state_38657[(12)]);
var inst_38615 = (state_38657[(10)]);
var inst_38620 = (state_38657[(14)]);
var inst_38620__$1 = cljs.core._nth(inst_38613,inst_38615);
var state_38657__$1 = (function (){var statearr_38700 = state_38657;
(statearr_38700[(14)] = inst_38620__$1);

return statearr_38700;
})();
if(cljs.core.truth_(inst_38620__$1)){
var statearr_38701_39528 = state_38657__$1;
(statearr_38701_39528[(1)] = (8));

} else {
var statearr_38702_39529 = state_38657__$1;
(statearr_38702_39529[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38661 === (14))){
var inst_38629 = (state_38657[(7)]);
var inst_38633 = cljs.core.chunk_first(inst_38629);
var inst_38634 = cljs.core.chunk_rest(inst_38629);
var inst_38635 = cljs.core.count(inst_38633);
var inst_38612 = inst_38634;
var inst_38613 = inst_38633;
var inst_38614 = inst_38635;
var inst_38615 = (0);
var state_38657__$1 = (function (){var statearr_38706 = state_38657;
(statearr_38706[(9)] = inst_38612);

(statearr_38706[(12)] = inst_38613);

(statearr_38706[(11)] = inst_38614);

(statearr_38706[(10)] = inst_38615);

return statearr_38706;
})();
var statearr_38707_39530 = state_38657__$1;
(statearr_38707_39530[(2)] = null);

(statearr_38707_39530[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38661 === (16))){
var inst_38647 = (state_38657[(2)]);
var state_38657__$1 = state_38657;
var statearr_38708_39531 = state_38657__$1;
(statearr_38708_39531[(2)] = inst_38647);

(statearr_38708_39531[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38661 === (10))){
var inst_38615 = (state_38657[(10)]);
var inst_38612 = (state_38657[(9)]);
var inst_38613 = (state_38657[(12)]);
var inst_38614 = (state_38657[(11)]);
var inst_38625 = (state_38657[(2)]);
var inst_38626 = (inst_38615 + (1));
var tmp38703 = inst_38614;
var tmp38704 = inst_38613;
var tmp38705 = inst_38612;
var inst_38612__$1 = tmp38705;
var inst_38613__$1 = tmp38704;
var inst_38614__$1 = tmp38703;
var inst_38615__$1 = inst_38626;
var state_38657__$1 = (function (){var statearr_38709 = state_38657;
(statearr_38709[(15)] = inst_38625);

(statearr_38709[(9)] = inst_38612__$1);

(statearr_38709[(12)] = inst_38613__$1);

(statearr_38709[(11)] = inst_38614__$1);

(statearr_38709[(10)] = inst_38615__$1);

return statearr_38709;
})();
var statearr_38710_39532 = state_38657__$1;
(statearr_38710_39532[(2)] = null);

(statearr_38710_39532[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38661 === (18))){
var state_38657__$1 = state_38657;
var statearr_38712_39533 = state_38657__$1;
(statearr_38712_39533[(2)] = null);

(statearr_38712_39533[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38661 === (8))){
var inst_38620 = (state_38657[(14)]);
var inst_38622 = bb_web_ds_tools.runtime.webr.portal_submit(inst_38620);
var state_38657__$1 = state_38657;
var statearr_38714_39534 = state_38657__$1;
(statearr_38714_39534[(2)] = inst_38622);

(statearr_38714_39534[(1)] = (10));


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
var bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__37295__auto__ = null;
var bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__37295__auto____0 = (function (){
var statearr_38717 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_38717[(0)] = bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__37295__auto__);

(statearr_38717[(1)] = (1));

return statearr_38717;
});
var bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__37295__auto____1 = (function (state_38657){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_38657);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e38718){var ex__37298__auto__ = e38718;
var statearr_38719_39535 = state_38657;
(statearr_38719_39535[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_38657[(4)]))){
var statearr_38721_39536 = state_38657;
(statearr_38721_39536[(1)] = cljs.core.first((state_38657[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__39537 = state_38657;
state_38657 = G__39537;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__37295__auto__ = function(state_38657){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__37295__auto____1.call(this,state_38657);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__37295__auto____0;
bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__37295__auto____1;
return bb_web_ds_tools$runtime$webr$handle_output_$_state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_38726 = f__37320__auto__();
(statearr_38726[(6)] = c__37319__auto__);

return statearr_38726;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
});
bb_web_ds_tools.runtime.webr.handle_images = (function bb_web_ds_tools$runtime$webr$handle_images(images,opts){
var webr_settings = cljs.core.get.cljs$core$IFn$_invoke$arity$3(opts,new cljs.core.Keyword(null,"webr","webr",-966893065),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"container-width","container-width",-1461172864),(720),new cljs.core.Keyword(null,"container-height","container-height",-577782714),(800),new cljs.core.Keyword(null,"canvas-scale","canvas-scale",489552110),0.72], null));
var w = new cljs.core.Keyword(null,"container-width","container-width",-1461172864).cljs$core$IFn$_invoke$arity$1(webr_settings);
var h = new cljs.core.Keyword(null,"container-height","container-height",-577782714).cljs$core$IFn$_invoke$arity$1(webr_settings);
var s = new cljs.core.Keyword(null,"canvas-scale","canvas-scale",489552110).cljs$core$IFn$_invoke$arity$1(webr_settings);
var seq__38731 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(images));
var chunk__38732 = null;
var count__38733 = (0);
var i__38734 = (0);
while(true){
if((i__38734 < count__38733)){
var img = chunk__38732.cljs$core$IIndexed$_nth$arity$2(null,i__38734);
var img_w_39538 = bb_web_ds_tools.runtime.webr.get_width(img);
var img_h_39539 = bb_web_ds_tools.runtime.webr.get_height(img);
var scaled_w_39540 = ((img_w_39538 * s) | 0);
var scaled_h_39541 = ((img_h_39539 * s) | 0);
var data_url_39542 = bb_web_ds_tools.runtime.webr.image_bitmap__GT_data_url(img);
var canvas_hiccup_39543 = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"max-width","max-width",-1939924051),w,new cljs.core.Keyword(null,"max-height","max-height",-612563804),h], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"canvas","canvas",-1798817489),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"width","width",-384071477),scaled_w_39540,new cljs.core.Keyword(null,"height","height",1025178622),scaled_h_39541,new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"display","display",242065432),"block",new cljs.core.Keyword(null,"max-width","max-width",-1939924051),"100%",new cljs.core.Keyword(null,"background-image","background-image",-1142314704),(""+"url("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(data_url_39542)+")"),new cljs.core.Keyword(null,"background-size","background-size",-1248630243),"contain",new cljs.core.Keyword(null,"background-repeat","background-repeat",-387201191),"no-repeat"], null)], null)], null)], null);
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),canvas_hiccup_39543,new cljs.core.Keyword("portal.viewer","hiccup","portal.viewer/hiccup",1221547442)], null));


var G__39544 = seq__38731;
var G__39545 = chunk__38732;
var G__39546 = count__38733;
var G__39547 = (i__38734 + (1));
seq__38731 = G__39544;
chunk__38732 = G__39545;
count__38733 = G__39546;
i__38734 = G__39547;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__38731);
if(temp__5825__auto__){
var seq__38731__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38731__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__38731__$1);
var G__39548 = cljs.core.chunk_rest(seq__38731__$1);
var G__39549 = c__5694__auto__;
var G__39550 = cljs.core.count(c__5694__auto__);
var G__39551 = (0);
seq__38731 = G__39548;
chunk__38732 = G__39549;
count__38733 = G__39550;
i__38734 = G__39551;
continue;
} else {
var img = cljs.core.first(seq__38731__$1);
var img_w_39552 = bb_web_ds_tools.runtime.webr.get_width(img);
var img_h_39553 = bb_web_ds_tools.runtime.webr.get_height(img);
var scaled_w_39554 = ((img_w_39552 * s) | 0);
var scaled_h_39555 = ((img_h_39553 * s) | 0);
var data_url_39556 = bb_web_ds_tools.runtime.webr.image_bitmap__GT_data_url(img);
var canvas_hiccup_39557 = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"max-width","max-width",-1939924051),w,new cljs.core.Keyword(null,"max-height","max-height",-612563804),h], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"canvas","canvas",-1798817489),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"width","width",-384071477),scaled_w_39554,new cljs.core.Keyword(null,"height","height",1025178622),scaled_h_39555,new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"display","display",242065432),"block",new cljs.core.Keyword(null,"max-width","max-width",-1939924051),"100%",new cljs.core.Keyword(null,"background-image","background-image",-1142314704),(""+"url("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(data_url_39556)+")"),new cljs.core.Keyword(null,"background-size","background-size",-1248630243),"contain",new cljs.core.Keyword(null,"background-repeat","background-repeat",-387201191),"no-repeat"], null)], null)], null)], null);
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),canvas_hiccup_39557,new cljs.core.Keyword("portal.viewer","hiccup","portal.viewer/hiccup",1221547442)], null));


var G__39558 = cljs.core.next(seq__38731__$1);
var G__39559 = null;
var G__39560 = (0);
var G__39561 = (0);
seq__38731 = G__39558;
chunk__38732 = G__39559;
count__38733 = G__39560;
i__38734 = G__39561;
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
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_38798){
var state_val_38799 = (state_38798[(1)]);
if((state_val_38799 === (7))){
var inst_38760 = (state_38798[(7)]);
var inst_38763 = cljs.core.ex_data(inst_38760);
var inst_38764 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_38763);
var inst_38765 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_38764,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_38798__$1 = state_38798;
var statearr_38804_39563 = state_38798__$1;
(statearr_38804_39563[(2)] = inst_38765);

(statearr_38804_39563[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38799 === (1))){
var state_38798__$1 = state_38798;
var statearr_38805_39564 = state_38798__$1;
(statearr_38805_39564[(2)] = null);

(statearr_38805_39564[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38799 === (4))){
var inst_38743 = (state_38798[(2)]);
var state_38798__$1 = (function (){var statearr_38810 = state_38798;
(statearr_38810[(8)] = inst_38743);

return statearr_38810;
})();
var statearr_38811_39565 = state_38798__$1;
(statearr_38811_39565[(2)] = false);

(statearr_38811_39565[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38799 === (15))){
var inst_38779 = (state_38798[(9)]);
var state_38798__$1 = state_38798;
var statearr_38812_39566 = state_38798__$1;
(statearr_38812_39566[(2)] = inst_38779);

(statearr_38812_39566[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38799 === (13))){
var inst_38778 = (state_38798[(10)]);
var inst_38779 = (state_38798[(9)]);
var inst_38778__$1 = (state_38798[(2)]);
var inst_38779__$1 = (inst_38778__$1 instanceof cljs.core.ExceptionInfo);
var state_38798__$1 = (function (){var statearr_38813 = state_38798;
(statearr_38813[(10)] = inst_38778__$1);

(statearr_38813[(9)] = inst_38779__$1);

return statearr_38813;
})();
if(cljs.core.truth_(inst_38779__$1)){
var statearr_38814_39568 = state_38798__$1;
(statearr_38814_39568[(1)] = (14));

} else {
var statearr_38815_39569 = state_38798__$1;
(statearr_38815_39569[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38799 === (6))){
var inst_38760 = (state_38798[(7)]);
var inst_38761 = (state_38798[(11)]);
var inst_38760__$1 = (state_38798[(2)]);
var inst_38761__$1 = (inst_38760__$1 instanceof cljs.core.ExceptionInfo);
var state_38798__$1 = (function (){var statearr_38816 = state_38798;
(statearr_38816[(7)] = inst_38760__$1);

(statearr_38816[(11)] = inst_38761__$1);

return statearr_38816;
})();
if(cljs.core.truth_(inst_38761__$1)){
var statearr_38817_39570 = state_38798__$1;
(statearr_38817_39570[(1)] = (7));

} else {
var statearr_38818_39572 = state_38798__$1;
(statearr_38818_39572[(1)] = (8));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38799 === (17))){
var inst_38778 = (state_38798[(10)]);
var inst_38788 = (function (){throw inst_38778})();
var state_38798__$1 = state_38798;
var statearr_38819_39573 = state_38798__$1;
(statearr_38819_39573[(2)] = inst_38788);

(statearr_38819_39573[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38799 === (3))){
var inst_38795 = (state_38798[(2)]);
var state_38798__$1 = state_38798;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38798__$1,inst_38795);
} else {
if((state_val_38799 === (12))){
var inst_38773 = (state_38798[(2)]);
var inst_38774 = inst_38773.result;
var inst_38775 = bb_web_ds_tools.runtime.webr.to_js(inst_38774);
var inst_38776 = cljs.core.async.interop.p__GT_c(inst_38775);
var state_38798__$1 = state_38798;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38798__$1,(13),inst_38776);
} else {
if((state_val_38799 === (2))){
var _ = (function (){var statearr_38821 = state_38798;
(statearr_38821[(4)] = cljs.core.cons((5),(state_38798[(4)])));

return statearr_38821;
})();
var inst_38750 = [new cljs.core.Keyword(null,"env","env",-1815813235)];
var inst_38751 = [new cljs.core.Keyword(null,"x","x",2099068185)];
var inst_38752 = [obj];
var inst_38753 = cljs.core.PersistentHashMap.fromArrays(inst_38751,inst_38752);
var inst_38754 = [inst_38753];
var inst_38755 = cljs.core.PersistentHashMap.fromArrays(inst_38750,inst_38754);
var inst_38756 = cljs.core.clj__GT_js(inst_38755);
var inst_38757 = bb_web_ds_tools.runtime.webr.capture_r(shelter,"is.data.frame(x)",inst_38756);
var inst_38758 = cljs.core.async.interop.p__GT_c(inst_38757);
var state_38798__$1 = state_38798;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38798__$1,(6),inst_38758);
} else {
if((state_val_38799 === (19))){
var inst_38791 = (state_38798[(2)]);
var inst_38792 = inst_38791 === true;
var _ = (function (){var statearr_38822 = state_38798;
(statearr_38822[(4)] = cljs.core.rest((state_38798[(4)])));

return statearr_38822;
})();
var state_38798__$1 = state_38798;
var statearr_38823_39574 = state_38798__$1;
(statearr_38823_39574[(2)] = inst_38792);

(statearr_38823_39574[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38799 === (11))){
var inst_38760 = (state_38798[(7)]);
var state_38798__$1 = state_38798;
var statearr_38825_39584 = state_38798__$1;
(statearr_38825_39584[(2)] = inst_38760);

(statearr_38825_39584[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38799 === (9))){
var inst_38768 = (state_38798[(2)]);
var state_38798__$1 = state_38798;
if(cljs.core.truth_(inst_38768)){
var statearr_38827_39585 = state_38798__$1;
(statearr_38827_39585[(1)] = (10));

} else {
var statearr_38828_39586 = state_38798__$1;
(statearr_38828_39586[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38799 === (5))){
var _ = (function (){var statearr_38829 = state_38798;
(statearr_38829[(4)] = cljs.core.rest((state_38798[(4)])));

return statearr_38829;
})();
var state_38798__$1 = state_38798;
var ex38824 = (state_38798__$1[(2)]);
var statearr_38830_39587 = state_38798__$1;
(statearr_38830_39587[(5)] = ex38824);


var statearr_38831_39588 = state_38798__$1;
(statearr_38831_39588[(1)] = (4));

(statearr_38831_39588[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38799 === (14))){
var inst_38778 = (state_38798[(10)]);
var inst_38781 = cljs.core.ex_data(inst_38778);
var inst_38782 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_38781);
var inst_38783 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_38782,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_38798__$1 = state_38798;
var statearr_38832_39593 = state_38798__$1;
(statearr_38832_39593[(2)] = inst_38783);

(statearr_38832_39593[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38799 === (16))){
var inst_38786 = (state_38798[(2)]);
var state_38798__$1 = state_38798;
if(cljs.core.truth_(inst_38786)){
var statearr_38834_39594 = state_38798__$1;
(statearr_38834_39594[(1)] = (17));

} else {
var statearr_38835_39595 = state_38798__$1;
(statearr_38835_39595[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38799 === (10))){
var inst_38760 = (state_38798[(7)]);
var inst_38770 = (function (){throw inst_38760})();
var state_38798__$1 = state_38798;
var statearr_38836_39596 = state_38798__$1;
(statearr_38836_39596[(2)] = inst_38770);

(statearr_38836_39596[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38799 === (18))){
var inst_38778 = (state_38798[(10)]);
var state_38798__$1 = state_38798;
var statearr_38837_39598 = state_38798__$1;
(statearr_38837_39598[(2)] = inst_38778);

(statearr_38837_39598[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38799 === (8))){
var inst_38761 = (state_38798[(11)]);
var state_38798__$1 = state_38798;
var statearr_38838_39599 = state_38798__$1;
(statearr_38838_39599[(2)] = inst_38761);

(statearr_38838_39599[(1)] = (9));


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
var bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__37295__auto__ = null;
var bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__37295__auto____0 = (function (){
var statearr_38839 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_38839[(0)] = bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__37295__auto__);

(statearr_38839[(1)] = (1));

return statearr_38839;
});
var bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__37295__auto____1 = (function (state_38798){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_38798);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e38840){var ex__37298__auto__ = e38840;
var statearr_38841_39600 = state_38798;
(statearr_38841_39600[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_38798[(4)]))){
var statearr_38842_39601 = state_38798;
(statearr_38842_39601[(1)] = cljs.core.first((state_38798[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__39604 = state_38798;
state_38798 = G__39604;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__37295__auto__ = function(state_38798){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__37295__auto____1.call(this,state_38798);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__37295__auto____0;
bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__37295__auto____1;
return bb_web_ds_tools$runtime$webr$is_dataframe_QMARK__$_state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_38843 = f__37320__auto__();
(statearr_38843[(6)] = c__37319__auto__);

return statearr_38843;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
});
bb_web_ds_tools.runtime.webr.handle_result = (function bb_web_ds_tools$runtime$webr$handle_result(shelter,result){
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_38925){
var state_val_38926 = (state_38925[(1)]);
if((state_val_38926 === (7))){
var inst_38859 = result.toD3();
var inst_38860 = cljs.core.async.interop.p__GT_c(inst_38859);
var state_38925__$1 = state_38925;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38925__$1,(10),inst_38860);
} else {
if((state_val_38926 === (20))){
var inst_38882 = (state_38925[(7)]);
var inst_38885 = (state_38925[(8)]);
var inst_38882__$1 = (state_38925[(2)]);
var inst_38885__$1 = (inst_38882__$1 instanceof cljs.core.ExceptionInfo);
var state_38925__$1 = (function (){var statearr_38933 = state_38925;
(statearr_38933[(7)] = inst_38882__$1);

(statearr_38933[(8)] = inst_38885__$1);

return statearr_38933;
})();
if(cljs.core.truth_(inst_38885__$1)){
var statearr_38934_39620 = state_38925__$1;
(statearr_38934_39620[(1)] = (21));

} else {
var statearr_38935_39621 = state_38925__$1;
(statearr_38935_39621[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (27))){
var inst_38903 = (state_38925[(9)]);
var _ = (function (){var statearr_38936 = state_38925;
(statearr_38936[(4)] = cljs.core.cons((30),(state_38925[(4)])));

return statearr_38936;
})();
var inst_38911 = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(inst_38903,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
var ___$1 = (function (){var statearr_38937 = state_38925;
(statearr_38937[(4)] = cljs.core.rest((state_38925[(4)])));

return statearr_38937;
})();
var state_38925__$1 = state_38925;
var statearr_38939_39622 = state_38925__$1;
(statearr_38939_39622[(2)] = inst_38911);

(statearr_38939_39622[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (1))){
var state_38925__$1 = state_38925;
var statearr_38940_39624 = state_38925__$1;
(statearr_38940_39624[(2)] = null);

(statearr_38940_39624[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (24))){
var inst_38882 = (state_38925[(7)]);
var inst_38895 = (function (){throw inst_38882})();
var state_38925__$1 = state_38925;
var statearr_38941_39625 = state_38925__$1;
(statearr_38941_39625[(2)] = inst_38895);

(statearr_38941_39625[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (4))){
var inst_38844 = (state_38925[(2)]);
var inst_38845 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_38846 = (""+"Error processing result: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(inst_38844));
var inst_38847 = [new cljs.core.Keyword(null,"error","error",-978969032),inst_38846];
var inst_38848 = cljs.core.PersistentHashMap.fromArrays(inst_38845,inst_38847);
var inst_38849 = bb_web_ds_tools.runtime.webr.portal_submit(inst_38848);
var state_38925__$1 = state_38925;
var statearr_38942_39626 = state_38925__$1;
(statearr_38942_39626[(2)] = inst_38849);

(statearr_38942_39626[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (15))){
var inst_38862 = (state_38925[(10)]);
var state_38925__$1 = state_38925;
var statearr_38943_39628 = state_38925__$1;
(statearr_38943_39628[(2)] = inst_38862);

(statearr_38943_39628[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (21))){
var inst_38882 = (state_38925[(7)]);
var inst_38888 = cljs.core.ex_data(inst_38882);
var inst_38889 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_38888);
var inst_38890 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_38889,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_38925__$1 = state_38925;
var statearr_38944_39636 = state_38925__$1;
(statearr_38944_39636[(2)] = inst_38890);

(statearr_38944_39636[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (13))){
var inst_38870 = (state_38925[(2)]);
var state_38925__$1 = state_38925;
if(cljs.core.truth_(inst_38870)){
var statearr_38945_39637 = state_38925__$1;
(statearr_38945_39637[(1)] = (14));

} else {
var statearr_38946_39639 = state_38925__$1;
(statearr_38946_39639[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (22))){
var inst_38885 = (state_38925[(8)]);
var state_38925__$1 = state_38925;
var statearr_38947_39640 = state_38925__$1;
(statearr_38947_39640[(2)] = inst_38885);

(statearr_38947_39640[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (29))){
var inst_38904 = (state_38925[(2)]);
var inst_38905 = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(result));
var state_38925__$1 = (function (){var statearr_38948 = state_38925;
(statearr_38948[(11)] = inst_38904);

return statearr_38948;
})();
var statearr_38949_39642 = state_38925__$1;
(statearr_38949_39642[(2)] = inst_38905);

(statearr_38949_39642[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (6))){
var inst_38857 = (state_38925[(2)]);
var state_38925__$1 = state_38925;
if(cljs.core.truth_(inst_38857)){
var statearr_38950_39643 = state_38925__$1;
(statearr_38950_39643[(1)] = (7));

} else {
var statearr_38951_39644 = state_38925__$1;
(statearr_38951_39644[(1)] = (8));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (28))){
var inst_38914 = (state_38925[(2)]);
var inst_38915 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"value","value",305978217)];
var inst_38916 = [new cljs.core.Keyword(null,"result","result",1415092211),inst_38914];
var inst_38917 = cljs.core.PersistentHashMap.fromArrays(inst_38915,inst_38916);
var inst_38918 = bb_web_ds_tools.runtime.webr.portal_submit(inst_38917);
var _ = (function (){var statearr_38952 = state_38925;
(statearr_38952[(4)] = cljs.core.rest((state_38925[(4)])));

return statearr_38952;
})();
var state_38925__$1 = state_38925;
var statearr_38953_39653 = state_38925__$1;
(statearr_38953_39653[(2)] = inst_38918);

(statearr_38953_39653[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (25))){
var inst_38882 = (state_38925[(7)]);
var state_38925__$1 = state_38925;
var statearr_38956_39654 = state_38925__$1;
(statearr_38956_39654[(2)] = inst_38882);

(statearr_38956_39654[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (17))){
var inst_38877 = (state_38925[(12)]);
var inst_38880 = cljs.core.async.interop.p__GT_c(inst_38877);
var state_38925__$1 = state_38925;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38925__$1,(20),inst_38880);
} else {
if((state_val_38926 === (3))){
var inst_38921 = (state_38925[(2)]);
var state_38925__$1 = state_38925;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38925__$1,inst_38921);
} else {
if((state_val_38926 === (12))){
var inst_38863 = (state_38925[(13)]);
var state_38925__$1 = state_38925;
var statearr_38960_39656 = state_38925__$1;
(statearr_38960_39656[(2)] = inst_38863);

(statearr_38960_39656[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (2))){
var _ = (function (){var statearr_38962 = state_38925;
(statearr_38962[(4)] = cljs.core.cons((5),(state_38925[(4)])));

return statearr_38962;
})();
var inst_38855 = bb_web_ds_tools.runtime.webr.is_dataframe_QMARK_(shelter,result);
var state_38925__$1 = state_38925;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38925__$1,(6),inst_38855);
} else {
if((state_val_38926 === (23))){
var inst_38893 = (state_38925[(2)]);
var state_38925__$1 = state_38925;
if(cljs.core.truth_(inst_38893)){
var statearr_38964_39661 = state_38925__$1;
(statearr_38964_39661[(1)] = (24));

} else {
var statearr_38965_39662 = state_38925__$1;
(statearr_38965_39662[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (19))){
var inst_38901 = (state_38925[(2)]);
var state_38925__$1 = state_38925;
var statearr_38966_39663 = state_38925__$1;
(statearr_38966_39663[(2)] = inst_38901);

(statearr_38966_39663[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (11))){
var inst_38862 = (state_38925[(10)]);
var inst_38865 = cljs.core.ex_data(inst_38862);
var inst_38866 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_38865);
var inst_38867 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_38866,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_38925__$1 = state_38925;
var statearr_38969_39666 = state_38925__$1;
(statearr_38969_39666[(2)] = inst_38867);

(statearr_38969_39666[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (9))){
var inst_38903 = (state_38925[(2)]);
var state_38925__$1 = (function (){var statearr_38972 = state_38925;
(statearr_38972[(9)] = inst_38903);

return statearr_38972;
})();
var statearr_38973_39667 = state_38925__$1;
(statearr_38973_39667[(2)] = null);

(statearr_38973_39667[(1)] = (27));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (5))){
var _ = (function (){var statearr_38974 = state_38925;
(statearr_38974[(4)] = cljs.core.rest((state_38925[(4)])));

return statearr_38974;
})();
var state_38925__$1 = state_38925;
var ex38967 = (state_38925__$1[(2)]);
var statearr_38975_39668 = state_38925__$1;
(statearr_38975_39668[(5)] = ex38967);


var statearr_38976_39669 = state_38925__$1;
(statearr_38976_39669[(1)] = (4));

(statearr_38976_39669[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (14))){
var inst_38862 = (state_38925[(10)]);
var inst_38872 = (function (){throw inst_38862})();
var state_38925__$1 = state_38925;
var statearr_38977_39671 = state_38925__$1;
(statearr_38977_39671[(2)] = inst_38872);

(statearr_38977_39671[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (26))){
var inst_38898 = (state_38925[(2)]);
var state_38925__$1 = state_38925;
var statearr_38979_39680 = state_38925__$1;
(statearr_38979_39680[(2)] = inst_38898);

(statearr_38979_39680[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (16))){
var inst_38875 = (state_38925[(2)]);
var state_38925__$1 = state_38925;
var statearr_38980_39681 = state_38925__$1;
(statearr_38980_39681[(2)] = inst_38875);

(statearr_38980_39681[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (30))){
var _ = (function (){var statearr_38981 = state_38925;
(statearr_38981[(4)] = cljs.core.rest((state_38925[(4)])));

return statearr_38981;
})();
var state_38925__$1 = state_38925;
var ex38978 = (state_38925__$1[(2)]);
var statearr_38982_39684 = state_38925__$1;
(statearr_38982_39684[(5)] = ex38978);


if((ex38978 instanceof Error)){
var statearr_38983_39685 = state_38925__$1;
(statearr_38983_39685[(1)] = (29));

(statearr_38983_39685[(5)] = null);

} else {
throw ex38978;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (10))){
var inst_38862 = (state_38925[(10)]);
var inst_38863 = (state_38925[(13)]);
var inst_38862__$1 = (state_38925[(2)]);
var inst_38863__$1 = (inst_38862__$1 instanceof cljs.core.ExceptionInfo);
var state_38925__$1 = (function (){var statearr_38984 = state_38925;
(statearr_38984[(10)] = inst_38862__$1);

(statearr_38984[(13)] = inst_38863__$1);

return statearr_38984;
})();
if(cljs.core.truth_(inst_38863__$1)){
var statearr_38985_39686 = state_38925__$1;
(statearr_38985_39686[(1)] = (11));

} else {
var statearr_38986_39687 = state_38925__$1;
(statearr_38986_39687[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (18))){
var inst_38877 = (state_38925[(12)]);
var state_38925__$1 = state_38925;
var statearr_38987_39688 = state_38925__$1;
(statearr_38987_39688[(2)] = inst_38877);

(statearr_38987_39688[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38926 === (8))){
var inst_38877 = (state_38925[(12)]);
var inst_38877__$1 = bb_web_ds_tools.runtime.webr.to_js(result);
var inst_38878 = (inst_38877__$1 instanceof Promise);
var state_38925__$1 = (function (){var statearr_38988 = state_38925;
(statearr_38988[(12)] = inst_38877__$1);

return statearr_38988;
})();
if(cljs.core.truth_(inst_38878)){
var statearr_38989_39691 = state_38925__$1;
(statearr_38989_39691[(1)] = (17));

} else {
var statearr_38990_39692 = state_38925__$1;
(statearr_38990_39692[(1)] = (18));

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
var bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__37295__auto__ = null;
var bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__37295__auto____0 = (function (){
var statearr_38991 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_38991[(0)] = bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__37295__auto__);

(statearr_38991[(1)] = (1));

return statearr_38991;
});
var bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__37295__auto____1 = (function (state_38925){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_38925);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e38992){var ex__37298__auto__ = e38992;
var statearr_38993_39693 = state_38925;
(statearr_38993_39693[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_38925[(4)]))){
var statearr_38994_39694 = state_38925;
(statearr_38994_39694[(1)] = cljs.core.first((state_38925[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__39695 = state_38925;
state_38925 = G__39695;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__37295__auto__ = function(state_38925){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__37295__auto____1.call(this,state_38925);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__37295__auto____0;
bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__37295__auto____1;
return bb_web_ds_tools$runtime$webr$handle_result_$_state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_38995 = f__37320__auto__();
(statearr_38995[(6)] = c__37319__auto__);

return statearr_38995;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
});
bb_web_ds_tools.runtime.webr.handle_error = (function bb_web_ds_tools$runtime$webr$handle_error(webr,shelter,e){
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_39020){
var state_val_39021 = (state_39020[(1)]);
if((state_val_39021 === (7))){
var inst_39009 = (state_39020[(7)]);
var inst_39009__$1 = (state_39020[(2)]);
var inst_39010 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var state_39020__$1 = (function (){var statearr_39022 = state_39020;
(statearr_39022[(7)] = inst_39009__$1);

(statearr_39022[(8)] = inst_39010);

return statearr_39022;
})();
if(cljs.core.truth_(inst_39009__$1)){
var statearr_39023_39696 = state_39020__$1;
(statearr_39023_39696[(1)] = (9));

} else {
var statearr_39024_39700 = state_39020__$1;
(statearr_39024_39700[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39021 === (1))){
var inst_38996 = (state_39020[(9)]);
var inst_38996__$1 = cljs.core.object_QMARK_(e);
var state_39020__$1 = (function (){var statearr_39025 = state_39020;
(statearr_39025[(9)] = inst_38996__$1);

return statearr_39025;
})();
if(inst_38996__$1){
var statearr_39026_39703 = state_39020__$1;
(statearr_39026_39703[(1)] = (2));

} else {
var statearr_39027_39704 = state_39020__$1;
(statearr_39027_39704[(1)] = (3));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39021 === (4))){
var inst_39002 = (state_39020[(2)]);
var state_39020__$1 = state_39020;
if(cljs.core.truth_(inst_39002)){
var statearr_39028_39705 = state_39020__$1;
(statearr_39028_39705[(1)] = (5));

} else {
var statearr_39029_39706 = state_39020__$1;
(statearr_39029_39706[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39021 === (6))){
var state_39020__$1 = state_39020;
var statearr_39030_39707 = state_39020__$1;
(statearr_39030_39707[(2)] = null);

(statearr_39030_39707[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39021 === (3))){
var inst_38996 = (state_39020[(9)]);
var state_39020__$1 = state_39020;
var statearr_39031_39708 = state_39020__$1;
(statearr_39031_39708[(2)] = inst_38996);

(statearr_39031_39708[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39021 === (2))){
var inst_38998 = e.message;
var inst_38999 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_38998,"Promise error");
var state_39020__$1 = state_39020;
var statearr_39032_39709 = state_39020__$1;
(statearr_39032_39709[(2)] = inst_38999);

(statearr_39032_39709[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39021 === (11))){
var inst_39010 = (state_39020[(8)]);
var inst_39015 = (state_39020[(2)]);
var inst_39016 = [new cljs.core.Keyword(null,"error","error",-978969032),inst_39015];
var inst_39017 = cljs.core.PersistentHashMap.fromArrays(inst_39010,inst_39016);
var inst_39018 = bb_web_ds_tools.runtime.webr.portal_submit(inst_39017);
var state_39020__$1 = state_39020;
return cljs.core.async.impl.ioc_helpers.return_chan(state_39020__$1,inst_39018);
} else {
if((state_val_39021 === (9))){
var inst_39009 = (state_39020[(7)]);
var state_39020__$1 = state_39020;
var statearr_39033_39710 = state_39020__$1;
(statearr_39033_39710[(2)] = inst_39009);

(statearr_39033_39710[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39021 === (5))){
var inst_39004 = bb_web_ds_tools.runtime.webr.attempt_print_error(webr,shelter,e);
var state_39020__$1 = state_39020;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_39020__$1,(8),inst_39004);
} else {
if((state_val_39021 === (10))){
var inst_39013 = bb_web_ds_tools.runtime.webr.get_error_details(e);
var state_39020__$1 = state_39020;
var statearr_39034_39711 = state_39020__$1;
(statearr_39034_39711[(2)] = inst_39013);

(statearr_39034_39711[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39021 === (8))){
var inst_39006 = (state_39020[(2)]);
var state_39020__$1 = state_39020;
var statearr_39035_39712 = state_39020__$1;
(statearr_39035_39712[(2)] = inst_39006);

(statearr_39035_39712[(1)] = (7));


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
var bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__37295__auto__ = null;
var bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__37295__auto____0 = (function (){
var statearr_39036 = [null,null,null,null,null,null,null,null,null,null];
(statearr_39036[(0)] = bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__37295__auto__);

(statearr_39036[(1)] = (1));

return statearr_39036;
});
var bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__37295__auto____1 = (function (state_39020){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_39020);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e39037){var ex__37298__auto__ = e39037;
var statearr_39038_39714 = state_39020;
(statearr_39038_39714[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_39020[(4)]))){
var statearr_39039_39715 = state_39020;
(statearr_39039_39715[(1)] = cljs.core.first((state_39020[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__39719 = state_39020;
state_39020 = G__39719;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__37295__auto__ = function(state_39020){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__37295__auto____1.call(this,state_39020);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__37295__auto____0;
bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__37295__auto____1;
return bb_web_ds_tools$runtime$webr$handle_error_$_state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_39040 = f__37320__auto__();
(statearr_39040[(6)] = c__37319__auto__);

return statearr_39040;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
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
var len__5897__auto___39720 = arguments.length;
var i__5898__auto___39722 = (0);
while(true){
if((i__5898__auto___39722 < len__5897__auto___39720)){
args__5903__auto__.push((arguments[i__5898__auto___39722]));

var G__39724 = (i__5898__auto___39722 + (1));
i__5898__auto___39722 = G__39724;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.runtime.webr.eval_in_main.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.runtime.webr.eval_in_main.cljs$core$IFn$_invoke$arity$variadic = (function (code,p__39043){
var vec__39044 = p__39043;
var opts = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39044,(0),null);
if(cljs.core.truth_(cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance))){
var c__37319__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_39118){
var state_val_39119 = (state_39118[(1)]);
if((state_val_39119 === (7))){
var inst_39109 = (state_39118[(2)]);
var state_39118__$1 = state_39118;
var statearr_39120_39727 = state_39118__$1;
(statearr_39120_39727[(2)] = inst_39109);

(statearr_39120_39727[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39119 === (20))){
var inst_39106 = (state_39118[(2)]);
var _ = (function (){var statearr_39121 = state_39118;
(statearr_39121[(4)] = cljs.core.rest((state_39118[(4)])));

return statearr_39121;
})();
var state_39118__$1 = state_39118;
var statearr_39122_39728 = state_39118__$1;
(statearr_39122_39728[(2)] = inst_39106);

(statearr_39122_39728[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39119 === (1))){
var inst_39047 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_39048 = [new cljs.core.Keyword(null,"code","code",1586293142),code];
var inst_39049 = cljs.core.PersistentHashMap.fromArrays(inst_39047,inst_39048);
var inst_39050 = bb_web_ds_tools.runtime.webr.portal_submit(inst_39049);
var inst_39051 = cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance);
var inst_39052 = bb_web_ds_tools.runtime.webr.create_shelter(inst_39051);
var state_39118__$1 = (function (){var statearr_39123 = state_39118;
(statearr_39123[(7)] = inst_39050);

return statearr_39123;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_39118__$1,(2),inst_39052);
} else {
if((state_val_39119 === (4))){
var inst_39111 = [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"text","text",-1790561697)];
var inst_39112 = [new cljs.core.Keyword(null,"error","error",-978969032),"Failed to create shelter"];
var inst_39113 = cljs.core.PersistentHashMap.fromArrays(inst_39111,inst_39112);
var inst_39114 = bb_web_ds_tools.runtime.webr.portal_submit(inst_39113);
var state_39118__$1 = state_39118;
var statearr_39124_39731 = state_39118__$1;
(statearr_39124_39731[(2)] = inst_39114);

(statearr_39124_39731[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39119 === (15))){
var inst_39090 = (state_39118[(2)]);
var state_39118__$1 = state_39118;
if(cljs.core.truth_(inst_39090)){
var statearr_39125_39732 = state_39118__$1;
(statearr_39125_39732[(1)] = (16));

} else {
var statearr_39126_39733 = state_39118__$1;
(statearr_39126_39733[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39119 === (13))){
var inst_39082 = (state_39118[(8)]);
var inst_39085 = cljs.core.ex_data(inst_39082);
var inst_39086 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(inst_39085);
var inst_39087 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_39086,new cljs.core.Keyword(null,"promise-error","promise-error",-90673560));
var state_39118__$1 = state_39118;
var statearr_39127_39734 = state_39118__$1;
(statearr_39127_39734[(2)] = inst_39087);

(statearr_39127_39734[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39119 === (6))){
var inst_39054 = (state_39118[(9)]);
var _ = (function (){var statearr_39128 = state_39118;
(statearr_39128[(4)] = cljs.core.cons((8),(state_39118[(4)])));

return statearr_39128;
})();
var ___$1 = (function (){var statearr_39129 = state_39118;
(statearr_39129[(4)] = cljs.core.cons((11),(state_39118[(4)])));

return statearr_39129;
})();
var inst_39075 = [new cljs.core.Keyword(null,"autoprint","autoprint",-1117415561)];
var inst_39076 = [true];
var inst_39077 = cljs.core.PersistentHashMap.fromArrays(inst_39075,inst_39076);
var inst_39078 = cljs.core.clj__GT_js(inst_39077);
var inst_39079 = bb_web_ds_tools.runtime.webr.capture_r(inst_39054,code,inst_39078);
var inst_39080 = cljs.core.async.interop.p__GT_c(inst_39079);
var state_39118__$1 = state_39118;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_39118__$1,(12),inst_39080);
} else {
if((state_val_39119 === (17))){
var inst_39082 = (state_39118[(8)]);
var state_39118__$1 = state_39118;
var statearr_39130_39738 = state_39118__$1;
(statearr_39130_39738[(2)] = inst_39082);

(statearr_39130_39738[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39119 === (3))){
var state_39118__$1 = state_39118;
var statearr_39131_39739 = state_39118__$1;
(statearr_39131_39739[(2)] = null);

(statearr_39131_39739[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39119 === (12))){
var inst_39082 = (state_39118[(8)]);
var inst_39083 = (state_39118[(10)]);
var inst_39082__$1 = (state_39118[(2)]);
var inst_39083__$1 = (inst_39082__$1 instanceof cljs.core.ExceptionInfo);
var state_39118__$1 = (function (){var statearr_39132 = state_39118;
(statearr_39132[(8)] = inst_39082__$1);

(statearr_39132[(10)] = inst_39083__$1);

return statearr_39132;
})();
if(cljs.core.truth_(inst_39083__$1)){
var statearr_39133_39740 = state_39118__$1;
(statearr_39133_39740[(1)] = (13));

} else {
var statearr_39134_39741 = state_39118__$1;
(statearr_39134_39741[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39119 === (2))){
var inst_39054 = (state_39118[(9)]);
var inst_39054__$1 = (state_39118[(2)]);
var state_39118__$1 = (function (){var statearr_39136 = state_39118;
(statearr_39136[(9)] = inst_39054__$1);

return statearr_39136;
})();
if(cljs.core.truth_(inst_39054__$1)){
var statearr_39137_39746 = state_39118__$1;
(statearr_39137_39746[(1)] = (3));

} else {
var statearr_39138_39747 = state_39118__$1;
(statearr_39138_39747[(1)] = (4));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39119 === (19))){
var inst_39098 = (state_39118[(11)]);
var inst_39054 = (state_39118[(9)]);
var inst_39099 = (state_39118[(12)]);
var inst_39102 = (state_39118[(2)]);
var inst_39103 = bb_web_ds_tools.runtime.webr.handle_images(inst_39098,opts);
var inst_39104 = bb_web_ds_tools.runtime.webr.handle_result(inst_39054,inst_39099);
var state_39118__$1 = (function (){var statearr_39139 = state_39118;
(statearr_39139[(13)] = inst_39102);

(statearr_39139[(14)] = inst_39103);

return statearr_39139;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_39118__$1,(20),inst_39104);
} else {
if((state_val_39119 === (11))){
var _ = (function (){var statearr_39140 = state_39118;
(statearr_39140[(4)] = cljs.core.rest((state_39118[(4)])));

return statearr_39140;
})();
var state_39118__$1 = state_39118;
var ex39135 = (state_39118__$1[(2)]);
var statearr_39141_39751 = state_39118__$1;
(statearr_39141_39751[(5)] = ex39135);


var statearr_39142_39752 = state_39118__$1;
(statearr_39142_39752[(1)] = (9));

(statearr_39142_39752[(5)] = null);



return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39119 === (9))){
var inst_39054 = (state_39118[(9)]);
var inst_39061 = (state_39118[(2)]);
var inst_39062 = cljs.core.deref(bb_web_ds_tools.runtime.webr.webr_instance);
var inst_39063 = bb_web_ds_tools.runtime.webr.handle_error(inst_39062,inst_39054,inst_39061);
var state_39118__$1 = state_39118;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_39118__$1,(10),inst_39063);
} else {
if((state_val_39119 === (5))){
var inst_39116 = (state_39118[(2)]);
var state_39118__$1 = state_39118;
return cljs.core.async.impl.ioc_helpers.return_chan(state_39118__$1,inst_39116);
} else {
if((state_val_39119 === (14))){
var inst_39083 = (state_39118[(10)]);
var state_39118__$1 = state_39118;
var statearr_39143_39756 = state_39118__$1;
(statearr_39143_39756[(2)] = inst_39083);

(statearr_39143_39756[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39119 === (16))){
var inst_39082 = (state_39118[(8)]);
var inst_39092 = (function (){throw inst_39082})();
var state_39118__$1 = state_39118;
var statearr_39144_39757 = state_39118__$1;
(statearr_39144_39757[(2)] = inst_39092);

(statearr_39144_39757[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39119 === (10))){
var inst_39065 = (state_39118[(2)]);
var state_39118__$1 = state_39118;
var statearr_39145_39758 = state_39118__$1;
(statearr_39145_39758[(2)] = inst_39065);

(statearr_39145_39758[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39119 === (18))){
var inst_39095 = (state_39118[(2)]);
var inst_39096 = bb_web_ds_tools.runtime.webr.get_result_props(inst_39095);
var inst_39097 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_39096,(0),null);
var inst_39098 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_39096,(1),null);
var inst_39099 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_39096,(2),null);
var inst_39100 = bb_web_ds_tools.runtime.webr.handle_output(inst_39097);
var state_39118__$1 = (function (){var statearr_39146 = state_39118;
(statearr_39146[(11)] = inst_39098);

(statearr_39146[(12)] = inst_39099);

return statearr_39146;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_39118__$1,(19),inst_39100);
} else {
if((state_val_39119 === (8))){
var inst_39054 = (state_39118[(9)]);
var _ = (function (){var statearr_39147 = state_39118;
(statearr_39147[(4)] = cljs.core.rest((state_39118[(4)])));

return statearr_39147;
})();
var inst_39057 = (state_39118[(2)]);
var inst_39058 = bb_web_ds_tools.runtime.webr.purge_shelter(inst_39054);
var ___$1 = (function (){var temp__5825__auto__ = (state_39118[(5)]);
if(cljs.core.truth_(temp__5825__auto__)){
var e__36527__auto__ = temp__5825__auto__;
throw e__36527__auto__;
} else {
return null;
}
})();
var state_39118__$1 = (function (){var statearr_39148 = state_39118;
(statearr_39148[(15)] = inst_39058);

return statearr_39148;
})();
var statearr_39149_39761 = state_39118__$1;
(statearr_39149_39761[(2)] = inst_39057);

(statearr_39149_39761[(1)] = (7));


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
var bb_web_ds_tools$runtime$webr$state_machine__37295__auto__ = null;
var bb_web_ds_tools$runtime$webr$state_machine__37295__auto____0 = (function (){
var statearr_39150 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_39150[(0)] = bb_web_ds_tools$runtime$webr$state_machine__37295__auto__);

(statearr_39150[(1)] = (1));

return statearr_39150;
});
var bb_web_ds_tools$runtime$webr$state_machine__37295__auto____1 = (function (state_39118){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_39118);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e39151){var ex__37298__auto__ = e39151;
var statearr_39152_39762 = state_39118;
(statearr_39152_39762[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_39118[(4)]))){
var statearr_39153_39763 = state_39118;
(statearr_39153_39763[(1)] = cljs.core.first((state_39118[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__39764 = state_39118;
state_39118 = G__39764;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$runtime$webr$state_machine__37295__auto__ = function(state_39118){
switch(arguments.length){
case 0:
return bb_web_ds_tools$runtime$webr$state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$runtime$webr$state_machine__37295__auto____1.call(this,state_39118);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$runtime$webr$state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$runtime$webr$state_machine__37295__auto____0;
bb_web_ds_tools$runtime$webr$state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$runtime$webr$state_machine__37295__auto____1;
return bb_web_ds_tools$runtime$webr$state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_39154 = f__37320__auto__();
(statearr_39154[(6)] = c__37319__auto__);

return statearr_39154;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));

return c__37319__auto__;
} else {
return bb_web_ds_tools.runtime.webr.portal_submit(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"text","text",-1790561697),"WebR not loaded"], null));
}
}));

(bb_web_ds_tools.runtime.webr.eval_in_main.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.runtime.webr.eval_in_main.cljs$lang$applyTo = (function (seq39041){
var G__39042 = cljs.core.first(seq39041);
var seq39041__$1 = cljs.core.next(seq39041);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__39042,seq39041__$1);
}));


//# sourceMappingURL=bb_web_ds_tools.runtime.webr.js.map
