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
return cljs.core.some((function (p1__81222_SHARP_){
return shadow.test.runner.failed_QMARK_(state,p1__81222_SHARP_);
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
shadow.test.browser.ui.fragment_l72_c5 = shadow.arborist.fragments.make_fragment_code((function (frag81231,env81232,vals81233,element_fn81234){
var el0_span = element_fn81234(new cljs.core.Keyword(null,"span","span",1394872991));
var d1 = shadow.arborist.fragments.managed_create(env81232,(vals81233[2]));
var el2_span = element_fn81234(new cljs.core.Keyword(null,"span","span",1394872991));
var d3 = shadow.arborist.fragments.managed_create(env81232,(vals81233[1]));
shadow.arborist.fragments.set_attr(env81232,el0_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,(vals81233[0]));

shadow.arborist.fragments.set_attr(env81232,el0_span,new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),null,"true");

shadow.arborist.fragments.set_attr(env81232,el0_span,new cljs.core.Keyword(null,"title","title",636505583),null,(vals81233[1]));

shadow.arborist.fragments.managed_append(el0_span,d1);

shadow.arborist.fragments.set_attr(env81232,el2_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,"st-sr");

shadow.arborist.fragments.managed_append(el2_span,d3);

return [el0_span,d1,el2_span,d3];
}),(function (exports81235,parent81236,anchor81237){
shadow.arborist.fragments.dom_insert_before(parent81236,(exports81235[0]),anchor81237);

shadow.arborist.fragments.dom_insert_before(parent81236,(exports81235[2]),anchor81237);

return undefined;
}),(function (this81238,env81239,exports81240,oldv81241,newv81242){
shadow.arborist.fragments.update_attr(env81239,exports81240,0,new cljs.core.Keyword(null,"class","class",-2030961996),(oldv81241[0]),(newv81242[0]));

shadow.arborist.fragments.update_attr(env81239,exports81240,0,new cljs.core.Keyword(null,"title","title",636505583),(oldv81241[1]),(newv81242[1]));

shadow.arborist.fragments.update_managed(this81238,env81239,exports81240,1,(oldv81241[2]),(newv81242[2]));

shadow.arborist.fragments.update_managed(this81238,env81239,exports81240,3,(oldv81241[1]),(newv81242[1]));

return undefined;
}),(function (env81245,exports81244,oldv81246,dom_remove81247){
if(dom_remove81247){
shadow.arborist.fragments.dom_remove((exports81244[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81244[1]),false);

if(dom_remove81247){
shadow.arborist.fragments.dom_remove((exports81244[2]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81244[3]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),72,new cljs.core.Keyword(null,"column","column",2078222095),5], null));

shadow.test.browser.ui.status_icon = (function shadow$test$browser$ui$status_icon(status){
var vec__81225 = (function (){var G__81228 = status;
var G__81228__$1 = (((G__81228 instanceof cljs.core.Keyword))?G__81228.fqn:null);
switch (G__81228__$1) {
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
var glyph = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81225,(0),null);
var class$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81225,(1),null);
return shadow.arborist.fragments.fragment_init([new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [shadow.test.browser.ui.$icon,class$], null),cljs.core.get.cljs$core$IFn$_invoke$arity$2(shadow.test.browser.ui.status_labels,status),glyph],null,shadow.test.browser.ui.fragment_l72_c5);
});
shadow.test.browser.ui.$run_btn = (shadow.css.sel("shadow_test_browser_ui__L76_C3"));
shadow.test.browser.ui.$row_hover = (shadow.css.sel("shadow_test_browser_ui__L90_C3"));
shadow.test.browser.ui.fragment_l95_c3 = shadow.arborist.fragments.make_fragment_code((function (frag81266,env81267,vals81268,element_fn81269){
var el0_button = element_fn81269(new cljs.core.Keyword(null,"button","button",1456579943));
(el0_button.textContent = "\u25B6");

shadow.arborist.fragments.set_attr(env81267,el0_button,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$run_btn);

shadow.arborist.fragments.set_attr(env81267,el0_button,new cljs.core.Keyword(null,"type","type",1174270348),null,"button");

shadow.arborist.fragments.set_attr(env81267,el0_button,new cljs.core.Keyword(null,"title","title",636505583),null,(vals81268[0]));

shadow.arborist.fragments.set_attr(env81267,el0_button,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),null,(vals81268[0]));

shadow.arborist.fragments.frag_add_updating_event_listener(frag81266,el0_button,"click",1);

return [el0_button];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81273,env81274,exports81275,oldv81276,newv81277){
shadow.arborist.fragments.update_attr(env81274,exports81275,0,new cljs.core.Keyword(null,"title","title",636505583),(oldv81276[0]),(newv81277[0]));

shadow.arborist.fragments.update_attr(env81274,exports81275,0,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(oldv81276[0]),(newv81277[0]));

return undefined;
}),(function (env81279,exports81278,oldv81280,dom_remove81281){
if(dom_remove81281){
shadow.arborist.fragments.dom_remove((exports81278[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),95,new cljs.core.Keyword(null,"column","column",2078222095),3], null));

shadow.test.browser.ui.run_button = (function shadow$test$browser$ui$run_button(ev,label){
return shadow.arborist.fragments.fragment_init([label,ev],null,shadow.test.browser.ui.fragment_l95_c3);
});
shadow.test.browser.ui.$mark_expected = (shadow.css.sel("shadow_test_browser_ui__L99_C21"));
shadow.test.browser.ui.$mark_actual = (shadow.css.sel("shadow_test_browser_ui__L100_C19"));
shadow.test.browser.ui.fragment_l106_c7 = shadow.arborist.fragments.make_fragment_code((function (frag81288,env81289,vals81290,element_fn81291){
var el0_span = element_fn81291(new cljs.core.Keyword(null,"span","span",1394872991));
var d1 = shadow.arborist.fragments.managed_create(env81289,(vals81290[2]));
shadow.arborist.fragments.set_attr(env81289,el0_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,(vals81290[0]));

shadow.arborist.fragments.set_attr(env81289,el0_span,new cljs.core.Keyword(null,"data-mark","data-mark",-84264060),null,(vals81290[1]));

shadow.arborist.fragments.managed_append(el0_span,d1);

return [el0_span,d1];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81295,env81296,exports81297,oldv81298,newv81299){
shadow.arborist.fragments.update_attr(env81296,exports81297,0,new cljs.core.Keyword(null,"class","class",-2030961996),(oldv81298[0]),(newv81299[0]));

shadow.arborist.fragments.update_attr(env81296,exports81297,0,new cljs.core.Keyword(null,"data-mark","data-mark",-84264060),(oldv81298[1]),(newv81299[1]));

shadow.arborist.fragments.update_managed(this81295,env81296,exports81297,1,(oldv81298[2]),(newv81299[2]));

return undefined;
}),(function (env81301,exports81300,oldv81302,dom_remove81303){
if(dom_remove81303){
shadow.arborist.fragments.dom_remove((exports81300[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81300[1]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),106,new cljs.core.Keyword(null,"column","column",2078222095),7], null));

shadow.test.browser.ui.render_segment = (function shadow$test$browser$ui$render_segment(seg,idx){
if(typeof seg === 'string'){
return seg;
} else {
var vec__81283 = seg;
var kind = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81283,(0),null);
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81283,(1),null);
return shadow.arborist.fragments.fragment_init([((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"expected","expected",1583670997),null,new cljs.core.Keyword(null,"missing","missing",362507769),null], null), null),kind))?shadow.test.browser.ui.$mark_expected:shadow.test.browser.ui.$mark_actual),cljs.core.name(kind),text],null,shadow.test.browser.ui.fragment_l106_c7);
}
});
shadow.test.browser.ui.render_value = (function shadow$test$browser$ui$render_value(x){
return shadow.grove.simple_seq((function (){var _STAR_width_STAR__orig_val__81304 = shadow.test.diff._STAR_width_STAR_;
var _STAR_width_STAR__temp_val__81305 = (90);
(shadow.test.diff._STAR_width_STAR_ = _STAR_width_STAR__temp_val__81305);

try{return shadow.test.diff.layout.cljs$core$IFn$_invoke$arity$1(x);
}finally {(shadow.test.diff._STAR_width_STAR_ = _STAR_width_STAR__orig_val__81304);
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
shadow.test.browser.ui.fragment_l168_c3 = shadow.arborist.fragments.make_fragment_code((function (frag81311,env81312,vals81313,element_fn81314){
var el0_div = element_fn81314(new cljs.core.Keyword(null,"div","div",1057191632));
var d1 = shadow.arborist.fragments.managed_create(env81312,(vals81313[0]));
var el2_pre = element_fn81314(new cljs.core.Keyword(null,"pre","pre",2118456869));
var d3 = shadow.arborist.fragments.managed_create(env81312,(vals81313[1]));
shadow.arborist.fragments.set_attr(env81312,el0_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$section_label);

shadow.arborist.fragments.managed_append(el0_div,d1);

shadow.arborist.fragments.set_attr(env81312,el2_pre,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$section_value);

shadow.arborist.fragments.set_attr(env81312,el2_pre,new cljs.core.Keyword(null,"data-section","data-section",-274412765),null,(vals81313[0]));

shadow.arborist.fragments.managed_append(el2_pre,d3);

return [el0_div,d1,el2_pre,d3];
}),(function (exports81315,parent81316,anchor81317){
shadow.arborist.fragments.dom_insert_before(parent81316,(exports81315[0]),anchor81317);

shadow.arborist.fragments.dom_insert_before(parent81316,(exports81315[2]),anchor81317);

return undefined;
}),(function (this81318,env81319,exports81320,oldv81321,newv81322){
shadow.arborist.fragments.update_managed(this81318,env81319,exports81320,1,(oldv81321[0]),(newv81322[0]));

shadow.arborist.fragments.update_attr(env81319,exports81320,2,new cljs.core.Keyword(null,"data-section","data-section",-274412765),(oldv81321[0]),(newv81322[0]));

shadow.arborist.fragments.update_managed(this81318,env81319,exports81320,3,(oldv81321[1]),(newv81322[1]));

return undefined;
}),(function (env81324,exports81323,oldv81325,dom_remove81326){
if(dom_remove81326){
shadow.arborist.fragments.dom_remove((exports81323[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81323[1]),false);

if(dom_remove81326){
shadow.arborist.fragments.dom_remove((exports81323[2]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81323[3]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),168,new cljs.core.Keyword(null,"column","column",2078222095),3], null));

shadow.test.browser.ui.ui_section = (function shadow$test$browser$ui$ui_section(p__81306,idx){
var vec__81307 = p__81306;
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81307,(0),null);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81307,(1),null);
var kind = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81307,(2),null);
return shadow.arborist.fragments.fragment_init([cljs.core.name(label),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"text","text",-1790561697),kind))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)):shadow.test.browser.ui.render_value(x))],null,shadow.test.browser.ui.fragment_l168_c3);
});
shadow.test.browser.ui.fragment_l180_c5 = shadow.arborist.fragments.make_fragment_code((function (frag81337,env81338,vals81339,element_fn81340){
var el0_div = element_fn81340(new cljs.core.Keyword(null,"div","div",1057191632));
var el1_div = element_fn81340(new cljs.core.Keyword(null,"div","div",1057191632));
var el2_span = element_fn81340(new cljs.core.Keyword(null,"span","span",1394872991));
var d3 = shadow.arborist.fragments.managed_create(env81338,(vals81339[3]));
var d4 = shadow.arborist.fragments.managed_create(env81338,(vals81339[4]));
var d5 = shadow.arborist.fragments.managed_create(env81338,(vals81339[5]));
var d6 = shadow.arborist.fragments.managed_create(env81338,(vals81339[6]));
var el7_div = element_fn81340(new cljs.core.Keyword(null,"div","div",1057191632));
var d8 = shadow.arborist.fragments.managed_create(env81338,(vals81339[7]));
var d9 = shadow.arborist.fragments.managed_create(env81338,(vals81339[8]));
shadow.arborist.fragments.set_attr(env81338,el0_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,(vals81339[0]));

shadow.arborist.fragments.set_attr(env81338,el0_div,new cljs.core.Keyword(null,"data-report-type","data-report-type",1439054187),null,(vals81339[1]));

shadow.arborist.fragments.append_child(el0_div,el1_div);

shadow.arborist.fragments.set_attr(env81338,el1_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$report_head);

shadow.arborist.fragments.append_child(el1_div,el2_span);

shadow.arborist.fragments.set_attr(env81338,el2_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,(vals81339[2]));

shadow.arborist.fragments.managed_append(el2_span,d3);

shadow.arborist.fragments.managed_append(el1_div,d4);

shadow.arborist.fragments.managed_append(el1_div,d5);

shadow.arborist.fragments.managed_append(el0_div,d6);

shadow.arborist.fragments.append_child(el0_div,el7_div);

shadow.arborist.fragments.set_attr(env81338,el7_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$sections);

shadow.arborist.fragments.managed_append(el7_div,d8);

shadow.arborist.fragments.managed_append(el0_div,d9);

return [el0_div,el2_span,d3,d4,d5,d6,d8,d9];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81344,env81345,exports81346,oldv81347,newv81348){
shadow.arborist.fragments.update_attr(env81345,exports81346,0,new cljs.core.Keyword(null,"class","class",-2030961996),(oldv81347[0]),(newv81348[0]));

shadow.arborist.fragments.update_attr(env81345,exports81346,0,new cljs.core.Keyword(null,"data-report-type","data-report-type",1439054187),(oldv81347[1]),(newv81348[1]));

shadow.arborist.fragments.update_attr(env81345,exports81346,1,new cljs.core.Keyword(null,"class","class",-2030961996),(oldv81347[2]),(newv81348[2]));

shadow.arborist.fragments.update_managed(this81344,env81345,exports81346,2,(oldv81347[3]),(newv81348[3]));

shadow.arborist.fragments.update_managed(this81344,env81345,exports81346,3,(oldv81347[4]),(newv81348[4]));

shadow.arborist.fragments.update_managed(this81344,env81345,exports81346,4,(oldv81347[5]),(newv81348[5]));

shadow.arborist.fragments.update_managed(this81344,env81345,exports81346,5,(oldv81347[6]),(newv81348[6]));

shadow.arborist.fragments.update_managed(this81344,env81345,exports81346,6,(oldv81347[7]),(newv81348[7]));

shadow.arborist.fragments.update_managed(this81344,env81345,exports81346,7,(oldv81347[8]),(newv81348[8]));

return undefined;
}),(function (env81351,exports81350,oldv81352,dom_remove81353){
if(dom_remove81353){
shadow.arborist.fragments.dom_remove((exports81350[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81350[2]),false);

shadow.arborist.fragments.managed_remove((exports81350[3]),false);

shadow.arborist.fragments.managed_remove((exports81350[4]),false);

shadow.arborist.fragments.managed_remove((exports81350[5]),false);

shadow.arborist.fragments.managed_remove((exports81350[6]),false);

shadow.arborist.fragments.managed_remove((exports81350[7]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),180,new cljs.core.Keyword(null,"column","column",2078222095),5], null));

shadow.test.browser.ui.fragment_l184_c13 = shadow.arborist.fragments.make_fragment_code((function (frag81357,env81358,vals81359,element_fn81360){
var el0_span = element_fn81360(new cljs.core.Keyword(null,"span","span",1394872991));
var d1 = shadow.arborist.fragments.managed_create(env81358,(vals81359[0]));
shadow.arborist.fragments.set_attr(env81358,el0_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$contexts);

shadow.arborist.fragments.managed_append(el0_span,d1);

return [el0_span,d1];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81364,env81365,exports81366,oldv81367,newv81368){
shadow.arborist.fragments.update_managed(this81364,env81365,exports81366,1,(oldv81367[0]),(newv81368[0]));

return undefined;
}),(function (env81370,exports81369,oldv81371,dom_remove81372){
if(dom_remove81372){
shadow.arborist.fragments.dom_remove((exports81369[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81369[1]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),184,new cljs.core.Keyword(null,"column","column",2078222095),13], null));

shadow.test.browser.ui.fragment_l186_c13 = shadow.arborist.fragments.make_fragment_code((function (frag81373,env81374,vals81375,element_fn81376){
var el0_span = element_fn81376(new cljs.core.Keyword(null,"span","span",1394872991));
(el0_span.textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((vals81375[0]))));

shadow.arborist.fragments.set_attr(env81374,el0_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$meta);

return [el0_span];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81380,env81381,exports81382,oldv81383,newv81384){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((oldv81383[0]),(newv81384[0]))){
} else {
((exports81382[0]).textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((newv81384[0]))));
}

return undefined;
}),(function (env81387,exports81386,oldv81388,dom_remove81389){
if(dom_remove81389){
shadow.arborist.fragments.dom_remove((exports81386[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),186,new cljs.core.Keyword(null,"column","column",2078222095),13], null));

shadow.test.browser.ui.fragment_l188_c12 = shadow.arborist.fragments.make_fragment_code((function (frag81391,env81392,vals81393,element_fn81394){
var el0_div = element_fn81394(new cljs.core.Keyword(null,"div","div",1057191632));
(el0_div.textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((vals81393[0]))));

shadow.arborist.fragments.set_attr(env81392,el0_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$message);

return [el0_div];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81398,env81399,exports81400,oldv81401,newv81402){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((oldv81401[0]),(newv81402[0]))){
} else {
((exports81400[0]).textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((newv81402[0]))));
}

return undefined;
}),(function (env81404,exports81403,oldv81405,dom_remove81406){
if(dom_remove81406){
shadow.arborist.fragments.dom_remove((exports81403[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),188,new cljs.core.Keyword(null,"column","column",2078222095),12], null));

shadow.test.browser.ui.fragment_l192_c12 = shadow.arborist.fragments.make_fragment_code((function (frag81408,env81409,vals81410,element_fn81411){
var el0_details = element_fn81411(new cljs.core.Keyword(null,"details","details",1956795411));
var el1_summary = element_fn81411(new cljs.core.Keyword(null,"summary","summary",380847952));
var el3_pre = element_fn81411(new cljs.core.Keyword(null,"pre","pre",2118456869));
shadow.arborist.fragments.set_attr(env81409,el0_details,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$details);

shadow.arborist.fragments.append_child(el0_details,el1_summary);

(el1_summary.textContent = "Stack trace");

shadow.arborist.fragments.append_child(el0_details,el3_pre);

(el3_pre.textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((vals81410[0]))));

return [el0_details,el3_pre];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81415,env81416,exports81417,oldv81418,newv81419){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((oldv81418[0]),(newv81419[0]))){
} else {
((exports81417[1]).textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((newv81419[0]))));
}

return undefined;
}),(function (env81421,exports81420,oldv81422,dom_remove81423){
if(dom_remove81423){
shadow.arborist.fragments.dom_remove((exports81420[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),192,new cljs.core.Keyword(null,"column","column",2078222095),12], null));

shadow.test.browser.ui.ui_report = (function shadow$test$browser$ui$ui_report(p__81331,idx){
var map__81332 = p__81331;
var map__81332__$1 = cljs.core.__destructure_map(map__81332);
var report = map__81332__$1;
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81332__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81332__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var contexts = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81332__$1,new cljs.core.Keyword(null,"contexts","contexts",4351546));
var actual = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81332__$1,new cljs.core.Keyword(null,"actual","actual",107306363));
var file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81332__$1,new cljs.core.Keyword(null,"file","file",-1269645878));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81332__$1,new cljs.core.Keyword(null,"line","line",212345235));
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
shadow.test.browser.ui.assertion_text = (function shadow$test$browser$ui$assertion_text(p__81425){
var map__81426 = p__81425;
var map__81426__$1 = cljs.core.__destructure_map(map__81426);
var pass = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81426__$1,new cljs.core.Keyword(null,"pass","pass",1574159993));
var fail = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81426__$1,new cljs.core.Keyword(null,"fail","fail",1706214930));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81426__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var n = ((pass + fail) + error);
if((n === (0))){
return "no assertions";
} else {
return shadow.test.browser.ui.plural(n,"assertion");
}
});
shadow.test.browser.ui.fragment_l228_c7 = shadow.arborist.fragments.make_fragment_code((function (frag81476,env81477,vals81478,element_fn81479){
var el0_li = element_fn81479(new cljs.core.Keyword(null,"li","li",723558921));
var el1_div = element_fn81479(new cljs.core.Keyword(null,"div","div",1057191632));
var el2_input = element_fn81479(new cljs.core.Keyword(null,"input","input",556931961));
var d3 = shadow.arborist.fragments.managed_create(env81477,(vals81478[5]));
var el4_span = element_fn81479(new cljs.core.Keyword(null,"span","span",1394872991));
var d6 = shadow.arborist.fragments.managed_create(env81477,(vals81478[7]));
var el7_span = element_fn81479(new cljs.core.Keyword(null,"span","span",1394872991));
var d8 = shadow.arborist.fragments.managed_create(env81477,(vals81478[8]));
var d9 = shadow.arborist.fragments.managed_create(env81477,(vals81478[9]));
var d10 = shadow.arborist.fragments.managed_create(env81477,(vals81478[10]));
shadow.arborist.fragments.set_attr(env81477,el0_li,new cljs.core.Keyword(null,"data-test-id","data-test-id",1650971236),null,(vals81478[0]));

shadow.arborist.fragments.set_attr(env81477,el0_li,new cljs.core.Keyword(null,"data-status","data-status",216057179),null,(vals81478[1]));

shadow.arborist.fragments.append_child(el0_li,el1_div);

shadow.arborist.fragments.set_attr(env81477,el1_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [shadow.test.browser.ui.$test_row,shadow.test.browser.ui.$row_hover], null));

shadow.arborist.fragments.append_child(el1_div,el2_input);

shadow.arborist.fragments.set_attr(env81477,el2_input,new cljs.core.Keyword(null,"type","type",1174270348),null,"checkbox");

shadow.arborist.fragments.set_attr(env81477,el2_input,new cljs.core.Keyword(null,"checked","checked",-50955819),null,(vals81478[2]));

shadow.arborist.fragments.set_attr(env81477,el2_input,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),null,(vals81478[3]));

shadow.arborist.fragments.frag_add_updating_event_listener(frag81476,el2_input,"change",4);

shadow.arborist.fragments.managed_append(el1_div,d3);

shadow.arborist.fragments.append_child(el1_div,el4_span);

(el4_span.textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((vals81478[6]))));

shadow.arborist.fragments.set_attr(env81477,el4_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$test_name);

shadow.arborist.fragments.set_attr(env81477,el4_span,new cljs.core.Keyword(null,"title","title",636505583),null,(vals81478[0]));

shadow.arborist.fragments.managed_append(el1_div,d6);

shadow.arborist.fragments.append_child(el1_div,el7_span);

shadow.arborist.fragments.set_attr(env81477,el7_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$spacer);

shadow.arborist.fragments.managed_append(el1_div,d8);

shadow.arborist.fragments.managed_append(el1_div,d9);

shadow.arborist.fragments.managed_append(el0_li,d10);

return [el0_li,el2_input,d3,el4_span,d6,d8,d9,d10];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81483,env81484,exports81485,oldv81486,newv81487){
shadow.arborist.fragments.update_attr(env81484,exports81485,0,new cljs.core.Keyword(null,"data-test-id","data-test-id",1650971236),(oldv81486[0]),(newv81487[0]));

shadow.arborist.fragments.update_attr(env81484,exports81485,0,new cljs.core.Keyword(null,"data-status","data-status",216057179),(oldv81486[1]),(newv81487[1]));

shadow.arborist.fragments.update_attr(env81484,exports81485,1,new cljs.core.Keyword(null,"checked","checked",-50955819),(oldv81486[2]),(newv81487[2]));

shadow.arborist.fragments.update_attr(env81484,exports81485,1,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(oldv81486[3]),(newv81487[3]));

shadow.arborist.fragments.update_managed(this81483,env81484,exports81485,2,(oldv81486[5]),(newv81487[5]));

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((oldv81486[6]),(newv81487[6]))){
} else {
((exports81485[3]).textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((newv81487[6]))));
}

shadow.arborist.fragments.update_attr(env81484,exports81485,3,new cljs.core.Keyword(null,"title","title",636505583),(oldv81486[0]),(newv81487[0]));

shadow.arborist.fragments.update_managed(this81483,env81484,exports81485,4,(oldv81486[7]),(newv81487[7]));

shadow.arborist.fragments.update_managed(this81483,env81484,exports81485,5,(oldv81486[8]),(newv81487[8]));

shadow.arborist.fragments.update_managed(this81483,env81484,exports81485,6,(oldv81486[9]),(newv81487[9]));

shadow.arborist.fragments.update_managed(this81483,env81484,exports81485,7,(oldv81486[10]),(newv81487[10]));

return undefined;
}),(function (env81489,exports81488,oldv81490,dom_remove81491){
if(dom_remove81491){
shadow.arborist.fragments.dom_remove((exports81488[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81488[2]),false);

shadow.arborist.fragments.managed_remove((exports81488[4]),false);

shadow.arborist.fragments.managed_remove((exports81488[5]),false);

shadow.arborist.fragments.managed_remove((exports81488[6]),false);

shadow.arborist.fragments.managed_remove((exports81488[7]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),228,new cljs.core.Keyword(null,"column","column",2078222095),7], null));

shadow.test.browser.ui.fragment_l237_c15 = shadow.arborist.fragments.make_fragment_code((function (frag81492,env81493,vals81494,element_fn81495){
var el0_span = element_fn81495(new cljs.core.Keyword(null,"span","span",1394872991));
(el0_span.textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((vals81494[0]))));

shadow.arborist.fragments.set_attr(env81493,el0_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$meta);

return [el0_span];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81499,env81500,exports81501,oldv81502,newv81503){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((oldv81502[0]),(newv81503[0]))){
} else {
((exports81501[0]).textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((newv81503[0]))));
}

return undefined;
}),(function (env81505,exports81504,oldv81506,dom_remove81507){
if(dom_remove81507){
shadow.arborist.fragments.dom_remove((exports81504[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),237,new cljs.core.Keyword(null,"column","column",2078222095),15], null));

shadow.test.browser.ui.fragment_l240_c15 = shadow.arborist.fragments.make_fragment_code((function (frag81508,env81509,vals81510,element_fn81511){
var el0_span = element_fn81511(new cljs.core.Keyword(null,"span","span",1394872991));
var d1 = shadow.arborist.fragments.managed_create(env81509,(vals81510[0]));
var el2_span = element_fn81511(new cljs.core.Keyword(null,"span","span",1394872991));
var d3 = shadow.arborist.fragments.managed_create(env81509,(vals81510[1]));
shadow.arborist.fragments.set_attr(env81509,el0_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$meta);

shadow.arborist.fragments.managed_append(el0_span,d1);

shadow.arborist.fragments.set_attr(env81509,el2_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$meta);

shadow.arborist.fragments.managed_append(el2_span,d3);

return [el0_span,d1,el2_span,d3];
}),(function (exports81512,parent81513,anchor81514){
shadow.arborist.fragments.dom_insert_before(parent81513,(exports81512[0]),anchor81514);

shadow.arborist.fragments.dom_insert_before(parent81513,(exports81512[2]),anchor81514);

return undefined;
}),(function (this81515,env81516,exports81517,oldv81518,newv81519){
shadow.arborist.fragments.update_managed(this81515,env81516,exports81517,1,(oldv81518[0]),(newv81519[0]));

shadow.arborist.fragments.update_managed(this81515,env81516,exports81517,3,(oldv81518[1]),(newv81519[1]));

return undefined;
}),(function (env81521,exports81520,oldv81522,dom_remove81523){
if(dom_remove81523){
shadow.arborist.fragments.dom_remove((exports81520[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81520[1]),false);

if(dom_remove81523){
shadow.arborist.fragments.dom_remove((exports81520[2]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81520[3]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),240,new cljs.core.Keyword(null,"column","column",2078222095),15], null));

shadow.test.browser.ui.fragment_l245_c14 = shadow.arborist.fragments.make_fragment_code((function (frag81524,env81525,vals81526,element_fn81527){
var el0_div = element_fn81527(new cljs.core.Keyword(null,"div","div",1057191632));
var d1 = shadow.arborist.fragments.managed_create(env81525,(vals81526[0]));
var d2 = shadow.arborist.fragments.managed_create(env81525,(vals81526[1]));
shadow.arborist.fragments.set_attr(env81525,el0_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$test_body);

shadow.arborist.fragments.managed_append(el0_div,d1);

shadow.arborist.fragments.managed_append(el0_div,d2);

return [el0_div,d1,d2];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81531,env81532,exports81533,oldv81534,newv81535){
shadow.arborist.fragments.update_managed(this81531,env81532,exports81533,1,(oldv81534[0]),(newv81535[0]));

shadow.arborist.fragments.update_managed(this81531,env81532,exports81533,2,(oldv81534[1]),(newv81535[1]));

return undefined;
}),(function (env81537,exports81536,oldv81538,dom_remove81539){
if(dom_remove81539){
shadow.arborist.fragments.dom_remove((exports81536[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81536[1]),false);

shadow.arborist.fragments.managed_remove((exports81536[2]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),245,new cljs.core.Keyword(null,"column","column",2078222095),14], null));

shadow.test.browser.ui.fragment_l248_c21 = shadow.arborist.fragments.make_fragment_code((function (frag81542,env81543,vals81544,element_fn81545){
var el0_details = element_fn81545(new cljs.core.Keyword(null,"details","details",1956795411));
var el1_summary = element_fn81545(new cljs.core.Keyword(null,"summary","summary",380847952));
var el3_pre = element_fn81545(new cljs.core.Keyword(null,"pre","pre",2118456869));
var d4 = shadow.arborist.fragments.managed_create(env81543,(vals81544[1]));
shadow.arborist.fragments.set_attr(env81543,el0_details,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$details);

shadow.arborist.fragments.set_attr(env81543,el0_details,new cljs.core.Keyword(null,"open","open",-1763596448),null,(vals81544[0]));

shadow.arborist.fragments.append_child(el0_details,el1_summary);

(el1_summary.textContent = "Output");

shadow.arborist.fragments.append_child(el0_details,el3_pre);

shadow.arborist.fragments.set_attr(env81543,el3_pre,new cljs.core.Keyword(null,"data-section","data-section",-274412765),null,"out");

shadow.arborist.fragments.managed_append(el3_pre,d4);

return [el0_details,d4];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81549,env81550,exports81551,oldv81552,newv81553){
shadow.arborist.fragments.update_attr(env81550,exports81551,0,new cljs.core.Keyword(null,"open","open",-1763596448),(oldv81552[0]),(newv81553[0]));

shadow.arborist.fragments.update_managed(this81549,env81550,exports81551,1,(oldv81552[1]),(newv81553[1]));

return undefined;
}),(function (env81555,exports81554,oldv81556,dom_remove81557){
if(dom_remove81557){
shadow.arborist.fragments.dom_remove((exports81554[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81554[1]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),248,new cljs.core.Keyword(null,"column","column",2078222095),21], null));

shadow.test.browser.ui.ui_test = shadow.grove.components.make_component_config("shadow.test.browser.ui/ui-test",1,(function (id){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [id], null);
}),[shadow.grove.components.make_slot_config((0),(0),(function (comp81429){
var id = shadow.grove.components.get_arg(comp81429,0);
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tests","tests",-1041085625),id], null));
}),null,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"info",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),220], null)),shadow.grove.components.make_slot_config((0),(0),(function (comp81429){
var id = shadow.grove.components.get_arg(comp81429,0);
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"results","results",-1134170113),id], null));
}),null,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"result",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),221], null)),shadow.grove.components.make_slot_config((0),(0),(function (comp81429){
var id = shadow.grove.components.get_arg(comp81429,0);
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,(function (p1__81427_SHARP_){
return shadow.test.runner.status_of(p1__81427_SHARP_,id);
}));
}),null,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"status",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),222], null)),shadow.grove.components.make_slot_config((0),(0),(function (comp81429){
var id = shadow.grove.components.get_arg(comp81429,0);
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,(function (p1__81428_SHARP_){
return cljs.core.contains_QMARK_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(p1__81428_SHARP_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"excluded","excluded",-715952088)], null)),id);
}));
}),null,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"excluded?",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),223], null))],null,(15),cljs.core.PersistentArrayMap.EMPTY,(function (comp81429,old81430,new81431){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(old81430.cljs$core$IIndexed$_nth$arity$2(null,0),new81431.cljs$core$IIndexed$_nth$arity$2(null,0))){
shadow.grove.components.arg_triggers_render_BANG_(comp81429,0);

shadow.grove.components.arg_triggers_slots_BANG_(comp81429,0,(15));
} else {
}

return undefined;
}),(15),(function (comp81429){
var excluded_QMARK_ = shadow.grove.components.get_slot_value(comp81429,(3));
var status = shadow.grove.components.get_slot_value(comp81429,(2));
var result = shadow.grove.components.get_slot_value(comp81429,(1));
var id = shadow.grove.components.get_arg(comp81429,0);
var info = shadow.grove.components.get_slot_value(comp81429,(0));
var map__81469 = result;
var map__81469__$1 = cljs.core.__destructure_map(map__81469);
var reports = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81469__$1,new cljs.core.Keyword(null,"reports","reports",1629311767));
var out = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81469__$1,new cljs.core.Keyword(null,"out","out",-910545517));
var duration = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81469__$1,new cljs.core.Keyword(null,"duration","duration",1444101068));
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
var statuses = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__81558_SHARP_){
return shadow.test.runner.status_of(state,p1__81558_SHARP_);
}),ids);
var freqs = cljs.core.frequencies(statuses);
var n_excluded = cljs.core.count(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__81559_SHARP_){
return cljs.core.contains_QMARK_(excluded,p1__81559_SHARP_);
}),visible_ids));
var ns_reports = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ns-reports","ns-reports",1765631696),ns], null));
return new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"status","status",-1997798413),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ns,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"run","run",-1821166653),new cljs.core.Keyword(null,"current-ns","current-ns",1661653428)], null))))?new cljs.core.Keyword(null,"running","running",1554969103):(((((new cljs.core.Keyword(null,"running","running",1554969103).cljs$core$IFn$_invoke$arity$2(freqs,(0)) > (0))) || ((new cljs.core.Keyword(null,"queued","queued",1701634607).cljs$core$IFn$_invoke$arity$2(freqs,(0)) > (0)))))?new cljs.core.Keyword(null,"queued","queued",1701634607):(((((new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$2(freqs,(0)) > (0))) || (cljs.core.seq(ns_reports))))?new cljs.core.Keyword(null,"error","error",-978969032):(((new cljs.core.Keyword(null,"fail","fail",1706214930).cljs$core$IFn$_invoke$arity$2(freqs,(0)) > (0)))?new cljs.core.Keyword(null,"fail","fail",1706214930):(((new cljs.core.Keyword(null,"outdated","outdated",-33910140).cljs$core$IFn$_invoke$arity$2(freqs,(0)) > (0)))?new cljs.core.Keyword(null,"outdated","outdated",-33910140):((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(ids),new cljs.core.Keyword(null,"not-run","not-run",-848069371).cljs$core$IFn$_invoke$arity$2(freqs,(0))))?new cljs.core.Keyword(null,"not-run","not-run",-848069371):new cljs.core.Keyword(null,"pass","pass",1574159993)
)))))),new cljs.core.Keyword(null,"freqs","freqs",1215470702),freqs,new cljs.core.Keyword(null,"total","total",1916810418),cljs.core.count(ids),new cljs.core.Keyword(null,"duration","duration",1444101068),cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(0),cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (p1__81560_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"results","results",-1134170113),p1__81560_SHARP_,new cljs.core.Keyword(null,"duration","duration",1444101068)], null));
}),ids)),new cljs.core.Keyword(null,"checked","checked",-50955819),(((n_excluded === (0)))?new cljs.core.Keyword(null,"all","all",892129742):((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n_excluded,cljs.core.count(visible_ids)))?new cljs.core.Keyword(null,"none","none",1333468478):new cljs.core.Keyword(null,"some","some",-1951079573)
)),new cljs.core.Keyword(null,"expanded?","expanded?",2055832296),shadow.test.browser.ui.expanded_QMARK_(state,ns),new cljs.core.Keyword(null,"ns-reports","ns-reports",1765631696),ns_reports], null);
});
shadow.test.browser.ui.counts_text = (function shadow$test$browser$ui$counts_text(p__81561){
var map__81562 = p__81561;
var map__81562__$1 = cljs.core.__destructure_map(map__81562);
var freqs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81562__$1,new cljs.core.Keyword(null,"freqs","freqs",1215470702));
var total = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81562__$1,new cljs.core.Keyword(null,"total","total",1916810418));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(total,new cljs.core.Keyword(null,"pass","pass",1574159993).cljs$core$IFn$_invoke$arity$1(freqs))){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(total)+" passed");
} else {
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (p__81563){
var vec__81564 = p__81563;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81564,(0),null);
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81564,(1),null);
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
shadow.test.browser.ui.fragment_l323_c5 = shadow.arborist.fragments.make_fragment_code((function (frag81594,env81595,vals81596,element_fn81597){
var el0_li = element_fn81597(new cljs.core.Keyword(null,"li","li",723558921));
var el1_div = element_fn81597(new cljs.core.Keyword(null,"div","div",1057191632));
var el2_button = element_fn81597(new cljs.core.Keyword(null,"button","button",1456579943));
var d3 = shadow.arborist.fragments.managed_create(env81595,(vals81596[5]));
var el4_input = element_fn81597(new cljs.core.Keyword(null,"input","input",556931961));
var d5 = shadow.arborist.fragments.managed_create(env81595,(vals81596[10]));
var el6_button = element_fn81597(new cljs.core.Keyword(null,"button","button",1456579943));
var el8_span = element_fn81597(new cljs.core.Keyword(null,"span","span",1394872991));
var el9_span = element_fn81597(new cljs.core.Keyword(null,"span","span",1394872991));
var d10 = shadow.arborist.fragments.managed_create(env81595,(vals81596[11]));
var el11_span = element_fn81597(new cljs.core.Keyword(null,"span","span",1394872991));
var d12 = shadow.arborist.fragments.managed_create(env81595,(vals81596[12]));
var d13 = shadow.arborist.fragments.managed_create(env81595,(vals81596[13]));
var d14 = shadow.arborist.fragments.managed_create(env81595,(vals81596[14]));
var d15 = shadow.arborist.fragments.managed_create(env81595,(vals81596[15]));
shadow.arborist.fragments.set_attr(env81595,el0_li,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$ns_item);

shadow.arborist.fragments.set_attr(env81595,el0_li,new cljs.core.Keyword(null,"data-ns","data-ns",608547487),null,(vals81596[0]));

shadow.arborist.fragments.set_attr(env81595,el0_li,new cljs.core.Keyword(null,"data-status","data-status",216057179),null,(vals81596[1]));

shadow.arborist.fragments.append_child(el0_li,el1_div);

shadow.arborist.fragments.set_attr(env81595,el1_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [shadow.test.browser.ui.$ns_row,shadow.test.browser.ui.$row_hover], null));

shadow.arborist.fragments.append_child(el1_div,el2_button);

shadow.arborist.fragments.set_attr(env81595,el2_button,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$chevron);

shadow.arborist.fragments.set_attr(env81595,el2_button,new cljs.core.Keyword(null,"type","type",1174270348),null,"button");

shadow.arborist.fragments.set_attr(env81595,el2_button,new cljs.core.Keyword(null,"aria-expanded","aria-expanded",-1360942393),null,(vals81596[2]));

shadow.arborist.fragments.set_attr(env81595,el2_button,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),null,(vals81596[3]));

shadow.arborist.fragments.frag_add_updating_event_listener(frag81594,el2_button,"click",4);

shadow.arborist.fragments.managed_append(el2_button,d3);

shadow.arborist.fragments.append_child(el1_div,el4_input);

shadow.arborist.fragments.set_attr(env81595,el4_input,new cljs.core.Keyword(null,"type","type",1174270348),null,"checkbox");

shadow.arborist.fragments.set_attr(env81595,el4_input,new cljs.core.Keyword(null,"checked","checked",-50955819),null,(vals81596[6]));

shadow.arborist.fragments.set_attr(env81595,el4_input,new cljs.core.Keyword(null,"indeterminate","indeterminate",-513040976),null,(vals81596[7]));

shadow.arborist.fragments.set_attr(env81595,el4_input,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),null,(vals81596[8]));

