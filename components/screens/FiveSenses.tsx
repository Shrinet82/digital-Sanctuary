/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (FiveSenses.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./FiveSenses.css";

var SENSES = [
  { count: 5, verb: "see", color: "#CDF3EA", prompt: "Name 5 things you can see around you.", icon: "M2 12 C5 6.5 8.5 4.5 12 4.5 C15.5 4.5 19 6.5 22 12 C19 17.5 15.5 19.5 12 19.5 C8.5 19.5 5 17.5 2 12 Z M12 15.5 A3.5 3.5 0 1 0 12 8.5 A3.5 3.5 0 1 0 12 15.5 Z" },
  { count: 4, verb: "feel", color: "#FFEBAE", prompt: "Name 4 things you can feel — texture, temperature, weight.", icon: "M7 11 V5.5 A1.5 1.5 0 0 1 10 5.5 V10 M10 9.5 V4 A1.5 1.5 0 0 1 13 4 V10 M13 9.5 V5 A1.5 1.5 0 0 1 16 5 V11 M16 9 A1.5 1.5 0 0 1 19 9 V14 C19 18 16.5 21 12.5 21 C9.5 21 7.5 19.5 6 17 L3.8 13 A1.5 1.5 0 0 1 6.4 11.6 L7 12.5" },
  { count: 3, verb: "hear", color: "#E9DFFD", prompt: "Name 3 things you can hear right now.", icon: "M4 10 V14 H7 L12 18 V6 L7 10 Z M15.5 9 C16.8 10.5 16.8 13.5 15.5 15 M18.5 6.5 C21 9.5 21 14.5 18.5 17.5" },
  { count: 2, verb: "smell", color: "#DCE7FB", prompt: "Name 2 things you can smell.", icon: "M6 20 C4 16 8 14 6 10 C4 6 7 4 7 4 M12 20 C10 16 14 14 12 10 C10 6 13 4 13 4 M18 20 C16 16 20 14 18 10 C16 6 19 4 19 4" },
  { count: 1, verb: "taste", color: "#FFDBD6", prompt: "Name 1 thing you can taste, or notice in your mouth.", icon: "M12 3 C12 3 5.5 10.5 5.5 14.5 A6.5 6.5 0 0 0 18.5 14.5 C18.5 10.5 12 3 12 3 Z" }
];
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
  constructor(props) { super(props); this.state = { stage: "before", before: null, after: null, i: 0, taps: 0, saved: false }; }
  renderVals() {
    var s = this.state, self = this;
    var cur = SENSES[s.i];
    var done = s.taps >= cur.count;
    var dots = [];
    for (var k = 0; k < cur.count; k++) (function (k) {
      var on = k < s.taps;
      dots.push({ on: on ? "true" : "false", aria: "Thing " + (k + 1), tick: on ? "#191323" : "transparent",
        tap: function () { self.setState({ taps: on ? k : k + 1 }); },
        style: "width:56px;height:56px;border-radius:50%;border:2.5px solid #191323;display:grid;place-items:center;box-shadow:" + (on ? "3px 3px 0 #191323" : "none") + ";background:" + (on ? cur.color : "#FFFDF8") + ";" });
    })(k);
    var diff = (s.before || 0) - (s.after || 0);
    var last = s.i === SENSES.length - 1;
    return {
      isBefore: s.stage === "before", isSense: s.stage === "sense", isAfter: s.stage === "after",
      scaleB: scale(s.before, function (v) { self.setState({ before: v }); }),
      scaleA: scale(s.after, function (v) { self.setState({ after: v, saved: false }); }),
      start: function () { if (s.before !== null) self.setState({ stage: "sense", i: 0, taps: 0 }); },
      startStyle: "height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.before === null ? "#F5EBDD" : "#8B5CF6") + ";color:" + (s.before === null ? "#7E7490" : "#FFFDF8") + ";",
      rail: SENSES.map(function (x, j) {
        var state = j < s.i ? "done" : (j === s.i ? "now" : "later");
        return { n: String(x.count), style: "height:40px;display:grid;place-items:center;border:2px solid " + (state === "later" ? "#C9BCA8" : "#191323") + ";border-radius:12px;font-family:'Bricolage Grotesque',sans-serif;font-weight:800;font-size:17px;background:" + (state === "done" ? "#191323" : (state === "now" ? x.color : "transparent")) + ";color:" + (state === "done" ? "#FFFDF8" : (state === "later" ? "#C9BCA8" : "#191323")) + ";" };
      }),
      cur: cur,
      card: "background:" + cur.color + ";border:2.5px solid #191323;border-radius:24px;box-shadow:5px 5px 0 #191323;padding:20px;display:flex;flex-direction:column;gap:14px;",
      dots: dots,
      next: function () { if (last) self.setState({ stage: "after" }); else self.setState({ i: s.i + 1, taps: 0 }); },
      nextLabel: last ? "Got it" : "Got them",
      nextStyle: "height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (done ? "#8B5CF6" : "#FFFDF8") + ";color:" + (done ? "#FFFDF8" : "#191323") + ";",
      hasAfter: s.after !== null, before: String(s.before), after: String(s.after),
      resultLine: diff > 0 ? "Down " + diff + "." : "That's okay — you still did it.",
      save: function () { self.setState({ saved: true }); },
      saveLabel: s.saved ? "Saved privately to your check-ins" : "Save this check",
      saveStyle: "height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.saved ? "#CDF3EA" : "#8B5CF6") + ";color:" + (s.saved ? "#191323" : "#FFFDF8") + ";"
    };
  }
}

