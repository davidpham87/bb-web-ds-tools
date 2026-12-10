import "./cljs_env.js";
import "./cljs.core.js";
import "./malli.impl.util.js";
goog.provide('malli.impl.regex');

/**
 * @interface
 */
malli.impl.regex.Driver = function(){};

var malli$impl$regex$Driver$succeed_BANG_$dyn_43605 = (function (self){
var x__5519__auto__ = (((self == null))?null:self);
var m__5520__auto__ = (malli.impl.regex.succeed_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(self) : m__5520__auto__.call(null,self));
} else {
var m__5518__auto__ = (malli.impl.regex.succeed_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(self) : m__5518__auto__.call(null,self));
} else {
throw cljs.core.missing_protocol("Driver.succeed!",self);
}
}
});
malli.impl.regex.succeed_BANG_ = (function malli$impl$regex$succeed_BANG_(self){
if((((!((self == null)))) && ((!((self.malli$impl$regex$Driver$succeed_BANG_$arity$1 == null)))))){
return self.malli$impl$regex$Driver$succeed_BANG_$arity$1(self);
} else {
return malli$impl$regex$Driver$succeed_BANG_$dyn_43605(self);
}
});

var malli$impl$regex$Driver$succeeded_QMARK_$dyn_43606 = (function (self){
var x__5519__auto__ = (((self == null))?null:self);
var m__5520__auto__ = (malli.impl.regex.succeeded_QMARK_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(self) : m__5520__auto__.call(null,self));
} else {
var m__5518__auto__ = (malli.impl.regex.succeeded_QMARK_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(self) : m__5518__auto__.call(null,self));
} else {
throw cljs.core.missing_protocol("Driver.succeeded?",self);
}
}
});
malli.impl.regex.succeeded_QMARK_ = (function malli$impl$regex$succeeded_QMARK_(self){
if((((!((self == null)))) && ((!((self.malli$impl$regex$Driver$succeeded_QMARK_$arity$1 == null)))))){
return self.malli$impl$regex$Driver$succeeded_QMARK_$arity$1(self);
} else {
return malli$impl$regex$Driver$succeeded_QMARK_$dyn_43606(self);
}
});

var malli$impl$regex$Driver$pop_thunk_BANG_$dyn_43607 = (function (self){
var x__5519__auto__ = (((self == null))?null:self);
var m__5520__auto__ = (malli.impl.regex.pop_thunk_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(self) : m__5520__auto__.call(null,self));
} else {
var m__5518__auto__ = (malli.impl.regex.pop_thunk_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(self) : m__5518__auto__.call(null,self));
} else {
throw cljs.core.missing_protocol("Driver.pop-thunk!",self);
}
}
});
malli.impl.regex.pop_thunk_BANG_ = (function malli$impl$regex$pop_thunk_BANG_(self){
if((((!((self == null)))) && ((!((self.malli$impl$regex$Driver$pop_thunk_BANG_$arity$1 == null)))))){
return self.malli$impl$regex$Driver$pop_thunk_BANG_$arity$1(self);
} else {
return malli$impl$regex$Driver$pop_thunk_BANG_$dyn_43607(self);
}
});


/**
 * @interface
 */
malli.impl.regex.IValidationDriver = function(){};

var malli$impl$regex$IValidationDriver$noncaching_park_validator_BANG_$dyn_43608 = (function (driver,validator,regs,pos,coll,k){
var x__5519__auto__ = (((driver == null))?null:driver);
var m__5520__auto__ = (malli.impl.regex.noncaching_park_validator_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$6 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$6(driver,validator,regs,pos,coll,k) : m__5520__auto__.call(null,driver,validator,regs,pos,coll,k));
} else {
var m__5518__auto__ = (malli.impl.regex.noncaching_park_validator_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$6 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$6(driver,validator,regs,pos,coll,k) : m__5518__auto__.call(null,driver,validator,regs,pos,coll,k));
} else {
throw cljs.core.missing_protocol("IValidationDriver.noncaching-park-validator!",driver);
}
}
});
malli.impl.regex.noncaching_park_validator_BANG_ = (function malli$impl$regex$noncaching_park_validator_BANG_(driver,validator,regs,pos,coll,k){
if((((!((driver == null)))) && ((!((driver.malli$impl$regex$IValidationDriver$noncaching_park_validator_BANG_$arity$6 == null)))))){
return driver.malli$impl$regex$IValidationDriver$noncaching_park_validator_BANG_$arity$6(driver,validator,regs,pos,coll,k);
} else {
return malli$impl$regex$IValidationDriver$noncaching_park_validator_BANG_$dyn_43608(driver,validator,regs,pos,coll,k);
}
});

var malli$impl$regex$IValidationDriver$park_validator_BANG_$dyn_43609 = (function (driver,validator,regs,pos,coll,k){
var x__5519__auto__ = (((driver == null))?null:driver);
var m__5520__auto__ = (malli.impl.regex.park_validator_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$6 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$6(driver,validator,regs,pos,coll,k) : m__5520__auto__.call(null,driver,validator,regs,pos,coll,k));
} else {
var m__5518__auto__ = (malli.impl.regex.park_validator_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$6 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$6(driver,validator,regs,pos,coll,k) : m__5518__auto__.call(null,driver,validator,regs,pos,coll,k));
} else {
throw cljs.core.missing_protocol("IValidationDriver.park-validator!",driver);
}
}
});
malli.impl.regex.park_validator_BANG_ = (function malli$impl$regex$park_validator_BANG_(driver,validator,regs,pos,coll,k){
if((((!((driver == null)))) && ((!((driver.malli$impl$regex$IValidationDriver$park_validator_BANG_$arity$6 == null)))))){
return driver.malli$impl$regex$IValidationDriver$park_validator_BANG_$arity$6(driver,validator,regs,pos,coll,k);
} else {
return malli$impl$regex$IValidationDriver$park_validator_BANG_$dyn_43609(driver,validator,regs,pos,coll,k);
}
});


/**
 * @interface
 */
malli.impl.regex.IExplanationDriver = function(){};

var malli$impl$regex$IExplanationDriver$noncaching_park_explainer_BANG_$dyn_43610 = (function (driver,explainer,regs,pos,coll,k){
var x__5519__auto__ = (((driver == null))?null:driver);
var m__5520__auto__ = (malli.impl.regex.noncaching_park_explainer_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$6 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$6(driver,explainer,regs,pos,coll,k) : m__5520__auto__.call(null,driver,explainer,regs,pos,coll,k));
} else {
var m__5518__auto__ = (malli.impl.regex.noncaching_park_explainer_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$6 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$6(driver,explainer,regs,pos,coll,k) : m__5518__auto__.call(null,driver,explainer,regs,pos,coll,k));
} else {
throw cljs.core.missing_protocol("IExplanationDriver.noncaching-park-explainer!",driver);
}
}
});
malli.impl.regex.noncaching_park_explainer_BANG_ = (function malli$impl$regex$noncaching_park_explainer_BANG_(driver,explainer,regs,pos,coll,k){
if((((!((driver == null)))) && ((!((driver.malli$impl$regex$IExplanationDriver$noncaching_park_explainer_BANG_$arity$6 == null)))))){
return driver.malli$impl$regex$IExplanationDriver$noncaching_park_explainer_BANG_$arity$6(driver,explainer,regs,pos,coll,k);
} else {
return malli$impl$regex$IExplanationDriver$noncaching_park_explainer_BANG_$dyn_43610(driver,explainer,regs,pos,coll,k);
}
});

var malli$impl$regex$IExplanationDriver$park_explainer_BANG_$dyn_43611 = (function (driver,explainer,regs,pos,coll,k){
var x__5519__auto__ = (((driver == null))?null:driver);
var m__5520__auto__ = (malli.impl.regex.park_explainer_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$6 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$6(driver,explainer,regs,pos,coll,k) : m__5520__auto__.call(null,driver,explainer,regs,pos,coll,k));
} else {
var m__5518__auto__ = (malli.impl.regex.park_explainer_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$6 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$6(driver,explainer,regs,pos,coll,k) : m__5518__auto__.call(null,driver,explainer,regs,pos,coll,k));
} else {
throw cljs.core.missing_protocol("IExplanationDriver.park-explainer!",driver);
}
}
});
malli.impl.regex.park_explainer_BANG_ = (function malli$impl$regex$park_explainer_BANG_(driver,explainer,regs,pos,coll,k){
if((((!((driver == null)))) && ((!((driver.malli$impl$regex$IExplanationDriver$park_explainer_BANG_$arity$6 == null)))))){
return driver.malli$impl$regex$IExplanationDriver$park_explainer_BANG_$arity$6(driver,explainer,regs,pos,coll,k);
} else {
return malli$impl$regex$IExplanationDriver$park_explainer_BANG_$dyn_43611(driver,explainer,regs,pos,coll,k);
}
});

var malli$impl$regex$IExplanationDriver$value_path$dyn_43613 = (function (self,pos){
var x__5519__auto__ = (((self == null))?null:self);
var m__5520__auto__ = (malli.impl.regex.value_path[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(self,pos) : m__5520__auto__.call(null,self,pos));
} else {
var m__5518__auto__ = (malli.impl.regex.value_path["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(self,pos) : m__5518__auto__.call(null,self,pos));
} else {
throw cljs.core.missing_protocol("IExplanationDriver.value-path",self);
}
}
});
malli.impl.regex.value_path = (function malli$impl$regex$value_path(self,pos){
if((((!((self == null)))) && ((!((self.malli$impl$regex$IExplanationDriver$value_path$arity$2 == null)))))){
return self.malli$impl$regex$IExplanationDriver$value_path$arity$2(self,pos);
} else {
return malli$impl$regex$IExplanationDriver$value_path$dyn_43613(self,pos);
}
});

var malli$impl$regex$IExplanationDriver$fail_BANG_$dyn_43615 = (function (self,pos,errors_STAR_){
var x__5519__auto__ = (((self == null))?null:self);
var m__5520__auto__ = (malli.impl.regex.fail_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(self,pos,errors_STAR_) : m__5520__auto__.call(null,self,pos,errors_STAR_));
} else {
var m__5518__auto__ = (malli.impl.regex.fail_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(self,pos,errors_STAR_) : m__5518__auto__.call(null,self,pos,errors_STAR_));
} else {
throw cljs.core.missing_protocol("IExplanationDriver.fail!",self);
}
}
});
malli.impl.regex.fail_BANG_ = (function malli$impl$regex$fail_BANG_(self,pos,errors_STAR_){
if((((!((self == null)))) && ((!((self.malli$impl$regex$IExplanationDriver$fail_BANG_$arity$3 == null)))))){
return self.malli$impl$regex$IExplanationDriver$fail_BANG_$arity$3(self,pos,errors_STAR_);
} else {
return malli$impl$regex$IExplanationDriver$fail_BANG_$dyn_43615(self,pos,errors_STAR_);
}
});

var malli$impl$regex$IExplanationDriver$latest_errors$dyn_43616 = (function (self){
var x__5519__auto__ = (((self == null))?null:self);
var m__5520__auto__ = (malli.impl.regex.latest_errors[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(self) : m__5520__auto__.call(null,self));
} else {
var m__5518__auto__ = (malli.impl.regex.latest_errors["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(self) : m__5518__auto__.call(null,self));
} else {
throw cljs.core.missing_protocol("IExplanationDriver.latest-errors",self);
}
}
});
malli.impl.regex.latest_errors = (function malli$impl$regex$latest_errors(self){
if((((!((self == null)))) && ((!((self.malli$impl$regex$IExplanationDriver$latest_errors$arity$1 == null)))))){
return self.malli$impl$regex$IExplanationDriver$latest_errors$arity$1(self);
} else {
return malli$impl$regex$IExplanationDriver$latest_errors$dyn_43616(self);
}
});


/**
 * @interface
 */
malli.impl.regex.IParseDriver = function(){};

var malli$impl$regex$IParseDriver$noncaching_park_transformer_BANG_$dyn_43617 = (function (driver,transformer,regs,coll_STAR_,pos,coll,k){
var x__5519__auto__ = (((driver == null))?null:driver);
var m__5520__auto__ = (malli.impl.regex.noncaching_park_transformer_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$7 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$7(driver,transformer,regs,coll_STAR_,pos,coll,k) : m__5520__auto__.call(null,driver,transformer,regs,coll_STAR_,pos,coll,k));
} else {
var m__5518__auto__ = (malli.impl.regex.noncaching_park_transformer_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$7 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$7(driver,transformer,regs,coll_STAR_,pos,coll,k) : m__5518__auto__.call(null,driver,transformer,regs,coll_STAR_,pos,coll,k));
} else {
throw cljs.core.missing_protocol("IParseDriver.noncaching-park-transformer!",driver);
}
}
});
malli.impl.regex.noncaching_park_transformer_BANG_ = (function malli$impl$regex$noncaching_park_transformer_BANG_(driver,transformer,regs,coll_STAR_,pos,coll,k){
if((((!((driver == null)))) && ((!((driver.malli$impl$regex$IParseDriver$noncaching_park_transformer_BANG_$arity$7 == null)))))){
return driver.malli$impl$regex$IParseDriver$noncaching_park_transformer_BANG_$arity$7(driver,transformer,regs,coll_STAR_,pos,coll,k);
} else {
return malli$impl$regex$IParseDriver$noncaching_park_transformer_BANG_$dyn_43617(driver,transformer,regs,coll_STAR_,pos,coll,k);
}
});

