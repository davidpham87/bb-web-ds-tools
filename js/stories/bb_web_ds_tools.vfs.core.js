var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./bb_web_ds_tools.domain.formats.js");
require("./bb_web_ds_tools.vfs.schema.js");
require("./clojure.string.js");
require("./malli.core.js");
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

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.vfs.core.js");

goog.provide('bb_web_ds_tools.vfs.core');
bb_web_ds_tools.vfs.core.default_now = (function bb_web_ds_tools$vfs$core$default_now(){
return Date.now();
});
bb_web_ds_tools.vfs.core.default_id = (function bb_web_ds_tools$vfs$core$default_id(){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid()));
});
bb_web_ds_tools.vfs.core.now_ms = (function bb_web_ds_tools$vfs$core$now_ms(opts){
var or__5162__auto__ = new cljs.core.Keyword(null,"now","now",-1650525531).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.vfs.core.default_now();
}
});
bb_web_ds_tools.vfs.core.next_id = (function bb_web_ds_tools$vfs$core$next_id(opts){
var temp__5823__auto__ = new cljs.core.Keyword(null,"id-fn","id-fn",316222798).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(temp__5823__auto__)){
var f = temp__5823__auto__;
return (f.cljs$core$IFn$_invoke$arity$0 ? f.cljs$core$IFn$_invoke$arity$0() : f.call(null));
} else {
return bb_web_ds_tools.vfs.core.default_id();
}
});
/**
 * Wraps a successful VFS transition.
 */
bb_web_ds_tools.vfs.core.ok = (function bb_web_ds_tools$vfs$core$ok(var_args){
var G__27837 = arguments.length;
switch (G__27837) {
case 1:
return bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$1 = (function (vfs){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),vfs], null);
}));

(bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$2 = (function (vfs,result){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),vfs,new cljs.core.Keyword(null,"result","result",1415092211),result], null);
}));

(bb_web_ds_tools.vfs.core.ok.cljs$lang$maxFixedArity = 2);

/**
 * Wraps a structured VFS error value.
 */
bb_web_ds_tools.vfs.core.err = (function bb_web_ds_tools$vfs$core$err(var_args){
var G__27840 = arguments.length;
switch (G__27840) {
case 2:
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2 = (function (error_type,message){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("error","type","error/type",1532272548),error_type,new cljs.core.Keyword("error","message","error/message",-502809098),message], null)], null);
}));

(bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3 = (function (error_type,message,data){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword("error","type","error/type",1532272548),error_type,new cljs.core.Keyword("error","message","error/message",-502809098),message,new cljs.core.Keyword("error","data","error/data",124580151),data], null)], null);
}));

(bb_web_ds_tools.vfs.core.err.cljs$lang$maxFixedArity = 3);

bb_web_ds_tools.vfs.core.ok_QMARK_ = (function bb_web_ds_tools$vfs$core$ok_QMARK_(res){
return cljs.core.contains_QMARK_(res,new cljs.core.Keyword(null,"ok","ok",967785236));
});
bb_web_ds_tools.vfs.core.error_QMARK_ = (function bb_web_ds_tools$vfs$core$error_QMARK_(res){
return cljs.core.contains_QMARK_(res,new cljs.core.Keyword(null,"error","error",-978969032));
});
/**
 * Normalizes a VFS path to canonical POSIX form starting with `/`, with no
 * trailing slash (except root `/`). Resolves `.` and `..` segments cleanly
 * and clamps traversal at root.
 * 
 * Returns `{:ok canonical-path}` or `{:error ...}` if invalid.
 */
bb_web_ds_tools.vfs.core.normalize_path = (function bb_web_ds_tools$vfs$core$normalize_path(raw_path){
if((!(typeof raw_path === 'string'))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","invalid-path","vfs/invalid-path",1333306370),"Path must be a string.",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),raw_path], null));
} else {
if(clojure.string.blank_QMARK_(raw_path)){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","invalid-path","vfs/invalid-path",1333306370),"Path cannot be blank.",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),raw_path], null));
} else {
if(cljs.core.truth_(cljs.core.re_find(/[\x00]/,raw_path))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","invalid-path","vfs/invalid-path",1333306370),"Path contains null character.",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),raw_path], null));
} else {
var cleaned = clojure.string.replace(clojure.string.trim(raw_path),/\\/,"/");
var resolved = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (stack,seg){
if(((clojure.string.blank_QMARK_(seg)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(".",seg)))){
return stack;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("..",seg)){
if(cljs.core.seq(stack)){
return cljs.core.pop(stack);
} else {
return stack;
}
} else {
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(stack,seg);

}
}
}),cljs.core.PersistentVector.EMPTY,clojure.string.split.cljs$core$IFn$_invoke$arity$2(cleaned,/\//));
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),((cljs.core.empty_QMARK_(resolved))?"/":(""+"/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("/",resolved))))], null);

}
}
}
});
/**
 * Splits a canonical path into its vector of non-empty path segments.
 * `"/"` -> `[]`, `"/a/b.csv"` -> `["a" "b.csv"]`.
 */
bb_web_ds_tools.vfs.core.split_path = (function bb_web_ds_tools$vfs$core$split_path(path){
if((((path == null)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("/",path)))){
return cljs.core.PersistentVector.EMPTY;
} else {
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$1(clojure.string.blank_QMARK_),clojure.string.split.cljs$core$IFn$_invoke$arity$2(path,/\//));
}
});
/**
 * Returns the parent directory path of canonical `path`, or nil for root `/`.
 */
bb_web_ds_tools.vfs.core.parent_path = (function bb_web_ds_tools$vfs$core$parent_path(path){
if(((typeof path === 'string') && (((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("/",path)) && (((clojure.string.starts_with_QMARK_(path,"/")) && ((!(clojure.string.ends_with_QMARK_(path,"/")))))))))){
var idx = clojure.string.last_index_of.cljs$core$IFn$_invoke$arity$2(path,"/");
if(cljs.core.truth_((function (){var and__5160__auto__ = idx;
if(cljs.core.truth_(and__5160__auto__)){
return (idx > (0));
} else {
return and__5160__auto__;
}
})())){
return cljs.core.subs.cljs$core$IFn$_invoke$arity$3(path,(0),idx);
} else {
return "/";
}
} else {
var segs = bb_web_ds_tools.vfs.core.split_path(path);
if(cljs.core.empty_QMARK_(segs)){
return null;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),cljs.core.count(segs))){
return "/";
} else {
return (""+"/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("/",cljs.core.pop(segs))));

}
}
}
});
/**
 * Returns the base name of canonical `path`, or `""` for root `/`.
 */
bb_web_ds_tools.vfs.core.file_name = (function bb_web_ds_tools$vfs$core$file_name(path){
var segs = bb_web_ds_tools.vfs.core.split_path(path);
if(cljs.core.empty_QMARK_(segs)){
return "";
} else {
return cljs.core.peek(segs);
}
});
/**
 * Returns ordered ancestor directory paths from `/` down to `(parent-path path)`.
 */
bb_web_ds_tools.vfs.core.ancestor_paths = (function bb_web_ds_tools$vfs$core$ancestor_paths(path){
var segs = bb_web_ds_tools.vfs.core.split_path(path);
if(cljs.core.empty_QMARK_(segs)){
return cljs.core.PersistentVector.EMPTY;
} else {
return cljs.core.vec(cljs.core.reductions.cljs$core$IFn$_invoke$arity$3((function (p,seg){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("/",p)){
return (""+"/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(seg));
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p)+"/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(seg));
}
}),"/",cljs.core.pop(segs)));
}
});
/**
 * Returns true if `candidate` is strictly inside directory `dir-path`.
 */
bb_web_ds_tools.vfs.core.descendant_path_QMARK_ = (function bb_web_ds_tools$vfs$core$descendant_path_QMARK_(dir_path,candidate){
var and__5160__auto__ = cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(dir_path,candidate);
if(and__5160__auto__){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("/",dir_path)){
return clojure.string.starts_with_QMARK_(candidate,"/");
} else {
return clojure.string.starts_with_QMARK_(candidate,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(dir_path)+"/"));
}
} else {
return and__5160__auto__;
}
});
/**
 * Returns true if `candidate` is a direct child of `dir-path`.
 */
