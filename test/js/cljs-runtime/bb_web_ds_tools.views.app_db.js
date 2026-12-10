import "./cljs_env.js";
import "./cljs.core.js";
import "./reagent.core.js";
import "./re_frame.core.js";
import "./clojure.edn.js";
import "./bb_web_ds_tools.components.common.js";
import "./bb_web_ds_tools.components.layout.js";
import "./bb_web_ds_tools.components.navigation.js";
import "./bb_web_ds_tools.portal.js";
import "./bb_web_ds_tools.theme.js";
goog.provide('bb_web_ds_tools.views.app_db');
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.app-db","whole-db","bb-web-ds-tools.views.app-db/whole-db",-370638082),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return db;
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.app-db","user-input-root","bb-web-ds-tools.views.app-db/user-input-root",-243521323),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","user-input","bb-web-ds-tools.core/user-input",1937733608)], null),(function (user_input,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(user_input,new cljs.core.Keyword(null,"app-db","app-db",865606302));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.app-db","watched-paths","bb-web-ds-tools.views.app-db/watched-paths",-1650260145),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.app-db","user-input-root","bb-web-ds-tools.views.app-db/user-input-root",-243521323)], null),(function (root,_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(root,new cljs.core.Keyword(null,"watched-paths","watched-paths",-1266999052),cljs.core.PersistentVector.EMPTY);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.app-db","active-path","bb-web-ds-tools.views.app-db/active-path",866671094),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"active-path","active-path",-899675889)], null));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("bb-web-ds-tools.views.app-db","path-value","bb-web-ds-tools.views.app-db/path-value",1939920672),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,p__49232){
var vec__49233 = p__49232;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49233,(0),null);
var path_str = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49233,(1),null);
try{var path = clojure.edn.read_string.cljs$core$IFn$_invoke$arity$1(path_str);
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,path,new cljs.core.Keyword("bb-web-ds-tools.views.app-db","not-found","bb-web-ds-tools.views.app-db/not-found",698968281));
}catch (e49236){var ___$1 = e49236;
return new cljs.core.Keyword("bb-web-ds-tools.views.app-db","error","bb-web-ds-tools.views.app-db/error",-336701303);
}})], 0));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.app-db","initialize","bb-web-ds-tools.views.app-db/initialize",-1891418852),(function (db,_){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"app-db","app-db",865606302)], null),(function (p1__49243_SHARP_){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"watched-paths","watched-paths",-1266999052),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"active-path","active-path",-899675889),null], null),p1__49243_SHARP_], 0));
}));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.app-db","set-active-path","bb-web-ds-tools.views.app-db/set-active-path",153735738),(function (db,p__49244){
var vec__49245 = p__49244;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49245,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49245,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"active-path","active-path",-899675889)], null),path);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.app-db","add-watch-path","bb-web-ds-tools.views.app-db/add-watch-path",1822864858),(function (db,p__49248){
var vec__49249 = p__49248;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49249,(0),null);
var path_str = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49249,(1),null);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([path_str]),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"watched-paths","watched-paths",-1266999052)], null),cljs.core.PersistentVector.EMPTY)))){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"active-path","active-path",-899675889)], null),path_str);
} else {
return cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"watched-paths","watched-paths",-1266999052)], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),path_str),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"active-path","active-path",-899675889)], null),path_str);
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.app-db","remove-watch-path","bb-web-ds-tools.views.app-db/remove-watch-path",178630062),(function (db,p__49253){
var vec__49254 = p__49253;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49254,(0),null);
var path_str = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49254,(1),null);
var watched_paths = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"watched-paths","watched-paths",-1266999052)], null),cljs.core.PersistentVector.EMPTY);
var new_paths = cljs.core.filterv((function (p1__49252_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(p1__49252_SHARP_,path_str);
}),watched_paths);
var active_path = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"active-path","active-path",-899675889)], null));
var G__49257 = cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"watched-paths","watched-paths",-1266999052)], null),new_paths);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_path,path_str)){
return cljs.core.assoc_in(G__49257,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"active-path","active-path",-899675889)], null),(function (){var or__5162__auto__ = cljs.core.first(new_paths);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"new","new",-2085437848);
}
})());
} else {
return G__49257;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.app-db","update-watch-path","bb-web-ds-tools.views.app-db/update-watch-path",-1498068284),(function (db,p__49262){
var vec__49263 = p__49262;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49263,(0),null);
var old_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49263,(1),null);
var new_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49263,(2),null);
var paths = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"watched-paths","watched-paths",-1266999052)], null),cljs.core.PersistentVector.EMPTY);
var active_path = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"active-path","active-path",-899675889)], null));
if(cljs.core.not(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([old_path]),paths))){
return db;
} else {
var G__49266 = cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"watched-paths","watched-paths",-1266999052)], null),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__49261_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(p1__49261_SHARP_,old_path)){
return new_path;
} else {
return p1__49261_SHARP_;
}
}),paths));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_path,old_path)){
return cljs.core.assoc_in(G__49266,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"app-db","app-db",865606302),new cljs.core.Keyword(null,"active-path","active-path",-899675889)], null),new_path);
} else {
return G__49266;
}
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("bb-web-ds-tools.views.app-db","open-in-portal","bb-web-ds-tools.views.app-db/open-in-portal",-1055334551),(function (p__49267,_){
var map__49268 = p__49267;
var map__49268__$1 = cljs.core.__destructure_map(map__49268);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49268__$1,new cljs.core.Keyword(null,"db","db",993250759));
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),db], null)], null);
}));
/**
 * Native modal <dialog> for confirming watch path removal.
 */
