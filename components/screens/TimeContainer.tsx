/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (TimeContainer.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./TimeContainer.css";

var RITUAL = ["Water within reach","Phone out of sight","One tab / one thing open"];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { stage: "setup", mins: 15, rit: {}, left: 0, total: 1, paused: false, stretch: false, saved: false }; this.t = null; }
  componentWillUnmount() { if (this.t) clearInterval(this.t); }
  tickStart() {
    var self = this;
    if (this.t) clearInterval(this.t);
    var step = this.props.fastDemo === false ? 1000 : 50;
    this.t = setInterval(function () {
      if (self.state.paused) return;
      var l = self.state.left - 1;
      if (l <= 0) { clearInterval(self.t); self.t = null; self.setState({ left: 0, stage: "closed" }); }
      else self.setState({ left: l });
    }, step);
  }
  renderVals() {
    var s = this.state, self = this;
    var mm = Math.floor(s.left / 60), ss = s.left % 60;
    var box = function (on) { return "width:28px;height:28px;flex-shrink:0;border:2.5px solid #191323;border-radius:9px;display:grid;place-items:center;background:" + (on ? "#2FC6B0" : "#FFFDF8") + ";"; };
    var row = function (on) { return "display:flex;align-items:center;gap:12px;min-height:54px;padding:0 14px;border:2.5px solid #191323;border-radius:16px;box-shadow:" + (on ? "3px 3px 0 #191323" : "none") + ";background:" + (on ? "#CDF3EA" : "#FFFDF8") + ";"; };
    return {
      isSetup: s.stage === "setup", isRunning: s.stage === "running", isClosed: s.stage === "closed",
      lengths: [10, 15, 25].map(function (m) {
        var on = s.mins === m;
        return { m: String(m), on: on ? "true" : "false", pick: function () { self.setState({ mins: m }); },
          style: "height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:2.5px solid #191323;border-radius:18px;box-shadow:" + (on ? "5px 5px 0 #191323" : "3px 3px 0 #191323") + ";background:" + (on ? "#8B5CF6" : "#FFFDF8") + ";color:" + (on ? "#FFFDF8" : "#191323") + ";" };
      }),
      ritual: RITUAL.map(function (r) {
        var on = !!s.rit[r];
        return { label: r, on: on ? "true" : "false", tick: on ? "#191323" : "transparent", box: box(on), style: row(on),
          toggle: function () { var x = Object.assign({}, s.rit); x[r] = !on; self.setState({ rit: x }); } };
      }),
      start: function () { self.setState({ stage: "running", left: s.mins * 60, total: s.mins * 60, paused: false }); self.tickStart(); },
      clock: mm + ":" + (ss < 10 ? "0" : "") + ss,
      ring: (100 * (1 - s.left / s.total)).toFixed(2),
      stateLine: s.paused ? "paused" : "in the container",
      pauseLabel: s.paused ? "Resume" : "Pause",
      togglePause: function () { self.setState({ paused: !s.paused }); },
      close: function () { if (self.t) clearInterval(self.t); self.setState({ stage: "closed" }); },
      stretchOn: s.stretch ? "true" : "false", stretchTick: s.stretch ? "#191323" : "transparent", stretchBox: box(s.stretch), stretchStyle: row(s.stretch),
      toggleStretch: function () { self.setState({ stretch: !s.stretch }); },
      save: function () { self.setState({ saved: true }); },
      saveLabel: s.saved ? "Saved. Future-you says thanks." : "Save",
      saveStyle: "height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.saved ? "#CDF3EA" : "#8B5CF6") + ";color:" + (s.saved ? "#191323" : "#FFFDF8") + ";"
    };
  }
}

