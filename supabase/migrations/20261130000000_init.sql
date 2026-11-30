-- ============================================================
-- Digital Sanctuary · backend v3 (clean rebuild)
--
-- Replaces the v2 schema wholesale. Shape follows the UI v2 design:
--   check_ins        one row per check-in (the day's log entry)
--   day_notes        "Add more to today": picks, highlight, one line
--   entries          every finished toolkit practice / worksheet, one jsonb row
--   safety_net       the user's own Safety Net
--   vault_consent    separate, revocable consent for the substance-use vault
--   vault_entries    substance-use data; unreadable without active consent
--   local_resources  verified crisis directory (public read)
-- Every user table: RLS on, one policy, auth.uid() wrapped in a scalar
-- subselect so Postgres plans it once per statement, not once per row.
-- ============================================================

-- ---------- profiles ----------
create table public.profiles (
  id              uuid primary key references auth.users (id) on delete cascade,
  display_name    text,
  passcode_hash   text,
  path_started_on date not null default current_date,
  created_at      timestamptz not null default now()
);

-- ---------- check-ins ----------
create table public.check_ins (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  day        date not null,
  mood       text not null check (mood in ('rough', 'low', 'flat', 'okay', 'good')),
  loudest    text[] not null default '{}' check (cardinality(loudest) <= 3),
  context    text[] not null default '{}',
  want       text,
  one_word   text check (char_length(one_word) <= 60),
  created_at timestamptz not null default now()
);
create index check_ins_user_day_idx on public.check_ins (user_id, day desc, id desc);

-- ---------- "Add more to today" ----------
create table public.day_notes (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  day        date not null,
  picks      text[] not null default '{}',
  custom     jsonb not null default '{}',
  starred    boolean not null default false,
  line       text check (char_length(line) <= 500),
  updated_at timestamptz not null default now(),
  primary key (user_id, day)
);

-- ---------- finished practices & worksheets ----------
create table public.entries (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  day        date not null,
  kind       text not null check (char_length(kind) between 1 and 64),
  data       jsonb not null default '{}' check (pg_column_size(data) < 65536),
  created_at timestamptz not null default now()
);
create index entries_user_day_idx  on public.entries (user_id, day desc);
create index entries_user_kind_idx on public.entries (user_id, kind, created_at desc);

-- ---------- Safety Net ----------
create table public.safety_net (
  user_id    uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  signs      text[] not null default '{}',
  worked     text[] not null default '{}',
  people     jsonb not null default '[]' check (jsonb_typeof(people) = 'array'),
  updated_at timestamptz not null default now()
);

-- ---------- Vault: separate consent + gated data ----------
create table public.vault_consent (
  user_id    uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  granted_at timestamptz not null default now(),
  revoked_at timestamptz
);

create function public.has_vault_consent()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.vault_consent
    where user_id = (select auth.uid()) and revoked_at is null
  );
$$;

create table public.vault_entries (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  day        date not null,
  kind       text not null check (char_length(kind) between 1 and 64),
  data       jsonb not null default '{}' check (pg_column_size(data) < 65536),
  created_at timestamptz not null default now()
);
create index vault_entries_user_day_idx on public.vault_entries (user_id, day desc);

-- ---------- verified crisis directory ----------
create table public.local_resources (
  id            uuid        primary key default gen_random_uuid(),
  region        text        not null,
  service_type  text        not null,
  name          text        not null,
  contact       text        not null,
  hours         text,
  languages     text,
  is_emergency  boolean     not null default false,
  source_url    text,
  verified_at   date,
  sort_order    smallint    not null default 100,
  created_at    timestamptz not null default now()
);
comment on table public.local_resources is
  'Crisis/support directory. Every row needs a source_url and verified_at before it is shown as verified.';

-- ============================================================
-- Row-Level Security
-- ============================================================
alter table public.profiles        enable row level security;
alter table public.check_ins       enable row level security;
alter table public.day_notes       enable row level security;
alter table public.entries         enable row level security;
alter table public.safety_net      enable row level security;
alter table public.vault_consent   enable row level security;
alter table public.vault_entries   enable row level security;
alter table public.local_resources enable row level security;

create policy profiles_own on public.profiles for all to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy check_ins_own on public.check_ins for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy day_notes_own on public.day_notes for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy entries_own on public.entries for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy safety_net_own on public.safety_net for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy vault_consent_own on public.vault_consent for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
-- The vault's second gate: owner AND an active, unrevoked consent row.
create policy vault_entries_gated on public.vault_entries for all to authenticated
  using ((select auth.uid()) = user_id and (select public.has_vault_consent()))
  with check ((select auth.uid()) = user_id and (select public.has_vault_consent()));
create policy resources_readable on public.local_resources for select to anon, authenticated
  using (true);

