-- Minimal stand-in for the parts of Supabase the migration relies on.
create role anon nologin;
create role authenticated nologin;
create schema auth;
create table auth.users (id uuid primary key, email text);
create function auth.uid() returns uuid language sql stable as
  $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
grant usage on schema auth, public to anon, authenticated;
grant execute on function auth.uid() to anon, authenticated;

-- Another app already living in the same project (Jeff). Jim must not touch it.
create table public.profiles (user_id uuid primary key, kitchen text not null default '');
