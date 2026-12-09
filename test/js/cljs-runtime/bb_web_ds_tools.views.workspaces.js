import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.components.common.js";
import "./bb_web_ds_tools.components.editor.js";
import "./bb_web_ds_tools.components.layout.js";
import "./bb_web_ds_tools.components.workspace_shell.js";
import "./bb_web_ds_tools.domain.formats.js";
import "./bb_web_ds_tools.theme.js";
import "./bb_web_ds_tools.vfs.core.js";
import "./bb_web_ds_tools.vfs.state.js";
import "./clojure.string.js";
import "./re_frame.core.js";
import "./reagent.core.js";
goog.provide('bb_web_ds_tools.views.workspaces');
/**
 * Returns ordered `[tool-kw label]` pairs relevant for a file's format.
 */
bb_web_ds_tools.views.workspaces.recommended_tools = (function bb_web_ds_tools$views$workspaces$recommended_tools(fmt){
var G__66232 = fmt;
var G__66232__$1 = (((G__66232 instanceof cljs.core.Keyword))?G__66232.fqn:null);
switch (G__66232__$1) {
case "csv":
case "tsv":
case "yaml":
case "markdown":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"datasets","datasets",1896364419),"Datasets"], null)], null);

break;
case "json":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),"Vega-Lite"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"datasets","datasets",1896364419),"Datasets"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"malli","malli",814072082),"Malli"], null)], null);

break;
case "edn":
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"malli","malli",814072082),"Malli"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"honeysql","honeysql",1617091670),"HoneySQL"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"datasets","datasets",1896364419),"Datasets"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),"Vega-Lite"], null)], null);

break;
case "clojure":
case "python":
case "r":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"code","code",1586293142),"Code REPL"], null)], null);

break;
case "sql":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"honeysql","honeysql",1617091670),"HoneySQL"], null)], null);

break;
default:
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"datasets","datasets",1896364419),"Datasets"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"code","code",1586293142),"Code REPL"], null)], null);

}
});
/**
 * Computes character, UTF-8 byte, and line counts for `content`.
 */
bb_web_ds_tools.views.workspaces.text_stats = (function bb_web_ds_tools$views$workspaces$text_stats(content){
var s = (function (){var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})();
var bytes = (((typeof TextEncoder !== 'undefined'))?(new TextEncoder()).encode(s).length:cljs.core.count(s));
var lines = ((cljs.core.empty_QMARK_(s))?(0):cljs.core.count(clojure.string.split_lines(s)));
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"bytes","bytes",1175866680),bytes,new cljs.core.Keyword(null,"lines","lines",-700165781),lines,new cljs.core.Keyword(null,"chars","chars",-1094630317),cljs.core.count(s)], null);
});
/**
 * Computes the default path prefilled in the tab bar '+ Save File' input.
 */
bb_web_ds_tools.views.workspaces.default_save_path = (function bb_web_ds_tools$views$workspaces$default_save_path(entry){
if((entry == null)){
return "/scripts/untitled.clj";
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(entry))){
var p = new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry);
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("/",p))?p:null))+"/untitled.clj");
} else {
var p = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(entry);
}
})();
var parent = bb_web_ds_tools.vfs.core.parent_path(p);
var fname = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","name","file/name",1848919477).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = bb_web_ds_tools.vfs.core.file_name(p);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return "untitled";
}
}
})();
var ext = bb_web_ds_tools.domain.formats.file_extension(fname);
var prefix = (((((parent == null)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("/",parent))))?"/":(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(parent)+"/"));
if(cljs.core.truth_(ext)){
var stem = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fname,(0),(cljs.core.count(fname) - (((ext).length) + (1))));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(prefix)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(stem)+"-copy."+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ext));
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(prefix)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fname)+"-copy");
}

}
}
});
/**
 * Returns the active VFS entry for `:workspaces`.
 * Prefers `::vfs-state/active-tab-file :workspaces`, falling back to
 * `::vfs-state/selected-file` unless `:workspaces` tab state was explicitly
 * closed or cleared in the active workspace.
 */
