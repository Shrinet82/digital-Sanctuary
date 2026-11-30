/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (ValuesAction.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./ValuesAction.css";

var VALUES = [
  { label: "Connection", color: "#CDF3EA", icon: "M8 11 A3.5 3.5 0 1 0 8 4 A3.5 3.5 0 1 0 8 11 Z M16 11 A3.5 3.5 0 1 0 16 4 A3.5 3.5 0 1 0 16 11 Z M2 20 C2.5 16 5 14 8 14 C10 14 11.3 14.8 12 16 C12.7 14.8 14 14 16 14 C19 14 21.5 16 22 20", steps: ["Send one “thinking of you” message","Sit somewhere people are, for five minutes","Reply properly to one person"] },
  { label: "Health", color: "#DCE7FB", icon: "M12 21 C5 16 3 12 3 8.5 A4.5 4.5 0 0 1 12 6 A4.5 4.5 0 0 1 21 8.5 C21 12 19 16 12 21 Z M7 12 H10 L11 9 L13 15 L14 12 H17", steps: ["Drink a full glass of water","Step outside for two minutes","Stretch anything for sixty seconds"] },
  { label: "Creativity", color: "#E9DFFD", icon: "M4 20 L8 19 L19 8 L16 5 L5 16 Z M14 7 L17 10", steps: ["Doodle for three minutes, badly","Save one idea to a note","Rearrange one small corner"] },
  { label: "Learning", color: "#FFEBAE", icon: "M3 6 C6 5 9 5 12 7 C15 5 18 5 21 6 V19 C18 18 15 18 12 20 C9 18 6 18 3 19 Z M12 7 V20", steps: ["Read one paragraph of anything","Watch one short explainer","Ask one question out loud"] },
  { label: "Kindness", color: "#FFDBD6", icon: "M4 12 C4 8 8 6 12 9 C16 6 20 8 20 12 C20 16 16 19 12 21 C8 19 4 16 4 12 Z", steps: ["Thank one person, specifically","Do a two-minute favour nobody asked for","Rest without earning it first"] },
  { label: "Nature", color: "#CDF3EA", icon: "M12 21 V11 M12 11 C7 11 5 7 6 3 C10 3 12 6 12 11 Z M12 14 C16 14 18 11 18 8 C15 8 12 10 12 14 Z", steps: ["Look at the sky for a full minute","Touch one plant, tree, or patch of grass","Open a window and just listen"] }
];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { v: null, step: null, out: null }; }
  renderVals() {
    var s = this.state, self = this;
    var cur = s.v === null ? VALUES[0] : VALUES[s.v];
    var btn = function (on, bg) { return "height:56px;border:2.5px solid #191323;border-radius:16px;font-size:15.5px;font-weight:700;box-shadow:" + (on ? "3px 3px 0 #191323" : "none") + ";background:" + (on ? bg : "#FFFDF8") + ";"; };
    return {
      isValue: s.v === null, isStep: s.v !== null,
      values: VALUES.map(function (v, i) { return { label: v.label, icon: v.icon, pick: function () { self.setState({ v: i, step: null, out: null }); },
        style: "height:110px;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;padding:14px;border:2.5px solid #191323;border-radius:20px;box-shadow:3px 3px 0 #191323;background:" + v.color + ";" }; }),
      cur: cur,
      pill: "align-self:flex-start;font-size:13px;font-weight:700;padding:5px 12px;border:2px solid #191323;border-radius:999px;background:" + cur.color + ";",
      steps: cur.steps.map(function (t, i) { var on = s.step === i; return { text: t, on: on ? "true" : "false", pick: function () { self.setState({ step: i, out: null }); },
        style: "min-height:64px;padding:12px 16px;text-align:left;border:2.5px solid #191323;border-radius:18px;font-size:16px;font-weight:700;line-height:1.3;box-shadow:" + (on ? "5px 5px 0 #191323" : "3px 3px 0 #191323") + ";background:" + (on ? cur.color : "#FFFDF8") + ";" }; }),
      hasStep: s.step !== null,
      markDone: function () { self.setState({ out: "done" }); }, markNot: function () { self.setState({ out: "not" }); },
      doneStyle: btn(s.out === "done", "#2FC6B0"), notStyle: btn(s.out === "not", "#E9DFFD"),
      hasOut: s.out !== null,
      outLine: s.out === "done" ? "A step toward something that matters to you. Saved." : "That's fine. It'll be here another day.",
      back: function () { self.setState({ v: null, step: null, out: null }); }
    };
  }
}

Component.kind = "values-to-action";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-ValuesAction ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Toolkit" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Values to Action</div><__A href="/today?urgent=1" aria-label="Help now" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"14px"}}>{(v.isValue) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><h1 style={{"fontSize":"32px"}}>Not what you should do — what matters to you?</h1><div style={{"display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"10px"}}>{(v.values || []).map((v, $index) => (<__F key={$index}><button className="press" onClick={v.pick} style={__S(v.style)}><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={v.icon}></path></svg><span style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"20px"}}>{v.label}</span></button></__F>))}</div></div></>) : null}{(v.isStep) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><span style={__S(v.pill)}>{v.cur.label}</span><h1 style={{"fontSize":"30px"}}>One tiny, voluntary step toward it.</h1>{(v.steps || []).map((st, $index) => (<__F key={$index}><button className="press" onClick={st.pick} aria-pressed={st.on} style={__S(st.style)}>{st.text}</button></__F>))}{(v.hasStep) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"10px","marginTop":"6px"}}><p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159"}}>Your step</p><div style={{"display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"10px"}}><button className="press" onClick={v.markDone} style={__S(v.doneStyle)}>I did it</button><button className="press" onClick={v.markNot} style={__S(v.notStyle)}>Not today</button></div>{(v.hasOut) ? (<><div style={{"background":"#CDF3EA","border":"2.5px solid #191323","borderRadius":"18px","padding":"14px"}}><p style={{"fontSize":"16px","fontWeight":"700"}}>{v.outLine}</p></div></>) : null}</div></>) : null}<button onClick={v.back} style={{"height":"44px","border":"0","background":"none","fontWeight":"700","fontSize":"14px","color":"#6D3FE0"}}>Choose a different value</button></div></>) : null}</main></div>
  );
};

export default Component;
