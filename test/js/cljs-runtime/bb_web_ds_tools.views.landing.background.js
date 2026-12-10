import "./cljs_env.js";
import "./cljs.core.js";
import "./clojure.string.js";
import "./reagent.core.js";
import "./bb_web_ds_tools.components.landing.animations.common.js";
goog.provide('bb_web_ds_tools.views.landing.background');
/**
 * Updates the color state based on CSS variables.
 */
bb_web_ds_tools.views.landing.background.update_background_colors = (function bb_web_ds_tools$views$landing$background$update_background_colors(colors){
var style = getComputedStyle(document.body);
var get_color = (function (k,fallback_key){
var v = style.getPropertyValue(k);
if(cljs.core.empty_QMARK_(v)){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(colors),fallback_key);
} else {
return clojure.string.trim(v);
}
});
return cljs.core.reset_BANG_(colors,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"c1","c1",1132530803),get_color("--text-accent",new cljs.core.Keyword(null,"c1","c1",1132530803)),new cljs.core.Keyword(null,"c2","c2",-1561880371),get_color("--text-secondary",new cljs.core.Keyword(null,"c2","c2",-1561880371)),new cljs.core.Keyword(null,"c3","c3",-1171815738),get_color("--bg-button-primary",new cljs.core.Keyword(null,"c3","c3",-1171815738)),new cljs.core.Keyword(null,"c4","c4",1028045610),get_color("--text-danger",new cljs.core.Keyword(null,"c4","c4",1028045610))], null));
});
/**
 * Draws the animated background pattern on the canvas.
 */
bb_web_ds_tools.views.landing.background.draw_background_pattern = (function bb_web_ds_tools$views$landing$background$draw_background_pattern(ctx,width,height,t,cols){
ctx.clearRect((0),(0),width,height);

(ctx.lineWidth = (2));

(ctx.globalAlpha = 0.15);

var n__5762__auto___66001 = (20);
var i_66002 = (0);
while(true){
if((i_66002 < n__5762__auto___66001)){
var seed_66003 = (t + (i_66002 * 0.1));
var scale_66004 = ((100) + ((50) * Math.sin(seed_66003)));
ctx.beginPath();

(ctx.strokeStyle = (function (){var G__65975 = cljs.core.mod(i_66002,(4));
switch (G__65975) {
case (0):
return new cljs.core.Keyword(null,"c1","c1",1132530803).cljs$core$IFn$_invoke$arity$1(cols);

break;
case (1):
return new cljs.core.Keyword(null,"c2","c2",-1561880371).cljs$core$IFn$_invoke$arity$1(cols);

break;
case (2):
return new cljs.core.Keyword(null,"c3","c3",-1171815738).cljs$core$IFn$_invoke$arity$1(cols);

break;
case (3):
return new cljs.core.Keyword(null,"c4","c4",1028045610).cljs$core$IFn$_invoke$arity$1(cols);

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__65975))));

}
})());

var n__5762__auto___66006__$1 = (100);
var j_66007 = (0);
while(true){
if((j_66007 < n__5762__auto___66006__$1)){
var angle_66008 = ((j_66007 * 0.1) + seed_66003);
var r_66009 = (scale_66004 + ((scale_66004 * 0.5) * Math.cos((angle_66008 * (3)))));
var x_66010 = ((width / (2)) + (r_66009 * Math.cos(angle_66008)));
var y_66011 = ((height / (2)) + (r_66009 * Math.sin(angle_66008)));
if((j_66007 === (0))){
ctx.moveTo(x_66010,y_66011);
} else {
ctx.lineTo(x_66010,y_66011);
}

var G__66018 = (j_66007 + (1));
j_66007 = G__66018;
continue;
} else {
}
break;
}

ctx.closePath();

ctx.stroke();

var G__66019 = (i_66002 + (1));
i_66002 = G__66019;
continue;
} else {
}
break;
}

(ctx.globalAlpha = 0.05);

