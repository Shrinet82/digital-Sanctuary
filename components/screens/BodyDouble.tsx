"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { saveEntry } from "@/app/actions";
import { localDay } from "@/lib/days";
import { notice } from "./dc";

/**
 * Body Double: work "alongside" a quiet companion for one block.
 * Gentle check-ins every 10 minutes; drifting is expected, never counted against you.
 */
const ink = "#191323";
const BD_CSS = `
        @keyframes bd-breathe{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-5px) rotate(2deg)}}
        .bd-bean{animation:bd-breathe 4s ease-in-out infinite}
        @media (prefers-reduced-motion: reduce){.bd-bean{animation:none}}
        .bd h1,.bd h2{font-family:'Bricolage Grotesque',sans-serif;font-weight:800;letter-spacing:-0.02em;line-height:1.1;margin:0}
        .bd p{margin:0}
      `;
const LENGTHS = [10, 25, 45];
const CHECK_EVERY = 10 * 60;
const OUTCOMES = [
  ["started", "Got started"],
  ["some", "Did some"],
  ["not_today", "Not today"],
] as const;

const btn = (bg: string, fg = ink) => ({
  minHeight: 54,
  padding: "0 18px",
  border: `2.5px solid ${ink}`,
  borderRadius: 14,
  background: bg,
  color: fg,
  boxShadow: `3px 3px 0 ${ink}`,
  fontWeight: 700,
  fontSize: 16,
  cursor: "pointer",
  fontFamily: "inherit",
});

