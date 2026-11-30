/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (GroundSettle.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./GroundSettle.css";

var TIMING = { "in": 4000, "hold": 2000, "out": 6000 };
var PH = { "in": ["Breathe in, slowly…", "In"], "hold": ["Hold…", "Hold"], "out": ["Breathe out, longer…", "Out"] };
var NEXT = { "in": "hold", "hold": "out", "out": "in" };
function scale(sel, pick) {
  var out = [];
  for (var v = 0; v <= 10; v++) (function (v) {
    var on = sel === v;
    var tint = v <= 3 ? "#CDF3EA" : (v <= 6 ? "#FFEBAE" : "#E9DFFD");
    out.push({ v: String(v), on: on ? "true" : "false", pick: function () { pick(v); },
      style: "height:48px;border:2.5px solid #191323;border-radius:14px;font-family:'Bricolage Grotesque',sans-serif;font-weight:800;font-size:18px;box-shadow:" + (on ? "3px 3px 0 #191323" : "none") + ";background:" + (on ? "#8B5CF6" : tint) + ";color:" + (on ? "#FFFDF8" : "#191323") + ";" });
  })(v);
  return out;
}
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { stage: "before", before: null, after: null, phase: "in", saved: false }; this.t = null; }
  componentWillUnmount() { if (this.t) clearTimeout(this.t); }
  cycle(p) {
    var self = this;
    this.setState({ phase: p });
    this.t = setTimeout(function () { if (self.state.stage === "breathe") self.cycle(NEXT[p]); }, TIMING[p]);
  }
  renderVals() {
    var s = this.state, self = this;
    var big = s.phase === "in" || s.phase === "hold";
    var diff = (s.before || 0) - (s.after || 0);
    return {
      isBefore: s.stage === "before", isBreathe: s.stage === "breathe", isAfter: s.stage === "after",
      scaleB: scale(s.before, function (v) { self.setState({ before: v }); }),
      scaleA: scale(s.after, function (v) { self.setState({ after: v, saved: false }); }),
      start: function () { if (s.before === null) return; self.setState({ stage: "breathe" }); self.cycle("in"); },
      startStyle: "height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.before === null ? "#F5EBDD" : "#8B5CF6") + ";color:" + (s.before === null ? "#7E7490" : "#FFFDF8") + ";",
      circle: "width:180px;height:180px;border-radius:50%;border:2.5px solid #191323;background:#CDF3EA;box-shadow:5px 5px 0 #191323;display:grid;place-items:center;transition-duration:" + TIMING[s.phase] + "ms;transform:scale(" + (big ? "1.38" : "1") + ");",
      word: PH[s.phase][1], label: PH[s.phase][0],
      phaseDots: ["in", "hold", "out"].map(function (p) {
        var on = p === s.phase;
        return { t: (p === "in" ? "4" : (p === "hold" ? "2" : "6")) + "s", style: "font-size:12px;font-weight:700;padding:4px 10px;border:2px solid #191323;border-radius:999px;background:" + (on ? "#191323" : "#FFFDF8") + ";color:" + (on ? "#FFFDF8" : "#191323") + ";" };
      }),
      enough: function () { if (self.t) clearTimeout(self.t); self.setState({ stage: "after" }); },
      hasAfter: s.after !== null,
      before: String(s.before), after: String(s.after),
      resultLine: diff > 0 ? "Down " + diff + ". That counts." : "That's okay — some days settle slower. You showed up, and that matters.",
      save: function () { self.setState({ saved: true }); },
      saveLabel: s.saved ? "Saved privately to your check-ins" : "Save this check",
      saveStyle: "height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.saved ? "#CDF3EA" : "#8B5CF6") + ";color:" + (s.saved ? "#191323" : "#FFFDF8") + ";"
    };
  }
}

