/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (Blocking.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./Blocking.css";

var OPTS = [
  { label: "I don't know where to start", title: "Task Decomposer", href: "TaskDecomp.dc.html", color: "#FFD84D", icon: "M4 20 H9 V15 H14 V10 H19 V5", why: "Not knowing where to start usually means the task needs breaking into a smaller first move." },
  { label: "It's too big — everything feels urgent", title: "Priority Lens", href: "PriorityLens.dc.html", color: "#FFDBD6", icon: "M11 18 A7 7 0 1 0 11 4 A7 7 0 1 0 11 18 Z M16 16 L21 21", why: "When everything feels urgent, sorting through one lens cuts it down to a list of three." },
  { label: "I know what to do but can't make myself", title: "Time Container", href: "TimeContainer.dc.html", color: "#E9DFFD", icon: "M12 21 A8 8 0 1 0 12 5 A8 8 0 1 0 12 21 Z M12 9 V13 L15 15 M9 2 H15", why: "A visible container with a soft start often lowers the cost of beginning more than willpower does." },
  { label: "I have no energy for this today", title: "Energy-Aware Week", href: "EnergyWeek.dc.html", color: "#CDF3EA", icon: "M3 8 H19 V16 H3 Z M19 11 H21 V13 H19 M6 11 V13", why: "Worth planning from your real capacity today, rather than pushing through on an empty tank." }
];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { sel: null }; }
  renderVals() {
    var s = this.state, self = this;
    var p = s.sel === null ? OPTS[0] : OPTS[s.sel];
    return {
      opts: OPTS.map(function (o, i) {
        var on = s.sel === i;
        return { label: o.label, icon: o.icon, on: on ? "true" : "false", pick: function () { self.setState({ sel: i }); },
          iconBox: "width:46px;height:46px;flex-shrink:0;border:2px solid #191323;border-radius:14px;display:grid;place-items:center;background:" + o.color + ";",
          style: "display:flex;align-items:center;gap:14px;padding:12px 14px;border:2.5px solid #191323;border-radius:20px;box-shadow:" + (on ? "5px 5px 0 #191323" : "3px 3px 0 #191323") + ";background:" + (on ? o.color : "#FFFDF8") + ";" };
      }),
      hasPick: s.sel !== null, pick: p
    };
  }
}

Component.kind = "whats-blocking-me";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-Blocking ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Toolkit" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>What's Blocking Me?</div><__A href="/today?urgent=1" aria-label="Help now" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"14px"}}><span style={{"alignSelf":"flex-start","fontSize":"12px","fontWeight":"700","padding":"4px 11px","border":"2px solid #191323","borderRadius":"999px","background":"#FFD84D"}}>Can't start · the entry point</span><h1 style={{"fontSize":"34px"}}>What's in the way, right now?</h1><p style={{"fontSize":"15px","color":"#4A4159"}}>Pick the one that sounds most like it. You'll go straight to the tool built for it.</p>{(v.opts || []).map((o, $index) => (<__F key={$index}><button className="press" onClick={o.pick} aria-pressed={o.on} style={__S(o.style)}><span style={__S(o.iconBox)}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={o.icon}></path></svg></span><span style={{"flex":"1","textAlign":"left","fontSize":"16.5px","fontWeight":"700","lineHeight":"1.3"}}>{o.label}</span></button></__F>))}{(v.hasPick) ? (<><section style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"5px 5px 0 #191323","padding":"18px","display":"flex","flexDirection":"column","gap":"12px","marginTop":"4px"}}><p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159"}}>Go to</p><h2 style={{"fontSize":"26px"}}>{v.pick.title}</h2><div style={{"background":"#FFEBAE","border":"2px solid #191323","borderRadius":"14px","padding":"12px 14px"}}><p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","marginBottom":"4px"}}>Why this</p><p style={{"fontSize":"14.5px","lineHeight":"1.45"}}>{v.pick.why}</p></div><__A className="press" href={v.pick.href} style={{"display":"flex","alignItems":"center","justifyContent":"center","gap":"8px","height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px","textDecoration":"none"}}>{"Open "}{v.pick.title}</__A></section></>) : null}</main></div>
  );
};

export default Component;