bb_web_ds_tools.vfs.core.direct_child_QMARK_ = (function bb_web_ds_tools$vfs$core$direct_child_QMARK_(dir_path,candidate){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(dir_path,bb_web_ds_tools.vfs.core.parent_path(candidate));
});
bb_web_ds_tools.vfs.core.make_dir_entry = (function bb_web_ds_tools$vfs$core$make_dir_entry(path,ts,id){
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword("file","id","file/id",-1385257768),id,new cljs.core.Keyword("file","path","file/path",-191335748),path,new cljs.core.Keyword("file","name","file/name",1848919477),bb_web_ds_tools.vfs.core.file_name(path),new cljs.core.Keyword("file","kind","file/kind",-720413207),new cljs.core.Keyword(null,"dir","dir",1734754661),new cljs.core.Keyword("file","created-at","file/created-at",-92397056),ts,new cljs.core.Keyword("file","updated-at","file/updated-at",-1597851268),ts], null);
});
bb_web_ds_tools.vfs.core.make_workspace = (function bb_web_ds_tools$vfs$core$make_workspace(id,ws_name,description,ts,root_id){
var G__27853 = new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword("workspace","id","workspace/id",1734778271),id,new cljs.core.Keyword("workspace","name","workspace/name",-1408521004),ws_name,new cljs.core.Keyword("workspace","created-at","workspace/created-at",-1131011801),ts,new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881),ts,new cljs.core.Keyword("workspace","files","workspace/files",-1532050783),new cljs.core.PersistentArrayMap(null, 1, ["/",bb_web_ds_tools.vfs.core.make_dir_entry("/",ts,root_id)], null)], null);
if(((typeof description === 'string') && ((!(clojure.string.blank_QMARK_(description)))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__27853,new cljs.core.Keyword("workspace","description","workspace/description",-321785339),clojure.string.trim(description));
} else {
return G__27853;
}
});
/**
 * Creates an empty VFS value (optionally with an initial default workspace).
 * 
 * Opts:
 *   :default-workspace-name (string) - If provided, creates and activates this workspace.
 *   :now (int) - Epoch ms timestamp.
 *   :id-fn (fn) - 0-arg ID generator.
 */
bb_web_ds_tools.vfs.core.create_vfs = (function bb_web_ds_tools$vfs$core$create_vfs(var_args){
var G__27855 = arguments.length;
switch (G__27855) {
case 0:
return bb_web_ds_tools.vfs.core.create_vfs.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return bb_web_ds_tools.vfs.core.create_vfs.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.create_vfs.cljs$core$IFn$_invoke$arity$0 = (function (){
return bb_web_ds_tools.vfs.core.create_vfs.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.vfs.core.create_vfs.cljs$core$IFn$_invoke$arity$1 = (function (opts){
var base = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("vfs","version","vfs/version",425409501),(1),new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),cljs.core.PersistentArrayMap.EMPTY], null);
var temp__5823__auto__ = new cljs.core.Keyword(null,"default-workspace-name","default-workspace-name",-1307752057).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(temp__5823__auto__)){
var ws_name = temp__5823__auto__;
var ts = bb_web_ds_tools.vfs.core.now_ms(opts);
var ws_id = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"default-workspace-id","default-workspace-id",-1183877498).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.vfs.core.next_id(opts);
}
})();
var root_id = bb_web_ds_tools.vfs.core.next_id(opts);
var ws = bb_web_ds_tools.vfs.core.make_workspace(ws_id,ws_name,new cljs.core.Keyword(null,"default-workspace-description","default-workspace-description",-1636956892).cljs$core$IFn$_invoke$arity$1(opts),ts,root_id);
return cljs.core.assoc_in(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(base,new cljs.core.Keyword("vfs","active-workspace-id","vfs/active-workspace-id",-285781552),ws_id),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),ws_id], null),ws);
} else {
return base;
}
}));

(bb_web_ds_tools.vfs.core.create_vfs.cljs$lang$maxFixedArity = 1);

/**
 * Returns all workspaces in `vfs`, sorted by `:workspace/name`.
 */
bb_web_ds_tools.vfs.core.list_workspaces = (function bb_web_ds_tools$vfs$core$list_workspaces(vfs){
return cljs.core.vec(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(clojure.string.lower_case,new cljs.core.Keyword("workspace","name","workspace/name",-1408521004)),cljs.core.vals(new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624).cljs$core$IFn$_invoke$arity$1(vfs))));
});
/**
 * Returns the workspace map for `ws-id` (or active workspace if omitted), or nil.
 */
bb_web_ds_tools.vfs.core.get_workspace = (function bb_web_ds_tools$vfs$core$get_workspace(var_args){
var G__27865 = arguments.length;
switch (G__27865) {
case 1:
return bb_web_ds_tools.vfs.core.get_workspace.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.vfs.core.get_workspace.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.get_workspace.cljs$core$IFn$_invoke$arity$1 = (function (vfs){
var temp__5825__auto__ = new cljs.core.Keyword("vfs","active-workspace-id","vfs/active-workspace-id",-285781552).cljs$core$IFn$_invoke$arity$1(vfs);
if(cljs.core.truth_(temp__5825__auto__)){
var active_id = temp__5825__auto__;
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(vfs,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),active_id], null));
} else {
return null;
}
}));

(bb_web_ds_tools.vfs.core.get_workspace.cljs$core$IFn$_invoke$arity$2 = (function (vfs,ws_id){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(vfs,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),ws_id], null));
}));

(bb_web_ds_tools.vfs.core.get_workspace.cljs$lang$maxFixedArity = 2);

/**
 * Returns the active workspace ID, or nil.
 */
bb_web_ds_tools.vfs.core.active_workspace_id = (function bb_web_ds_tools$vfs$core$active_workspace_id(vfs){
return new cljs.core.Keyword("vfs","active-workspace-id","vfs/active-workspace-id",-285781552).cljs$core$IFn$_invoke$arity$1(vfs);
});
bb_web_ds_tools.vfs.core.resolve_ws_id = (function bb_web_ds_tools$vfs$core$resolve_ws_id(vfs,opts){
var or__5162__auto__ = new cljs.core.Keyword(null,"workspace-id","workspace-id",-196897435).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword("vfs","active-workspace-id","vfs/active-workspace-id",-285781552).cljs$core$IFn$_invoke$arity$1(vfs);
}
});
/**
 * Creates a new isolated workspace and (by default) switches to it.
 * 
 * Args:
 *   vfs (map)
 *   ws-name (string)
 *   opts (map, optional): :description, :switch? (default true), :workspace-id, :now, :id-fn.
 * 
 * Returns `{:ok new-vfs :result workspace}` or `{:error ...}`.
 */
bb_web_ds_tools.vfs.core.create_workspace = (function bb_web_ds_tools$vfs$core$create_workspace(var_args){
var G__27871 = arguments.length;
switch (G__27871) {
case 2:
return bb_web_ds_tools.vfs.core.create_workspace.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return bb_web_ds_tools.vfs.core.create_workspace.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.create_workspace.cljs$core$IFn$_invoke$arity$2 = (function (vfs,ws_name){
return bb_web_ds_tools.vfs.core.create_workspace.cljs$core$IFn$_invoke$arity$3(vfs,ws_name,cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.vfs.core.create_workspace.cljs$core$IFn$_invoke$arity$3 = (function (vfs,ws_name,opts){
var trimmed = ((typeof ws_name === 'string')?clojure.string.trim(ws_name):null);
if(clojure.string.blank_QMARK_(trimmed)){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","invalid-workspace-name","vfs/invalid-workspace-name",-582293621),"Workspace name cannot be blank.");
} else {
var ts = bb_web_ds_tools.vfs.core.now_ms(opts);
var ws_id = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"workspace-id","workspace-id",-196897435).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.vfs.core.next_id(opts);
}
})();
var root_id = bb_web_ds_tools.vfs.core.next_id(opts);
var ws = bb_web_ds_tools.vfs.core.make_workspace(ws_id,trimmed,new cljs.core.Keyword(null,"description","description",-1428560544).cljs$core$IFn$_invoke$arity$1(opts),ts,root_id);
var switch_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(opts,new cljs.core.Keyword(null,"switch?","switch?",-530884569),true);
var vfs_SINGLEQUOTE_ = (function (){var G__27876 = cljs.core.assoc_in(vfs,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),ws_id], null),ws);
if(cljs.core.truth_((function (){var or__5162__auto__ = switch_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (new cljs.core.Keyword("vfs","active-workspace-id","vfs/active-workspace-id",-285781552).cljs$core$IFn$_invoke$arity$1(vfs) == null);
}
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__27876,new cljs.core.Keyword("vfs","active-workspace-id","vfs/active-workspace-id",-285781552),ws_id);
} else {
return G__27876;
}
})();
return bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$2(vfs_SINGLEQUOTE_,ws);

}
}));

(bb_web_ds_tools.vfs.core.create_workspace.cljs$lang$maxFixedArity = 3);

/**
 * Switches the active workspace to `ws-id`. Each workspace sees strictly its own files.
 */
bb_web_ds_tools.vfs.core.switch_workspace = (function bb_web_ds_tools$vfs$core$switch_workspace(vfs,ws_id){
if(cljs.core.contains_QMARK_(new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624).cljs$core$IFn$_invoke$arity$1(vfs),ws_id)){
return bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$2(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(vfs,new cljs.core.Keyword("vfs","active-workspace-id","vfs/active-workspace-id",-285781552),ws_id),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(vfs,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),ws_id], null)));
} else {
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","workspace-not-found","vfs/workspace-not-found",-1800067617),(""+"Workspace not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ws_id)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"workspace-id","workspace-id",-196897435),ws_id], null));
}
});
/**
 * Renames workspace `ws-id` to `new-name`.
 */
