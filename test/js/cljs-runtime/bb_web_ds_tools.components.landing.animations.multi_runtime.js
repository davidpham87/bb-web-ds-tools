import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.components.landing.animations.common.js";
goog.provide('bb_web_ds_tools.components.landing.animations.multi_runtime');
bb_web_ds_tools.components.landing.animations.multi_runtime.code_lines = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["(->> ms (map :x)...","sum([m['x'] for m...])","Reduce(+, Filter..."], null);
bb_web_ds_tools.components.landing.animations.multi_runtime.colors = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["#dca3a3","#72d5a3","#94bff3"], null);
bb_web_ds_tools.components.landing.animations.multi_runtime.font_size = (14);
bb_web_ds_tools.components.landing.animations.multi_runtime.setup_font = (function bb_web_ds_tools$components$landing$animations$multi_runtime$setup_font(ctx){
(ctx.font = (""+"bold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.multi_runtime.font_size)+"px monospace"));

(ctx.textAlign = "center");

return (ctx.textBaseline = "middle");
});
bb_web_ds_tools.components.landing.animations.multi_runtime.draw_typing = (function bb_web_ds_tools$components$landing$animations$multi_runtime$draw_typing(ctx,_w,_h,_t,phase,cx,cy){
var progress = (phase / (4000));
var total_lines = cljs.core.count(bb_web_ds_tools.components.landing.animations.multi_runtime.code_lines);
var chars_per_line = (20);
var total_chars = (total_lines * chars_per_line);
var chars_to_show = Math.floor((progress * total_chars));
var n__5762__auto__ = total_lines;
var i = (0);
while(true){
if((i < n__5762__auto__)){
var line_41840 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.components.landing.animations.multi_runtime.code_lines,i);
var line_chars_start_41841 = (i * chars_per_line);
var chars_for_this_line_41842 = cljs.core.max.cljs$core$IFn$_invoke$arity$2((0),cljs.core.min.cljs$core$IFn$_invoke$arity$2(chars_per_line,(chars_to_show - line_chars_start_41841)));
var y_41843 = ((cy - (30)) - (((1) - i) * (20)));
if((chars_for_this_line_41842 > (0))){
(ctx.fillStyle = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.components.landing.animations.multi_runtime.colors,i));

ctx.fillText(cljs.core.subs.cljs$core$IFn$_invoke$arity$3(line_41840,(0),chars_for_this_line_41842),cx,y_41843);
} else {
}

var G__41844 = (i + (1));
i = G__41844;
continue;
} else {
return null;
}
break;
}
});
bb_web_ds_tools.components.landing.animations.multi_runtime.draw_converging = (function bb_web_ds_tools$components$landing$animations$multi_runtime$draw_converging(ctx,_w,_h,t,phase,cx,cy){
var progress = ((phase - (4000)) / (1500));
var box_size = ((70) + ((10) * Math.sin((t * 0.01))));
var n__5762__auto___41845 = (3);
var i_41846 = (0);
while(true){
if((i_41846 < n__5762__auto___41845)){
var start_y_41847 = ((cy - (30)) - (((1) - i_41846) * (20)));
var target_y_41848 = cy;
var curr_y_41849 = (start_y_41847 + ((target_y_41848 - start_y_41847) * progress));
(ctx.fillStyle = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.components.landing.animations.multi_runtime.colors,i_41846));

(ctx.globalAlpha = (1.0 - progress));

ctx.fillText(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.components.landing.animations.multi_runtime.code_lines,i_41846),cx,curr_y_41849);

var G__41850 = (i_41846 + (1));
i_41846 = G__41850;
continue;
} else {
}
break;
}

(ctx.globalAlpha = 1.0);

(ctx.globalAlpha = progress);

