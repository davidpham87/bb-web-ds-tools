import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.domain.formats.js";
import "./bb_web_ds_tools.utils.dataset_processing.js";
import "./bb_web_ds_tools.utils.io.js";
import "./bb_web_ds_tools.vfs.core.js";
import "./bb_web_ds_tools.vfs.persistence.js";
import "./cljs.pprint.js";
import "./clojure.edn.js";
import "./clojure.string.js";
import "./re_frame.core.js";
goog.provide('bb_web_ds_tools.vfs.state');
bb_web_ds_tools.vfs.state.vfs_db_key = new cljs.core.Keyword("bb-web-ds-tools.vfs.state","vfs","bb-web-ds-tools.vfs.state/vfs",-1766568633);
bb_web_ds_tools.vfs.state.ui_db_key = new cljs.core.Keyword("bb-web-ds-tools.vfs.state","ui","bb-web-ds-tools.vfs.state/ui",-53783558);
re_frame.core.reg_cofx(new cljs.core.Keyword("vfs","now","vfs/now",-1650732316),(function (cofx,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cofx,new cljs.core.Keyword("vfs","now","vfs/now",-1650732316),Date.now());
}));
bb_web_ds_tools.vfs.state.save_timer = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
bb_web_ds_tools.vfs.state.save_debounce_ms = (300);
bb_web_ds_tools.vfs.state.perform_save_BANG_ = (function bb_web_ds_tools$vfs$state$perform_save_BANG_(vfs_val){
var res = bb_web_ds_tools.vfs.persistence.save_vfs_BANG_(vfs_val);
var temp__5825__auto__ = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(temp__5825__auto__)){
var err = temp__5825__auto__;
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","save-failed","bb-web-ds-tools.vfs.state/save-failed",739651077),err], null));
} else {
return null;
}
});
re_frame.core.reg_fx(new cljs.core.Keyword("vfs","save","vfs/save",1849699810),(function (vfs_val){
if(cljs.core.truth_(vfs_val)){
var temp__5825__auto___35787 = cljs.core.deref(bb_web_ds_tools.vfs.state.save_timer);
if(cljs.core.truth_(temp__5825__auto___35787)){
var t_35788 = temp__5825__auto___35787;
if((typeof clearTimeout !== 'undefined')){
clearTimeout(t_35788);
} else {
}
} else {
}

if((typeof setTimeout !== 'undefined')){
return cljs.core.reset_BANG_(bb_web_ds_tools.vfs.state.save_timer,setTimeout((function (){
cljs.core.reset_BANG_(bb_web_ds_tools.vfs.state.save_timer,null);

return bb_web_ds_tools.vfs.state.perform_save_BANG_(vfs_val);
}),bb_web_ds_tools.vfs.state.save_debounce_ms));
} else {
return bb_web_ds_tools.vfs.state.perform_save_BANG_(vfs_val);
}
} else {
return null;
}
}));
re_frame.core.reg_fx(new cljs.core.Keyword("vfs","load","vfs/load",-1319046759),(function (on_loaded_event){
var res = bb_web_ds_tools.vfs.persistence.load_vfs_BANG_();
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [on_loaded_event,res], null));
}));
re_frame.core.reg_fx(new cljs.core.Keyword("vfs","download-snapshot","vfs/download-snapshot",-1938823051),(function (p__35477){
var map__35478 = p__35477;
var map__35478__$1 = cljs.core.__destructure_map(map__35478);
var filename = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35478__$1,new cljs.core.Keyword(null,"filename","filename",-1428840783));
var content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35478__$1,new cljs.core.Keyword(null,"content","content",15833224));
return bb_web_ds_tools.utils.io.download_file(content,filename,"application/edn");
}));
bb_web_ds_tools.vfs.state.current_vfs = (function bb_web_ds_tools$vfs$state$current_vfs(db){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.vfs.state.vfs_db_key);
});
/**
 * Applies a `vfs.core` `{:ok ...}` / `{:error ...}` result to `db` and queues persistence.
 */
bb_web_ds_tools.vfs.state.apply_vfs_result = (function bb_web_ds_tools$vfs$state$apply_vfs_result(var_args){
var G__35489 = arguments.length;
switch (G__35489) {
case 2:
return bb_web_ds_tools.vfs.state.apply_vfs_result.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return bb_web_ds_tools.vfs.state.apply_vfs_result.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.state.apply_vfs_result.cljs$core$IFn$_invoke$arity$2 = (function (db,res){
return bb_web_ds_tools.vfs.state.apply_vfs_result.cljs$core$IFn$_invoke$arity$3(db,res,null);
}));

(bb_web_ds_tools.vfs.state.apply_vfs_result.cljs$core$IFn$_invoke$arity$3 = (function (db,res,on_ok_db_fn){
if(bb_web_ds_tools.vfs.core.ok_QMARK_(res)){
var vfs_SINGLEQUOTE_ = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res);
var db_SINGLEQUOTE_ = cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,bb_web_ds_tools.vfs.state.vfs_db_key,vfs_SINGLEQUOTE_),bb_web_ds_tools.vfs.state.ui_db_key,cljs.core.dissoc,new cljs.core.Keyword(null,"error","error",-978969032));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),(cljs.core.truth_(on_ok_db_fn)?(function (){var G__35517 = db_SINGLEQUOTE_;
var G__35518 = new cljs.core.Keyword(null,"result","result",1415092211).cljs$core$IFn$_invoke$arity$1(res);
return (on_ok_db_fn.cljs$core$IFn$_invoke$arity$2 ? on_ok_db_fn.cljs$core$IFn$_invoke$arity$2(G__35517,G__35518) : on_ok_db_fn.call(null,G__35517,G__35518));
})():db_SINGLEQUOTE_),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","save","vfs/save",1849699810),vfs_SINGLEQUOTE_], null)], null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"error","error",-978969032)], null),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(res,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword("error","message","error/message",-502809098)], null)))], null);
}
}));

(bb_web_ds_tools.vfs.state.apply_vfs_result.cljs$lang$maxFixedArity = 3);

bb_web_ds_tools.vfs.state.first_file_path = (function bb_web_ds_tools$vfs$state$first_file_path(vfs_val){
return new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(cljs.core.first(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("file","path","file/path",-191335748),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__35519_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(p1__35519_SHARP_));
}),cljs.core.vals(bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$1(vfs_val))))));
});
bb_web_ds_tools.vfs.state.default_expanded_dirs = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 7, ["/schemas",null,"/experiments",null,"/",null,"/scripts",null,"/charts",null,"/data",null,"/queries",null], null), null);
bb_web_ds_tools.vfs.state.default_ui = (function bb_web_ds_tools$vfs$state$default_ui(var_args){
var G__35523 = arguments.length;
switch (G__35523) {
case 0:
return bb_web_ds_tools.vfs.state.default_ui.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return bb_web_ds_tools.vfs.state.default_ui.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.state.default_ui.cljs$core$IFn$_invoke$arity$0 = (function (){
return bb_web_ds_tools.vfs.state.default_ui.cljs$core$IFn$_invoke$arity$1(null);
}));

(bb_web_ds_tools.vfs.state.default_ui.cljs$core$IFn$_invoke$arity$1 = (function (selected_path){
return new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"selected-path","selected-path",-759818842),selected_path,new cljs.core.Keyword(null,"expanded-dirs","expanded-dirs",-450922980),bb_web_ds_tools.vfs.state.default_expanded_dirs,new cljs.core.Keyword(null,"search-query","search-query",-1077556709),"",new cljs.core.Keyword(null,"search-content?","search-content?",-1836293858),false,new cljs.core.Keyword(null,"sidebar-open?","sidebar-open?",-1099774467),true,new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"runtime-overrides","runtime-overrides",1754606699),cljs.core.PersistentArrayMap.EMPTY], null);
}));

(bb_web_ds_tools.vfs.state.default_ui.cljs$lang$maxFixedArity = 1);

