import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.components.landing.animations.common.js";
goog.provide('bb_web_ds_tools.components.landing.animations.changelog');
bb_web_ds_tools.components.landing.animations.changelog.draw_log_entry = (function bb_web_ds_tools$components$landing$animations$changelog$draw_log_entry(ctx,i,scroll_y){
var y = (((200) + (i * (20))) - scroll_y);
if((((y > (0))) && ((y < (200))))){
return ctx.fillText((""+"- Update "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(i)+" fixed stuff"),(20),y);
} else {
return null;
}
});
bb_web_ds_tools.components.landing.animations.changelog.draw_changelog = (function bb_web_ds_tools$components$landing$animations$changelog$draw_changelog(ctx,w,h,t){
bb_web_ds_tools.components.landing.animations.common.clear(ctx,w,h);

var scroll_y = cljs.core.mod((t * 0.05),(200));
(ctx.fillStyle = new cljs.core.Keyword("portal.colors","text","portal.colors/text",1967472969).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.components.landing.animations.common.zenburn));

(ctx.font = "12px monospace");

(ctx.textAlign = "left");

var seq__66333 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1((10)));
var chunk__66334 = null;
var count__66335 = (0);
var i__66336 = (0);
while(true){
if((i__66336 < count__66335)){
var i = chunk__66334.cljs$core$IIndexed$_nth$arity$2(null,i__66336);
bb_web_ds_tools.components.landing.animations.changelog.draw_log_entry(ctx,i,scroll_y);


var G__66337 = seq__66333;
var G__66338 = chunk__66334;
var G__66339 = count__66335;
var G__66340 = (i__66336 + (1));
seq__66333 = G__66337;
chunk__66334 = G__66338;
count__66335 = G__66339;
i__66336 = G__66340;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__66333);
if(temp__5825__auto__){
var seq__66333__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__66333__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__66333__$1);
var G__66341 = cljs.core.chunk_rest(seq__66333__$1);
var G__66342 = c__5694__auto__;
var G__66343 = cljs.core.count(c__5694__auto__);
var G__66344 = (0);
seq__66333 = G__66341;
chunk__66334 = G__66342;
count__66335 = G__66343;
i__66336 = G__66344;
continue;
} else {
var i = cljs.core.first(seq__66333__$1);
bb_web_ds_tools.components.landing.animations.changelog.draw_log_entry(ctx,i,scroll_y);


var G__66345 = cljs.core.next(seq__66333__$1);
var G__66346 = null;
var G__66347 = (0);
var G__66348 = (0);
seq__66333 = G__66345;
chunk__66334 = G__66346;
count__66335 = G__66347;
i__66336 = G__66348;
continue;
}
} else {
return null;
}
}
break;
}
});

//# sourceMappingURL=bb_web_ds_tools.components.landing.animations.changelog.js.map
