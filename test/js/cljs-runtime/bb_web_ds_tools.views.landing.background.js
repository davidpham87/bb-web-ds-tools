import "./cljs_env.js";
import "./cljs.core.js";
import "./reagent.core.js";
goog.provide('bb_web_ds_tools.views.landing.background');
/**
 * Updates the color state based on CSS variables.
 */
bb_web_ds_tools.views.landing.background.update_background_colors = (function bb_web_ds_tools$views$landing$background$update_background_colors(colors){
var style = getComputedStyle(document.body);
var get_color = (function (k){
var v = style.getPropertyValue(k);
if(cljs.core.empty_QMARK_(v)){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(colors),k);
} else {
return clojure.string.trim(v);
}
});
return cljs.core.reset_BANG_(colors,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"c1","c1",1132530803),get_color("--text-accent"),new cljs.core.Keyword(null,"c2","c2",-1561880371),get_color("--text-secondary"),new cljs.core.Keyword(null,"c3","c3",-1171815738),get_color("--bg-button-primary"),new cljs.core.Keyword(null,"c4","c4",1028045610),get_color("--text-danger")], null));
});
/**
 * Draws the animated background pattern on the canvas.
 */
bb_web_ds_tools.views.landing.background.draw_background_pattern = (function bb_web_ds_tools$views$landing$background$draw_background_pattern(ctx,width,height,t,cols){
ctx.clearRect((0),(0),width,height);

(ctx.lineWidth = (2));

(ctx.globalAlpha = 0.15);

var n__5762__auto___65788 = (20);
var i_65792 = (0);
while(true){
if((i_65792 < n__5762__auto___65788)){
var seed_65793 = (t + (i_65792 * 0.1));
var scale_65794 = ((100) + ((50) * Math.sin(seed_65793)));
ctx.beginPath();

(ctx.strokeStyle = (function (){var G__65755 = cljs.core.mod(i_65792,(4));
switch (G__65755) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__65755))));

}
})());

var n__5762__auto___65796__$1 = (100);
var j_65797 = (0);
while(true){
if((j_65797 < n__5762__auto___65796__$1)){
var angle_65798 = ((j_65797 * 0.1) + seed_65793);
var r_65799 = (scale_65794 + ((scale_65794 * 0.5) * Math.cos((angle_65798 * (3)))));
var x_65800 = ((width / (2)) + (r_65799 * Math.cos(angle_65798)));
var y_65801 = ((height / (2)) + (r_65799 * Math.sin(angle_65798)));
if((j_65797 === (0))){
ctx.moveTo(x_65800,y_65801);
} else {
ctx.lineTo(x_65800,y_65801);
}

var G__65806 = (j_65797 + (1));
j_65797 = G__65806;
continue;
} else {
}
break;
}

ctx.closePath();

ctx.stroke();

var G__65807 = (i_65792 + (1));
i_65792 = G__65807;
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
var wave_t_65808 = (t + (i * 1.5));
var y_offset_65809 = ((height / (2)) + ((200) * Math.sin(wave_t_65808)));
(ctx.fillStyle = (function (){var G__65761 = cljs.core.mod(i,(3));
switch (G__65761) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__65761))));

}
})());

ctx.beginPath();

ctx.moveTo((0),height);