bb_web_ds_tools.vfs.core.rename_workspace = (function bb_web_ds_tools$vfs$core$rename_workspace(var_args){
var G__27881 = arguments.length;
switch (G__27881) {
case 3:
return bb_web_ds_tools.vfs.core.rename_workspace.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return bb_web_ds_tools.vfs.core.rename_workspace.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.rename_workspace.cljs$core$IFn$_invoke$arity$3 = (function (vfs,ws_id,new_name){
return bb_web_ds_tools.vfs.core.rename_workspace.cljs$core$IFn$_invoke$arity$4(vfs,ws_id,new_name,cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.vfs.core.rename_workspace.cljs$core$IFn$_invoke$arity$4 = (function (vfs,ws_id,new_name,opts){
var trimmed = ((typeof new_name === 'string')?clojure.string.trim(new_name):null);
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624).cljs$core$IFn$_invoke$arity$1(vfs),ws_id)))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","workspace-not-found","vfs/workspace-not-found",-1800067617),(""+"Workspace not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ws_id)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"workspace-id","workspace-id",-196897435),ws_id], null));
} else {
if(clojure.string.blank_QMARK_(trimmed)){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","invalid-workspace-name","vfs/invalid-workspace-name",-582293621),"Workspace name cannot be blank.");
} else {
var ts = bb_web_ds_tools.vfs.core.now_ms(opts);
var vfs_SINGLEQUOTE_ = cljs.core.update_in.cljs$core$IFn$_invoke$arity$variadic(vfs,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),ws_id], null),cljs.core.assoc,new cljs.core.Keyword("workspace","name","workspace/name",-1408521004),trimmed,new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ts], 0));
return bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$2(vfs_SINGLEQUOTE_,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(vfs_SINGLEQUOTE_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),ws_id], null)));

}
}
}));

(bb_web_ds_tools.vfs.core.rename_workspace.cljs$lang$maxFixedArity = 4);

/**
 * Deletes workspace `ws-id` and all of its isolated files. If it was active,
 * switches active workspace to the first remaining workspace (or dissocs it).
 */
bb_web_ds_tools.vfs.core.delete_workspace = (function bb_web_ds_tools$vfs$core$delete_workspace(vfs,ws_id){
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624).cljs$core$IFn$_invoke$arity$1(vfs),ws_id)))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","workspace-not-found","vfs/workspace-not-found",-1800067617),(""+"Workspace not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ws_id)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"workspace-id","workspace-id",-196897435),ws_id], null));
} else {
var vfs_SINGLEQUOTE_ = cljs.core.update.cljs$core$IFn$_invoke$arity$4(vfs,new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),cljs.core.dissoc,ws_id);
var vfs_SINGLEQUOTE__SINGLEQUOTE_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ws_id,new cljs.core.Keyword("vfs","active-workspace-id","vfs/active-workspace-id",-285781552).cljs$core$IFn$_invoke$arity$1(vfs_SINGLEQUOTE_)))?(function (){var temp__5823__auto__ = cljs.core.first(bb_web_ds_tools.vfs.core.list_workspaces(vfs_SINGLEQUOTE_));
if(cljs.core.truth_(temp__5823__auto__)){
var next_ws = temp__5823__auto__;
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(vfs_SINGLEQUOTE_,new cljs.core.Keyword("vfs","active-workspace-id","vfs/active-workspace-id",-285781552),new cljs.core.Keyword("workspace","id","workspace/id",1734778271).cljs$core$IFn$_invoke$arity$1(next_ws));
} else {
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(vfs_SINGLEQUOTE_,new cljs.core.Keyword("vfs","active-workspace-id","vfs/active-workspace-id",-285781552));
}
})():vfs_SINGLEQUOTE_);
return bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$2(vfs_SINGLEQUOTE__SINGLEQUOTE_,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"deleted-workspace-id","deleted-workspace-id",374343751),ws_id], null));
}
});
/**
 * Returns the isolated `{path -> entry}` map for `ws-id` (or active workspace).
 */
bb_web_ds_tools.vfs.core.workspace_files = (function bb_web_ds_tools$vfs$core$workspace_files(var_args){
var G__27893 = arguments.length;
switch (G__27893) {
case 1:
return bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$1 = (function (vfs){
return bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$2(vfs,new cljs.core.Keyword("vfs","active-workspace-id","vfs/active-workspace-id",-285781552).cljs$core$IFn$_invoke$arity$1(vfs));
}));

(bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$2 = (function (vfs,ws_id){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(vfs,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),ws_id,new cljs.core.Keyword("workspace","files","workspace/files",-1532050783)], null),cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.vfs.core.workspace_files.cljs$lang$maxFixedArity = 2);

bb_web_ds_tools.vfs.core.ensure_parent_dirs = (function bb_web_ds_tools$vfs$core$ensure_parent_dirs(files,path,ts,opts){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,anc){
var temp__5823__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(acc,anc);
if(cljs.core.truth_(temp__5823__auto__)){
var existing = temp__5823__auto__;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(existing))){
return acc;
} else {
return cljs.core.reduced(bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","not-a-directory","vfs/not-a-directory",242871759),(""+"Ancestor path is a file, not a directory: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(anc)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),anc], null)));
}
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,anc,bb_web_ds_tools.vfs.core.make_dir_entry(anc,ts,bb_web_ds_tools.vfs.core.next_id(opts)));
}
}),files,bb_web_ds_tools.vfs.core.ancestor_paths(path));
});
/**
 * Creates a directory at `raw-path` inside the target workspace.
 * Opts: :workspace-id, :parents? (default true), :now, :id-fn.
 */
bb_web_ds_tools.vfs.core.mkdir = (function bb_web_ds_tools$vfs$core$mkdir(var_args){
var G__27898 = arguments.length;
switch (G__27898) {
case 2:
return bb_web_ds_tools.vfs.core.mkdir.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return bb_web_ds_tools.vfs.core.mkdir.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.mkdir.cljs$core$IFn$_invoke$arity$2 = (function (vfs,raw_path){
return bb_web_ds_tools.vfs.core.mkdir.cljs$core$IFn$_invoke$arity$3(vfs,raw_path,cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.vfs.core.mkdir.cljs$core$IFn$_invoke$arity$3 = (function (vfs,raw_path,opts){
var ws_id = bb_web_ds_tools.vfs.core.resolve_ws_id(vfs,opts);
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624).cljs$core$IFn$_invoke$arity$1(vfs),ws_id)))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","workspace-not-found","vfs/workspace-not-found",-1800067617),(""+"Workspace not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ws_id)));
} else {
var norm = bb_web_ds_tools.vfs.core.normalize_path(raw_path);
if(bb_web_ds_tools.vfs.core.error_QMARK_(norm)){
return norm;
} else {
var path = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(norm);
var files = bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$2(vfs,ws_id);
var existing = cljs.core.get.cljs$core$IFn$_invoke$arity$2(files,path);
var parents_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(opts,new cljs.core.Keyword(null,"parents?","parents?",-400012441),true);
var ts = bb_web_ds_tools.vfs.core.now_ms(opts);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("/",path)){
return bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$2(vfs,cljs.core.get.cljs$core$IFn$_invoke$arity$2(files,"/"));
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = existing;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(existing));
} else {
return and__5160__auto__;
}
})())){
if(cljs.core.truth_(parents_QMARK_)){
return bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$2(vfs,existing);
} else {
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","already-exists","vfs/already-exists",1813231840),(""+"Directory already exists: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),path], null));
}
} else {
if(cljs.core.truth_(existing)){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","already-exists","vfs/already-exists",1813231840),(""+"A file already exists at path: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),path], null));
} else {
var parent = bb_web_ds_tools.vfs.core.parent_path(path);
var parent_entry = cljs.core.get.cljs$core$IFn$_invoke$arity$2(files,parent);
if(((cljs.core.not(parents_QMARK_)) && ((parent_entry == null)))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","parent-not-found","vfs/parent-not-found",450955403),(""+"Parent directory does not exist: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(parent)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),parent], null));
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = parent_entry;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(parent_entry));
} else {
return and__5160__auto__;
}
})())){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","not-a-directory","vfs/not-a-directory",242871759),(""+"Parent path is not a directory: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(parent)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),parent], null));
} else {
var files_with_parents = (cljs.core.truth_(parents_QMARK_)?bb_web_ds_tools.vfs.core.ensure_parent_dirs(files,path,ts,opts):files);
if(bb_web_ds_tools.vfs.core.error_QMARK_(files_with_parents)){
return files_with_parents;
} else {
var dir_entry = bb_web_ds_tools.vfs.core.make_dir_entry(path,ts,bb_web_ds_tools.vfs.core.next_id(opts));
var files_SINGLEQUOTE_ = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(files_with_parents,path,dir_entry);
var vfs_SINGLEQUOTE_ = cljs.core.assoc_in(cljs.core.assoc_in(vfs,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),ws_id,new cljs.core.Keyword("workspace","files","workspace/files",-1532050783)], null),files_SINGLEQUOTE_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),ws_id,new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881)], null),ts);
return bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$2(vfs_SINGLEQUOTE_,dir_entry);
}

}
}

}
}
}
}
}
}));

