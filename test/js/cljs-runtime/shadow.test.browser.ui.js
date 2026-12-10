import "./cljs_env.js";
import "./cljs.core.js";
import "./clojure.string.js";
import "./shadow.css.js";
import "./shadow.grove.js";
import "./shadow.test.diff.js";
import "./shadow.test.runner.js";
goog.provide('shadow.test.browser.ui');
shadow.test.browser.ui.expanded_QMARK_ = (function shadow$test$browser$ui$expanded_QMARK_(state,ns){
var explicit = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),new cljs.core.Keyword(null,"expanded","expanded",-3020742),ns], null));
if((!((explicit == null)))){
return explicit;
} else {
return cljs.core.boolean$((function (){var or__5162__auto__ = (!(clojure.string.blank_QMARK_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"filter","filter",-948537934)], null)))));
if(or__5162__auto__){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = (!((new cljs.core.Keyword(null,"only","only",1907811652).cljs$core$IFn$_invoke$arity$1(state) == null)));
if(or__5162__auto____$1){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ns-reports","ns-reports",1765631696),ns], null)));
if(or__5162__auto____$2){
return or__5162__auto____$2;
} else {
return cljs.core.some((function (p1__81379_SHARP_){
return shadow.test.runner.failed_QMARK_(state,p1__81379_SHARP_);
}),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),ns,new cljs.core.Keyword(null,"tests","tests",-1041085625)], null)));
}
}
}
})());
}
});
shadow.test.browser.ui.format_duration = (function shadow$test$browser$ui$format_duration(ms){
if((ms == null)){
return null;
} else {
if((ms < (1))){
return "<1ms";
} else {
if((ms < (1000))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(Math.round(ms))+"ms");
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((ms / (1000)).toFixed((2)))+"s");

}
}
}
});
shadow.test.browser.ui.plural = (function shadow$test$browser$ui$plural(n,word){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(word)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2((1),n))?"s":null)));
});
shadow.test.browser.ui.status_labels = new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"pass","pass",1574159993),"passed",new cljs.core.Keyword(null,"fail","fail",1706214930),"failed",new cljs.core.Keyword(null,"error","error",-978969032),"error",new cljs.core.Keyword(null,"running","running",1554969103),"running",new cljs.core.Keyword(null,"queued","queued",1701634607),"queued",new cljs.core.Keyword(null,"outdated","outdated",-33910140),"outdated",new cljs.core.Keyword(null,"not-run","not-run",-848069371),"not run"], null);
shadow.test.browser.ui.$icon = (shadow.css.sel("shadow_test_browser_ui__L46_C3"));
shadow.test.browser.ui.$icon_pass = (shadow.css.sel("shadow_test_browser_ui__L54_C17"));
shadow.test.browser.ui.$icon_fail = (shadow.css.sel("shadow_test_browser_ui__L55_C17"));
shadow.test.browser.ui.$icon_error = (shadow.css.sel("shadow_test_browser_ui__L56_C18"));
shadow.test.browser.ui.$icon_running = (shadow.css.sel("shadow_test_browser_ui__L57_C20"));
shadow.test.browser.ui.$icon_queued = (shadow.css.sel("shadow_test_browser_ui__L58_C19"));
shadow.test.browser.ui.$icon_outdated = (shadow.css.sel("shadow_test_browser_ui__L59_C21"));
shadow.test.browser.ui.$icon_not_run = (shadow.css.sel("shadow_test_browser_ui__L60_C20"));
shadow.test.browser.ui.fragment_l72_c5 = shadow.arborist.fragments.make_fragment_code((function (frag81387,env81388,vals81389,element_fn81390){
var el0_span = element_fn81390(new cljs.core.Keyword(null,"span","span",1394872991));
var d1 = shadow.arborist.fragments.managed_create(env81388,(vals81389[2]));
var el2_span = element_fn81390(new cljs.core.Keyword(null,"span","span",1394872991));
var d3 = shadow.arborist.fragments.managed_create(env81388,(vals81389[1]));
shadow.arborist.fragments.set_attr(env81388,el0_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,(vals81389[0]));

shadow.arborist.fragments.set_attr(env81388,el0_span,new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),null,"true");

shadow.arborist.fragments.set_attr(env81388,el0_span,new cljs.core.Keyword(null,"title","title",636505583),null,(vals81389[1]));

shadow.arborist.fragments.managed_append(el0_span,d1);

shadow.arborist.fragments.set_attr(env81388,el2_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,"st-sr");

shadow.arborist.fragments.managed_append(el2_span,d3);

return [el0_span,d1,el2_span,d3];
}),(function (exports81392,parent81393,anchor81394){
shadow.arborist.fragments.dom_insert_before(parent81393,(exports81392[0]),anchor81394);

shadow.arborist.fragments.dom_insert_before(parent81393,(exports81392[2]),anchor81394);

return undefined;
}),(function (this81395,env81396,exports81397,oldv81398,newv81399){
shadow.arborist.fragments.update_attr(env81396,exports81397,0,new cljs.core.Keyword(null,"class","class",-2030961996),(oldv81398[0]),(newv81399[0]));

shadow.arborist.fragments.update_attr(env81396,exports81397,0,new cljs.core.Keyword(null,"title","title",636505583),(oldv81398[1]),(newv81399[1]));

shadow.arborist.fragments.update_managed(this81395,env81396,exports81397,1,(oldv81398[2]),(newv81399[2]));

shadow.arborist.fragments.update_managed(this81395,env81396,exports81397,3,(oldv81398[1]),(newv81399[1]));

return undefined;
}),(function (env81409,exports81408,oldv81410,dom_remove81411){
if(dom_remove81411){
shadow.arborist.fragments.dom_remove((exports81408[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81408[1]),false);

if(dom_remove81411){
shadow.arborist.fragments.dom_remove((exports81408[2]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81408[3]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),72,new cljs.core.Keyword(null,"column","column",2078222095),5], null));

shadow.test.browser.ui.status_icon = (function shadow$test$browser$ui$status_icon(status){
var vec__81381 = (function (){var G__81384 = status;
var G__81384__$1 = (((G__81384 instanceof cljs.core.Keyword))?G__81384.fqn:null);
switch (G__81384__$1) {
case "pass":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["\u2713",shadow.test.browser.ui.$icon_pass], null);

break;
case "fail":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["\u2715",shadow.test.browser.ui.$icon_fail], null);

break;
case "error":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["!",shadow.test.browser.ui.$icon_error], null);

break;
case "running":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["",shadow.test.browser.ui.$icon_running], null);

break;
case "queued":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["",shadow.test.browser.ui.$icon_queued], null);

break;
case "outdated":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["\u21BB",shadow.test.browser.ui.$icon_outdated], null);

break;
default:
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["",shadow.test.browser.ui.$icon_not_run], null);

}
})();
var glyph = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81381,(0),null);
var class$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81381,(1),null);
return shadow.arborist.fragments.fragment_init([new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [shadow.test.browser.ui.$icon,class$], null),cljs.core.get.cljs$core$IFn$_invoke$arity$2(shadow.test.browser.ui.status_labels,status),glyph],null,shadow.test.browser.ui.fragment_l72_c5);
});
shadow.test.browser.ui.$run_btn = (shadow.css.sel("shadow_test_browser_ui__L76_C3"));
shadow.test.browser.ui.$row_hover = (shadow.css.sel("shadow_test_browser_ui__L90_C3"));
shadow.test.browser.ui.fragment_l95_c3 = shadow.arborist.fragments.make_fragment_code((function (frag81423,env81424,vals81425,element_fn81426){
var el0_button = element_fn81426(new cljs.core.Keyword(null,"button","button",1456579943));
(el0_button.textContent = "\u25B6");

shadow.arborist.fragments.set_attr(env81424,el0_button,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$run_btn);

shadow.arborist.fragments.set_attr(env81424,el0_button,new cljs.core.Keyword(null,"type","type",1174270348),null,"button");

shadow.arborist.fragments.set_attr(env81424,el0_button,new cljs.core.Keyword(null,"title","title",636505583),null,(vals81425[0]));

shadow.arborist.fragments.set_attr(env81424,el0_button,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),null,(vals81425[0]));

shadow.arborist.fragments.frag_add_updating_event_listener(frag81423,el0_button,"click",1);

return [el0_button];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81430,env81431,exports81432,oldv81433,newv81434){
shadow.arborist.fragments.update_attr(env81431,exports81432,0,new cljs.core.Keyword(null,"title","title",636505583),(oldv81433[0]),(newv81434[0]));

shadow.arborist.fragments.update_attr(env81431,exports81432,0,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(oldv81433[0]),(newv81434[0]));

return undefined;
}),(function (env81436,exports81435,oldv81437,dom_remove81438){
if(dom_remove81438){
shadow.arborist.fragments.dom_remove((exports81435[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),95,new cljs.core.Keyword(null,"column","column",2078222095),3], null));

shadow.test.browser.ui.run_button = (function shadow$test$browser$ui$run_button(ev,label){
return shadow.arborist.fragments.fragment_init([label,ev],null,shadow.test.browser.ui.fragment_l95_c3);
});
shadow.test.browser.ui.$mark_expected = (shadow.css.sel("shadow_test_browser_ui__L99_C21"));
shadow.test.browser.ui.$mark_actual = (shadow.css.sel("shadow_test_browser_ui__L100_C19"));
shadow.test.browser.ui.fragment_l106_c7 = shadow.arborist.fragments.make_fragment_code((function (frag81444,env81445,vals81446,element_fn81447){
var el0_span = element_fn81447(new cljs.core.Keyword(null,"span","span",1394872991));
var d1 = shadow.arborist.fragments.managed_create(env81445,(vals81446[2]));
shadow.arborist.fragments.set_attr(env81445,el0_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,(vals81446[0]));

shadow.arborist.fragments.set_attr(env81445,el0_span,new cljs.core.Keyword(null,"data-mark","data-mark",-84264060),null,(vals81446[1]));

shadow.arborist.fragments.managed_append(el0_span,d1);

return [el0_span,d1];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81451,env81452,exports81453,oldv81454,newv81455){
shadow.arborist.fragments.update_attr(env81452,exports81453,0,new cljs.core.Keyword(null,"class","class",-2030961996),(oldv81454[0]),(newv81455[0]));

shadow.arborist.fragments.update_attr(env81452,exports81453,0,new cljs.core.Keyword(null,"data-mark","data-mark",-84264060),(oldv81454[1]),(newv81455[1]));

shadow.arborist.fragments.update_managed(this81451,env81452,exports81453,1,(oldv81454[2]),(newv81455[2]));

return undefined;
}),(function (env81457,exports81456,oldv81458,dom_remove81459){
if(dom_remove81459){
shadow.arborist.fragments.dom_remove((exports81456[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81456[1]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),106,new cljs.core.Keyword(null,"column","column",2078222095),7], null));

shadow.test.browser.ui.render_segment = (function shadow$test$browser$ui$render_segment(seg,idx){
if(typeof seg === 'string'){
return seg;
} else {
var vec__81439 = seg;
var kind = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81439,(0),null);
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81439,(1),null);
return shadow.arborist.fragments.fragment_init([((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"expected","expected",1583670997),null,new cljs.core.Keyword(null,"missing","missing",362507769),null], null), null),kind))?shadow.test.browser.ui.$mark_expected:shadow.test.browser.ui.$mark_actual),cljs.core.name(kind),text],null,shadow.test.browser.ui.fragment_l106_c7);
}
});
shadow.test.browser.ui.render_value = (function shadow$test$browser$ui$render_value(x){
return shadow.grove.simple_seq((function (){var _STAR_width_STAR__orig_val__81460 = shadow.test.diff._STAR_width_STAR_;
var _STAR_width_STAR__temp_val__81461 = (90);
(shadow.test.diff._STAR_width_STAR_ = _STAR_width_STAR__temp_val__81461);

try{return shadow.test.diff.layout.cljs$core$IFn$_invoke$arity$1(x);
}finally {(shadow.test.diff._STAR_width_STAR_ = _STAR_width_STAR__orig_val__81460);
}})(),shadow.test.browser.ui.render_segment);
});
shadow.test.browser.ui.$meta = (shadow.css.sel("shadow_test_browser_ui__L119_C3"));
shadow.test.browser.ui.$report = (shadow.css.sel("shadow_test_browser_ui__L122_C3"));
shadow.test.browser.ui.$report_error = (shadow.css.sel("shadow_test_browser_ui__L128_C3"));
shadow.test.browser.ui.$report_head = (shadow.css.sel("shadow_test_browser_ui__L132_C3"));
shadow.test.browser.ui.$badge = (shadow.css.sel("shadow_test_browser_ui__L135_C3"));
shadow.test.browser.ui.$badge_error = (shadow.css.sel("shadow_test_browser_ui__L138_C3"));
shadow.test.browser.ui.$contexts = (shadow.css.sel("shadow_test_browser_ui__L141_C3"));
shadow.test.browser.ui.$message = (shadow.css.sel("shadow_test_browser_ui__L144_C3"));
shadow.test.browser.ui.$sections = (shadow.css.sel("shadow_test_browser_ui__L147_C3"));
shadow.test.browser.ui.$section_label = (shadow.css.sel("shadow_test_browser_ui__L154_C3"));
shadow.test.browser.ui.$section_value = (shadow.css.sel("shadow_test_browser_ui__L159_C3"));
shadow.test.browser.ui.$details = (shadow.css.sel("shadow_test_browser_ui__L162_C3"));
shadow.test.browser.ui.fragment_l168_c3 = shadow.arborist.fragments.make_fragment_code((function (frag81475,env81476,vals81477,element_fn81478){
var el0_div = element_fn81478(new cljs.core.Keyword(null,"div","div",1057191632));
var d1 = shadow.arborist.fragments.managed_create(env81476,(vals81477[0]));
var el2_pre = element_fn81478(new cljs.core.Keyword(null,"pre","pre",2118456869));
var d3 = shadow.arborist.fragments.managed_create(env81476,(vals81477[1]));
shadow.arborist.fragments.set_attr(env81476,el0_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$section_label);

shadow.arborist.fragments.managed_append(el0_div,d1);

shadow.arborist.fragments.set_attr(env81476,el2_pre,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$section_value);

shadow.arborist.fragments.set_attr(env81476,el2_pre,new cljs.core.Keyword(null,"data-section","data-section",-274412765),null,(vals81477[0]));

shadow.arborist.fragments.managed_append(el2_pre,d3);

return [el0_div,d1,el2_pre,d3];
}),(function (exports81479,parent81480,anchor81481){
shadow.arborist.fragments.dom_insert_before(parent81480,(exports81479[0]),anchor81481);

shadow.arborist.fragments.dom_insert_before(parent81480,(exports81479[2]),anchor81481);

return undefined;
}),(function (this81482,env81483,exports81484,oldv81485,newv81486){
shadow.arborist.fragments.update_managed(this81482,env81483,exports81484,1,(oldv81485[0]),(newv81486[0]));

shadow.arborist.fragments.update_attr(env81483,exports81484,2,new cljs.core.Keyword(null,"data-section","data-section",-274412765),(oldv81485[0]),(newv81486[0]));

shadow.arborist.fragments.update_managed(this81482,env81483,exports81484,3,(oldv81485[1]),(newv81486[1]));

return undefined;
}),(function (env81488,exports81487,oldv81489,dom_remove81490){
if(dom_remove81490){
shadow.arborist.fragments.dom_remove((exports81487[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81487[1]),false);

if(dom_remove81490){
shadow.arborist.fragments.dom_remove((exports81487[2]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81487[3]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),168,new cljs.core.Keyword(null,"column","column",2078222095),3], null));

shadow.test.browser.ui.ui_section = (function shadow$test$browser$ui$ui_section(p__81470,idx){
var vec__81471 = p__81470;
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81471,(0),null);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81471,(1),null);
var kind = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81471,(2),null);
return shadow.arborist.fragments.fragment_init([cljs.core.name(label),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"text","text",-1790561697),kind))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)):shadow.test.browser.ui.render_value(x))],null,shadow.test.browser.ui.fragment_l168_c3);
});
shadow.test.browser.ui.fragment_l180_c5 = shadow.arborist.fragments.make_fragment_code((function (frag81499,env81500,vals81501,element_fn81502){
var el0_div = element_fn81502(new cljs.core.Keyword(null,"div","div",1057191632));
var el1_div = element_fn81502(new cljs.core.Keyword(null,"div","div",1057191632));
var el2_span = element_fn81502(new cljs.core.Keyword(null,"span","span",1394872991));
var d3 = shadow.arborist.fragments.managed_create(env81500,(vals81501[3]));
var d4 = shadow.arborist.fragments.managed_create(env81500,(vals81501[4]));
var d5 = shadow.arborist.fragments.managed_create(env81500,(vals81501[5]));
var d6 = shadow.arborist.fragments.managed_create(env81500,(vals81501[6]));
var el7_div = element_fn81502(new cljs.core.Keyword(null,"div","div",1057191632));
var d8 = shadow.arborist.fragments.managed_create(env81500,(vals81501[7]));
var d9 = shadow.arborist.fragments.managed_create(env81500,(vals81501[8]));
shadow.arborist.fragments.set_attr(env81500,el0_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,(vals81501[0]));

shadow.arborist.fragments.set_attr(env81500,el0_div,new cljs.core.Keyword(null,"data-report-type","data-report-type",1439054187),null,(vals81501[1]));

shadow.arborist.fragments.append_child(el0_div,el1_div);

shadow.arborist.fragments.set_attr(env81500,el1_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$report_head);

shadow.arborist.fragments.append_child(el1_div,el2_span);

shadow.arborist.fragments.set_attr(env81500,el2_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,(vals81501[2]));

shadow.arborist.fragments.managed_append(el2_span,d3);

shadow.arborist.fragments.managed_append(el1_div,d4);

shadow.arborist.fragments.managed_append(el1_div,d5);

shadow.arborist.fragments.managed_append(el0_div,d6);

shadow.arborist.fragments.append_child(el0_div,el7_div);

shadow.arborist.fragments.set_attr(env81500,el7_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$sections);

shadow.arborist.fragments.managed_append(el7_div,d8);

shadow.arborist.fragments.managed_append(el0_div,d9);

return [el0_div,el2_span,d3,d4,d5,d6,d8,d9];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81506,env81507,exports81508,oldv81509,newv81510){
shadow.arborist.fragments.update_attr(env81507,exports81508,0,new cljs.core.Keyword(null,"class","class",-2030961996),(oldv81509[0]),(newv81510[0]));

shadow.arborist.fragments.update_attr(env81507,exports81508,0,new cljs.core.Keyword(null,"data-report-type","data-report-type",1439054187),(oldv81509[1]),(newv81510[1]));

shadow.arborist.fragments.update_attr(env81507,exports81508,1,new cljs.core.Keyword(null,"class","class",-2030961996),(oldv81509[2]),(newv81510[2]));

shadow.arborist.fragments.update_managed(this81506,env81507,exports81508,2,(oldv81509[3]),(newv81510[3]));

shadow.arborist.fragments.update_managed(this81506,env81507,exports81508,3,(oldv81509[4]),(newv81510[4]));

shadow.arborist.fragments.update_managed(this81506,env81507,exports81508,4,(oldv81509[5]),(newv81510[5]));

shadow.arborist.fragments.update_managed(this81506,env81507,exports81508,5,(oldv81509[6]),(newv81510[6]));

shadow.arborist.fragments.update_managed(this81506,env81507,exports81508,6,(oldv81509[7]),(newv81510[7]));

shadow.arborist.fragments.update_managed(this81506,env81507,exports81508,7,(oldv81509[8]),(newv81510[8]));

return undefined;
}),(function (env81512,exports81511,oldv81513,dom_remove81514){
if(dom_remove81514){
shadow.arborist.fragments.dom_remove((exports81511[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81511[2]),false);

shadow.arborist.fragments.managed_remove((exports81511[3]),false);

shadow.arborist.fragments.managed_remove((exports81511[4]),false);

shadow.arborist.fragments.managed_remove((exports81511[5]),false);

shadow.arborist.fragments.managed_remove((exports81511[6]),false);

shadow.arborist.fragments.managed_remove((exports81511[7]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),180,new cljs.core.Keyword(null,"column","column",2078222095),5], null));

shadow.test.browser.ui.fragment_l184_c13 = shadow.arborist.fragments.make_fragment_code((function (frag81516,env81517,vals81518,element_fn81519){
var el0_span = element_fn81519(new cljs.core.Keyword(null,"span","span",1394872991));
var d1 = shadow.arborist.fragments.managed_create(env81517,(vals81518[0]));
shadow.arborist.fragments.set_attr(env81517,el0_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$contexts);

shadow.arborist.fragments.managed_append(el0_span,d1);

return [el0_span,d1];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81523,env81524,exports81525,oldv81526,newv81527){
shadow.arborist.fragments.update_managed(this81523,env81524,exports81525,1,(oldv81526[0]),(newv81527[0]));

return undefined;
}),(function (env81529,exports81528,oldv81530,dom_remove81531){
if(dom_remove81531){
shadow.arborist.fragments.dom_remove((exports81528[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81528[1]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),184,new cljs.core.Keyword(null,"column","column",2078222095),13], null));

shadow.test.browser.ui.fragment_l186_c13 = shadow.arborist.fragments.make_fragment_code((function (frag81543,env81544,vals81545,element_fn81546){
var el0_span = element_fn81546(new cljs.core.Keyword(null,"span","span",1394872991));
(el0_span.textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((vals81545[0]))));

shadow.arborist.fragments.set_attr(env81544,el0_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$meta);

return [el0_span];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81556,env81557,exports81558,oldv81559,newv81560){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((oldv81559[0]),(newv81560[0]))){
} else {
((exports81558[0]).textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((newv81560[0]))));
}

return undefined;
}),(function (env81574,exports81573,oldv81575,dom_remove81576){
if(dom_remove81576){
shadow.arborist.fragments.dom_remove((exports81573[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),186,new cljs.core.Keyword(null,"column","column",2078222095),13], null));

shadow.test.browser.ui.fragment_l188_c12 = shadow.arborist.fragments.make_fragment_code((function (frag81581,env81582,vals81583,element_fn81584){
var el0_div = element_fn81584(new cljs.core.Keyword(null,"div","div",1057191632));
(el0_div.textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((vals81583[0]))));

shadow.arborist.fragments.set_attr(env81582,el0_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$message);

return [el0_div];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81588,env81589,exports81590,oldv81591,newv81592){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((oldv81591[0]),(newv81592[0]))){
} else {
((exports81590[0]).textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((newv81592[0]))));
}

return undefined;
}),(function (env81594,exports81593,oldv81595,dom_remove81596){
if(dom_remove81596){
shadow.arborist.fragments.dom_remove((exports81593[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),188,new cljs.core.Keyword(null,"column","column",2078222095),12], null));

shadow.test.browser.ui.fragment_l192_c12 = shadow.arborist.fragments.make_fragment_code((function (frag81598,env81599,vals81600,element_fn81601){
var el0_details = element_fn81601(new cljs.core.Keyword(null,"details","details",1956795411));
var el1_summary = element_fn81601(new cljs.core.Keyword(null,"summary","summary",380847952));
var el3_pre = element_fn81601(new cljs.core.Keyword(null,"pre","pre",2118456869));
shadow.arborist.fragments.set_attr(env81599,el0_details,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$details);

shadow.arborist.fragments.append_child(el0_details,el1_summary);

(el1_summary.textContent = "Stack trace");

shadow.arborist.fragments.append_child(el0_details,el3_pre);

(el3_pre.textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((vals81600[0]))));

return [el0_details,el3_pre];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81605,env81606,exports81607,oldv81608,newv81609){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((oldv81608[0]),(newv81609[0]))){
} else {
((exports81607[1]).textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((newv81609[0]))));
}

return undefined;
}),(function (env81611,exports81610,oldv81612,dom_remove81613){
if(dom_remove81613){
shadow.arborist.fragments.dom_remove((exports81610[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),192,new cljs.core.Keyword(null,"column","column",2078222095),12], null));

shadow.test.browser.ui.ui_report = (function shadow$test$browser$ui$ui_report(p__81492,idx){
var map__81493 = p__81492;
var map__81493__$1 = cljs.core.__destructure_map(map__81493);
var report = map__81493__$1;
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81493__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81493__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var contexts = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81493__$1,new cljs.core.Keyword(null,"contexts","contexts",4351546));
var actual = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81493__$1,new cljs.core.Keyword(null,"actual","actual",107306363));
var file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81493__$1,new cljs.core.Keyword(null,"file","file",-1269645878));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81493__$1,new cljs.core.Keyword(null,"line","line",212345235));
var error_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"error","error",-978969032),type);
var stack = ((error_QMARK_)?(function (){var frames = shadow.test.runner.stack_frames(actual);
if(cljs.core.seq(frames)){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",frames);
} else {
return null;
}
})():null);
return shadow.arborist.fragments.fragment_init([new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [shadow.test.browser.ui.$report,((error_QMARK_)?shadow.test.browser.ui.$report_error:null)], null),cljs.core.name(type),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [shadow.test.browser.ui.$badge,((error_QMARK_)?shadow.test.browser.ui.$badge_error:null)], null),((error_QMARK_)?"ERROR":"FAIL"),((cljs.core.seq(contexts))?shadow.arborist.fragments.fragment_init([clojure.string.join.cljs$core$IFn$_invoke$arity$2(" \u203A ",contexts)],null,shadow.test.browser.ui.fragment_l184_c13):null),(cljs.core.truth_((function (){var and__5160__auto__ = line;
if(cljs.core.truth_(and__5160__auto__)){
return shadow.test.runner.source_file_QMARK_(file);
} else {
return and__5160__auto__;
}
})())?shadow.arborist.fragments.fragment_init([(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(file)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(line))],null,shadow.test.browser.ui.fragment_l186_c13):null),(cljs.core.truth_(message)?shadow.arborist.fragments.fragment_init([(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(message))],null,shadow.test.browser.ui.fragment_l188_c12):null),shadow.grove.simple_seq(shadow.test.runner.report_sections(report),shadow.test.browser.ui.ui_section),(cljs.core.truth_(stack)?shadow.arborist.fragments.fragment_init([stack],null,shadow.test.browser.ui.fragment_l192_c12):null)],null,shadow.test.browser.ui.fragment_l180_c5);
});
shadow.test.browser.ui.$test_row = (shadow.css.sel("shadow_test_browser_ui__L199_C3"));
shadow.test.browser.ui.$test_name = (shadow.css.sel("shadow_test_browser_ui__L205_C3"));
shadow.test.browser.ui.$spacer = (shadow.css.sel("shadow_test_browser_ui__L208_C3"));
shadow.test.browser.ui.$test_body = (shadow.css.sel("shadow_test_browser_ui__L211_C3"));
shadow.test.browser.ui.assertion_text = (function shadow$test$browser$ui$assertion_text(p__81614){
var map__81615 = p__81614;
var map__81615__$1 = cljs.core.__destructure_map(map__81615);
var pass = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81615__$1,new cljs.core.Keyword(null,"pass","pass",1574159993));
var fail = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81615__$1,new cljs.core.Keyword(null,"fail","fail",1706214930));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81615__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var n = ((pass + fail) + error);
if((n === (0))){
return "no assertions";
} else {
return shadow.test.browser.ui.plural(n,"assertion");
}
});
shadow.test.browser.ui.fragment_l228_c7 = shadow.arborist.fragments.make_fragment_code((function (frag81632,env81633,vals81634,element_fn81635){
var el0_li = element_fn81635(new cljs.core.Keyword(null,"li","li",723558921));
var el1_div = element_fn81635(new cljs.core.Keyword(null,"div","div",1057191632));
var el2_input = element_fn81635(new cljs.core.Keyword(null,"input","input",556931961));
var d3 = shadow.arborist.fragments.managed_create(env81633,(vals81634[5]));
var el4_span = element_fn81635(new cljs.core.Keyword(null,"span","span",1394872991));
var d6 = shadow.arborist.fragments.managed_create(env81633,(vals81634[7]));
var el7_span = element_fn81635(new cljs.core.Keyword(null,"span","span",1394872991));
var d8 = shadow.arborist.fragments.managed_create(env81633,(vals81634[8]));
var d9 = shadow.arborist.fragments.managed_create(env81633,(vals81634[9]));
var d10 = shadow.arborist.fragments.managed_create(env81633,(vals81634[10]));
shadow.arborist.fragments.set_attr(env81633,el0_li,new cljs.core.Keyword(null,"data-test-id","data-test-id",1650971236),null,(vals81634[0]));

shadow.arborist.fragments.set_attr(env81633,el0_li,new cljs.core.Keyword(null,"data-status","data-status",216057179),null,(vals81634[1]));

shadow.arborist.fragments.append_child(el0_li,el1_div);

shadow.arborist.fragments.set_attr(env81633,el1_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [shadow.test.browser.ui.$test_row,shadow.test.browser.ui.$row_hover], null));

shadow.arborist.fragments.append_child(el1_div,el2_input);

shadow.arborist.fragments.set_attr(env81633,el2_input,new cljs.core.Keyword(null,"type","type",1174270348),null,"checkbox");

shadow.arborist.fragments.set_attr(env81633,el2_input,new cljs.core.Keyword(null,"checked","checked",-50955819),null,(vals81634[2]));

shadow.arborist.fragments.set_attr(env81633,el2_input,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),null,(vals81634[3]));

shadow.arborist.fragments.frag_add_updating_event_listener(frag81632,el2_input,"change",4);

shadow.arborist.fragments.managed_append(el1_div,d3);

shadow.arborist.fragments.append_child(el1_div,el4_span);

(el4_span.textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((vals81634[6]))));