shadow.arborist.fragments.frag_add_updating_event_listener(frag81594,el4_input,"change",9);

shadow.arborist.fragments.managed_append(el1_div,d5);

shadow.arborist.fragments.append_child(el1_div,el6_button);

(el6_button.textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((vals81596[0]))));

shadow.arborist.fragments.set_attr(env81595,el6_button,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$ns_name);

shadow.arborist.fragments.set_attr(env81595,el6_button,new cljs.core.Keyword(null,"type","type",1174270348),null,"button");

shadow.arborist.fragments.frag_add_updating_event_listener(frag81594,el6_button,"click",4);

shadow.arborist.fragments.append_child(el1_div,el8_span);

shadow.arborist.fragments.set_attr(env81595,el8_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$spacer);

shadow.arborist.fragments.append_child(el1_div,el9_span);

shadow.arborist.fragments.set_attr(env81595,el9_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$meta);

shadow.arborist.fragments.managed_append(el9_span,d10);

shadow.arborist.fragments.append_child(el1_div,el11_span);

shadow.arborist.fragments.set_attr(env81595,el11_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$meta);

shadow.arborist.fragments.managed_append(el11_span,d12);

shadow.arborist.fragments.managed_append(el1_div,d13);

shadow.arborist.fragments.managed_append(el0_li,d14);