bb_web_ds_tools.views.workspaces.resolve_active_entry = (function bb_web_ds_tools$views$workspaces$resolve_active_entry(){
var active_tab_file = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-tab-file","bb-web-ds-tools.vfs.state/active-tab-file",1313895981),new cljs.core.Keyword(null,"workspaces","workspaces",168825563)], null)));
var selected_file = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","selected-file","bb-web-ds-tools.vfs.state/selected-file",-312962285)], null)));
var ui = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","ui","bb-web-ds-tools.vfs.state/ui",-53783558)], null)));
var active_ws_id = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-workspace-id","bb-web-ds-tools.vfs.state/active-workspace-id",-38210632)], null)));
var view_active_map = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ui,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),active_ws_id,new cljs.core.Keyword(null,"view-active","view-active",-244514017)], null));
var tab_closed_QMARK_ = ((cljs.core.contains_QMARK_(view_active_map,new cljs.core.Keyword(null,"workspaces","workspaces",168825563))) && ((cljs.core.get.cljs$core$IFn$_invoke$arity$2(view_active_map,new cljs.core.Keyword(null,"workspaces","workspaces",168825563)) == null)));
var or__5162__auto__ = active_tab_file;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
if(tab_closed_QMARK_){
return null;
} else {
return selected_file;
}
}
});
bb_web_ds_tools.views.workspaces.workspace_bar = (function bb_web_ds_tools$views$workspaces$workspace_bar(){
var with_let66281 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let66281","with-let66281",1798867625));
var temp__5829__auto___66452 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___66452 == null)){
} else {
var c__24995__auto___66453 = temp__5829__auto___66452;
if((with_let66281.generation === c__24995__auto___66453.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let66281.generation = c__24995__auto___66453.ratomGeneration);
}

var init66282 = (with_let66281.length === (0));
var creating_QMARK_ = ((((init66282) || (cljs.core.not(with_let66281.hasOwnProperty((0))))))?(with_let66281[(0)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(false)):(with_let66281[(0)]));
var renaming_QMARK_ = ((((init66282) || (cljs.core.not(with_let66281.hasOwnProperty((1))))))?(with_let66281[(1)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(false)):(with_let66281[(1)]));
var importing_QMARK_ = ((((init66282) || (cljs.core.not(with_let66281.hasOwnProperty((2))))))?(with_let66281[(2)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(false)):(with_let66281[(2)]));
var new_ws_name = ((((init66282) || (cljs.core.not(with_let66281.hasOwnProperty((3))))))?(with_let66281[(3)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1("")):(with_let66281[(3)]));
var new_ws_desc = ((((init66282) || (cljs.core.not(with_let66281.hasOwnProperty((4))))))?(with_let66281[(4)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1("")):(with_let66281[(4)]));
var rename_val = ((((init66282) || (cljs.core.not(with_let66281.hasOwnProperty((5))))))?(with_let66281[(5)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1("")):(with_let66281[(5)]));
var import_text = ((((init66282) || (cljs.core.not(with_let66281.hasOwnProperty((6))))))?(with_let66281[(6)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1("")):(with_let66281[(6)]));
var res66283 = (function (){var workspaces = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","workspaces","bb-web-ds-tools.vfs.state/workspaces",14203704)], null)));
var active_ws = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-workspace","bb-web-ds-tools.vfs.state/active-workspace",-1955629572)], null)));
var active_id = new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(active_ws);
var stats = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","workspace-stats","bb-web-ds-tools.vfs.state/workspace-stats",1325683381)], null)));
var error_msg = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","error","bb-web-ds-tools.vfs.state/error",-1371596397)], null)));
return new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"border-b "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar)+" px-4 py-2 space-y-2 shrink-0")], null),new cljs.core.PersistentVector(null, 12, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs uppercase tracking-wider font-semibold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),"Workspace:"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center gap-1.5"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$workspaces$workspace_bar_$_iter__66311(s__66312){
return (new cljs.core.LazySeq(null,(function (){
var s__66312__$1 = s__66312;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__66312__$1);
if(temp__5825__auto__){
var s__66312__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__66312__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__66312__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__66314 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__66313 = (0);
while(true){
if((i__66313 < size__5648__auto__)){
var ws = cljs.core._nth(c__5647__auto__,i__66313);
cljs.core.chunk_append(b__66314,(function (){var ws_id = new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(ws);
var active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ws_id,active_id);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-3 py-1 rounded text-xs font-medium transition-colors border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((active_QMARK_)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover))))),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__66313,ws_id,active_QMARK_,ws,c__5647__auto__,size__5648__auto__,b__66314,s__66312__$2,temp__5825__auto__,workspaces,active_ws,active_id,stats,error_msg,init66282,creating_QMARK_,renaming_QMARK_,importing_QMARK_,new_ws_name,new_ws_desc,rename_val,import_text,with_let66281){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","switch-workspace","bb-web-ds-tools.vfs.state/switch-workspace",247421195),ws_id], null));
});})(i__66313,ws_id,active_QMARK_,ws,c__5647__auto__,size__5648__auto__,b__66314,s__66312__$2,temp__5825__auto__,workspaces,active_ws,active_id,stats,error_msg,init66282,creating_QMARK_,renaming_QMARK_,importing_QMARK_,new_ws_name,new_ws_desc,rename_val,import_text,with_let66281))
,new cljs.core.Keyword(null,"title","title",636505583),(function (){var or__5162__auto__ = new cljs.core.Keyword("workspace","description","workspace/description",-321785339).cljs$core$IFn$_invoke$arity$1(ws);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword("workspace","name","workspace/name",-1408521004).cljs$core$IFn$_invoke$arity$1(ws);
}
})()], null),(""+"\uD83D\uDCC2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("workspace","name","workspace/name",-1408521004).cljs$core$IFn$_invoke$arity$1(ws)))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),ws_id], null));
})());

