var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
require("./shadow.js.shim.module$$bokuweb$zstd_wasm.js");
require("./shadow.js.shim.module$lz_string.js");
require("./clojure.string.js");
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
var datascript=$CLJS.datascript || ($CLJS.datascript = {});
var module$shadow_js_shim_module$$bokuweb$zstd_wasm=$CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm || ($CLJS.module$shadow_js_shim_module$$bokuweb$zstd_wasm = {});
var malli=$CLJS.malli || ($CLJS.malli = {});
var module$shadow_js_shim_module$$duckdb$duckdb_wasm=$CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm || ($CLJS.module$shadow_js_shim_module$$duckdb$duckdb_wasm = {});
var me=$CLJS.me || ($CLJS.me = {});
var module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api=$CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api || ($CLJS.module$shadow_js_shim_module$monaco_editor$esm$vs$editor$editor_api = {});
var extend_clj=$CLJS.extend_clj || ($CLJS.extend_clj = {});
var com=$CLJS.com || ($CLJS.com = {});

$CLJS.SHADOW_ENV.setLoaded("bb_web_ds_tools.utils.compression.js");

goog.provide('bb_web_ds_tools.utils.compression');
bb_web_ds_tools.utils.compression.zstd_prefix = "z1:";
bb_web_ds_tools.utils.compression.default_level = (3);
bb_web_ds_tools.utils.compression.base64_chunk_size = (32768);
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.utils !== 'undefined') && (typeof bb_web_ds_tools.utils.compression !== 'undefined') && (typeof bb_web_ds_tools.utils.compression.state !== 'undefined')){
} else {
bb_web_ds_tools.utils.compression.state = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ready?","ready?",-105765697),false,new cljs.core.Keyword(null,"promise","promise",1767129287),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null));
}
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.utils !== 'undefined') && (typeof bb_web_ds_tools.utils.compression !== 'undefined') && (typeof bb_web_ds_tools.utils.compression.text_encoder !== 'undefined')){
} else {
bb_web_ds_tools.utils.compression.text_encoder = (new cljs.core.Delay((function (){
return (new TextEncoder());
}),null));
}
if((typeof bb_web_ds_tools !== 'undefined') && (typeof bb_web_ds_tools.utils !== 'undefined') && (typeof bb_web_ds_tools.utils.compression !== 'undefined') && (typeof bb_web_ds_tools.utils.compression.text_decoder !== 'undefined')){
} else {
bb_web_ds_tools.utils.compression.text_decoder = (new cljs.core.Delay((function (){
return (new TextDecoder("utf-8",({"fatal": true})));
}),null));
}
bb_web_ds_tools.utils.compression.node_env_QMARK_ = (function bb_web_ds_tools$utils$compression$node_env_QMARK_(){
var and__5160__auto__ = (typeof process !== 'undefined');
if(and__5160__auto__){
var p = process;
return (((!((p.versions == null)))) && ((!((p.versions.node == null)))));
} else {
return and__5160__auto__;
}
});
bb_web_ds_tools.utils.compression.karma_env_QMARK_ = (function bb_web_ds_tools$utils$compression$karma_env_QMARK_(){
return (((typeof window !== 'undefined')) && ((!((window.__karma__ == null)))));
});
bb_web_ds_tools.utils.compression.default_wasm_url = (function bb_web_ds_tools$utils$compression$default_wasm_url(){
if(bb_web_ds_tools.utils.compression.karma_env_QMARK_()){
return "/base/target/test/zstd.wasm";
} else {
return "js/libs/zstd.wasm";
}
});
/**
 * Returns true if the Zstd-WASM runtime has finished initializing.
 */
bb_web_ds_tools.utils.compression.ready_QMARK_ = (function bb_web_ds_tools$utils$compression$ready_QMARK_(){
return cljs.core.boolean$(new cljs.core.Keyword(null,"ready?","ready?",-105765697).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(bb_web_ds_tools.utils.compression.state)));
});
/**
 * Returns true if `s` is a string carrying the `z1:` Zstd-WASM prefix.
 */
