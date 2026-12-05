-- Jim · database schema
-- Every table is private to its owner via row level security (RLS).
-- The browser and the chat connector both act with the signed-in user's token,
-- so no service-role key is ever needed.
-- Log rows carry ids generated on the phone, so a set saved offline and synced
-- twice is simply upserted again (idempotent, no double counting).

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- profile
-- Free-text knowledge the coach should always have.
create table public.profiles (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  body text not null default '' check (char_length(body) <= 2000),
  injuries text not null default '' check (char_length(injuries) <= 4000),
  goals text not null default '' check (char_length(goals) <= 2000),
  equipment text not null default '' check (char_length(equipment) <= 2000),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- plan
-- The plan is one validated JSON document. Every change, from the app or the
-- chat, is a new row; the newest row is the active plan. Undo = copy an older one.
create table public.plan_versions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  plan jsonb not null check (jsonb_typeof(plan) = 'object' and pg_column_size(plan) < 300000),
  author text not null default 'app' check (author in ('start', 'app', 'chat')),
  reason text not null default '' check (char_length(reason) <= 1000),
  created_at timestamptz not null default now()
);
create index plan_versions_user_idx on public.plan_versions (user_id, created_at desc);

-- Exercises the chat added or rewrote. They override the built-in library by id.
create table public.custom_exercises (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id text not null check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(id) <= 60),
  data jsonb not null check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 50000),
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

-- ---------------------------------------------------------------- sessions
create table public.sessions (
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
create index sessions_user_started_idx on public.sessions (user_id, started_at desc);

create table public.set_logs (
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
  foreign key (session_id, user_id) references public.sessions (id, user_id) on delete cascade
);
create index set_logs_user_exercise_idx on public.set_logs (user_id, exercise, created_at desc);
create index set_logs_session_idx on public.set_logs (session_id);

-- One Backyard round: how long the quota took. finished_s null = not finished in time.
create table public.round_logs (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  session_id uuid not null,
  block smallint not null default 0 check (block between 0 and 20),
  round smallint not null check (round between 0 and 30),
  round_s smallint not null check (round_s between 30 and 900),
  finished_s smallint check (finished_s between 0 and 900),
  created_at timestamptz not null default now(),
  foreign key (session_id, user_id) references public.sessions (id, user_id) on delete cascade
);

-- ---------------------------------------------------------------- daily
-- Morning joint check and finished routines, one row per day and kind.
create table public.checkins (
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
create table public.away_periods (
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
create table public.measurements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  taken_on date not null default current_date,
  test text not null check (char_length(test) between 1 and 60),
  value numeric(8, 2) not null,
  unit text not null default '' check (char_length(unit) <= 20),
  note text not null default '' check (char_length(note) <= 300),
  created_at timestamptz not null default now()
);
create index measurements_user_idx on public.measurements (user_id, test, taken_on desc);

-- ---------------------------------------------------------------- triggers
create function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
create trigger touch before update on public.profiles for each row execute function public.touch_updated_at();
create trigger touch before update on public.custom_exercises for each row execute function public.touch_updated_at();

create function public.create_profile() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (user_id) values (new.id) on conflict do nothing;
  return new;
end $$;
revoke execute on function public.create_profile() from public, anon, authenticated;
create trigger create_profile after insert on auth.users for each row execute function public.create_profile();

-- ---------------------------------------------------------------- RLS
do $$
declare t text;
begin
  foreach t in array array['profiles', 'plan_versions', 'custom_exercises', 'sessions', 'set_logs',
                           'round_logs', 'checkins', 'away_periods', 'measurements'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format(
      'create policy own on public.%I for all to authenticated
         using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t);
    execute format('revoke all on public.%I from anon, public', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;
-- Plan history is append-only: no edits, no deletes.
revoke update, delete on public.plan_versions from authenticated;
revoke delete on public.profiles from authenticated;

-- ---------------------------------------------------------------- realtime
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    alter publication supabase_realtime add table public.plan_versions, public.custom_exercises,
      public.sessions, public.set_logs, public.round_logs, public.checkins, public.away_periods,
      public.measurements, public.profiles;
  end if;
end $$;
