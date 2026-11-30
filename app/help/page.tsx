import Link from "next/link";
import { body, button, card, eyebrow, Pill, Shell } from "@/components/Shell";
import { loadLines } from "@/lib/load";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Getting real help · Digital Sanctuary" };

const WHO = [
  {
    title: "A family doctor (GP)",
    color: "#CDF3EA",
    text: "A good first stop. They can look at physical things that affect mood, like sleep, thyroid, or a medicine you're on, and refer you on.",
  },
  {
    title: "A psychiatrist",
    color: "#E9DFFD",
    text: "A medical doctor who specialises in mental health. They can diagnose and prescribe medicine if it would help.",
  },
  {
    title: "A clinical psychologist or counsellor",
    color: "#FFEBAE",
    text: "Talking therapy, such as CBT. In India, clinical psychologists are registered with the Rehabilitation Council of India (RCI), so you can ask to see that.",
  },
];

const BRING = [
  "What's been happening, and roughly since when",
  "Sleep, appetite and energy: better, worse, or the same",
  "Alcohol or anything else you use, honestly. It changes what will help",
  "Any medicines or supplements you take",
  "What you'd most like help with, even if it's just “I want to feel less stuck”",
];

const ASK = [
  "What are my options?",
  "What would you suggest first, and why?",
  "If it's medicine: what side effects are common, and how long until I'd notice anything?",
  "How often would we meet, and what does it cost?",
  "What should I do if things get worse before the next visit?",
];

function List({ items }: { items: string[] }) {
  return (
    <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, fontSize: 15, lineHeight: 1.45 }}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default async function HelpGuide() {
  const [lines, { data: u }] = await Promise.all([loadLines(2), createClient().auth.getUser()]);
  return (
    <Shell title="Getting real help" back={u.user ? "/you" : "/toolkit"}>
      <Pill bg="#FFD84D">✦ step by step</Pill>
      <h1 style={{ fontSize: 34, margin: 0 }}>Asking is the hardest part. This makes it smaller.</h1>
      <p style={body}>A plain guide to getting from “something's not right” to a real person who can help. Education, not treatment.</p>

      <section style={{ ...card, background: "#FFDBD6" }}>
        <p style={eyebrow}>If you're not safe right now</p>
        {lines.map((l) => (
          <div key={l.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ flex: 1, fontWeight: 700, fontSize: 15.5 }}>{l.name}</span>
            <a href={`tel:${l.num.split(" ")[0].replace(/[^\d+]/g, "")}`} style={{ ...button, height: 44, padding: "0 16px", background: "#FFFDF8", color: "#191323", fontSize: 15 }}>
              {l.num.split(" ")[0]}
            </a>
          </div>
        ))}
        <Link href="/safety" style={{ fontWeight: 700, fontSize: 14.5, color: "#6D3FE0" }}>
          More lines and what to expect when you call
        </Link>
      </section>

      <h2 style={{ fontSize: 24, margin: "6px 0 0" }}>Who can help</h2>
      {WHO.map((w) => (
        <section key={w.title} style={{ ...card, boxShadow: "3px 3px 0 #191323", flexDirection: "row", alignItems: "flex-start", gap: 12 }}>
          <span style={{ width: 14, height: 14, marginTop: 6, flexShrink: 0, borderRadius: 999, border: "2px solid #191323", background: w.color }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <h3 style={{ fontSize: 19, margin: 0 }}>{w.title}</h3>
            <p style={body}>{w.text}</p>
          </div>
        </section>
      ))}

      <section style={card}>
        <p style={eyebrow}>Where to find them</p>
        <p style={body}>
          <b style={{ color: "#191323" }}>Tele-MANAS (14416)</b> is free, around the clock, and can talk things through with you and point you to services near you.
        </p>
        <p style={body}>
          <b style={{ color: "#191323" }}>Government hospitals and medical colleges</b> often run a psychiatry outpatient department (OPD) at low or no cost. You can usually walk in during OPD hours.
        </p>
        <p style={body}>
          <b style={{ color: "#191323" }}>Your college or workplace</b> may have a counsellor you can see privately.
        </p>
      </section>

      <section style={card}>
        <p style={eyebrow}>Before you go, jot down</p>
        <List items={BRING} />
        <Link href="/help/summary" style={{ ...button, marginTop: 6 }}>
          Print a summary of my last 30 days
        </Link>
        <p style={{ ...body, fontSize: 13 }}>Made from your own check-ins. Nothing is sent anywhere; you choose whether to show it.</p>
      </section>

      <section style={card}>
        <p style={eyebrow}>Questions worth asking</p>
        <List items={ASK} />
      </section>

      <section style={{ ...card, background: "#CDF3EA", boxShadow: "3px 3px 0 #191323" }}>
        <h3 style={{ fontSize: 19, margin: 0 }}>It's okay to…</h3>
        <List
          items={[
            "bring someone you trust with you",
            "say “I don't know” or “I can't explain it well”",
            "ask for a different person if it doesn't feel like a fit",
            "need more than one try to find what helps. That isn't failing",
          ]}
        />
      </section>
    </Shell>
  );
}
