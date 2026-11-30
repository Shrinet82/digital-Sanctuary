import "server-only";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { addDays, dominantMood, MOODS, pathDayFor, type Mood } from "@/lib/days";
import { KIND_TITLES, outcomeOf } from "@/lib/kinds";
import { PATH_DAYS } from "@/lib/path";
import { userToday } from "@/lib/today";

export type DayInfo = {
  mood: number; // index into MOODS
  chips: string[];
  word: string | null;
  line: string | null;
  starred: boolean;
  modules: { label: string; outcome: string }[];
};
export type Line = { name: string; note: string; num: string };

/** Verified directory rows, emergency line first. */
export async function loadLines(limit = 12): Promise<Line[]> {
  const { data } = await createClient()
    .from("local_resources")
    .select("name, contact, hours, languages, is_emergency")
    .eq("region", "IN")
    .order("sort_order")
    .limit(limit);
  return (data ?? []).map((r) => ({
    name: r.name,
    note: [r.hours, r.languages].filter(Boolean).join(" · "),
    num: r.contact,
  }));
}

async function profileOf(userId: string) {
  const { data } = await createClient()
    .from("profiles")
    .select("display_name, passcode_hash, path_started_on")
    .eq("id", userId)
    .maybeSingle();
  return {
    displayName: (data?.display_name as string | null) ?? null,
    hasPasscode: !!data?.passcode_hash,
    pathStartedOn: (data?.path_started_on as string | null) ?? null,
  };
}

async function vaultOn() {
  const { data } = await createClient().rpc("has_vault_consent");
  return data === true;
}

export async function loadGate() {
  const { data: u } = await createClient().auth.getUser();
  if (!u.user) return { hasPasscode: false };
  return { hasPasscode: (await profileOf(u.user.id)).hasPasscode };
}

/** Path day 1..14 for today, capped at 14 once the fortnight is over. */
function pathToday(startedOn: string | null, today: string): number {
  return pathDayFor(startedOn, today) ?? (startedOn && today > startedOn ? PATH_DAYS : 1);
}

export async function loadToday() {
  const supabase = createClient();
  const today = userToday();
  const { data: u } = await supabase.auth.getUser();
  const userId = u.user!.id;
  const from = addDays(today, -6);
  const [ci, profile, net, lines] = await Promise.all([
    supabase.from("check_ins").select("day, mood").gte("day", from).lte("day", today).order("id"),
    profileOf(userId),
    supabase.from("safety_net").select("worked, people").maybeSingle(),
    loadLines(2),
  ]);
  const byDay = new Map<string, Mood[]>();
  for (const r of ci.data ?? []) byDay.set(r.day, [...(byDay.get(r.day) ?? []), r.mood as Mood]);
  const week = Array.from({ length: 7 }, (_, i) => {
    const day = addDays(from, i);
    const dom = dominantMood(byDay.get(day) ?? []);
    return { day, mood: dom };
  });
  return {
    today,
    week,
    pathDay: pathToday(profile.pathStartedOn, today),
    worked: (net.data?.worked as string[] | undefined) ?? [],
    people: (net.data?.people as { name: string; contact: string }[] | undefined) ?? [],
    lines,
  };
}

export async function loadRecords() {
  const supabase = createClient();
  const today = userToday();
  const [ci, note] = await Promise.all([
    supabase.from("check_ins").select("mood").eq("day", today).order("id", { ascending: false }),
    supabase.from("day_notes").select("picks, custom, starred, line").eq("day", today).maybeSingle(),
  ]);
  const mood = dominantMood(((ci.data ?? []) as { mood: Mood }[]).map((r) => r.mood).reverse());
  return {
    today,
    mood,
    picks: (note.data?.picks as string[] | undefined) ?? [],
    custom: (note.data?.custom as unknown) ?? {},
    starred: !!note.data?.starred,
    line: (note.data?.line as string | null | undefined) ?? "",
  };
}

