var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./clojure.string.js");
require("./reagent.core.js");
require("./bb_web_ds_tools.components.landing.animations.common.js");
var cognitect=$CLJS.cognitect || ($CLJS.cognitect = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$language$json$monaco_contribution=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$language$json$monaco_contribution || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$language$json$monaco_contribution = {});
var borkdude=$CLJS.borkdude || ($CLJS.borkdude = {});
var re_frame=$CLJS.re_frame || ($CLJS.re_frame = {});
var module$shadow_js_shim_module$react=$CLJS.module$shadow_js_shim_module$react || ($CLJS.module$shadow_js_shim_module$react = {});
var reitit=$CLJS.reitit || ($CLJS.reitit = {});
var clojure=$CLJS.clojure || ($CLJS.clojure = {});
var bb_web_ds_tools=$CLJS.bb_web_ds_tools || ($CLJS.bb_web_ds_tools = {});
var sci=$CLJS.sci || ($CLJS.sci = {});
var cljs=$CLJS.cljs || ($CLJS.cljs = {});
var module$shadow_js_shim_module$papaparse=$CLJS.module$shadow_js_shim_module$papaparse || ($CLJS.module$shadow_js_shim_module$papaparse = {});
var shadow=$CLJS.shadow || ($CLJS.shadow = {});
var module$shadow_js_shim_module$react_dom=$CLJS.module$shadow_js_shim_module$react_dom || ($CLJS.module$shadow_js_shim_module$react_dom = {});
var meta_merge=$CLJS.meta_merge || ($CLJS.meta_merge = {});
var goog=$CLJS.goog || ($CLJS.goog = {});
var reagent=$CLJS.reagent || ($CLJS.reagent = {});
var camel_snake_kebab=$CLJS.camel_snake_kebab || ($CLJS.camel_snake_kebab = {});
var module$shadow_js_shim_module$js_yaml=$CLJS.module$shadow_js_shim_module$js_yaml || ($CLJS.module$shadow_js_shim_module$js_yaml = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$sql$sql_contribution=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$sql$sql_contribution || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$sql$sql_contribution = {});
var module$shadow_js_shim_module$lz_string=$CLJS.module$shadow_js_shim_module$lz_string || ($CLJS.module$shadow_js_shim_module$lz_string = {});
var portal=$CLJS.portal || ($CLJS.portal = {});
var edamame=$CLJS.edamame || ($CLJS.edamame = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$python$python_contribution=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$python$python_contribution || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$python$python_contribution = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$r$r_contribution=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$r$r_contribution || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$r$r_contribution = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$clojure$clojure_contribution=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$clojure$clojure_contribution || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$basic_languages$clojure$clojure_contribution = {});
var datascript=$CLJS.datascript || ($CLJS.datascript = {});
var module$shadow_js_shim_module$$bokuweb$zstd_wasm=$CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm || ($CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm = {});
var malli=$CLJS.malli || ($CLJS.malli = {});
var module$shadow_js_shim_module$$duckdb$duckdb_wasm=$CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm || ($CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm = {});
var me=$CLJS.me || ($CLJS.me = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api = {});
var extend_clj=$CLJS.extend_clj || ($CLJS.extend_clj = {});
var com=$CLJS.com || ($CLJS.com = {});

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.views.landing.background.js");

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

var n__5762__auto___25425 = (20);
var i_25426 = (0);
while(true){
if((i_25426 < n__5762__auto___25425)){
var seed_25427 = (t + (i_25426 * 0.1));
var scale_25428 = ((100) + ((50) * Math.sin(seed_25427)));
ctx.beginPath();

(ctx.strokeStyle = (function (){var G__25412 = cljs.core.mod(i_25426,(4));
switch (G__25412) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__25412))));

}
})());

var n__5762__auto___25430__$1 = (100);
var j_25431 = (0);
while(true){
if((j_25431 < n__5762__auto___25430__$1)){
var angle_25432 = ((j_25431 * 0.1) + seed_25427);
var r_25433 = (scale_25428 + ((scale_25428 * 0.5) * Math.cos((angle_25432 * (3)))));
var x_25434 = ((width / (2)) + (r_25433 * Math.cos(angle_25432)));
var y_25435 = ((height / (2)) + (r_25433 * Math.sin(angle_25432)));
if((j_25431 === (0))){
ctx.moveTo(x_25434,y_25435);
} else {
ctx.lineTo(x_25434,y_25435);
}

var G__25436 = (j_25431 + (1));
j_25431 = G__25436;
continue;
} else {
}
break;
}

