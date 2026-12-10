import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.components.landing.animations.common.js";
goog.provide('bb_web_ds_tools.components.landing.animations.settings');
bb_web_ds_tools.components.landing.animations.settings.draw_gear = (function bb_web_ds_tools$components$landing$animations$settings$draw_gear(ctx,t,x,y,r,teeth,speed,color){
ctx.save();

ctx.translate(x,y);

ctx.rotate((t * speed));

(ctx.fillStyle = color);

ctx.beginPath();

var outer_r = r;
var inner_r = (r * 0.8);
var hole_r = (r * 0.3);
var n__5762__auto___66328 = (teeth * (2));
var i_66329 = (0);
while(true){
if((i_66329 < n__5762__auto___66328)){
var angle_66330 = (i_66329 * (Math.PI / teeth));
var rad_66331 = ((cljs.core.even_QMARK_(i_66329))?outer_r:inner_r);
ctx.lineTo((rad_66331 * Math.cos(angle_66330)),(rad_66331 * Math.sin(angle_66330)));

var G__66332 = (i_66329 + (1));
i_66329 = G__66332;
continue;
} else {
}
break;
}

ctx.closePath();

ctx.fill();

(ctx.globalCompositeOperation = "destination-out");

ctx.beginPath();

ctx.arc((0),(0),hole_r,(0),(Math.PI * (2)));

ctx.fill();

(ctx.globalCompositeOperation = "source-over");

return ctx.restore();
});
bb_web_ds_tools.components.landing.animations.settings.draw_settings = (function bb_web_ds_tools$components$landing$animations$settings$draw_settings(ctx,w,h,t){
bb_web_ds_tools.components.landing.animations.common.clear(ctx,w,h);

var cx = (w / (2));
var cy = (h / (2));
bb_web_ds_tools.components.landing.animations.settings.draw_gear(ctx,t,cx,cy,(40),(8),0.001,new cljs.core.Keyword("portal.colors","text","portal.colors/text",1967472969).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

return bb_web_ds_tools.components.landing.animations.settings.draw_gear(ctx,t,(cx + (50)),(cy + (50)),(25),(6),-0.002,new cljs.core.Keyword("portal.colors","namespace","portal.colors/namespace",159276238).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));
});

//# sourceMappingURL=bb_web_ds_tools.components.landing.animations.settings.js.map
