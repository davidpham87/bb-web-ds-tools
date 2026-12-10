import "./cljs_env.js";
import "./cljs.core.js";
import "./re_frame.core.js";
import "./reagent.core.js";
import "./clojure.string.js";
import "./goog.object.object.js";
import "./bb_web_ds_tools.components.common.js";
import "./bb_web_ds_tools.components.editor.js";
import "./bb_web_ds_tools.components.honeysql.js";
import "./bb_web_ds_tools.components.layout.js";
import "./bb_web_ds_tools.components.layout.tool_view.js";
import "./bb_web_ds_tools.components.navigation.js";
import "./bb_web_ds_tools.portal.js";
import "./bb_web_ds_tools.runtime.duckdb.js";
import "./bb_web_ds_tools.theme.js";
goog.provide('bb_web_ds_tools.views.honeysql');
goog.scope(function(){
  bb_web_ds_tools.views.honeysql.goog$module$goog$object = goog.module.get('goog.object');
});
bb_web_ds_tools.views.honeysql.default_duckdb_state = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"result","result",1415092211),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null);
/**
 * Retrieves the HoneySQL state from the database.
 * 
 *   Args:
 *  db (map): The application database.
 * 
 *   Returns:
 *  map: A map containing :input and :output.
 */
bb_web_ds_tools.views.honeysql.get_honeysql_state = (function bb_web_ds_tools$views$honeysql$get_honeysql_state(db){
var user_input = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"honeysql","honeysql",1617091670),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
var component_state = new cljs.core.Keyword("bb-web-ds-tools.views.honeysql","honeysql","bb-web-ds-tools.views.honeysql/honeysql",98872056).cljs$core$IFn$_invoke$arity$1(db);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.Keyword(null,"input","input",556931961).cljs$core$IFn$_invoke$arity$1(user_input),new cljs.core.Keyword(null,"output","output",-1105869043),new cljs.core.Keyword(null,"output","output",-1105869043).cljs$core$IFn$_invoke$arity$1(component_state)], null);
});
re_frame.core.reg_fx(new cljs.core.Keyword("bb-web-ds-tools.views.honeysql","run-duckdb-fx","bb-web-ds-tools.views.honeysql/run-duckdb-fx",-1372444166),(function (p__65780){
var map__65781 = p__65780;
var map__65781__$1 = cljs.core.__destructure_map(map__65781);
var sql = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65781__$1,new cljs.core.Keyword(null,"sql","sql",1251448786));
var datasets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65781__$1,new cljs.core.Keyword(null,"datasets","datasets",1896364419));
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65781__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65781__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
return bb_web_ds_tools.runtime.duckdb.init_BANG_.cljs$core$IFn$_invoke$arity$0().then((function (_){
return bb_web_ds_tools.runtime.duckdb.sync_datasets_BANG_(datasets);
})).then((function (_){
return bb_web_ds_tools.runtime.duckdb.query_BANG_(sql);
})).then((function (result){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_success,result));
})).catch((function (err){
var msg = ((typeof err === 'string')?err:(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.object_QMARK_(err);
if(and__5160__auto__){
return bb_web_ds_tools.views.honeysql.goog$module$goog$object.get(err,"message");
} else {
return and__5160__auto__;
}
})())?bb_web_ds_tools.views.honeysql.goog$module$goog$object.get(err,"message"):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err))
));
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_failure,msg));
}));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("honeysql","initialize","honeysql/initialize",28712902),(function (db,_){
var existing_input = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"honeysql","honeysql",1617091670),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"input","input",556931961)], null));
return cljs.core.update.cljs$core$IFn$_invoke$arity$3((function (){var G__65792 = db;
if(clojure.string.blank_QMARK_(existing_input)){
return cljs.core.assoc_in(G__65792,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"honeysql","honeysql",1617091670),new cljs.core.Keyword(null,"default","default",-1987822328)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"input","input",556931961),"{:select [:id :username :email]\n :from [:users]\n :where [:and\n         [:= :active true]\n         [:> :created_at \"2023-01-01\"]]}"], null));
} else {
return G__65792;
}
})(),new cljs.core.Keyword("bb-web-ds-tools.views.honeysql","honeysql","bb-web-ds-tools.views.honeysql/honeysql",98872056),(function (p1__65791_SHARP_){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"output","output",-1105869043),"",new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),bb_web_ds_tools.views.honeysql.default_duckdb_state], null),p1__65791_SHARP_], 0));
}));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("honeysql","update-input","honeysql/update-input",1611103297),(function (db,p__65799){
var vec__65800 = p__65799;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65800,(0),null);
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65800,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"honeysql","honeysql",1617091670),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"input","input",556931961)], null),text);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("honeysql","convert-to-sql","honeysql/convert-to-sql",1363941562),(function (p__65803,_){
var map__65804 = p__65803;
var map__65804__$1 = cljs.core.__destructure_map(map__65804);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65804__$1,new cljs.core.Keyword(null,"db","db",993250759));
var map__65805 = bb_web_ds_tools.views.honeysql.get_honeysql_state(db);
var map__65805__$1 = cljs.core.__destructure_map(map__65805);
var input = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65805__$1,new cljs.core.Keyword(null,"input","input",556931961));
if(cljs.core.empty_QMARK_(input)){
return cljs.core.PersistentArrayMap.EMPTY;
} else {
var result = bb_web_ds_tools.components.honeysql.convert_to_sql(input);
var output = (cljs.core.truth_(new cljs.core.Keyword(null,"success","success",1890645906).cljs$core$IFn$_invoke$arity$1(result))?new cljs.core.Keyword(null,"output","output",-1105869043).cljs$core$IFn$_invoke$arity$1(result):new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(result));
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.honeysql","honeysql","bb-web-ds-tools.views.honeysql/honeysql",98872056),new cljs.core.Keyword(null,"output","output",-1105869043)], null),output)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("honeysql","run-duckdb","honeysql/run-duckdb",-1079638434),(function (p__65806,_){
var map__65807 = p__65806;
var map__65807__$1 = cljs.core.__destructure_map(map__65807);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65807__$1,new cljs.core.Keyword(null,"db","db",993250759));
var map__65808 = bb_web_ds_tools.views.honeysql.get_honeysql_state(db);
var map__65808__$1 = cljs.core.__destructure_map(map__65808);
var input = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65808__$1,new cljs.core.Keyword(null,"input","input",556931961));
if(clojure.string.blank_QMARK_(input)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.honeysql","honeysql","bb-web-ds-tools.views.honeysql/honeysql",98872056),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"result","result",1415092211),null,new cljs.core.Keyword(null,"error","error",-978969032),"Enter a HoneySQL map to execute."], null))], null);
} else {
var compiled = bb_web_ds_tools.components.honeysql.convert_to_sql(input);
if(cljs.core.truth_(new cljs.core.Keyword(null,"success","success",1890645906).cljs$core$IFn$_invoke$arity$1(compiled))){
var sql = new cljs.core.Keyword(null,"output","output",-1105869043).cljs$core$IFn$_invoke$arity$1(compiled);
var datasets = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"user-input","user-input",-504242422),new cljs.core.Keyword(null,"datasets","datasets",1896364419),new cljs.core.Keyword(null,"items","items",1031954938)], null),cljs.core.PersistentArrayMap.EMPTY);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.honeysql","honeysql","bb-web-ds-tools.views.honeysql/honeysql",98872056),new cljs.core.Keyword(null,"output","output",-1105869043)], null),sql),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.honeysql","honeysql","bb-web-ds-tools.views.honeysql/honeysql",98872056),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"result","result",1415092211),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null)),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.honeysql","run-duckdb-fx","bb-web-ds-tools.views.honeysql/run-duckdb-fx",-1372444166),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"sql","sql",1251448786),sql,new cljs.core.Keyword(null,"datasets","datasets",1896364419),datasets,new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","duckdb-result","honeysql/duckdb-result",1164543128)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","duckdb-error","honeysql/duckdb-error",825220221)], null)], null)], null)], null)], null);
} else {
var err_msg = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(compiled);
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.honeysql","honeysql","bb-web-ds-tools.views.honeysql/honeysql",98872056),new cljs.core.Keyword(null,"output","output",-1105869043)], null),err_msg),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.honeysql","honeysql","bb-web-ds-tools.views.honeysql/honeysql",98872056),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"result","result",1415092211),null,new cljs.core.Keyword(null,"error","error",-978969032),err_msg], null))], null);
}
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("honeysql","duckdb-result","honeysql/duckdb-result",1164543128),(function (db,p__65820){
var vec__65821 = p__65820;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65821,(0),null);
var result = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65821,(1),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.honeysql","honeysql","bb-web-ds-tools.views.honeysql/honeysql",98872056),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"result","result",1415092211),result,new cljs.core.Keyword(null,"error","error",-978969032),null], null));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("honeysql","duckdb-error","honeysql/duckdb-error",825220221),(function (db,p__65824){
var vec__65829 = p__65824;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65829,(0),null);
var err = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65829,(1),null);
var msg = ((typeof err === 'string')?err:(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.object_QMARK_(err);
if(and__5160__auto__){
return bb_web_ds_tools.views.honeysql.goog$module$goog$object.get(err,"message");
} else {
return and__5160__auto__;
}
})())?bb_web_ds_tools.views.honeysql.goog$module$goog$object.get(err,"message"):(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(err))
));
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.honeysql","honeysql","bb-web-ds-tools.views.honeysql/honeysql",98872056),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"result","result",1415092211),null,new cljs.core.Keyword(null,"error","error",-978969032),msg], null));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("honeysql","duckdb-send-to-portal","honeysql/duckdb-send-to-portal",1310038058),(function (p__65832,_){
var map__65833 = p__65832;
var map__65833__$1 = cljs.core.__destructure_map(map__65833);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65833__$1,new cljs.core.Keyword(null,"db","db",993250759));
var temp__5823__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.views.honeysql","honeysql","bb-web-ds-tools.views.honeysql/honeysql",98872056),new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729),new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.Keyword(null,"rows","rows",850049680)], null));
if(cljs.core.truth_(temp__5823__auto__)){
var rows = temp__5823__auto__;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.portal","submit","bb-web-ds-tools.portal/submit",1366041846),rows,new cljs.core.Keyword("portal.viewer","table","portal.viewer/table",-566304232)], null)], null)], null)], null);
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
}));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("honeysql","user-input-root","honeysql/user-input-root",2072182455),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("bb-web-ds-tools.core","user-input","bb-web-ds-tools.core/user-input",1937733608)], null),(function (user_input,_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(user_input,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"honeysql","honeysql",1617091670),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("honeysql","component-root","honeysql/component-root",36074719),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (db,_){
return new cljs.core.Keyword("bb-web-ds-tools.views.honeysql","honeysql","bb-web-ds-tools.views.honeysql/honeysql",98872056).cljs$core$IFn$_invoke$arity$1(db);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("honeysql","input","honeysql/input",201662062),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","user-input-root","honeysql/user-input-root",2072182455)], null),(function (root,_){
return new cljs.core.Keyword(null,"input","input",556931961).cljs$core$IFn$_invoke$arity$1(root);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("honeysql","output","honeysql/output",-656227780),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","component-root","honeysql/component-root",36074719)], null),(function (root,_){
return new cljs.core.Keyword(null,"output","output",-1105869043).cljs$core$IFn$_invoke$arity$1(root);
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("honeysql","duckdb-state","honeysql/duckdb-state",1340001451),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","component-root","honeysql/component-root",36074719)], null),(function (root,_){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([bb_web_ds_tools.views.honeysql.default_duckdb_state,new cljs.core.Keyword(null,"duckdb","duckdb",-1562314729).cljs$core$IFn$_invoke$arity$1(root)], 0));
})], 0));
re_frame.core.reg_sub.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword("honeysql","panel-state","honeysql/panel-state",-660162611),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","input","honeysql/input",201662062)], null),new cljs.core.Keyword(null,"<-","<-",760412998),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","output","honeysql/output",-656227780)], null),(function (p__65838,_){
var vec__65839 = p__65838;
var input = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65839,(0),null);
var output = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65839,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"input","input",556931961),input,new cljs.core.Keyword(null,"output","output",-1105869043),output], null);
})], 0));
bb_web_ds_tools.views.honeysql.format_cell = (function bb_web_ds_tools$views$honeysql$format_cell(v){
if((v == null)){
return "null";
} else {
if(((cljs.core.map_QMARK_(v)) || (cljs.core.vector_QMARK_(v)))){
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([v], 0));
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v));

}
}
});
bb_web_ds_tools.views.honeysql.duckdb_result_panel = (function bb_web_ds_tools$views$honeysql$duckdb_result_panel(p__65844){
var map__65845 = p__65844;
var map__65845__$1 = cljs.core.__destructure_map(map__65845);
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65845__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var result = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65845__$1,new cljs.core.Keyword(null,"result","result",1415092211));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65845__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var cols = new cljs.core.Keyword(null,"columns","columns",1998437288).cljs$core$IFn$_invoke$arity$1(result);
var col_names = (function (){var or__5162__auto__ = cljs.core.seq(new cljs.core.Keyword(null,"column-names","column-names",1982574647).cljs$core$IFn$_invoke$arity$1(result));
if(or__5162__auto__){
return or__5162__auto__;
} else {
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.name,cols);
}
})();
var rows = new cljs.core.Keyword(null,"rows","rows",850049680).cljs$core$IFn$_invoke$arity$1(result);
var max_rows = (200);
var shown_rows = cljs.core.take.cljs$core$IFn$_invoke$arity$2(max_rows,rows);
var caption_id = "honeysql-duckdb-result-caption";
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_col,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"gap-2 rounded border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_card)+" p-3 max-h-[55%] overflow-hidden")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center justify-between flex-wrap gap-2"], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.flex_row,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-bold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_accent))], null),"DuckDB-WASM Result"], null),(cljs.core.truth_(result)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs px-2 py-0.5 rounded bg-black/20 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"row-count","row-count",1060167988).cljs$core$IFn$_invoke$arity$2(result,cljs.core.count(rows)))+" rows")], null):null),((typeof new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978).cljs$core$IFn$_invoke$arity$1(result) === 'number')?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs px-2 py-0.5 rounded bg-black/20 font-mono text-green-300")], null),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"elapsed-ms","elapsed-ms",436005978).cljs$core$IFn$_invoke$arity$1(result).toFixed((2)))+" ms")], null):null),(cljs.core.truth_(loading_QMARK_)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),"status",new cljs.core.Keyword(null,"class","class",-2030961996),"inline-flex items-center gap-2 text-xs text-yellow-400"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"progress","progress",244323547),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Executing query on DuckDB-WASM",new cljs.core.Keyword(null,"class","class",-2030961996),"w-16 h-2"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),"Executing on DuckDB-WASM..."], null)], null):null)], null),(cljs.core.truth_(result)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"xs","xs",649443341),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","duckdb-send-to-portal","honeysql/duckdb-send-to-portal",1310038058)], null));
})], null),"Send to Portal"], null):null)], null),(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),"alert",new cljs.core.Keyword(null,"class","class",-2030961996),"p-2 rounded border border-red-500/60 bg-red-950/40 text-red-200 text-xs font-mono whitespace-pre-wrap"], null),error], null):null),(cljs.core.truth_(result)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"tab-index","tab-index",895755393),(0),new cljs.core.Keyword(null,"role","role",-736691072),"region",new cljs.core.Keyword(null,"aria-labelledby","aria-labelledby",1817118667),caption_id,new cljs.core.Keyword(null,"class","class",-2030961996),(""+"overflow-auto flex-grow "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_table_body)+" rounded shadow-md border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_subtle)+" focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.table,cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"caption","caption",-855383902),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),caption_id,new cljs.core.Keyword(null,"class","class",-2030961996),"sr-only"], null),(""+"DuckDB-WASM query results ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"row-count","row-count",1060167988).cljs$core$IFn$_invoke$arity$2(result,cljs.core.count(rows)))+" rows)")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.thead,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"sticky top-0 z-10 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.bg_table_head))], null),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tr,cljs.core.PersistentArrayMap.EMPTY], null),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (idx,cname){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.th,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"scope","scope",-439358418),"col"], null),cname], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null));
}),col_names))], null),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tbody,cljs.core.PersistentArrayMap.EMPTY], null),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (ridx,row){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.tr,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"[content-visibility:auto] [contain-intrinsic-size:auto_none_auto_32px]"], null)], null),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (cidx,col){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.td,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-mono text-xs"], null),bb_web_ds_tools.views.honeysql.format_cell(cljs.core.get.cljs$core$IFn$_invoke$arity$2(row,col))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cidx], null));
}),cols));
}),shown_rows))], null)], null):null)], null);
});
/**
 * Renders the HoneySQL view panel and initializes state on mount.
 * 
 *   Returns:
 *  vector: A hiccup vector.
 */
