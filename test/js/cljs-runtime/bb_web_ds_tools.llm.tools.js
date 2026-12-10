import "./cljs_env.js";
import "./cljs.core.js";
import "./clojure.string.js";
import "./clojure.walk.js";
import "./malli.core.js";
import "./malli.error.js";
import "./malli.json_schema.js";
goog.provide('bb_web_ds_tools.llm.tools');
/**
 * Mapping from `code_write` language string to Code view tab keyword.
 */
bb_web_ds_tools.llm.tools.lang__GT_code_tab = new cljs.core.PersistentArrayMap(null, 3, ["clojure",new cljs.core.Keyword(null,"clojure-repl","clojure-repl",-863277991),"python",new cljs.core.Keyword(null,"pyodide","pyodide",-2009894763),"r",new cljs.core.Keyword(null,"r-repl","r-repl",-2114415565)], null);
/**
 * Ordered declarative specification of the 7 front-end tools exposed to LLMs.
 */
bb_web_ds_tools.llm.tools.tool_list = new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"category","category",-593092832),new cljs.core.Keyword(null,"schema","schema",-1582001791),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"target-view","target-view",-2032886926),new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"example","example",-1755779144),new cljs.core.Keyword("tool","id","tool/id",-1375657828),new cljs.core.Keyword(null,"approval","approval",396657342)],["List files and directories at a path (default \"/\") in the active Workspace VFS.",new cljs.core.Keyword(null,"vfs","vfs",-1881234018),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"map","map",1371690461),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"optional","optional",2053951509),true], null),new cljs.core.Keyword(null,"string","string",-1989541586)], null)], null),"vfs_list",new cljs.core.Keyword(null,"workspaces","workspaces",168825563),"List Workspace Files",new cljs.core.Keyword(null,"vfs_list","vfs_list",1897884378),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),"/"], null),new cljs.core.Keyword("vfs","list","vfs/list",764937886),new cljs.core.Keyword(null,"auto","auto",-566279492)]),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"category","category",-593092832),new cljs.core.Keyword(null,"schema","schema",-1582001791),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"target-view","target-view",-2032886926),new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"example","example",-1755779144),new cljs.core.Keyword("tool","id","tool/id",-1375657828),new cljs.core.Keyword(null,"approval","approval",396657342)],["Read a file from the active Workspace VFS, optionally truncated to max-chars.",new cljs.core.Keyword(null,"vfs","vfs",-1881234018),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"map","map",1371690461),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword(null,"string","string",-1989541586)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"max-chars","max-chars",899663888),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"optional","optional",2053951509),true], null),new cljs.core.Keyword(null,"int","int",-1741416922)], null)], null),"vfs_read",new cljs.core.Keyword(null,"workspaces","workspaces",168825563),"Read Workspace File",new cljs.core.Keyword(null,"vfs_read","vfs_read",-417953573),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),"/data/sales.csv",new cljs.core.Keyword(null,"max-chars","max-chars",899663888),(2000)], null),new cljs.core.Keyword("vfs","read","vfs/read",1139913226),new cljs.core.Keyword(null,"auto","auto",-566279492)]),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"category","category",-593092832),new cljs.core.Keyword(null,"schema","schema",-1582001791),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"target-view","target-view",-2032886926),new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"example","example",-1755779144),new cljs.core.Keyword("tool","id","tool/id",-1375657828),new cljs.core.Keyword(null,"approval","approval",396657342)],["Store structured data in the active Workspace VFS and optionally register it in Datasets.",new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"map","map",1371690461),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword(null,"string","string",-1989541586)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"format","format",-1306924766),new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"enum","enum",1679018432),"csv","tsv","json","edn","yaml","markdown","txt"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"content","content",15833224),new cljs.core.Keyword(null,"string","string",-1989541586)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dataset-name","dataset-name",1000135725),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"optional","optional",2053951509),true], null),new cljs.core.Keyword(null,"string","string",-1989541586)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"load-dataset?","load-dataset?",217196540),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"optional","optional",2053951509),true], null),new cljs.core.Keyword(null,"boolean","boolean",-1919418404)], null)], null),"vfs_write_data",new cljs.core.Keyword(null,"datasets","datasets",1896364419),"Write Structured Data",new cljs.core.Keyword(null,"vfs_write_data","vfs_write_data",-1219009132),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"path","path",-188191168),"/data/sales_summary.csv",new cljs.core.Keyword(null,"format","format",-1306924766),"csv",new cljs.core.Keyword(null,"content","content",15833224),"region,total_revenue\nNorth,27500\n",new cljs.core.Keyword(null,"dataset-name","dataset-name",1000135725),"Sales Summary",new cljs.core.Keyword(null,"load-dataset?","load-dataset?",217196540),true], null),new cljs.core.Keyword("vfs","write-data","vfs/write-data",1730616183),new cljs.core.Keyword(null,"confirm","confirm",-2004000608)]),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"category","category",-593092832),new cljs.core.Keyword(null,"schema","schema",-1582001791),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"target-view","target-view",-2032886926),new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"example","example",-1755779144),new cljs.core.Keyword("tool","id","tool/id",-1375657828),new cljs.core.Keyword(null,"approval","approval",396657342)],["Generate code (prefer \"clojure\", or \"python\" / \"r\"), save to Workspace VFS, and load into the Code editor/REPL (:clojure-repl, :pyodide, :r-repl).",new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"map","map",1371690461),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"lang","lang",-1819677104),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"enum","enum",1679018432),"clojure","python","r"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword(null,"string","string",-1989541586)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.Keyword(null,"string","string",-1989541586)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"open-tab?","open-tab?",1808006613),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"optional","optional",2053951509),true], null),new cljs.core.Keyword(null,"boolean","boolean",-1919418404)], null)], null),"code_write",new cljs.core.Keyword(null,"code-tab","code-tab",-2022166816),"Write Code & Open REPL",new cljs.core.Keyword(null,"code_write","code_write",411836243),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"lang","lang",-1819677104),"clojure",new cljs.core.Keyword(null,"path","path",-188191168),"/analysis/sales_summary.clj",new cljs.core.Keyword(null,"code","code",1586293142),"(reduce + [12400 9800 15100])",new cljs.core.Keyword(null,"open-tab?","open-tab?",1808006613),true], null),new cljs.core.Keyword("code","write","code/write",1796503929),new cljs.core.Keyword(null,"confirm","confirm",-2004000608)]),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"category","category",-593092832),new cljs.core.Keyword(null,"schema","schema",-1582001791),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"target-view","target-view",-2032886926),new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"example","example",-1755779144),new cljs.core.Keyword("tool","id","tool/id",-1375657828),new cljs.core.Keyword(null,"approval","approval",396657342)],["Build a Vega-Lite v5 dashboard spec, save in VFS /charts/..., submit to Portal, and show in Dashboard Plots UI.",new cljs.core.Keyword(null,"viz","viz",1470600829),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"map","map",1371690461),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"string","string",-1989541586)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"spec","spec",347520401),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"or","or",235744169),new cljs.core.Keyword(null,"string","string",-1989541586),new cljs.core.Keyword(null,"map","map",1371690461)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"optional","optional",2053951509),true], null),new cljs.core.Keyword(null,"string","string",-1989541586)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"data-path","data-path",674802181),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"optional","optional",2053951509),true], null),new cljs.core.Keyword(null,"string","string",-1989541586)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"send-to-portal?","send-to-portal?",-201447828),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"optional","optional",2053951509),true], null),new cljs.core.Keyword(null,"boolean","boolean",-1919418404)], null)], null),"plot_vega_lite",new cljs.core.Keyword(null,"vega-lite","vega-lite",-650304770),"Build Vega-Lite Plot",new cljs.core.Keyword(null,"plot_vega_lite","plot_vega_lite",-1676258362),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"title","title",636505583),"Revenue by Region",new cljs.core.Keyword(null,"path","path",-188191168),"/charts/revenue_by_region.json",new cljs.core.Keyword(null,"data-path","data-path",674802181),"/data/sales.csv",new cljs.core.Keyword(null,"send-to-portal?","send-to-portal?",-201447828),true,new cljs.core.Keyword(null,"spec","spec",347520401),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"$schema","$schema",1635092088),"https://vega.github.io/schema/vega-lite/v5.json",new cljs.core.Keyword(null,"mark","mark",-373816345),"bar",new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"values","values",372645556),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"region","region",270415120),"North",new cljs.core.Keyword(null,"revenue","revenue",943993380),(27500)], null)], null)], null),new cljs.core.Keyword(null,"encoding","encoding",1728578272),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"field","field",-1302436500),"region",new cljs.core.Keyword(null,"type","type",1174270348),"nominal"], null),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"field","field",-1302436500),"revenue",new cljs.core.Keyword(null,"type","type",1174270348),"quantitative"], null)], null)], null)], null),new cljs.core.Keyword("viz","plot-vega-lite","viz/plot-vega-lite",-184022812),new cljs.core.Keyword(null,"auto","auto",-566279492)]),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"category","category",-593092832),new cljs.core.Keyword(null,"schema","schema",-1582001791),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"target-view","target-view",-2032886926),new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"example","example",-1755779144),new cljs.core.Keyword("tool","id","tool/id",-1375657828),new cljs.core.Keyword(null,"approval","approval",396657342)],["Infer a Malli schema from a dataset file in Workspace VFS and optionally save to an EDN file.",new cljs.core.Keyword(null,"schema","schema",-1582001791),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"map","map",1371690461),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword(null,"string","string",-1989541586)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"save-to","save-to",-478647620),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"optional","optional",2053951509),true], null),new cljs.core.Keyword(null,"string","string",-1989541586)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"max-enum","max-enum",-1522169879),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"optional","optional",2053951509),true], null),new cljs.core.Keyword(null,"int","int",-1741416922)], null)], null),"malli_infer",new cljs.core.Keyword(null,"malli","malli",814072082),"Infer Malli Schema",new cljs.core.Keyword(null,"malli_infer","malli_infer",-1940096488),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"path","path",-188191168),"/data/sales.csv",new cljs.core.Keyword(null,"save-to","save-to",-478647620),"/schemas/sales.edn",new cljs.core.Keyword(null,"max-enum","max-enum",-1522169879),(20)], null),new cljs.core.Keyword("malli","infer","malli/infer",371462405),new cljs.core.Keyword(null,"auto","auto",-566279492)]),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"category","category",-593092832),new cljs.core.Keyword(null,"schema","schema",-1582001791),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"target-view","target-view",-2032886926),new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"example","example",-1755779144),new cljs.core.Keyword("tool","id","tool/id",-1375657828),new cljs.core.Keyword(null,"approval","approval",396657342)],["Compile a HoneySQL EDN query map string into formatted SQL and optionally save to VFS.",new cljs.core.Keyword(null,"sql","sql",1251448786),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"map","map",1371690461),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"query-edn","query-edn",-2059015228),new cljs.core.Keyword(null,"string","string",-1989541586)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"save-to","save-to",-478647620),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"optional","optional",2053951509),true], null),new cljs.core.Keyword(null,"string","string",-1989541586)], null)], null),"honeysql_compile",new cljs.core.Keyword(null,"honeysql","honeysql",1617091670),"Compile HoneySQL Query",new cljs.core.Keyword(null,"honeysql_compile","honeysql_compile",1802653533),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"query-edn","query-edn",-2059015228),"{:select [:region [[:sum :revenue] :total_revenue]] :from [:sales] :group-by [:region]}",new cljs.core.Keyword(null,"save-to","save-to",-478647620),"/queries/top_regions.edn"], null),new cljs.core.Keyword("honeysql","compile","honeysql/compile",968305666),new cljs.core.Keyword(null,"auto","auto",-566279492)])], null);
/**
 * Map from canonical string tool name to its declarative tool map.
 */