shadow.arborist.fragments.set_attr(env81633,el4_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$test_name);

shadow.arborist.fragments.set_attr(env81633,el4_span,new cljs.core.Keyword(null,"title","title",636505583),null,(vals81634[0]));

shadow.arborist.fragments.managed_append(el1_div,d6);

shadow.arborist.fragments.append_child(el1_div,el7_span);

shadow.arborist.fragments.set_attr(env81633,el7_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$spacer);

shadow.arborist.fragments.managed_append(el1_div,d8);

shadow.arborist.fragments.managed_append(el1_div,d9);

shadow.arborist.fragments.managed_append(el0_li,d10);

return [el0_li,el2_input,d3,el4_span,d6,d8,d9,d10];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81639,env81640,exports81641,oldv81642,newv81643){
shadow.arborist.fragments.update_attr(env81640,exports81641,0,new cljs.core.Keyword(null,"data-test-id","data-test-id",1650971236),(oldv81642[0]),(newv81643[0]));

shadow.arborist.fragments.update_attr(env81640,exports81641,0,new cljs.core.Keyword(null,"data-status","data-status",216057179),(oldv81642[1]),(newv81643[1]));

shadow.arborist.fragments.update_attr(env81640,exports81641,1,new cljs.core.Keyword(null,"checked","checked",-50955819),(oldv81642[2]),(newv81643[2]));

shadow.arborist.fragments.update_attr(env81640,exports81641,1,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(oldv81642[3]),(newv81643[3]));

shadow.arborist.fragments.update_managed(this81639,env81640,exports81641,2,(oldv81642[5]),(newv81643[5]));

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((oldv81642[6]),(newv81643[6]))){
} else {
((exports81641[3]).textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((newv81643[6]))));
}

