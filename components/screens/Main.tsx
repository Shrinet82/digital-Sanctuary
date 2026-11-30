/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (Main.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./Main.css";
import { saveCheckIn } from "@/app/actions";
import { localDay } from "@/lib/days";
import { PATH } from "@/lib/path";

var B1 = "M50 6 C77 6 93 27 91 55 C89 83 71 95 48 94 C24 93 8 79 9 53 C10 27 24 6 50 6 Z";
var B2 = "M50 24 C77 22 95 42 92 66 C90 88 70 96 48 95 C24 94 7 85 9 63 C11 42 25 26 50 24 Z";
var MOODS = [
  { id: "rough", label: "Rough", color: "#7E6FA3", body: B2, tf: "rotate(-9 50 60)", eyeL: "M30 58 L42 63", eyeR: "M58 63 L70 58", mouth: "M35 81 Q42 74 50 81 Q58 88 65 81", extra: "M26 6 q5 -7 10 0 q5 -7 10 0 q5 -7 10 0 q5 -7 10 0 q5 -7 10 0", extraFill: "none" },
  { id: "low", label: "Low", color: "#A7C4F2", body: B1, tf: "rotate(-3 50 50)", eyeL: "M35 52 L35 55", eyeR: "M64 52 L64 55", mouth: "M38 77 Q50 67 62 77", extra: "M73 58 Q78 66 75 70 Q71 72 70 67 Q70 63 73 58 Z", extraFill: "#FFFDF8" },
  { id: "flat", label: "Flat", color: "#E3DCEB", body: B1, tf: "rotate(0 50 50)", eyeL: "M35 50 L35 54", eyeR: "M64 50 L64 54", mouth: "M38 72 L62 72", extra: "M0 0", extraFill: "none" },
  { id: "okay", label: "Okay", color: "#8FE0CF", body: B1, tf: "rotate(2 50 50)", eyeL: "M35 49 L35 53", eyeR: "M64 49 L64 53", mouth: "M37 67 Q50 78 63 67", extra: "M0 0", extraFill: "none" },
  { id: "good", label: "Good", color: "#FFD84D", body: B1, tf: "rotate(5 50 50)", eyeL: "M29 52 Q35 43 41 52", eyeR: "M58 52 Q64 43 70 52", mouth: "M33 63 Q50 86 67 63", extra: "M90 -6 L93 3 L102 6 L93 9 L90 18 L87 9 L78 6 L87 3 Z", extraFill: "#FFFDF8" }
];
var LOUD = [["anxious","Anxious"],["cant_start","Can't start"],["empty","Empty"],["craving","Craving"],["restless","Restless"],["angry","Angry"],["numb","Numb"],["overwhelmed","Overwhelmed"],["cant_sleep","Can't sleep"],["fine","Fine"]];
var CTX = ["Slept badly","Ate","Moved","Saw someone","Alone all day","Work","Family","Money","Health","Screen all day"];
var WANTS = [
  ["calm","Calm me down","M3 12 Q7.5 7 12 12 T21 12 M3 17 Q7.5 12 12 17 T21 17"],
  ["start","Help me start","M6 4 L19 12 L6 20 Z"],
  ["lift","Lift me a bit","M12 20 V5 M6 11 L12 5 L18 11"],
  ["urge","Get through this urge","M2 15 Q6 6 11 12 Q15 17 22 8 M2 20 H22"],
  ["log","Just log it","M5 12 L10 17 L19 7"],
  ["surprise","Surprise me","M12 3 L14 10 L21 12 L14 14 L12 21 L10 14 L3 12 L10 10 Z"]
];
var LANES = {
  right_now: ["Right now", "#CDF3EA"], racing: ["Racing thoughts", "#E9DFFD"],
  low: ["Low mood", "#FFEBAE"], cant_start: ["Can't start", "#FFD84D"], substance: ["Substance use", "#FFDBD6"]
};
var MOD = {
  "ground-and-settle": ["Ground & Settle", "right_now", "A short paced-breathing practice. Follow the circle; leave whenever you like."],
  "ride-the-wave": ["Ride the Wave", "right_now", "A timed container for an urge or spike — something to do while it passes, not a plan for later."],
  "grounding-54321": ["5-4-3-2-1", "right_now", "A guided sensory countdown — five things you see, down to one thing you taste."],
  "body-settle": ["Body Settle", "right_now", "Progressive muscle release — tense one group at a time, then let it all go."],
  "card-deck": ["Card Deck", "racing", "Swipe away unhelpful self-talk, keep the supportive. Sixty seconds, no typing."],
  "problem-ladder": ["Problem Ladder", "racing", "Vague dread, narrowed down: the whole thing → one piece → one doable move."],
  "one-small-action": ["One Small Action", "low", "One achievable, kind, or connecting action — sized for today, whatever today looks like."],
  "values-to-action": ["Values to Action", "low", "Not what you should do — what matters to you. Then one tiny, voluntary step toward it."],
  "before-after": ["Before / After", "low", "Rate your mood, do one small thing, rate it again — watch doing lift mood, in your own numbers."],
  "gentle-rhythm": ["Gentle Rhythm", "low", "Rebuild routine without a rigid schedule — pick anchors for today, no times attached."],
  "energy-aware-week": ["Energy-Aware Week", "low", "A week planned from your real capacity, not an ideal one. Move or drop anything, no penalty."],
  "whats-blocking-me": ["What's Blocking Me?", "cant_start", "Name the friction and get routed straight to the tool built for it."],
  "task-decomposer": ["Task Decomposer", "cant_start", "Turn one goal into small, observable steps — starting with one under two minutes."],
  "time-container": ["Time Container", "cant_start", "One block of focus with a soft start and a soft landing. The container does the holding."],
  "priority-lens": ["Priority Lens", "cant_start", "When everything feels urgent: sort each task through one lens and get a list of three, never a wall."],
  "trigger-map": ["Trigger & Support Map", "substance", "Map what tends to come before an urge, pre-choose an alternative, and name who you'd contact."]
};
var HREF = {
  "ground-and-settle": "GroundSettle.dc.html", "ride-the-wave": "Wave.dc.html", "grounding-54321": "FiveSenses.dc.html", "body-settle": "BodySettle.dc.html",
  "card-deck": "CardDeck.dc.html", "problem-ladder": "ProblemLadder.dc.html", "one-small-action": "SmallAction.dc.html", "values-to-action": "ValuesAction.dc.html",
  "before-after": "BeforeAfter.dc.html", "gentle-rhythm": "GentleRhythm.dc.html", "energy-aware-week": "EnergyWeek.dc.html", "whats-blocking-me": "Blocking.dc.html",
  "task-decomposer": "TaskDecomp.dc.html", "time-container": "TimeContainer.dc.html", "priority-lens": "PriorityLens.dc.html", "trigger-map": "TriggerMap.dc.html"
};
var SURPRISE = ["ground-and-settle","one-small-action","values-to-action","time-container","priority-lens","energy-aware-week","grounding-54321","card-deck","before-after","body-settle","gentle-rhythm","problem-ladder"];

function recommend(mood, loud, want) {
  var has = function (x) { return loud.indexOf(x) !== -1; };
  if (mood === "rough" && has("craving")) return ["ride-the-wave", "You said it's rough right now and craving is loud — this is the one for holding on.", ["trigger-map", "ground-and-settle"]];
  if (mood === "rough") return ["ground-and-settle", "You said it's rough right now, so this asks the least of you.", ["one-small-action", "task-decomposer"]];
  if (want === "urge") return ["ride-the-wave", "You said you want to get through this urge. This is a timed container built for exactly that.", ["trigger-map", "ground-and-settle"]];
  if (want === "calm") return ["ground-and-settle", "You said you wanted to feel calmer, so let's start there.", ["one-small-action", "task-decomposer"]];
  if (want === "start") return ["whats-blocking-me", "You said you want help starting. Let's name what's actually in the way first.", ["task-decomposer", "priority-lens"]];
  if (want === "lift") return ["one-small-action", "You said you want a lift, so here's one small, achievable thing.", ["values-to-action", "ground-and-settle"]];
  if (has("cant_start")) return ["task-decomposer", "Can't start was the loudest thing you flagged, so we start with one concrete next step.", ["priority-lens", "time-container"]];
  if (has("anxious")) return ["card-deck", "Anxious was the loudest thing you flagged — a quick pass through the deck can take the edge off the noise.", ["ground-and-settle", "grounding-54321"]];
  if (want === "surprise") {
    var key = "2026-10-11", h = 0;
    for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    var id = SURPRISE[h % SURPRISE.length];
    var rest = SURPRISE.filter(function (x) { return x !== id; }).slice(0, 2);
    return [id, "You asked us to pick. This is today's pick — same day, same pick, if you check back.", rest];
  }
  return ["one-small-action", "Nothing urgent stood out, so here's a gentle starting point. Pick something else below if it fits better.", ["ground-and-settle", "values-to-action"]];
}

var CHIP = "min-height:46px;padding:0 16px;border:2.5px solid #191323;border-radius:999px;font-size:15px;font-weight:700;box-shadow:3px 3px 0 #191323;";

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { screen: "today", mood: null, loud: [], ctx: [], want: null, done: false, urgent: !!props.openUrgent };
  }
  /** Saves (first call) or updates (later calls) today's check-in: the tap itself is already a log entry. */
  sync(over) {
    var self = this, s = this.state;
    var c = Object.assign({ mood: s.mood, loud: s.loud, ctx: s.ctx, want: s.want, word: this.word || null }, over || {});
    this.ciP = (this.ciP || Promise.resolve()).then(function () {
      return saveCheckIn({ id: self.ciId, day: localDay(), mood: c.mood, loudest: c.loud, context: c.ctx, want: c.want, oneWord: c.word })
        .then(function (r) { if (r.ok) self.ciId = r.id; });
    }).catch(function () { /* offline: the next tap retries */ });
  }
  renderVals() {
    var s = this.state, self = this;
    var set = function (p) { self.setState(p); };
    var D = this.props.data || {};
    var pd = D.pathDay || 1;
    var cur = MOODS.filter(function (m) { return m.id === s.mood; })[0] || MOODS[2];

    var moods = MOODS.map(function (m) {
      var on = s.done && s.mood === m.id;
      return Object.assign({}, m, {
        pick: function () { self.ciId = undefined; self.word = null; set({ mood: m.id, screen: "s2", loud: [], ctx: [], want: null }); self.sync({ mood: m.id, loud: [], ctx: [], want: null }); },
        tileStyle: "display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 0 8px;border:2.5px solid #191323;border-radius:16px;box-shadow:3px 3px 0 #191323;background:" + (on ? m.color : "#FFFDF8") + ";"
      });
    });

    var loud = LOUD.map(function (l) {
      var on = s.loud.indexOf(l[0]) !== -1;
      var full = !on && s.loud.length >= 3;
      return {
        label: l[1], on: on ? "true" : "false",
        toggle: function () {
          if (full) return;
          var next = on ? s.loud.filter(function (x) { return x !== l[0]; }) : s.loud.concat([l[0]]);
          set({ loud: next });
        },
        style: CHIP + "background:" + (on ? "#8B5CF6" : "#FFFDF8") + ";color:" + (on ? "#FFFDF8" : "#191323") + ";opacity:" + (full ? "0.4" : "1") + ";"
      };
    });

    var ctx = CTX.map(function (c) {
      var on = s.ctx.indexOf(c) !== -1;
      return {
        label: c, on: on ? "true" : "false",
        toggle: function () { set({ ctx: on ? s.ctx.filter(function (x) { return x !== c; }) : s.ctx.concat([c]) }); },
        style: CHIP + "background:" + (on ? "#2FC6B0" : "#FFFDF8") + ";"
      };
    });

    var wants = WANTS.map(function (w) {
      var bg = w[0] === "log" ? "#FFEBAE" : (w[0] === "urge" ? "#DCE7FB" : "#FFFDF8");
      return {
        label: w[1], icon: w[2],
        pick: function () { set({ want: w[0], done: true, screen: w[0] === "log" ? "logged" : "result" }); self.sync({ want: w[0], loud: s.loud, ctx: s.ctx }); },
        style: "display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:14px;min-height:104px;padding:14px;text-align:left;border:2.5px solid #191323;border-radius:18px;box-shadow:3px 3px 0 #191323;font-size:16px;font-weight:700;background:" + bg + ";"
      };
    });

    var r = recommend(cur.id, s.loud, s.want);
    var m0 = MOD[r[0]], lane = LANES[m0[1]];
    var reco = {
      title: m0[0], desc: m0[2], reason: r[1], lane: lane[0],
      laneStyle: "align-self:flex-start;font-size:12px;font-weight:700;padding:4px 11px;border:2px solid #191323;border-radius:999px;background:" + lane[1] + ";",
      href: HREF[r[0]] || "Toolkit.dc.html",
      alts: r[2].map(function (id) { return { title: MOD[id][0], desc: MOD[id][2], href: HREF[id] || "Toolkit.dc.html" }; })
    };

    var stepNo = { s2: 2, s3: 3, s4: 4 }[s.screen] || 1;
    var steps = [1, 2, 3, 4].map(function (n) {
      return { style: "height:10px;border-radius:999px;border:2px solid #191323;background:" + (n <= stepNo ? "#8B5CF6" : "#FFFDF8") + ";" };
    });

    var LET = ["S", "M", "T", "W", "T", "F", "S"];
    var weekData = (D.week || []).map(function (w, i, a) {
      return [LET[new Date(w.day + "T00:00:00").getDay()], (i === a.length - 1 && s.done) ? cur.id : w.mood];
    });
    var week = weekData.map(function (w, i) {
      var m = MOODS.filter(function (x) { return x.id === w[1]; })[0];
      var today = i === 6;
      var bg = m ? m.color : (today ? "#FFFDF8" : "#F5EBDD");
      var border = m ? "2.5px solid #191323" : (today ? "2.5px dashed #191323" : "2px solid #D9CDBB");
      return { d: w[0], style: "width:100%;aspect-ratio:1;border-radius:10px;background:" + bg + ";border:" + border + ";box-shadow:" + (m ? "3px 3px 0 #191323" : "none") + ";" };
    });

    var pathDays = [];
    for (var i = 1; i <= 14; i++) pathDays.push({ style: "height:8px;border-radius:999px;border:1.5px solid #191323;background:" + (i < pd ? "#191323" : (i === pd ? "#FFD84D" : "#FFFDF8")) + ";" });

    var summary = cur.label + (s.loud.length ? " · " + s.loud.map(function (x) { return LOUD.filter(function (l) { return l[0] === x; })[0][1]; }).join(", ") : "");

    return {
      isToday: s.screen === "today", inFlow: ["s2", "s3", "s4"].indexOf(s.screen) !== -1,
      isS2: s.screen === "s2", isS3: s.screen === "s3", isS4: s.screen === "s4",
      isResult: s.screen === "result", isLogged: s.screen === "logged",
      showNext: s.screen === "s2" || s.screen === "s3",
      nextLabel: s.screen === "s2" ? (s.loud.length ? "Next" : "Skip") : (s.ctx.length ? "Next" : "Skip"),
      beanPrompt: s.done ? "Checked in. Tap again anytime — every check-in counts." : "Tap one. That's already a log entry.",
      moods: moods, loud: loud, ctx: ctx, wants: wants, reco: reco, steps: steps, week: week, pathDays: pathDays, cur: cur, summary: summary,
      next: function () { set({ screen: s.screen === "s2" ? "s3" : "s4" }); self.sync({ loud: s.loud, ctx: s.ctx }); },
      back: function () { set({ screen: { s2: "today", s3: "s2", s4: "s3" }[s.screen] }); },
      goToday: function () { set({ screen: "today" }); },
      urgentOpen: s.urgent,
      openUrgent: function () { set({ urgent: true }); },
      closeUrgent: function () { set({ urgent: false }); },
      people: (D.people || []).map(function (p) { return { name: p.name, tel: String(p.contact || "").replace(/[^\d+]/g, "") }; }),
      worked: D.worked || [],
      lines: (D.lines || []).map(function (l) { return { name: l.name, note: l.note, num: l.num, tel: String(l.num).split(" ")[0].replace(/[^\d+]/g, "") }; }),
      dateLabel: (function () { var d = new Date((D.today || localDay()) + "T00:00:00"); return ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()] + " " + d.getDate() + " " + ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]; })(),
      pathLabel: "The Path · Day " + pd + " of 14",
      pathTitle: PATH[pd - 1][0], pathBlurb: PATH[pd - 1][1], pathHref: PATH[pd - 1][3],
      saveWord: function (e) { self.word = e.target.value; self.sync({ word: e.target.value }); }
    };
  }
}

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-Main ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><div style={{"width":"34px","height":"34px","borderRadius":"11px","background":"#FF6B5E","border":"2.5px solid #191323","boxShadow":"3px 3px 0 #191323","transform":"rotate(-6deg)","display":"grid","placeItems":"center"}}><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z" fill="#FFFDF8" stroke="#191323" strokeWidth="2" strokeLinejoin="round"></path></svg></div><span style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"18px","letterSpacing":"-0.02em"}}>Sanctuary</span><div style={{"flex":"1"}}></div><button className="press" onClick={v.openUrgent} style={{"display":"flex","alignItems":"center","gap":"7px","height":"44px","padding":"0 14px","border":"2.5px solid #191323","borderRadius":"999px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"14px"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg>{" Help now"}</button></header><main className="scroll" style={{"flex":"1","overflowY":"auto","padding":"4px 20px 24px","scrollbarWidth":"none"}}>{(v.isToday) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"18px"}}><div><span style={{"display":"inline-block","fontSize":"12px","fontWeight":"700","padding":"4px 11px","border":"2px solid #191323","borderRadius":"999px","background":"#FFD84D","boxShadow":"2px 2px 0 #191323","transform":"rotate(-1.5deg)"}}>{v.dateLabel}</span><h1 style={{"fontSize":"36px","marginTop":"12px"}}>Hey.<br /><span style={{"backgroundImage":"linear-gradient(transparent 55%, #FFD84D 55%, #FFD84D 92%, transparent 92%)"}}>How are you, right now?</span></h1></div><section style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"5px 5px 0 #191323","padding":"16px 14px 14px"}}><p style={{"fontSize":"13px","fontWeight":"700","color":"#4A4159","margin":"0 4px 12px"}}>{v.beanPrompt}</p><div style={{"display":"grid","gridTemplateColumns":"repeat(5, minmax(0, 1fr))","gap":"6px"}}>{(v.moods || []).map((m, $index) => (<__F key={$index}><button className="press" onClick={m.pick} aria-label={m.label} style={__S(m.tileStyle)}><svg viewBox="-8 -14 116 120" width="46" height="48" aria-hidden="true" style={{"overflow":"visible"}}><g transform={m.tf}><path d={m.body} fill="#191323" transform="translate(5 6)"></path><path d={m.body} fill={m.color} stroke="#191323" strokeWidth="4.5" strokeLinejoin="round"></path><path d={m.eyeL} stroke="#191323" strokeWidth="6.5" strokeLinecap="round" fill="none"></path><path d={m.eyeR} stroke="#191323" strokeWidth="6.5" strokeLinecap="round" fill="none"></path><path d={m.mouth} stroke="#191323" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none"></path><path d={m.extra} fill={m.extraFill} stroke="#191323" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"></path></g></svg><span style={{"fontSize":"12px","fontWeight":"700"}}>{m.label}</span></button></__F>))}</div></section><section style={{"background":"#E9DFFD","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"5px 5px 0 #191323","padding":"16px","display":"flex","flexDirection":"column","gap":"10px"}}><div style={{"display":"flex","alignItems":"center","gap":"8px"}}><span style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159","flex":"1"}}>{v.pathLabel}</span><__A href="PathView.dc.html" style={{"fontSize":"13px","fontWeight":"700"}}>See all 14</__A></div><div style={{"display":"grid","gridTemplateColumns":"repeat(14, minmax(0, 1fr))","gap":"3px"}}>{(v.pathDays || []).map((d, $index) => (<__F key={$index}><span style={__S(d.style)}></span></__F>))}</div><div style={{"display":"flex","alignItems":"center","gap":"12px"}}><div style={{"flex":"1"}}><h3 style={{"fontSize":"20px"}}>{v.pathTitle}</h3><p style={{"fontSize":"14px","color":"#4A4159","marginTop":"3px"}}>{v.pathBlurb}</p></div><__A className="press" href={v.pathHref} style={{"display":"grid","placeItems":"center","width":"48px","height":"48px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","boxShadow":"3px 3px 0 #191323","textDecoration":"none"}} aria-label="Open today's Path step"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFDF8" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 H19 M13 6 L19 12 L13 18"></path></svg></__A></div></section><section><div style={{"display":"flex","alignItems":"baseline","marginBottom":"10px"}}><h3 style={{"fontSize":"20px"}}>This week</h3><div style={{"flex":"1"}}></div><__A href="Ledger.dc.html" style={{"fontSize":"14px","fontWeight":"700"}}>Open Ledger</__A></div><div style={{"display":"grid","gridTemplateColumns":"repeat(7, minmax(0, 1fr))","gap":"7px"}}>{(v.week || []).map((w, $index) => (<__F key={$index}><div style={{"display":"flex","flexDirection":"column","alignItems":"center","gap":"6px"}}><span style={__S(w.style)}></span><span style={{"fontSize":"12px","fontWeight":"700","color":"#4A4159"}}>{w.d}</span></div></__F>))}</div><p style={{"fontSize":"13px","color":"#7E7490","marginTop":"10px"}}>A pale square is just a day you didn't log. Nothing breaks.</p></section></div></>) : null}{(v.inFlow) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"16px"}}><div style={{"display":"flex","alignItems":"center","gap":"12px"}}><button className="press" onClick={v.back} aria-label="Back" style={{"width":"44px","height":"44px","flexShrink":"0","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></button><div style={{"flex":"1","display":"grid","gridTemplateColumns":"repeat(4, minmax(0, 1fr))","gap":"5px"}}>{(v.steps || []).map((st, $index) => (<__F key={$index}><span style={__S(st.style)}></span></__F>))}</div><div style={{"width":"40px","height":"40px","flexShrink":"0"}}><svg viewBox="-8 -14 116 120" width="40" height="40" aria-hidden="true" style={{"overflow":"visible"}}><g transform={v.cur.tf}><path d={v.cur.body} fill="#191323" transform="translate(5 6)"></path><path d={v.cur.body} fill={v.cur.color} stroke="#191323" strokeWidth="5" strokeLinejoin="round"></path><path d={v.cur.eyeL} stroke="#191323" strokeWidth="7" strokeLinecap="round" fill="none"></path><path d={v.cur.eyeR} stroke="#191323" strokeWidth="7" strokeLinecap="round" fill="none"></path><path d={v.cur.mouth} stroke="#191323" strokeWidth="5.5" strokeLinecap="round" fill="none"></path></g></svg></div></div>{(v.isS2) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><h1 style={{"fontSize":"32px"}}>What's loudest right now?</h1><p style={{"fontSize":"14px","color":"#4A4159"}}>Pick up to three. Or none.</p><div style={{"display":"flex","flexWrap":"wrap","gap":"10px"}}>{(v.loud || []).map((c, $index) => (<__F key={$index}><button className="press" onClick={c.toggle} aria-pressed={c.on} style={__S(c.style)}>{c.label}</button></__F>))}</div></div></>) : null}{(v.isS3) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><h1 style={{"fontSize":"32px"}}>Anything going on around it?</h1><p style={{"fontSize":"14px","color":"#4A4159"}}>Optional. Tap what applies.</p><div style={{"display":"flex","flexWrap":"wrap","gap":"10px"}}>{(v.ctx || []).map((c, $index) => (<__F key={$index}><button className="press" onClick={c.toggle} aria-pressed={c.on} style={__S(c.style)}>{c.label}</button></__F>))}</div></div></>) : null}{(v.isS4) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><h1 style={{"fontSize":"32px"}}>What would help?</h1><div style={{"display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"10px"}}>{(v.wants || []).map((w, $index) => (<__F key={$index}><button className="press" onClick={w.pick} style={__S(w.style)}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={w.icon}></path></svg><span>{w.label}</span></button></__F>))}</div></div></>) : null}{(v.showNext) ? (<><button className="press" onClick={v.next} style={{"marginTop":"6px","height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"5px 5px 0 #191323","fontWeight":"700","fontSize":"16px"}}>{v.nextLabel}</button></>) : null}</div></>) : null}{(v.isResult) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"16px"}}><div style={{"display":"flex","alignItems":"center","gap":"10px"}}><button className="press" onClick={v.goToday} style={{"height":"40px","padding":"0 14px","border":"2.5px solid #191323","borderRadius":"999px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"14px"}}>Today</button><span style={{"fontSize":"13px","fontWeight":"700","color":"#4A4159"}}>{"Checked in · "}{v.summary}</span></div><h1 style={{"fontSize":"34px"}}>One next step.</h1><section style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"5px 5px 0 #191323","padding":"18px","display":"flex","flexDirection":"column","gap":"12px"}}><span style={__S(v.reco.laneStyle)}>{v.reco.lane}</span><h2 style={{"fontSize":"28px"}}>{v.reco.title}</h2><p style={{"fontSize":"15px","lineHeight":"1.45","color":"#4A4159"}}>{v.reco.desc}</p><div style={{"background":"#FFEBAE","border":"2px solid #191323","borderRadius":"14px","padding":"12px 14px"}}><p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","marginBottom":"4px"}}>Why this</p><p style={{"fontSize":"14px","lineHeight":"1.45"}}>{v.reco.reason}</p></div><__A className="press" href={v.reco.href} style={{"display":"flex","alignItems":"center","justifyContent":"center","gap":"8px","height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"5px 5px 0 #191323","fontWeight":"700","fontSize":"16px","textDecoration":"none"}}>{"Start "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFDF8" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 H19 M13 6 L19 12 L13 18"></path></svg></__A></section><p style={{"fontSize":"13px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159","marginTop":"4px"}}>Or one of these</p>{(v.reco.alts || []).map((a, $index) => (<__F key={$index}><__A className="press" href={a.href} style={{"display":"flex","alignItems":"center","gap":"12px","padding":"14px 16px","background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"18px","boxShadow":"3px 3px 0 #191323","textDecoration":"none","color":"#191323"}}><div style={{"flex":"1","minWidth":"0"}}><p style={{"fontWeight":"700","fontSize":"16px"}}>{a.title}</p><p style={{"fontSize":"13px","color":"#4A4159","marginTop":"2px","whiteSpace":"nowrap","overflow":"hidden","textOverflow":"ellipsis"}}>{a.desc}</p></div><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5 L16 12 L9 19"></path></svg></__A></__F>))}<__A href="Toolkit.dc.html" style={{"fontWeight":"700","fontSize":"15px","textAlign":"center","padding":"10px"}}>Something else</__A></div></>) : null}{(v.isLogged) ? (<><div style={{"display":"flex","flexDirection":"column","alignItems":"center","textAlign":"center","gap":"16px","paddingTop":"28px"}}><svg viewBox="-8 -14 116 120" width="132" height="136" aria-hidden="true" style={{"overflow":"visible"}}><g transform={v.cur.tf}><path d={v.cur.body} fill="#191323" transform="translate(5 6)"></path><path d={v.cur.body} fill={v.cur.color} stroke="#191323" strokeWidth="4" strokeLinejoin="round"></path><path d={v.cur.eyeL} stroke="#191323" strokeWidth="6" strokeLinecap="round" fill="none"></path><path d={v.cur.eyeR} stroke="#191323" strokeWidth="6" strokeLinecap="round" fill="none"></path><path d={v.cur.mouth} stroke="#191323" strokeWidth="4.5" strokeLinecap="round" fill="none"></path><path d={v.cur.extra} fill={v.cur.extraFill} stroke="#191323" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path></g></svg><h1 style={{"fontSize":"36px"}}>Logged.</h1><p style={{"fontSize":"16px","color":"#4A4159","maxWidth":"28ch","lineHeight":"1.45"}}>That's a whole entry. It's on your grid now.</p><div style={{"width":"100%","background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"5px 5px 0 #191323","padding":"16px","textAlign":"left","display":"flex","flexDirection":"column","gap":"10px","marginTop":"8px"}}><label htmlFor="oneword" style={{"fontWeight":"700","fontSize":"15px"}}>{"One word for today? "}<span style={{"fontWeight":"500","color":"#7E7490"}}>Optional</span></label><input id="oneword" onBlur={v.saveWord} placeholder="tired" style={{"height":"50px","border":"2.5px solid #191323","borderRadius":"14px","padding":"0 14px","font":"500 16px 'Space Grotesk',sans-serif","background":"#F5EBDD","color":"#191323","outline":"none"}} /></div><__A className="press" href="Records.dc.html" style={{"width":"100%","boxSizing":"border-box","display":"flex","alignItems":"center","justifyContent":"center","height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px","textDecoration":"none","color":"#191323"}}>Add more to today</__A><button className="press" onClick={v.goToday} style={{"width":"100%","height":"56px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFD84D","boxShadow":"5px 5px 0 #191323","fontWeight":"700","fontSize":"16px"}}>Back to Today</button></div></>) : null}</main><nav aria-label="Main" style={{"height":"84px","flexShrink":"0","background":"#FFFDF8","borderTop":"2.5px solid #191323","display":"grid","gridTemplateColumns":"repeat(5, minmax(0, 1fr))","padding":"8px 8px 18px"}}><__A href="Main.dc.html" aria-current="page" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#191323","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px","borderRadius":"999px","background":"#E9DFFD","border":"2px solid #191323"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.3" strokeLinejoin="round" aria-hidden="true"><path d="M3 11 L12 4 L21 11 V20 H14.5 V14 H9.5 V20 H3 Z"></path></svg></span>Today</__A><__A href="Ledger.dc.html" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#4A4159","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.3" aria-hidden="true"><path d="M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z"></path></svg></span>Ledger</__A><__A href="Toolkit.dc.html" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#4A4159","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.3" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h18v12H3z M8.5 8V5h7v3 M3 13h18"></path></svg></span>Toolkit</__A><__A href="Patterns.dc.html" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#4A4159","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 18 L9 12 L13 15 L21 7 M15 7h6v6"></path></svg></span>Patterns</__A><__A href="You.dc.html" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#4A4159","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.3" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 21c1-4 4-6 8-6s7 2 8 6"></path></svg></span>You</__A></nav>{(v.urgentOpen) ? (<><div style={{"position":"absolute","inset":"0","background":"rgba(25,19,35,0.35)","display":"flex","flexDirection":"column","justifyContent":"flex-end"}}><section aria-label="Safety Net" className="scroll" style={{"maxHeight":"760px","overflowY":"auto","background":"#FBF2E4","borderTop":"2.5px solid #191323","borderRadius":"28px 28px 0 0","padding":"14px 20px 28px","display":"flex","flexDirection":"column","gap":"14px","scrollbarWidth":"none"}}><div style={{"display":"flex","alignItems":"center","gap":"10px"}}><h2 style={{"fontSize":"26px","flex":"1"}}>Your Safety Net</h2><button className="press" onClick={v.closeUrgent} aria-label="Close" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6 L18 18 M18 6 L6 18"></path></svg></button></div><p style={{"fontSize":"14px","color":"#4A4159","lineHeight":"1.45"}}>You wrote this when things were calmer.</p><div style={{"background":"#CDF3EA","border":"2.5px solid #191323","borderRadius":"18px","boxShadow":"3px 3px 0 #191323","padding":"14px"}}><p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","marginBottom":"6px"}}>What has worked before</p><p style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"700","fontSize":"19px","lineHeight":"1.3"}}>{(v.worked && v.worked.length) ? v.worked.map((w, i) => (<__F key={i}>{i ? <br /> : null}{w}</__F>)) : <__A href="/safety-net">Write what has worked →</__A>}</p></div><p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159"}}>My people</p>{(v.people || []).map((p, $index) => (<__F key={$index}><div style={{"display":"flex","alignItems":"center","gap":"12px","background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"18px","boxShadow":"3px 3px 0 #191323","padding":"10px 10px 10px 16px"}}><span style={{"flex":"1","fontWeight":"700","fontSize":"16px"}}>{p.name}</span><__A href={"tel:" + p.tel} aria-label={`Call ${p.name}`} style={{"display":"flex","alignItems":"center","gap":"7px","height":"44px","padding":"0 16px","border":"2.5px solid #191323","borderRadius":"14px","background":"#E9DFFD","textDecoration":"none","color":"#191323","fontWeight":"700","fontSize":"14px"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" strokeLinejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2z"></path></svg>Call</__A></div></__F>))}<p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159"}}>Verified lines</p>{(v.lines || []).map((l, $index) => (<__F key={$index}><div style={{"display":"flex","alignItems":"center","gap":"12px","background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"18px","boxShadow":"3px 3px 0 #191323","padding":"10px 10px 10px 16px"}}><div style={{"flex":"1"}}><p style={{"fontWeight":"700","fontSize":"16px"}}>{l.name}</p><p style={{"fontSize":"13px","color":"#4A4159"}}>{l.note}</p></div><__A href={"tel:" + l.tel} style={{"display":"flex","alignItems":"center","height":"44px","padding":"0 16px","border":"2.5px solid #191323","borderRadius":"14px","background":"#E9DFFD","textDecoration":"none","color":"#191323","fontWeight":"700","fontSize":"15px"}}>{l.num}</__A></div></__F>))}<__A className="press" href="Wave.dc.html" style={{"display":"flex","alignItems":"center","justifyContent":"center","gap":"8px","height":"56px","marginTop":"4px","border":"2.5px solid #191323","borderRadius":"14px","background":"#5B8DEF","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px","textDecoration":"none"}}>Ride the Wave instead</__A></section></div></>) : null}</div>
  );
};

export default Component;
