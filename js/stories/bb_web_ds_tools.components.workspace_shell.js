var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./bb_web_ds_tools.components.common.js");
require("./bb_web_ds_tools.domain.formats.js");
require("./bb_web_ds_tools.theme.js");
require("./bb_web_ds_tools.vfs.core.js");
require("./bb_web_ds_tools.vfs.state.js");
require("./clojure.string.js");
require("./re_frame.core.js");
require("./re_frame.db.js");
require("./reagent.core.js");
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

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.components.workspace_shell.js");

goog.provide('bb_web_ds_tools.components.workspace_shell');
/**
 * Map of VFS format keywords to short icon strings.
 */
bb_web_ds_tools.components.workspace_shell.format_icons = cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"markdown","markdown",1227225089),new cljs.core.Keyword(null,"r","r",-471384190),new cljs.core.Keyword(null,"csv","csv",-1164440893),new cljs.core.Keyword(null,"clojure","clojure",438975815),new cljs.core.Keyword(null,"tsv","tsv",-1254214356),new cljs.core.Keyword(null,"yaml","yaml",2065170959),new cljs.core.Keyword(null,"sql","sql",1251448786),new cljs.core.Keyword(null,"edn","edn",1317840885),new cljs.core.Keyword(null,"python","python",-1034889161),new cljs.core.Keyword(null,"json","json",1279968570),new cljs.core.Keyword(null,"text","text",-1790561697)],["\uD83D\uDCDD","\uD83D\uDCC8","\uD83D\uDCCA","\u03BB","\uD83D\uDCCA","\uD83D\uDCC4","\uD83C\uDF6F","\uD83C\uDF3F","\uD83D\uDC0D","\uD83D\uDCCB","\uD83D\uDCC4"]);
/**
 * Returns the canonical path of a VFS entry or tab map.
 */
bb_web_ds_tools.components.workspace_shell.entry_path = (function bb_web_ds_tools$components$workspace_shell$entry_path(entry){
var or__5162__auto__ = new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(entry);
}
});
/**
 * Returns the display name of a VFS entry or tab map.
 */
bb_web_ds_tools.components.workspace_shell.entry_name = (function bb_web_ds_tools$components$workspace_shell$entry_name(entry){
var or__5162__auto__ = new cljs.core.Keyword("file","name","file/name",1848919477).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var temp__5825__auto__ = bb_web_ds_tools.components.workspace_shell.entry_path(entry);
if(cljs.core.truth_(temp__5825__auto__)){
var p = temp__5825__auto__;
var fname = bb_web_ds_tools.vfs.core.file_name(p);
if(clojure.string.blank_QMARK_(fname)){
return p;
} else {
return fname;
}
} else {
return null;
}
}
}
});
/**
 * Returns `:dir` or `:file` for a VFS entry map.
 */
bb_web_ds_tools.components.workspace_shell.entry_kind = (function bb_web_ds_tools$components$workspace_shell$entry_kind(entry){
var or__5162__auto__ = new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(entry);
}
});
/**
 * Returns child nodes for a VFS tree directory node.
 */
bb_web_ds_tools.components.workspace_shell.entry_children = (function bb_web_ds_tools$components$workspace_shell$entry_children(entry){
var or__5162__auto__ = new cljs.core.Keyword("node","children","node/children",-945562684).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"children","children",-940561982).cljs$core$IFn$_invoke$arity$1(entry);
}
});
/**
 * Returns a folder indicator for `:dir` entries or a format icon for `:file` entries.
 * 
 *   Args:
 *  entry (map): VFS entry map containing `:file/kind`/`:kind` and `:file/format`/`:format`.
 * 
 *   Returns:
 *  string: Icon string for the entry.
 */
bb_web_ds_tools.components.workspace_shell.entry_icon = (function bb_web_ds_tools$components$workspace_shell$entry_icon(entry){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),bb_web_ds_tools.components.workspace_shell.entry_kind(entry))){
return "\uD83D\uDCC1";
} else {
var fmt = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","format","file/format",-1320554930).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"format","format",-1306924766).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var temp__5825__auto__ = (function (){var or__5162__auto____$2 = new cljs.core.Keyword("file","name","file/name",1848919477).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
var or__5162__auto____$3 = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto____$3)){
return or__5162__auto____$3;
} else {
return bb_web_ds_tools.components.workspace_shell.entry_path(entry);
}
}
})();
if(cljs.core.truth_(temp__5825__auto__)){
var n = temp__5825__auto__;
return bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2(n,new cljs.core.Keyword(null,"text","text",-1790561697));
} else {
return null;
}
}
}
})();
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.components.workspace_shell.format_icons,fmt,"\uD83D\uDCC4");
}
});
/**
 * Renders a single file or directory row with sibling select and delete buttons.
 */
bb_web_ds_tools.components.workspace_shell.explorer_row = (function bb_web_ds_tools$components$workspace_shell$explorer_row(p__35600){
var map__35601 = p__35600;
var map__35601__$1 = cljs.core.__destructure_map(map__35601);
var entry = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35601__$1,new cljs.core.Keyword(null,"entry","entry",505168823));
var depth = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35601__$1,new cljs.core.Keyword(null,"depth","depth",1768663640));
var dir_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35601__$1,new cljs.core.Keyword(null,"dir?","dir?",121338325));
var expanded_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35601__$1,new cljs.core.Keyword(null,"expanded?","expanded?",2055832296));
var active_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35601__$1,new cljs.core.Keyword(null,"active?","active?",459499776));
var view_key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35601__$1,new cljs.core.Keyword(null,"view-key","view-key",1465449844));
var on_select_file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35601__$1,new cljs.core.Keyword(null,"on-select-file","on-select-file",-1862682351));
var show_path_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35601__$1,new cljs.core.Keyword(null,"show-path?","show-path?",603149002));
var path = bb_web_ds_tools.components.workspace_shell.entry_path(entry);
var name_str = bb_web_ds_tools.components.workspace_shell.entry_name(entry);
var label = (cljs.core.truth_(show_path_QMARK_)?path:name_str);
var target_v = (function (){var or__5162__auto__ = view_key;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"workspaces","workspaces",168825563);
}
})();
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"group flex items-center gap-0.5 pr-1 rounded text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(active_QMARK_)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover)))))], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-expanded","aria-expanded",-1360942393),(cljs.core.truth_(dir_QMARK_)?cljs.core.boolean$(expanded_QMARK_):null),new cljs.core.Keyword(null,"title","title",636505583),path,new cljs.core.Keyword(null,"style","style",-496642736),(((depth > (0)))?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"padding-left","padding-left",-1180879053),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((8) + (depth * (12))))+"px")], null):null),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex flex-1 min-w-0 items-center gap-1.5 py-1 pr-1 min-h-[26px] text-left rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((((depth === (0)))?"pl-2 ":null))+"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-1px]"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (_){
if(cljs.core.truth_(dir_QMARK_)){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","toggle-dir","bb-web-ds-tools.vfs.state/toggle-dir",1072025333),path], null));
} else {
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","open-tab","bb-web-ds-tools.vfs.state/open-tab",1402858965),target_v,path], null));

if(cljs.core.truth_(on_select_file)){
return (on_select_file.cljs$core$IFn$_invoke$arity$1 ? on_select_file.cljs$core$IFn$_invoke$arity$1(entry) : on_select_file.call(null,entry));
} else {
return null;
}
}
})], null),(cljs.core.truth_(dir_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true",new cljs.core.Keyword(null,"class","class",-2030961996),"w-3 text-center opacity-70 shrink-0"], null),(cljs.core.truth_(expanded_QMARK_)?"\u25BE":"\u25B8")], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true",new cljs.core.Keyword(null,"class","class",-2030961996),"shrink-0"], null),bb_web_ds_tools.components.workspace_shell.entry_icon(entry)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"truncate font-mono"], null),label], null)], null),((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("/",path))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+"Delete "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name_str)),new cljs.core.Keyword(null,"title","title",636505583),(""+"Delete "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name_str)),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"touch-visible inline-flex items-center justify-center min-w-6 min-h-6 w-6 h-6 shrink-0 rounded "+"opacity-0 max-lg:opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 focus:opacity-100 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_danger)+" hover:bg-white/10 transition-opacity "+"focus-visible:outline focus-visible:outline-2"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","delete-entry","bb-web-ds-tools.vfs.state/delete-entry",1111826244),path], null));
})], null),"\u00D7"], null):null)], null);
});
/**
 * Recursively renders a directory or file node in the workspace explorer tree.
 */