shadow.arborist.fragments.update_attr(env81640,exports81641,3,new cljs.core.Keyword(null,"title","title",636505583),(oldv81642[0]),(newv81643[0]));

shadow.arborist.fragments.update_managed(this81639,env81640,exports81641,4,(oldv81642[7]),(newv81643[7]));

shadow.arborist.fragments.update_managed(this81639,env81640,exports81641,5,(oldv81642[8]),(newv81643[8]));

shadow.arborist.fragments.update_managed(this81639,env81640,exports81641,6,(oldv81642[9]),(newv81643[9]));

shadow.arborist.fragments.update_managed(this81639,env81640,exports81641,7,(oldv81642[10]),(newv81643[10]));

return undefined;
}),(function (env81645,exports81644,oldv81646,dom_remove81647){
if(dom_remove81647){
shadow.arborist.fragments.dom_remove((exports81644[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81644[2]),false);

shadow.arborist.fragments.managed_remove((exports81644[4]),false);

shadow.arborist.fragments.managed_remove((exports81644[5]),false);

shadow.arborist.fragments.managed_remove((exports81644[6]),false);

shadow.arborist.fragments.managed_remove((exports81644[7]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),228,new cljs.core.Keyword(null,"column","column",2078222095),7], null));

shadow.test.browser.ui.fragment_l237_c15 = shadow.arborist.fragments.make_fragment_code((function (frag81648,env81649,vals81650,element_fn81651){
var el0_span = element_fn81651(new cljs.core.Keyword(null,"span","span",1394872991));
(el0_span.textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((vals81650[0]))));

shadow.arborist.fragments.set_attr(env81649,el0_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$meta);

return [el0_span];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81655,env81656,exports81657,oldv81658,newv81659){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((oldv81658[0]),(newv81659[0]))){
} else {
((exports81657[0]).textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((newv81659[0]))));
}

return undefined;
}),(function (env81661,exports81660,oldv81662,dom_remove81663){
if(dom_remove81663){
shadow.arborist.fragments.dom_remove((exports81660[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),237,new cljs.core.Keyword(null,"column","column",2078222095),15], null));

shadow.test.browser.ui.fragment_l240_c15 = shadow.arborist.fragments.make_fragment_code((function (frag81664,env81665,vals81666,element_fn81667){
var el0_span = element_fn81667(new cljs.core.Keyword(null,"span","span",1394872991));
var d1 = shadow.arborist.fragments.managed_create(env81665,(vals81666[0]));
var el2_span = element_fn81667(new cljs.core.Keyword(null,"span","span",1394872991));
var d3 = shadow.arborist.fragments.managed_create(env81665,(vals81666[1]));
shadow.arborist.fragments.set_attr(env81665,el0_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$meta);

shadow.arborist.fragments.managed_append(el0_span,d1);

shadow.arborist.fragments.set_attr(env81665,el2_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$meta);

shadow.arborist.fragments.managed_append(el2_span,d3);

return [el0_span,d1,el2_span,d3];
}),(function (exports81668,parent81669,anchor81670){
shadow.arborist.fragments.dom_insert_before(parent81669,(exports81668[0]),anchor81670);

shadow.arborist.fragments.dom_insert_before(parent81669,(exports81668[2]),anchor81670);

return undefined;
}),(function (this81671,env81672,exports81673,oldv81674,newv81675){
shadow.arborist.fragments.update_managed(this81671,env81672,exports81673,1,(oldv81674[0]),(newv81675[0]));

shadow.arborist.fragments.update_managed(this81671,env81672,exports81673,3,(oldv81674[1]),(newv81675[1]));

return undefined;
}),(function (env81677,exports81676,oldv81678,dom_remove81679){
if(dom_remove81679){
shadow.arborist.fragments.dom_remove((exports81676[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81676[1]),false);

if(dom_remove81679){
shadow.arborist.fragments.dom_remove((exports81676[2]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81676[3]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),240,new cljs.core.Keyword(null,"column","column",2078222095),15], null));

shadow.test.browser.ui.fragment_l245_c14 = shadow.arborist.fragments.make_fragment_code((function (frag81680,env81681,vals81682,element_fn81683){
var el0_div = element_fn81683(new cljs.core.Keyword(null,"div","div",1057191632));
var d1 = shadow.arborist.fragments.managed_create(env81681,(vals81682[0]));
var d2 = shadow.arborist.fragments.managed_create(env81681,(vals81682[1]));
shadow.arborist.fragments.set_attr(env81681,el0_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$test_body);

shadow.arborist.fragments.managed_append(el0_div,d1);

shadow.arborist.fragments.managed_append(el0_div,d2);

return [el0_div,d1,d2];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81687,env81688,exports81689,oldv81690,newv81691){
shadow.arborist.fragments.update_managed(this81687,env81688,exports81689,1,(oldv81690[0]),(newv81691[0]));

shadow.arborist.fragments.update_managed(this81687,env81688,exports81689,2,(oldv81690[1]),(newv81691[1]));

return undefined;
}),(function (env81693,exports81692,oldv81694,dom_remove81695){
if(dom_remove81695){
shadow.arborist.fragments.dom_remove((exports81692[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81692[1]),false);

shadow.arborist.fragments.managed_remove((exports81692[2]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),245,new cljs.core.Keyword(null,"column","column",2078222095),14], null));

shadow.test.browser.ui.fragment_l248_c21 = shadow.arborist.fragments.make_fragment_code((function (frag81698,env81699,vals81700,element_fn81701){
var el0_details = element_fn81701(new cljs.core.Keyword(null,"details","details",1956795411));
var el1_summary = element_fn81701(new cljs.core.Keyword(null,"summary","summary",380847952));
var el3_pre = element_fn81701(new cljs.core.Keyword(null,"pre","pre",2118456869));
var d4 = shadow.arborist.fragments.managed_create(env81699,(vals81700[1]));
shadow.arborist.fragments.set_attr(env81699,el0_details,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$details);

shadow.arborist.fragments.set_attr(env81699,el0_details,new cljs.core.Keyword(null,"open","open",-1763596448),null,(vals81700[0]));

shadow.arborist.fragments.append_child(el0_details,el1_summary);

(el1_summary.textContent = "Output");

shadow.arborist.fragments.append_child(el0_details,el3_pre);

shadow.arborist.fragments.set_attr(env81699,el3_pre,new cljs.core.Keyword(null,"data-section","data-section",-274412765),null,"out");

shadow.arborist.fragments.managed_append(el3_pre,d4);

return [el0_details,d4];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81705,env81706,exports81707,oldv81708,newv81709){
shadow.arborist.fragments.update_attr(env81706,exports81707,0,new cljs.core.Keyword(null,"open","open",-1763596448),(oldv81708[0]),(newv81709[0]));

shadow.arborist.fragments.update_managed(this81705,env81706,exports81707,1,(oldv81708[1]),(newv81709[1]));

return undefined;
}),(function (env81711,exports81710,oldv81712,dom_remove81713){
if(dom_remove81713){
shadow.arborist.fragments.dom_remove((exports81710[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81710[1]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),248,new cljs.core.Keyword(null,"column","column",2078222095),21], null));

shadow.test.browser.ui.ui_test = shadow.grove.components.make_component_config("shadow.test.browser.ui/ui-test",1,(function (id){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [id], null);
}),[shadow.grove.components.make_slot_config((0),(0),(function (comp81618){
var id = shadow.grove.components.get_arg(comp81618,0);
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tests","tests",-1041085625),id], null));
}),null,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"info",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),220], null)),shadow.grove.components.make_slot_config((0),(0),(function (comp81618){
var id = shadow.grove.components.get_arg(comp81618,0);
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"results","results",-1134170113),id], null));
}),null,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"result",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),221], null)),shadow.grove.components.make_slot_config((0),(0),(function (comp81618){
var id = shadow.grove.components.get_arg(comp81618,0);
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,(function (p1__81616_SHARP_){
return shadow.test.runner.status_of(p1__81616_SHARP_,id);
}));
}),null,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"status",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),222], null)),shadow.grove.components.make_slot_config((0),(0),(function (comp81618){
var id = shadow.grove.components.get_arg(comp81618,0);
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,(function (p1__81617_SHARP_){
return cljs.core.contains_QMARK_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(p1__81617_SHARP_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"excluded","excluded",-715952088)], null)),id);
}));
}),null,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"excluded?",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),223], null))],null,(15),cljs.core.PersistentArrayMap.EMPTY,(function (comp81618,old81619,new81620){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(old81619.cljs$core$IIndexed$_nth$arity$2(null,0),new81620.cljs$core$IIndexed$_nth$arity$2(null,0))){
shadow.grove.components.arg_triggers_render_BANG_(comp81618,0);

shadow.grove.components.arg_triggers_slots_BANG_(comp81618,0,(15));
} else {
}

return undefined;
}),(15),(function (comp81618){
var excluded_QMARK_ = shadow.grove.components.get_slot_value(comp81618,(3));
var status = shadow.grove.components.get_slot_value(comp81618,(2));
var result = shadow.grove.components.get_slot_value(comp81618,(1));
var id = shadow.grove.components.get_arg(comp81618,0);
var info = shadow.grove.components.get_slot_value(comp81618,(0));
var map__81625 = result;
var map__81625__$1 = cljs.core.__destructure_map(map__81625);
var reports = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81625__$1,new cljs.core.Keyword(null,"reports","reports",1629311767));
var out = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81625__$1,new cljs.core.Keyword(null,"out","out",-910545517));
var duration = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81625__$1,new cljs.core.Keyword(null,"duration","duration",1444101068));
var failed_QMARK_ = cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fail","fail",1706214930),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(result));
return shadow.arborist.fragments.fragment_init([(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)),cljs.core.name(status),cljs.core.not(excluded_QMARK_),(""+"Include "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"e","e",1381269198),new cljs.core.Keyword("shadow.test.browser.ui","toggle-test!","shadow.test.browser.ui/toggle-test!",638085310),new cljs.core.Keyword(null,"id","id",-1388402092),id], null),shadow.test.browser.ui.status_icon(status),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info))),(cljs.core.truth_((function (){var and__5160__auto__ = failed_QMARK_;
if(and__5160__auto__){
return new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(info);
} else {
return and__5160__auto__;
}
})())?shadow.arborist.fragments.fragment_init([(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(info))+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(info)))],null,shadow.test.browser.ui.fragment_l237_c15):null),((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"outdated","outdated",-33910140),null,new cljs.core.Keyword(null,"fail","fail",1706214930),null,new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"pass","pass",1574159993),null], null), null),status))?shadow.arborist.fragments.fragment_init([shadow.test.browser.ui.assertion_text(result),shadow.test.browser.ui.format_duration(duration)],null,shadow.test.browser.ui.fragment_l240_c15):null),shadow.test.browser.ui.run_button(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"e","e",1381269198),new cljs.core.Keyword("shadow.test.browser.ui","run!","shadow.test.browser.ui/run!",827320660),new cljs.core.Keyword(null,"ids","ids",-998535796),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [id], null)], null),(""+"Run "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id))),((((cljs.core.seq(reports)) || (cljs.core.seq(out))))?shadow.arborist.fragments.fragment_init([shadow.grove.simple_seq(reports,shadow.test.browser.ui.ui_report),((cljs.core.seq(out))?shadow.arborist.fragments.fragment_init([failed_QMARK_,out],null,shadow.test.browser.ui.fragment_l248_c21):null)],null,shadow.test.browser.ui.fragment_l245_c14):null)],null,shadow.test.browser.ui.fragment_l228_c7);
}),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["id"], null),new cljs.core.Keyword(null,"refs","refs",-1560051448),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),219,new cljs.core.Keyword(null,"column","column",2078222095),7], null));
shadow.test.browser.ui.ns_info = (function shadow$test$browser$ui$ns_info(state,ns,visible_ids){
var ids = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),ns,new cljs.core.Keyword(null,"tests","tests",-1041085625)], null));
var excluded = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"excluded","excluded",-715952088)], null));
var statuses = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__81714_SHARP_){
return shadow.test.runner.status_of(state,p1__81714_SHARP_);
}),ids);
var freqs = cljs.core.frequencies(statuses);
var n_excluded = cljs.core.count(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__81715_SHARP_){
return cljs.core.contains_QMARK_(excluded,p1__81715_SHARP_);
}),visible_ids));
var ns_reports = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ns-reports","ns-reports",1765631696),ns], null));
return new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"status","status",-1997798413),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ns,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"run","run",-1821166653),new cljs.core.Keyword(null,"current-ns","current-ns",1661653428)], null))))?new cljs.core.Keyword(null,"running","running",1554969103):(((((new cljs.core.Keyword(null,"running","running",1554969103).cljs$core$IFn$_invoke$arity$2(freqs,(0)) > (0))) || ((new cljs.core.Keyword(null,"queued","queued",1701634607).cljs$core$IFn$_invoke$arity$2(freqs,(0)) > (0)))))?new cljs.core.Keyword(null,"queued","queued",1701634607):(((((new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$2(freqs,(0)) > (0))) || (cljs.core.seq(ns_reports))))?new cljs.core.Keyword(null,"error","error",-978969032):(((new cljs.core.Keyword(null,"fail","fail",1706214930).cljs$core$IFn$_invoke$arity$2(freqs,(0)) > (0)))?new cljs.core.Keyword(null,"fail","fail",1706214930):(((new cljs.core.Keyword(null,"outdated","outdated",-33910140).cljs$core$IFn$_invoke$arity$2(freqs,(0)) > (0)))?new cljs.core.Keyword(null,"outdated","outdated",-33910140):((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(ids),new cljs.core.Keyword(null,"not-run","not-run",-848069371).cljs$core$IFn$_invoke$arity$2(freqs,(0))))?new cljs.core.Keyword(null,"not-run","not-run",-848069371):new cljs.core.Keyword(null,"pass","pass",1574159993)
)))))),new cljs.core.Keyword(null,"freqs","freqs",1215470702),freqs,new cljs.core.Keyword(null,"total","total",1916810418),cljs.core.count(ids),new cljs.core.Keyword(null,"duration","duration",1444101068),cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(0),cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (p1__81716_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"results","results",-1134170113),p1__81716_SHARP_,new cljs.core.Keyword(null,"duration","duration",1444101068)], null));
}),ids)),new cljs.core.Keyword(null,"checked","checked",-50955819),(((n_excluded === (0)))?new cljs.core.Keyword(null,"all","all",892129742):((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n_excluded,cljs.core.count(visible_ids)))?new cljs.core.Keyword(null,"none","none",1333468478):new cljs.core.Keyword(null,"some","some",-1951079573)
)),new cljs.core.Keyword(null,"expanded?","expanded?",2055832296),shadow.test.browser.ui.expanded_QMARK_(state,ns),new cljs.core.Keyword(null,"ns-reports","ns-reports",1765631696),ns_reports], null);
});
shadow.test.browser.ui.counts_text = (function shadow$test$browser$ui$counts_text(p__81717){
var map__81718 = p__81717;
var map__81718__$1 = cljs.core.__destructure_map(map__81718);
var freqs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81718__$1,new cljs.core.Keyword(null,"freqs","freqs",1215470702));
var total = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81718__$1,new cljs.core.Keyword(null,"total","total",1916810418));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(total,new cljs.core.Keyword(null,"pass","pass",1574159993).cljs$core$IFn$_invoke$arity$1(freqs))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(total)+" passed");
} else {
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (p__81719){
var vec__81720 = p__81719;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81720,(0),null);
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81720,(1),null);
var n = cljs.core.get.cljs$core$IFn$_invoke$arity$3(freqs,k,(0));
if((n > (0))){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"error","error",-978969032),k)){
return shadow.test.browser.ui.plural(n,label);
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(label));
}
} else {
return null;
}
}),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fail","fail",1706214930),"failed"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032),"error"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pass","pass",1574159993),"passed"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"outdated","outdated",-33910140),"outdated"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"queued","queued",1701634607),"queued"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"running","running",1554969103),"running"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"not-run","not-run",-848069371),"not run"], null)], null)));
}
});
shadow.test.browser.ui.$ns_item = (shadow.css.sel("shadow_test_browser_ui__L293_C3"));
shadow.test.browser.ui.$ns_row = (shadow.css.sel("shadow_test_browser_ui__L296_C3"));
shadow.test.browser.ui.$chevron = (shadow.css.sel("shadow_test_browser_ui__L299_C3"));
shadow.test.browser.ui.$ns_name = (shadow.css.sel("shadow_test_browser_ui__L309_C3"));
shadow.test.browser.ui.$ns_body = (shadow.css.sel("shadow_test_browser_ui__L316_C3"));
shadow.test.browser.ui.fragment_l323_c5 = shadow.arborist.fragments.make_fragment_code((function (frag81750,env81751,vals81752,element_fn81753){
var el0_li = element_fn81753(new cljs.core.Keyword(null,"li","li",723558921));
var el1_div = element_fn81753(new cljs.core.Keyword(null,"div","div",1057191632));
var el2_button = element_fn81753(new cljs.core.Keyword(null,"button","button",1456579943));
var d3 = shadow.arborist.fragments.managed_create(env81751,(vals81752[5]));
var el4_input = element_fn81753(new cljs.core.Keyword(null,"input","input",556931961));
var d5 = shadow.arborist.fragments.managed_create(env81751,(vals81752[10]));
var el6_button = element_fn81753(new cljs.core.Keyword(null,"button","button",1456579943));
var el8_span = element_fn81753(new cljs.core.Keyword(null,"span","span",1394872991));
var el9_span = element_fn81753(new cljs.core.Keyword(null,"span","span",1394872991));
var d10 = shadow.arborist.fragments.managed_create(env81751,(vals81752[11]));
var el11_span = element_fn81753(new cljs.core.Keyword(null,"span","span",1394872991));
var d12 = shadow.arborist.fragments.managed_create(env81751,(vals81752[12]));
var d13 = shadow.arborist.fragments.managed_create(env81751,(vals81752[13]));
var d14 = shadow.arborist.fragments.managed_create(env81751,(vals81752[14]));
var d15 = shadow.arborist.fragments.managed_create(env81751,(vals81752[15]));
shadow.arborist.fragments.set_attr(env81751,el0_li,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$ns_item);

shadow.arborist.fragments.set_attr(env81751,el0_li,new cljs.core.Keyword(null,"data-ns","data-ns",608547487),null,(vals81752[0]));

shadow.arborist.fragments.set_attr(env81751,el0_li,new cljs.core.Keyword(null,"data-status","data-status",216057179),null,(vals81752[1]));

shadow.arborist.fragments.append_child(el0_li,el1_div);

shadow.arborist.fragments.set_attr(env81751,el1_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [shadow.test.browser.ui.$ns_row,shadow.test.browser.ui.$row_hover], null));

shadow.arborist.fragments.append_child(el1_div,el2_button);

shadow.arborist.fragments.set_attr(env81751,el2_button,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$chevron);

shadow.arborist.fragments.set_attr(env81751,el2_button,new cljs.core.Keyword(null,"type","type",1174270348),null,"button");

shadow.arborist.fragments.set_attr(env81751,el2_button,new cljs.core.Keyword(null,"aria-expanded","aria-expanded",-1360942393),null,(vals81752[2]));

shadow.arborist.fragments.set_attr(env81751,el2_button,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),null,(vals81752[3]));

shadow.arborist.fragments.frag_add_updating_event_listener(frag81750,el2_button,"click",4);

shadow.arborist.fragments.managed_append(el2_button,d3);

shadow.arborist.fragments.append_child(el1_div,el4_input);

shadow.arborist.fragments.set_attr(env81751,el4_input,new cljs.core.Keyword(null,"type","type",1174270348),null,"checkbox");

shadow.arborist.fragments.set_attr(env81751,el4_input,new cljs.core.Keyword(null,"checked","checked",-50955819),null,(vals81752[6]));

shadow.arborist.fragments.set_attr(env81751,el4_input,new cljs.core.Keyword(null,"indeterminate","indeterminate",-513040976),null,(vals81752[7]));

shadow.arborist.fragments.set_attr(env81751,el4_input,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),null,(vals81752[8]));