bb_web_ds_tools.llm.tools.tool_registry = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(cljs.core.juxt.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.identity)),bb_web_ds_tools.llm.tools.tool_list);
/**
 * Secondary index resolving `:id`, `:tool/id`, and namespaced string aliases.
 */
bb_web_ds_tools.llm.tools.tool_aliases = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,t){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(t),t),new cljs.core.Keyword("tool","id","tool/id",-1375657828).cljs$core$IFn$_invoke$arity$1(t),t),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.namespace(new cljs.core.Keyword("tool","id","tool/id",-1375657828).cljs$core$IFn$_invoke$arity$1(t)))+"/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword("tool","id","tool/id",-1375657828).cljs$core$IFn$_invoke$arity$1(t)))),t);
}),cljs.core.PersistentArrayMap.EMPTY,bb_web_ds_tools.llm.tools.tool_list);
/**
 * Looks up a tool definition by canonical string name (e.g. "vfs_read"),
 * keyword (:vfs_read or :vfs/read), or namespaced string alias.
 */
bb_web_ds_tools.llm.tools.get_tool = (function bb_web_ds_tools$llm$tools$get_tool(tool_id_or_name){
if(typeof tool_id_or_name === 'string'){
var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.tools.tool_registry,tool_id_or_name);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.tools.tool_aliases,tool_id_or_name);
}
} else {
if((tool_id_or_name instanceof cljs.core.Keyword)){
var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.tools.tool_registry,cljs.core.name(tool_id_or_name));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.tools.tool_aliases,tool_id_or_name);
}
} else {
return null;

}
}
});
/**
 * Recursively converts non-blank string map keys to keywords while keeping
 * existing keyword keys and non-map values intact.
 */
