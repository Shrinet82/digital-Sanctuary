"use server";

import { randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { addDays, isDay, MOODS, type Mood } from "@/lib/days";
import { userToday } from "@/lib/today";

const scrypt = promisify(scryptCb) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>;

type Ok<T = object> = ({ ok: true } & T) | { ok: false; error: string };

/** Substance-use kinds live in the consent-gated vault table; everything else in `entries`. */
const VAULT_KINDS = new Set(["context-log", "trigger-map", "lapse-review", "mooring-lines"]);

async function authed() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return { supabase, user };
}

/** Rejects days that are malformed or implausibly far from the user's today. */
function okDay(day: unknown): day is string {
  if (!isDay(day)) return false;
  const today = userToday();
  return day <= addDays(today, 1) && day >= addDays(today, -800);
}

const strs = (v: unknown, max: number, len = 60): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").map((x) => x.slice(0, len)).slice(0, max) : [];

/* ---------- check-ins ---------- */

export async function saveCheckIn(input: {
  id?: number;
  day: string;
  mood: string;
  loudest?: string[];
  context?: string[];
  want?: string | null;
  oneWord?: string | null;
}): Promise<Ok<{ id: number }>> {
  const { supabase, user } = await authed();
  if (!user) return { ok: false, error: "auth" };
  if (!okDay(input.day) || !MOODS.includes(input.mood as Mood)) return { ok: false, error: "invalid" };
  const row = {
    day: input.day,
    mood: input.mood,
    loudest: strs(input.loudest, 3),
    context: strs(input.context, 12),
    want: input.want ? String(input.want).slice(0, 24) : null,
    one_word: input.oneWord ? String(input.oneWord).trim().slice(0, 60) || null : null,
  };
  const q = input.id
    ? supabase.from("check_ins").update(row).eq("id", input.id).select("id").single()
    : supabase.from("check_ins").insert(row).select("id").single();
  const { data, error } = await q;
  if (error || !data) return { ok: false, error: "db" };
  revalidatePath("/today");
  revalidatePath("/ledger");
  revalidatePath("/patterns");
  return { ok: true, id: data.id };
}

/* ---------- "Add more to today" ---------- */

export async function saveDayNote(input: {
  day: string;
  picks: string[];
  custom: unknown;
  starred: boolean;
  line?: string | null;
}): Promise<Ok> {
  const { supabase, user } = await authed();
  if (!user) return { ok: false, error: "auth" };
  if (!okDay(input.day)) return { ok: false, error: "invalid" };
  const custom = JSON.stringify(input.custom ?? {}).length < 8000 ? input.custom ?? {} : {};
  const { error } = await supabase.from("day_notes").upsert({
    user_id: user.id,
    day: input.day,
    picks: strs(input.picks, 80),
    custom,
    starred: !!input.starred,
    line: input.line ? String(input.line).slice(0, 500) : null,
    updated_at: new Date().toISOString(),
  });
  if (error) return { ok: false, error: "db" };
  revalidatePath("/ledger");
  revalidatePath("/patterns");
  return { ok: true };
}

/* ---------- finished practices & worksheets ---------- */

export async function saveEntry(input: { id?: number; kind: string; day: string; data: unknown }): Promise<Ok<{ id: number }>> {
  const { supabase, user } = await authed();
  if (!user) return { ok: false, error: "auth" };
  if (!okDay(input.day) || typeof input.kind !== "string" || !/^[a-z0-9-]{1,64}$/.test(input.kind)) {
    return { ok: false, error: "invalid" };
  }
  const table = VAULT_KINDS.has(input.kind) ? "vault_entries" : "entries";
  const row = { day: input.day, kind: input.kind, data: input.data ?? {} };
  const q = input.id
    ? supabase.from(table).update(row).eq("id", input.id).select("id").single()
    : supabase.from(table).insert(row).select("id").single();
  const { data, error } = await q;
  if (error || !data) return { ok: false, error: table === "vault_entries" ? "consent" : "db" };
  revalidatePath("/ledger");
  return { ok: true, id: data.id };
}

/* ---------- Safety Net ---------- */