bb_web_ds_tools.components.workspace_shell.explorer_tree_node = (function bb_web_ds_tools$components$workspace_shell$explorer_tree_node(p__35602){
var map__35603 = p__35602;
var map__35603__$1 = cljs.core.__destructure_map(map__35603);
var entry = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35603__$1,new cljs.core.Keyword(null,"entry","entry",505168823));
var depth = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35603__$1,new cljs.core.Keyword(null,"depth","depth",1768663640));
var expanded_dirs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35603__$1,new cljs.core.Keyword(null,"expanded-dirs","expanded-dirs",-450922980));
var active_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35603__$1,new cljs.core.Keyword(null,"active-path","active-path",-899675889));
var selected_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35603__$1,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842));
var view_key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35603__$1,new cljs.core.Keyword(null,"view-key","view-key",1465449844));
var on_select_file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35603__$1,new cljs.core.Keyword(null,"on-select-file","on-select-file",-1862682351));
var path = bb_web_ds_tools.components.workspace_shell.entry_path(entry);
var dir_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),bb_web_ds_tools.components.workspace_shell.entry_kind(entry));
var expanded_QMARK_ = cljs.core.contains_QMARK_(expanded_dirs,path);
var active_QMARK_ = (((!((active_path == null))))?cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(path,active_path):cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(path,selected_path));
var children = bb_web_ds_tools.components.workspace_shell.entry_children(entry);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.workspace_shell.explorer_row,new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"entry","entry",505168823),entry,new cljs.core.Keyword(null,"depth","depth",1768663640),depth,new cljs.core.Keyword(null,"dir?","dir?",121338325),dir_QMARK_,new cljs.core.Keyword(null,"expanded?","expanded?",2055832296),expanded_QMARK_,new cljs.core.Keyword(null,"active?","active?",459499776),active_QMARK_,new cljs.core.Keyword(null,"view-key","view-key",1465449844),view_key,new cljs.core.Keyword(null,"on-select-file","on-select-file",-1862682351),on_select_file,new cljs.core.Keyword(null,"show-path?","show-path?",603149002),false], null)], null),((((dir_QMARK_) && (((expanded_QMARK_) && (cljs.core.seq(children))))))?cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (child){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.workspace_shell.explorer_tree_node,new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"entry","entry",505168823),child,new cljs.core.Keyword(null,"depth","depth",1768663640),(depth + (1)),new cljs.core.Keyword(null,"expanded-dirs","expanded-dirs",-450922980),expanded_dirs,new cljs.core.Keyword(null,"active-path","active-path",-899675889),active_path,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842),selected_path,new cljs.core.Keyword(null,"view-key","view-key",1465449844),view_key,new cljs.core.Keyword(null,"on-select-file","on-select-file",-1862682351),on_select_file], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),bb_web_ds_tools.components.workspace_shell.entry_path(child)], null));
})),children):null)], null);
});
/**
 * Renders the collapsible workspace file explorer sidebar with optional
 * workspace switcher, quick file/folder creation, search filter, tree/search
 * listing, and optional extra sections (e.g. Datasets list).
 * 
 *   Args:
 *  opts (map): Configuration options:
 *    - :view-key (keyword): Target view key for tab activation (default :workspaces).
 *    - :on-select-file (fn, optional): Callback invoked with file entry on click.
 *    - :on-new-file (fn, optional): Callback invoked with new path on creation.
 *    - :explorer-extra-sections (hiccup/seq, optional): Extra sections rendered below tree.
 *    - :show-workspace-switcher? (boolean, default true): Show workspace selector.
 *    - :explorer-id (string, optional): DOM id for aria-controls association.
 *    - :on-close-drawer (fn, optional): Callback to close mobile overlay drawer.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.workspace_shell.workspace_explorer = (function bb_web_ds_tools$components$workspace_shell$workspace_explorer(opts){
var with_let35611 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let35611","with-let35611",-928889543));
var temp__5829__auto___35653 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___35653 == null)){
} else {
var c__20257__auto___35654 = temp__5829__auto___35653;
if((with_let35611.generation === c__20257__auto___35654.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let35611.generation = c__20257__auto___35654.ratomGeneration);
}

var init35612 = (with_let35611.length === (0));
var creating_kind = ((((init35612) || (cljs.core.not(with_let35611.hasOwnProperty((0))))))?(with_let35611[(0)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null)):(with_let35611[(0)]));
var new_path = ((((init35612) || (cljs.core.not(with_let35611.hasOwnProperty((1))))))?(with_let35611[(1)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1("")):(with_let35611[(1)]));
var select_id = ((((init35612) || (cljs.core.not(with_let35611.hasOwnProperty((2))))))?(with_let35611[(2)] = (""+"workspace-switcher-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid()))):(with_let35611[(2)]));
var new_file_btn_ref = ((((init35612) || (cljs.core.not(with_let35611.hasOwnProperty((3))))))?(with_let35611[(3)] = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null)):(with_let35611[(3)]));
var new_dir_btn_ref = ((((init35612) || (cljs.core.not(with_let35611.hasOwnProperty((4))))))?(with_let35611[(4)] = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null)):(with_let35611[(4)]));
var res35613 = (function (){var map__35619 = (function (){var or__5162__auto__ = opts;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})();
var map__35619__$1 = cljs.core.__destructure_map(map__35619);
var view_key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35619__$1,new cljs.core.Keyword(null,"view-key","view-key",1465449844));
var on_select_file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35619__$1,new cljs.core.Keyword(null,"on-select-file","on-select-file",-1862682351));
var on_new_file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35619__$1,new cljs.core.Keyword(null,"on-new-file","on-new-file",-1926667346));
var explorer_extra_sections = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35619__$1,new cljs.core.Keyword(null,"explorer-extra-sections","explorer-extra-sections",802370178));
var show_workspace_switcher_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__35619__$1,new cljs.core.Keyword(null,"show-workspace-switcher?","show-workspace-switcher?",266373292),true);
var explorer_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35619__$1,new cljs.core.Keyword(null,"explorer-id","explorer-id",1913430541));
var on_close_drawer = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35619__$1,new cljs.core.Keyword(null,"on-close-drawer","on-close-drawer",-1228487087));
var target_view = (function (){var or__5162__auto__ = view_key;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"workspaces","workspaces",168825563);
}
})();
var workspaces = (function (){var or__5162__auto__ = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","workspaces","bb-web-ds-tools.vfs.state/workspaces",14203704)], null)));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})();
var active_ws_id = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-workspace-id","bb-web-ds-tools.vfs.state/active-workspace-id",-38210632)], null)));
var file_tree = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","file-tree","bb-web-ds-tools.vfs.state/file-tree",-99678703)], null)));
var expanded_dirs = (function (){var or__5162__auto__ = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","expanded-dirs","bb-web-ds-tools.vfs.state/expanded-dirs",-301559935)], null)));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["/",null], null), null);
}
})();
var search_query = (function (){var or__5162__auto__ = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","search-query","bb-web-ds-tools.vfs.state/search-query",-174262910)], null)));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})();
var search_res = (function (){var or__5162__auto__ = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","search-results","bb-web-ds-tools.vfs.state/search-results",26156899)], null)));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})();
var active_path = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-tab-path","bb-web-ds-tools.vfs.state/active-tab-path",999099528),target_view], null)));
var selected_path = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","selected-path","bb-web-ds-tools.vfs.state/selected-path",-606212799)], null)));
var error_msg = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","error","bb-web-ds-tools.vfs.state/error",-1371596397)], null)));
var root_children = bb_web_ds_tools.components.workspace_shell.entry_children(file_tree);
var close_drawer_BANG_ = (function (){
if(cljs.core.truth_(on_close_drawer)){
return (on_close_drawer.cljs$core$IFn$_invoke$arity$0 ? on_close_drawer.cljs$core$IFn$_invoke$arity$0() : on_close_drawer.call(null));
} else {
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","toggle-sidebar","bb-web-ds-tools.vfs.state/toggle-sidebar",795146500)], null));
}
});
var cancel_create_BANG_ = (function (){
var kind = cljs.core.deref(creating_kind);
cljs.core.reset_BANG_(creating_kind,null);

var temp__5825__auto__ = (function (){var G__35623 = kind;
var G__35623__$1 = (((G__35623 instanceof cljs.core.Keyword))?G__35623.fqn:null);
switch (G__35623__$1) {
case "file":
return cljs.core.deref(new_file_btn_ref);

break;
case "dir":
return cljs.core.deref(new_dir_btn_ref);

break;
default:
return null;

}
})();
if(cljs.core.truth_(temp__5825__auto__)){
var btn = temp__5825__auto__;
if(cljs.core.truth_(btn.focus)){
return btn.focus();
} else {
return null;
}
} else {
return null;
}
});
var submit_create_BANG_ = (function (){
var raw = clojure.string.trim((function (){var or__5162__auto__ = cljs.core.deref(new_path);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());
if(clojure.string.blank_QMARK_(raw)){
return null;
} else {
var norm = bb_web_ds_tools.vfs.core.normalize_path(raw);
var path = ((bb_web_ds_tools.vfs.core.ok_QMARK_(norm))?new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(norm):raw);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("/",path)){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),cljs.core.deref(creating_kind))){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","mkdir","bb-web-ds-tools.vfs.state/mkdir",-1197377957),path], null));
} else {
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","write-file","bb-web-ds-tools.vfs.state/write-file",78632367),path,""], null));

re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","open-tab","bb-web-ds-tools.vfs.state/open-tab",1402858965),target_view,path], null));

if(cljs.core.truth_(on_new_file)){
(on_new_file.cljs$core$IFn$_invoke$arity$1 ? on_new_file.cljs$core$IFn$_invoke$arity$1(path) : on_new_file.call(null,path));
} else {
}
}

cljs.core.reset_BANG_(creating_kind,null);

return cljs.core.reset_BANG_(new_path,"");
} else {
return null;
}
}
});
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),"fixed inset-0 z-40 bg-black/50 lg:hidden",new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true",new cljs.core.Keyword(null,"on-click","on-click",1632826543),close_drawer_BANG_], null)], null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"aside","aside",1414397537),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),explorer_id,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Workspace File Explorer",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"fixed inset-y-0 left-0 z-50 w-64 max-w-[85vw] shadow-xl "+"lg:static lg:inset-auto lg:z-auto lg:shadow-none lg:w-64 "+"shrink-0 border-r "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_sidebar)+" flex flex-col overflow-hidden")], null),(cljs.core.truth_(show_workspace_switcher_QMARK_)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"px-2.5 py-2 border-b "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center justify-between gap-1 mb-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),select_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"block text-[10px] font-semibold uppercase tracking-wider "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),"Workspace"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Close File Explorer",new cljs.core.Keyword(null,"title","title",636505583),"Close File Explorer",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"lg:hidden inline-flex items-center justify-center min-w-6 min-h-6 w-6 h-6 rounded "+"text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" hover:bg-white/10 "+"focus-visible:outline focus-visible:outline-2"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),close_drawer_BANG_], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null),"\u00D7"], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),select_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-full text-xs py-1 px-2 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_focus)+" focus-visible:outline focus-visible:outline-2"),new cljs.core.Keyword(null,"value","value",305978217),(function (){var or__5162__auto__ = active_ws_id;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
var ws_id = e.target.value;
if(clojure.string.blank_QMARK_(ws_id)){
return null;
} else {
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","switch-workspace","bb-web-ds-tools.vfs.state/switch-workspace",247421195),ws_id], null));
}
})], null),((cljs.core.seq(workspaces))?(function (){var iter__5649__auto__ = (function bb_web_ds_tools$components$workspace_shell$workspace_explorer_$_iter__35625(s__35626){
return (new cljs.core.LazySeq(null,(function (){
var s__35626__$1 = s__35626;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__35626__$1);
if(temp__5825__auto__){
var s__35626__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__35626__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__35626__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__35628 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__35627 = (0);
while(true){
if((i__35627 < size__5648__auto__)){
var ws = cljs.core._nth(c__5647__auto__,i__35627);
cljs.core.chunk_append(b__35628,(function (){var ws_id = (function (){var or__5162__auto__ = new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(ws);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ws);
}
})();
var ws_name = (function (){var or__5162__auto__ = new cljs.core.Keyword("workspace","name","workspace/name",-1408521004).cljs$core$IFn$_invoke$arity$1(ws);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ws);
}
})();
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),ws_id], null),ws_name], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),ws_id], null));
})());

var G__35656 = (i__35627 + (1));
i__35627 = G__35656;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__35628),bb_web_ds_tools$components$workspace_shell$workspace_explorer_$_iter__35625(cljs.core.chunk_rest(s__35626__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__35628),null);
}
} else {
var ws = cljs.core.first(s__35626__$2);
return cljs.core.cons((function (){var ws_id = (function (){var or__5162__auto__ = new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(ws);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ws);
}
})();
var ws_name = (function (){var or__5162__auto__ = new cljs.core.Keyword("workspace","name","workspace/name",-1408521004).cljs$core$IFn$_invoke$arity$1(ws);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(ws);
}
})();
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),ws_id], null),ws_name], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),ws_id], null));
})(),bb_web_ds_tools$components$workspace_shell$workspace_explorer_$_iter__35625(cljs.core.rest(s__35626__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(workspaces);
})():new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),""], null),"No workspaces"], null))], null)], null):null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-2 border-b "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" space-y-2")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center justify-between gap-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-[11px] font-bold uppercase tracking-wider m-0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),"Files"], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),"min-h-6",new cljs.core.Keyword(null,"title","title",636505583),"New File",new cljs.core.Keyword(null,"ref","ref",1289896967),(function (p1__35605_SHARP_){
return cljs.core.reset_BANG_(new_file_btn_ref,p1__35605_SHARP_);
}),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"file","file",-1269645878),cljs.core.deref(creating_kind))){
return cancel_create_BANG_();
} else {
cljs.core.reset_BANG_(new_path,"");

return cljs.core.reset_BANG_(creating_kind,new cljs.core.Keyword(null,"file","file",-1269645878));
}
})], null),"+ File"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),"min-h-6",new cljs.core.Keyword(null,"title","title",636505583),"New Folder",new cljs.core.Keyword(null,"ref","ref",1289896967),(function (p1__35606_SHARP_){
return cljs.core.reset_BANG_(new_dir_btn_ref,p1__35606_SHARP_);
}),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),cljs.core.deref(creating_kind))){
return cancel_create_BANG_();
} else {
cljs.core.reset_BANG_(new_path,"");

return cljs.core.reset_BANG_(creating_kind,new cljs.core.Keyword(null,"dir","dir",1734754661));
}
})], null),"+ Dir"], null),(cljs.core.truth_(show_workspace_switcher_QMARK_)?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Close File Explorer",new cljs.core.Keyword(null,"title","title",636505583),"Close File Explorer",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"lg:hidden inline-flex items-center justify-center min-w-6 min-h-6 w-6 h-6 rounded "+"text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" hover:bg-white/10 "+"focus-visible:outline focus-visible:outline-2"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),close_drawer_BANG_], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null),"\u00D7"], null)], null))], null)], null),(cljs.core.truth_(cljs.core.deref(creating_kind))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-1.5 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" space-y-1.5")], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs py-1 px-2 min-h-6 font-mono",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),cljs.core.deref(creating_kind)))?"New folder path":"New file path"),new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),cljs.core.deref(creating_kind)))?"/folder":"/scripts/file.clj"),new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(new_path),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__35607_SHARP_){
return cljs.core.reset_BANG_(new_path,p1__35607_SHARP_.target.value);
}),new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),(function (p1__35608_SHARP_){
var G__35629 = p1__35608_SHARP_.key;
switch (G__35629) {
case "Enter":
p1__35608_SHARP_.preventDefault();

return submit_create_BANG_();

break;
case "Escape":
p1__35608_SHARP_.preventDefault();

p1__35608_SHARP_.stopPropagation();

return cancel_create_BANG_();

break;
default:
return null;

}
})], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"class","class",-2030961996),"min-h-6",new cljs.core.Keyword(null,"on-click","on-click",1632826543),submit_create_BANG_], null),"Create"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),"min-h-6",new cljs.core.Keyword(null,"on-click","on-click",1632826543),cancel_create_BANG_], null),"Cancel"], null)], null)], null):null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"search","search",1564939822),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"relative block"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),"search",new cljs.core.Keyword(null,"class","class",-2030961996),"text-xs py-1 pl-2 pr-7 min-h-[26px] font-mono",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Filter workspace files",new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"Filter files...",new cljs.core.Keyword(null,"value","value",305978217),search_query,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__35609_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","set-search-query","bb-web-ds-tools.vfs.state/set-search-query",2050309374),p1__35609_SHARP_.target.value], null));
})], null)], null),((clojure.string.blank_QMARK_(search_query))?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Clear file filter",new cljs.core.Keyword(null,"title","title",636505583),"Clear filter",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"absolute right-0.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center "+"min-w-6 min-h-6 w-6 h-6 text-xs rounded opacity-75 hover:opacity-100 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted)+" focus-visible:outline focus-visible:outline-2"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","set-search-query","bb-web-ds-tools.vfs.state/set-search-query",2050309374),""], null));
})], null),"\u00D7"], null))], null)], null),(cljs.core.truth_(error_msg)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),"alert",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"mx-2 mt-2 px-2 py-1 rounded text-xs border flex items-center justify-between gap-1 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_danger))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"truncate",new cljs.core.Keyword(null,"title","title",636505583),error_msg], null),error_msg], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Dismiss error",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"inline-flex items-center justify-center min-w-6 min-h-6 w-6 h-6 shrink-0 "+"text-xs font-bold rounded opacity-80 hover:opacity-100 "+"focus-visible:outline focus-visible:outline-2"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","clear-error","bb-web-ds-tools.vfs.state/clear-error",1483778185)], null));
})], null),"\u00D7"], null)], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-h-0 overflow-y-auto p-1.5"], null),(((!(clojure.string.blank_QMARK_(search_query))))?((cljs.core.seq(search_res))?cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-0.5"], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (entry){
var path = bb_web_ds_tools.components.workspace_shell.entry_path(entry);
var active_QMARK_ = (((!((active_path == null))))?cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(path,active_path):cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(path,selected_path));
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.workspace_shell.explorer_row,new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"entry","entry",505168823),entry,new cljs.core.Keyword(null,"depth","depth",1768663640),(0),new cljs.core.Keyword(null,"dir?","dir?",121338325),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),bb_web_ds_tools.components.workspace_shell.entry_kind(entry)),new cljs.core.Keyword(null,"expanded?","expanded?",2055832296),false,new cljs.core.Keyword(null,"active?","active?",459499776),active_QMARK_,new cljs.core.Keyword(null,"view-key","view-key",1465449844),target_view,new cljs.core.Keyword(null,"on-select-file","on-select-file",-1862682351),on_select_file,new cljs.core.Keyword(null,"show-path?","show-path?",603149002),true], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),path], null));
}),search_res)):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs italic p-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),"No matching files."], null)):((cljs.core.seq(root_children))?cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-0.5"], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (child){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.workspace_shell.explorer_tree_node,new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"entry","entry",505168823),child,new cljs.core.Keyword(null,"depth","depth",1768663640),(0),new cljs.core.Keyword(null,"expanded-dirs","expanded-dirs",-450922980),expanded_dirs,new cljs.core.Keyword(null,"active-path","active-path",-899675889),active_path,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842),selected_path,new cljs.core.Keyword(null,"view-key","view-key",1465449844),target_view,new cljs.core.Keyword(null,"on-select-file","on-select-file",-1862682351),on_select_file], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),bb_web_ds_tools.components.workspace_shell.entry_path(child)], null));
}),root_children)):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs italic p-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted))], null),"No files yet. Click + File to add one."], null)))], null),(((!((explorer_extra_sections == null))))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"border-t "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)+" shrink-0 max-h-[50%] overflow-y-auto")], null),((((cljs.core.sequential_QMARK_(explorer_extra_sections)) && ((!(cljs.core.vector_QMARK_(explorer_extra_sections))))))?cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386)], null),explorer_extra_sections):explorer_extra_sections)], null):null)], null)], null);
})();
return res35613;
});
/**
 * Handles ArrowLeft, ArrowRight, Home, and End keyboard navigation across
 * child `[role="tab"]` buttons inside the tablist.
 */
