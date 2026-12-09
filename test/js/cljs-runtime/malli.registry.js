import "./cljs_env.js";
import "./cljs.core.js";
goog.provide('malli.registry');
/**
 * @define {string}
 * @type {string}
 */
malli.registry.mode = goog.define("malli.registry.mode","default");
/**
 * @define {string}
 * @type {string}
 */
malli.registry.type = goog.define("malli.registry.type","default");

/**
 * @interface
 */
malli.registry.Registry = function(){};

var malli$registry$Registry$_schema$dyn_43649 = (function (this$,type){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (malli.registry._schema[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(this$,type) : m__5520__auto__.call(null,this$,type));
} else {
var m__5518__auto__ = (malli.registry._schema["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(this$,type) : m__5518__auto__.call(null,this$,type));
} else {
throw cljs.core.missing_protocol("Registry.-schema",this$);
}
}
});
/**
 * returns the schema from a registry
 */
malli.registry._schema = (function malli$registry$_schema(this$,type){
if((((!((this$ == null)))) && ((!((this$.malli$registry$Registry$_schema$arity$2 == null)))))){
return this$.malli$registry$Registry$_schema$arity$2(this$,type);
} else {
return malli$registry$Registry$_schema$dyn_43649(this$,type);
}
});

var malli$registry$Registry$_schemas$dyn_43650 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (malli.registry._schemas[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (malli.registry._schemas["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("Registry.-schemas",this$);
}
}
});
/**
 * returns all schemas from a registry
 */
malli.registry._schemas = (function malli$registry$_schemas(this$){
if((((!((this$ == null)))) && ((!((this$.malli$registry$Registry$_schemas$arity$1 == null)))))){
return this$.malli$registry$Registry$_schemas$arity$1(this$);
} else {
return malli$registry$Registry$_schemas$dyn_43650(this$);
}
});

malli.registry.registry_QMARK_ = (function malli$registry$registry_QMARK_(x){
if((!((x == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === x.malli$registry$Registry$)))){
return true;
} else {
return false;
}
} else {
return false;
}
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry43456 = (function (m,fm,meta43457){
this.m = m;
this.fm = fm;
this.meta43457 = meta43457;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry43456.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_43458,meta43457__$1){
var self__ = this;
var _43458__$1 = this;
return (new malli.registry.t_malli$registry43456(self__.m,self__.fm,meta43457__$1));
}));

(malli.registry.t_malli$registry43456.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_43458){
var self__ = this;
var _43458__$1 = this;
return self__.meta43457;
}));

(malli.registry.t_malli$registry43456.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry43456.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return self__.fm.get(type);
}));

(malli.registry.t_malli$registry43456.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.m;
}));

(malli.registry.t_malli$registry43456.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"m","m",-1021758608,null),new cljs.core.Symbol(null,"fm","fm",-1190690268,null),new cljs.core.Symbol(null,"meta43457","meta43457",-1122922316,null)], null);
}));

(malli.registry.t_malli$registry43456.cljs$lang$type = true);

(malli.registry.t_malli$registry43456.cljs$lang$ctorStr = "malli.registry/t_malli$registry43456");

(malli.registry.t_malli$registry43456.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry43456");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry43456.
 */
malli.registry.__GT_t_malli$registry43456 = (function malli$registry$__GT_t_malli$registry43456(m,fm,meta43457){
return (new malli.registry.t_malli$registry43456(m,fm,meta43457));
});


malli.registry.fast_registry = (function malli$registry$fast_registry(m){
var fm = m;
return (new malli.registry.t_malli$registry43456(m,fm,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry43466 = (function (m,meta43467){
this.m = m;
this.meta43467 = meta43467;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry43466.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_43468,meta43467__$1){
var self__ = this;
var _43468__$1 = this;
return (new malli.registry.t_malli$registry43466(self__.m,meta43467__$1));
}));

(malli.registry.t_malli$registry43466.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_43468){
var self__ = this;
var _43468__$1 = this;
return self__.meta43467;
}));

(malli.registry.t_malli$registry43466.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry43466.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return (self__.m.cljs$core$IFn$_invoke$arity$1 ? self__.m.cljs$core$IFn$_invoke$arity$1(type) : self__.m.call(null,type));
}));

(malli.registry.t_malli$registry43466.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.m;
}));

(malli.registry.t_malli$registry43466.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"m","m",-1021758608,null),new cljs.core.Symbol(null,"meta43467","meta43467",79478937,null)], null);
}));

(malli.registry.t_malli$registry43466.cljs$lang$type = true);

(malli.registry.t_malli$registry43466.cljs$lang$ctorStr = "malli.registry/t_malli$registry43466");

