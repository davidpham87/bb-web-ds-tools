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
if(cljs.core.truth_((function (){var and__5160__auto__ = (typeof document !== 'undefined');
if(and__5160__auto__){
var and__5160__auto____$1 = (typeof getComputedStyle !== 'undefined');
if(and__5160__auto____$1){
return document.body;
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())){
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
} else {
return null;
}
});
/**
 * Draws the animated background pattern on the canvas.
 */
bb_web_ds_tools.views.landing.background.draw_background_pattern = (function bb_web_ds_tools$views$landing$background$draw_background_pattern(ctx,width,height,t,cols){
ctx.clearRect((0),(0),width,height);

(ctx.lineWidth = (2));

(ctx.globalAlpha = 0.15);

var n__5762__auto___41516 = (20);
var i_41517 = (0);
while(true){
if((i_41517 < n__5762__auto___41516)){
var seed_41518 = (t + (i_41517 * 0.1));
var scale_41519 = ((100) + ((50) * Math.sin(seed_41518)));
ctx.beginPath();

(ctx.strokeStyle = (function (){var G__41502 = cljs.core.mod(i_41517,(4));
switch (G__41502) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__41502))));

}
})());

var n__5762__auto___41521__$1 = (100);
var j_41522 = (0);
while(true){
if((j_41522 < n__5762__auto___41521__$1)){
var angle_41523 = ((j_41522 * 0.1) + seed_41518);
var r_41524 = (scale_41519 + ((scale_41519 * 0.5) * Math.cos((angle_41523 * (3)))));
var x_41525 = ((width / (2)) + (r_41524 * Math.cos(angle_41523)));
var y_41526 = ((height / (2)) + (r_41524 * Math.sin(angle_41523)));
if((j_41522 === (0))){
ctx.moveTo(x_41525,y_41526);
} else {
ctx.lineTo(x_41525,y_41526);
}

var G__41528 = (j_41522 + (1));
j_41522 = G__41528;
continue;
} else {
}
break;
}

ctx.closePath();

ctx.stroke();

var G__41529 = (i_41517 + (1));
i_41517 = G__41529;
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
var wave_t_41531 = (t + (i * 1.5));
var y_offset_41532 = ((height / (2)) + ((200) * Math.sin(wave_t_41531)));
(ctx.fillStyle = (function (){var G__41503 = cljs.core.mod(i,(3));
switch (G__41503) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__41503))));

}
})());

ctx.beginPath();

ctx.moveTo((0),height);

var seq__41504_41534 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$3((0),width,(20)));
var chunk__41505_41535 = null;
var count__41506_41536 = (0);
var i__41507_41537 = (0);
while(true){
if((i__41507_41537 < count__41506_41536)){
var x_41538 = chunk__41505_41535.cljs$core$IIndexed$_nth$arity$2(null,i__41507_41537);
var y_41539 = (y_offset_41532 + ((100) * Math.sin((wave_t_41531 + (x_41538 * 0.005)))));
ctx.lineTo(x_41538,y_41539);


var G__41540 = seq__41504_41534;
var G__41541 = chunk__41505_41535;
var G__41542 = count__41506_41536;
var G__41543 = (i__41507_41537 + (1));
seq__41504_41534 = G__41540;
chunk__41505_41535 = G__41541;
count__41506_41536 = G__41542;
i__41507_41537 = G__41543;
continue;
} else {
var temp__5825__auto___41544 = cljs.core.seq(seq__41504_41534);
if(temp__5825__auto___41544){
var seq__41504_41545__$1 = temp__5825__auto___41544;
if(cljs.core.chunked_seq_QMARK_(seq__41504_41545__$1)){
var c__5694__auto___41546 = cljs.core.chunk_first(seq__41504_41545__$1);
var G__41547 = cljs.core.chunk_rest(seq__41504_41545__$1);
var G__41548 = c__5694__auto___41546;
var G__41549 = cljs.core.count(c__5694__auto___41546);
var G__41550 = (0);
seq__41504_41534 = G__41547;
chunk__41505_41535 = G__41548;
count__41506_41536 = G__41549;
i__41507_41537 = G__41550;
continue;
} else {
var x_41551 = cljs.core.first(seq__41504_41545__$1);
var y_41552 = (y_offset_41532 + ((100) * Math.sin((wave_t_41531 + (x_41551 * 0.005)))));
ctx.lineTo(x_41551,y_41552);


var G__41553 = cljs.core.next(seq__41504_41545__$1);
var G__41554 = null;
var G__41555 = (0);
var G__41556 = (0);
seq__41504_41534 = G__41553;
chunk__41505_41535 = G__41554;
count__41506_41536 = G__41555;
i__41507_41537 = G__41556;
continue;
}
} else {
}
}
break;
}

ctx.lineTo(width,height);

ctx.fill();