bb_web_ds_tools.llm.tools.normalize_args = (function bb_web_ds_tools$llm$tools$normalize_args(args){
return clojure.walk.postwalk((function (x){
if(cljs.core.map_QMARK_(x)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__62509){
var vec__62510 = p__62509;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62510,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62510,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [((((typeof k === 'string') && ((!(clojure.string.blank_QMARK_(k))))))?cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(k):k),v], null);
})),x);
} else {
return x;
}
}),args);
});
bb_web_ds_tools.llm.tools.format_tool_name = (function bb_web_ds_tools$llm$tools$format_tool_name(tool_name){
if(typeof tool_name === 'string'){
return tool_name;
} else {
if((tool_name instanceof cljs.core.Keyword)){
if(cljs.core.truth_(cljs.core.namespace(tool_name))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.namespace(tool_name))+"/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(tool_name)));
} else {
return cljs.core.name(tool_name);
}
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(tool_name));

}
}
});
/**
 * Validates `args` against the Malli schema for `tool-name`, handling both
 * string and keyword keys gracefully.
 * Returns `{:valid? true :tool tool-def :args normalized-args}` or
 * `{:valid? false :error humanized-error :tool-name tool-name}`.
 */
bb_web_ds_tools.llm.tools.validate_tool_call = (function bb_web_ds_tools$llm$tools$validate_tool_call(tool_name,args){
var temp__5823__auto__ = bb_web_ds_tools.llm.tools.get_tool(tool_name);
if(cljs.core.truth_(temp__5823__auto__)){
var tool_def = temp__5823__auto__;
var normalized = bb_web_ds_tools.llm.tools.normalize_args(args);
var schema = new cljs.core.Keyword(null,"schema","schema",-1582001791).cljs$core$IFn$_invoke$arity$1(tool_def);
if(cljs.core.truth_(malli.core.validate.cljs$core$IFn$_invoke$arity$2(schema,normalized))){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"valid?","valid?",-212412379),true,new cljs.core.Keyword(null,"tool","tool",-1298696470),tool_def,new cljs.core.Keyword(null,"args","args",1315556576),normalized], null);
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"valid?","valid?",-212412379),false,new cljs.core.Keyword(null,"error","error",-978969032),malli.error.humanize.cljs$core$IFn$_invoke$arity$1(malli.core.explain.cljs$core$IFn$_invoke$arity$2(schema,normalized)),new cljs.core.Keyword(null,"tool-name","tool-name",613742581),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(tool_def)], null);
}
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"valid?","valid?",-212412379),false,new cljs.core.Keyword(null,"error","error",-978969032),(""+"Unknown tool: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.tools.format_tool_name(tool_name))),new cljs.core.Keyword(null,"tool-name","tool-name",613742581),bb_web_ds_tools.llm.tools.format_tool_name(tool_name)], null);
}
});
/**
 * Compiles a tool's Malli `:schema` into a JSON Schema map via `malli.json-schema`.
 */
