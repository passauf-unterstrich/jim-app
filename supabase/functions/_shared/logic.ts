// Training logic shared by the app and the chat connector. Pure functions only.
import type { ExerciseT, ItemT, PlanT, WorkoutT } from './schema.ts';

export type SessionLite = { workout_id: string; finished_at: string | null; started_at: string };
export type SetLite = {
	exercise: string;
	reps: number | null;
	weight: number | null;
	session_id: string;
	round: number;
};
export type AwayLite = { starts_on: string; ends_on: string; title: string };

/** Workouts that count for the rotation and the phases (the easy day does not move the plan). */
export function rotation(plan: PlanT): WorkoutT[] {
	return plan.workouts.filter((w) => w.id !== 'D');
}

/** Finished gym sessions that move the plan forward. */
export function countedSessions(plan: PlanT, sessions: SessionLite[]): number {
	const ids = new Set(rotation(plan).map((w) => w.id));
	return sessions.filter((s) => s.finished_at && ids.has(s.workout_id)).length;
}

export function currentPhase(plan: PlanT, done: number) {
	const next = done + 1;
	return plan.phases.find((p) => next <= p.until_session) ?? plan.phases[plan.phases.length - 1];
}

/** The workout after the last finished one in the rotation, independent of the weekday. */
export function nextWorkout(plan: PlanT, sessions: SessionLite[]): WorkoutT {
	const order = rotation(plan);
	const last = [...sessions]
		.filter((s) => s.finished_at && order.some((w) => w.id === s.workout_id))
		.sort((a, b) => (b.finished_at ?? '').localeCompare(a.finished_at ?? ''))[0];
	if (!last) return order[0];
	const i = order.findIndex((w) => w.id === last.workout_id);
	return order[(i + 1) % order.length];
}

export function activeAway<T extends AwayLite>(periods: T[], today: string): T | undefined {
	return periods.find((p) => p.starts_on <= today && today <= p.ends_on);
}

/** "8–10" → [8, 10]; "10" → [10, 10]; "150 m" → null (distance, not reps). */
export function repRange(reps: string | undefined): [number, number] | null {
	if (!reps || /[a-z]/i.test(reps)) return null;
	const n = reps.match(/\d+/g)?.map(Number) ?? [];
	if (!n.length) return null;
	return [n[0], n[n.length - 1]];
}

/**
 * Weight for the next session: last time's weight, one step up if every set
 * reached the top of the range. Without history: the plan's suggestion.
 */
export function suggestWeight(
	item: ItemT,
	ex: ExerciseT,
	lastSets: SetLite[]
): { weight?: number; up: boolean } {
	if (!ex.load) return { weight: item.weight, up: false };
	const sets = lastSets.filter((s) => s.exercise === item.exercise && s.weight != null);
	if (!sets.length) return { weight: item.weight, up: false };
	const weight = Math.max(...sets.map((s) => s.weight ?? 0));
	const range = repRange(item.reps);
	const top = range?.[1];
	const hitTop = top != null && sets.every((s) => (s.reps ?? 0) >= top);
	// Assisted pull-ups: more weight means more help, so progress goes down.
	const assisted = ex.id === 'assisted-pullup';
	if (hitTop && ex.increment) {
		const next = assisted ? Math.max(0, weight - ex.increment) : weight + ex.increment;
		return { weight: next, up: true };
	}
	return { weight, up: false };
}

/** Seconds a block takes, roughly, for the session estimate. */
export function blockSeconds(
	block: PlanT['workouts'][number]['blocks'][number],
	lib: Map<string, ExerciseT>
): number {
	if (block.round_s) return block.round_s * block.rounds;
	const perRound = block.items.reduce((sum, it) => {
		const ex = lib.get(it.exercise);
		const sides = (it.per_side ?? ex?.per_side) ? 2 : 1;
		const reps = repRange(it.reps)?.[1] ?? 10;
		const work = it.seconds ?? reps * 3.5;
		return sum + work * sides + 15;
	}, 0);
	return Math.round(perRound * block.rounds + block.rest_s * Math.max(0, block.rounds - 1));
}

/** Pain traffic light: 0–3 green, 4–5 yellow, above red. */
export function painLevel(v: number | undefined): 'green' | 'yellow' | 'red' | null {
	if (v == null) return null;
	return v <= 3 ? 'green' : v <= 5 ? 'yellow' : 'red';
}