var G__66460 = (i__66313 + (1));
i__66313 = G__66460;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__66314),bb_web_ds_tools$views$workspaces$workspace_bar_$_iter__66311(cljs.core.chunk_rest(s__66312__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__66314),null);
}
} else {
var ws = cljs.core.first(s__66312__$2);
return cljs.core.cons((function (){var ws_id = new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(ws);
var active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ws_id,active_id);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-3 py-1 rounded text-xs font-medium transition-colors border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((active_QMARK_)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover))))),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (ws_id,active_QMARK_,ws,s__66312__$2,temp__5825__auto__,workspaces,active_ws,active_id,stats,error_msg,init66282,creating_QMARK_,renaming_QMARK_,importing_QMARK_,new_ws_name,new_ws_desc,rename_val,import_text,with_let66281){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","switch-workspace","bb-web-ds-tools.vfs.state/switch-workspace",247421195),ws_id], null));
});})(ws_id,active_QMARK_,ws,s__66312__$2,temp__5825__auto__,workspaces,active_ws,active_id,stats,error_msg,init66282,creating_QMARK_,renaming_QMARK_,importing_QMARK_,new_ws_name,new_ws_desc,rename_val,import_text,with_let66281))
,new cljs.core.Keyword(null,"title","title",636505583),(function (){var or__5162__auto__ = new cljs.core.Keyword("workspace","description","workspace/description",-321785339).cljs$core$IFn$_invoke$arity$1(ws);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword("workspace","name","workspace/name",-1408521004).cljs$core$IFn$_invoke$arity$1(ws);
}
})()], null),(""+"\uD83D\uDCC2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("workspace","name","workspace/name",-1408521004).cljs$core$IFn$_invoke$arity$1(ws)))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),ws_id], null));
})(),bb_web_ds_tools$views$workspaces$workspace_bar_$_iter__66311(cljs.core.rest(s__66312__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(workspaces);
})()], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow"], null)], null),(cljs.core.truth_(stats)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-mono "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"file-count","file-count",1062407070).cljs$core$IFn$_invoke$arity$1(stats))+" files \u00B7 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"dir-count","dir-count",-2027834930).cljs$core$IFn$_invoke$arity$1(stats))+" dirs")], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
cljs.core.reset_BANG_(new_ws_name,"");

cljs.core.reset_BANG_(new_ws_desc,"");

cljs.core.reset_BANG_(renaming_QMARK_,false);

cljs.core.reset_BANG_(importing_QMARK_,false);

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(creating_QMARK_,cljs.core.not);
})], null),"+ Workspace"], null),(cljs.core.truth_(active_ws)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
cljs.core.reset_BANG_(rename_val,new cljs.core.Keyword("workspace","name","workspace/name",-1408521004).cljs$core$IFn$_invoke$arity$1(active_ws));

cljs.core.reset_BANG_(creating_QMARK_,false);

cljs.core.reset_BANG_(importing_QMARK_,false);

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(renaming_QMARK_,cljs.core.not);
})], null),"Rename"], null):null),(((cljs.core.count(workspaces) > (1)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_danger)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_danger_hover)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button_primary)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","delete-workspace","bb-web-ds-tools.vfs.state/delete-workspace",2120687114),active_id], null));
})], null),"Delete"], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","export-active-workspace","bb-web-ds-tools.vfs.state/export-active-workspace",-828472752)], null));
})], null),"Export EDN"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
cljs.core.reset_BANG_(import_text,"");

cljs.core.reset_BANG_(creating_QMARK_,false);

cljs.core.reset_BANG_(renaming_QMARK_,false);

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(importing_QMARK_,cljs.core.not);
})], null),"Import EDN"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"title","title",636505583),"Reset demo workspaces",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Reset demo workspaces",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","reset-starter","bb-web-ds-tools.vfs.state/reset-starter",-1756773510)], null));
})], null),"\u21BA Reset"], null)], null),(cljs.core.truth_(cljs.core.deref(creating_QMARK_))?new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-wrap items-center gap-2 p-2 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-48 text-xs py-1",new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"Workspace name...",new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(new_ws_name),new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__66273_SHARP_){
return cljs.core.reset_BANG_(new_ws_name,p1__66273_SHARP_.target.value);
}),new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),(function (p1__66274_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("Enter",p1__66274_SHARP_.key)){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","create-workspace","bb-web-ds-tools.vfs.state/create-workspace",1098497627),cljs.core.deref(new_ws_name),cljs.core.deref(new_ws_desc)], null));

return cljs.core.reset_BANG_(creating_QMARK_,false);
} else {
return null;
}
})], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-64 text-xs py-1",new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"Description (optional)",new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(new_ws_desc),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__66275_SHARP_){
return cljs.core.reset_BANG_(new_ws_desc,p1__66275_SHARP_.target.value);
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button_primary)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","create-workspace","bb-web-ds-tools.vfs.state/create-workspace",1098497627),cljs.core.deref(new_ws_name),cljs.core.deref(new_ws_desc)], null));

