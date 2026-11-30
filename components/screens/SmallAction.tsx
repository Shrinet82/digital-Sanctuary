/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (SmallAction.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./SmallAction.css";

var ACTS = [
  { kind: "Care", text: "Drink a glass of water / brush teeth", color: "#DCE7FB", icon: "M6 4 H18 L16 21 H8 Z M7 9 H17" },
  { kind: "Activate", text: "Step outside for two minutes", color: "#FFEBAE", icon: "M12 8 A4 4 0 1 0 12 16 A4 4 0 1 0 12 8 Z M12 2 V4 M12 20 V22 M4 12 H2 M22 12 H20 M5 5 L6.5 6.5 M17.5 17.5 L19 19 M5 19 L6.5 17.5 M17.5 6.5 L19 5" },
  { kind: "Connect", text: "Send one short message to someone", color: "#CDF3EA", icon: "M4 5 H20 V16 H9 L4 20 Z" },
  { kind: "Achieve", text: "Tidy one small surface", color: "#FFDBD6", icon: "M3 13 H21 M5 13 L7 20 H17 L19 13 M9 13 V9 M15 13 V6" },
  { kind: "Pleasure", text: "Play one song I like", color: "#E9DFFD", icon: "M9 18 V5 L20 3 V16 M9 18 A3 3 0 1 1 6 15 A3 3 0 0 1 9 18 Z M20 16 A3 3 0 1 1 17 13 A3 3 0 0 1 20 16 Z" },
  { kind: "Nourish", text: "Make a warm drink", color: "#F5EBDD", icon: "M5 9 H16 V15 A5 5 0 0 1 11 20 H10 A5 5 0 0 1 5 15 Z M16 11 H18 A2 2 0 0 1 18 15 H16 M9 3 Q10 5 9 7 M12 3 Q13 5 12 7" }
];
var OUTS = [
  ["done", "Done", "Lovely — that's a real win."],
  ["partly", "Partly done", "Partly counts fully. Well done."],
  ["moved", "Moved it", "Moving it is a valid choice, not a failure."],
  ["not_today", "Not today", "Resting is allowed. Tomorrow is open."]
];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { stage: "pick", chosen: "", own: "", out: null }; }
  renderVals() {
    var s = this.state, self = this;
    var o = OUTS.filter(function (x) { return x[0] === s.out; })[0];
    return {
      isPick: s.stage === "pick", isDo: s.stage === "do",
      acts: ACTS.map(function (a) { return { kind: a.kind, text: a.text, icon: a.icon, pick: function () { self.setState({ stage: "do", chosen: a.text, out: null }); },
        style: "display:flex;flex-direction:column;align-items:flex-start;gap:8px;padding:14px;min-height:150px;border:2.5px solid #191323;border-radius:20px;box-shadow:3px 3px 0 #191323;background:" + a.color + ";" }; }),
      own: s.own, onOwn: function (e) { self.setState({ own: e.target.value }); },
      useOwn: function () { var v = (self.state.own || "").trim(); if (v) self.setState({ stage: "do", chosen: v, out: null }); },
      chosen: s.chosen,
      outs: OUTS.map(function (x) { var on = s.out === x[0]; return { label: x[1], on: on ? "true" : "false", pick: function () { self.setState({ out: x[0] }); },
        style: "height:56px;border:2.5px solid #191323;border-radius:16px;font-size:15px;font-weight:700;box-shadow:" + (on ? "3px 3px 0 #191323" : "none") + ";background:" + (on ? "#8B5CF6" : "#FFFDF8") + ";color:" + (on ? "#FFFDF8" : "#191323") + ";" }; }),
      hasOut: !!o, outNote: o ? o[2] : "",
      again: function () { self.setState({ stage: "pick", out: null }); }
    };
  }
}

Component.kind = "one-small-action";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-SmallAction ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Toolkit" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>One Small Action</div><__A href="/today?urgent=1" aria-label="Help now" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"14px"}}>{(v.isPick) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><h1 style={{"fontSize":"32px"}}>Choose one that feels possible.</h1><div style={{"display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"10px"}}>{(v.acts || []).map((a, $index) => (<__F key={$index}><button className="press" onClick={a.pick} style={__S(a.style)}><span style={{"width":"40px","height":"40px","border":"2px solid #191323","borderRadius":"12px","background":"#FFFDF8","display":"grid","placeItems":"center"}}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={a.icon}></path></svg></span><span style={{"fontSize":"11px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em"}}>{a.kind}</span><span style={{"fontSize":"15px","fontWeight":"700","lineHeight":"1.3","textAlign":"left"}}>{a.text}</span></button></__F>))}</div><label htmlFor="own" style={{"fontWeight":"700","fontSize":"15px","marginTop":"4px"}}>Or write your own</label><div style={{"display":"flex","gap":"8px"}}><input id="own" value={(v.own) ?? ""} onChange={v.onOwn} placeholder="e.g. reply to my landlord" style={{"flex":"1","minWidth":"0","height":"50px","border":"2.5px solid #191323","borderRadius":"14px","padding":"0 14px","fontSize":"15px","background":"#FFFDF8","outline":"none"}} /><button className="press" onClick={v.useOwn} style={{"height":"50px","padding":"0 16px","border":"2.5px solid #191323","borderRadius":"14px","background":"#191323","color":"#FFFDF8","fontWeight":"700","fontSize":"15px"}}>Use</button></div></div></>) : null}{(v.isDo) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"16px"}}><p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159"}}>Your one action</p><div style={{"background":"#FFD84D","border":"2.5px solid #191323","borderRadius":"24px","boxShadow":"5px 5px 0 #191323","padding":"22px","minHeight":"150px","display":"flex","alignItems":"flex-end"}}><h1 style={{"fontSize":"32px"}}>{v.chosen}</h1></div><p style={{"fontSize":"15px","color":"#4A4159"}}>Go do it. Come back and tell us how it went — any answer is fine.</p><div style={{"display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"10px"}}>{(v.outs || []).map((o, $index) => (<__F key={$index}><button className="press" onClick={o.pick} aria-pressed={o.on} style={__S(o.style)}>{o.label}</button></__F>))}</div>{(v.hasOut) ? (<><div style={{"background":"#CDF3EA","border":"2.5px solid #191323","borderRadius":"18px","padding":"14px"}}><p style={{"fontSize":"16px","fontWeight":"700"}}>{v.outNote}</p></div></>) : null}<button onClick={v.again} style={{"height":"44px","border":"0","background":"none","fontWeight":"700","fontSize":"14px","color":"#6D3FE0"}}>Pick a different one</button></div></>) : null}</main></div>
  );
};

export default Component;