shadow.arborist.fragments.managed_append(el0_li,d15);

return [el0_li,el2_button,d3,el4_input,d5,el6_button,d10,d12,d13,d14,d15];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81601,env81602,exports81603,oldv81604,newv81605){
shadow.arborist.fragments.update_attr(env81602,exports81603,0,new cljs.core.Keyword(null,"data-ns","data-ns",608547487),(oldv81604[0]),(newv81605[0]));

shadow.arborist.fragments.update_attr(env81602,exports81603,0,new cljs.core.Keyword(null,"data-status","data-status",216057179),(oldv81604[1]),(newv81605[1]));

shadow.arborist.fragments.update_attr(env81602,exports81603,1,new cljs.core.Keyword(null,"aria-expanded","aria-expanded",-1360942393),(oldv81604[2]),(newv81605[2]));

shadow.arborist.fragments.update_attr(env81602,exports81603,1,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(oldv81604[3]),(newv81605[3]));

shadow.arborist.fragments.update_managed(this81601,env81602,exports81603,2,(oldv81604[5]),(newv81605[5]));

shadow.arborist.fragments.update_attr(env81602,exports81603,3,new cljs.core.Keyword(null,"checked","checked",-50955819),(oldv81604[6]),(newv81605[6]));

shadow.arborist.fragments.update_attr(env81602,exports81603,3,new cljs.core.Keyword(null,"indeterminate","indeterminate",-513040976),(oldv81604[7]),(newv81605[7]));

shadow.arborist.fragments.update_attr(env81602,exports81603,3,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(oldv81604[8]),(newv81605[8]));

shadow.arborist.fragments.update_managed(this81601,env81602,exports81603,4,(oldv81604[10]),(newv81605[10]));

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((oldv81604[0]),(newv81605[0]))){
} else {
((exports81603[5]).textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((newv81605[0]))));
}