var malli$impl$regex$IParseDriver$park_transformer_BANG_$dyn_43618 = (function (driver,transformer,regs,coll_STAR_,pos,coll,k){
var x__5519__auto__ = (((driver == null))?null:driver);
var m__5520__auto__ = (malli.impl.regex.park_transformer_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$7 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$7(driver,transformer,regs,coll_STAR_,pos,coll,k) : m__5520__auto__.call(null,driver,transformer,regs,coll_STAR_,pos,coll,k));
} else {
var m__5518__auto__ = (malli.impl.regex.park_transformer_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$7 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$7(driver,transformer,regs,coll_STAR_,pos,coll,k) : m__5518__auto__.call(null,driver,transformer,regs,coll_STAR_,pos,coll,k));
} else {
throw cljs.core.missing_protocol("IParseDriver.park-transformer!",driver);
}
}
});
malli.impl.regex.park_transformer_BANG_ = (function malli$impl$regex$park_transformer_BANG_(driver,transformer,regs,coll_STAR_,pos,coll,k){
if((((!((driver == null)))) && ((!((driver.malli$impl$regex$IParseDriver$park_transformer_BANG_$arity$7 == null)))))){
return driver.malli$impl$regex$IParseDriver$park_transformer_BANG_$arity$7(driver,transformer,regs,coll_STAR_,pos,coll,k);
} else {
return malli$impl$regex$IParseDriver$park_transformer_BANG_$dyn_43618(driver,transformer,regs,coll_STAR_,pos,coll,k);
}
});

var malli$impl$regex$IParseDriver$succeed_with_BANG_$dyn_43619 = (function (self,v){
var x__5519__auto__ = (((self == null))?null:self);
var m__5520__auto__ = (malli.impl.regex.succeed_with_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(self,v) : m__5520__auto__.call(null,self,v));
} else {
var m__5518__auto__ = (malli.impl.regex.succeed_with_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(self,v) : m__5518__auto__.call(null,self,v));
} else {
throw cljs.core.missing_protocol("IParseDriver.succeed-with!",self);
}
}
});
malli.impl.regex.succeed_with_BANG_ = (function malli$impl$regex$succeed_with_BANG_(self,v){
if((((!((self == null)))) && ((!((self.malli$impl$regex$IParseDriver$succeed_with_BANG_$arity$2 == null)))))){
return self.malli$impl$regex$IParseDriver$succeed_with_BANG_$arity$2(self,v);
} else {
return malli$impl$regex$IParseDriver$succeed_with_BANG_$dyn_43619(self,v);
}
});

var malli$impl$regex$IParseDriver$success_result$dyn_43620 = (function (self){
var x__5519__auto__ = (((self == null))?null:self);
var m__5520__auto__ = (malli.impl.regex.success_result[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(self) : m__5520__auto__.call(null,self));
} else {
var m__5518__auto__ = (malli.impl.regex.success_result["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(self) : m__5518__auto__.call(null,self));
} else {
throw cljs.core.missing_protocol("IParseDriver.success-result",self);
}
}
});
malli.impl.regex.success_result = (function malli$impl$regex$success_result(self){
if((((!((self == null)))) && ((!((self.malli$impl$regex$IParseDriver$success_result$arity$1 == null)))))){
return self.malli$impl$regex$IParseDriver$success_result$arity$1(self);
} else {
return malli$impl$regex$IParseDriver$success_result$dyn_43620(self);
}
});

malli.impl.regex.item_validator = (function malli$impl$regex$item_validator(valid_QMARK_){
return (function (_,___$1,pos,coll,k){
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.seq(coll);
if(and__5160__auto__){
var G__43104 = cljs.core.first(coll);
return (valid_QMARK_.cljs$core$IFn$_invoke$arity$1 ? valid_QMARK_.cljs$core$IFn$_invoke$arity$1(G__43104) : valid_QMARK_.call(null,G__43104));
} else {
return and__5160__auto__;
}
})())){
var G__43105 = (pos + (1));
var G__43106 = cljs.core.rest(coll);
return (k.cljs$core$IFn$_invoke$arity$2 ? k.cljs$core$IFn$_invoke$arity$2(G__43105,G__43106) : k.call(null,G__43105,G__43106));
} else {
return null;
}
});
});
malli.impl.regex.item_explainer = (function malli$impl$regex$item_explainer(path,schema,schema_explainer){
return (function (driver,_,pos,coll,k){
var in$ = malli.impl.regex.value_path(driver,pos);
if(cljs.core.seq(coll)){
var errors = (function (){var G__43109 = cljs.core.first(coll);
var G__43110 = in$;
var G__43111 = cljs.core.PersistentVector.EMPTY;
return (schema_explainer.cljs$core$IFn$_invoke$arity$3 ? schema_explainer.cljs$core$IFn$_invoke$arity$3(G__43109,G__43110,G__43111) : schema_explainer.call(null,G__43109,G__43110,G__43111));
})();
if(cljs.core.seq(errors)){
return malli.impl.regex.fail_BANG_(driver,pos,errors);
} else {
var G__43112 = (pos + (1));
var G__43113 = cljs.core.rest(coll);
return (k.cljs$core$IFn$_invoke$arity$2 ? k.cljs$core$IFn$_invoke$arity$2(G__43112,G__43113) : k.call(null,G__43112,G__43113));
}
} else {
return malli.impl.regex.fail_BANG_(driver,pos,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [malli.impl.util._error.cljs$core$IFn$_invoke$arity$5(path,in$,schema,null,new cljs.core.Keyword("malli.core","end-of-input","malli.core/end-of-input",-491237771))], null));
}
});
});
malli.impl.regex.item_parser = (function malli$impl$regex$item_parser(parse){
return (function (_,___$1,pos,coll,k){
if(cljs.core.seq(coll)){
var v = (function (){var G__43116 = cljs.core.first(coll);
return (parse.cljs$core$IFn$_invoke$arity$1 ? parse.cljs$core$IFn$_invoke$arity$1(G__43116) : parse.call(null,G__43116));
})();
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(v,new cljs.core.Keyword("malli.core","invalid","malli.core/invalid",362080900))){
return null;
} else {
var G__43117 = v;
var G__43118 = (pos + (1));
var G__43119 = cljs.core.rest(coll);
return (k.cljs$core$IFn$_invoke$arity$3 ? k.cljs$core$IFn$_invoke$arity$3(G__43117,G__43118,G__43119) : k.call(null,G__43117,G__43118,G__43119));
}
} else {
return null;
}
});
});
malli.impl.regex.item_unparser = (function malli$impl$regex$item_unparser(unparse){
return (function (v){
return malli.impl.util._map_valid(cljs.core.vector,(unparse.cljs$core$IFn$_invoke$arity$1 ? unparse.cljs$core$IFn$_invoke$arity$1(v) : unparse.call(null,v)));
});
});
malli.impl.regex.item_encoder = (function malli$impl$regex$item_encoder(valid_QMARK_,encode){
return (function (_,___$1,coll_STAR_,pos,coll,k){
if(cljs.core.seq(coll)){
var v = cljs.core.first(coll);
if(cljs.core.truth_((valid_QMARK_.cljs$core$IFn$_invoke$arity$1 ? valid_QMARK_.cljs$core$IFn$_invoke$arity$1(v) : valid_QMARK_.call(null,v)))){
var G__43124 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(coll_STAR_,(encode.cljs$core$IFn$_invoke$arity$1 ? encode.cljs$core$IFn$_invoke$arity$1(v) : encode.call(null,v)));
var G__43125 = (pos + (1));
var G__43126 = cljs.core.rest(coll);
return (k.cljs$core$IFn$_invoke$arity$3 ? k.cljs$core$IFn$_invoke$arity$3(G__43124,G__43125,G__43126) : k.call(null,G__43124,G__43125,G__43126));
} else {
return null;
}
} else {
return null;
}
});
});
malli.impl.regex.item_decoder = (function malli$impl$regex$item_decoder(decode,valid_QMARK_){
return (function (_,___$1,coll_STAR_,pos,coll,k){
if(cljs.core.seq(coll)){
var v = (function (){var G__43127 = cljs.core.first(coll);
return (decode.cljs$core$IFn$_invoke$arity$1 ? decode.cljs$core$IFn$_invoke$arity$1(G__43127) : decode.call(null,G__43127));
})();
if(cljs.core.truth_((valid_QMARK_.cljs$core$IFn$_invoke$arity$1 ? valid_QMARK_.cljs$core$IFn$_invoke$arity$1(v) : valid_QMARK_.call(null,v)))){
var G__43128 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(coll_STAR_,v);
var G__43129 = (pos + (1));
var G__43130 = cljs.core.rest(coll);
return (k.cljs$core$IFn$_invoke$arity$3 ? k.cljs$core$IFn$_invoke$arity$3(G__43128,G__43129,G__43130) : k.call(null,G__43128,G__43129,G__43130));
} else {
return null;
}
} else {
return null;
}
});
});
malli.impl.regex.item_transformer = (function malli$impl$regex$item_transformer(method,validator,t){
var G__43131 = method;
var G__43131__$1 = (((G__43131 instanceof cljs.core.Keyword))?G__43131.fqn:null);
switch (G__43131__$1) {
case "encode":
return malli.impl.regex.item_encoder(validator,t);

break;
case "decode":
return malli.impl.regex.item_decoder(t,validator);

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__43131__$1))));

}
});
malli.impl.regex.end_validator = (function malli$impl$regex$end_validator(){
return (function (_,___$1,pos,coll,k){
if(cljs.core.empty_QMARK_(coll)){
return (k.cljs$core$IFn$_invoke$arity$2 ? k.cljs$core$IFn$_invoke$arity$2(pos,coll) : k.call(null,pos,coll));
} else {
return null;
}
});
});
malli.impl.regex.end_explainer = (function malli$impl$regex$end_explainer(schema,path){
return (function (driver,_,pos,coll,k){
if(cljs.core.empty_QMARK_(coll)){
return (k.cljs$core$IFn$_invoke$arity$2 ? k.cljs$core$IFn$_invoke$arity$2(pos,coll) : k.call(null,pos,coll));
} else {
return malli.impl.regex.fail_BANG_(driver,pos,(new cljs.core.List(null,malli.impl.util._error.cljs$core$IFn$_invoke$arity$5(path,malli.impl.regex.value_path(driver,pos),schema,cljs.core.first(coll),new cljs.core.Keyword("malli.core","input-remaining","malli.core/input-remaining",372310422)),null,(1),null)));
}
});
});
malli.impl.regex.end_parser = (function malli$impl$regex$end_parser(){
return (function (_,___$1,pos,coll,k){
if(cljs.core.empty_QMARK_(coll)){
return (k.cljs$core$IFn$_invoke$arity$3 ? k.cljs$core$IFn$_invoke$arity$3(null,pos,coll) : k.call(null,null,pos,coll));
} else {
return null;
}
});
});
malli.impl.regex.end_transformer = (function malli$impl$regex$end_transformer(){
return (function (_,___$1,coll_STAR_,pos,coll,k){
if(cljs.core.empty_QMARK_(coll)){
return (k.cljs$core$IFn$_invoke$arity$3 ? k.cljs$core$IFn$_invoke$arity$3(coll_STAR_,pos,coll) : k.call(null,coll_STAR_,pos,coll));
} else {
return null;
}
});
});
malli.impl.regex.pure_parser = (function malli$impl$regex$pure_parser(v){
return (function (_,___$1,pos,coll,k){
return (k.cljs$core$IFn$_invoke$arity$3 ? k.cljs$core$IFn$_invoke$arity$3(v,pos,coll) : k.call(null,v,pos,coll));
});
});
malli.impl.regex.pure_unparser = (function malli$impl$regex$pure_unparser(_){
return cljs.core.PersistentVector.EMPTY;
});
malli.impl.regex.fmap_parser = (function malli$impl$regex$fmap_parser(f,p){
return (function (driver,regs,pos,coll,k){
var G__43141 = driver;
var G__43142 = regs;
var G__43143 = pos;
var G__43144 = coll;
var G__43145 = (function (v,pos__$1,coll__$1){
var G__43146 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(v) : f.call(null,v));
var G__43147 = pos__$1;
var G__43148 = coll__$1;
return (k.cljs$core$IFn$_invoke$arity$3 ? k.cljs$core$IFn$_invoke$arity$3(G__43146,G__43147,G__43148) : k.call(null,G__43146,G__43147,G__43148));
});
return (p.cljs$core$IFn$_invoke$arity$5 ? p.cljs$core$IFn$_invoke$arity$5(G__43141,G__43142,G__43143,G__43144,G__43145) : p.call(null,G__43141,G__43142,G__43143,G__43144,G__43145));
});
});
malli.impl.regex.entry__GT_regex = (function malli$impl$regex$entry__GT_regex(_QMARK_kr){
if(cljs.core.vector_QMARK_(_QMARK_kr)){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(_QMARK_kr,(1));
} else {
return _QMARK_kr;
}
});
malli.impl.regex.cat_validator = (function malli$impl$regex$cat_validator(var_args){
var G__43152 = arguments.length;
switch (G__43152) {
case 0:
return malli.impl.regex.cat_validator.cljs$core$IFn$_invoke$arity$0();

break;
default:
var args_arr__5922__auto__ = [];
var len__5897__auto___43624 = arguments.length;
var i__5898__auto___43625 = (0);
while(true){
if((i__5898__auto___43625 < len__5897__auto___43624)){
args_arr__5922__auto__.push((arguments[i__5898__auto___43625]));

var G__43626 = (i__5898__auto___43625 + (1));
i__5898__auto___43625 = G__43626;
continue;
} else {
}
break;
}

var argseq__5923__auto__ = ((((1) < args_arr__5922__auto__.length))?(new cljs.core.IndexedSeq(args_arr__5922__auto__.slice((1)),(0),null)):null);
return malli.impl.regex.cat_validator.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5923__auto__);

}
});

