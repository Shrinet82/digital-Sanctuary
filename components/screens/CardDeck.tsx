/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (CardDeck.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./CardDeck.css";

var DECK = [
  ["If I can't do it perfectly there's no point.", "Perfectionism"],
  ["I've done hard things before.", "Perfectionism"],
  ["Feeling this doesn't mean it's true.", "Catastrophising"],
  ["This one bad moment means everything is falling apart.", "Catastrophising"],
  ["I'm allowed to be having a hard time.", "Self-blame"],
  ["Everyone can tell I'm struggling.", "Self-blame"],
  ["I don't actually know what anyone else is thinking.", "Mind-reading"],
  ["They're judging me right now.", "Mind-reading"],
  ["Some is better than none.", "All-or-nothing"],
  ["Missing one day undoes all the others.", "All-or-nothing"]
];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { i: 0, kept: [], fly: null }; }
  go(dir) {
    var self = this, s = this.state;
    if (s.fly) return;
    var card = DECK[s.i];
    this.setState({ fly: dir });
    setTimeout(function () {
      self.setState({ i: s.i + 1, fly: null, kept: dir === "right" ? self.state.kept.concat([card[0]]) : self.state.kept });
    }, 260);
  }
  renderVals() {
    var s = this.state, self = this;
    var done = s.i >= DECK.length;
    var c = DECK[Math.min(s.i, DECK.length - 1)];
    var t = s.fly === "left" ? "translateX(-130%) rotate(-14deg)" : (s.fly === "right" ? "translateX(130%) rotate(14deg)" : "none");
    return {
      playing: !done, finished: done,
      text: c[0], theme: c[1], left: String(DECK.length - s.i),
      progress: "display:block;height:100%;width:" + (s.i / DECK.length * 100) + "%;background:#8B5CF6;",
      cardStyle: "position:absolute;inset:0 4px 12px 4px;background:#FFFDF8;border:2.5px solid #191323;border-radius:26px;box-shadow:5px 5px 0 #191323;padding:22px;display:flex;flex-direction:column;justify-content:space-between;transform:" + t + ";opacity:" + (s.fly ? "0" : "1") + ";",
      discard: function () { self.go("left"); }, keep: function () { self.go("right"); },
      kept: s.kept.map(function (k) { return { text: k }; }), noneKept: s.kept.length === 0,
      again: function () { self.setState({ i: 0, kept: [], fly: null }); }
    };
  }
}

Component.kind = "card-deck";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-CardDeck ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Toolkit" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Card Deck</div><__A href="/today?urgent=1" aria-label="Help now" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"14px"}}>{(v.playing) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><p style={{"fontSize":"13.5px","color":"#4A4159","lineHeight":"1.45"}}>A quick moment of reaffirming things you already know. It's a ritual, not a treatment — no typing.</p><div style={{"display":"flex","alignItems":"center","gap":"8px"}}><div style={{"flex":"1","height":"10px","border":"2px solid #191323","borderRadius":"999px","background":"#FFFDF8","overflow":"hidden"}}><span style={__S(v.progress)}></span></div><span style={{"fontSize":"12px","fontWeight":"700","color":"#4A4159"}}>{v.left}{" left"}</span></div><div style={{"position":"relative","height":"360px"}}><div style={{"position":"absolute","inset":"18px 18px 0 18px","transform":"rotate(4deg)","background":"#E9DFFD","border":"2.5px solid #191323","borderRadius":"26px"}}></div><div style={{"position":"absolute","inset":"10px 10px 6px 10px","transform":"rotate(-3deg)","background":"#FFEBAE","border":"2.5px solid #191323","borderRadius":"26px"}}></div><div className="card" style={__S(v.cardStyle)}><span style={{"alignSelf":"flex-start","fontSize":"11px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","padding":"4px 10px","border":"2px solid #191323","borderRadius":"999px","background":"#F5EBDD"}}>{v.theme}</span><p style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"28px","lineHeight":"1.2","letterSpacing":"-0.01em"}}>{v.text}</p><div style={{"display":"flex","justifyContent":"space-between","fontSize":"12px","fontWeight":"700","color":"#7E7490"}}><span>← let it go</span><span>keep it →</span></div></div></div><div style={{"display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"12px"}}><button className="press" onClick={v.discard} style={{"height":"64px","display":"flex","alignItems":"center","justifyContent":"center","gap":"8px","border":"2.5px solid #191323","borderRadius":"18px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12 H5 M11 6 L5 12 L11 18"></path></svg>Let it go</button><button className="press" onClick={v.keep} style={{"height":"64px","display":"flex","alignItems":"center","justifyContent":"center","gap":"8px","border":"2.5px solid #191323","borderRadius":"18px","background":"#2FC6B0","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}>Keep it<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 H19 M13 6 L19 12 L13 18"></path></svg></button></div></div></>) : null}{(v.finished) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px","paddingTop":"8px"}}><h1 style={{"fontSize":"36px"}}>That's the deck.</h1><p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159"}}>What you kept</p>{(v.kept || []).map((k, $index) => (<__F key={$index}><div style={{"background":"#CDF3EA","border":"2.5px solid #191323","borderRadius":"18px","boxShadow":"3px 3px 0 #191323","padding":"14px"}}><p style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"700","fontSize":"18px","lineHeight":"1.3"}}>{k.text}</p></div></__F>))}{(v.noneKept) ? (<><p style={{"fontSize":"15px","color":"#4A4159"}}>Nothing kept this time. That's fine too.</p></>) : null}<button className="press" onClick={v.again} style={{"height":"56px","marginTop":"4px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}>Go again</button><__A href="Toolkit.dc.html" style={{"textAlign":"center","fontWeight":"700","fontSize":"15px","padding":"8px"}}>Done</__A></div></>) : null}</main></div>
  );
};

export default Component;