(bb_web_ds_tools.vfs.core.mkdir.cljs$lang$maxFixedArity = 3);

/**
 * Creates or updates a file at `raw-path` in the target workspace.
 * Automatically creates missing parent directories when `:parents?` is true (default).
 * Tracks `:file/rev` monotonically on updates and infers `:file/format` / `:file/mime`
 * from the filename via `bb-web-ds-tools.domain.formats`.
 * 
 * Opts: :workspace-id, :parents? (default true), :mime, :format, :metadata, :now, :id-fn.
 */
bb_web_ds_tools.vfs.core.write_file = (function bb_web_ds_tools$vfs$core$write_file(var_args){
var G__27913 = arguments.length;
switch (G__27913) {
case 3:
return bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$3 = (function (vfs,raw_path,content){
return bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$4(vfs,raw_path,content,cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$4 = (function (vfs,raw_path,content,opts){
var ws_id = bb_web_ds_tools.vfs.core.resolve_ws_id(vfs,opts);
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624).cljs$core$IFn$_invoke$arity$1(vfs),ws_id)))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","workspace-not-found","vfs/workspace-not-found",-1800067617),(""+"Workspace not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ws_id)));
} else {
if((!(typeof content === 'string'))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","invalid-content","vfs/invalid-content",-1701994140),"File content must be a string.");
} else {
var norm = bb_web_ds_tools.vfs.core.normalize_path(raw_path);
if(bb_web_ds_tools.vfs.core.error_QMARK_(norm)){
return norm;
} else {
var path = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(norm);
var files = bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$2(vfs,ws_id);
var existing = cljs.core.get.cljs$core$IFn$_invoke$arity$2(files,path);
var parents_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(opts,new cljs.core.Keyword(null,"parents?","parents?",-400012441),true);
var ts = bb_web_ds_tools.vfs.core.now_ms(opts);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("/",path)){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","is-a-directory","vfs/is-a-directory",-662708945),"Cannot write file content to root directory `/`.");
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = existing;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(existing));
} else {
return and__5160__auto__;
}
})())){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","is-a-directory","vfs/is-a-directory",-662708945),(""+"Path is a directory: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),path], null));
} else {
var parent = bb_web_ds_tools.vfs.core.parent_path(path);
var parent_entry = cljs.core.get.cljs$core$IFn$_invoke$arity$2(files,parent);
if(((cljs.core.not(parents_QMARK_)) && ((parent_entry == null)))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","parent-not-found","vfs/parent-not-found",450955403),(""+"Parent directory does not exist: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(parent)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),parent], null));
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = parent_entry;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(parent_entry));
} else {
return and__5160__auto__;
}
})())){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","not-a-directory","vfs/not-a-directory",242871759),(""+"Parent path is not a directory: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(parent)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),parent], null));
} else {
var files_with_parents = (cljs.core.truth_(parents_QMARK_)?bb_web_ds_tools.vfs.core.ensure_parent_dirs(files,path,ts,opts):files);
if(bb_web_ds_tools.vfs.core.error_QMARK_(files_with_parents)){
return files_with_parents;
} else {
var fname = bb_web_ds_tools.vfs.core.file_name(path);
var fmt = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"format","format",-1306924766).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2(fname,new cljs.core.Keyword(null,"text","text",-1790561697));
}
})();
var mime = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"mime","mime",-1846414642).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.domain.formats.mime_type(fmt);
}
})();
var entry = (function (){var G__27926 = cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword("file","created-at","file/created-at",-92397056),new cljs.core.Keyword("file","content","file/content",12680964),new cljs.core.Keyword("file","kind","file/kind",-720413207),new cljs.core.Keyword("file","mime","file/mime",-1845367478),new cljs.core.Keyword("file","format","file/format",-1320554930),new cljs.core.Keyword("file","rev","file/rev",20037202),new cljs.core.Keyword("file","name","file/name",1848919477),new cljs.core.Keyword("file","id","file/id",-1385257768),new cljs.core.Keyword("file","updated-at","file/updated-at",-1597851268),new cljs.core.Keyword("file","path","file/path",-191335748)],[(function (){var or__5162__auto__ = new cljs.core.Keyword("file","created-at","file/created-at",-92397056).cljs$core$IFn$_invoke$arity$1(existing);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return ts;
}
})(),content,new cljs.core.Keyword(null,"file","file",-1269645878),mime,fmt,((function (){var or__5162__auto__ = new cljs.core.Keyword("file","rev","file/rev",20037202).cljs$core$IFn$_invoke$arity$1(existing);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (0);
}
})() + (1)),fname,(function (){var or__5162__auto__ = new cljs.core.Keyword("file","id","file/id",-1385257768).cljs$core$IFn$_invoke$arity$1(existing);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.vfs.core.next_id(opts);
}
})(),ts,path]);
var G__27926__$1 = ((cljs.core.seq(new cljs.core.Keyword(null,"metadata","metadata",1799301597).cljs$core$IFn$_invoke$arity$1(opts)))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__27926,new cljs.core.Keyword("file","metadata","file/metadata",1804548441),new cljs.core.Keyword(null,"metadata","metadata",1799301597).cljs$core$IFn$_invoke$arity$1(opts)):G__27926);
if((((new cljs.core.Keyword(null,"metadata","metadata",1799301597).cljs$core$IFn$_invoke$arity$1(opts) == null)) && (cljs.core.seq(new cljs.core.Keyword("file","metadata","file/metadata",1804548441).cljs$core$IFn$_invoke$arity$1(existing))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__27926__$1,new cljs.core.Keyword("file","metadata","file/metadata",1804548441),new cljs.core.Keyword("file","metadata","file/metadata",1804548441).cljs$core$IFn$_invoke$arity$1(existing));
} else {
return G__27926__$1;
}
})();
var files_SINGLEQUOTE_ = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(files_with_parents,path,entry);
var vfs_SINGLEQUOTE_ = cljs.core.assoc_in(cljs.core.assoc_in(vfs,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),ws_id,new cljs.core.Keyword("workspace","files","workspace/files",-1532050783)], null),files_SINGLEQUOTE_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),ws_id,new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881)], null),ts);
return bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$2(vfs_SINGLEQUOTE_,entry);
}

}
}

}
}
}

}
}
}));

(bb_web_ds_tools.vfs.core.write_file.cljs$lang$maxFixedArity = 4);

/**
 * Returns `{:ok entry}` for `raw-path` (file or dir) in the target workspace, or `{:error ...}`.
 */
bb_web_ds_tools.vfs.core.stat = (function bb_web_ds_tools$vfs$core$stat(var_args){
var G__27937 = arguments.length;
switch (G__27937) {
case 2:
return bb_web_ds_tools.vfs.core.stat.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return bb_web_ds_tools.vfs.core.stat.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.stat.cljs$core$IFn$_invoke$arity$2 = (function (vfs,raw_path){
return bb_web_ds_tools.vfs.core.stat.cljs$core$IFn$_invoke$arity$3(vfs,raw_path,cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.vfs.core.stat.cljs$core$IFn$_invoke$arity$3 = (function (vfs,raw_path,opts){
var ws_id = bb_web_ds_tools.vfs.core.resolve_ws_id(vfs,opts);
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624).cljs$core$IFn$_invoke$arity$1(vfs),ws_id)))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","workspace-not-found","vfs/workspace-not-found",-1800067617),(""+"Workspace not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ws_id)));
} else {
var norm = bb_web_ds_tools.vfs.core.normalize_path(raw_path);
if(bb_web_ds_tools.vfs.core.error_QMARK_(norm)){
return norm;
} else {
var path = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(norm);
var temp__5823__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$2(vfs,ws_id),path);
if(cljs.core.truth_(temp__5823__auto__)){
var entry = temp__5823__auto__;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),entry], null);
} else {
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","not-found","vfs/not-found",-629192553),(""+"Path not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),path,new cljs.core.Keyword(null,"workspace-id","workspace-id",-196897435),ws_id], null));
}
}
}
}));

(bb_web_ds_tools.vfs.core.stat.cljs$lang$maxFixedArity = 3);

/**
 * Reads a file entry at `raw-path` in the target workspace. Returns `{:ok entry}` or `{:error ...}`.
 */
