import { redirect } from "next/navigation";
import { body, card, eyebrow, Shell } from "@/components/Shell";
import { PrintButton } from "@/components/PrintButton";
import { loadSummary } from "@/lib/load";
import { summarize } from "@/lib/summary";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "My last 30 days · Digital Sanctuary" };

const MOOD_LABEL: Record<string, [string, string]> = {
  rough: ["Rough", "#7E6FA3"],
  low: ["Low", "#A7C4F2"],
  flat: ["Flat", "#E3DCEB"],
  okay: ["Okay", "#8FE0CF"],
  good: ["Good", "#FFD84D"],
};

const fmt = (d: string) =>
  new Date(`${d}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function Counts({ rows }: { rows: { label: string; count: number }[] }) {
  if (!rows.length) return <p style={body}>Nothing logged here.</p>;
  return (
    <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15, lineHeight: 1.6 }}>
      {rows.map((r) => (
        <li key={r.label}>
          {r.label} <span style={{ color: "#7E7490" }}>· {r.count} {r.count === 1 ? "time" : "times"}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function SummaryPage() {
  const { data: u } = await createClient().auth.getUser();
  if (!u.user) redirect("/login?next=/help/summary");
  const raw = await loadSummary();
  const s = summarize(raw);
  return (
    <Shell title="My last 30 days" back="/help">
      <div>
        <h1 style={{ fontSize: 30, margin: 0 }}>How things have been</h1>
        <p style={{ ...body, marginTop: 6 }}>
          {fmt(raw.from)} to {fmt(raw.today)} · from my own check-ins in Digital Sanctuary. It's a self-report to talk through, not a test result.
        </p>
      </div>

      <section style={card}>
        <p style={eyebrow}>Days I checked in</p>
        <p style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontWeight: 800, fontSize: 28, margin: 0 }}>
          {s.daysLogged} of 30 days
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {s.moods.map((m) => (
            <span key={m.mood} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 10px", border: "2px solid #191323", borderRadius: 999, fontSize: 14, fontWeight: 700, background: MOOD_LABEL[m.mood][1] }}>
              {MOOD_LABEL[m.mood][0]} · {m.count}
            </span>
          ))}
        </div>
      </section>

      <section style={card}>
        <p style={eyebrow}>What felt loudest</p>
        <Counts rows={s.loudest} />
      </section>

      <section style={card}>
        <p style={eyebrow}>What was going on around it</p>
        <Counts rows={s.context} />
      </section>

      {s.words.length > 0 && (
        <section style={card}>
          <p style={eyebrow}>Words I used for my days</p>
          <p style={{ ...body, color: "#191323" }}>{s.words.join(" · ")}</p>
        </section>
      )}

      <section style={card}>
        <p style={eyebrow}>Things I tried</p>
        <Counts rows={s.tried} />
      </section>

      <PrintButton />
    </Shell>
  );
}
