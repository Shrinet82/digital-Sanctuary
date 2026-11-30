/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (PathView.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./PathView.css";
import { PATH } from "@/lib/path";

class Component extends DCLogic {
  constructor(props) { super(props); this.state = { open: null }; }
  renderVals() {
    var s = this.state, self = this;
    var today = this.props.today || 4;
    var open = s.open === null ? today : s.open;
    return {
      days: PATH.map(function (p, i) {
        var n = i + 1, past = n < today, now = n === today, isOpen = n === open;
        return { n: String(n), title: p[0], blurb: p[1], cta: p[2], href: p[3], isOpen: isOpen,
          aria: "Day " + n + ": " + p[0],
          open: function () { self.setState({ open: isOpen ? -1 : n }); },
          tag: past ? "seen" : (now ? "today" : ""),
          tagStyle: now ? "font-size:11px;font-weight:700;padding:3px 8px;border:2px solid #191323;border-radius:999px;background:#FFD84D;" : "font-size:11px;font-weight:700;color:#7E7490;",
          dot: "position:relative;z-index:1;width:44px;height:44px;flex-shrink:0;border-radius:50%;border:2.5px solid #191323;font-family:'Bricolage Grotesque',sans-serif;font-weight:800;font-size:16px;box-shadow:" + (now ? "3px 3px 0 #191323" : "none") + ";background:" + (past ? "#191323" : (now ? "#FFD84D" : "#FFFDF8")) + ";color:" + (past ? "#FFFDF8" : "#191323") + ";",
          card: "flex:1;min-width:0;padding:11px 14px;border:2.5px solid " + (now || isOpen ? "#191323" : "#D9CDBB") + ";border-radius:16px;box-shadow:" + (now ? "3px 3px 0 #191323" : "none") + ";background:" + (now ? "#FFEBAE" : "#FFFDF8") + ";" };
      })
    };
  }
}

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-PathView ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Main.dc.html" aria-label="Back to Today" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>The Path</div><div style={{"width":"44px"}}></div></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"10px"}}><h1 style={{"fontSize":"32px"}}>Fourteen days, one thing at a time.</h1><p style={{"fontSize":"14px","color":"#4A4159","marginBottom":"6px"}}>The same for everyone. Nothing is locked — this only changes what's offered first.</p><div style={{"position":"relative","display":"flex","flexDirection":"column","gap":"8px"}}><div style={{"position":"absolute","left":"21px","top":"20px","bottom":"20px","borderLeft":"3px dotted #C9BCA8"}}></div>{(v.days || []).map((d, $index) => (<__F key={$index}><div style={{"position":"relative","display":"flex","gap":"12px","alignItems":"flex-start"}}><button onClick={d.open} aria-label={d.aria} aria-expanded={d.isOpen} style={__S(d.dot)}>{d.n}</button><div style={__S(d.card)}><button onClick={d.open} style={{"display":"flex","alignItems":"center","gap":"8px","width":"100%","background":"none","border":"0","padding":"0","textAlign":"left"}}><span style={{"flex":"1","fontWeight":"700","fontSize":"15.5px"}}>{d.title}</span><span style={__S(d.tagStyle)}>{d.tag}</span></button>{(d.isOpen) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"10px","marginTop":"8px"}}><p style={{"fontSize":"14.5px","lineHeight":"1.45","color":"#4A4159"}}>{d.blurb}</p><__A className="press" href={d.href} style={{"display":"flex","alignItems":"center","justifyContent":"center","height":"48px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"15px","textDecoration":"none"}}>{d.cta}</__A></div></>) : null}</div></div></__F>))}</div><__A href="Toolkit.dc.html" style={{"textAlign":"center","fontWeight":"700","fontSize":"15px","padding":"10px"}}>Show me everything now</__A></main></div>
  );
};

export default Component;