bb_web_ds_tools.vfs.state.ui_sidebar_open_QMARK_ = (function bb_web_ds_tools$vfs$state$ui_sidebar_open_QMARK_(ui){
if(cljs.core.contains_QMARK_((function (){var or__5162__auto__ = ui;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})(),new cljs.core.Keyword(null,"sidebar-open?","sidebar-open?",-1099774467))){
return cljs.core.boolean$(new cljs.core.Keyword(null,"sidebar-open?","sidebar-open?",-1099774467).cljs$core$IFn$_invoke$arity$1(ui));
} else {
return true;
}
});
bb_web_ds_tools.vfs.state.norm_path_or_nil = (function bb_web_ds_tools$vfs$state$norm_path_or_nil(raw_path){
var res = bb_web_ds_tools.vfs.core.normalize_path(raw_path);
if(bb_web_ds_tools.vfs.core.ok_QMARK_(res)){
return new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res);
} else {
return null;
}
});
bb_web_ds_tools.vfs.state.file_entry_in_ws = (function bb_web_ds_tools$vfs$state$file_entry_in_ws(vfs_val,ws_id,path){
if(cljs.core.truth_((function (){var and__5160__auto__ = vfs_val;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = ws_id;
if(cljs.core.truth_(and__5160__auto____$1)){
return path;
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())){
var entry = cljs.core.get.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$2(vfs_val,ws_id),path);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(entry))){
return entry;
} else {
return null;
}
} else {
return null;
}
});
bb_web_ds_tools.vfs.state.append_tab_unique = (function bb_web_ds_tools$vfs$state$append_tab_unique(tabs,path){
var tabs__$1 = cljs.core.vec((function (){var or__5162__auto__ = tabs;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})());
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([path]),tabs__$1))){
return tabs__$1;
} else {
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(tabs__$1,path);
}
});
bb_web_ds_tools.vfs.state.index_of = (function bb_web_ds_tools$vfs$state$index_of(coll,target){
return cljs.core.first(cljs.core.keep_indexed.cljs$core$IFn$_invoke$arity$2((function (idx,x){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(x,target)){
return idx;
} else {
return null;
}
}),coll));
});
bb_web_ds_tools.vfs.state.next_active_after_removal = (function bb_web_ds_tools$vfs$state$next_active_after_removal(old_tabs,remaining_tabs,removed_set,cur_active){
if(cljs.core.truth_((function (){var and__5160__auto__ = cur_active;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.contains_QMARK_(removed_set,cur_active);
} else {
return and__5160__auto__;
}
})())){
if(cljs.core.seq(remaining_tabs)){
var old_idx = (function (){var or__5162__auto__ = bb_web_ds_tools.vfs.state.index_of(old_tabs,cur_active);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})();
var idx = cljs.core.min.cljs$core$IFn$_invoke$arity$2(old_idx,(cljs.core.count(remaining_tabs) - (1)));
return cljs.core.nth.cljs$core$IFn$_invoke$arity$3(remaining_tabs,idx,null);
} else {
return null;
}
} else {
return cur_active;
}
});
bb_web_ds_tools.vfs.state.open_tab_in_db = (function bb_web_ds_tools$vfs$state$open_tab_in_db(db,view_key,raw_path){
var vfs_val = bb_web_ds_tools.vfs.state.current_vfs(db);
var ws_id = (cljs.core.truth_(vfs_val)?bb_web_ds_tools.vfs.core.active_workspace_id(vfs_val):null);
var norm_path = bb_web_ds_tools.vfs.state.norm_path_or_nil(raw_path);
var entry = bb_web_ds_tools.vfs.state.file_entry_in_ws(vfs_val,ws_id,norm_path);
if(cljs.core.truth_(entry)){
var ancs = bb_web_ds_tools.vfs.core.ancestor_paths(norm_path);
var vk = (function (){var or__5162__auto__ = view_key;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"workspaces","workspaces",168825563);
}
})();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"open-tabs","open-tabs",-1348278997)], null),bb_web_ds_tools.vfs.state.append_tab_unique,norm_path),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"view-active","view-active",-244514017),vk], null),norm_path),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"view-active-seq","view-active-seq",524705210),vk], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.inc,(0))),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842)], null),norm_path),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"expanded-dirs","expanded-dirs",-450922980)], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.into,new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["/",null], null), null)),ancs);
} else {
return db;
}
});
bb_web_ds_tools.vfs.state.remove_paths_from_tabs_and_overrides = (function bb_web_ds_tools$vfs$state$remove_paths_from_tabs_and_overrides(db,ws_id,removed_pred,known_removed){
var ws_tabs = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id], null));
var old_tabs = cljs.core.vec(cljs.core.get.cljs$core$IFn$_invoke$arity$3(ws_tabs,new cljs.core.Keyword(null,"open-tabs","open-tabs",-1348278997),cljs.core.PersistentVector.EMPTY));
var new_tabs = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$1(removed_pred),old_tabs);
var view_active = cljs.core.get.cljs$core$IFn$_invoke$arity$3(ws_tabs,new cljs.core.Keyword(null,"view-active","view-active",-244514017),cljs.core.PersistentArrayMap.EMPTY);
var removed_set = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.set((function (){var or__5162__auto__ = known_removed;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentHashSet.EMPTY;
}
})()),cljs.core.filter.cljs$core$IFn$_invoke$arity$1(removed_pred),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(old_tabs,cljs.core.vals(view_active)));
var view_active_SINGLEQUOTE_ = cljs.core.reduce_kv((function (acc,vk,active_p){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,vk,bb_web_ds_tools.vfs.state.next_active_after_removal(old_tabs,new_tabs,removed_set,active_p));
}),cljs.core.PersistentArrayMap.EMPTY,view_active);
var G__35532 = (function (){var G__35533 = db;
if(cljs.core.truth_(ws_tabs)){
return cljs.core.assoc_in(cljs.core.assoc_in(G__35533,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"open-tabs","open-tabs",-1348278997)], null),new_tabs),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"view-active","view-active",-244514017)], null),view_active_SINGLEQUOTE_);
} else {
return G__35533;
}
})();
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"runtime-overrides","runtime-overrides",1754606699)], null)))){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(G__35532,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"runtime-overrides","runtime-overrides",1754606699)], null),(function (overrides){
return cljs.core.reduce_kv((function (acc,k,v){
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.vector_QMARK_(k);
if(and__5160__auto__){
var and__5160__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ws_id,cljs.core.first(k));
if(and__5160__auto____$1){
var G__35535 = cljs.core.second(k);
return (removed_pred.cljs$core$IFn$_invoke$arity$1 ? removed_pred.cljs$core$IFn$_invoke$arity$1(G__35535) : removed_pred.call(null,G__35535));
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())){
return acc;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,k,v);
}
}),cljs.core.PersistentArrayMap.EMPTY,overrides);
}));
} else {
return G__35532;
}
});
bb_web_ds_tools.vfs.state.remap_moved_path = (function bb_web_ds_tools$vfs$state$remap_moved_path(norm_from,norm_to,p){
if((!(typeof p === 'string'))){
return p;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(p,norm_from)){
return norm_to;
} else {
if(clojure.string.starts_with_QMARK_(p,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(norm_from)+"/"))){
var suffix = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(p,cljs.core.count(norm_from));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("/",norm_to)){
return suffix;
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(norm_to)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(suffix));
}
} else {
return p;

}
}
}
});
bb_web_ds_tools.vfs.state.remap_tabs_and_overrides = (function bb_web_ds_tools$vfs$state$remap_tabs_and_overrides(db,ws_id,norm_from,norm_to){
var ws_tabs = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id], null));
var G__35540 = (function (){var G__35541 = db;
if(cljs.core.truth_(ws_tabs)){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(G__35541,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"open-tabs","open-tabs",-1348278997)], null),(function (tabs){
return cljs.core.vec(cljs.core.distinct.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__35539_SHARP_){
return bb_web_ds_tools.vfs.state.remap_moved_path(norm_from,norm_to,p1__35539_SHARP_);
}),(function (){var or__5162__auto__ = tabs;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})())));
})),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"view-active","view-active",-244514017)], null),(function (va){
return cljs.core.reduce_kv((function (acc,vk,active_p){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,vk,(cljs.core.truth_(active_p)?bb_web_ds_tools.vfs.state.remap_moved_path(norm_from,norm_to,active_p):null));
}),cljs.core.PersistentArrayMap.EMPTY,(function (){var or__5162__auto__ = va;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})());
}));
} else {
return G__35541;
}
})();
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"runtime-overrides","runtime-overrides",1754606699)], null)))){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(G__35540,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"runtime-overrides","runtime-overrides",1754606699)], null),(function (overrides){
return cljs.core.reduce_kv((function (acc,k,v){
if(((cljs.core.vector_QMARK_(k)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ws_id,cljs.core.first(k))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ws_id,bb_web_ds_tools.vfs.state.remap_moved_path(norm_from,norm_to,cljs.core.second(k))], null),v);
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,k,v);
}
}),cljs.core.PersistentArrayMap.EMPTY,overrides);
}));
} else {
return G__35540;
}
});
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","save-failed","bb-web-ds-tools.vfs.state/save-failed",739651077),(function (db,p__35543){
var vec__35544 = p__35543;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35544,(0),null);
var err = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35544,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"error","error",-978969032)], null),(function (){var or__5162__auto__ = new cljs.core.Keyword("error","message","error/message",-502809098).cljs$core$IFn$_invoke$arity$1(err);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "Failed to persist VFS.";
}
})());
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","initialize","bb-web-ds-tools.vfs.state/initialize",1578236958),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [re_frame.core.inject_cofx.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("vfs","now","vfs/now",-1650732316))], null),(function (p__35547,_){
var map__35548 = p__35547;
var map__35548__$1 = cljs.core.__destructure_map(map__35548);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35548__$1,new cljs.core.Keyword(null,"db","db",993250759));
var now = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35548__$1,new cljs.core.Keyword("vfs","now","vfs/now",-1650732316));
if(cljs.core.truth_(bb_web_ds_tools.vfs.state.current_vfs(db))){
return cljs.core.PersistentArrayMap.EMPTY;
} else {
var starter = bb_web_ds_tools.vfs.core.create_starter_vfs.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"now","now",-1650525531),now], null));
var sel = bb_web_ds_tools.vfs.state.first_file_path(starter);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,bb_web_ds_tools.vfs.state.vfs_db_key,starter),bb_web_ds_tools.vfs.state.ui_db_key,bb_web_ds_tools.vfs.state.default_ui.cljs$core$IFn$_invoke$arity$1(sel)),new cljs.core.Keyword("vfs","hydration-status","vfs/hydration-status",448308984),new cljs.core.Keyword(null,"hydrating","hydrating",-859122608)),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","load","vfs/load",-1319046759),new cljs.core.Keyword("bb-web-ds-tools.vfs.state","hydrated","bb-web-ds-tools.vfs.state/hydrated",-756778042)], null)], null)], null);
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","hydrated","bb-web-ds-tools.vfs.state/hydrated",-756778042),(function (db,p__35549){
var vec__35550 = p__35549;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35550,(0),null);
var res = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35550,(1),null);
if(bb_web_ds_tools.vfs.core.ok_QMARK_(res)){
var loaded = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res);
var sel = bb_web_ds_tools.vfs.state.first_file_path(loaded);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,bb_web_ds_tools.vfs.state.vfs_db_key,loaded),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842)], null),sel),new cljs.core.Keyword("vfs","hydration-status","vfs/hydration-status",448308984),new cljs.core.Keyword(null,"ready","ready",1086465795));
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("vfs","hydration-status","vfs/hydration-status",448308984),new cljs.core.Keyword(null,"ready","ready",1086465795));
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","reset-starter","bb-web-ds-tools.vfs.state/reset-starter",-1756773510),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [re_frame.core.inject_cofx.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("vfs","now","vfs/now",-1650732316))], null),(function (p__35554,_){
var map__35555 = p__35554;
var map__35555__$1 = cljs.core.__destructure_map(map__35555);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35555__$1,new cljs.core.Keyword(null,"db","db",993250759));
var now = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35555__$1,new cljs.core.Keyword("vfs","now","vfs/now",-1650732316));
var starter = bb_web_ds_tools.vfs.core.create_starter_vfs.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"now","now",-1650525531),now], null));
var sel = bb_web_ds_tools.vfs.state.first_file_path(starter);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,bb_web_ds_tools.vfs.state.vfs_db_key,starter),new cljs.core.Keyword("vfs","hydration-status","vfs/hydration-status",448308984),new cljs.core.Keyword(null,"ready","ready",1086465795)),bb_web_ds_tools.vfs.state.ui_db_key,(function (p1__35553_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.vfs.state.default_ui.cljs$core$IFn$_invoke$arity$1(sel),p1__35553_SHARP_], 0)),new cljs.core.Keyword(null,"selected-path","selected-path",-759818842),sel,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"runtime-overrides","runtime-overrides",1754606699),cljs.core.PersistentArrayMap.EMPTY], 0)),new cljs.core.Keyword(null,"error","error",-978969032));
})),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","save","vfs/save",1849699810),starter], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","create-workspace","bb-web-ds-tools.vfs.state/create-workspace",1098497627),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [re_frame.core.inject_cofx.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("vfs","now","vfs/now",-1650732316))], null),(function (p__35556,p__35557){
var map__35558 = p__35556;
var map__35558__$1 = cljs.core.__destructure_map(map__35558);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35558__$1,new cljs.core.Keyword(null,"db","db",993250759));
var now = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35558__$1,new cljs.core.Keyword("vfs","now","vfs/now",-1650732316));
var vec__35559 = p__35557;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35559,(0),null);
var ws_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35559,(1),null);
var description = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35559,(2),null);
var res = bb_web_ds_tools.vfs.core.create_workspace.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.vfs.state.current_vfs(db),ws_name,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"description","description",-1428560544),description,new cljs.core.Keyword(null,"now","now",-1650525531),now], null));
return bb_web_ds_tools.vfs.state.apply_vfs_result.cljs$core$IFn$_invoke$arity$3(db,res,(function (db_SINGLEQUOTE_,___$1){
return cljs.core.assoc_in(db_SINGLEQUOTE_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842)], null),null);
}));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","switch-workspace","bb-web-ds-tools.vfs.state/switch-workspace",247421195),(function (p__35562,p__35563){
var map__35564 = p__35562;
var map__35564__$1 = cljs.core.__destructure_map(map__35564);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35564__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35565 = p__35563;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35565,(0),null);
var ws_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35565,(1),null);
var res = bb_web_ds_tools.vfs.core.switch_workspace(bb_web_ds_tools.vfs.state.current_vfs(db),ws_id);
return bb_web_ds_tools.vfs.state.apply_vfs_result.cljs$core$IFn$_invoke$arity$3(db,res,(function (db_SINGLEQUOTE_,___$1){
var sel = bb_web_ds_tools.vfs.state.first_file_path(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res));
return cljs.core.assoc_in(cljs.core.assoc_in(db_SINGLEQUOTE_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842)], null),sel),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"search-query","search-query",-1077556709)], null),"");
}));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","rename-workspace","bb-web-ds-tools.vfs.state/rename-workspace",-1759653328),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [re_frame.core.inject_cofx.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("vfs","now","vfs/now",-1650732316))], null),(function (p__35568,p__35569){
var map__35570 = p__35568;
var map__35570__$1 = cljs.core.__destructure_map(map__35570);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35570__$1,new cljs.core.Keyword(null,"db","db",993250759));
var now = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35570__$1,new cljs.core.Keyword("vfs","now","vfs/now",-1650732316));
var vec__35571 = p__35569;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35571,(0),null);
var ws_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35571,(1),null);
var new_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35571,(2),null);
return bb_web_ds_tools.vfs.state.apply_vfs_result.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.vfs.core.rename_workspace.cljs$core$IFn$_invoke$arity$4(bb_web_ds_tools.vfs.state.current_vfs(db),ws_id,new_name,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"now","now",-1650525531),now], null)));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","delete-workspace","bb-web-ds-tools.vfs.state/delete-workspace",2120687114),(function (p__35574,p__35575){
var map__35576 = p__35574;
var map__35576__$1 = cljs.core.__destructure_map(map__35576);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35576__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35577 = p__35575;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35577,(0),null);
var ws_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35577,(1),null);
var res = bb_web_ds_tools.vfs.core.delete_workspace(bb_web_ds_tools.vfs.state.current_vfs(db),ws_id);
return bb_web_ds_tools.vfs.state.apply_vfs_result.cljs$core$IFn$_invoke$arity$3(db,res,(function (db_SINGLEQUOTE_,___$1){
var G__35580 = cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc_in(db_SINGLEQUOTE_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842)], null),bb_web_ds_tools.vfs.state.first_file_path(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res))),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572)], null),cljs.core.dissoc,ws_id);
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db_SINGLEQUOTE_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"runtime-overrides","runtime-overrides",1754606699)], null)))){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(G__35580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"runtime-overrides","runtime-overrides",1754606699)], null),(function (overrides){
return cljs.core.reduce_kv((function (acc,k,v){
if(((cljs.core.vector_QMARK_(k)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ws_id,cljs.core.first(k))))){
return acc;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,k,v);
}
}),cljs.core.PersistentArrayMap.EMPTY,overrides);
}));
} else {
return G__35580;
}
}));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","write-file","bb-web-ds-tools.vfs.state/write-file",78632367),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [re_frame.core.inject_cofx.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("vfs","now","vfs/now",-1650732316))], null),(function (p__35581,p__35582){
var map__35583 = p__35581;
var map__35583__$1 = cljs.core.__destructure_map(map__35583);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35583__$1,new cljs.core.Keyword(null,"db","db",993250759));
var now = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35583__$1,new cljs.core.Keyword("vfs","now","vfs/now",-1650732316));
var vec__35584 = p__35582;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35584,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35584,(1),null);
var content = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35584,(2),null);
var opts = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35584,(3),null);
var res = bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$4(bb_web_ds_tools.vfs.state.current_vfs(db),path,(function (){var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(opts,new cljs.core.Keyword(null,"now","now",-1650525531),now));
return bb_web_ds_tools.vfs.state.apply_vfs_result.cljs$core$IFn$_invoke$arity$3(db,res,(function (db_SINGLEQUOTE_,entry){
var ancs = bb_web_ds_tools.vfs.core.ancestor_paths(new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry));
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc_in(db_SINGLEQUOTE_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842)], null),new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"expanded-dirs","expanded-dirs",-450922980)], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.into,cljs.core.PersistentHashSet.EMPTY),ancs);
}));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","mkdir","bb-web-ds-tools.vfs.state/mkdir",-1197377957),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [re_frame.core.inject_cofx.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("vfs","now","vfs/now",-1650732316))], null),(function (p__35587,p__35588){
var map__35589 = p__35587;
var map__35589__$1 = cljs.core.__destructure_map(map__35589);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35589__$1,new cljs.core.Keyword(null,"db","db",993250759));
var now = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35589__$1,new cljs.core.Keyword("vfs","now","vfs/now",-1650732316));
var vec__35590 = p__35588;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35590,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35590,(1),null);
var res = bb_web_ds_tools.vfs.core.mkdir.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.vfs.state.current_vfs(db),path,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"now","now",-1650525531),now], null));
return bb_web_ds_tools.vfs.state.apply_vfs_result.cljs$core$IFn$_invoke$arity$3(db,res,(function (db_SINGLEQUOTE_,entry){
var ancs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.vfs.core.ancestor_paths(new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry)),new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry));
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db_SINGLEQUOTE_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"expanded-dirs","expanded-dirs",-450922980)], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.into,cljs.core.PersistentHashSet.EMPTY),ancs);
}));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","delete-entry","bb-web-ds-tools.vfs.state/delete-entry",1111826244),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [re_frame.core.inject_cofx.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("vfs","now","vfs/now",-1650732316))], null),(function (p__35593,p__35594){
var map__35595 = p__35593;
var map__35595__$1 = cljs.core.__destructure_map(map__35595);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35595__$1,new cljs.core.Keyword(null,"db","db",993250759));
var now = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35595__$1,new cljs.core.Keyword("vfs","now","vfs/now",-1650732316));
var vec__35596 = p__35594;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35596,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35596,(1),null);
var res = bb_web_ds_tools.vfs.core.delete_entry.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.vfs.state.current_vfs(db),path,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"recursive?","recursive?",1340075244),true,new cljs.core.Keyword(null,"now","now",-1650525531),now], null));
return bb_web_ds_tools.vfs.state.apply_vfs_result.cljs$core$IFn$_invoke$arity$3(db,res,(function (db_SINGLEQUOTE_,p__35599){
var map__35600 = p__35599;
var map__35600__$1 = cljs.core.__destructure_map(map__35600);
var deleted_paths = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35600__$1,new cljs.core.Keyword(null,"deleted-paths","deleted-paths",310861906));
var ws_id = bb_web_ds_tools.vfs.core.active_workspace_id(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res));
var norm_path = bb_web_ds_tools.vfs.state.norm_path_or_nil(path);
var deleted_set = cljs.core.set(deleted_paths);
var removed_QMARK_ = (function (p){
var or__5162__auto__ = cljs.core.contains_QMARK_(deleted_set,p);
if(or__5162__auto__){
return or__5162__auto__;
} else {
var and__5160__auto__ = norm_path;
if(cljs.core.truth_(and__5160__auto__)){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(p,norm_path)) || (clojure.string.starts_with_QMARK_(p,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(norm_path)+"/"))));
} else {
return and__5160__auto__;
}
}
});
var cur_sel = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db_SINGLEQUOTE_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842)], null));
var db_SINGLEQUOTE__SINGLEQUOTE_ = bb_web_ds_tools.vfs.state.remove_paths_from_tabs_and_overrides(db_SINGLEQUOTE_,ws_id,removed_QMARK_,deleted_paths);
if(cljs.core.truth_(removed_QMARK_(cur_sel))){
return cljs.core.assoc_in(db_SINGLEQUOTE__SINGLEQUOTE_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842)], null),bb_web_ds_tools.vfs.state.first_file_path(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res)));
} else {
return db_SINGLEQUOTE__SINGLEQUOTE_;
}
}));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","move-entry","bb-web-ds-tools.vfs.state/move-entry",143366754),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [re_frame.core.inject_cofx.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("vfs","now","vfs/now",-1650732316))], null),(function (p__35603,p__35604){
var map__35605 = p__35603;
var map__35605__$1 = cljs.core.__destructure_map(map__35605);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35605__$1,new cljs.core.Keyword(null,"db","db",993250759));
var now = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35605__$1,new cljs.core.Keyword("vfs","now","vfs/now",-1650732316));
var vec__35606 = p__35604;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35606,(0),null);
var from_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35606,(1),null);
var to_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35606,(2),null);
var res = bb_web_ds_tools.vfs.core.move_entry.cljs$core$IFn$_invoke$arity$4(bb_web_ds_tools.vfs.state.current_vfs(db),from_path,to_path,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"now","now",-1650525531),now], null));
return bb_web_ds_tools.vfs.state.apply_vfs_result.cljs$core$IFn$_invoke$arity$3(db,res,(function (db_SINGLEQUOTE_,entry){
var ws_id = bb_web_ds_tools.vfs.core.active_workspace_id(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res));
var norm_from = bb_web_ds_tools.vfs.state.norm_path_or_nil(from_path);
var new_p = new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry);
var cur_sel = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db_SINGLEQUOTE_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842)], null));
var cur_sel_SINGLEQUOTE_ = (cljs.core.truth_(norm_from)?bb_web_ds_tools.vfs.state.remap_moved_path(norm_from,new_p,cur_sel):cur_sel);
var G__35613 = db_SINGLEQUOTE_;
var G__35613__$1 = ((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(cur_sel_SINGLEQUOTE_,cur_sel))?cljs.core.assoc_in(G__35613,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842)], null),cur_sel_SINGLEQUOTE_):G__35613);
if(cljs.core.truth_(norm_from)){
return bb_web_ds_tools.vfs.state.remap_tabs_and_overrides(G__35613__$1,ws_id,norm_from,new_p);
} else {
return G__35613__$1;
}
}));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","copy-to-workspace","bb-web-ds-tools.vfs.state/copy-to-workspace",-1681318438),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [re_frame.core.inject_cofx.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("vfs","now","vfs/now",-1650732316))], null),(function (p__35614,p__35615){
var map__35616 = p__35614;
var map__35616__$1 = cljs.core.__destructure_map(map__35616);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35616__$1,new cljs.core.Keyword(null,"db","db",993250759));
var now = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35616__$1,new cljs.core.Keyword("vfs","now","vfs/now",-1650732316));
var vec__35617 = p__35615;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35617,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35617,(1),null);
var target_ws_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35617,(2),null);
var res = bb_web_ds_tools.vfs.core.copy_entry.cljs$core$IFn$_invoke$arity$4(bb_web_ds_tools.vfs.state.current_vfs(db),path,path,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"to-workspace-id","to-workspace-id",-946479944),target_ws_id,new cljs.core.Keyword(null,"overwrite?","overwrite?",544824547),true,new cljs.core.Keyword(null,"now","now",-1650525531),now], null));
return bb_web_ds_tools.vfs.state.apply_vfs_result.cljs$core$IFn$_invoke$arity$2(db,res);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","select-path","bb-web-ds-tools.vfs.state/select-path",1212607623),(function (db,p__35620){
var vec__35621 = p__35620;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35621,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35621,(1),null);
var vfs_val = bb_web_ds_tools.vfs.state.current_vfs(db);
var ws_id = (cljs.core.truth_(vfs_val)?bb_web_ds_tools.vfs.core.active_workspace_id(vfs_val):null);
var norm_path = bb_web_ds_tools.vfs.state.norm_path_or_nil(path);
if(cljs.core.truth_(bb_web_ds_tools.vfs.state.file_entry_in_ws(vfs_val,ws_id,norm_path))){
return cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842)], null),norm_path),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"open-tabs","open-tabs",-1348278997)], null),bb_web_ds_tools.vfs.state.append_tab_unique,norm_path),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"view-active","view-active",-244514017),new cljs.core.Keyword(null,"workspaces","workspaces",168825563)], null),norm_path);
} else {
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842)], null),path);
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","toggle-sidebar","bb-web-ds-tools.vfs.state/toggle-sidebar",795146500),(function (db,_){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"sidebar-open?","sidebar-open?",-1099774467)], null),(!(bb_web_ds_tools.vfs.state.ui_sidebar_open_QMARK_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.vfs.state.ui_db_key)))));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","set-sidebar-open","bb-web-ds-tools.vfs.state/set-sidebar-open",1657362697),(function (db,p__35628){
var vec__35629 = p__35628;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35629,(0),null);
var open_QMARK_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35629,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"sidebar-open?","sidebar-open?",-1099774467)], null),cljs.core.boolean$(open_QMARK_));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","open-tab","bb-web-ds-tools.vfs.state/open-tab",1402858965),(function (db,p__35632){
var vec__35633 = p__35632;
var seq__35634 = cljs.core.seq(vec__35633);
var first__35635 = cljs.core.first(seq__35634);
var seq__35634__$1 = cljs.core.next(seq__35634);
var _ = first__35635;
var args = seq__35634__$1;
var vec__35636 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),cljs.core.count(args)))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"workspaces","workspaces",168825563),cljs.core.first(args)], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var or__5162__auto__ = cljs.core.first(args);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"workspaces","workspaces",168825563);
}
})(),cljs.core.second(args)], null));
var view_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35636,(0),null);
var raw_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35636,(1),null);
return bb_web_ds_tools.vfs.state.open_tab_in_db(db,view_key,raw_path);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","close-tab","bb-web-ds-tools.vfs.state/close-tab",-218864323),(function (db,p__35639){
var vec__35640 = p__35639;
var seq__35641 = cljs.core.seq(vec__35640);
var first__35642 = cljs.core.first(seq__35641);
var seq__35641__$1 = cljs.core.next(seq__35641);
var _ = first__35642;
var args = seq__35641__$1;
var vec__35643 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),cljs.core.count(args)))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"workspaces","workspaces",168825563),cljs.core.first(args)], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var or__5162__auto__ = cljs.core.first(args);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"workspaces","workspaces",168825563);
}
})(),cljs.core.second(args)], null));
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35643,(0),null);
var raw_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35643,(1),null);
var ws_id = (function (){var G__35646 = bb_web_ds_tools.vfs.state.current_vfs(db);
if((G__35646 == null)){
return null;
} else {
return bb_web_ds_tools.vfs.core.active_workspace_id(G__35646);
}
})();
var norm_path = bb_web_ds_tools.vfs.state.norm_path_or_nil(raw_path);
if(cljs.core.truth_((function (){var and__5160__auto__ = ws_id;
if(cljs.core.truth_(and__5160__auto__)){
return norm_path;
} else {
return and__5160__auto__;
}
})())){
return bb_web_ds_tools.vfs.state.remove_paths_from_tabs_and_overrides(db,ws_id,cljs.core.PersistentHashSet.createAsIfByAssoc([norm_path]),cljs.core.PersistentHashSet.createAsIfByAssoc([norm_path]));
} else {
return db;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","activate-scratch","bb-web-ds-tools.vfs.state/activate-scratch",-1799130596),(function (db,p__35647){
var vec__35648 = p__35647;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35648,(0),null);
var view_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35648,(1),null);
var temp__5823__auto__ = (function (){var G__35651 = bb_web_ds_tools.vfs.state.current_vfs(db);
if((G__35651 == null)){
return null;
} else {
return bb_web_ds_tools.vfs.core.active_workspace_id(G__35651);
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var ws_id = temp__5823__auto__;
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"view-active","view-active",-244514017),(function (){var or__5162__auto__ = view_key;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"workspaces","workspaces",168825563);
}
})()], null),null);
} else {
return db;
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","create-file-from-buffer","bb-web-ds-tools.vfs.state/create-file-from-buffer",-1740371394),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [re_frame.core.inject_cofx.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("vfs","now","vfs/now",-1650732316))], null),(function (p__35652,p__35653){
var map__35654 = p__35652;
var map__35654__$1 = cljs.core.__destructure_map(map__35654);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35654__$1,new cljs.core.Keyword(null,"db","db",993250759));
var now = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35654__$1,new cljs.core.Keyword("vfs","now","vfs/now",-1650732316));
var vec__35655 = p__35653;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35655,(0),null);
var map__35658 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35655,(1),null);
var map__35658__$1 = cljs.core.__destructure_map(map__35658);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35658__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35658__$1,new cljs.core.Keyword(null,"content","content",15833224));
var view_key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35658__$1,new cljs.core.Keyword(null,"view-key","view-key",1465449844));
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35658__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var on_created_dispatch = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35658__$1,new cljs.core.Keyword(null,"on-created-dispatch","on-created-dispatch",975413954));
var norm_res = bb_web_ds_tools.vfs.core.normalize_path(path);
if(bb_web_ds_tools.vfs.core.error_QMARK_(norm_res)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"error","error",-978969032)], null),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(norm_res,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword("error","message","error/message",-502809098)], null)))], null);
} else {
var norm_path = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(norm_res);
var res = bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$4(bb_web_ds_tools.vfs.state.current_vfs(db),norm_path,(function (){var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"now","now",-1650525531),now], null));
if(bb_web_ds_tools.vfs.core.error_QMARK_(res)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"error","error",-978969032)], null),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(res,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword("error","message","error/message",-502809098)], null)))], null);
} else {
var vfs_SINGLEQUOTE_ = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res);
var ws_id = bb_web_ds_tools.vfs.core.active_workspace_id(vfs_SINGLEQUOTE_);
var auto_rt = new cljs.core.Keyword(null,"auto-runtime","auto-runtime",-40963941).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.domain.formats.resolve_buffer_runtime.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),norm_path], null)));
var db_SINGLEQUOTE_ = (function (){var G__35661 = bb_web_ds_tools.vfs.state.open_tab_in_db(cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,bb_web_ds_tools.vfs.state.vfs_db_key,vfs_SINGLEQUOTE_),bb_web_ds_tools.vfs.state.ui_db_key,cljs.core.dissoc,new cljs.core.Keyword(null,"error","error",-978969032)),(function (){var or__5162__auto__ = view_key;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"workspaces","workspaces",168825563);
}
})(),norm_path);
var G__35661__$1 = (((((!((runtime == null)))) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(runtime,auto_rt))))?cljs.core.assoc_in(G__35661,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"runtime-overrides","runtime-overrides",1754606699),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ws_id,norm_path], null)], null),runtime):G__35661);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(runtime,auto_rt)){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(G__35661__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"runtime-overrides","runtime-overrides",1754606699)], null),cljs.core.dissoc,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ws_id,norm_path], null));
} else {
return G__35661__$1;
}
})();
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),db_SINGLEQUOTE_,new cljs.core.Keyword(null,"fx","fx",-1237829572),(function (){var G__35662 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","save","vfs/save",1849699810),vfs_SINGLEQUOTE_], null)], null);
if(cljs.core.truth_(on_created_dispatch)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__35662,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),on_created_dispatch], null));
} else {
return G__35662;
}
})()], null);
}
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","set-tab-runtime","bb-web-ds-tools.vfs.state/set-tab-runtime",-41941844),(function (db,p__35663){
var vec__35664 = p__35663;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35664,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35664,(1),null);
var runtime_kw = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35664,(2),null);
var ws_id = (function (){var G__35669 = bb_web_ds_tools.vfs.state.current_vfs(db);
if((G__35669 == null)){
return null;
} else {
return bb_web_ds_tools.vfs.core.active_workspace_id(G__35669);
}
})();
var norm_path = bb_web_ds_tools.vfs.state.norm_path_or_nil(path);
if(cljs.core.truth_((function (){var and__5160__auto__ = ws_id;
if(cljs.core.truth_(and__5160__auto__)){
return norm_path;
} else {
return and__5160__auto__;
}
})())){
if((!((runtime_kw == null)))){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"runtime-overrides","runtime-overrides",1754606699),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ws_id,norm_path], null)], null),runtime_kw);
} else {
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"runtime-overrides","runtime-overrides",1754606699)], null),cljs.core.dissoc,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ws_id,norm_path], null));
}
} else {
return db;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","clear-tab-runtime","bb-web-ds-tools.vfs.state/clear-tab-runtime",-2116918605),(function (db,p__35672){
var vec__35673 = p__35672;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35673,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35673,(1),null);
var ws_id = (function (){var G__35676 = bb_web_ds_tools.vfs.state.current_vfs(db);
if((G__35676 == null)){
return null;
} else {
return bb_web_ds_tools.vfs.core.active_workspace_id(G__35676);
}
})();
var norm_path = bb_web_ds_tools.vfs.state.norm_path_or_nil(path);
if(cljs.core.truth_((function (){var and__5160__auto__ = ws_id;
if(cljs.core.truth_(and__5160__auto__)){
return norm_path;
} else {
return and__5160__auto__;
}
})())){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"runtime-overrides","runtime-overrides",1754606699)], null),cljs.core.dissoc,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ws_id,norm_path], null));
} else {
return db;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","toggle-dir","bb-web-ds-tools.vfs.state/toggle-dir",1072025333),(function (db,p__35677){
var vec__35678 = p__35677;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35678,(0),null);
var dir_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35678,(1),null);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"expanded-dirs","expanded-dirs",-450922980)], null),(function (s){
var s__$1 = (function (){var or__5162__auto__ = s;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["/",null], null), null);
}
})();
if(cljs.core.contains_QMARK_(s__$1,dir_path)){
return cljs.core.disj.cljs$core$IFn$_invoke$arity$2(s__$1,dir_path);
} else {
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(s__$1,dir_path);
}
}));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","set-search-query","bb-web-ds-tools.vfs.state/set-search-query",2050309374),(function (db,p__35681){
var vec__35682 = p__35681;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35682,(0),null);
var q = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35682,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"search-query","search-query",-1077556709)], null),q);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","toggle-search-content","bb-web-ds-tools.vfs.state/toggle-search-content",-998616708),(function (db,_){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"search-content?","search-content?",-1836293858)], null),cljs.core.not);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","clear-error","bb-web-ds-tools.vfs.state/clear-error",1483778185),(function (db,_){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(db,bb_web_ds_tools.vfs.state.ui_db_key,cljs.core.dissoc,new cljs.core.Keyword(null,"error","error",-978969032));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","export-active-workspace","bb-web-ds-tools.vfs.state/export-active-workspace",-828472752),(function (p__35685,_){
var map__35686 = p__35685;
var map__35686__$1 = cljs.core.__destructure_map(map__35686);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35686__$1,new cljs.core.Keyword(null,"db","db",993250759));
var res = bb_web_ds_tools.vfs.core.export_workspace.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.vfs.state.current_vfs(db));
if(bb_web_ds_tools.vfs.core.ok_QMARK_(res)){
var ws_name = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(res,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ok","ok",967785236),new cljs.core.Keyword("snapshot","workspace","snapshot/workspace",-811931161),new cljs.core.Keyword("workspace","name","workspace/name",-1408521004)], null),"workspace");
var safe = clojure.string.replace(clojure.string.lower_case(ws_name),/[^a-z0-9_-]+/,"-");
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","download-snapshot","vfs/download-snapshot",-1938823051),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"filename","filename",-1428840783),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(safe)+".workspace.edn"),new cljs.core.Keyword(null,"content","content",15833224),(function (){var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__35687_35858 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__35688_35859 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__35689_35860 = true;
var _STAR_print_fn_STAR__temp_val__35690_35861 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__35689_35860);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__35690_35861);