(malli.impl.regex.cat_validator.cljs$core$IFn$_invoke$arity$0 = (function (){
return (function (_,___$1,pos,coll,k){
return (k.cljs$core$IFn$_invoke$arity$2 ? k.cljs$core$IFn$_invoke$arity$2(pos,coll) : k.call(null,pos,coll));
});
}));

(malli.impl.regex.cat_validator.cljs$core$IFn$_invoke$arity$variadic = (function (_QMARK_kr,_QMARK_krs){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,_QMARK_kr__$1){
var r_STAR_ = malli.impl.regex.entry__GT_regex(_QMARK_kr__$1);
return (function (driver,regs,pos,coll,k){
var G__43157 = driver;
var G__43158 = regs;
var G__43159 = pos;
var G__43160 = coll;
var G__43161 = (function (pos__$1,coll__$1){
return (r_STAR_.cljs$core$IFn$_invoke$arity$5 ? r_STAR_.cljs$core$IFn$_invoke$arity$5(driver,regs,pos__$1,coll__$1,k) : r_STAR_.call(null,driver,regs,pos__$1,coll__$1,k));
});
return (acc.cljs$core$IFn$_invoke$arity$5 ? acc.cljs$core$IFn$_invoke$arity$5(G__43157,G__43158,G__43159,G__43160,G__43161) : acc.call(null,G__43157,G__43158,G__43159,G__43160,G__43161));
});
}),malli.impl.regex.entry__GT_regex(_QMARK_kr),_QMARK_krs);
}));

/** @this {Function} */
(malli.impl.regex.cat_validator.cljs$lang$applyTo = (function (seq43150){
var G__43151 = cljs.core.first(seq43150);
var seq43150__$1 = cljs.core.next(seq43150);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43151,seq43150__$1);
}));

(malli.impl.regex.cat_validator.cljs$lang$maxFixedArity = (1));

malli.impl.regex.cat_explainer = (function malli$impl$regex$cat_explainer(var_args){
var G__43168 = arguments.length;
switch (G__43168) {
case 0:
return malli.impl.regex.cat_explainer.cljs$core$IFn$_invoke$arity$0();

break;
default:
var args_arr__5922__auto__ = [];
var len__5897__auto___43634 = arguments.length;
var i__5898__auto___43635 = (0);
while(true){
if((i__5898__auto___43635 < len__5897__auto___43634)){
args_arr__5922__auto__.push((arguments[i__5898__auto___43635]));

var G__43636 = (i__5898__auto___43635 + (1));
i__5898__auto___43635 = G__43636;
continue;
} else {
}
break;
}

var argseq__5923__auto__ = ((((1) < args_arr__5922__auto__.length))?(new cljs.core.IndexedSeq(args_arr__5922__auto__.slice((1)),(0),null)):null);
return malli.impl.regex.cat_explainer.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5923__auto__);

}
});

(malli.impl.regex.cat_explainer.cljs$core$IFn$_invoke$arity$0 = (function (){
return (function (_,___$1,pos,coll,k){
return (k.cljs$core$IFn$_invoke$arity$2 ? k.cljs$core$IFn$_invoke$arity$2(pos,coll) : k.call(null,pos,coll));
});
}));

(malli.impl.regex.cat_explainer.cljs$core$IFn$_invoke$arity$variadic = (function (_QMARK_kr,_QMARK_krs){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,_QMARK_kr__$1){
var r_STAR_ = malli.impl.regex.entry__GT_regex(_QMARK_kr__$1);
return (function (driver,regs,pos,coll,k){
var G__43171 = driver;
var G__43172 = regs;
var G__43173 = pos;
var G__43174 = coll;
var G__43175 = (function (pos__$1,coll__$1){
return (r_STAR_.cljs$core$IFn$_invoke$arity$5 ? r_STAR_.cljs$core$IFn$_invoke$arity$5(driver,regs,pos__$1,coll__$1,k) : r_STAR_.call(null,driver,regs,pos__$1,coll__$1,k));
});
return (acc.cljs$core$IFn$_invoke$arity$5 ? acc.cljs$core$IFn$_invoke$arity$5(G__43171,G__43172,G__43173,G__43174,G__43175) : acc.call(null,G__43171,G__43172,G__43173,G__43174,G__43175));
});
}),malli.impl.regex.entry__GT_regex(_QMARK_kr),_QMARK_krs);
}));

/** @this {Function} */
(malli.impl.regex.cat_explainer.cljs$lang$applyTo = (function (seq43166){
var G__43167 = cljs.core.first(seq43166);
var seq43166__$1 = cljs.core.next(seq43166);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43167,seq43166__$1);
}));

(malli.impl.regex.cat_explainer.cljs$lang$maxFixedArity = (1));

malli.impl.regex.cat_parser = (function malli$impl$regex$cat_parser(var_args){
var G__43182 = arguments.length;
switch (G__43182) {
case 0:
return malli.impl.regex.cat_parser.cljs$core$IFn$_invoke$arity$0();

break;
default:
var args_arr__5922__auto__ = [];
var len__5897__auto___43638 = arguments.length;
var i__5898__auto___43639 = (0);
while(true){
if((i__5898__auto___43639 < len__5897__auto___43638)){
args_arr__5922__auto__.push((arguments[i__5898__auto___43639]));

var G__43640 = (i__5898__auto___43639 + (1));
i__5898__auto___43639 = G__43640;
continue;
} else {
}
break;
}

var argseq__5923__auto__ = ((((1) < args_arr__5922__auto__.length))?(new cljs.core.IndexedSeq(args_arr__5922__auto__.slice((1)),(0),null)):null);
return malli.impl.regex.cat_parser.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5923__auto__);

}
});

(malli.impl.regex.cat_parser.cljs$core$IFn$_invoke$arity$0 = (function (){
return (function (_,___$1,pos,coll,k){
var G__43184 = cljs.core.PersistentVector.EMPTY;
var G__43185 = pos;
var G__43186 = coll;
return (k.cljs$core$IFn$_invoke$arity$3 ? k.cljs$core$IFn$_invoke$arity$3(G__43184,G__43185,G__43186) : k.call(null,G__43184,G__43185,G__43186));
});
}));

(malli.impl.regex.cat_parser.cljs$core$IFn$_invoke$arity$variadic = (function (r,rs){
var sp = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,r__$1){
return (function (driver,regs,coll_STAR_,pos,coll,k){
var G__43187 = driver;
var G__43188 = regs;
var G__43189 = pos;
var G__43190 = coll;
var G__43191 = (function (v,pos__$1,coll__$1){
var G__43192 = driver;
var G__43193 = regs;
var G__43194 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(coll_STAR_,v);
var G__43195 = pos__$1;
var G__43196 = coll__$1;
var G__43197 = k;
return (acc.cljs$core$IFn$_invoke$arity$6 ? acc.cljs$core$IFn$_invoke$arity$6(G__43192,G__43193,G__43194,G__43195,G__43196,G__43197) : acc.call(null,G__43192,G__43193,G__43194,G__43195,G__43196,G__43197));
});
return (r__$1.cljs$core$IFn$_invoke$arity$5 ? r__$1.cljs$core$IFn$_invoke$arity$5(G__43187,G__43188,G__43189,G__43190,G__43191) : r__$1.call(null,G__43187,G__43188,G__43189,G__43190,G__43191));
});
}),(function (_,___$1,coll_STAR_,pos,coll,k){
return (k.cljs$core$IFn$_invoke$arity$3 ? k.cljs$core$IFn$_invoke$arity$3(coll_STAR_,pos,coll) : k.call(null,coll_STAR_,pos,coll));
}),cljs.core.reverse(cljs.core.cons(r,rs)));
return (function (driver,regs,pos,coll,k){
var G__43201 = driver;
var G__43202 = regs;
var G__43203 = cljs.core.PersistentVector.EMPTY;
var G__43204 = pos;
var G__43205 = coll;
var G__43206 = k;
return (sp.cljs$core$IFn$_invoke$arity$6 ? sp.cljs$core$IFn$_invoke$arity$6(G__43201,G__43202,G__43203,G__43204,G__43205,G__43206) : sp.call(null,G__43201,G__43202,G__43203,G__43204,G__43205,G__43206));
});
}));

/** @this {Function} */
(malli.impl.regex.cat_parser.cljs$lang$applyTo = (function (seq43179){
var G__43180 = cljs.core.first(seq43179);
var seq43179__$1 = cljs.core.next(seq43179);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43180,seq43179__$1);
}));

(malli.impl.regex.cat_parser.cljs$lang$maxFixedArity = (1));

malli.impl.regex.catn_parser = (function malli$impl$regex$catn_parser(var_args){
var G__43214 = arguments.length;
switch (G__43214) {
case 1:
return malli.impl.regex.catn_parser.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
var args_arr__5922__auto__ = [];
var len__5897__auto___43642 = arguments.length;
var i__5898__auto___43643 = (0);
while(true){
if((i__5898__auto___43643 < len__5897__auto___43642)){
args_arr__5922__auto__.push((arguments[i__5898__auto___43643]));

var G__43644 = (i__5898__auto___43643 + (1));
i__5898__auto___43643 = G__43644;
continue;
} else {
}
break;
}

var argseq__5923__auto__ = ((((2) < args_arr__5922__auto__.length))?(new cljs.core.IndexedSeq(args_arr__5922__auto__.slice((2)),(0),null)):null);
return malli.impl.regex.catn_parser.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5923__auto__);

}
});

(malli.impl.regex.catn_parser.cljs$core$IFn$_invoke$arity$1 = (function (tags){
return (function (_,___$1,pos,coll,k){
var G__43219 = (function (){var G__43222 = cljs.core.PersistentArrayMap.EMPTY;
return (tags.cljs$core$IFn$_invoke$arity$1 ? tags.cljs$core$IFn$_invoke$arity$1(G__43222) : tags.call(null,G__43222));
})();
var G__43220 = pos;
var G__43221 = coll;
return (k.cljs$core$IFn$_invoke$arity$3 ? k.cljs$core$IFn$_invoke$arity$3(G__43219,G__43220,G__43221) : k.call(null,G__43219,G__43220,G__43221));
});
}));

(malli.impl.regex.catn_parser.cljs$core$IFn$_invoke$arity$variadic = (function (tags,kr,krs){
var sp = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,p__43227){
var vec__43228 = p__43227;
var tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43228,(0),null);
var r = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43228,(1),null);
return (function (driver,regs,m,pos,coll,k){
var G__43231 = driver;
var G__43232 = regs;
var G__43233 = pos;
var G__43234 = coll;
var G__43235 = (function (v,pos__$1,coll__$1){
var G__43237 = driver;
var G__43238 = regs;
var G__43239 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,tag,v);
var G__43240 = pos__$1;
var G__43241 = coll__$1;
var G__43242 = k;
return (acc.cljs$core$IFn$_invoke$arity$6 ? acc.cljs$core$IFn$_invoke$arity$6(G__43237,G__43238,G__43239,G__43240,G__43241,G__43242) : acc.call(null,G__43237,G__43238,G__43239,G__43240,G__43241,G__43242));
});
return (r.cljs$core$IFn$_invoke$arity$5 ? r.cljs$core$IFn$_invoke$arity$5(G__43231,G__43232,G__43233,G__43234,G__43235) : r.call(null,G__43231,G__43232,G__43233,G__43234,G__43235));
});
}),(function (_,___$1,m,pos,coll,k){
var G__43244 = (tags.cljs$core$IFn$_invoke$arity$1 ? tags.cljs$core$IFn$_invoke$arity$1(m) : tags.call(null,m));
var G__43245 = pos;
var G__43246 = coll;
return (k.cljs$core$IFn$_invoke$arity$3 ? k.cljs$core$IFn$_invoke$arity$3(G__43244,G__43245,G__43246) : k.call(null,G__43244,G__43245,G__43246));
}),cljs.core.reverse(cljs.core.cons(kr,krs)));
return (function (driver,regs,pos,coll,k){
var G__43247 = driver;
var G__43248 = regs;
var G__43249 = cljs.core.PersistentArrayMap.EMPTY;
var G__43250 = pos;
var G__43251 = coll;
var G__43252 = k;
return (sp.cljs$core$IFn$_invoke$arity$6 ? sp.cljs$core$IFn$_invoke$arity$6(G__43247,G__43248,G__43249,G__43250,G__43251,G__43252) : sp.call(null,G__43247,G__43248,G__43249,G__43250,G__43251,G__43252));
});
}));