bb_web_ds_tools.llm.tools.tool__GT_json_schema = (function bb_web_ds_tools$llm$tools$tool__GT_json_schema(tool_id_or_def){
var temp__5825__auto__ = ((cljs.core.map_QMARK_(tool_id_or_def))?tool_id_or_def:bb_web_ds_tools.llm.tools.get_tool(tool_id_or_def));
if(cljs.core.truth_(temp__5825__auto__)){
var tool_def = temp__5825__auto__;
return malli.json_schema.transform.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"schema","schema",-1582001791).cljs$core$IFn$_invoke$arity$1(tool_def));
} else {
return null;
}
});
bb_web_ds_tools.llm.tools.sanitize_slug = (function bb_web_ds_tools$llm$tools$sanitize_slug(slug){
var cleaned = clojure.string.replace(clojure.string.replace(clojure.string.lower_case(clojure.string.replace(clojure.string.trim((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = slug;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})()))),/\.(?:clj|cljs|cljc|bb|py|r|R)$/,"")),/[^a-z0-9_-]+/,"_"),/^[_-]+|[_-]+$/,"");
if(clojure.string.blank_QMARK_(cleaned)){
return "analysis";
} else {
return cleaned;
}
});
/**
 * Returns the recommended Workspace VFS path for `lang` and `slug`:
 * - "clojure" -> "/analysis/<slug>.clj"
 * - "python"  -> "/experiments/<slug>.py"
 * - "r"       -> "/scripts/<slug>.R"
 */