(malli.registry.t_malli$registry43466.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry43466");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry43466.
 */
malli.registry.__GT_t_malli$registry43466 = (function malli$registry$__GT_t_malli$registry43466(m,meta43467){
return (new malli.registry.t_malli$registry43466(m,meta43467));
});


malli.registry.simple_registry = (function malli$registry$simple_registry(m){
return (new malli.registry.t_malli$registry43466(m,cljs.core.PersistentArrayMap.EMPTY));
});
malli.registry.registry = (function malli$registry$registry(_QMARK_registry){
if((_QMARK_registry == null)){
return null;
} else {
if(malli.registry.registry_QMARK_(_QMARK_registry)){
return _QMARK_registry;
} else {
if(cljs.core.map_QMARK_(_QMARK_registry)){
return malli.registry.simple_registry(_QMARK_registry);
} else {
if((((!((_QMARK_registry == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === _QMARK_registry.malli$registry$Registry$))))?true:(((!_QMARK_registry.cljs$lang$protocol_mask$partition$))?cljs.core.native_satisfies_QMARK_(malli.registry.Registry,_QMARK_registry):false)):cljs.core.native_satisfies_QMARK_(malli.registry.Registry,_QMARK_registry))){
return _QMARK_registry;
} else {
return null;
}
}
}
}
});
malli.registry.registry_STAR_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(malli.registry.simple_registry(cljs.core.PersistentArrayMap.EMPTY));
malli.registry.set_default_registry_BANG_ = (function malli$registry$set_default_registry_BANG_(_QMARK_registry){
if((!((malli.registry.mode === "strict")))){
return cljs.core.reset_BANG_(malli.registry.registry_STAR_,malli.registry.registry(_QMARK_registry));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("can't set default registry, invalid mode",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"mode","mode",654403691),malli.registry.mode,new cljs.core.Keyword(null,"type","type",1174270348),malli.registry.type], null));
}
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry43501 = (function (meta43502){
this.meta43502 = meta43502;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry43501.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_43503,meta43502__$1){
var self__ = this;
var _43503__$1 = this;
return (new malli.registry.t_malli$registry43501(meta43502__$1));
}));

(malli.registry.t_malli$registry43501.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_43503){
var self__ = this;
var _43503__$1 = this;
return self__.meta43502;
}));

(malli.registry.t_malli$registry43501.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry43501.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return malli.registry._schema(cljs.core.deref(malli.registry.registry_STAR_),type);
}));

(malli.registry.t_malli$registry43501.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return malli.registry._schemas(cljs.core.deref(malli.registry.registry_STAR_));
}));

(malli.registry.t_malli$registry43501.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta43502","meta43502",1074783968,null)], null);
}));

(malli.registry.t_malli$registry43501.cljs$lang$type = true);

(malli.registry.t_malli$registry43501.cljs$lang$ctorStr = "malli.registry/t_malli$registry43501");

(malli.registry.t_malli$registry43501.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry43501");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry43501.
 */
malli.registry.__GT_t_malli$registry43501 = (function malli$registry$__GT_t_malli$registry43501(meta43502){
return (new malli.registry.t_malli$registry43501(meta43502));
});


malli.registry.custom_default_registry = (function malli$registry$custom_default_registry(){
return (new malli.registry.t_malli$registry43501(cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry43548 = (function (_QMARK_registries,registries,meta43549){
this._QMARK_registries = _QMARK_registries;
this.registries = registries;
this.meta43549 = meta43549;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry43548.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_43550,meta43549__$1){
var self__ = this;
var _43550__$1 = this;
return (new malli.registry.t_malli$registry43548(self__._QMARK_registries,self__.registries,meta43549__$1));
}));

(malli.registry.t_malli$registry43548.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_43550){
var self__ = this;
var _43550__$1 = this;
return self__.meta43549;
}));

(malli.registry.t_malli$registry43548.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry43548.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return cljs.core.some((function (p1__43546_SHARP_){
return malli.registry._schema(p1__43546_SHARP_,type);
}),self__.registries);
}));

(malli.registry.t_malli$registry43548.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$2(cljs.core.merge,cljs.core.map.cljs$core$IFn$_invoke$arity$2(malli.registry._schemas,cljs.core.reverse(self__.registries)));
}));

(malli.registry.t_malli$registry43548.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"?registries","?registries",2135368100,null),new cljs.core.Symbol(null,"registries","registries",-1366064418,null),new cljs.core.Symbol(null,"meta43549","meta43549",1846221074,null)], null);
}));

(malli.registry.t_malli$registry43548.cljs$lang$type = true);