return cljs.core.reset_BANG_(creating_QMARK_,false);
})], null),"Create"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.reset_BANG_(creating_QMARK_,false);
})], null),"Cancel"], null)], null):null),(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.deref(renaming_QMARK_);
if(cljs.core.truth_(and__5160__auto__)){
return active_ws;
} else {
return and__5160__auto__;
}
})())?new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center gap-2 p-2 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-56 text-xs py-1",new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(rename_val),new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__66276_SHARP_){
return cljs.core.reset_BANG_(rename_val,p1__66276_SHARP_.target.value);
}),new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),(function (p1__66277_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("Enter",p1__66277_SHARP_.key)){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","rename-workspace","bb-web-ds-tools.vfs.state/rename-workspace",-1759653328),active_id,cljs.core.deref(rename_val)], null));

return cljs.core.reset_BANG_(renaming_QMARK_,false);
} else {
return null;
}
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button_primary)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","rename-workspace","bb-web-ds-tools.vfs.state/rename-workspace",-1759653328),active_id,cljs.core.deref(rename_val)], null));

return cljs.core.reset_BANG_(renaming_QMARK_,false);
})], null),"Save"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.reset_BANG_(renaming_QMARK_,false);
})], null),"Cancel"], null)], null):null),(cljs.core.truth_(cljs.core.deref(importing_QMARK_))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-col gap-2 p-2 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"textarea","textarea",-650375824),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-full h-24 text-xs font-mono p-2 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)),new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"Paste exported .workspace.edn snapshot here...",new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(import_text),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__66278_SHARP_){
return cljs.core.reset_BANG_(import_text,p1__66278_SHARP_.target.value);
})], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button_primary)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","import-workspace-edn","bb-web-ds-tools.vfs.state/import-workspace-edn",-1831660441),cljs.core.deref(import_text)], null));

return cljs.core.reset_BANG_(importing_QMARK_,false);
})], null),"Import as New Workspace"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.reset_BANG_(importing_QMARK_,false);
})], null),"Cancel"], null)], null)], null):null),(cljs.core.truth_(error_msg)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),"alert",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center justify-between px-3 py-1.5 rounded text-xs border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_danger))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),error_msg], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Dismiss error",new cljs.core.Keyword(null,"class","class",-2030961996),"ml-2 font-bold",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","clear-error","bb-web-ds-tools.vfs.state/clear-error",1483778185)], null));
})], null),"\u2715"], null)], null):null)], null);
})();
return res66283;
});
/**
 * Renders the buffer runtime selector, auto/override badge, and quick Open in Code pill.
 */