shadow.arborist.fragments.update_managed(this81601,env81602,exports81603,6,(oldv81604[11]),(newv81605[11]));

shadow.arborist.fragments.update_managed(this81601,env81602,exports81603,7,(oldv81604[12]),(newv81605[12]));

shadow.arborist.fragments.update_managed(this81601,env81602,exports81603,8,(oldv81604[13]),(newv81605[13]));

shadow.arborist.fragments.update_managed(this81601,env81602,exports81603,9,(oldv81604[14]),(newv81605[14]));

shadow.arborist.fragments.update_managed(this81601,env81602,exports81603,10,(oldv81604[15]),(newv81605[15]));

return undefined;
}),(function (env81607,exports81606,oldv81608,dom_remove81609){
if(dom_remove81609){
shadow.arborist.fragments.dom_remove((exports81606[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81606[2]),false);

shadow.arborist.fragments.managed_remove((exports81606[4]),false);

shadow.arborist.fragments.managed_remove((exports81606[6]),false);

shadow.arborist.fragments.managed_remove((exports81606[7]),false);

shadow.arborist.fragments.managed_remove((exports81606[8]),false);

shadow.arborist.fragments.managed_remove((exports81606[9]),false);

shadow.arborist.fragments.managed_remove((exports81606[10]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),323,new cljs.core.Keyword(null,"column","column",2078222095),5], null));

shadow.test.browser.ui.fragment_l344_c12 = shadow.arborist.fragments.make_fragment_code((function (frag81610,env81611,vals81612,element_fn81613){
var el0_div = element_fn81613(new cljs.core.Keyword(null,"div","div",1057191632));
var d1 = shadow.arborist.fragments.managed_create(env81611,(vals81612[0]));
shadow.arborist.fragments.set_attr(env81611,el0_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$ns_body);

shadow.arborist.fragments.managed_append(el0_div,d1);

return [el0_div,d1];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81617,env81618,exports81619,oldv81620,newv81621){
shadow.arborist.fragments.update_managed(this81617,env81618,exports81619,1,(oldv81620[0]),(newv81621[0]));

return undefined;
}),(function (env81623,exports81622,oldv81624,dom_remove81625){
if(dom_remove81625){
shadow.arborist.fragments.dom_remove((exports81622[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81622[1]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),344,new cljs.core.Keyword(null,"column","column",2078222095),12], null));

shadow.test.browser.ui.fragment_l348_c12 = shadow.arborist.fragments.make_fragment_code((function (frag81626,env81627,vals81628,element_fn81629){
var el0_ul = element_fn81629(new cljs.core.Keyword(null,"ul","ul",-1349521403));
var d1 = shadow.arborist.fragments.managed_create(env81627,(vals81628[0]));
shadow.arborist.fragments.set_attr(env81627,el0_ul,new cljs.core.Keyword(null,"class","class",-2030961996),null,(shadow.css.sel("shadow_test_browser_ui__L348_C29")));

shadow.arborist.fragments.managed_append(el0_ul,d1);

return [el0_ul,d1];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81633,env81634,exports81635,oldv81636,newv81637){
shadow.arborist.fragments.update_managed(this81633,env81634,exports81635,1,(oldv81636[0]),(newv81637[0]));

return undefined;
}),(function (env81639,exports81638,oldv81640,dom_remove81641){
if(dom_remove81641){
shadow.arborist.fragments.dom_remove((exports81638[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81638[1]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),348,new cljs.core.Keyword(null,"column","column",2078222095),12], null));

shadow.test.browser.ui.ui_ns = shadow.grove.components.make_component_config("shadow.test.browser.ui/ui-ns",2,(function (ns,visible_ids){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ns,visible_ids], null);
}),[shadow.grove.components.make_slot_config((0),(0),(function (comp81568){
var ns = shadow.grove.components.get_arg(comp81568,0);
var visible_ids = shadow.grove.components.get_arg(comp81568,1);
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,(function (p1__81567_SHARP_){
return shadow.test.browser.ui.ns_info(p1__81567_SHARP_,ns,visible_ids);
}));
}),(function (comp81568,val81577){
var map__81583 = val81577;
var map__81583__$1 = cljs.core.__destructure_map(map__81583);
var info = map__81583__$1;
var status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81583__$1,new cljs.core.Keyword(null,"status","status",-1997798413));
var checked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81583__$1,new cljs.core.Keyword(null,"checked","checked",-50955819));
var expanded_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81583__$1,new cljs.core.Keyword(null,"expanded?","expanded?",2055832296));
var duration = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81583__$1,new cljs.core.Keyword(null,"duration","duration",1444101068));
var ns_reports = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81583__$1,new cljs.core.Keyword(null,"ns-reports","ns-reports",1765631696));
var status_changed81578 = shadow.grove.components.slot_check_BANG_(comp81568,(1),status,(0),true);
var checked_changed81579 = shadow.grove.components.slot_check_BANG_(comp81568,(2),checked,(0),true);
var expanded_QMARK__changed81580 = shadow.grove.components.slot_check_BANG_(comp81568,(3),expanded_QMARK_,(0),true);
var duration_changed81581 = shadow.grove.components.slot_check_BANG_(comp81568,(4),duration,(0),true);
var ns_reports_changed81582 = shadow.grove.components.slot_check_BANG_(comp81568,(5),ns_reports,(0),true);
if(((status_changed81578) || (((checked_changed81579) || (((expanded_QMARK__changed81580) || (((duration_changed81581) || (ns_reports_changed81582))))))))){
shadow.grove.components.slot_force_BANG_(comp81568,(0),info,(0),true);
} else {
shadow.grove.components.slot_check_BANG_(comp81568,(0),info,(0),true);
}

return null;
}),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"info",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),319], null)),shadow.grove.components.make_slot_config((1),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"status",new cljs.core.Keyword(null,"from","from",1815293044),"info",new cljs.core.Keyword(null,"column","column",2078222095),17,new cljs.core.Keyword(null,"line","line",212345235),319], null)),shadow.grove.components.make_slot_config((1),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"checked",new cljs.core.Keyword(null,"from","from",1815293044),"info",new cljs.core.Keyword(null,"column","column",2078222095),24,new cljs.core.Keyword(null,"line","line",212345235),319], null)),shadow.grove.components.make_slot_config((1),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"expanded?",new cljs.core.Keyword(null,"from","from",1815293044),"info",new cljs.core.Keyword(null,"column","column",2078222095),32,new cljs.core.Keyword(null,"line","line",212345235),319], null)),shadow.grove.components.make_slot_config((1),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"duration",new cljs.core.Keyword(null,"from","from",1815293044),"info",new cljs.core.Keyword(null,"column","column",2078222095),42,new cljs.core.Keyword(null,"line","line",212345235),319], null)),shadow.grove.components.make_slot_config((1),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"ns-reports",new cljs.core.Keyword(null,"from","from",1815293044),"info",new cljs.core.Keyword(null,"column","column",2078222095),51,new cljs.core.Keyword(null,"line","line",212345235),319], null))],null,(1),cljs.core.PersistentArrayMap.EMPTY,(function (comp81568,old81569,new81570){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(old81569.cljs$core$IIndexed$_nth$arity$2(null,0),new81570.cljs$core$IIndexed$_nth$arity$2(null,0))){
shadow.grove.components.arg_triggers_render_BANG_(comp81568,0);

shadow.grove.components.arg_triggers_slots_BANG_(comp81568,0,(1));
} else {
}

if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(old81569.cljs$core$IIndexed$_nth$arity$2(null,1),new81570.cljs$core$IIndexed$_nth$arity$2(null,1))){
shadow.grove.components.arg_triggers_render_BANG_(comp81568,1);

shadow.grove.components.arg_triggers_slots_BANG_(comp81568,1,(1));
} else {
}

