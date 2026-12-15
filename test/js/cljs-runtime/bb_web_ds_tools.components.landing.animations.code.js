import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.utils.themes.js";
import "./bb_web_ds_tools.components.landing.animations.common.js";
goog.provide('bb_web_ds_tools.components.landing.animations.code');
bb_web_ds_tools.components.landing.animations.code.zenburn = bb_web_ds_tools.utils.themes.get_theme(new cljs.core.Keyword(null,"zenburn","zenburn",-688714384));
bb_web_ds_tools.components.landing.animations.code.code_lines = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["(partition 2 1"," (range 4))"], null);
bb_web_ds_tools.components.landing.animations.code.result_lines = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["((0 1) (1 2)"," (2 3))"], null);
bb_web_ds_tools.components.landing.animations.code.font_size = (14);
bb_web_ds_tools.components.landing.animations.code.line_h = (20);
bb_web_ds_tools.components.landing.animations.code.type_duration = (2000);
bb_web_ds_tools.components.landing.animations.code.highlight_duration = (1500);
bb_web_ds_tools.components.landing.animations.code.exec_duration = (1000);
bb_web_ds_tools.components.landing.animations.code.setup_font = (function bb_web_ds_tools$components$landing$animations$code$setup_font(ctx){
(ctx.font = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.code.font_size)+"px monospace"));

(ctx.textAlign = "left");

return (ctx.textBaseline = "middle");
});
bb_web_ds_tools.components.landing.animations.code.draw_text = (function bb_web_ds_tools$components$landing$animations$code$draw_text(ctx,lines,start_x,start_y){
(ctx.fillStyle = new cljs.core.Keyword("portal.colors","text","portal.colors/text",1967472969).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.code.zenburn));

var n__5762__auto__ = cljs.core.count(lines);
var i = (0);
while(true){
if((i < n__5762__auto__)){
ctx.fillText(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(lines,i),start_x,(start_y + (i * bb_web_ds_tools.components.landing.animations.code.line_h)));

var G__41683 = (i + (1));
i = G__41683;
continue;
} else {
return null;
}
break;
}
});
bb_web_ds_tools.components.landing.animations.code.draw_typing = (function bb_web_ds_tools$components$landing$animations$code$draw_typing(ctx,_w,_h,_t,phase,start_x,start_y){
var progress = (phase / bb_web_ds_tools.components.landing.animations.code.type_duration);
var total_chars = cljs.core.reduce.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,bb_web_ds_tools.components.landing.animations.code.code_lines));
var chars_to_show = Math.floor((progress * total_chars));
var lines = bb_web_ds_tools.components.landing.animations.code.code_lines;
var line_idx = (0);
var chars_left = chars_to_show;
while(true){
if(((cljs.core.seq(lines)) && ((chars_left > (0))))){
var line = cljs.core.first(lines);
var len = cljs.core.count(line);
var show_len = cljs.core.min.cljs$core$IFn$_invoke$arity$2(len,chars_left);
var y = (start_y + (line_idx * bb_web_ds_tools.components.landing.animations.code.line_h));
(ctx.fillStyle = new cljs.core.Keyword("portal.colors","text","portal.colors/text",1967472969).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.code.zenburn));

ctx.fillText(cljs.core.subs.cljs$core$IFn$_invoke$arity$3(line,(0),show_len),start_x,y);

if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(show_len,chars_left)) && ((chars_left > (0))))){
(ctx.fillStyle = new cljs.core.Keyword("portal.colors","cursor","portal.colors/cursor",1548854822).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.code.zenburn));

ctx.fillRect((start_x + (show_len * 8.5)),(y - (8)),(2),(16));
} else {
}

