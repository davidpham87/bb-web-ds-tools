import "./cljs_env.js";
import "./cljs.core.js";
import "./cljs.core.async.js";
goog.provide('bb_web_ds_tools.components.async_buffer');
bb_web_ds_tools.components.async_buffer.safe_flush_BANG_ = (function bb_web_ds_tools$components$async_buffer$safe_flush_BANG_(on_flush,on_error,buffer){
if(cljs.core.seq(buffer)){
try{return (on_flush.cljs$core$IFn$_invoke$arity$1 ? on_flush.cljs$core$IFn$_invoke$arity$1(buffer) : on_flush.call(null,buffer));
}catch (e37530){var e = e37530;
if(cljs.core.truth_(on_error)){
return (on_error.cljs$core$IFn$_invoke$arity$1 ? on_error.cljs$core$IFn$_invoke$arity$1(e) : on_error.call(null,e));
} else {
return console.error("async-buffer flush error:",e);
}
}} else {
return null;
}
});
bb_web_ds_tools.components.async_buffer.handle_input = (function bb_web_ds_tools$components$async_buffer$handle_input(v,buffer,timer_ch,flush_ch,flush_interval_ms,max_buffer_size,on_flush,on_error){
if((v == null)){
bb_web_ds_tools.components.async_buffer.safe_flush_BANG_(on_flush,on_error,buffer);

cljs.core.async.close_BANG_(flush_ch);

return new cljs.core.Keyword("bb-web-ds-tools.components.async-buffer","stop","bb-web-ds-tools.components.async-buffer/stop",-595674224);
} else {
var new_buffer = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(buffer,v);
if(cljs.core.truth_((function (){var and__5160__auto__ = max_buffer_size;
if(cljs.core.truth_(and__5160__auto__)){
return (cljs.core.count(new_buffer) >= max_buffer_size);
} else {
return and__5160__auto__;
}
})())){
bb_web_ds_tools.components.async_buffer.safe_flush_BANG_(on_flush,on_error,new_buffer);

return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.PersistentVector.EMPTY,null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new_buffer,(cljs.core.truth_((function (){var and__5160__auto__ = flush_interval_ms;
if(cljs.core.truth_(and__5160__auto__)){
return (timer_ch == null);
} else {
return and__5160__auto__;
}
})())?cljs.core.async.timeout(flush_interval_ms):timer_ch)], null);
}
}
});
/**
 * Creates a buffered message processor.
 * Arguments:
 * - `input-chan`: Channel to read messages from.
 * - `flush-interval-ms`: (Optional) Interval in ms to auto-flush after first message.
 * - `max-buffer-size`: (Optional) Max items before forcing an immediate flush.
 * - `on-flush`: Function called with a vector of buffered messages.
 * - `on-error`: (Optional) Error handler called if `on-flush` throws.
 */