return undefined;
}),(63),(function (comp81568){
var expanded_QMARK_ = shadow.grove.components.get_slot_value(comp81568,(3));
var ns = shadow.grove.components.get_arg(comp81568,0);
var visible_ids = shadow.grove.components.get_arg(comp81568,1);
var duration = shadow.grove.components.get_slot_value(comp81568,(4));
var ns_reports = shadow.grove.components.get_slot_value(comp81568,(5));
var status = shadow.grove.components.get_slot_value(comp81568,(1));
var checked = shadow.grove.components.get_slot_value(comp81568,(2));
var info = shadow.grove.components.get_slot_value(comp81568,(0));
return shadow.arborist.fragments.fragment_init([(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),cljs.core.name(status),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(expanded_QMARK_)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(expanded_QMARK_)?"Collapse ":"Expand "))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"e","e",1381269198),new cljs.core.Keyword("shadow.test.browser.ui","toggle-expand!","shadow.test.browser.ui/toggle-expand!",217587651),new cljs.core.Keyword(null,"ns","ns",441598760),ns], null),(cljs.core.truth_(expanded_QMARK_)?"\u25BC":"\u25B6"),cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"none","none",1333468478),checked),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"some","some",-1951079573),checked),(""+"Include "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"e","e",1381269198),new cljs.core.Keyword("shadow.test.browser.ui","toggle-ns!","shadow.test.browser.ui/toggle-ns!",354660687),new cljs.core.Keyword(null,"ns","ns",441598760),ns,new cljs.core.Keyword(null,"ids","ids",-998535796),visible_ids], null),shadow.test.browser.ui.status_icon(status),shadow.test.browser.ui.counts_text(info),(((duration > (0)))?shadow.test.browser.ui.format_duration(duration):null),shadow.test.browser.ui.run_button(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"e","e",1381269198),new cljs.core.Keyword("shadow.test.browser.ui","run!","shadow.test.browser.ui/run!",827320660),new cljs.core.Keyword(null,"ids","ids",-998535796),visible_ids], null),(""+"Run "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns))),((cljs.core.seq(ns_reports))?shadow.arborist.fragments.fragment_init([shadow.grove.simple_seq(ns_reports,shadow.test.browser.ui.ui_report)],null,shadow.test.browser.ui.fragment_l344_c12):null),(cljs.core.truth_(expanded_QMARK_)?shadow.arborist.fragments.fragment_init([shadow.grove.keyed_seq(visible_ids,cljs.core.identity,shadow.test.browser.ui.ui_test)],null,shadow.test.browser.ui.fragment_l348_c12):null)],null,shadow.test.browser.ui.fragment_l323_c5);
}),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["ns","visible-ids"], null),new cljs.core.Keyword(null,"refs","refs",-1560051448),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),318,new cljs.core.Keyword(null,"column","column",2078222095),7], null));
shadow.test.browser.ui._QMARK_header = (function shadow$test$browser$ui$_QMARK_header(state){
var ids = shadow.test.runner.all_test_ids(state);
var scope = cljs.core.filterv(shadow.test.runner.scope_pred(state),ids);
return new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"status","status",-1997798413),shadow.test.runner.overall_status(state),new cljs.core.Keyword(null,"summary","summary",380847952),shadow.test.runner.summarize(state,ids),new cljs.core.Keyword(null,"scope","scope",-439358418),cljs.core.count(scope),new cljs.core.Keyword(null,"failed-in-scope","failed-in-scope",-219062679),cljs.core.count(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__81642_SHARP_){
return shadow.test.runner.failed_QMARK_(state,p1__81642_SHARP_);
}),scope)),new cljs.core.Keyword(null,"filtered?","filtered?",-1561427176),(((!(clojure.string.blank_QMARK_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"filter","filter",-948537934)], null)))))) || ((!((new cljs.core.Keyword(null,"only","only",1907811652).cljs$core$IFn$_invoke$arity$1(state) == null))))),new cljs.core.Keyword(null,"run","run",-1821166653),cljs.core.select_keys(new cljs.core.Keyword(null,"run","run",-1821166653).cljs$core$IFn$_invoke$arity$1(state),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"total","total",1916810418),new cljs.core.Keyword(null,"completed","completed",-486056503),new cljs.core.Keyword(null,"started","started",585705024),new cljs.core.Keyword(null,"finished","finished",-1018867731)], null)),new cljs.core.Keyword(null,"run-failures","run-failures",-1125589453),cljs.core.count(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__81643_SHARP_){
return shadow.test.runner.failed_QMARK_(state,p1__81643_SHARP_);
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
shadow.test.browser.ui.status_text = (function shadow$test$browser$ui$status_text(p__81644){
var map__81645 = p__81644;
var map__81645__$1 = cljs.core.__destructure_map(map__81645);
var status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81645__$1,new cljs.core.Keyword(null,"status","status",-1997798413));
var summary = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81645__$1,new cljs.core.Keyword(null,"summary","summary",380847952));
var run = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81645__$1,new cljs.core.Keyword(null,"run","run",-1821166653));
var map__81646 = summary;
var map__81646__$1 = cljs.core.__destructure_map(map__81646);
var fail = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81646__$1,new cljs.core.Keyword(null,"fail","fail",1706214930));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81646__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var pass = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81646__$1,new cljs.core.Keyword(null,"pass","pass",1574159993));
var not_run = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81646__$1,new cljs.core.Keyword(null,"not-run","not-run",-848069371));
var outdated = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81646__$1,new cljs.core.Keyword(null,"outdated","outdated",-33910140));
var G__81647 = status;
var G__81647__$1 = (((G__81647 instanceof cljs.core.Keyword))?G__81647.fqn:null);
switch (G__81647__$1) {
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
shadow.test.browser.ui.stats_text = (function shadow$test$browser$ui$stats_text(p__81648){
var map__81649 = p__81648;
var map__81649__$1 = cljs.core.__destructure_map(map__81649);
var summary = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81649__$1,new cljs.core.Keyword(null,"summary","summary",380847952));
var run = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81649__$1,new cljs.core.Keyword(null,"run","run",-1821166653));
var map__81650 = summary;
var map__81650__$1 = cljs.core.__destructure_map(map__81650);
var tests = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81650__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var pass = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81650__$1,new cljs.core.Keyword(null,"pass","pass",1574159993));
var fail = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81650__$1,new cljs.core.Keyword(null,"fail","fail",1706214930));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81650__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var not_run = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81650__$1,new cljs.core.Keyword(null,"not-run","not-run",-848069371));
var outdated = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81650__$1,new cljs.core.Keyword(null,"outdated","outdated",-33910140));
var assertions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81650__$1,new cljs.core.Keyword(null,"assertions","assertions",-971608611));
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(" \u00B7 ",cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [shadow.test.browser.ui.plural(tests,"test"),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(pass)+" passed"),(((fail > (0)))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fail)+" failed"):null),(((error > (0)))?shadow.test.browser.ui.plural(error,"error"):null),(((outdated > (0)))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(outdated)+" outdated"):null),(((not_run > (0)))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(not_run)+" not run"):null),shadow.test.browser.ui.plural(assertions,"assertion"),(function (){var temp__5829__auto__ = new cljs.core.Keyword(null,"finished","finished",-1018867731).cljs$core$IFn$_invoke$arity$1(run);
if((temp__5829__auto__ == null)){
return null;
} else {
var finished = temp__5829__auto__;
return (""+"last run "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(shadow.test.browser.ui.format_duration((finished - new cljs.core.Keyword(null,"started","started",585705024).cljs$core$IFn$_invoke$arity$1(run)))));
}
})()], null)));
});
shadow.test.browser.ui.fragment_l468_c7 = shadow.arborist.fragments.make_fragment_code((function (frag81676,env81677,vals81678,element_fn81679){
var el0_header = element_fn81679(new cljs.core.Keyword(null,"header","header",119441134));
var el1_div = element_fn81679(new cljs.core.Keyword(null,"div","div",1057191632));
var el2_h1 = element_fn81679(new cljs.core.Keyword(null,"h1","h1",-1896887462));
var el4_output = element_fn81679(new cljs.core.Keyword(null,"output","output",-1105869043));
var d5 = shadow.arborist.fragments.managed_create(env81677,(vals81678[1]));
var el6_span = element_fn81679(new cljs.core.Keyword(null,"span","span",1394872991));
var d7 = shadow.arborist.fragments.managed_create(env81677,(vals81678[2]));
var el8_div = element_fn81679(new cljs.core.Keyword(null,"div","div",1057191632));
var el9_input = element_fn81679(new cljs.core.Keyword(null,"input","input",556931961));
var d10 = shadow.arborist.fragments.managed_create(env81677,(vals81678[4]));
var el11_button = element_fn81679(new cljs.core.Keyword(null,"button","button",1456579943));
var el13_label = element_fn81679(new cljs.core.Keyword(null,"label","label",1718410804));
var el14_input = element_fn81679(new cljs.core.Keyword(null,"input","input",556931961));
var text_81673 = shadow.arborist.fragments.create_text(env81677,"Auto-run on reload");
var el16_label = element_fn81679(new cljs.core.Keyword(null,"label","label",1718410804));
var el17_input = element_fn81679(new cljs.core.Keyword(null,"input","input",556931961));
var text_81675 = shadow.arborist.fragments.create_text(env81677,"Only failures");
var d19 = shadow.arborist.fragments.managed_create(env81677,(vals81678[9]));
var el20_div = element_fn81679(new cljs.core.Keyword(null,"div","div",1057191632));
var d21 = shadow.arborist.fragments.managed_create(env81677,(vals81678[10]));
shadow.arborist.fragments.set_attr(env81677,el0_header,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$header);

shadow.arborist.fragments.append_child(el0_header,el1_div);

shadow.arborist.fragments.set_attr(env81677,el1_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$bar);

shadow.arborist.fragments.append_child(el1_div,el2_h1);

(el2_h1.textContent = "Tests");

shadow.arborist.fragments.set_attr(env81677,el2_h1,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$title);

shadow.arborist.fragments.append_child(el1_div,el4_output);

shadow.arborist.fragments.set_attr(env81677,el4_output,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$pill);

shadow.arborist.fragments.set_attr(env81677,el4_output,new cljs.core.Keyword(null,"role","role",-736691072),null,"status");

shadow.arborist.fragments.set_attr(env81677,el4_output,new cljs.core.Keyword(null,"aria-live","aria-live",-467182502),null,"polite");

shadow.arborist.fragments.set_attr(env81677,el4_output,new cljs.core.Keyword(null,"data-status","data-status",216057179),null,(vals81678[0]));

shadow.arborist.fragments.managed_append(el4_output,d5);

shadow.arborist.fragments.append_child(el1_div,el6_span);

shadow.arborist.fragments.set_attr(env81677,el6_span,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$stats);

shadow.arborist.fragments.managed_append(el6_span,d7);

shadow.arborist.fragments.append_child(el0_header,el8_div);

shadow.arborist.fragments.set_attr(env81677,el8_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$toolbar);

shadow.arborist.fragments.append_child(el8_div,el9_input);

shadow.arborist.fragments.set_attr(env81677,el9_input,new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),null,"Filter tests, comma separated (press / to focus)");

shadow.arborist.fragments.frag_add_static_event_listener(frag81676,el9_input,"keydown",new cljs.core.Keyword("shadow.test.browser.ui","filter-key!","shadow.test.browser.ui/filter-key!",1212511433));

shadow.arborist.fragments.set_attr(env81677,el9_input,new cljs.core.Keyword(null,"value","value",305978217),null,(vals81678[3]));

shadow.arborist.fragments.set_attr(env81677,el9_input,new cljs.core.Keyword(null,"type","type",1174270348),null,"search");

shadow.arborist.fragments.set_attr(env81677,el9_input,new cljs.core.Keyword(null,"spellcheck","spellcheck",-508643726),null,"false");

shadow.arborist.fragments.set_attr(env81677,el9_input,new cljs.core.Keyword(null,"id","id",-1388402092),null,"st-search");

shadow.arborist.fragments.set_attr(env81677,el9_input,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$search);

shadow.arborist.fragments.set_attr(env81677,el9_input,new cljs.core.Keyword(null,"autocomplete","autocomplete",1041133913),null,"off");

shadow.arborist.fragments.set_attr(env81677,el9_input,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),null,"Filter tests");

shadow.arborist.fragments.frag_add_static_event_listener(frag81676,el9_input,"input",new cljs.core.Keyword("shadow.test.browser.ui","filter!","shadow.test.browser.ui/filter!",-227758281));

shadow.arborist.fragments.managed_append(el8_div,d10);

shadow.arborist.fragments.append_child(el8_div,el11_button);

(el11_button.textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((vals81678[6]))));