ctx.closePath();

ctx.stroke();

var G__25437 = (i_25426 + (1));
i_25426 = G__25437;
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
var wave_t_25438 = (t + (i * 1.5));
var y_offset_25439 = ((height / (2)) + ((200) * Math.sin(wave_t_25438)));
(ctx.fillStyle = (function (){var G__25413 = cljs.core.mod(i,(3));
switch (G__25413) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__25413))));

}
})());

ctx.beginPath();

ctx.moveTo((0),height);

var seq__25414_25441 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$3((0),width,(20)));
var chunk__25415_25442 = null;
var count__25416_25443 = (0);
var i__25417_25444 = (0);
while(true){
if((i__25417_25444 < count__25416_25443)){
var x_25445 = chunk__25415_25442.cljs$core$IIndexed$_nth$arity$2(null,i__25417_25444);
var y_25446 = (y_offset_25439 + ((100) * Math.sin((wave_t_25438 + (x_25445 * 0.005)))));
ctx.lineTo(x_25445,y_25446);


var G__25447 = seq__25414_25441;
var G__25448 = chunk__25415_25442;
var G__25449 = count__25416_25443;
var G__25450 = (i__25417_25444 + (1));
seq__25414_25441 = G__25447;
chunk__25415_25442 = G__25448;
count__25416_25443 = G__25449;
i__25417_25444 = G__25450;
continue;
} else {
var temp__5825__auto___25452 = cljs.core.seq(seq__25414_25441);
if(temp__5825__auto___25452){
var seq__25414_25453__$1 = temp__5825__auto___25452;
if(cljs.core.chunked_seq_QMARK_(seq__25414_25453__$1)){
var c__5694__auto___25454 = cljs.core.chunk_first(seq__25414_25453__$1);
var G__25455 = cljs.core.chunk_rest(seq__25414_25453__$1);
var G__25456 = c__5694__auto___25454;
var G__25457 = cljs.core.count(c__5694__auto___25454);
var G__25458 = (0);
seq__25414_25441 = G__25455;
chunk__25415_25442 = G__25456;
count__25416_25443 = G__25457;
i__25417_25444 = G__25458;
continue;
} else {
var x_25459 = cljs.core.first(seq__25414_25453__$1);
var y_25460 = (y_offset_25439 + ((100) * Math.sin((wave_t_25438 + (x_25459 * 0.005)))));
ctx.lineTo(x_25459,y_25460);


var G__25461 = cljs.core.next(seq__25414_25453__$1);
var G__25462 = null;
var G__25463 = (0);
var G__25464 = (0);
seq__25414_25441 = G__25461;
chunk__25415_25442 = G__25462;
count__25416_25443 = G__25463;
i__25417_25444 = G__25464;
continue;
}
} else {
}
}
break;
}

ctx.lineTo(width,height);

ctx.fill();

var G__25465 = (i + (1));
i = G__25465;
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
var map__25419 = temp__5825__auto____$1;
var map__25419__$1 = cljs.core.__destructure_map(map__25419);
var redraw_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25419__$1,new cljs.core.Keyword(null,"redraw!","redraw!",11312610));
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
var map__25420 = cljs.core.deref(dimensions);
var map__25420__$1 = cljs.core.__destructure_map(map__25420);
var width = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25420__$1,new cljs.core.Keyword(null,"width","width",-384071477));
var height = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25420__$1,new cljs.core.Keyword(null,"height","height",1025178622));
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
var temp__5825__auto___25468 = cljs.core.deref(loop_ctrl);
if(cljs.core.truth_(temp__5825__auto___25468)){
var map__25421_25469 = temp__5825__auto___25468;
var map__25421_25470__$1 = cljs.core.__destructure_map(map__25421_25469);
var stop_BANG__25471 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25421_25470__$1,new cljs.core.Keyword(null,"stop!","stop!",726634923));
(stop_BANG__25471.cljs$core$IFn$_invoke$arity$0 ? stop_BANG__25471.cljs$core$IFn$_invoke$arity$0() : stop_BANG__25471.call(null));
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
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"canvas","canvas",-1798817489),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ref","ref",1289896967),(function (p1__25418_SHARP_){
return cljs.core.reset_BANG_(canvas_ref,p1__25418_SHARP_);
}),new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true",new cljs.core.Keyword(null,"class","class",-2030961996),"fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-40"], null)], null);
})], null));
});

//# sourceMappingURL=bb_web_ds_tools.views.landing.background.js.map
