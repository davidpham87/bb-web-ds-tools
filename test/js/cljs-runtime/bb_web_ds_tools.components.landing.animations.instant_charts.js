import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.components.landing.animations.common.js";
goog.provide('bb_web_ds_tools.components.landing.animations.instant_charts');
bb_web_ds_tools.components.landing.animations.instant_charts.col_names = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["Country","Value 1","Value 2"], null);
bb_web_ds_tools.components.landing.animations.instant_charts.data_rows = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["USA",123.45,67.89], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["CAN",98.76,54.32], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["MEX",23.45,87.65], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["BRA",76.54,21.09], null)], null);
bb_web_ds_tools.components.landing.animations.instant_charts.font_size = (14);
bb_web_ds_tools.components.landing.animations.instant_charts.row_h = (18);
bb_web_ds_tools.components.landing.animations.instant_charts.col_w = (70);
bb_web_ds_tools.components.landing.animations.instant_charts.total_cols = cljs.core.count(bb_web_ds_tools.components.landing.animations.instant_charts.col_names);
bb_web_ds_tools.components.landing.animations.instant_charts.grid_w = (bb_web_ds_tools.components.landing.animations.instant_charts.total_cols * bb_web_ds_tools.components.landing.animations.instant_charts.col_w);
bb_web_ds_tools.components.landing.animations.instant_charts.plot_w = (60);
bb_web_ds_tools.components.landing.animations.instant_charts.plot_h = (40);
bb_web_ds_tools.components.landing.animations.instant_charts.draw_data = (function bb_web_ds_tools$components$landing$animations$instant_charts$draw_data(ctx,start_data_x,start_data_y){
(ctx.font = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.instant_charts.font_size)+"px monospace"));

(ctx.textAlign = "left");

var n__5762__auto___41767 = bb_web_ds_tools.components.landing.animations.instant_charts.total_cols;
var i_41768 = (0);
while(true){
if((i_41768 < n__5762__auto___41767)){
var x_41769 = (start_data_x + (i_41768 * bb_web_ds_tools.components.landing.animations.instant_charts.col_w));
var y_41770 = start_data_y;
(ctx.fillStyle = new cljs.core.Keyword("portal.colors","tag","portal.colors/tag",-1829243477).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

ctx.fillText(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.components.landing.animations.instant_charts.col_names,i_41768),x_41769,y_41770);

var G__41771 = (i_41768 + (1));
i_41768 = G__41771;
continue;
} else {
}
break;
}