bb_web_ds_tools.views.workspaces.runtime_badge_view = (function bb_web_ds_tools$views$workspaces$runtime_badge_view(active_path,resolved_rt){
if(cljs.core.truth_(active_path)){
var effective_rt = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"runtime","runtime",-1331573996).cljs$core$IFn$_invoke$arity$1(resolved_rt);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"editor","editor",-989377770);
}
})();
var rt_source = new cljs.core.Keyword(null,"source","source",-433931539).cljs$core$IFn$_invoke$arity$1(resolved_rt);
var rt_spec = bb_web_ds_tools.domain.formats.runtime_spec(effective_rt);
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1.5 shrink-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-mono "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)),new cljs.core.Keyword(null,"title","title",636505583),(""+"Resolved runtime: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("runtime","label","runtime/label",-874770932).cljs$core$IFn$_invoke$arity$1(rt_spec)))], null),new cljs.core.Keyword("runtime","icon","runtime/icon",1152332485).cljs$core$IFn$_invoke$arity$1(rt_spec)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Buffer runtime",new cljs.core.Keyword(null,"title","title",636505583),"Buffer runtime",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs py-0.5 px-1.5 min-h-[24px] rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_focus)+" focus-visible:outline focus-visible:outline-2"),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(effective_rt),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
var v = e.target.value;
if(clojure.string.blank_QMARK_(v)){
return null;
} else {
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","set-tab-runtime","bb-web-ds-tools.vfs.state/set-tab-runtime",-41941844),active_path,cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(v)], null));
}
})], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$workspaces$runtime_badge_view_$_iter__66350(s__66351){
return (new cljs.core.LazySeq(null,(function (){
var s__66351__$1 = s__66351;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__66351__$1);
if(temp__5825__auto__){
var s__66351__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__66351__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__66351__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__66353 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__66352 = (0);
while(true){
if((i__66352 < size__5648__auto__)){
var map__66357 = cljs.core._nth(c__5647__auto__,i__66352);
var map__66357__$1 = cljs.core.__destructure_map(map__66357);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66357__$1,new cljs.core.Keyword("runtime","id","runtime/id",1110211164));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66357__$1,new cljs.core.Keyword("runtime","label","runtime/label",-874770932));
cljs.core.chunk_append(b__66353,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(id)], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null)));

var G__66464 = (i__66352 + (1));
i__66352 = G__66464;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__66353),bb_web_ds_tools$views$workspaces$runtime_badge_view_$_iter__66350(cljs.core.chunk_rest(s__66351__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__66353),null);
}
} else {
var map__66358 = cljs.core.first(s__66351__$2);
var map__66358__$1 = cljs.core.__destructure_map(map__66358);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66358__$1,new cljs.core.Keyword("runtime","id","runtime/id",1110211164));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66358__$1,new cljs.core.Keyword("runtime","label","runtime/label",-874770932));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.name(id)], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null)),bb_web_ds_tools$views$workspaces$runtime_badge_view_$_iter__66350(cljs.core.rest(s__66351__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(bb_web_ds_tools.domain.formats.runtimes);
})()], null),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"override","override",1422085626),rt_source))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Reset runtime to auto",new cljs.core.Keyword(null,"title","title",636505583),"Reset buffer runtime to auto-detected default",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-1.5 py-0.5 min-h-[24px] text-[11px] font-mono rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)+" hover:opacity-80"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","clear-tab-runtime","bb-web-ds-tools.vfs.state/clear-tab-runtime",-2116918605),active_path], null));
})], null),"override \u21BA"], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] font-mono px-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),"auto"], null)),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),"min-h-[24px] whitespace-nowrap",new cljs.core.Keyword(null,"title","title",636505583),"Open active file in Code REPL",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","open-file-in-tool","bb-web-ds-tools.vfs.state/open-file-in-tool",-499269585),active_path,new cljs.core.Keyword(null,"code","code",1586293142)], null));
})], null),"Open in Code"], null)], null);
} else {
return null;
}
});
/**
 * Clean empty state displayed when no file tab is active.
 */
bb_web_ds_tools.views.workspaces.empty_editor_state = (function bb_web_ds_tools$views$workspaces$empty_editor_state(default_path){
var with_let66363 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let66363","with-let66363",28672305));
var temp__5829__auto___66468 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___66468 == null)){
} else {
var c__24995__auto___66469 = temp__5829__auto___66468;
if((with_let66363.generation === c__24995__auto___66469.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let66363.generation = c__24995__auto___66469.ratomGeneration);
}

var init66364 = (with_let66363.length === (0));
var creating_QMARK_ = ((((init66364) || (cljs.core.not(with_let66363.hasOwnProperty((0))))))?(with_let66363[(0)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(false)):(with_let66363[(0)]));
var new_path = ((((init66364) || (cljs.core.not(with_let66363.hasOwnProperty((1))))))?(with_let66363[(1)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = default_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "/scripts/untitled.clj";
}
})())):(with_let66363[(1)]));
var res66365 = (function (){var submit_BANG_ = (function (){
var p = clojure.string.trim((function (){var or__5162__auto__ = cljs.core.deref(new_path);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());
if(clojure.string.blank_QMARK_(p)){
return null;
} else {
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","create-file-from-buffer","bb-web-ds-tools.vfs.state/create-file-from-buffer",-1740371394),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"path","path",-188191168),p,new cljs.core.Keyword(null,"content","content",15833224),"",new cljs.core.Keyword(null,"view-key","view-key",1465449844),new cljs.core.Keyword(null,"workspaces","workspaces",168825563)], null)], null));

return cljs.core.reset_BANG_(creating_QMARK_,false);
}
});
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"h-full w-full flex flex-col items-center justify-center p-6 text-center "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_page)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted)+" space-y-4")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-3xl"], null),"\uD83D\uDCC2"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1 max-w-md"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-base font-semibold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary))], null),"No file tab open"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs"], null),"Select a file from the Explorer sidebar (Ctrl+B to toggle) or create a new file to start editing."], null)], null),(cljs.core.truth_(cljs.core.deref(creating_QMARK_))?new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-wrap items-center justify-center gap-2 p-3 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-60 text-xs py-1 font-mono",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"New workspace file path",new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"/scripts/untitled.clj",new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(new_path),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__66361_SHARP_){
return cljs.core.reset_BANG_(new_path,p1__66361_SHARP_.target.value);
}),new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),(function (p1__66362_SHARP_){
var G__66393 = p1__66362_SHARP_.key;
switch (G__66393) {
case "Enter":
p1__66362_SHARP_.preventDefault();

return submit_BANG_();

break;
case "Escape":
p1__66362_SHARP_.preventDefault();

return cljs.core.reset_BANG_(creating_QMARK_,false);

break;
default:
return null;

}
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"on-click","on-click",1632826543),submit_BANG_], null),"Create"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.reset_BANG_(creating_QMARK_,false);
})], null),"Cancel"], null)], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (_){
cljs.core.reset_BANG_(new_path,(function (){var or__5162__auto__ = default_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "/scripts/untitled.clj";
}
})());

