import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.utils.compression.js";
import "./cognitect.transit.js";
goog.provide('bb_web_ds_tools.utils.share');
bb_web_ds_tools.utils.share.transit_writer = cognitect.transit.writer.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"json","json",1279968570));
bb_web_ds_tools.utils.share.transit_reader = cognitect.transit.reader.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"json","json",1279968570));
/**
 * Encodes a state map using transit and lz-string compression.
 * 
 * Args:
 *   state (map): The state to encode.
 * 
 * Returns:
 *   string: Compressed encoded string.
 */
bb_web_ds_tools.utils.share.encode_state = (function bb_web_ds_tools$utils$share$encode_state(state){
try{var json_str = cognitect.transit.write(bb_web_ds_tools.utils.share.transit_writer,state);
return bb_web_ds_tools.utils.compression.compress_uri.cljs$core$IFn$_invoke$arity$1(json_str);
}catch (e30618){var e = e30618;
console.error("Error encoding state:",e);

return null;
}});
/**
 * Decodes a compressed string back into a state map.
 * 
 * Args:
 *   s (string): The compressed encoded string.
 * 
 * Returns:
 *   map: The decoded state, or nil if invalid.
 */
bb_web_ds_tools.utils.share.decode_state = (function bb_web_ds_tools$utils$share$decode_state(s){
try{var temp__5825__auto__ = bb_web_ds_tools.utils.compression.decompress_uri(s);
if(cljs.core.truth_(temp__5825__auto__)){
var json_str = temp__5825__auto__;
if((cljs.core.count(json_str) > (0))){
return cognitect.transit.read(bb_web_ds_tools.utils.share.transit_reader,json_str);
} else {
return null;
}
} else {
return null;
}
}catch (e30619){var e = e30619;
console.error("Error decoding state:",e);

return null;
}});

//# sourceMappingURL=bb_web_ds_tools.utils.share.js.map
