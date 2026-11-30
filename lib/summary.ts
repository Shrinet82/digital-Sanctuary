import { MOODS, type Mood } from "@/lib/days";
import { KIND_TITLES } from "@/lib/kinds";

export type SummaryInput = {
  checkIns: { day: string; mood: Mood; loudest: string[]; context: string[]; one_word: string | null }[];
  entries: { kind: string }[];
};

const LOUD_LABELS: Record<string, string> = {
  anxious: "Anxious", cant_start: "Can't start", empty: "Empty", craving: "Craving", restless: "Restless",
  angry: "Angry", numb: "Numb", overwhelmed: "Overwhelmed", cant_sleep: "Can't sleep", fine: "Fine",
};

function top(values: string[], n: number) {
  const c = new Map<string, number>();
  for (const v of values) c.set(v, (c.get(v) ?? 0) + 1);
  return [...c.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, n).map(([label, count]) => ({ label, count }));
}

/** A plain, ungraded summary of the last stretch of logs, for taking to an appointment. */
export function summarize({ checkIns, entries }: SummaryInput) {
  const days = new Set(checkIns.map((c) => c.day));
  return {
    daysLogged: days.size,
    checkIns: checkIns.length,
    moods: MOODS.map((m) => ({ mood: m, count: checkIns.filter((c) => c.mood === m).length })),
    loudest: top(checkIns.flatMap((c) => c.loudest), 5).map((x) => ({ ...x, label: LOUD_LABELS[x.label] ?? x.label })),
    context: top(checkIns.flatMap((c) => c.context), 5),
    words: [...new Set(checkIns.map((c) => c.one_word).filter((w): w is string => !!w))].slice(-8),
    tried: top(entries.map((e) => KIND_TITLES[e.kind] ?? e.kind), 6),
  };
}
