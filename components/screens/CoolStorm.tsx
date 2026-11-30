/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (CoolStorm.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./CoolStorm.css";

var DUR = { breathe: 30, move: 20 };
var RAIN = {
  breathe: "M84 126 L78 148 M108 126 L102 152 M132 126 L126 150 M156 126 L150 152 M180 126 L174 146 M96 156 L90 174 M144 158 L138 176",
  move: "M108 126 L104 142 M140 126 L136 144 M168 126 L164 140",
  release: "M0 0"
};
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
  constructor(props) { super(props); this.state = { stage: "before", before: null, after: null, left: 0, saved: false }; this.t = null; }
  componentWillUnmount() { if (this.t) clearInterval(this.t); }
  go(stage) {
    var self = this;
    if (this.t) clearInterval(this.t);
    this.setState({ stage: stage, left: DUR[stage] || 0 });
    if (!DUR[stage]) return;
    this.t = setInterval(function () {
      var l = self.state.left - 1;
      if (l > 0) self.setState({ left: l });
      else { clearInterval(self.t); self.t = null; self.go(self.state.stage === "breathe" ? "move" : "release"); }
    }, 1000);
  }
  renderVals() {
    var s = this.state, self = this;
    var st = s.stage;
    var order = ["breathe", "move", "release"];
    var idx = order.indexOf(st);
    var card = st === "breathe"
      ? ["Slow your breathing", "In for 4, hold for 2, out for 6. Let the exhale be longer than the in-breath."]
      : (st === "move" ? ["Move, slowly", "Roll your shoulders, shake out your hands, sway gently side to side. Nothing sharp, nothing fast."]
      : ["Release", "One more long exhale. Let your shoulders drop with it."]);
    var diff = (s.before || 0) - (s.after || 0);
    return {
      isBefore: st === "before", inStages: idx !== -1, isAfter: st === "after",
      isRelease: st === "release", timed: st === "breathe" || st === "move",
      scaleB: scale(s.before, function (v) { self.setState({ before: v }); }),
      scaleA: scale(s.after, function (v) { self.setState({ after: v, saved: false }); }),
      start: function () { if (s.before !== null) self.go("breathe"); },
      startStyle: "height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.before === null ? "#F5EBDD" : "#8B5CF6") + ";color:" + (s.before === null ? "#7E7490" : "#FFFDF8") + ";",
      stages: ["Breathe", "Move", "Release"].map(function (t, i) {
        var state = i < idx ? "done" : (i === idx ? "now" : "later");
        return { t: t, style: "flex:1;height:40px;display:grid;place-items:center;border:2px solid " + (state === "later" ? "#C9BCA8" : "#191323") + ";border-radius:12px;font-weight:700;font-size:14px;background:" + (state === "done" ? "#191323" : (state === "now" ? "#CDF3EA" : "transparent")) + ";color:" + (state === "done" ? "#FFFDF8" : (state === "later" ? "#A89C88" : "#191323")) + ";" };
      }),
      cloud: st === "breathe" ? "#A79BC0" : (st === "move" ? "#C9C1DB" : "#E3DCEB"),
      mouth: st === "breathe" ? "M114 98 Q130 90 146 98" : (st === "move" ? "M116 96 L144 96" : "M114 94 Q130 104 146 94"),
      rain: RAIN[st] || "M0 0",
      bolt: st === "breathe" ? "M196 120 L184 146 L194 146 L186 170 L206 138 L196 138 L204 120 Z" : "M0 0",
      stormAria: st === "release" ? "The cloud is calm" : "A storm cloud, calming",
      secsLabel: st === "release" ? "" : s.left + "s",
      cardTitle: card[0], cardBody: card[1],
      skip: function () { self.go(st === "breathe" ? "move" : "release"); },
      toAfter: function () { self.setState({ stage: "after" }); },
      hasAfter: s.after !== null, before: String(s.before), after: String(s.after),
      resultLine: diff > 0 ? "It moved down " + diff + "." : "Storms don't always pass on schedule — you still rode part of it out.",
      save: function () { self.setState({ saved: true }); },
      saveLabel: s.saved ? "Saved privately to your check-ins" : "Save this check",
      saveStyle: "height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.saved ? "#CDF3EA" : "#8B5CF6") + ";color:" + (s.saved ? "#191323" : "#FFFDF8") + ";"
    };
  }
}

