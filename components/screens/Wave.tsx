/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (Wave.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./Wave.css";

var WHAT = [["craving","Craving"],["panic","Panic"],["lash_out","The urge to lash out"],["disappear","The urge to disappear"],["other","Something else"]];
var LONG = [[2,"2 minutes"],[5,"5 minutes"],[15,"15 minutes"]];
var KINDS = [["comfort","Comfort"],["distract","Distract"],["move","Move"],["express","Express"],["pick","Just pick for me"]];
var ACTS = {
  comfort: [["Weight and warmth","Wrap a blanket, jacket, or towel around your shoulders. Hold it closed at the front. Notice the weight of it, and how your breathing feels underneath it."],["Warm hands","Hold something warm — a mug, your own hands cupped together, a warm cloth. Just notice the warmth moving into your palms. Nothing else to do."]],
  distract: [["Name everything","Pick a colour. Find and name every object you can see in that colour, out loud or in your head, for as long as the timer runs."],["Song titles","List every song you know all the words to. When you run out, start naming films instead. Keep going until the timer ends."]],
  move: [["Slow walk","Walk slowly to the nearest door or window and back. Notice your feet touching the floor with each step. Repeat the walk until the timer ends."],["Shoulder rolls","Roll your shoulders slowly backward ten times, then forward ten times. Let your arms hang loose. Repeat for as long as the timer runs."]],
  express: [["Say it plainly","Say out loud, in one sentence, exactly what you're feeling right now — even if it's just one word. Say it again if you need to. There's no wrong way to do this."],["Get it onto paper","Write down every word that describes this feeling, in any order, without worrying if it makes sense. Cross nothing out."]]
};
var ORDER = ["comfort","distract","move","express"];
var OPT = "display:flex;align-items:center;gap:10px;min-height:58px;padding:0 18px;border:2.5px solid #191323;border-radius:18px;box-shadow:3px 3px 0 #191323;font-size:17px;font-weight:700;";

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { step: 0, what: null, mins: 2, kind: null, left: 0, total: 1, round: 0, after: null };
    this.timer = null;
  }
  componentWillUnmount() { if (this.timer) clearInterval(this.timer); }
  start(kind) {
    var self = this;
    var k = kind === "pick" ? ORDER[(11 + this.state.round) % 4] : kind;
    var total = this.state.mins * 60;
    if (this.timer) clearInterval(this.timer);
    this.setState({ kind: k, step: 3, left: total, total: total, after: null });
    var tick = (this.props.fastDemo === false) ? 1000 : 100;
    this.timer = setInterval(function () {
      var l = self.state.left - 1;
      if (l <= 0) { clearInterval(self.timer); self.timer = null; self.setState({ left: 0, step: 4 }); }
      else self.setState({ left: l });
    }, tick);
  }
  renderVals() {
    var s = this.state, self = this;
    var opts = [];
    var q = "", sub = "";
    if (s.step === 0) {
      q = "What are you riding?"; sub = "You don't have to fight it. You have to outlast it.";
      opts = WHAT.map(function (w) { return { label: w[1], pick: function () { self.setState({ what: w[0], step: 1 }); }, style: OPT + "background:#FFFDF8;" }; });
    } else if (s.step === 1) {
      q = "How long have you got?"; sub = "Pick the shortest that feels possible. You can always go again.";
      opts = LONG.map(function (l) { return { label: l[1], pick: function () { self.setState({ mins: l[0], step: 2 }); }, style: OPT + "background:#FFFDF8;" }; });
    } else if (s.step === 2) {
      q = "What kind of thing?"; sub = "One activity will appear. No menu to choose from.";
      opts = KINDS.map(function (k) { return { label: k[1], pick: function () { self.start(k[0]); }, style: OPT + "background:" + (k[0] === "pick" ? "#DCE7FB" : "#FFFDF8") + ";" }; });
    }
    var steps = [0, 1, 2].map(function (n) { return { style: "height:10px;border-radius:999px;border:2px solid #191323;background:" + (n <= s.step ? "#5B8DEF" : "#FFFDF8") + ";" }; });
    var kind = s.kind || "comfort";
    var a = ACTS[kind][(s.round + 1) % 2];
    var mm = Math.floor(s.left / 60), ss = s.left % 60;
    var clock = mm + ":" + (ss < 10 ? "0" : "") + ss;
    var AFTER = [["gone","Gone"],["quieter","Quieter"],["still","Still here"]];
    return {
      showSteps: s.step < 3, isTimer: s.step === 3, isAfter: s.step === 4,
      steps: steps, question: q, sub: sub, options: opts,
      ring: 603.19 * (1 - s.left / s.total),
      clock: clock, timeAria: clock + " left",
      kindLabel: kind.charAt(0).toUpperCase() + kind.slice(1),
      act: { title: a[0], body: a[1] },
      endNow: function () { if (self.timer) clearInterval(self.timer); self.timer = null; self.setState({ step: 4 }); },
      after: AFTER.map(function (x) {
        var on = s.after === x[0];
        return { label: x[1], pick: function () { self.setState({ after: x[0] }); }, style: "min-height:56px;border:2.5px solid #191323;border-radius:16px;box-shadow:3px 3px 0 #191323;font-size:15px;font-weight:700;background:" + (on ? "#5B8DEF" : "#FFFDF8") + ";color:" + (on ? "#FFFDF8" : "#191323") + ";" };
      }),
      stillHere: s.after === "still",
      settled: s.after === "gone" || s.after === "quieter",
      again: function () { self.setState({ round: s.round + 1 }); self.start(kind); }
    };
  }
}

