-- Accounts created before the profiles trigger existed get a profile row.
insert into public.profiles (id)
select id from auth.users
on conflict (id) do nothing;
