import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.theme.js";
goog.provide('bb_web_ds_tools.components.tabs');
/**
 * Handles ArrowLeft, ArrowRight, Home, and End keyboard navigation across tabs.
 */
bb_web_ds_tools.components.tabs.handle_tab_keydown = (function bb_web_ds_tools$components$tabs$handle_tab_keydown(e,tabs,idx,on_change){
var k = e.key;
var n = cljs.core.count(tabs);
if(cljs.core.truth_((function (){var and__5160__auto__ = (n > (0));
if(and__5160__auto__){
var fexpr__60683 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, ["End",null,"ArrowRight",null,"ArrowLeft",null,"Home",null], null), null);
return (fexpr__60683.cljs$core$IFn$_invoke$arity$1 ? fexpr__60683.cljs$core$IFn$_invoke$arity$1(k) : fexpr__60683.call(null,k));
} else {
return and__5160__auto__;
}
})())){
e.preventDefault();

var next_idx = (function (){var G__60685 = k;
switch (G__60685) {
case "ArrowRight":
return cljs.core.mod((idx + (1)),n);

break;
case "ArrowLeft":
return cljs.core.mod((idx - (1)),n);

break;
case "Home":
return (0);

break;
case "End":
return (n - (1));

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__60685))));

}
})();
var next_tab = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(tabs,next_idx,null);
var tablist = (function (){var G__60689 = e.currentTarget;
if((G__60689 == null)){
return null;
} else {
return G__60689.closest("[role=\"tablist\"]");
}
})();
if(cljs.core.truth_(tablist)){
var buttons_60724 = cljs.core.vec(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(tablist.querySelectorAll("[role=\"tab\"]")));
var temp__5825__auto___60725 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(buttons_60724,next_idx,null);
if(cljs.core.truth_(temp__5825__auto___60725)){
var btn_60726 = temp__5825__auto___60725;
if(cljs.core.truth_(btn_60726.focus)){
btn_60726.focus();
} else {
}
} else {
}
} else {
}

if(cljs.core.truth_((function (){var and__5160__auto__ = on_change;
if(cljs.core.truth_(and__5160__auto__)){
return next_tab;
} else {
return and__5160__auto__;
}
})())){
var G__60694 = new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(next_tab);
return (on_change.cljs$core$IFn$_invoke$arity$1 ? on_change.cljs$core$IFn$_invoke$arity$1(G__60694) : on_change.call(null,G__60694));
} else {
return null;
}
} else {
return null;
}
});
/**
 * Renders a pure controlled horizontal scrollable tab bar.
 * 
 *   Args:
 *  props (map): Props. Keys:
 *    - :tabs (seq): List of maps with :id, :label, optional :on-close.
 *    - :active-tab-id (any): ID of active tab.
 *    - :default-tab-id (any, optional): Fallback active tab ID.
 *    - :on-change (fn): Callback(id) on tab switch.
 *    - :on-add (fn, optional): Callback() on add button click.
 *    - :aria-label (string, optional): Accessible label for the tablist.
 *    - :class (string, optional): Extra CSS classes.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.tabs.tabs = (function bb_web_ds_tools$components$tabs$tabs(p__60701){
var map__60702 = p__60701;
var map__60702__$1 = cljs.core.__destructure_map(map__60702);
var tabs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60702__$1,new cljs.core.Keyword(null,"tabs","tabs",-779855354));
var active_tab_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60702__$1,new cljs.core.Keyword(null,"active-tab-id","active-tab-id",1961631694));
var default_tab_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60702__$1,new cljs.core.Keyword(null,"default-tab-id","default-tab-id",-16649364));
var on_change = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60702__$1,new cljs.core.Keyword(null,"on-change","on-change",-732046149));
var on_add = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60702__$1,new cljs.core.Keyword(null,"on-add","on-add",-1283372042));
var aria_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60702__$1,new cljs.core.Keyword(null,"aria-label","aria-label",455891514));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60702__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tab_vec = cljs.core.vec(tabs);
var current_tab = (function (){var or__5162__auto__ = active_tab_id;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = default_tab_id;
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(cljs.core.first(tab_vec));
}
}
})();
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center space-x-2 border-b "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$))], null),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"role","role",-736691072),"tablist",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(function (){var or__5162__auto__ = aria_label;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "Tabs";
}
})(),new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow flex items-center space-x-1 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent px-1"], null)], null),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (idx,p__60708){
var map__60709 = p__60708;
var map__60709__$1 = cljs.core.__destructure_map(map__60709);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60709__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60709__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var on_close = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__60709__$1,new cljs.core.Keyword(null,"on-close","on-close",-761178394));
var active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(id,current_tab);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center border-t border-l border-r border-b-2 rounded-t-md min-w-fit transition-colors "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((active_QMARK_)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" border-transparent "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" hover:bg-opacity-80 opacity-80 hover:opacity-100"))))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"role","role",-736691072),"tab",new cljs.core.Keyword(null,"aria-selected","aria-selected",1855349788),cljs.core.boolean$(active_QMARK_),new cljs.core.Keyword(null,"tab-index","tab-index",895755393),((active_QMARK_)?(0):(-1)),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-3 py-2 whitespace-nowrap font-medium text-sm rounded-t-md "+"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px]"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
if(cljs.core.truth_(on_change)){
return (on_change.cljs$core$IFn$_invoke$arity$1 ? on_change.cljs$core$IFn$_invoke$arity$1(id) : on_change.call(null,id));
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),(function (p1__60698_SHARP_){
return bb_web_ds_tools.components.tabs.handle_tab_keydown(p1__60698_SHARP_,tab_vec,idx,on_change);
})], null),label], null),(cljs.core.truth_(on_close)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+"Close "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(label)),new cljs.core.Keyword(null,"title","title",636505583),(""+"Close "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(label)),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"mr-1 inline-flex items-center justify-center min-w-6 min-h-6 w-6 h-6 rounded "+"hover:bg-white/10 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted)+" hover:text-red-400 transition-colors "+"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-1px]"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (e){
e.stopPropagation();

return (on_close.cljs$core$IFn$_invoke$arity$1 ? on_close.cljs$core$IFn$_invoke$arity$1(id) : on_close.call(null,id));
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true",new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs font-bold leading-none"], null),"\u2715"], null)], null):null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id))], null));
}),tab_vec)),(cljs.core.truth_(on_add)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Add new tab",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-3 py-1.5 min-w-6 min-h-6 rounded-t-md "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_xs)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_xs_hover)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button)+" font-bold text-lg leading-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_add,new cljs.core.Keyword(null,"title","title",636505583),"Add New"], null),"+"], null):null)], null);
});

//# sourceMappingURL=bb_web_ds_tools.components.tabs.js.map