bb_web_ds_tools.components.async_buffer.create = (function bb_web_ds_tools$components$async_buffer$create(p__37541){
var map__37542 = p__37541;
var map__37542__$1 = cljs.core.__destructure_map(map__37542);
var input_chan = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37542__$1,new cljs.core.Keyword(null,"input-chan","input-chan",-1487255360));
var flush_interval_ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37542__$1,new cljs.core.Keyword(null,"flush-interval-ms","flush-interval-ms",825614360));
var max_buffer_size = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37542__$1,new cljs.core.Keyword(null,"max-buffer-size","max-buffer-size",-1981088886));
var on_flush = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37542__$1,new cljs.core.Keyword(null,"on-flush","on-flush",1802855488));
var on_error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37542__$1,new cljs.core.Keyword(null,"on-error","on-error",1728533530));
var flush_ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var c__37319__auto___37659 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__37320__auto__ = (function (){var switch__37294__auto__ = (function (state_37595){
var state_val_37596 = (state_37595[(1)]);
if((state_val_37596 === (7))){
var inst_37572 = (state_37595[(2)]);
var inst_37573 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_37572,(0),null);
var inst_37574 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_37572,(1),null);
var inst_37575 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_37574,input_chan);
var state_37595__$1 = (function (){var statearr_37603 = state_37595;
(statearr_37603[(7)] = inst_37573);

return statearr_37603;
})();
if(inst_37575){
var statearr_37604_37662 = state_37595__$1;
(statearr_37604_37662[(1)] = (8));

} else {
var statearr_37605_37663 = state_37595__$1;
(statearr_37605_37663[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37596 === (1))){
var inst_37549 = cljs.core.PersistentVector.EMPTY;
var inst_37550 = inst_37549;
var inst_37551 = null;
var state_37595__$1 = (function (){var statearr_37606 = state_37595;
(statearr_37606[(8)] = inst_37550);

(statearr_37606[(9)] = inst_37551);

return statearr_37606;
})();
var statearr_37607_37664 = state_37595__$1;
(statearr_37607_37664[(2)] = null);

(statearr_37607_37664[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37596 === (4))){
var inst_37559 = (state_37595[(10)]);
var inst_37551 = (state_37595[(9)]);
var inst_37561 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(inst_37559,inst_37551);
var state_37595__$1 = state_37595;
var statearr_37608_37665 = state_37595__$1;
(statearr_37608_37665[(2)] = inst_37561);

(statearr_37608_37665[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37596 === (13))){
var inst_37585 = (state_37595[(2)]);
var state_37595__$1 = state_37595;
var statearr_37609_37670 = state_37595__$1;
(statearr_37609_37670[(2)] = inst_37585);

(statearr_37609_37670[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37596 === (6))){
var inst_37564 = (state_37595[(2)]);
var state_37595__$1 = state_37595;
return cljs.core.async.ioc_alts_BANG_(state_37595__$1,(7),inst_37564);
} else {
if((state_val_37596 === (3))){
var inst_37593 = (state_37595[(2)]);
var state_37595__$1 = state_37595;
return cljs.core.async.impl.ioc_helpers.return_chan(state_37595__$1,inst_37593);
} else {
if((state_val_37596 === (12))){
var inst_37577 = (state_37595[(11)]);
var inst_37581 = cljs.core.first(inst_37577);
var inst_37582 = cljs.core.second(inst_37577);
var inst_37550 = inst_37581;
var inst_37551 = inst_37582;
var state_37595__$1 = (function (){var statearr_37620 = state_37595;
(statearr_37620[(8)] = inst_37550);

(statearr_37620[(9)] = inst_37551);

return statearr_37620;
})();
var statearr_37621_37671 = state_37595__$1;
(statearr_37621_37671[(2)] = null);

(statearr_37621_37671[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37596 === (2))){
var inst_37551 = (state_37595[(9)]);
var inst_37557 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_37558 = [input_chan,flush_ch];
var inst_37559 = (new cljs.core.PersistentVector(null,2,(5),inst_37557,inst_37558,null));
var state_37595__$1 = (function (){var statearr_37626 = state_37595;
(statearr_37626[(10)] = inst_37559);

return statearr_37626;
})();
if(cljs.core.truth_(inst_37551)){
var statearr_37628_37672 = state_37595__$1;
(statearr_37628_37672[(1)] = (4));

} else {
var statearr_37629_37674 = state_37595__$1;
(statearr_37629_37674[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37596 === (11))){
var state_37595__$1 = state_37595;
var statearr_37630_37676 = state_37595__$1;
(statearr_37630_37676[(2)] = null);

(statearr_37630_37676[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37596 === (9))){
var inst_37550 = (state_37595[(8)]);
var inst_37587 = bb_web_ds_tools.components.async_buffer.safe_flush_BANG_(on_flush,on_error,inst_37550);
var inst_37588 = cljs.core.PersistentVector.EMPTY;
var inst_37550__$1 = inst_37588;
var inst_37551 = null;
var state_37595__$1 = (function (){var statearr_37631 = state_37595;
(statearr_37631[(12)] = inst_37587);

(statearr_37631[(8)] = inst_37550__$1);

(statearr_37631[(9)] = inst_37551);

return statearr_37631;
})();
var statearr_37632_37677 = state_37595__$1;
(statearr_37632_37677[(2)] = null);

(statearr_37632_37677[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37596 === (5))){
var inst_37559 = (state_37595[(10)]);
var state_37595__$1 = state_37595;
var statearr_37633_37678 = state_37595__$1;
(statearr_37633_37678[(2)] = inst_37559);

(statearr_37633_37678[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37596 === (10))){
var inst_37591 = (state_37595[(2)]);
var state_37595__$1 = state_37595;
var statearr_37634_37679 = state_37595__$1;
(statearr_37634_37679[(2)] = inst_37591);

(statearr_37634_37679[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_37596 === (8))){
var inst_37573 = (state_37595[(7)]);
var inst_37550 = (state_37595[(8)]);
var inst_37551 = (state_37595[(9)]);
var inst_37577 = (state_37595[(11)]);
var inst_37577__$1 = bb_web_ds_tools.components.async_buffer.handle_input(inst_37573,inst_37550,inst_37551,flush_ch,flush_interval_ms,max_buffer_size,on_flush,on_error);
var inst_37578 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_37577__$1,new cljs.core.Keyword("bb-web-ds-tools.components.async-buffer","stop","bb-web-ds-tools.components.async-buffer/stop",-595674224));
var state_37595__$1 = (function (){var statearr_37635 = state_37595;
(statearr_37635[(11)] = inst_37577__$1);

return statearr_37635;
})();
if(inst_37578){
var statearr_37636_37684 = state_37595__$1;
(statearr_37636_37684[(1)] = (11));

} else {
var statearr_37638_37685 = state_37595__$1;
(statearr_37638_37685[(1)] = (12));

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
});
return (function() {
var bb_web_ds_tools$components$async_buffer$create_$_state_machine__37295__auto__ = null;
var bb_web_ds_tools$components$async_buffer$create_$_state_machine__37295__auto____0 = (function (){
var statearr_37639 = [null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_37639[(0)] = bb_web_ds_tools$components$async_buffer$create_$_state_machine__37295__auto__);

(statearr_37639[(1)] = (1));

return statearr_37639;
});
var bb_web_ds_tools$components$async_buffer$create_$_state_machine__37295__auto____1 = (function (state_37595){
while(true){
var ret_value__37296__auto__ = (function (){try{while(true){
var result__37297__auto__ = switch__37294__auto__(state_37595);
if(cljs.core.keyword_identical_QMARK_(result__37297__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37297__auto__;
}
break;
}
}catch (e37640){var ex__37298__auto__ = e37640;
var statearr_37641_37696 = state_37595;
(statearr_37641_37696[(2)] = ex__37298__auto__);


if(cljs.core.seq((state_37595[(4)]))){
var statearr_37642_37697 = state_37595;
(statearr_37642_37697[(1)] = cljs.core.first((state_37595[(4)])));

} else {
throw ex__37298__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37296__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__37698 = state_37595;
state_37595 = G__37698;
continue;
} else {
return ret_value__37296__auto__;
}
break;
}
});
bb_web_ds_tools$components$async_buffer$create_$_state_machine__37295__auto__ = function(state_37595){
switch(arguments.length){
case 0:
return bb_web_ds_tools$components$async_buffer$create_$_state_machine__37295__auto____0.call(this);
case 1:
return bb_web_ds_tools$components$async_buffer$create_$_state_machine__37295__auto____1.call(this,state_37595);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
bb_web_ds_tools$components$async_buffer$create_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$0 = bb_web_ds_tools$components$async_buffer$create_$_state_machine__37295__auto____0;
bb_web_ds_tools$components$async_buffer$create_$_state_machine__37295__auto__.cljs$core$IFn$_invoke$arity$1 = bb_web_ds_tools$components$async_buffer$create_$_state_machine__37295__auto____1;
return bb_web_ds_tools$components$async_buffer$create_$_state_machine__37295__auto__;
})()
})();
var state__37321__auto__ = (function (){var statearr_37643 = f__37320__auto__();
(statearr_37643[(6)] = c__37319__auto___37659);

return statearr_37643;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__37321__auto__);
}));


return (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(flush_ch,new cljs.core.Keyword(null,"flush","flush",-1138711199));
});
});

//# sourceMappingURL=bb_web_ds_tools.components.async_buffer.js.map
