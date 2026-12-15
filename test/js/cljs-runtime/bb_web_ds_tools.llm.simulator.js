import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.llm.tools.js";
import "./clojure.edn.js";
import "./clojure.string.js";
goog.provide('bb_web_ds_tools.llm.simulator');
bb_web_ds_tools.llm.simulator.sample_sales_rows = new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["region","North","quarter","Q1","revenue",(12400),"units",(42)], null),new cljs.core.PersistentArrayMap(null, 4, ["region","South","quarter","Q1","revenue",(9800),"units",(31)], null),new cljs.core.PersistentArrayMap(null, 4, ["region","West","quarter","Q1","revenue",(11600),"units",(39)], null),new cljs.core.PersistentArrayMap(null, 4, ["region","North","quarter","Q2","revenue",(15100),"units",(53)], null),new cljs.core.PersistentArrayMap(null, 4, ["region","South","quarter","Q2","revenue",(11200),"units",(38)], null),new cljs.core.PersistentArrayMap(null, 4, ["region","West","quarter","Q2","revenue",(13900),"units",(47)], null)], null);
bb_web_ds_tools.llm.simulator.parse_json_safe = (function bb_web_ds_tools$llm$simulator$parse_json_safe(s){
if(((typeof s === 'string') && ((!(clojure.string.blank_QMARK_(s)))))){
try{return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(JSON.parse(s),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0))], null);
}catch (e39970){var _ = e39970;
return null;
}} else {
return null;
}
});
bb_web_ds_tools.llm.simulator.generate_json = (function bb_web_ds_tools$llm$simulator$generate_json(data){
return JSON.stringify(cljs.core.clj__GT_js(data),null,(2));
});
bb_web_ds_tools.llm.simulator.generate_json_compact = (function bb_web_ds_tools$llm$simulator$generate_json_compact(data){
return JSON.stringify(cljs.core.clj__GT_js(data));
});
bb_web_ds_tools.llm.simulator.normalize_lang = (function bb_web_ds_tools$llm$simulator$normalize_lang(lang){
var s = (function (){var G__39971 = (((lang instanceof cljs.core.Keyword))?cljs.core.name(lang):((typeof lang === 'string')?lang:null
));
var G__39971__$1 = (((G__39971 == null))?null:clojure.string.trim(G__39971));
if((G__39971__$1 == null)){
return null;
} else {
return clojure.string.lower_case(G__39971__$1);
}
})();
if(cljs.core.truth_((function (){var fexpr__39972 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, ["clojure",null,"r",null,"python",null], null), null);
return (fexpr__39972.cljs$core$IFn$_invoke$arity$1 ? fexpr__39972.cljs$core$IFn$_invoke$arity$1(s) : fexpr__39972.call(null,s));
})())){
return s;
} else {
return "clojure";
}
});
bb_web_ds_tools.llm.simulator.normalize_file_entry = (function bb_web_ds_tools$llm$simulator$normalize_file_entry(entry){
if(((cljs.core.map_QMARK_(entry)) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"dir","dir",1734754661),new cljs.core.Keyword("file","kind","file/kind",-720413207).cljs$core$IFn$_invoke$arity$1(entry))))){
var path = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(entry,"path");
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
return new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(entry);
}
}
}
})();
var content = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","content","file/content",12680964).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"content","content",15833224).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(entry,"content");
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
return "";
}
}
}
})();
var fmt = (function (){var G__39973 = (function (){var or__5162__auto__ = new cljs.core.Keyword("file","format","file/format",-1320554930).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"format","format",-1306924766).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(entry,"format");
}
}
})();
var G__39973__$1 = (((G__39973 == null))?null:cljs.core.name(G__39973));
if((G__39973__$1 == null)){
return null;
} else {
return clojure.string.lower_case(G__39973__$1);
}
})();
if(((typeof path === 'string') && ((!(clojure.string.blank_QMARK_(path)))))){
var G__39974 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("file","path","file/path",-191335748),path,new cljs.core.Keyword("file","content","file/content",12680964),((typeof content === 'string')?content:cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([content], 0)))], null);
if(cljs.core.truth_(fmt)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__39974,new cljs.core.Keyword("file","format","file/format",-1320554930),fmt);
} else {
return G__39974;
}
} else {
return null;
}
} else {
return null;
}
});
bb_web_ds_tools.llm.simulator.normalize_workspace_files = (function bb_web_ds_tools$llm$simulator$normalize_workspace_files(workspace_files){
var entries = (((workspace_files == null))?cljs.core.PersistentVector.EMPTY:((cljs.core.map_QMARK_(workspace_files))?cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (p__39975){
var vec__39976 = p__39975;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39976,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39976,(1),null);
if(cljs.core.map_QMARK_(v)){
return bb_web_ds_tools.llm.simulator.normalize_file_entry((cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(v);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(v);
}
})())?v:cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(v,new cljs.core.Keyword("file","path","file/path",-191335748),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)))));
} else {
if(typeof v === 'string'){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("file","path","file/path",-191335748),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)),new cljs.core.Keyword("file","content","file/content",12680964),v], null);
} else {
return null;

}
}
}),workspace_files):((cljs.core.sequential_QMARK_(workspace_files))?cljs.core.keep.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.simulator.normalize_file_entry,workspace_files):cljs.core.PersistentVector.EMPTY
)));
return cljs.core.vec(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("file","path","file/path",-191335748),entries));
});
bb_web_ds_tools.llm.simulator.coerce_scalar = (function bb_web_ds_tools$llm$simulator$coerce_scalar(s){
if((!(typeof s === 'string'))){
return s;
} else {
var trimmed = clojure.string.trim(s);
if(cljs.core.truth_(cljs.core.re_matches(/^-?\d+$/,trimmed))){
return parseInt(trimmed,(10));
} else {
if(cljs.core.truth_(cljs.core.re_matches(/^-?\d+\.\d+$/,trimmed))){
return parseFloat(trimmed);
} else {
return trimmed;

}
}
}
});
bb_web_ds_tools.llm.simulator.split_delimited_line = (function bb_web_ds_tools$llm$simulator$split_delimited_line(line,delim){
var n = cljs.core.count(line);
var i = (0);
var in_q_QMARK_ = false;
var cur = cljs.core.PersistentVector.EMPTY;
var acc = cljs.core.PersistentVector.EMPTY;
while(true){
if((i >= n)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cur));
} else {
var ch = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(line,i);
if(cljs.core.truth_((function (){var and__5160__auto__ = in_q_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ch,"\"");
} else {
return and__5160__auto__;
}
})())){
if(((((i + (1)) < n)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(line,(i + (1))),"\"")))){
var G__40096 = (i + (2));
var G__40097 = true;
var G__40098 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cur,"\"");
var G__40099 = acc;
i = G__40096;
in_q_QMARK_ = G__40097;
cur = G__40098;
acc = G__40099;
continue;
} else {
var G__40100 = (i + (1));
var G__40101 = false;
var G__40102 = cur;
var G__40103 = acc;
i = G__40100;
in_q_QMARK_ = G__40101;
cur = G__40102;
acc = G__40103;
continue;
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ch,"\"")){
var G__40104 = (i + (1));
var G__40105 = true;
var G__40106 = cur;
var G__40107 = acc;
i = G__40104;
in_q_QMARK_ = G__40105;
cur = G__40106;
acc = G__40107;
continue;
} else {
if(((cljs.core.not(in_q_QMARK_)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ch,delim)))){
var G__40108 = (i + (1));
var G__40109 = false;
var G__40110 = cljs.core.PersistentVector.EMPTY;
var G__40111 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cur));
i = G__40108;
in_q_QMARK_ = G__40109;
cur = G__40110;
acc = G__40111;
continue;
} else {
var G__40112 = (i + (1));
var G__40113 = in_q_QMARK_;
var G__40114 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cur,ch);
var G__40115 = acc;
i = G__40112;
in_q_QMARK_ = G__40113;
cur = G__40114;
acc = G__40115;
continue;

}
}
}
}
break;
}
});
bb_web_ds_tools.llm.simulator.parse_delimited_rows = (function bb_web_ds_tools$llm$simulator$parse_delimited_rows(text,delim){
var lines = cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(clojure.string.blank_QMARK_,clojure.string.split.cljs$core$IFn$_invoke$arity$2((function (){var or__5162__auto__ = text;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})(),/\r?\n/)));
if((cljs.core.count(lines) >= (2))){
var headers = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,cljs.core.str),bb_web_ds_tools.llm.simulator.split_delimited_line(cljs.core.first(lines),delim));
var rows = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (ln){
var cells = bb_web_ds_tools.llm.simulator.split_delimited_line(ln,delim);
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$1((function (idx,h){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [h,bb_web_ds_tools.llm.simulator.coerce_scalar(cljs.core.nth.cljs$core$IFn$_invoke$arity$3(cells,idx,""))], null);
})),headers);
}),cljs.core.take.cljs$core$IFn$_invoke$arity$2((50),cljs.core.rest(lines)));
if(((cljs.core.seq(headers)) && (cljs.core.seq(rows)))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"columns","columns",1998437288),headers,new cljs.core.Keyword(null,"rows","rows",850049680),rows], null);
} else {
return null;
}
} else {
return null;
}
});
bb_web_ds_tools.llm.simulator.columnar__GT_rows = (function bb_web_ds_tools$llm$simulator$columnar__GT_rows(col_map){
var cols = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.name,cljs.core.keys(col_map));
var vecs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.vec,cljs.core.vals(col_map));
var cnt = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core.max,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,vecs));
if(((cljs.core.seq(cols)) && ((cnt > (0))))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"columns","columns",1998437288),cols,new cljs.core.Keyword(null,"rows","rows",850049680),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$1((function (ci,c){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [c,bb_web_ds_tools.llm.simulator.coerce_scalar(cljs.core.nth.cljs$core$IFn$_invoke$arity$3(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(vecs,ci),i,null))], null);
})),cols);
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.min.cljs$core$IFn$_invoke$arity$2(cnt,(50))))], null);
} else {
return null;
}
});
bb_web_ds_tools.llm.simulator.stringify_row_keys = (function bb_web_ds_tools$llm$simulator$stringify_row_keys(row){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__39982){
var vec__39983 = p__39982;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39983,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39983,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(((k instanceof cljs.core.Keyword))?cljs.core.name(k):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(k))),v], null);
})),row);
});
bb_web_ds_tools.llm.simulator.parse_tabular_file = (function bb_web_ds_tools$llm$simulator$parse_tabular_file(p__39986){
var map__39987 = p__39986;
var map__39987__$1 = cljs.core.__destructure_map(map__39987);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39987__$1,new cljs.core.Keyword("file","path","file/path",-191335748));
var content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39987__$1,new cljs.core.Keyword("file","content","file/content",12680964));
var format = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39987__$1,new cljs.core.Keyword("file","format","file/format",-1320554930));
var lower_path = clojure.string.lower_case(path);
var fmt = (function (){var or__5162__auto__ = format;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
if(clojure.string.ends_with_QMARK_(lower_path,".csv")){
return "csv";
} else {
if(clojure.string.ends_with_QMARK_(lower_path,".tsv")){
return "tsv";
} else {
if(clojure.string.ends_with_QMARK_(lower_path,".json")){
return "json";
} else {
if(clojure.string.ends_with_QMARK_(lower_path,".edn")){
return "edn";
} else {
return null;

}
}
}
}
}
})();
var G__39989 = fmt;
switch (G__39989) {
case "csv":
return bb_web_ds_tools.llm.simulator.parse_delimited_rows(content,",");

break;
case "tsv":
return bb_web_ds_tools.llm.simulator.parse_delimited_rows(content,"\t");

break;
case "json":
var map__39990 = bb_web_ds_tools.llm.simulator.parse_json_safe(content);
var map__39990__$1 = cljs.core.__destructure_map(map__39990);
var ok = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39990__$1,new cljs.core.Keyword(null,"ok","ok",967785236));
if(((cljs.core.sequential_QMARK_(ok)) && (cljs.core.map_QMARK_(cljs.core.first(ok))))){
var rows = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.simulator.stringify_row_keys,cljs.core.take.cljs$core$IFn$_invoke$arity$2((50),ok));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"columns","columns",1998437288),cljs.core.vec(cljs.core.keys(cljs.core.first(rows))),new cljs.core.Keyword(null,"rows","rows",850049680),rows], null);
} else {
if(((cljs.core.map_QMARK_(ok)) && (cljs.core.every_QMARK_(cljs.core.sequential_QMARK_,cljs.core.vals(ok))))){
return bb_web_ds_tools.llm.simulator.columnar__GT_rows(ok);
} else {
return null;

}
}

