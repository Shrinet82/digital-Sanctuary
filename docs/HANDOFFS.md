# 🙋 Handoffs — things only you (human + IDE agent) can do

This is our shared checklist. The agent commits code and runs Supabase via MCP;
anything needing a browser dashboard, a third-party console, or a real secret
lands here. Check items off as you complete them.

## Legend
- ⏳ waiting on you
- ✅ done
- 🤖 agent will do (listed for visibility)

---

## Product decisions on record

These are founder decisions, not engineering judgment calls — recorded here so
the reasoning and status don't live only in a chat log. See
`digital-sanctuary-redesign.md` §17/§18 for the fuller write-up of each.

### ✅ Clinical sign-off — granted (2026-09-06)

The founder has personally reviewed and signed off on the therapy content and
the evidence register (`digital-sanctuary-redesign.md` §17), in consultation
with the consulting psychiatrist. This is recorded here **internally only** —
it is not published anywhere on the site, and it isn't a substitute for a
fuller external clinical review process later if one happens. The sign-off
covers the catalog as it stood on this date; anything added afterward still
needs to go through the same register-and-signoff step before it ships. Still
open per §18: the self-harm-scope question for Ride the Wave, to be revisited
with the clinical reviewer.

### ✅ No Hindi — permanent (2026-09-06)

English-only, not a phase-1 gap. The target users function in English on
their phones. Removed the unused `profiles.language` column (pure i18n
scaffolding, never read or written anywhere in the app — see migration
`0016_remove_language_column`) and closed out the Hindi item in the
redesign doc's open-decisions list.

### ✅ No offline / local-only mode — permanent (2026-09-06)

This is a website, not a native app, so reliable on-device-only storage
isn't something to promise. Not being revisited unless the product becomes a
native app. No scaffolding existed for this in code (no service worker, no
offline-first data layer) — nothing to remove beyond the roadmap/open-decision
text, closed out alongside the Hindi decision.

### 🤖 Crisis directory — expanded (2026-09-06)

Added 6 verified regional/NGO helplines to `local_resources` (migration
`0017_expand_crisis_directory`) — Vandrevala Foundation, iCALL (TISS),
Sneha (Chennai), Roshni Trust (Hyderabad), Maithri (Kochi), and Parivarthan
(Bengaluru). Every number was looked up live and cross-checked against the
organisation's own official site the same day; each row's `source_url` and
`verified_at` reflect that. Same mechanism as before — flat `region = 'IN'`
list, no per-state routing or auto-detection — just more rows. This is an
ongoing thing, not a one-time list: send more verified numbers with an
official source whenever you have them, and they can be added the same way.

---

## Environment reference

| Thing | Value |
|-------|-------|
| Live app | https://digital-sanctuary-rosy.vercel.app |
| GitHub | `Shrinet82/digital-Sanctuary` (`main`) |
| Supabase account | `Supabase 2` |
| Supabase org | `Mad82-ops's Org` (`askjtjjacprsiylfzwwf`) |
| Supabase project | `digital-sanctuary` — ref `lpsyncvegwcycgmgxiui`, region `ap-south-1` (Mumbai) |
| Project API URL | `https://lpsyncvegwcycgmgxiui.supabase.co` |

> ℹ️ **2026-11-30:** the project was paused for a while (the URL did not resolve and sign-in failed
> on the live site); it is `ACTIVE_HEALTHY` again. Free-tier projects pause after inactivity — restore
> from the dashboard if it happens again. The old `-black` Vercel URL no longer exists; use `-rosy`.
>
> **Backend v3 (2026-11-30):** the whole `public` schema was dropped and rebuilt from
> `supabase/migrations/20261130000000_init.sql` (+ `…01_backfill_profiles.sql`) to serve the UI v2
> design. Auth users were kept. The old 17-migration history was discarded, not replayed. The old
> tables held one test check-in, one journal entry and four practice sessions; nothing else.
> Free plan = no backups, so use **You → Download everything** for a copy of your own data.

---

## Phase 0 — Foundations ✅

- [x] ✅ **Connect the repo to Vercel.** Done — live at
      https://digital-sanctuary-rosy.vercel.app (auto-deploys on push to `main`).

## Phase 1 — Database + Email Auth

- [x] 🤖 SQL migrations written &amp; applied (`0001_core_schema`, `0002_harden_functions`).
- [x] 🤖 Supabase project created in `Mad82-ops's Org`.
- [x] 🤖 Verified: 4 tables, RLS on all, profile auto-created on signup,
      cross-user writes rejected (`42501`), security advisor clean.
- [x] 🤖 Auth pages + middleware + dashboard shell built.

### ⏳ 1. Add the Vercel environment variables — **required for auth to work live**

Vercel → your project → **Settings → Environment Variables**. Add both, for all
environments (Production, Preview, Development), then **redeploy**:

```
NEXT_PUBLIC_SUPABASE_URL = https://lpsyncvegwcycgmgxiui.supabase.co

NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxwc3luY3ZlZ3djeWNnbWd4aXVpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU5MTYyMTksImV4cCI6MjEwMTQ5MjIxOX0.LURO9LbLJFe1LHasvBZEVs0F0O-nwTOIM1QI9eOEzWQ
```