Component.kind = "time-container";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-TimeContainer ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Toolkit" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Time Container</div><__A href="/today?urgent=1" aria-label="Help now" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"14px"}}>{(v.isSetup) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><h1 style={{"fontSize":"32px"}}>How long feels doable?</h1><div style={{"display":"grid","gridTemplateColumns":"repeat(3, minmax(0, 1fr))","gap":"10px"}}>{(v.lengths || []).map((l, $index) => (<__F key={$index}><button className="press" onClick={l.pick} aria-pressed={l.on} style={__S(l.style)}><span style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"32px"}}>{l.m}</span><span style={{"fontSize":"12px","fontWeight":"700"}}>minutes</span></button></__F>))}</div><h3 style={{"fontSize":"19px","marginTop":"6px"}}>A soft start</h3>{(v.ritual || []).map((r, $index) => (<__F key={$index}><button className="press" onClick={r.toggle} aria-pressed={r.on} style={__S(r.style)}><span style={__S(r.box)}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={r.tick} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 L10 17 L19 7"></path></svg></span><b style={{"fontSize":"15px","flex":"1","textAlign":"left"}}>{r.label}</b></button></__F>))}<button className="press" onClick={v.start} style={{"height":"56px","marginTop":"4px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}>Open the container</button></div></>) : null}{(v.isRunning) ? (<><div style={{"display":"flex","flexDirection":"column","alignItems":"center","gap":"20px","paddingTop":"12px"}}><p style={{"fontSize":"15px","color":"#4A4159","textAlign":"center"}}>The container does the holding. You just stay with the one thing.</p><div style={{"position":"relative","width":"270px","height":"270px"}}><svg width="270" height="270" viewBox="0 0 270 270" role="img" aria-label={`${v.clock} left`}><rect x="12" y="12" width="246" height="246" rx="48" fill="#FFFDF8" stroke="#191323" strokeWidth="2.5"></rect><rect x="30" y="30" width="210" height="210" rx="34" fill="none" stroke="#E9DFFD" strokeWidth="18"></rect><rect x="30" y="30" width="210" height="210" rx="34" fill="none" stroke="#8B5CF6" strokeWidth="18" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset={v.ring}></rect></svg><div style={{"position":"absolute","inset":"0","display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center"}}><span style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"58px","letterSpacing":"-0.03em"}}>{v.clock}</span><span style={{"fontSize":"13px","fontWeight":"700","color":"#4A4159"}}>{v.stateLine}</span></div></div><div style={{"display":"flex","gap":"10px","width":"100%"}}><button className="press" onClick={v.togglePause} style={{"flex":"1","height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFD84D","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}>{v.pauseLabel}</button><button className="press" onClick={v.close} style={{"flex":"1","height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}>Close it here</button></div><p style={{"fontSize":"13px","color":"#7E7490","textAlign":"center"}}>Pausing and restarting are free. No penalties.</p></div></>) : null}{(v.isClosed) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px","paddingTop":"8px"}}><svg width="64" height="84" viewBox="0 0 64 84" aria-hidden="true"><path d="M32 4 C48 4 58 16 58 30 C58 46 44 56 32 58 C20 56 6 46 6 30 C6 16 16 4 32 4 Z" fill="#FFD84D" stroke="#191323" strokeWidth="2.5"></path><path d="M28 58 L36 58 L32 64 Z" fill="#191323"></path><path d="M32 64 Q26 72 34 80" fill="none" stroke="#191323" strokeWidth="2" strokeLinecap="round"></path><path d="M20 22 Q24 14 32 14" fill="none" stroke="#FFFDF8" strokeWidth="3" strokeLinecap="round"></path></svg><h1 style={{"fontSize":"36px"}}>Container closed.</h1><button className="press" onClick={v.toggleStretch} aria-pressed={v.stretchOn} style={__S(v.stretchStyle)}><span style={__S(v.stretchBox)}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={v.stretchTick} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 L10 17 L19 7"></path></svg></span><b style={{"fontSize":"15px","flex":"1","textAlign":"left"}}>Stand, stretch, unclench the jaw</b></button><label htmlFor="note" style={{"fontWeight":"700","fontSize":"15px","marginTop":"4px"}}>A note for next time</label><input id="note" placeholder="e.g. section 2 is half done — start at the table" style={{"height":"52px","border":"2.5px solid #191323","borderRadius":"14px","padding":"0 14px","fontSize":"15px","background":"#FFFDF8","outline":"none"}} /><button className="press" onClick={v.save} style={__S(v.saveStyle)}>{v.saveLabel}</button></div></>) : null}</main></div>
  );
};

export default Component;
