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

var seq__41932 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1((10)));
var chunk__41933 = null;
var count__41934 = (0);
var i__41935 = (0);
while(true){
if((i__41935 < count__41934)){
var i = chunk__41933.cljs$core$IIndexed$_nth$arity$2(null,i__41935);
bb_web_ds_tools.components.landing.animations.changelog.draw_log_entry(ctx,i,scroll_y);


var G__41937 = seq__41932;
var G__41938 = chunk__41933;
var G__41939 = count__41934;
var G__41940 = (i__41935 + (1));
seq__41932 = G__41937;
chunk__41933 = G__41938;
count__41934 = G__41939;
i__41935 = G__41940;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__41932);
if(temp__5825__auto__){
var seq__41932__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__41932__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__41932__$1);
var G__41941 = cljs.core.chunk_rest(seq__41932__$1);
var G__41942 = c__5694__auto__;
var G__41943 = cljs.core.count(c__5694__auto__);
var G__41944 = (0);
seq__41932 = G__41941;
chunk__41933 = G__41942;
count__41934 = G__41943;
i__41935 = G__41944;
continue;
} else {
var i = cljs.core.first(seq__41932__$1);
bb_web_ds_tools.components.landing.animations.changelog.draw_log_entry(ctx,i,scroll_y);


var G__41945 = cljs.core.next(seq__41932__$1);
var G__41946 = null;
var G__41947 = (0);
var G__41948 = (0);
seq__41932 = G__41945;
chunk__41933 = G__41946;
count__41934 = G__41947;
i__41935 = G__41948;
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
