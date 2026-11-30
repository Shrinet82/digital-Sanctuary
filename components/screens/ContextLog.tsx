/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (ContextLog.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./ContextLog.css";

var FIELDS = [
  { id: "setting", label: "Setting", ph: "e.g. at home, alone", quick: ["Home", "Out", "Work", "Travelling"] },
  { id: "mood", label: "Mood beforehand", ph: "e.g. flat, restless", quick: ["Flat", "Restless", "Low", "Okay"] },
  { id: "who", label: "Who was around", ph: "e.g. alone, with a friend", quick: ["Alone", "Friends", "Family", "Strangers"] }
];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { v: { setting: "", mood: "", who: "" }, saved: false, recent: (props.data && props.data.recent) || [] }; }
  renderVals() {
    var s = this.state, self = this;
    var setV = function (k, val) { var v = Object.assign({}, s.v); v[k] = val; self.setState({ v: v, saved: false }); };
    return {
      fields: FIELDS.map(function (f) {
        return { id: f.id, label: f.label, ph: f.ph, value: s.v[f.id],
          onChange: function (e) { setV(f.id, e.target.value); },
          quick: f.quick.map(function (q) { var on = (s.v[f.id] || "").toLowerCase() === q.toLowerCase();
            return { t: q, pick: function () { setV(f.id, q); }, style: "min-height:36px;padding:0 12px;border:2px solid #191323;border-radius:999px;font-size:13px;font-weight:700;background:" + (on ? "#FFDBD6" : "#FFFDF8") + ";" }; }) };
      }),
      save: function () {
        var parts = [s.v.setting, s.v.mood, s.v.who].filter(function (x) { return (x || "").trim(); });
        if (!parts.length) return;
        self.entryId = undefined; self.persist("context-log", { v: s.v }); self.setState({ saved: true, recent: [{ when: "Just now", text: parts.join(" · ") }].concat(s.recent), v: { setting: "", mood: "", who: "" } });
      },
      saveLabel: s.saved ? "Saved privately to your vault" : "Save entry",
      saveStyle: "height:56px;margin-top:2px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.saved ? "#CDF3EA" : "#8B5CF6") + ";color:" + (s.saved ? "#191323" : "#FFFDF8") + ";",
      recent: s.recent
    };
  }
}

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-ContextLog ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Vault" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Context Log</div><__A href="SafetyGateway.dc.html" aria-label="Urgent help" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"12px"}}><div style={{"display":"flex","alignItems":"center","gap":"10px","padding":"10px 14px","border":"2px solid #191323","borderRadius":"16px","background":"#FFDBD6"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg><p style={{"fontSize":"13px","lineHeight":"1.4","flex":"1"}}>Private to your vault. Setting, mood and company only — never what, how much, or where from.</p></div><h1 style={{"fontSize":"28px"}}>A quick, private note.</h1>{(v.fields || []).map((f, $index) => (<__F key={$index}><div style={{"display":"flex","flexDirection":"column","gap":"6px"}}><label htmlFor={f.id} style={{"fontWeight":"700","fontSize":"15px"}}>{f.label}</label><div style={{"display":"flex","flexWrap":"wrap","gap":"6px"}}>{(f.quick || []).map((q, $index) => (<__F key={$index}><button onClick={q.pick} style={__S(q.style)}>{q.t}</button></__F>))}</div><input id={f.id} value={(f.value) ?? ""} onChange={f.onChange} placeholder={f.ph} style={{"height":"48px","border":"2.5px solid #191323","borderRadius":"14px","padding":"0 14px","fontSize":"15px","background":"#FFFDF8","outline":"none"}} /></div></__F>))}<label htmlFor="note" style={{"fontWeight":"700","fontSize":"15px"}}>{"Anything else "}<span style={{"fontWeight":"500","color":"#7E7490"}}>(optional)</span></label><input id="note" style={{"height":"48px","border":"2.5px solid #191323","borderRadius":"14px","padding":"0 14px","fontSize":"15px","background":"#FFFDF8","outline":"none"}} /><button className="press" onClick={v.save} style={__S(v.saveStyle)}>{v.saveLabel}</button><h3 style={{"fontSize":"18px","marginTop":"6px"}}>Recent entries</h3>{(v.recent || []).map((r, $index) => (<__F key={$index}><div style={{"background":"#FFFDF8","border":"2px solid #191323","borderRadius":"16px","padding":"12px 14px","display":"flex","flexDirection":"column","gap":"4px"}}><p style={{"fontSize":"12px","fontWeight":"700","color":"#4A4159"}}>{r.when}</p><p style={{"fontSize":"14.5px"}}>{r.text}</p></div></__F>))}</main></div>
  );
};

export default Component;