/** @this {Function} */
(malli.impl.regex.catn_parser.cljs$lang$applyTo = (function (seq43211){
var G__43212 = cljs.core.first(seq43211);
var seq43211__$1 = cljs.core.next(seq43211);
var G__43213 = cljs.core.first(seq43211__$1);
var seq43211__$2 = cljs.core.next(seq43211__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43212,G__43213,seq43211__$2);
}));

(malli.impl.regex.catn_parser.cljs$lang$maxFixedArity = (2));

malli.impl.regex.cat_unparser = (function malli$impl$regex$cat_unparser(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43650 = arguments.length;
var i__5898__auto___43651 = (0);
while(true){
if((i__5898__auto___43651 < len__5897__auto___43650)){
args__5903__auto__.push((arguments[i__5898__auto___43651]));

var G__43652 = (i__5898__auto___43651 + (1));
i__5898__auto___43651 = G__43652;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return malli.impl.regex.cat_unparser.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(malli.impl.regex.cat_unparser.cljs$core$IFn$_invoke$arity$variadic = (function (unparsers){
var unparsers__$1 = cljs.core.vec(unparsers);
return (function (tup){
if(((cljs.core.vector_QMARK_(tup)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(tup),cljs.core.count(unparsers__$1))))){
return malli.impl.util._reduce_kv_valid((function (coll,i,unparser){
return malli.impl.util._map_valid((function (p1__43253_SHARP_){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(coll,p1__43253_SHARP_);
}),(function (){var G__43260 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(tup,i);
return (unparser.cljs$core$IFn$_invoke$arity$1 ? unparser.cljs$core$IFn$_invoke$arity$1(G__43260) : unparser.call(null,G__43260));
})());
}),cljs.core.PersistentVector.EMPTY,unparsers__$1);
} else {
return new cljs.core.Keyword("malli.core","invalid","malli.core/invalid",362080900);
}
});
}));

(malli.impl.regex.cat_unparser.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(malli.impl.regex.cat_unparser.cljs$lang$applyTo = (function (seq43254){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43254));
}));

malli.impl.regex.catn_unparser = (function malli$impl$regex$catn_unparser(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43656 = arguments.length;
var i__5898__auto___43657 = (0);
while(true){
if((i__5898__auto___43657 < len__5897__auto___43656)){
args__5903__auto__.push((arguments[i__5898__auto___43657]));

var G__43658 = (i__5898__auto___43657 + (1));
i__5898__auto___43657 = G__43658;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return malli.impl.regex.catn_unparser.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(malli.impl.regex.catn_unparser.cljs$core$IFn$_invoke$arity$variadic = (function (tags_QMARK_,unparsers){
var unparsers__$1 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.array_map,cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(cljs.core.identity,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([unparsers], 0)));
return (function (m){
if(cljs.core.truth_((function (){var and__5160__auto__ = (tags_QMARK_.cljs$core$IFn$_invoke$arity$1 ? tags_QMARK_.cljs$core$IFn$_invoke$arity$1(m) : tags_QMARK_.call(null,m));
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(new cljs.core.Keyword(null,"values","values",372645556).cljs$core$IFn$_invoke$arity$1(m)),cljs.core.count(unparsers__$1));
} else {
return and__5160__auto__;
}
})())){
return malli.impl.util._reduce_kv_valid((function (coll,tag,unparser){
var temp__5827__auto__ = cljs.core.find(new cljs.core.Keyword(null,"values","values",372645556).cljs$core$IFn$_invoke$arity$1(m),tag);
if((temp__5827__auto__ == null)){
return new cljs.core.Keyword("malli.core","invalid","malli.core/invalid",362080900);
} else {
var kv = temp__5827__auto__;
return malli.impl.util._map_valid((function (p1__43263_SHARP_){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(coll,p1__43263_SHARP_);
}),(function (){var G__43275 = cljs.core.val(kv);
return (unparser.cljs$core$IFn$_invoke$arity$1 ? unparser.cljs$core$IFn$_invoke$arity$1(G__43275) : unparser.call(null,G__43275));
})());
}
}),cljs.core.PersistentVector.EMPTY,unparsers__$1);
} else {
return new cljs.core.Keyword("malli.core","invalid","malli.core/invalid",362080900);
}
});
}));

(malli.impl.regex.catn_unparser.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(malli.impl.regex.catn_unparser.cljs$lang$applyTo = (function (seq43264){
var G__43265 = cljs.core.first(seq43264);
var seq43264__$1 = cljs.core.next(seq43264);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43265,seq43264__$1);
}));

malli.impl.regex.cat_transformer = (function malli$impl$regex$cat_transformer(var_args){
var G__43280 = arguments.length;
switch (G__43280) {
case 0:
return malli.impl.regex.cat_transformer.cljs$core$IFn$_invoke$arity$0();

break;
default:
var args_arr__5922__auto__ = [];
var len__5897__auto___43660 = arguments.length;
var i__5898__auto___43661 = (0);
while(true){
if((i__5898__auto___43661 < len__5897__auto___43660)){
args_arr__5922__auto__.push((arguments[i__5898__auto___43661]));

var G__43662 = (i__5898__auto___43661 + (1));
i__5898__auto___43661 = G__43662;
continue;
} else {
}
break;
}

var argseq__5923__auto__ = ((((1) < args_arr__5922__auto__.length))?(new cljs.core.IndexedSeq(args_arr__5922__auto__.slice((1)),(0),null)):null);
return malli.impl.regex.cat_transformer.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5923__auto__);

}
});

(malli.impl.regex.cat_transformer.cljs$core$IFn$_invoke$arity$0 = (function (){
return (function (_,___$1,coll_STAR_,pos,coll,k){
return (k.cljs$core$IFn$_invoke$arity$3 ? k.cljs$core$IFn$_invoke$arity$3(coll_STAR_,pos,coll) : k.call(null,coll_STAR_,pos,coll));
});
}));

(malli.impl.regex.cat_transformer.cljs$core$IFn$_invoke$arity$variadic = (function (_QMARK_kr,_QMARK_krs){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,_QMARK_kr__$1){
var r = malli.impl.regex.entry__GT_regex(_QMARK_kr__$1);
return (function (driver,regs,coll_STAR_,pos,coll,k){
var G__43285 = driver;
var G__43286 = regs;
var G__43287 = coll_STAR_;
var G__43288 = pos;
var G__43289 = coll;
var G__43290 = (function (coll_STAR___$1,pos__$1,coll__$1){
return (r.cljs$core$IFn$_invoke$arity$6 ? r.cljs$core$IFn$_invoke$arity$6(driver,regs,coll_STAR___$1,pos__$1,coll__$1,k) : r.call(null,driver,regs,coll_STAR___$1,pos__$1,coll__$1,k));
});
return (acc.cljs$core$IFn$_invoke$arity$6 ? acc.cljs$core$IFn$_invoke$arity$6(G__43285,G__43286,G__43287,G__43288,G__43289,G__43290) : acc.call(null,G__43285,G__43286,G__43287,G__43288,G__43289,G__43290));
});
}),malli.impl.regex.entry__GT_regex(_QMARK_kr),_QMARK_krs);
}));

/** @this {Function} */
(malli.impl.regex.cat_transformer.cljs$lang$applyTo = (function (seq43278){
var G__43279 = cljs.core.first(seq43278);
var seq43278__$1 = cljs.core.next(seq43278);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43279,seq43278__$1);
}));

(malli.impl.regex.cat_transformer.cljs$lang$maxFixedArity = (1));