Component.kind = "cool-the-storm";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.05) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-CoolStorm ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" style={{"display":"flex","alignItems":"center","gap":"6px","height":"44px","padding":"0 14px","border":"2.5px solid #191323","borderRadius":"999px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"14px","textDecoration":"none","color":"#191323"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6 L18 18 M18 6 L6 18"></path></svg>Leave</__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Cool the Storm</div><__A href="/today?urgent=1" aria-label="Open your Safety Net" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#E9DFFD","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"16px"}}>{(v.isBefore) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"16px"}}><span style={{"alignSelf":"flex-start","fontSize":"12px","fontWeight":"700","padding":"4px 11px","border":"2px solid #191323","borderRadius":"999px","background":"#CDF3EA"}}>Breathe · move · release — no physical shock, ever</span><h1 style={{"fontSize":"32px"}}>How big is the storm right now?</h1><div style={{"display":"grid","gridTemplateColumns":"repeat(6, minmax(0, 1fr))","gap":"8px"}}>{(v.scaleB || []).map((n, $index) => (<__F key={$index}><button onClick={n.pick} aria-pressed={n.on} style={__S(n.style)}>{n.v}</button></__F>))}</div><div style={{"display":"flex","fontSize":"12.5px","fontWeight":"700","color":"#7E7490"}}><span style={{"flex":"1"}}>0 · Calm</span><span>10 · Overwhelming</span></div><button onClick={v.start} style={__S(v.startStyle)}>Start</button><p style={{"fontSize":"13px","color":"#7E7490","textAlign":"center"}}>Nothing is saved unless you choose to save it.</p></div></>) : null}{(v.inStages) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"16px"}}><div style={{"display":"flex","alignItems":"center","gap":"6px"}}>{(v.stages || []).map((st, $index) => (<__F key={$index}><span style={__S(st.style)}>{st.t}</span></__F>))}</div><div style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"24px","boxShadow":"5px 5px 0 #191323","height":"250px","position":"relative","overflow":"hidden","display":"grid","placeItems":"center"}}><svg width="260" height="210" viewBox="0 0 260 210" role="img" aria-label={v.stormAria}><g className="drift"><path d="M70 110 H190 A32 32 0 0 0 184 47 A44 44 0 0 0 100 54 A30 30 0 0 0 70 110 Z" fill={v.cloud} stroke="#191323" strokeWidth="3" strokeLinejoin="round"></path><path d="M104 80 L104 84 M156 80 L156 84" stroke="#191323" strokeWidth="6" strokeLinecap="round"></path><path d={v.mouth} fill="none" stroke="#191323" strokeWidth="4" strokeLinecap="round"></path></g><path d={v.rain} fill="none" stroke="#5B8DEF" strokeWidth="4" strokeLinecap="round"></path><path d={v.bolt} fill="#FFD84D" stroke="#191323" strokeWidth="2.5" strokeLinejoin="round"></path><path d="M20 190 Q50 178 80 190 T140 190 T200 190 T260 190" fill="none" stroke="#2FC6B0" strokeWidth="4" strokeLinecap="round"></path></svg><span style={{"position":"absolute","right":"14px","top":"12px","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"34px"}}>{v.secsLabel}</span></div><div style={{"background":"#CDF3EA","border":"2.5px solid #191323","borderRadius":"22px","padding":"16px","display":"flex","flexDirection":"column","gap":"8px"}}><h2 style={{"fontSize":"24px"}}>{v.cardTitle}</h2><p style={{"fontSize":"17px","lineHeight":"1.45"}}>{v.cardBody}</p></div>{(v.isRelease) ? (<><button onClick={v.toAfter} style={{"height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}>Done</button></>) : null}{(v.timed) ? (<><button onClick={v.skip} style={{"height":"48px","border":"2px solid #191323","borderRadius":"14px","background":"transparent","fontWeight":"700","fontSize":"14px","color":"#4A4159"}}>Skip ahead</button></>) : null}</div></>) : null}{(v.isAfter) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"16px"}}><h1 style={{"fontSize":"32px"}}>How big is the storm now?</h1><div style={{"display":"grid","gridTemplateColumns":"repeat(6, minmax(0, 1fr))","gap":"8px"}}>{(v.scaleA || []).map((n, $index) => (<__F key={$index}><button onClick={n.pick} aria-pressed={n.on} style={__S(n.style)}>{n.v}</button></__F>))}</div><div style={{"display":"flex","fontSize":"12.5px","fontWeight":"700","color":"#7E7490"}}><span style={{"flex":"1"}}>0 · Calm</span><span>10 · Overwhelming</span></div>{(v.hasAfter) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"12px"}}><div style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"20px","boxShadow":"3px 3px 0 #191323","padding":"16px","display":"flex","alignItems":"center","gap":"16px"}}><div style={{"display":"flex","alignItems":"center","gap":"8px","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"30px"}}><span>{v.before}</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 H19 M13 6 L19 12 L13 18"></path></svg><span>{v.after}</span></div><p style={{"fontSize":"14.5px","lineHeight":"1.45","flex":"1"}}>{v.resultLine}</p></div><button onClick={v.save} style={__S(v.saveStyle)}>{v.saveLabel}</button><__A href="Toolkit.dc.html" style={{"textAlign":"center","fontWeight":"700","fontSize":"15px","padding":"8px"}}>Done, don't save</__A></div></>) : null}</div></>) : null}</main></div>
  );
};

export default Component;
