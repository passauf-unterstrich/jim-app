// Parsed, validated content: exercise library and the starting plan.
import { EXERCISES } from '#shared/exercises.ts';
import { START_PLAN } from '#shared/plan.ts';
import { Exercise, Plan, type ExerciseT, type PlanT } from '#shared/schema.ts';

export const library: Map<string, ExerciseT> = new Map(
	EXERCISES.map((e) => {
		const ex = Exercise.parse(e);
		return [ex.id, ex];
	})
);

export const startPlan: PlanT = Plan.parse(START_PLAN);

/** All exercise ids a plan refers to. */
export function referencedIds(plan: PlanT): string[] {
	const ids = new Set<string>();
	const blocks = [...plan.workouts.flatMap((w) => w.blocks), ...(plan.away?.blocks ?? [])];
	for (const b of blocks) for (const i of b.items) ids.add(i.exercise);
	for (const r of plan.routines) for (const i of r.items) ids.add(i.exercise);
	return [...ids];
}