return cljs.core.reset_BANG_(creating_QMARK_,true);
})], null),"+ New File"], null)),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-2 py-0.5 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card))], null),"Ctrl/Cmd+B Explorer"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-2 py-0.5 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card))], null),"+ Save File Tab Bar"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-2 py-0.5 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card))], null),"Bridge \u2192 REPL / Datasets / Malli"], null)], null)], null);
})();
return res66365;
});
/**
 * Renders the active workspace file editor, directory view, or empty state.
 */
bb_web_ds_tools.views.workspaces.file_editor_pane = (function bb_web_ds_tools$views$workspaces$file_editor_pane(){
var with_let66400 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let66400","with-let66400",16280699));
var temp__5829__auto___66473 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___66473 == null)){
} else {
var c__24995__auto___66474 = temp__5829__auto___66473;
if((with_let66400.generation === c__24995__auto___66474.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let66400.generation = c__24995__auto___66474.ratomGeneration);
}

var init66401 = (with_let66400.length === (0));
var renaming_QMARK_ = ((((init66401) || (cljs.core.not(with_let66400.hasOwnProperty((0))))))?(with_let66400[(0)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(false)):(with_let66400[(0)]));
var rename_target = ((((init66401) || (cljs.core.not(with_let66400.hasOwnProperty((1))))))?(with_let66400[(1)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1("")):(with_let66400[(1)]));
var last_path = ((((init66401) || (cljs.core.not(with_let66400.hasOwnProperty((2))))))?(with_let66400[(2)] = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null)):(with_let66400[(2)]));
var res66402 = (function (){var entry = bb_web_ds_tools.views.workspaces.resolve_active_entry();
var workspaces = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","workspaces","bb-web-ds-tools.vfs.state/workspaces",14203704)], null)));
var active_id = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-workspace-id","bb-web-ds-tools.vfs.state/active-workspace-id",-38210632)], null)));
var other_wss = cljs.core.filterv((function (p1__66394_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(p1__66394_SHARP_),active_id);
}),workspaces);
if((entry == null)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.workspaces.empty_editor_state,"/scripts/untitled.clj"], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(entry))){
var path = new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry);
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"h-full w-full p-6 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_page)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" space-y-4")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-xl"], null),"\uD83D\uDCC1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-lg font-mono font-bold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),path], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),"Directory in the active workspace. Use '+ File' or '+ Dir' in the Explorer sidebar to add entries inside this folder."], null)], null);
} else {
var path = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(entry);
}
})();
var fname = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","name","file/name",1848919477).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.vfs.core.file_name(path);
}
})();
var content = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","content","file/content",12680964).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})();
var fmt = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","format","file/format",-1320554930).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2(fname,new cljs.core.Keyword(null,"text","text",-1790561697));
}
})();
var mime = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","mime","file/mime",-1845367478).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.domain.formats.mime_type(fmt);
}
})();
var rev = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","rev","file/rev",20037202).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (1);
}
})();
var lang = bb_web_ds_tools.domain.formats.monaco_language_from_filename((function (){var or__5162__auto__ = path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return fname;
}
})());
var tools = bb_web_ds_tools.views.workspaces.recommended_tools(fmt);
var map__66403 = bb_web_ds_tools.views.workspaces.text_stats(content);
var map__66403__$1 = cljs.core.__destructure_map(map__66403);
var bytes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66403__$1,new cljs.core.Keyword(null,"bytes","bytes",1175866680));
var lines = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66403__$1,new cljs.core.Keyword(null,"lines","lines",-700165781));
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(last_path),path)){
cljs.core.reset_BANG_(last_path,path);

cljs.core.reset_BANG_(renaming_QMARK_,false);

cljs.core.reset_BANG_(rename_target,path);
} else {
}

