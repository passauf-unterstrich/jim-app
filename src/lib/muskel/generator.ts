// Builds a workout from a split day and a duration. Pure and seedable, so it is
// testable and "neu würfeln" gives a different but sensible result.
import type { ExerciseT, MuscleId } from '#shared/schema.ts';

export type Day = { id: string; label: string; muscles: MuscleId[] };
export type Split = { id: string; label: string; days: Day[] };

const CHEST: MuscleId[] = ['chest-mid', 'chest-upper', 'chest-lower'];
const LEGS: MuscleId[] = ['quads', 'ham-hip', 'glutes', 'ham-knee', 'calves', 'abs-lower'];

export const SPLITS: Split[] = [
	{
		id: 'ppl',
		label: 'Push Pull Beine',
		days: [
			{
				id: 'push',
				label: 'Push',
				muscles: [...CHEST, 'delt-side', 'triceps-lateral', 'delt-front', 'triceps-long']
			},
			{
				id: 'pull',
				label: 'Pull',
				muscles: ['lats', 'mid-back', 'biceps', 'delt-rear', 'brachialis', 'traps']
			},
			{ id: 'legs', label: 'Beine', muscles: LEGS }
		]
	},
	{
		id: 'arnold',
		label: 'Arnold',
		days: [
			{
				id: 'chest-back',
				label: 'Brust & Rücken',
				muscles: ['chest-mid', 'lats', 'chest-upper', 'mid-back', 'chest-lower', 'delt-rear']
			},
			{
				id: 'shoulders-arms',
				label: 'Schultern & Arme',
				muscles: [
					'delt-side',
					'biceps',
					'triceps-long',
					'delt-front',
					'brachialis',
					'triceps-lateral',
					'delt-rear'
				]
			},
			{ id: 'legs', label: 'Beine', muscles: LEGS }
		]
	},
	{
		id: 'upper-lower',
		label: 'Oben / Unten',
		days: [
			{
				id: 'upper',
				label: 'Oberkörper',
				muscles: ['chest-mid', 'lats', 'delt-side', 'mid-back', 'chest-upper', 'biceps', 'triceps-lateral']
			},
			{ id: 'lower', label: 'Unterkörper', muscles: LEGS }
		]
	},
	{
		id: 'full',
		label: 'Ganzkörper',
		days: [
			{
				id: 'full',
				label: 'Ganzkörper',
				muscles: ['quads', 'chest-mid', 'lats', 'ham-hip', 'delt-side', 'mid-back', 'abs-lower']
			}
		]
	}
];

export const DURATIONS = [30, 45, 60, 75] as const;
/** Roughly 3 sets with rest per exercise plus a short warm-up. */
export const exercisesFor = (minutes: number) => Math.max(3, Math.round((minutes - 8) / 7.5));

/** Deterministic random numbers (mulberry32). */
export function rng(seed: number) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

const isCompound = (e: ExerciseT) => e.load && e.muscles.length >= 2;

/** Rep range that fits the exercise. */
export function defaultReps(e: ExerciseT): { reps?: number; seconds?: number } {
	if (e.kind === 'time') return { seconds: 40 };
	if (isCompound(e)) return { reps: 8 };
	return { reps: 12 };
}

/**
 * Pick exercises for the muscles in order. The first exercise for a big muscle
 * is a loaded classic where possible; later picks may be creative ones.
 */
export function generate(
	lib: ExerciseT[],
	muscles: MuscleId[],
	count: number,
	seed: number,
	avoid: string[] = []
): ExerciseT[] {
	const rand = rng(seed);
	const used = new Set(avoid);
	const picked: ExerciseT[] = [];
	let round = 0;
	while (picked.length < count && round < 4) {
		for (const m of muscles) {
			if (picked.length >= count) break;
			const pool = lib.filter((e) => !used.has(e.id) && e.muscles[0] === m);
			const fallback = lib.filter((e) => !used.has(e.id) && e.muscles.includes(m));
			const candidates = pool.length ? pool : fallback;
			if (!candidates.length) continue;
			const weight = (e: ExerciseT) =>
				(round === 0
					? (e.tag === 'klassiker' ? 3 : 1) * (isCompound(e) ? 2 : 1)
					: e.tag === 'geheimtipp'
						? 3
						: 1) * (e.photo ? 1.5 : 1);
			const total = candidates.reduce((s, e) => s + weight(e), 0);
			let r = rand() * total;
			const choice = candidates.find((e) => (r -= weight(e)) <= 0) ?? candidates[0];
			used.add(choice.id);
			picked.push(choice);
		}
		round++;
	}
	// Heavy compound lifts first, isolation later: the classic order.
	return picked.sort((a, b) => Number(isCompound(b)) - Number(isCompound(a)));
}

/** One replacement for an exercise: same main muscle, not already in the workout. */
export function reroll(
	lib: ExerciseT[],
	current: ExerciseT,
	inWorkout: string[],
	seed: number
): ExerciseT | null {
	const m = current.muscles[0];
	if (!m) return null;
	const [next] = generate(lib, [m], 1, seed, [...inWorkout, current.id]);
	return next ?? null;
}
