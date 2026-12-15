import "./cljs_env.js";
import "./cljs.core.js";
import "./reagent.core.js";
import "./re_frame.core.js";
import "./bb_web_ds_tools.components.common.js";
import "./bb_web_ds_tools.components.editor.js";
import "./bb_web_ds_tools.components.navigation.js";
import "./bb_web_ds_tools.theme.js";
goog.provide('bb_web_ds_tools.views.editor');
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.views !== 'undefined') && (typeof bb_web_ds_tools.views.editor !== 'undefined') && (typeof bb_web_ds_tools.views.editor.save_notice_timer !== 'undefined')){
} else {
bb_web_ds_tools.views.editor.save_notice_timer = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.editor","schedule-clear-save-notice","bb-web-ds-tools.views.editor/schedule-clear-save-notice",1133688974),(function (ms){
var temp__5825__auto___37398 = cljs.core.deref(bb_web_ds_tools.views.editor.save_notice_timer);
if(cljs.core.truth_(temp__5825__auto___37398)){
var timer_37399 = temp__5825__auto___37398;
clearTimeout(timer_37399);
} else {
}

return cljs.core.reset_BANG_(bb_web_ds_tools.views.editor.save_notice_timer,setTimeout((function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.editor","clear-save-notice","bb-web-ds-tools.views.editor/clear-save-notice",-451891832)], null));
}),ms));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.editor","clear-save-notice","bb-web-ds-tools.views.editor/clear-save-notice",-451891832),(function (db,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.editor","save-notice","bb-web-ds-tools.views.editor/save-notice",801868369),null);
}));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.editor","save-notice","bb-web-ds-tools.views.editor/save-notice",801868369),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return new cljs.core.Keyword("bb-web-ds-tools.views.editor","save-notice","bb-web-ds-tools.views.editor/save-notice",801868369).cljs$core$IFn$_invoke$arity$1(db);
})], 0));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.editor","save-code","bb-web-ds-tools.views.editor/save-code",1365207386),(function (p__37384,_){
var map__37385 = p__37384;
var map__37385__$1 = cljs.core.__destructure_map(map__37385);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37385__$1,new cljs.core.Keyword(null,"db","db",993250759));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("bb-web-ds-tools.views.editor","save-notice","bb-web-ds-tools.views.editor/save-notice",801868369),"Saved code successfully!"),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.editor","schedule-clear-save-notice","bb-web-ds-tools.views.editor/schedule-clear-save-notice",1133688974),(3500)], null)], null)], null);
}));
bb_web_ds_tools.views.editor.save_notice_banner = (function bb_web_ds_tools$views$editor$save_notice_banner(save_notice){
if(cljs.core.truth_(save_notice)){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"role","role",-736691072),"status",new cljs.core.Keyword(null,"aria-live","aria-live",-467182502),"polite",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"inline-flex items-center gap-2 px-3 py-1.5 rounded text-xs border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),save_notice], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Dismiss save notification",new cljs.core.Keyword(null,"class","class",-2030961996),"hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded px-1",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.editor","clear-save-notice","bb-web-ds-tools.views.editor/clear-save-notice",-451891832)], null));
})], null),"\u00D7"], null)], null);
} else {
return null;
}
});
/**
 * Renders the editor form using local Reagent state.
 */
bb_web_ds_tools.views.editor.editor_form = (function bb_web_ds_tools$views$editor$editor_form(p__37388){
var map__37390 = p__37388;
var map__37390__$1 = cljs.core.__destructure_map(map__37390);
var initial_code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37390__$1,new cljs.core.Keyword(null,"initial-code","initial-code",-1940969145));
var resolved_code = (function (){var or__5162__auto__ = initial_code;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","code","bb-web-ds-tools.core/code",-403485604)], null)));
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "";
}
}
})();
var with_let37391 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let37391","with-let37391",344927463));
var temp__5829__auto___37401 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___37401 == null)){
} else {
var c__21670__auto___37402 = temp__5829__auto___37401;
if((with_let37391.generation === c__21670__auto___37402.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let37391.generation = c__21670__auto___37402.ratomGeneration);
}

var init37392 = (with_let37391.length === (0));
var code_val = ((((init37392) || (cljs.core.not(with_let37391.hasOwnProperty((0))))))?(with_let37391[(0)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(resolved_code)):(with_let37391[(0)]));
var res37393 = (function (){var save_notice = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.editor","save-notice","bb-web-ds-tools.views.editor/save-notice",801868369)], null)));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-submit","on-submit",1227871159),(function (e){
e.preventDefault();

re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","code-changed","bb-web-ds-tools.core/code-changed",-2041081013),cljs.core.deref(code_val)], null));

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.editor","save-code","bb-web-ds-tools.views.editor/save-code",1365207386)], null));
}),new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-4"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"rounded shadow-sm overflow-hidden border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.editor.monaco_editor,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(code_val),new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Code editor",new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"height","height",1025178622),"600px"], null),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__37387_SHARP_){
return cljs.core.reset_BANG_(code_val,p1__37387_SHARP_);
})], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center justify-end gap-3"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.editor.save_notice_banner,save_notice], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),"submit"], null),"Save Code"], null)], null)], null);
})();
return res37393;
});
/**
 * Renders the editor view panel.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.editor.panel = (function bb_web_ds_tools$views$editor$panel(){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"container mx-auto max-w-6xl p-6"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.section_header,"Editor",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.help_button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),bb_web_ds_tools.components.navigation.get_wiki_url(new cljs.core.Keyword(null,"code","code",1586293142)),new cljs.core.Keyword(null,"title","title",636505583),"Help: Editor",new cljs.core.Keyword(null,"class","class",-2030961996),"!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100"], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.card,cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.editor.editor_form,cljs.core.PersistentArrayMap.EMPTY], null)], null)], null);
});

//# sourceMappingURL=bb_web_ds_tools.views.editor.js.map