-- ============================================================
-- New-user profile
-- ============================================================
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, nullif(new.raw_user_meta_data ->> 'display_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================
-- One-tap export and delete (both scoped to the caller by RLS / auth.uid())
-- ============================================================
create function public.export_my_data()
returns jsonb
language sql
stable
set search_path = ''
as $$
  select jsonb_build_object(
    'exported_at', now(),
    'profile',     (select to_jsonb(p) - 'passcode_hash' from public.profiles p limit 1),
    'check_ins',   coalesce((select jsonb_agg(to_jsonb(c) order by c.day, c.id) from public.check_ins c), '[]'),
    'day_notes',   coalesce((select jsonb_agg(to_jsonb(d) order by d.day) from public.day_notes d), '[]'),
    'entries',     coalesce((select jsonb_agg(to_jsonb(e) order by e.day, e.id) from public.entries e), '[]'),
    'safety_net',  (select to_jsonb(s) from public.safety_net s limit 1),
    'vault',       coalesce((select jsonb_agg(to_jsonb(v) order by v.day, v.id) from public.vault_entries v), '[]')
  );
$$;

create function public.delete_my_data()
returns void
language plpgsql
security invoker
set search_path = ''
as $$
begin
  delete from public.vault_entries;
  delete from public.vault_consent;
  delete from public.entries;
  delete from public.day_notes;
  delete from public.check_ins;
  delete from public.safety_net;
  update public.profiles set passcode_hash = null;
end;
$$;

create function public.delete_my_account()
returns void
language sql
security definer
set search_path = ''
as $$
  delete from auth.users where id = (select auth.uid());
$$;

revoke execute on function public.export_my_data()   from public, anon;
revoke execute on function public.delete_my_data()   from public, anon;
revoke execute on function public.delete_my_account() from public, anon;
revoke execute on function public.has_vault_consent() from public, anon;
revoke execute on function public.handle_new_user()  from public, anon, authenticated;
grant  execute on function public.export_my_data()   to authenticated;
grant  execute on function public.delete_my_data()   to authenticated;
grant  execute on function public.delete_my_account() to authenticated;
grant  execute on function public.has_vault_consent() to authenticated;

-- The safety gateway is public: signed-out visitors can read the directory.
grant select on public.local_resources to anon, authenticated;

-- ============================================================
-- Seed: verified crisis directory (India)
-- ============================================================
insert into public.local_resources
  (region, service_type, name, contact, hours, languages, is_emergency, source_url, verified_at, sort_order)
values
  ('IN', 'emergency', 'National Emergency Number', '112',
   '24/7', 'Multiple', true,
   'https://www.india.gov.in/', '2026-08-05', 1),

  ('IN', 'crisis_line', 'Tele-MANAS (National Tele Mental Health Programme)', '14416 or 1-800-891-4416',
   '24/7', '20+ Indian languages', false,
   'https://telemanas.mohfw.gov.in/about', '2026-08-05', 2),

  ('IN', 'crisis_line', 'KIRAN Mental Health Rehabilitation Helpline', '1800-599-0019',
   '24/7', '13 languages', false,
   'https://socialjustice.gov.in/', '2026-08-05', 3)
on conflict do nothing;

insert into public.local_resources
  (region, service_type, name, contact, hours, languages, is_emergency, source_url, verified_at, sort_order)
values
  ('IN', 'helpline', 'Vandrevala Foundation (pan-India)',
   '+91 9999 666 555 (call or WhatsApp)',
   '24/7, every day of the year', null, false,
   'https://www.vandrevalafoundation.com/free-counseling/contact-us', '2026-09-06', 4),

  ('IN', 'helpline', 'iCALL Psychosocial Helpline — TISS (Mumbai, reachable pan-India by phone)',
   '022-2552-1111 or 9152987821',
   'Monday to Saturday, roughly 10am-8pm', null, false,
   'https://icallhelpline.org/what-is-icall/', '2026-09-06', 5),

  ('IN', 'helpline', 'Sneha Suicide Prevention Centre (Chennai, Tamil Nadu)',
   '044-2464-0050 (24hr) or 044-2464-0060',
   '044-2464-0050 is 24/7; 044-2464-0060 is 10am-8pm', null, false,
   'https://snehaindia.org/', '2026-09-06', 6),

  ('IN', 'helpline', 'Roshni Trust (Hyderabad, Telangana & Andhra Pradesh)',
   '8142020033 or 8142020044',
   'Monday to Saturday, 10am-7pm', null, false,
   'https://roshinitrust.com/about/', '2026-09-06', 7),

  ('IN', 'helpline', 'Maithri (Kochi, Kerala)',
   '0484-2540530',
   'Daily, 10am-7pm', null, false,
   'https://maithrikochi.in/', '2026-09-06', 8),

  ('IN', 'helpline', 'Parivarthan Counselling Helpline (Bengaluru, Karnataka)',
   '7676602602',
   'Monday to Friday, 1pm-10pm',
   'English, Hindi, Kannada, Tamil, Telugu, Marathi, Bengali, Punjabi, Haryanvi',
   false,
   'https://parivarthan.org/', '2026-09-06', 9)
on conflict do nothing;