var n__5762__auto__ = (5);
var i = (0);
while(true){
if((i < n__5762__auto__)){
var wave_t_66020 = (t + (i * 1.5));
var y_offset_66021 = ((height / (2)) + ((200) * Math.sin(wave_t_66020)));
(ctx.fillStyle = (function (){var G__65976 = cljs.core.mod(i,(3));
switch (G__65976) {
case (0):
return new cljs.core.Keyword(null,"c1","c1",1132530803).cljs$core$IFn$_invoke$arity$1(cols);

break;
case (1):
return new cljs.core.Keyword(null,"c2","c2",-1561880371).cljs$core$IFn$_invoke$arity$1(cols);

break;
case (2):
return new cljs.core.Keyword(null,"c3","c3",-1171815738).cljs$core$IFn$_invoke$arity$1(cols);

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__65976))));

}
})());

ctx.beginPath();

ctx.moveTo((0),height);

var seq__65977_66023 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$3((0),width,(20)));
var chunk__65978_66024 = null;
var count__65979_66025 = (0);
var i__65980_66026 = (0);
while(true){
if((i__65980_66026 < count__65979_66025)){
var x_66027 = chunk__65978_66024.cljs$core$IIndexed$_nth$arity$2(null,i__65980_66026);
var y_66028 = (y_offset_66021 + ((100) * Math.sin((wave_t_66020 + (x_66027 * 0.005)))));
ctx.lineTo(x_66027,y_66028);


var G__66029 = seq__65977_66023;
var G__66030 = chunk__65978_66024;
var G__66031 = count__65979_66025;
var G__66032 = (i__65980_66026 + (1));
seq__65977_66023 = G__66029;
chunk__65978_66024 = G__66030;
count__65979_66025 = G__66031;
i__65980_66026 = G__66032;
continue;
} else {
var temp__5825__auto___66033 = cljs.core.seq(seq__65977_66023);
if(temp__5825__auto___66033){
var seq__65977_66034__$1 = temp__5825__auto___66033;
if(cljs.core.chunked_seq_QMARK_(seq__65977_66034__$1)){
var c__5694__auto___66035 = cljs.core.chunk_first(seq__65977_66034__$1);
var G__66036 = cljs.core.chunk_rest(seq__65977_66034__$1);
var G__66037 = c__5694__auto___66035;
var G__66038 = cljs.core.count(c__5694__auto___66035);
var G__66039 = (0);
seq__65977_66023 = G__66036;
chunk__65978_66024 = G__66037;
count__65979_66025 = G__66038;
i__65980_66026 = G__66039;
continue;
} else {
var x_66040 = cljs.core.first(seq__65977_66034__$1);
var y_66041 = (y_offset_66021 + ((100) * Math.sin((wave_t_66020 + (x_66040 * 0.005)))));
ctx.lineTo(x_66040,y_66041);


var G__66042 = cljs.core.next(seq__65977_66034__$1);
var G__66043 = null;
var G__66044 = (0);
var G__66045 = (0);
seq__65977_66023 = G__66042;
chunk__65978_66024 = G__66043;
count__65979_66025 = G__66044;
i__65980_66026 = G__66045;
continue;
}
} else {
}
}
break;
}

ctx.lineTo(width,height);

ctx.fill();

var G__66046 = (i + (1));
i = G__66046;
continue;
} else {
return null;
}
break;
}
});
/**
 * Renders an animated background canvas.
 */
bb_web_ds_tools.views.landing.background.background_canvas = (function bb_web_ds_tools$views$landing$background$background_canvas(){
var canvas_ref = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var loop_ctrl = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var resize_observer = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var dimensions = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"width","width",-384071477),(0),new cljs.core.Keyword(null,"height","height",1025178622),(0)], null));
var colors = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"c1","c1",1132530803),"#8cd0d3",new cljs.core.Keyword(null,"c2","c2",-1561880371),"#dfaf8f",new cljs.core.Keyword(null,"c3","c3",-1171815738),"#9fc59f",new cljs.core.Keyword(null,"c4","c4",1028045610),"#cc9393"], null));
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"background-canvas",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (_this){
var temp__5825__auto__ = cljs.core.deref(canvas_ref);
if(cljs.core.truth_(temp__5825__auto__)){
var canvas = temp__5825__auto__;
var ctx = canvas.getContext("2d");
var update_size = (function (){
var w = window.innerWidth;
var h = window.innerHeight;
var dpr = cljs.core.min.cljs$core$IFn$_invoke$arity$2((function (){var or__5162__auto__ = window.devicePixelRatio;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (1);
}
})(),(2));
cljs.core.reset_BANG_(dimensions,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"width","width",-384071477),w,new cljs.core.Keyword(null,"height","height",1025178622),h], null));