bb_web_ds_tools.llm.tools.recommended_path_for_lang = (function bb_web_ds_tools$llm$tools$recommended_path_for_lang(lang,slug){
var norm_lang = (function (){var G__62513 = (((lang instanceof cljs.core.Keyword))?cljs.core.name(lang):((typeof lang === 'string')?lang:null
));
var G__62513__$1 = (((G__62513 == null))?null:clojure.string.trim(G__62513));
if((G__62513__$1 == null)){
return null;
} else {
return clojure.string.lower_case(G__62513__$1);
}
})();
var clean_slug = bb_web_ds_tools.llm.tools.sanitize_slug(slug);
var G__62514 = norm_lang;
switch (G__62514) {
case "clojure":
return (""+"/analysis/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clean_slug)+".clj");

break;
case "python":
return (""+"/experiments/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clean_slug)+".py");

break;
case "r":
return (""+"/scripts/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clean_slug)+".R");

break;
default:
return (""+"/scripts/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clean_slug)+".txt");

}
});
bb_web_ds_tools.llm.tools.describe_type = (function bb_web_ds_tools$llm$tools$describe_type(s){
if((s instanceof cljs.core.Keyword)){
return cljs.core.name(s);
} else {
if(cljs.core.vector_QMARK_(s)){
var head = cljs.core.first(s);
var tail = cljs.core.rest(s);
var G__62516 = head;
var G__62516__$1 = (((G__62516 instanceof cljs.core.Keyword))?G__62516.fqn:null);
switch (G__62516__$1) {
case "enum":
return (""+"enum("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__62515_SHARP_){
if(typeof p1__62515_SHARP_ === 'string'){
return p1__62515_SHARP_;
} else {
return cljs.core.name(p1__62515_SHARP_);
}
}),tail)))+")");

break;
case "or":
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2(bb_web_ds_tools.llm.tools.describe_type,tail));

break;
default:
return cljs.core.name(head);

}
} else {
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([s], 0));

}
}
});
bb_web_ds_tools.llm.tools.describe_schema_args = (function bb_web_ds_tools$llm$tools$describe_schema_args(schema){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__62518){
var vec__62519 = p__62518;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62519,(0),null);
var props = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62519,(1),null);
var child = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__62519,(2),null);
var opt_QMARK_ = new cljs.core.Keyword(null,"optional","optional",2053951509).cljs$core$IFn$_invoke$arity$1(props);
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(k))+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(opt_QMARK_)?"?":null))+": "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.tools.describe_type(malli.core.form.cljs$core$IFn$_invoke$arity$1(child))));
}),malli.core.children.cljs$core$IFn$_invoke$arity$1(malli.core.schema.cljs$core$IFn$_invoke$arity$1(schema))));
});
/**
 * Renders concise tool documentation & Malli argument signatures for Gemma 4.
 */
