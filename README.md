# Jim

Jim ist ein Trainingsbuch für intensive, effiziente Gym-Einheiten von etwa einer Stunde. Geplant und angepasst wird im Chat (Claude), der über einen eigenen Connector direkt in Jim liest und schreibt. Im Gym führt Jim dich Schritt für Schritt durch die Einheit.

- **Einheit:** Aufwärmen, Supersätze ohne Leerlauf, Backyard-Runden (Pensum pro 5-Minuten-Uhr, Restzeit ist Pause), Fokus-Dehnen. Pausenuhr, Töne, Bildschirm bleibt an.
- **Übungen:** Start- und Endfoto, fünf feste Körperpunkte (Füße, Bauch, Schultern, Hände, Atmung) mit kleiner fester Sprache, ein Fokus pro Satz, die ganze Anleitung einen Tipp tiefer. Neue Übungen öffnen automatisch die volle Karte.
- **Routinen:** Morgens beim Karteikartenlernen, abends für Ellbogen und Handgelenk. Ton-Takt, kein Blick aufs Handy nötig.
- **Gelenke:** Schmerzampel vor und nach der Einheit und morgens. Der Chat passt den Plan an, wenn es gelb oder rot wird.
- **Unterwegs:** Im Chat „Ich bin ab Montag Skifahren“ sagen, dann zeigt Jim das Heimprogramm.
- **Offline:** Alles wird zuerst auf dem Handy gespeichert und nachgeschoben, sobald wieder Netz da ist.
- **Ohne Konto:** „Ohne Konto auf diesem Gerät nutzen“ funktioniert sofort, nur ohne Chat und Sync.

## Wie es gebaut ist

Gleiche Architektur wie Jeff, im selben Supabase-Projekt:

| Teil            | Technik                                                    | Läuft auf    |
| --------------- | ---------------------------------------------------------- | ------------ |
| App             | SvelteKit (statisch), installierbar als Web-App            | GitHub Pages |
| Daten und Login | Postgres mit Row Level Security, Supabase Auth             | Supabase     |
| Chat-Connector  | MCP-Server als Edge Function, OAuth 2.1 über Supabase Auth | Supabase     |

- Übungsbibliothek und Startplan liegen als geprüfte Daten im Repo (`supabase/functions/_shared/`), gemeinsam für App und Connector.
- Jede Planänderung ist eine neue Version mit Begründung. Die App zeigt sie mit Rückgängig-Knopf.
- Einträge tragen auf dem Handy erzeugte IDs; doppeltes Nachsynchronisieren ist dadurch harmlos.
- Browser und Chat handeln immer mit dem Token des angemeldeten Nutzers, jede Tabelle ist per RLS auf ihren Besitzer beschränkt, es gibt nirgends einen Service-Role-Key.

### Chat-Werkzeuge

`get_training`, `get_exercise`, `update_plan`, `upsert_exercise`, `log_session` (Training per Diktat), `log_checkin`, `set_away`, `log_measurement`, `update_profile`. Die Coach-Anleitung steht in `supabase/functions/_shared/coach.ts` und wird vom Connector mitgeschickt.

## Einrichtung

Jim teilt sich das Supabase-Projekt mit Jeff, ohne dessen Daten zu berühren:

- Alle Tabellen liegen im eigenen Schema `jim` mit eigener Row Level Security. Das Schema `public` von Jeff bleibt unverändert (die Datenbank-Tests prüfen das).
- `supabase/jim.sql` ist idempotent und wird bei jedem Deploy über die Supabase Management API angewendet, nicht als Migration. Jeffs Migrationsverlauf bleibt dadurch sauber.
- Der Deploy ergänzt `jim` in den freigegebenen Schemas der Data API.
- Der Chat-Connector ist die eigene Edge Function `jim-mcp`; Jeffs Funktion `mcp` bleibt unberührt.
- Login und Chat-Freigabe laufen über dasselbe Supabase Auth wie Jeff: gleiches Konto, die Freigabeseite ist die von Jeff.

Schritte:

1. GitHub → Settings → Secrets and variables → Actions: Secret `SUPABASE_ACCESS_TOKEN`; Variables `SUPABASE_PROJECT_REF`, `PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_KEY` (dieselben Werte wie bei Jeff). Pages-Quelle: GitHub Actions.
2. Supabase → Authentication → URL Configuration: `https://NAME.github.io/jim-app/**` als zusätzliche Redirect URL.
3. Actions → Deploy → Run workflow.
4. In Claude einen eigenen Connector mit der Adresse aus dem Jim-Profil hinzufügen (`…/functions/v1/jim-mcp`).

Ohne diese Werte läuft Jim als reine Geräte-App ohne Konto.

## Entwickeln

```sh
npm install
cp .env.example .env   # Werte deines Supabase-Projekts eintragen
npm run dev
```

```sh
npm run lint && npm run check   # Format, Lint, Typen
npm test                        # Inhalte und Logik
npm run test:mcp                # Chat-Connector über echtes MCP-JSON-RPC
npm run test:db                 # Schema und RLS gegen ein lokales Postgres
```

### Aufbau

```
src/routes/            Heute, Einheit, Routine, Plan, Übungen, Verlauf, Profil, Login, OAuth-Freigabe
src/lib/               Daten mit Offline-Ausgang, laufende Einheit, Figur, Töne
supabase/functions/    jim-mcp/ = Chat-Connector, _shared/ = Schema, Übungen, Startplan, Logik, Coach-Anleitung
supabase/jim.sql       Datenbank: Schema jim, Tabellen und RLS (idempotent)
tests/                 Datenbank-Tests
```

Die frühere native iOS-Version liegt im Git-Tag `v1-ios`.

## Lizenz

Übungsfotos aus [free-exercise-db](https://github.com/yuhonas/free-exercise-db), gemeinfrei (Unlicense).

MIT
