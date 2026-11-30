/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (VaultConsent.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./VaultConsent.css";
import { setVaultConsent } from "@/app/actions";

var POINTS = [
  { title: "Locked at the database, not just the screen", body: "Until you turn this on, these records literally cannot be read — not by the app, not by us.", color: "#E9DFFD", icon: "M5 11 H19 V21 H5 Z M8 11 V8 A4 4 0 0 1 16 8 V11" },
  { title: "Never mixed into your general patterns", body: "This data stays out of your insights and trends unless you choose otherwise.", color: "#CDF3EA", icon: "M3 12 H9 M15 12 H21 M12 3 V21" },
  { title: "You can switch it off again", body: "Turning it off hides everything immediately. Your entries are kept, not destroyed, so you can turn it back on later — or delete them for good.", color: "#FFEBAE", icon: "M9 14 L4 9 L9 4 M4 9 H15 A5 5 0 0 1 15 19 H11" },
  { title: "No goal is judged here", body: "Reducing, using more safely, stopping, reconnecting with care, or just reading — all equally valid.", color: "#FFDBD6", icon: "M12 4 V20 M6 20 H18 M4 8 H20 M4 8 L2 14 H6 Z M20 8 L18 14 H22 Z" }
];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { on: !!(props.data || {}).vaultOn }; }
  renderVals() {
    var s = this.state, self = this;
    return {
      off: !s.on, on: s.on,
      points: POINTS.map(function (p) { return { title: p.title, body: p.body, icon: p.icon, box: "width:40px;height:40px;flex-shrink:0;border:2px solid #191323;border-radius:12px;display:grid;place-items:center;background:" + p.color + ";" }; }),
      turnOn: function () { setVaultConsent(true).then(function (r) { if (r.ok) self.setState({ on: true }); }); },
      turnOff: function () { setVaultConsent(false).then(function (r) { if (r.ok) self.setState({ on: false }); }); }
    };
  }
}

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-VaultConsent ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="You.dc.html" aria-label="Back" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>The Vault</div><__A href="SafetyGateway.dc.html" aria-label="Need urgent help?" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"12px"}}>{(v.off) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"12px"}}><div style={{"alignSelf":"center","width":"120px","height":"120px","border":"2.5px solid #191323","borderRadius":"30px","background":"#FFDBD6","boxShadow":"5px 5px 0 #191323","display":"grid","placeItems":"center"}}><svg width="74" height="74" viewBox="0 0 74 74" aria-hidden="true"><circle cx="37" cy="37" r="30" fill="#FFFDF8" stroke="#191323" strokeWidth="3"></circle><circle cx="37" cy="37" r="9" fill="#FFD84D" stroke="#191323" strokeWidth="3"></circle><path d="M37 7 V20 M37 54 V67 M7 37 H20 M54 37 H67" stroke="#191323" strokeWidth="3" strokeLinecap="round"></path></svg></div><h1 style={{"fontSize":"32px","textAlign":"center"}}>This part is kept apart.</h1>{(v.points || []).map((p, $index) => (<__F key={$index}><div style={{"display":"flex","gap":"12px","background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"18px","padding":"12px 14px"}}><span style={__S(p.box)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={p.icon}></path></svg></span><div style={{"flex":"1","display":"flex","flexDirection":"column","gap":"3px"}}><b style={{"fontSize":"15px","lineHeight":"1.3"}}>{p.title}</b><p style={{"fontSize":"13.5px","lineHeight":"1.45","color":"#4A4159"}}>{p.body}</p></div></div></__F>))}<p style={{"fontSize":"13.5px","fontWeight":"700","textAlign":"center"}}>This is not treatment or medical advice.</p><button className="press" onClick={v.turnOn} style={{"height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}>I understand — turn this on</button><__A href="You.dc.html" style={{"textAlign":"center","fontWeight":"700","fontSize":"15px","padding":"6px"}}>Not now</__A></div></>) : null}{(v.on) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px","paddingTop":"24px"}}><h1 style={{"fontSize":"32px"}}>The Vault is on.</h1><p style={{"fontSize":"15px","color":"#4A4159","lineHeight":"1.5"}}>{"Its tools are in the Toolkit under \"Substance use\". Nothing from here shows up on Today or in your patterns unless you choose."}</p><__A className="press" href="TriggerMap.dc.html" style={{"display":"flex","alignItems":"center","justifyContent":"center","height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFDBD6","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px","textDecoration":"none","color":"#191323"}}>Start with your Trigger & Support Map</__A><button onClick={v.turnOff} style={{"height":"48px","border":"2px solid #191323","borderRadius":"14px","background":"transparent","fontWeight":"700","fontSize":"14.5px"}}>Switch the Vault off</button><p style={{"fontSize":"13px","color":"#7E7490","lineHeight":"1.45"}}>Switching off hides everything immediately. Your entries are kept, not destroyed.</p></div></>) : null}</main></div>
  );
};

export default Component;
