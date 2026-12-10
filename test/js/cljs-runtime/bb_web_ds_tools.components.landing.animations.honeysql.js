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

var seq__66239_66279 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),"SELECT",new cljs.core.Keyword("portal.colors","keyword","portal.colors/keyword",-1873282591).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),"FROM",new cljs.core.Keyword("portal.colors","string","portal.colors/string",-1452455936).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(2),"WHERE",new cljs.core.Keyword("portal.colors","number","portal.colors/number",2107558552).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn)], null)], null));
var chunk__66240_66280 = null;
var count__66241_66281 = (0);
var i__66242_66282 = (0);
while(true){
if((i__66242_66282 < count__66241_66281)){
var vec__66266_66283 = chunk__66240_66280.cljs$core$IIndexed$_nth$arity$2(null,i__66242_66282);
var i_66284 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66266_66283,(0),null);
var text_66285 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66266_66283,(1),null);
var color_66286 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66266_66283,(2),null);
var theta_66287 = (angle + (i_66284 * ((Math.PI * (2)) / (3))));
var x_66288 = (cx + (bb_web_ds_tools.components.landing.animations.honeysql.orbit_r * Math.cos(theta_66287)));
var y_66289 = (cy + (bb_web_ds_tools.components.landing.animations.honeysql.orbit_r * Math.sin(theta_66287)));
(ctx.fillStyle = color_66286);

(ctx.font = "14px sans-serif");

ctx.fillText(text_66285,x_66288,y_66289);


var G__66290 = seq__66239_66279;
var G__66291 = chunk__66240_66280;
var G__66292 = count__66241_66281;
var G__66293 = (i__66242_66282 + (1));
seq__66239_66279 = G__66290;
chunk__66240_66280 = G__66291;
count__66241_66281 = G__66292;
i__66242_66282 = G__66293;
continue;
} else {
var temp__5825__auto___66294 = cljs.core.seq(seq__66239_66279);
if(temp__5825__auto___66294){
var seq__66239_66295__$1 = temp__5825__auto___66294;
if(cljs.core.chunked_seq_QMARK_(seq__66239_66295__$1)){
var c__5694__auto___66296 = cljs.core.chunk_first(seq__66239_66295__$1);
var G__66297 = cljs.core.chunk_rest(seq__66239_66295__$1);
var G__66298 = c__5694__auto___66296;
var G__66299 = cljs.core.count(c__5694__auto___66296);
var G__66300 = (0);
seq__66239_66279 = G__66297;
chunk__66240_66280 = G__66298;
count__66241_66281 = G__66299;
i__66242_66282 = G__66300;
continue;
} else {
var vec__66276_66301 = cljs.core.first(seq__66239_66295__$1);
var i_66302 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66276_66301,(0),null);
var text_66303 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66276_66301,(1),null);
var color_66304 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66276_66301,(2),null);
var theta_66305 = (angle + (i_66302 * ((Math.PI * (2)) / (3))));
var x_66306 = (cx + (bb_web_ds_tools.components.landing.animations.honeysql.orbit_r * Math.cos(theta_66305)));
var y_66307 = (cy + (bb_web_ds_tools.components.landing.animations.honeysql.orbit_r * Math.sin(theta_66305)));
(ctx.fillStyle = color_66304);

(ctx.font = "14px sans-serif");

ctx.fillText(text_66303,x_66306,y_66307);


var G__66308 = cljs.core.next(seq__66239_66295__$1);
var G__66309 = null;
var G__66310 = (0);
var G__66311 = (0);
seq__66239_66279 = G__66308;
chunk__66240_66280 = G__66309;
count__66241_66281 = G__66310;
i__66242_66282 = G__66311;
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

var n__5762__auto___66312 = cljs.core.count(sql_lines);
var i_66313 = (0);
while(true){
if((i_66313 < n__5762__auto___66312)){
ctx.fillText(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(sql_lines,i_66313),start_x,(start_y + (i_66313 * line_h)));

var G__66314 = (i_66313 + (1));
i_66313 = G__66314;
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
