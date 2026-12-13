import { existsSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { EXERCISES } from '#shared/exercises.ts';
import { MUSCLES, REGIONS, type MuscleId } from '#shared/schema.ts';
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

	it('describes every exercise completely', () => {
		const thin = [...library.values()]
			.filter((e) => e.steps.length < 4 || !e.mistakes.length || !e.feel)
			.map((e) => e.id);
		expect(thin).toEqual([]);
	});

	it('offers enough exercises for every muscle and part', () => {
		const count = (m: MuscleId) => [...library.values()].filter((e) => e.muscles.includes(m)).length;
		const thinRegions = REGIONS.filter(
			(r) =>
				new Set([...library.values()].filter((e) => r.parts.some((p) => e.muscles.includes(p.id)))).size < 5
		).map((r) => r.id);
		expect(thinRegions).toEqual([]);
		const thinParts = (Object.keys(MUSCLES) as MuscleId[]).filter((m) => count(m) < 3);
		expect(thinParts).toEqual([]);
	});

	it('has photos for every photo flag and no unused photos', () => {
		const flagged = [...library.values()].filter((e) => e.photo).map((e) => e.id);
		const missing = flagged.filter(
			(id) => !existsSync(`static/photos/${id}/0.jpg`) || !existsSync(`static/photos/${id}/1.jpg`)
		);
		expect(missing).toEqual([]);
		const unused = readdirSync('static/photos').filter((id) => !flagged.includes(id));
		expect(unused).toEqual([]);
	});

	it('ends phases in order', () => {
		const ends = startPlan.phases.map((p) => p.until_session);
		expect([...ends].sort((a, b) => a - b)).toEqual(ends);
	});
});
