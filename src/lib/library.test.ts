import { describe, expect, it } from 'vitest';
import { EXERCISES } from '#shared/exercises.ts';
import { library, referencedIds, startPlan } from './library.ts';

describe('content', () => {
	it('has unique exercise ids', () => {
		const ids = EXERCISES.map((e) => e.id);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it('only references exercises that exist', () => {
		const missing = referencedIds(startPlan).filter((id) => !library.has(id));
		expect(missing).toEqual([]);
		for (const ex of library.values()) {
			for (const ref of [ex.easier, ex.harder, ex.home]) {
				if (ref) expect(library.has(ref), `${ex.id} → ${ref}`).toBe(true);
			}
		}
	});

	it('describes every planned exercise completely', () => {
		const thin = referencedIds(startPlan).filter((id) => {
			const e = library.get(id)!;
			return e.steps.length < 4 || !e.mistakes.length || !e.feel;
		});
		expect(thin).toEqual([]);
	});

	it('ends phases in order', () => {
		const ends = startPlan.phases.map((p) => p.until_session);
		expect([...ends].sort((a, b) => a - b)).toEqual(ends);
	});
});