(canvas.width = (w * dpr));

(canvas.height = (h * dpr));

ctx.setTransform(dpr,(0),(0),dpr,(0),(0));

var temp__5825__auto____$1 = cljs.core.deref(loop_ctrl);
if(cljs.core.truth_(temp__5825__auto____$1)){
var map__65985 = temp__5825__auto____$1;
var map__65985__$1 = cljs.core.__destructure_map(map__65985);
var redraw_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65985__$1,new cljs.core.Keyword(null,"redraw!","redraw!",11312610));
return (redraw_BANG_.cljs$core$IFn$_invoke$arity$0 ? redraw_BANG_.cljs$core$IFn$_invoke$arity$0() : redraw_BANG_.call(null));
} else {
return null;
}
});
var observer = (new ResizeObserver((function (_){
return update_size();
})));
observer.observe(document.body);

cljs.core.reset_BANG_(resize_observer,observer);

update_size();

bb_web_ds_tools.views.landing.background.update_background_colors(colors);

return cljs.core.reset_BANG_(loop_ctrl,bb_web_ds_tools.components.landing.animations.common.start_managed_loop_BANG_(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"canvas","canvas",-1798817489),canvas,new cljs.core.Keyword(null,"target-fps","target-fps",-1759291412),(30),new cljs.core.Keyword(null,"static-time","static-time",1742801602),(5000),new cljs.core.Keyword(null,"on-frame","on-frame",1656727698),(function (elapsed){
var map__65990 = cljs.core.deref(dimensions);
var map__65990__$1 = cljs.core.__destructure_map(map__65990);
var width = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65990__$1,new cljs.core.Keyword(null,"width","width",-384071477));
var height = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65990__$1,new cljs.core.Keyword(null,"height","height",1025178622));
var t = (elapsed * 2.0E-4);
var cols = cljs.core.deref(colors);
if((((width > (0))) && ((height > (0))))){
return bb_web_ds_tools.views.landing.background.draw_background_pattern(ctx,width,height,t,cols);
} else {
return null;
}
})], null)));
} else {
return null;
}
}),new cljs.core.Keyword(null,"component-will-unmount","component-will-unmount",-2058314698),(function (){
var temp__5825__auto___66069 = cljs.core.deref(loop_ctrl);
if(cljs.core.truth_(temp__5825__auto___66069)){
var map__65992_66070 = temp__5825__auto___66069;
var map__65992_66071__$1 = cljs.core.__destructure_map(map__65992_66070);
var stop_BANG__66072 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65992_66071__$1,new cljs.core.Keyword(null,"stop!","stop!",726634923));
(stop_BANG__66072.cljs$core$IFn$_invoke$arity$0 ? stop_BANG__66072.cljs$core$IFn$_invoke$arity$0() : stop_BANG__66072.call(null));
} else {
}

var temp__5825__auto__ = cljs.core.deref(resize_observer);
if(cljs.core.truth_(temp__5825__auto__)){
var obs = temp__5825__auto__;
return obs.disconnect();
} else {
return null;
}
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"canvas","canvas",-1798817489),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ref","ref",1289896967),(function (p1__65981_SHARP_){
return cljs.core.reset_BANG_(canvas_ref,p1__65981_SHARP_);
}),new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true",new cljs.core.Keyword(null,"class","class",-2030961996),"fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-40"], null)], null);
})], null));
});

//# sourceMappingURL=bb_web_ds_tools.views.landing.background.js.map