bb_web_ds_tools.views.app_db.confirm_delete_dialog = (function bb_web_ds_tools$views$app_db$confirm_delete_dialog(p__49276){
var map__49277 = p__49276;
var map__49277__$1 = cljs.core.__destructure_map(map__49277);
var open_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49277__$1,new cljs.core.Keyword(null,"open?","open?",1238443125));
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49277__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var on_confirm = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49277__$1,new cljs.core.Keyword(null,"on-confirm","on-confirm",1527003038));
var on_cancel = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49277__$1,new cljs.core.Keyword(null,"on-cancel","on-cancel",-2071892932));
var dialog_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var sync_open_BANG_ = (function (is_open_QMARK_){
var temp__5825__auto__ = cljs.core.deref(dialog_ref);
if(cljs.core.truth_(temp__5825__auto__)){
var el = temp__5825__auto__;
if(cljs.core.truth_(is_open_QMARK_)){
if(cljs.core.truth_(el.open)){
return null;
} else {
if(cljs.core.truth_(el.showModal)){
return el.showModal();
} else {
return el.setAttribute("open","");
}
}
} else {
if(cljs.core.truth_(el.open)){
if(cljs.core.truth_(el.close)){
return el.close();
} else {
return el.removeAttribute("open");
}
} else {
return null;
}
}
} else {
return null;
}
});
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"app-db-confirm-delete-dialog",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (this$){
return sync_open_BANG_(new cljs.core.Keyword(null,"open?","open?",1238443125).cljs$core$IFn$_invoke$arity$1(reagent.core.props(this$)));
}),new cljs.core.Keyword(null,"component-did-update","component-did-update",-1468549173),(function (this$,_){
return sync_open_BANG_(new cljs.core.Keyword(null,"open?","open?",1238443125).cljs$core$IFn$_invoke$arity$1(reagent.core.props(this$)));
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (p__49287){
var map__49288 = p__49287;
var map__49288__$1 = cljs.core.__destructure_map(map__49288);
var open_QMARK___$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49288__$1,new cljs.core.Keyword(null,"open?","open?",1238443125));
var path__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49288__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var on_confirm__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49288__$1,new cljs.core.Keyword(null,"on-confirm","on-confirm",1527003038));
var on_cancel__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49288__$1,new cljs.core.Keyword(null,"on-cancel","on-cancel",-2071892932));
var title_id = "app-db-delete-dialog-title";
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dialog","dialog",1415150135),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"ref","ref",1289896967),(function (p1__49269_SHARP_){
return cljs.core.reset_BANG_(dialog_ref,p1__49269_SHARP_);
}),new cljs.core.Keyword(null,"aria-labelledby","aria-labelledby",1817118667),title_id,new cljs.core.Keyword(null,"on-close","on-close",-761178394),(function (){
if(cljs.core.truth_(open_QMARK___$1)){
return (on_cancel__$1.cljs$core$IFn$_invoke$arity$0 ? on_cancel__$1.cljs$core$IFn$_invoke$arity$0() : on_cancel__$1.call(null));
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-cancel","on-cancel",-2071892932),(function (e){
e.preventDefault();

return (on_cancel__$1.cljs$core$IFn$_invoke$arity$0 ? on_cancel__$1.cljs$core$IFn$_invoke$arity$0() : on_cancel__$1.call(null));
}),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"m-auto p-6 rounded shadow-xl border w-full max-w-md backdrop:bg-black/60 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),title_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-lg font-bold mb-2 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),"Remove Watched Path"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm mb-4 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),(""+"Remove watch '"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path__$1)+"'?")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"method","method",55703592),"dialog",new cljs.core.Keyword(null,"class","class",-2030961996),"flex justify-end gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_cancel__$1], null),"Cancel"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"danger","danger",-624338030),new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_confirm__$1], null),"Remove"], null)], null)], null);
})], null));
});
/**
 * Renders a single item in the watched paths list.
 * 
 *   Args:
 *  path (any): The path vector or string.
 *  active? (boolean): Whether this path is currently active.
 *  on-request-delete (fn, optional): Callback to request deletion confirmation.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.app_db.path_list_item = (function bb_web_ds_tools$views$app_db$path_list_item(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49465 = arguments.length;
var i__5898__auto___49466 = (0);
while(true){
if((i__5898__auto___49466 < len__5897__auto___49465)){
args__5903__auto__.push((arguments[i__5898__auto___49466]));

var G__49467 = (i__5898__auto___49466 + (1));
i__5898__auto___49466 = G__49467;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return bb_web_ds_tools.views.app_db.path_list_item.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(bb_web_ds_tools.views.app_db.path_list_item.cljs$core$IFn$_invoke$arity$variadic = (function (path,active_QMARK_,p__49308){
var vec__49310 = p__49308;
var on_request_delete = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49310,(0),null);
var editing_QMARK_ = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(false);
var temp_path = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(path);
return (function() { 
var G__49468__delegate = function (path__$1,active_QMARK___$1,p__49319){
var vec__49320 = p__49319;
var on_request_delete__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49320,(0),null);
if(cljs.core.truth_(cljs.core.deref(editing_QMARK_))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-2 rounded "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_input)+" border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_focus))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center space-x-2",new cljs.core.Keyword(null,"on-submit","on-submit",1227871159),(function (e){
e.preventDefault();

re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.app-db","update-watch-path","bb-web-ds-tools.views.app-db/update-watch-path",-1498068284),path__$1,cljs.core.deref(temp_path)], null));

return cljs.core.reset_BANG_(editing_QMARK_,false);
})], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow h-6 text-sm py-0 font-mono",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+"Edit watch path "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path__$1)),new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(temp_path),new cljs.core.Keyword(null,"auto-focus","auto-focus",1250006231),true,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__49297_SHARP_){
return cljs.core.reset_BANG_(temp_path,p1__49297_SHARP_.target.value);
}),new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),(function (e){
if(cljs.core.truth_(e.isComposing)){
return null;
} else {
var G__49338 = e.key;
switch (G__49338) {
case "Escape":
cljs.core.reset_BANG_(temp_path,path__$1);

return cljs.core.reset_BANG_(editing_QMARK_,false);

break;
default:
return null;

}
}
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"submit",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065)], null),"Save"], null)], null)], null);
} else {
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"group flex items-center justify-between rounded transition-colors text-sm font-medium "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(active_QMARK___$1)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent)+" shadow-sm"):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_primary)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_item_hover)))))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-current","aria-current",1889851611),(cljs.core.truth_(active_QMARK___$1)?"true":null),new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow min-w-0 text-left p-3 truncate font-mono rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.app-db","set-active-path","bb-web-ds-tools.views.app-db/set-active-path",153735738),path__$1], null));
})], null),path__$1], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex items-center space-x-1 pr-2 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 touch-visible transition-opacity shrink-0 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(active_QMARK___$1)?"opacity-100":null)))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-1 min-w-6 min-h-6 flex items-center justify-center rounded hover:"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)+" text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"),new cljs.core.Keyword(null,"title","title",636505583),(""+"Edit watch "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path__$1)),new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+"Edit watch "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path__$1)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (_){
cljs.core.reset_BANG_(temp_path,path__$1);

return cljs.core.reset_BANG_(editing_QMARK_,true);
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null),"\u270E"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-1 min-w-6 min-h-6 flex items-center justify-center rounded hover:"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_danger_hover)+" hover:text-white text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"),new cljs.core.Keyword(null,"title","title",636505583),(""+"Delete watch "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path__$1)),new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(""+"Delete watch "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path__$1)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (_){
if(cljs.core.truth_(on_request_delete__$1)){
return (on_request_delete__$1.cljs$core$IFn$_invoke$arity$1 ? on_request_delete__$1.cljs$core$IFn$_invoke$arity$1(path__$1) : on_request_delete__$1.call(null,path__$1));
} else {
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.app-db","remove-watch-path","bb-web-ds-tools.views.app-db/remove-watch-path",178630062),path__$1], null));
}
})], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.dustbin_icon,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null)], null)], null)], null)], null);
}
};
var G__49468 = function (path__$1,active_QMARK___$1,var_args){
var p__49319 = null;
if (arguments.length > 2) {
var G__49490__i = 0, G__49490__a = new Array(arguments.length -  2);
while (G__49490__i < G__49490__a.length) {G__49490__a[G__49490__i] = arguments[G__49490__i + 2]; ++G__49490__i;}
  p__49319 = new cljs.core.IndexedSeq(G__49490__a,0,null);
} 
return G__49468__delegate.call(this,path__$1,active_QMARK___$1,p__49319);};
G__49468.cljs$lang$maxFixedArity = 2;
G__49468.cljs$lang$applyTo = (function (arglist__49491){
var path__$1 = cljs.core.first(arglist__49491);
arglist__49491 = cljs.core.next(arglist__49491);
var active_QMARK___$1 = cljs.core.first(arglist__49491);
var p__49319 = cljs.core.rest(arglist__49491);
return G__49468__delegate(path__$1,active_QMARK___$1,p__49319);
});
G__49468.cljs$core$IFn$_invoke$arity$variadic = G__49468__delegate;
return G__49468;
})()
;
}));

(bb_web_ds_tools.views.app_db.path_list_item.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(bb_web_ds_tools.views.app_db.path_list_item.cljs$lang$applyTo = (function (seq49302){
var G__49303 = cljs.core.first(seq49302);
var seq49302__$1 = cljs.core.next(seq49302);
var G__49304 = cljs.core.first(seq49302__$1);
var seq49302__$2 = cljs.core.next(seq49302__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49303,G__49304,seq49302__$2);
}));

/**
 * Renders the sidebar list of watched paths.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.app_db.path_list = (function bb_web_ds_tools$views$app_db$path_list(){
var with_let49365 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let49365","with-let49365",-1356805111));
var temp__5829__auto___49493 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___49493 == null)){
} else {
var c__23895__auto___49494 = temp__5829__auto___49493;
if((with_let49365.generation === c__23895__auto___49494.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let49365.generation = c__23895__auto___49494.ratomGeneration);
}

var init49366 = (with_let49365.length === (0));
var delete_target = ((((init49366) || (cljs.core.not(with_let49365.hasOwnProperty((0))))))?(with_let49365[(0)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null)):(with_let49365[(0)]));
var res49367 = (function (){var watched_paths = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.app-db","watched-paths","bb-web-ds-tools.views.app-db/watched-paths",-1650260145)], null)));
var active_path = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.app-db","active-path","bb-web-ds-tools.views.app-db/active-path",866671094)], null)));
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"h-full "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_sidebar)+" flex flex-col")], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.app_db.confirm_delete_dialog,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"open?","open?",1238443125),(!((cljs.core.deref(delete_target) == null))),new cljs.core.Keyword(null,"path","path",-188191168),cljs.core.deref(delete_target),new cljs.core.Keyword(null,"on-cancel","on-cancel",-2071892932),(function (){
return cljs.core.reset_BANG_(delete_target,null);
}),new cljs.core.Keyword(null,"on-confirm","on-confirm",1527003038),(function (){
var temp__5825__auto___49501 = cljs.core.deref(delete_target);
if(cljs.core.truth_(temp__5825__auto___49501)){
var p_49502 = temp__5825__auto___49501;
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.app-db","remove-watch-path","bb-web-ds-tools.views.app-db/remove-watch-path",178630062),p_49502], null));
} else {
}

return cljs.core.reset_BANG_(delete_target,null);
})], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"p-4 border-b "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_main))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center justify-between mb-4"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xl font-semibold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),"App DB"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.help_button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),bb_web_ds_tools.components.navigation.get_wiki_url(new cljs.core.Keyword(null,"app-db","app-db",865606302)),new cljs.core.Keyword(null,"title","title",636505583),"Help: App DB",new cljs.core.Keyword(null,"class","class",-2030961996),"!p-1 min-w-6 min-h-6 opacity-50 hover:opacity-100"], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"class","class",-2030961996),(""+"w-full "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_button_hover)+" justify-center"),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.app-db","set-active-path","bb-web-ds-tools.views.app-db/set-active-path",153735738),new cljs.core.Keyword(null,"new","new",-2085437848)], null));
})], null),"+ New Watch"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-grow overflow-y-auto p-2"], null),((cljs.core.seq(watched_paths))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ul","ul",-1349521403),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1"], null),(function (){var iter__5649__auto__ = (function bb_web_ds_tools$views$app_db$path_list_$_iter__49387(s__49388){
return (new cljs.core.LazySeq(null,(function (){
var s__49388__$1 = s__49388;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__49388__$1);
if(temp__5825__auto__){
var s__49388__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__49388__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__49388__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__49390 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__49389 = (0);
while(true){
if((i__49389 < size__5648__auto__)){
var path = cljs.core._nth(c__5647__auto__,i__49389);
cljs.core.chunk_append(b__49390,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.app_db.path_list_item,path,cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(path,active_path),((function (i__49389,path,c__5647__auto__,size__5648__auto__,b__49390,s__49388__$2,temp__5825__auto__,watched_paths,active_path,init49366,delete_target,with_let49365){
return (function (p1__49352_SHARP_){
return cljs.core.reset_BANG_(delete_target,p1__49352_SHARP_);
});})(i__49389,path,c__5647__auto__,size__5648__auto__,b__49390,s__49388__$2,temp__5825__auto__,watched_paths,active_path,init49366,delete_target,with_let49365))
], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),path], null)));

var G__49506 = (i__49389 + (1));
i__49389 = G__49506;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__49390),bb_web_ds_tools$views$app_db$path_list_$_iter__49387(cljs.core.chunk_rest(s__49388__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__49390),null);
}
} else {
var path = cljs.core.first(s__49388__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.app_db.path_list_item,path,cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(path,active_path),((function (path,s__49388__$2,temp__5825__auto__,watched_paths,active_path,init49366,delete_target,with_let49365){
return (function (p1__49352_SHARP_){
return cljs.core.reset_BANG_(delete_target,p1__49352_SHARP_);
});})(path,s__49388__$2,temp__5825__auto__,watched_paths,active_path,init49366,delete_target,with_let49365))
], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),path], null)),bb_web_ds_tools$views$app_db$path_list_$_iter__49387(cljs.core.rest(s__49388__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(watched_paths);
})()], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-sm "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_muted)+" italic p-2")], null),"No watched paths"], null))], null)], null);
})();
return res49367;
});
/**
 * Renders the form to add a new path to watch.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.app_db.add_path_view = (function bb_web_ds_tools$views$app_db$add_path_view(){
var with_let49402 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let49402","with-let49402",-1638493409));
var temp__5829__auto___49508 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___49508 == null)){
} else {
var c__23895__auto___49510 = temp__5829__auto___49508;
if((with_let49402.generation === c__23895__auto___49510.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let49402.generation = c__23895__auto___49510.ratomGeneration);
}

var init49403 = (with_let49402.length === (0));
var new_path = ((((init49403) || (cljs.core.not(with_let49402.hasOwnProperty((0))))))?(with_let49402[(0)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1("")):(with_let49402[(0)]));
var res49404 = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.card,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"p-8 flex flex-col items-center justify-center space-y-4 bg-transparent shadow-none h-full"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-xl font-bold"], null),"Watch New Path"], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-full max-w-lg",new cljs.core.Keyword(null,"on-submit","on-submit",1227871159),(function (e){
e.preventDefault();

re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.app-db","add-watch-path","bb-web-ds-tools.views.app-db/add-watch-path",1822864858),cljs.core.deref(new_path)], null));

return cljs.core.reset_BANG_(new_path,"");
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),"app-db-new-watch-path",new cljs.core.Keyword(null,"class","class",-2030961996),(""+"block text-sm font-medium "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary)+" mb-1")], null),"App DB Path"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.input,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),"app-db-new-watch-path",new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(new_path),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__49401_SHARP_){
return cljs.core.reset_BANG_(new_path,p1__49401_SHARP_.target.value);
}),new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"Enter path e.g. [:user-input :datasets]",new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono mb-4"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"submit",new cljs.core.Keyword(null,"class","class",-2030961996),"w-full"], null),"Add Watch"], null)], null)], null);
return res49404;
});
/**
 * Renders the App DB inspector panel.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.app_db.panel = (function bb_web_ds_tools$views$app_db$panel(){
var active_path = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.app-db","active-path","bb-web-ds-tools.views.app-db/active-path",866671094)], null)));
var active_value = (cljs.core.truth_((function (){var and__5160__auto__ = active_path;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(active_path,new cljs.core.Keyword(null,"new","new",-2085437848));
} else {
return and__5160__auto__;
}
})())?cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.app-db","path-value","bb-web-ds-tools.views.app-db/path-value",1939920672),active_path], null))):null);
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.split_view,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ratio","ratio",-926560044),new cljs.core.Keyword(null,"1-3","1-3",-870297994)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.app_db.path_list], null),(((((active_path == null)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_path,new cljs.core.Keyword(null,"new","new",-2085437848)))))?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.app_db.add_path_view], null):cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.portal.portal_panel,active_value], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),active_path], null)))], null);
});

//# sourceMappingURL=bb_web_ds_tools.views.app_db.js.map