bb_web_ds_tools.utils.compression.zstd_encoded_QMARK_ = (function bb_web_ds_tools$utils$compression$zstd_encoded_QMARK_(s){
return ((typeof s === 'string') && (clojure.string.starts_with_QMARK_(s,bb_web_ds_tools.utils.compression.zstd_prefix)));
});
/**
 * Idempotently initializes `@bokuweb/zstd-wasm`.
 * In Node.js, calls `(zstd/init)` with 0 arguments unless `wasm-url` is
 * explicitly provided. In the browser, fetches `wasm-url` or defaults to
 * `/base/target/test/zstd.wasm` (Karma) or `js/libs/zstd.wasm` (app).
 * Returns a Promise resolving to `true` on success or `false` on failure
 * without producing an unhandled rejection.
 */
bb_web_ds_tools.utils.compression.init_BANG_ = (function bb_web_ds_tools$utils$compression$init_BANG_(var_args){
var G__49149 = arguments.length;
switch (G__49149) {
case 0:
return bb_web_ds_tools.utils.compression.init_BANG_.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return bb_web_ds_tools.utils.compression.init_BANG_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.utils.compression.init_BANG_.cljs$core$IFn$_invoke$arity$0 = (function (){
return bb_web_ds_tools.utils.compression.init_BANG_.cljs$core$IFn$_invoke$arity$1(null);
}));

(bb_web_ds_tools.utils.compression.init_BANG_.cljs$core$IFn$_invoke$arity$1 = (function (wasm_url){
var map__49150 = cljs.core.deref(bb_web_ds_tools.utils.compression.state);
var map__49150__$1 = cljs.core.__destructure_map(map__49150);
var ready_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49150__$1,new cljs.core.Keyword(null,"ready?","ready?",-105765697));
var promise = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49150__$1,new cljs.core.Keyword(null,"promise","promise",1767129287));
if(cljs.core.truth_(ready_QMARK_)){
var or__5162__auto__ = promise;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return Promise.resolve(true);
}
} else {
if(cljs.core.truth_(promise)){
return promise;
} else {
var p = Promise.resolve().then((function (_){
if(((bb_web_ds_tools.utils.compression.node_env_QMARK_()) && ((wasm_url == null)))){
return shadow.js.shim.module$$bokuweb$zstd_wasm.init();
} else {
return shadow.js.shim.module$$bokuweb$zstd_wasm.init((function (){var or__5162__auto__ = wasm_url;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.utils.compression.default_wasm_url();
}
})());
}
})).then((function (_){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(bb_web_ds_tools.utils.compression.state,cljs.core.assoc,new cljs.core.Keyword(null,"ready?","ready?",-105765697),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null], 0));

return true;
})).catch((function (e){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(bb_web_ds_tools.utils.compression.state,cljs.core.assoc,new cljs.core.Keyword(null,"ready?","ready?",-105765697),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),e,new cljs.core.Keyword(null,"promise","promise",1767129287),null], 0));

return false;
}));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(bb_web_ds_tools.utils.compression.state,cljs.core.assoc,new cljs.core.Keyword(null,"promise","promise",1767129287),p,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null], 0));

return p;

}
}
}));

(bb_web_ds_tools.utils.compression.init_BANG_.cljs$lang$maxFixedArity = 1);

/**
 * Encodes a JS string into a UTF-8 `Uint8Array`.
 */
bb_web_ds_tools.utils.compression.str__GT_utf8 = (function bb_web_ds_tools$utils$compression$str__GT_utf8(s){
return cljs.core.deref(bb_web_ds_tools.utils.compression.text_encoder).encode(s);
});
/**
 * Decodes a UTF-8 `Uint8Array` back into a JS string.
 */
bb_web_ds_tools.utils.compression.utf8__GT_str = (function bb_web_ds_tools$utils$compression$utf8__GT_str(u8){
return cljs.core.deref(bb_web_ds_tools.utils.compression.text_decoder).decode(u8);
});
/**
 * Encodes a `Uint8Array` into an unpadded Base64URL string.
 * Uses `js/Buffer` in Node.js and chunked `String.fromCharCode` (`32768` bytes)
 * + `js/btoa` in browsers to avoid call-stack overflow on large payloads.
 */
