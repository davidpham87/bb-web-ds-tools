import "./cljs_env.js";
import "./cljs.core.js";
goog.provide('portal.runtime.cson.buffer');
portal.runtime.cson.buffer._shift = (function portal$runtime$cson$buffer$_shift(this$){
return (this$.cljs$core$IFn$_invoke$arity$0 ? this$.cljs$core$IFn$_invoke$arity$0() : this$.call(null));
});
portal.runtime.cson.buffer.shifter = (function portal$runtime$cson$buffer$shifter(source){
var this$ = cljs.core.clj__GT_js(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"n","n",562130025),(0)], null));
return (function (){
var n = this$.n;
var result = (source[n]);
(this$.n = (n + (1)));

return result;
});
});
portal.runtime.cson.buffer.__GT_reader = (function portal$runtime$cson$buffer$__GT_reader(data){
return portal.runtime.cson.buffer.shifter(JSON.parse(data));
});
portal.runtime.cson.buffer.push_null = (function portal$runtime$cson$buffer$push_null(buffer){
var G__29958 = buffer;
G__29958.push(null);

return G__29958;
});
portal.runtime.cson.buffer.push_bool = (function portal$runtime$cson$buffer$push_bool(buffer,value){
var G__29959 = buffer;
G__29959.push(value);

return G__29959;
});
portal.runtime.cson.buffer.push_long = (function portal$runtime$cson$buffer$push_long(buffer,value){
var G__29960 = buffer;
G__29960.push(value);

return G__29960;
});
portal.runtime.cson.buffer.push_double = (function portal$runtime$cson$buffer$push_double(buffer,value){
var G__29961 = buffer;
G__29961.push(value);

return G__29961;
});
portal.runtime.cson.buffer.push_string = (function portal$runtime$cson$buffer$push_string(buffer,value){
var G__29962 = buffer;
G__29962.push(value);

return G__29962;
});
portal.runtime.cson.buffer.push_value = (function portal$runtime$cson$buffer$push_value(buffer,value){
if((value == null)){
return portal.runtime.cson.buffer.push_null(buffer);
} else {
if(cljs.core.boolean_QMARK_(value)){
return portal.runtime.cson.buffer.push_bool(buffer,value);
} else {
if(cljs.core.int_QMARK_(value)){
return portal.runtime.cson.buffer.push_long(buffer,value);
} else {
if(cljs.core.double_QMARK_(value)){
return portal.runtime.cson.buffer.push_double(buffer,value);
} else {
if(typeof value === 'string'){
return portal.runtime.cson.buffer.push_string(buffer,value);
} else {
return null;
}
}
}
}
}
});
portal.runtime.cson.buffer.next_null = (function portal$runtime$cson$buffer$next_null(buffer){
return portal.runtime.cson.buffer._shift(buffer);
});
portal.runtime.cson.buffer.next_bool = (function portal$runtime$cson$buffer$next_bool(buffer){
return portal.runtime.cson.buffer._shift(buffer);
});
portal.runtime.cson.buffer.next_long = (function portal$runtime$cson$buffer$next_long(buffer){
return portal.runtime.cson.buffer._shift(buffer);
});
portal.runtime.cson.buffer.next_double = (function portal$runtime$cson$buffer$next_double(buffer){
return portal.runtime.cson.buffer._shift(buffer);
});
portal.runtime.cson.buffer.next_string = (function portal$runtime$cson$buffer$next_string(buffer){
return portal.runtime.cson.buffer._shift(buffer);
});
portal.runtime.cson.buffer.next_value = (function portal$runtime$cson$buffer$next_value(buffer){
return portal.runtime.cson.buffer._shift(buffer);
});
portal.runtime.cson.buffer.with_buffer = (function portal$runtime$cson$buffer$with_buffer(f,value){
return JSON.stringify((function (){var G__29973 = (new Array());
var G__29974 = value;
return (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(G__29973,G__29974) : f.call(null,G__29973,G__29974));
})());
});

//# sourceMappingURL=portal.runtime.cson.buffer.js.map
