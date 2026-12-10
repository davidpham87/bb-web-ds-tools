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

var malli$registry$Registry$_schema$dyn_43761 = (function (this$,type){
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
return malli$registry$Registry$_schema$dyn_43761(this$,type);
}
});

var malli$registry$Registry$_schemas$dyn_43762 = (function (this$){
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
return malli$registry$Registry$_schemas$dyn_43762(this$);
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
malli.registry.t_malli$registry43647 = (function (m,fm,meta43648){
this.m = m;
this.fm = fm;
this.meta43648 = meta43648;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry43647.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_43649,meta43648__$1){
var self__ = this;
var _43649__$1 = this;
return (new malli.registry.t_malli$registry43647(self__.m,self__.fm,meta43648__$1));
}));

(malli.registry.t_malli$registry43647.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_43649){
var self__ = this;
var _43649__$1 = this;
return self__.meta43648;
}));

(malli.registry.t_malli$registry43647.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry43647.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return self__.fm.get(type);
}));

(malli.registry.t_malli$registry43647.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.m;
}));

(malli.registry.t_malli$registry43647.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"m","m",-1021758608,null),new cljs.core.Symbol(null,"fm","fm",-1190690268,null),new cljs.core.Symbol(null,"meta43648","meta43648",2098806843,null)], null);
}));

(malli.registry.t_malli$registry43647.cljs$lang$type = true);

(malli.registry.t_malli$registry43647.cljs$lang$ctorStr = "malli.registry/t_malli$registry43647");

(malli.registry.t_malli$registry43647.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry43647");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry43647.
 */
malli.registry.__GT_t_malli$registry43647 = (function malli$registry$__GT_t_malli$registry43647(m,fm,meta43648){
return (new malli.registry.t_malli$registry43647(m,fm,meta43648));
});


malli.registry.fast_registry = (function malli$registry$fast_registry(m){
var fm = m;
return (new malli.registry.t_malli$registry43647(m,fm,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry43653 = (function (m,meta43654){
this.m = m;
this.meta43654 = meta43654;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry43653.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_43655,meta43654__$1){
var self__ = this;
var _43655__$1 = this;
return (new malli.registry.t_malli$registry43653(self__.m,meta43654__$1));
}));

(malli.registry.t_malli$registry43653.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_43655){
var self__ = this;
var _43655__$1 = this;
return self__.meta43654;
}));

(malli.registry.t_malli$registry43653.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry43653.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return (self__.m.cljs$core$IFn$_invoke$arity$1 ? self__.m.cljs$core$IFn$_invoke$arity$1(type) : self__.m.call(null,type));
}));

(malli.registry.t_malli$registry43653.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.m;
}));

(malli.registry.t_malli$registry43653.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"m","m",-1021758608,null),new cljs.core.Symbol(null,"meta43654","meta43654",-2047922519,null)], null);
}));

(malli.registry.t_malli$registry43653.cljs$lang$type = true);

(malli.registry.t_malli$registry43653.cljs$lang$ctorStr = "malli.registry/t_malli$registry43653");

(malli.registry.t_malli$registry43653.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry43653");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry43653.
 */
malli.registry.__GT_t_malli$registry43653 = (function malli$registry$__GT_t_malli$registry43653(m,meta43654){
return (new malli.registry.t_malli$registry43653(m,meta43654));
});


malli.registry.simple_registry = (function malli$registry$simple_registry(m){
return (new malli.registry.t_malli$registry43653(m,cljs.core.PersistentArrayMap.EMPTY));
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
malli.registry.t_malli$registry43677 = (function (meta43678){
this.meta43678 = meta43678;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry43677.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_43679,meta43678__$1){
var self__ = this;
var _43679__$1 = this;
return (new malli.registry.t_malli$registry43677(meta43678__$1));
}));

(malli.registry.t_malli$registry43677.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_43679){
var self__ = this;
var _43679__$1 = this;
return self__.meta43678;
}));

(malli.registry.t_malli$registry43677.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry43677.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return malli.registry._schema(cljs.core.deref(malli.registry.registry_STAR_),type);
}));

(malli.registry.t_malli$registry43677.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return malli.registry._schemas(cljs.core.deref(malli.registry.registry_STAR_));
}));

(malli.registry.t_malli$registry43677.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta43678","meta43678",-1650278523,null)], null);
}));

(malli.registry.t_malli$registry43677.cljs$lang$type = true);

(malli.registry.t_malli$registry43677.cljs$lang$ctorStr = "malli.registry/t_malli$registry43677");

