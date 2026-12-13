import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { Db as SupabaseClient } from './handler.ts';
import { z } from 'zod';
import { EXERCISES } from '../_shared/exercises.ts';
import { START_PLAN } from '../_shared/plan.ts';
import { activeAway, countedSessions, currentPhase, nextWorkout } from '../_shared/logic.ts';
import { Exercise, Pain, Plan, type ExerciseT, type PlanT } from '../_shared/schema.ts';

type Result = { content: { type: 'text'; text: string }[]; isError?: boolean };

const ok = (value: unknown): Result => ({ content: [{ type: 'text', text: JSON.stringify(value) }] });
const fail = (message: string): Result => ({ content: [{ type: 'text', text: message }], isError: true });

async function run(body: () => Promise<unknown>): Promise<Result> {
	try {
		return ok(await body());
	} catch (e) {
		return fail(e instanceof Error ? e.message : 'Unbekannter Fehler');
	}
}

function must<T>(res: { data: T; error: { message: string } | null }): T {
	if (res.error) throw new Error(res.error.message);
	return res.data;
}

const READ = { readOnlyHint: true, openWorldHint: false };
const WRITE = { readOnlyHint: false, destructiveHint: false, openWorldHint: false };
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'YYYY-MM-DD');
const today = () => new Date().toISOString().slice(0, 10);
const daysAgo = (n: number) => new Date(Date.now() - n * 864e5).toISOString();

const BUILT_IN = new Map(EXERCISES.map((e) => [e.id, Exercise.parse(e)]));

async function libraryFor(db: SupabaseClient): Promise<Map<string, ExerciseT>> {
	const lib = new Map(BUILT_IN);
	const custom = must(await db.from('custom_exercises').select('id, data')) ?? [];
	for (const row of custom as { id: string; data: unknown }[]) {
		const parsed = Exercise.safeParse(row.data);
		if (parsed.success) lib.set(row.id, parsed.data);
	}
	return lib;
}

async function activePlan(db: SupabaseClient): Promise<{ id: string | null; plan: PlanT }> {
	const row = must(
		await db
			.from('plan_versions')
			.select('id, plan')
			.order('created_at', { ascending: false })
			.limit(1)
			.maybeSingle()
	) as { id: string; plan: unknown } | null;
	const parsed = row && Plan.safeParse(row.plan);
	return parsed?.success ? { id: row!.id, plan: parsed.data } : { id: null, plan: Plan.parse(START_PLAN) };
}

function missingExercises(plan: PlanT, lib: Map<string, ExerciseT>): string[] {
	const ids = new Set<string>();
	const blocks = [...plan.workouts.flatMap((w) => w.blocks), ...(plan.away?.blocks ?? [])];
	for (const b of blocks) for (const i of b.items) ids.add(i.exercise);
	for (const r of plan.routines) for (const i of r.items) ids.add(i.exercise);
	return [...ids].filter((id) => !lib.has(id));
}

const LoggedSet = z.object({
	exercise: z.string().min(1).max(60),
	round: z.number().int().min(0).max(30).optional().describe('Set or round number, starting at 0'),
	reps: z.number().int().min(0).max(1000).optional(),
	seconds: z.number().int().min(0).max(7200).optional(),
	weight: z.number().min(0).max(500).optional().describe('kg; for assisted pull-ups the assistance'),
	note: z.string().max(200).optional()
});