shadow.arborist.fragments.frag_add_updating_event_listener(frag81750,el4_input,"change",9);

shadow.arborist.fragments.managed_append(el1_div,d5);

shadow.arborist.fragments.append_child(el1_div,el6_button);

(el6_button.textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((vals81752[0]))));

shadow.arborist.fragments.set_attr(env81751,el6_button,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$ns_name);

shadow.arborist.fragments.set_attr(env81751,el6_button,new cljs.core.Keyword(null,"type","type",1174270348),null,"button");

shadow.arborist.fragments.frag_add_updating_event_listener(frag81750,el6_button,"click",4);

shadow.arborist.fragments.append_child(el1_div,el8_span);

shadow.arborist.fragments.set_attr(env81751,el8_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$spacer);

shadow.arborist.fragments.append_child(el1_div,el9_span);

shadow.arborist.fragments.set_attr(env81751,el9_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$meta);

shadow.arborist.fragments.managed_append(el9_span,d10);

shadow.arborist.fragments.append_child(el1_div,el11_span);

shadow.arborist.fragments.set_attr(env81751,el11_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$meta);

shadow.arborist.fragments.managed_append(el11_span,d12);

shadow.arborist.fragments.managed_append(el1_div,d13);

shadow.arborist.fragments.managed_append(el0_li,d14);

shadow.arborist.fragments.managed_append(el0_li,d15);

return [el0_li,el2_button,d3,el4_input,d5,el6_button,d10,d12,d13,d14,d15];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81757,env81758,exports81759,oldv81760,newv81761){
shadow.arborist.fragments.update_attr(env81758,exports81759,0,new cljs.core.Keyword(null,"data-ns","data-ns",608547487),(oldv81760[0]),(newv81761[0]));

shadow.arborist.fragments.update_attr(env81758,exports81759,0,new cljs.core.Keyword(null,"data-status","data-status",216057179),(oldv81760[1]),(newv81761[1]));

shadow.arborist.fragments.update_attr(env81758,exports81759,1,new cljs.core.Keyword(null,"aria-expanded","aria-expanded",-1360942393),(oldv81760[2]),(newv81761[2]));

shadow.arborist.fragments.update_attr(env81758,exports81759,1,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(oldv81760[3]),(newv81761[3]));

shadow.arborist.fragments.update_managed(this81757,env81758,exports81759,2,(oldv81760[5]),(newv81761[5]));

shadow.arborist.fragments.update_attr(env81758,exports81759,3,new cljs.core.Keyword(null,"checked","checked",-50955819),(oldv81760[6]),(newv81761[6]));

shadow.arborist.fragments.update_attr(env81758,exports81759,3,new cljs.core.Keyword(null,"indeterminate","indeterminate",-513040976),(oldv81760[7]),(newv81761[7]));

shadow.arborist.fragments.update_attr(env81758,exports81759,3,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(oldv81760[8]),(newv81761[8]));

shadow.arborist.fragments.update_managed(this81757,env81758,exports81759,4,(oldv81760[10]),(newv81761[10]));

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((oldv81760[0]),(newv81761[0]))){
} else {
((exports81759[5]).textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((newv81761[0]))));
}

