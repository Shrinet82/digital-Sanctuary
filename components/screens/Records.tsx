/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (Records.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./Records.css";
import { saveDayNote } from "@/app/actions";
import { localDay } from "@/lib/days";

var BASE = [
  { id: "feel", name: "Feelings", color: "#E9DFFD", icon: "M12 21 C5 16 3 12 3 8.5 A4.5 4.5 0 0 1 12 6 A4.5 4.5 0 0 1 21 8.5 C21 12 19 16 12 21 Z", items: ["Calm","Grateful","Hopeful","Proud","Anxious","Irritable","Lonely","Tired"] },
  { id: "people", name: "People", color: "#FFEBAE", icon: "M9 11 A3.5 3.5 0 1 0 9 4 A3.5 3.5 0 1 0 9 11 Z M2.5 20 C3 16.5 5.5 14.5 9 14.5 C12.5 14.5 15 16.5 15.5 20 M16 4.5 A3 3 0 0 1 16 10.5 M18 14.8 C20 15.5 21.3 17.4 21.5 20", items: ["Family","Friends","Partner","Colleagues","Strangers","Alone"] },
  { id: "sleep", name: "Sleep", color: "#A7C4F2", icon: "M20 14.5 A8.5 8.5 0 1 1 9.5 4 A7 7 0 0 0 20 14.5 Z", items: ["Slept well","Slept badly","Woke a lot","Napped","Under 5h","5–7h","7–9h","9h+"] },
  { id: "food", name: "Food", color: "#FFD84D", icon: "M4 11 H20 A8 8 0 0 1 4 11 Z M8 7 Q9 5 8 3 M12 7 Q13 5 12 3 M16 7 Q17 5 16 3", items: ["Breakfast","Lunch","Dinner","Cooked","Ate out","Skipped a meal"] },
  { id: "body", name: "Body", color: "#CDF3EA", icon: "M12 6 A2 2 0 1 0 12 2 A2 2 0 1 0 12 6 Z M6 9 H18 M12 9 V15 M12 15 L8 22 M12 15 L16 22", items: ["Walked","Exercised","Stretched","Unwell","In pain","On my period"] },
  { id: "weather", name: "Weather", color: "#DCE7FB", icon: "M7 18 H17 A4 4 0 0 0 16 10.2 A5 5 0 0 0 6.5 11 A3.5 3.5 0 0 0 7 18 Z", items: ["Sunny","Cloudy","Rainy","Hot","Cold","Humid"] },
  { id: "work", name: "Work & study", color: "#FFDBD6", icon: "M3 8h18v12H3z M8.5 8V5h7v3 M3 13h18", items: ["Work","Class","Exams","Deadline","Day off","Commute"] },
  { id: "home", name: "Home", color: "#F5EBDD", icon: "M3 11 L12 4 L21 11 V20 H14.5 V14 H9.5 V20 H3 Z", items: ["Cleaned","Laundry","Errands","Paid bills","Rested"] },
  { id: "hobbies", name: "Hobbies", color: "#E9DFFD", icon: "M9 18 V5 L20 3 V16 M9 18 A3 3 0 1 1 6 15 A3 3 0 0 1 9 18 Z M20 16 A3 3 0 1 1 17 13 A3 3 0 0 1 20 16 Z", items: ["Music","Reading","Gaming","Shows","Outdoors","Made something"] }
];
var B1 = "M50 6 C77 6 93 27 91 55 C89 83 71 95 48 94 C24 93 8 79 9 53 C10 27 24 6 50 6 Z";
var B2 = "M50 24 C77 22 95 42 92 66 C90 88 70 96 48 95 C24 94 7 85 9 63 C11 42 25 26 50 24 Z";
var FACES = {
  rough: { label: "Rough", color: "#7E6FA3", body: B2, tf: "rotate(-9 50 60)", eyeL: "M30 58 L42 63", eyeR: "M58 63 L70 58", mouth: "M35 81 Q42 74 50 81 Q58 88 65 81" },
  low: { label: "Low", color: "#A7C4F2", body: B1, tf: "rotate(-3 50 50)", eyeL: "M35 52 L35 55", eyeR: "M64 52 L64 55", mouth: "M38 77 Q50 67 62 77" },
  flat: { label: "Flat", color: "#E3DCEB", body: B1, tf: "rotate(0 50 50)", eyeL: "M35 50 L35 54", eyeR: "M64 50 L64 54", mouth: "M38 72 L62 72" },
  okay: { label: "Okay", color: "#8FE0CF", body: B1, tf: "rotate(2 50 50)", eyeL: "M35 49 L35 53", eyeR: "M64 49 L64 53", mouth: "M37 67 Q50 78 63 67" },
  good: { label: "Good", color: "#FFD84D", body: B1, tf: "rotate(5 50 50)", eyeL: "M29 52 Q35 43 41 52", eyeR: "M58 52 Q64 43 70 52", mouth: "M33 63 Q50 86 67 63" }
};
var CUSTOM_ICON = "M12 3 L14.5 9.5 L21 12 L14.5 14.5 L12 21 L9.5 14.5 L3 12 L9.5 9.5 Z";

class Component extends DCLogic {
  constructor(props) {
    super(props);
    var D = props.data || {}, C = D.custom || {}, pk = {};
    (D.picks || []).forEach(function (x) { pk[x] = true; });
    this.state = { picked: pk, extra: C.extra || {}, customCats: C.cats || [], adding: null, draft: "", addingCat: false, catDraft: "", star: !!D.starred, line: D.line || "", saved: false };
  }
  renderVals() {
    var s = this.state, self = this;
    var all = BASE.concat(s.customCats);
    var cats = all.map(function (c) {
      var items = c.items.concat(s.extra[c.id] || []);
      var n = items.filter(function (i) { return s.picked[i]; }).length;
      return {
        id: c.id, name: c.name, icon: c.icon,
        iconBox: "width:36px;height:36px;border:2px solid #191323;border-radius:11px;display:grid;place-items:center;background:" + c.color + ";",
        picked: n ? n + " picked" : "",
        adding: s.adding === c.id,
        startAdd: function () { self.setState({ adding: c.id, draft: "" }); },
        commit: function () {
          var v = (self.state.draft || "").trim();
          if (!v) { self.setState({ adding: null }); return; }
          var ex = Object.assign({}, s.extra); ex[c.id] = (ex[c.id] || []).concat([v]);
          var pk = Object.assign({}, s.picked); pk[v] = true;
          self.setState({ extra: ex, picked: pk, adding: null, draft: "", saved: false });
        },
        items: items.map(function (i) {
          var on = !!s.picked[i];
          return {
            label: i, on: on ? "true" : "false",
            toggle: function () { var pk = Object.assign({}, s.picked); pk[i] = !on; self.setState({ picked: pk, saved: false }); },
            style: "min-height:42px;padding:0 14px;border:2.5px solid #191323;border-radius:999px;font-size:14px;font-weight:700;box-shadow:" + (on ? "2px 2px 0 #191323" : "none") + ";background:" + (on ? c.color : "#FFFDF8") + ";"
          };
        })
      };
    });
    var count = Object.keys(s.picked).filter(function (k) { return s.picked[k]; }).length;
    return {
      cats: cats,
      draft: s.draft,
      onDraft: function (e) { self.setState({ draft: e.target.value }); },
      addingCat: s.addingCat, catDraft: s.catDraft,
      startCat: function () { self.setState({ addingCat: true, catDraft: "" }); },
      onCatDraft: function (e) { self.setState({ catDraft: e.target.value }); },
      commitCat: function () {
        var v = (self.state.catDraft || "").trim();
        if (!v) { self.setState({ addingCat: false }); return; }
        var id = "c" + (s.customCats.length + 1);
        self.setState({ customCats: s.customCats.concat([{ id: id, name: v, color: "#FFFDF8", icon: CUSTOM_ICON, items: [] }]), addingCat: false, adding: id, draft: "" });
      },
      starOn: s.star ? "true" : "false",
      starFill: s.star ? "#FFD84D" : "#FFFDF8",
      starTitle: s.star ? "This day is a highlight" : "Mark today as a highlight",
      starStyle: "display:flex;align-items:center;gap:12px;padding:14px;border:2.5px solid #191323;border-radius:20px;box-shadow:3px 3px 0 #191323;background:" + (s.star ? "#FFEBAE" : "#FFFDF8") + ";",
      toggleStar: function () { self.setState({ star: !s.star, saved: false }); },
      save: function () {
        saveDayNote({ day: localDay(), picks: Object.keys(s.picked).filter(function (k) { return s.picked[k]; }), custom: { cats: s.customCats, extra: s.extra }, starred: s.star, line: s.line });
        self.setState({ saved: true });
      },
      line: s.line, onLine: function (e) { self.setState({ line: e.target.value, saved: false }); },
      dateLabel: (function () { var d = new Date(((self.props.data || {}).today || localDay()) + "T00:00:00"); return ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()] + " " + d.getDate() + " " + ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]; })(),
      face: FACES[(self.props.data || {}).mood] || FACES.flat,
      dayTitle: FACES[(self.props.data || {}).mood] ? FACES[(self.props.data || {}).mood].label + " day" : "Today",
      saveLabel: s.saved ? "Saved to today" : (count ? "Save " + count + " to today" : "Save to today"),
      saveStyle: "width:100%;height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:5px 5px 0 #191323;font-weight:700;font-size:16px;background:" + (s.saved ? "#CDF3EA" : "#8B5CF6") + ";color:" + (s.saved ? "#191323" : "#FFFDF8") + ";"
    };
  }
}

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-Records ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A className="press" href="Ledger.dc.html" aria-label="Back to the Ledger" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1"}}><p style={{"fontSize":"12px","fontWeight":"700","color":"#4A4159"}}>{v.dateLabel}</p><p style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>{v.dayTitle}</p></div><svg viewBox="-8 -14 116 120" width="40" height="42" aria-hidden="true" style={{overflow:"visible"}}><g transform={v.face.tf}><path d={v.face.body} fill="#191323" transform="translate(5 6)" /><path d={v.face.body} fill={v.face.color} stroke="#191323" strokeWidth="5" strokeLinejoin="round" /><path d={v.face.eyeL} stroke="#191323" strokeWidth="7" strokeLinecap="round" /><path d={v.face.eyeR} stroke="#191323" strokeWidth="7" strokeLinecap="round" /><path d={v.face.mouth} stroke="#191323" strokeWidth="5.5" strokeLinecap="round" fill="none" /></g></svg></header><main className="scroll" style={{"flex":"1","overflowY":"auto","padding":"4px 20px 110px","scrollbarWidth":"none","display":"flex","flexDirection":"column","gap":"14px"}}><div><h1 style={{"fontSize":"32px"}}>Add more to today.</h1><p style={{"fontSize":"14px","color":"#4A4159","marginTop":"6px"}}>All optional. Tap what fits, skip the rest.</p></div><button className="press" onClick={v.toggleStar} aria-pressed={v.starOn} style={__S(v.starStyle)}><svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 L14.9 8.6 L21.5 9.4 L16.6 13.9 L17.9 20.5 L12 17.2 L6.1 20.5 L7.4 13.9 L2.5 9.4 L9.1 8.6 Z" fill={v.starFill} stroke="#191323" strokeWidth="2" strokeLinejoin="round"></path></svg><span style={{"flex":"1","textAlign":"left"}}><span style={{"display":"block","fontWeight":"700","fontSize":"16px"}}>{v.starTitle}</span><span style={{"display":"block","fontSize":"13px","color":"#4A4159","marginTop":"2px"}}>Highlights are yours to pick. They show up in Patterns.</span></span></button>{(v.cats || []).map((c, $index) => (<__F key={$index}><section style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"3px 3px 0 #191323","padding":"14px","display":"flex","flexDirection":"column","gap":"12px"}}><div style={{"display":"flex","alignItems":"center","gap":"10px"}}><span style={__S(c.iconBox)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={c.icon}></path></svg></span><h3 style={{"fontSize":"18px","flex":"1"}}>{c.name}</h3><span style={{"fontSize":"12px","fontWeight":"700","color":"#7E7490"}}>{c.picked}</span></div><div style={{"display":"flex","flexWrap":"wrap","gap":"8px"}}>{(c.items || []).map((it, $index) => (<__F key={$index}><button className="press" onClick={it.toggle} aria-pressed={it.on} style={__S(it.style)}>{it.label}</button></__F>))}<button onClick={c.startAdd} aria-label={`Add your own to ${c.name}`} style={{"minHeight":"42px","padding":"0 14px","border":"2px dashed #7E7490","borderRadius":"999px","background":"transparent","fontSize":"14px","fontWeight":"700","color":"#4A4159"}}>+ Your own</button></div>{(c.adding) ? (<><div style={{"display":"flex","gap":"8px"}}><label htmlFor={`new-${c.id}`} style={{"position":"absolute","width":"1px","height":"1px","overflow":"hidden"}}>{"New item for "}{c.name}</label><input id={`new-${c.id}`} value={(v.draft) ?? ""} onChange={v.onDraft} placeholder="e.g. Walked the dog" style={{"flex":"1","minWidth":"0","height":"44px","border":"2.5px solid #191323","borderRadius":"12px","padding":"0 12px","fontSize":"15px","background":"#F5EBDD","color":"#191323","outline":"none"}} /><button className="press" onClick={c.commit} style={{"height":"44px","padding":"0 16px","border":"2.5px solid #191323","borderRadius":"12px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"14px"}}>Add</button></div></>) : null}</section></__F>))}{(v.addingCat) ? (<><div style={{"display":"flex","gap":"8px","background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","padding":"12px"}}><label htmlFor="newcat" style={{"position":"absolute","width":"1px","height":"1px","overflow":"hidden"}}>New category name</label><input id="newcat" value={(v.catDraft) ?? ""} onChange={v.onCatDraft} placeholder="e.g. Pets, Prayer, Gym" style={{"flex":"1","minWidth":"0","height":"44px","border":"2.5px solid #191323","borderRadius":"12px","padding":"0 12px","fontSize":"15px","background":"#F5EBDD","color":"#191323","outline":"none"}} /><button className="press" onClick={v.commitCat} style={{"height":"44px","padding":"0 16px","border":"2.5px solid #191323","borderRadius":"12px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"14px"}}>Add</button></div></>) : null}<button onClick={v.startCat} style={{"minHeight":"56px","border":"2.5px dashed #191323","borderRadius":"22px","background":"transparent","fontSize":"15px","fontWeight":"700"}}>+ Make your own category</button><section style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"3px 3px 0 #191323","padding":"14px","display":"flex","flexDirection":"column","gap":"12px"}}><h3 style={{"fontSize":"18px"}}>A photo and a line</h3><button style={{"height":"120px","border":"2.5px dashed #7E7490","borderRadius":"16px","background":"#F5EBDD","display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"6px","fontWeight":"700","fontSize":"14px","color":"#4A4159"}}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="3"></rect><circle cx="12" cy="13" r="3.5"></circle><path d="M8 6 L9.5 3.5 H14.5 L16 6"></path></svg>{" Add one photo"}</button><label htmlFor="oneline" style={{"fontWeight":"700","fontSize":"14px"}}>One line about today</label><input id="oneline" value={v.line ?? ""} onChange={v.onLine} placeholder="Anything you want to remember" style={{"height":"48px","border":"2.5px solid #191323","borderRadius":"14px","padding":"0 14px","fontSize":"15px","background":"#F5EBDD","color":"#191323","outline":"none"}} /></section><div style={{"display":"flex","alignItems":"center","gap":"10px","padding":"12px 14px","border":"2px solid #191323","borderRadius":"16px","background":"#FFDBD6"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg><p style={{"fontSize":"13px","lineHeight":"1.4","flex":"1"}}>Use or cravings are logged privately in the Vault, never here.</p></div></main><div style={{"position":"absolute","left":"0","right":"0","bottom":"0","padding":"14px 20px 22px","background":"linear-gradient(rgba(251,242,228,0), #FBF2E4 30%)"}}><button className="press" onClick={v.save} style={__S(v.saveStyle)}>{v.saveLabel}</button></div></div>
  );
};

export default Component;
