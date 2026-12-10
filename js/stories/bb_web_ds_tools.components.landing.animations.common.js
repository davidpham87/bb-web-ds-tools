var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./reagent.core.js");
require("./bb_web_ds_tools.utils.themes.js");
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

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.components.landing.animations.common.js");

goog.provide('bb_web_ds_tools.components.landing.animations.common');
bb_web_ds_tools.components.landing.animations.common.zenburn = bb_web_ds_tools.utils.themes.get_theme(new cljs.core.Keyword(null,"zenburn","zenburn",-688714384));
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.components !== 'undefined') && (typeof bb_web_ds_tools.components.landing !== 'undefined') && (typeof bb_web_ds_tools.components.landing.animations !== 'undefined') && (typeof bb_web_ds_tools.components.landing.animations.common !== 'undefined') && (typeof bb_web_ds_tools.components.landing.animations.common.animations_paused_QMARK_ !== 'undefined')){
} else {
bb_web_ds_tools.components.landing.animations.common.animations_paused_QMARK_ = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
/**
 * Toggles the global paused state for landing page canvas animations.
 */
bb_web_ds_tools.components.landing.animations.common.toggle_animations_paused_BANG_ = (function bb_web_ds_tools$components$landing$animations$common$toggle_animations_paused_BANG_(){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.components.landing.animations.common.animations_paused_QMARK_,cljs.core.not);
});
/**
 * Returns true when the user prefers reduced motion.
 */