export default function BodyDouble() {
  const [stage, setStage] = useState<"setup" | "running" | "check" | "done">("setup");
  const [task, setTask] = useState("");
  const [mins, setMins] = useState(25);
  const [left, setLeft] = useState(0);
  const [drifts, setDrifts] = useState(0);
  const [outcome, setOutcome] = useState<string | null>(null);
  const endAt = useRef(0);
  const nextCheck = useRef(0);

  useEffect(() => {
    if (stage !== "running") return;
    const t = setInterval(() => {
      const now = Date.now();
      const l = Math.max(0, Math.round((endAt.current - now) / 1000));
      setLeft(l);
      if (l === 0) setStage("done");
      else if (now >= nextCheck.current) setStage("check");
    }, 500);
    return () => clearInterval(t);
  }, [stage]);

  const start = () => {
    endAt.current = Date.now() + mins * 60_000;
    nextCheck.current = Date.now() + CHECK_EVERY * 1000;
    setLeft(mins * 60);
    setDrifts(0);
    setStage("running");
  };
  const resume = (drifted: boolean) => {
    if (drifted) setDrifts((d) => d + 1);
    nextCheck.current = Date.now() + CHECK_EVERY * 1000;
    setStage("running");
  };
  const finish = (o: string) => {
    setOutcome(o);
    saveEntry({ kind: "body-double", day: localDay(), data: { task: task.trim() || null, mins, drifts, outcome: o } })
      .then((r) => {
        if (!r.ok && r.error === "auth") notice("That worked for right now. To keep it, make a free account.", "/signup", "Make an account");
      })
      .catch(() => {});
  };

  const mm = Math.floor(left / 60);
  const ss = left % 60;
  const clock = `${mm}:${ss < 10 ? "0" : ""}${ss}`;
  const what = task.trim() || "your thing";

  return (
    <div
      className="ds-root"
      style={{ position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", backgroundColor: "#FBF2E4", backgroundImage: "radial-gradient(rgba(25,19,35,0.05) 1.3px, transparent 1.3px)", backgroundSize: "26px 26px", fontFamily: "'Space Grotesk',system-ui,sans-serif", color: ink }}
    >
      <style dangerouslySetInnerHTML={{ __html: BD_CSS }} />
      <header style={{ height: 64, flexShrink: 0, display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>
        <Link href="/toolkit" style={{ display: "flex", alignItems: "center", gap: 6, height: 44, padding: "0 14px", border: `2.5px solid ${ink}`, borderRadius: 999, background: "#FFFDF8", boxShadow: `3px 3px 0 ${ink}`, fontWeight: 700, fontSize: 14, textDecoration: "none", color: ink }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={ink} strokeWidth="2.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6 L18 18 M18 6 L6 18" /></svg>
          Leave
        </Link>
        <div style={{ flex: 1, textAlign: "center", fontFamily: "'Bricolage Grotesque',sans-serif", fontWeight: 800, fontSize: 17 }}>Body Double</div>
        <Link href="/today?urgent=1" aria-label="Help now" style={{ width: 44, height: 44, border: `2.5px solid ${ink}`, borderRadius: 14, background: "#FF6B5E", boxShadow: `3px 3px 0 ${ink}`, display: "grid", placeItems: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={ink} strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.6" /><path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4" /></svg>
        </Link>
      </header>

      <main className="bd" style={{ flex: 1, overflowY: "auto", padding: "8px 20px 28px", display: "flex", flexDirection: "column", gap: 16 }}>
        {stage === "setup" && (
          <>
            <span style={{ alignSelf: "flex-start", fontSize: 12, fontWeight: 700, padding: "4px 11px", border: `2px solid ${ink}`, borderRadius: 999, background: "#FFD84D" }}>Can&apos;t start · company for one block</span>
            <h1 style={{ fontSize: 32 }}>Work alongside someone quiet.</h1>
            <p style={{ fontSize: 15, lineHeight: 1.5, color: "#4A4159" }}>
              A companion sits with you for one block. Every ten minutes it checks in once. Drifting is normal; you just come back.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="bd-task" style={{ fontWeight: 700, fontSize: 14.5 }}>
                What are you working on? <span style={{ fontWeight: 500, color: "#7E7490" }}>(optional)</span>
              </label>
              <input id="bd-task" value={task} onChange={(e) => setTask(e.target.value.slice(0, 80))} placeholder="e.g. reply to two emails" style={{ height: 52, border: `2.5px solid ${ink}`, borderRadius: 14, padding: "0 14px", fontSize: 16, background: "#FFFDF8", color: ink, outline: "none", fontFamily: "inherit" }} />
            </div>
            <p style={{ fontWeight: 700, fontSize: 14.5 }}>How long?</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 }}>
              {LENGTHS.map((m) => (
                <button key={m} type="button" aria-pressed={mins === m} onClick={() => setMins(m)} style={{ ...btn(mins === m ? "#8B5CF6" : "#FFFDF8", mins === m ? "#FFFDF8" : ink), boxShadow: mins === m ? `3px 3px 0 ${ink}` : "none" }}>
                  {m} min
                </button>
              ))}
            </div>
            <button type="button" onClick={start} style={{ ...btn("#8B5CF6", "#FFFDF8"), boxShadow: `5px 5px 0 ${ink}`, marginTop: 4 }}>
              Start together
            </button>
            <p style={{ fontSize: 13, color: "#7E7490", lineHeight: 1.45 }}>
              Body doubling is a practical habit many people with ADHD use, not a tested treatment. If it helps you start, that&apos;s enough.
            </p>
          </>
        )}

        {(stage === "running" || stage === "check") && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, paddingTop: 8 }}>
            <svg className="bd-bean" viewBox="-8 -14 116 120" width="120" height="124" role="img" aria-label="Your companion, working alongside you" style={{ overflow: "visible" }}>
              <path d="M50 6 C77 6 93 27 91 55 C89 83 71 95 48 94 C24 93 8 79 9 53 C10 27 24 6 50 6 Z" fill={ink} transform="translate(5 6)" />
              <path d="M50 6 C77 6 93 27 91 55 C89 83 71 95 48 94 C24 93 8 79 9 53 C10 27 24 6 50 6 Z" fill="#8FE0CF" stroke={ink} strokeWidth="4" strokeLinejoin="round" />
              <path d="M33 52 Q38 48 43 52 M57 52 Q62 48 67 52" stroke={ink} strokeWidth="5" strokeLinecap="round" fill="none" />
              <path d="M40 70 Q50 75 60 70" stroke={ink} strokeWidth="4.5" strokeLinecap="round" fill="none" />
            </svg>
            <p style={{ fontSize: 15, color: "#4A4159", textAlign: "center" }}>Working alongside you on <b style={{ color: ink }}>{what}</b>.</p>
            <span style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontWeight: 800, fontSize: 64, letterSpacing: "-0.03em" }} aria-live="off">{clock}</span>
            {stage === "check" ? (
              <section style={{ width: "100%", boxSizing: "border-box", background: "#FFFDF8", border: `2.5px solid ${ink}`, borderRadius: 22, boxShadow: `5px 5px 0 ${ink}`, padding: 16, display: "flex", flexDirection: "column", gap: 12 }} aria-live="polite">
                <h2 style={{ fontSize: 22 }}>Still with it?</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10 }}>
                  <button type="button" onClick={() => resume(false)} style={btn("#CDF3EA")}>Yes</button>
                  <button type="button" onClick={() => resume(true)} style={btn("#FFEBAE")}>I drifted</button>
                </div>
              </section>
            ) : (
              drifts > 0 && <p style={{ fontSize: 14, color: "#4A4159" }}>Drifted and came back. That&apos;s exactly how it works.</p>
            )}
            <button type="button" onClick={() => setStage("done")} style={{ height: 48, padding: "0 18px", border: `2px solid ${ink}`, borderRadius: 14, background: "transparent", fontWeight: 700, fontSize: 14, color: "#4A4159", cursor: "pointer", fontFamily: "inherit" }}>
              Finish early
            </button>
          </div>
        )}

        {stage === "done" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingTop: 16 }}>
            <h1 style={{ fontSize: 36 }}>Block over.</h1>
            <p style={{ fontSize: 16, color: "#4A4159" }}>How did it go? Any answer is fine.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 }}>
              {OUTCOMES.map(([id, label]) => (
                <button key={id} type="button" aria-pressed={outcome === id} onClick={() => finish(id)} style={{ ...btn(outcome === id ? "#8B5CF6" : "#FFFDF8", outcome === id ? "#FFFDF8" : ink), fontSize: 15 }}>
                  {label}
                </button>
              ))}
            </div>
            {outcome && (
              <>
                <p style={{ fontSize: 15, lineHeight: 1.45 }}>{outcome === "not_today" ? "Some days are like that. Sitting down still counted." : "Saved to today. Nothing else is needed."}</p>
                <button type="button" onClick={() => { setOutcome(null); setStage("setup"); }} style={btn("#FFFDF8")}>Another block</button>
                <Link href="/toolkit" style={{ ...btn("#CDF3EA"), display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>Back to the Toolkit</Link>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