export async function saveSafetyNet(input: { signs: string[]; worked: string[]; people: { name: string; contact: string }[] }): Promise<Ok> {
  const { supabase, user } = await authed();
  if (!user) return { ok: false, error: "auth" };
  const people = (Array.isArray(input.people) ? input.people : [])
    .map((p) => ({ name: String(p?.name ?? "").trim().slice(0, 60), contact: String(p?.contact ?? "").trim().slice(0, 40) }))
    .filter((p) => p.name)
    .slice(0, 8);
  const { error } = await supabase.from("safety_net").upsert({
    user_id: user.id,
    signs: strs(input.signs, 10, 200),
    worked: strs(input.worked, 10, 200),
    people,
    updated_at: new Date().toISOString(),
  });
  if (error) return { ok: false, error: "db" };
  revalidatePath("/today");
  return { ok: true };
}

/* ---------- Vault consent ---------- */

export async function setVaultConsent(granted: boolean): Promise<Ok> {
  const { supabase, user } = await authed();
  if (!user) return { ok: false, error: "auth" };
  const { error } = granted
    ? await supabase.from("vault_consent").upsert({ user_id: user.id, granted_at: new Date().toISOString(), revoked_at: null })
    : await supabase.from("vault_consent").update({ revoked_at: new Date().toISOString() }).eq("user_id", user.id);
  if (error) return { ok: false, error: "db" };
  revalidatePath("/vault");
  revalidatePath("/toolkit");
  return { ok: true };
}

/* ---------- Passcode (scrypt, salted; the hash never leaves the server) ---------- */

async function hashCode(code: string) {
  const salt = randomBytes(16);
  const hash = await scrypt(code, salt, 32);
  return `${salt.toString("hex")}:${hash.toString("hex")}`;
}

export async function setPasscode(code: string | null): Promise<Ok> {
  const { supabase, user } = await authed();
  if (!user) return { ok: false, error: "auth" };
  if (code !== null && !/^\d{4,8}$/.test(code)) return { ok: false, error: "invalid" };
  const { error } = await supabase
    .from("profiles")
    .update({ passcode_hash: code === null ? null : await hashCode(code) })
    .eq("id", user.id);
  if (error) return { ok: false, error: "db" };
  // setting a code unlocks this session; removing it clears the cookie
  if (code === null) cookies().delete("ds_unlock");
  else cookies().set("ds_unlock", "1", { httpOnly: true, sameSite: "lax", secure: true, path: "/" });
  revalidatePath("/you");
  return { ok: true };
}

export async function verifyPasscode(code: string): Promise<boolean> {
  const { supabase, user } = await authed();
  if (!user || !/^\d{4,8}$/.test(code)) return false;
  const { data } = await supabase.from("profiles").select("passcode_hash").eq("id", user.id).single();
  const stored = data?.passcode_hash as string | null | undefined;
  let ok = !stored;
  if (stored) {
    const [saltHex, hashHex] = stored.split(":");
    const expected = Buffer.from(hashHex, "hex");
    const actual = await scrypt(code, Buffer.from(saltHex, "hex"), expected.length);
    ok = timingSafeEqual(actual, expected);
  }
  if (ok) cookies().set("ds_unlock", "1", { httpOnly: true, sameSite: "lax", secure: true, path: "/" });
  return ok;
}

/* ---------- Profile, export, delete ---------- */

export async function setDisplayName(name: string): Promise<Ok> {
  const { supabase, user } = await authed();
  if (!user) return { ok: false, error: "auth" };
  const { error } = await supabase.from("profiles").update({ display_name: name.trim().slice(0, 60) || null }).eq("id", user.id);
  if (error) return { ok: false, error: "db" };
  revalidatePath("/you");
  return { ok: true };
}

export async function exportMyData(): Promise<Ok<{ json: string }>> {
  const { supabase, user } = await authed();
  if (!user) return { ok: false, error: "auth" };
  const { data, error } = await supabase.rpc("export_my_data");
  if (error) return { ok: false, error: "db" };
  return { ok: true, json: JSON.stringify(data, null, 2) };
}

export async function deleteMyData(): Promise<Ok> {
  const { supabase, user } = await authed();
  if (!user) return { ok: false, error: "auth" };
  const { error } = await supabase.rpc("delete_my_data");
  if (error) return { ok: false, error: "db" };
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function deleteMyAccount(): Promise<Ok> {
  const { supabase, user } = await authed();
  if (!user) return { ok: false, error: "auth" };
  const { error } = await supabase.rpc("delete_my_account");
  if (error) return { ok: false, error: "db" };
  await supabase.auth.signOut();
  return { ok: true };
}