shadow.arborist.fragments.update_managed(this81757,env81758,exports81759,6,(oldv81760[11]),(newv81761[11]));

shadow.arborist.fragments.update_managed(this81757,env81758,exports81759,7,(oldv81760[12]),(newv81761[12]));

shadow.arborist.fragments.update_managed(this81757,env81758,exports81759,8,(oldv81760[13]),(newv81761[13]));

shadow.arborist.fragments.update_managed(this81757,env81758,exports81759,9,(oldv81760[14]),(newv81761[14]));

shadow.arborist.fragments.update_managed(this81757,env81758,exports81759,10,(oldv81760[15]),(newv81761[15]));

return undefined;
}),(function (env81763,exports81762,oldv81764,dom_remove81765){
if(dom_remove81765){
shadow.arborist.fragments.dom_remove((exports81762[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81762[2]),false);

shadow.arborist.fragments.managed_remove((exports81762[4]),false);

shadow.arborist.fragments.managed_remove((exports81762[6]),false);

shadow.arborist.fragments.managed_remove((exports81762[7]),false);

shadow.arborist.fragments.managed_remove((exports81762[8]),false);

shadow.arborist.fragments.managed_remove((exports81762[9]),false);

shadow.arborist.fragments.managed_remove((exports81762[10]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),323,new cljs.core.Keyword(null,"column","column",2078222095),5], null));

shadow.test.browser.ui.fragment_l344_c12 = shadow.arborist.fragments.make_fragment_code((function (frag81766,env81767,vals81768,element_fn81769){
var el0_div = element_fn81769(new cljs.core.Keyword(null,"div","div",1057191632));
var d1 = shadow.arborist.fragments.managed_create(env81767,(vals81768[0]));
shadow.arborist.fragments.set_attr(env81767,el0_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$ns_body);

shadow.arborist.fragments.managed_append(el0_div,d1);

return [el0_div,d1];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81773,env81774,exports81775,oldv81776,newv81777){
shadow.arborist.fragments.update_managed(this81773,env81774,exports81775,1,(oldv81776[0]),(newv81777[0]));

return undefined;
}),(function (env81779,exports81778,oldv81780,dom_remove81781){
if(dom_remove81781){
shadow.arborist.fragments.dom_remove((exports81778[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81778[1]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),344,new cljs.core.Keyword(null,"column","column",2078222095),12], null));

shadow.test.browser.ui.fragment_l348_c12 = shadow.arborist.fragments.make_fragment_code((function (frag81782,env81783,vals81784,element_fn81785){
var el0_ul = element_fn81785(new cljs.core.Keyword(null,"ul","ul",-1349521403));
var d1 = shadow.arborist.fragments.managed_create(env81783,(vals81784[0]));
shadow.arborist.fragments.set_attr(env81783,el0_ul,new cljs.core.Keyword(null,"class","class",-2030961996),null,(shadow.css.sel("shadow_test_browser_ui__L348_C29")));

shadow.arborist.fragments.managed_append(el0_ul,d1);

return [el0_ul,d1];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81789,env81790,exports81791,oldv81792,newv81793){
shadow.arborist.fragments.update_managed(this81789,env81790,exports81791,1,(oldv81792[0]),(newv81793[0]));

return undefined;
}),(function (env81795,exports81794,oldv81796,dom_remove81797){
if(dom_remove81797){
shadow.arborist.fragments.dom_remove((exports81794[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81794[1]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),348,new cljs.core.Keyword(null,"column","column",2078222095),12], null));

shadow.test.browser.ui.ui_ns = shadow.grove.components.make_component_config("shadow.test.browser.ui/ui-ns",2,(function (ns,visible_ids){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ns,visible_ids], null);
}),[shadow.grove.components.make_slot_config((0),(0),(function (comp81724){
var ns = shadow.grove.components.get_arg(comp81724,0);
var visible_ids = shadow.grove.components.get_arg(comp81724,1);
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,(function (p1__81723_SHARP_){
return shadow.test.browser.ui.ns_info(p1__81723_SHARP_,ns,visible_ids);
}));
}),(function (comp81724,val81733){
var map__81739 = val81733;
var map__81739__$1 = cljs.core.__destructure_map(map__81739);
var info = map__81739__$1;
var status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81739__$1,new cljs.core.Keyword(null,"status","status",-1997798413));
var checked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81739__$1,new cljs.core.Keyword(null,"checked","checked",-50955819));
var expanded_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81739__$1,new cljs.core.Keyword(null,"expanded?","expanded?",2055832296));
var duration = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81739__$1,new cljs.core.Keyword(null,"duration","duration",1444101068));
var ns_reports = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81739__$1,new cljs.core.Keyword(null,"ns-reports","ns-reports",1765631696));
var status_changed81734 = shadow.grove.components.slot_check_BANG_(comp81724,(1),status,(0),true);
var checked_changed81735 = shadow.grove.components.slot_check_BANG_(comp81724,(2),checked,(0),true);
var expanded_QMARK__changed81736 = shadow.grove.components.slot_check_BANG_(comp81724,(3),expanded_QMARK_,(0),true);
var duration_changed81737 = shadow.grove.components.slot_check_BANG_(comp81724,(4),duration,(0),true);
var ns_reports_changed81738 = shadow.grove.components.slot_check_BANG_(comp81724,(5),ns_reports,(0),true);
if(((status_changed81734) || (((checked_changed81735) || (((expanded_QMARK__changed81736) || (((duration_changed81737) || (ns_reports_changed81738))))))))){
shadow.grove.components.slot_force_BANG_(comp81724,(0),info,(0),true);
} else {
shadow.grove.components.slot_check_BANG_(comp81724,(0),info,(0),true);
}

return null;
}),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"info",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),319], null)),shadow.grove.components.make_slot_config((1),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"status",new cljs.core.Keyword(null,"from","from",1815293044),"info",new cljs.core.Keyword(null,"column","column",2078222095),17,new cljs.core.Keyword(null,"line","line",212345235),319], null)),shadow.grove.components.make_slot_config((1),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"checked",new cljs.core.Keyword(null,"from","from",1815293044),"info",new cljs.core.Keyword(null,"column","column",2078222095),24,new cljs.core.Keyword(null,"line","line",212345235),319], null)),shadow.grove.components.make_slot_config((1),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"expanded?",new cljs.core.Keyword(null,"from","from",1815293044),"info",new cljs.core.Keyword(null,"column","column",2078222095),32,new cljs.core.Keyword(null,"line","line",212345235),319], null)),shadow.grove.components.make_slot_config((1),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"duration",new cljs.core.Keyword(null,"from","from",1815293044),"info",new cljs.core.Keyword(null,"column","column",2078222095),42,new cljs.core.Keyword(null,"line","line",212345235),319], null)),shadow.grove.components.make_slot_config((1),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"ns-reports",new cljs.core.Keyword(null,"from","from",1815293044),"info",new cljs.core.Keyword(null,"column","column",2078222095),51,new cljs.core.Keyword(null,"line","line",212345235),319], null))],null,(1),cljs.core.PersistentArrayMap.EMPTY,(function (comp81724,old81725,new81726){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(old81725.cljs$core$IIndexed$_nth$arity$2(null,0),new81726.cljs$core$IIndexed$_nth$arity$2(null,0))){
shadow.grove.components.arg_triggers_render_BANG_(comp81724,0);

shadow.grove.components.arg_triggers_slots_BANG_(comp81724,0,(1));
} else {
}

if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(old81725.cljs$core$IIndexed$_nth$arity$2(null,1),new81726.cljs$core$IIndexed$_nth$arity$2(null,1))){
shadow.grove.components.arg_triggers_render_BANG_(comp81724,1);

shadow.grove.components.arg_triggers_slots_BANG_(comp81724,1,(1));
} else {
}

return undefined;
}),(63),(function (comp81724){
var expanded_QMARK_ = shadow.grove.components.get_slot_value(comp81724,(3));
var ns = shadow.grove.components.get_arg(comp81724,0);
var visible_ids = shadow.grove.components.get_arg(comp81724,1);
var duration = shadow.grove.components.get_slot_value(comp81724,(4));
var ns_reports = shadow.grove.components.get_slot_value(comp81724,(5));
var status = shadow.grove.components.get_slot_value(comp81724,(1));
var checked = shadow.grove.components.get_slot_value(comp81724,(2));
var info = shadow.grove.components.get_slot_value(comp81724,(0));
return shadow.arborist.fragments.fragment_init([(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),cljs.core.name(status),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(expanded_QMARK_)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(expanded_QMARK_)?"Collapse ":"Expand "))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"e","e",1381269198),new cljs.core.Keyword("shadow.test.browser.ui","toggle-expand!","shadow.test.browser.ui/toggle-expand!",217587651),new cljs.core.Keyword(null,"ns","ns",441598760),ns], null),(cljs.core.truth_(expanded_QMARK_)?"\u25BC":"\u25B6"),cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"none","none",1333468478),checked),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"some","some",-1951079573),checked),(""+"Include "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"e","e",1381269198),new cljs.core.Keyword("shadow.test.browser.ui","toggle-ns!","shadow.test.browser.ui/toggle-ns!",354660687),new cljs.core.Keyword(null,"ns","ns",441598760),ns,new cljs.core.Keyword(null,"ids","ids",-998535796),visible_ids], null),shadow.test.browser.ui.status_icon(status),shadow.test.browser.ui.counts_text(info),(((duration > (0)))?shadow.test.browser.ui.format_duration(duration):null),shadow.test.browser.ui.run_button(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"e","e",1381269198),new cljs.core.Keyword("shadow.test.browser.ui","run!","shadow.test.browser.ui/run!",827320660),new cljs.core.Keyword(null,"ids","ids",-998535796),visible_ids], null),(""+"Run "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns))),((cljs.core.seq(ns_reports))?shadow.arborist.fragments.fragment_init([shadow.grove.simple_seq(ns_reports,shadow.test.browser.ui.ui_report)],null,shadow.test.browser.ui.fragment_l344_c12):null),(cljs.core.truth_(expanded_QMARK_)?shadow.arborist.fragments.fragment_init([shadow.grove.keyed_seq(visible_ids,cljs.core.identity,shadow.test.browser.ui.ui_test)],null,shadow.test.browser.ui.fragment_l348_c12):null)],null,shadow.test.browser.ui.fragment_l323_c5);
}),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["ns","visible-ids"], null),new cljs.core.Keyword(null,"refs","refs",-1560051448),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),318,new cljs.core.Keyword(null,"column","column",2078222095),7], null));
shadow.test.browser.ui._QMARK_header = (function shadow$test$browser$ui$_QMARK_header(state){
var ids = shadow.test.runner.all_test_ids(state);
var scope = cljs.core.filterv(shadow.test.runner.scope_pred(state),ids);
return new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"status","status",-1997798413),shadow.test.runner.overall_status(state),new cljs.core.Keyword(null,"summary","summary",380847952),shadow.test.runner.summarize(state,ids),new cljs.core.Keyword(null,"scope","scope",-439358418),cljs.core.count(scope),new cljs.core.Keyword(null,"failed-in-scope","failed-in-scope",-219062679),cljs.core.count(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__81798_SHARP_){
return shadow.test.runner.failed_QMARK_(state,p1__81798_SHARP_);
}),scope)),new cljs.core.Keyword(null,"filtered?","filtered?",-1561427176),(((!(clojure.string.blank_QMARK_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"filter","filter",-948537934)], null)))))) || ((!((new cljs.core.Keyword(null,"only","only",1907811652).cljs$core$IFn$_invoke$arity$1(state) == null))))),new cljs.core.Keyword(null,"run","run",-1821166653),cljs.core.select_keys(new cljs.core.Keyword(null,"run","run",-1821166653).cljs$core$IFn$_invoke$arity$1(state),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"total","total",1916810418),new cljs.core.Keyword(null,"completed","completed",-486056503),new cljs.core.Keyword(null,"started","started",585705024),new cljs.core.Keyword(null,"finished","finished",-1018867731)], null)),new cljs.core.Keyword(null,"run-failures","run-failures",-1125589453),cljs.core.count(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__81799_SHARP_){
return shadow.test.runner.failed_QMARK_(state,p1__81799_SHARP_);
}),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"run","run",-1821166653),new cljs.core.Keyword(null,"test-ids","test-ids",-916074871)], null))))], null);
});
shadow.test.browser.ui.$header = (shadow.css.sel("shadow_test_browser_ui__L367_C3"));
shadow.test.browser.ui.$bar = (shadow.css.sel("shadow_test_browser_ui__L372_C3"));
shadow.test.browser.ui.$title = (shadow.css.sel("shadow_test_browser_ui__L375_C3"));
shadow.test.browser.ui.$pill = (shadow.css.sel("shadow_test_browser_ui__L378_C3"));
shadow.test.browser.ui.$stats = (shadow.css.sel("shadow_test_browser_ui__L389_C3"));
shadow.test.browser.ui.$toolbar = (shadow.css.sel("shadow_test_browser_ui__L392_C3"));
shadow.test.browser.ui.$search = (shadow.css.sel("shadow_test_browser_ui__L395_C3"));
shadow.test.browser.ui.$btn = (shadow.css.sel("shadow_test_browser_ui__L405_C3"));
shadow.test.browser.ui.$toggle = (shadow.css.sel("shadow_test_browser_ui__L416_C3"));
shadow.test.browser.ui.$only = (shadow.css.sel("shadow_test_browser_ui__L419_C3"));
shadow.test.browser.ui.$link_btn = (shadow.css.sel("shadow_test_browser_ui__L422_C3"));
shadow.test.browser.ui.$progress = (shadow.css.sel("shadow_test_browser_ui__L426_C3"));
shadow.test.browser.ui.$progress_bar = (shadow.css.sel("shadow_test_browser_ui__L429_C3"));
shadow.test.browser.ui.status_text = (function shadow$test$browser$ui$status_text(p__81800){
var map__81801 = p__81800;
var map__81801__$1 = cljs.core.__destructure_map(map__81801);
var status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81801__$1,new cljs.core.Keyword(null,"status","status",-1997798413));
var summary = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81801__$1,new cljs.core.Keyword(null,"summary","summary",380847952));
var run = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81801__$1,new cljs.core.Keyword(null,"run","run",-1821166653));
var map__81802 = summary;
var map__81802__$1 = cljs.core.__destructure_map(map__81802);
var fail = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81802__$1,new cljs.core.Keyword(null,"fail","fail",1706214930));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81802__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var pass = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81802__$1,new cljs.core.Keyword(null,"pass","pass",1574159993));
var not_run = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81802__$1,new cljs.core.Keyword(null,"not-run","not-run",-848069371));
var outdated = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81802__$1,new cljs.core.Keyword(null,"outdated","outdated",-33910140));
var G__81803 = status;
var G__81803__$1 = (((G__81803 instanceof cljs.core.Keyword))?G__81803.fqn:null);
switch (G__81803__$1) {
case "running":
return (""+"Running "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"completed","completed",-486056503).cljs$core$IFn$_invoke$arity$1(run))+"/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"total","total",1916810418).cljs$core$IFn$_invoke$arity$1(run)));