bb_web_ds_tools.vfs.core.read_file = (function bb_web_ds_tools$vfs$core$read_file(var_args){
var G__27945 = arguments.length;
switch (G__27945) {
case 2:
return bb_web_ds_tools.vfs.core.read_file.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return bb_web_ds_tools.vfs.core.read_file.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.read_file.cljs$core$IFn$_invoke$arity$2 = (function (vfs,raw_path){
return bb_web_ds_tools.vfs.core.read_file.cljs$core$IFn$_invoke$arity$3(vfs,raw_path,cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.vfs.core.read_file.cljs$core$IFn$_invoke$arity$3 = (function (vfs,raw_path,opts){
var res = bb_web_ds_tools.vfs.core.stat.cljs$core$IFn$_invoke$arity$3(vfs,raw_path,opts);
if(bb_web_ds_tools.vfs.core.error_QMARK_(res)){
return res;
} else {
var entry = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(entry))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),entry], null);
} else {
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","is-a-directory","vfs/is-a-directory",-662708945),(""+"Path is a directory, not a file: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry))),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry)], null));
}
}
}));

(bb_web_ds_tools.vfs.core.read_file.cljs$lang$maxFixedArity = 3);

/**
 * Lists direct children of directory `raw-path` (default `/`), sorted dirs-first then name.
 * Returns `{:ok [entry ...]}` or `{:error ...}`.
 */
bb_web_ds_tools.vfs.core.list_dir = (function bb_web_ds_tools$vfs$core$list_dir(var_args){
var G__27954 = arguments.length;
switch (G__27954) {
case 1:
return bb_web_ds_tools.vfs.core.list_dir.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.vfs.core.list_dir.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return bb_web_ds_tools.vfs.core.list_dir.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.list_dir.cljs$core$IFn$_invoke$arity$1 = (function (vfs){
return bb_web_ds_tools.vfs.core.list_dir.cljs$core$IFn$_invoke$arity$3(vfs,"/",cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.vfs.core.list_dir.cljs$core$IFn$_invoke$arity$2 = (function (vfs,raw_path){
return bb_web_ds_tools.vfs.core.list_dir.cljs$core$IFn$_invoke$arity$3(vfs,raw_path,cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.vfs.core.list_dir.cljs$core$IFn$_invoke$arity$3 = (function (vfs,raw_path,opts){
var ws_id = bb_web_ds_tools.vfs.core.resolve_ws_id(vfs,opts);
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624).cljs$core$IFn$_invoke$arity$1(vfs),ws_id)))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","workspace-not-found","vfs/workspace-not-found",-1800067617),(""+"Workspace not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ws_id)));
} else {
var norm = bb_web_ds_tools.vfs.core.normalize_path(raw_path);
if(bb_web_ds_tools.vfs.core.error_QMARK_(norm)){
return norm;
} else {
var dir_path = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(norm);
var files = bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$2(vfs,ws_id);
var entry = cljs.core.get.cljs$core$IFn$_invoke$arity$2(files,dir_path);
if((entry == null)){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","not-found","vfs/not-found",-629192553),(""+"Directory not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(dir_path)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),dir_path], null));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(entry))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","not-a-directory","vfs/not-a-directory",242871759),(""+"Not a directory: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(dir_path)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),dir_path], null));
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),cljs.core.vec(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (e){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(e)))?(0):(1)),clojure.string.lower_case(new cljs.core.Keyword("file","name","file/name",1848919477).cljs$core$IFn$_invoke$arity$1(e))], null);
}),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__27952_SHARP_){
return bb_web_ds_tools.vfs.core.direct_child_QMARK_(dir_path,new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(p1__27952_SHARP_));
}),cljs.core.vals(files))))], null);

}
}
}
}
}));

(bb_web_ds_tools.vfs.core.list_dir.cljs$lang$maxFixedArity = 3);

/**
 * Deletes a file or directory at `raw-path`.
 * Opts: :workspace-id, :recursive? (default true), :now.
 */
bb_web_ds_tools.vfs.core.delete_entry = (function bb_web_ds_tools$vfs$core$delete_entry(var_args){
var G__27970 = arguments.length;
switch (G__27970) {
case 2:
return bb_web_ds_tools.vfs.core.delete_entry.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return bb_web_ds_tools.vfs.core.delete_entry.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.delete_entry.cljs$core$IFn$_invoke$arity$2 = (function (vfs,raw_path){
return bb_web_ds_tools.vfs.core.delete_entry.cljs$core$IFn$_invoke$arity$3(vfs,raw_path,cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.vfs.core.delete_entry.cljs$core$IFn$_invoke$arity$3 = (function (vfs,raw_path,opts){
var ws_id = bb_web_ds_tools.vfs.core.resolve_ws_id(vfs,opts);
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624).cljs$core$IFn$_invoke$arity$1(vfs),ws_id)))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","workspace-not-found","vfs/workspace-not-found",-1800067617),(""+"Workspace not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ws_id)));
} else {
var norm = bb_web_ds_tools.vfs.core.normalize_path(raw_path);
if(bb_web_ds_tools.vfs.core.error_QMARK_(norm)){
return norm;
} else {
var path = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(norm);
var files = bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$2(vfs,ws_id);
var entry = cljs.core.get.cljs$core$IFn$_invoke$arity$2(files,path);
var recursive_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(opts,new cljs.core.Keyword(null,"recursive?","recursive?",1340075244),true);
var ts = bb_web_ds_tools.vfs.core.now_ms(opts);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("/",path)){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","cannot-delete-root","vfs/cannot-delete-root",2048219270),"Cannot delete root directory `/`.");
} else {
if((entry == null)){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","not-found","vfs/not-found",-629192553),(""+"Path not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),path], null));
} else {
var descendants = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.filter.cljs$core$IFn$_invoke$arity$1((function (p1__27967_SHARP_){
return bb_web_ds_tools.vfs.core.descendant_path_QMARK_(path,p1__27967_SHARP_);
})),cljs.core.keys(files));
if(((cljs.core.seq(descendants)) && (cljs.core.not(recursive_QMARK_)))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","directory-not-empty","vfs/directory-not-empty",-247986994),(""+"Directory is not empty: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),path], null));
} else {
var to_remove = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(descendants,path);
var files_SINGLEQUOTE_ = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc,files,to_remove);
var vfs_SINGLEQUOTE_ = cljs.core.assoc_in(cljs.core.assoc_in(vfs,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),ws_id,new cljs.core.Keyword("workspace","files","workspace/files",-1532050783)], null),files_SINGLEQUOTE_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),ws_id,new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881)], null),ts);
return bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$2(vfs_SINGLEQUOTE_,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"deleted-paths","deleted-paths",310861906),to_remove], null));
}

}
}
}
}
}));

(bb_web_ds_tools.vfs.core.delete_entry.cljs$lang$maxFixedArity = 3);

bb_web_ds_tools.vfs.core.remap_path = (function bb_web_ds_tools$vfs$core$remap_path(old_root,new_root,p){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(p,old_root)){
return new_root;
} else {
var suffix = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(p,cljs.core.count(old_root));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("/",new_root)){
return suffix;
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new_root)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(suffix));
}
}
});
/**
 * Moves or renames a file or directory (including its entire subtree) from `from-raw`
 * to `to-raw` within the same workspace.
 */