bb_web_ds_tools.llm.tools.render_tools_prompt = (function bb_web_ds_tools$llm$tools$render_tools_prompt(var_args){
var G__62523 = arguments.length;
switch (G__62523) {
case 0:
return bb_web_ds_tools.llm.tools.render_tools_prompt.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return bb_web_ds_tools.llm.tools.render_tools_prompt.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(bb_web_ds_tools.llm.tools.render_tools_prompt.cljs$core$IFn$_invoke$arity$0 = (function (){
return bb_web_ds_tools.llm.tools.render_tools_prompt.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}));

(bb_web_ds_tools.llm.tools.render_tools_prompt.cljs$core$IFn$_invoke$arity$1 = (function (p__62524){
var map__62525 = p__62524;
var map__62525__$1 = cljs.core.__destructure_map(map__62525);
var preferred_lang = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__62525__$1,new cljs.core.Keyword(null,"preferred-lang","preferred-lang",1285988782),"clojure");
var tools = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__62525__$1,new cljs.core.Keyword(null,"tools","tools",-1241731990),bb_web_ds_tools.llm.tools.tool_list);
var lang_str = (((preferred_lang instanceof cljs.core.Keyword))?cljs.core.name(preferred_lang):(function (){var or__5162__auto__ = preferred_lang;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "clojure";
}
})());
var tool_lines = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__62526){
var map__62527 = p__62526;
var map__62527__$1 = cljs.core.__destructure_map(map__62527);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62527__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var description = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62527__$1,new cljs.core.Keyword(null,"description","description",-1428560544));
var schema = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__62527__$1,new cljs.core.Keyword(null,"schema","schema",-1582001791));
return (""+"- `"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+"` ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.llm.tools.describe_schema_args(schema))+"): "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(description));
}),tools);
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, ["Available Front-End Tools:","Invoke tools ONLY inside fenced blocks using exact JSON:","```tool_call","{\"tool\": \"<tool_name>\", \"args\": {<arguments>}}","```",""], null),tool_lines,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["",(""+"Tool Conventions: Prefer `"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(lang_str)+"` for `code_write` unless asked otherwise; "+"use paths `/analysis/<slug>.clj`, `/experiments/<slug>.py`, `/scripts/<slug>.R`; "+"save cleaned tables with `vfs_write_data`; emit Vega-Lite v5 specs with `plot_vega_lite` (`path` under `/charts/...`, `send-to-portal?`: true).")], null)], 0)));
}));

(bb_web_ds_tools.llm.tools.render_tools_prompt.cljs$lang$maxFixedArity = 1);


//# sourceMappingURL=bb_web_ds_tools.llm.tools.js.map