break;
case "failed":
return (""+"\u2715 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(((fail > (0)))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fail)+" failed"):null),(((error > (0)))?shadow.test.browser.ui.plural(error,"error"):null)], null)))));

break;
case "passed":
if(((not_run + outdated) > (0))){
return (""+"\u2713 "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(pass)+" passed");
} else {
return (""+"\u2713 All "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(pass)+" passed");
}

break;
default:
return "Not run yet";

}
});
shadow.test.browser.ui.stats_text = (function shadow$test$browser$ui$stats_text(p__81804){
var map__81805 = p__81804;
var map__81805__$1 = cljs.core.__destructure_map(map__81805);
var summary = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81805__$1,new cljs.core.Keyword(null,"summary","summary",380847952));
var run = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81805__$1,new cljs.core.Keyword(null,"run","run",-1821166653));
var map__81806 = summary;
var map__81806__$1 = cljs.core.__destructure_map(map__81806);
var tests = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81806__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var pass = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81806__$1,new cljs.core.Keyword(null,"pass","pass",1574159993));
var fail = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81806__$1,new cljs.core.Keyword(null,"fail","fail",1706214930));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81806__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var not_run = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81806__$1,new cljs.core.Keyword(null,"not-run","not-run",-848069371));
var outdated = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81806__$1,new cljs.core.Keyword(null,"outdated","outdated",-33910140));
var assertions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81806__$1,new cljs.core.Keyword(null,"assertions","assertions",-971608611));
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(" \u00B7 ",cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [shadow.test.browser.ui.plural(tests,"test"),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(pass)+" passed"),(((fail > (0)))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fail)+" failed"):null),(((error > (0)))?shadow.test.browser.ui.plural(error,"error"):null),(((outdated > (0)))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(outdated)+" outdated"):null),(((not_run > (0)))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(not_run)+" not run"):null),shadow.test.browser.ui.plural(assertions,"assertion"),(function (){var temp__5829__auto__ = new cljs.core.Keyword(null,"finished","finished",-1018867731).cljs$core$IFn$_invoke$arity$1(run);
if((temp__5829__auto__ == null)){
return null;
} else {
var finished = temp__5829__auto__;
return (""+"last run "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(shadow.test.browser.ui.format_duration((finished - new cljs.core.Keyword(null,"started","started",585705024).cljs$core$IFn$_invoke$arity$1(run)))));
}
})()], null)));
});
shadow.test.browser.ui.fragment_l468_c7 = shadow.arborist.fragments.make_fragment_code((function (frag81832,env81833,vals81834,element_fn81835){
var el0_header = element_fn81835(new cljs.core.Keyword(null,"header","header",119441134));
var el1_div = element_fn81835(new cljs.core.Keyword(null,"div","div",1057191632));
var el2_h1 = element_fn81835(new cljs.core.Keyword(null,"h1","h1",-1896887462));
var el4_output = element_fn81835(new cljs.core.Keyword(null,"output","output",-1105869043));
var d5 = shadow.arborist.fragments.managed_create(env81833,(vals81834[1]));
var el6_span = element_fn81835(new cljs.core.Keyword(null,"span","span",1394872991));
var d7 = shadow.arborist.fragments.managed_create(env81833,(vals81834[2]));
var el8_div = element_fn81835(new cljs.core.Keyword(null,"div","div",1057191632));
var el9_input = element_fn81835(new cljs.core.Keyword(null,"input","input",556931961));
var d10 = shadow.arborist.fragments.managed_create(env81833,(vals81834[4]));
var el11_button = element_fn81835(new cljs.core.Keyword(null,"button","button",1456579943));
var el13_label = element_fn81835(new cljs.core.Keyword(null,"label","label",1718410804));
var el14_input = element_fn81835(new cljs.core.Keyword(null,"input","input",556931961));
var text_81829 = shadow.arborist.fragments.create_text(env81833,"Auto-run on reload");
var el16_label = element_fn81835(new cljs.core.Keyword(null,"label","label",1718410804));
var el17_input = element_fn81835(new cljs.core.Keyword(null,"input","input",556931961));
var text_81831 = shadow.arborist.fragments.create_text(env81833,"Only failures");
var d19 = shadow.arborist.fragments.managed_create(env81833,(vals81834[9]));
var el20_div = element_fn81835(new cljs.core.Keyword(null,"div","div",1057191632));
var d21 = shadow.arborist.fragments.managed_create(env81833,(vals81834[10]));
shadow.arborist.fragments.set_attr(env81833,el0_header,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$header);

shadow.arborist.fragments.append_child(el0_header,el1_div);

shadow.arborist.fragments.set_attr(env81833,el1_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$bar);

shadow.arborist.fragments.append_child(el1_div,el2_h1);

(el2_h1.textContent = "Tests");

shadow.arborist.fragments.set_attr(env81833,el2_h1,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$title);

shadow.arborist.fragments.append_child(el1_div,el4_output);

shadow.arborist.fragments.set_attr(env81833,el4_output,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$pill);

shadow.arborist.fragments.set_attr(env81833,el4_output,new cljs.core.Keyword(null,"role","role",-736691072),null,"status");

shadow.arborist.fragments.set_attr(env81833,el4_output,new cljs.core.Keyword(null,"aria-live","aria-live",-467182502),null,"polite");

shadow.arborist.fragments.set_attr(env81833,el4_output,new cljs.core.Keyword(null,"data-status","data-status",216057179),null,(vals81834[0]));

shadow.arborist.fragments.managed_append(el4_output,d5);

shadow.arborist.fragments.append_child(el1_div,el6_span);

shadow.arborist.fragments.set_attr(env81833,el6_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$stats);

shadow.arborist.fragments.managed_append(el6_span,d7);

shadow.arborist.fragments.append_child(el0_header,el8_div);

shadow.arborist.fragments.set_attr(env81833,el8_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$toolbar);

shadow.arborist.fragments.append_child(el8_div,el9_input);

shadow.arborist.fragments.set_attr(env81833,el9_input,new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),null,"Filter tests, comma separated (press / to focus)");

shadow.arborist.fragments.frag_add_static_event_listener(frag81832,el9_input,"keydown",new cljs.core.Keyword("shadow.test.browser.ui","filter-key!","shadow.test.browser.ui/filter-key!",1212511433));

shadow.arborist.fragments.set_attr(env81833,el9_input,new cljs.core.Keyword(null,"value","value",305978217),null,(vals81834[3]));

shadow.arborist.fragments.set_attr(env81833,el9_input,new cljs.core.Keyword(null,"type","type",1174270348),null,"search");

shadow.arborist.fragments.set_attr(env81833,el9_input,new cljs.core.Keyword(null,"spellcheck","spellcheck",-508643726),null,"false");

shadow.arborist.fragments.set_attr(env81833,el9_input,new cljs.core.Keyword(null,"id","id",-1388402092),null,"st-search");

shadow.arborist.fragments.set_attr(env81833,el9_input,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$search);

shadow.arborist.fragments.set_attr(env81833,el9_input,new cljs.core.Keyword(null,"autocomplete","autocomplete",1041133913),null,"off");

shadow.arborist.fragments.set_attr(env81833,el9_input,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),null,"Filter tests");

shadow.arborist.fragments.frag_add_static_event_listener(frag81832,el9_input,"input",new cljs.core.Keyword("shadow.test.browser.ui","filter!","shadow.test.browser.ui/filter!",-227758281));

shadow.arborist.fragments.managed_append(el8_div,d10);

shadow.arborist.fragments.append_child(el8_div,el11_button);

(el11_button.textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((vals81834[6]))));

shadow.arborist.fragments.set_attr(env81833,el11_button,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$btn);

shadow.arborist.fragments.set_attr(env81833,el11_button,new cljs.core.Keyword(null,"type","type",1174270348),null,"button");

shadow.arborist.fragments.set_attr(env81833,el11_button,new cljs.core.Keyword(null,"disabled","disabled",-1529784218),null,(vals81834[5]));

shadow.arborist.fragments.frag_add_static_event_listener(frag81832,el11_button,"click",new cljs.core.Keyword("shadow.test.browser.ui","run-failed!","shadow.test.browser.ui/run-failed!",-1279471177));

shadow.arborist.fragments.append_child(el8_div,el13_label);

shadow.arborist.fragments.set_attr(env81833,el13_label,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$toggle);

shadow.arborist.fragments.set_attr(env81833,el13_label,new cljs.core.Keyword(null,"title","title",636505583),null,"Re-run tests affected by code changes after hot-reload");

shadow.arborist.fragments.append_child(el13_label,el14_input);

shadow.arborist.fragments.set_attr(env81833,el14_input,new cljs.core.Keyword(null,"type","type",1174270348),null,"checkbox");

shadow.arborist.fragments.set_attr(env81833,el14_input,new cljs.core.Keyword(null,"checked","checked",-50955819),null,(vals81834[7]));

shadow.arborist.fragments.frag_add_static_event_listener(frag81832,el14_input,"change",new cljs.core.Keyword("shadow.test.browser.ui","toggle-autorun!","shadow.test.browser.ui/toggle-autorun!",-404424175));

shadow.arborist.fragments.append_child(el13_label,text_81829);

shadow.arborist.fragments.append_child(el8_div,el16_label);

shadow.arborist.fragments.set_attr(env81833,el16_label,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$toggle);

shadow.arborist.fragments.append_child(el16_label,el17_input);

shadow.arborist.fragments.set_attr(env81833,el17_input,new cljs.core.Keyword(null,"type","type",1174270348),null,"checkbox");

shadow.arborist.fragments.set_attr(env81833,el17_input,new cljs.core.Keyword(null,"checked","checked",-50955819),null,(vals81834[8]));

shadow.arborist.fragments.frag_add_static_event_listener(frag81832,el17_input,"change",new cljs.core.Keyword("shadow.test.browser.ui","toggle-only-failures!","shadow.test.browser.ui/toggle-only-failures!",-1350827590));

shadow.arborist.fragments.append_child(el16_label,text_81831);

shadow.arborist.fragments.managed_append(el0_header,d19);

shadow.arborist.fragments.append_child(el0_header,el20_div);

shadow.arborist.fragments.set_attr(env81833,el20_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$progress);

shadow.arborist.fragments.managed_append(el20_div,d21);

return [el0_header,el4_output,d5,d7,el9_input,d10,el11_button,el14_input,el17_input,d19,d21];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81839,env81840,exports81841,oldv81842,newv81843){
shadow.arborist.fragments.update_attr(env81840,exports81841,1,new cljs.core.Keyword(null,"data-status","data-status",216057179),(oldv81842[0]),(newv81843[0]));

shadow.arborist.fragments.update_managed(this81839,env81840,exports81841,2,(oldv81842[1]),(newv81843[1]));

shadow.arborist.fragments.update_managed(this81839,env81840,exports81841,3,(oldv81842[2]),(newv81843[2]));

shadow.arborist.fragments.update_attr(env81840,exports81841,4,new cljs.core.Keyword(null,"value","value",305978217),(oldv81842[3]),(newv81843[3]));

shadow.arborist.fragments.update_managed(this81839,env81840,exports81841,5,(oldv81842[4]),(newv81843[4]));

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((oldv81842[6]),(newv81843[6]))){
} else {
((exports81841[6]).textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((newv81843[6]))));
}

shadow.arborist.fragments.update_attr(env81840,exports81841,6,new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(oldv81842[5]),(newv81843[5]));

