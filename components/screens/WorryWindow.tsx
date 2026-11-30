/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (WorryWindow.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./WorryWindow.css";

var TIMES = [["hour","In about an hour"],["evening","This evening"],["tomorrow","Tomorrow morning"],["ledger","I'll just check my Ledger"]];
var REFOCUS = [
  "Notice three things you can see from where you're sitting.",
  "Unclench your jaw and drop your shoulders, on purpose.",
  "Name one thing that's going fine right now, even something small.",
  "Take five slower breaths than your last five.",
  "Look at something far away for ten seconds, then something close.",
  "Stretch your hands open, then close them slowly. Repeat twice.",
  "Notice the temperature of the air on your skin.",
  "Say one kind thing to yourself, the way you'd say it to a friend."
];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { worry: "", when: null, parked: false }; }
  renderVals() {
    var s = this.state, self = this;
    var t = TIMES.filter(function (x) { return x[0] === s.when; })[0];
    var key = "2026-10-11", h = 0; for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    return {
      isSet: !s.parked, isParked: s.parked,
      worry: s.worry, onWorry: function (e) { self.setState({ worry: e.target.value }); },
      times: TIMES.map(function (x) { var on = s.when === x[0];
        return { label: x[1], on: on ? "true" : "false", pick: function () { self.setState({ when: x[0] }); },
          style: "min-height:64px;padding:8px 12px;border:2.5px solid #191323;border-radius:16px;font-size:15px;font-weight:700;line-height:1.25;box-shadow:" + (on ? "3px 3px 0 #191323" : "none") + ";background:" + (on ? "#E9DFFD" : "#FFFDF8") + ";" }; }),
      park: function () { if (s.when) self.setState({ parked: true }); },
      parkStyle: "height:56px;margin-top:4px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.when ? "#8B5CF6" : "#F5EBDD") + ";color:" + (s.when ? "#FFFDF8" : "#7E7490") + ";",
      whenLabel: t ? t[1].toLowerCase() : "",
      refocus: REFOCUS[h % REFOCUS.length]
    };
  }
}

Component.kind = "worry-window";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-WorryWindow ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Toolkit" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Worry Window</div><__A href="/today?urgent=1" aria-label="Help now" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"14px"}}>{(v.isSet) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><h1 style={{"fontSize":"30px"}}>Park it until a time you choose.</h1><label htmlFor="w" style={{"fontWeight":"700","fontSize":"15px"}}>{"The worry "}<span style={{"fontWeight":"500","color":"#7E7490"}}>(optional)</span></label><input id="w" value={(v.worry) ?? ""} onChange={v.onWorry} placeholder="Write it down, or leave this blank." style={{"height":"52px","border":"2.5px solid #191323","borderRadius":"14px","padding":"0 14px","fontSize":"15px","background":"#FFFDF8","outline":"none"}} /><h3 style={{"fontSize":"20px","marginTop":"6px"}}>When will you come back to it?</h3><div style={{"display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"10px"}}>{(v.times || []).map((t, $index) => (<__F key={$index}><button className="press" onClick={t.pick} aria-pressed={t.on} style={__S(t.style)}>{t.label}</button></__F>))}</div><button className="press" onClick={v.park} style={__S(v.parkStyle)}>Park it</button></div></>) : null}{(v.isParked) ? (<><div style={{"display":"flex","flexDirection":"column","alignItems":"center","gap":"16px","paddingTop":"16px","textAlign":"center"}}><svg className="seal" width="180" height="130" viewBox="0 0 180 130" aria-hidden="true"><rect x="10" y="20" width="160" height="100" rx="12" fill="#E9DFFD" stroke="#191323" strokeWidth="3"></rect><path d="M12 26 L90 80 L168 26" fill="none" stroke="#191323" strokeWidth="3" strokeLinejoin="round"></path><circle cx="90" cy="80" r="16" fill="#FFD84D" stroke="#191323" strokeWidth="3"></circle><path d="M83 80 L88 85 L97 75" fill="none" stroke="#191323" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path></svg><span style={{"fontSize":"13px","fontWeight":"700","padding":"5px 12px","border":"2px solid #191323","borderRadius":"999px","background":"#CDF3EA"}}>{"parked · "}{v.whenLabel}</span><h1 style={{"fontSize":"36px"}}>It's parked.</h1><p style={{"fontSize":"14px","color":"#4A4159","maxWidth":"30ch","lineHeight":"1.45"}}>We won't remind you. It'll be in your Ledger when you're ready.</p><div style={{"width":"100%","textAlign":"left","background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"20px","boxShadow":"3px 3px 0 #191323","padding":"16px","display":"flex","flexDirection":"column","gap":"6px"}}><p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159"}}>Meanwhile, one small thing</p><p style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"700","fontSize":"19px","lineHeight":"1.3"}}>{v.refocus}</p></div><__A href="Toolkit.dc.html" style={{"fontWeight":"700","fontSize":"15px","padding":"8px"}}>Done</__A></div></>) : null}</main></div>
  );
};

export default Component;
