import "./cljs_env.js";
import "./cljs.core.js";
import "./goog.crypt.base64.js";
goog.provide('portal.runtime.cson.base64');
portal.runtime.cson.base64.encode = (function portal$runtime$cson$base64$encode(byte_array){
return goog.crypt.base64.encodeByteArray(byte_array);
});
portal.runtime.cson.base64.decode = (function portal$runtime$cson$base64$decode(string){
return goog.crypt.base64.decodeStringToUint8Array(string);
});

//# sourceMappingURL=portal.runtime.cson.base64.js.map
