/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (BodySettle.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./BodySettle.css";

var GROUPS = [
  { key: "hands", name: "Hands & arms", cue: "Make fists, tense your arms. Hold." },
  { key: "shoulders", name: "Shoulders", cue: "Raise your shoulders toward your ears. Hold." },
  { key: "face", name: "Face", cue: "Scrunch your whole face tight. Hold." },
  { key: "stomach", name: "Stomach", cue: "Tighten your stomach like bracing for a poke. Hold." },
  { key: "legs", name: "Legs", cue: "Press your feet into the floor, tense your legs. Hold." }
];
var HOLD = 5, RELEASE = 8;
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
  constructor(props) { super(props); this.state = { stage: "before", before: null, after: null, g: 0, phase: "tense", left: HOLD, saved: false }; this.t = null; }
  componentWillUnmount() { if (this.t) clearInterval(this.t); }
  run(g) {
    var self = this;
    if (this.t) clearInterval(this.t);
    this.setState({ stage: "body", g: g, phase: "tense", left: HOLD });
    this.t = setInterval(function () {
      var s = self.state, l = s.left - 1;
      if (l > 0) { self.setState({ left: l }); return; }
      if (s.phase === "tense") { self.setState({ phase: "release", left: RELEASE }); return; }
      clearInterval(self.t); self.t = null;
      if (s.g < GROUPS.length - 1) self.run(s.g + 1); else self.setState({ stage: "letgo" });
    }, 1000);
  }
  renderVals() {
    var s = this.state, self = this;
    var grp = GROUPS[s.g];
    var tense = s.phase === "tense";
    var f = {};
    GROUPS.forEach(function (x, i) {
      f[x.key] = i === s.g ? (tense ? "#FFD84D" : "#CDF3EA") : (i < s.g ? "#CDF3EA" : "#FFFDF8");
    });
    var scrunch = s.g === 2 && tense;
    var diff = (s.before || 0) - (s.after || 0);
    return {
      isBefore: s.stage === "before", isBody: s.stage === "body", isLetGo: s.stage === "letgo", isAfter: s.stage === "after",
      scaleB: scale(s.before, function (v) { self.setState({ before: v }); }),
      scaleA: scale(s.after, function (v) { self.setState({ after: v, saved: false }); }),
      start: function () { if (s.before !== null) self.run(0); },
      startStyle: "height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.before === null ? "#F5EBDD" : "#8B5CF6") + ";color:" + (s.before === null ? "#7E7490" : "#FFFDF8") + ";",
      progress: GROUPS.map(function (x, i) { return { style: "height:10px;border-radius:999px;border:2px solid #191323;background:" + (i < s.g ? "#2FC6B0" : (i === s.g ? "#FFD84D" : "#FFFDF8")) + ";" }; }),
      f: f,
      faceLines: scrunch ? "M68 28 L74 32 M92 28 L86 32 M72 42 Q80 38 88 42" : "M70 29 L70 32 M90 29 L90 32 M72 40 Q80 45 88 40",
      figureAria: grp.name + (tense ? ", tensing" : ", releasing"),
      stepOf: (s.g + 1) + " of " + GROUPS.length,
      group: grp,
      phaseWord: tense ? "Tense and hold" : "Let go",
      phasePill: "align-self:flex-start;font-size:13px;font-weight:700;padding:5px 12px;border:2px solid #191323;border-radius:999px;background:" + (tense ? "#FFD84D" : "#CDF3EA") + ";",
      cueText: tense ? grp.cue : "Let it go. Notice how it feels as it loosens.",
      secs: String(s.left),
      cueCard: "background:" + (tense ? "#FFEBAE" : "#CDF3EA") + ";border:2.5px solid #191323;border-radius:22px;box-shadow:3px 3px 0 #191323;padding:16px;display:flex;align-items:center;gap:12px;",
      skip: function () { if (s.g < GROUPS.length - 1) self.run(s.g + 1); else { if (self.t) clearInterval(self.t); self.setState({ stage: "letgo" }); } },
      toAfter: function () { self.setState({ stage: "after" }); },
      hasAfter: s.after !== null, before: String(s.before), after: String(s.after),
      resultLine: diff > 0 ? "Tension down " + diff + "." : "That's okay — some days it takes longer to unwind.",
      save: function () { self.setState({ saved: true }); },
      saveLabel: s.saved ? "Saved privately to your check-ins" : "Save this check",
      saveStyle: "height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.saved ? "#CDF3EA" : "#8B5CF6") + ";color:" + (s.saved ? "#191323" : "#FFFDF8") + ";"
    };
  }
}

