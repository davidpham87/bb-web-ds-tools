import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.components.landing.animations.common.js";
goog.provide('bb_web_ds_tools.components.landing.animations.honeysql');
bb_web_ds_tools.components.landing.animations.honeysql.orbit_r = (60);
bb_web_ds_tools.components.landing.animations.honeysql.font_size = (24);
bb_web_ds_tools.components.landing.animations.honeysql.setup_font = (function bb_web_ds_tools$components$landing$animations$honeysql$setup_font(ctx){
(ctx.font = (""+"bold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.honeysql.font_size)+"px sans-serif"));

(ctx.textAlign = "center");

return (ctx.textBaseline = "middle");
});
bb_web_ds_tools.components.landing.animations.honeysql.draw_orbiting = (function bb_web_ds_tools$components$landing$animations$honeysql$draw_orbiting(ctx,_w,_h,t,phase,cx,cy){
var alpha = (((phase > (2500)))?(1.0 - ((phase - (2500)) / (500))):1.0);
var angle = (t * 0.001);
(ctx.globalAlpha = alpha);

(ctx.fillStyle = new cljs.core.Keyword("portal.colors","tag","portal.colors/tag",-1829243477).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

ctx.fillText("{}",cx,cy);

var seq__66110_66139 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),"SELECT",new cljs.core.Keyword("portal.colors","keyword","portal.colors/keyword",-1873282591).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),"FROM",new cljs.core.Keyword("portal.colors","string","portal.colors/string",-1452455936).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(2),"WHERE",new cljs.core.Keyword("portal.colors","number","portal.colors/number",2107558552).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn)], null)], null));
var chunk__66111_66140 = null;
var count__66112_66141 = (0);
var i__66113_66142 = (0);
while(true){
if((i__66113_66142 < count__66112_66141)){
var vec__66133_66143 = chunk__66111_66140.cljs$core$IIndexed$_nth$arity$2(null,i__66113_66142);
var i_66144 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66133_66143,(0),null);
var text_66145 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66133_66143,(1),null);
var color_66146 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66133_66143,(2),null);
var theta_66147 = (angle + (i_66144 * ((Math.PI * (2)) / (3))));
var x_66148 = (cx + (bb_web_ds_tools.components.landing.animations.honeysql.orbit_r * Math.cos(theta_66147)));
var y_66149 = (cy + (bb_web_ds_tools.components.landing.animations.honeysql.orbit_r * Math.sin(theta_66147)));
(ctx.fillStyle = color_66146);

(ctx.font = "14px sans-serif");

ctx.fillText(text_66145,x_66148,y_66149);


var G__66150 = seq__66110_66139;
var G__66151 = chunk__66111_66140;
var G__66152 = count__66112_66141;
var G__66153 = (i__66113_66142 + (1));
seq__66110_66139 = G__66150;
chunk__66111_66140 = G__66151;
count__66112_66141 = G__66152;
i__66113_66142 = G__66153;
continue;
} else {
var temp__5825__auto___66154 = cljs.core.seq(seq__66110_66139);
if(temp__5825__auto___66154){
var seq__66110_66155__$1 = temp__5825__auto___66154;
if(cljs.core.chunked_seq_QMARK_(seq__66110_66155__$1)){
var c__5694__auto___66156 = cljs.core.chunk_first(seq__66110_66155__$1);
var G__66157 = cljs.core.chunk_rest(seq__66110_66155__$1);
var G__66158 = c__5694__auto___66156;
var G__66159 = cljs.core.count(c__5694__auto___66156);
var G__66160 = (0);
seq__66110_66139 = G__66157;
chunk__66111_66140 = G__66158;
count__66112_66141 = G__66159;
i__66113_66142 = G__66160;
continue;
} else {
var vec__66136_66161 = cljs.core.first(seq__66110_66155__$1);
var i_66162 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66136_66161,(0),null);
var text_66163 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66136_66161,(1),null);
var color_66164 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66136_66161,(2),null);
var theta_66165 = (angle + (i_66162 * ((Math.PI * (2)) / (3))));
var x_66166 = (cx + (bb_web_ds_tools.components.landing.animations.honeysql.orbit_r * Math.cos(theta_66165)));
var y_66167 = (cy + (bb_web_ds_tools.components.landing.animations.honeysql.orbit_r * Math.sin(theta_66165)));
(ctx.fillStyle = color_66164);

(ctx.font = "14px sans-serif");

ctx.fillText(text_66163,x_66166,y_66167);


var G__66170 = cljs.core.next(seq__66110_66155__$1);
var G__66171 = null;
var G__66172 = (0);
var G__66173 = (0);
seq__66110_66139 = G__66170;
chunk__66111_66140 = G__66171;
count__66112_66141 = G__66172;
i__66113_66142 = G__66173;
continue;
}
} else {
}
}
break;
}

return (ctx.globalAlpha = 1.0);
});
bb_web_ds_tools.components.landing.animations.honeysql.draw_sql_query = (function bb_web_ds_tools$components$landing$animations$honeysql$draw_sql_query(ctx,_w,_h,_t,phase,cx,cy){
var sql_lines = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["SELECT *","FROM users","WHERE id > 10"], null);
var progress = ((phase - (3000)) / (1000));
var alpha = cljs.core.min.cljs$core$IFn$_invoke$arity$2(1.0,progress);
var start_x = (cx - (80));
var start_y = (cy - (20));
var line_h = (24);
(ctx.globalAlpha = alpha);

(ctx.font = "16px monospace");

(ctx.textAlign = "left");

(ctx.fillStyle = new cljs.core.Keyword("portal.colors","text","portal.colors/text",1967472969).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

var n__5762__auto___66175 = cljs.core.count(sql_lines);
var i_66176 = (0);
while(true){
if((i_66176 < n__5762__auto___66175)){
ctx.fillText(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(sql_lines,i_66176),start_x,(start_y + (i_66176 * line_h)));

var G__66181 = (i_66176 + (1));
i_66176 = G__66181;
continue;
} else {
}
break;
}

return (ctx.globalAlpha = 1.0);
});
bb_web_ds_tools.components.landing.animations.honeysql.draw_honeysql = (function bb_web_ds_tools$components$landing$animations$honeysql$draw_honeysql(ctx,w,h,t){
(bb_web_ds_tools.components.landing.animations.common.clear_rect.cljs$core$IFn$_invoke$arity$3 ? bb_web_ds_tools.components.landing.animations.common.clear_rect.cljs$core$IFn$_invoke$arity$3(ctx,w,h) : bb_web_ds_tools.components.landing.animations.common.clear_rect.call(null,ctx,w,h));

var cx = (w / (2));
var cy = (h / (2));
var cycle = (6000);
var phase = cljs.core.mod(t,cycle);
bb_web_ds_tools.components.landing.animations.honeysql.setup_font(ctx);

if((phase < (3000))){
return bb_web_ds_tools.components.landing.animations.honeysql.draw_orbiting(ctx,w,h,t,phase,cx,cy);
} else {
return bb_web_ds_tools.components.landing.animations.honeysql.draw_sql_query(ctx,w,h,t,phase,cx,cy);

}
});

//# sourceMappingURL=bb_web_ds_tools.components.landing.animations.honeysql.js.map
