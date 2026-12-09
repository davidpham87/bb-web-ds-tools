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
bb_web_ds_tools.components.async_buffer.create = (function bb_web_ds_tools$components$async_buffer$create(p__60081){
var map__60082 = p__60081;
var map__60082__$1 = cljs.core.__destructure_map(map__60082);
var input_chan = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60082__$1,new cljs.core.Keyword(null,"input-chan","input-chan",-1487255360));
var flush_interval_ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60082__$1,new cljs.core.Keyword(null,"flush-interval-ms","flush-interval-ms",825614360));
var on_flush = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60082__$1,new cljs.core.Keyword(null,"on-flush","on-flush",1802855488));
var flush_ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();
var c__51281__auto___60224 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__51282__auto__ = (function (){var switch__51245__auto__ = (function (state_60168){
var state_val_60169 = (state_60168[(1)]);
if((state_val_60169 === (7))){
var inst_60106 = (state_60168[(7)]);
var inst_60102 = (state_60168[(8)]);
var inst_60100 = (state_60168[(2)]);
var inst_60101 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_60100,(0),null);
var inst_60102__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_60100,(1),null);
var inst_60106__$1 = cljs.core._EQ_;
var inst_60107 = (inst_60106__$1.cljs$core$IFn$_invoke$arity$2 ? inst_60106__$1.cljs$core$IFn$_invoke$arity$2(input_chan,inst_60102__$1) : inst_60106__$1.call(null,input_chan,inst_60102__$1));
var state_60168__$1 = (function (){var statearr_60170 = state_60168;
(statearr_60170[(9)] = inst_60101);

(statearr_60170[(8)] = inst_60102__$1);

(statearr_60170[(7)] = inst_60106__$1);

return statearr_60170;
})();
if(cljs.core.truth_(inst_60107)){
var statearr_60171_60225 = state_60168__$1;
(statearr_60171_60225[(1)] = (8));

} else {
var statearr_60172_60226 = state_60168__$1;
(statearr_60172_60226[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (20))){
var inst_60126 = cljs.core.async.timeout(flush_interval_ms);
var state_60168__$1 = state_60168;
var statearr_60173_60227 = state_60168__$1;
(statearr_60173_60227[(2)] = inst_60126);

(statearr_60173_60227[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (27))){
var state_60168__$1 = state_60168;
var statearr_60174_60228 = state_60168__$1;
(statearr_60174_60228[(2)] = null);

(statearr_60174_60228[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (1))){
var inst_60083 = cljs.core.PersistentVector.EMPTY;
var inst_60084 = inst_60083;
var inst_60085 = null;
var state_60168__$1 = (function (){var statearr_60175 = state_60168;
(statearr_60175[(10)] = inst_60084);

(statearr_60175[(11)] = inst_60085);

return statearr_60175;
})();
var statearr_60176_60229 = state_60168__$1;
(statearr_60176_60229[(2)] = null);

(statearr_60176_60229[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (24))){
var inst_60106 = (state_60168[(7)]);
var inst_60085 = (state_60168[(11)]);
var inst_60102 = (state_60168[(8)]);
var inst_60145 = (inst_60106.cljs$core$IFn$_invoke$arity$2 ? inst_60106.cljs$core$IFn$_invoke$arity$2(inst_60085,inst_60102) : inst_60106.call(null,inst_60085,inst_60102));
var state_60168__$1 = state_60168;
if(cljs.core.truth_(inst_60145)){
var statearr_60177_60230 = state_60168__$1;
(statearr_60177_60230[(1)] = (29));

} else {
var statearr_60178_60231 = state_60168__$1;
(statearr_60178_60231[(1)] = (30));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (4))){
var inst_60093 = (state_60168[(12)]);
var inst_60085 = (state_60168[(11)]);
var inst_60095 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(inst_60093,inst_60085);
var state_60168__$1 = state_60168;
var statearr_60179_60232 = state_60168__$1;
(statearr_60179_60232[(2)] = inst_60095);

(statearr_60179_60232[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (15))){
var state_60168__$1 = state_60168;
var statearr_60180_60233 = state_60168__$1;
(statearr_60180_60233[(2)] = null);

(statearr_60180_60233[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (21))){
var inst_60085 = (state_60168[(11)]);
var state_60168__$1 = state_60168;
var statearr_60181_60234 = state_60168__$1;
(statearr_60181_60234[(2)] = inst_60085);

(statearr_60181_60234[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (31))){
var inst_60160 = (state_60168[(2)]);
var state_60168__$1 = state_60168;
var statearr_60182_60235 = state_60168__$1;
(statearr_60182_60235[(2)] = inst_60160);

(statearr_60182_60235[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (32))){
var inst_60084 = (state_60168[(10)]);
var inst_60149 = (on_flush.cljs$core$IFn$_invoke$arity$1 ? on_flush.cljs$core$IFn$_invoke$arity$1(inst_60084) : on_flush.call(null,inst_60084));
var state_60168__$1 = state_60168;
var statearr_60183_60236 = state_60168__$1;
(statearr_60183_60236[(2)] = inst_60149);

(statearr_60183_60236[(1)] = (34));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (33))){
var state_60168__$1 = state_60168;
var statearr_60184_60237 = state_60168__$1;
(statearr_60184_60237[(2)] = null);

(statearr_60184_60237[(1)] = (34));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (13))){
var inst_60132 = (state_60168[(2)]);
var state_60168__$1 = state_60168;
var statearr_60185_60238 = state_60168__$1;
(statearr_60185_60238[(2)] = inst_60132);

(statearr_60185_60238[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (22))){
var inst_60118 = (state_60168[(13)]);
var inst_60129 = (state_60168[(2)]);
var inst_60084 = inst_60118;
var inst_60085 = inst_60129;
var state_60168__$1 = (function (){var statearr_60186 = state_60168;
(statearr_60186[(10)] = inst_60084);

(statearr_60186[(11)] = inst_60085);

return statearr_60186;
})();
var statearr_60187_60239 = state_60168__$1;
(statearr_60187_60239[(2)] = null);

(statearr_60187_60239[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (29))){
var inst_60084 = (state_60168[(10)]);
var inst_60147 = cljs.core.seq(inst_60084);
var state_60168__$1 = state_60168;
if(inst_60147){
var statearr_60188_60240 = state_60168__$1;
(statearr_60188_60240[(1)] = (32));

} else {
var statearr_60189_60241 = state_60168__$1;
(statearr_60189_60241[(1)] = (33));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (6))){
var inst_60098 = (state_60168[(2)]);
var state_60168__$1 = state_60168;
return cljs.core.async.ioc_alts_BANG_(state_60168__$1,(7),inst_60098);
} else {
if((state_val_60169 === (28))){
var inst_60141 = (state_60168[(2)]);
var inst_60142 = cljs.core.PersistentVector.EMPTY;
var inst_60084 = inst_60142;
var inst_60085 = null;
var state_60168__$1 = (function (){var statearr_60190 = state_60168;
(statearr_60190[(14)] = inst_60141);

(statearr_60190[(10)] = inst_60084);

(statearr_60190[(11)] = inst_60085);

return statearr_60190;
})();
var statearr_60191_60242 = state_60168__$1;
(statearr_60191_60242[(2)] = null);

(statearr_60191_60242[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (25))){
var inst_60162 = (state_60168[(2)]);
var state_60168__$1 = state_60168;
var statearr_60192_60243 = state_60168__$1;
(statearr_60192_60243[(2)] = inst_60162);

(statearr_60192_60243[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (34))){
var inst_60152 = (state_60168[(2)]);
var inst_60153 = cljs.core.PersistentVector.EMPTY;
var inst_60084 = inst_60153;
var inst_60085 = null;
var state_60168__$1 = (function (){var statearr_60193 = state_60168;
(statearr_60193[(15)] = inst_60152);

(statearr_60193[(10)] = inst_60084);

(statearr_60193[(11)] = inst_60085);

return statearr_60193;
})();
var statearr_60194_60244 = state_60168__$1;
(statearr_60194_60244[(2)] = null);

(statearr_60194_60244[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (17))){
var inst_60085 = (state_60168[(11)]);
var inst_60121 = (inst_60085 == null);
var state_60168__$1 = state_60168;
var statearr_60195_60245 = state_60168__$1;
(statearr_60195_60245[(2)] = inst_60121);

(statearr_60195_60245[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (3))){
var inst_60166 = (state_60168[(2)]);
var state_60168__$1 = state_60168;
return cljs.core.async.impl.ioc_helpers.return_chan(state_60168__$1,inst_60166);
} else {
if((state_val_60169 === (12))){
var inst_60084 = (state_60168[(10)]);
var inst_60101 = (state_60168[(9)]);
var inst_60119 = (state_60168[(16)]);
var inst_60118 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(inst_60084,inst_60101);
var inst_60119__$1 = flush_interval_ms;
var state_60168__$1 = (function (){var statearr_60196 = state_60168;
(statearr_60196[(13)] = inst_60118);

(statearr_60196[(16)] = inst_60119__$1);

return statearr_60196;
})();
if(cljs.core.truth_(inst_60119__$1)){
var statearr_60197_60246 = state_60168__$1;
(statearr_60197_60246[(1)] = (17));

} else {
var statearr_60198_60247 = state_60168__$1;
(statearr_60198_60247[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (2))){
var inst_60085 = (state_60168[(11)]);
var inst_60091 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_60092 = [input_chan,flush_ch];
var inst_60093 = (new cljs.core.PersistentVector(null,2,(5),inst_60091,inst_60092,null));
var state_60168__$1 = (function (){var statearr_60199 = state_60168;
(statearr_60199[(12)] = inst_60093);

return statearr_60199;
})();
if(cljs.core.truth_(inst_60085)){
var statearr_60200_60248 = state_60168__$1;
(statearr_60200_60248[(1)] = (4));

} else {
var statearr_60201_60249 = state_60168__$1;
(statearr_60201_60249[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (23))){
var inst_60084 = (state_60168[(10)]);
var inst_60136 = cljs.core.seq(inst_60084);
var state_60168__$1 = state_60168;
if(inst_60136){
var statearr_60202_60250 = state_60168__$1;
(statearr_60202_60250[(1)] = (26));

} else {
var statearr_60203_60251 = state_60168__$1;
(statearr_60203_60251[(1)] = (27));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (19))){
var inst_60124 = (state_60168[(2)]);
var state_60168__$1 = state_60168;
if(cljs.core.truth_(inst_60124)){
var statearr_60204_60252 = state_60168__$1;
(statearr_60204_60252[(1)] = (20));

} else {
var statearr_60205_60253 = state_60168__$1;
(statearr_60205_60253[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (11))){
var inst_60084 = (state_60168[(10)]);
var inst_60111 = cljs.core.seq(inst_60084);
var state_60168__$1 = state_60168;
if(inst_60111){
var statearr_60206_60254 = state_60168__$1;
(statearr_60206_60254[(1)] = (14));

} else {
var statearr_60207_60255 = state_60168__$1;
(statearr_60207_60255[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (9))){
var inst_60106 = (state_60168[(7)]);
var inst_60102 = (state_60168[(8)]);
var inst_60134 = (inst_60106.cljs$core$IFn$_invoke$arity$2 ? inst_60106.cljs$core$IFn$_invoke$arity$2(flush_ch,inst_60102) : inst_60106.call(null,flush_ch,inst_60102));
var state_60168__$1 = state_60168;
if(cljs.core.truth_(inst_60134)){
var statearr_60208_60256 = state_60168__$1;
(statearr_60208_60256[(1)] = (23));

} else {
var statearr_60209_60257 = state_60168__$1;
(statearr_60209_60257[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (5))){
var inst_60093 = (state_60168[(12)]);
var state_60168__$1 = state_60168;
var statearr_60210_60258 = state_60168__$1;
(statearr_60210_60258[(2)] = inst_60093);

(statearr_60210_60258[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (14))){
var inst_60084 = (state_60168[(10)]);
var inst_60113 = (on_flush.cljs$core$IFn$_invoke$arity$1 ? on_flush.cljs$core$IFn$_invoke$arity$1(inst_60084) : on_flush.call(null,inst_60084));
var state_60168__$1 = state_60168;
var statearr_60211_60259 = state_60168__$1;
(statearr_60211_60259[(2)] = inst_60113);

(statearr_60211_60259[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (26))){
var inst_60084 = (state_60168[(10)]);
var inst_60138 = (on_flush.cljs$core$IFn$_invoke$arity$1 ? on_flush.cljs$core$IFn$_invoke$arity$1(inst_60084) : on_flush.call(null,inst_60084));
var state_60168__$1 = state_60168;
var statearr_60212_60260 = state_60168__$1;
(statearr_60212_60260[(2)] = inst_60138);

(statearr_60212_60260[(1)] = (28));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (16))){
var inst_60116 = (state_60168[(2)]);
var state_60168__$1 = state_60168;
var statearr_60213_60261 = state_60168__$1;
(statearr_60213_60261[(2)] = inst_60116);

(statearr_60213_60261[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (30))){
var inst_60102 = (state_60168[(8)]);
var inst_60156 = (""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(inst_60102));
var inst_60157 = (new Error(inst_60156));
var inst_60158 = (function (){throw inst_60157})();
var state_60168__$1 = state_60168;
var statearr_60214_60262 = state_60168__$1;
(statearr_60214_60262[(2)] = inst_60158);

(statearr_60214_60262[(1)] = (31));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (10))){
var inst_60164 = (state_60168[(2)]);
var state_60168__$1 = state_60168;
var statearr_60215_60263 = state_60168__$1;
(statearr_60215_60263[(2)] = inst_60164);

(statearr_60215_60263[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (18))){
var inst_60119 = (state_60168[(16)]);
var state_60168__$1 = state_60168;
var statearr_60216_60264 = state_60168__$1;
(statearr_60216_60264[(2)] = inst_60119);

(statearr_60216_60264[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_60169 === (8))){
var inst_60101 = (state_60168[(9)]);
var inst_60109 = (inst_60101 == null);
var state_60168__$1 = state_60168;
if(cljs.core.truth_(inst_60109)){
var statearr_60217_60265 = state_60168__$1;
(statearr_60217_60265[(1)] = (11));

} else {
var statearr_60218_60266 = state_60168__$1;
(statearr_60218_60266[(1)] = (12));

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
var bb_web_ds_tools$components$async_buffer$create_$_state_machine__51246__auto__ = null;
var bb_web_ds_tools$components$async_buffer$create_$_state_machine__51246__auto____0 = (function (){
var statearr_60219 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_60219[(0)] = bb_web_ds_tools$components$async_buffer$create_$_state_machine__51246__auto__);

(statearr_60219[(1)] = (1));

return statearr_60219;
});
var bb_web_ds_tools$components$async_buffer$create_$_state_machine__51246__auto____1 = (function (state_60168){
while(true){
var ret_value__51247__auto__ = (function (){try{while(true){
var result__51248__auto__ = switch__51245__auto__(state_60168);
if(cljs.core.keyword_identical_QMARK_(result__51248__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__51248__auto__;
}
break;
}
}catch (e60220){var ex__51249__auto__ = e60220;
var statearr_60221_60267 = state_60168;
(statearr_60221_60267[(2)] = ex__51249__auto__);


if(cljs.core.seq((state_60168[(4)]))){
var statearr_60222_60268 = state_60168;
(statearr_60222_60268[(1)] = cljs.core.first((state_60168[(4)])));

} else {
throw ex__51249__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__51247__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60269 = state_60168;
state_60168 = G__60269;
continue;
} else {
return ret_value__51247__auto__;
}
break;
}
});
bb_web_ds_tools$components$async_buffer$create_$_state_machine__51246__auto__ = function(state_60168){
switch(arguments.length){
case 0:
return bb_web_ds_tools$components$async_buffer$create_$_state_machine__51246__auto____0.call(this);
case 1:
return bb_web_ds_tools$components$async_buffer$create_$_state_machine__51246__auto____1.call(this,state_60168);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$components$async_buffer$create_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$components$async_buffer$create_$_state_machine__51246__auto____0;
bb_web_ds_tools$components$async_buffer$create_$_state_machine__51246__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$components$async_buffer$create_$_state_machine__51246__auto____1;
return bb_web_ds_tools$components$async_buffer$create_$_state_machine__51246__auto__;
})()
})();
var state__51283__auto__ = (function (){var statearr_60223 = f__51282__auto__();
(statearr_60223[(6)] = c__51281__auto___60224);

return statearr_60223;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__51283__auto__);
}));


return (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(flush_ch,new cljs.core.Keyword(null,"flush","flush",-1138711199));
});
});

//# sourceMappingURL=bb_web_ds_tools.components.async_buffer.js.map