malli.impl.regex.alt_validator = (function malli$impl$regex$alt_validator(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43671 = arguments.length;
var i__5898__auto___43672 = (0);
while(true){
if((i__5898__auto___43672 < len__5897__auto___43671)){
args__5903__auto__.push((arguments[i__5898__auto___43672]));

var G__43674 = (i__5898__auto___43672 + (1));
i__5898__auto___43672 = G__43674;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return malli.impl.regex.alt_validator.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(malli.impl.regex.alt_validator.cljs$core$IFn$_invoke$arity$variadic = (function (_QMARK_kr,_QMARK_krs){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (r,_QMARK_kr__$1){
var r_STAR_ = malli.impl.regex.entry__GT_regex(_QMARK_kr__$1);
return (function (driver,regs,pos,coll,k){
malli.impl.regex.park_validator_BANG_(driver,r_STAR_,regs,pos,coll,k);

return malli.impl.regex.park_validator_BANG_(driver,r,regs,pos,coll,k);
});
}),malli.impl.regex.entry__GT_regex(_QMARK_kr),_QMARK_krs);
}));

(malli.impl.regex.alt_validator.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(malli.impl.regex.alt_validator.cljs$lang$applyTo = (function (seq43294){
var G__43295 = cljs.core.first(seq43294);
var seq43294__$1 = cljs.core.next(seq43294);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43295,seq43294__$1);
}));

malli.impl.regex.alt_explainer = (function malli$impl$regex$alt_explainer(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43675 = arguments.length;
var i__5898__auto___43676 = (0);
while(true){
if((i__5898__auto___43676 < len__5897__auto___43675)){
args__5903__auto__.push((arguments[i__5898__auto___43676]));

var G__43680 = (i__5898__auto___43676 + (1));
i__5898__auto___43676 = G__43680;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return malli.impl.regex.alt_explainer.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(malli.impl.regex.alt_explainer.cljs$core$IFn$_invoke$arity$variadic = (function (_QMARK_kr,_QMARK_krs){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (r,_QMARK_kr__$1){
var r_STAR_ = malli.impl.regex.entry__GT_regex(_QMARK_kr__$1);
return (function (driver,regs,pos,coll,k){
malli.impl.regex.park_explainer_BANG_(driver,r_STAR_,regs,pos,coll,k);

return malli.impl.regex.park_explainer_BANG_(driver,r,regs,pos,coll,k);
});
}),malli.impl.regex.entry__GT_regex(_QMARK_kr),_QMARK_krs);
}));

(malli.impl.regex.alt_explainer.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(malli.impl.regex.alt_explainer.cljs$lang$applyTo = (function (seq43307){
var G__43308 = cljs.core.first(seq43307);
var seq43307__$1 = cljs.core.next(seq43307);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43308,seq43307__$1);
}));

malli.impl.regex.alt_parser = (function malli$impl$regex$alt_parser(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43681 = arguments.length;
var i__5898__auto___43682 = (0);
while(true){
if((i__5898__auto___43682 < len__5897__auto___43681)){
args__5903__auto__.push((arguments[i__5898__auto___43682]));

var G__43683 = (i__5898__auto___43682 + (1));
i__5898__auto___43682 = G__43683;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return malli.impl.regex.alt_parser.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(malli.impl.regex.alt_parser.cljs$core$IFn$_invoke$arity$variadic = (function (rs){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$2((function (r,r_STAR_){
return (function (driver,regs,pos,coll,k){
malli.impl.regex.park_validator_BANG_(driver,r_STAR_,regs,pos,coll,k);

return malli.impl.regex.park_validator_BANG_(driver,r,regs,pos,coll,k);
});
}),rs);
}));

(malli.impl.regex.alt_parser.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(malli.impl.regex.alt_parser.cljs$lang$applyTo = (function (seq43315){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43315));
}));

malli.impl.regex.altn_parser = (function malli$impl$regex$altn_parser(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43686 = arguments.length;
var i__5898__auto___43687 = (0);
while(true){
if((i__5898__auto___43687 < len__5897__auto___43686)){
args__5903__auto__.push((arguments[i__5898__auto___43687]));

var G__43688 = (i__5898__auto___43687 + (1));
i__5898__auto___43687 = G__43688;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return malli.impl.regex.altn_parser.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(malli.impl.regex.altn_parser.cljs$core$IFn$_invoke$arity$variadic = (function (tag,kr,krs){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (r,p__43324){
var vec__43325 = p__43324;
var t = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43325,(0),null);
var r_STAR_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43325,(1),null);
var r_STAR___$1 = malli.impl.regex.fmap_parser((function (v){
return (tag.cljs$core$IFn$_invoke$arity$2 ? tag.cljs$core$IFn$_invoke$arity$2(t,v) : tag.call(null,t,v));
}),r_STAR_);
return (function (driver,regs,pos,coll,k){
malli.impl.regex.park_validator_BANG_(driver,r_STAR___$1,regs,pos,coll,k);

return malli.impl.regex.park_validator_BANG_(driver,r,regs,pos,coll,k);
});
}),(function (){var vec__43330 = kr;
var t = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43330,(0),null);
var r = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43330,(1),null);
return malli.impl.regex.fmap_parser((function (v){
return (tag.cljs$core$IFn$_invoke$arity$2 ? tag.cljs$core$IFn$_invoke$arity$2(t,v) : tag.call(null,t,v));
}),r);
})(),krs);
}));

(malli.impl.regex.altn_parser.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(malli.impl.regex.altn_parser.cljs$lang$applyTo = (function (seq43318){
var G__43319 = cljs.core.first(seq43318);
var seq43318__$1 = cljs.core.next(seq43318);
var G__43320 = cljs.core.first(seq43318__$1);
var seq43318__$2 = cljs.core.next(seq43318__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43319,G__43320,seq43318__$2);
}));

malli.impl.regex.alt_unparser = (function malli$impl$regex$alt_unparser(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43694 = arguments.length;
var i__5898__auto___43695 = (0);
while(true){
if((i__5898__auto___43695 < len__5897__auto___43694)){
args__5903__auto__.push((arguments[i__5898__auto___43695]));

var G__43696 = (i__5898__auto___43695 + (1));
i__5898__auto___43695 = G__43696;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return malli.impl.regex.alt_unparser.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(malli.impl.regex.alt_unparser.cljs$core$IFn$_invoke$arity$variadic = (function (unparsers){
return (function (x){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (_,unparse){
return malli.impl.util._map_valid(cljs.core.reduced,(unparse.cljs$core$IFn$_invoke$arity$1 ? unparse.cljs$core$IFn$_invoke$arity$1(x) : unparse.call(null,x)));
}),new cljs.core.Keyword("malli.core","invalid","malli.core/invalid",362080900),unparsers);
});
}));

(malli.impl.regex.alt_unparser.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(malli.impl.regex.alt_unparser.cljs$lang$applyTo = (function (seq43335){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43335));
}));

malli.impl.regex.altn_unparser = (function malli$impl$regex$altn_unparser(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43699 = arguments.length;
var i__5898__auto___43700 = (0);
while(true){
if((i__5898__auto___43700 < len__5897__auto___43699)){
args__5903__auto__.push((arguments[i__5898__auto___43700]));

var G__43701 = (i__5898__auto___43700 + (1));
i__5898__auto___43700 = G__43701;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return malli.impl.regex.altn_unparser.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(malli.impl.regex.altn_unparser.cljs$core$IFn$_invoke$arity$variadic = (function (tag_QMARK_,unparsers){
var unparsers__$1 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,unparsers);
return (function (x){
if(cljs.core.truth_((tag_QMARK_.cljs$core$IFn$_invoke$arity$1 ? tag_QMARK_.cljs$core$IFn$_invoke$arity$1(x) : tag_QMARK_.call(null,x)))){
var temp__5827__auto__ = cljs.core.find(unparsers__$1,new cljs.core.Keyword(null,"key","key",-1516042587).cljs$core$IFn$_invoke$arity$1(x));
if((temp__5827__auto__ == null)){
return new cljs.core.Keyword("malli.core","invalid","malli.core/invalid",362080900);
} else {
var kv = temp__5827__auto__;
var G__43347 = new cljs.core.Keyword(null,"value","value",305978217).cljs$core$IFn$_invoke$arity$1(x);
var fexpr__43346 = cljs.core.val(kv);
return (fexpr__43346.cljs$core$IFn$_invoke$arity$1 ? fexpr__43346.cljs$core$IFn$_invoke$arity$1(G__43347) : fexpr__43346.call(null,G__43347));
}
} else {
return new cljs.core.Keyword("malli.core","invalid","malli.core/invalid",362080900);
}
});
}));

(malli.impl.regex.altn_unparser.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(malli.impl.regex.altn_unparser.cljs$lang$applyTo = (function (seq43338){
var G__43339 = cljs.core.first(seq43338);
var seq43338__$1 = cljs.core.next(seq43338);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43339,seq43338__$1);
}));

malli.impl.regex.alt_transformer = (function malli$impl$regex$alt_transformer(var_args){
var args__5903__auto__ = [];
var len__5897__auto___43702 = arguments.length;
var i__5898__auto___43703 = (0);
while(true){
if((i__5898__auto___43703 < len__5897__auto___43702)){
args__5903__auto__.push((arguments[i__5898__auto___43703]));

var G__43704 = (i__5898__auto___43703 + (1));
i__5898__auto___43703 = G__43704;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return malli.impl.regex.alt_transformer.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(malli.impl.regex.alt_transformer.cljs$core$IFn$_invoke$arity$variadic = (function (_QMARK_kr,_QMARK_krs){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (r,_QMARK_kr__$1){
var r_STAR_ = malli.impl.regex.entry__GT_regex(_QMARK_kr__$1);
return (function (driver,regs,coll_STAR_,pos,coll,k){
malli.impl.regex.park_transformer_BANG_(driver,r_STAR_,regs,coll_STAR_,pos,coll,k);

return malli.impl.regex.park_transformer_BANG_(driver,r,regs,coll_STAR_,pos,coll,k);
});
}),malli.impl.regex.entry__GT_regex(_QMARK_kr),_QMARK_krs);
}));

(malli.impl.regex.alt_transformer.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(malli.impl.regex.alt_transformer.cljs$lang$applyTo = (function (seq43351){
var G__43352 = cljs.core.first(seq43351);
var seq43351__$1 = cljs.core.next(seq43351);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43352,seq43351__$1);
}));

malli.impl.regex._QMARK__validator = (function malli$impl$regex$_QMARK__validator(p){
return malli.impl.regex.alt_validator.cljs$core$IFn$_invoke$arity$variadic(p,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([malli.impl.regex.cat_validator.cljs$core$IFn$_invoke$arity$0()], 0));
});
malli.impl.regex._QMARK__explainer = (function malli$impl$regex$_QMARK__explainer(p){
return malli.impl.regex.alt_explainer.cljs$core$IFn$_invoke$arity$variadic(p,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([malli.impl.regex.cat_explainer.cljs$core$IFn$_invoke$arity$0()], 0));
});
malli.impl.regex._QMARK__parser = (function malli$impl$regex$_QMARK__parser(p){
return malli.impl.regex.alt_parser.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([p,malli.impl.regex.pure_parser(null)], 0));
});
malli.impl.regex._QMARK__unparser = (function malli$impl$regex$_QMARK__unparser(p){
return malli.impl.regex.alt_unparser.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([p,malli.impl.regex.pure_unparser], 0));
});
malli.impl.regex._QMARK__transformer = (function malli$impl$regex$_QMARK__transformer(p){
return malli.impl.regex.alt_transformer.cljs$core$IFn$_invoke$arity$variadic(p,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([malli.impl.regex.cat_transformer.cljs$core$IFn$_invoke$arity$0()], 0));
});
malli.impl.regex._STAR__validator = (function malli$impl$regex$_STAR__validator(p){
var _STAR_p_epsilon = malli.impl.regex.cat_validator.cljs$core$IFn$_invoke$arity$0();
return (function malli$impl$regex$_STAR__validator_$__STAR_p(driver,regs,pos,coll,k){
malli.impl.regex.park_validator_BANG_(driver,_STAR_p_epsilon,regs,pos,coll,k);

var G__43362 = driver;
var G__43363 = regs;
var G__43364 = pos;
var G__43365 = coll;
var G__43366 = (function (pos__$1,coll__$1){
return malli.impl.regex.park_validator_BANG_(driver,malli$impl$regex$_STAR__validator_$__STAR_p,regs,pos__$1,coll__$1,k);
});
return (p.cljs$core$IFn$_invoke$arity$5 ? p.cljs$core$IFn$_invoke$arity$5(G__43362,G__43363,G__43364,G__43365,G__43366) : p.call(null,G__43362,G__43363,G__43364,G__43365,G__43366));
});
});
malli.impl.regex._STAR__explainer = (function malli$impl$regex$_STAR__explainer(p){
var _STAR_p_epsilon = malli.impl.regex.cat_explainer.cljs$core$IFn$_invoke$arity$0();
return (function malli$impl$regex$_STAR__explainer_$__STAR_p(driver,regs,pos,coll,k){
malli.impl.regex.park_explainer_BANG_(driver,_STAR_p_epsilon,regs,pos,coll,k);

var G__43367 = driver;
var G__43368 = regs;
var G__43369 = pos;
var G__43370 = coll;
var G__43371 = (function (pos__$1,coll__$1){
return malli.impl.regex.park_explainer_BANG_(driver,malli$impl$regex$_STAR__explainer_$__STAR_p,regs,pos__$1,coll__$1,k);
});
return (p.cljs$core$IFn$_invoke$arity$5 ? p.cljs$core$IFn$_invoke$arity$5(G__43367,G__43368,G__43369,G__43370,G__43371) : p.call(null,G__43367,G__43368,G__43369,G__43370,G__43371));
});
});
malli.impl.regex._STAR__parser = (function malli$impl$regex$_STAR__parser(p){
var _STAR_p_epsilon = (function (_,___$1,coll_STAR_,pos,coll,k){
return (k.cljs$core$IFn$_invoke$arity$3 ? k.cljs$core$IFn$_invoke$arity$3(coll_STAR_,pos,coll) : k.call(null,coll_STAR_,pos,coll));
});
return (function() {
var malli$impl$regex$_STAR__parser_$__STAR_p = null;
var malli$impl$regex$_STAR__parser_$__STAR_p__5 = (function (driver,regs,pos,coll,k){
return malli$impl$regex$_STAR__parser_$__STAR_p.cljs$core$IFn$_invoke$arity$6(driver,regs,cljs.core.PersistentVector.EMPTY,pos,coll,k);
});
var malli$impl$regex$_STAR__parser_$__STAR_p__6 = (function (driver,regs,coll_STAR_,pos,coll,k){
malli.impl.regex.park_transformer_BANG_(driver,_STAR_p_epsilon,regs,coll_STAR_,pos,coll,k);

var G__43378 = driver;
var G__43379 = regs;
var G__43380 = pos;
var G__43381 = coll;
var G__43382 = (function (v,pos__$1,coll__$1){
return malli.impl.regex.park_transformer_BANG_(driver,malli$impl$regex$_STAR__parser_$__STAR_p,regs,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(coll_STAR_,v),pos__$1,coll__$1,k);
});
return (p.cljs$core$IFn$_invoke$arity$5 ? p.cljs$core$IFn$_invoke$arity$5(G__43378,G__43379,G__43380,G__43381,G__43382) : p.call(null,G__43378,G__43379,G__43380,G__43381,G__43382));
});
malli$impl$regex$_STAR__parser_$__STAR_p = function(driver,regs,coll_STAR_,pos,coll,k){
switch(arguments.length){
case 5:
return malli$impl$regex$_STAR__parser_$__STAR_p__5.call(this,driver,regs,coll_STAR_,pos,coll);
case 6:
return malli$impl$regex$_STAR__parser_$__STAR_p__6.call(this,driver,regs,coll_STAR_,pos,coll,k);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
malli$impl$regex$_STAR__parser_$__STAR_p.cljs$core$IFn$_invoke$arity$5 = malli$impl$regex$_STAR__parser_$__STAR_p__5;
malli$impl$regex$_STAR__parser_$__STAR_p.cljs$core$IFn$_invoke$arity$6 = malli$impl$regex$_STAR__parser_$__STAR_p__6;
return malli$impl$regex$_STAR__parser_$__STAR_p;
})()
});
malli.impl.regex._STAR__unparser = (function malli$impl$regex$_STAR__unparser(up){
return (function (v){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,v__$1){
var result = (up.cljs$core$IFn$_invoke$arity$1 ? up.cljs$core$IFn$_invoke$arity$1(v__$1) : up.call(null,v__$1));
if(malli.impl.util._invalid_QMARK_(result)){
return cljs.core.reduced(result);
} else {
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(acc,result);
}
}),cljs.core.PersistentVector.EMPTY,v);
});
});
malli.impl.regex._STAR__transformer = (function malli$impl$regex$_STAR__transformer(p){
var _STAR_p_epsilon = malli.impl.regex.cat_transformer.cljs$core$IFn$_invoke$arity$0();
return (function malli$impl$regex$_STAR__transformer_$__STAR_p(driver,regs,coll_STAR_,pos,coll,k){
malli.impl.regex.park_transformer_BANG_(driver,_STAR_p_epsilon,regs,coll_STAR_,pos,coll,k);

var G__43392 = driver;
var G__43393 = regs;
var G__43394 = coll_STAR_;
var G__43395 = pos;
var G__43396 = coll;
var G__43397 = (function (coll_STAR___$1,pos__$1,coll__$1){
return malli.impl.regex.park_transformer_BANG_(driver,malli$impl$regex$_STAR__transformer_$__STAR_p,regs,coll_STAR___$1,pos__$1,coll__$1,k);
});
return (p.cljs$core$IFn$_invoke$arity$6 ? p.cljs$core$IFn$_invoke$arity$6(G__43392,G__43393,G__43394,G__43395,G__43396,G__43397) : p.call(null,G__43392,G__43393,G__43394,G__43395,G__43396,G__43397));
});
});
malli.impl.regex._PLUS__validator = (function malli$impl$regex$_PLUS__validator(p){
return malli.impl.regex.cat_validator.cljs$core$IFn$_invoke$arity$variadic(p,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([malli.impl.regex._STAR__validator(p)], 0));
});
malli.impl.regex._PLUS__explainer = (function malli$impl$regex$_PLUS__explainer(p){
return malli.impl.regex.cat_explainer.cljs$core$IFn$_invoke$arity$variadic(p,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([malli.impl.regex._STAR__explainer(p)], 0));
});
malli.impl.regex._PLUS__parser = (function malli$impl$regex$_PLUS__parser(p){
return malli.impl.regex.fmap_parser((function (p__43399){
var vec__43400 = p__43399;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43400,(0),null);
var vs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43400,(1),null);
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [v], null),vs);
}),malli.impl.regex.cat_parser.cljs$core$IFn$_invoke$arity$variadic(p,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([malli.impl.regex._STAR__parser(p)], 0)));
});
malli.impl.regex._PLUS__unparser = (function malli$impl$regex$_PLUS__unparser(up){
var up_STAR_ = malli.impl.regex._STAR__unparser(up);
return (function (x){
if(((cljs.core.vector_QMARK_(x)) && (((1) <= cljs.core.count(x))))){
return up_STAR_(x);
} else {
return new cljs.core.Keyword("malli.core","invalid","malli.core/invalid",362080900);
}
});
});
malli.impl.regex._PLUS__transformer = (function malli$impl$regex$_PLUS__transformer(p){
return malli.impl.regex.cat_transformer.cljs$core$IFn$_invoke$arity$variadic(p,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([malli.impl.regex._STAR__transformer(p)], 0));
});
malli.impl.regex.repeat_validator = (function malli$impl$regex$repeat_validator(min,max,p){
var rep_epsilon = malli.impl.regex.cat_validator.cljs$core$IFn$_invoke$arity$0();
var compulsories = (function malli$impl$regex$repeat_validator_$_compulsories(driver,regs,pos,coll,k){
if((cljs.core.peek(regs) < min)){
var G__43416 = driver;
var G__43417 = regs;
var G__43418 = pos;
var G__43419 = coll;
var G__43420 = (function (pos__$1,coll__$1){
return malli.impl.regex.noncaching_park_validator_BANG_(driver,(function (driver__$1,stack,pos__$2,coll__$2,k__$1){
return malli$impl$regex$repeat_validator_$_compulsories(driver__$1,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.pop(stack),(cljs.core.peek(stack) + (1))),pos__$2,coll__$2,k__$1);
}),regs,pos__$1,coll__$1,k);
});
return (p.cljs$core$IFn$_invoke$arity$5 ? p.cljs$core$IFn$_invoke$arity$5(G__43416,G__43417,G__43418,G__43419,G__43420) : p.call(null,G__43416,G__43417,G__43418,G__43419,G__43420));
} else {
return optionals(driver,regs,pos,coll,k);
}
});
var optionals = (function malli$impl$regex$repeat_validator_$_optionals(driver,regs,pos,coll,k){
if((((cljs.core.peek(regs) < max)) && ((((cljs.core.peek(regs) <= pos)) && (cljs.core.seq(coll)))))){
malli.impl.regex.park_validator_BANG_(driver,rep_epsilon,regs,pos,coll,k);

var G__43422 = driver;
var G__43423 = regs;
var G__43424 = pos;
var G__43425 = coll;
var G__43426 = (function (pos__$1,coll__$1){
return malli.impl.regex.park_validator_BANG_(driver,(function (driver__$1,regs__$1,pos__$2,coll__$2,k__$1){
return malli$impl$regex$repeat_validator_$_optionals(driver__$1,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.pop(regs__$1),(cljs.core.peek(regs__$1) + (1))),pos__$2,coll__$2,k__$1);
}),regs,pos__$1,coll__$1,k);
});
return (p.cljs$core$IFn$_invoke$arity$5 ? p.cljs$core$IFn$_invoke$arity$5(G__43422,G__43423,G__43424,G__43425,G__43426) : p.call(null,G__43422,G__43423,G__43424,G__43425,G__43426));
} else {
return (k.cljs$core$IFn$_invoke$arity$2 ? k.cljs$core$IFn$_invoke$arity$2(pos,coll) : k.call(null,pos,coll));
}
});
return (function (driver,regs,pos,coll,k){
return compulsories(driver,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(regs,(0)),pos,coll,k);
});
});
malli.impl.regex.repeat_explainer = (function malli$impl$regex$repeat_explainer(min,max,p){
var rep_epsilon = malli.impl.regex.cat_explainer.cljs$core$IFn$_invoke$arity$0();
var compulsories = (function malli$impl$regex$repeat_explainer_$_compulsories(driver,regs,pos,coll,k){
if((cljs.core.peek(regs) < min)){
var G__43453 = driver;
var G__43454 = regs;
var G__43455 = pos;
var G__43456 = coll;
var G__43457 = (function (pos__$1,coll__$1){
return malli.impl.regex.noncaching_park_explainer_BANG_(driver,(function (driver__$1,regs__$1,pos__$2,coll__$2,k__$1){
return malli$impl$regex$repeat_explainer_$_compulsories(driver__$1,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.pop(regs__$1),(cljs.core.peek(regs__$1) + (1))),pos__$2,coll__$2,k__$1);
}),regs,pos__$1,coll__$1,k);
});
return (p.cljs$core$IFn$_invoke$arity$5 ? p.cljs$core$IFn$_invoke$arity$5(G__43453,G__43454,G__43455,G__43456,G__43457) : p.call(null,G__43453,G__43454,G__43455,G__43456,G__43457));
} else {
return optionals(driver,regs,pos,coll,k);
}
});
var optionals = (function malli$impl$regex$repeat_explainer_$_optionals(driver,regs,pos,coll,k){
if((((cljs.core.peek(regs) < max)) && ((((cljs.core.peek(regs) <= pos)) && (cljs.core.seq(coll)))))){
malli.impl.regex.park_explainer_BANG_(driver,rep_epsilon,regs,pos,coll,k);

var G__43459 = driver;
var G__43460 = regs;
var G__43461 = pos;
var G__43462 = coll;
var G__43463 = (function (pos__$1,coll__$1){
return malli.impl.regex.park_explainer_BANG_(driver,(function (driver__$1,regs__$1,pos__$2,coll__$2,k__$1){
return malli$impl$regex$repeat_explainer_$_optionals(driver__$1,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.pop(regs__$1),(cljs.core.peek(regs__$1) + (1))),pos__$2,coll__$2,k__$1);
}),regs,pos__$1,coll__$1,k);
});
return (p.cljs$core$IFn$_invoke$arity$5 ? p.cljs$core$IFn$_invoke$arity$5(G__43459,G__43460,G__43461,G__43462,G__43463) : p.call(null,G__43459,G__43460,G__43461,G__43462,G__43463));
} else {
return (k.cljs$core$IFn$_invoke$arity$2 ? k.cljs$core$IFn$_invoke$arity$2(pos,coll) : k.call(null,pos,coll));
}
});
return (function (driver,regs,pos,coll,k){
return compulsories(driver,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(regs,(0)),pos,coll,k);
});
});
malli.impl.regex.repeat_parser = (function malli$impl$regex$repeat_parser(min,max,p){
var rep_epsilon = (function (_,___$1,coll_STAR_,pos,coll,k){
return (k.cljs$core$IFn$_invoke$arity$3 ? k.cljs$core$IFn$_invoke$arity$3(coll_STAR_,pos,coll) : k.call(null,coll_STAR_,pos,coll));
});
var compulsories = (function malli$impl$regex$repeat_parser_$_compulsories(driver,regs,coll_STAR_,pos,coll,k){
if((cljs.core.peek(regs) < min)){
var G__43481 = driver;
var G__43482 = regs;
var G__43483 = pos;
var G__43484 = coll;
var G__43485 = (function (v,pos__$1,coll__$1){
return malli.impl.regex.noncaching_park_transformer_BANG_(driver,(function (driver__$1,regs__$1,coll_STAR___$1,pos__$2,coll__$2,k__$1){
return malli$impl$regex$repeat_parser_$_compulsories(driver__$1,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.pop(regs__$1),(cljs.core.peek(regs__$1) + (1))),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(coll_STAR___$1,v),pos__$2,coll__$2,k__$1);
}),regs,coll_STAR_,pos__$1,coll__$1,k);
});
return (p.cljs$core$IFn$_invoke$arity$5 ? p.cljs$core$IFn$_invoke$arity$5(G__43481,G__43482,G__43483,G__43484,G__43485) : p.call(null,G__43481,G__43482,G__43483,G__43484,G__43485));
} else {
return optionals(driver,regs,coll_STAR_,pos,coll,k);
}
});
var optionals = (function malli$impl$regex$repeat_parser_$_optionals(driver,regs,coll_STAR_,pos,coll,k){
if((((cljs.core.peek(regs) < max)) && ((((cljs.core.peek(regs) <= pos)) && (cljs.core.seq(coll)))))){
malli.impl.regex.park_transformer_BANG_(driver,rep_epsilon,regs,coll_STAR_,pos,coll,k);

var G__43493 = driver;
var G__43494 = regs;
var G__43495 = pos;
var G__43496 = coll;
var G__43497 = (function (v,pos__$1,coll__$1){
return malli.impl.regex.park_transformer_BANG_(driver,(function (driver__$1,regs__$1,coll_STAR___$1,pos__$2,coll__$2,k__$1){
return malli$impl$regex$repeat_parser_$_optionals(driver__$1,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.pop(regs__$1),(cljs.core.peek(regs__$1) + (1))),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(coll_STAR___$1,v),pos__$2,coll__$2,k__$1);
}),regs,coll_STAR_,pos__$1,coll__$1,k);
});
return (p.cljs$core$IFn$_invoke$arity$5 ? p.cljs$core$IFn$_invoke$arity$5(G__43493,G__43494,G__43495,G__43496,G__43497) : p.call(null,G__43493,G__43494,G__43495,G__43496,G__43497));
} else {
return (k.cljs$core$IFn$_invoke$arity$3 ? k.cljs$core$IFn$_invoke$arity$3(coll_STAR_,pos,coll) : k.call(null,coll_STAR_,pos,coll));
}
});
return (function (driver,regs,pos,coll,k){
return compulsories(driver,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(regs,(0)),cljs.core.PersistentVector.EMPTY,pos,coll,k);
});
});
malli.impl.regex.repeat_unparser = (function malli$impl$regex$repeat_unparser(min,max,up){
var up_STAR_ = malli.impl.regex._STAR__unparser(up);
return (function (v){
if(((cljs.core.vector_QMARK_(v)) && ((((min <= cljs.core.count(v))) && ((cljs.core.count(v) <= max)))))){
return up_STAR_(v);
} else {
return new cljs.core.Keyword("malli.core","invalid","malli.core/invalid",362080900);
}
});
});
malli.impl.regex.repeat_transformer = (function malli$impl$regex$repeat_transformer(min,max,p){
var rep_epsilon = malli.impl.regex.cat_transformer.cljs$core$IFn$_invoke$arity$0();
var compulsories = (function malli$impl$regex$repeat_transformer_$_compulsories(driver,regs,coll_STAR_,pos,coll,k){
if((cljs.core.peek(regs) < min)){
var G__43519 = driver;
var G__43520 = regs;
var G__43521 = coll_STAR_;
var G__43522 = pos;
var G__43523 = coll;
var G__43524 = (function (coll_STAR___$1,pos__$1,coll__$1){
return malli.impl.regex.noncaching_park_transformer_BANG_(driver,(function (driver__$1,regs__$1,coll_STAR___$2,pos__$2,coll__$2,k__$1){
return malli$impl$regex$repeat_transformer_$_compulsories(driver__$1,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.pop(regs__$1),(cljs.core.peek(regs__$1) + (1))),coll_STAR___$2,pos__$2,coll__$2,k__$1);
}),regs,coll_STAR___$1,pos__$1,coll__$1,k);
});
return (p.cljs$core$IFn$_invoke$arity$6 ? p.cljs$core$IFn$_invoke$arity$6(G__43519,G__43520,G__43521,G__43522,G__43523,G__43524) : p.call(null,G__43519,G__43520,G__43521,G__43522,G__43523,G__43524));
} else {
return optionals(driver,regs,coll_STAR_,pos,coll,k);
}
});
var optionals = (function malli$impl$regex$repeat_transformer_$_optionals(driver,regs,coll_STAR_,pos,coll,k){
if((((cljs.core.peek(regs) < max)) && ((((cljs.core.peek(regs) <= pos)) && (cljs.core.seq(coll)))))){
malli.impl.regex.park_transformer_BANG_(driver,rep_epsilon,regs,coll_STAR_,pos,coll,k);

var G__43526 = driver;
var G__43527 = regs;
var G__43528 = coll_STAR_;
var G__43529 = pos;
var G__43530 = coll;
var G__43531 = (function (coll_STAR___$1,pos__$1,coll__$1){
return malli.impl.regex.park_transformer_BANG_(driver,(function (driver__$1,regs__$1,coll_STAR___$2,pos__$2,coll__$2,k__$1){
return malli$impl$regex$repeat_transformer_$_optionals(driver__$1,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.pop(regs__$1),(cljs.core.peek(regs__$1) + (1))),coll_STAR___$2,pos__$2,coll__$2,k__$1);
}),regs,coll_STAR___$1,pos__$1,coll__$1,k);
});
return (p.cljs$core$IFn$_invoke$arity$6 ? p.cljs$core$IFn$_invoke$arity$6(G__43526,G__43527,G__43528,G__43529,G__43530,G__43531) : p.call(null,G__43526,G__43527,G__43528,G__43529,G__43530,G__43531));
} else {
return (k.cljs$core$IFn$_invoke$arity$3 ? k.cljs$core$IFn$_invoke$arity$3(coll_STAR_,pos,coll) : k.call(null,coll_STAR_,pos,coll));
}
});
return (function (driver,regs,coll_STAR_,pos,coll,k){
return compulsories(driver,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(regs,(0)),coll_STAR_,pos,coll,k);
});
});
malli.impl.regex.make_stack = (function malli$impl$regex$make_stack(){
return [];
});
malli.impl.regex.empty_stack_QMARK_ = (function malli$impl$regex$empty_stack_QMARK_(stack){
return (stack.length === (0));
});

