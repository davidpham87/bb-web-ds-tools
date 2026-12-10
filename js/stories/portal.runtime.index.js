var $CLJS = require("./cljs_env");
var $jscomp = $CLJS.$jscomp;
var COMPILED = false;
require("./cljs.core.js");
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

$CLJS.SHADOW_ENV.setLoaded("portal.runtime.index.js");

goog.provide('portal.runtime.index');
portal.runtime.index.html = (function portal$runtime$index$html(p__50204){
var map__50205 = p__50204;
var map__50205__$1 = cljs.core.__destructure_map(map__50205);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__50205__$1,new cljs.core.Keyword(null,"name","name",1843675177),"portal");
var version = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__50205__$1,new cljs.core.Keyword(null,"version","version",425292698),"0.69.2");
var host = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__50205__$1,new cljs.core.Keyword(null,"host","host",-1558485167));
var port = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__50205__$1,new cljs.core.Keyword(null,"port","port",1534937262));
var session_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__50205__$1,new cljs.core.Keyword(null,"session-id","session-id",-1147060351));
var code_url = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__50205__$1,new cljs.core.Keyword(null,"code-url","code-url",532390406),"main.js");
var platform = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__50205__$1,new cljs.core.Keyword(null,"platform","platform",-1086422114),"node");
var mode = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__50205__$1,new cljs.core.Keyword(null,"mode","mode",654403691));
var vendor_url = "/vendor?url=";
return (""+"<!DOCTYPE html>"+"<html lang=\"en\">"+"<head>"+"<title>"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+" - "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(platform)+" - "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(version)+"</title>"+"<meta charset='UTF-8' />"+"<meta name='viewport' content='width=device-width, initial-scale=1' />"+"<meta name='theme-color' content='' />"+"<link rel=\"icon\" href=\"/icon.svg\">"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"ssr","ssr",642146545)))?(""+"<link rel=\"stylesheet\"\n              href=\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(vendor_url)+"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/fontawesome.min.css\" >\n        <link rel=\"stylesheet\"\n              href=\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(vendor_url)+"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/solid.min.css\" >"):null))+"</head>"+"<body style=\"margin: 0; padding: 0; height: 100vh\">"+"<div id=\"root\"></div>"+"<script>"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(host)?(""+"window.PORTAL_HOST    = "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(host)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(port))], 0)))+";"):null))+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(session_id)?(""+"window.PORTAL_SESSION = "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(session_id))], 0)))+";"):null))+"</script>"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"ssr","ssr",642146545)))?(""+"<script src=\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(vendor_url)+"https://cdn.jsdelivr.net/npm/scittle@0.8.31/dist/scittle.js\"\n                     type=\"application/javascript\"></script>"+"<script src=\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(vendor_url)+"https://unpkg.com/idiomorph@0.7.4\"></script>"+"<script src=\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(vendor_url)+"https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js\"></script>"+"<script src=\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(vendor_url)+"https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/languages/clojure.min.js\"></script>"+"<script> window['highlight.js'] = window.hljs;</script>"+"<script type=\"application/x-scittle\" src=\"main.cljs\"></script>"):(""+"<script src=\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(code_url)+"\"></script>")))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"test","test",577538877)))?"<script src=\"wait.js\"></script>":null))+"</body>"+"</html>");
});

//# sourceMappingURL=portal.runtime.index.js.map