bb_web_ds_tools.components.landing.animations.common.prefers_reduced_motion_QMARK_ = (function bb_web_ds_tools$components$landing$animations$common$prefers_reduced_motion_QMARK_(){
return cljs.core.boolean$((function (){var and__5160__auto__ = (typeof window !== 'undefined');
if(and__5160__auto__){
var and__5160__auto____$1 = window.matchMedia;
if(cljs.core.truth_(and__5160__auto____$1)){
return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})());
});
bb_web_ds_tools.components.landing.animations.common.clear = (function bb_web_ds_tools$components$landing$animations$common$clear(ctx,w,h){
return ctx.clearRect((0),(0),w,h);
});
bb_web_ds_tools.components.landing.animations.common.clear_rect = bb_web_ds_tools.components.landing.animations.common.clear;
/**
 * Starts a lifecycle-managed requestAnimationFrame loop for a canvas.
 * 
 *   Automatically:
 *   - Draws a single static representative frame when prefers-reduced-motion: reduce is active.
 *   - Pauses/resumes when `animations-paused?` changes.
 *   - Pauses when `document.hidden` is true (visibilitychange).
 *   - Pauses when off-screen via `contentvisibilityautostatechange` when supported,
 *  falling back to `IntersectionObserver` (rootMargin: "200px").
 *   - Optionally throttles frame rate via `:target-fps`.
 * 
 *   Args:
 *  opts (map):
 *    - :canvas (HTMLElement): The canvas DOM node.
 *    - :on-frame (fn [elapsed-ms]): Frame draw callback.
 *    - :target-fps (number, optional): Maximum frames per second.
 *    - :static-time (number, optional): Representative timestamp (ms) for static frames (default 1500).
 * 
 *   Returns:
 *  map: {:stop! (fn []) :redraw! (fn [])}
 */
bb_web_ds_tools.components.landing.animations.common.start_managed_loop_BANG_ = (function bb_web_ds_tools$components$landing$animations$common$start_managed_loop_BANG_(p__25368){
var map__25369 = p__25368;
var map__25369__$1 = cljs.core.__destructure_map(map__25369);
var canvas = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25369__$1,new cljs.core.Keyword(null,"canvas","canvas",-1798817489));
var on_frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25369__$1,new cljs.core.Keyword(null,"on-frame","on-frame",1656727698));
var target_fps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25369__$1,new cljs.core.Keyword(null,"target-fps","target-fps",-1759291412));
var static_time = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__25369__$1,new cljs.core.Keyword(null,"static-time","static-time",1742801602),(1500));
var raf_id = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var disposed_QMARK_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
var in_view_QMARK_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
var tab_visible_QMARK_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.not((function (){var and__5160__auto__ = (typeof document !== 'undefined');
if(and__5160__auto__){
return document.hidden;
} else {
return and__5160__auto__;
}
})()));
var reduced_motion_QMARK_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.prefers_reduced_motion_QMARK_());
var start_time = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(Date.now());
var paused_elapsed = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
var last_draw = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
var min_interval = (cljs.core.truth_(target_fps)?(1000.0 / target_fps):null);
var watch_key = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1((""+"managed-loop-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid())));
var cancel_raf_BANG_ = (function (){
var temp__5825__auto__ = cljs.core.deref(raf_id);
if(cljs.core.truth_(temp__5825__auto__)){
var id = temp__5825__auto__;
cancelAnimationFrame(id);

return cljs.core.reset_BANG_(raf_id,null);
} else {
return null;
}
});
var should_run_QMARK_ = (function (){
var and__5160__auto__ = cljs.core.not(cljs.core.deref(disposed_QMARK_));
if(and__5160__auto__){
var and__5160__auto____$1 = cljs.core.not(cljs.core.deref(reduced_motion_QMARK_));
if(and__5160__auto____$1){
var and__5160__auto____$2 = cljs.core.not(cljs.core.deref(bb_web_ds_tools.components.landing.animations.common.animations_paused_QMARK_));
if(and__5160__auto____$2){
var and__5160__auto____$3 = cljs.core.deref(tab_visible_QMARK_);
if(cljs.core.truth_(and__5160__auto____$3)){
return cljs.core.deref(in_view_QMARK_);
} else {
return and__5160__auto____$3;
}
} else {
return and__5160__auto____$2;
}
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
});
var redraw_current_BANG_ = (function (){
if(cljs.core.not(cljs.core.deref(disposed_QMARK_))){
var t = (cljs.core.truth_(cljs.core.deref(reduced_motion_QMARK_))?static_time:cljs.core.deref(paused_elapsed));
return (on_frame.cljs$core$IFn$_invoke$arity$1 ? on_frame.cljs$core$IFn$_invoke$arity$1(t) : on_frame.call(null,t));
} else {
return null;
}
});
var tick = (function bb_web_ds_tools$components$landing$animations$common$start_managed_loop_BANG__$_tick(){
if(cljs.core.truth_(should_run_QMARK_())){
var now = Date.now();
var elapsed = (now - cljs.core.deref(start_time));
cljs.core.reset_BANG_(paused_elapsed,elapsed);

if((((min_interval == null)) || ((((cljs.core.deref(last_draw) === (0))) || (((now - cljs.core.deref(last_draw)) >= min_interval)))))){
cljs.core.reset_BANG_(last_draw,now);

(on_frame.cljs$core$IFn$_invoke$arity$1 ? on_frame.cljs$core$IFn$_invoke$arity$1(elapsed) : on_frame.call(null,elapsed));
} else {
}

return cljs.core.reset_BANG_(raf_id,requestAnimationFrame(bb_web_ds_tools$components$landing$animations$common$start_managed_loop_BANG__$_tick));
} else {
return null;
}
});
var sync_loop_BANG_ = (function (){
if(cljs.core.truth_(should_run_QMARK_())){
if((cljs.core.deref(raf_id) == null)){
cljs.core.reset_BANG_(start_time,(Date.now() - cljs.core.deref(paused_elapsed)));

cljs.core.reset_BANG_(last_draw,(0));

return cljs.core.reset_BANG_(raf_id,requestAnimationFrame(tick));
} else {
return null;
}
} else {
cancel_raf_BANG_();

if(cljs.core.truth_(cljs.core.deref(reduced_motion_QMARK_))){
return (on_frame.cljs$core$IFn$_invoke$arity$1 ? on_frame.cljs$core$IFn$_invoke$arity$1(static_time) : on_frame.call(null,static_time));
} else {
return null;
}
}
});
var on_visibility = (function (){
cljs.core.reset_BANG_(tab_visible_QMARK_,cljs.core.not(document.hidden));

return sync_loop_BANG_();
});
var mql = (cljs.core.truth_((function (){var and__5160__auto__ = (typeof window !== 'undefined');
if(and__5160__auto__){
return window.matchMedia;
} else {
return and__5160__auto__;
}
})())?window.matchMedia("(prefers-reduced-motion: reduce)"):null);
var on_mql_change = (function (e){
cljs.core.reset_BANG_(reduced_motion_QMARK_,cljs.core.boolean$(e.matches));

return sync_loop_BANG_();
});
var cv_supported_QMARK_ = (function (){var and__5160__auto__ = (typeof document !== 'undefined');
if(and__5160__auto__){
var and__5160__auto____$1 = document.documentElement;
if(cljs.core.truth_(and__5160__auto____$1)){
return "contentVisibility" in document.documentElement.style;
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})();
var cv_target = (cljs.core.truth_((function (){var and__5160__auto__ = cv_supported_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
return canvas;
} else {
return and__5160__auto__;
}
})())?(function (){var or__5162__auto__ = canvas.closest("[data-cv-auto]");
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return canvas.closest("section");
}
})():null);
var on_cv_change = (function (e){
cljs.core.reset_BANG_(in_view_QMARK_,(!(cljs.core.boolean$(e.skipped))));

return sync_loop_BANG_();
});
var io_observer = (cljs.core.truth_((function (){var and__5160__auto__ = canvas;
if(cljs.core.truth_(and__5160__auto__)){
return ((cljs.core.not(cv_target)) && ((typeof IntersectionObserver !== 'undefined')));
} else {
return and__5160__auto__;
}
})())?(function (){var obs = (new IntersectionObserver((function (entries){
var temp__5825__auto__ = (entries[(0)]);
if(cljs.core.truth_(temp__5825__auto__)){
var entry = temp__5825__auto__;
cljs.core.reset_BANG_(in_view_QMARK_,cljs.core.boolean$(entry.isIntersecting));

return sync_loop_BANG_();
} else {
return null;
}
}),({"rootMargin": "200px"})));
obs.observe(canvas);

return obs;
})():null);
cljs.core.add_watch(bb_web_ds_tools.components.landing.animations.common.animations_paused_QMARK_,watch_key,(function (_,___$1,___$2,___$3){
return sync_loop_BANG_();
}));

if((typeof document !== 'undefined')){
document.addEventListener("visibilitychange",on_visibility);
} else {
}

if(cljs.core.truth_((function (){var and__5160__auto__ = mql;
if(cljs.core.truth_(and__5160__auto__)){
return mql.addEventListener;
} else {
return and__5160__auto__;
}
})())){
mql.addEventListener("change",on_mql_change);
} else {
}

if(cljs.core.truth_(cv_target)){
cv_target.addEventListener("contentvisibilityautostatechange",on_cv_change);
} else {
}

if(cljs.core.truth_(cljs.core.deref(reduced_motion_QMARK_))){
(on_frame.cljs$core$IFn$_invoke$arity$1 ? on_frame.cljs$core$IFn$_invoke$arity$1(static_time) : on_frame.call(null,static_time));
} else {
if(cljs.core.truth_(should_run_QMARK_())){
sync_loop_BANG_();
} else {
(on_frame.cljs$core$IFn$_invoke$arity$1 ? on_frame.cljs$core$IFn$_invoke$arity$1(static_time) : on_frame.call(null,static_time));
}
}

return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"stop!","stop!",726634923),(function (){
cljs.core.reset_BANG_(disposed_QMARK_,true);

cancel_raf_BANG_();

cljs.core.remove_watch(bb_web_ds_tools.components.landing.animations.common.animations_paused_QMARK_,watch_key);

if((typeof document !== 'undefined')){
document.removeEventListener("visibilitychange",on_visibility);
} else {
}

if(cljs.core.truth_((function (){var and__5160__auto__ = mql;
if(cljs.core.truth_(and__5160__auto__)){
return mql.removeEventListener;
} else {
return and__5160__auto__;
}
})())){
mql.removeEventListener("change",on_mql_change);
} else {
}

if(cljs.core.truth_(cv_target)){
cv_target.removeEventListener("contentvisibilityautostatechange",on_cv_change);
} else {
}

if(cljs.core.truth_(io_observer)){
return io_observer.disconnect();
} else {
return null;
}
}),new cljs.core.Keyword(null,"redraw!","redraw!",11312610),redraw_current_BANG_], null);
});

//# sourceMappingURL=bb_web_ds_tools.components.landing.animations.common.js.map
