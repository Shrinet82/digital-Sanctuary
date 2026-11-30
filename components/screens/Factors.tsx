/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (Factors.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./Factors.css";

var F = [
  { key: "sleep_hours", label: "Sleep", kind: "hours", help: "Roughly how many hours — a guess is fine.", min: 0, max: 12 },
  { key: "sleep_quality", label: "Sleep quality", kind: "scale", help: "How rested did you feel?" },
  { key: "movement", label: "Movement", kind: "scale", help: "Any movement counts — a walk to the kitchen is movement." },
  { key: "outside", label: "Time outside", kind: "scale", help: "Even standing by an open door." },
  { key: "social", label: "Contact with people", kind: "scale", help: "However much felt right for you today." },
  { key: "meds_taken", label: "Medication", kind: "yesno", help: "Only if this is relevant to you." },
  { key: "ate_regularly", label: "Ate regularly", kind: "yesno", help: "" },
  { key: "pain", label: "Physical discomfort", kind: "scale", help: "Pain, tension, or feeling unwell." }
];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { on: { sleep_hours: true, movement: true, meds_taken: true }, v: { sleep_hours: 7, movement: 5 }, saved: false }; }
  renderVals() {
    var s = this.state, self = this;
    var setV = function (k, x) { var v = Object.assign({}, s.v); v[k] = x; self.setState({ v: v, saved: false }); };
    var yn = function (on) { return "min-width:56px;height:44px;border:2.5px solid #191323;border-radius:12px;font-weight:700;font-size:14px;background:" + (on ? "#2FC6B0" : "#FFFDF8") + ";"; };
    var active = F.filter(function (f) { return s.on[f.key]; });
    return {
      picker: F.map(function (f) { var on = !!s.on[f.key]; return { label: f.label, on: on ? "true" : "false",
        toggle: function () { var o = Object.assign({}, s.on); o[f.key] = !on; self.setState({ on: o }); },
        style: "min-height:44px;padding:0 14px;border:2.5px solid #191323;border-radius:999px;font-size:14px;font-weight:700;box-shadow:" + (on ? "3px 3px 0 #191323" : "none") + ";background:" + (on ? "#CDF3EA" : "#FFFDF8") + ";" }; }),
      hasAny: active.length > 0,
      rows: active.map(function (f) {
        var max = f.max !== undefined ? f.max : 10, min = f.min || 0;
        var val = s.v[f.key] !== undefined ? s.v[f.key] : (f.kind === "yesno" ? null : Math.round((max - min) / 2));
        return { label: f.label, help: f.help || "Yes or no is enough.",
          isNum: f.kind !== "yesno", isYesNo: f.kind === "yesno", isScale: f.kind === "scale",
          display: f.kind === "hours" ? val + "h" : String(val) + "/10",
          dec: function () { setV(f.key, Math.max(min, val - 1)); }, inc: function () { setV(f.key, Math.min(max, val + 1)); },
          bar: "display:block;height:100%;width:" + (val / max * 100) + "%;background:#8B5CF6;",
          yOn: val === true ? "true" : "false", nOn: val === false ? "true" : "false",
          yes: function () { setV(f.key, true); }, no: function () { setV(f.key, false); },
          yStyle: yn(val === true), nStyle: yn(val === false) };
      }),
      save: function () { self.setState({ saved: true }); },
      saveLabel: s.saved ? "Saved for today" : "Save today",
      saveStyle: "height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.saved ? "#CDF3EA" : "#8B5CF6") + ";color:" + (s.saved ? "#191323" : "#FFFDF8") + ";"
    };
  }
}

Component.kind = "factors";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-Factors ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="You.dc.html" aria-label="Back" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Keep an eye on</div><div style={{"width":"44px"}}></div></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"12px"}}><h1 style={{"fontSize":"28px"}}>What would you like to keep an eye on?</h1><p style={{"fontSize":"14px","color":"#4A4159"}}>Nothing is tracked unless you turn it on. Tracking everything is its own kind of burden.</p><div style={{"display":"flex","flexWrap":"wrap","gap":"8px"}}>{(v.picker || []).map((f, $index) => (<__F key={$index}><button className="press" onClick={f.toggle} aria-pressed={f.on} style={__S(f.style)}>{f.label}</button></__F>))}</div>{(v.hasAny) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"10px","marginTop":"6px"}}><h3 style={{"fontSize":"20px"}}>Today</h3>{(v.rows || []).map((r, $index) => (<__F key={$index}><div style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"18px","boxShadow":"3px 3px 0 #191323","padding":"12px 14px","display":"flex","flexDirection":"column","gap":"8px"}}><div style={{"display":"flex","alignItems":"center","gap":"10px"}}><div style={{"flex":"1"}}><b style={{"fontSize":"16px"}}>{r.label}</b><p style={{"fontSize":"12.5px","color":"#4A4159","marginTop":"2px"}}>{r.help}</p></div>{(r.isNum) ? (<><div style={{"display":"flex","alignItems":"center","gap":"6px"}}><button onClick={r.dec} aria-label="Less" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"12px","background":"#F5EBDD","fontWeight":"800","fontSize":"20px"}}>−</button><span style={{"minWidth":"48px","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"22px"}}>{r.display}</span><button onClick={r.inc} aria-label="More" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"12px","background":"#F5EBDD","fontWeight":"800","fontSize":"20px"}}>+</button></div></>) : null}{(r.isYesNo) ? (<><div style={{"display":"flex","gap":"6px"}}><button onClick={r.yes} aria-pressed={r.yOn} style={__S(r.yStyle)}>Yes</button><button onClick={r.no} aria-pressed={r.nOn} style={__S(r.nStyle)}>No</button></div></>) : null}</div>{(r.isScale) ? (<><div style={{"height":"10px","border":"2px solid #191323","borderRadius":"999px","background":"#F5EBDD","overflow":"hidden"}}><span style={__S(r.bar)}></span></div></>) : null}</div></__F>))}<button className="press" onClick={v.save} style={__S(v.saveStyle)}>{v.saveLabel}</button><p style={{"fontSize":"12.5px","color":"#7E7490"}}>These show up in Patterns only as things that turn up together with your moods — never as causes.</p></div></>) : null}</main></div>
  );
};

export default Component;