var seq__65762_65811 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$3((0),width,(20)));
var chunk__65763_65812 = null;
var count__65764_65813 = (0);
var i__65765_65814 = (0);
while(true){
if((i__65765_65814 < count__65764_65813)){
var x_65815 = chunk__65763_65812.cljs$core$IIndexed$_nth$arity$2(null,i__65765_65814);
var y_65816 = (y_offset_65809 + ((100) * Math.sin((wave_t_65808 + (x_65815 * 0.005)))));
ctx.lineTo(x_65815,y_65816);


var G__65817 = seq__65762_65811;
var G__65818 = chunk__65763_65812;
var G__65819 = count__65764_65813;
var G__65820 = (i__65765_65814 + (1));
seq__65762_65811 = G__65817;
chunk__65763_65812 = G__65818;
count__65764_65813 = G__65819;
i__65765_65814 = G__65820;
continue;
} else {
var temp__5825__auto___65821 = cljs.core.seq(seq__65762_65811);
if(temp__5825__auto___65821){
var seq__65762_65822__$1 = temp__5825__auto___65821;
if(cljs.core.chunked_seq_QMARK_(seq__65762_65822__$1)){
var c__5694__auto___65823 = cljs.core.chunk_first(seq__65762_65822__$1);
var G__65824 = cljs.core.chunk_rest(seq__65762_65822__$1);
var G__65825 = c__5694__auto___65823;
var G__65826 = cljs.core.count(c__5694__auto___65823);
var G__65827 = (0);
seq__65762_65811 = G__65824;
chunk__65763_65812 = G__65825;
count__65764_65813 = G__65826;
i__65765_65814 = G__65827;
continue;
} else {
var x_65828 = cljs.core.first(seq__65762_65822__$1);
var y_65829 = (y_offset_65809 + ((100) * Math.sin((wave_t_65808 + (x_65828 * 0.005)))));
ctx.lineTo(x_65828,y_65829);


var G__65830 = cljs.core.next(seq__65762_65822__$1);
var G__65831 = null;
var G__65832 = (0);
var G__65833 = (0);
seq__65762_65811 = G__65830;
chunk__65763_65812 = G__65831;
count__65764_65813 = G__65832;
i__65765_65814 = G__65833;
continue;
}
} else {
}
}
break;
}

ctx.lineTo(width,height);

ctx.fill();

var G__65834 = (i + (1));
i = G__65834;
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
var animation_id = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var resize_observer = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var dimensions = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"width","width",-384071477),(0),new cljs.core.Keyword(null,"height","height",1025178622),(0)], null));
var colors = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"c1","c1",1132530803),"#8cd0d3",new cljs.core.Keyword(null,"c2","c2",-1561880371),"#dfaf8f",new cljs.core.Keyword(null,"c3","c3",-1171815738),"#9fc59f",new cljs.core.Keyword(null,"c4","c4",1028045610),"#cc9393"], null));
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"background-canvas",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (this$){
var temp__5825__auto__ = cljs.core.deref(canvas_ref);
if(cljs.core.truth_(temp__5825__auto__)){
var canvas = temp__5825__auto__;
var ctx = canvas.getContext("2d");
var update_size = (function (){
var w = window.innerWidth;
var h = window.innerHeight;
cljs.core.reset_BANG_(dimensions,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"width","width",-384071477),w,new cljs.core.Keyword(null,"height","height",1025178622),h], null));

(canvas.width = w);

return (canvas.height = h);
});
var observer = (new ResizeObserver((function (_){
return update_size();
})));
observer.observe(document.body);

cljs.core.reset_BANG_(resize_observer,observer);

update_size();

bb_web_ds_tools.views.landing.background.update_background_colors(colors);

var start_time = Date.now();
var loop_fn = (function bb_web_ds_tools$views$landing$background$background_canvas_$_loop_fn(){
var elapsed = (Date.now() - start_time);
var map__65773 = cljs.core.deref(dimensions);
var map__65773__$1 = cljs.core.__destructure_map(map__65773);
var width = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65773__$1,new cljs.core.Keyword(null,"width","width",-384071477));
var height = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65773__$1,new cljs.core.Keyword(null,"height","height",1025178622));
var t = (elapsed * 2.0E-4);
var cols = cljs.core.deref(colors);
if((((width > (0))) && ((height > (0))))){
bb_web_ds_tools.views.landing.background.draw_background_pattern(ctx,width,height,t,cols);
} else {
}

return cljs.core.reset_BANG_(animation_id,requestAnimationFrame(bb_web_ds_tools$views$landing$background$background_canvas_$_loop_fn));
});
return loop_fn();
} else {
return null;
}
}),new cljs.core.Keyword(null,"component-will-unmount","component-will-unmount",-2058314698),(function (){
var temp__5825__auto___65835 = cljs.core.deref(animation_id);
if(cljs.core.truth_(temp__5825__auto___65835)){
var id_65836 = temp__5825__auto___65835;
cancelAnimationFrame(id_65836);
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
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"canvas","canvas",-1798817489),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ref","ref",1289896967),(function (p1__65766_SHARP_){
return cljs.core.reset_BANG_(canvas_ref,p1__65766_SHARP_);
}),new cljs.core.Keyword(null,"class","class",-2030961996),"fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-40"], null)], null);
})], null));
});

//# sourceMappingURL=bb_web_ds_tools.views.landing.background.js.map
