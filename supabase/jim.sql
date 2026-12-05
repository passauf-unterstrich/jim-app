-- Jim · database schema
-- Jim lives in its own schema "jim" inside a Supabase project it may share
-- with other apps (e.g. Jeff). Nothing here touches the public schema.
-- This file is idempotent: it is applied on every deploy and can run again
-- safely. It is NOT a Supabase migration, so it never interferes with the
-- migration history of the other app.
--
-- Every table is private to its owner via row level security (RLS). Browser
-- and chat connector both act with the signed-in user's token; no service-role
-- key is needed. Log rows carry ids generated on the phone, so a set saved
-- offline and synced twice is simply upserted again.

create extension if not exists pgcrypto;
create schema if not exists jim;
revoke all on schema jim from public, anon;
grant usage on schema jim to authenticated;

-- ---------------------------------------------------------------- profile
create table if not exists jim.profiles (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  body text not null default '' check (char_length(body) <= 2000),
  injuries text not null default '' check (char_length(injuries) <= 4000),
  goals text not null default '' check (char_length(goals) <= 2000),
  equipment text not null default '' check (char_length(equipment) <= 2000),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- plan
-- One validated JSON document per version; the newest row is the active plan.
create table if not exists jim.plan_versions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  plan jsonb not null check (jsonb_typeof(plan) = 'object' and pg_column_size(plan) < 300000),
  author text not null default 'app' check (author in ('start', 'app', 'chat')),
  reason text not null default '' check (char_length(reason) <= 1000),
  created_at timestamptz not null default now()
);
create index if not exists plan_versions_user_idx on jim.plan_versions (user_id, created_at desc);

-- Exercises the chat added or rewrote. They override the built-in library by id.
create table if not exists jim.custom_exercises (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id text not null check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(id) <= 60),
  data jsonb not null check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 50000),
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

-- ---------------------------------------------------------------- sessions
create table if not exists jim.sessions (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  workout_id text not null check (workout_id ~ '^[A-Z]$'),
  title text not null default '' check (char_length(title) <= 80),
  plan_version uuid,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  feeling text check (feeling in ('frisch', 'normal', 'platt')),
  pain_before jsonb not null default '{}' check (jsonb_typeof(pain_before) = 'object'),
  pain_after jsonb not null default '{}' check (jsonb_typeof(pain_after) = 'object'),
  effort smallint check (effort between 1 and 10),
  note text not null default '' check (char_length(note) <= 2000),
  source text not null default 'app' check (source in ('app', 'chat')),
  unique (id, user_id)
);
create index if not exists sessions_user_started_idx on jim.sessions (user_id, started_at desc);

create table if not exists jim.set_logs (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  session_id uuid not null,
  block smallint not null default 0 check (block between 0 and 20),
  round smallint not null default 0 check (round between 0 and 30),
  exercise text not null check (char_length(exercise) between 1 and 60),
  reps smallint check (reps between 0 and 1000),
  seconds integer check (seconds between 0 and 7200),
  weight numeric(6, 2) check (weight between 0 and 500),
  note text not null default '' check (char_length(note) <= 200),
  created_at timestamptz not null default now(),
  foreign key (session_id, user_id) references jim.sessions (id, user_id) on delete cascade
);
create index if not exists set_logs_user_exercise_idx on jim.set_logs (user_id, exercise, created_at desc);
create index if not exists set_logs_session_idx on jim.set_logs (session_id);

-- One Backyard round: how long the quota took. finished_s null = not finished in time.
create table if not exists jim.round_logs (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  session_id uuid not null,
  block smallint not null default 0 check (block between 0 and 20),
  round smallint not null check (round between 0 and 30),
  round_s smallint not null check (round_s between 30 and 900),
  finished_s smallint check (finished_s between 0 and 900),
  created_at timestamptz not null default now(),
  foreign key (session_id, user_id) references jim.sessions (id, user_id) on delete cascade
);

-- ---------------------------------------------------------------- daily
-- Morning joint check and finished routines, one row per day and kind.
create table if not exists jim.checkins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  day date not null,
  kind text not null check (kind ~ '^[a-z0-9-]{1,40}$'), -- 'pain' or a routine id
  pain jsonb not null default '{}' check (jsonb_typeof(pain) = 'object'),
  note text not null default '' check (char_length(note) <= 1000),
  created_at timestamptz not null default now(),
  unique (user_id, day, kind)
);

-- Ski trips, exam weeks: the app shows the away programme instead of the gym.
create table if not exists jim.away_periods (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  starts_on date not null,
  ends_on date not null,
  title text not null default 'Unterwegs' check (char_length(title) between 1 and 80),
  note text not null default '' check (char_length(note) <= 500),
  created_at timestamptz not null default now(),
  check (ends_on >= starts_on and ends_on - starts_on <= 60)
);

-- Tests and body weight.
create table if not exists jim.measurements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  taken_on date not null default current_date,
  test text not null check (char_length(test) between 1 and 60),
  value numeric(8, 2) not null,
  unit text not null default '' check (char_length(unit) <= 20),
  note text not null default '' check (char_length(note) <= 300),
  created_at timestamptz not null default now()
);
create index if not exists measurements_user_idx on jim.measurements (user_id, test, taken_on desc);

-- ---------------------------------------------------------------- triggers
create or replace function jim.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists touch on jim.profiles;
create trigger touch before update on jim.profiles for each row execute function jim.touch_updated_at();
drop trigger if exists touch on jim.custom_exercises;
create trigger touch before update on jim.custom_exercises for each row execute function jim.touch_updated_at();

create or replace function jim.create_profile() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into jim.profiles (user_id) values (new.id) on conflict do nothing;
  return new;
end $$;
revoke execute on function jim.create_profile() from public, anon, authenticated;
drop trigger if exists jim_create_profile on auth.users;
create trigger jim_create_profile after insert on auth.users for each row execute function jim.create_profile();
-- Accounts that existed before Jim (e.g. from Jeff) get their profile row too.
insert into jim.profiles (user_id) select id from auth.users on conflict do nothing;

-- ---------------------------------------------------------------- RLS
do $$
declare t text;
begin
  foreach t in array array['profiles', 'plan_versions', 'custom_exercises', 'sessions', 'set_logs',
                           'round_logs', 'checkins', 'away_periods', 'measurements'] loop
    execute format('alter table jim.%I enable row level security', t);
    execute format('drop policy if exists own on jim.%I', t);
    execute format(
      'create policy own on jim.%I for all to authenticated
         using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t);
    execute format('revoke all on jim.%I from anon, public', t);
    execute format('grant select, insert, update, delete on jim.%I to authenticated', t);
  end loop;
end $$;
-- Plan history is append-only: no edits, no deletes.
revoke update, delete on jim.plan_versions from authenticated;
revoke delete on jim.profiles from authenticated;

-- ---------------------------------------------------------------- realtime
do $$
declare t text;
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    foreach t in array array['plan_versions', 'custom_exercises', 'sessions', 'set_logs', 'round_logs',
                             'checkins', 'away_periods', 'measurements', 'profiles'] loop
      if not exists (
        select 1 from pg_publication_tables
        where pubname = 'supabase_realtime' and schemaname = 'jim' and tablename = t
      ) then
        execute format('alter publication supabase_realtime add table jim.%I', t);
      end if;
    end loop;
  end if;
end $$;