bb_web_ds_tools.vfs.core.move_entry = (function bb_web_ds_tools$vfs$core$move_entry(var_args){
var G__27985 = arguments.length;
switch (G__27985) {
case 3:
return bb_web_ds_tools.vfs.core.move_entry.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return bb_web_ds_tools.vfs.core.move_entry.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.move_entry.cljs$core$IFn$_invoke$arity$3 = (function (vfs,from_raw,to_raw){
return bb_web_ds_tools.vfs.core.move_entry.cljs$core$IFn$_invoke$arity$4(vfs,from_raw,to_raw,cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.vfs.core.move_entry.cljs$core$IFn$_invoke$arity$4 = (function (vfs,from_raw,to_raw,opts){
var ws_id = bb_web_ds_tools.vfs.core.resolve_ws_id(vfs,opts);
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624).cljs$core$IFn$_invoke$arity$1(vfs),ws_id)))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","workspace-not-found","vfs/workspace-not-found",-1800067617),(""+"Workspace not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ws_id)));
} else {
var norm_from = bb_web_ds_tools.vfs.core.normalize_path(from_raw);
var norm_to = bb_web_ds_tools.vfs.core.normalize_path(to_raw);
if(bb_web_ds_tools.vfs.core.error_QMARK_(norm_from)){
return norm_from;
} else {
if(bb_web_ds_tools.vfs.core.error_QMARK_(norm_to)){
return norm_to;
} else {
var src = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(norm_from);
var dst = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(norm_to);
var files = bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$2(vfs,ws_id);
var entry = cljs.core.get.cljs$core$IFn$_invoke$arity$2(files,src);
var ts = bb_web_ds_tools.vfs.core.now_ms(opts);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("/",src)){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","cannot-move-root","vfs/cannot-move-root",-473223410),"Cannot move root directory `/`.");
} else {
if((entry == null)){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","not-found","vfs/not-found",-629192553),(""+"Source path not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(src)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),src], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(src,dst)){
return bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$2(vfs,entry);
} else {
if(bb_web_ds_tools.vfs.core.descendant_path_QMARK_(src,dst)){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","invalid-move","vfs/invalid-move",1185975822),(""+"Cannot move directory into itself: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(src)+" -> "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst)));
} else {
if(cljs.core.contains_QMARK_(files,dst)){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","already-exists","vfs/already-exists",1813231840),(""+"Destination already exists: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),dst], null));
} else {
var files_with_parents = bb_web_ds_tools.vfs.core.ensure_parent_dirs(files,dst,ts,opts);
if(bb_web_ds_tools.vfs.core.error_QMARK_(files_with_parents)){
return files_with_parents;
} else {
var affected = cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [src], null),cljs.core.filter.cljs$core$IFn$_invoke$arity$1((function (p1__27979_SHARP_){
return bb_web_ds_tools.vfs.core.descendant_path_QMARK_(src,p1__27979_SHARP_);
})),cljs.core.keys(files));
var cleaned = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc,files_with_parents,affected);
var moved = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,old_p){
var new_p = bb_web_ds_tools.vfs.core.remap_path(src,dst,old_p);
var fname = bb_web_ds_tools.vfs.core.file_name(new_p);
var item = cljs.core.get.cljs$core$IFn$_invoke$arity$2(files,old_p);
var fmt = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(item)))?bb_web_ds_tools.domain.formats.format_from_filename.cljs$core$IFn$_invoke$arity$2(fname,new cljs.core.Keyword("file","format","file/format",-1320554930).cljs$core$IFn$_invoke$arity$2(item,new cljs.core.Keyword(null,"text","text",-1790561697))):null);
var item_SINGLEQUOTE_ = (function (){var G__28000 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(item,new cljs.core.Keyword("file","path","file/path",-191335748),new_p,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword("file","name","file/name",1848919477),fname,new cljs.core.Keyword("file","updated-at","file/updated-at",-1597851268),ts], 0));
if(cljs.core.truth_(fmt)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(G__28000,new cljs.core.Keyword("file","format","file/format",-1320554930),fmt,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword("file","mime","file/mime",-1845367478),bb_web_ds_tools.domain.formats.mime_type(fmt)], 0));
} else {
return G__28000;
}
})();
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,new_p,item_SINGLEQUOTE_);
}),cleaned,affected);
var vfs_SINGLEQUOTE_ = cljs.core.assoc_in(cljs.core.assoc_in(vfs,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),ws_id,new cljs.core.Keyword("workspace","files","workspace/files",-1532050783)], null),moved),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),ws_id,new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881)], null),ts);
return bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$2(vfs_SINGLEQUOTE_,cljs.core.get.cljs$core$IFn$_invoke$arity$2(moved,dst));
}

}
}
}
}
}

}
}
}
}));

(bb_web_ds_tools.vfs.core.move_entry.cljs$lang$maxFixedArity = 4);

/**
 * Copies a file or directory subtree from `from-raw` to `to-raw`.
 * Supports cross-workspace copy via `:from-workspace-id` and `:to-workspace-id`.
 */
bb_web_ds_tools.vfs.core.copy_entry = (function bb_web_ds_tools$vfs$core$copy_entry(var_args){
var G__28022 = arguments.length;
switch (G__28022) {
case 3:
return bb_web_ds_tools.vfs.core.copy_entry.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return bb_web_ds_tools.vfs.core.copy_entry.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.copy_entry.cljs$core$IFn$_invoke$arity$3 = (function (vfs,from_raw,to_raw){
return bb_web_ds_tools.vfs.core.copy_entry.cljs$core$IFn$_invoke$arity$4(vfs,from_raw,to_raw,cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.vfs.core.copy_entry.cljs$core$IFn$_invoke$arity$4 = (function (vfs,from_raw,to_raw,opts){
var from_ws = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"from-workspace-id","from-workspace-id",1932538389).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.vfs.core.resolve_ws_id(vfs,opts);
}
})();
var to_ws = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"to-workspace-id","to-workspace-id",-946479944).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.vfs.core.resolve_ws_id(vfs,opts);
}
})();
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624).cljs$core$IFn$_invoke$arity$1(vfs),from_ws)))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","workspace-not-found","vfs/workspace-not-found",-1800067617),(""+"Source workspace not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(from_ws)));
} else {
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624).cljs$core$IFn$_invoke$arity$1(vfs),to_ws)))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","workspace-not-found","vfs/workspace-not-found",-1800067617),(""+"Destination workspace not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(to_ws)));
} else {
var norm_from = bb_web_ds_tools.vfs.core.normalize_path(from_raw);
var norm_to = bb_web_ds_tools.vfs.core.normalize_path(to_raw);
if(bb_web_ds_tools.vfs.core.error_QMARK_(norm_from)){
return norm_from;
} else {
if(bb_web_ds_tools.vfs.core.error_QMARK_(norm_to)){
return norm_to;
} else {
var src = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(norm_from);
var dst = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(norm_to);
var src_files = bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$2(vfs,from_ws);
var dst_files = bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$2(vfs,to_ws);
var entry = cljs.core.get.cljs$core$IFn$_invoke$arity$2(src_files,src);
var ts = bb_web_ds_tools.vfs.core.now_ms(opts);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("/",src)){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","invalid-copy","vfs/invalid-copy",-1445356485),"Cannot copy root directory `/`.");
} else {
if((entry == null)){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","not-found","vfs/not-found",-629192553),(""+"Source path not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(src)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),src], null));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(from_ws,to_ws)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(src,dst)) || (bb_web_ds_tools.vfs.core.descendant_path_QMARK_(src,dst)))))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","invalid-copy","vfs/invalid-copy",-1445356485),(""+"Cannot copy into itself: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(src)+" -> "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst)));
} else {
if(((cljs.core.contains_QMARK_(dst_files,dst)) && (cljs.core.not(new cljs.core.Keyword(null,"overwrite?","overwrite?",544824547).cljs$core$IFn$_invoke$arity$1(opts))))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","already-exists","vfs/already-exists",1813231840),(""+"Destination already exists: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst)),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),dst], null));
} else {
var dst_with_parents = bb_web_ds_tools.vfs.core.ensure_parent_dirs(dst_files,dst,ts,opts);
if(bb_web_ds_tools.vfs.core.error_QMARK_(dst_with_parents)){
return dst_with_parents;
} else {
var affected = cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [src], null),cljs.core.filter.cljs$core$IFn$_invoke$arity$1((function (p1__28014_SHARP_){
return bb_web_ds_tools.vfs.core.descendant_path_QMARK_(src,p1__28014_SHARP_);
})),cljs.core.keys(src_files));
var copied = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,old_p){
var new_p = bb_web_ds_tools.vfs.core.remap_path(src,dst,old_p);
var fname = bb_web_ds_tools.vfs.core.file_name(new_p);
var item = cljs.core.get.cljs$core$IFn$_invoke$arity$2(src_files,old_p);
var item_SINGLEQUOTE_ = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(item,new cljs.core.Keyword("file","id","file/id",-1385257768),bb_web_ds_tools.vfs.core.next_id(opts),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword("file","path","file/path",-191335748),new_p,new cljs.core.Keyword("file","name","file/name",1848919477),fname,new cljs.core.Keyword("file","created-at","file/created-at",-92397056),ts,new cljs.core.Keyword("file","updated-at","file/updated-at",-1597851268),ts], 0));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,new_p,item_SINGLEQUOTE_);
}),dst_with_parents,affected);
var vfs_SINGLEQUOTE_ = cljs.core.assoc_in(cljs.core.assoc_in(vfs,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),to_ws,new cljs.core.Keyword("workspace","files","workspace/files",-1532050783)], null),copied),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),to_ws,new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881)], null),ts);
return bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$2(vfs_SINGLEQUOTE_,cljs.core.get.cljs$core$IFn$_invoke$arity$2(copied,dst));
}

}
}
}
}

}
}

}
}
}));

(bb_web_ds_tools.vfs.core.copy_entry.cljs$lang$maxFixedArity = 4);

/**
 * Groups non-root VFS entries into `{parent-dir-path [entry ...]}` in O(F).
 */
