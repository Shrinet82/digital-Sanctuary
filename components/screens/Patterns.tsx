/* eslint-disable */
// @ts-nocheck
// Generated from the Digital Sanctuary design canvas (Patterns.dc.html). Edit the logic below; the markup mirrors the design.
"use client";
import { Fragment as __F } from "react";
import { DCLogic, A as __A, S as __S } from "./dc";
import "./Patterns.css";
import { localDay } from "@/lib/days";

var B1 = "M50 6 C77 6 93 27 91 55 C89 83 71 95 48 94 C24 93 8 79 9 53 C10 27 24 6 50 6 Z";
var B2 = "M50 24 C77 22 95 42 92 66 C90 88 70 96 48 95 C24 94 7 85 9 63 C11 42 25 26 50 24 Z";
var MOODS = [
  { label: "Rough", color: "#7E6FA3", body: B2, tf: "rotate(-9 50 60)", eyeL: "M30 58 L42 63", eyeR: "M58 63 L70 58", mouth: "M35 81 Q42 74 50 81 Q58 88 65 81" },
  { label: "Low", color: "#A7C4F2", body: B1, tf: "rotate(-3 50 50)", eyeL: "M35 52 L35 55", eyeR: "M64 52 L64 55", mouth: "M38 77 Q50 67 62 77" },
  { label: "Flat", color: "#E3DCEB", body: B1, tf: "rotate(0 50 50)", eyeL: "M35 50 L35 54", eyeR: "M64 50 L64 54", mouth: "M38 72 L62 72" },
  { label: "Okay", color: "#8FE0CF", body: B1, tf: "rotate(2 50 50)", eyeL: "M35 49 L35 53", eyeR: "M64 49 L64 53", mouth: "M37 67 Q50 78 63 67" },
  { label: "Good", color: "#FFD84D", body: B1, tf: "rotate(5 50 50)", eyeL: "M29 52 Q35 43 41 52", eyeR: "M58 52 Q64 43 70 52", mouth: "M33 63 Q50 86 67 63" }
];
var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
var WDS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
function parseDay(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
function dkey(y, mi, d) { return y + "-" + (mi < 9 ? "0" : "") + (mi + 1) + "-" + (d < 10 ? "0" : "") + d; }
var TAB = "height:30px;padding:0 12px;border:0;border-radius:999px;font-size:13px;font-weight:700;";
var NAV = "width:44px;height:44px;border:2.5px solid #191323;border-radius:14px;background:#FFFDF8;box-shadow:3px 3px 0 #191323;display:grid;place-items:center;";

class Component extends DCLogic {
  constructor(props) { super(props); var D = props.data || {};
    this.state = { mi: parseDay(D.today || localDay()).getMonth(), range: "month", sel: null, moodTab: 4 }; }
  renderVals() {
    var s = this.state, self = this, mi = s.mi;
    var D = this.props.data || {}, DAYS = D.days || {};
    var TODAY = parseDay(D.today || localDay()), YR = TODAY.getFullYear(), LAST = TODAY.getMonth();
    var firstKey = null;
    Object.keys(DAYS).forEach(function (k) { if (firstKey === null || k < firstKey) firstKey = k; });
    var FIRST = firstKey ? parseDay(firstKey).getMonth() : LAST;
    var hasData = firstKey !== null;
    function day(mi, d) {
      var dt = new Date(YR, mi, d);
      if (dt > TODAY) return null;
      var info = DAYS[dkey(YR, mi, d)];
      return { d: d, dt: dt, m: info ? info.mood : null, rec: info ? info.chips : [], wd: (dt.getDay() + 6) % 7 };
    }
    var len = new Date(YR, mi + 1, 0).getDate();
    var all = [];
    for (var d = 1; d <= len; d++) { var x = day(mi, d); if (x) all.push(x); }

    // Range: whole month, or the last 7 days of it
    var shown = s.range === "week" ? all.slice(-7) : all;
    var n = s.range === "week" ? 7 : len;
    var start = s.range === "week" ? shown[0].d : 1;
    var W = 280, H = 200;
    var X = function (d) { return 8 + (d - start) * ((W - 16) / Math.max(1, n - 1)); };
    var Y = function (m) { return 12 + (4 - m) * 44; };

    // Mood flow: line through logged days, gaps break it
    var line = "", area = "", seg = [];
    var flush = function () {
      if (seg.length > 1) area += "M" + seg[0][0] + " 200 L" + seg.map(function (p) { return p[0] + " " + p[1]; }).join(" L") + " L" + seg[seg.length - 1][0] + " 200 Z ";
      seg = [];
    };
    var penDown = false;
    shown.forEach(function (x) {
      if (x.m === null) { penDown = false; flush(); return; }
      var px = X(x.d).toFixed(1), py = Y(x.m);
      line += (penDown ? "L" : "M") + px + " " + py + " ";
      penDown = true; seg.push([px, py]);
    });
    flush();

    var big = s.range === "week";
    var size = big ? 26 : 16;
    var points = shown.filter(function (x) { return x.m !== null; }).map(function (x) {
      var left = (X(x.d) / W * 100), top = Y(x.m);
      return {
        m: MOODS[x.m], size: size,
        aria: MONTHS[mi].slice(0, 3) + " " + x.d + ", " + MOODS[x.m].label,
        pos: "position:absolute;left:calc(" + left.toFixed(2) + "% - " + size / 2 + "px);top:" + (top - size / 2) + "px;" + (s.sel === x.d ? "transform:scale(1.35);" : ""),
        pick: function () { self.setState({ sel: x.d }); }
      };
    });

    var xl = s.range === "week"
      ? shown.map(function (x) { return { t: WDS[x.wd].charAt(0), style: "flex:1;text-align:center;font-size:11px;font-weight:700;color:#7E7490;" }; })
      : [1, 8, 15, 22, len].map(function (d, i, a) { return { t: String(d), style: "flex:1;font-size:11px;font-weight:700;color:#7E7490;text-align:" + (i === 0 ? "left" : (i === a.length - 1 ? "right" : "center")) + ";" }; });

    var selDay = all.filter(function (x) { return x.d === s.sel; })[0];
    var tip = selDay
      ? { date: WDS[selDay.wd] + " " + selDay.d + " " + MONTHS[mi].slice(0, 3), text: selDay.m === null ? "Not logged" : MOODS[selDay.m].label + (selDay.rec.length ? " · " + selDay.rec.join(", ") : "") }
      : { date: "Tap a bean", text: "to see that day." };

    // Mood bar
    var tally = [0, 0, 0, 0, 0];
    all.forEach(function (x) { if (x.m !== null) tally[x.m]++; });
    var tot = tally.reduce(function (a, b) { return a + b; }, 0) || 1;
    var bar = [4, 3, 2, 1, 0].map(function (i) {
      return { m: MOODS[i], n: String(tally[i]), pct: Math.round(tally[i] / tot * 100) + "%",
        seg: "height:100%;width:" + (tally[i] / tot * 100) + "%;background:" + MOODS[i].color + ";border-right:" + (tally[i] ? "2px solid #191323" : "0") + ";" };
    });

    // Weekday averages: across all logged months, for a steadier picture
    var wsum = [0, 0, 0, 0, 0, 0, 0], wcnt = [0, 0, 0, 0, 0, 0, 0];
    for (var m2 = FIRST; m2 <= mi; m2++) {
      var l2 = new Date(YR, m2 + 1, 0).getDate();
      for (var d2 = 1; d2 <= l2; d2++) { var y = day(m2, d2); if (y && y.m !== null) { wsum[y.wd] += y.m; wcnt[y.wd]++; } }
    }
    var wav = wsum.map(function (v, i) { return wcnt[i] ? v / wcnt[i] : 0; });
    var best = wav.indexOf(Math.max.apply(null, wav)), worst = wav.indexOf(Math.min.apply(null, wav));
    var weekdays = wav.map(function (v, i) {
      var r = Math.round(v);
      return { d: WDS[i].charAt(0) + WDS[i].charAt(1), m: MOODS[r],
        col: "width:70%;height:" + Math.max(8, v / 4 * 70) + "px;border:2px solid #191323;border-radius:8px 8px 4px 4px;background:" + MOODS[r].color + ";",
        lbl: "font-size:11px;font-weight:700;color:" + (i === best ? "#191323" : "#7E7490") + ";" };
    });
    var LONGWD = ["Mondays","Tuesdays","Wednesdays","Thursdays","Fridays","Saturdays","Sundays"];
    var weekdayLine = hasData && best !== worst
      ? "Since " + MONTHS[FIRST] + ", " + LONGWD[best] + " have tended to go best for you, and " + LONGWD[worst] + " have tended to be heavier."
      : "A few more days logged and this will start to show something real.";

    // What shows up with each mood
    var tabM = s.moodTab;
    var set = all.filter(function (x) { return x.m === tabM; });
    var c = {};
    set.forEach(function (x) { x.rec.forEach(function (r) { c[r] = (c[r] || 0) + 1; }); });
    var keys = Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }).slice(0, 4);
    var withItems = keys.map(function (k) { return { name: k, of: c[k] + " of " + set.length + " days", bar: "display:block;height:100%;width:" + (c[k] / set.length * 100) + "%;background:" + MOODS[tabM].color + ";border-right:2px solid #191323;" }; });
    var moodTabs = [4, 3, 2, 1, 0].map(function (i) {
      var on = i === tabM;
      return { m: MOODS[i], label: MOODS[i].label, sel: on ? "true" : "false", pick: function () { self.setState({ moodTab: i }); },
        style: "flex:1;height:46px;display:grid;place-items:center;border:2.5px solid #191323;border-radius:14px;box-shadow:" + (on ? "3px 3px 0 #191323" : "none") + ";background:" + (on ? "#E9DFFD" : "#FFFDF8") + ";" };
    });

    // Mini year teaser
    var mini = [];
    for (var i = 23; i >= 0; i--) {
      var dd = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - i);
      var mm = DAYS[dkey(dd.getFullYear(), dd.getMonth(), dd.getDate())];
      mini.push({ s: "width:9px;height:9px;border-radius:2px;border:1px solid #191323;background:" + (!mm ? "#F5EBDD" : MOODS[mm.mood].color) + ";" });
    }

    var isWk = s.range === "week";
    return {
      year: YR,
      monthTitle: MONTHS[mi] + " " + YR,
      prev: function () { if (mi > FIRST) self.setState({ mi: mi - 1, sel: null }); },
      next: function () { if (mi < LAST) self.setState({ mi: mi + 1, sel: null }); },
      prevStyle: NAV + "opacity:" + (mi > FIRST ? "1" : "0.35") + ";",
      nextStyle: NAV + "opacity:" + (mi < LAST ? "1" : "0.35") + ";",
      wkSel: isWk ? "true" : "false", moSel: isWk ? "false" : "true",
      wkTab: TAB + (isWk ? "background:#8B5CF6;color:#FFFDF8;" : "background:transparent;"),
      moTab: TAB + (!isWk ? "background:#8B5CF6;color:#FFFDF8;" : "background:transparent;"),
      showWeek: function () { self.setState({ range: "week", sel: null }); },
      showMonthR: function () { self.setState({ range: "month", sel: null }); },
      axis: [4, 3, 2, 1, 0].map(function (i) { return Object.assign({}, MOODS[i], { pos: "position:absolute;left:0;top:" + (Y(i) - 12) + "px;" }); }),
      line: line || "M0 0", area: area || "M0 0", points: points, xlabels: xl, tip: tip,
      tipStyle: "padding:10px 12px;border:2px solid #191323;border-radius:14px;background:" + (selDay ? "#FFEBAE" : "#F5EBDD") + ";",
      bar: bar, weekdays: weekdays, weekdayLine: weekdayLine,
      moodTabs: moodTabs, withItems: withItems,
      withHeading: set.length ? "On your " + MOODS[tabM].label.toLowerCase() + " days (" + set.length + " this month):" : "No " + MOODS[tabM].label.toLowerCase() + " days this month.",
      mini: mini
    };
  }
}

