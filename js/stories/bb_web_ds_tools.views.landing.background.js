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
var module$shadow_js_shim_module$$bokuweb$zstd_wasm=$CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm || ($CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm = {});
var malli=$CLJS.malli || ($CLJS.malli = {});
var module$shadow_js_shim_module$$duckdb$duckdb_wasm=$CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm || ($CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api = {});
var com=$CLJS.com || ($CLJS.com = {});

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.views.landing.background.js");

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

var n__5762__auto___21148 = (20);
var i_21149 = (0);
while(true){
if((i_21149 < n__5762__auto___21148)){
var seed_21150 = (t + (i_21149 * 0.1));
var scale_21151 = ((100) + ((50) * Math.sin(seed_21150)));
ctx.beginPath();

(ctx.strokeStyle = (function (){var G__21137 = cljs.core.mod(i_21149,(4));
switch (G__21137) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__21137))));

}
})());

var n__5762__auto___21153__$1 = (100);
var j_21154 = (0);
while(true){
if((j_21154 < n__5762__auto___21153__$1)){
var angle_21155 = ((j_21154 * 0.1) + seed_21150);
var r_21156 = (scale_21151 + ((scale_21151 * 0.5) * Math.cos((angle_21155 * (3)))));
var x_21157 = ((width / (2)) + (r_21156 * Math.cos(angle_21155)));
var y_21158 = ((height / (2)) + (r_21156 * Math.sin(angle_21155)));
if((j_21154 === (0))){
ctx.moveTo(x_21157,y_21158);
} else {
ctx.lineTo(x_21157,y_21158);
}

var G__21159 = (j_21154 + (1));
j_21154 = G__21159;
continue;
} else {
}
break;
}

ctx.closePath();

ctx.stroke();

var G__21160 = (i_21149 + (1));
i_21149 = G__21160;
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
var wave_t_21161 = (t + (i * 1.5));
var y_offset_21162 = ((height / (2)) + ((200) * Math.sin(wave_t_21161)));
(ctx.fillStyle = (function (){var G__21138 = cljs.core.mod(i,(3));
switch (G__21138) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__21138))));

}
})());

ctx.beginPath();

ctx.moveTo((0),height);

var seq__21139_21164 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$3((0),width,(20)));
var chunk__21140_21165 = null;
var count__21141_21166 = (0);
var i__21142_21167 = (0);
while(true){
if((i__21142_21167 < count__21141_21166)){
var x_21168 = chunk__21140_21165.cljs$core$IIndexed$_nth$arity$2(null,i__21142_21167);
var y_21169 = (y_offset_21162 + ((100) * Math.sin((wave_t_21161 + (x_21168 * 0.005)))));
ctx.lineTo(x_21168,y_21169);


var G__21170 = seq__21139_21164;
var G__21171 = chunk__21140_21165;
var G__21172 = count__21141_21166;
var G__21173 = (i__21142_21167 + (1));
seq__21139_21164 = G__21170;
chunk__21140_21165 = G__21171;
count__21141_21166 = G__21172;
i__21142_21167 = G__21173;
continue;
} else {
var temp__5825__auto___21174 = cljs.core.seq(seq__21139_21164);
if(temp__5825__auto___21174){
var seq__21139_21175__$1 = temp__5825__auto___21174;
if(cljs.core.chunked_seq_QMARK_(seq__21139_21175__$1)){
var c__5694__auto___21176 = cljs.core.chunk_first(seq__21139_21175__$1);
var G__21177 = cljs.core.chunk_rest(seq__21139_21175__$1);
var G__21178 = c__5694__auto___21176;
var G__21179 = cljs.core.count(c__5694__auto___21176);
var G__21180 = (0);
seq__21139_21164 = G__21177;
chunk__21140_21165 = G__21178;
count__21141_21166 = G__21179;
i__21142_21167 = G__21180;
continue;
} else {
var x_21181 = cljs.core.first(seq__21139_21175__$1);
var y_21182 = (y_offset_21162 + ((100) * Math.sin((wave_t_21161 + (x_21181 * 0.005)))));
ctx.lineTo(x_21181,y_21182);


var G__21183 = cljs.core.next(seq__21139_21175__$1);
var G__21184 = null;
var G__21185 = (0);
var G__21186 = (0);
seq__21139_21164 = G__21183;
chunk__21140_21165 = G__21184;
count__21141_21166 = G__21185;
i__21142_21167 = G__21186;
continue;
}
} else {
}
}
break;
}

