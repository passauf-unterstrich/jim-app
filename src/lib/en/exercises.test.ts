import { describe, expect, it } from 'vitest';
import { library } from '../library.ts';
import { EXERCISES_EN } from './exercises.ts';

// Muskel shows every exercise that targets a muscle; each needs an English text
// with the same shape, so nothing switches language halfway through a card.
describe('English exercise texts', () => {
	const shown = [...library.values()].filter((e) => e.muscles.length);

	it('cover every exercise Muskel shows', () => {
		expect(shown.filter((e) => !EXERCISES_EN[e.id]).map((e) => e.id)).toEqual([]);
	});

	it('have as many cues, steps and mistakes as the German original', () => {
		for (const de of shown) {
			const en = EXERCISES_EN[de.id];
			expect([en.focus.length, en.steps.length, en.mistakes.length], de.id).toEqual([
				de.focus.length,
				de.steps.length,
				de.mistakes.length
			]);
		}
	});
});