shadow.arborist.fragments.update_attr(env81840,exports81841,7,new cljs.core.Keyword(null,"checked","checked",-50955819),(oldv81842[7]),(newv81843[7]));

shadow.arborist.fragments.update_attr(env81840,exports81841,8,new cljs.core.Keyword(null,"checked","checked",-50955819),(oldv81842[8]),(newv81843[8]));

shadow.arborist.fragments.update_managed(this81839,env81840,exports81841,9,(oldv81842[9]),(newv81843[9]));

shadow.arborist.fragments.update_managed(this81839,env81840,exports81841,10,(oldv81842[10]),(newv81843[10]));

return undefined;
}),(function (env81845,exports81844,oldv81846,dom_remove81847){
if(dom_remove81847){
shadow.arborist.fragments.dom_remove((exports81844[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81844[2]),false);

shadow.arborist.fragments.managed_remove((exports81844[3]),false);

shadow.arborist.fragments.managed_remove((exports81844[5]),false);

shadow.arborist.fragments.managed_remove((exports81844[9]),false);

shadow.arborist.fragments.managed_remove((exports81844[10]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),468,new cljs.core.Keyword(null,"column","column",2078222095),7], null));

shadow.test.browser.ui.fragment_l487_c15 = shadow.arborist.fragments.make_fragment_code((function (frag81849,env81850,vals81851,element_fn81852){
var el0_button = element_fn81852(new cljs.core.Keyword(null,"button","button",1456579943));
(el0_button.textContent = "Cancel");

shadow.arborist.fragments.set_attr(env81850,el0_button,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$btn);

shadow.arborist.fragments.set_attr(env81850,el0_button,new cljs.core.Keyword(null,"type","type",1174270348),null,"button");

shadow.arborist.fragments.frag_add_static_event_listener(frag81849,el0_button,"click",new cljs.core.Keyword("shadow.test.browser.ui","cancel!","shadow.test.browser.ui/cancel!",-1316063663));

return [el0_button];
}),shadow.arborist.fragments.frag_single_dom_mount,shadow.arborist.fragments.noop,(function (env81862,exports81861,oldv81863,dom_remove81864){
if(dom_remove81864){
shadow.arborist.fragments.dom_remove((exports81861[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),487,new cljs.core.Keyword(null,"column","column",2078222095),15], null));

shadow.test.browser.ui.fragment_l488_c15 = shadow.arborist.fragments.make_fragment_code((function (frag81866,env81867,vals81868,element_fn81869){
var el0_button = element_fn81869(new cljs.core.Keyword(null,"button","button",1456579943));
var d1 = shadow.arborist.fragments.managed_create(env81867,(vals81868[1]));
shadow.arborist.fragments.set_attr(env81867,el0_button,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$btn);

shadow.arborist.fragments.set_attr(env81867,el0_button,new cljs.core.Keyword(null,"type","type",1174270348),null,"button");

shadow.arborist.fragments.set_attr(env81867,el0_button,new cljs.core.Keyword(null,"disabled","disabled",-1529784218),null,(vals81868[0]));

shadow.arborist.fragments.set_attr(env81867,el0_button,new cljs.core.Keyword(null,"title","title",636505583),null,"Run all checked tests matching the filter (Enter)");

shadow.arborist.fragments.frag_add_static_event_listener(frag81866,el0_button,"click",new cljs.core.Keyword("shadow.test.browser.ui","run-scope!","shadow.test.browser.ui/run-scope!",1260376173));

shadow.arborist.fragments.managed_append(el0_button,d1);

return [el0_button,d1];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81873,env81874,exports81875,oldv81876,newv81877){
shadow.arborist.fragments.update_attr(env81874,exports81875,0,new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(oldv81876[0]),(newv81877[0]));

shadow.arborist.fragments.update_managed(this81873,env81874,exports81875,1,(oldv81876[1]),(newv81877[1]));

return undefined;
}),(function (env81879,exports81878,oldv81880,dom_remove81881){
if(dom_remove81881){
shadow.arborist.fragments.dom_remove((exports81878[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81878[1]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),488,new cljs.core.Keyword(null,"column","column",2078222095),15], null));

shadow.test.browser.ui.fragment_l509_c14 = shadow.arborist.fragments.make_fragment_code((function (frag81883,env81884,vals81885,element_fn81886){
var el0_div = element_fn81886(new cljs.core.Keyword(null,"div","div",1057191632));
var d1 = shadow.arborist.fragments.managed_create(env81884,(vals81885[0]));
var el2_button = element_fn81886(new cljs.core.Keyword(null,"button","button",1456579943));
shadow.arborist.fragments.set_attr(env81884,el0_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$only);

shadow.arborist.fragments.managed_append(el0_div,d1);

shadow.arborist.fragments.append_child(el0_div,el2_button);

(el2_button.textContent = "show all");

shadow.arborist.fragments.set_attr(env81884,el2_button,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$link_btn);

shadow.arborist.fragments.set_attr(env81884,el2_button,new cljs.core.Keyword(null,"type","type",1174270348),null,"button");

shadow.arborist.fragments.frag_add_static_event_listener(frag81883,el2_button,"click",new cljs.core.Keyword("shadow.test.browser.ui","clear-only!","shadow.test.browser.ui/clear-only!",1609428033));

return [el0_div,d1];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81890,env81891,exports81892,oldv81893,newv81894){
shadow.arborist.fragments.update_managed(this81890,env81891,exports81892,1,(oldv81893[0]),(newv81894[0]));

return undefined;
}),(function (env81896,exports81895,oldv81897,dom_remove81898){
if(dom_remove81898){
shadow.arborist.fragments.dom_remove((exports81895[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81895[1]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),509,new cljs.core.Keyword(null,"column","column",2078222095),14], null));

shadow.test.browser.ui.fragment_l515_c15 = shadow.arborist.fragments.make_fragment_code((function (frag81900,env81901,vals81902,element_fn81903){
var el0_div = element_fn81903(new cljs.core.Keyword(null,"div","div",1057191632));
shadow.arborist.fragments.set_attr(env81901,el0_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$progress_bar);

shadow.arborist.fragments.set_attr(env81901,el0_div,new cljs.core.Keyword(null,"style","style",-496642736),null,(vals81902[0]));

return [el0_div];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81907,env81908,exports81909,oldv81910,newv81911){
shadow.arborist.fragments.update_attr(env81908,exports81909,0,new cljs.core.Keyword(null,"style","style",-496642736),(oldv81910[0]),(newv81911[0]));

return undefined;
}),(function (env81913,exports81912,oldv81914,dom_remove81915){
if(dom_remove81915){
shadow.arborist.fragments.dom_remove((exports81912[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),515,new cljs.core.Keyword(null,"column","column",2078222095),15], null));

shadow.test.browser.ui.ui_header = shadow.grove.components.make_component_config("shadow.test.browser.ui/ui-header",0,(function (){
return cljs.core.PersistentVector.EMPTY;
}),[shadow.grove.components.make_slot_config((0),(0),(function (comp81807){
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470)], null));
}),null,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"prefs",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),460], null)),shadow.grove.components.make_slot_config((0),(0),(function (comp81807){
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"only","only",1907811652)], null));
}),null,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"only",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),461], null)),shadow.grove.components.make_slot_config((0),(0),(function (comp81807){
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,shadow.test.browser.ui._QMARK_header);
}),(function (comp81807,val81816){
var map__81823 = val81816;
var map__81823__$1 = cljs.core.__destructure_map(map__81823);
var header = map__81823__$1;
var status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81823__$1,new cljs.core.Keyword(null,"status","status",-1997798413));
var scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81823__$1,new cljs.core.Keyword(null,"scope","scope",-439358418));
var failed_in_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81823__$1,new cljs.core.Keyword(null,"failed-in-scope","failed-in-scope",-219062679));
var filtered_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81823__$1,new cljs.core.Keyword(null,"filtered?","filtered?",-1561427176));
var run = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81823__$1,new cljs.core.Keyword(null,"run","run",-1821166653));
var run_failures = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81823__$1,new cljs.core.Keyword(null,"run-failures","run-failures",-1125589453));
var status_changed81817 = shadow.grove.components.slot_check_BANG_(comp81807,(3),status,(0),true);
var scope_changed81818 = shadow.grove.components.slot_check_BANG_(comp81807,(4),scope,(0),true);
var failed_in_scope_changed81819 = shadow.grove.components.slot_check_BANG_(comp81807,(5),failed_in_scope,(0),true);
var filtered_QMARK__changed81820 = shadow.grove.components.slot_check_BANG_(comp81807,(6),filtered_QMARK_,(0),true);
var run_changed81821 = shadow.grove.components.slot_check_BANG_(comp81807,(7),run,(0),true);
var run_failures_changed81822 = shadow.grove.components.slot_check_BANG_(comp81807,(8),run_failures,(0),true);
if(((status_changed81817) || (((scope_changed81818) || (((failed_in_scope_changed81819) || (((filtered_QMARK__changed81820) || (((run_changed81821) || (run_failures_changed81822))))))))))){
shadow.grove.components.slot_force_BANG_(comp81807,(2),header,(0),true);
} else {
shadow.grove.components.slot_check_BANG_(comp81807,(2),header,(0),true);
}

return null;
}),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"header",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),462], null)),shadow.grove.components.make_slot_config((4),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"status",new cljs.core.Keyword(null,"from","from",1815293044),"header",new cljs.core.Keyword(null,"column","column",2078222095),17,new cljs.core.Keyword(null,"line","line",212345235),462], null)),shadow.grove.components.make_slot_config((4),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"scope",new cljs.core.Keyword(null,"from","from",1815293044),"header",new cljs.core.Keyword(null,"column","column",2078222095),24,new cljs.core.Keyword(null,"line","line",212345235),462], null)),shadow.grove.components.make_slot_config((4),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"failed-in-scope",new cljs.core.Keyword(null,"from","from",1815293044),"header",new cljs.core.Keyword(null,"column","column",2078222095),30,new cljs.core.Keyword(null,"line","line",212345235),462], null)),shadow.grove.components.make_slot_config((4),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"filtered?",new cljs.core.Keyword(null,"from","from",1815293044),"header",new cljs.core.Keyword(null,"column","column",2078222095),46,new cljs.core.Keyword(null,"line","line",212345235),462], null)),shadow.grove.components.make_slot_config((4),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"run",new cljs.core.Keyword(null,"from","from",1815293044),"header",new cljs.core.Keyword(null,"column","column",2078222095),56,new cljs.core.Keyword(null,"line","line",212345235),462], null)),shadow.grove.components.make_slot_config((4),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"run-failures",new cljs.core.Keyword(null,"from","from",1815293044),"header",new cljs.core.Keyword(null,"column","column",2078222095),60,new cljs.core.Keyword(null,"line","line",212345235),462], null))],null,(7),cljs.core.PersistentArrayMap.EMPTY,(function (comp81807,old81808,new81809){
return undefined;
}),(511),(function (comp81807){
var prefs = shadow.grove.components.get_slot_value(comp81807,(0));
var run = shadow.grove.components.get_slot_value(comp81807,(7));
var only = shadow.grove.components.get_slot_value(comp81807,(1));
var failed_in_scope = shadow.grove.components.get_slot_value(comp81807,(5));
var header = shadow.grove.components.get_slot_value(comp81807,(2));
var scope = shadow.grove.components.get_slot_value(comp81807,(4));
var run_failures = shadow.grove.components.get_slot_value(comp81807,(8));
var status = shadow.grove.components.get_slot_value(comp81807,(3));
var filtered_QMARK_ = shadow.grove.components.get_slot_value(comp81807,(6));
var running_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"running","running",1554969103),status);
var status_name = cljs.core.name(status);
return shadow.arborist.fragments.fragment_init([status_name,shadow.test.browser.ui.status_text(header),shadow.test.browser.ui.stats_text(header),new cljs.core.Keyword(null,"filter","filter",-948537934).cljs$core$IFn$_invoke$arity$1(prefs),((running_QMARK_)?shadow.arborist.fragments.fragment_init([],null,shadow.test.browser.ui.fragment_l487_c15):shadow.arborist.fragments.fragment_init([(scope === (0)),(cljs.core.truth_(filtered_QMARK_)?(""+"Run "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(shadow.test.browser.ui.plural(scope,"test"))):(""+"Run all ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(scope)+")"))],null,shadow.test.browser.ui.fragment_l488_c15)),((running_QMARK_) || ((failed_in_scope === (0)))),(""+"Run failed ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(failed_in_scope)+")"),new cljs.core.Keyword(null,"autorun","autorun",-1560736977).cljs$core$IFn$_invoke$arity$1(prefs),new cljs.core.Keyword(null,"only-failures","only-failures",149472163).cljs$core$IFn$_invoke$arity$1(prefs),((cljs.core.seq(only))?shadow.arborist.fragments.fragment_init([(""+"Limited to: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",cljs.core.sort.cljs$core$IFn$_invoke$arity$1(only))))],null,shadow.test.browser.ui.fragment_l509_c14):null),(cljs.core.truth_(new cljs.core.Keyword(null,"total","total",1916810418).cljs$core$IFn$_invoke$arity$1(run))?shadow.arborist.fragments.fragment_init([new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"width","width",-384071477),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((((new cljs.core.Keyword(null,"total","total",1916810418).cljs$core$IFn$_invoke$arity$1(run) > (0)))?((100) * (new cljs.core.Keyword(null,"completed","completed",-486056503).cljs$core$IFn$_invoke$arity$1(run) / new cljs.core.Keyword(null,"total","total",1916810418).cljs$core$IFn$_invoke$arity$1(run))):(100)))+"%"),new cljs.core.Keyword(null,"background","background",-863952629),(((run_failures > (0)))?"var(--st-fail)":((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"running","running",1554969103),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(run)))?"var(--st-running)":"var(--st-pass)"
))], null)],null,shadow.test.browser.ui.fragment_l515_c15):null)],null,shadow.test.browser.ui.fragment_l468_c7);
}),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"args","args",1315556576),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"refs","refs",-1560051448),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),459,new cljs.core.Keyword(null,"column","column",2078222095),7], null));
/**
 * [[ns [visible-test-id ...]] ...] for the namespaces the list should show
 */
