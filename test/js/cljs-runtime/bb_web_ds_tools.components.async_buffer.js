import "./cljs_env.js";
import "./cljs.core.js";
import "./cljs.core.async.js";
goog.provide('bb_web_ds_tools.components.async_buffer');
/**
 * Creates a buffered message processor.
 * Arguments:
 * - `input-chan`: Channel to read messages from.
 * - `flush-interval-ms`: (Optional) Interval in ms to auto-flush after the first message arrives.
 * - `on-flush`: Function called with a vector of buffered messages.
 * 
 * Returns:
 * - A function that, when called, triggers a manual flush.
 * 
 */
bb_web_ds_tools.components.async_buffer.create = (function bb_web_ds_tools$components$async_buffer$create(p__60172){
var map__60173 = p__60172;
var map__60173__$1 = cljs.core.__destructure_map(map__60173);
var input_chan = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60173__$1,new cljs.core.Keyword(null,"input-chan","input-chan",-1487255360));
var flush_interval_ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60173__$1,new cljs.core.Keyword(null,"flush-interval-ms","flush-interval-ms",825614360));
var on_flush = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60173__$1,new cljs.core.Keyword(null,"on-flush","on-flush",1802855488));
var flush_ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();
var c__51332__auto___60315 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51333__auto__ = (function (){var switch__51259__auto__ = (function (state_60259){
var state_val_60260 = (state_60259[(1)]);
if((state_val_60260 === (7))){
var inst_60197 = (state_60259[(7)]);
var inst_60193 = (state_60259[(8)]);
var inst_60191 = (state_60259[(2)]);
var inst_60192 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_60191,(0),null);
var inst_60193__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_60191,(1),null);
var inst_60197__$1 = cljs.core._EQ_;
var inst_60198 = (inst_60197__$1.cljs$core$IFn$_invoke$arity$2 ? inst_60197__$1.cljs$core$IFn$_invoke$arity$2(input_chan,inst_60193__$1) : inst_60197__$1.call(null,input_chan,inst_60193__$1));
var state_60259__$1 = (function (){var statearr_60261 = state_60259;
(statearr_60261[(9)] = inst_60192);

(statearr_60261[(8)] = inst_60193__$1);

(statearr_60261[(7)] = inst_60197__$1);

return statearr_60261;
})();
if(cljs.core.truth_(inst_60198)){
var statearr_60262_60316 = state_60259__$1;
(statearr_60262_60316[(1)] = (8));

} else {
var statearr_60263_60317 = state_60259__$1;
(statearr_60263_60317[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (20))){
var inst_60217 = cljs.core.async.timeout(flush_interval_ms);
var state_60259__$1 = state_60259;
var statearr_60264_60318 = state_60259__$1;
(statearr_60264_60318[(2)] = inst_60217);

(statearr_60264_60318[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (27))){
var state_60259__$1 = state_60259;
var statearr_60265_60319 = state_60259__$1;
(statearr_60265_60319[(2)] = null);

(statearr_60265_60319[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (1))){
var inst_60174 = cljs.core.PersistentVector.EMPTY;
var inst_60175 = inst_60174;
var inst_60176 = null;
var state_60259__$1 = (function (){var statearr_60266 = state_60259;
(statearr_60266[(10)] = inst_60175);

(statearr_60266[(11)] = inst_60176);

return statearr_60266;
})();
var statearr_60267_60320 = state_60259__$1;
(statearr_60267_60320[(2)] = null);

(statearr_60267_60320[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (24))){
var inst_60197 = (state_60259[(7)]);
var inst_60176 = (state_60259[(11)]);
var inst_60193 = (state_60259[(8)]);
var inst_60236 = (inst_60197.cljs$core$IFn$_invoke$arity$2 ? inst_60197.cljs$core$IFn$_invoke$arity$2(inst_60176,inst_60193) : inst_60197.call(null,inst_60176,inst_60193));
var state_60259__$1 = state_60259;
if(cljs.core.truth_(inst_60236)){
var statearr_60268_60321 = state_60259__$1;
(statearr_60268_60321[(1)] = (29));

} else {
var statearr_60269_60322 = state_60259__$1;
(statearr_60269_60322[(1)] = (30));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (4))){
var inst_60184 = (state_60259[(12)]);
var inst_60176 = (state_60259[(11)]);
var inst_60186 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(inst_60184,inst_60176);
var state_60259__$1 = state_60259;
var statearr_60270_60323 = state_60259__$1;
(statearr_60270_60323[(2)] = inst_60186);

(statearr_60270_60323[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (15))){
var state_60259__$1 = state_60259;
var statearr_60271_60324 = state_60259__$1;
(statearr_60271_60324[(2)] = null);

(statearr_60271_60324[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (21))){
var inst_60176 = (state_60259[(11)]);
var state_60259__$1 = state_60259;
var statearr_60272_60325 = state_60259__$1;
(statearr_60272_60325[(2)] = inst_60176);

(statearr_60272_60325[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (31))){
var inst_60251 = (state_60259[(2)]);
var state_60259__$1 = state_60259;
var statearr_60273_60326 = state_60259__$1;
(statearr_60273_60326[(2)] = inst_60251);

(statearr_60273_60326[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (32))){
var inst_60175 = (state_60259[(10)]);
var inst_60240 = (on_flush.cljs$core$IFn$_invoke$arity$1 ? on_flush.cljs$core$IFn$_invoke$arity$1(inst_60175) : on_flush.call(null,inst_60175));
var state_60259__$1 = state_60259;
var statearr_60274_60327 = state_60259__$1;
(statearr_60274_60327[(2)] = inst_60240);

(statearr_60274_60327[(1)] = (34));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (33))){
var state_60259__$1 = state_60259;
var statearr_60275_60328 = state_60259__$1;
(statearr_60275_60328[(2)] = null);

(statearr_60275_60328[(1)] = (34));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (13))){
var inst_60223 = (state_60259[(2)]);
var state_60259__$1 = state_60259;
var statearr_60276_60329 = state_60259__$1;
(statearr_60276_60329[(2)] = inst_60223);

(statearr_60276_60329[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (22))){
var inst_60209 = (state_60259[(13)]);
var inst_60220 = (state_60259[(2)]);
var inst_60175 = inst_60209;
var inst_60176 = inst_60220;
var state_60259__$1 = (function (){var statearr_60277 = state_60259;
(statearr_60277[(10)] = inst_60175);

(statearr_60277[(11)] = inst_60176);

return statearr_60277;
})();
var statearr_60278_60330 = state_60259__$1;
(statearr_60278_60330[(2)] = null);

(statearr_60278_60330[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (29))){
var inst_60175 = (state_60259[(10)]);
var inst_60238 = cljs.core.seq(inst_60175);
var state_60259__$1 = state_60259;
if(inst_60238){
var statearr_60279_60331 = state_60259__$1;
(statearr_60279_60331[(1)] = (32));

} else {
var statearr_60280_60332 = state_60259__$1;
(statearr_60280_60332[(1)] = (33));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (6))){
var inst_60189 = (state_60259[(2)]);
var state_60259__$1 = state_60259;
return cljs.core.async.ioc_alts_BANG_(state_60259__$1,(7),inst_60189);
} else {
if((state_val_60260 === (28))){
var inst_60232 = (state_60259[(2)]);
var inst_60233 = cljs.core.PersistentVector.EMPTY;
var inst_60175 = inst_60233;
var inst_60176 = null;
var state_60259__$1 = (function (){var statearr_60281 = state_60259;
(statearr_60281[(14)] = inst_60232);

(statearr_60281[(10)] = inst_60175);

(statearr_60281[(11)] = inst_60176);

return statearr_60281;
})();
var statearr_60282_60333 = state_60259__$1;
(statearr_60282_60333[(2)] = null);

(statearr_60282_60333[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (25))){
var inst_60253 = (state_60259[(2)]);
var state_60259__$1 = state_60259;
var statearr_60283_60334 = state_60259__$1;
(statearr_60283_60334[(2)] = inst_60253);

(statearr_60283_60334[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (34))){
var inst_60243 = (state_60259[(2)]);
var inst_60244 = cljs.core.PersistentVector.EMPTY;
var inst_60175 = inst_60244;
var inst_60176 = null;
var state_60259__$1 = (function (){var statearr_60284 = state_60259;
(statearr_60284[(15)] = inst_60243);

(statearr_60284[(10)] = inst_60175);

(statearr_60284[(11)] = inst_60176);

return statearr_60284;
})();
var statearr_60285_60335 = state_60259__$1;
(statearr_60285_60335[(2)] = null);

(statearr_60285_60335[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (17))){
var inst_60176 = (state_60259[(11)]);
var inst_60212 = (inst_60176 == null);
var state_60259__$1 = state_60259;
var statearr_60286_60336 = state_60259__$1;
(statearr_60286_60336[(2)] = inst_60212);

(statearr_60286_60336[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (3))){
var inst_60257 = (state_60259[(2)]);
var state_60259__$1 = state_60259;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60259__$1,inst_60257);
} else {
if((state_val_60260 === (12))){
var inst_60175 = (state_60259[(10)]);
var inst_60192 = (state_60259[(9)]);
var inst_60210 = (state_60259[(16)]);
var inst_60209 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(inst_60175,inst_60192);
var inst_60210__$1 = flush_interval_ms;
var state_60259__$1 = (function (){var statearr_60287 = state_60259;
(statearr_60287[(13)] = inst_60209);

(statearr_60287[(16)] = inst_60210__$1);

return statearr_60287;
})();
if(cljs.core.truth_(inst_60210__$1)){
var statearr_60288_60337 = state_60259__$1;
(statearr_60288_60337[(1)] = (17));

} else {
var statearr_60289_60338 = state_60259__$1;
(statearr_60289_60338[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (2))){
var inst_60176 = (state_60259[(11)]);
var inst_60182 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_60183 = [input_chan,flush_ch];
var inst_60184 = (new cljs.core.PersistentVector(null,2,(5),inst_60182,inst_60183,null));
var state_60259__$1 = (function (){var statearr_60290 = state_60259;
(statearr_60290[(12)] = inst_60184);

return statearr_60290;
})();
if(cljs.core.truth_(inst_60176)){
var statearr_60291_60339 = state_60259__$1;
(statearr_60291_60339[(1)] = (4));

} else {
var statearr_60292_60340 = state_60259__$1;
(statearr_60292_60340[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (23))){
var inst_60175 = (state_60259[(10)]);
var inst_60227 = cljs.core.seq(inst_60175);
var state_60259__$1 = state_60259;
if(inst_60227){
var statearr_60293_60341 = state_60259__$1;
(statearr_60293_60341[(1)] = (26));

} else {
var statearr_60294_60342 = state_60259__$1;
(statearr_60294_60342[(1)] = (27));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (19))){
var inst_60215 = (state_60259[(2)]);
var state_60259__$1 = state_60259;
if(cljs.core.truth_(inst_60215)){
var statearr_60295_60343 = state_60259__$1;
(statearr_60295_60343[(1)] = (20));

} else {
var statearr_60296_60344 = state_60259__$1;
(statearr_60296_60344[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (11))){
var inst_60175 = (state_60259[(10)]);
var inst_60202 = cljs.core.seq(inst_60175);
var state_60259__$1 = state_60259;
if(inst_60202){
var statearr_60297_60345 = state_60259__$1;
(statearr_60297_60345[(1)] = (14));

} else {
var statearr_60298_60346 = state_60259__$1;
(statearr_60298_60346[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (9))){
var inst_60197 = (state_60259[(7)]);
var inst_60193 = (state_60259[(8)]);
var inst_60225 = (inst_60197.cljs$core$IFn$_invoke$arity$2 ? inst_60197.cljs$core$IFn$_invoke$arity$2(flush_ch,inst_60193) : inst_60197.call(null,flush_ch,inst_60193));
var state_60259__$1 = state_60259;
if(cljs.core.truth_(inst_60225)){
var statearr_60299_60347 = state_60259__$1;
(statearr_60299_60347[(1)] = (23));

} else {
var statearr_60300_60348 = state_60259__$1;
(statearr_60300_60348[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (5))){
var inst_60184 = (state_60259[(12)]);
var state_60259__$1 = state_60259;
var statearr_60301_60349 = state_60259__$1;
(statearr_60301_60349[(2)] = inst_60184);

(statearr_60301_60349[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (14))){
var inst_60175 = (state_60259[(10)]);
var inst_60204 = (on_flush.cljs$core$IFn$_invoke$arity$1 ? on_flush.cljs$core$IFn$_invoke$arity$1(inst_60175) : on_flush.call(null,inst_60175));
var state_60259__$1 = state_60259;
var statearr_60302_60350 = state_60259__$1;
(statearr_60302_60350[(2)] = inst_60204);

(statearr_60302_60350[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (26))){
var inst_60175 = (state_60259[(10)]);
var inst_60229 = (on_flush.cljs$core$IFn$_invoke$arity$1 ? on_flush.cljs$core$IFn$_invoke$arity$1(inst_60175) : on_flush.call(null,inst_60175));
var state_60259__$1 = state_60259;
var statearr_60303_60351 = state_60259__$1;
(statearr_60303_60351[(2)] = inst_60229);

(statearr_60303_60351[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (16))){
var inst_60207 = (state_60259[(2)]);
var state_60259__$1 = state_60259;
var statearr_60304_60352 = state_60259__$1;
(statearr_60304_60352[(2)] = inst_60207);

(statearr_60304_60352[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (30))){
var inst_60193 = (state_60259[(8)]);
var inst_60247 = (""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(inst_60193));
var inst_60248 = (new Error(inst_60247));
var inst_60249 = (function (){throw inst_60248})();
var state_60259__$1 = state_60259;
var statearr_60305_60353 = state_60259__$1;
(statearr_60305_60353[(2)] = inst_60249);

(statearr_60305_60353[(1)] = (31));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (10))){
var inst_60255 = (state_60259[(2)]);
var state_60259__$1 = state_60259;
var statearr_60306_60354 = state_60259__$1;
(statearr_60306_60354[(2)] = inst_60255);

(statearr_60306_60354[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (18))){
var inst_60210 = (state_60259[(16)]);
var state_60259__$1 = state_60259;
var statearr_60307_60355 = state_60259__$1;
(statearr_60307_60355[(2)] = inst_60210);

(statearr_60307_60355[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60260 === (8))){
var inst_60192 = (state_60259[(9)]);
var inst_60200 = (inst_60192 == null);
var state_60259__$1 = state_60259;
if(cljs.core.truth_(inst_60200)){
var statearr_60308_60356 = state_60259__$1;
(statearr_60308_60356[(1)] = (11));

} else {
var statearr_60309_60357 = state_60259__$1;
(statearr_60309_60357[(1)] = (12));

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
}
}
}
}
});
return (function() {
var bb_web_ds_tools$components$async_buffer$create_$_state_machine__51260__auto__ = null;
var bb_web_ds_tools$components$async_buffer$create_$_state_machine__51260__auto____0 = (function (){
var statearr_60310 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_60310[(0)] = bb_web_ds_tools$components$async_buffer$create_$_state_machine__51260__auto__);

(statearr_60310[(1)] = (1));

return statearr_60310;
});
var bb_web_ds_tools$components$async_buffer$create_$_state_machine__51260__auto____1 = (function (state_60259){
while(true){
var ret_value__51261__auto__ = (function (){try{while(true){
var result__51262__auto__ = switch__51259__auto__(state_60259);
if(cljs.core.keyword_identical_QMARK_(result__51262__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51262__auto__;
}
break;
}
}catch (e60311){var ex__51263__auto__ = e60311;
var statearr_60312_60358 = state_60259;
(statearr_60312_60358[(2)] = ex__51263__auto__);


if(cljs.core.seq((state_60259[(4)]))){
var statearr_60313_60359 = state_60259;
(statearr_60313_60359[(1)] = cljs.core.first((state_60259[(4)])));

} else {
throw ex__51263__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51261__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60360 = state_60259;
state_60259 = G__60360;
continue;
} else {
return ret_value__51261__auto__;
}
break;
}
});
bb_web_ds_tools$components$async_buffer$create_$_state_machine__51260__auto__ = function(state_60259){
switch(arguments.length){
case 0:
return bb_web_ds_tools$components$async_buffer$create_$_state_machine__51260__auto____0.call(this);
case 1:
return bb_web_ds_tools$components$async_buffer$create_$_state_machine__51260__auto____1.call(this,state_60259);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$components$async_buffer$create_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$components$async_buffer$create_$_state_machine__51260__auto____0;
bb_web_ds_tools$components$async_buffer$create_$_state_machine__51260__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$components$async_buffer$create_$_state_machine__51260__auto____1;
return bb_web_ds_tools$components$async_buffer$create_$_state_machine__51260__auto__;
})()
})();
var state__51334__auto__ = (function (){var statearr_60314 = f__51333__auto__();
(statearr_60314[(6)] = c__51332__auto___60315);

return statearr_60314;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51334__auto__);
}));


return (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(flush_ch,new cljs.core.Keyword(null,"flush","flush",-1138711199));
});
});

//# sourceMappingURL=bb_web_ds_tools.components.async_buffer.js.map