return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-1 min-h-0 h-full w-full flex flex-col "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_page))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b shrink-0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar))], null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center gap-2 min-w-0"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),bb_web_ds_tools.components.workspace_shell.entry_icon(entry)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"font-mono text-sm font-bold truncate "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),path], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-mono font-semibold px-2 py-0.5 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),bb_web_ds_tools.domain.formats.label(fmt)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-mono px-2 py-0.5 rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),(""+"rev "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(rev)+" \u00B7 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(lines)+" lines \u00B7 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bytes)+" B")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"hidden lg:inline text-[11px] font-mono "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),mime], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center gap-1.5"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$workspaces$file_editor_pane_$_iter__66409(s__66410){
return (new cljs.core.LazySeq(null,(function (){
var s__66410__$1 = s__66410;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__66410__$1);
if(temp__5825__auto__){
var s__66410__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__66410__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__66410__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__66412 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__66411 = (0);
while(true){
if((i__66411 < size__5648__auto__)){
var vec__66413 = cljs.core._nth(c__5647__auto__,i__66411);
var tool_kw = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66413,(0),null);
var tool_label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66413,(1),null);
cljs.core.chunk_append(b__66412,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button_primary)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__66411,vec__66413,tool_kw,tool_label,c__5647__auto__,size__5648__auto__,b__66412,s__66410__$2,temp__5825__auto__,path,fname,content,fmt,mime,rev,lang,tools,map__66403,map__66403__$1,bytes,lines,entry,workspaces,active_id,other_wss,init66401,renaming_QMARK_,rename_target,last_path,with_let66400){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","open-file-in-tool","bb-web-ds-tools.vfs.state/open-file-in-tool",-499269585),path,tool_kw], null));
});})(i__66411,vec__66413,tool_kw,tool_label,c__5647__auto__,size__5648__auto__,b__66412,s__66410__$2,temp__5825__auto__,path,fname,content,fmt,mime,rev,lang,tools,map__66403,map__66403__$1,bytes,lines,entry,workspaces,active_id,other_wss,init66401,renaming_QMARK_,rename_target,last_path,with_let66400))
], null),(""+"\u2192 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tool_label))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),tool_kw], null)));

var G__66492 = (i__66411 + (1));
i__66411 = G__66492;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__66412),bb_web_ds_tools$views$workspaces$file_editor_pane_$_iter__66409(cljs.core.chunk_rest(s__66410__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__66412),null);
}
} else {
var vec__66416 = cljs.core.first(s__66410__$2);
var tool_kw = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66416,(0),null);
var tool_label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66416,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_button_primary)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (vec__66416,tool_kw,tool_label,s__66410__$2,temp__5825__auto__,path,fname,content,fmt,mime,rev,lang,tools,map__66403,map__66403__$1,bytes,lines,entry,workspaces,active_id,other_wss,init66401,renaming_QMARK_,rename_target,last_path,with_let66400){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","open-file-in-tool","bb-web-ds-tools.vfs.state/open-file-in-tool",-499269585),path,tool_kw], null));
});})(vec__66416,tool_kw,tool_label,s__66410__$2,temp__5825__auto__,path,fname,content,fmt,mime,rev,lang,tools,map__66403,map__66403__$1,bytes,lines,entry,workspaces,active_id,other_wss,init66401,renaming_QMARK_,rename_target,last_path,with_let66400))
], null),(""+"\u2192 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tool_label))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),tool_kw], null)),bb_web_ds_tools$views$workspaces$file_editor_pane_$_iter__66409(cljs.core.rest(s__66410__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(tools);
})(),(cljs.core.truth_(cljs.core.deref(renaming_QMARK_))?new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-44 text-xs py-0.5 px-2 font-mono",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Rename file path",new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(rename_target),new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__66395_SHARP_){
return cljs.core.reset_BANG_(rename_target,p1__66395_SHARP_.target.value);
}),new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),(function (p1__66396_SHARP_){
var G__66419 = p1__66396_SHARP_.key;
switch (G__66419) {
case "Enter":
p1__66396_SHARP_.preventDefault();

re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","move-entry","bb-web-ds-tools.vfs.state/move-entry",143366754),path,cljs.core.deref(rename_target)], null));

return cljs.core.reset_BANG_(renaming_QMARK_,false);

break;
case "Escape":
p1__66396_SHARP_.preventDefault();

return cljs.core.reset_BANG_(renaming_QMARK_,false);

break;
default:
return null;

}
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","move-entry","bb-web-ds-tools.vfs.state/move-entry",143366754),path,cljs.core.deref(rename_target)], null));

return cljs.core.reset_BANG_(renaming_QMARK_,false);
})], null),"Move"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.reset_BANG_(renaming_QMARK_,false);
})], null),"Cancel"], null)], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"title","title",636505583),"Rename or move file",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
cljs.core.reset_BANG_(rename_target,path);