(malli.registry.t_malli$registry43677.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry43677");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry43677.
 */
malli.registry.__GT_t_malli$registry43677 = (function malli$registry$__GT_t_malli$registry43677(meta43678){
return (new malli.registry.t_malli$registry43677(meta43678));
});


malli.registry.custom_default_registry = (function malli$registry$custom_default_registry(){
return (new malli.registry.t_malli$registry43677(cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry43691 = (function (_QMARK_registries,registries,meta43692){
this._QMARK_registries = _QMARK_registries;
this.registries = registries;
this.meta43692 = meta43692;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry43691.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_43693,meta43692__$1){
var self__ = this;
var _43693__$1 = this;
return (new malli.registry.t_malli$registry43691(self__._QMARK_registries,self__.registries,meta43692__$1));
}));

(malli.registry.t_malli$registry43691.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_43693){
var self__ = this;
var _43693__$1 = this;
return self__.meta43692;
}));

(malli.registry.t_malli$registry43691.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry43691.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return cljs.core.some((function (p1__43689_SHARP_){
return malli.registry._schema(p1__43689_SHARP_,type);
}),self__.registries);
}));

(malli.registry.t_malli$registry43691.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$2(cljs.core.merge,cljs.core.map.cljs$core$IFn$_invoke$arity$2(malli.registry._schemas,cljs.core.reverse(self__.registries)));
}));

(malli.registry.t_malli$registry43691.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"?registries","?registries",2135368100,null),new cljs.core.Symbol(null,"registries","registries",-1366064418,null),new cljs.core.Symbol(null,"meta43692","meta43692",-1686853553,null)], null);
}));

(malli.registry.t_malli$registry43691.cljs$lang$type = true);

(malli.registry.t_malli$registry43691.cljs$lang$ctorStr = "malli.registry/t_malli$registry43691");

(malli.registry.t_malli$registry43691.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry43691");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry43691.
 */
malli.registry.__GT_t_malli$registry43691 = (function malli$registry$__GT_t_malli$registry43691(_QMARK_registries,registries,meta43692){
return (new malli.registry.t_malli$registry43691(_QMARK_registries,registries,meta43692));
});


malli.registry.composite_registry = (function malli$registry$composite_registry(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43787 = arguments.length;
var i__5898__auto___43788 = (0);
while(true){
if((i__5898__auto___43788 < len__5897__auto___43787)){
args__5903__auto__.push((arguments[i__5898__auto___43788]));

var G__43789 = (i__5898__auto___43788 + (1));
i__5898__auto___43788 = G__43789;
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
return (new malli.registry.t_malli$registry43691(_QMARK_registries,registries,cljs.core.PersistentArrayMap.EMPTY));
}));

(malli.registry.composite_registry.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(malli.registry.composite_registry.cljs$lang$applyTo = (function (seq43690){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43690));
}));


/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry43705 = (function (db,meta43706){
this.db = db;
this.meta43706 = meta43706;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry43705.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_43707,meta43706__$1){
var self__ = this;
var _43707__$1 = this;
return (new malli.registry.t_malli$registry43705(self__.db,meta43706__$1));
}));

(malli.registry.t_malli$registry43705.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_43707){
var self__ = this;
var _43707__$1 = this;
return self__.meta43706;
}));

(malli.registry.t_malli$registry43705.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry43705.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return malli.registry._schema(malli.registry.registry(cljs.core.deref(self__.db)),type);
}));

(malli.registry.t_malli$registry43705.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return malli.registry._schemas(malli.registry.registry(cljs.core.deref(self__.db)));
}));

(malli.registry.t_malli$registry43705.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"db","db",-1661185010,null),new cljs.core.Symbol(null,"meta43706","meta43706",-224063564,null)], null);
}));

(malli.registry.t_malli$registry43705.cljs$lang$type = true);

(malli.registry.t_malli$registry43705.cljs$lang$ctorStr = "malli.registry/t_malli$registry43705");

(malli.registry.t_malli$registry43705.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry43705");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry43705.
 */
malli.registry.__GT_t_malli$registry43705 = (function malli$registry$__GT_t_malli$registry43705(db,meta43706){
return (new malli.registry.t_malli$registry43705(db,meta43706));
});


malli.registry.mutable_registry = (function malli$registry$mutable_registry(db){
return (new malli.registry.t_malli$registry43705(db,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry43708 = (function (meta43709){
this.meta43709 = meta43709;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry43708.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_43710,meta43709__$1){
var self__ = this;
var _43710__$1 = this;
return (new malli.registry.t_malli$registry43708(meta43709__$1));
}));

(malli.registry.t_malli$registry43708.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_43710){
var self__ = this;
var _43710__$1 = this;
return self__.meta43709;
}));

(malli.registry.t_malli$registry43708.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry43708.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
if(cljs.core.var_QMARK_(type)){
return cljs.core.deref(type);
} else {
return null;
}
}));

(malli.registry.t_malli$registry43708.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return null;
}));

(malli.registry.t_malli$registry43708.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta43709","meta43709",1369298650,null)], null);
}));

(malli.registry.t_malli$registry43708.cljs$lang$type = true);

(malli.registry.t_malli$registry43708.cljs$lang$ctorStr = "malli.registry/t_malli$registry43708");