/**
 * @interface
 */
malli.impl.regex.ICache = function(){};

var malli$impl$regex$ICache$ensure_cached_BANG_$dyn_43727 = (function (cache,f,pos,regs){
var x__5519__auto__ = (((cache == null))?null:cache);
var m__5520__auto__ = (malli.impl.regex.ensure_cached_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$4(cache,f,pos,regs) : m__5520__auto__.call(null,cache,f,pos,regs));
} else {
var m__5518__auto__ = (malli.impl.regex.ensure_cached_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$4(cache,f,pos,regs) : m__5518__auto__.call(null,cache,f,pos,regs));
} else {
throw cljs.core.missing_protocol("ICache.ensure-cached!",cache);
}
}
});
malli.impl.regex.ensure_cached_BANG_ = (function malli$impl$regex$ensure_cached_BANG_(cache,f,pos,regs){
if((((!((cache == null)))) && ((!((cache.malli$impl$regex$ICache$ensure_cached_BANG_$arity$4 == null)))))){
return cache.malli$impl$regex$ICache$ensure_cached_BANG_$arity$4(cache,f,pos,regs);
} else {
return malli$impl$regex$ICache$ensure_cached_BANG_$dyn_43727(cache,f,pos,regs);
}
});


/**
* @constructor
*/
malli.impl.regex.CacheEntry = (function (hash,f,pos,regs){
this.hash = hash;
this.f = f;
this.pos = pos;
this.regs = regs;
});