return cljs.core.reset_BANG_(renaming_QMARK_,true);
})], null),"Rename"], null)),((cljs.core.seq(other_wss))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Copy to workspace",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs py-1 px-2 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)),new cljs.core.Keyword(null,"value","value",305978217),"",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
var target = e.target.value;
if(cljs.core.seq(target)){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","copy-to-workspace","bb-web-ds-tools.vfs.state/copy-to-workspace",-1681318438),path,target], null));
} else {
return null;
}
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),""], null),"Copy to workspace..."], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$workspaces$file_editor_pane_$_iter__66420(s__66421){
return (new cljs.core.LazySeq(null,(function (){
var s__66421__$1 = s__66421;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__66421__$1);
if(temp__5825__auto__){
var s__66421__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__66421__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__66421__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__66423 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__66422 = (0);
while(true){
if((i__66422 < size__5648__auto__)){
var ws = cljs.core._nth(c__5647__auto__,i__66422);
cljs.core.chunk_append(b__66423,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(ws)], null),new cljs.core.Keyword("workspace","name","workspace/name",-1408521004).cljs$core$IFn$_invoke$arity$1(ws)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(ws)], null)));

var G__66516 = (i__66422 + (1));
i__66422 = G__66516;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__66423),bb_web_ds_tools$views$workspaces$file_editor_pane_$_iter__66420(cljs.core.chunk_rest(s__66421__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__66423),null);
}
} else {
var ws = cljs.core.first(s__66421__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(ws)], null),new cljs.core.Keyword("workspace","name","workspace/name",-1408521004).cljs$core$IFn$_invoke$arity$1(ws)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(ws)], null)),bb_web_ds_tools$views$workspaces$file_editor_pane_$_iter__66420(cljs.core.rest(s__66421__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(other_wss);
})()], null):null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-h-0 relative overflow-hidden"], null),cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.editor.monaco_editor,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"value","value",305978217),content,new cljs.core.Keyword(null,"language","language",-1591107564),lang,new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"minimap","minimap",-1428643929),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"enabled","enabled",1195909756),false], null),new cljs.core.Keyword(null,"rulers","rulers",756731282),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(80)], null)], null),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__66399_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","write-file","bb-web-ds-tools.vfs.state/write-file",78632367),path,p1__66399_SHARP_], null));
})], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),path], null))], null)], null);

}
}
})();
return res66402;
});
/**
 * Renders the Virtual File System & Workspaces view.
 */
bb_web_ds_tools.views.workspaces.panel_render = (function bb_web_ds_tools$views$workspaces$panel_render(){
var active_entry = bb_web_ds_tools.views.workspaces.resolve_active_entry();
var active_file = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(active_entry)))?active_entry:null);
var active_path = (cljs.core.truth_(active_file)?(function (){var or__5162__auto__ = new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(active_file);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(active_file);
}
})():null);
var resolved_rt = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","resolved-runtime","bb-web-ds-tools.vfs.state/resolved-runtime",1427724431),active_path,null], null)));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-col h-full w-full overflow-hidden"], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.workspaces.workspace_bar], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-h-0 flex flex-col overflow-hidden"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.workspace_shell.workspace_shell,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"view-key","view-key",1465449844),new cljs.core.Keyword(null,"workspaces","workspaces",168825563),new cljs.core.Keyword(null,"show-workspace-switcher?","show-workspace-switcher?",266373292),false,new cljs.core.Keyword(null,"scratch-label","scratch-label",-1440786141),null,new cljs.core.Keyword(null,"runtime-badge","runtime-badge",1735257900),bb_web_ds_tools.views.workspaces.runtime_badge_view(active_path,resolved_rt),new cljs.core.Keyword(null,"default-save-path","default-save-path",1065152302),bb_web_ds_tools.views.workspaces.default_save_path(active_entry),new cljs.core.Keyword(null,"on-save-as-file","on-save-as-file",-986079829),(function (new_path){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","create-file-from-buffer","bb-web-ds-tools.vfs.state/create-file-from-buffer",-1740371394),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"path","path",-188191168),new_path,new cljs.core.Keyword(null,"content","content",15833224),(function (){var or__5162__auto__ = new cljs.core.Keyword("file","content","file/content",12680964).cljs$core$IFn$_invoke$arity$1(active_file);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"view-key","view-key",1465449844),new cljs.core.Keyword(null,"workspaces","workspaces",168825563)], null)], null));
})], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.workspaces.file_editor_pane], null)], null)], null)], null);
});
/**
 * Entry point component for the Workspaces VFS view.
 */
bb_web_ds_tools.views.workspaces.main_panel = (function bb_web_ds_tools$views$workspaces$main_panel(){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.create_panel,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"workspaces-vfs-panel",new cljs.core.Keyword(null,"init-event","init-event",-2064696416),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","initialize","bb-web-ds-tools.vfs.state/initialize",1578236958)], null),new cljs.core.Keyword(null,"render-fn","render-fn",398796518),bb_web_ds_tools.views.workspaces.panel_render], null)], null);
});

//# sourceMappingURL=bb_web_ds_tools.views.workspaces.js.map
