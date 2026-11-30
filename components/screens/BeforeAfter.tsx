/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (BeforeAfter.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./BeforeAfter.css";

function scale(sel, pick) {
  var out = [];
  for (var v = 0; v <= 10; v++) (function (v) {
    var on = sel === v;
    var tint = v <= 3 ? "#E9DFFD" : (v <= 6 ? "#FFEBAE" : "#CDF3EA");
    out.push({ v: String(v), on: on ? "true" : "false", pick: function () { pick(v); },
      style: "height:48px;border:2.5px solid #191323;border-radius:14px;font-family:'Bricolage Grotesque',sans-serif;font-weight:800;font-size:18px;box-shadow:" + (on ? "3px 3px 0 #191323" : "none") + ";background:" + (on ? "#8B5CF6" : tint) + ";color:" + (on ? "#FFFDF8" : "#191323") + ";" });
  })(v);
  return out;
}
function bar(v, color) {
  var h = v === null ? 0 : 8 + v * 9;
  return "width:56px;height:" + h + "px;border:2.5px solid " + (v === null ? "transparent" : "#191323") + ";border-radius:12px 12px 4px 4px;background:" + color + ";box-shadow:" + (v === null ? "none" : "3px 3px 0 #191323") + ";";
}
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { stage: "before", before: null, after: null, action: "", saved: false }; }
  renderVals() {
    var s = this.state, self = this;
    var diff = (s.after || 0) - (s.before || 0);
    var ready = s.before !== null && (s.action || "").trim();
    return {
      isBefore: s.stage === "before", isDoing: s.stage === "doing", isAfter: s.stage === "after",
      bLabel: s.before === null ? "?" : String(s.before), aLabel: s.after === null ? "?" : String(s.after),
      bBar: bar(s.before, "#E9DFFD"), aBar: bar(s.after, "#2FC6B0"),
      actionShort: (s.action || "").trim() || "your action",
      scaleB: scale(s.before, function (v) { self.setState({ before: v }); }),
      scaleA: scale(s.after, function (v) { self.setState({ after: v, saved: false }); }),
      action: s.action, onAction: function (e) { self.setState({ action: e.target.value }); },
      goDo: function () { if (ready) self.setState({ stage: "doing" }); },
      goStyle: "height:56px;margin-top:4px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (ready ? "#8B5CF6" : "#F5EBDD") + ";color:" + (ready ? "#FFFDF8" : "#7E7490") + ";",
      done: function () { self.setState({ stage: "after" }); },
      hasAfter: s.after !== null,
      resultLine: diff > 0 ? "Up " + diff + " after doing one small thing. That's your own evidence that doing can lift mood." : (diff === 0 ? "About the same. Mood doesn't always move straight away — the doing still counts." : "Down a little. Some days are like that. You still did the thing."),
      save: function () { self.setState({ saved: true }); },
      saveLabel: s.saved ? "Saved privately" : "Save this check",
      saveStyle: "height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.saved ? "#CDF3EA" : "#8B5CF6") + ";color:" + (s.saved ? "#191323" : "#FFFDF8") + ";"
    };
  }
}

Component.kind = "before-after";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-BeforeAfter ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Toolkit" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Before / After</div><__A href="/today?urgent=1" aria-label="Help now" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"14px"}}><section style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"3px 3px 0 #191323","padding":"14px 18px","display":"flex","alignItems":"flex-end","gap":"16px","height":"170px"}}><div style={{"flex":"1","display":"flex","flexDirection":"column","alignItems":"center","gap":"6px","height":"100%","justifyContent":"flex-end"}}><span style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"22px"}}>{v.bLabel}</span><span className="grow" style={__S(v.bBar)}></span><span style={{"fontSize":"12px","fontWeight":"700","color":"#4A4159"}}>Before</span></div><div style={{"flex":"1.4","display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"flex-end","height":"100%","paddingBottom":"22px"}}><span style={{"fontSize":"13px","fontWeight":"700","textAlign":"center","lineHeight":"1.3","color":"#4A4159"}}>{v.actionShort}</span><svg width="70" height="20" viewBox="0 0 70 20" aria-hidden="true"><path d="M2 10 H64 M56 3 L64 10 L56 17" fill="none" stroke="#191323" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></div><div style={{"flex":"1","display":"flex","flexDirection":"column","alignItems":"center","gap":"6px","height":"100%","justifyContent":"flex-end"}}><span style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"22px"}}>{v.aLabel}</span><span className="grow" style={__S(v.aBar)}></span><span style={{"fontSize":"12px","fontWeight":"700","color":"#4A4159"}}>After</span></div></section>{(v.isBefore) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"12px"}}><h1 style={{"fontSize":"28px"}}>Before you do it — how's your mood right now?</h1><div style={{"display":"grid","gridTemplateColumns":"repeat(6, minmax(0, 1fr))","gap":"8px"}}>{(v.scaleB || []).map((n, $index) => (<__F key={$index}><button onClick={n.pick} aria-pressed={n.on} style={__S(n.style)}>{n.v}</button></__F>))}</div><div style={{"display":"flex","fontSize":"12.5px","fontWeight":"700","color":"#7E7490"}}><span style={{"flex":"1"}}>0 · Very low</span><span>10 · Really good</span></div><label htmlFor="act" style={{"fontWeight":"700","fontSize":"15px","marginTop":"4px"}}>Your action</label><input id="act" value={(v.action) ?? ""} onChange={v.onAction} placeholder="e.g. make tea, step outside, text a friend" style={{"height":"52px","border":"2.5px solid #191323","borderRadius":"14px","padding":"0 14px","fontSize":"15px","background":"#FFFDF8","outline":"none"}} /><button className="press" onClick={v.goDo} style={__S(v.goStyle)}>I'm going to do it</button></div></>) : null}{(v.isDoing) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><h1 style={{"fontSize":"30px"}}>Go do it. Come back after.</h1><p style={{"fontSize":"15px","color":"#4A4159"}}>Small is fine. Halfway is fine. Then rate your mood again.</p><button className="press" onClick={v.done} style={{"height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}>I'm back</button></div></>) : null}{(v.isAfter) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"12px"}}><h1 style={{"fontSize":"28px"}}>How's your mood now?</h1><div style={{"display":"grid","gridTemplateColumns":"repeat(6, minmax(0, 1fr))","gap":"8px"}}>{(v.scaleA || []).map((n, $index) => (<__F key={$index}><button onClick={n.pick} aria-pressed={n.on} style={__S(n.style)}>{n.v}</button></__F>))}</div><div style={{"display":"flex","fontSize":"12.5px","fontWeight":"700","color":"#7E7490"}}><span style={{"flex":"1"}}>0 · Very low</span><span>10 · Really good</span></div>{(v.hasAfter) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"12px"}}><div style={{"background":"#CDF3EA","border":"2.5px solid #191323","borderRadius":"18px","padding":"14px"}}><p style={{"fontSize":"15.5px","lineHeight":"1.45","fontWeight":"500"}}>{v.resultLine}</p></div><button className="press" onClick={v.save} style={__S(v.saveStyle)}>{v.saveLabel}</button></div></>) : null}</div></>) : null}</main></div>
  );
};

export default Component;
