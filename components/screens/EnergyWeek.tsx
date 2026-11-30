/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (EnergyWeek.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./EnergyWeek.css";

var DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
var BLOCKS = {
  routine: { label: "Routine", color: "#DCE7FB", icon: "M4 6 H20 V20 H4 Z M4 10 H20" },
  care: { label: "Care", color: "#FFEBAE", icon: "M12 21 C5 16 3 12 3 8.5 A4.5 4.5 0 0 1 12 6 A4.5 4.5 0 0 1 21 8.5 C21 12 19 16 12 21 Z" },
  pleasure: { label: "Pleasure", color: "#E9DFFD", icon: "M12 3 L14.5 9.5 L21 12 L14.5 14.5 L12 21 L9.5 14.5 L3 12 L9.5 9.5 Z" },
  connect: { label: "Connect", color: "#CDF3EA", icon: "M4 5 H20 V16 H9 L4 20 Z" },
  rest: { label: "Rest", color: "#F5EBDD", icon: "M20 14.5 A8.5 8.5 0 1 1 9.5 4 A7 7 0 0 0 20 14.5 Z" }
};
var ORDER = ["routine","care","pleasure","connect","rest"];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { brush: "rest", week: ["routine", "", "rest", "connect", "", "pleasure", "rest"], saved: false }; }
  renderVals() {
    var s = this.state, self = this;
    return {
      palette: ORDER.map(function (k) { var b = BLOCKS[k], on = s.brush === k;
        return { label: b.label, icon: b.icon, on: on ? "true" : "false", pick: function () { self.setState({ brush: k }); },
          style: "display:flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border:2.5px solid #191323;border-radius:999px;font-size:14px;font-weight:700;box-shadow:" + (on ? "3px 3px 0 #191323" : "none") + ";background:" + b.color + ";outline:" + (on ? "2.5px solid #8B5CF6" : "none") + ";outline-offset:2px;" }; }),
      days: DAYS.map(function (d, i) {
        var k = s.week[i], b = BLOCKS[k];
        return { day: d, label: b ? b.label : "Empty — that's fine", icon: b ? b.icon : "M0 0",
          aria: d + ": " + (b ? b.label : "empty"),
          place: function () { var w = s.week.slice(); w[i] = (w[i] === s.brush) ? "" : s.brush; self.setState({ week: w, saved: false }); },
          style: "display:flex;align-items:center;gap:10px;min-height:54px;padding:0 16px;border:" + (b ? "2.5px solid #191323" : "2.5px dashed #C9BCA8") + ";border-radius:16px;box-shadow:" + (b ? "3px 3px 0 #191323" : "none") + ";background:" + (b ? b.color : "transparent") + ";color:" + (b ? "#191323" : "#7E7490") + ";" };
      }),
      save: function () { self.setState({ saved: true }); },
      saveLabel: s.saved ? "Saved. Move or drop anything later — no penalty." : "Save this week",
      saveStyle: "min-height:56px;margin-top:4px;padding:0 14px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:15.5px;background:" + (s.saved ? "#CDF3EA" : "#8B5CF6") + ";color:" + (s.saved ? "#191323" : "#FFFDF8") + ";"
    };
  }
}

Component.kind = "energy-aware-week";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-EnergyWeek ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Toolkit" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Energy-Aware Week</div><__A href="/today?urgent=1" aria-label="Help now" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"12px"}}><h1 style={{"fontSize":"30px"}}>A week planned from your real capacity.</h1><p style={{"fontSize":"14.5px","color":"#4A4159"}}>Pick a kind of block, then tap a day to place it. Tap again to clear. An empty day is a valid day.</p><div style={{"display":"flex","flexWrap":"wrap","gap":"8px"}}>{(v.palette || []).map((p, $index) => (<__F key={$index}><button className="press" onClick={p.pick} aria-pressed={p.on} style={__S(p.style)}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={p.icon}></path></svg>{p.label}</button></__F>))}</div><div style={{"display":"flex","flexDirection":"column","gap":"8px","marginTop":"4px"}}>{(v.days || []).map((d, $index) => (<__F key={$index}><button onClick={d.place} aria-label={d.aria} style={__S(d.style)}><span style={{"width":"46px","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px","textAlign":"left"}}>{d.day}</span><span style={{"flex":"1","display":"flex","alignItems":"center","gap":"8px","fontWeight":"700","fontSize":"15px"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d.icon}></path></svg>{d.label}</span></button></__F>))}</div><button className="press" onClick={v.save} style={__S(v.saveStyle)}>{v.saveLabel}</button></main></div>
  );
};

export default Component;