> The anon key is designed to be public — it's safe in the browser because
> Row-Level Security is what actually protects the data. The **service role
> key** is the secret one; we don't need it yet.

### ⏳ 2. Decide: email confirmation on or off?

Right now Supabase requires users to confirm their email before they can sign in,
and the built-in email sender is rate-limited (a few per hour) — which makes
testing slow.

**Recommended for now:** Supabase → **Authentication → Sign In / Providers →
Email** → turn **"Confirm email" OFF**. Signup then logs you straight in.
Turn it back on before any real launch (or wire a proper email provider).

### ⏳ 3. Set the Site URL for auth redirects

Supabase → **Authentication → URL Configuration** → set
**Site URL** to `https://digital-sanctuary-rosy.vercel.app`
(add `http://localhost:3000` under Redirect URLs for local dev).

## Phase 3 — Worksheet Engine ✅

- [x] 🤖 `worksheet_templates` registry table + RLS (read-only to users).
- [x] 🤖 `WorksheetPlayer` renders any template; 4 worksheets shipped as JSON.
- [x] 🤖 Verified: adding a JSON file creates a new worksheet with zero code changes.

### 🚫 Leaked-password protection — not available on Free

Supabase's advisor suggests it, but the HaveIBeenPwned check is a **Pro-plan
feature**. Deliberately parked: sign-up hardening is not the priority while the
product itself is being built. Revisit if/when the project moves to Pro, or
before any real public launch.

### 🔜 Later — Google OAuth (deferred)

When we add it: create an OAuth client in Google Cloud Console, paste the client
id/secret into Supabase → Auth → Providers → Google. Not needed yet.

## Phase 5 — Substance-use vault + full module set ✅

- [x] 🤖 Consent-gated vault (`su_trigger_map`, `su_mooring_anchors`,
      `su_lapse_review`) — RLS requires an **active consent row**, verified:
      write without consent is rejected, revoking hides data, re-granting
      restores it intact.
- [x] 🤖 `local_resources` directory + Safety Gateway (no consent needed, so
      nobody in a hard moment hits a permissions screen).
- [x] 🤖 All 11 modules live with condition filters on the dashboard.
- [x] 🤖 `delete_substance_use_data()` erases just the vault, leaving the
      account intact — verified.

### ⏳ Sanity-check the crisis resources yourself

Now 9 rows, each sourced and dated — the 3 national government lines plus 6
regional/NGO helplines added 2026-09-06 (see "Crisis directory — expanded"
above for the full list and sourcing method):

| Service | Contact | Source |
|---|---|---|
| National emergency | **112** | india.gov.in |
| Tele-MANAS (MoHFW) | **14416** / 1-800-891-4416 | telemanas.mohfw.gov.in |
| KIRAN (MoSJE) | **1800-599-0019** | socialjustice.gov.in |
| Vandrevala Foundation | **+91 9999 666 555** | vandrevalafoundation.com |
| iCALL (TISS) | **022-2552-1111** | icallhelpline.org |
| Sneha (Chennai) | **044-2464-0050** | snehaindia.org |
| Roshni Trust (Hyderabad) | **8142020033** | roshinitrust.com |
| Maithri (Kochi) | **0484-2540530** | maithrikochi.in |
| Parivarthan (Bengaluru) | **7676602602** | parivarthan.org |

**Please sanity-check these yourself before anyone else uses the app** — a wrong
crisis number is the most harmful bug this product could ship. Numbers were
verified live against each organisation's own site, but NGO helplines can
change or shut down with less notice than a government line. If you have more
verified numbers with an official source URL, send them and they can be added
the same way — this list is meant to keep growing (§19 Phase E), not stay at 9.

## Phase 6 — The narrow AI pilot ✅

- [x] 🤖 `ai-assist` Edge Function deployed (ACTIVE, `verify_jwt` on).
- [x] 🤖 Deterministic guard runs **before** the model and again on its output,
      in both the app and the function. 25/25 guard tests pass.
- [x] 🤖 AI is **off by default** (`profiles.ai_enabled = false`) — verified.
- [x] 🤖 `ai_usage_log` records the task and outcome only; the schema has no
      column capable of holding prompt or output text.
- [x] 🤖 Graceful degradation: with no provider key the UI says so calmly and
      everything else keeps working.

### ⏳ Optional: connect an AI provider

The three AI features are dormant until a key exists. To switch them on:

Supabase → **Edge Functions → ai-assist → Secrets**, add:

```
OPENAI_API_KEY = sk-...        # required
AI_MODEL       = gpt-4o-mini   # optional, this is the default
```

Then a user must *also* opt in at **/insights → AI suggestions**. Both switches
are required by design.

**You do not have to do this.** The product is complete and fully usable with
AI off — that is the intended default, not a degraded mode.

---

## Local development (for your IDE)

```bash
npm install
cp .env.example .env.local     # then paste the two values above
npm run dev                    # http://localhost:3000
npm run build                  # production build check
npm run typecheck              # TypeScript check
```

> Never commit `.env.local` or real keys — `.gitignore` already excludes them.

## What to QA once env vars are set

1. Visit `/signup`, create an account → you should land on `/dashboard`.
2. Sign out, sign back in at `/login`.
3. Visit `/dashboard` while signed out → should redirect to `/login`.
4. Check Supabase → Table Editor → `profiles` — your row should be there.