bb_web_ds_tools.views.honeysql.panel = (function bb_web_ds_tools$views$honeysql$panel(){
var state_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","panel-state","honeysql/panel-state",-660162611)], null));
var duck_sub = re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","duckdb-state","honeysql/duckdb-state",1340001451)], null));
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","initialize","honeysql/initialize",28712902)], null));

return (function (){
var map__65866 = cljs.core.deref(state_sub);
var map__65866__$1 = cljs.core.__destructure_map(map__65866);
var input = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65866__$1,new cljs.core.Keyword(null,"input","input",556931961));
var output = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65866__$1,new cljs.core.Keyword(null,"output","output",-1105869043));
var map__65867 = cljs.core.deref(duck_sub);
var map__65867__$1 = cljs.core.__destructure_map(map__65867);
var duck_state = map__65867__$1;
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65867__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var result = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65867__$1,new cljs.core.Keyword(null,"result","result",1415092211));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65867__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var show_duckdb_QMARK_ = (function (){var or__5162__auto__ = loading_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (((!((result == null)))) || ((!((error == null)))));
}
})();
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.layout.tool_view.tool_view,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"title","title",636505583),"Convert to SQL",new cljs.core.Keyword(null,"wiki-key","wiki-key",-1495409073),new cljs.core.Keyword(null,"honeysql","honeysql",1617091670),new cljs.core.Keyword(null,"editor","editor",-989377770),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.editor.monaco_editor,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"value","value",305978217),input,new cljs.core.Keyword(null,"language","language",-1591107564),"clojure",new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"rulers","rulers",756731282),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(80)], null)], null),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__65858_SHARP_){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","update-input","honeysql/update-input",1611103297),p1__65858_SHARP_], null));
})], null)], null),new cljs.core.Keyword(null,"actions","actions",-812656882),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","convert-to-sql","honeysql/convert-to-sql",1363941562)], null));
})], null),"Convert"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),loading_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("honeysql","run-duckdb","honeysql/run-duckdb",-1079638434)], null));
})], null),(cljs.core.truth_(loading_QMARK_)?"Running...":"Run on DuckDB-WASM")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),"CLI: ",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-black/20 p-1 rounded"], null),"bb -x bb-web-ds-tools.cli.honeysql/convert"], null)], null)], null),new cljs.core.Keyword(null,"output","output",-1105869043),(cljs.core.truth_(show_duckdb_QMARK_)?new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-col w-full h-full overflow-hidden p-4 gap-3"], null),((clojure.string.blank_QMARK_(output))?null:new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"shrink-0 space-y-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"text-xs font-semibold "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.text_secondary))], null),"Compiled SQL"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.components.common.pre_block,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"content","content",15833224),output,new cljs.core.Keyword(null,"class","class",-2030961996),"max-h-24 text-xs !p-2"], null)], null)], null)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.views.honeysql.duckdb_result_panel,duck_state], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(""+"flex-grow min-h-[180px] rounded overflow-hidden border "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bb_web_ds_tools.theme.border_default))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.portal.portal_panel,output], null)], null)], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bb_web_ds_tools.portal.portal_panel,output], null))], null)], null);
});
});

//# sourceMappingURL=bb_web_ds_tools.views.honeysql.js.map
