/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (WsABC.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./WsABC.css";

var WS = {
  name: "The ABC Model", framework: "CBT", condition: "Anxiety · low mood", accent: "#E9DFFD",
  lede: "A thought isn't a fact. We'll look at one moment together — what happened, what you made of it, and what that led to.",
  why: "Separating the event (A) from the belief about it (B) from what followed (C) makes visible something that usually happens too fast to notice. Naming the thinking pattern matters as much as naming the thought — most of us run the same two or three patterns, and spotting yours is where the loosening starts. This is the standard ABC cognitive model with the unhelpful-thinking-styles step used in CBT self-help; the wording here is our own.",
  compare: ["belief_before", "belief_after"],
  steps: [
    { type: "info", title: "How this works", body: "Short prompts, one at a time. Where there's a blank box you'll find examples you can tap and edit — you never have to start from nothing. Skip anything that doesn't fit, and nothing saves until the end." },
    { type: "longtext", key: "a_event", prompt: "A — Activating event: what happened?", help: "Just the facts, like a camera would see it.", placeholder: "e.g. I opened my inbox on Sunday night and saw a message from my manager", examples: ["I saw a message from my manager and didn't open it", "A friend didn't reply to my text all day", "I made a mistake in front of other people", "I woke up already dreading the day"] },
    { type: "longtext", key: "b_belief", prompt: "B — Belief: what went through your mind?", help: "Word for word if you can. You don't have to argue with it.", placeholder: "e.g. If I got this wrong, everything falls apart", examples: ["If I got this wrong, everything falls apart", "They're annoyed with me and I've ruined it", "I always mess this up", "I can't cope with this"] },
    { type: "scale", key: "belief_before", prompt: "How much do you believe that thought right now?", low: "Not at all", high: "Completely" },
    { type: "multi_choice", key: "thinking_styles", prompt: "Does that thought fit any of these patterns?", help: "Most of us run the same two or three. Spotting yours isn't self-criticism — it's the useful bit. Tap any that fit.", optional: true, options: ["Catastrophising — jumping to the worst outcome", "Mind reading — assuming I know what they think", "All-or-nothing — total success or total failure", "Overgeneralising — one time becomes always", "Personalising — making it about me", "Should statements — I ought to be handling this", "Emotional reasoning — it feels true, so it is", "Filtering — only the bad part sticks", "Labelling — calling myself a name"] },
    { type: "longtext", key: "c_consequence", prompt: "C — Consequence: how did you feel, and what did you do?", help: "Feelings and actions both count.", placeholder: "e.g. Chest went tight, I closed the laptop and avoided it all evening", examples: ["Chest went tight and I avoided it all evening", "I went quiet and stopped replying to people", "I over-explained and apologised too much", "I couldn't settle, kept checking my phone"] },
    { type: "single_choice", key: "reframe_lens", prompt: "Try one wider view", help: "Pick whichever feels least forced. Skipping is fine.", optional: true, options: ["What would I tell a friend in this exact situation?", "What else could explain this?", "What part of this can I actually control?", "What would I think about this in a week?"] },
    { type: "longtext", key: "wider_view", prompt: "So — what's a slightly wider way to hold it?", help: "Not forced positivity. Just a little more room. Tap an example if you're stuck.", optional: true, placeholder: "e.g. One message isn't the whole story; I can read it properly tomorrow", examples: ["One message isn't the whole story — I can read it properly tomorrow", "I don't actually know what they're thinking yet", "This is one moment, not the whole pattern", "I'd tell a friend this was understandable, not a failure", "The part I control is what I do next, not what already happened"] },
    { type: "scale", key: "belief_after", prompt: "And now — how much do you believe the original thought?", low: "Not at all", high: "Completely" }
  ]
};
/* ===== Shared worksheet engine — identical in every worksheet artboard ===== */
var CHOICE = "display:flex;align-items:center;gap:12px;min-height:52px;padding:8px 14px;border:2.5px solid #191323;border-radius:16px;font-size:15px;font-weight:700;line-height:1.3;";
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { i: -1, ans: {}, other: {}, routed: false, saved: false }; }
  setAns(k, v) { var a = Object.assign({}, this.state.ans); a[k] = v; this.setState({ ans: a, saved: false }); }
  renderVals() {
    var s = this.state, self = this, steps = WS.steps, n = steps.length;
    var cur = steps[Math.max(0, Math.min(s.i, n - 1))];
    var val = s.ans[cur.key];
    var st = {
      prompt: cur.prompt || cur.title || "", help: cur.help || "", hasHelp: !!cur.help, body: cur.body || "",
      isInfo: cur.type === "info", isText: cur.type === "longtext" || cur.type === "text", isScale: cur.type === "scale",
      isChoice: cur.type === "single_choice" || cur.type === "multi_choice", isGate: cur.type === "safety_gate",
      value: typeof val === "string" ? val : "", placeholder: cur.placeholder || "", rows: cur.type === "text" ? "2" : "4",
      onText: function (e) { self.setAns(cur.key, e.target.value); },
      hasExamples: !!(cur.examples && cur.examples.length),
      examples: (cur.examples || []).map(function (t) { return { t: t, use: function () { self.setAns(cur.key, t); } }; }),
      low: cur.low || "", high: cur.high || "", yes: cur.yesLabel || "", no: cur.noLabel || "",
      allowOther: !!cur.allowOther, other: s.other[cur.key] || "",
      onOther: function (e) { var o = Object.assign({}, s.other); o[cur.key] = e.target.value; self.setState({ other: o }); },
      scale: [], options: []
    };
    if (cur.type === "scale") for (var v = 0; v <= 10; v++) (function (v) {
      var on = val === v, tint = v <= 3 ? "#CDF3EA" : (v <= 6 ? "#FFEBAE" : "#E9DFFD");
      st.scale.push({ v: String(v), on: on ? "true" : "false", pick: function () { self.setAns(cur.key, v); },
        style: "height:48px;border:2.5px solid #191323;border-radius:14px;font-family:'Bricolage Grotesque',sans-serif;font-weight:800;font-size:18px;box-shadow:" + (on ? "3px 3px 0 #191323" : "none") + ";background:" + (on ? "#8B5CF6" : tint) + ";color:" + (on ? "#FFFDF8" : "#191323") + ";" });
    })(v);
    if (st.isChoice) {
      var multi = cur.type === "multi_choice";
      st.options = cur.options.map(function (t) {
        var on = multi ? (val || []).indexOf(t) !== -1 : val === t;
        return { t: t, on: on ? "true" : "false", tick: on ? "#191323" : "transparent",
          pick: function () {
            if (multi) { var arr = (val || []).slice(); if (on) arr = arr.filter(function (x) { return x !== t; }); else arr.push(t); self.setAns(cur.key, arr); }
            else self.setAns(cur.key, on ? null : t);
          },
          box: "width:24px;height:24px;flex-shrink:0;border:2.5px solid #191323;border-radius:" + (multi ? "7px" : "50%") + ";display:grid;place-items:center;background:" + (on ? "#2FC6B0" : "#FFFDF8") + ";",
          style: CHOICE + "box-shadow:" + (on ? "3px 3px 0 #191323" : "none") + ";background:" + (on ? WS.accent : "#FFFDF8") + ";" };
      });
    }
    var answered = val !== undefined && val !== null && val !== "" && !(Array.isArray(val) && !val.length);
    var gate = steps.filter(function (x) { return x.type === "safety_gate"; })[0];
    var recap = steps.filter(function (x) { return x.key && x.type !== "safety_gate" && x.type !== "scale"; }).map(function (x) {
      var a = s.ans[x.key]; var o = s.other[x.key];
      var parts = [].concat(Array.isArray(a) ? a : (a ? [a] : [])).concat(o ? [o] : []);
      return parts.length ? { q: x.prompt, a: parts.join(" · ") } : null;
    }).filter(Boolean);
    var A = s.ans[WS.compare[0]], B = s.ans[WS.compare[1]];
    var hasCmp = A !== undefined && B !== undefined;
    return {
      wsName: WS.name, framework: WS.framework, condition: WS.condition, accent: WS.accent, lede: WS.lede, why: WS.why,
      stepCount: String(n),
      isIntro: s.i < 0 && !s.routed, inSteps: s.i >= 0 && s.i < n && !s.routed, isSummary: s.i >= n && !s.routed, isRouted: s.routed,
      begin: function () { self.setState({ i: 0 }); },
      st: st, stepOf: (Math.min(s.i, n - 1) + 1) + " of " + n,
      bar: "display:block;height:100%;width:" + ((s.i + 1) / n * 100) + "%;background:#8B5CF6;",
      showNav: cur.type !== "safety_gate",
      nextLabel: s.i === n - 1 ? "Finish" : (answered || cur.type === "info" ? "Next" : (cur.optional ? "Skip" : "Next")),
      next: function () { self.setState({ i: s.i + 1 }); },
      back: function () { self.setState({ i: s.i - 1 }); },
      gateYes: function () { self.setState({ routed: true }); },
      routeMessage: gate ? gate.routeMessage : "",
      recap: recap, hasCompare: hasCmp, cmpA: String(A), cmpB: String(B),
      cmpLine: hasCmp ? (A - B > 0 ? "Down " + (A - B) + ". That counts." : "It's still there — that's okay. You looked at it, which is the work.") : "",
      save: function () { self.setState({ saved: true }); },
      saveLabel: s.saved ? "Saved privately" : "Save privately",
      saveStyle: "height:56px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.saved ? "#CDF3EA" : "#8B5CF6") + ";color:" + (s.saved ? "#191323" : "#FFFDF8") + ";"
    };
  }
}