(malli.impl.regex.CacheEntry.getBasis = (function (){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.with_meta(new cljs.core.Symbol(null,"hash","hash",1626749931,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"long","long",1469079434,null)], null)),new cljs.core.Symbol(null,"f","f",43394975,null),cljs.core.with_meta(new cljs.core.Symbol(null,"pos","pos",775924307,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol(null,"long","long",1469079434,null)], null)),new cljs.core.Symbol(null,"regs","regs",-1837635361,null)], null);
}));

(malli.impl.regex.CacheEntry.cljs$lang$type = true);

(malli.impl.regex.CacheEntry.cljs$lang$ctorStr = "malli.impl.regex/CacheEntry");

(malli.impl.regex.CacheEntry.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.impl.regex/CacheEntry");
}));

/**
 * Positional factory function for malli.impl.regex/CacheEntry.
 */
malli.impl.regex.__GT_CacheEntry = (function malli$impl$regex$__GT_CacheEntry(hash,f,pos,regs){
return (new malli.impl.regex.CacheEntry(hash,f,pos,regs));
});


/**
* @constructor
 * @implements {malli.impl.regex.ICache}
*/
malli.impl.regex.Cache = (function (values,size){
this.values = values;
this.size = size;
});
(malli.impl.regex.Cache.prototype.malli$impl$regex$ICache$ = cljs.core.PROTOCOL_SENTINEL);

(malli.impl.regex.Cache.prototype.malli$impl$regex$ICache$ensure_cached_BANG_$arity$4 = (function (_,f,pos,regs){
var self__ = this;
var ___$1 = this;
if(((self__.size + (1)) > (self__.values.length >> (1)))){
var capacity_STAR__43735 = (self__.values.length << (1));
var values_STAR__43736 = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(capacity_STAR__43735);
var max_index_43737 = (capacity_STAR__43735 - (1));
var len_43738 = self__.values.length;
var i_43739 = (0);
while(true){
if((i_43739 < len_43738)){
var temp__5829__auto___43740 = (self__.values[i_43739]);
if((temp__5829__auto___43740 == null)){
} else {
var v_43741 = temp__5829__auto___43740;
var i_STAR__43742 = (v_43741.hash & max_index_43737);
var collisions_43743 = (0);
while(true){
if(cljs.core.truth_((values_STAR__43736[i_STAR__43742]))){
var collisions_43744__$1 = (collisions_43743 + (1));
var G__43745 = ((i_STAR__43742 + collisions_43744__$1) & max_index_43737);
var G__43746 = collisions_43744__$1;
i_STAR__43742 = G__43745;
collisions_43743 = G__43746;
continue;
} else {
(values_STAR__43736[i_STAR__43742] = v_43741);
}
break;
}
}

var G__43747 = (i_43739 + (1));
i_43739 = G__43747;
continue;
} else {
}
break;
}

(self__.values = values_STAR__43736);
} else {
}

var capacity = self__.values.length;
var max_index = (capacity - (1));
var h = cljs.core.hash_combine(cljs.core.hash_combine(cljs.core.hash(f),cljs.core.hash(pos)),cljs.core.hash(regs));
var i = (h & max_index);
var collisions = (0);
while(true){
var temp__5827__auto__ = (self__.values[i]);
if((temp__5827__auto__ == null)){
(self__.values[i] = (new malli.impl.regex.CacheEntry(h,f,pos,regs)));

(self__.size = (self__.size + (1)));

return false;
} else {
var entry = temp__5827__auto__;
var or__5162__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(entry.hash,h)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(entry.f,f)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(entry.pos,pos)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(entry.regs,regs)))))));
if(or__5162__auto__){
return or__5162__auto__;
} else {
var collisions__$1 = (collisions + (1));
var G__43748 = ((i + collisions__$1) & max_index);
var G__43749 = collisions__$1;
i = G__43748;
collisions = G__43749;
continue;
}
}
break;
}
}));

(malli.impl.regex.Cache.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.with_meta(new cljs.core.Symbol(null,"values","values",2013177083,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"size","size",-1555742762,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null))], null);
}));

(malli.impl.regex.Cache.cljs$lang$type = true);

(malli.impl.regex.Cache.cljs$lang$ctorStr = "malli.impl.regex/Cache");

(malli.impl.regex.Cache.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.impl.regex/Cache");
}));

/**
 * Positional factory function for malli.impl.regex/Cache.
 */
malli.impl.regex.__GT_Cache = (function malli$impl$regex$__GT_Cache(values,size){
return (new malli.impl.regex.Cache(values,size));
});

malli.impl.regex.make_cache = (function malli$impl$regex$make_cache(){
return (new malli.impl.regex.Cache(cljs.core.object_array.cljs$core$IFn$_invoke$arity$1((2)),(0)));
});

/**
* @constructor
 * @implements {malli.impl.regex.Driver}
 * @implements {malli.impl.regex.IValidationDriver}
*/
malli.impl.regex.CheckDriver = (function (success,stack,cache){
this.success = success;
this.stack = stack;
this.cache = cache;
});
(malli.impl.regex.CheckDriver.prototype.malli$impl$regex$Driver$ = cljs.core.PROTOCOL_SENTINEL);

(malli.impl.regex.CheckDriver.prototype.malli$impl$regex$Driver$succeed_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return (self__.success = cljs.core.boolean$(true));
}));

(malli.impl.regex.CheckDriver.prototype.malli$impl$regex$Driver$succeeded_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.success;
}));

(malli.impl.regex.CheckDriver.prototype.malli$impl$regex$Driver$pop_thunk_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
if(malli.impl.regex.empty_stack_QMARK_(self__.stack)){
return null;
} else {
return self__.stack.pop();
}
}));

(malli.impl.regex.CheckDriver.prototype.malli$impl$regex$IValidationDriver$ = cljs.core.PROTOCOL_SENTINEL);

(malli.impl.regex.CheckDriver.prototype.malli$impl$regex$IValidationDriver$noncaching_park_validator_BANG_$arity$6 = (function (self,validator,regs,pos,coll,k){
var self__ = this;
var self__$1 = this;
return self__.stack.push((function (){
return (validator.cljs$core$IFn$_invoke$arity$5 ? validator.cljs$core$IFn$_invoke$arity$5(self__$1,regs,pos,coll,k) : validator.call(null,self__$1,regs,pos,coll,k));
}));
}));

(malli.impl.regex.CheckDriver.prototype.malli$impl$regex$IValidationDriver$park_validator_BANG_$arity$6 = (function (self,validator,regs,pos,coll,k){
var self__ = this;
var self__$1 = this;
if(cljs.core.truth_(malli.impl.regex.ensure_cached_BANG_(self__.cache,validator,pos,regs))){
return null;
} else {
return self__$1.malli$impl$regex$IValidationDriver$noncaching_park_validator_BANG_$arity$6(null,validator,regs,pos,coll,k);
}
}));

(malli.impl.regex.CheckDriver.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.with_meta(new cljs.core.Symbol(null,"success","success",-763789863,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),new cljs.core.Symbol(null,"stack","stack",847125597,null),new cljs.core.Symbol(null,"cache","cache",403508473,null)], null);
}));

(malli.impl.regex.CheckDriver.cljs$lang$type = true);

(malli.impl.regex.CheckDriver.cljs$lang$ctorStr = "malli.impl.regex/CheckDriver");

(malli.impl.regex.CheckDriver.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.impl.regex/CheckDriver");
}));

/**
 * Positional factory function for malli.impl.regex/CheckDriver.
 */
malli.impl.regex.__GT_CheckDriver = (function malli$impl$regex$__GT_CheckDriver(success,stack,cache){
return (new malli.impl.regex.CheckDriver(success,stack,cache));
});


/**
* @constructor
 * @implements {malli.impl.regex.IParseDriver}
 * @implements {malli.impl.regex.Driver}
 * @implements {malli.impl.regex.IValidationDriver}
*/
malli.impl.regex.ParseDriver = (function (success,stack,cache,result){
this.success = success;
this.stack = stack;
this.cache = cache;
this.result = result;
});
(malli.impl.regex.ParseDriver.prototype.malli$impl$regex$Driver$ = cljs.core.PROTOCOL_SENTINEL);

(malli.impl.regex.ParseDriver.prototype.malli$impl$regex$Driver$succeed_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return (self__.success = cljs.core.boolean$(true));
}));

(malli.impl.regex.ParseDriver.prototype.malli$impl$regex$Driver$succeeded_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.success;
}));

(malli.impl.regex.ParseDriver.prototype.malli$impl$regex$Driver$pop_thunk_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
if(malli.impl.regex.empty_stack_QMARK_(self__.stack)){
return null;
} else {
return self__.stack.pop();
}
}));

(malli.impl.regex.ParseDriver.prototype.malli$impl$regex$IValidationDriver$ = cljs.core.PROTOCOL_SENTINEL);

(malli.impl.regex.ParseDriver.prototype.malli$impl$regex$IValidationDriver$noncaching_park_validator_BANG_$arity$6 = (function (self,validator,regs,pos,coll,k){
var self__ = this;
var self__$1 = this;
return self__.stack.push((function (){
return (validator.cljs$core$IFn$_invoke$arity$5 ? validator.cljs$core$IFn$_invoke$arity$5(self__$1,regs,pos,coll,k) : validator.call(null,self__$1,regs,pos,coll,k));
}));
}));

(malli.impl.regex.ParseDriver.prototype.malli$impl$regex$IValidationDriver$park_validator_BANG_$arity$6 = (function (self,validator,regs,pos,coll,k){
var self__ = this;
var self__$1 = this;
if(cljs.core.truth_(malli.impl.regex.ensure_cached_BANG_(self__.cache,validator,pos,regs))){
return null;
} else {
return self__$1.malli$impl$regex$IValidationDriver$noncaching_park_validator_BANG_$arity$6(null,validator,regs,pos,coll,k);
}
}));

(malli.impl.regex.ParseDriver.prototype.malli$impl$regex$IParseDriver$ = cljs.core.PROTOCOL_SENTINEL);

(malli.impl.regex.ParseDriver.prototype.malli$impl$regex$IParseDriver$noncaching_park_transformer_BANG_$arity$7 = (function (driver,transformer,regs,coll_STAR_,pos,coll,k){
var self__ = this;
var driver__$1 = this;
return self__.stack.push((function (){
return (transformer.cljs$core$IFn$_invoke$arity$6 ? transformer.cljs$core$IFn$_invoke$arity$6(driver__$1,regs,coll_STAR_,pos,coll,k) : transformer.call(null,driver__$1,regs,coll_STAR_,pos,coll,k));
}));
}));

(malli.impl.regex.ParseDriver.prototype.malli$impl$regex$IParseDriver$park_transformer_BANG_$arity$7 = (function (driver,transformer,regs,coll_STAR_,pos,coll,k){
var self__ = this;
var driver__$1 = this;
if(cljs.core.truth_(malli.impl.regex.ensure_cached_BANG_(self__.cache,transformer,pos,regs))){
return null;
} else {
return driver__$1.malli$impl$regex$IParseDriver$noncaching_park_transformer_BANG_$arity$7(null,transformer,regs,coll_STAR_,pos,coll,k);
}
}));

(malli.impl.regex.ParseDriver.prototype.malli$impl$regex$IParseDriver$succeed_with_BANG_$arity$2 = (function (self,v){
var self__ = this;
var self__$1 = this;
self__$1.malli$impl$regex$Driver$succeed_BANG_$arity$1(null);

return (self__.result = v);
}));

(malli.impl.regex.ParseDriver.prototype.malli$impl$regex$IParseDriver$success_result$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.result;
}));