try{cljs.pprint.pprint.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res));
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__35688_35859);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__35687_35858);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
})()], null)], null)], null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"error","error",-978969032)], null),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(res,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword("error","message","error/message",-502809098)], null)))], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","import-workspace-edn","bb-web-ds-tools.vfs.state/import-workspace-edn",-1831660441),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [re_frame.core.inject_cofx.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("vfs","now","vfs/now",-1650732316))], null),(function (p__35692,p__35693){
var map__35694 = p__35692;
var map__35694__$1 = cljs.core.__destructure_map(map__35694);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35694__$1,new cljs.core.Keyword(null,"db","db",993250759));
var now = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35694__$1,new cljs.core.Keyword("vfs","now","vfs/now",-1650732316));
var vec__35695 = p__35693;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35695,(0),null);
var edn_str = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35695,(1),null);
try{var snap = clojure.edn.read_string.cljs$core$IFn$_invoke$arity$1(edn_str);
var res = bb_web_ds_tools.vfs.core.import_workspace.cljs$core$IFn$_invoke$arity$3(bb_web_ds_tools.vfs.state.current_vfs(db),snap,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"now","now",-1650525531),now], null));
return bb_web_ds_tools.vfs.state.apply_vfs_result.cljs$core$IFn$_invoke$arity$3(db,res,(function (db_SINGLEQUOTE_,___$1){
return cljs.core.assoc_in(db_SINGLEQUOTE_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"selected-path","selected-path",-759818842)], null),bb_web_ds_tools.vfs.state.first_file_path(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res)));
}));
}catch (e35698){var e = e35698;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"error","error",-978969032)], null),(""+"Invalid EDN snapshot: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e)))], null);
}}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","open-file-in-tool","bb-web-ds-tools.vfs.state/open-file-in-tool",-499269585),(function (p__35701,p__35702){
var map__35703 = p__35701;
var map__35703__$1 = cljs.core.__destructure_map(map__35703);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35703__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__35704 = p__35702;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35704,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35704,(1),null);
var target_tool = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35704,(2),null);
var res = bb_web_ds_tools.vfs.core.read_file.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.vfs.state.current_vfs(db),path);
if(bb_web_ds_tools.vfs.core.error_QMARK_(res)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.vfs.state.ui_db_key,new cljs.core.Keyword(null,"error","error",-978969032)], null),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(res,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword("error","message","error/message",-502809098)], null)))], null);
} else {
var map__35707 = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res);
var map__35707__$1 = cljs.core.__destructure_map(map__35707);
var file_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35707__$1,new cljs.core.Keyword("file","path","file/path",-191335748));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35707__$1,new cljs.core.Keyword("file","name","file/name",1848919477));
var content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35707__$1,new cljs.core.Keyword("file","content","file/content",12680964));
var format = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35707__$1,new cljs.core.Keyword("file","format","file/format",-1320554930));
var fmt = (function (){var or__5162__auto__ = format;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2(name,new cljs.core.Keyword(null,"text","text",-1790561697));
}
})();
var view_key = (function (){var G__35708 = target_tool;
var G__35708__$1 = (((G__35708 instanceof cljs.core.Keyword))?G__35708.fqn:null);
switch (G__35708__$1) {
case "code":
case "repl":
return new cljs.core.Keyword(null,"code","code",1586293142);

break;
case "malli":
return new cljs.core.Keyword(null,"malli","malli",814072082);

break;
case "datasets":
return new cljs.core.Keyword(null,"datasets","datasets",1896364419);

break;
default:
return null;

}
})();
var db_SINGLEQUOTE_ = (cljs.core.truth_(view_key)?bb_web_ds_tools.vfs.state.open_tab_in_db(db,view_key,file_path):db);
var G__35709 = target_tool;
var G__35709__$1 = (((G__35709 instanceof cljs.core.Keyword))?G__35709.fqn:null);
switch (G__35709__$1) {
case "datasets":
var struct = bb_web_ds_tools.domain.formats.default_structure(fmt);
var parsed = bb_web_ds_tools.utils.dataset_processing.parse_dataset.cljs$core$IFn$_invoke$arity$3(fmt,struct,content);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),db_SINGLEQUOTE_,new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.datasets","add-dataset","bb-web-ds-tools.views.datasets/add-dataset",1462625692),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),name,new cljs.core.Keyword(null,"data","data",-232669377),parsed], null)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"datasets","datasets",1896364419)], null)], null)], null)], null);

