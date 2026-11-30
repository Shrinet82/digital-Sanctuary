/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (TaskDecomp.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./TaskDecomp.css";
import { splitTask } from "@/app/ai";

var BLOCKERS = ["Getting started","Too big / overwhelmed","Time blindness","Can't prioritise","Keep getting distracted","Emotional friction"];
function steps(g) {
  g = (g || "").trim() || "the task";
  return [
    { text: "Put the one thing you need where you can see it", hint: "materials in reach", two: true },
    { text: "Open or lay out what “" + g + "” needs", hint: "reduce it to one screen or page" },
    { text: "Do the smallest visible piece", hint: "e.g. fill just the first field" },
    { text: "Set a 10-minute timer and continue", hint: "stop when it rings — that's a win" },
    { text: "Park the rest with a note for next time", hint: "protect working memory" }
  ];
}
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { stage: "setup", blocker: null, goal: "", done: {}, saved: false, ai: null, aiBusy: false, aiMsg: "" }; }
  renderVals() {
    var s = this.state, self = this;
    var list = s.ai || steps(s.goal);
    var n = Object.keys(s.done).filter(function (k) { return s.done[k]; }).length;
    return {
      isSetup: s.stage === "setup", isSteps: s.stage === "steps",
      blockers: BLOCKERS.map(function (b) {
        var on = s.blocker === b;
        return { label: b, on: on ? "true" : "false", pick: function () { self.setState({ blocker: b }); },
          style: "min-height:44px;padding:0 14px;border:2.5px solid #191323;border-radius:999px;font-size:14px;font-weight:700;box-shadow:" + (on ? "3px 3px 0 #191323" : "none") + ";background:" + (on ? "#FFD84D" : "#FFFDF8") + ";" };
      }),
      goal: s.goal, onGoal: function (e) { self.setState({ goal: e.target.value }); },
      build: function () { self.setState({ stage: "steps", done: {}, saved: false, ai: null }); },
      aiOn: !!(self.props.data && self.props.data.aiOn),
      aiLabel: s.aiBusy ? "Thinking of steps…" : (s.aiMsg || "Or: suggest steps from my words (AI)"),
      aiSplit: function () {
        if (s.aiBusy) return;
        if (!(s.goal || "").trim()) { self.setState({ aiMsg: "Type the task first, then tap again" }); return; }
        self.setState({ aiBusy: true, aiMsg: "" });
        splitTask({ goal: s.goal, blocker: s.blocker }).then(function (r) {
          if (r.ok) self.setState({ aiBusy: false, ai: r.steps.map(function (x, i) { return { text: x.text, hint: x.hint, two: i === 0 }; }), stage: "steps", done: {}, saved: false });
          else self.setState({ aiBusy: false, aiMsg: r.error === "limit" ? "That's today's AI limit. The regular steps still work" : "Couldn't suggest steps right now. Use the regular ones" });
        }).catch(function () { self.setState({ aiBusy: false, aiMsg: "Couldn't suggest steps right now. Use the regular ones" }); });
      },
      blockerLine: (s.ai ? "Suggested by AI from your words · change anything · " : "") + (s.blocker ? "Blocked by: " + s.blocker : "Your steps"),
      goalTitle: (s.goal || "").trim() || "The task",
      steps: list.map(function (x, i) {
        var on = !!s.done[i];
        return { text: x.text, hint: x.hint, two: !!x.two, on: on ? "true" : "false",
          toggle: function () { var d = Object.assign({}, s.done); d[i] = !on; self.setState({ done: d, saved: false }); },
          tick: on ? "#191323" : "transparent",
          box: "width:32px;height:32px;flex-shrink:0;border:2.5px solid #191323;border-radius:10px;display:grid;place-items:center;background:" + (on ? "#2FC6B0" : "#FFFDF8") + ";",
          textStyle: "font-size:15.5px;font-weight:700;line-height:1.3;" + (on ? "text-decoration:line-through;text-decoration-thickness:2px;" : ""),
          style: "display:flex;align-items:center;gap:12px;padding:12px 14px;margin-left:" + (i * 10) + "px;border:2.5px solid #191323;border-radius:18px;box-shadow:" + (i === 0 ? "5px 5px 0 #191323" : "3px 3px 0 #191323") + ";background:" + (on ? "#CDF3EA" : (i === 0 ? "#FFEBAE" : "#FFFDF8")) + ";" };
      }),
      save: function () { self.setState({ saved: true }); },
      saveLabel: s.saved ? "Plan saved privately" : (n ? "Save plan · " + n + " done" : "Save plan"),
      saveStyle: "height:56px;margin-top:4px;border:2.5px solid #191323;border-radius:14px;box-shadow:3px 3px 0 #191323;font-weight:700;font-size:16px;background:" + (s.saved ? "#CDF3EA" : "#8B5CF6") + ";color:" + (s.saved ? "#191323" : "#FFFDF8") + ";",
      restart: function () { self.setState({ stage: "setup", goal: "", blocker: null, done: {}, saved: false, ai: null, aiMsg: "" }); }
    };
  }
}