ctx.lineTo(width,height);

ctx.fill();

var G__21187 = (i + (1));
i = G__21187;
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
var map__21144 = temp__5825__auto____$1;
var map__21144__$1 = cljs.core.__destructure_map(map__21144);
var redraw_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21144__$1,new cljs.core.Keyword(null,"redraw!","redraw!",11312610));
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
var observer_21188 = (new ResizeObserver((function (_){
return update_size();
})));
observer_21188.observe(document.body);

cljs.core.reset_BANG_(resize_observer,observer_21188);
} else {
}

if(cljs.core.truth_((function (){var and__5160__auto__ = (typeof MutationObserver !== 'undefined');
if(and__5160__auto__){
return document.documentElement;
} else {
return and__5160__auto__;
}
})())){
var theme_obs_21189 = (new MutationObserver((function (_){
bb_web_ds_tools.views.landing.background.update_background_colors(colors);

var temp__5825__auto____$1 = cljs.core.deref(loop_ctrl);
if(cljs.core.truth_(temp__5825__auto____$1)){
var map__21145 = temp__5825__auto____$1;
var map__21145__$1 = cljs.core.__destructure_map(map__21145);
var redraw_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21145__$1,new cljs.core.Keyword(null,"redraw!","redraw!",11312610));
return (redraw_BANG_.cljs$core$IFn$_invoke$arity$0 ? redraw_BANG_.cljs$core$IFn$_invoke$arity$0() : redraw_BANG_.call(null));
} else {
return null;
}
})));
theme_obs_21189.observe(document.documentElement,({"attributes": true, "attributeFilter": ["style"]}));

cljs.core.reset_BANG_(mutation_observer,theme_obs_21189);
} else {
}

update_size();

bb_web_ds_tools.views.landing.background.update_background_colors(colors);

return cljs.core.reset_BANG_(loop_ctrl,bb_web_ds_tools.components.landing.animations.common.start_managed_loop_BANG_(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"canvas","canvas",-1798817489),canvas,new cljs.core.Keyword(null,"target-fps","target-fps",-1759291412),(30),new cljs.core.Keyword(null,"static-time","static-time",1742801602),(5000),new cljs.core.Keyword(null,"on-frame","on-frame",1656727698),(function (elapsed){
var map__21146 = cljs.core.deref(dimensions);
var map__21146__$1 = cljs.core.__destructure_map(map__21146);
var width = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21146__$1,new cljs.core.Keyword(null,"width","width",-384071477));
var height = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21146__$1,new cljs.core.Keyword(null,"height","height",1025178622));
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
var temp__5825__auto___21190 = cljs.core.deref(loop_ctrl);
if(cljs.core.truth_(temp__5825__auto___21190)){
var map__21147_21191 = temp__5825__auto___21190;
var map__21147_21192__$1 = cljs.core.__destructure_map(map__21147_21191);
var stop_BANG__21193 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21147_21192__$1,new cljs.core.Keyword(null,"stop!","stop!",726634923));
(stop_BANG__21193.cljs$core$IFn$_invoke$arity$0 ? stop_BANG__21193.cljs$core$IFn$_invoke$arity$0() : stop_BANG__21193.call(null));
} else {
}

var temp__5825__auto___21194 = cljs.core.deref(resize_observer);
if(cljs.core.truth_(temp__5825__auto___21194)){
var obs_21195 = temp__5825__auto___21194;
obs_21195.disconnect();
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
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"canvas","canvas",-1798817489),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ref","ref",1289896967),(function (p1__21143_SHARP_){
return cljs.core.reset_BANG_(canvas_ref,p1__21143_SHARP_);
}),new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true",new cljs.core.Keyword(null,"class","class",-2030961996),"fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-40"], null)], null);
})], null));
});

//# sourceMappingURL=bb_web_ds_tools.views.landing.background.js.map