bb_web_ds_tools.components.workspace_shell.handle_tablist_keydown = (function bb_web_ds_tools$components$workspace_shell$handle_tablist_keydown(e){
var k = e.key;
if(cljs.core.truth_((function (){var fexpr__35630 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, ["End",null,"ArrowRight",null,"ArrowLeft",null,"Home",null], null), null);
return (fexpr__35630.cljs$core$IFn$_invoke$arity$1 ? fexpr__35630.cljs$core$IFn$_invoke$arity$1(k) : fexpr__35630.call(null,k));
})())){
var tablist = e.currentTarget;
var tabs = (cljs.core.truth_((function (){var and__5160__auto__ = tablist;
if(cljs.core.truth_(and__5160__auto__)){
return tablist.querySelectorAll;
} else {
return and__5160__auto__;
}
})())?cljs.core.vec(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(tablist.querySelectorAll("[role=\"tab\"]"))):null);
var n = cljs.core.count(tabs);
if((n > (0))){
var target = e.target;
var active = (((typeof document !== 'undefined'))?document.activeElement:null);
var current = (function (){var or__5162__auto__ = (cljs.core.truth_((function (){var and__5160__auto__ = target;
if(cljs.core.truth_(and__5160__auto__)){
return target.closest;
} else {
return and__5160__auto__;
}
})())?target.closest("[role=\"tab\"]"):null);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = active;
if(cljs.core.truth_(and__5160__auto__)){
return active.closest;
} else {
return and__5160__auto__;
}
})())){
return active.closest("[role=\"tab\"]");
} else {
return null;
}
}
})();
var idx = (function (){var or__5162__auto__ = (cljs.core.truth_(current)?cljs.core.first(cljs.core.keep_indexed.cljs$core$IFn$_invoke$arity$2((function (i,el){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(el,current)){
return i;
} else {
return null;
}
}),tabs)):null);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = cljs.core.first(cljs.core.keep_indexed.cljs$core$IFn$_invoke$arity$2((function (i,el){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("true",el.getAttribute("aria-selected"))){
return i;
} else {
return null;
}
}),tabs));
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return (0);
}
}
})();
var next_i = (function (){var G__35631 = k;
switch (G__35631) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__35631))));

}
})();
e.preventDefault();