export function registerTools(server: McpServer, db: SupabaseClient) {
	server.registerTool(
		'get_training',
		{
			title: 'Training lesen',
			description:
				'Read everything Jim knows: profile (injuries, goals, equipment), active plan (full JSON, edit and send back with update_plan), exercise list (id, name, stress tags, variants), sessions of the last 28 days with sets and Backyard round times, joint check-ins of the last 14 days, away periods, latest measurements, session count, current phase and next workout. Call this before planning.',
			annotations: READ
		},
		() =>
			run(async () => {
				const [profile, active, lib, sessions, sets, rounds, checkins, away, measurements] =
					await Promise.all([
						db.from('profiles').select('body, injuries, goals, equipment').maybeSingle(),
						activePlan(db),
						libraryFor(db),
						db.from('sessions').select('*').order('started_at', { ascending: false }).limit(200),
						db
							.from('set_logs')
							.select('session_id, exercise, round, reps, seconds, weight, note')
							.gte('created_at', daysAgo(28))
							.order('created_at'),
						db
							.from('round_logs')
							.select('session_id, block, round, round_s, finished_s')
							.gte('created_at', daysAgo(28)),
						db
							.from('checkins')
							.select('day, kind, pain, note')
							.gte('day', daysAgo(14).slice(0, 10))
							.order('day'),
						db.from('away_periods').select('id, starts_on, ends_on, title, note').gte('ends_on', today()),
						db
							.from('measurements')
							.select('taken_on, test, value, unit, note')
							.order('taken_on', { ascending: false })
							.limit(60)
					]);
				const allSessions = must(sessions) ?? [];
				const recent = allSessions.filter((s: { started_at: string }) => s.started_at >= daysAgo(28));
				const setRows = must(sets) ?? [];
				const roundRows = must(rounds) ?? [];
				const done = countedSessions(active.plan, allSessions);
				return {
					today: today(),
					profile: must(profile) ?? {},
					plan_version_id: active.id,
					plan: active.plan,
					progress: {
						sessions_done: done,
						phase: currentPhase(active.plan, done),
						next_workout: nextWorkout(active.plan, allSessions).id,
						away_now: activeAway(must(away) ?? [], today()) ?? null
					},
					sessions: recent.map((s: { id: string }) => ({
						...s,
						sets: setRows.filter((r: { session_id: string }) => r.session_id === s.id),
						backyard: roundRows.filter((r: { session_id: string }) => r.session_id === s.id)
					})),
					checkins: must(checkins),
					away_periods: must(away),
					measurements: must(measurements),
					exercises: [...lib.values()].map((e) => ({
						id: e.id,
						name: e.name,
						kind: e.kind,
						load: e.load,
						stress: e.stress,
						muscles: e.muscles,
						easier: e.easier,
						harder: e.harder,
						home: e.home
					}))
				};
			})
	);

	server.registerTool(
		'get_exercise',
		{
			title: 'Übung lesen',
			description: 'Full instructions of one exercise plus its last 30 logged sets.',
			inputSchema: { id: z.string().min(1).max(60) },
			annotations: READ
		},
		({ id }: { id: string }) =>
			run(async () => {
				const lib = await libraryFor(db);
				const ex = lib.get(id);
				if (!ex) throw new Error(`Übung "${id}" gibt es nicht`);
				const history = must(
					await db
						.from('set_logs')
						.select('created_at, round, reps, seconds, weight, note')
						.eq('exercise', id)
						.order('created_at', { ascending: false })
						.limit(30)
				);
				return { exercise: ex, history };
			})
	);

	server.registerTool(
		'update_plan',
		{
			title: 'Plan ändern',
			description:
				'Replace the active plan with a new version. Send the COMPLETE plan (take it from get_training and change what is needed) and a short reason in German that the user sees in the app. Only use exercise ids that exist; create missing ones first with upsert_exercise.',
			inputSchema: { plan: Plan, reason: z.string().trim().min(3).max(500) },
			annotations: WRITE
		},
		({ plan, reason }: { plan: PlanT; reason: string }) =>
			run(async () => {
				const lib = await libraryFor(db);
				const missing = missingExercises(plan, lib);
				if (missing.length)
					throw new Error(`Unbekannte Übungen: ${missing.join(', ')}. Erst mit upsert_exercise anlegen.`);
				must(await db.from('plan_versions').insert({ plan, author: 'chat', reason }));
				return { ok: true, saved: 'Neue Planversion gespeichert, sie erscheint sofort in der App.' };
			})
	);

	server.registerTool(
		'upsert_exercise',
		{
			title: 'Übung anlegen',
			description:
				'Add a new exercise or rewrite one (same id overrides the built-in version). Fill every field carefully: body states, short focus cues, steps, feel, mistakes with fixes, stop signal, stress tags, home alternative.',
			inputSchema: { exercise: Exercise },
			annotations: WRITE
		},
		({ exercise }: { exercise: ExerciseT }) =>
			run(async () => {
				must(
					await db
						.from('custom_exercises')
						.upsert({ id: exercise.id, data: exercise }, { onConflict: 'user_id,id' })
				);
				return { ok: true, id: exercise.id };
			})
	);

	server.registerTool(
		'log_session',
		{
			title: 'Einheit eintragen',
			description:
				'Log a workout the user tells you about (usually dictated after training). workout_id is the plan letter (A, B, C, D, or U for away). Add sets you know; leave numbers out if unknown. backyard: finished_s per round (null = not finished in time). pain_after: 0–10 per joint.',
			inputSchema: {
				workout_id: z.string().regex(/^[A-Z]$/),
				date: day.optional().describe('Defaults to today'),
				feeling: z.enum(['frisch', 'normal', 'platt']).optional(),
				effort: z.number().int().min(1).max(10).optional(),
				pain_before: Pain.optional(),
				pain_after: Pain.optional(),
				note: z.string().max(2000).default(''),
				sets: z.array(LoggedSet).max(80).default([]),
				backyard: z
					.array(
						z.object({
							round: z.number().int().min(0).max(30),
							round_s: z.number().int().min(60).max(900).default(300),
							finished_s: z.number().int().min(0).max(900).nullable()
						})
					)
					.max(10)
					.default([])
			},
			annotations: WRITE
		},
		(input: {
			workout_id: string;
			date?: string;
			feeling?: string;
			effort?: number;
			pain_before?: object;
			pain_after?: object;
			note: string;
			sets: z.infer<typeof LoggedSet>[];
			backyard: { round: number; round_s: number; finished_s: number | null }[];
		}) =>
			run(async () => {
				const { plan, id: planId } = await activePlan(db);
				const workout = [...plan.workouts, ...(plan.away ? [plan.away] : [])].find(
					(w) => w.id === input.workout_id
				);
				const at = input.date ? `${input.date}T18:00:00Z` : new Date().toISOString();
				const id = crypto.randomUUID();
				must(
					await db.from('sessions').insert({
						id,
						workout_id: input.workout_id,
						title: workout?.title ?? '',
						plan_version: planId,
						started_at: at,
						finished_at: at,
						feeling: input.feeling ?? null,
						effort: input.effort ?? null,
						pain_before: input.pain_before ?? {},
						pain_after: input.pain_after ?? {},
						note: input.note,
						source: 'chat'
					})
				);
				if (input.sets.length)
					must(
						await db.from('set_logs').insert(
							input.sets.map((s, i) => ({
								id: crypto.randomUUID(),
								session_id: id,
								exercise: s.exercise,
								round: s.round ?? i,
								reps: s.reps ?? null,
								seconds: s.seconds ?? null,
								weight: s.weight ?? null,
								note: s.note ?? ''
							}))
						)
					);
				if (input.backyard.length)
					must(
						await db
							.from('round_logs')
							.insert(input.backyard.map((r) => ({ id: crypto.randomUUID(), session_id: id, ...r })))
					);
				return { ok: true, session_id: id };
			})
	);

	server.registerTool(
		'log_checkin',
		{
			title: 'Befinden eintragen',
			description:
				'Save how joints feel (kind "pain", 0–10 per joint) or mark a routine as done (kind = routine id, e.g. "morning", "evening"). One entry per day and kind; a second call updates it.',
			inputSchema: {
				day: day.optional(),
				kind: z.string().regex(/^[a-z0-9-]{1,40}$/),
				pain: Pain.default({}),
				note: z.string().max(1000).default('')
			},
			annotations: WRITE
		},
		(input: { day?: string; kind: string; pain: object; note: string }) =>
			run(async () => {
				must(
					await db.from('checkins').upsert(
						{ day: input.day ?? today(), kind: input.kind, pain: input.pain, note: input.note },
						{
							onConflict: 'user_id,day,kind'
						}
					)
				);
				return { ok: true };
			})
	);

	server.registerTool(
		'set_away',
		{
			title: 'Unterwegs eintragen',
			description:
				'Mark a period (ski trip, travel, exam week) in which the app shows the short home programme instead of gym workouts. To cancel one, pass its id in cancel_id (ids come from get_training).',
			inputSchema: {
				starts_on: day.optional(),
				ends_on: day.optional(),
				title: z.string().trim().min(1).max(80).default('Unterwegs'),
				note: z.string().max(500).default(''),
				cancel_id: z.uuid().optional()
			},
			annotations: WRITE
		},
		(input: { starts_on?: string; ends_on?: string; title: string; note: string; cancel_id?: string }) =>
			run(async () => {
				if (input.cancel_id) {
					must(await db.from('away_periods').delete().eq('id', input.cancel_id));
					return { ok: true, cancelled: input.cancel_id };
				}
				if (!input.starts_on || !input.ends_on) throw new Error('starts_on und ends_on fehlen');
				must(
					await db.from('away_periods').insert({
						starts_on: input.starts_on,
						ends_on: input.ends_on,
						title: input.title,
						note: input.note
					})
				);
				return { ok: true };
			})
	);

	server.registerTool(
		'log_measurement',
		{
			title: 'Test oder Gewicht eintragen',
			description:
				'Save a test result or body weight, e.g. {test:"Körpergewicht", value:65.2, unit:"kg"} or {test:"Knie zur Wand rechts", value:9, unit:"cm"}.',
			inputSchema: {
				test: z.string().trim().min(1).max(60),
				value: z.number(),
				unit: z.string().max(20).default(''),
				taken_on: day.optional(),
				note: z.string().max(300).default('')
			},
			annotations: WRITE
		},
		(input: { test: string; value: number; unit: string; taken_on?: string; note: string }) =>
			run(async () => {
				must(await db.from('measurements').insert({ ...input, taken_on: input.taken_on ?? today() }));
				return { ok: true };
			})
	);

	server.registerTool(
		'update_profile',
		{
			title: 'Profil ergänzen',
			description:
				'Update lasting knowledge: body (height, weight, history), injuries, goals, equipment. Send the full new text of each field you change and keep what was there.',
			inputSchema: {
				body: z.string().max(2000).optional(),
				injuries: z.string().max(4000).optional(),
				goals: z.string().max(2000).optional(),
				equipment: z.string().max(2000).optional()
			},
			annotations: WRITE
		},
		(input: Record<string, string | undefined>) =>
			run(async () => {
				const patch = Object.fromEntries(Object.entries(input).filter(([, v]) => v !== undefined));
				if (!Object.keys(patch).length) throw new Error('Nichts zu ändern');
				must(await db.from('profiles').upsert(patch, { onConflict: 'user_id' }));
				return { ok: true };
			})
	);
}
