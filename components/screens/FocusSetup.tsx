/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (FocusSetup.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./FocusSetup.css";

var ITEMS = [
  { label: "Phone in another room, or on silent and out of reach", color: "#FFDBD6", icon: "M7 3 H17 V21 H7 Z M11 18 H13" },
  { label: "Water or a drink within reach", color: "#DCE7FB", icon: "M6 4 H18 L16 21 H8 Z M7 9 H17" },
  { label: "Just one tab or app open", color: "#E9DFFD", icon: "M3 5 H21 V19 H3 Z M3 9 H21 M7 7 H7.5" },
  { label: "Anything you'll need is already on the desk/table", color: "#FFEBAE", icon: "M3 10 H21 M5 10 V20 M19 10 V20 M8 10 V6 H12 V10" },
  { label: "One-line note of anything distracting you, to deal with later", color: "#CDF3EA", icon: "M5 3 H15 L19 7 V21 H5 Z M8 11 H16 M8 15 H13" }
];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { done: {} }; }
  renderVals() {
    var s = this.state, self = this;
    var n = ITEMS.filter(function (x, i) { return s.done[i]; }).length;
    return {
      segs: ITEMS.map(function (x, i) { return { style: "height:12px;border-radius:999px;border:2px solid #191323;background:" + (i < n ? "#2FC6B0" : "#FFFDF8") + ";" }; }),
      items: ITEMS.map(function (x, i) {
        var on = !!s.done[i];
        return { label: x.label, icon: x.icon, on: on ? "true" : "false", tick: on ? "#191323" : "transparent",
          toggle: function () { var d = Object.assign({}, s.done); d[i] = !on; self.setState({ done: d }); },
          iconBox: "width:46px;height:46px;flex-shrink:0;border:2px solid #191323;border-radius:14px;display:grid;place-items:center;background:" + x.color + ";",
          box: "width:30px;height:30px;flex-shrink:0;border:2.5px solid #191323;border-radius:10px;display:grid;place-items:center;background:" + (on ? "#2FC6B0" : "#FFFDF8") + ";",
          style: "display:flex;align-items:center;gap:12px;padding:10px 12px;border:2.5px solid #191323;border-radius:18px;box-shadow:" + (on ? "none" : "3px 3px 0 #191323") + ";background:" + (on ? "#F5EBDD" : "#FFFDF8") + ";" };
      }),
      goLabel: n ? "Ready — open a Time Container" : "Skip to a Time Container",
      goStyle: "display:flex;align-items:center;justify-content:center;height:56px;margin-top:6px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;text-decoration:none;background:" + (n ? "#8B5CF6" : "#FFFDF8") + ";color:" + (n ? "#FFFDF8" : "#191323") + ";"
    };
  }
}

Component.kind = "focus-setup";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-FocusSetup ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Toolkit" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Focus Setup</div><__A href="/today?urgent=1" aria-label="Help now" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"12px"}}><h1 style={{"fontSize":"32px"}}>Clear the runway first.</h1><p style={{"fontSize":"15px","color":"#4A4159"}}>Remove the friction before you need to fight it. Do as many as you like.</p><div style={{"display":"grid","gridTemplateColumns":"repeat(5, minmax(0, 1fr))","gap":"6px","margin":"4px 0"}}>{(v.segs || []).map((g, $index) => (<__F key={$index}><span style={__S(g.style)}></span></__F>))}</div>{(v.items || []).map((it, $index) => (<__F key={$index}><button className="press" onClick={it.toggle} aria-pressed={it.on} style={__S(it.style)}><span style={__S(it.iconBox)}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={it.icon}></path></svg></span><span style={{"flex":"1","textAlign":"left","fontSize":"15.5px","fontWeight":"700","lineHeight":"1.35"}}>{it.label}</span><span style={__S(it.box)}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={it.tick} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 L10 17 L19 7"></path></svg></span></button></__F>))}<__A className="press" href="TimeContainer.dc.html" style={__S(v.goStyle)}>{v.goLabel}</__A></main></div>
  );
};

export default Component;