shadow.arborist.fragments.set_attr(env81677,el11_button,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$btn);

shadow.arborist.fragments.set_attr(env81677,el11_button,new cljs.core.Keyword(null,"type","type",1174270348),null,"button");

shadow.arborist.fragments.set_attr(env81677,el11_button,new cljs.core.Keyword(null,"disabled","disabled",-1529784218),null,(vals81678[5]));

shadow.arborist.fragments.frag_add_static_event_listener(frag81676,el11_button,"click",new cljs.core.Keyword("shadow.test.browser.ui","run-failed!","shadow.test.browser.ui/run-failed!",-1279471177));

shadow.arborist.fragments.append_child(el8_div,el13_label);

shadow.arborist.fragments.set_attr(env81677,el13_label,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$toggle);

shadow.arborist.fragments.set_attr(env81677,el13_label,new cljs.core.Keyword(null,"title","title",636505583),null,"Re-run tests affected by code changes after hot-reload");

shadow.arborist.fragments.append_child(el13_label,el14_input);

shadow.arborist.fragments.set_attr(env81677,el14_input,new cljs.core.Keyword(null,"type","type",1174270348),null,"checkbox");

shadow.arborist.fragments.set_attr(env81677,el14_input,new cljs.core.Keyword(null,"checked","checked",-50955819),null,(vals81678[7]));

shadow.arborist.fragments.frag_add_static_event_listener(frag81676,el14_input,"change",new cljs.core.Keyword("shadow.test.browser.ui","toggle-autorun!","shadow.test.browser.ui/toggle-autorun!",-404424175));

shadow.arborist.fragments.append_child(el13_label,text_81673);

shadow.arborist.fragments.append_child(el8_div,el16_label);

shadow.arborist.fragments.set_attr(env81677,el16_label,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$toggle);

shadow.arborist.fragments.append_child(el16_label,el17_input);

shadow.arborist.fragments.set_attr(env81677,el17_input,new cljs.core.Keyword(null,"type","type",1174270348),null,"checkbox");

shadow.arborist.fragments.set_attr(env81677,el17_input,new cljs.core.Keyword(null,"checked","checked",-50955819),null,(vals81678[8]));

shadow.arborist.fragments.frag_add_static_event_listener(frag81676,el17_input,"change",new cljs.core.Keyword("shadow.test.browser.ui","toggle-only-failures!","shadow.test.browser.ui/toggle-only-failures!",-1350827590));

shadow.arborist.fragments.append_child(el16_label,text_81675);

shadow.arborist.fragments.managed_append(el0_header,d19);

shadow.arborist.fragments.append_child(el0_header,el20_div);

shadow.arborist.fragments.set_attr(env81677,el20_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$progress);

shadow.arborist.fragments.managed_append(el20_div,d21);

return [el0_header,el4_output,d5,d7,el9_input,d10,el11_button,el14_input,el17_input,d19,d21];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81683,env81684,exports81685,oldv81686,newv81687){
shadow.arborist.fragments.update_attr(env81684,exports81685,1,new cljs.core.Keyword(null,"data-status","data-status",216057179),(oldv81686[0]),(newv81687[0]));

shadow.arborist.fragments.update_managed(this81683,env81684,exports81685,2,(oldv81686[1]),(newv81687[1]));

shadow.arborist.fragments.update_managed(this81683,env81684,exports81685,3,(oldv81686[2]),(newv81687[2]));

shadow.arborist.fragments.update_attr(env81684,exports81685,4,new cljs.core.Keyword(null,"value","value",305978217),(oldv81686[3]),(newv81687[3]));

shadow.arborist.fragments.update_managed(this81683,env81684,exports81685,5,(oldv81686[4]),(newv81687[4]));

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((oldv81686[6]),(newv81687[6]))){
} else {
((exports81685[6]).textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((newv81687[6]))));
}

