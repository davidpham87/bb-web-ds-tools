import "./cljs_env.js";
import "./cljs.core.js";
goog.provide('shadow.grove.ui.util');
shadow.grove.ui.util.now = (((typeof performance !== 'undefined'))?(function (){
return performance.now();
}):(function (){
return Date.now();
}));

//# sourceMappingURL=shadow.grove.ui.util.js.map
