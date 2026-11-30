/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (GentleRhythm.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./GentleRhythm.css";

var ANCHORS = [
  { label: "One thing after waking", hint: "even just opening a curtain", color: "#FFD84D" },
  { label: "One proper meal", hint: "sitting down, if you can", color: "#FFDBD6" },
  { label: "One moment outside", hint: "a doorway counts", color: "#CDF3EA" },
  { label: "One wind-down thing", hint: "whatever tells your body the day's done", color: "#E9DFFD" }
];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { on: {}, saved: false }; }
  renderVals() {
    var s = this.state, self = this;
    var r = { anchors: ANCHORS.map(function (a, i) {
      var on = !!s.on[i];
      return { label: a.label, hint: a.hint, on: on ? "true" : "false", tick: on ? "#191323" : "transparent",
        toggle: function () { var x = Object.assign({}, s.on); x[i] = !on; self.setState({ on: x, saved: false }); },
        box: "width:30px;height:30px;flex-shrink:0;border:2.5px solid #191323;border-radius:10px;display:grid;place-items:center;background:" + (on ? "#2FC6B0" : "#FFFDF8") + ";",
        style: "display:flex;align-items:center;gap:12px;padding:12px 14px;border:2.5px solid #191323;border-radius:18px;box-shadow:" + (on ? "3px 3px 0 #191323" : "none") + ";background:" + (on ? a.color : "#FFFDF8") + ";" };
    }) };
    ANCHORS.forEach(function (a, i) { r["c" + i] = s.on[i] ? a.color : "#F5EBDD"; r["o" + i] = s.on[i] ? "1" : "0.25"; });
    var n = ANCHORS.filter(function (a, i) { return s.on[i]; }).length;
    r.save = function () { self.setState({ saved: true }); };
    r.saveLabel = s.saved ? "Saved. No penalty either way, tomorrow." : (n ? "Save today's aim" : "Save — even with none picked");
    r.saveStyle = "min-height:56px;padding:0 14px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:15.5px;background:" + (s.saved ? "#CDF3EA" : "#8B5CF6") + ";color:" + (s.saved ? "#191323" : "#FFFDF8") + ";";
    return r;
  }
}

Component.kind = "gentle-rhythm";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-GentleRhythm ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Toolkit" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Gentle Rhythm</div><__A href="/today?urgent=1" aria-label="Help now" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"14px"}}><h1 style={{"fontSize":"32px"}}>Pick a few anchors for today.</h1><p style={{"fontSize":"15px","color":"#4A4159"}}>No times attached. They just give the day a shape.</p><div style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"3px 3px 0 #191323","padding":"10px 6px 4px"}}><svg width="100%" height="118" viewBox="0 0 330 118" role="img" aria-label="Your day, with the anchors you picked"><path d="M18 100 Q165 -30 312 100" fill="none" stroke="#E4D8C6" strokeWidth="3" strokeDasharray="4 6"></path><path d="M6 100 H324" stroke="#191323" strokeWidth="2.5" strokeLinecap="round"></path><circle cx="46" cy="68" r="15" fill={v.c0} stroke="#191323" strokeWidth="2.5"></circle><circle cx="128" cy="30" r="15" fill={v.c1} stroke="#191323" strokeWidth="2.5"></circle><circle cx="206" cy="30" r="15" fill={v.c2} stroke="#191323" strokeWidth="2.5"></circle><circle cx="286" cy="68" r="15" fill={v.c3} stroke="#191323" strokeWidth="2.5"></circle><path d="M46 60 V76 M38 68 H54" stroke="#191323" strokeWidth="2.2" strokeLinecap="round" opacity={v.o0}></path><path d="M121 30 H135 M124 25 V35 M132 25 V35" stroke="#191323" strokeWidth="2.2" strokeLinecap="round" opacity={v.o1}></path><path d="M206 22 V38 M200 28 L206 22 L212 28" stroke="#191323" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={v.o2}></path><path d="M290 60 A9 9 0 1 0 290 76 A7 7 0 1 1 290 60 Z" fill="#191323" opacity={v.o3}></path></svg></div>{(v.anchors || []).map((a, $index) => (<__F key={$index}><button className="press" onClick={a.toggle} aria-pressed={a.on} style={__S(a.style)}><span style={__S(a.box)}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={a.tick} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 L10 17 L19 7"></path></svg></span><span style={{"flex":"1","textAlign":"left","display":"flex","flexDirection":"column","gap":"2px"}}><b style={{"fontSize":"16px"}}>{a.label}</b><span style={{"fontSize":"13px","color":"#4A4159"}}>{a.hint}</span></span></button></__F>))}<button className="press" onClick={v.save} style={__S(v.saveStyle)}>{v.saveLabel}</button></main></div>
  );
};

export default Component;
