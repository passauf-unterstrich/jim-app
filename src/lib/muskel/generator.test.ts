import { describe, expect, it } from 'vitest';
import { library } from '../library.ts';
import { exercisesFor, generate, reroll, SPLITS } from './generator.ts';

const lib = [...library.values()];

describe('generator', () => {
	it('fills every split day with distinct exercises for each duration', () => {
		for (const split of SPLITS)
			for (const day of split.days)
				for (const minutes of [30, 45, 60, 75]) {
					const n = exercisesFor(minutes);
					const list = generate(lib, day.muscles, n, 42);
					expect(list.length, `${split.id}/${day.id}/${minutes}`).toBe(n);
					expect(new Set(list.map((e) => e.id)).size).toBe(n);
				}
	});

	it('is repeatable with the same seed and varies with another', () => {
		const day = SPLITS[0].days[0];
		const a = generate(lib, day.muscles, 6, 1).map((e) => e.id);
		expect(generate(lib, day.muscles, 6, 1).map((e) => e.id)).toEqual(a);
		const others = [2, 3, 4, 5].map((s) =>
			generate(lib, day.muscles, 6, s)
				.map((e) => e.id)
				.join()
		);
		expect(others.some((o) => o !== a.join())).toBe(true);
	});

	it('rerolls to another exercise for the same muscle', () => {
		const ex = library.get('db-bench')!;
		const next = reroll(lib, ex, ['db-bench'], 7)!;
		expect(next.id).not.toBe('db-bench');
		expect(next.muscles).toContain(ex.muscles[0]);
	});
});