bb_web_ds_tools.utils.compression.u8__GT_base64url = (function bb_web_ds_tools$utils$compression$u8__GT_base64url(u8){
if(((bb_web_ds_tools.utils.compression.node_env_QMARK_()) && ((typeof Buffer !== 'undefined')))){
var buf = Buffer.from(u8.buffer,u8.byteOffset,u8.byteLength);
return buf.toString("base64url");
} else {
var len = u8.length;
var chunks = (new Array());
var from_char = String.fromCharCode;
var i_49169 = (0);
while(true){
if((i_49169 < len)){
var end_49170 = cljs.core.min.cljs$core$IFn$_invoke$arity$2(len,(i_49169 + bb_web_ds_tools.utils.compression.base64_chunk_size));
var slice_49171 = u8.subarray(i_49169,end_49170);
chunks.push(from_char.apply(null,slice_49171));

var G__49172 = end_49170;
i_49169 = G__49172;
continue;
} else {
}
break;
}

return clojure.string.replace(clojure.string.replace(clojure.string.replace(btoa(chunks.join("")),"+","-"),"/","_"),/=+$/,"");
}
});
/**
 * Decodes a Base64URL string back into a `Uint8Array`.
 * Uses `js/Buffer` in Node.js and `js/atob` in browsers. Throws on invalid input.
 */
bb_web_ds_tools.utils.compression.base64url__GT_u8 = (function bb_web_ds_tools$utils$compression$base64url__GT_u8(s){
if(typeof s === 'string'){
} else {
throw (new Error("Base64URL input must be a string"));
}

if(cljs.core.truth_(cljs.core.re_matches(/^[A-Za-z0-9_-]*={0,2}$/,s))){
} else {
throw (new Error("Invalid Base64URL characters"));
}

var stripped = clojure.string.replace(s,/=+$/,"");
var rem_len = cljs.core.mod(stripped.length,(4));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),rem_len)){
throw (new Error("Invalid Base64URL length"));
} else {
}

if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(s.length,stripped.length)){
var expected_pad_49173 = (function (){var G__49153 = rem_len;
switch (G__49153) {
case (0):
return (0);

break;
case (2):
return (2);

break;
case (3):
return (1);

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__49153))));

}
})();
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2((s.length - stripped.length),expected_pad_49173)){
throw (new Error("Invalid Base64URL padding"));
} else {
}
} else {
}

if(((bb_web_ds_tools.utils.compression.node_env_QMARK_()) && ((typeof Buffer !== 'undefined')))){
var buf = Buffer.from(stripped,"base64url");
return (new Uint8Array(buf.buffer,buf.byteOffset,buf.byteLength));
} else {
var b64_base = clojure.string.replace(clojure.string.replace(stripped,"-","+"),"_","/");
var padded = (function (){var G__49154 = rem_len;
switch (G__49154) {
case (0):
return b64_base;

break;
case (2):
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(b64_base)+"==");

break;
case (3):
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(b64_base)+"=");

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__49154))));

}
})();
var bin = atob(padded);
var len = bin.length;
var out = (new Uint8Array(len));
var n__5762__auto___49178 = len;
var i_49179 = (0);
while(true){
if((i_49179 < n__5762__auto___49178)){
(out[i_49179] = bin.charCodeAt(i_49179));

var G__49180 = (i_49179 + (1));
i_49179 = G__49180;
continue;
} else {
}
break;
}

return out;
}
});
/**
 * Compresses a `Uint8Array` using Zstd-WASM at `level` (default `3`).
 * Throws if Zstd-WASM is not initialized.
 */