var n__5762__auto__ = cljs.core.count(bb_web_ds_tools.components.landing.animations.instant_charts.data_rows);
var j = (0);
while(true){
if((j < n__5762__auto__)){
var row_41772 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.components.landing.animations.instant_charts.data_rows,j);
var n__5762__auto___41773__$1 = bb_web_ds_tools.components.landing.animations.instant_charts.total_cols;
var i_41774 = (0);
while(true){
if((i_41774 < n__5762__auto___41773__$1)){
var val_41775 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(row_41772,i_41774);
var x_41776 = (start_data_x + (i_41774 * bb_web_ds_tools.components.landing.animations.instant_charts.col_w));
var y_41777 = (start_data_y + (((j + (1)) * bb_web_ds_tools.components.landing.animations.instant_charts.row_h) * 1.2));
(ctx.fillStyle = new cljs.core.Keyword("portal.colors","text","portal.colors/text",1967472969).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

ctx.fillText((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(val_41775)),x_41776,y_41777);

var G__41778 = (i_41774 + (1));
i_41774 = G__41778;
continue;
} else {
}
break;
}

var G__41779 = (j + (1));
j = G__41779;
continue;
} else {
return null;
}
break;
}
});
bb_web_ds_tools.components.landing.animations.instant_charts.draw_density_plot = (function bb_web_ds_tools$components$landing$animations$instant_charts$draw_density_plot(ctx,bx,by){
(ctx.fillStyle = new cljs.core.Keyword("portal.colors","diff-add","portal.colors/diff-add",1253946866).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

ctx.beginPath();

ctx.moveTo((bx - (bb_web_ds_tools.components.landing.animations.instant_charts.plot_w / (2))),(by + (bb_web_ds_tools.components.landing.animations.instant_charts.plot_h / (2))));

var n__5762__auto___41780 = bb_web_ds_tools.components.landing.animations.instant_charts.plot_w;
var i_41781 = (0);
while(true){
if((i_41781 < n__5762__auto___41780)){
var x_41782 = ((bx - (bb_web_ds_tools.components.landing.animations.instant_charts.plot_w / (2))) + i_41781);
var norm_x_41783 = ((i_41781 - (bb_web_ds_tools.components.landing.animations.instant_charts.plot_w / (2))) / (10));
var y_41784 = ((by + (bb_web_ds_tools.components.landing.animations.instant_charts.plot_h / (2))) - ((35) * Math.exp(((-0.5 * norm_x_41783) * norm_x_41783))));
ctx.lineTo(x_41782,y_41784);

var G__41785 = (i_41781 + (1));
i_41781 = G__41785;
continue;
} else {
}
break;
}

ctx.lineTo((bx + (bb_web_ds_tools.components.landing.animations.instant_charts.plot_w / (2))),(by + (bb_web_ds_tools.components.landing.animations.instant_charts.plot_h / (2))));

return ctx.fill();
});
bb_web_ds_tools.components.landing.animations.instant_charts.draw_box_plot = (function bb_web_ds_tools$components$landing$animations$instant_charts$draw_box_plot(ctx,bx,by){
var box_w = (20);
var box_h = (30);
(ctx.strokeStyle = new cljs.core.Keyword("portal.colors","number","portal.colors/number",2107558552).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

(ctx.lineWidth = (2));

ctx.beginPath();

ctx.moveTo(bx,(by - (25)));

ctx.lineTo(bx,(by + (25)));

ctx.stroke();

(ctx.fillStyle = new cljs.core.Keyword("portal.colors","number","portal.colors/number",2107558552).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

ctx.fillRect((bx - (box_w / (2))),(by - (box_h / (2))),box_w,box_h);

(ctx.fillStyle = new cljs.core.Keyword("portal.colors","background","portal.colors/background",-1400610375).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

return ctx.fillRect((bx - (box_w / (2))),by,box_w,(2));
});
bb_web_ds_tools.components.landing.animations.instant_charts.draw_scatter_plot = (function bb_web_ds_tools$components$landing$animations$instant_charts$draw_scatter_plot(ctx,bx,by,t){
(ctx.fillStyle = new cljs.core.Keyword("portal.colors","string","portal.colors/string",-1452455936).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

var n__5762__auto__ = (15);
var i = (0);
while(true){
if((i < n__5762__auto__)){
var offset_41786 = cljs.core.mod(((i * (73)) + t),(1000));
var angle_41787 = (i * 2.4);
var dist_41788 = ((10) + ((15) * Math.sin((angle_41787 + (t * 0.002)))));
var x_41789 = (bx + (dist_41788 * Math.cos(angle_41787)));
var y_41790 = (by + (dist_41788 * Math.sin(angle_41787)));
ctx.beginPath();

ctx.arc(x_41789,y_41790,(2),(0),(Math.PI * (2)));

ctx.fill();

var G__41791 = (i + (1));
i = G__41791;
continue;
} else {
return null;
}
break;
}
});
bb_web_ds_tools.components.landing.animations.instant_charts.draw_plots = (function bb_web_ds_tools$components$landing$animations$instant_charts$draw_plots(ctx,t,cx,cy,density_pos,box_pos,scatter_pos){
bb_web_ds_tools.components.landing.animations.instant_charts.draw_density_plot(ctx,new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(density_pos),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(density_pos));

bb_web_ds_tools.components.landing.animations.instant_charts.draw_box_plot(ctx,(cx + (50)),(cy - (20)));

return bb_web_ds_tools.components.landing.animations.instant_charts.draw_scatter_plot(ctx,cx,(cy + (40)),t);
});
bb_web_ds_tools.components.landing.animations.instant_charts.draw_instant_charts = (function bb_web_ds_tools$components$landing$animations$instant_charts$draw_instant_charts(ctx,w,h,t){
(bb_web_ds_tools.components.landing.animations.common.clear_rect.cljs$core$IFn$_invoke$arity$3 ? bb_web_ds_tools.components.landing.animations.common.clear_rect.cljs$core$IFn$_invoke$arity$3(ctx,w,h) : bb_web_ds_tools.components.landing.animations.common.clear_rect.call(null,ctx,w,h));

var cx = (w / (2));
var cy = (h / (2));
var cycle = (5000);
var phase = cljs.core.mod(t,cycle);
var start_data_x = (cx - (bb_web_ds_tools.components.landing.animations.instant_charts.grid_w / (2)));
var start_data_y = (cy - (50));
var density_pos = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(cx - (60)),new cljs.core.Keyword(null,"y","y",-1757859776),(cy - (25))], null);
var box_pos = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(cx + (60)),new cljs.core.Keyword(null,"y","y",-1757859776),(cy - (25))], null);
var scatter_pos = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),cx,new cljs.core.Keyword(null,"y","y",-1757859776),(cy + (50))], null);
if((phase < (1500))){
return bb_web_ds_tools.components.landing.animations.instant_charts.draw_data(ctx,start_data_x,start_data_y);
} else {
if((phase < (3500))){
var progress = ((phase - (1500)) / (2000));
var ease_progress = ((1) - Math.pow(((1) - progress),(3)));
var alpha_data = (1.0 - ease_progress);
var alpha_plots = ease_progress;
ctx.save();

(ctx.globalAlpha = alpha_data);

bb_web_ds_tools.components.landing.animations.instant_charts.draw_data(ctx,start_data_x,start_data_y);

ctx.restore();

ctx.save();

ctx.translate(cx,cy);

ctx.scale((0.5 + (0.5 * ease_progress)),(0.5 + (0.5 * ease_progress)));

ctx.translate((- cx),(- cy));

(ctx.globalAlpha = alpha_plots);

bb_web_ds_tools.components.landing.animations.instant_charts.draw_plots(ctx,t,cx,cy,density_pos,box_pos,scatter_pos);

ctx.restore();

return (ctx.globalAlpha = 1.0);
} else {
return bb_web_ds_tools.components.landing.animations.instant_charts.draw_plots(ctx,t,cx,cy,density_pos,box_pos,scatter_pos);

}
}
});

//# sourceMappingURL=bb_web_ds_tools.components.landing.animations.instant_charts.js.map
