-- Muskel · database schema (the separate app for exercise inspiration and
-- simple workout logging). Own schema "muskel", own RLS: nothing here can read
-- or write Jim's or Jeff's tables, and every user only sees their own rows.
-- Idempotent, applied on every deploy like jim.sql.

create extension if not exists pgcrypto;
create schema if not exists muskel;
revoke all on schema muskel from public, anon;
grant usage on schema muskel to authenticated;

-- One finished workout as a JSON document (exercises, supersets, sets).
create table if not exists muskel.workouts (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null default '' check (char_length(title) <= 120),
  started_at timestamptz not null,
  finished_at timestamptz,
  data jsonb not null check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 100000),
  created_at timestamptz not null default now()
);
create index if not exists workouts_user_started_idx on muskel.workouts (user_id, started_at desc);

alter table muskel.workouts enable row level security;
drop policy if exists own on muskel.workouts;
create policy own on muskel.workouts for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
revoke all on muskel.workouts from anon, public;
grant select, insert, update, delete on muskel.workouts to authenticated;
