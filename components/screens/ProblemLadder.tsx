/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (ProblemLadder.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./ProblemLadder.css";

var STEPS = [
  { key: "whole", label: "The whole thing", q: "What's the whole thing that feels like too much?", ph: "e.g. the whole tax situation", color: "#E9DFFD" },
  { key: "piece", label: "One piece of it", q: "What's one piece of it?", ph: "e.g. finding last year's documents", color: "#FFEBAE" },
  { key: "move", label: "One doable move", q: "What's one move on that piece you could do today?", ph: "e.g. open the folder where documents might be", color: "#CDF3EA" }
];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { i: 0, vals: {}, draft: "", saved: false }; }
  renderVals() {
    var s = this.state, self = this;
    var done = s.i >= STEPS.length;
    var cur = STEPS[Math.min(s.i, 2)];
    var ok = (s.draft || "").trim().length > 0;
    return {
      rungs: STEPS.map(function (x, j) {
        var v = s.vals[x.key], active = j === s.i;
        return { label: x.label, text: v || (active ? "…" : ""),
          textStyle: "font-family:'Bricolage Grotesque',sans-serif;font-weight:800;font-size:" + (j === 2 ? "19px" : "17px") + ";line-height:1.25;min-height:22px;",
          style: "margin:0 " + (j * 10) + "px;padding:12px 14px;border:2.5px " + (v || active ? "solid" : "dashed") + " " + (v || active ? "#191323" : "#C9BCA8") + ";border-radius:16px;box-shadow:" + (v ? "3px 3px 0 #191323" : "none") + ";background:" + (v || active ? x.color : "#FBF2E4") + ";" };
      }),
      editing: !done, isDone: done,
      q: cur.q, ph: cur.ph, draft: s.draft,
      onDraft: function (e) { self.setState({ draft: e.target.value }); },
      next: function () { var v = (self.state.draft || "").trim(); if (!v) return; var vals = Object.assign({}, s.vals); vals[cur.key] = v; self.setState({ vals: vals, i: s.i + 1, draft: "" }); },
      nextLabel: s.i === 2 ? "That's my move" : "Down a rung",
      nextStyle: "height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (ok ? "#8B5CF6" : "#F5EBDD") + ";color:" + (ok ? "#FFFDF8" : "#7E7490") + ";",
      save: function () { self.setState({ saved: true }); },
      saveLabel: s.saved ? "Saved privately" : "Save this",
      saveStyle: "height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.saved ? "#CDF3EA" : "#8B5CF6") + ";color:" + (s.saved ? "#191323" : "#FFFDF8") + ";"
    };
  }
}

Component.kind = "problem-ladder";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-ProblemLadder ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Toolkit" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Problem Ladder</div><__A href="/today?urgent=1" aria-label="Help now" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"14px"}}><span style={{"alignSelf":"flex-start","fontSize":"12px","fontWeight":"700","padding":"4px 11px","border":"2px solid #191323","borderRadius":"999px","background":"#E9DFFD"}}>from vague dread to one move</span><div style={{"position":"relative","padding":"0 22px"}}><div style={{"position":"absolute","left":"22px","top":"0","bottom":"0","width":"10px","background":"#FFD84D","border":"2.5px solid #191323","borderRadius":"6px"}}></div><div style={{"position":"absolute","right":"22px","top":"0","bottom":"0","width":"10px","background":"#FFD84D","border":"2.5px solid #191323","borderRadius":"6px"}}></div><div style={{"position":"relative","display":"flex","flexDirection":"column","gap":"18px","padding":"16px 0"}}>{(v.rungs || []).map((r, $index) => (<__F key={$index}><div style={__S(r.style)}><p style={{"fontSize":"11px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159"}}>{r.label}</p><p style={__S(r.textStyle)}>{r.text}</p></div></__F>))}</div></div>{(v.editing) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"10px"}}><label htmlFor="rung" style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"21px"}}>{v.q}</label><input id="rung" value={(v.draft) ?? ""} onChange={v.onDraft} placeholder={v.ph} style={{"height":"52px","border":"2.5px solid #191323","borderRadius":"14px","padding":"0 14px","fontSize":"15px","background":"#FFFDF8","outline":"none"}} /><button className="press" onClick={v.next} style={__S(v.nextStyle)}>{v.nextLabel}</button></div></>) : null}{(v.isDone) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"10px"}}><h2 style={{"fontSize":"24px"}}>One move. That's all for now.</h2><button className="press" onClick={v.save} style={__S(v.saveStyle)}>{v.saveLabel}</button><__A href="TimeContainer.dc.html" style={{"textAlign":"center","fontWeight":"700","fontSize":"15px","padding":"6px"}}>Do it now in a Time Container</__A></div></>) : null}</main></div>
  );
};

export default Component;
