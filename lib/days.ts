/** Pure date + mood helpers shared by server pages and client screens. */

export const MOODS = ["rough", "low", "flat", "okay", "good"] as const;
export type Mood = (typeof MOODS)[number];

const pad = (n: number) => String(n).padStart(2, "0");

/** YYYY-MM-DD for a Date in the runtime's local timezone (used in the browser). */
export function localDay(d: Date = new Date()): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** YYYY-MM-DD for "now" in an IANA timezone (used on the server). Falls back to Asia/Kolkata. */
export function dayInTz(tz: string | undefined, now: Date = new Date()): string {
  const fmt = (zone: string) =>
    new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  try {
    return fmt(tz || "Asia/Kolkata");
  } catch {
    return fmt("Asia/Kolkata");
  }
}

export const isDay = (s: unknown): s is string => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);

/** Adds whole days to a YYYY-MM-DD string (calendar arithmetic, no timezone drift). */
export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + n));
  return `${dt.getUTCFullYear()}-${pad(dt.getUTCMonth() + 1)}-${pad(dt.getUTCDate())}`;
}

export function daysBetween(from: string, to: string): number {
  const f = from.split("-").map(Number);
  const t = to.split("-").map(Number);
  return Math.round((Date.UTC(t[0], t[1] - 1, t[2]) - Date.UTC(f[0], f[1] - 1, f[2])) / 86_400_000);
}

/** The day's colour: the most frequent mood among its check-ins; ties go to the latest. Never stored. */
export function dominantMood(moods: Mood[]): Mood | null {
  if (!moods.length) return null;
  const counts = new Map<Mood, number>();
  for (const m of moods) counts.set(m, (counts.get(m) ?? 0) + 1);
  let best: Mood = moods[moods.length - 1];
  let bestN = counts.get(best)!;
  for (let i = moods.length - 1; i >= 0; i--) {
    const n = counts.get(moods[i])!;
    if (n > bestN) {
      best = moods[i];
      bestN = n;
    }
  }
  return best;
}

/** Which of the 14 Path days is "today" (1..14), or null if the Path hasn't started / is finished. */
export function pathDayFor(startedOn: string | null | undefined, today: string): number | null {
  if (!startedOn) return null;
  const n = daysBetween(startedOn, today) + 1;
  return n >= 1 && n <= 14 ? n : null;
}