break;
case "malli":
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),db_SINGLEQUOTE_,new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("malli","initialize","malli/initialize",521496988)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("malli","update-schema-text","malli/update-schema-text",1159069507),content], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"malli","malli",814072082)], null)], null)], null)], null);

break;
case "honeysql":
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","update-input","honeysql/update-input",1611103297),content], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"honeysql","honeysql",1617091670)], null)], null)], null)], null);

break;
case "vega-lite":
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","initialize","bb-web-ds-tools.views.vega-lite.events/initialize",-1222516143)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-config-mode","bb-web-ds-tools.views.vega-lite.events/set-config-mode",-2057938962),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fmt,new cljs.core.Keyword(null,"edn","edn",1317840885)))?new cljs.core.Keyword(null,"edn","edn",1317840885):new cljs.core.Keyword(null,"json","json",1279968570))], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-config-input","bb-web-ds-tools.views.vega-lite.events/set-config-input",-195817504),content], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.vega-lite.events","set-active-left-tab","bb-web-ds-tools.views.vega-lite.events/set-active-left-tab",-880549579),new cljs.core.Keyword(null,"config","config",994861415)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770)], null)], null)], null)], null);

break;
case "code":
case "repl":
var G__35710 = fmt;
var G__35710__$1 = (((G__35710 instanceof cljs.core.Keyword))?G__35710.fqn:null);
switch (G__35710__$1) {
case "python":
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),db_SINGLEQUOTE_,new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.pyodide","set-code","bb-web-ds-tools.views.pyodide/set-code",-948832189),content], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"code-tab","code-tab",-2022166816),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tab","tab",-559583621),"pyodide"], null)], null)], null)], null)], null);