shadow.arborist.fragments.update_attr(env81684,exports81685,6,new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(oldv81686[5]),(newv81687[5]));

shadow.arborist.fragments.update_attr(env81684,exports81685,7,new cljs.core.Keyword(null,"checked","checked",-50955819),(oldv81686[7]),(newv81687[7]));

shadow.arborist.fragments.update_attr(env81684,exports81685,8,new cljs.core.Keyword(null,"checked","checked",-50955819),(oldv81686[8]),(newv81687[8]));

shadow.arborist.fragments.update_managed(this81683,env81684,exports81685,9,(oldv81686[9]),(newv81687[9]));

shadow.arborist.fragments.update_managed(this81683,env81684,exports81685,10,(oldv81686[10]),(newv81687[10]));

return undefined;
}),(function (env81689,exports81688,oldv81690,dom_remove81691){
if(dom_remove81691){
shadow.arborist.fragments.dom_remove((exports81688[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81688[2]),false);

shadow.arborist.fragments.managed_remove((exports81688[3]),false);

shadow.arborist.fragments.managed_remove((exports81688[5]),false);

shadow.arborist.fragments.managed_remove((exports81688[9]),false);

shadow.arborist.fragments.managed_remove((exports81688[10]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),468,new cljs.core.Keyword(null,"column","column",2078222095),7], null));

shadow.test.browser.ui.fragment_l487_c15 = shadow.arborist.fragments.make_fragment_code((function (frag81693,env81694,vals81695,element_fn81696){
var el0_button = element_fn81696(new cljs.core.Keyword(null,"button","button",1456579943));
(el0_button.textContent = "Cancel");

shadow.arborist.fragments.set_attr(env81694,el0_button,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$btn);

shadow.arborist.fragments.set_attr(env81694,el0_button,new cljs.core.Keyword(null,"type","type",1174270348),null,"button");

shadow.arborist.fragments.frag_add_static_event_listener(frag81693,el0_button,"click",new cljs.core.Keyword("shadow.test.browser.ui","cancel!","shadow.test.browser.ui/cancel!",-1316063663));

return [el0_button];
}),shadow.arborist.fragments.frag_single_dom_mount,shadow.arborist.fragments.noop,(function (env81706,exports81705,oldv81707,dom_remove81708){
if(dom_remove81708){
shadow.arborist.fragments.dom_remove((exports81705[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),487,new cljs.core.Keyword(null,"column","column",2078222095),15], null));

shadow.test.browser.ui.fragment_l488_c15 = shadow.arborist.fragments.make_fragment_code((function (frag81710,env81711,vals81712,element_fn81713){
var el0_button = element_fn81713(new cljs.core.Keyword(null,"button","button",1456579943));
var d1 = shadow.arborist.fragments.managed_create(env81711,(vals81712[1]));
shadow.arborist.fragments.set_attr(env81711,el0_button,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$btn);

shadow.arborist.fragments.set_attr(env81711,el0_button,new cljs.core.Keyword(null,"type","type",1174270348),null,"button");

shadow.arborist.fragments.set_attr(env81711,el0_button,new cljs.core.Keyword(null,"disabled","disabled",-1529784218),null,(vals81712[0]));

shadow.arborist.fragments.set_attr(env81711,el0_button,new cljs.core.Keyword(null,"title","title",636505583),null,"Run all checked tests matching the filter (Enter)");

shadow.arborist.fragments.frag_add_static_event_listener(frag81710,el0_button,"click",new cljs.core.Keyword("shadow.test.browser.ui","run-scope!","shadow.test.browser.ui/run-scope!",1260376173));

shadow.arborist.fragments.managed_append(el0_button,d1);

return [el0_button,d1];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81717,env81718,exports81719,oldv81720,newv81721){
shadow.arborist.fragments.update_attr(env81718,exports81719,0,new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(oldv81720[0]),(newv81721[0]));

shadow.arborist.fragments.update_managed(this81717,env81718,exports81719,1,(oldv81720[1]),(newv81721[1]));

return undefined;
}),(function (env81723,exports81722,oldv81724,dom_remove81725){
if(dom_remove81725){
shadow.arborist.fragments.dom_remove((exports81722[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81722[1]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),488,new cljs.core.Keyword(null,"column","column",2078222095),15], null));

shadow.test.browser.ui.fragment_l509_c14 = shadow.arborist.fragments.make_fragment_code((function (frag81727,env81728,vals81729,element_fn81730){
var el0_div = element_fn81730(new cljs.core.Keyword(null,"div","div",1057191632));
var d1 = shadow.arborist.fragments.managed_create(env81728,(vals81729[0]));
var el2_button = element_fn81730(new cljs.core.Keyword(null,"button","button",1456579943));
shadow.arborist.fragments.set_attr(env81728,el0_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$only);

shadow.arborist.fragments.managed_append(el0_div,d1);

shadow.arborist.fragments.append_child(el0_div,el2_button);

(el2_button.textContent = "show all");

shadow.arborist.fragments.set_attr(env81728,el2_button,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$link_btn);

shadow.arborist.fragments.set_attr(env81728,el2_button,new cljs.core.Keyword(null,"type","type",1174270348),null,"button");

shadow.arborist.fragments.frag_add_static_event_listener(frag81727,el2_button,"click",new cljs.core.Keyword("shadow.test.browser.ui","clear-only!","shadow.test.browser.ui/clear-only!",1609428033));

return [el0_div,d1];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81734,env81735,exports81736,oldv81737,newv81738){
shadow.arborist.fragments.update_managed(this81734,env81735,exports81736,1,(oldv81737[0]),(newv81738[0]));

return undefined;
}),(function (env81740,exports81739,oldv81741,dom_remove81742){
if(dom_remove81742){
shadow.arborist.fragments.dom_remove((exports81739[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81739[1]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),509,new cljs.core.Keyword(null,"column","column",2078222095),14], null));

shadow.test.browser.ui.fragment_l515_c15 = shadow.arborist.fragments.make_fragment_code((function (frag81744,env81745,vals81746,element_fn81747){
var el0_div = element_fn81747(new cljs.core.Keyword(null,"div","div",1057191632));
shadow.arborist.fragments.set_attr(env81745,el0_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$progress_bar);

shadow.arborist.fragments.set_attr(env81745,el0_div,new cljs.core.Keyword(null,"style","style",-496642736),null,(vals81746[0]));

return [el0_div];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81751,env81752,exports81753,oldv81754,newv81755){
shadow.arborist.fragments.update_attr(env81752,exports81753,0,new cljs.core.Keyword(null,"style","style",-496642736),(oldv81754[0]),(newv81755[0]));

return undefined;
}),(function (env81757,exports81756,oldv81758,dom_remove81759){
if(dom_remove81759){
shadow.arborist.fragments.dom_remove((exports81756[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),515,new cljs.core.Keyword(null,"column","column",2078222095),15], null));

shadow.test.browser.ui.ui_header = shadow.grove.components.make_component_config("shadow.test.browser.ui/ui-header",0,(function (){
return cljs.core.PersistentVector.EMPTY;
}),[shadow.grove.components.make_slot_config((0),(0),(function (comp81651){
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470)], null));
}),null,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"prefs",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),460], null)),shadow.grove.components.make_slot_config((0),(0),(function (comp81651){
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"only","only",1907811652)], null));
}),null,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"only",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),461], null)),shadow.grove.components.make_slot_config((0),(0),(function (comp81651){
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,shadow.test.browser.ui._QMARK_header);
}),(function (comp81651,val81660){
var map__81667 = val81660;
var map__81667__$1 = cljs.core.__destructure_map(map__81667);
var header = map__81667__$1;
var status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81667__$1,new cljs.core.Keyword(null,"status","status",-1997798413));
var scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81667__$1,new cljs.core.Keyword(null,"scope","scope",-439358418));
var failed_in_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81667__$1,new cljs.core.Keyword(null,"failed-in-scope","failed-in-scope",-219062679));
var filtered_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81667__$1,new cljs.core.Keyword(null,"filtered?","filtered?",-1561427176));
var run = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81667__$1,new cljs.core.Keyword(null,"run","run",-1821166653));
var run_failures = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81667__$1,new cljs.core.Keyword(null,"run-failures","run-failures",-1125589453));
var status_changed81661 = shadow.grove.components.slot_check_BANG_(comp81651,(3),status,(0),true);
var scope_changed81662 = shadow.grove.components.slot_check_BANG_(comp81651,(4),scope,(0),true);
var failed_in_scope_changed81663 = shadow.grove.components.slot_check_BANG_(comp81651,(5),failed_in_scope,(0),true);
var filtered_QMARK__changed81664 = shadow.grove.components.slot_check_BANG_(comp81651,(6),filtered_QMARK_,(0),true);
var run_changed81665 = shadow.grove.components.slot_check_BANG_(comp81651,(7),run,(0),true);
var run_failures_changed81666 = shadow.grove.components.slot_check_BANG_(comp81651,(8),run_failures,(0),true);
if(((status_changed81661) || (((scope_changed81662) || (((failed_in_scope_changed81663) || (((filtered_QMARK__changed81664) || (((run_changed81665) || (run_failures_changed81666))))))))))){
shadow.grove.components.slot_force_BANG_(comp81651,(2),header,(0),true);
} else {
shadow.grove.components.slot_check_BANG_(comp81651,(2),header,(0),true);
}

