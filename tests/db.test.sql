-- Database tests: row level security, append-only plan history, idempotent sync.
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'a@test'),
  ('00000000-0000-0000-0000-00000000000b', 'b@test');

set role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000a', false);

insert into public.plan_versions (plan, author, reason) values ('{"name":"x"}', 'start', 'Start');
insert into public.sessions (id, workout_id) values ('10000000-0000-0000-0000-000000000001', 'A');
insert into public.set_logs (id, session_id, exercise, reps, weight)
  values ('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'db-bench', 10, 10);
-- the same set synced again is an upsert, not a second row
insert into public.set_logs (id, session_id, exercise, reps, weight)
  values ('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'db-bench', 10, 12)
  on conflict (id) do update set weight = excluded.weight;
do $$ begin
  if (select count(*) from public.set_logs) <> 1 then raise exception 'upsert duplicated a set'; end if;
  if (select weight from public.set_logs) <> 12 then raise exception 'upsert did not update'; end if;
  if (select count(*) from public.profiles) <> 1 then raise exception 'profile not created'; end if;
end $$;

-- plan history cannot be rewritten
do $$ begin
  begin
    update public.plan_versions set reason = 'hack';
    raise exception 'plan update allowed';
  exception when insufficient_privilege then null;
  end;
end $$;

-- user B sees nothing of A and cannot write into A's session
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000b', false);
do $$ begin
  if (select count(*) from public.sessions) <> 0 then raise exception 'B sees A sessions'; end if;
  if (select count(*) from public.set_logs) <> 0 then raise exception 'B sees A sets'; end if;
  if (select count(*) from public.plan_versions) <> 0 then raise exception 'B sees A plan'; end if;
  begin
    insert into public.set_logs (id, session_id, exercise)
      values (gen_random_uuid(), '10000000-0000-0000-0000-000000000001', 'x');
    raise exception 'B wrote into A session';
  exception when foreign_key_violation or insufficient_privilege then null;
  end;
  begin
    insert into public.sessions (id, user_id, workout_id)
      values (gen_random_uuid(), '00000000-0000-0000-0000-00000000000a', 'A');
    raise exception 'B inserted as A';
  exception when insufficient_privilege then null;
  end;
end $$;

-- anonymous visitors get nothing
reset role;
set role anon;
do $$ begin
  begin
    perform 1 from public.sessions;
    raise exception 'anon can read sessions';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;
