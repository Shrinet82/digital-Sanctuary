/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (PriorityLens.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./PriorityLens.css";

var LENSES = [
  { key: "now", label: "Now", color: "#FFD84D", icon: "M13 2 L4 14 H11 L10 22 L20 9 H13 Z" },
  { key: "schedule", label: "Schedule", color: "#E9DFFD", icon: "M4 6 H20 V20 H4 Z M4 10 H20 M8 3 V7 M16 3 V7" },
  { key: "shrink", label: "Shrink", color: "#CDF3EA", icon: "M4 20 H9 V15 H14 V10 H19 V5" },
  { key: "letgo", label: "Let go", color: "#F5EBDD", icon: "M5 12 C9 6 15 6 19 12 M12 12 V21 M8 17 L12 21 L16 17" }
];
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { draft: "", saved: false, tasks: [
      { text: "[Reply to the landlord]", lens: "now" },
      { text: "[Finish the report draft]", lens: "now" },
      { text: "[Clean the room]", lens: "shrink" },
      { text: "[Plan the weekend]", lens: null }
    ] };
  }
  renderVals() {
    var s = this.state, self = this;
    var now = s.tasks.filter(function (t) { return t.lens === "now"; });
    var top = now.slice(0, 3).map(function (t, i) { return { n: String(i + 1), text: t.text }; });
    return {
      draft: s.draft, onDraft: function (e) { self.setState({ draft: e.target.value }); },
      add: function () { var v = (self.state.draft || "").trim(); if (!v) return; self.setState({ tasks: s.tasks.concat([{ text: v, lens: null }]), draft: "", saved: false }); },
      tasks: s.tasks.map(function (t, i) {
        var lens = LENSES.filter(function (l) { return l.key === t.lens; })[0];
        return { text: t.text,
          card: "background:" + (lens ? lens.color : "#FFFDF8") + ";border:2.5px solid #191323;border-radius:18px;box-shadow:3px 3px 0 #191323;padding:12px;display:flex;flex-direction:column;gap:10px;",
          lenses: LENSES.map(function (l) {
            var on = t.lens === l.key;
            return { label: l.label, icon: l.icon, on: on ? "true" : "false",
              pick: function () { var ts = s.tasks.slice(); ts[i] = { text: t.text, lens: on ? null : l.key }; self.setState({ tasks: ts, saved: false }); },
              style: "min-height:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:2px solid #191323;border-radius:12px;font-size:11.5px;font-weight:700;background:" + (on ? "#191323" : "#FFFDF8") + ";color:" + (on ? "#FFFDF8" : "#191323") + ";" };
          }) };
      }),
      top: top, hasNow: top.length > 0, noNow: top.length === 0,
      overflow: now.length > 3,
      overflowLine: (now.length - 3) + " more marked Now. They'll wait their turn — or try Schedule or Shrink.",
      save: function () { self.setState({ saved: true }); },
      saveLabel: s.saved ? "Saved privately" : "Save this list",
      saveStyle: "height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.saved ? "#CDF3EA" : "#8B5CF6") + ";color:" + (s.saved ? "#191323" : "#FFFDF8") + ";"
    };
  }
}

Component.kind = "priority-lens";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-PriorityLens ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Toolkit" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Priority Lens</div><__A href="/today?urgent=1" aria-label="Help now" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"14px"}}><h1 style={{"fontSize":"30px"}}>Everything urgent? Sort it through one lens.</h1><div style={{"display":"flex","gap":"8px"}}><label htmlFor="task" style={{"position":"absolute","width":"1px","height":"1px","overflow":"hidden"}}>Add a task</label><input id="task" value={(v.draft) ?? ""} onChange={v.onDraft} placeholder="Add one task" style={{"flex":"1","minWidth":"0","height":"50px","border":"2.5px solid #191323","borderRadius":"14px","padding":"0 14px","fontSize":"15px","background":"#FFFDF8","outline":"none"}} /><button className="press" onClick={v.add} style={{"height":"50px","padding":"0 18px","border":"2.5px solid #191323","borderRadius":"14px","background":"#191323","color":"#FFFDF8","boxShadow":"3px 3px 0 #8B5CF6","fontWeight":"700","fontSize":"15px"}}>Add</button></div>{(v.tasks || []).map((t, $index) => (<__F key={$index}><div style={__S(t.card)}><p style={{"fontWeight":"700","fontSize":"16px"}}>{t.text}</p><div style={{"display":"grid","gridTemplateColumns":"repeat(4, minmax(0, 1fr))","gap":"6px"}}>{(t.lenses || []).map((l, $index) => (<__F key={$index}><button onClick={l.pick} aria-pressed={l.on} style={__S(l.style)}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={l.icon}></path></svg><span>{l.label}</span></button></__F>))}</div></div></__F>))}<section style={{"background":"#191323","color":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"5px 5px 0 #FFD84D","padding":"18px","display":"flex","flexDirection":"column","gap":"12px"}}><p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#FFD84D"}}>Your 1-2-3 · three at most, always</p>{(v.hasNow) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"10px"}}>{(v.top || []).map((x, $index) => (<__F key={$index}><div style={{"display":"flex","alignItems":"center","gap":"12px"}}><span style={{"width":"36px","height":"36px","flexShrink":"0","borderRadius":"50%","background":"#FFD84D","color":"#191323","display":"grid","placeItems":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"18px","border":"2px solid #FFFDF8"}}>{x.n}</span><span style={{"fontWeight":"700","fontSize":"16px"}}>{x.text}</span></div></__F>))}</div></>) : null}{(v.noNow) ? (<><p style={{"fontSize":"15px","lineHeight":"1.45","color":"#E9DFFD"}}>{"Mark something \"Now\" and it lands here."}</p></>) : null}{(v.overflow) ? (<><p style={{"fontSize":"13.5px","lineHeight":"1.45","color":"#E9DFFD"}}>{v.overflowLine}</p></>) : null}<__A href="TaskDecomp.dc.html" style={{"color":"#FFD84D","fontWeight":"700","fontSize":"14px"}}>Stuck on #1? Break it down</__A></section><button className="press" onClick={v.save} style={__S(v.saveStyle)}>{v.saveLabel}</button></main></div>
  );
};

export default Component;
