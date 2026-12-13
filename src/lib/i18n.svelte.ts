// Language for Muskel: German or English. Jim stays German.
// Short strings sit right where they are used, as t('Deutsch', 'English'), so a
// component reads naturally and nothing can go missing in one language only.
// Exercise texts and the fixed vocabulary live in #lib/en/.
import type { BodyPoint, ExerciseT, MuscleId } from '#shared/schema.ts';
import { BODY, BODY_LABEL } from '#shared/schema.ts';
import { MUSKEL } from './app-mode.ts';
import { BODY_EN, BODY_LABEL_EN, DAY_EN, PART_EN, REGION_EN } from './en/vocab.ts';
import { EXERCISES_EN } from './en/exercises.ts';

export type Lang = 'de' | 'en';
const KEY = 'muskel.lang';

function initial(): Lang {
	if (!MUSKEL) return 'de';
	try {
		const saved = localStorage.getItem(KEY);
		if (saved === 'de' || saved === 'en') return saved;
	} catch {
		/* private mode: fall back to the browser language */
	}
	return typeof navigator !== 'undefined' && !navigator.language.toLowerCase().startsWith('de') ? 'en' : 'de';
}

class I18n {
	lang = $state<Lang>(initial());

	set(lang: Lang) {
		this.lang = lang;
		document.documentElement.lang = lang;
		try {
			localStorage.setItem(KEY, lang);
		} catch {
			/* not remembered, still switched */
		}
	}
}
export const i18n = new I18n();
if (typeof document !== 'undefined') document.documentElement.lang = i18n.lang;

export const t = (de: string, en: string) => (i18n.lang === 'en' ? en : de);
export const locale = () => (i18n.lang === 'en' ? 'en-GB' : 'de-DE');
/** Decimal numbers the way each language writes them: 2,5 or 2.5. */
export const dec = (v: number) => (i18n.lang === 'en' ? String(v) : String(v).replace('.', ','));

// ------------------------------------------------------------ exercises
// A plain memo, not state: the language itself is the reactive part.
const cache: Record<string, ExerciseT> = {};
/** The exercise in the current language. Ids, numbers and flags never change. */
export function localize(ex: ExerciseT): ExerciseT;
export function localize(ex: ExerciseT | undefined): ExerciseT | undefined;
export function localize(ex: ExerciseT | undefined) {
	if (!ex || i18n.lang === 'de') return ex;
	const en = EXERCISES_EN[ex.id];
	if (!en) return ex;
	return (cache[ex.id] ??= { ...ex, ...en });
}

// ------------------------------------------------------------ vocabulary
export const bodyLabel = (p: BodyPoint) => (i18n.lang === 'en' ? BODY_LABEL_EN[p] : BODY_LABEL[p]);
/** The cue word, e.g. "verwurzelt" or "rooted". */
export function bodyWord(p: BodyPoint, key: string) {
	return i18n.lang === 'en'
		? ((BODY_EN[p] as Record<string, readonly [string, string]>)[key]?.[0] ?? key)
		: key;
}
export function bodyMeaning(p: BodyPoint, key: string) {
	return i18n.lang === 'en'
		? ((BODY_EN[p] as Record<string, readonly [string, string]>)[key]?.[1] ?? '')
		: ((BODY[p] as Record<string, string>)[key] ?? '');
}
export const regionLabel = (r: { id: string; label: string }) =>
	i18n.lang === 'en' ? (REGION_EN[r.id] ?? r.label) : r.label;
export const partLabel = (regionId: string, p: { id: MuscleId; label: string }) =>
	i18n.lang === 'en' ? (PART_EN[`${regionId}/${p.id}`] ?? p.label) : p.label;
/** Split and day names; a saved workout title is translated when it is one of them. */
export const dayLabel = (label: string) =>
	i18n.lang === 'en'
		? label
				.split(' & ')
				.map((x) => DAY_EN[x] ?? x)
				.join(' & ')
		: label;
