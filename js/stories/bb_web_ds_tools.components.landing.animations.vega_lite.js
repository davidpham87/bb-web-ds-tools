var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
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

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.components.landing.animations.vega_lite.js");

goog.provide('bb_web_ds_tools.components.landing.animations.vega_lite');
bb_web_ds_tools.components.landing.animations.vega_lite.font_size = (14);
bb_web_ds_tools.components.landing.animations.vega_lite.draw_code_snippet = (function bb_web_ds_tools$components$landing$animations$vega_lite$draw_code_snippet(ctx,_w,_h,_t,phase,cx,cy){
var code_snippet = "{:mark :bar :encoding ...}";
(ctx.font = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.vega_lite.font_size)+"px monospace"));

(ctx.textAlign = "center");

(ctx.textBaseline = "middle");

(ctx.fillStyle = new cljs.core.Keyword("portal.colors","keyword","portal.colors/keyword",-1873282591).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

var progress = (phase / (1500));
var chars_to_show = cljs.core.min.cljs$core$IFn$_invoke$arity$2(((code_snippet).length),Math.floor((progress * ((code_snippet).length))));
return ctx.fillText(cljs.core.subs.cljs$core$IFn$_invoke$arity$3(code_snippet,(0),chars_to_show),cx,cy);
});
bb_web_ds_tools.components.landing.animations.vega_lite.draw_bar_chart = (function bb_web_ds_tools$components$landing$animations$vega_lite$draw_bar_chart(ctx,_w,_h,_t,chart_phase,cx,cy){
var transition = (500);
var progress = cljs.core.min.cljs$core$IFn$_invoke$arity$2(1.0,(chart_phase / transition));
var alpha = (((chart_phase > (1500)))?(1.0 - ((chart_phase - (1500)) / (500))):1.0);
(ctx.globalAlpha = (progress * alpha));

(ctx.fillStyle = new cljs.core.Keyword("portal.colors","diff-add","portal.colors/diff-add",1253946866).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

var bar_w = (40);
var gap = (20);
var start_x = (cx - (1.5 * (bar_w + gap)));
var n__5762__auto__ = (3);
var i = (0);
while(true){
if((i < n__5762__auto__)){
var h_25641 = ((50) + (i * (30)));
var x_25642 = (start_x + (i * (bar_w + gap)));
ctx.fillRect(x_25642,(cy - (h_25641 - (50))),bar_w,h_25641);

var G__25643 = (i + (1));
i = G__25643;
continue;
} else {
return null;
}
break;
}
});
bb_web_ds_tools.components.landing.animations.vega_lite.draw_line_chart = (function bb_web_ds_tools$components$landing$animations$vega_lite$draw_line_chart(ctx,w,_h,_t,chart_phase,cy){
var transition = (500);
var local_t = (chart_phase - (2000));
var progress = cljs.core.min.cljs$core$IFn$_invoke$arity$2(1.0,(local_t / transition));
var alpha = (((local_t > (1500)))?(1.0 - ((local_t - (1500)) / (500))):1.0);
(ctx.globalAlpha = (progress * alpha));

(ctx.strokeStyle = new cljs.core.Keyword("portal.colors","number","portal.colors/number",2107558552).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

(ctx.lineWidth = (4));

ctx.beginPath();

var points_25644 = (10);
var step_25645 = (w / points_25644);
var n__5762__auto___25646 = points_25644;
var i_25647 = (0);
while(true){
if((i_25647 < n__5762__auto___25646)){
var x_25648 = (i_25647 * step_25645);
var y_25649 = (cy + ((60) * Math.sin((i_25647 * 0.8))));
if((i_25647 === (0))){
ctx.moveTo(x_25648,y_25649);
} else {
ctx.lineTo(x_25648,y_25649);
}

var G__25650 = (i_25647 + (1));
i_25647 = G__25650;
continue;
} else {
}
break;
}

return ctx.stroke();
});
bb_web_ds_tools.components.landing.animations.vega_lite.draw_scatter_plot = (function bb_web_ds_tools$components$landing$animations$vega_lite$draw_scatter_plot(ctx,w,h,_t,chart_phase,cx,cy){
var transition = (500);
var local_t = (chart_phase - (4000));
var progress = cljs.core.min.cljs$core$IFn$_invoke$arity$2(1.0,(local_t / transition));
(ctx.globalAlpha = progress);

(ctx.fillStyle = new cljs.core.Keyword("portal.colors","string","portal.colors/string",-1452455936).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

var n__5762__auto__ = (20);
var i = (0);
while(true){
if((i < n__5762__auto__)){
var x_25651 = ((cljs.core.mod((i * (123)),w)) + (- (w / (2))));
var y_25652 = ((cljs.core.mod((i * (456)),h)) + (- (h / (2))));
ctx.beginPath();

ctx.arc((cx + (Math.cos(i) * (i * (5)))),(cy + (Math.sin(i) * (i * (3)))),(5),(0),(Math.PI * (2)));

ctx.fill();

var G__25653 = (i + (1));
i = G__25653;
continue;
} else {
return null;
}
break;
}
});
bb_web_ds_tools.components.landing.animations.vega_lite.draw_charts = (function bb_web_ds_tools$components$landing$animations$vega_lite$draw_charts(ctx,w,h,t,phase,cx,cy){
var chart_phase = (phase - (2000));
if((chart_phase < (2000))){
bb_web_ds_tools.components.landing.animations.vega_lite.draw_bar_chart(ctx,w,h,t,chart_phase,cx,cy);
} else {
}

if((((chart_phase >= (2000))) && ((chart_phase < (4000))))){
bb_web_ds_tools.components.landing.animations.vega_lite.draw_line_chart(ctx,w,h,t,chart_phase,cy);
} else {
}

if((chart_phase >= (4000))){
bb_web_ds_tools.components.landing.animations.vega_lite.draw_scatter_plot(ctx,w,h,t,chart_phase,cx,cy);
} else {
}

return (ctx.globalAlpha = 1.0);
});
bb_web_ds_tools.components.landing.animations.vega_lite.draw_vega_lite = (function bb_web_ds_tools$components$landing$animations$vega_lite$draw_vega_lite(ctx,w,h,t){
(bb_web_ds_tools.components.landing.animations.common.clear_rect.cljs$core$IFn$_invoke$arity$3 ? bb_web_ds_tools.components.landing.animations.common.clear_rect.cljs$core$IFn$_invoke$arity$3(ctx,w,h) : bb_web_ds_tools.components.landing.animations.common.clear_rect.call(null,ctx,w,h));

var cx = (w / (2));
var cy = (h / (2));
var cycle = (8000);
var phase = cljs.core.mod(t,cycle);
if((phase < (2000))){
return bb_web_ds_tools.components.landing.animations.vega_lite.draw_code_snippet(ctx,w,h,t,phase,cx,cy);
} else {
return bb_web_ds_tools.components.landing.animations.vega_lite.draw_charts(ctx,w,h,t,phase,cx,cy);

}
});

//# sourceMappingURL=bb_web_ds_tools.components.landing.animations.vega_lite.js.map
