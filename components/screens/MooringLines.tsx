/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (MooringLines.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./MooringLines.css";

var ANCH = ["Sleep in some kind of rhythm","Regular meals","Movement or fresh air","Peer or group contact","An appointment kept","A structured activity"];
var D = ["M","T","W","T","F","S","S"], DL = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { g: { "0:0": true, "0:1": true, "0:3": true, "1:0": true, "1:2": true, "2:4": true, "4:2": true } }; }
  renderVals() {
    var s = this.state, self = this;
    var held = 0;
    var anchors = ANCH.map(function (label, i) {
      var n = 0;
      var days = D.map(function (t, j) {
        var k = i + ":" + j, on = !!s.g[k]; if (on) n++;
        return { t: t, on: on ? "true" : "false", aria: label + ", " + DL[j],
          toggle: function () { var g = Object.assign({}, s.g); g[k] = !on; self.setState({ g: g }); },
          style: "height:40px;border:2px solid #191323;border-radius:10px;font-size:12px;font-weight:700;background:" + (on ? "#2FC6B0" : "#FFFDF8") + ";color:#191323;" };
      });
      if (n) held++;
      return { label: label, days: days, count: n ? n + " day" + (n === 1 ? "" : "s") : "not this week",
        countStyle: "font-size:12px;font-weight:700;padding:3px 9px;border:2px solid " + (n ? "#191323" : "#C9BCA8") + ";border-radius:999px;background:" + (n ? "#CDF3EA" : "transparent") + ";color:" + (n ? "#191323" : "#7E7490") + ";" };
    });
    var ropes = "";
    for (var r = 0; r < held; r++) {
      var y = 52 + r * 9;
      ropes += (r % 2 === 0) ? "M18 " + y + " Q80 " + (y + 30) + " 140 94 " : "M328 " + y + " Q270 " + (y + 30) + " 206 94 ";
    }
    return { anchors: anchors, ropes: ropes || "M0 0", boatAria: "A boat held by " + held + " of your mooring lines this week" };
  }
}

Component.kind = "mooring-lines";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-MooringLines ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Vault" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Mooring Lines</div><__A href="SafetyGateway.dc.html" aria-label="Urgent help" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"12px"}}><div style={{"background":"#DCE7FB","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"3px 3px 0 #191323","height":"150px","position":"relative","overflow":"hidden"}}><svg width="100%" height="150" viewBox="0 0 346 150" role="img" aria-label={v.boatAria}><path d="M0 108 Q30 98 60 108 T120 108 T180 108 T240 108 T300 108 T360 108 V150 H0 Z" fill="#A7C4F2" stroke="#191323" strokeWidth="2.5"></path><path d="M18 40 V112 M328 40 V112" stroke="#191323" strokeWidth="7" strokeLinecap="round"></path><path d={v.ropes} fill="none" stroke="#191323" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 0"></path><g className="bob"><path d="M128 92 H218 L206 112 H140 Z" fill="#FFD84D" stroke="#191323" strokeWidth="2.5" strokeLinejoin="round"></path><path d="M172 92 V48 L196 84 Z" fill="#FFFDF8" stroke="#191323" strokeWidth="2.5" strokeLinejoin="round"></path></g></svg></div><div><h1 style={{"fontSize":"28px"}}>This week.</h1><p style={{"fontSize":"14px","color":"#4A4159","marginTop":"4px"}}>The small, steady things that hold you in place. Tap the days you had each one. Counts, never scores.</p></div>{(v.anchors || []).map((a, $index) => (<__F key={$index}><div style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"18px","boxShadow":"3px 3px 0 #191323","padding":"12px 14px","display":"flex","flexDirection":"column","gap":"10px"}}><div style={{"display":"flex","alignItems":"center","gap":"10px"}}><b style={{"flex":"1","fontSize":"15.5px"}}>{a.label}</b><span style={__S(a.countStyle)}>{a.count}</span></div><div style={{"display":"grid","gridTemplateColumns":"repeat(7, minmax(0, 1fr))","gap":"5px"}}>{(a.days || []).map((d, $index) => (<__F key={$index}><button onClick={d.toggle} aria-pressed={d.on} aria-label={d.aria} style={__S(d.style)}>{d.t}</button></__F>))}</div></div></__F>))}</main></div>
  );
};

export default Component;
