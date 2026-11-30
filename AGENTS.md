# 🧭 AGENTS.md — Context Sweep

**Purpose:** everything a new contributor (human or AI agent) needs to understand this project in one read, before touching anything. If you read only one file, read this one — then read [`digital-sanctuary-redesign.md`](./digital-sanctuary-redesign.md), which is the actual product spec.

---

## 1. What we're building (one paragraph)

Digital Sanctuary is a web app for people living with **overlapping** mental-health conditions — anxiety, low mood, ADHD, and substance use. It is being rebuilt against a v2 spec (`digital-sanctuary-redesign.md`) that replaces the original v1 plan wholesale. The core loop: a tap-first check-in that **is** the day's log entry, one deterministic next-step suggestion, a Ledger that accumulates without ever resetting, and reflections that describe your own patterns back to you. No AI, anywhere.

## 2. The prime directives (do not violate)

1. **Deterministic by design.** Every recommendation, every crisis route, comes from a rule you can point to in the code (see §6). The single exception is an optional, labelled "suggest steps" button in Task Decomposer (`app/ai.ts`): it only sees the task text, is off without `ANTHROPIC_API_KEY`, is capped per user per day, and never chats, assesses risk, or touches check-ins. No other model use, ever.
2. **Tap before type.** The check-in and every "gradual journal" rung are designed so a rung is a complete entry on its own — nobody is forced to write to be understood.
3. **Never grade a person.** No streaks, scores, percentages, or "you missed N days," anywhere in the UI or the copy.
4. **Nothing resets.** The Ledger's Year Grid accumulates; a gap is a gap, not a broken chain.
5. **Safety is deterministic and always reachable.** "Help now" is on the main screens and the public `/safety` page is reachable without signing in; a user's own Safety Net plus the verified directory show there — never a model's guess.
6. **Education, not treatment.** Never claim to diagnose or cure.
7. **Privacy by default.** Journals and check-ins are private. Export and delete are one tap.
8. **Substance-use vault.** Data lives in a separately-consented domain, enforced by Postgres RLS — unreadable even to its owner without an active, unrevoked consent row.
9. **We invent no methods.** Every module implements a named, published, trialled protocol, graded in the evidence register (redesign doc §17). Grade D doesn't ship; grade C ships only with explicit, honest framing (see the Card Deck for the worked example).

## 3. The architecture in 5 lines

- **Frontend:** Next.js 14 (App Router) + TypeScript, hosted on Vercel. Each screen is a client component in `components/screens/`, ported from the UI v2 design canvas (one `.tsx` + `.css` per screen; the markup mirrors the design, the logic is the design's own `renderVals()` class). Thin server pages in `app/` load data and pass it as `data`.
- **Backend:** Supabase — email/password Auth (no OAuth, no guest mode), Postgres, Row-Level Security. Eight tables: `profiles`, `check_ins`, `day_notes`, `entries`, `safety_net`, `vault_consent`, `vault_entries`, `local_resources`.
- **Writes** are server actions in `app/actions.ts`; **reads** are in `lib/load.ts`. Every action re-checks the user and validates its input; RLS (`(select auth.uid()) = user_id`) is the real gate.
- **Vault:** `vault_entries` has a second RLS condition, `has_vault_consent()` — unreadable without an active, unrevoked `vault_consent` row.
- **Design system:** "candy neo-brutalism" — cream dot-grid canvas, thick ink borders, hard offset shadows, a fixed candy palette. Deliberately no dark mode. Screens are drawn at 390×844; `app/globals.css` makes them fill the viewport and, from 960px, turns the five-tab bar into a left rail.

## 4. Where things actually stand

The v2 spec (`digital-sanctuary-redesign.md`) is the product intent; the **design canvas is the UI source of truth** and the code mirrors it screen for screen. Anything not in the canvas was deleted. The only deliberate exception is sign-in/sign-up, which keep the original pages. Not built because the design has no backend for it: the "Add one photo" slot on *Add more to today*.

## 5. The check-in, in one paragraph

Tap a bean on Today and a `check_ins` row is saved immediately ("that's already a log entry"); each later step (loudest, context, want, one word) updates the same row. The Ledger's day colour is the *dominant* mood of the day's check-ins, computed at read time (`dominantMood` in `lib/days.ts`), never stored.

## 6. The recommender, in one paragraph

The rule chain lives inside `components/screens/Main.tsx` (`recommend()`): first match wins, every result carries a plain-language `reason`. "Surprise me" uses a deterministic hash of the date, so the same day gives the same pick. No model, no randomness.

## 7. Where things live in this repo

- `digital-sanctuary-redesign.md` — the v2 spec (*why*).
- `components/screens/*.tsx` — one file per design screen. `dc.tsx` is the tiny runtime (`DCLogic`, `S`, `A`); a screen that sets `saved: true` is auto-persisted as an entry under its `Component.kind`. `routes.ts` maps design links to app routes.
- `app/` — routes (`/today`, `/ledger`, `/patterns`, `/toolkit/[slug]`, `/you`, `/safety`, `/safety-net`, `/path`, `/vault`, …), `app/actions.ts` (writes), `app/auth/*` + `app/login`, `app/signup` (the original auth, kept).
- `lib/` — `load.ts` (reads), `days.ts` (pure date/mood helpers, tested), `path.ts` (the 14 steps), `kinds.ts` (entry titles), `supabase/*`.
- `supabase/migrations/` — never edit an applied migration; add a new one.
- `docs/01`–`11` — v1 planning docs, superseded.

## 8. Glossary (plain terms)

- **RLS (Row-Level Security):** database rule that makes it impossible to read another user's data.
- **The Ledger:** the Year Grid + day view + gradual journal. The product's memory.
- **The gradual journal / rungs:** a ladder from "tapped a state" (rung 0) up to a free page (rung 5, not yet built) — every rung is a complete entry, nobody faces a blank page by default.
- **Behavioural activation:** doing one small valued/pleasant action to lift low mood — action before motivation. (One Small Action, Values to Action.)
- **Urge surfing:** treating an urge as a wave that peaks and passes regardless of action — the mechanism behind Ride the Wave.
- **Harm reduction:** meeting someone at their own goal (reduce / safer use / abstain / just learning) without ranking them.
- **Deterministic:** decided by fixed, inspectable rules — never by a model, because there isn't one.