bb_web_ds_tools.vfs.core.index_children_by_parent = (function bb_web_ds_tools$vfs$core$index_children_by_parent(files){
return cljs.core.reduce_kv((function (acc,path,entry){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("/",path)){
return acc;
} else {
var temp__5823__auto__ = bb_web_ds_tools.vfs.core.parent_path(path);
if(cljs.core.truth_(temp__5823__auto__)){
var p = temp__5823__auto__;
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(acc,p,cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),entry);
} else {
return acc;
}
}
}),cljs.core.PersistentArrayMap.EMPTY,files);
});
bb_web_ds_tools.vfs.core.tree_child_sort_key = (function bb_web_ds_tools$vfs$core$tree_child_sort_key(e){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(e)))?(0):(1)),clojure.string.lower_case(new cljs.core.Keyword("file","name","file/name",1848919477).cljs$core$IFn$_invoke$arity$1(e))], null);
});
bb_web_ds_tools.vfs.core.build_tree_node = (function bb_web_ds_tools$vfs$core$build_tree_node(files,children_by_parent,dir_path){
var entry = cljs.core.get.cljs$core$IFn$_invoke$arity$2(files,dir_path);
var children = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (child){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(child))){
var G__28052 = files;
var G__28053 = children_by_parent;
var G__28054 = new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(child);
return (bb_web_ds_tools.vfs.core.build_tree_node.cljs$core$IFn$_invoke$arity$3 ? bb_web_ds_tools.vfs.core.build_tree_node.cljs$core$IFn$_invoke$arity$3(G__28052,G__28053,G__28054) : bb_web_ds_tools.vfs.core.build_tree_node.call(null,G__28052,G__28053,G__28054));
} else {
return child;
}
}),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.vfs.core.tree_child_sort_key,cljs.core.get.cljs$core$IFn$_invoke$arity$2(children_by_parent,dir_path)));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(entry,new cljs.core.Keyword("node","children","node/children",-945562684),children);
});
/**
 * Derives a nested hierarchical tree starting at `/` for `ws-id` (or active workspace).
 */
bb_web_ds_tools.vfs.core.tree = (function bb_web_ds_tools$vfs$core$tree(var_args){
var G__28067 = arguments.length;
switch (G__28067) {
case 1:
return bb_web_ds_tools.vfs.core.tree.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.vfs.core.tree.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.tree.cljs$core$IFn$_invoke$arity$1 = (function (vfs){
return bb_web_ds_tools.vfs.core.tree.cljs$core$IFn$_invoke$arity$2(vfs,new cljs.core.Keyword("vfs","active-workspace-id","vfs/active-workspace-id",-285781552).cljs$core$IFn$_invoke$arity$1(vfs));
}));

(bb_web_ds_tools.vfs.core.tree.cljs$core$IFn$_invoke$arity$2 = (function (vfs,ws_id){
var files = bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$2(vfs,ws_id);
if(cljs.core.contains_QMARK_(files,"/")){
return bb_web_ds_tools.vfs.core.build_tree_node(files,bb_web_ds_tools.vfs.core.index_children_by_parent(files),"/");
} else {
return null;
}
}));

(bb_web_ds_tools.vfs.core.tree.cljs$lang$maxFixedArity = 2);

/**
 * Searches files (not directories) in `ws-id` (or active workspace) by case-insensitive
 * substring match against path/name and optionally `:content? true`.
 */
bb_web_ds_tools.vfs.core.search_files = (function bb_web_ds_tools$vfs$core$search_files(var_args){
var G__28073 = arguments.length;
switch (G__28073) {
case 2:
return bb_web_ds_tools.vfs.core.search_files.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return bb_web_ds_tools.vfs.core.search_files.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.search_files.cljs$core$IFn$_invoke$arity$2 = (function (vfs,query){
return bb_web_ds_tools.vfs.core.search_files.cljs$core$IFn$_invoke$arity$3(vfs,query,cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.vfs.core.search_files.cljs$core$IFn$_invoke$arity$3 = (function (vfs,query,opts){
var ws_id = bb_web_ds_tools.vfs.core.resolve_ws_id(vfs,opts);
var files = bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$2(vfs,ws_id);
var q = clojure.string.lower_case(clojure.string.trim((function (){var or__5162__auto__ = query;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()));
var blank_q_QMARK_ = clojure.string.blank_QMARK_(q);
var content_QMARK_ = new cljs.core.Keyword(null,"content?","content?",1342397509).cljs$core$IFn$_invoke$arity$1(opts);
var xf = cljs.core.filter.cljs$core$IFn$_invoke$arity$1((function (f){
var and__5160__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(f));
if(and__5160__auto__){
var or__5162__auto__ = blank_q_QMARK_;
if(or__5162__auto__){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = clojure.string.includes_QMARK_(clojure.string.lower_case(new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(f)),q);
if(or__5162__auto____$1){
return or__5162__auto____$1;
} else {
var and__5160__auto____$1 = content_QMARK_;
if(cljs.core.truth_(and__5160__auto____$1)){
return ((typeof new cljs.core.Keyword("file","content","file/content",12680964).cljs$core$IFn$_invoke$arity$1(f) === 'string') && (clojure.string.includes_QMARK_(clojure.string.lower_case(new cljs.core.Keyword("file","content","file/content",12680964).cljs$core$IFn$_invoke$arity$1(f)),q)));
} else {
return and__5160__auto____$1;
}
}
}
} else {
return and__5160__auto__;
}
}));
return cljs.core.vec(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("file","path","file/path",-191335748),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,xf,cljs.core.vals(files))));
}));

(bb_web_ds_tools.vfs.core.search_files.cljs$lang$maxFixedArity = 3);

/**
 * Derives file count, directory count, and total byte/char size for a workspace.
 */
bb_web_ds_tools.vfs.core.workspace_stats = (function bb_web_ds_tools$vfs$core$workspace_stats(var_args){
var G__28088 = arguments.length;
switch (G__28088) {
case 1:
return bb_web_ds_tools.vfs.core.workspace_stats.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.vfs.core.workspace_stats.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.workspace_stats.cljs$core$IFn$_invoke$arity$1 = (function (vfs){
return bb_web_ds_tools.vfs.core.workspace_stats.cljs$core$IFn$_invoke$arity$2(vfs,new cljs.core.Keyword("vfs","active-workspace-id","vfs/active-workspace-id",-285781552).cljs$core$IFn$_invoke$arity$1(vfs));
}));

(bb_web_ds_tools.vfs.core.workspace_stats.cljs$core$IFn$_invoke$arity$2 = (function (vfs,ws_id){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,entry){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("/",new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry))){
return acc;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(entry))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(acc,new cljs.core.Keyword(null,"dir-count","dir-count",-2027834930),cljs.core.inc);
} else {
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$3(acc,new cljs.core.Keyword(null,"file-count","file-count",1062407070),cljs.core.inc),new cljs.core.Keyword(null,"total-chars","total-chars",977489196),cljs.core._PLUS_,cljs.core.count((function (){var or__5162__auto__ = new cljs.core.Keyword("file","content","file/content",12680964).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()));

}
}
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file-count","file-count",1062407070),(0),new cljs.core.Keyword(null,"dir-count","dir-count",-2027834930),(0),new cljs.core.Keyword(null,"total-chars","total-chars",977489196),(0)], null),cljs.core.vals(bb_web_ds_tools.vfs.core.workspace_files.cljs$core$IFn$_invoke$arity$2(vfs,ws_id)));
}));

(bb_web_ds_tools.vfs.core.workspace_stats.cljs$lang$maxFixedArity = 2);

/**
 * Returns a portable, self-describing EDN snapshot of workspace `ws-id`.
 */
bb_web_ds_tools.vfs.core.export_workspace = (function bb_web_ds_tools$vfs$core$export_workspace(var_args){
var G__28094 = arguments.length;
switch (G__28094) {
case 1:
return bb_web_ds_tools.vfs.core.export_workspace.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.vfs.core.export_workspace.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.export_workspace.cljs$core$IFn$_invoke$arity$1 = (function (vfs){
return bb_web_ds_tools.vfs.core.export_workspace.cljs$core$IFn$_invoke$arity$2(vfs,new cljs.core.Keyword("vfs","active-workspace-id","vfs/active-workspace-id",-285781552).cljs$core$IFn$_invoke$arity$1(vfs));
}));

(bb_web_ds_tools.vfs.core.export_workspace.cljs$core$IFn$_invoke$arity$2 = (function (vfs,ws_id){
var temp__5823__auto__ = bb_web_ds_tools.vfs.core.get_workspace.cljs$core$IFn$_invoke$arity$2(vfs,ws_id);
if(cljs.core.truth_(temp__5823__auto__)){
var ws = temp__5823__auto__;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("snapshot","version","snapshot/version",-1436398114),(1),new cljs.core.Keyword("snapshot","workspace","snapshot/workspace",-811931161),ws], null)], null);
} else {
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","workspace-not-found","vfs/workspace-not-found",-1800067617),(""+"Workspace not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ws_id)));
}
}));

(bb_web_ds_tools.vfs.core.export_workspace.cljs$lang$maxFixedArity = 2);

