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

var seq__66193 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1((10)));
var chunk__66194 = null;
var count__66195 = (0);
var i__66196 = (0);
while(true){
if((i__66196 < count__66195)){
var i = chunk__66194.cljs$core$IIndexed$_nth$arity$2(null,i__66196);
bb_web_ds_tools.components.landing.animations.changelog.draw_log_entry(ctx,i,scroll_y);


var G__66197 = seq__66193;
var G__66198 = chunk__66194;
var G__66199 = count__66195;
var G__66200 = (i__66196 + (1));
seq__66193 = G__66197;
chunk__66194 = G__66198;
count__66195 = G__66199;
i__66196 = G__66200;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__66193);
if(temp__5825__auto__){
var seq__66193__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__66193__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__66193__$1);
var G__66201 = cljs.core.chunk_rest(seq__66193__$1);
var G__66202 = c__5694__auto__;
var G__66203 = cljs.core.count(c__5694__auto__);
var G__66204 = (0);
seq__66193 = G__66201;
chunk__66194 = G__66202;
count__66195 = G__66203;
i__66196 = G__66204;
continue;
} else {
var i = cljs.core.first(seq__66193__$1);
bb_web_ds_tools.components.landing.animations.changelog.draw_log_entry(ctx,i,scroll_y);


var G__66205 = cljs.core.next(seq__66193__$1);
var G__66206 = null;
var G__66207 = (0);
var G__66208 = (0);
seq__66193 = G__66205;
chunk__66194 = G__66206;
count__66195 = G__66207;
i__66196 = G__66208;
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