bb_web_ds_tools.utils.compression.compress_bytes = (function bb_web_ds_tools$utils$compression$compress_bytes(var_args){
var G__49158 = arguments.length;
switch (G__49158) {
case 1:
return bb_web_ds_tools.utils.compression.compress_bytes.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.utils.compression.compress_bytes.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.utils.compression.compress_bytes.cljs$core$IFn$_invoke$arity$1 = (function (u8){
return bb_web_ds_tools.utils.compression.compress_bytes.cljs$core$IFn$_invoke$arity$2(u8,bb_web_ds_tools.utils.compression.default_level);
}));

(bb_web_ds_tools.utils.compression.compress_bytes.cljs$core$IFn$_invoke$arity$2 = (function (u8,level){
if(bb_web_ds_tools.utils.compression.ready_QMARK_()){
} else {
throw (new Error("Zstd-WASM is not initialized"));
}

return shadow.js.shim.module$$bokuweb$zstd_wasm.compress(u8,(function (){var or__5162__auto__ = level;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return bb_web_ds_tools.utils.compression.default_level;
}
})());
}));

(bb_web_ds_tools.utils.compression.compress_bytes.cljs$lang$maxFixedArity = 2);

/**
 * Decompresses a Zstd-compressed `Uint8Array` using Zstd-WASM.
 * Throws if Zstd-WASM is not initialized or input is empty/corrupt.
 */
bb_web_ds_tools.utils.compression.decompress_bytes = (function bb_web_ds_tools$utils$compression$decompress_bytes(u8){
if(bb_web_ds_tools.utils.compression.ready_QMARK_()){
} else {
throw (new Error("Zstd-WASM is not initialized"));
}

if((((!((u8 == null)))) && ((u8.length > (0))))){
} else {
throw (new Error("Empty Zstd payload"));
}

return shadow.js.shim.module$$bokuweb$zstd_wasm.decompress(u8);
});
/**
 * Compresses string `s` into a URI-safe string.
 * Uses Zstd-WASM with the `z1:` prefix when `(ready?)` is true, falling back
 * seamlessly to `lz/compressToEncodedURIComponent` when uninitialized or on error.
 */
bb_web_ds_tools.utils.compression.compress_uri = (function bb_web_ds_tools$utils$compression$compress_uri(var_args){
var G__49160 = arguments.length;
switch (G__49160) {
case 1:
return bb_web_ds_tools.utils.compression.compress_uri.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return bb_web_ds_tools.utils.compression.compress_uri.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.utils.compression.compress_uri.cljs$core$IFn$_invoke$arity$1 = (function (s){
return bb_web_ds_tools.utils.compression.compress_uri.cljs$core$IFn$_invoke$arity$2(s,bb_web_ds_tools.utils.compression.default_level);
}));

(bb_web_ds_tools.utils.compression.compress_uri.cljs$core$IFn$_invoke$arity$2 = (function (s,level){
if(typeof s === 'string'){
if(bb_web_ds_tools.utils.compression.ready_QMARK_()){
try{var compressed = bb_web_ds_tools.utils.compression.compress_bytes.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.utils.compression.str__GT_utf8(s),level);
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.utils.compression.zstd_prefix)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.utils.compression.u8__GT_base64url(compressed)));
}catch (e49161){var _ = e49161;
return shadow.js.shim.module$lz_string.compressToEncodedURIComponent(s);
}} else {
return shadow.js.shim.module$lz_string.compressToEncodedURIComponent(s);
}
} else {
return null;
}
}));

(bb_web_ds_tools.utils.compression.compress_uri.cljs$lang$maxFixedArity = 2);

/**
 * Decompresses a string produced by `compress-uri`.
 * Handles `z1:` Zstd-WASM payloads (returning `nil` safely on corrupt input or
 * uninitialized state without throwing) and legacy `lz-string` payloads.
 */
bb_web_ds_tools.utils.compression.decompress_uri = (function bb_web_ds_tools$utils$compression$decompress_uri(s){
if(((typeof s === 'string') && ((cljs.core.count(s) > (0))))){
if(bb_web_ds_tools.utils.compression.zstd_encoded_QMARK_(s)){
if(bb_web_ds_tools.utils.compression.ready_QMARK_()){
try{var payload = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(s,((bb_web_ds_tools.utils.compression.zstd_prefix).length));
if((((payload).length) > (0))){
return bb_web_ds_tools.utils.compression.utf8__GT_str(bb_web_ds_tools.utils.compression.decompress_bytes(bb_web_ds_tools.utils.compression.base64url__GT_u8(payload)));
} else {
return null;
}
}catch (e49164){var _ = e49164;
return null;
}} else {
return null;
}
} else {
try{return shadow.js.shim.module$lz_string.decompressFromEncodedURIComponent(s);
}catch (e49165){var _ = e49165;
return null;
}}
} else {
return null;
}
});

//# sourceMappingURL=bb_web_ds_tools.utils.compression.js.map