Component.template = function (v) {
  return (
    <div style={{"width":"390px","height":"844px","position":"relative","overflow":"hidden","display":"flex","flexDirection":"column","backgroundColor":"#FBF2E4","backgroundImage":"radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)","backgroundSize":"26px 26px","fontFamily":"'Space Grotesk',system-ui,sans-serif","color":"#191323"}} className="dc-Patterns ds-root"><header style={{"height":"64px","flexShrink":"0","display":"flex","alignItems":"center","gap":"10px","padding":"0 20px"}}><div style={{"width":"34px","height":"34px","borderRadius":"11px","background":"#FF6B5E","border":"2.5px solid #191323","boxShadow":"3px 3px 0 #191323","transform":"rotate(-6deg)","display":"grid","placeItems":"center"}}><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z" fill="#FFFDF8" stroke="#191323" strokeWidth="2" strokeLinejoin="round"></path></svg></div><span style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"18px","letterSpacing":"-0.02em"}}>Sanctuary</span><div style={{"flex":"1"}}></div><__A className="press" href="/today?urgent=1" style={{"display":"flex","alignItems":"center","gap":"7px","height":"44px","padding":"0 14px","border":"2.5px solid #191323","borderRadius":"999px","background":"#FF6B5E","boxShadow":"3px 3px 0 #191323","fontWeight":"700","fontSize":"14px","textDecoration":"none","color":"#191323"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3.6"></circle><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4"></path></svg>{" Help now"}</__A></header><main className="scroll" style={{"flex":"1","overflowY":"auto","padding":"4px 20px 24px","scrollbarWidth":"none","display":"flex","flexDirection":"column","gap":"14px"}}><div style={{"display":"flex","alignItems":"center","gap":"10px"}}><button className="press" onClick={v.prev} aria-label="Previous month" style={__S(v.prevStyle)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"></path></svg></button><h1 style={{"flex":"1","textAlign":"center","fontSize":"28px"}}>{v.monthTitle}</h1><button className="press" onClick={v.next} aria-label="Next month" style={__S(v.nextStyle)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5 L16 12 L9 19"></path></svg></button></div><section style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"5px 5px 0 #191323","padding":"14px 12px 12px","display":"flex","flexDirection":"column","gap":"10px"}}><div style={{"display":"flex","alignItems":"center"}}><h2 style={{"fontSize":"20px","flex":"1"}}>Mood flow</h2><div role="tablist" aria-label="Range" style={{"display":"flex","border":"2px solid #191323","borderRadius":"999px","padding":"2px","gap":"2px"}}><button role="tab" aria-selected={v.wkSel} onClick={v.showWeek} style={__S(v.wkTab)}>Week</button><button role="tab" aria-selected={v.moSel} onClick={v.showMonthR} style={__S(v.moTab)}>Month</button></div></div><div style={{"display":"flex","gap":"6px"}}><div style={{"width":"26px","height":"200px","position":"relative","flexShrink":"0"}}>{(v.axis || []).map((a, $index) => (<__F key={$index}><span style={__S(a.pos)}><svg viewBox="-8 -14 116 120" width="24" height="25" aria-label={a.label} role="img" style={{"overflow":"visible"}}><g transform={a.tf}><path d={a.body} fill={a.color} stroke="#191323" strokeWidth="7" strokeLinejoin="round"></path><path d={a.eyeL} stroke="#191323" strokeWidth="10" strokeLinecap="round" fill="none"></path><path d={a.eyeR} stroke="#191323" strokeWidth="10" strokeLinecap="round" fill="none"></path><path d={a.mouth} stroke="#191323" strokeWidth="8" strokeLinecap="round" fill="none"></path></g></svg></span></__F>))}</div><div style={{"flex":"1","height":"200px","position":"relative"}}><svg width="100%" height="200" viewBox="0 0 280 200" preserveAspectRatio="none" aria-hidden="true" style={{"position":"absolute","inset":"0"}}><path d="M0 12 H280 M0 56 H280 M0 100 H280 M0 144 H280 M0 188 H280" stroke="#E4D8C6" strokeWidth="1.5" strokeDasharray="3 4" vectorEffect="non-scaling-stroke"></path><path d={v.area} fill="#E9DFFD" opacity="0.6"></path><path d={v.line} fill="none" stroke="#191323" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"></path></svg>{(v.points || []).map((p, $index) => (<__F key={$index}><button className="pt" onClick={p.pick} aria-label={p.aria} style={__S(p.pos)}><svg viewBox="-8 -14 116 120" width={p.size} height={p.size} aria-hidden="true" style={{"overflow":"visible","display":"block"}}><g transform={p.m.tf}><path d={p.m.body} fill={p.m.color} stroke="#191323" strokeWidth="8" strokeLinejoin="round"></path><path d={p.m.eyeL} stroke="#191323" strokeWidth="11" strokeLinecap="round" fill="none"></path><path d={p.m.eyeR} stroke="#191323" strokeWidth="11" strokeLinecap="round" fill="none"></path><path d={p.m.mouth} stroke="#191323" strokeWidth="9" strokeLinecap="round" fill="none"></path></g></svg></button></__F>))}</div></div><div style={{"display":"flex","paddingLeft":"32px"}}>{(v.xlabels || []).map((x, $index) => (<__F key={$index}><span style={__S(x.style)}>{x.t}</span></__F>))}</div><div style={__S(v.tipStyle)}><p style={{"fontSize":"14px","lineHeight":"1.4"}}><b>{v.tip.date}</b>{" · "}{v.tip.text}</p></div></section><section style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"3px 3px 0 #191323","padding":"14px","display":"flex","flexDirection":"column","gap":"12px"}}><h2 style={{"fontSize":"20px"}}>Mood bar</h2><div style={{"display":"flex","height":"26px","border":"2.5px solid #191323","borderRadius":"999px","overflow":"hidden"}}>{(v.bar || []).map((b, $index) => (<__F key={$index}><span style={__S(b.seg)}></span></__F>))}</div><div style={{"display":"grid","gridTemplateColumns":"repeat(5, minmax(0, 1fr))","gap":"4px"}}>{(v.bar || []).map((b, $index) => (<__F key={$index}><div style={{"display":"flex","flexDirection":"column","alignItems":"center","gap":"3px"}}><svg viewBox="-8 -14 116 120" width="36" height="38" aria-hidden="true" style={{"overflow":"visible"}}><g transform={b.m.tf}><path d={b.m.body} fill="#191323" transform="translate(5 6)"></path><path d={b.m.body} fill={b.m.color} stroke="#191323" strokeWidth="6" strokeLinejoin="round"></path><path d={b.m.eyeL} stroke="#191323" strokeWidth="8" strokeLinecap="round" fill="none"></path><path d={b.m.eyeR} stroke="#191323" strokeWidth="8" strokeLinecap="round" fill="none"></path><path d={b.m.mouth} stroke="#191323" strokeWidth="6.5" strokeLinecap="round" fill="none"></path></g></svg><span style={{"fontFamily":"'Bricolage Grotesque',sans-serif","fontWeight":"800","fontSize":"18px"}}>{b.n}</span><span style={{"fontSize":"11.5px","fontWeight":"700","color":"#4A4159"}}>{b.pct}</span></div></__F>))}</div></section><section style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"3px 3px 0 #191323","padding":"14px","display":"flex","flexDirection":"column","gap":"12px"}}><h2 style={{"fontSize":"20px"}}>By day of the week</h2><div style={{"display":"grid","gridTemplateColumns":"repeat(7, minmax(0, 1fr))","gap":"4px","alignItems":"end","height":"130px"}}>{(v.weekdays || []).map((w, $index) => (<__F key={$index}><div style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"flex-end","gap":"4px","height":"100%"}}><svg viewBox="-8 -14 116 120" width="28" height="29" aria-hidden="true" style={{"overflow":"visible"}}><g transform={w.m.tf}><path d={w.m.body} fill={w.m.color} stroke="#191323" strokeWidth="7" strokeLinejoin="round"></path><path d={w.m.eyeL} stroke="#191323" strokeWidth="10" strokeLinecap="round" fill="none"></path><path d={w.m.eyeR} stroke="#191323" strokeWidth="10" strokeLinecap="round" fill="none"></path><path d={w.m.mouth} stroke="#191323" strokeWidth="8" strokeLinecap="round" fill="none"></path></g></svg><span style={__S(w.col)}></span><span style={__S(w.lbl)}>{w.d}</span></div></__F>))}</div><p style={{"fontSize":"14px","lineHeight":"1.45"}}>{v.weekdayLine}</p></section><section style={{"background":"#FFFDF8","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"3px 3px 0 #191323","padding":"14px","display":"flex","flexDirection":"column","gap":"12px"}}><h2 style={{"fontSize":"20px"}}>What shows up with each mood</h2><div style={{"display":"flex","gap":"6px"}}>{(v.moodTabs || []).map((t, $index) => (<__F key={$index}><button onClick={t.pick} aria-label={t.label} aria-pressed={t.sel} style={__S(t.style)}><svg viewBox="-8 -14 116 120" width="30" height="31" aria-hidden="true" style={{"overflow":"visible"}}><g transform={t.m.tf}><path d={t.m.body} fill={t.m.color} stroke="#191323" strokeWidth="7" strokeLinejoin="round"></path><path d={t.m.eyeL} stroke="#191323" strokeWidth="10" strokeLinecap="round" fill="none"></path><path d={t.m.eyeR} stroke="#191323" strokeWidth="10" strokeLinecap="round" fill="none"></path><path d={t.m.mouth} stroke="#191323" strokeWidth="8" strokeLinecap="round" fill="none"></path></g></svg></button></__F>))}</div><p style={{"fontSize":"13px","fontWeight":"700","color":"#4A4159"}}>{v.withHeading}</p>{(v.withItems || []).map((w, $index) => (<__F key={$index}><div style={{"display":"flex","flexDirection":"column","gap":"5px"}}><div style={{"display":"flex","fontSize":"14.5px"}}><b style={{"flex":"1"}}>{w.name}</b><span style={{"color":"#4A4159"}}>{w.of}</span></div><div style={{"height":"12px","border":"2px solid #191323","borderRadius":"999px","background":"#F5EBDD","overflow":"hidden"}}><span style={__S(w.bar)}></span></div></div></__F>))}<p style={{"fontSize":"12.5px","color":"#7E7490","lineHeight":"1.4"}}>These turned up together on your days. That doesn't mean one caused the other.</p></section><__A className="press" href="Ledger.dc.html" style={{"display":"flex","alignItems":"center","gap":"14px","background":"#FFEBAE","border":"2.5px solid #191323","borderRadius":"22px","boxShadow":"3px 3px 0 #191323","padding":"14px","textDecoration":"none","color":"#191323"}}><div style={{"display":"grid","gridTemplateColumns":"repeat(6, 9px)","gap":"2px","flexShrink":"0"}}>{(v.mini || []).map((c, $index) => (<__F key={$index}><span style={__S(c.s)}></span></__F>))}</div><div style={{"flex":"1"}}><h3 style={{"fontSize":"18px"}}>Your year in beans</h3><p style={{"fontSize":"13px","color":"#4A4159","marginTop":"2px"}}>Every logged day of {v.year}, one square each.</p></div><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5 L16 12 L9 19"></path></svg></__A></main><nav aria-label="Main" style={{"height":"84px","flexShrink":"0","background":"#FFFDF8","borderTop":"2.5px solid #191323","display":"grid","gridTemplateColumns":"repeat(5, minmax(0, 1fr))","padding":"8px 8px 18px"}}><__A href="Main.dc.html" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#4A4159","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.3" strokeLinejoin="round" aria-hidden="true"><path d="M3 11 L12 4 L21 11 V20 H14.5 V14 H9.5 V20 H3 Z"></path></svg></span>Today</__A><__A href="Ledger.dc.html" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#4A4159","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.3" aria-hidden="true"><path d="M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z"></path></svg></span>Ledger</__A><__A href="Toolkit.dc.html" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#4A4159","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.3" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h18v12H3z M8.5 8V5h7v3 M3 13h18"></path></svg></span>Toolkit</__A><__A href="Patterns.dc.html" aria-current="page" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#191323","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px","borderRadius":"999px","background":"#E9DFFD","border":"2px solid #191323"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191323" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 18 L9 12 L13 15 L21 7 M15 7h6v6"></path></svg></span>Patterns</__A><__A href="You.dc.html" style={{"display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center","gap":"3px","textDecoration":"none","color":"#4A4159","fontSize":"11.5px","fontWeight":"700"}}><span style={{"display":"grid","placeItems":"center","width":"52px","height":"32px"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A4159" strokeWidth="2.3" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 21c1-4 4-6 8-6s7 2 8 6"></path></svg></span>You</__A></nav></div>
  );
};

export default Component;