(malli.registry.t_malli$registry43548.cljs$lang$ctorStr = "malli.registry/t_malli$registry43548");

(malli.registry.t_malli$registry43548.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry43548");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry43548.
 */
malli.registry.__GT_t_malli$registry43548 = (function malli$registry$__GT_t_malli$registry43548(_QMARK_registries,registries,meta43549){
return (new malli.registry.t_malli$registry43548(_QMARK_registries,registries,meta43549));
});


malli.registry.composite_registry = (function malli$registry$composite_registry(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43692 = arguments.length;
var i__5898__auto___43693 = (0);
while(true){
if((i__5898__auto___43693 < len__5897__auto___43692)){
args__5903__auto__.push((arguments[i__5898__auto___43693]));

var G__43694 = (i__5898__auto___43693 + (1));
i__5898__auto___43693 = G__43694;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return malli.registry.composite_registry.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(malli.registry.composite_registry.cljs$core$IFn$_invoke$arity$variadic = (function (_QMARK_registries){
var registries = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(malli.registry.registry,_QMARK_registries);
return (new malli.registry.t_malli$registry43548(_QMARK_registries,registries,cljs.core.PersistentArrayMap.EMPTY));
}));

(malli.registry.composite_registry.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(malli.registry.composite_registry.cljs$lang$applyTo = (function (seq43547){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43547));
}));


/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry43563 = (function (db,meta43564){
this.db = db;
this.meta43564 = meta43564;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry43563.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_43565,meta43564__$1){
var self__ = this;
var _43565__$1 = this;
return (new malli.registry.t_malli$registry43563(self__.db,meta43564__$1));
}));

(malli.registry.t_malli$registry43563.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_43565){
var self__ = this;
var _43565__$1 = this;
return self__.meta43564;
}));

(malli.registry.t_malli$registry43563.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry43563.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return malli.registry._schema(malli.registry.registry(cljs.core.deref(self__.db)),type);
}));

(malli.registry.t_malli$registry43563.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return malli.registry._schemas(malli.registry.registry(cljs.core.deref(self__.db)));
}));

(malli.registry.t_malli$registry43563.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"db","db",-1661185010,null),new cljs.core.Symbol(null,"meta43564","meta43564",-974146579,null)], null);
}));

(malli.registry.t_malli$registry43563.cljs$lang$type = true);

(malli.registry.t_malli$registry43563.cljs$lang$ctorStr = "malli.registry/t_malli$registry43563");

(malli.registry.t_malli$registry43563.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry43563");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry43563.
 */
malli.registry.__GT_t_malli$registry43563 = (function malli$registry$__GT_t_malli$registry43563(db,meta43564){
return (new malli.registry.t_malli$registry43563(db,meta43564));
});


malli.registry.mutable_registry = (function malli$registry$mutable_registry(db){
return (new malli.registry.t_malli$registry43563(db,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry43571 = (function (meta43572){
this.meta43572 = meta43572;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry43571.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_43573,meta43572__$1){
var self__ = this;
var _43573__$1 = this;
return (new malli.registry.t_malli$registry43571(meta43572__$1));
}));

(malli.registry.t_malli$registry43571.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_43573){
var self__ = this;
var _43573__$1 = this;
return self__.meta43572;
}));

(malli.registry.t_malli$registry43571.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry43571.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
if(cljs.core.var_QMARK_(type)){
return cljs.core.deref(type);
} else {
return null;
}
}));

(malli.registry.t_malli$registry43571.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return null;
}));

(malli.registry.t_malli$registry43571.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta43572","meta43572",-519116167,null)], null);
}));

(malli.registry.t_malli$registry43571.cljs$lang$type = true);

(malli.registry.t_malli$registry43571.cljs$lang$ctorStr = "malli.registry/t_malli$registry43571");

(malli.registry.t_malli$registry43571.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry43571");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry43571.
 */
malli.registry.__GT_t_malli$registry43571 = (function malli$registry$__GT_t_malli$registry43571(meta43572){
return (new malli.registry.t_malli$registry43571(meta43572));
});


malli.registry.var_registry = (function malli$registry$var_registry(){
return (new malli.registry.t_malli$registry43571(cljs.core.PersistentArrayMap.EMPTY));
});
malli.registry._STAR_registry_STAR_ = cljs.core.PersistentArrayMap.EMPTY;

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry43603 = (function (meta43604){
this.meta43604 = meta43604;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry43603.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_43605,meta43604__$1){
var self__ = this;
var _43605__$1 = this;
return (new malli.registry.t_malli$registry43603(meta43604__$1));
}));

(malli.registry.t_malli$registry43603.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_43605){
var self__ = this;
var _43605__$1 = this;
return self__.meta43604;
}));