break;
case "edn":
try{var data = clojure.edn.read_string.cljs$core$IFn$_invoke$arity$1(content);
if(((cljs.core.sequential_QMARK_(data)) && (cljs.core.map_QMARK_(cljs.core.first(data))))){
var rows = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.simulator.stringify_row_keys,cljs.core.take.cljs$core$IFn$_invoke$arity$2((50),data));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"columns","columns",1998437288),cljs.core.vec(cljs.core.keys(cljs.core.first(rows))),new cljs.core.Keyword(null,"rows","rows",850049680),rows], null);
} else {
if(((cljs.core.map_QMARK_(data)) && (cljs.core.every_QMARK_(cljs.core.sequential_QMARK_,cljs.core.vals(data))))){
return bb_web_ds_tools.llm.simulator.columnar__GT_rows(data);
} else {
return null;

}
}
}catch (e39991){var _ = e39991;
return null;
}
break;
default:
return null;

}
});
bb_web_ds_tools.llm.simulator.data_file_candidate_QMARK_ = (function bb_web_ds_tools$llm$simulator$data_file_candidate_QMARK_(p__39992){
var map__39993 = p__39992;
var map__39993__$1 = cljs.core.__destructure_map(map__39993);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39993__$1,new cljs.core.Keyword("file","path","file/path",-191335748));
var lp = clojure.string.lower_case(path);
return ((((clojure.string.ends_with_QMARK_(lp,".csv")) || (((clojure.string.ends_with_QMARK_(lp,".tsv")) || (((clojure.string.ends_with_QMARK_(lp,".json")) || (clojure.string.ends_with_QMARK_(lp,".edn")))))))) && ((((!(clojure.string.starts_with_QMARK_(lp,"/schemas/")))) && ((((!(clojure.string.starts_with_QMARK_(lp,"/queries/")))) && ((!(clojure.string.starts_with_QMARK_(lp,"/charts/")))))))));
});
bb_web_ds_tools.llm.simulator.pick_workspace_dataset = (function bb_web_ds_tools$llm$simulator$pick_workspace_dataset(query,workspace_files){
var files = bb_web_ds_tools.llm.simulator.normalize_workspace_files(workspace_files);
var q_lower = clojure.string.lower_case((function (){var or__5162__auto__ = query;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());
var candidates = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.simulator.data_file_candidate_QMARK_,files);
var ordered = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p__39994){
var map__39995 = p__39994;
var map__39995__$1 = cljs.core.__destructure_map(map__39995);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39995__$1,new cljs.core.Keyword("file","path","file/path",-191335748));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(((((!(clojure.string.blank_QMARK_(q_lower)))) && (((clojure.string.includes_QMARK_(q_lower,clojure.string.lower_case(path))) || (clojure.string.includes_QMARK_(q_lower,clojure.string.lower_case(cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(path,/\//)))))))))?(0):(1)),((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(path,"/data/sales.csv"))?(0):(1)),path], null);
}),candidates);
var or__5162__auto__ = cljs.core.some((function (f){
var temp__5825__auto__ = bb_web_ds_tools.llm.simulator.parse_tabular_file(f);
if(cljs.core.truth_(temp__5825__auto__)){
var parsed = temp__5825__auto__;
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(parsed,new cljs.core.Keyword(null,"source-path","source-path",-1955873712),new cljs.core.Keyword("file","path","file/path",-191335748).cljs$core$IFn$_invoke$arity$1(f));
} else {
return null;
}
}),ordered);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"source-path","source-path",-1955873712),null,new cljs.core.Keyword(null,"columns","columns",1998437288),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["region","quarter","revenue","units"], null),new cljs.core.Keyword(null,"rows","rows",850049680),bb_web_ds_tools.llm.simulator.sample_sales_rows], null);
}
});
bb_web_ds_tools.llm.simulator.numeric_column_QMARK_ = (function bb_web_ds_tools$llm$simulator$numeric_column_QMARK_(rows,col){
var vals = cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__39997_SHARP_){
return (((p1__39997_SHARP_ == null)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("",p1__39997_SHARP_)));
}),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__39996_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__39996_SHARP_,col);
}),rows));
return ((cljs.core.seq(vals)) && (cljs.core.every_QMARK_(cljs.core.number_QMARK_,vals)));
});
bb_web_ds_tools.llm.simulator.pick_chart_fields = (function bb_web_ds_tools$llm$simulator$pick_chart_fields(columns,rows){
var num_cols = cljs.core.filterv((function (p1__39998_SHARP_){
return bb_web_ds_tools.llm.simulator.numeric_column_QMARK_(rows,p1__39998_SHARP_);
}),columns);
var cat_cols = cljs.core.filterv((function (p1__39999_SHARP_){
return (!(bb_web_ds_tools.llm.simulator.numeric_column_QMARK_(rows,p1__39999_SHARP_)));
}),columns);
var preferred_y = cljs.core.some((function (p1__40000_SHARP_){
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([clojure.string.lower_case(p1__40000_SHARP_)]),new cljs.core.PersistentVector(null, 9, 5, cljs.core.PersistentVector.EMPTY_NODE, ["revenue","sales","amount","total","value","count","units","score","price"], null)))){
return p1__40000_SHARP_;
} else {
return null;
}
}),num_cols);
var y_field = (function (){var or__5162__auto__ = preferred_y;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.first(num_cols);
}
})();
var x_field = (function (){var or__5162__auto__ = cljs.core.first(cat_cols);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.first(columns);
}
})();
var color_col = cljs.core.second(cat_cols);
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"x-field","x-field",668701803),x_field,new cljs.core.Keyword(null,"y-field","y-field",-1847638006),y_field,new cljs.core.Keyword(null,"color-field","color-field",-1445350917),color_col,new cljs.core.Keyword(null,"rows","rows",850049680),(cljs.core.truth_(y_field)?rows:cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__40001_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__40001_SHARP_,"count",(1));
}),rows)),new cljs.core.Keyword(null,"y-label","y-label",414010672),(function (){var or__5162__auto__ = y_field;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "count";
}
})()], null);
});
bb_web_ds_tools.llm.simulator.aggregate_summary = (function bb_web_ds_tools$llm$simulator$aggregate_summary(rows,x_field,y_field){
var ordered_keys = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,r){
var k = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$3(r,x_field,"All")));
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([k]),acc))){
return acc;
} else {
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,k);
}
}),cljs.core.PersistentVector.EMPTY,rows);
var grouped = cljs.core.group_by((function (p1__40002_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$3(p1__40002_SHARP_,x_field,"All")));
}),rows);
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (k){
var grp = cljs.core.get.cljs$core$IFn$_invoke$arity$2(grouped,k);
var total = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__40003_SHARP_){
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$3(p1__40003_SHARP_,y_field,(0));
if(typeof v === 'number'){
return v;
} else {
return (0);
}
}),grp));
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"group","group",582596132),k,new cljs.core.Keyword(null,"total","total",1916810418),total,new cljs.core.Keyword(null,"count","count",2139924085),cljs.core.count(grp)], null);
}),ordered_keys);
});
bb_web_ds_tools.llm.simulator.csv_cell = (function bb_web_ds_tools$llm$simulator$csv_cell(v){
var s = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v));
if(((clojure.string.includes_QMARK_(s,",")) || (((clojure.string.includes_QMARK_(s,"\"")) || (clojure.string.includes_QMARK_(s,"\n")))))){
return (""+"\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace(s,"\"","\"\""))+"\"");
} else {
return s;
}
});
bb_web_ds_tools.llm.simulator.summary__GT_csv = (function bb_web_ds_tools$llm$simulator$summary__GT_csv(x_field,y_field,summary){
var y_col = (""+"total_"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace(clojure.string.lower_case(y_field),/[^a-z0-9]+/,"_")));
var header = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.simulator.csv_cell(x_field))+","+cljs.core.str.cljs$core$IFn$_invoke$arity$1(y_col)+",rows");
var lines = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__40012){
var map__40013 = p__40012;
var map__40013__$1 = cljs.core.__destructure_map(map__40013);
var group = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40013__$1,new cljs.core.Keyword(null,"group","group",582596132));
var total = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40013__$1,new cljs.core.Keyword(null,"total","total",1916810418));
var count = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40013__$1,new cljs.core.Keyword(null,"count","count",2139924085));
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.simulator.csv_cell(group))+","+cljs.core.str.cljs$core$IFn$_invoke$arity$1(total)+","+cljs.core.str.cljs$core$IFn$_invoke$arity$1(count));
}),summary);
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",cljs.core.cons(header,lines));
});
bb_web_ds_tools.llm.simulator.derive_slug = (function bb_web_ds_tools$llm$simulator$derive_slug(source_path,x_field,y_field){
var base = (cljs.core.truth_(source_path)?clojure.string.replace(cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(source_path,/\//)),/\.[^.]+$/,""):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(y_field)+"_by_"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x_field)));
var cleaned = clojure.string.replace(clojure.string.replace(clojure.string.lower_case(base),/[^a-z0-9_-]+/,"_"),/^_+|_+$/,"");
if(clojure.string.blank_QMARK_(cleaned)){
return "metrics_analysis";
} else {
return cleaned;
}
});
bb_web_ds_tools.llm.simulator.format_clojure_code = (function bb_web_ds_tools$llm$simulator$format_clojure_code(source_path,x_field,y_field,chart_rows){
var sample = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2((12),chart_rows));
return (""+";; Demo analysis script"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(source_path)?(""+" for "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(source_path)):null))+"\n"+"(let [rows "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sample], 0)))+"\n"+"      grouped (reduce (fn [acc row]\n"+"                        (update acc (get row "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([x_field], 0)))+") (fnil + 0) (get row "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([y_field], 0)))+" 0)))\n"+"                      {}\n"+"                      rows)\n"+"      grand-total (reduce + 0 (vals grouped))]\n"+"  {:group-by "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([x_field], 0)))+"\n"+"   :metric "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([y_field], 0)))+"\n"+"   :totals grouped\n"+"   :grand-total grand-total\n"+"   :row-count (count rows)})\n");
});
bb_web_ds_tools.llm.simulator.format_python_code = (function bb_web_ds_tools$llm$simulator$format_python_code(source_path,x_field,y_field,chart_rows){
var json_rows = bb_web_ds_tools.llm.simulator.generate_json_compact(cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2((12),chart_rows)));
return (""+"# Demo Python analysis"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(source_path)?(""+" for "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(source_path)):null))+"\n"+"import json\n"+"import pandas as pd\n\n"+"rows = json.loads("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([json_rows], 0)))+")\n"+"df = pd.DataFrame(rows)\n"+"summary = df.groupby("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([x_field], 0)))+", as_index=False)["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([y_field], 0)))+"].sum()\n"+"print(summary.to_string(index=False))\n"+"summary\n");
});
bb_web_ds_tools.llm.simulator.format_r_code = (function bb_web_ds_tools$llm$simulator$format_r_code(source_path,x_field,y_field,summary){
var groups = clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__40024_SHARP_){
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"group","group",582596132).cljs$core$IFn$_invoke$arity$1(p1__40024_SHARP_)], 0));
}),summary));
var totals = clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"total","total",1916810418),summary));
return (""+"# Demo R analysis"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(source_path)?(""+" for "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(source_path)):null))+"\n"+"df <- data.frame(\n"+"  "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace(x_field,/[^a-zA-Z0-9_.]/,"_"))+" = c("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(groups)+"),\n"+"  "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace(y_field,/[^a-zA-Z0-9_.]/,"_"))+" = c("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(totals)+")\n"+")\n"+"print(df)\n"+"cat(\"Grand total:\", sum(df[[2]]), \"\\n\")\n");
});
bb_web_ds_tools.llm.simulator.format_tool_call_block = (function bb_web_ds_tools$llm$simulator$format_tool_call_block(tool_name,args){
return (""+"```tool_call\n"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.simulator.generate_json(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tool","tool",-1298696470),tool_name,new cljs.core.Keyword(null,"args","args",1315556576),args], null)))+"\n```");
});
/**
 * Deterministic offline/CI simulator that inspects uploaded CSV/JSON/EDN
 * workspace files (or falls back to sample sales metrics) and emits realistic
 * prose plus valid ```tool_call``` blocks for:
 * 1) `vfs_write_data` (summary CSV + Dataset registration)
 * 2) `code_write` in the requested `preferred-lang` (default "clojure")
 * 3) `plot_vega_lite` with a complete Vega-Lite v5 spec & inline values.
 */
bb_web_ds_tools.llm.simulator.simulate_response = (function bb_web_ds_tools$llm$simulator$simulate_response(p__40040){
var map__40041 = p__40040;
var map__40041__$1 = cljs.core.__destructure_map(map__40041);
var query = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40041__$1,new cljs.core.Keyword(null,"query","query",-1288509510));
var preferred_lang = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40041__$1,new cljs.core.Keyword(null,"preferred-lang","preferred-lang",1285988782));
var workspace_files = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40041__$1,new cljs.core.Keyword(null,"workspace-files","workspace-files",2129954136));
var lang = bb_web_ds_tools.llm.simulator.normalize_lang(preferred_lang);
var map__40042 = bb_web_ds_tools.llm.simulator.pick_workspace_dataset(query,workspace_files);
var map__40042__$1 = cljs.core.__destructure_map(map__40042);
var source_path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40042__$1,new cljs.core.Keyword(null,"source-path","source-path",-1955873712));
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40042__$1,new cljs.core.Keyword(null,"columns","columns",1998437288));
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40042__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var map__40043 = bb_web_ds_tools.llm.simulator.pick_chart_fields(columns,rows);
var map__40043__$1 = cljs.core.__destructure_map(map__40043);
var x_field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40043__$1,new cljs.core.Keyword(null,"x-field","x-field",668701803));
var y_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40043__$1,new cljs.core.Keyword(null,"y-label","y-label",414010672));
var color_field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40043__$1,new cljs.core.Keyword(null,"color-field","color-field",-1445350917));
var rows__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40043__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var summary = bb_web_ds_tools.llm.simulator.aggregate_summary(rows__$1,x_field,y_label);
var slug = bb_web_ds_tools.llm.simulator.derive_slug(source_path,x_field,y_label);
var data_path = (""+"/data/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(slug)+"_summary.csv");
var code_path = bb_web_ds_tools.llm.tools.recommended_path_for_lang(lang,slug);
var chart_path = (""+"/charts/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(slug)+"_chart.json");
var csv_out = bb_web_ds_tools.llm.simulator.summary__GT_csv(x_field,y_label,summary);
var ds_name = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.capitalize(clojure.string.replace(slug,/[_-]+/," ")))+" Summary");
var chart_title = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.capitalize(y_label))+" by "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.capitalize(x_field)));
var q_lower = clojure.string.lower_case((function (){var or__5162__auto__ = query;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());
var line_QMARK_ = cljs.core.boolean$((function (){var or__5162__auto__ = cljs.core.re_find(/\b(line|trend|over time|timeseries|timeline)\b/,q_lower);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.re_find(/(date|month|quarter|year|week|day)/,clojure.string.lower_case(x_field));
}
})());
var vega_spec = new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"$schema","$schema",1635092088),"https://vega.github.io/schema/vega-lite/v5.json",new cljs.core.Keyword(null,"title","title",636505583),chart_title,new cljs.core.Keyword(null,"width","width",-384071477),"container",new cljs.core.Keyword(null,"height","height",1025178622),(300),new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"values","values",372645556),cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2((50),rows__$1))], null),new cljs.core.Keyword(null,"mark","mark",-373816345),((line_QMARK_)?new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"line",new cljs.core.Keyword(null,"point","point",1813198264),true,new cljs.core.Keyword(null,"tooltip","tooltip",-1809677058),true], null):new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"bar",new cljs.core.Keyword(null,"tooltip","tooltip",-1809677058),true,new cljs.core.Keyword(null,"cornerRadiusTopLeft","cornerRadiusTopLeft",-1216951048),(4),new cljs.core.Keyword(null,"cornerRadiusTopRight","cornerRadiusTopRight",-2094306983),(4)], null)),new cljs.core.Keyword(null,"encoding","encoding",1728578272),(function (){var G__40044 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"field","field",-1302436500),x_field,new cljs.core.Keyword(null,"type","type",1174270348),"nominal",new cljs.core.Keyword(null,"axis","axis",-1215390822),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"labelAngle","labelAngle",-15299184),(0)], null),new cljs.core.Keyword(null,"title","title",636505583),clojure.string.capitalize(x_field)], null),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"field","field",-1302436500),y_label,new cljs.core.Keyword(null,"type","type",1174270348),"quantitative",new cljs.core.Keyword(null,"aggregate","aggregate",1511468442),"sum",new cljs.core.Keyword(null,"title","title",636505583),clojure.string.capitalize(y_label)], null)], null);
if(cljs.core.truth_(color_field)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__40044,new cljs.core.Keyword(null,"color","color",1011675173),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"field","field",-1302436500),color_field,new cljs.core.Keyword(null,"type","type",1174270348),"nominal"], null));
} else {
return G__40044;
}
})()], null);
var code_body = (function (){var G__40048 = lang;
switch (G__40048) {
case "python":
return bb_web_ds_tools.llm.simulator.format_python_code(source_path,x_field,y_label,rows__$1);

break;
case "r":
return bb_web_ds_tools.llm.simulator.format_r_code(source_path,x_field,y_label,summary);

break;
default:
return bb_web_ds_tools.llm.simulator.format_clojure_code(source_path,x_field,y_label,rows__$1);

}
})();
var prose_intro = (cljs.core.truth_(source_path)?(""+"Inspected `"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(source_path)+"` ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(rows__$1))+" rows, columns: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",columns))+"). "):(""+"No tabular workspace file was found, so I used the built-in sample sales dataset ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(rows__$1))+" rows). "));
var prose = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(prose_intro)+"I saved the aggregated summary to `"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(data_path)+"`, wrote a `"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(lang)+"` analysis script at `"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(code_path)+"`, and built a Vega-Lite v5 `"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((line_QMARK_)?"line":"bar"))+"` chart (`"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(chart_title)+"`) for Dashboard Plots & Portal.");
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n\n",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [prose,bb_web_ds_tools.llm.simulator.format_tool_call_block("vfs_write_data",new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"path","path",-188191168),data_path,new cljs.core.Keyword(null,"format","format",-1306924766),"csv",new cljs.core.Keyword(null,"content","content",15833224),csv_out,new cljs.core.Keyword(null,"dataset-name","dataset-name",1000135725),ds_name,new cljs.core.Keyword(null,"load-dataset?","load-dataset?",217196540),true], null)),bb_web_ds_tools.llm.simulator.format_tool_call_block("code_write",new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"lang","lang",-1819677104),lang,new cljs.core.Keyword(null,"path","path",-188191168),code_path,new cljs.core.Keyword(null,"code","code",1586293142),code_body,new cljs.core.Keyword(null,"open-tab?","open-tab?",1808006613),true], null)),bb_web_ds_tools.llm.simulator.format_tool_call_block("plot_vega_lite",new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"title","title",636505583),chart_title,new cljs.core.Keyword(null,"path","path",-188191168),chart_path,new cljs.core.Keyword(null,"data-path","data-path",674802181),data_path,new cljs.core.Keyword(null,"send-to-portal?","send-to-portal?",-201447828),true,new cljs.core.Keyword(null,"spec","spec",347520401),vega_spec], null))], null));
});

//# sourceMappingURL=bb_web_ds_tools.llm.simulator.js.map