(malli.registry.t_malli$registry43708.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry43708");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry43708.
 */
malli.registry.__GT_t_malli$registry43708 = (function malli$registry$__GT_t_malli$registry43708(meta43709){
return (new malli.registry.t_malli$registry43708(meta43709));
});


malli.registry.var_registry = (function malli$registry$var_registry(){
return (new malli.registry.t_malli$registry43708(cljs.core.PersistentArrayMap.EMPTY));
});
malli.registry._STAR_registry_STAR_ = cljs.core.PersistentArrayMap.EMPTY;

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry43711 = (function (meta43712){
this.meta43712 = meta43712;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry43711.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_43713,meta43712__$1){
var self__ = this;
var _43713__$1 = this;
return (new malli.registry.t_malli$registry43711(meta43712__$1));
}));

(malli.registry.t_malli$registry43711.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_43713){
var self__ = this;
var _43713__$1 = this;
return self__.meta43712;
}));

(malli.registry.t_malli$registry43711.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry43711.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return malli.registry._schema(malli.registry.registry(malli.registry._STAR_registry_STAR_),type);
}));

(malli.registry.t_malli$registry43711.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return malli.registry._schemas(malli.registry.registry(malli.registry._STAR_registry_STAR_));
}));

(malli.registry.t_malli$registry43711.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta43712","meta43712",1646033252,null)], null);
}));

(malli.registry.t_malli$registry43711.cljs$lang$type = true);

(malli.registry.t_malli$registry43711.cljs$lang$ctorStr = "malli.registry/t_malli$registry43711");

(malli.registry.t_malli$registry43711.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry43711");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry43711.
 */
malli.registry.__GT_t_malli$registry43711 = (function malli$registry$__GT_t_malli$registry43711(meta43712){
return (new malli.registry.t_malli$registry43711(meta43712));
});


malli.registry.dynamic_registry = (function malli$registry$dynamic_registry(){
return (new malli.registry.t_malli$registry43711(cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry43724 = (function (default_registry,provider,cache_STAR_,registry_STAR_,meta43725){
this.default_registry = default_registry;
this.provider = provider;
this.cache_STAR_ = cache_STAR_;
this.registry_STAR_ = registry_STAR_;
this.meta43725 = meta43725;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry43724.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_43726,meta43725__$1){
var self__ = this;
var _43726__$1 = this;
return (new malli.registry.t_malli$registry43724(self__.default_registry,self__.provider,self__.cache_STAR_,self__.registry_STAR_,meta43725__$1));
}));

(malli.registry.t_malli$registry43724.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_43726){
var self__ = this;
var _43726__$1 = this;
return self__.meta43725;
}));

(malli.registry.t_malli$registry43724.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry43724.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,name){
var self__ = this;
var ___$1 = this;
var or__5162__auto__ = (function (){var fexpr__43732 = cljs.core.deref(self__.cache_STAR_);
return (fexpr__43732.cljs$core$IFn$_invoke$arity$1 ? fexpr__43732.cljs$core$IFn$_invoke$arity$1(name) : fexpr__43732.call(null,name));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var temp__5825__auto__ = (function (){var G__43733 = name;
var G__43734 = cljs.core.deref(self__.registry_STAR_);
return (self__.provider.cljs$core$IFn$_invoke$arity$2 ? self__.provider.cljs$core$IFn$_invoke$arity$2(G__43733,G__43734) : self__.provider.call(null,G__43733,G__43734));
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

(malli.registry.t_malli$registry43724.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.cache_STAR_);
}));

(malli.registry.t_malli$registry43724.getBasis = (function (){
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"default-registry","default-registry",732204441,null),new cljs.core.Symbol(null,"provider","provider",1338474627,null),new cljs.core.Symbol(null,"cache*","cache*",-548597526,null),new cljs.core.Symbol(null,"registry*","registry*",-268031273,null),new cljs.core.Symbol(null,"meta43725","meta43725",-373924048,null)], null);
}));

(malli.registry.t_malli$registry43724.cljs$lang$type = true);

(malli.registry.t_malli$registry43724.cljs$lang$ctorStr = "malli.registry/t_malli$registry43724");

(malli.registry.t_malli$registry43724.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry43724");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry43724.
 */
malli.registry.__GT_t_malli$registry43724 = (function malli$registry$__GT_t_malli$registry43724(default_registry,provider,cache_STAR_,registry_STAR_,meta43725){
return (new malli.registry.t_malli$registry43724(default_registry,provider,cache_STAR_,registry_STAR_,meta43725));
});


malli.registry.lazy_registry = (function malli$registry$lazy_registry(default_registry,provider){
var cache_STAR_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var registry_STAR_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(default_registry);
return cljs.core.reset_BANG_(registry_STAR_,malli.registry.composite_registry.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([default_registry,(new malli.registry.t_malli$registry43724(default_registry,provider,cache_STAR_,registry_STAR_,cljs.core.PersistentArrayMap.EMPTY))], 0)));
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