bb_web_ds_tools.vfs.core.validate_imported_ws = (function bb_web_ds_tools$vfs$core$validate_imported_ws(ws_SINGLEQUOTE_){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ws_SINGLEQUOTE_,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("workspace","files","workspace/files",-1532050783),"/",new cljs.core.Keyword("file","kind","file/kind",-720413207)], null)))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","invalid-snapshot","vfs/invalid-snapshot",-1211180675),"Imported workspace is missing root directory `/`.");
} else {
if(cljs.core.not(malli.core.validate.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.vfs.schema.Workspace,ws_SINGLEQUOTE_))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword("vfs","invalid-snapshot","vfs/invalid-snapshot",-1211180675),"Imported workspace failed schema validation.",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"explain","explain",484226146),malli.core.explain.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.vfs.schema.Workspace,ws_SINGLEQUOTE_)], null));
} else {
return null;

}
}
});
/**
 * Imports a previously exported workspace snapshot into `vfs` under a fresh ID
 * (preserving all isolated files and paths).
 */
bb_web_ds_tools.vfs.core.import_workspace = (function bb_web_ds_tools$vfs$core$import_workspace(var_args){
var G__28103 = arguments.length;
switch (G__28103) {
case 2:
return bb_web_ds_tools.vfs.core.import_workspace.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return bb_web_ds_tools.vfs.core.import_workspace.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.import_workspace.cljs$core$IFn$_invoke$arity$2 = (function (vfs,snapshot){
return bb_web_ds_tools.vfs.core.import_workspace.cljs$core$IFn$_invoke$arity$3(vfs,snapshot,cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.vfs.core.import_workspace.cljs$core$IFn$_invoke$arity$3 = (function (vfs,snapshot,opts){
var ws = new cljs.core.Keyword("snapshot","workspace","snapshot/workspace",-811931161).cljs$core$IFn$_invoke$arity$1(snapshot);
if((!(((cljs.core.map_QMARK_(ws)) && (((typeof new cljs.core.Keyword("workspace","name","workspace/name",-1408521004).cljs$core$IFn$_invoke$arity$1(ws) === 'string') && (cljs.core.map_QMARK_(new cljs.core.Keyword("workspace","files","workspace/files",-1532050783).cljs$core$IFn$_invoke$arity$1(ws))))))))){
return bb_web_ds_tools.vfs.core.err.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("vfs","invalid-snapshot","vfs/invalid-snapshot",-1211180675),"Invalid workspace snapshot format.");
} else {
var ts = bb_web_ds_tools.vfs.core.now_ms(opts);
var new_id = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"workspace-id","workspace-id",-196897435).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.vfs.core.next_id(opts);
}
})();
var ws_name = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword("workspace","name","workspace/name",-1408521004).cljs$core$IFn$_invoke$arity$1(ws);
}
})();
var ws_SINGLEQUOTE_ = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(ws,new cljs.core.Keyword("workspace","id","workspace/id",1734778271),new_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword("workspace","name","workspace/name",-1408521004),ws_name,new cljs.core.Keyword("workspace","updated-at","workspace/updated-at",1662688881),ts], 0));
var temp__5823__auto__ = bb_web_ds_tools.vfs.core.validate_imported_ws(ws_SINGLEQUOTE_);
if(cljs.core.truth_(temp__5823__auto__)){
var invalid = temp__5823__auto__;
return invalid;
} else {
var vfs_SINGLEQUOTE_ = (function (){var G__28126 = cljs.core.assoc_in(vfs,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("vfs","workspaces","vfs/workspaces",168958624),new_id], null),ws_SINGLEQUOTE_);
if(cljs.core.truth_(cljs.core.get.cljs$core$IFn$_invoke$arity$3(opts,new cljs.core.Keyword(null,"switch?","switch?",-530884569),true))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__28126,new cljs.core.Keyword("vfs","active-workspace-id","vfs/active-workspace-id",-285781552),new_id);
} else {
return G__28126;
}
})();
return bb_web_ds_tools.vfs.core.ok.cljs$core$IFn$_invoke$arity$2(vfs_SINGLEQUOTE_,ws_SINGLEQUOTE_);
}
}
}));

(bb_web_ds_tools.vfs.core.import_workspace.cljs$lang$maxFixedArity = 3);

/**
 * Creates a ready-to-use VFS seeded with two distinct workspaces (`Analysis`
 * and `Scratchpad`) containing different isolated files, demonstrating
 * workspace isolation immediately.
 */
bb_web_ds_tools.vfs.core.create_starter_vfs = (function bb_web_ds_tools$vfs$core$create_starter_vfs(var_args){
var G__28135 = arguments.length;
switch (G__28135) {
case 0:
return bb_web_ds_tools.vfs.core.create_starter_vfs.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return bb_web_ds_tools.vfs.core.create_starter_vfs.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.vfs.core.create_starter_vfs.cljs$core$IFn$_invoke$arity$0 = (function (){
return bb_web_ds_tools.vfs.core.create_starter_vfs.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.vfs.core.create_starter_vfs.cljs$core$IFn$_invoke$arity$1 = (function (opts){
var ts = bb_web_ds_tools.vfs.core.now_ms(opts);
var opts__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(opts,new cljs.core.Keyword(null,"now","now",-1650525531),ts);
var v0 = bb_web_ds_tools.vfs.core.create_vfs.cljs$core$IFn$_invoke$arity$1(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(opts__$1,new cljs.core.Keyword(null,"default-workspace-id","default-workspace-id",-1183877498),"ws-analysis",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"default-workspace-name","default-workspace-name",-1307752057),"Analysis",new cljs.core.Keyword(null,"default-workspace-description","default-workspace-description",-1636956892),"Datasets, schemas, queries, and charts"], 0)));
var v1 = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$4(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$4(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$4(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$4(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$4(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$4(v0,"/README.md","# Analysis Workspace\n\nEach workspace has its own isolated Virtual File System.\nSwitch to **Scratchpad** in the sidebar to see a completely different file tree!\n",opts__$1)),"/data/sales.csv","region,quarter,revenue,units\nNorth,Q1,12400,42\nSouth,Q1,9800,31\nNorth,Q2,15100,53\nSouth,Q2,11200,38\nWest,Q2,13900,47\n",opts__$1)),"/schemas/sales.edn","[:map\n [:region [:enum \"North\" \"South\" \"West\" \"East\"]]\n [:quarter :string]\n [:revenue :int]\n [:units :int]]\n",opts__$1)),"/queries/top_regions.edn","{:select [:region [[:sum :revenue] :total_revenue]]\n :from [:sales]\n :group-by [:region]\n :order-by [[:total_revenue :desc]]}\n",opts__$1)),"/charts/revenue_bar.json","{\n  \"$schema\": \"https://vega.github.io/schema/vega-lite/v5.json\",\n  \"mark\": \"bar\",\n  \"encoding\": {\n    \"x\": {\"field\": \"region\", \"type\": \"nominal\"},\n    \"y\": {\"aggregate\": \"sum\", \"field\": \"revenue\", \"type\": \"quantitative\"}\n  }\n}\n",opts__$1)),"/scripts/explore.clj",";; Explore sales data in Clojure (SCI)\n(let [revs [12400 9800 15100 11200 13900]]\n  {:total (reduce + revs)\n   :mean (/ (reduce + revs) (count revs))})\n",opts__$1));
var v2 = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$4(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$4(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.vfs.core.write_file.cljs$core$IFn$_invoke$arity$4(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.vfs.core.create_workspace.cljs$core$IFn$_invoke$arity$3(v1,"Scratchpad",cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(opts__$1,new cljs.core.Keyword(null,"workspace-id","workspace-id",-196897435),"ws-scratchpad",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"description","description",-1428560544),"Isolated sandbox for quick experiments",new cljs.core.Keyword(null,"switch?","switch?",-530884569),false], 0)))),"/notes.md","# Scratchpad Workspace\n\nFiles here are completely isolated from the **Analysis** workspace.\n",cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(opts__$1,new cljs.core.Keyword(null,"workspace-id","workspace-id",-196897435),"ws-scratchpad"))),"/experiments/model.py","import numpy as np\n\nx = np.array([10, 20, 30, 40])\nprint('Mean:', x.mean())\n",cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(opts__$1,new cljs.core.Keyword(null,"workspace-id","workspace-id",-196897435),"ws-scratchpad"))),"/experiments/summary.R","x <- c(10, 20, 30, 40)\ncat('Mean:', mean(x), '\\n')\n",cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(opts__$1,new cljs.core.Keyword(null,"workspace-id","workspace-id",-196897435),"ws-scratchpad")));
return v2;
}));

(bb_web_ds_tools.vfs.core.create_starter_vfs.cljs$lang$maxFixedArity = 1);


//# sourceMappingURL=bb_web_ds_tools.vfs.core.js.map