Component.kind = "abc-model";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-WsABC ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Toolkit" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 6 L18 18 M18 6 L6 18"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>{v.wsName}</div><__A href="/today?urgent=1" aria-label="Help now" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 24px","display":"flex","flexDirection":"column","gap":"14px"}}>{(v.isIntro) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><div style={{"display":"flex","gap":"8px","flexWrap":"wrap"}}><span style={__S(`font-size:12px;font-weight:700;padding:4px 11px;border:2px solid #191323;border-radius:999px;background:${v.accent}`)}>{v.framework}</span><span style={{"fontSize":"12px","fontWeight":"700","padding":"4px 11px","border":"2px solid #191323","borderRadius":"999px","background":"#FFFDF8"}}>{v.condition}</span></div><h1 style={{"fontSize":"38px"}}>{v.wsName}</h1><p style={{"fontSize":"17px","lineHeight":"1.5"}}>{v.lede}</p><div style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"20px","padding":"14px","display":"flex","flexDirection":"column","gap":"6px"}}><p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159"}}>Why this works</p><p style={{"fontSize":"14px","lineHeight":"1.5","color":"#4A4159"}}>{v.why}</p></div><p style={{"fontSize":"13.5px","color":"#4A4159"}}>{v.stepCount}{" short prompts · skip anything that doesn't fit · nothing is saved unless you choose"}</p><button className="press" onClick={v.begin} style={{"height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}>Start</button></div></>) : null}{(v.inSteps) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><div style={{"display":"flex","alignItems":"center","gap":"10px"}}><div style={{"flex":"1","height":"10px","border":"2px solid #191323","borderRadius":"999px","background":"#FFFDF8","overflow":"hidden"}}><span style={__S(v.bar)}></span></div><span style={{"fontSize":"12px","fontWeight":"700","color":"#4A4159"}}>{v.stepOf}</span></div><h2 style={{"fontSize":"26px","lineHeight":"1.15"}}>{v.st.prompt}</h2>{(v.st.hasHelp) ? (<><p style={{"fontSize":"14.5px","color":"#4A4159","lineHeight":"1.45"}}>{v.st.help}</p></>) : null}{(v.st.isInfo) ? (<><div style={{"background":"#FFEBAE","border":"2.5px solid #191323","borderRadius":"20px","padding":"16px"}}><p style={{"fontSize":"16px","lineHeight":"1.5"}}>{v.st.body}</p></div></>) : null}{(v.st.isText) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"10px"}}><label htmlFor="ans" style={{"position":"absolute","width":"1px","height":"1px","overflow":"hidden"}}>{v.st.prompt}</label><textarea id="ans" value={(v.st.value) ?? ""} onChange={v.st.onText} placeholder={v.st.placeholder} rows={v.st.rows} style={{"border":"2.5px solid #191323","borderRadius":"16px","padding":"12px 14px","fontSize":"16px","lineHeight":"1.45","background":"#FFFDF8","resize":"none","outline":"none"}}></textarea>{(v.st.hasExamples) ? (<><p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159"}}>Tap one to start from it</p><div style={{"display":"flex","flexDirection":"column","gap":"8px"}}>{(v.st.examples || []).map((e, $index) => (<__F key={$index}><button onClick={e.use} style={{"minHeight":"44px","padding":"8px 14px","textAlign":"left","border":"2px dashed #7E7490","borderRadius":"14px","background":"transparent","fontSize":"14.5px","lineHeight":"1.35"}}>{e.t}</button></__F>))}</div></>) : null}</div></>) : null}{(v.st.isScale) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"8px"}}><div style={{"display":"grid","gridTemplateColumns":"repeat(6, minmax(0, 1fr))","gap":"8px"}}>{(v.st.scale || []).map((n, $index) => (<__F key={$index}><button onClick={n.pick} aria-pressed={n.on} style={__S(n.style)}>{n.v}</button></__F>))}</div><div style={{"display":"flex","fontSize":"12.5px","fontWeight":"700","color":"#7E7490"}}><span style={{"flex":"1"}}>{"0 · "}{v.st.low}</span><span>{"10 · "}{v.st.high}</span></div></div></>) : null}{(v.st.isChoice) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"8px"}}>{(v.st.options || []).map((o, $index) => (<__F key={$index}><button className="press" onClick={o.pick} aria-pressed={o.on} style={__S(o.style)}><span style={__S(o.box)}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={o.tick} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 L10 17 L19 7"></path></svg></span><span style={{"flex":"1","textAlign":"left"}}>{o.t}</span></button></__F>))}{(v.st.allowOther) ? (<><label htmlFor="other" style={{"position":"absolute","width":"1px","height":"1px","overflow":"hidden"}}>Write your own</label><input id="other" value={(v.st.other) ?? ""} onChange={v.st.onOther} placeholder="…or write your own" style={{"height":"50px","border":"2.5px solid #191323","borderRadius":"14px","padding":"0 14px","fontSize":"15px","background":"#FFFDF8","outline":"none"}} /></>) : null}</div></>) : null}{(v.st.isGate) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"10px"}}><button className="press" onClick={v.gateYes} style={{"minHeight":"58px","padding":"0 16px","textAlign":"left","border":"2.5px solid #191323","borderRadius":"16px","background":"#FFDBD6","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}>{v.st.yes}</button><button className="press" onClick={v.next} style={{"minHeight":"58px","padding":"0 16px","textAlign":"left","border":"2.5px solid #191323","borderRadius":"16px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}>{v.st.no}</button></div></>) : null}{(v.showNav) ? (<><div style={{"display":"flex","gap":"10px","marginTop":"4px"}}><button onClick={v.back} style={{"height":"56px","padding":"0 18px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","fontWeight":"700","fontSize":"15px"}}>Back</button><button className="press" onClick={v.next} style={{"flex":"1","height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}>{v.nextLabel}</button></div></>) : null}</div></>) : null}{(v.isRouted) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px","paddingTop":"12px"}}><h1 style={{"fontSize":"30px"}}>Let's get real support.</h1><p style={{"fontSize":"17px","lineHeight":"1.5"}}>{v.routeMessage}</p><__A className="press" href="/today?urgent=1" style={{"display":"flex","alignItems":"center","justifyContent":"center","height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#E9DFFD","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px","textDecoration":"none","color":"#191323"}}>Open my Safety Net</__A><__A href="SafetyGateway.dc.html" style={{"textAlign":"center","fontWeight":"700","fontSize":"15px","padding":"6px"}}>Verified lines</__A></div></>) : null}{(v.isSummary) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><h1 style={{"fontSize":"34px"}}>That's the whole thing.</h1>{(v.hasCompare) ? (<><div style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"20px","boxShadow":"3px 3px 0 #191323","padding":"16px","display":"flex","alignItems":"center","gap":"14px"}}><div style={{"display":"flex","alignItems":"center","gap":"8px","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"30px"}}><span>{v.cmpA}</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 H19 M13 6 L19 12 L13 18"></path></svg><span>{v.cmpB}</span></div><p style={{"fontSize":"14px","lineHeight":"1.4","flex":"1"}}>{v.cmpLine}</p></div></>) : null}<p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159"}}>In your words</p>{(v.recap || []).map((r, $index) => (<__F key={$index}><div style={{"background":"#FFFDF8","border":"2px solid #191323","borderRadius":"16px","padding":"12px 14px","display":"flex","flexDirection":"column","gap":"4px"}}><p style={{"fontSize":"12px","fontWeight":"700","color":"#4A4159"}}>{r.q}</p><p style={{"fontSize":"15px","lineHeight":"1.4"}}>{r.a}</p></div></__F>))}<button className="press" onClick={v.save} style={__S(v.saveStyle)}>{v.saveLabel}</button><__A href="Toolkit.dc.html" style={{"textAlign":"center","fontWeight":"700","fontSize":"15px","padding":"6px"}}>Not now — back to the Toolkit</__A></div></>) : null}</main></div>
  );
};

export default Component;