var G__41687 = cljs.core.rest(lines);
var G__41688 = (line_idx + (1));
var G__41689 = (chars_left - show_len);
lines = G__41687;
line_idx = G__41688;
chars_left = G__41689;
continue;
} else {
return null;
}
break;
}
});
bb_web_ds_tools.components.landing.animations.code.draw_highlight = (function bb_web_ds_tools$components$landing$animations$code$draw_highlight(ctx,_w,_h,_t,_phase,start_x,start_y){
(ctx.fillStyle = "rgba(255, 255, 255, 0.2)");

var n__5762__auto___41690 = cljs.core.count(bb_web_ds_tools.components.landing.animations.code.code_lines);
var i_41691 = (0);
while(true){
if((i_41691 < n__5762__auto___41690)){
ctx.fillRect((start_x - (2)),((start_y + (i_41691 * bb_web_ds_tools.components.landing.animations.code.line_h)) - (10)),(cljs.core.count(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.components.landing.animations.code.code_lines,i_41691)) * 8.5),(20));

var G__41692 = (i_41691 + (1));
i_41691 = G__41692;
continue;
} else {
}
break;
}

return bb_web_ds_tools.components.landing.animations.code.draw_text(ctx,bb_web_ds_tools.components.landing.animations.code.code_lines,start_x,start_y);
});
bb_web_ds_tools.components.landing.animations.code.draw_execute_cue = (function bb_web_ds_tools$components$landing$animations$code$draw_execute_cue(ctx,_w,_h,_t,phase,start_x,start_y){
bb_web_ds_tools.components.landing.animations.code.draw_text(ctx,bb_web_ds_tools.components.landing.animations.code.code_lines,start_x,start_y);

var local_t = ((phase - bb_web_ds_tools.components.landing.animations.code.type_duration) - bb_web_ds_tools.components.landing.animations.code.highlight_duration);
var hint_alpha = Math.sin((local_t * 0.005));
var is_mac = (function (){var and__5160__auto__ = (typeof navigator !== 'undefined');
if(and__5160__auto__){
return cljs.core.re_find(/mac/i,(function (){var or__5162__auto__ = (function (){var G__41669 = navigator;
var G__41669__$1 = (((G__41669 == null))?null:G__41669.userAgentData);
if((G__41669__$1 == null)){
return null;
} else {
return G__41669__$1.platform;
}
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = navigator.userAgent;
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "";
}
}
})());
} else {
return and__5160__auto__;
}
})();
var key_text = (cljs.core.truth_(is_mac)?"Cmd+Enter":"Ctrl+Enter");
(ctx.fillStyle = new cljs.core.Keyword("portal.colors","tag","portal.colors/tag",-1829243477).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.code.zenburn));

(ctx.globalAlpha = hint_alpha);

(ctx.font = "bold 12px sans-serif");

ctx.fillText(key_text,(start_x + (80)),((start_y + (cljs.core.count(bb_web_ds_tools.components.landing.animations.code.code_lines) * bb_web_ds_tools.components.landing.animations.code.line_h)) + (10)));

(ctx.globalAlpha = 1.0);

return (ctx.font = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.code.font_size)+"px monospace"));
});
bb_web_ds_tools.components.landing.animations.code.draw_result = (function bb_web_ds_tools$components$landing$animations$code$draw_result(ctx,_w,_h,_t,_phase,start_x,start_y){
bb_web_ds_tools.components.landing.animations.code.draw_text(ctx,bb_web_ds_tools.components.landing.animations.code.code_lines,start_x,start_y);

(ctx.fillStyle = new cljs.core.Keyword("portal.colors","string","portal.colors/string",-1452455936).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.code.zenburn));

var n__5762__auto__ = cljs.core.count(bb_web_ds_tools.components.landing.animations.code.result_lines);
var i = (0);
while(true){
if((i < n__5762__auto__)){
ctx.fillText(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.components.landing.animations.code.result_lines,i),start_x,(start_y + (((cljs.core.count(bb_web_ds_tools.components.landing.animations.code.code_lines) + (1)) + i) * bb_web_ds_tools.components.landing.animations.code.line_h)));

var G__41699 = (i + (1));
i = G__41699;
continue;
} else {
return null;
}
break;
}
});
bb_web_ds_tools.components.landing.animations.code.draw_code = (function bb_web_ds_tools$components$landing$animations$code$draw_code(ctx,w,h,t){
(bb_web_ds_tools.components.landing.animations.common.clear_rect.cljs$core$IFn$_invoke$arity$3 ? bb_web_ds_tools.components.landing.animations.common.clear_rect.cljs$core$IFn$_invoke$arity$3(ctx,w,h) : bb_web_ds_tools.components.landing.animations.common.clear_rect.call(null,ctx,w,h));

var cycle = (8000);
var phase = cljs.core.mod(t,cycle);
var start_x = ((w / (2)) - (60));
var start_y = ((h / (2)) - (40));
bb_web_ds_tools.components.landing.animations.code.setup_font(ctx);

if((phase < bb_web_ds_tools.components.landing.animations.code.type_duration)){
return bb_web_ds_tools.components.landing.animations.code.draw_typing(ctx,w,h,t,phase,start_x,start_y);
} else {
if((phase < (bb_web_ds_tools.components.landing.animations.code.type_duration + bb_web_ds_tools.components.landing.animations.code.highlight_duration))){
return bb_web_ds_tools.components.landing.animations.code.draw_highlight(ctx,w,h,t,phase,start_x,start_y);
} else {
if((phase < ((bb_web_ds_tools.components.landing.animations.code.type_duration + bb_web_ds_tools.components.landing.animations.code.highlight_duration) + bb_web_ds_tools.components.landing.animations.code.exec_duration))){
return bb_web_ds_tools.components.landing.animations.code.draw_execute_cue(ctx,w,h,t,phase,start_x,start_y);
} else {
return bb_web_ds_tools.components.landing.animations.code.draw_result(ctx,w,h,t,phase,start_x,start_y);

}
}
}
});

//# sourceMappingURL=bb_web_ds_tools.components.landing.animations.code.js.map
