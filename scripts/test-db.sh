#!/usr/bin/env bash
# Runs the migration and the database tests against a throwaway local Postgres.
set -euo pipefail
export LC_ALL=C
cd "$(dirname "$0")/.."
BIN=$( (ls -d /usr/lib/postgresql/*/bin 2>/dev/null || true) | sort -V | tail -1)
[ -n "${BIN:-}" ] || BIN=$(dirname "$(command -v pg_ctl)")
DIR=$(mktemp -d)
AS=()
if [ "$(id -u)" = 0 ]; then chown postgres "$DIR"; AS=(runuser -u postgres --); fi
trap '${AS[@]+"${AS[@]}"} "$BIN/pg_ctl" -D "$DIR/data" stop -m immediate >/dev/null 2>&1 || true; rm -rf "$DIR"' EXIT
${AS[@]+"${AS[@]}"} "$BIN/initdb" -D "$DIR/data" -U postgres --auth=trust --locale=C --encoding=UTF8 >/dev/null
${AS[@]+"${AS[@]}"} "$BIN/pg_ctl" -D "$DIR/data" -o "-k $DIR -c listen_addresses=''" -l "$DIR/log" start >/dev/null
PSQL=(psql -h "$DIR" -U postgres -d postgres -v ON_ERROR_STOP=1 -q)
"${PSQL[@]}" -f tests/supabase-stub.sql
"${PSQL[@]}" -f supabase/jim.sql -f supabase/muskel.sql
# Applied on every deploy, so it must run twice without errors.
"${PSQL[@]}" -f supabase/jim.sql -f supabase/muskel.sql
"${PSQL[@]}" -f tests/db.test.sql
echo "database tests passed"
