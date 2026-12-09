import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.components.landing.animations.common.js";
goog.provide('bb_web_ds_tools.components.landing.animations.vega_lite');
bb_web_ds_tools.components.landing.animations.vega_lite.font_size = (14);
bb_web_ds_tools.components.landing.animations.vega_lite.draw_code_snippet = (function bb_web_ds_tools$components$landing$animations$vega_lite$draw_code_snippet(ctx,_w,_h,_t,phase,cx,cy){
var code_snippet = "{:mark :bar :encoding ...}";
(ctx.font = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.vega_lite.font_size)+"px monospace"));

(ctx.textAlign = "center");

(ctx.textBaseline = "middle");

(ctx.fillStyle = new cljs.core.Keyword("portal.colors","keyword","portal.colors/keyword",-1873282591).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

var progress = (phase / (1500));
var chars_to_show = cljs.core.min.cljs$core$IFn$_invoke$arity$2(((code_snippet).length),Math.floor((progress * ((code_snippet).length))));
return ctx.fillText(cljs.core.subs.cljs$core$IFn$_invoke$arity$3(code_snippet,(0),chars_to_show),cx,cy);
});
bb_web_ds_tools.components.landing.animations.vega_lite.draw_bar_chart = (function bb_web_ds_tools$components$landing$animations$vega_lite$draw_bar_chart(ctx,_w,_h,_t,chart_phase,cx,cy){
var transition = (500);
var progress = cljs.core.min.cljs$core$IFn$_invoke$arity$2(1.0,(chart_phase / transition));
var alpha = (((chart_phase > (1500)))?(1.0 - ((chart_phase - (1500)) / (500))):1.0);
(ctx.globalAlpha = (progress * alpha));

(ctx.fillStyle = new cljs.core.Keyword("portal.colors","diff-add","portal.colors/diff-add",1253946866).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

var bar_w = (40);
var gap = (20);
var start_x = (cx - (1.5 * (bar_w + gap)));
var n__5762__auto__ = (3);
var i = (0);
while(true){
if((i < n__5762__auto__)){
var h_66168 = ((50) + (i * (30)));
var x_66169 = (start_x + (i * (bar_w + gap)));
ctx.fillRect(x_66169,(cy - (h_66168 - (50))),bar_w,h_66168);

var G__66174 = (i + (1));
i = G__66174;
continue;
} else {
return null;
}
break;
}
});
bb_web_ds_tools.components.landing.animations.vega_lite.draw_line_chart = (function bb_web_ds_tools$components$landing$animations$vega_lite$draw_line_chart(ctx,w,_h,_t,chart_phase,cy){
var transition = (500);
var local_t = (chart_phase - (2000));
var progress = cljs.core.min.cljs$core$IFn$_invoke$arity$2(1.0,(local_t / transition));
var alpha = (((local_t > (1500)))?(1.0 - ((local_t - (1500)) / (500))):1.0);
(ctx.globalAlpha = (progress * alpha));

(ctx.strokeStyle = new cljs.core.Keyword("portal.colors","number","portal.colors/number",2107558552).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

(ctx.lineWidth = (4));

ctx.beginPath();

var points_66177 = (10);
var step_66178 = (w / points_66177);
var n__5762__auto___66179 = points_66177;
var i_66180 = (0);
while(true){
if((i_66180 < n__5762__auto___66179)){
var x_66182 = (i_66180 * step_66178);
var y_66183 = (cy + ((60) * Math.sin((i_66180 * 0.8))));
if((i_66180 === (0))){
ctx.moveTo(x_66182,y_66183);
} else {
ctx.lineTo(x_66182,y_66183);
}

var G__66184 = (i_66180 + (1));
i_66180 = G__66184;
continue;
} else {
}
break;
}

return ctx.stroke();
});
bb_web_ds_tools.components.landing.animations.vega_lite.draw_scatter_plot = (function bb_web_ds_tools$components$landing$animations$vega_lite$draw_scatter_plot(ctx,w,h,_t,chart_phase,cx,cy){
var transition = (500);
var local_t = (chart_phase - (4000));
var progress = cljs.core.min.cljs$core$IFn$_invoke$arity$2(1.0,(local_t / transition));
(ctx.globalAlpha = progress);

(ctx.fillStyle = new cljs.core.Keyword("portal.colors","string","portal.colors/string",-1452455936).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

var n__5762__auto__ = (20);
var i = (0);
while(true){
if((i < n__5762__auto__)){
var x_66185 = ((cljs.core.mod((i * (123)),w)) + (- (w / (2))));
var y_66186 = ((cljs.core.mod((i * (456)),h)) + (- (h / (2))));
ctx.beginPath();

ctx.arc((cx + (Math.cos(i) * (i * (5)))),(cy + (Math.sin(i) * (i * (3)))),(5),(0),(Math.PI * (2)));

ctx.fill();

var G__66187 = (i + (1));
i = G__66187;
continue;
} else {
return null;
}
break;
}
});
bb_web_ds_tools.components.landing.animations.vega_lite.draw_charts = (function bb_web_ds_tools$components$landing$animations$vega_lite$draw_charts(ctx,w,h,t,phase,cx,cy){
var chart_phase = (phase - (2000));
if((chart_phase < (2000))){
bb_web_ds_tools.components.landing.animations.vega_lite.draw_bar_chart(ctx,w,h,t,chart_phase,cx,cy);
} else {
}

if((((chart_phase >= (2000))) && ((chart_phase < (4000))))){
bb_web_ds_tools.components.landing.animations.vega_lite.draw_line_chart(ctx,w,h,t,chart_phase,cy);
} else {
}

if((chart_phase >= (4000))){
bb_web_ds_tools.components.landing.animations.vega_lite.draw_scatter_plot(ctx,w,h,t,chart_phase,cx,cy);
} else {
}

return (ctx.globalAlpha = 1.0);
});
bb_web_ds_tools.components.landing.animations.vega_lite.draw_vega_lite = (function bb_web_ds_tools$components$landing$animations$vega_lite$draw_vega_lite(ctx,w,h,t){
(bb_web_ds_tools.components.landing.animations.common.clear_rect.cljs$core$IFn$_invoke$arity$3 ? bb_web_ds_tools.components.landing.animations.common.clear_rect.cljs$core$IFn$_invoke$arity$3(ctx,w,h) : bb_web_ds_tools.components.landing.animations.common.clear_rect.call(null,ctx,w,h));

var cx = (w / (2));
var cy = (h / (2));
var cycle = (8000);
var phase = cljs.core.mod(t,cycle);
if((phase < (2000))){
return bb_web_ds_tools.components.landing.animations.vega_lite.draw_code_snippet(ctx,w,h,t,phase,cx,cy);
} else {
return bb_web_ds_tools.components.landing.animations.vega_lite.draw_charts(ctx,w,h,t,phase,cx,cy);

}
});

//# sourceMappingURL=bb_web_ds_tools.components.landing.animations.vega_lite.js.map