shadow.test.browser.ui._QMARK_visible = (function shadow$test$browser$ui$_QMARK_visible(state){
var pred = shadow.test.runner.filter_pred(state);
var only_failures_QMARK_ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"only-failures","only-failures",149472163)], null));
return cljs.core.vec(cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (ns){
var ids = cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__81916_SHARP_){
return ((cljs.core.not(only_failures_QMARK_)) || (shadow.test.runner.failed_QMARK_(state,p1__81916_SHARP_)));
}),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(pred,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),ns,new cljs.core.Keyword(null,"tests","tests",-1041085625)], null)))));
if(cljs.core.truth_((function (){var or__5162__auto__ = cljs.core.seq(ids);
if(or__5162__auto__){
return or__5162__auto__;
} else {
var and__5160__auto__ = only_failures_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ns-reports","ns-reports",1765631696),ns], null)));
} else {
return and__5160__auto__;
}
}
})())){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ns,ids], null);
} else {
return null;
}
}),new cljs.core.Keyword(null,"ns-order","ns-order",-942841835).cljs$core$IFn$_invoke$arity$1(state)));
});
shadow.test.browser.ui.run_ids_BANG_ = (function shadow$test$browser$ui$run_ids_BANG_(ids){
if(cljs.core.seq(ids)){
return shadow.test.runner.run_tests_BANG_.cljs$core$IFn$_invoke$arity$2(ids,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"reason","reason",-2070751759),new cljs.core.Keyword(null,"manual","manual",-237370608)], null));
} else {
return null;
}
});
shadow.test.browser.ui.$empty = (shadow.css.sel("shadow_test_browser_ui__L548_C3"));
shadow.test.browser.ui.fragment_l610_c5 = shadow.arborist.fragments.make_fragment_code((function (frag82034,env82035,vals82036,element_fn82037){
var el0_div = element_fn82037(new cljs.core.Keyword(null,"div","div",1057191632));
var d1 = shadow.arborist.fragments.managed_create(env82035,(vals82036[0]));
var el2_main = element_fn82037(new cljs.core.Keyword(null,"main","main",-2117802661));
var d3 = shadow.arborist.fragments.managed_create(env82035,(vals82036[1]));
shadow.arborist.fragments.set_attr(env82035,el0_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,"st-root");

shadow.arborist.fragments.managed_append(el0_div,d1);

shadow.arborist.fragments.append_child(el0_div,el2_main);

shadow.arborist.fragments.managed_append(el2_main,d3);

return [el0_div,d1,d3];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this82041,env82042,exports82043,oldv82044,newv82045){
shadow.arborist.fragments.update_managed(this82041,env82042,exports82043,1,(oldv82044[0]),(newv82045[0]));

shadow.arborist.fragments.update_managed(this82041,env82042,exports82043,2,(oldv82044[1]),(newv82045[1]));

return undefined;
}),(function (env82047,exports82046,oldv82048,dom_remove82049){
if(dom_remove82049){
shadow.arborist.fragments.dom_remove((exports82046[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports82046[1]),false);

shadow.arborist.fragments.managed_remove((exports82046[2]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),610,new cljs.core.Keyword(null,"column","column",2078222095),5], null));

shadow.test.browser.ui.fragment_l615_c13 = shadow.arborist.fragments.make_fragment_code((function (frag82051,env82052,vals82053,element_fn82054){
var el0_p = element_fn82054(new cljs.core.Keyword(null,"p","p",151049309));
(el0_p.textContent = "No tests found. Tests are namespaces matching :ns-regexp (default \"-test$\") containing deftest.");

shadow.arborist.fragments.set_attr(env82052,el0_p,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$empty);

return [el0_p];
}),shadow.arborist.fragments.frag_single_dom_mount,shadow.arborist.fragments.noop,(function (env82064,exports82063,oldv82065,dom_remove82066){
if(dom_remove82066){
shadow.arborist.fragments.dom_remove((exports82063[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),615,new cljs.core.Keyword(null,"column","column",2078222095),13], null));

shadow.test.browser.ui.fragment_l618_c13 = shadow.arborist.fragments.make_fragment_code((function (frag82068,env82069,vals82070,element_fn82071){
var el0_p = element_fn82071(new cljs.core.Keyword(null,"p","p",151049309));
(el0_p.textContent = "No tests match the current filter.");

shadow.arborist.fragments.set_attr(env82069,el0_p,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$empty);

return [el0_p];
}),shadow.arborist.fragments.frag_single_dom_mount,shadow.arborist.fragments.noop,(function (env82081,exports82080,oldv82082,dom_remove82083){
if(dom_remove82083){
shadow.arborist.fragments.dom_remove((exports82080[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),618,new cljs.core.Keyword(null,"column","column",2078222095),13], null));

shadow.test.browser.ui.fragment_l621_c13 = shadow.arborist.fragments.make_fragment_code((function (frag82084,env82085,vals82086,element_fn82087){
var el0_ul = element_fn82087(new cljs.core.Keyword(null,"ul","ul",-1349521403));
var d1 = shadow.arborist.fragments.managed_create(env82085,(vals82086[0]));
shadow.arborist.fragments.set_attr(env82085,el0_ul,new cljs.core.Keyword(null,"class","class",-2030961996),null,(shadow.css.sel("shadow_test_browser_ui__L621_C30")));

shadow.arborist.fragments.managed_append(el0_ul,d1);

return [el0_ul,d1];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this82091,env82092,exports82093,oldv82094,newv82095){
shadow.arborist.fragments.update_managed(this82091,env82092,exports82093,1,(oldv82094[0]),(newv82095[0]));

return undefined;
}),(function (env82097,exports82096,oldv82098,dom_remove82099){
if(dom_remove82099){
shadow.arborist.fragments.dom_remove((exports82096[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports82096[1]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),621,new cljs.core.Keyword(null,"column","column",2078222095),13], null));

shadow.test.browser.ui.ui_root = shadow.grove.components.make_component_config("shadow.test.browser.ui/ui-root",0,(function (){
return cljs.core.PersistentVector.EMPTY;
}),[shadow.grove.components.make_slot_config((0),(0),(function (comp81920){
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,shadow.test.browser.ui._QMARK_visible);
}),null,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"visible",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),551], null)),shadow.grove.components.make_slot_config((0),(0),(function (comp81920){
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,(function (p1__81917_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"tests","tests",-1041085625).cljs$core$IFn$_invoke$arity$1(p1__81917_SHARP_));
}));
}),null,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"test-count",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),552], null))],null,(3),cljs.core.PersistentArrayMap.EMPTY,(function (comp81920,old81921,new81922){
return undefined;
}),(3),(function (comp81920){
var visible = shadow.grove.components.get_slot_value(comp81920,(0));
var test_count = shadow.grove.components.get_slot_value(comp81920,(1));
return shadow.arborist.fragments.fragment_init([shadow.test.browser.ui.ui_header.cljs$core$IFn$_invoke$arity$0(),(((test_count === (0)))?shadow.arborist.fragments.fragment_init([],null,shadow.test.browser.ui.fragment_l615_c13):((cljs.core.empty_QMARK_(visible))?shadow.arborist.fragments.fragment_init([],null,shadow.test.browser.ui.fragment_l618_c13):shadow.arborist.fragments.fragment_init([shadow.grove.keyed_seq(visible,cljs.core.first,(function (p__82100){
var vec__82101 = p__82100;
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__82101,(0),null);
var ids = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__82101,(1),null);
return shadow.test.browser.ui.ui_ns.cljs$core$IFn$_invoke$arity$2(ns,ids);
}))],null,shadow.test.browser.ui.fragment_l621_c13)
))],null,shadow.test.browser.ui.fragment_l610_c5);
}),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword("shadow.test.browser.ui","clear-only!","shadow.test.browser.ui/clear-only!",1609428033),new cljs.core.Keyword("shadow.test.browser.ui","toggle-expand!","shadow.test.browser.ui/toggle-expand!",217587651),new cljs.core.Keyword("shadow.test.browser.ui","filter-key!","shadow.test.browser.ui/filter-key!",1212511433),new cljs.core.Keyword("shadow.test.browser.ui","run-scope!","shadow.test.browser.ui/run-scope!",1260376173),new cljs.core.Keyword("shadow.test.browser.ui","toggle-ns!","shadow.test.browser.ui/toggle-ns!",354660687),new cljs.core.Keyword("shadow.test.browser.ui","toggle-autorun!","shadow.test.browser.ui/toggle-autorun!",-404424175),new cljs.core.Keyword("shadow.test.browser.ui","cancel!","shadow.test.browser.ui/cancel!",-1316063663),new cljs.core.Keyword("shadow.test.browser.ui","run!","shadow.test.browser.ui/run!",827320660),new cljs.core.Keyword("shadow.test.browser.ui","run-failed!","shadow.test.browser.ui/run-failed!",-1279471177),new cljs.core.Keyword("shadow.test.browser.ui","filter!","shadow.test.browser.ui/filter!",-227758281),new cljs.core.Keyword("shadow.test.browser.ui","toggle-only-failures!","shadow.test.browser.ui/toggle-only-failures!",-1350827590),new cljs.core.Keyword("shadow.test.browser.ui","toggle-test!","shadow.test.browser.ui/toggle-test!",638085310)],[(function (env,ev,e){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(shadow.test.runner.state_ref,cljs.core.assoc,new cljs.core.Keyword(null,"only","only",1907811652),null);

return null;
}),(function (env,p__82104,e){
var map__82105 = p__82104;
var map__82105__$1 = cljs.core.__destructure_map(map__82105);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__82105__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,(function (state){
return cljs.core.assoc_in(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),new cljs.core.Keyword(null,"expanded","expanded",-3020742),ns], null),cljs.core.not(shadow.test.browser.ui.expanded_QMARK_(state,ns)));
}));

return null;
}),(function (env,ev,e){
var G__82106_82136 = e.key;
switch (G__82106_82136) {
case "Enter":
if(shadow.test.runner.running_QMARK_()){
} else {
shadow.test.browser.ui.run_ids_BANG_(shadow.test.runner.tests_in_scope(cljs.core.deref(shadow.test.runner.state_ref)));
}

break;
case "Escape":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(shadow.test.runner.state_ref,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"filter","filter",-948537934)], null),"");

break;
default:

}

return null;
}),(function (env,ev,e){
shadow.test.browser.ui.run_ids_BANG_(shadow.test.runner.tests_in_scope(cljs.core.deref(shadow.test.runner.state_ref)));

return null;
}),(function (env,p__82107,e){
var map__82108 = p__82107;
var map__82108__$1 = cljs.core.__destructure_map(map__82108);
var ids = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__82108__$1,new cljs.core.Keyword(null,"ids","ids",-998535796));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(shadow.test.runner.state_ref,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"excluded","excluded",-715952088)], null),(function (excluded){
if(cljs.core.truth_(cljs.core.some((function (p1__81919_SHARP_){
return cljs.core.contains_QMARK_(excluded,p1__81919_SHARP_);
}),ids))){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core.disj,excluded,ids);
} else {
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(excluded,ids);
}
}));

return null;
}),(function (env,ev,e){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(shadow.test.runner.state_ref,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"autorun","autorun",-1560736977)], null),cljs.core.not);

return null;
}),(function (env,ev,e){
shadow.test.runner.cancel_BANG_();

return null;
}),(function (env,p__82109,e){
var map__82110 = p__82109;
var map__82110__$1 = cljs.core.__destructure_map(map__82110);
var ids = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__82110__$1,new cljs.core.Keyword(null,"ids","ids",-998535796));
shadow.test.browser.ui.run_ids_BANG_(ids);

return null;
}),(function (env,ev,e){
var state_82138 = cljs.core.deref(shadow.test.runner.state_ref);
shadow.test.browser.ui.run_ids_BANG_(cljs.core.filterv((function (p1__81918_SHARP_){
return shadow.test.runner.failed_QMARK_(state_82138,p1__81918_SHARP_);
}),shadow.test.runner.tests_in_scope(state_82138)));

return null;
}),(function (env,ev,e){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(shadow.test.runner.state_ref,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"filter","filter",-948537934)], null),e.target.value);

return null;
}),(function (env,ev,e){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(shadow.test.runner.state_ref,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"only-failures","only-failures",149472163)], null),cljs.core.not);

return null;
}),(function (env,p__82111,e){
var map__82112 = p__82111;
var map__82112__$1 = cljs.core.__destructure_map(map__82112);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__82112__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(shadow.test.runner.state_ref,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"excluded","excluded",-715952088)], null),(function (excluded){
if(cljs.core.contains_QMARK_(excluded,id)){
return cljs.core.disj.cljs$core$IFn$_invoke$arity$2(excluded,id);
} else {
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(excluded,id);
}
}));

return null;
})]),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"args","args",1315556576),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"refs","refs",-1560051448),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),550,new cljs.core.Keyword(null,"column","column",2078222095),7], null));

//# sourceMappingURL=shadow.test.browser.ui.js.map
