/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (PasscodeLock.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./PasscodeLock.css";
import { verifyPasscode } from "@/app/actions";

class Component extends DCLogic {
  constructor(props) { super(props); this.state = { pin: "", err: false, ok: false }; }
  press(k) {
    var s = this.state, self = this;
    if (k === "del") { this.setState({ pin: s.pin.slice(0, -1), err: false }); return; }
    if (k === "go") { this.check(s.pin); return; }
    if (s.pin.length >= 6) return;
    var p = s.pin + k;
    this.setState({ pin: p, err: false });
  }
  check(p) {
    var self = this;
    if (p.length < 4) return;
    verifyPasscode(p).then(function (ok) {
      if (ok) { self.setState({ ok: true }); window.location.reload(); }
      else self.setState({ err: true, pin: "" });
    });
  }
  renderVals() {
    var s = this.state, self = this;
    var n = Math.max(4, s.pin.length);
    var dots = [];
    for (var i = 0; i < n; i++) dots.push({ style: "width:18px;height:18px;border-radius:50%;border:2.5px solid #191323;background:" + (i < s.pin.length ? "#191323" : "#FFFDF8") + ";" });
    var K = ["1","2","3","4","5","6","7","8","9","del","0","go"];
    return {
      title: this.props.what || "The Ledger",
      locked: !s.ok, open: s.ok,
      dots: dots, dotsAria: s.pin.length + " digits entered",
      shakeClass: s.err ? "shake" : "",
      errStyle: "font-size:14px;font-weight:700;color:#B4232C;min-height:20px;visibility:" + (s.err ? "visible" : "hidden") + ";",
      keys: K.map(function (k) {
        var special = k === "del" || k === "go";
        return { t: k === "del" ? "⌫" : (k === "go" ? "Unlock" : k), aria: k === "del" ? "Delete" : (k === "go" ? "Unlock" : k),
          press: function () { self.press(k); },
          style: "height:68px;border:2.5px solid #191323;border-radius:20px;box-shadow:3px 3px 0 #191323;font-family:" + (k === "go" ? "'Space Grotesk',sans-serif" : "'Bricolage Grotesque',sans-serif") + ";font-weight:800;font-size:" + (k === "go" ? "15px" : "26px") + ";background:" + (k === "go" ? "#8B5CF6" : (special ? "#F5EBDD" : "#FFFDF8")) + ";color:" + (k === "go" ? "#FFFDF8" : "#191323") + ";" };
      })
    };
  }
}

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","alignItems":"center","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-PasscodeLock ds-root"><header style={{"height":"64px","width":"100%","boxSizing":"border-box","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Main.dc.html" aria-label="Back to Today" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1"}}></div><__A href="/today?urgent=1" style={{"display":"flex","alignItems":"center","gap":"7px","height":"44px","padding":"0 14px","border":"2.5px solid #191323","borderRadius":"999px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"14px","textDecoration":"none","color":"#191323"}}>Help now</__A></header>{(v.locked) ? (<><div style={{"display":"flex","flexDirection":"column","alignItems":"center","gap":"18px","padding":"12px 28px 0","width":"100%","boxSizing":"border-box"}}><div style={{"width":"84px","height":"84px","border":"2.5px solid #191323","borderRadius":"26px","background":"#E9DFFD","boxShadow":"5px 5px 0 #191323","display":"grid","placeItems":"center"}}><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="#FFD84D"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path><circle cx="12" cy="16" r="1.4" fill="#191323"></circle></svg></div><h1 style={{"fontSize":"30px","textAlign":"center"}}>{v.title}{" is locked."}</h1><p style={{"fontSize":"15px","color":"#4A4159","textAlign":"center"}}>Enter your passcode to open it.</p><div className={v.shakeClass} style={{"display":"flex","gap":"14px","height":"24px","alignItems":"center"}} role="status" aria-label={v.dotsAria}>{(v.dots || []).map((d, $index) => (<__F key={$index}><span style={__S(d.style)}></span></__F>))}</div><p style={__S(v.errStyle)}>That's not the right passcode.</p><div style={{"display":"grid","gridTemplateColumns":"repeat(3, 76px)","gap":"14px"}}>{(v.keys || []).map((k, $index) => (<__F key={$index}><button className="key" onClick={k.press} aria-label={k.aria} style={__S(k.style)}>{k.t}</button></__F>))}</div><p style={{"fontSize":"12.5px","color":"#7E7490","textAlign":"center","maxWidth":"30ch"}}>A screen-lock for this device, separate from your login. Demo passcode: 1234.</p></div></>) : null}{(v.open) ? (<><div style={{"display":"flex","flexDirection":"column","alignItems":"center","gap":"16px","padding":"60px 28px 0"}}><div style={{"width":"84px","height":"84px","border":"2.5px solid #191323","borderRadius":"26px","background":"#CDF3EA","boxShadow":"5px 5px 0 #191323","display":"grid","placeItems":"center"}}><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="#FFFDF8"></rect><path d="M8 11V8a4 4 0 0 1 7.5-2"></path></svg></div><h1 style={{"fontSize":"30px"}}>Unlocked.</h1><p style={{"fontSize":"15px","color":"#4A4159","textAlign":"center"}}>It stays open for 15 minutes, or until you lock it again.</p><__A href="Ledger.dc.html" style={{"display":"flex","alignItems":"center","justifyContent":"center","width":"280px","height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px","textDecoration":"none"}}>Open the Ledger</__A></div></>) : null}</div>
  );
};

export default Component;