Component.kind = "body-settle";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.05) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-BodySettle ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" style={{"display":"flex","alignItems":"center","gap":"6px","height":"44px","padding":"0 14px","border":"2.5px solid #191323","borderRadius":"999px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"14px","textDecoration":"none","color":"#191323"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6 L18 18 M18 6 L6 18"></path></svg>Leave</__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Body Settle</div><__A href="/today?urgent=1" aria-label="Open your Safety Net" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#E9DFFD","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"16px"}}>{(v.isBefore) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"16px"}}><span style={{"alignSelf":"flex-start","fontSize":"12px","fontWeight":"700","padding":"4px 11px","border":"2px solid #191323","borderRadius":"999px","background":"#CDF3EA"}}>Progressive muscle release · 5 groups</span><h1 style={{"fontSize":"32px"}}>Before we start — how tense does your body feel?</h1><div style={{"display":"grid","gridTemplateColumns":"repeat(6, minmax(0, 1fr))","gap":"8px"}}>{(v.scaleB || []).map((n, $index) => (<__F key={$index}><button onClick={n.pick} aria-pressed={n.on} style={__S(n.style)}>{n.v}</button></__F>))}</div><div style={{"display":"flex","fontSize":"12.5px","fontWeight":"700","color":"#7E7490"}}><span style={{"flex":"1"}}>0 · Loose</span><span>10 · Very tense</span></div><button onClick={v.start} style={__S(v.startStyle)}>Start</button><p style={{"fontSize":"13px","color":"#7E7490","textAlign":"center"}}>Nothing is saved unless you choose to save it.</p></div></>) : null}{(v.isBody) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><div style={{"display":"grid","gridTemplateColumns":"repeat(5, minmax(0, 1fr))","gap":"5px"}}>{(v.progress || []).map((p, $index) => (<__F key={$index}><span style={__S(p.style)}></span></__F>))}</div><div style={{"display":"flex","gap":"14px","alignItems":"center"}}><svg width="150" height="206" viewBox="0 0 160 220" role="img" aria-label={v.figureAria} style={{"flexShrink":"0"}}><path className="part" d="M46 70 L30 128 L40 132 L54 82 Z M114 70 L130 128 L120 132 L106 82 Z M28 138 A7 7 0 1 0 42 138 A7 7 0 1 0 28 138 Z M118 138 A7 7 0 1 0 132 138 A7 7 0 1 0 118 138 Z" fill={v.f.hands} stroke="#191323" strokeWidth="2.5" strokeLinejoin="round"></path><path className="part" d="M58 142 L54 208 L72 208 L78 146 Z M102 142 L106 208 L88 208 L82 146 Z" fill={v.f.legs} stroke="#191323" strokeWidth="2.5" strokeLinejoin="round"></path><path className="part" d="M52 80 Q80 72 108 80 L104 140 Q80 148 56 140 Z" fill={v.f.stomach} stroke="#191323" strokeWidth="2.5" strokeLinejoin="round"></path><path className="part" d="M44 66 Q80 52 116 66 L114 82 Q80 70 46 82 Z" fill={v.f.shoulders} stroke="#191323" strokeWidth="2.5" strokeLinejoin="round"></path><path className="part" d="M58 32 A22 22 0 1 0 102 32 A22 22 0 1 0 58 32 Z" fill={v.f.face} stroke="#191323" strokeWidth="2.5"></path><path d={v.faceLines} fill="none" stroke="#191323" strokeWidth="2.5" strokeLinecap="round"></path></svg><div style={{"flex":"1","display":"flex","flexDirection":"column","gap":"6px"}}><p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159"}}>{v.stepOf}</p><h2 style={{"fontSize":"26px"}}>{v.group.name}</h2><span style={__S(v.phasePill)}>{v.phaseWord}</span></div></div><div style={__S(v.cueCard)}><p style={{"fontSize":"18px","lineHeight":"1.45","fontWeight":"500","flex":"1"}}>{v.cueText}</p><span style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"40px","minWidth":"48px","textAlign":"right"}}>{v.secs}</span></div><button onClick={v.skip} style={{"height":"48px","border":"2px solid #191323","borderRadius":"14px","background":"transparent","fontWeight":"700","fontSize":"14px","color":"#4A4159"}}>Skip this one</button></div></>) : null}{(v.isLetGo) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"18px","paddingTop":"12px"}}><h1 style={{"fontSize":"34px"}}>Now let it all go.</h1><div style={{"background":"#CDF3EA","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"3px 3px 0 #191323","padding":"18px","display":"flex","flexDirection":"column","gap":"10px"}}><p style={{"fontSize":"18px","lineHeight":"1.45"}}>Shake out your hands, drop your shoulders, unclench your jaw.</p><p style={{"fontSize":"16px","lineHeight":"1.45","color":"#4A4159"}}>Notice the difference between tense and loose.</p></div><button onClick={v.toAfter} style={{"height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}>I've let it go</button></div></>) : null}{(v.isAfter) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"16px"}}><h1 style={{"fontSize":"32px"}}>How tense does your body feel now?</h1><div style={{"display":"grid","gridTemplateColumns":"repeat(6, minmax(0, 1fr))","gap":"8px"}}>{(v.scaleA || []).map((n, $index) => (<__F key={$index}><button onClick={n.pick} aria-pressed={n.on} style={__S(n.style)}>{n.v}</button></__F>))}</div><div style={{"display":"flex","fontSize":"12.5px","fontWeight":"700","color":"#7E7490"}}><span style={{"flex":"1"}}>0 · Loose</span><span>10 · Very tense</span></div>{(v.hasAfter) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"12px"}}><div style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"20px","boxShadow":"3px 3px 0 #191323","padding":"16px","display":"flex","alignItems":"center","gap":"16px"}}><div style={{"display":"flex","alignItems":"center","gap":"8px","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"30px"}}><span>{v.before}</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 H19 M13 6 L19 12 L13 18"></path></svg><span>{v.after}</span></div><p style={{"fontSize":"14.5px","lineHeight":"1.45","flex":"1"}}>{v.resultLine}</p></div><button onClick={v.save} style={__S(v.saveStyle)}>{v.saveLabel}</button><__A href="Toolkit.dc.html" style={{"textAlign":"center","fontWeight":"700","fontSize":"15px","padding":"8px"}}>Done, don't save</__A></div></>) : null}</div></>) : null}</main></div>
  );
};

export default Component;