(malli.registry.t_malli$registry43603.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry43603.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return malli.registry._schema(malli.registry.registry(malli.registry._STAR_registry_STAR_),type);
}));

(malli.registry.t_malli$registry43603.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return malli.registry._schemas(malli.registry.registry(malli.registry._STAR_registry_STAR_));
}));

(malli.registry.t_malli$registry43603.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta43604","meta43604",1864120224,null)], null);
}));

(malli.registry.t_malli$registry43603.cljs$lang$type = true);

(malli.registry.t_malli$registry43603.cljs$lang$ctorStr = "malli.registry/t_malli$registry43603");

(malli.registry.t_malli$registry43603.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry43603");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry43603.
 */
malli.registry.__GT_t_malli$registry43603 = (function malli$registry$__GT_t_malli$registry43603(meta43604){
return (new malli.registry.t_malli$registry43603(meta43604));
});


malli.registry.dynamic_registry = (function malli$registry$dynamic_registry(){
return (new malli.registry.t_malli$registry43603(cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry43611 = (function (default_registry,provider,cache_STAR_,registry_STAR_,meta43612){
this.default_registry = default_registry;
this.provider = provider;
this.cache_STAR_ = cache_STAR_;
this.registry_STAR_ = registry_STAR_;
this.meta43612 = meta43612;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry43611.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_43613,meta43612__$1){
var self__ = this;
var _43613__$1 = this;
return (new malli.registry.t_malli$registry43611(self__.default_registry,self__.provider,self__.cache_STAR_,self__.registry_STAR_,meta43612__$1));
}));

(malli.registry.t_malli$registry43611.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_43613){
var self__ = this;
var _43613__$1 = this;
return self__.meta43612;
}));

(malli.registry.t_malli$registry43611.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry43611.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,name){
var self__ = this;
var ___$1 = this;
var or__5162__auto__ = (function (){var fexpr__43629 = cljs.core.deref(self__.cache_STAR_);
return (fexpr__43629.cljs$core$IFn$_invoke$arity$1 ? fexpr__43629.cljs$core$IFn$_invoke$arity$1(name) : fexpr__43629.call(null,name));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var temp__5825__auto__ = (function (){var G__43631 = name;
var G__43632 = cljs.core.deref(self__.registry_STAR_);
return (self__.provider.cljs$core$IFn$_invoke$arity$2 ? self__.provider.cljs$core$IFn$_invoke$arity$2(G__43631,G__43632) : self__.provider.call(null,G__43631,G__43632));
})();
if(cljs.core.truth_(temp__5825__auto__)){
var schema = temp__5825__auto__;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cache_STAR_,cljs.core.assoc,name,schema);

return schema;
} else {
return null;
}
}
}));

(malli.registry.t_malli$registry43611.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.cache_STAR_);
}));

(malli.registry.t_malli$registry43611.getBasis = (function (){
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"default-registry","default-registry",732204441,null),new cljs.core.Symbol(null,"provider","provider",1338474627,null),new cljs.core.Symbol(null,"cache*","cache*",-548597526,null),new cljs.core.Symbol(null,"registry*","registry*",-268031273,null),new cljs.core.Symbol(null,"meta43612","meta43612",1651472095,null)], null);
}));

(malli.registry.t_malli$registry43611.cljs$lang$type = true);

(malli.registry.t_malli$registry43611.cljs$lang$ctorStr = "malli.registry/t_malli$registry43611");

(malli.registry.t_malli$registry43611.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry43611");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry43611.
 */
malli.registry.__GT_t_malli$registry43611 = (function malli$registry$__GT_t_malli$registry43611(default_registry,provider,cache_STAR_,registry_STAR_,meta43612){
return (new malli.registry.t_malli$registry43611(default_registry,provider,cache_STAR_,registry_STAR_,meta43612));
});


malli.registry.lazy_registry = (function malli$registry$lazy_registry(default_registry,provider){
var cache_STAR_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var registry_STAR_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(default_registry);
return cljs.core.reset_BANG_(registry_STAR_,malli.registry.composite_registry.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([default_registry,(new malli.registry.t_malli$registry43611(default_registry,provider,cache_STAR_,registry_STAR_,cljs.core.PersistentArrayMap.EMPTY))], 0)));
});
/**
 * finds a schema from a registry
 */
malli.registry.schema = (function malli$registry$schema(registry,type){
return malli.registry._schema(registry,type);
});
/**
 * finds all schemas from a registry
 */
malli.registry.schemas = (function malli$registry$schemas(registry){
return malli.registry._schemas(registry);
});

//# sourceMappingURL=malli.registry.js.map