/** Every logged day of the current year, aggregated. Feeds the Ledger and Patterns. */
export async function loadYear() {
  const supabase = createClient();
  const today = userToday();
  const yearStart = `${today.slice(0, 4)}-01-01`;
  const [ci, notes, entries] = await Promise.all([
    supabase.from("check_ins").select("day, mood, context, one_word").gte("day", yearStart).lte("day", today).order("id"),
    supabase.from("day_notes").select("day, picks, starred, line").gte("day", yearStart).lte("day", today),
    supabase.from("entries").select("day, kind, data").neq("kind", "ai-split").gte("day", yearStart).lte("day", today).order("id"),
  ]);
  type Acc = { moods: Mood[]; chips: Set<string>; word: string | null; line: string | null; starred: boolean; modules: DayInfo["modules"] };
  const acc = new Map<string, Acc>();
  const get = (day: string): Acc => {
    let a = acc.get(day);
    if (!a) acc.set(day, (a = { moods: [], chips: new Set(), word: null, line: null, starred: false, modules: [] }));
    return a;
  };
  for (const r of ci.data ?? []) {
    const a = get(r.day);
    a.moods.push(r.mood as Mood);
    for (const c of (r.context as string[]) ?? []) a.chips.add(c);
    if (r.one_word) a.word = r.one_word;
  }
  for (const n of notes.data ?? []) {
    const a = get(n.day);
    for (const c of (n.picks as string[]) ?? []) a.chips.add(c);
    a.line = n.line ?? null;
    a.starred = !!n.starred;
  }
  for (const e of entries.data ?? []) {
    get(e.day).modules.push({ label: KIND_TITLES[e.kind] ?? e.kind, outcome: outcomeOf(e.data) });
  }
  const days: Record<string, DayInfo> = {};
  for (const [day, a] of acc) {
    const dom = dominantMood(a.moods);
    if (!dom) continue; // a day with only notes/entries but no check-in has no colour yet
    days[day] = { mood: MOODS.indexOf(dom), chips: [...a.chips], word: a.word, line: a.line, starred: a.starred, modules: a.modules };
  }
  return { today, days };
}

export async function loadYou() {
  const supabase = createClient();
  const today = userToday();
  const { data: u } = await supabase.auth.getUser();
  const profile = await profileOf(u.user!.id);
  return {
    email: u.user!.email ?? "",
    hasPasscode: profile.hasPasscode,
    pathDay: pathToday(profile.pathStartedOn, today),
    vaultOn: await vaultOn(),
  };
}

export async function loadSafetyNet() {
  const { data } = await createClient().from("safety_net").select("signs, worked, people").maybeSingle();
  return {
    signs: ((data?.signs as string[] | undefined) ?? []).join("\n"),
    worked: ((data?.worked as string[] | undefined) ?? []).join("\n"),
    people: (data?.people as { name: string; contact: string }[] | undefined) ?? [],
  };
}

export async function loadPath() {
  const supabase = createClient();
  const today = userToday();
  const { data: u } = await supabase.auth.getUser();
  const profile = await profileOf(u.user!.id);
  return { today: pathToday(profile.pathStartedOn, today) };
}

export async function loadVault() {
  return { vaultOn: await vaultOn() };
}

export async function loadContextLog() {
  const supabase = createClient();
  const { data } = await supabase.from("vault_entries").select("day, data").eq("kind", "context-log").order("id", { ascending: false }).limit(5);
  return {
    vaultOn: await vaultOn(),
    recent: (data ?? []).map((r) => {
      const d = r.data as { v?: { setting?: string; mood?: string; who?: string } };
      return {
        when: r.day,
        text: [d.v?.setting, d.v?.mood, d.v?.who].filter((x) => x && x.trim()).join(" · "),
      };
    }),
  };
}

/** True when the user has a passcode and hasn't unlocked it in this browser session. */
export async function isLocked(): Promise<boolean> {
  if (cookies().get("ds_unlock")?.value === "1") return false;
  return (await loadGate()).hasPasscode;
}

/** The last 30 days of check-ins and finished practices, for the printable summary. */
export async function loadSummary() {
  const supabase = createClient();
  const today = userToday();
  const from = addDays(today, -29);
  const [ci, en] = await Promise.all([
    supabase.from("check_ins").select("day, mood, loudest, context, one_word").gte("day", from).lte("day", today).order("id"),
    supabase.from("entries").select("kind").neq("kind", "ai-split").gte("day", from).lte("day", today),
  ]);
  return { from, today, checkIns: (ci.data ?? []) as any[], entries: (en.data ?? []) as { kind: string }[] };
}