var G__41557 = (i + (1));
i = G__41557;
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
var canvas_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var loop_ctrl = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var resize_observer = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var mutation_observer = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var dimensions = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"width","width",-384071477),(0),new cljs.core.Keyword(null,"height","height",1025178622),(0)], null));
var colors = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"c1","c1",1132530803),"#8cd0d3",new cljs.core.Keyword(null,"c2","c2",-1561880371),"#dfaf8f",new cljs.core.Keyword(null,"c3","c3",-1171815738),"#9fc59f",new cljs.core.Keyword(null,"c4","c4",1028045610),"#cc9393"], null));
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"background-canvas",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (_this){
var temp__5825__auto__ = cljs.core.deref(canvas_ref);
if(cljs.core.truth_(temp__5825__auto__)){
var canvas = temp__5825__auto__;
if((((typeof window !== 'undefined')) && ((typeof document !== 'undefined')))){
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
var map__41511 = temp__5825__auto____$1;
var map__41511__$1 = cljs.core.__destructure_map(map__41511);
var redraw_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41511__$1,new cljs.core.Keyword(null,"redraw!","redraw!",11312610));
return (redraw_BANG_.cljs$core$IFn$_invoke$arity$0 ? redraw_BANG_.cljs$core$IFn$_invoke$arity$0() : redraw_BANG_.call(null));
} else {
return null;
}
});
if(cljs.core.truth_((function (){var and__5160__auto__ = (typeof ResizeObserver !== 'undefined');
if(and__5160__auto__){
return document.body;
} else {
return and__5160__auto__;
}
})())){
var observer_41558 = (new ResizeObserver((function (_){
return update_size();
})));
observer_41558.observe(document.body);

cljs.core.reset_BANG_(resize_observer,observer_41558);
} else {
}

if(cljs.core.truth_((function (){var and__5160__auto__ = (typeof MutationObserver !== 'undefined');
if(and__5160__auto__){
return document.documentElement;
} else {
return and__5160__auto__;
}
})())){
var theme_obs_41562 = (new MutationObserver((function (_){
bb_web_ds_tools.views.landing.background.update_background_colors(colors);

var temp__5825__auto____$1 = cljs.core.deref(loop_ctrl);
if(cljs.core.truth_(temp__5825__auto____$1)){
var map__41512 = temp__5825__auto____$1;
var map__41512__$1 = cljs.core.__destructure_map(map__41512);
var redraw_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41512__$1,new cljs.core.Keyword(null,"redraw!","redraw!",11312610));
return (redraw_BANG_.cljs$core$IFn$_invoke$arity$0 ? redraw_BANG_.cljs$core$IFn$_invoke$arity$0() : redraw_BANG_.call(null));
} else {
return null;
}
})));
theme_obs_41562.observe(document.documentElement,({"attributes": true, "attributeFilter": ["style"]}));

cljs.core.reset_BANG_(mutation_observer,theme_obs_41562);
} else {
}

update_size();

bb_web_ds_tools.views.landing.background.update_background_colors(colors);

return cljs.core.reset_BANG_(loop_ctrl,bb_web_ds_tools.components.landing.animations.common.start_managed_loop_BANG_(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"canvas","canvas",-1798817489),canvas,new cljs.core.Keyword(null,"target-fps","target-fps",-1759291412),(30),new cljs.core.Keyword(null,"static-time","static-time",1742801602),(5000),new cljs.core.Keyword(null,"on-frame","on-frame",1656727698),(function (elapsed){
var map__41513 = cljs.core.deref(dimensions);
var map__41513__$1 = cljs.core.__destructure_map(map__41513);
var width = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41513__$1,new cljs.core.Keyword(null,"width","width",-384071477));
var height = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41513__$1,new cljs.core.Keyword(null,"height","height",1025178622));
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
} else {
return null;
}
}),new cljs.core.Keyword(null,"component-will-unmount","component-will-unmount",-2058314698),(function (){
var temp__5825__auto___41563 = cljs.core.deref(loop_ctrl);
if(cljs.core.truth_(temp__5825__auto___41563)){
var map__41514_41564 = temp__5825__auto___41563;
var map__41514_41565__$1 = cljs.core.__destructure_map(map__41514_41564);
var stop_BANG__41566 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41514_41565__$1,new cljs.core.Keyword(null,"stop!","stop!",726634923));
(stop_BANG__41566.cljs$core$IFn$_invoke$arity$0 ? stop_BANG__41566.cljs$core$IFn$_invoke$arity$0() : stop_BANG__41566.call(null));
} else {
}

var temp__5825__auto___41567 = cljs.core.deref(resize_observer);
if(cljs.core.truth_(temp__5825__auto___41567)){
var obs_41568 = temp__5825__auto___41567;
obs_41568.disconnect();
} else {
}

var temp__5825__auto__ = cljs.core.deref(mutation_observer);
if(cljs.core.truth_(temp__5825__auto__)){
var m_obs = temp__5825__auto__;
return m_obs.disconnect();
} else {
return null;
}
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"canvas","canvas",-1798817489),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ref","ref",1289896967),(function (p1__41510_SHARP_){
return cljs.core.reset_BANG_(canvas_ref,p1__41510_SHARP_);
}),new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true",new cljs.core.Keyword(null,"class","class",-2030961996),"fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-40"], null)], null);
})], null));
});

//# sourceMappingURL=bb_web_ds_tools.views.landing.background.js.map