var temp__5825__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(tabs,next_i,null);
if(cljs.core.truth_(temp__5825__auto__)){
var el = temp__5825__auto__;
if(cljs.core.truth_(el.focus)){
return el.focus();
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
});
/**
 * Returns a stable DOM id for a workspace tab button.
 */
bb_web_ds_tools.components.workspace_shell.tab_dom_id = (function bb_web_ds_tools$components$workspace_shell$tab_dom_id(view_key,path){
return (""+"ws-tab-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name((function (){var or__5162__auto__ = view_key;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"workspaces","workspaces",168825563);
}
})()))+"-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((((!((path == null))))?clojure.string.replace(path,/[^a-zA-Z0-9_-]/,"_"):"scratch")));
});
/**
 * Scrolls the active tab button into view inside the horizontal tablist.
 */
bb_web_ds_tools.components.workspace_shell.scroll_tab_into_view_BANG_ = (function bb_web_ds_tools$components$workspace_shell$scroll_tab_into_view_BANG_(el,active_QMARK_){
if(cljs.core.truth_((function (){var and__5160__auto__ = el;
if(cljs.core.truth_(and__5160__auto__)){
return active_QMARK_;
} else {
return and__5160__auto__;
}
})())){
try{if(cljs.core.truth_(el.scrollIntoView)){
return el.scrollIntoView(({"block": "nearest", "inline": "nearest", "container": "nearest"}));
} else {
return null;
}
}catch (e35632){var _ = e35632;
return null;
}} else {
return null;
}
});
/**
 * Renders the top file tab bar with sidebar toggle, scrollable ARIA tablist,
 * optional leading scratch tab, open VFS file tabs, runtime badge, inline
 * '+ Save File' creation form, and extra action slots.
 * 
 *   Args:
 *  opts (map): Configuration options:
 *    - :view-key (keyword): Target view key for tab events (default :workspaces).
 *    - :scratch-label (string, optional): Leading scratch buffer tab label.
 *    - :active-path (string/nil, optional): Active VFS path (nil selects scratch).
 *    - :runtime-badge (hiccup, optional): Right-side badge element.
 *    - :tab-bar-extra-actions (hiccup, optional): Extra right-side action elements.
 *    - :on-save-as-file (fn, optional): Callback invoked with path when saving buffer.
 *    - :default-save-path (string, optional): Prefill path for '+ Save File' input.
 *    - :explorer-id (string, optional): DOM id of the sidebar for aria-controls.
 *    - :toggle-btn-ref (fn, optional): Ref callback for the sidebar toggle button.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.components.workspace_shell.file_tab_bar = (function bb_web_ds_tools$components$workspace_shell$file_tab_bar(opts){
var with_let35638 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let35638","with-let35638",1752266672));
var temp__5829__auto___35668 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___35668 == null)){
} else {
var c__20257__auto___35669 = temp__5829__auto___35668;
if((with_let35638.generation === c__20257__auto___35669.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let35638.generation = c__20257__auto___35669.ratomGeneration);
}

var init35639 = (with_let35638.length === (0));
var saving_QMARK_ = ((((init35639) || (cljs.core.not(with_let35638.hasOwnProperty((0))))))?(with_let35638[(0)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(false)):(with_let35638[(0)]));
var path_input = ((((init35639) || (cljs.core.not(with_let35638.hasOwnProperty((1))))))?(with_let35638[(1)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"default-save-path","default-save-path",1065152302).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "/scripts/untitled.txt";
}
})())):(with_let35638[(1)]));
var last_default = ((((init35639) || (cljs.core.not(with_let35638.hasOwnProperty((2))))))?(with_let35638[(2)] = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"default-save-path","default-save-path",1065152302).cljs$core$IFn$_invoke$arity$1(opts))):(with_let35638[(2)]));
var save_btn_ref = ((((init35639) || (cljs.core.not(with_let35638.hasOwnProperty((3))))))?(with_let35638[(3)] = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null)):(with_let35638[(3)]));
var restore_save_focus_QMARK_ = ((((init35639) || (cljs.core.not(with_let35638.hasOwnProperty((4))))))?(with_let35638[(4)] = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false)):(with_let35638[(4)]));
var res35640 = (function (){var map__35641 = (function (){var or__5162__auto__ = opts;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})();
var map__35641__$1 = cljs.core.__destructure_map(map__35641);
var clean_opts = map__35641__$1;
var view_key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35641__$1,new cljs.core.Keyword(null,"view-key","view-key",1465449844));
var scratch_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35641__$1,new cljs.core.Keyword(null,"scratch-label","scratch-label",-1440786141));
var runtime_badge = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35641__$1,new cljs.core.Keyword(null,"runtime-badge","runtime-badge",1735257900));
var tab_bar_extra_actions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35641__$1,new cljs.core.Keyword(null,"tab-bar-extra-actions","tab-bar-extra-actions",143647952));
var on_save_as_file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35641__$1,new cljs.core.Keyword(null,"on-save-as-file","on-save-as-file",-986079829));
var default_save_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35641__$1,new cljs.core.Keyword(null,"default-save-path","default-save-path",1065152302));
var explorer_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35641__$1,new cljs.core.Keyword(null,"explorer-id","explorer-id",1913430541));
var toggle_btn_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35641__$1,new cljs.core.Keyword(null,"toggle-btn-ref","toggle-btn-ref",1828005148));
var target_view = (function (){var or__5162__auto__ = view_key;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"workspaces","workspaces",168825563);
}
})();
var sidebar_open_QMARK_ = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","sidebar-open?","bb-web-ds-tools.vfs.state/sidebar-open?",-1220010156)], null)));
var open_tabs = (function (){var or__5162__auto__ = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","open-tabs","bb-web-ds-tools.vfs.state/open-tabs",-2031633208)], null)));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})();
var sub_active_path = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-tab-path","bb-web-ds-tools.vfs.state/active-tab-path",999099528),target_view], null)));
var active_path = ((cljs.core.contains_QMARK_(clean_opts,new cljs.core.Keyword(null,"active-path","active-path",-899675889)))?new cljs.core.Keyword(null,"active-path","active-path",-899675889).cljs$core$IFn$_invoke$arity$1(clean_opts):sub_active_path);
var scratch_active_QMARK_ = (((!((scratch_label == null)))) && ((active_path == null)));
var any_file_active_QMARK_ = cljs.core.boolean$(cljs.core.some((function (p1__35633_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(p1__35633_SHARP_),active_path);
}),open_tabs));
var fallback_first_QMARK_ = (((!(scratch_active_QMARK_))) && ((!(any_file_active_QMARK_))));
var fallback_path = (function (){var or__5162__auto__ = default_save_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "/scripts/untitled.txt";
}
})();
var cancel_save_BANG_ = (function (){
cljs.core.reset_BANG_(restore_save_focus_QMARK_,true);

return cljs.core.reset_BANG_(saving_QMARK_,false);
});
var submit_save_BANG_ = (function (){
var p = clojure.string.trim((function (){var or__5162__auto__ = cljs.core.deref(path_input);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());
if(clojure.string.blank_QMARK_(p)){
return null;
} else {
(on_save_as_file.cljs$core$IFn$_invoke$arity$1 ? on_save_as_file.cljs$core$IFn$_invoke$arity$1(p) : on_save_as_file.call(null,p));

return cljs.core.reset_BANG_(saving_QMARK_,false);
}
});
if(((cljs.core.not(cljs.core.deref(saving_QMARK_))) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(last_default),default_save_path)))){
cljs.core.reset_BANG_(last_default,default_save_path);

cljs.core.reset_BANG_(path_input,fallback_path);
} else {
}

return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center gap-1.5 px-2 min-h-[34px] border-b shrink-0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_toolbar))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),(function (){var G__35642 = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-expanded","aria-expanded",-1360942393),cljs.core.boolean$(sidebar_open_QMARK_),new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(cljs.core.truth_(sidebar_open_QMARK_)?"Hide File Explorer":"Show File Explorer"),new cljs.core.Keyword(null,"title","title",636505583),"Toggle File Explorer (Ctrl+B)",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"inline-flex items-center justify-center min-w-6 min-h-6 w-6 h-6 shrink-0 rounded "+"text-xs transition-colors "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" hover:bg-white/10 "+"focus-visible:outline focus-visible:outline-2"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","toggle-sidebar","bb-web-ds-tools.vfs.state/toggle-sidebar",795146500)], null));
})], null);
var G__35642__$1 = (cljs.core.truth_(explorer_id)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35642,new cljs.core.Keyword(null,"aria-controls","aria-controls",-1872379154),explorer_id):G__35642);
if(cljs.core.truth_(toggle_btn_ref)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35642__$1,new cljs.core.Keyword(null,"ref","ref",1289896967),toggle_btn_ref);
} else {
return G__35642__$1;
}
})(),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null),(cljs.core.truth_(sidebar_open_QMARK_)?"\u25E7":"\u2630")], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"role","role",-736691072),"tablist",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Open files",new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-1 min-w-0 items-center overflow-x-auto flex-nowrap gap-0.5 scrollbar-thin",new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),bb_web_ds_tools.components.workspace_shell.handle_tablist_keydown], null),(((!((scratch_label == null))))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"role","role",-736691072),new cljs.core.Keyword(null,"tab-index","tab-index",895755393),new cljs.core.Keyword(null,"ref","ref",1289896967),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"on-click","on-click",1632826543),new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"aria-selected","aria-selected",1855349788)],["tab",((((scratch_active_QMARK_) || (fallback_first_QMARK_)))?(0):(-1)),(function (p1__35634_SHARP_){
return bb_web_ds_tools.components.workspace_shell.scroll_tab_into_view_BANG_(p1__35634_SHARP_,scratch_active_QMARK_);
}),"button",(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","activate-scratch","bb-web-ds-tools.vfs.state/activate-scratch",-1799130596),target_view], null));
}),scratch_label,bb_web_ds_tools.components.workspace_shell.tab_dom_id(target_view,null),(""+"flex items-center gap-1.5 px-2.5 min-h-[28px] text-xs whitespace-nowrap shrink-0 "+"border-b-2 transition-colors "+"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-1px] "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((scratch_active_QMARK_)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)):(""+"border-transparent "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" hover:bg-white/5")))),cljs.core.boolean$(scratch_active_QMARK_)]),scratch_label], null):null),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (idx,p__35643){
var map__35644 = p__35643;
var map__35644__$1 = cljs.core.__destructure_map(map__35644);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35644__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35644__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var format = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35644__$1,new cljs.core.Keyword(null,"format","format",-1306924766));
var entry = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35644__$1,new cljs.core.Keyword(null,"entry","entry",505168823));
var tab_name = (function (){var or__5162__auto__ = name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = bb_web_ds_tools.components.workspace_shell.entry_name(entry);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return bb_web_ds_tools.vfs.core.file_name(path);
}
}
})();
var tab_icon = bb_web_ds_tools.components.workspace_shell.entry_icon((function (){var or__5162__auto__ = entry;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword("file","kind","file/kind",-720413207),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword("file","format","file/format",-1320554930),format,new cljs.core.Keyword("file","path","file/path",-191335748),path], null);
}
})());
var active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(path,active_path);
var tab_idx = ((((active_QMARK_) || (((fallback_first_QMARK_) && ((((scratch_label == null)) && ((idx === (0)))))))))?(0):(-1));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),path,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center shrink-0 border-b-2 transition-colors "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((active_QMARK_)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_accent)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)):(""+"border-transparent "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" hover:bg-white/5"))))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"role","role",-736691072),new cljs.core.Keyword(null,"tab-index","tab-index",895755393),new cljs.core.Keyword(null,"ref","ref",1289896967),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"on-click","on-click",1632826543),new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"aria-selected","aria-selected",1855349788)],["tab",tab_idx,(function (p1__35635_SHARP_){
return bb_web_ds_tools.components.workspace_shell.scroll_tab_into_view_BANG_(p1__35635_SHARP_,active_QMARK_);
}),"button",(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","open-tab","bb-web-ds-tools.vfs.state/open-tab",1402858965),target_view,path], null));
}),path,bb_web_ds_tools.components.workspace_shell.tab_dom_id(target_view,path),(""+"flex items-center gap-1.5 px-2.5 min-h-[28px] text-xs whitespace-nowrap "+"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-1px]"),cljs.core.boolean$(active_QMARK_)]),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null),tab_icon], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),tab_name], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+"Close "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tab_name)),new cljs.core.Keyword(null,"title","title",636505583),(""+"Close "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tab_name)),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"inline-flex items-center justify-center min-w-6 min-h-6 w-6 h-6 "+"text-xs opacity-60 hover:opacity-100 rounded "+"focus-visible:outline focus-visible:outline-2"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","close-tab","bb-web-ds-tools.vfs.state/close-tab",-218864323),target_view,path], null));
})], null),"\u00D7"], null)], null);
}),open_tabs)], null),(cljs.core.truth_((function (){var or__5162__auto__ = (!((runtime_badge == null)));
if(or__5162__auto__){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = on_save_as_file;
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return (!((tab_bar_extra_actions == null)));
}
}
})())?new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1.5 shrink-0"], null),(((!((runtime_badge == null))))?runtime_badge:null),(cljs.core.truth_(on_save_as_file)?(cljs.core.truth_(cljs.core.deref(saving_QMARK_))?new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-1 shrink-0"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"type","type",1174270348),"text",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"New VFS file path",new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"/scripts/untitled.txt",new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-44 sm:w-52 text-xs py-0.5 px-2 min-h-6 font-mono rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_focus)+" focus-visible:outline focus-visible:outline-2"),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(path_input),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__35636_SHARP_){
return cljs.core.reset_BANG_(path_input,p1__35636_SHARP_.target.value);
}),new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),(function (p1__35637_SHARP_){
var G__35645 = p1__35637_SHARP_.key;
switch (G__35645) {
case "Enter":
p1__35637_SHARP_.preventDefault();

return submit_save_BANG_();

break;
case "Escape":
p1__35637_SHARP_.preventDefault();

p1__35637_SHARP_.stopPropagation();

return cancel_save_BANG_();

break;
default:
return null;

}
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"class","class",-2030961996),"min-h-6",new cljs.core.Keyword(null,"on-click","on-click",1632826543),submit_save_BANG_], null),"Save"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),"min-h-6",new cljs.core.Keyword(null,"on-click","on-click",1632826543),cancel_save_BANG_], null),"Cancel"], null)], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"class","class",-2030961996),"min-h-6 whitespace-nowrap",new cljs.core.Keyword(null,"title","title",636505583),"Save current buffer to a VFS file",new cljs.core.Keyword(null,"ref","ref",1289896967),(function (el){
cljs.core.reset_BANG_(save_btn_ref,el);

if(cljs.core.truth_((function (){var and__5160__auto__ = el;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.deref(restore_save_focus_QMARK_);
} else {
return and__5160__auto__;
}
})())){
cljs.core.reset_BANG_(restore_save_focus_QMARK_,false);

if(cljs.core.truth_(el.focus)){
return el.focus();
} else {
return null;
}
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (_){
cljs.core.reset_BANG_(path_input,fallback_path);

cljs.core.reset_BANG_(last_default,default_save_path);

return cljs.core.reset_BANG_(saving_QMARK_,true);
})], null),"+ Save File"], null)):null),(((!((tab_bar_extra_actions == null))))?tab_bar_extra_actions:null)], null):null)], null);
})();
return res35640;
});
/**
 * Wraps a tool workspace in a collapsible file explorer sidebar, single-row
 * open-files tab bar, and global Ctrl/Cmd+B sidebar toggle shortcut.
 * 
 *   Args:
 *  opts (map): Configuration options:
 *    - :view-key (keyword): View identifier for per-view active tab tracking.
 *    - :scratch-label (string, optional): Label for leading scratch tab.
 *    - :active-path-override (string/nil, optional): Explicit active path override.
 *    - :runtime-badge (hiccup, optional): Right-side badge slot in the tab bar.
 *    - :tab-bar-extra-actions (hiccup, optional): Extra actions slot in the tab bar.
 *    - :on-select-file (fn, optional): Callback invoked on file selection in explorer.
 *    - :on-new-file (fn, optional): Callback invoked when creating a new file in explorer.
 *    - :on-save-as-file (fn, optional): Enables '+ Save File' inline bar in tab bar.
 *    - :default-save-path (string, optional): Default path for '+ Save File' bar.
 *    - :explorer-extra-sections (hiccup/seq, optional): Extra sections in sidebar.
 *    - :show-workspace-switcher? (boolean, default true): Show workspace switcher.
 *  children (rest): Main body content rendered beneath the tab bar.
 * 
 *   Returns:
 *  React component.
 */
