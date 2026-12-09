import "./cljs_env.js";
import "./cljs.core.js";
import "./bb_web_ds_tools.utils.themes.js";
import "./bb_web_ds_tools.components.landing.animations.app_db.js";
import "./bb_web_ds_tools.components.landing.animations.datasets.js";
import "./bb_web_ds_tools.components.landing.animations.code.js";
import "./bb_web_ds_tools.components.landing.animations.malli.js";
import "./bb_web_ds_tools.components.landing.animations.workspaces.js";
import "./bb_web_ds_tools.components.landing.animations.fast_io.js";
import "./bb_web_ds_tools.components.landing.animations.instant_charts.js";
import "./bb_web_ds_tools.components.landing.animations.multi_runtime.js";
import "./bb_web_ds_tools.components.landing.animations.honeysql.js";
import "./bb_web_ds_tools.components.landing.animations.vega_lite.js";
import "./bb_web_ds_tools.components.landing.animations.gemma.js";
import "./bb_web_ds_tools.components.landing.animations.settings.js";
import "./bb_web_ds_tools.components.landing.animations.changelog.js";
goog.provide('bb_web_ds_tools.components.landing.animations');
bb_web_ds_tools.components.landing.animations.zenburn = bb_web_ds_tools.utils.themes.get_theme(new cljs.core.Keyword(null,"zenburn","zenburn",-688714384));
bb_web_ds_tools.components.landing.animations.clear = (function bb_web_ds_tools$components$landing$animations$clear(ctx,w,h){
return ctx.clearRect((0),(0),w,h);
});
bb_web_ds_tools.components.landing.animations.clear_rect = (function bb_web_ds_tools$components$landing$animations$clear_rect(ctx,w,h){
return ctx.clearRect((0),(0),w,h);
});
bb_web_ds_tools.components.landing.animations.draw_workspaces = bb_web_ds_tools.components.landing.animations.workspaces.draw_workspaces;
bb_web_ds_tools.components.landing.animations.draw_app_db = bb_web_ds_tools.components.landing.animations.app_db.draw_app_db;
bb_web_ds_tools.components.landing.animations.draw_datasets = bb_web_ds_tools.components.landing.animations.datasets.draw_datasets;
bb_web_ds_tools.components.landing.animations.draw_code = bb_web_ds_tools.components.landing.animations.code.draw_code;
bb_web_ds_tools.components.landing.animations.draw_malli = bb_web_ds_tools.components.landing.animations.malli.draw_malli;
bb_web_ds_tools.components.landing.animations.draw_fast_io = bb_web_ds_tools.components.landing.animations.fast_io.draw_fast_io;
bb_web_ds_tools.components.landing.animations.draw_instant_charts = bb_web_ds_tools.components.landing.animations.instant_charts.draw_instant_charts;
bb_web_ds_tools.components.landing.animations.draw_multi_runtime = bb_web_ds_tools.components.landing.animations.multi_runtime.draw_multi_runtime;
bb_web_ds_tools.components.landing.animations.draw_honeysql = bb_web_ds_tools.components.landing.animations.honeysql.draw_honeysql;
bb_web_ds_tools.components.landing.animations.draw_vega_lite = bb_web_ds_tools.components.landing.animations.vega_lite.draw_vega_lite;
bb_web_ds_tools.components.landing.animations.draw_gemma = bb_web_ds_tools.components.landing.animations.gemma.draw_gemma;
bb_web_ds_tools.components.landing.animations.draw_settings = bb_web_ds_tools.components.landing.animations.settings.draw_settings;
bb_web_ds_tools.components.landing.animations.draw_changelog = bb_web_ds_tools.components.landing.animations.changelog.draw_changelog;

//# sourceMappingURL=bb_web_ds_tools.components.landing.animations.js.map
