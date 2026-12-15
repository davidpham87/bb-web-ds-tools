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

var seq__41823_41851 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),"SELECT",new cljs.core.Keyword("portal.colors","keyword","portal.colors/keyword",-1873282591).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),"FROM",new cljs.core.Keyword("portal.colors","string","portal.colors/string",-1452455936).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(2),"WHERE",new cljs.core.Keyword("portal.colors","number","portal.colors/number",2107558552).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn)], null)], null));
var chunk__41824_41852 = null;
var count__41825_41853 = (0);
var i__41826_41854 = (0);
while(true){
if((i__41826_41854 < count__41825_41853)){
var vec__41834_41856 = chunk__41824_41852.cljs$core$IIndexed$_nth$arity$2(null,i__41826_41854);
var i_41857 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41834_41856,(0),null);
var text_41858 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41834_41856,(1),null);
var color_41859 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41834_41856,(2),null);
var theta_41862 = (angle + (i_41857 * ((Math.PI * (2)) / (3))));
var x_41863 = (cx + (bb_web_ds_tools.components.landing.animations.honeysql.orbit_r * Math.cos(theta_41862)));
var y_41864 = (cy + (bb_web_ds_tools.components.landing.animations.honeysql.orbit_r * Math.sin(theta_41862)));
(ctx.fillStyle = color_41859);

(ctx.font = "14px sans-serif");

ctx.fillText(text_41858,x_41863,y_41864);


var G__41867 = seq__41823_41851;
var G__41868 = chunk__41824_41852;
var G__41869 = count__41825_41853;
var G__41870 = (i__41826_41854 + (1));
seq__41823_41851 = G__41867;
chunk__41824_41852 = G__41868;
count__41825_41853 = G__41869;
i__41826_41854 = G__41870;
continue;
} else {
var temp__5825__auto___41872 = cljs.core.seq(seq__41823_41851);
if(temp__5825__auto___41872){
var seq__41823_41873__$1 = temp__5825__auto___41872;
if(cljs.core.chunked_seq_QMARK_(seq__41823_41873__$1)){
var c__5694__auto___41874 = cljs.core.chunk_first(seq__41823_41873__$1);
var G__41875 = cljs.core.chunk_rest(seq__41823_41873__$1);
var G__41876 = c__5694__auto___41874;
var G__41877 = cljs.core.count(c__5694__auto___41874);
var G__41878 = (0);
seq__41823_41851 = G__41875;
chunk__41824_41852 = G__41876;
count__41825_41853 = G__41877;
i__41826_41854 = G__41878;
continue;
} else {
var vec__41837_41879 = cljs.core.first(seq__41823_41873__$1);
var i_41880 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41837_41879,(0),null);
var text_41881 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41837_41879,(1),null);
var color_41882 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41837_41879,(2),null);
var theta_41889 = (angle + (i_41880 * ((Math.PI * (2)) / (3))));
var x_41890 = (cx + (bb_web_ds_tools.components.landing.animations.honeysql.orbit_r * Math.cos(theta_41889)));
var y_41891 = (cy + (bb_web_ds_tools.components.landing.animations.honeysql.orbit_r * Math.sin(theta_41889)));
(ctx.fillStyle = color_41882);

(ctx.font = "14px sans-serif");

ctx.fillText(text_41881,x_41890,y_41891);


var G__41893 = cljs.core.next(seq__41823_41873__$1);
var G__41894 = null;
var G__41895 = (0);
var G__41896 = (0);
seq__41823_41851 = G__41893;
chunk__41824_41852 = G__41894;
count__41825_41853 = G__41895;
i__41826_41854 = G__41896;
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

var n__5762__auto___41897 = cljs.core.count(sql_lines);
var i_41898 = (0);
while(true){
if((i_41898 < n__5762__auto___41897)){
ctx.fillText(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(sql_lines,i_41898),start_x,(start_y + (i_41898 * line_h)));

var G__41899 = (i_41898 + (1));
i_41898 = G__41899;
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
