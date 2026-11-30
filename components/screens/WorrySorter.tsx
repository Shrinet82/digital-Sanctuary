/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (WorrySorter.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./WorrySorter.css";

var BINS = [
  { key: "actionable", label: "There's something I can actually do about this", color: "#FFD84D", mark: "M16 25 L20 29 L28 20",
    res: { title: "Then let's find the first move.", body: "Something you can act on gets smaller once it has a first step.", cta: "Break it down", href: "TaskDecomp.dc.html", bg: "#FFEBAE" } },
  { key: "uncertain", label: "It's uncertain, or out of my control", color: "#E9DFFD", mark: "M19 21 Q22 17 25 21 Q25 24 22 25 V27 M22 31 V31.5",
    res: { title: "Then it can wait for a set time.", body: "You can't solve what isn't decided yet. Park it, and come back when you choose.", cta: "Park it in a Worry Window", href: "WorryWindow.dc.html", bg: "#E9DFFD" } },
  { key: "needs_help", label: "This feels like it needs real help", color: "#FFDBD6", mark: "M22 19 V31 M16 25 H28",
    res: { title: "Then let's get you to people.", body: "Some worries are too heavy to sort alone. Your Safety Net has your people and verified lines.", cta: "Open my Safety Net", href: "Main.dc.html", bg: "#FFDBD6" } }
];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { worry: "", sel: null }; }
  renderVals() {
    var s = this.state, self = this;
    var b = s.sel === null ? BINS[0] : BINS[s.sel];
    var w = (s.worry || "").trim();
    return {
      worry: s.worry, onWorry: function (e) { self.setState({ worry: e.target.value }); },
      bins: BINS.map(function (x, i) { var on = s.sel === i;
        return { label: x.label, color: x.color, mark: x.mark, on: on ? "true" : "false", pick: function () { self.setState({ sel: i }); },
          style: "display:flex;align-items:center;gap:14px;padding:12px 14px;border:2.5px solid #191323;border-radius:20px;box-shadow:" + (on ? "5px 5px 0 #191323" : "3px 3px 0 #191323") + ";background:" + (on ? x.color : "#FFFDF8") + ";" }; }),
      hasPick: s.sel !== null, res: b.res, isHelp: b.key === "needs_help",
      hasWorry: !!w, worryShort: w.length > 60 ? w.slice(0, 57) + "…" : w,
      resultStyle: "background:" + b.res.bg + ";border:2.5px solid #191323;border-radius:22px;box-shadow:5px 5px 0 #191323;padding:18px;display:flex;flex-direction:column;gap:10px;margin-top:4px;"
    };
  }
}

Component.kind = "worry-sorter";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-WorrySorter ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Toolkit" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Worry Sorter</div><__A href="/today?urgent=1" aria-label="Help now" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"14px"}}><h1 style={{"fontSize":"30px"}}>Put the worry in a box.</h1><label htmlFor="worry" style={{"fontWeight":"700","fontSize":"15px"}}>{"What's the worry? "}<span style={{"fontWeight":"500","color":"#7E7490"}}>(optional)</span></label><input id="worry" value={(v.worry) ?? ""} onChange={v.onWorry} placeholder="e.g. the thing I said in that meeting" style={{"height":"52px","border":"2.5px solid #191323","borderRadius":"14px","padding":"0 14px","fontSize":"15px","background":"#FFFDF8","outline":"none"}} /><h3 style={{"fontSize":"20px","marginTop":"6px"}}>Which one fits best?</h3>{(v.bins || []).map((b, $index) => (<__F key={$index}><button className="press" onClick={b.pick} aria-pressed={b.on} style={__S(b.style)}><svg width="44" height="40" viewBox="0 0 44 40" aria-hidden="true"><path d="M4 12 H40 L36 37 H8 Z" fill={b.color} stroke="#191323" strokeWidth="2.5" strokeLinejoin="round"></path><path d="M2 6 H42 V12 H2 Z" fill="#FFFDF8" stroke="#191323" strokeWidth="2.5" strokeLinejoin="round"></path><path d={b.mark} fill="none" stroke="#191323" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"></path></svg><span style={{"flex":"1","textAlign":"left","fontSize":"16px","fontWeight":"700","lineHeight":"1.3"}}>{b.label}</span></button></__F>))}{(v.hasPick) ? (<><section style={__S(v.resultStyle)}>{(v.hasWorry) ? (<><p style={{"fontSize":"13px","fontWeight":"700","color":"#4A4159"}}>{"“"}{v.worryShort}{"”"}</p></>) : null}<h2 style={{"fontSize":"24px"}}>{v.res.title}</h2><p style={{"fontSize":"15px","lineHeight":"1.45"}}>{v.res.body}</p><__A className="press" href={v.res.href} style={{"display":"flex","alignItems":"center","justifyContent":"center","height":"54px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px","textDecoration":"none"}}>{v.res.cta}</__A>{(v.isHelp) ? (<><__A href="Main.dc.html" style={{"textAlign":"center","fontWeight":"700","fontSize":"15px","padding":"6px"}}>Need urgent help?</__A></>) : null}</section></>) : null}</main></div>
  );
};

export default Component;
