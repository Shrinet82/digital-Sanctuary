/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (Ledger.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./Ledger.css";
import { saveCheckIn } from "@/app/actions";
import { localDay } from "@/lib/days";

var B1 = "M50 6 C77 6 93 27 91 55 C89 83 71 95 48 94 C24 93 8 79 9 53 C10 27 24 6 50 6 Z";
var B2 = "M50 24 C77 22 95 42 92 66 C90 88 70 96 48 95 C24 94 7 85 9 63 C11 42 25 26 50 24 Z";
var MOODS = [
  { id: "rough", label: "Rough", color: "#7E6FA3", body: B2, tf: "rotate(-9 50 60)", eyeL: "M30 58 L42 63", eyeR: "M58 63 L70 58", mouth: "M35 81 Q42 74 50 81 Q58 88 65 81", extra: "M26 6 q5 -7 10 0 q5 -7 10 0 q5 -7 10 0 q5 -7 10 0 q5 -7 10 0", extraFill: "none" },
  { id: "low", label: "Low", color: "#A7C4F2", body: B1, tf: "rotate(-3 50 50)", eyeL: "M35 52 L35 55", eyeR: "M64 52 L64 55", mouth: "M38 77 Q50 67 62 77", extra: "M73 58 Q78 66 75 70 Q71 72 70 67 Q70 63 73 58 Z", extraFill: "#FFFDF8" },
  { id: "flat", label: "Flat", color: "#E3DCEB", body: B1, tf: "rotate(0 50 50)", eyeL: "M35 50 L35 54", eyeR: "M64 50 L64 54", mouth: "M38 72 L62 72", extra: "M0 0", extraFill: "none" },
  { id: "okay", label: "Okay", color: "#8FE0CF", body: B1, tf: "rotate(2 50 50)", eyeL: "M35 49 L35 53", eyeR: "M64 49 L64 53", mouth: "M37 67 Q50 78 63 67", extra: "M0 0", extraFill: "none" },
  { id: "good", label: "Good", color: "#FFD84D", body: B1, tf: "rotate(5 50 50)", eyeL: "M29 52 Q35 43 41 52", eyeR: "M58 52 Q64 43 70 52", mouth: "M33 63 Q50 86 67 63", extra: "M90 -6 L93 3 L102 6 L93 9 L90 18 L87 9 L78 6 L87 3 Z", extraFill: "#FFFDF8" }
];
var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
var WD = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
var RUNGS = ["Tapped a face","Context chips","One word","One sentence","Guided fields","Free page"];
var NAV = "width:44px;height:44px;border:2.5px solid #191323;border-radius:14px;background:#FFFDF8;box-shadow:3px 3px 0 #191323;display:grid;place-items:center;";
var TAB = "height:36px;padding:0 16px;border:0;border-radius:999px;font-size:14px;font-weight:700;cursor:pointer;";
function parseDay(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
function dkey(y, mi, d) { return y + "-" + (mi < 9 ? "0" : "") + (mi + 1) + "-" + (d < 10 ? "0" : "") + d; }

class Component extends DCLogic {
  constructor(props) {
    super(props);
    var D = props.data || {};
    this.state = { view: "month", mi: parseDay(D.today || localDay()).getMonth(), open: null, days: D.days || {} };
  }
  bounds() {
    var D = this.props.data || {};
    var today = parseDay(D.today || localDay());
    var first = null;
    Object.keys(this.state.days).forEach(function (k) { if (first === null || k < first) first = k; });
    return { today: today, year: today.getFullYear(), start: first ? parseDay(first) : today, firstMonth: first ? parseDay(first).getMonth() : today.getMonth(), lastMonth: today.getMonth() };
  }
  moodAt(mi, d) {
    var b = this.bounds();
    var dt = new Date(b.year, mi, d);
    if (dt > b.today) return { state: "future", m: null };
    if (dt < b.start) return { state: "before", m: null };
    var info = this.state.days[dkey(b.year, mi, d)];
    return { state: "past", m: info ? info.mood : null, info: info };
  }
  renderVals() {
    var s = this.state, self = this, B = this.bounds(), Y = B.year;
    var FIRST_MONTH = B.firstMonth, LAST_MONTH = B.lastMonth;

    // ---- Month view
    var mi = s.mi;
    var lead = (new Date(Y, mi, 1).getDay() + 6) % 7;
    var len = new Date(Y, mi + 1, 0).getDate();
    var monthCells = [];
    var tally = [0, 0, 0, 0, 0];
    for (var b = 0; b < lead; b++) monthCells.push({ real: false });
    for (var d = 1; d <= len; d++) {
      (function (d) {
        var dt = new Date(Y, mi, d);
        var r = self.moodAt(mi, d);
        var isToday = dt.getTime() === B.today.getTime();
        var has = r.m !== null && r.state === "past";
        if (has) tally[r.m]++;
        var canOpen = r.state === "past";
        monthCells.push({
          real: true, n: String(d), has: has, empty: !has,
          m: has ? MOODS[r.m] : MOODS[2],
          numStyle: "font-size:11px;font-weight:700;line-height:14px;padding:0 5px;border-radius:999px;" + (isToday ? "background:#FF6B5E;color:#191323;border:1.5px solid #191323;" : "color:" + (r.state === "future" || r.state === "before" ? "#C9BCA8" : "#4A4159") + ";"),
          emptyStyle: "width:30px;height:30px;margin-top:5px;border-radius:50%;" + (r.state === "past" ? "border:2px dashed #C9BCA8;background:#F5EBDD;" : "border:2px dotted #E4D8C6;"),
          aria: WD[dt.getDay()] + " " + d + " " + MONTHS[mi] + (has ? ", " + MOODS[r.m].label : ", not logged"),
          open: canOpen ? function () { self.setState({ open: { mi: mi, d: d } }); } : null
        });
      })(d);
    }
    var total = tally.reduce(function (a, b) { return a + b; }, 0) || 1;
    var mix = tally.map(function (t, i) {
      return { style: "height:100%;width:" + (t / total * 100) + "%;background:" + MOODS[i].color + ";border-right:" + (t ? "2px solid #191323" : "0") + ";" };
    });
    var top = tally.indexOf(Math.max.apply(null, tally));
    var logged = tally.reduce(function (a, b) { return a + b; }, 0);
    var mixLine = logged ? "Mostly " + MOODS[top].label.toLowerCase() + " days this month." + (tally[0] ? " Some rough ones too." : "") : "Nothing logged this month yet. A blank month is fine.";

    // ---- Year view
    var months = [];
    for (var m2 = 0; m2 < 12; m2++) {
      var l2 = (new Date(Y, m2, 1).getDay() + 6) % 7;
      var n2 = new Date(Y, m2 + 1, 0).getDate();
      var cells = [];
      for (var bb = 0; bb < l2; bb++) cells.push({ style: "aspect-ratio:1;" });
      for (var dd = 1; dd <= n2; dd++) {
        var rr = this.moodAt(m2, dd);
        var st = "aspect-ratio:1;border-radius:3px;";
        if (rr.state === "future" || rr.state === "before") st += "border:1px dashed #E4D8C6;";
        else if (rr.m === null) st += "background:#F5EBDD;border:1px solid #E4D8C6;";
        else st += "background:" + MOODS[rr.m].color + ";border:1.5px solid #191323;";
        cells.push({ style: st });
      }
      (function (m2) {
        months.push({ name: MONTHS[m2].slice(0, 3), cells: cells, go: function () { if (m2 >= FIRST_MONTH && m2 <= LAST_MONTH) self.setState({ view: "month", mi: m2 }); } });
      })(m2);
    }

    // ---- Day sheet
    var o = s.open, day = null;
    if (o) {
      var r = this.moodAt(o.mi, o.d);
      var dt = new Date(Y, o.mi, o.d);
      var date = WD[dt.getDay()] + " " + o.d + " " + MONTHS[o.mi];
      if (r.m === null) {
        day = { logged: false, blank: true, date: date, title: "A gap", m: MOODS[2], chips: [], rungs: [], nextRung: "", module: "", outcome: "" };
      } else {
        var info = r.info;
        var doneAt = [true, info.chips.length > 0, !!info.word, !!info.line, false, false];
        var texts = ["", info.chips.join(", "), info.word || "", info.line || "", "", ""];
        var nextIdx = doneAt.indexOf(false);
        var mods = info.modules || [];
        day = {
          logged: true, blank: false, date: date, title: MOODS[r.m].label, m: MOODS[r.m],
          chips: info.chips.map(function (t) { return { t: t }; }),
          rungs: RUNGS.map(function (rg, i) {
            var done = doneAt[i];
            return {
              n: String(i), label: rg, text: done ? texts[i] : "",
              dot: "flex-shrink:0;width:26px;height:26px;display:grid;place-items:center;border-radius:999px;border:2px solid #191323;font-size:12px;font-weight:700;background:" + (done ? "#8B5CF6" : "#FFFDF8") + ";color:" + (done ? "#FFFDF8" : "#7E7490") + ";",
              labelStyle: "font-size:13px;font-weight:700;color:" + (done ? "#191323" : "#7E7490") + ";"
            };
          }),
          nextRung: nextIdx > 0 && nextIdx < 4 ? "Add the next rung: " + RUNGS[nextIdx].toLowerCase() : "",
          module: mods.length ? mods[0].label + (mods.length > 1 ? " + " + (mods.length - 1) + " more" : "") : "Nothing tried yet",
          outcome: mods.length ? mods[0].outcome : ""
        };
      }
    }

    var isMonth = s.view === "month";
    return {
      year: Y,
      isMonth: isMonth, isYear: !isMonth,
      monthSel: isMonth ? "true" : "false", yearSel: isMonth ? "false" : "true",
      monthTab: TAB + (isMonth ? "background:#8B5CF6;color:#FFFDF8;" : "background:transparent;color:#191323;"),
      yearTab: TAB + (!isMonth ? "background:#8B5CF6;color:#FFFDF8;" : "background:transparent;color:#191323;"),
      showMonth: function () { self.setState({ view: "month" }); },
      showYear: function () { self.setState({ view: "year" }); },
      monthTitle: MONTHS[mi] + " " + Y, monthShort: MONTHS[mi],
      prev: function () { if (mi > FIRST_MONTH) self.setState({ mi: mi - 1 }); },
      next: function () { if (mi < LAST_MONTH) self.setState({ mi: mi + 1 }); },
      prevStyle: NAV + "opacity:" + (mi > FIRST_MONTH ? "1" : "0.35") + ";",
      nextStyle: NAV + "opacity:" + (mi < LAST_MONTH ? "1" : "0.35") + ";",
      weekdays: ["M","T","W","T","F","S","S"].map(function (t) { return { t: t }; }),
      monthCells: monthCells, mix: mix, mixLine: mixLine,
      months: months,
      hasDay: !!day,
      day: day || { logged: false, blank: false, date: "", title: "", m: MOODS[2], chips: [], rungs: [], nextRung: "", module: "", outcome: "" },
      backfill: MOODS.map(function (m, i) {
        return Object.assign({}, m, { pick: function () {
          var k = dkey(Y, o.mi, o.d), dd = Object.assign({}, s.days);
          dd[k] = { mood: i, chips: [], word: null, line: null, starred: false, modules: [] };
          self.setState({ days: dd });
          saveCheckIn({ day: k, mood: m.id });
        } });
      }),
      close: function () { self.setState({ open: null }); }
    };
  }
}

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-Ledger ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><div style={{"width":"34px","height":"34px","borderRadius":"11px","background":"#FF6B5E","border":"2.5px solid #191323","boxShadow":"3px 3px 0 #191323","transform":"rotate(-6deg)","display":"grid","placeItems":"center"}}><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z" fill="#FFFDF8" stroke="#191323" strokeWidth="2" strokeLinejoin="round"></path></svg></div><span style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"18px","letterSpacing":"-0.02em"}}>Sanctuary</span><div style={{"flex":"1"}}></div><__A className="press" href="/today?urgent=1" style={{"display":"flex","alignItems":"center","gap":"7px","height":"44px","padding":"0 14px","border":"2.5px solid #191323","borderRadius":"999px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"14px","textDecoration":"none","color":"#191323"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg>{" Help now"}</__A></header><main className="scroll" style={{"flex":"1","overflowY":"auto","padding":"4px 20px 24px","scrollbarWidth":"none","display":"flex","flexDirection":"column","gap":"14px"}}><div style={{"display":"flex","alignItems":"center","gap":"10px"}}><div role="tablist" aria-label="View" style={{"display":"flex","border":"2.5px solid #191323","borderRadius":"999px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","padding":"3px","gap":"3px"}}><button role="tab" aria-selected={v.monthSel} onClick={v.showMonth} style={__S(v.monthTab)}>Month</button><button role="tab" aria-selected={v.yearSel} onClick={v.showYear} style={__S(v.yearTab)}>Year</button></div><div style={{"flex":"1"}}></div><__A className="press" href="PasscodeLock.dc.html" aria-label="Lock the Ledger now" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg></__A></div>{(v.isMonth) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><div style={{"display":"flex","alignItems":"center","gap":"10px"}}><button className="press" onClick={v.prev} aria-label="Previous month" style={__S(v.prevStyle)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></button><h1 style={{"flex":"1","textAlign":"center","fontSize":"30px"}}>{v.monthTitle}</h1><button className="press" onClick={v.next} aria-label="Next month" style={__S(v.nextStyle)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5 L16 12 L9 19"></path></svg></button></div><section style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"5px 5px 0 #191323","padding":"12px 8px 10px"}}><div style={{"display":"grid","gridTemplateColumns":"repeat(7, minmax(0, 1fr))","marginBottom":"6px"}}>{(v.weekdays || []).map((w, $index) => (<__F key={$index}><span style={{"textAlign":"center","fontSize":"11px","fontWeight":"700","color":"#7E7490","letterSpacing":"0.04em"}}>{w.t}</span></__F>))}</div><div style={{"display":"grid","gridTemplateColumns":"repeat(7, minmax(0, 1fr))","rowGap":"6px"}}>{(v.monthCells || []).map((c, $index) => (<__F key={$index}><div style={{"display":"flex","flexDirection":"column","alignItems":"center","gap":"1px","minHeight":"58px"}}>{(c.real) ? (<><button className="day" onClick={c.open} aria-label={c.aria} style={{"display":"flex","flexDirection":"column","alignItems":"center","gap":"1px","background":"none","border":"0","padding":"0","width":"100%"}}><span style={__S(c.numStyle)}>{c.n}</span>{(c.has) ? (<><svg viewBox="-8 -14 116 120" width="38" height="40" aria-hidden="true" style={{"overflow":"visible"}}><g transform={c.m.tf}><path d={c.m.body} fill="#191323" transform="translate(5 6)"></path><path d={c.m.body} fill={c.m.color} stroke="#191323" strokeWidth="5.5" strokeLinejoin="round"></path><path d={c.m.eyeL} stroke="#191323" strokeWidth="8" strokeLinecap="round" fill="none"></path><path d={c.m.eyeR} stroke="#191323" strokeWidth="8" strokeLinecap="round" fill="none"></path><path d={c.m.mouth} stroke="#191323" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none"></path></g></svg></>) : null}{(c.empty) ? (<><span style={__S(c.emptyStyle)}></span></>) : null}</button></>) : null}</div></__F>))}</div></section><section style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"3px 3px 0 #191323","padding":"14px","display":"flex","flexDirection":"column","gap":"10px"}}><p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159"}}>{v.monthShort}{", in beans"}</p><div style={{"display":"flex","height":"22px","border":"2px solid #191323","borderRadius":"999px","overflow":"hidden"}}>{(v.mix || []).map((x, $index) => (<__F key={$index}><span style={__S(x.style)}></span></__F>))}</div><p style={{"fontSize":"14px","lineHeight":"1.45"}}>{v.mixLine}</p></section></div></>) : null}{(v.isYear) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><h1 style={{"fontSize":"34px"}}>Your {v.year}.</h1><section style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"5px 5px 0 #191323","padding":"14px 12px 12px"}}><div style={{"display":"grid","gridTemplateColumns":"repeat(3, minmax(0, 1fr))","gap":"14px 12px"}}>{(v.months || []).map((mo, $index) => (<__F key={$index}><button onClick={mo.go} style={{"background":"none","border":"0","padding":"0","textAlign":"left","cursor":"pointer"}}><p style={{"fontSize":"11px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159","marginBottom":"5px"}}>{mo.name}</p><div style={{"display":"grid","gridTemplateColumns":"repeat(7, minmax(0, 1fr))","gap":"2px"}}>{(mo.cells || []).map((c, $index) => (<__F key={$index}><span style={__S(c.style)}></span></__F>))}</div></button></__F>))}</div></section><p style={{"fontSize":"13px","color":"#7E7490","lineHeight":"1.45"}}>Tap a month to open it. Pale squares are days you didn't log — a gap, not a failure.</p></div></>) : null}</main><nav aria-label="Main" style={{"height":"84px","flexShrink":"0","background":"#FFFDF8","borderTop":"2.5px solid #191323","display":"grid","gridTemplateColumns":"repeat(5, minmax(0, 1fr))","padding":"8px 8px 18px"}}><__A href="Main.dc.html" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#4A4159","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.3" strokeLinejoin="round" aria-hidden="true"><path d="M3 11 L12 4 L21 11 V20 H14.5 V14 H9.5 V20 H3 Z"></path></svg></span>Today</__A><__A href="Ledger.dc.html" aria-current="page" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#191323","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px","borderRadius":"999px","background":"#E9DFFD","border":"2px solid #191323"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.3" aria-hidden="true"><path d="M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z"></path></svg></span>Ledger</__A><__A href="Toolkit.dc.html" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#4A4159","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.3" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h18v12H3z M8.5 8V5h7v3 M3 13h18"></path></svg></span>Toolkit</__A><__A href="Patterns.dc.html" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#4A4159","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 18 L9 12 L13 15 L21 7 M15 7h6v6"></path></svg></span>Patterns</__A><__A href="You.dc.html" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#4A4159","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.3" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 21c1-4 4-6 8-6s7 2 8 6"></path></svg></span>You</__A></nav>{(v.hasDay) ? (<><div style={{"position":"absolute","inset":"0","background":"rgba(25,19,35,0.35)","display":"flex","flexDirection":"column","justifyContent":"flex-end"}}><section aria-label="Day" className="scroll" style={{"maxHeight":"700px","overflowY":"auto","background":"#FBF2E4","borderTop":"2.5px solid #191323","borderRadius":"28px 28px 0 0","padding":"16px 20px 26px","display":"flex","flexDirection":"column","gap":"14px","scrollbarWidth":"none"}}><div style={{"display":"flex","alignItems":"center","gap":"14px"}}><svg viewBox="-8 -14 116 120" width="64" height="66" aria-hidden="true" style={{"overflow":"visible","flexShrink":"0"}}><g transform={v.day.m.tf}><path d={v.day.m.body} fill="#191323" transform="translate(5 6)"></path><path d={v.day.m.body} fill={v.day.m.color} stroke="#191323" strokeWidth="4.5" strokeLinejoin="round"></path><path d={v.day.m.eyeL} stroke="#191323" strokeWidth="6.5" strokeLinecap="round" fill="none"></path><path d={v.day.m.eyeR} stroke="#191323" strokeWidth="6.5" strokeLinecap="round" fill="none"></path><path d={v.day.m.mouth} stroke="#191323" strokeWidth="5" strokeLinecap="round" fill="none"></path><path d={v.day.m.extra} fill={v.day.m.extraFill} stroke="#191323" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"></path></g></svg><div style={{"flex":"1"}}><p style={{"fontSize":"13px","fontWeight":"700","color":"#4A4159"}}>{v.day.date}</p><h2 style={{"fontSize":"28px"}}>{v.day.title}</h2></div><button className="press" onClick={v.close} aria-label="Close" style={{"width":"44px","height":"44px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","display":"grid","placeItems":"center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6 L18 18 M18 6 L6 18"></path></svg></button></div>{(v.day.logged) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><div style={{"display":"flex","flexWrap":"wrap","gap":"8px"}}>{(v.day.chips || []).map((ch, $index) => (<__F key={$index}><span style={{"fontSize":"13px","fontWeight":"700","padding":"6px 12px","border":"2px solid #191323","borderRadius":"999px","background":"#FFFDF8"}}>{ch.t}</span></__F>))}</div><div style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"20px","boxShadow":"3px 3px 0 #191323","padding":"14px","display":"flex","flexDirection":"column","gap":"8px"}}><p style={{"fontSize":"12px","fontWeight":"700","textTransform":"uppercase","letterSpacing":"0.08em","color":"#4A4159"}}>Journal</p>{(v.day.rungs || []).map((r, $index) => (<__F key={$index}><div style={{"display":"flex","alignItems":"flex-start","gap":"10px"}}><span style={__S(r.dot)}>{r.n}</span><div style={{"flex":"1","minWidth":"0","paddingTop":"2px"}}><p style={__S(r.labelStyle)}>{r.label}</p><p style={{"fontSize":"14px","lineHeight":"1.4","color":"#191323"}}>{r.text}</p></div></div></__F>))}<button className="press" style={{"marginTop":"4px","height":"48px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFD84D","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"15px"}}>{v.day.nextRung}</button></div><div style={{"background":"#CDF3EA","border":"2.5px solid #191323","borderRadius":"20px","padding":"12px 14px","display":"flex","alignItems":"center","gap":"10px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12 L10 17 L19 7"></path></svg><p style={{"fontSize":"14px","flex":"1"}}><b>{v.day.module}</b>{" · "}{v.day.outcome}</p></div><__A className="press" href="Records.dc.html" style={{"display":"flex","alignItems":"center","justifyContent":"center","gap":"8px","height":"52px","border":"2.5px solid #191323","borderRadius":"14px","background":"#8B5CF6","color":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"15px","textDecoration":"none"}}>+ Add more to this day</__A><div style={{"display":"flex","gap":"10px"}}><button className="press" style={{"flex":"1","height":"48px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"15px"}}>Edit</button><button className="press" style={{"flex":"1","height":"48px","border":"2.5px solid #191323","borderRadius":"14px","background":"#FFFDF8","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"15px"}}>Delete entry</button></div></div></>) : null}{(v.day.blank) ? (<><div style={{"display":"flex","flexDirection":"column","gap":"12px"}}><p style={{"fontSize":"15px","color":"#4A4159","lineHeight":"1.45"}}>Nothing logged. If you remember how it was, you can add it now.</p><div style={{"display":"grid","gridTemplateColumns":"repeat(5, minmax(0, 1fr))","gap":"6px"}}>{(v.backfill || []).map((m, $index) => (<__F key={$index}><button className="press" onClick={m.pick} aria-label={m.label} style={{"display":"flex","flexDirection":"column","alignItems":"center","gap":"4px","padding":"10px 0 8px","border":"2.5px solid #191323","borderRadius":"16px","boxShadow":"3px 3px 0 #191323","background":"#FFFDF8"}}><svg viewBox="-8 -14 116 120" width="40" height="42" aria-hidden="true" style={{"overflow":"visible"}}><g transform={m.tf}><path d={m.body} fill="#191323" transform="translate(5 6)"></path><path d={m.body} fill={m.color} stroke="#191323" strokeWidth="5" strokeLinejoin="round"></path><path d={m.eyeL} stroke="#191323" strokeWidth="7" strokeLinecap="round" fill="none"></path><path d={m.eyeR} stroke="#191323" strokeWidth="7" strokeLinecap="round" fill="none"></path><path d={m.mouth} stroke="#191323" strokeWidth="5.5" strokeLinecap="round" fill="none"></path></g></svg><span style={{"fontSize":"11.5px","fontWeight":"700"}}>{m.label}</span></button></__F>))}</div></div></>) : null}</section></div></>) : null}</div>
  );
};

export default Component;