Component.kind = "ride-the-wave";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.05) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-Wave ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Main.dc.html" style={{"display":"flex","alignItems":"center","gap":"6px","height":"44px","padding":"0 14px","border":"2.5px solid #191323","borderRadius":"999px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"14px","textDecoration":"none","color":"#191323"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6 L18 18 M18 6 L6 18"></path></svg>Leave</__A><div style={{"flex":"1"}}></div><__A href="/today?urgent=1" style={{"display":"flex","alignItems":"center","gap":"7px","height":"44px","padding":"0 14px","border":"2.5px solid #191323","borderRadius":"999px","background":"#E9DFFD","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"14px","textDecoration":"none","color":"#191323"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg>Safety Net</__A></header><main style={{"flex":"1","overflowY":"auto","padding":"4px 20px 28px","display":"flex","flexDirection":"column","gap":"16px"}}>{(v.showSteps) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"16px"}}><div style={{"display":"grid","gridTemplateColumns":"repeat(3, minmax(0, 1fr))","gap":"5px"}}>{(v.steps || []).map((st, $index) => (<__F key={$index}><span style={__S(st.style)}></span></__F>))}</div><span style={{"alignSelf":"flex-start","fontSize":"12px","fontWeight":"700","padding":"4px 11px","border":"2px solid #191323","borderRadius":"999px","background":"#DCE7FB"}}>Ride the Wave</span><h1 style={{"fontSize":"32px"}}>{v.question}</h1><p style={{"fontSize":"15px","color":"#4A4159","lineHeight":"1.45"}}>{v.sub}</p><div style={{"display":"flex","flexDirection":"column","gap":"10px"}}>{(v.options || []).map((o, $index) => (<__F key={$index}><button onClick={o.pick} style={__S(o.style)}><span style={{"flex":"1","textAlign":"left"}}>{o.label}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5 L16 12 L9 19"></path></svg></button></__F>))}</div></div></>) : null}{(v.isTimer) ? (<><div style={{"display":"flex","flexDirection":"column","alignItems":"center","gap":"18px"}}><p style={{"fontSize":"15px","color":"#4A4159","textAlign":"center","maxWidth":"30ch","lineHeight":"1.45"}}>An urge is strongest when it starts. It passes whether or not you act on it.</p><div className="swell" style={{"position":"relative","width":"250px","height":"250px"}}><svg width="250" height="250" viewBox="0 0 250 250" role="img" aria-label={v.timeAria}><circle cx="125" cy="125" r="110" fill="#FFFDF8" stroke="#191323" strokeWidth="2.5"></circle><circle cx="125" cy="125" r="96" fill="none" stroke="#DCE7FB" strokeWidth="20"></circle><circle cx="125" cy="125" r="96" fill="none" stroke="#5B8DEF" strokeWidth="20" strokeLinecap="round" strokeDasharray="603.19" strokeDashoffset={v.ring} transform="rotate(-90 125 125)"></circle><path d="M70 150 Q85 138 100 150 T130 150 T160 150 T190 150" fill="none" stroke="#5B8DEF" strokeWidth="3" strokeLinecap="round" opacity="0.6"></path></svg><div style={{"position":"absolute","inset":"0","display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"2px"}}><span style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"54px","letterSpacing":"-0.03em"}}>{v.clock}</span><span style={{"fontSize":"13px","fontWeight":"700","color":"#4A4159"}}>left to ride</span></div></div><div style={{"width":"100%","background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"3px 3px 0 #191323","padding":"16px","display":"flex","flexDirection":"column","gap":"8px"}}><p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#3D63B8"}}>{v.kindLabel}</p><h2 style={{"fontSize":"22px"}}>{v.act.title}</h2><p style={{"fontSize":"15px","lineHeight":"1.5"}}>{v.act.body}</p></div><button onClick={v.endNow} style={{"height":"48px","padding":"0 18px","border":"2px solid #191323","borderRadius":"14px","background":"transparent","fontWeight":"700","fontSize":"14px","color":"#4A4159"}}>It's passed — stop the timer</button></div></>) : null}{(v.isAfter) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"16px","paddingTop":"24px"}}><svg width="120" height="60" viewBox="0 0 120 60" aria-hidden="true"><path d="M4 40 Q19 18 34 40 T64 40 T94 40 T124 40" fill="none" stroke="#5B8DEF" strokeWidth="6" strokeLinecap="round"></path><path d="M4 54 Q19 44 34 54 T64 54 T94 54 T124 54" fill="none" stroke="#191323" strokeWidth="3" strokeLinecap="round"></path></svg><h1 style={{"fontSize":"40px"}}>You rode it out.</h1><p style={{"fontSize":"16px","color":"#4A4159"}}>How is it now?</p><div style={{"display":"grid","gridTemplateColumns":"repeat(3, minmax(0, 1fr))","gap":"10px"}}>{(v.after || []).map((a, $index) => (<__F key={$index}><button onClick={a.pick} style={__S(a.style)}>{a.label}</button></__F>))}</div>{(v.stillHere) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"10px","marginTop":"6px"}}><p style={{"fontSize":"15px","lineHeight":"1.45"}}>That's allowed. Another round often gets it lower.</p><button onClick={v.again} style={{"height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#5B8DEF","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}>One more round</button><__A href="/today?urgent=1" style={{"display":"flex","alignItems":"center","justifyContent":"center","height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#E9DFFD","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px","textDecoration":"none","color":"#191323"}}>Open my Safety Net</__A></div></>) : null}{(v.settled) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"10px","marginTop":"6px"}}><p style={{"fontSize":"15px","lineHeight":"1.45"}}>Saved to today. Nothing else is needed.</p><__A href="Main.dc.html" style={{"display":"flex","alignItems":"center","justifyContent":"center","height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#CDF3EA","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px","textDecoration":"none","color":"#191323"}}>Back to Today</__A></div></>) : null}</div></>) : null}</main></div>
  );
};

export default Component;
