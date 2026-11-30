/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (Toolkit.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./Toolkit.css";

var LANES = [
  ["right_now", "Right now", "I can't calm down.", "#CDF3EA"],
  ["cant_start", "Can't start", "I can't start.", "#FFD84D"],
  ["low_mood", "Low mood", "Everything's heavy.", "#FFEBAE"],
  ["racing", "Racing thoughts", "My head won't stop.", "#E9DFFD"],
  ["substance", "Substance use", "I want to use.", "#FFDBD6"]
];
var MODS = {
  right_now: [
    ["Ground & Settle", "A short paced-breathing practice. Follow the circle; leave whenever you like.", "GroundSettle.dc.html"],
    ["Ride the Wave", "A timed container for an urge or spike — something to do while it passes, not a plan for later.", "Wave.dc.html"],
    ["5-4-3-2-1", "A guided sensory countdown — five things you see, down to one thing you taste.", "FiveSenses.dc.html"],
    ["Body Settle", "Progressive muscle release — tense one group at a time, then let it all go.", "BodySettle.dc.html"],
    ["Cool the Storm", "Paced breathing, slow movement, and a long release — no physical shock, ever.", "CoolStorm.dc.html"]
  ],
  cant_start: [
    ["What's Blocking Me?", "Name the friction and get routed straight to the tool built for it. The entry point for this whole lane.", "Blocking.dc.html"],
    ["Task Decomposer", "Turn one goal into small, observable steps — starting with one under two minutes.", "TaskDecomp.dc.html"],
    ["Priority Lens", "When everything feels urgent: sort each task through one lens and get a list of three, never a wall.", "PriorityLens.dc.html"],
    ["Time Container", "One block of focus with a soft start and a soft landing. The container does the holding.", "TimeContainer.dc.html"],
    ["Focus Setup", "An environment checklist before you start — friction removed before it's needed.", "FocusSetup.dc.html"],
    ["Body Double", "Work alongside a quiet companion for one block. It checks in gently; drifting is expected.", "BodyDouble.dc.html"]
  ],
  low_mood: [
    ["One Small Action", "One achievable, kind, or connecting action — sized for today, whatever today looks like.", "SmallAction.dc.html"],
    ["Values to Action", "Not what you should do — what matters to you. Then one tiny, voluntary step toward it.", "ValuesAction.dc.html"],
    ["Before / After", "Rate your mood, do one small thing, rate it again — watch doing lift mood, in your own numbers.", "BeforeAfter.dc.html"],
    ["Gentle Rhythm", "Rebuild routine without a rigid schedule — pick anchors for today, no times attached.", "GentleRhythm.dc.html"],
    ["Energy-Aware Week", "A week planned from your real capacity, not an ideal one. Move or drop anything, no penalty.", "EnergyWeek.dc.html"],
    ["Opposite Action", "Worksheet · A small, deliberate move against the pull — chosen by you, sized for today.", "WsOpposite.dc.html"]
  ],
  racing: [
    ["Card Deck", "Swipe away unhelpful self-talk, keep the supportive. Sixty seconds, no typing.", "CardDeck.dc.html"],
    ["Worry Sorter", "You classify the worry — actionable, uncertain, or needs real help — and get routed accordingly.", "WorrySorter.dc.html"],
    ["Worry Window", "Park a worry to a set time you choose, with something small to refocus on meanwhile.", "WorryWindow.dc.html"],
    ["Problem Ladder", "Vague dread, narrowed down: the whole thing → one piece → one doable move.", "ProblemLadder.dc.html"],
    ["Thought Record", "Worksheet · Catch the thought and look at it in daylight. One prompt at a time.", "WsThought.dc.html"],
    ["The ABC Model", "Worksheet · What happened, what you made of it, and what that led to.", "WsABC.dc.html"],
    ["Behavioural Experiment", "Worksheet · A small, safe way to test what anxiety predicts.", "WsExperiment.dc.html"]
  ],
  substance: [
    ["Safety Gateway", "A calm, always-available route to real help — emergency, overdose, withdrawal, and local services.", "SafetyGateway.dc.html"],
    ["Trigger & Support Map", "Map what tends to come before an urge, pre-choose an alternative, and name who you'd contact.", "TriggerMap.dc.html"],
    ["Mooring Lines", "The small, steady things that hold you in place when the water gets rough.", "MooringLines.dc.html"],
    ["Context Log", "Optional private notes on setting, mood, and who was around. Never what, how much, or where from.", "ContextLog.dc.html"],
    ["Lapse Learning Review", "A lapse is information, not a verdict. Ten gentle minutes to learn from it, then back to your plan.", "LapseReview.dc.html"]
  ]
};

class Component extends DCLogic {
  constructor(props) { super(props); this.state = { lane: "right_now", vault: false }; }
  renderVals() {
    var s = this.state, self = this;
    var cur = LANES.filter(function (l) { return l[0] === s.lane; })[0];
    var gated = s.lane === "substance" && !s.vault;
    return {
      laneQ: cur[2],
      lanes: LANES.map(function (l) {
        var on = l[0] === s.lane;
        return {
          label: l[1], sel: on ? "true" : "false",
          pick: function () { self.setState({ lane: l[0] }); },
          style: "flex-shrink:0;height:44px;padding:0 16px;border:2.5px solid #191323;border-radius:999px;font-size:14.5px;font-weight:700;box-shadow:" + (on ? "3px 3px 0 #191323" : "none") + ";background:" + (on ? l[3] : "#FFFDF8") + ";"
        };
      }),
      gated: gated,
      showMods: !gated,
      openVault: function () { if ((self.props.data || {}).vaultOn) self.setState({ vault: true }); else window.location.assign("/vault"); },
      mods: MODS[s.lane].map(function (m, i) {
        return {
          title: m[0], desc: m[1], href: m[2] || "#",
          style: "display:flex;align-items:center;gap:14px;padding:16px;border:2.5px solid #191323;border-radius:20px;text-decoration:none;color:#191323;box-shadow:" + (i === 0 ? "5px 5px 0 #191323" : "3px 3px 0 #191323") + ";background:" + (i === 0 ? cur[3] : "#FFFDF8") + ";"
        };
      })
    };
  }
}

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-Toolkit ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><div style={{"width":"34px","height":"34px","borderRadius":"11px","background":"#FF6B5E","border":"2.5px solid #191323","boxShadow":"3px 3px 0 #191323","transform":"rotate(-6deg)","display":"grid","placeItems":"center"}}><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z" fill="#FFFDF8" stroke="#191323" strokeWidth="2" strokeLinejoin="round"></path></svg></div><span style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"18px","letterSpacing":"-0.02em"}}>Sanctuary</span><div style={{"flex":"1"}}></div><__A className="press" href="/today?urgent=1" style={{"display":"flex","alignItems":"center","gap":"7px","height":"44px","padding":"0 14px","border":"2.5px solid #191323","borderRadius":"999px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"14px","textDecoration":"none","color":"#191323"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg>{" Help now"}</__A></header><div style={{"padding":"4px 20px 0","flexShrink":"0"}}><span style={{"display":"inline-block","fontSize":"12px","fontWeight":"700","padding":"4px 11px","border":"2px solid #191323","borderRadius":"999px","background":"#FFD84D","boxShadow":"2px 2px 0 #191323","transform":"rotate(-1.5deg)"}}>Toolkit</span><h1 style={{"fontSize":"34px","marginTop":"10px"}}>{v.laneQ}</h1></div><div role="tablist" aria-label="Lanes" className="scroll" style={{"flexShrink":"0","display":"flex","gap":"8px","overflowX":"auto","padding":"14px 20px 12px","scrollbarWidth":"none"}}>{(v.lanes || []).map((l, $index) => (<__F key={$index}><button role="tab" aria-selected={l.sel} className="press" onClick={l.pick} style={__S(l.style)}>{l.label}</button></__F>))}</div><main className="scroll" style={{"flex":"1","overflowY":"auto","padding":"6px 20px 24px","scrollbarWidth":"none","display":"flex","flexDirection":"column","gap":"12px"}}>{(v.gated) ? (<><section style={{"background":"#FFDBD6","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"5px 5px 0 #191323","padding":"18px","display":"flex","flexDirection":"column","gap":"10px"}}><h2 style={{"fontSize":"24px"}}>The Vault</h2><p style={{"fontSize":"15px","lineHeight":"1.5"}}>Tools for using less, using more safely, stopping, or just learning. Every goal is equally valid. Nothing here is shown on Today unless you open it.</p><button className="press" onClick={v.openVault} style={{"height":"52px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"16px"}}>Open the Vault</button><__A href="SafetyGateway.dc.html" style={{"fontSize":"14px","fontWeight":"700","textAlign":"center","padding":"6px"}}>Safety Gateway — no gate, always open</__A></section></>) : null}{(v.showMods) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"12px"}}>{(v.mods || []).map((m, $index) => (<__F key={$index}><__A className="press" href={m.href} style={__S(m.style)}><div style={{"flex":"1","minWidth":"0","display":"flex","flexDirection":"column","gap":"4px"}}><p style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"19px","letterSpacing":"-0.01em"}}>{m.title}</p><p style={{"fontSize":"14px","lineHeight":"1.4","color":"#4A4159"}}>{m.desc}</p></div><span style={{"flexShrink":"0","width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","display":"grid","placeItems":"center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 H19 M13 6 L19 12 L13 18"></path></svg></span></__A></__F>))}</div></>) : null}</main><nav aria-label="Main" style={{"height":"84px","flexShrink":"0","background":"#FFFDF8","borderTop":"2.5px solid #191323","display":"grid","gridTemplateColumns":"repeat(5, minmax(0, 1fr))","padding":"8px 8px 18px"}}><__A href="Main.dc.html" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#4A4159","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.3" strokeLinejoin="round" aria-hidden="true"><path d="M3 11 L12 4 L21 11 V20 H14.5 V14 H9.5 V20 H3 Z"></path></svg></span>Today</__A><__A href="Ledger.dc.html" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#4A4159","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.3" aria-hidden="true"><path d="M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z"></path></svg></span>Ledger</__A><__A href="Toolkit.dc.html" aria-current="page" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#191323","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px","borderRadius":"999px","background":"#E9DFFD","border":"2px solid #191323"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.3" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h18v12H3z M8.5 8V5h7v3 M3 13h18"></path></svg></span>Toolkit</__A><__A href="Patterns.dc.html" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#4A4159","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 18 L9 12 L13 15 L21 7 M15 7h6v6"></path></svg></span>Patterns</__A><__A href="You.dc.html" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#4A4159","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.3" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 21c1-4 4-6 8-6s7 2 8 6"></path></svg></span>You</__A></nav></div>
  );
};

export default Component;