(ctx.fillStyle = new cljs.core.Keyword("portal.colors","diff-add","portal.colors/diff-add",1253946866).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

return ctx.fillRect((cx - (box_size / (2))),(cy - (box_size / (2))),box_size,box_size);
});
bb_web_ds_tools.components.landing.animations.multi_runtime.draw_processing = (function bb_web_ds_tools$components$landing$animations$multi_runtime$draw_processing(ctx,_w,_h,t,_phase,cx,cy){
var box_size = (80);
var pulse = (0.5 + (0.5 * Math.sin((t * 0.01))));
var glow_r = ((box_size * 0.7) + ((16) * pulse));
var grad = ctx.createRadialGradient(cx,cy,(box_size * 0.35),cx,cy,glow_r);
grad.addColorStop((0),new cljs.core.Keyword("portal.colors","diff-add","portal.colors/diff-add",1253946866).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

grad.addColorStop((1),"rgba(159, 197, 159, 0)");

(ctx.globalAlpha = (0.25 + (0.25 * pulse)));

(ctx.fillStyle = grad);

ctx.beginPath();

ctx.arc(cx,cy,glow_r,(0),(Math.PI * (2)));

ctx.fill();

(ctx.globalAlpha = 1.0);

(ctx.fillStyle = new cljs.core.Keyword("portal.colors","diff-add","portal.colors/diff-add",1253946866).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

ctx.fillRect((cx - (box_size / (2))),(cy - (box_size / (2))),box_size,box_size);

var inner_r_41855 = (box_size * 0.35);
ctx.save();

ctx.translate(cx,cy);

ctx.rotate((t * 0.005));

(ctx.fillStyle = new cljs.core.Keyword("portal.colors","background","portal.colors/background",-1400610375).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

ctx.beginPath();

var n__5762__auto___41860 = (8);
var i_41861 = (0);
while(true){
if((i_41861 < n__5762__auto___41860)){
var angle_41865 = (i_41861 * (Math.PI / (4)));
var r_41866 = ((cljs.core.even_QMARK_(i_41861))?inner_r_41855:(inner_r_41855 * 0.7));
if((i_41861 === (0))){
ctx.moveTo((r_41866 * Math.cos(angle_41865)),(r_41866 * Math.sin(angle_41865)));
} else {
ctx.lineTo((r_41866 * Math.cos(angle_41865)),(r_41866 * Math.sin(angle_41865)));
}

var G__41871 = (i_41861 + (1));
i_41861 = G__41871;
continue;
} else {
}
break;
}

ctx.closePath();

ctx.fill();

(ctx.globalCompositeOperation = "destination-out");

ctx.beginPath();

ctx.arc((0),(0),(inner_r_41855 * 0.3),(0),(Math.PI * (2)));

ctx.fill();

(ctx.globalCompositeOperation = "source-over");

ctx.restore();

(ctx.fillStyle = new cljs.core.Keyword("portal.colors","text","portal.colors/text",1967472969).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

var n__5762__auto___41883 = (5);
var i_41884 = (0);
while(true){
if((i_41884 < n__5762__auto___41883)){
var offset_41885 = (i_41884 * (200));
var p_progress_41886 = cljs.core.mod(((t + offset_41885) / (1000)),1.0);
var y_41887 = ((cy + (box_size / (2))) + (p_progress_41886 * (60)));
var alpha_41888 = (1.0 - p_progress_41886);
if((p_progress_41886 < 1.0)){
(ctx.globalAlpha = alpha_41888);

ctx.fillRect((cx - (2)),y_41887,(4),(4));
} else {
}

var G__41892 = (i_41884 + (1));
i_41884 = G__41892;
continue;
} else {
}
break;
}

return (ctx.globalAlpha = 1.0);
});
bb_web_ds_tools.components.landing.animations.multi_runtime.draw_multi_runtime = (function bb_web_ds_tools$components$landing$animations$multi_runtime$draw_multi_runtime(ctx,w,h,t){
(bb_web_ds_tools.components.landing.animations.common.clear_rect.cljs$core$IFn$_invoke$arity$3 ? bb_web_ds_tools.components.landing.animations.common.clear_rect.cljs$core$IFn$_invoke$arity$3(ctx,w,h) : bb_web_ds_tools.components.landing.animations.common.clear_rect.call(null,ctx,w,h));

var cx = (w / (2));
var cy = (h / (2));
var cycle = (8000);
var phase = cljs.core.mod(t,cycle);
bb_web_ds_tools.components.landing.animations.multi_runtime.setup_font(ctx);

if((phase < (4000))){
return bb_web_ds_tools.components.landing.animations.multi_runtime.draw_typing(ctx,w,h,t,phase,cx,cy);
} else {
if((phase < (5500))){
return bb_web_ds_tools.components.landing.animations.multi_runtime.draw_converging(ctx,w,h,t,phase,cx,cy);
} else {
return bb_web_ds_tools.components.landing.animations.multi_runtime.draw_processing(ctx,w,h,t,phase,cx,cy);

}
}
});

//# sourceMappingURL=bb_web_ds_tools.components.landing.animations.multi_runtime.js.map