bb_web_ds_tools.components.workspace_shell.workspace_shell = (function bb_web_ds_tools$components$workspace_shell$workspace_shell(var_args){
var args__5903__auto__ = [];
var len__5897__auto___35674 = arguments.length;
var i__5898__auto___35675 = (0);
while(true){
if((i__5898__auto___35675 < len__5897__auto___35674)){
args__5903__auto__.push((arguments[i__5898__auto___35675]));

var G__35676 = (i__5898__auto___35675 + (1));
i__5898__auto___35675 = G__35676;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return bb_web_ds_tools.components.workspace_shell.workspace_shell.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(bb_web_ds_tools.components.workspace_shell.workspace_shell.cljs$core$IFn$_invoke$arity$variadic = (function (_opts,_children){
var explorer_id = (""+"ws-explorer-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid()));
var toggle_btn_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var close_drawer_BANG_ = (function (){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","toggle-sidebar","bb-web-ds-tools.vfs.state/toggle-sidebar",795146500)], null));

var temp__5825__auto__ = cljs.core.deref(toggle_btn_ref);
if(cljs.core.truth_(temp__5825__auto__)){
var btn = temp__5825__auto__;
if(cljs.core.truth_(btn.focus)){
return btn.focus();
} else {
return null;
}
} else {
return null;
}
});
var keydown_handler = (function (e){
var ui = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(re_frame.db.app_db),bb_web_ds_tools.vfs.state.ui_db_key);
var sidebar_open_QMARK_ = ((cljs.core.contains_QMARK_((function (){var or__5162__auto__ = ui;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})(),new cljs.core.Keyword(null,"sidebar-open?","sidebar-open?",-1099774467)))?cljs.core.boolean$(new cljs.core.Keyword(null,"sidebar-open?","sidebar-open?",-1099774467).cljs$core$IFn$_invoke$arity$1(ui)):true);
if(cljs.core.truth_((function (){var and__5160__auto__ = (function (){var or__5162__auto__ = e.ctrlKey;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return e.metaKey;
}
})();
if(cljs.core.truth_(and__5160__auto__)){
return ((cljs.core.not(e.altKey)) && (((cljs.core.not(e.shiftKey)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("b",(function (){var G__35650 = e.key;
if((G__35650 == null)){
return null;
} else {
return clojure.string.lower_case(G__35650);
}
})())))));
} else {
return and__5160__auto__;
}
})())){
e.preventDefault();

return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","toggle-sidebar","bb-web-ds-tools.vfs.state/toggle-sidebar",795146500)], null));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("Escape",e.key)) && (((sidebar_open_QMARK_) && ((((typeof window !== 'undefined')) && ((window.innerWidth < (1024))))))))){
e.preventDefault();

return close_drawer_BANG_();
} else {
return null;
}
}
});
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"workspace-shell",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (_){
if((typeof window !== 'undefined')){
return window.addEventListener("keydown",keydown_handler);
} else {
return null;
}
}),new cljs.core.Keyword(null,"component-will-unmount","component-will-unmount",-2058314698),(function (_){
if((typeof window !== 'undefined')){
return window.removeEventListener("keydown",keydown_handler);
} else {
return null;
}
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function() { 
var G__35685__delegate = function (opts,children){
var map__35651 = (function (){var or__5162__auto__ = opts;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})();
var map__35651__$1 = cljs.core.__destructure_map(map__35651);
var clean_opts = map__35651__$1;
var explorer_extra_sections = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35651__$1,new cljs.core.Keyword(null,"explorer-extra-sections","explorer-extra-sections",802370178));
var scratch_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35651__$1,new cljs.core.Keyword(null,"scratch-label","scratch-label",-1440786141));
var on_save_as_file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35651__$1,new cljs.core.Keyword(null,"on-save-as-file","on-save-as-file",-986079829));
var runtime_badge = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35651__$1,new cljs.core.Keyword(null,"runtime-badge","runtime-badge",1735257900));
var show_workspace_switcher_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__35651__$1,new cljs.core.Keyword(null,"show-workspace-switcher?","show-workspace-switcher?",266373292),true);
var default_save_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35651__$1,new cljs.core.Keyword(null,"default-save-path","default-save-path",1065152302));
var on_new_file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35651__$1,new cljs.core.Keyword(null,"on-new-file","on-new-file",-1926667346));
var tab_bar_extra_actions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35651__$1,new cljs.core.Keyword(null,"tab-bar-extra-actions","tab-bar-extra-actions",143647952));
var on_select_file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35651__$1,new cljs.core.Keyword(null,"on-select-file","on-select-file",-1862682351));
var active_path_override = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35651__$1,new cljs.core.Keyword(null,"active-path-override","active-path-override",-1136444845));
var view_key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35651__$1,new cljs.core.Keyword(null,"view-key","view-key",1465449844));
var target_view = (function (){var or__5162__auto__ = view_key;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"workspaces","workspaces",168825563);
}
})();
var sidebar_open_QMARK_ = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","sidebar-open?","bb-web-ds-tools.vfs.state/sidebar-open?",-1220010156)], null)));
var open_tabs = (function (){var or__5162__auto__ = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","open-tabs","bb-web-ds-tools.vfs.state/open-tabs",-2031633208)], null)));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})();
var sub_tab_path = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-tab-path","bb-web-ds-tools.vfs.state/active-tab-path",999099528),target_view], null)));
var active_path = ((cljs.core.contains_QMARK_(clean_opts,new cljs.core.Keyword(null,"active-path-override","active-path-override",-1136444845)))?((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(active_path_override,new cljs.core.Keyword("bb-web-ds-tools.components.workspace-shell","none","bb-web-ds-tools.components.workspace-shell/none",-561240521)))?active_path_override:null):sub_tab_path);
var active_tab_id = (cljs.core.truth_((function (){var and__5160__auto__ = (!((active_path == null)));
if(and__5160__auto__){
return cljs.core.some((function (p1__35646_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(p1__35646_SHARP_),active_path);
}),open_tabs);
} else {
return and__5160__auto__;
}
})())?bb_web_ds_tools.components.workspace_shell.tab_dom_id(target_view,active_path):(((!((scratch_label == null))))?bb_web_ds_tools.components.workspace_shell.tab_dom_id(target_view,null):null
));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-1 min-h-0 h-full w-full overflow-hidden relative"], null),(cljs.core.truth_(sidebar_open_QMARK_)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.workspace_shell.workspace_explorer,new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"view-key","view-key",1465449844),target_view,new cljs.core.Keyword(null,"on-select-file","on-select-file",-1862682351),on_select_file,new cljs.core.Keyword(null,"on-new-file","on-new-file",-1926667346),on_new_file,new cljs.core.Keyword(null,"explorer-extra-sections","explorer-extra-sections",802370178),explorer_extra_sections,new cljs.core.Keyword(null,"show-workspace-switcher?","show-workspace-switcher?",266373292),show_workspace_switcher_QMARK_,new cljs.core.Keyword(null,"explorer-id","explorer-id",1913430541),explorer_id,new cljs.core.Keyword(null,"on-close-drawer","on-close-drawer",-1228487087),close_drawer_BANG_], null)], null):null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-w-0 flex flex-col overflow-hidden"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.workspace_shell.file_tab_bar,cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"scratch-label","scratch-label",-1440786141),new cljs.core.Keyword(null,"on-save-as-file","on-save-as-file",-986079829),new cljs.core.Keyword(null,"runtime-badge","runtime-badge",1735257900),new cljs.core.Keyword(null,"explorer-id","explorer-id",1913430541),new cljs.core.Keyword(null,"default-save-path","default-save-path",1065152302),new cljs.core.Keyword(null,"active-path","active-path",-899675889),new cljs.core.Keyword(null,"tab-bar-extra-actions","tab-bar-extra-actions",143647952),new cljs.core.Keyword(null,"view-key","view-key",1465449844),new cljs.core.Keyword(null,"toggle-btn-ref","toggle-btn-ref",1828005148)],[scratch_label,on_save_as_file,runtime_badge,explorer_id,default_save_path,active_path,tab_bar_extra_actions,target_view,(function (p1__35647_SHARP_){
return cljs.core.reset_BANG_(toggle_btn_ref,p1__35647_SHARP_);
})])], null),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),(function (){var G__35652 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-h-0 flex flex-col overflow-hidden",new cljs.core.Keyword(null,"role","role",-736691072),"tabpanel"], null);
if(cljs.core.truth_(active_tab_id)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__35652,new cljs.core.Keyword(null,"aria-labelledby","aria-labelledby",1817118667),active_tab_id);
} else {
return G__35652;
}
})()], null),children)], null)], null);
};
var G__35685 = function (opts,var_args){
var children = null;
if (arguments.length > 1) {
var G__35687__i = 0, G__35687__a = new Array(arguments.length -  1);
while (G__35687__i < G__35687__a.length) {G__35687__a[G__35687__i] = arguments[G__35687__i + 1]; ++G__35687__i;}
  children = new cljs.core.IndexedSeq(G__35687__a,0,null);
} 
return G__35685__delegate.call(this,opts,children);};
G__35685.cljs$lang$maxFixedArity = 1;
G__35685.cljs$lang$applyTo = (function (arglist__35688){
var opts = cljs.core.first(arglist__35688);
var children = cljs.core.rest(arglist__35688);
return G__35685__delegate(opts,children);
});
G__35685.cljs$core$IFn$_invoke$arity$variadic = G__35685__delegate;
return G__35685;
})()
], null));
}));

(bb_web_ds_tools.components.workspace_shell.workspace_shell.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(bb_web_ds_tools.components.workspace_shell.workspace_shell.cljs$lang$applyTo = (function (seq35648){
var G__35649 = cljs.core.first(seq35648);
var seq35648__$1 = cljs.core.next(seq35648);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__35649,seq35648__$1);
}));


//# sourceMappingURL=bb_web_ds_tools.components.workspace_shell.js.map