Component.kind = "five-senses";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.05) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-FiveSenses ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" style={{"display":"flex","alignItems":"center","gap":"6px","height":"44px","padding":"0 14px","border":"2.5px solid #191323","borderRadius":"999px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"14px","textDecoration":"none","color":"#191323"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6 L18 18 M18 6 L6 18"></path></svg>Leave</__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>5-4-3-2-1</div><__A href="/today?urgent=1" aria-label="Open your Safety Net" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#E9DFFD","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"16px"}}>{(v.isBefore) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"16px"}}><span style={{"alignSelf":"flex-start","fontSize":"12px","fontWeight":"700","padding":"4px 11px","border":"2px solid #191323","borderRadius":"999px","background":"#CDF3EA"}}>Sensory countdown</span><h1 style={{"fontSize":"32px"}}>Before we start — how intense does it feel?</h1><div style={{"display":"grid","gridTemplateColumns":"repeat(6, minmax(0, 1fr))","gap":"8px"}}>{(v.scaleB || []).map((n, $index) => (<__F key={$index}><button onClick={n.pick} aria-pressed={n.on} style={__S(n.style)}>{n.v}</button></__F>))}</div><div style={{"display":"flex","fontSize":"12.5px","fontWeight":"700","color":"#7E7490"}}><span style={{"flex":"1"}}>0 · Calm</span><span>10 · Very intense</span></div><button onClick={v.start} style={__S(v.startStyle)}>Start</button><p style={{"fontSize":"13px","color":"#7E7490","textAlign":"center"}}>Nothing is saved unless you choose to save it.</p></div></>) : null}{(v.isSense) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"18px"}}><div style={{"display":"grid","gridTemplateColumns":"repeat(5, minmax(0, 1fr))","gap":"6px"}}>{(v.rail || []).map((r, $index) => (<__F key={$index}><span style={__S(r.style)}>{r.n}</span></__F>))}</div><div style={__S(v.card)}><div style={{"display":"flex","alignItems":"center","gap":"14px"}}><span style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"84px","lineHeight":"0.9"}}>{v.cur.count}</span><span style={{"width":"64px","height":"64px","border":"2.5px solid #191323","borderRadius":"20px","background":"#FFFDF8","display":"grid","placeItems":"center"}}><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={v.cur.icon}></path></svg></span><span style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"28px"}}>{v.cur.verb}</span></div><p style={{"fontSize":"19px","lineHeight":"1.4","fontWeight":"500"}}>{v.cur.prompt}</p></div><p style={{"fontSize":"14px","color":"#4A4159"}}>Say them out loud or just to yourself — nothing to type here. Tap a circle for each one.</p><div style={{"display":"flex","justifyContent":"center","gap":"12px","flexWrap":"wrap"}}>{(v.dots || []).map((d, $index) => (<__F key={$index}><button className="tap" onClick={d.tap} aria-label={d.aria} aria-pressed={d.on} style={__S(d.style)}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={d.tick} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 L10 17 L19 7"></path></svg></button></__F>))}</div><button onClick={v.next} style={__S(v.nextStyle)}>{v.nextLabel}</button></div></>) : null}{(v.isAfter) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"16px"}}><h1 style={{"fontSize":"32px"}}>How intense does it feel now?</h1><div style={{"display":"grid","gridTemplateColumns":"repeat(6, minmax(0, 1fr))","gap":"8px"}}>{(v.scaleA || []).map((n, $index) => (<__F key={$index}><button onClick={n.pick} aria-pressed={n.on} style={__S(n.style)}>{n.v}</button></__F>))}</div><div style={{"display":"flex","fontSize":"12.5px","fontWeight":"700","color":"#7E7490"}}><span style={{"flex":"1"}}>0 · Calm</span><span>10 · Very intense</span></div>{(v.hasAfter) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"12px"}}><div style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"20px","boxShadow":"3px 3px 0 #191323","padding":"16px","display":"flex","alignItems":"center","gap":"16px"}}><div style={{"display":"flex","alignItems":"center","gap":"8px","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"30px"}}><span>{v.before}</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 H19 M13 6 L19 12 L13 18"></path></svg><span>{v.after}</span></div><p style={{"fontSize":"14.5px","lineHeight":"1.45","flex":"1"}}>{v.resultLine}</p></div><button onClick={v.save} style={__S(v.saveStyle)}>{v.saveLabel}</button><__A href="Toolkit.dc.html" style={{"textAlign":"center","fontWeight":"700","fontSize":"15px","padding":"8px"}}>Done, don't save</__A></div></>) : null}</div></>) : null}</main></div>
  );
};

export default Component;