Component.kind = "ground-and-settle";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.05) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-GroundSettle ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" style={{"display":"flex","alignItems":"center","gap":"6px","height":"44px","padding":"0 14px","border":"2.5px solid #191323","borderRadius":"999px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"14px","textDecoration":"none","color":"#191323"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6 L18 18 M18 6 L6 18"></path></svg>Leave</__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Ground & Settle</div><__A href="/today?urgent=1" aria-label="Open your Safety Net" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#E9DFFD","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"16px"}}>{(v.isBefore) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"16px"}}><span style={{"alignSelf":"flex-start","fontSize":"12px","fontWeight":"700","padding":"4px 11px","border":"2px solid #191323","borderRadius":"999px","background":"#CDF3EA"}}>Paced breathing · in 4, hold 2, out 6</span><h1 style={{"fontSize":"32px"}}>Before we start — how intense does it feel?</h1><div style={{"display":"grid","gridTemplateColumns":"repeat(6, minmax(0, 1fr))","gap":"8px"}}>{(v.scaleB || []).map((n, $index) => (<__F key={$index}><button onClick={n.pick} aria-pressed={n.on} style={__S(n.style)}>{n.v}</button></__F>))}</div><div style={{"display":"flex","fontSize":"12.5px","fontWeight":"700","color":"#7E7490"}}><span style={{"flex":"1"}}>0 · Calm</span><span>10 · Very intense</span></div><button onClick={v.start} style={__S(v.startStyle)}>Start breathing</button><__A href="Toolkit.dc.html" style={{"textAlign":"center","fontWeight":"700","fontSize":"15px","padding":"8px"}}>Not now</__A><p style={{"fontSize":"13px","color":"#7E7490","textAlign":"center"}}>Nothing is saved unless you choose to save it.</p></div></>) : null}{(v.isBreathe) ? (<><div style={{"display":"flex","flexDirection":"column","alignItems":"center","gap":"22px","paddingTop":"12px"}}><p style={{"fontSize":"15px","color":"#4A4159","textAlign":"center"}}>Follow the circle. Leave whenever you like.</p><div style={{"width":"290px","height":"290px","display":"grid","placeItems":"center","position":"relative"}}><div style={{"position":"absolute","width":"280px","height":"280px","borderRadius":"50%","border":"2.5px dashed #C9BCA8"}}></div><div className="breath" style={__S(v.circle)}><span style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"30px"}}>{v.word}</span></div></div><h2 style={{"fontSize":"24px","textAlign":"center"}}>{v.label}</h2><div style={{"display":"flex","gap":"6px"}}>{(v.phaseDots || []).map((p, $index) => (<__F key={$index}><span style={__S(p.style)}>{p.t}</span></__F>))}</div><button onClick={v.enough} style={{"height":"56px","padding":"0 26px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFD84D","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}>That's enough for now</button></div></>) : null}{(v.isAfter) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"16px"}}><h1 style={{"fontSize":"32px"}}>How intense does it feel now?</h1><div style={{"display":"grid","gridTemplateColumns":"repeat(6, minmax(0, 1fr))","gap":"8px"}}>{(v.scaleA || []).map((n, $index) => (<__F key={$index}><button onClick={n.pick} aria-pressed={n.on} style={__S(n.style)}>{n.v}</button></__F>))}</div><div style={{"display":"flex","fontSize":"12.5px","fontWeight":"700","color":"#7E7490"}}><span style={{"flex":"1"}}>0 · Calm</span><span>10 · Very intense</span></div>{(v.hasAfter) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"12px"}}><div style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"20px","boxShadow":"3px 3px 0 #191323","padding":"16px","display":"flex","alignItems":"center","gap":"16px"}}><div style={{"display":"flex","alignItems":"center","gap":"8px","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"30px"}}><span>{v.before}</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 H19 M13 6 L19 12 L13 18"></path></svg><span>{v.after}</span></div><p style={{"fontSize":"14.5px","lineHeight":"1.45","flex":"1"}}>{v.resultLine}</p></div><button onClick={v.save} style={__S(v.saveStyle)}>{v.saveLabel}</button><__A href="Toolkit.dc.html" style={{"textAlign":"center","fontWeight":"700","fontSize":"15px","padding":"8px"}}>Done, don't save</__A></div></>) : null}</div></>) : null}</main></div>
  );
};

export default Component;