Component.kind = "task-decomposer";

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-TaskDecomp ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><__A href="Toolkit.dc.html" aria-label="Back to the Toolkit" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></__A><div style={{"flex":"1","textAlign":"center","fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"17px"}}>Task Decomposer</div><__A href="/today?urgent=1" aria-label="Help now" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg></__A></header><main style={{"flex":"1","overflowY":"auto","padding":"8px 20px 28px","display":"flex","flexDirection":"column","gap":"14px"}}>{(v.isSetup) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><h1 style={{"fontSize":"30px"}}>What's blocking you right now?</h1><div style={{"display":"flex","flexWrap":"wrap","gap":"8px"}}>{(v.blockers || []).map((b, $index) => (<__F key={$index}><button className="press" onClick={b.pick} aria-pressed={b.on} style={__S(b.style)}>{b.label}</button></__F>))}</div><label htmlFor="goal" style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"20px","marginTop":"8px"}}>What's the one thing?</label><input id="goal" value={(v.goal) ?? ""} onChange={v.onGoal} placeholder="e.g. submit the reimbursement form" style={{"height":"54px","border":"2.5px solid #191323","borderRadius":"14px","padding":"0 14px","fontSize":"16px","background":"#FFFDF8","outline":"none"}} /><button className="press" onClick={v.build} style={{"height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px","marginTop":"4px"}}>Break it down</button>{v.aiOn ? (<button type="button" onClick={v.aiSplit} style={{"minHeight":"48px","padding":"0 14px","border":"2px dashed #191323","borderRadius":"14px","background":"transparent","fontWeight":"700","fontSize":"14.5px","color":"#4A4159","cursor":"pointer"}}>{v.aiLabel}</button>) : null}</div></>) : null}{(v.isSteps) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"12px"}}><p style={{"fontSize":"13px","fontWeight":"700","color":"#4A4159"}}>{v.blockerLine}</p><h1 style={{"fontSize":"28px"}}>{v.goalTitle}</h1><p style={{"fontSize":"14px","color":"#4A4159"}}>Just the first step counts. The rest is there if you want it.</p>{(v.steps || []).map((st, $index) => (<__F key={$index}><button className="press" onClick={st.toggle} aria-pressed={st.on} style={__S(st.style)}><span style={__S(st.box)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={st.tick} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 L10 17 L19 7"></path></svg></span><span style={{"flex":"1","textAlign":"left","display":"flex","flexDirection":"column","gap":"3px"}}><span style={__S(st.textStyle)}>{st.text}</span><span style={{"fontSize":"12.5px","color":"#4A4159"}}>{st.hint}</span></span>{(st.two) ? (<><span style={{"flexShrink":"0","fontSize":"11px","fontWeight":"700","padding":"3px 8px","border":"2px solid #191323","borderRadius":"999px","background":"#FFD84D"}}>under 2 min</span></>) : null}</button></__F>))}<button className="press" onClick={v.save} style={__S(v.saveStyle)}>{v.saveLabel}</button><button onClick={v.restart} style={{"height":"44px","border":"0","background":"none","fontWeight":"700","fontSize":"14px","color":"#6D3FE0"}}>Start a different task</button></div></>) : null}</main></div>
  );
};

export default Component;
