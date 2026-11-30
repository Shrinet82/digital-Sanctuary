/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (SafetyGateway.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./SafetyGateway.css";

var OPTS = [
  { key: "overdose", label: "I think someone has overdosed", color: "#FF6B5E", icon: "M12 3 L22 20 H2 Z M12 10 V14 M12 17 V17.5", em: true,
    body: "Call emergency services now. Stay with them, put them on their side if they're unconscious, and if naloxone is available and you know how to use it, use it. A screen cannot manage an overdose — a person can." },
  { key: "withdrawal", label: "I'm worried about withdrawal", color: "#FFD84D", icon: "M12 3 L22 20 H2 Z M12 10 V14 M12 17 V17.5",
    body: "Stopping alcohol or benzodiazepines suddenly can be medically dangerous — this is a doctor's job, not an app's. Please contact a clinician or urgent care rather than trying to manage it alone." },
  { key: "unsafe", label: "I don't feel safe right now", color: "#E9DFFD", icon: "M12 3 L19 6 V12 C19 16 16 19 12 21 C8 19 5 16 5 12 V6 Z",
    body: "You deserve a person, not a worksheet. The lines below are staffed by trained humans, free and around the clock." },
  { key: "support", label: "I want to find support near me", color: "#CDF3EA", icon: "M12 21 C12 21 5 14 5 9 A7 7 0 0 1 19 9 C19 14 12 21 12 21 Z M12 11 A2 2 0 1 0 12 7 A2 2 0 1 0 12 11 Z",
    body: "Nothing urgent — just looking for treatment, harm-reduction services, or someone to talk to. Tele-MANAS (14416) can point you to services near you, and our step-by-step guide at /help covers who to see and what to bring." },
  { key: "info", label: "I want reliable information", color: "#DCE7FB", icon: "M3 6 C6 5 9 5 12 7 C15 5 18 5 21 6 V19 C18 18 15 18 12 20 C9 18 6 18 3 19 Z M12 7 V20",
    body: "We don't write our own medical guidance. Your doctor and Tele-MANAS (14416) are the most reliable places to ask, and they can point you to trusted information." }
];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { open: null }; }
  renderVals() {
    var s = this.state, self = this;
    return {
      opts: OPTS.map(function (o) {
        var on = s.open === o.key;
        return { label: o.label, body: o.body, icon: o.icon, on: on, callEmergency: !!o.em,
          chev: on ? "M6 15 L12 9 L18 15" : "M6 9 L12 15 L18 9",
          toggle: function () { self.setState({ open: on ? null : o.key }); },
          dot: "width:40px;height:40px;flex-shrink:0;border:2px solid #191323;border-radius:12px;display:grid;place-items:center;background:" + o.color + ";",
          wrap: "border:2.5px solid #191323;border-radius:20px;box-shadow:3px 3px 0 #191323;background:" + (on ? "#FFFDF8" : "#FFFDF8") + ";overflow:hidden;" };
      }),
      lines: (this.props.data && this.props.data.lines || []).map(function (l) { return { name: l.name, note: l.note, num: l.num, tel: String(l.num).split(" ")[0].replace(/[^\d+]/g, "") }; })
    };
  }
}

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.05) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-SafetyGateway ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" style={{"display":"flex","alignItems":"center","gap":"6px","height":"44px","padding":"0 14px","border":"2.5px solid #191323","borderRadius":"999px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"14px","textDecoration":"none","color":"#191323"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6 L18 18 M18 6 L6 18"></path></svg>Leave</__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Safety Gateway</div><div style={{"width":"80px"}}></div></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"12px"}}><p style={{"fontSize":"14px","color":"#4A4159"}}>No gate, no sign-up step. Pick what's closest.</p>{(v.opts || []).map((o, $index) => (<__F key={$index}><div style={__S(o.wrap)}><button onClick={o.toggle} aria-expanded={o.on} style={{"display":"flex","alignItems":"center","gap":"12px","width":"100%","minHeight":"60px","padding":"10px 14px","border":"0","background":"transparent","textAlign":"left"}}><span style={__S(o.dot)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={o.icon}></path></svg></span><span style={{"flex":"1","fontWeight":"700","fontSize":"16px","lineHeight":"1.3"}}>{o.label}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={o.chev}></path></svg></button>{(o.on) ? (<><div style={{"padding":"0 16px 16px","display":"flex","flexDirection":"column","gap":"12px"}}><p style={{"fontSize":"15px","lineHeight":"1.5"}}>{o.body}</p>{(o.callEmergency) ? (<><__A href="#" style={{"display":"flex","alignItems":"center","justifyContent":"center","height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"17px","textDecoration":"none","color":"#191323"}}>Call 112</__A></>) : null}</div></>) : null}</div></__F>))}<h3 style={{"fontSize":"18px","marginTop":"6px"}}>Verified lines · free · 24/7</h3>{(v.lines || []).map((l, $index) => (<__F key={$index}><div style={{"display":"flex","alignItems":"center","gap":"12px","background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"18px","boxShadow":"3px 3px 0 #191323","padding":"10px 10px 10px 16px"}}><div style={{"flex":"1","minWidth":"0"}}><p style={{"fontWeight":"700","fontSize":"15.5px"}}>{l.name}</p><p style={{"fontSize":"12.5px","color":"#4A4159"}}>{l.note}</p></div><__A href="#" style={{"display":"flex","alignItems":"center","height":"44px","padding":"0 14px","border":"2.5px solid #191323","borderRadius":"14px","background":"#E9DFFD","textDecoration":"none","color":"#191323","fontWeight":"700","fontSize":"15px","whiteSpace":"nowrap"}}>{l.num}</__A></div></__F>))}<p style={{"fontSize":"12.5px","color":"#7E7490","lineHeight":"1.4"}}>Every number here was checked against its official source. More regional lines are added as they're verified.</p></main></div>
  );
};

export default Component;