return null;
}),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"header",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),462], null)),shadow.grove.components.make_slot_config((4),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"status",new cljs.core.Keyword(null,"from","from",1815293044),"header",new cljs.core.Keyword(null,"column","column",2078222095),17,new cljs.core.Keyword(null,"line","line",212345235),462], null)),shadow.grove.components.make_slot_config((4),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"scope",new cljs.core.Keyword(null,"from","from",1815293044),"header",new cljs.core.Keyword(null,"column","column",2078222095),24,new cljs.core.Keyword(null,"line","line",212345235),462], null)),shadow.grove.components.make_slot_config((4),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"failed-in-scope",new cljs.core.Keyword(null,"from","from",1815293044),"header",new cljs.core.Keyword(null,"column","column",2078222095),30,new cljs.core.Keyword(null,"line","line",212345235),462], null)),shadow.grove.components.make_slot_config((4),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"filtered?",new cljs.core.Keyword(null,"from","from",1815293044),"header",new cljs.core.Keyword(null,"column","column",2078222095),46,new cljs.core.Keyword(null,"line","line",212345235),462], null)),shadow.grove.components.make_slot_config((4),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"run",new cljs.core.Keyword(null,"from","from",1815293044),"header",new cljs.core.Keyword(null,"column","column",2078222095),56,new cljs.core.Keyword(null,"line","line",212345235),462], null)),shadow.grove.components.make_slot_config((4),(0),null,null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"destructure","destructure",90920883),new cljs.core.Keyword(null,"name","name",1843675177),"run-failures",new cljs.core.Keyword(null,"from","from",1815293044),"header",new cljs.core.Keyword(null,"column","column",2078222095),60,new cljs.core.Keyword(null,"line","line",212345235),462], null))],null,(7),cljs.core.PersistentArrayMap.EMPTY,(function (comp81651,old81652,new81653){
return undefined;
}),(511),(function (comp81651){
var prefs = shadow.grove.components.get_slot_value(comp81651,(0));
var run = shadow.grove.components.get_slot_value(comp81651,(7));
var only = shadow.grove.components.get_slot_value(comp81651,(1));
var failed_in_scope = shadow.grove.components.get_slot_value(comp81651,(5));
var header = shadow.grove.components.get_slot_value(comp81651,(2));
var scope = shadow.grove.components.get_slot_value(comp81651,(4));
var run_failures = shadow.grove.components.get_slot_value(comp81651,(8));
var status = shadow.grove.components.get_slot_value(comp81651,(3));
var filtered_QMARK_ = shadow.grove.components.get_slot_value(comp81651,(6));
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
var ids = cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__81760_SHARP_){
return ((cljs.core.not(only_failures_QMARK_)) || (shadow.test.runner.failed_QMARK_(state,p1__81760_SHARP_)));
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
shadow.test.browser.ui.fragment_l610_c5 = shadow.arborist.fragments.make_fragment_code((function (frag81878,env81879,vals81880,element_fn81881){
var el0_div = element_fn81881(new cljs.core.Keyword(null,"div","div",1057191632));
var d1 = shadow.arborist.fragments.managed_create(env81879,(vals81880[0]));
var el2_main = element_fn81881(new cljs.core.Keyword(null,"main","main",-2117802661));
var d3 = shadow.arborist.fragments.managed_create(env81879,(vals81880[1]));
shadow.arborist.fragments.set_attr(env81879,el0_div,new cljs.core.Keyword(null,"class","class",-2030961996),null,"st-root");

shadow.arborist.fragments.managed_append(el0_div,d1);

shadow.arborist.fragments.append_child(el0_div,el2_main);

shadow.arborist.fragments.managed_append(el2_main,d3);

return [el0_div,d1,d3];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81885,env81886,exports81887,oldv81888,newv81889){
shadow.arborist.fragments.update_managed(this81885,env81886,exports81887,1,(oldv81888[0]),(newv81889[0]));

shadow.arborist.fragments.update_managed(this81885,env81886,exports81887,2,(oldv81888[1]),(newv81889[1]));

return undefined;
}),(function (env81891,exports81890,oldv81892,dom_remove81893){
if(dom_remove81893){
shadow.arborist.fragments.dom_remove((exports81890[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81890[1]),false);

shadow.arborist.fragments.managed_remove((exports81890[2]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),610,new cljs.core.Keyword(null,"column","column",2078222095),5], null));

shadow.test.browser.ui.fragment_l615_c13 = shadow.arborist.fragments.make_fragment_code((function (frag81895,env81896,vals81897,element_fn81898){
var el0_p = element_fn81898(new cljs.core.Keyword(null,"p","p",151049309));
(el0_p.textContent = "No tests found. Tests are namespaces matching :ns-regexp (default \"-test$\") containing deftest.");

shadow.arborist.fragments.set_attr(env81896,el0_p,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$empty);

return [el0_p];
}),shadow.arborist.fragments.frag_single_dom_mount,shadow.arborist.fragments.noop,(function (env81908,exports81907,oldv81909,dom_remove81910){
if(dom_remove81910){
shadow.arborist.fragments.dom_remove((exports81907[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),615,new cljs.core.Keyword(null,"column","column",2078222095),13], null));

shadow.test.browser.ui.fragment_l618_c13 = shadow.arborist.fragments.make_fragment_code((function (frag81912,env81913,vals81914,element_fn81915){
var el0_p = element_fn81915(new cljs.core.Keyword(null,"p","p",151049309));
(el0_p.textContent = "No tests match the current filter.");

shadow.arborist.fragments.set_attr(env81913,el0_p,new cljs.core.Keyword(null,"class","class",-2030961996),null,shadow.test.browser.ui.$empty);

return [el0_p];
}),shadow.arborist.fragments.frag_single_dom_mount,shadow.arborist.fragments.noop,(function (env81925,exports81924,oldv81926,dom_remove81927){
if(dom_remove81927){
shadow.arborist.fragments.dom_remove((exports81924[0]));
} else {
}

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),618,new cljs.core.Keyword(null,"column","column",2078222095),13], null));

shadow.test.browser.ui.fragment_l621_c13 = shadow.arborist.fragments.make_fragment_code((function (frag81928,env81929,vals81930,element_fn81931){
var el0_ul = element_fn81931(new cljs.core.Keyword(null,"ul","ul",-1349521403));
var d1 = shadow.arborist.fragments.managed_create(env81929,(vals81930[0]));
shadow.arborist.fragments.set_attr(env81929,el0_ul,new cljs.core.Keyword(null,"class","class",-2030961996),null,(shadow.css.sel("shadow_test_browser_ui__L621_C30")));

shadow.arborist.fragments.managed_append(el0_ul,d1);

return [el0_ul,d1];
}),shadow.arborist.fragments.frag_single_dom_mount,(function (this81935,env81936,exports81937,oldv81938,newv81939){
shadow.arborist.fragments.update_managed(this81935,env81936,exports81937,1,(oldv81938[0]),(newv81939[0]));

return undefined;
}),(function (env81941,exports81940,oldv81942,dom_remove81943){
if(dom_remove81943){
shadow.arborist.fragments.dom_remove((exports81940[0]));
} else {
}

shadow.arborist.fragments.managed_remove((exports81940[1]),false);

return undefined;
}),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"file","file",-1269645878),"shadow/test/browser/ui.cljs",new cljs.core.Keyword(null,"line","line",212345235),621,new cljs.core.Keyword(null,"column","column",2078222095),13], null));

shadow.test.browser.ui.ui_root = shadow.grove.components.make_component_config("shadow.test.browser.ui/ui-root",0,(function (){
return cljs.core.PersistentVector.EMPTY;
}),[shadow.grove.components.make_slot_config((0),(0),(function (comp81764){
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,shadow.test.browser.ui._QMARK_visible);
}),null,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"visible",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),551], null)),shadow.grove.components.make_slot_config((0),(0),(function (comp81764){
return shadow.grove.watch.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,(function (p1__81761_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"tests","tests",-1041085625).cljs$core$IFn$_invoke$arity$1(p1__81761_SHARP_));
}));
}),null,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bind","bind",-113428417),new cljs.core.Keyword(null,"name","name",1843675177),"test-count",new cljs.core.Keyword(null,"column","column",2078222095),9,new cljs.core.Keyword(null,"line","line",212345235),552], null))],null,(3),cljs.core.PersistentArrayMap.EMPTY,(function (comp81764,old81765,new81766){
return undefined;
}),(3),(function (comp81764){
var visible = shadow.grove.components.get_slot_value(comp81764,(0));
var test_count = shadow.grove.components.get_slot_value(comp81764,(1));
return shadow.arborist.fragments.fragment_init([shadow.test.browser.ui.ui_header.cljs$core$IFn$_invoke$arity$0(),(((test_count === (0)))?shadow.arborist.fragments.fragment_init([],null,shadow.test.browser.ui.fragment_l615_c13):((cljs.core.empty_QMARK_(visible))?shadow.arborist.fragments.fragment_init([],null,shadow.test.browser.ui.fragment_l618_c13):shadow.arborist.fragments.fragment_init([shadow.grove.keyed_seq(visible,cljs.core.first,(function (p__81944){
var vec__81945 = p__81944;
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81945,(0),null);
var ids = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__81945,(1),null);
return shadow.test.browser.ui.ui_ns.cljs$core$IFn$_invoke$arity$2(ns,ids);
}))],null,shadow.test.browser.ui.fragment_l621_c13)
))],null,shadow.test.browser.ui.fragment_l610_c5);
}),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword("shadow.test.browser.ui","clear-only!","shadow.test.browser.ui/clear-only!",1609428033),new cljs.core.Keyword("shadow.test.browser.ui","toggle-expand!","shadow.test.browser.ui/toggle-expand!",217587651),new cljs.core.Keyword("shadow.test.browser.ui","filter-key!","shadow.test.browser.ui/filter-key!",1212511433),new cljs.core.Keyword("shadow.test.browser.ui","run-scope!","shadow.test.browser.ui/run-scope!",1260376173),new cljs.core.Keyword("shadow.test.browser.ui","toggle-ns!","shadow.test.browser.ui/toggle-ns!",354660687),new cljs.core.Keyword("shadow.test.browser.ui","toggle-autorun!","shadow.test.browser.ui/toggle-autorun!",-404424175),new cljs.core.Keyword("shadow.test.browser.ui","cancel!","shadow.test.browser.ui/cancel!",-1316063663),new cljs.core.Keyword("shadow.test.browser.ui","run!","shadow.test.browser.ui/run!",827320660),new cljs.core.Keyword("shadow.test.browser.ui","run-failed!","shadow.test.browser.ui/run-failed!",-1279471177),new cljs.core.Keyword("shadow.test.browser.ui","filter!","shadow.test.browser.ui/filter!",-227758281),new cljs.core.Keyword("shadow.test.browser.ui","toggle-only-failures!","shadow.test.browser.ui/toggle-only-failures!",-1350827590),new cljs.core.Keyword("shadow.test.browser.ui","toggle-test!","shadow.test.browser.ui/toggle-test!",638085310)],[(function (env,ev,e){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(shadow.test.runner.state_ref,cljs.core.assoc,new cljs.core.Keyword(null,"only","only",1907811652),null);

return null;
}),(function (env,p__81948,e){
var map__81949 = p__81948;
var map__81949__$1 = cljs.core.__destructure_map(map__81949);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81949__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(shadow.test.runner.state_ref,(function (state){
return cljs.core.assoc_in(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),new cljs.core.Keyword(null,"expanded","expanded",-3020742),ns], null),cljs.core.not(shadow.test.browser.ui.expanded_QMARK_(state,ns)));
}));

return null;
}),(function (env,ev,e){
var G__81950_81980 = e.key;
switch (G__81950_81980) {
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
}),(function (env,p__81951,e){
var map__81952 = p__81951;
var map__81952__$1 = cljs.core.__destructure_map(map__81952);
var ids = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81952__$1,new cljs.core.Keyword(null,"ids","ids",-998535796));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(shadow.test.runner.state_ref,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"excluded","excluded",-715952088)], null),(function (excluded){
if(cljs.core.truth_(cljs.core.some((function (p1__81763_SHARP_){
return cljs.core.contains_QMARK_(excluded,p1__81763_SHARP_);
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
}),(function (env,p__81953,e){
var map__81954 = p__81953;
var map__81954__$1 = cljs.core.__destructure_map(map__81954);
var ids = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81954__$1,new cljs.core.Keyword(null,"ids","ids",-998535796));
shadow.test.browser.ui.run_ids_BANG_(ids);

return null;
}),(function (env,ev,e){
var state_81982 = cljs.core.deref(shadow.test.runner.state_ref);
shadow.test.browser.ui.run_ids_BANG_(cljs.core.filterv((function (p1__81762_SHARP_){
return shadow.test.runner.failed_QMARK_(state_81982,p1__81762_SHARP_);
}),shadow.test.runner.tests_in_scope(state_81982)));

return null;
}),(function (env,ev,e){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(shadow.test.runner.state_ref,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"filter","filter",-948537934)], null),e.target.value);

return null;
}),(function (env,ev,e){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(shadow.test.runner.state_ref,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"prefs","prefs",-1818938470),new cljs.core.Keyword(null,"only-failures","only-failures",149472163)], null),cljs.core.not);

return null;
}),(function (env,p__81955,e){
var map__81956 = p__81955;
var map__81956__$1 = cljs.core.__destructure_map(map__81956);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__81956__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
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