break;
case "r":
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),db_SINGLEQUOTE_,new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.r-repl","set-code","bb-web-ds-tools.views.r-repl/set-code",-1945147945),content], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"code-tab","code-tab",-2022166816),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tab","tab",-559583621),"r-repl"], null)], null)], null)], null)], null);

break;
default:
var first_repl_id = cljs.core.first(cljs.core.keys(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"repl","repl",-35398667)], null))));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),db_SINGLEQUOTE_,new cljs.core.Keyword(null,"fx","fx",-1237829572),(function (){var G__35711 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","navigate","bb-web-ds-tools.core/navigate",-787989557),new cljs.core.Keyword(null,"code-tab","code-tab",-2022166816),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tab","tab",-559583621),"clojure-repl"], null)], null)], null)], null);
if(cljs.core.truth_(first_repl_id)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__35711,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.repl","update-code","bb-web-ds-tools.views.repl/update-code",-179820027),first_repl_id,content], null)], null));
} else {
return G__35711;
}
})()], null);

}

break;
default:
return cljs.core.PersistentArrayMap.EMPTY;

}
}
}));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","vfs","bb-web-ds-tools.vfs.state/vfs",-1766568633),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.vfs.state.vfs_db_key);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","ui","bb-web-ds-tools.vfs.state/ui",-53783558),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(db,bb_web_ds_tools.vfs.state.ui_db_key);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","workspaces","bb-web-ds-tools.vfs.state/workspaces",14203704),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","vfs","bb-web-ds-tools.vfs.state/vfs",-1766568633)], null),(function (v,_){
if(cljs.core.truth_(v)){
return bb_web_ds_tools.vfs.core.list_workspaces(v);
} else {
return null;
}
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-workspace-id","bb-web-ds-tools.vfs.state/active-workspace-id",-38210632),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","vfs","bb-web-ds-tools.vfs.state/vfs",-1766568633)], null),(function (v,_){
if(cljs.core.truth_(v)){
return bb_web_ds_tools.vfs.core.active_workspace_id(v);
} else {
return null;
}
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-workspace","bb-web-ds-tools.vfs.state/active-workspace",-1955629572),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","vfs","bb-web-ds-tools.vfs.state/vfs",-1766568633)], null),(function (v,_){
if(cljs.core.truth_(v)){
return bb_web_ds_tools.vfs.core.get_workspace.cljs$core$IFn$_invoke$arity$1(v);
} else {
return null;
}
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","file-tree","bb-web-ds-tools.vfs.state/file-tree",-99678703),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","vfs","bb-web-ds-tools.vfs.state/vfs",-1766568633)], null),(function (v,_){
if(cljs.core.truth_(v)){
return bb_web_ds_tools.vfs.core.tree.cljs$core$IFn$_invoke$arity$1(v);
} else {
return null;
}
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","workspace-stats","bb-web-ds-tools.vfs.state/workspace-stats",1325683381),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","vfs","bb-web-ds-tools.vfs.state/vfs",-1766568633)], null),(function (v,_){
if(cljs.core.truth_(v)){
return bb_web_ds_tools.vfs.core.workspace_stats.cljs$core$IFn$_invoke$arity$1(v);
} else {
return null;
}
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","selected-path","bb-web-ds-tools.vfs.state/selected-path",-606212799),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","ui","bb-web-ds-tools.vfs.state/ui",-53783558)], null),(function (ui,_){
return new cljs.core.Keyword(null,"selected-path","selected-path",-759818842).cljs$core$IFn$_invoke$arity$1(ui);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","selected-file","bb-web-ds-tools.vfs.state/selected-file",-312962285),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","vfs","bb-web-ds-tools.vfs.state/vfs",-1766568633)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","selected-path","bb-web-ds-tools.vfs.state/selected-path",-606212799)], null),(function (p__35713,_){
var vec__35714 = p__35713;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35714,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35714,(1),null);
if(cljs.core.truth_((function (){var and__5160__auto__ = v;
if(cljs.core.truth_(and__5160__auto__)){
return path;
} else {
return and__5160__auto__;
}
})())){
var res = bb_web_ds_tools.vfs.core.stat.cljs$core$IFn$_invoke$arity$2(v,path);
if(bb_web_ds_tools.vfs.core.ok_QMARK_(res)){
return new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res);
} else {
return null;
}
} else {
return null;
}
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","expanded-dirs","bb-web-ds-tools.vfs.state/expanded-dirs",-301559935),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","ui","bb-web-ds-tools.vfs.state/ui",-53783558)], null),(function (ui,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(ui,new cljs.core.Keyword(null,"expanded-dirs","expanded-dirs",-450922980),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["/",null], null), null));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","search-query","bb-web-ds-tools.vfs.state/search-query",-174262910),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","ui","bb-web-ds-tools.vfs.state/ui",-53783558)], null),(function (ui,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(ui,new cljs.core.Keyword(null,"search-query","search-query",-1077556709),"");
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","search-content?","bb-web-ds-tools.vfs.state/search-content?",737315187),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","ui","bb-web-ds-tools.vfs.state/ui",-53783558)], null),(function (ui,_){
return cljs.core.boolean$(new cljs.core.Keyword(null,"search-content?","search-content?",-1836293858).cljs$core$IFn$_invoke$arity$1(ui));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","search-results","bb-web-ds-tools.vfs.state/search-results",26156899),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","vfs","bb-web-ds-tools.vfs.state/vfs",-1766568633)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","search-query","bb-web-ds-tools.vfs.state/search-query",-174262910)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","search-content?","bb-web-ds-tools.vfs.state/search-content?",737315187)], null),(function (p__35719,_){
var vec__35720 = p__35719;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35720,(0),null);
var q = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35720,(1),null);
var content_QMARK_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35720,(2),null);
if(cljs.core.truth_((function (){var and__5160__auto__ = v;
if(cljs.core.truth_(and__5160__auto__)){
return (!(clojure.string.blank_QMARK_(q)));
} else {
return and__5160__auto__;
}
})())){
return bb_web_ds_tools.vfs.core.search_files.cljs$core$IFn$_invoke$arity$3(v,q,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"content?","content?",1342397509),content_QMARK_], null));
} else {
return null;
}
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","error","bb-web-ds-tools.vfs.state/error",-1371596397),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","ui","bb-web-ds-tools.vfs.state/ui",-53783558)], null),(function (ui,_){
return new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(ui);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","sidebar-open?","bb-web-ds-tools.vfs.state/sidebar-open?",-1220010156),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","ui","bb-web-ds-tools.vfs.state/ui",-53783558)], null),(function (ui,_){
return bb_web_ds_tools.vfs.state.ui_sidebar_open_QMARK_(ui);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","open-tabs","bb-web-ds-tools.vfs.state/open-tabs",-2031633208),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","ui","bb-web-ds-tools.vfs.state/ui",-53783558)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-workspace","bb-web-ds-tools.vfs.state/active-workspace",-1955629572)], null),(function (p__35725,_){
var vec__35726 = p__35725;
var ui = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35726,(0),null);
var active_ws = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35726,(1),null);
var temp__5823__auto__ = new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(active_ws);
if(cljs.core.truth_(temp__5823__auto__)){
var ws_id = temp__5823__auto__;
var files = new cljs.core.Keyword("workspace","files","workspace/files",-1532050783).cljs$core$IFn$_invoke$arity$1(active_ws);
var tab_paths = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ui,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"open-tabs","open-tabs",-1348278997)], null));
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$1((function (p){
var temp__5825__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(files,p);
if(cljs.core.truth_(temp__5825__auto__)){
var entry = temp__5825__auto__;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(entry))){
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"path","path",-188191168),p,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("file","name","file/name",1848919477).cljs$core$IFn$_invoke$arity$1(entry),new cljs.core.Keyword(null,"format","format",-1306924766),new cljs.core.Keyword("file","format","file/format",-1320554930).cljs$core$IFn$_invoke$arity$1(entry),new cljs.core.Keyword(null,"entry","entry",505168823),entry], null);
} else {
return null;
}
} else {
return null;
}
})),tab_paths);
} else {
return cljs.core.PersistentVector.EMPTY;
}
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-tab-seq","bb-web-ds-tools.vfs.state/active-tab-seq",-1410090518),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","ui","bb-web-ds-tools.vfs.state/ui",-53783558)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-workspace","bb-web-ds-tools.vfs.state/active-workspace",-1955629572)], null),(function (p__35729,p__35730){
var vec__35731 = p__35729;
var ui = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35731,(0),null);
var active_ws = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35731,(1),null);
var vec__35734 = p__35730;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35734,(0),null);
var view_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35734,(1),null);
var temp__5825__auto__ = new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(active_ws);
if(cljs.core.truth_(temp__5825__auto__)){
var ws_id = temp__5825__auto__;
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(ui,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"view-active-seq","view-active-seq",524705210),(function (){var or__5162__auto__ = view_key;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"workspaces","workspaces",168825563);
}
})()], null),(0));
} else {
return null;
}
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-tab-path","bb-web-ds-tools.vfs.state/active-tab-path",999099528),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","ui","bb-web-ds-tools.vfs.state/ui",-53783558)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-workspace","bb-web-ds-tools.vfs.state/active-workspace",-1955629572)], null),(function (p__35737,p__35738){
var vec__35739 = p__35737;
var ui = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35739,(0),null);
var active_ws = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35739,(1),null);
var vec__35742 = p__35738;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35742,(0),null);
var view_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35742,(1),null);
var temp__5825__auto__ = new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(active_ws);
if(cljs.core.truth_(temp__5825__auto__)){
var ws_id = temp__5825__auto__;
var vk = (function (){var or__5162__auto__ = view_key;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"workspaces","workspaces",168825563);
}
})();
var path = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ui,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"view-active","view-active",-244514017),vk], null));
var entry = (cljs.core.truth_(path)?cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(active_ws,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("workspace","files","workspace/files",-1532050783),path], null)):null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(entry))){
return path;
} else {
return null;
}
} else {
return null;
}
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","hydration-status","bb-web-ds-tools.vfs.state/hydration-status",78776128),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword("vfs","hydration-status","vfs/hydration-status",448308984),new cljs.core.Keyword(null,"uninitialized","uninitialized",252367455));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-entry","bb-web-ds-tools.vfs.state/active-entry",-853946819),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","ui","bb-web-ds-tools.vfs.state/ui",-53783558)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-workspace","bb-web-ds-tools.vfs.state/active-workspace",-1955629572)], null),(function (p__35745,p__35746){
var vec__35747 = p__35745;
var ui = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35747,(0),null);
var active_ws = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35747,(1),null);
var vec__35750 = p__35746;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35750,(0),null);
var view_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35750,(1),null);
var temp__5825__auto__ = new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(active_ws);
if(cljs.core.truth_(temp__5825__auto__)){
var ws_id = temp__5825__auto__;
var vk = (function (){var or__5162__auto__ = view_key;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"workspaces","workspaces",168825563);
}
})();
var path = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ui,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"view-active","view-active",-244514017),vk], null));
var entry = (cljs.core.truth_(path)?cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(active_ws,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("workspace","files","workspace/files",-1532050783),path], null)):null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(entry))){
return entry;
} else {
return null;
}
} else {
return null;
}
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-tab-file","bb-web-ds-tools.vfs.state/active-tab-file",1313895981),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","ui","bb-web-ds-tools.vfs.state/ui",-53783558)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-workspace","bb-web-ds-tools.vfs.state/active-workspace",-1955629572)], null),(function (p__35753,p__35754){
var vec__35755 = p__35753;
var ui = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35755,(0),null);
var active_ws = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35755,(1),null);
var vec__35758 = p__35754;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35758,(0),null);
var view_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35758,(1),null);
var temp__5825__auto__ = new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(active_ws);
if(cljs.core.truth_(temp__5825__auto__)){
var ws_id = temp__5825__auto__;
var vk = (function (){var or__5162__auto__ = view_key;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"workspaces","workspaces",168825563);
}
})();
var path = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ui,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tabs-by-workspace","tabs-by-workspace",742528572),ws_id,new cljs.core.Keyword(null,"view-active","view-active",-244514017),vk], null));
var entry = (cljs.core.truth_(path)?cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(active_ws,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("workspace","files","workspace/files",-1532050783),path], null)):null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(entry))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(entry,new cljs.core.Keyword(null,"path","path",-188191168),path);
} else {
return null;
}
} else {
return null;
}
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","tab-runtime-override","bb-web-ds-tools.vfs.state/tab-runtime-override",2082194793),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","ui","bb-web-ds-tools.vfs.state/ui",-53783558)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-workspace-id","bb-web-ds-tools.vfs.state/active-workspace-id",-38210632)], null),(function (p__35762,p__35763){
var vec__35764 = p__35762;
var ui = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35764,(0),null);
var ws_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35764,(1),null);
var vec__35767 = p__35763;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35767,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35767,(1),null);
if(cljs.core.truth_((function (){var and__5160__auto__ = ui;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = ws_id;
if(cljs.core.truth_(and__5160__auto____$1)){
return path;
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())){
var temp__5825__auto__ = bb_web_ds_tools.vfs.state.norm_path_or_nil(path);
if(cljs.core.truth_(temp__5825__auto__)){
var norm_path = temp__5825__auto__;
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ui,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"runtime-overrides","runtime-overrides",1754606699),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ws_id,norm_path], null)], null));
} else {
return null;
}
} else {
return null;
}
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.vfs.state","resolved-runtime","bb-web-ds-tools.vfs.state/resolved-runtime",1427724431),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","ui","bb-web-ds-tools.vfs.state/ui",-53783558)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.vfs.state","active-workspace-id","bb-web-ds-tools.vfs.state/active-workspace-id",-38210632)], null),(function (p__35771,p__35772){
var vec__35773 = p__35771;
var ui = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35773,(0),null);
var ws_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35773,(1),null);
var vec__35776 = p__35772;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35776,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35776,(1),null);
var fallback_runtime = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35776,(2),null);
var monaco_lang = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35776,(3),null);
var norm_path = (cljs.core.truth_(path)?bb_web_ds_tools.vfs.state.norm_path_or_nil(path):null);
var override = (cljs.core.truth_((function (){var and__5160__auto__ = ui;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = ws_id;
if(cljs.core.truth_(and__5160__auto____$1)){
return norm_path;
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())?cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ui,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"runtime-overrides","runtime-overrides",1754606699),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ws_id,norm_path], null)], null)):null);
return bb_web_ds_tools.domain.formats.resolve_buffer_runtime.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"path","path",-188191168),(function (){var or__5162__auto__ = norm_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return path;
}
})(),new cljs.core.Keyword(null,"monaco-lang","monaco-lang",-1345010485),monaco_lang,new cljs.core.Keyword(null,"override","override",1422085626),override,new cljs.core.Keyword(null,"fallback","fallback",761637929),fallback_runtime], null));
})], 0));

//# sourceMappingURL=bb_web_ds_tools.vfs.state.js.map