(malli.impl.regex.ParseDriver.getBasis = (function (){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.with_meta(new cljs.core.Symbol(null,"success","success",-763789863,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),new cljs.core.Symbol(null,"stack","stack",847125597,null),new cljs.core.Symbol(null,"cache","cache",403508473,null),cljs.core.with_meta(new cljs.core.Symbol(null,"result","result",-1239343558,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null))], null);
}));

(malli.impl.regex.ParseDriver.cljs$lang$type = true);

(malli.impl.regex.ParseDriver.cljs$lang$ctorStr = "malli.impl.regex/ParseDriver");

(malli.impl.regex.ParseDriver.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.impl.regex/ParseDriver");
}));

/**
 * Positional factory function for malli.impl.regex/ParseDriver.
 */
malli.impl.regex.__GT_ParseDriver = (function malli$impl$regex$__GT_ParseDriver(success,stack,cache,result){
return (new malli.impl.regex.ParseDriver(success,stack,cache,result));
});

malli.impl.regex.validator = (function malli$impl$regex$validator(p){
var p__$1 = malli.impl.regex.cat_validator.cljs$core$IFn$_invoke$arity$variadic(p,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([malli.impl.regex.end_validator()], 0));
return (function (coll){
var and__5160__auto__ = cljs.core.sequential_QMARK_(coll);
if(and__5160__auto__){
var driver = (new malli.impl.regex.CheckDriver(false,malli.impl.regex.make_stack(),malli.impl.regex.make_cache()));
var G__43568_43756 = driver;
var G__43569_43757 = cljs.core.List.EMPTY;
var G__43570_43758 = (0);
var G__43571_43759 = coll;
var G__43572_43760 = (function (_,___$1){
return driver.malli$impl$regex$Driver$succeed_BANG_$arity$1(null);
});
(p__$1.cljs$core$IFn$_invoke$arity$5 ? p__$1.cljs$core$IFn$_invoke$arity$5(G__43568_43756,G__43569_43757,G__43570_43758,G__43571_43759,G__43572_43760) : p__$1.call(null,G__43568_43756,G__43569_43757,G__43570_43758,G__43571_43759,G__43572_43760));

var or__5162__auto__ = driver.malli$impl$regex$Driver$succeeded_QMARK_$arity$1(null);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
while(true){
var temp__5827__auto__ = driver.malli$impl$regex$Driver$pop_thunk_BANG_$arity$1(null);
if((temp__5827__auto__ == null)){
return false;
} else {
var thunk = temp__5827__auto__;
(thunk.cljs$core$IFn$_invoke$arity$0 ? thunk.cljs$core$IFn$_invoke$arity$0() : thunk.call(null));

var or__5162__auto____$1 = driver.malli$impl$regex$Driver$succeeded_QMARK_$arity$1(null);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
continue;
}
}
break;
}
}
} else {
return and__5160__auto__;
}
});
});

/**
* @constructor
 * @implements {malli.impl.regex.IExplanationDriver}
 * @implements {malli.impl.regex.Driver}
*/
malli.impl.regex.ExplanationDriver = (function (success,stack,cache,in$,errors_max_pos,errors){
this.success = success;
this.stack = stack;
this.cache = cache;
this.in$ = in$;
this.errors_max_pos = errors_max_pos;
this.errors = errors;
});
(malli.impl.regex.ExplanationDriver.prototype.malli$impl$regex$Driver$ = cljs.core.PROTOCOL_SENTINEL);

(malli.impl.regex.ExplanationDriver.prototype.malli$impl$regex$Driver$succeed_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return (self__.success = cljs.core.boolean$(true));
}));

(malli.impl.regex.ExplanationDriver.prototype.malli$impl$regex$Driver$succeeded_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.success;
}));

(malli.impl.regex.ExplanationDriver.prototype.malli$impl$regex$Driver$pop_thunk_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
if(malli.impl.regex.empty_stack_QMARK_(self__.stack)){
return null;
} else {
return self__.stack.pop();
}
}));

(malli.impl.regex.ExplanationDriver.prototype.malli$impl$regex$IExplanationDriver$ = cljs.core.PROTOCOL_SENTINEL);

(malli.impl.regex.ExplanationDriver.prototype.malli$impl$regex$IExplanationDriver$noncaching_park_explainer_BANG_$arity$6 = (function (self,validator,regs,pos,coll,k){
var self__ = this;
var self__$1 = this;
return self__.stack.push((function (){
return (validator.cljs$core$IFn$_invoke$arity$5 ? validator.cljs$core$IFn$_invoke$arity$5(self__$1,regs,pos,coll,k) : validator.call(null,self__$1,regs,pos,coll,k));
}));
}));

(malli.impl.regex.ExplanationDriver.prototype.malli$impl$regex$IExplanationDriver$park_explainer_BANG_$arity$6 = (function (self,validator,regs,pos,coll,k){
var self__ = this;
var self__$1 = this;
if(cljs.core.truth_(malli.impl.regex.ensure_cached_BANG_(self__.cache,validator,pos,regs))){
return null;
} else {
return self__$1.malli$impl$regex$IExplanationDriver$noncaching_park_explainer_BANG_$arity$6(null,validator,regs,pos,coll,k);
}
}));

(malli.impl.regex.ExplanationDriver.prototype.malli$impl$regex$IExplanationDriver$value_path$arity$2 = (function (_,pos){
var self__ = this;
var ___$1 = this;
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(self__.in$,pos);
}));

(malli.impl.regex.ExplanationDriver.prototype.malli$impl$regex$IExplanationDriver$fail_BANG_$arity$3 = (function (_,pos,errors_STAR_){
var self__ = this;
var ___$1 = this;
if((pos > self__.errors_max_pos)){
(self__.errors_max_pos = pos);

return (self__.errors = errors_STAR_);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(pos,self__.errors_max_pos)){
return (self__.errors = cljs.core.into.cljs$core$IFn$_invoke$arity$2(self__.errors,errors_STAR_));
} else {
return null;
}
}
}));

(malli.impl.regex.ExplanationDriver.prototype.malli$impl$regex$IExplanationDriver$latest_errors$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.errors;
}));

(malli.impl.regex.ExplanationDriver.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.with_meta(new cljs.core.Symbol(null,"success","success",-763789863,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),new cljs.core.Symbol(null,"stack","stack",847125597,null),new cljs.core.Symbol(null,"cache","cache",403508473,null),new cljs.core.Symbol(null,"in","in",109346662,null),cljs.core.with_meta(new cljs.core.Symbol(null,"errors-max-pos","errors-max-pos",798451976,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null)),cljs.core.with_meta(new cljs.core.Symbol(null,"errors","errors",731740809,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null))], null);
}));

(malli.impl.regex.ExplanationDriver.cljs$lang$type = true);

(malli.impl.regex.ExplanationDriver.cljs$lang$ctorStr = "malli.impl.regex/ExplanationDriver");

(malli.impl.regex.ExplanationDriver.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.impl.regex/ExplanationDriver");
}));

/**
 * Positional factory function for malli.impl.regex/ExplanationDriver.
 */
malli.impl.regex.__GT_ExplanationDriver = (function malli$impl$regex$__GT_ExplanationDriver(success,stack,cache,in$,errors_max_pos,errors){
return (new malli.impl.regex.ExplanationDriver(success,stack,cache,in$,errors_max_pos,errors));
});

malli.impl.regex.explainer = (function malli$impl$regex$explainer(schema,path,p){
var p__$1 = malli.impl.regex.cat_explainer.cljs$core$IFn$_invoke$arity$variadic(p,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([malli.impl.regex.end_explainer(schema,path)], 0));
return (function (coll,in$,errors){
if(cljs.core.sequential_QMARK_(coll)){
var pos = (0);
var driver = (new malli.impl.regex.ExplanationDriver(false,malli.impl.regex.make_stack(),malli.impl.regex.make_cache(),in$,pos,cljs.core.PersistentVector.EMPTY));
var G__43573_43763 = driver;
var G__43574_43764 = cljs.core.List.EMPTY;
var G__43575_43765 = pos;
var G__43576_43766 = coll;
var G__43577_43767 = (function (_,___$1){
return driver.malli$impl$regex$Driver$succeed_BANG_$arity$1(null);
});
(p__$1.cljs$core$IFn$_invoke$arity$5 ? p__$1.cljs$core$IFn$_invoke$arity$5(G__43573_43763,G__43574_43764,G__43575_43765,G__43576_43766,G__43577_43767) : p__$1.call(null,G__43573_43763,G__43574_43764,G__43575_43765,G__43576_43766,G__43577_43767));

if(cljs.core.truth_(driver.malli$impl$regex$Driver$succeeded_QMARK_$arity$1(null))){
return errors;
} else {
while(true){
var temp__5827__auto__ = driver.malli$impl$regex$Driver$pop_thunk_BANG_$arity$1(null);
if((temp__5827__auto__ == null)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(errors,driver.malli$impl$regex$IExplanationDriver$latest_errors$arity$1(null));
} else {
var thunk = temp__5827__auto__;
(thunk.cljs$core$IFn$_invoke$arity$0 ? thunk.cljs$core$IFn$_invoke$arity$0() : thunk.call(null));

if(cljs.core.truth_(driver.malli$impl$regex$Driver$succeeded_QMARK_$arity$1(null))){
return errors;
} else {
continue;
}
}
break;
}
}
} else {
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors,malli.impl.util._error.cljs$core$IFn$_invoke$arity$5(path,in$,schema,coll,new cljs.core.Keyword("malli.core","invalid-type","malli.core/invalid-type",-1367388450)));
}
});
});
malli.impl.regex.parser = (function malli$impl$regex$parser(p){
var p__$1 = malli.impl.regex.cat_parser.cljs$core$IFn$_invoke$arity$variadic(p,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([malli.impl.regex.end_parser()], 0));
return (function (coll){
if(cljs.core.sequential_QMARK_(coll)){
var driver = (new malli.impl.regex.ParseDriver(false,malli.impl.regex.make_stack(),malli.impl.regex.make_cache(),null));
p__$1(driver,cljs.core.List.EMPTY,(0),coll,(function (v,_,___$1){
return driver.malli$impl$regex$IParseDriver$succeed_with_BANG_$arity$2(null,v);
}));

if(cljs.core.truth_(driver.malli$impl$regex$Driver$succeeded_QMARK_$arity$1(null))){
return cljs.core.first(driver.malli$impl$regex$IParseDriver$success_result$arity$1(null));
} else {
while(true){
var temp__5827__auto__ = driver.malli$impl$regex$Driver$pop_thunk_BANG_$arity$1(null);
if((temp__5827__auto__ == null)){
return new cljs.core.Keyword("malli.core","invalid","malli.core/invalid",362080900);
} else {
var thunk = temp__5827__auto__;
(thunk.cljs$core$IFn$_invoke$arity$0 ? thunk.cljs$core$IFn$_invoke$arity$0() : thunk.call(null));

if(cljs.core.truth_(driver.malli$impl$regex$Driver$succeeded_QMARK_$arity$1(null))){
return cljs.core.first(driver.malli$impl$regex$IParseDriver$success_result$arity$1(null));
} else {
continue;
}
}
break;
}
}
} else {
return new cljs.core.Keyword("malli.core","invalid","malli.core/invalid",362080900);
}
});
});
malli.impl.regex.transformer = (function malli$impl$regex$transformer(p){
var p__$1 = malli.impl.regex.cat_transformer.cljs$core$IFn$_invoke$arity$variadic(p,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([malli.impl.regex.end_transformer()], 0));
return (function (coll){
if(cljs.core.sequential_QMARK_(coll)){
var driver = (new malli.impl.regex.ParseDriver(false,malli.impl.regex.make_stack(),malli.impl.regex.make_cache(),null));
var G__43599_43769 = driver;
var G__43600_43770 = cljs.core.List.EMPTY;
var G__43601_43771 = cljs.core.PersistentVector.EMPTY;
var G__43602_43772 = (0);
var G__43603_43773 = coll;
var G__43604_43774 = (function (coll_STAR_,_,___$1){
return driver.malli$impl$regex$IParseDriver$succeed_with_BANG_$arity$2(null,coll_STAR_);
});
(p__$1.cljs$core$IFn$_invoke$arity$6 ? p__$1.cljs$core$IFn$_invoke$arity$6(G__43599_43769,G__43600_43770,G__43601_43771,G__43602_43772,G__43603_43773,G__43604_43774) : p__$1.call(null,G__43599_43769,G__43600_43770,G__43601_43771,G__43602_43772,G__43603_43773,G__43604_43774));

if(cljs.core.truth_(driver.malli$impl$regex$Driver$succeeded_QMARK_$arity$1(null))){
return driver.malli$impl$regex$IParseDriver$success_result$arity$1(null);
} else {
while(true){
var temp__5827__auto__ = driver.malli$impl$regex$Driver$pop_thunk_BANG_$arity$1(null);
if((temp__5827__auto__ == null)){
return coll;
} else {
var thunk = temp__5827__auto__;
(thunk.cljs$core$IFn$_invoke$arity$0 ? thunk.cljs$core$IFn$_invoke$arity$0() : thunk.call(null));

if(cljs.core.truth_(driver.malli$impl$regex$Driver$succeeded_QMARK_$arity$1(null))){
return driver.malli$impl$regex$IParseDriver$success_result$arity$1(null);
} else {
continue;
}
}
break;
}
}
} else {
return coll;
}
});
});

//# sourceMappingURL=malli.impl.regex.js.map
